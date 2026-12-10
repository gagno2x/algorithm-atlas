import { tr, type Frame, type Role } from "../core";
import type { TNode } from "../TreeView";

/* ───────────── Timelines: activity selection and meeting rooms ───────────── */

export interface Interval {
  s: number;
  e: number;
  label: string;
}

export interface TimelineState {
  items: Interval[];
  roles: Record<number, Role>;
  /** Room (row) per item for interval partitioning; -1 = not placed yet. */
  rooms?: number[];
  /** A vertical marker on the time axis (last end time). */
  marker?: number;
  side?: { label: string; value: string }[];
}

export function parseIntervals(text: string): Interval[] | null {
  const out: Interval[] = [];
  for (const m of text.matchAll(/(\d{1,2})\s*[-–:]\s*(\d{1,2})/g)) {
    const s = Number(m[1]);
    const e = Number(m[2]);
    if (e > s && e <= 24) out.push({ s, e, label: String.fromCharCode(65 + out.length) });
    if (out.length >= 12) break;
  }
  return out.length ? out : null;
}

export const ACTIVITY_CODE = `def select(activities):           # [(start, end)]
    chosen, last_end = [], float("-inf")
    for s, e in sorted(activities, key=lambda a: a[1]):
        if s >= last_end:
            chosen.append((s, e))
            last_end = e
    return chosen`;

export function traceActivity(items: Interval[]): Frame<TimelineState>[] {
  const frames: Frame<TimelineState>[] = [];
  const order = items.map((_, i) => i).sort((a, b) => items[a].e - items[b].e || items[a].s - items[b].s);
  const roles: Record<number, Role> = {};
  let last = -Infinity;
  const chosen: string[] = [];
  const push = (say: ReturnType<typeof tr>, line: number) =>
    frames.push({ state: { items, roles: { ...roles }, marker: last === -Infinity ? undefined : last, side: [{ label: "chosen", value: chosen.join(", ") || "—" }] }, say, line });
  push(tr(`Greedy rule: always take the activity that finishes first among those that still fit. Order by end time: ${order.map((i) => items[i].label).join(", ")}.`, `Жадное правило: всегда берём занятие, которое заканчивается раньше всех из ещё подходящих. По времени конца: ${order.map((i) => items[i].label).join(", ")}.`, `ხარბი წესი: ყოველთვის ვიღებთ იმ საქმიანობას, რომელიც ყველაზე ადრე მთავრდება დარჩენილთაგან. დასრულების დროით: ${order.map((i) => items[i].label).join(", ")}.`), 3);
  for (const i of order) {
    const it = items[i];
    roles[i] = "compare";
    push(tr(`${it.label} (${it.s}–${it.e}): does it start at or after ${last === -Infinity ? "−∞" : last}?`, `${it.label} (${it.s}–${it.e}): начинается не раньше ${last === -Infinity ? "−∞" : last}?`, `${it.label} (${it.s}–${it.e}): იწყება ${last === -Infinity ? "−∞" : last}-ზე არა უადრეს?`), 4);
    if (it.s >= last) {
      roles[i] = "found";
      chosen.push(it.label);
      last = it.e;
      push(tr(`Yes: take ${it.label}. The room is busy until ${it.e}.`, `Да: берём ${it.label}. Зал занят до ${it.e}.`, `კი: ვიღებთ ${it.label}-ს. დარბაზი ${it.e}-მდეა დაკავებული.`), 6);
    } else {
      roles[i] = "muted";
      push(tr(`No: ${it.label} overlaps the last chosen activity. Skip.`, `Нет: ${it.label} пересекается с последним выбранным. Пропускаем.`, `არა: ${it.label} ბოლო არჩეულს ფარავს. ვტოვებთ.`), 4);
    }
  }
  push(tr(`${chosen.length} activities: ${chosen.join(", ")}. Finishing earliest leaves the most time for the rest, which is why this greedy choice is optimal. O(n log n) for the sort.`, `${chosen.length} занятий: ${chosen.join(", ")}. Раннее окончание оставляет больше всего времени остальным — поэтому жадный выбор оптимален. O(n log n) на сортировку.`, `${chosen.length} საქმიანობა: ${chosen.join(", ")}. ადრე დასრულება დანარჩენებს ყველაზე მეტ დროს უტოვებს — ამიტომაა ეს ხარბი არჩევანი ოპტიმალური. O(n log n) დალაგებისთვის.`), 7);
  return frames;
}

export const ROOMS_CODE = `import heapq

def min_rooms(meetings):          # [(start, end)]
    ends = []                       # min-heap: when each room frees up
    for s, e in sorted(meetings):
        if ends and ends[0] <= s:
            heapq.heapreplace(ends, e)   # reuse the room that frees first
        else:
            heapq.heappush(ends, e)      # open a new room
    return len(ends)`;

export function traceRooms(items: Interval[]): Frame<TimelineState>[] {
  const frames: Frame<TimelineState>[] = [];
  const order = items.map((_, i) => i).sort((a, b) => items[a].s - items[b].s || items[a].e - items[b].e);
  const rooms = items.map(() => -1);
  const roles: Record<number, Role> = {};
  const heap: { end: number; room: number }[] = [];
  const push = (say: ReturnType<typeof tr>, line: number) =>
    frames.push({ state: { items, roles: { ...roles }, rooms: [...rooms], side: [{ label: "rooms", value: String(heap.length) }, { label: "free at", value: heap.map((h) => h.end).sort((a, b) => a - b).join(", ") || "—" }] }, say, line });
  push(tr(`Assign meetings to as few rooms as possible. Process them by start time; keep a min-heap of the times rooms become free.`, `Распределяем встречи по наименьшему числу залов. Идём по времени начала, храним min-кучу времён освобождения залов.`, `შეხვედრებს რაც შეიძლება ცოტა დარბაზში ვანაწილებთ. დაწყების დროით მივყვებით და ვინახავთ დარბაზების გათავისუფლების დროების min-გროვას.`), 5);
  for (const i of order) {
    const it = items[i];
    heap.sort((a, b) => a.end - b.end || a.room - b.room);
    roles[i] = "compare";
    if (heap.length && heap[0].end <= it.s) {
      const h = heap.shift()!;
      rooms[i] = h.room;
      heap.push({ end: it.e, room: h.room });
      roles[i] = "found";
      push(tr(`${it.label} (${it.s}–${it.e}): room ${h.room + 1} is free since ${h.end}. Reuse it.`, `${it.label} (${it.s}–${it.e}): зал ${h.room + 1} свободен с ${h.end}. Используем его.`, `${it.label} (${it.s}–${it.e}): დარბაზი ${h.room + 1} ${h.end}-დან თავისუფალია. ვიყენებთ.`), 7);
    } else {
      const room = heap.length;
      rooms[i] = room;
      heap.push({ end: it.e, room });
      roles[i] = "swap";
      push(tr(`${it.label} (${it.s}–${it.e}): every room is busy${heap.length > 1 ? ` (earliest frees at ${Math.min(...heap.slice(0, -1).map((h) => h.end))})` : ""}. Open room ${room + 1}.`, `${it.label} (${it.s}–${it.e}): все залы заняты${heap.length > 1 ? ` (первый освободится в ${Math.min(...heap.slice(0, -1).map((h) => h.end))})` : ""}. Открываем зал ${room + 1}.`, `${it.label} (${it.s}–${it.e}): ყველა დარბაზი დაკავებულია${heap.length > 1 ? ` (პირველი ${Math.min(...heap.slice(0, -1).map((h) => h.end))}-ზე თავისუფლდება)` : ""}. ვხსნით დარბაზს ${room + 1}.`), 9);
    }
    roles[i] = "done";
  }
  push(tr(`${heap.length} rooms are enough — and necessary: at some moment ${heap.length} meetings overlap. O(n log n).`, `${heap.length} залов достаточно и необходимо: в какой-то момент пересекаются ${heap.length} встреч. O(n log n).`, `${heap.length} დარბაზი საკმარისი და აუცილებელია: რაღაც მომენტში ${heap.length} შეხვედრა ერთმანეთს ფარავს. O(n log n).`), 10);
  return frames;
}

/* ───────────── Huffman coding ───────────── */

export interface HuffState {
  forest: TNode[];
  roles: Record<string, Role>;
  codes?: { ch: string; freq: number; code: string }[];
  bits?: { fixed: number; huff: number };
}

export const HUFFMAN_CODE = `import heapq
from collections import Counter

def huffman(text):
    freq = Counter(text)
    heap = [(f, i, ch) for i, (ch, f) in enumerate(sorted(freq.items()))]
    heapq.heapify(heap)
    nxt = len(heap)
    while len(heap) > 1:
        f1, _, a = heapq.heappop(heap)       # two rarest trees
        f2, _, b = heapq.heappop(heap)
        heapq.heappush(heap, (f1 + f2, nxt, (a, b)))
        nxt += 1
    codes = {}
    def walk(node, code):
        if isinstance(node, str):
            codes[node] = code or "0"
            return
        walk(node[0], code + "0")
        walk(node[1], code + "1")
    walk(heap[0][2], "")
    return codes`;

export function huffmanCodes(text: string): Record<string, string> {
  const fr = trace(text);
  const last = fr[fr.length - 1].state;
  return Object.fromEntries((last.codes ?? []).map((c) => [c.ch, c.code]));
}

const show = (ch: string) => (ch === " " ? "␣" : ch);

function trace(text: string): Frame<HuffState>[] {
  const frames: Frame<HuffState>[] = [];
  const freq = new Map<string, number>();
  for (const ch of text) freq.set(ch, (freq.get(ch) ?? 0) + 1);
  const chars = [...freq.keys()].sort();
  type H = { f: number; i: number; node: TNode };
  const heap: H[] = chars.map((ch, i) => ({ f: freq.get(ch)!, i, node: { id: `l${ch}`, label: show(ch), sub: String(freq.get(ch)) } }));
  const order = () => heap.sort((a, b) => a.f - b.f || a.i - b.i);
  order();
  const push = (say: ReturnType<typeof tr>, line: number, roles: Record<string, Role> = {}, extra: Partial<HuffState> = {}) =>
    frames.push({ state: { forest: heap.map((h) => h.node), roles, ...extra }, say, line });
  push(tr(`Count each character in "${text}". Every character starts as its own one-node tree.`, `Считаем символы в "${text}". Каждый символ — отдельное дерево из одного узла.`, `ვითვლით სიმბოლოებს "${text}"-ში. ყოველი სიმბოლო ერთკვანძიანი ცალკე ხეა.`), 5);
  let nxt = heap.length;
  while (heap.length > 1) {
    order();
    const a = heap.shift()!;
    const b = heap.shift()!;
    const node: TNode = { id: `n${nxt}`, label: String(a.f + b.f), children: [a.node, b.node] };
    heap.push({ f: a.f + b.f, i: nxt, node });
    nxt++;
    order();
    push(tr(`Take the two rarest trees (${a.f} and ${b.f}) and join them under a new node of weight ${a.f + b.f}.`, `Берём два самых редких дерева (${a.f} и ${b.f}) и объединяем под новым узлом веса ${a.f + b.f}.`, `ვიღებთ ორ ყველაზე იშვიათ ხეს (${a.f} და ${b.f}) და ვაერთიანებთ ახალი კვანძის ქვეშ, წონით ${a.f + b.f}.`), 12, { [node.id]: "active", [a.node.id]: "compare", [b.node.id]: "compare" });
  }
  const codes: { ch: string; freq: number; code: string }[] = [];
  const walk = (n: TNode, code: string) => {
    if (!n.children) {
      const ch = n.id.slice(1);
      codes.push({ ch, freq: freq.get(ch)!, code: code || "0" });
      return;
    }
    walk(n.children[0]!, code + "0");
    walk(n.children[1]!, code + "1");
  };
  walk(heap[0].node, "");
  codes.sort((x, y) => x.code.length - y.code.length || x.ch.localeCompare(y.ch));
  const huff = codes.reduce((s, c) => s + c.freq * c.code.length, 0);
  const fixedBits = Math.max(1, Math.ceil(Math.log2(chars.length)));
  push(tr(`Read the codes off the tree: left = 0, right = 1. Frequent characters get short codes. Total ${huff} bits instead of ${fixedBits * text.length} with a fixed ${fixedBits}-bit code.`, `Читаем коды по дереву: влево = 0, вправо = 1. Частые символы получают короткие коды. Всего ${huff} бит вместо ${fixedBits * text.length} при фиксированных ${fixedBits} битах.`, `კოდებს ხიდან ვკითხულობთ: მარცხნივ = 0, მარჯვნივ = 1. ხშირ სიმბოლოებს მოკლე კოდი ერგებათ. სულ ${huff} ბიტი ${fixedBits * text.length}-ის ნაცვლად ფიქსირებული ${fixedBits}-ბიტიანი კოდით.`), 21, {}, { codes, bits: { fixed: fixedBits * text.length, huff } });
  return frames;
}

export const traceHuffman = trace;
