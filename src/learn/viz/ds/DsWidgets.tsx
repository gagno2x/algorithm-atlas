import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useI18n } from "../../../i18n/I18n";
import { SPRING } from "../../../motion/tokens";
import { Button } from "../../../ui/Button";
import { ROLE_COLOR, tr, type Frame, type Role } from "../core";
import { Player } from "../Player";
import { TreeView, type TNode } from "../TreeView";
import { GraphView } from "../GraphView";
import type { Graph } from "../algos/graphs";
import * as M from "./models";

type St<Mo> = { model: Mo; roles: Record<string, Role>; note?: string };
type F<Mo> = Frame<St<Mo>>;

const L = {
  value: tr("Value", "Значение", "მნიშვნელობა"),
  index: tr("Index", "Индекс", "ინდექსი"),
  key: tr("Key", "Ключ", "გასაღები"),
  word: tr("Word", "Слово", "სიტყვა"),
  priority: tr("Priority", "Приоритет", "პრიორიტეტი"),
  task: tr("Task", "Задача", "ამოცანა"),
  reset: tr("Reset", "Сбросить", "აღდგენა"),
  label: tr("Data structure playground", "Песочница структуры данных", "მონაცემთა სტრუქტურის სავარჯიშო"),
  empty: tr("empty", "пусто", "ცარიელი"),
};

/** Holds the current model and the frames of the last operation. */
function useDs<Mo>(initial: Mo, intro: ReturnType<typeof tr>) {
  const [frames, setFrames] = useState<F<Mo>[]>([{ state: { model: initial, roles: {} }, say: intro }]);
  const model = frames[frames.length - 1].state.model;
  const run = (fs: F<Mo>[]) => fs.length && setFrames(fs);
  const reset = () => setFrames([{ state: { model: initial, roles: {} }, say: intro }]);
  return { frames, model, run, reset };
}

function Field({ label, value, onChange, width = "6.5rem" }: { label: string; value: string; onChange: (v: string) => void; width?: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="t-small text-mist">{label}</span>
      <input className="viz-input code-font" style={{ width }} value={value} onChange={(e) => onChange(e.target.value)} spellCheck={false} />
    </label>
  );
}

function Op({ children, onClick, tone = "bead" }: { children: ReactNode; onClick: () => void; tone?: "bead" | "erase" | "lens" }) {
  return (
    <Button variant={tone === "erase" ? "erase" : "bead"} onClick={onClick} className="code-font text-[0.85rem]">
      {children}
    </Button>
  );
}

const num = (s: string, d = 0) => (Number.isFinite(parseInt(s, 10)) ? Math.max(-999, Math.min(999, parseInt(s, 10))) : d);
const roleBg = (r?: Role) => (r ? `color-mix(in srgb, ${ROLE_COLOR[r]} 22%, transparent)` : "rgb(238 243 255 / .04)");
const roleBd = (r?: Role) => (r ? ROLE_COLOR[r] : "rgb(238 243 255 / .16)");

function Cell({ v, role, dashed, sub }: { v: ReactNode; role?: Role; dashed?: boolean; sub?: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <motion.span
        layout
        transition={SPRING}
        className="t-data grid h-11 min-w-11 place-items-center rounded-[11px] border px-2 text-[0.95rem] text-glacier"
        style={{ borderColor: roleBd(role), background: roleBg(role), borderStyle: dashed ? "dashed" : "solid", opacity: dashed ? 0.55 : 1 }}
      >
        {v}
      </motion.span>
      {sub !== undefined && <span className="t-data text-[0.68rem] text-mist/70">{sub}</span>}
    </div>
  );
}

/* ───────────── Static array / dynamic array ───────────── */

export function DynArrayViz({ fixed = false }: { fixed?: boolean }) {
  const { lang } = useI18n();
  const init: M.DynArray = fixed ? { data: [7, 3, 9, 4, 1, null, null, null], size: 5 } : { data: [5, 8, null, null], size: 2 };
  const ds = useDs(init, fixed ? tr("An array is one block of memory: element i lives at start + i × size, so reading any index is O(1).", "Массив — один блок памяти: элемент i лежит по адресу начало + i × размер, поэтому чтение любого индекса — O(1).", "მასივი მეხსიერების ერთი ბლოკია: ელემენტი i დევს მისამართზე დასაწყისი + i × ზომა, ამიტომ ნებისმიერი ინდექსის წაკითხვა O(1)-ია.") : tr("A dynamic array (Python list) keeps spare capacity and doubles it when full.", "Динамический массив (list в Python) держит запас ёмкости и удваивает её при заполнении.", "დინამიკური მასივი (Python-ის list) ინახავს სათადარიგო ტევადობას და გავსებისას აორმაგებს."));
  const [v, setV] = useState("42");
  const [i, setI] = useState("1");
  const m = ds.model;
  const read = (): F<M.DynArray>[] => {
    const k = num(i);
    if (k < 0 || k >= m.size) return [{ state: { model: m, roles: {} }, say: tr(`Index ${k} is out of range.`, `Индекс ${k} вне диапазона.`, `ინდექსი ${k} დიაპაზონს გარეთაა.`) }];
    return [{ state: { model: m, roles: { [String(k)]: "found" } }, say: tr(`a[${k}] = ${m.data[k]}: one address calculation, no search. O(1).`, `a[${k}] = ${m.data[k]}: одно вычисление адреса, без поиска. O(1).`, `a[${k}] = ${m.data[k]}: მისამართის ერთი გამოთვლა, ძებნის გარეშე. O(1).`) }];
  };
  return (
    <Player
      label={L.label[lang]}
      autoPlay
      baseMs={650}
      frames={ds.frames}
      render={(s) => (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {s.model.data.map((x, k) => (
              <Cell key={k} v={k < s.model.size ? x : ""} role={s.roles[String(k)]} dashed={k >= s.model.size} sub={String(k)} />
            ))}
          </div>
          <p className="t-small text-mist">
            size <span className="t-data text-glacier">{s.model.size}</span> · capacity <span className="t-data text-glacier">{s.model.data.length}</span>
          </p>
        </div>
      )}
      input={
        <>
          <Field label={L.value[lang]} value={v} onChange={setV} />
          <Field label={L.index[lang]} value={i} onChange={setI} width="4.5rem" />
          <Op onClick={() => ds.run(read())}>a[{num(i)}]</Op>
          {!fixed && <Op onClick={() => ds.run(M.daAppend(m, num(v)))}>append({num(v)})</Op>}
          <Op onClick={() => ds.run(M.daInsert(m, num(i), num(v)))}>insert({num(i)}, {num(v)})</Op>
          <Op onClick={() => ds.run(M.daRemoveAt(m, num(i)))}>pop({num(i)})</Op>
          <Op tone="erase" onClick={ds.reset}>{L.reset[lang]}</Op>
        </>
      }
    />
  );
}

/* ───────────── Linked list ───────────── */

export function LinkedListViz() {
  const { lang } = useI18n();
  const ds = useDs<M.LList>({ nodes: [{ id: 1, v: 4 }, { id: 2, v: 9 }, { id: 3, v: 2 }], next: 4 }, tr("Each node stores a value and a pointer to the next node. Nodes can live anywhere in memory.", "Каждый узел хранит значение и указатель на следующий. Узлы могут лежать где угодно в памяти.", "ყოველი კვანძი ინახავს მნიშვნელობას და მიმთითებელს შემდეგზე. კვანძები მეხსიერებაში სადმე შეიძლება იყოს."));
  const [v, setV] = useState("7");
  const m = ds.model;
  return (
    <Player
      label={L.label[lang]}
      autoPlay
      baseMs={650}
      frames={ds.frames}
      render={(s) => (
        <div className="flex flex-wrap items-center gap-2 py-4">
          <span className="t-data rounded-md bg-[var(--accent)]/20 px-2 py-1 text-[0.78rem] font-semibold text-[var(--accent)]">head</span>
          <span className="text-mist">→</span>
          <AnimatePresence initial={false}>
            {s.model.nodes.map((n) => (
              <motion.div key={n.id} layout initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 14 }} transition={SPRING} className="flex items-center gap-2">
                <div className="flex overflow-hidden rounded-[11px] border" style={{ borderColor: roleBd(s.roles[String(n.id)]), background: roleBg(s.roles[String(n.id)]) }}>
                  <span className="t-data grid h-11 min-w-11 place-items-center px-2 text-glacier">{n.v}</span>
                  <span className="grid w-7 place-items-center border-l border-glacier/15 text-mist">•</span>
                </div>
                <span className="text-mist">→</span>
              </motion.div>
            ))}
          </AnimatePresence>
          <span className="t-data text-[0.85rem] text-mist">None</span>
        </div>
      )}
      input={
        <>
          <Field label={L.value[lang]} value={v} onChange={setV} />
          <Op onClick={() => ds.run(M.llPushFront(m, num(v)))}>push_front({num(v)})</Op>
          <Op onClick={() => ds.run(M.llAppend(m, num(v)))}>append({num(v)})</Op>
          <Op onClick={() => ds.run(M.llFind(m, num(v)))}>find({num(v)})</Op>
          <Op onClick={() => ds.run(M.llRemove(m, num(v)))}>remove({num(v)})</Op>
          <Op tone="erase" onClick={ds.reset}>{L.reset[lang]}</Op>
        </>
      }
    />
  );
}

/* ───────────── Stack and queue ───────────── */

export function StackQueueViz({ kind }: { kind: "stack" | "queue" }) {
  const { lang } = useI18n();
  type SQ = { items: { id: number; v: number }[]; next: number };
  const ds = useDs<SQ>(
    { items: [{ id: 1, v: 3 }, { id: 2, v: 8 }], next: 3 },
    kind === "stack" ? tr("A stack is last in, first out (LIFO): you only touch the top.", "Стек — «последним пришёл, первым ушёл» (LIFO): работаем только с вершиной.", "სტეკი — „ბოლოს შემოსული პირველი გადის“ (LIFO): მხოლოდ წვეროსთან ვმუშაობთ.") : tr("A queue is first in, first out (FIFO): add at the back, remove from the front.", "Очередь — «первым пришёл, первым ушёл» (FIFO): добавляем в конец, забираем из начала.", "რიგი — „პირველი შემოსული პირველი გადის“ (FIFO): ბოლოში ვამატებთ, თავიდან ვიღებთ."),
  );
  const [v, setV] = useState("5");
  const m = ds.model;
  const add = (): F<SQ>[] => {
    const it = { id: m.next, v: num(v) };
    const nm = { items: [...m.items, it], next: m.next + 1 };
    return [{ state: { model: nm, roles: { [String(it.id)]: "active" } }, say: kind === "stack" ? tr(`push(${it.v}): it goes on top. O(1).`, `push(${it.v}): кладём на вершину. O(1).`, `push(${it.v}): წვეროზე ვდებთ. O(1).`) : tr(`enqueue(${it.v}): it joins the back. O(1).`, `enqueue(${it.v}): встаёт в конец. O(1).`, `enqueue(${it.v}): ბოლოში დგება. O(1).`) }];
  };
  const remove = (): F<SQ>[] => {
    if (!m.items.length) return [{ state: { model: m, roles: {} }, say: kind === "stack" ? tr("pop() on an empty stack: error (stack underflow).", "pop() на пустом стеке: ошибка.", "pop() ცარიელ სტეკზე: შეცდომა.") : tr("dequeue() on an empty queue: error.", "dequeue() на пустой очереди: ошибка.", "dequeue() ცარიელ რიგზე: შეცდომა.") }];
    const it = kind === "stack" ? m.items[m.items.length - 1] : m.items[0];
    return [
      { state: { model: m, roles: { [String(it.id)]: "found" } }, say: kind === "stack" ? tr(`pop(): the top is ${it.v}, the last one pushed.`, `pop(): на вершине ${it.v} — последний добавленный.`, `pop(): წვეროზეა ${it.v} — ბოლოს დამატებული.`) : tr(`dequeue(): the front is ${it.v}, the one waiting longest.`, `dequeue(): впереди ${it.v} — тот, кто ждёт дольше всех.`, `dequeue(): თავშია ${it.v} — ყველაზე დიდხანს მომლოდინე.`) },
      { state: { model: { items: m.items.filter((x) => x !== it), next: m.next }, roles: {} }, say: tr(`Removed ${it.v}. O(1).`, `Убрали ${it.v}. O(1).`, `ამოვიღეთ ${it.v}. O(1).`) },
    ];
  };
  const peek = (): F<SQ>[] => {
    const it = kind === "stack" ? m.items[m.items.length - 1] : m.items[0];
    return [{ state: { model: m, roles: it ? { [String(it.id)]: "compare" } : {} }, say: it ? tr(`peek(): ${it.v}, without removing it.`, `peek(): ${it.v}, не удаляя.`, `peek(): ${it.v}, წაშლის გარეშე.`) : tr("Empty.", "Пусто.", "ცარიელია.") }];
  };
  return (
    <Player
      label={L.label[lang]}
      autoPlay
      frames={ds.frames}
      render={(s) =>
        kind === "stack" ? (
          <div className="flex items-end gap-4 py-2">
            <div className="flex w-28 flex-col-reverse gap-1.5 rounded-b-[14px] border-x-2 border-b-2 border-glacier/20 p-2" style={{ minHeight: 180 }}>
              <AnimatePresence initial={false}>
                {s.model.items.map((it) => (
                  <motion.div key={it.id} layout initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={SPRING}>
                    <div className="t-data grid h-10 place-items-center rounded-[9px] border text-glacier" style={{ borderColor: roleBd(s.roles[String(it.id)]), background: roleBg(s.roles[String(it.id)]) }}>
                      {it.v}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <span className="t-small pb-2 text-mist">← top</span>
          </div>
        ) : (
          <div className="flex items-center gap-3 py-8">
            <span className="t-small text-mist">front →</span>
            <div className="flex min-h-14 min-w-40 gap-1.5 rounded-[14px] border-y-2 border-glacier/20 px-2 py-1.5">
              <AnimatePresence initial={false}>
                {s.model.items.map((it) => (
                  <motion.div key={it.id} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={SPRING}>
                    <div className="t-data grid h-10 min-w-10 place-items-center rounded-[9px] border px-2 text-glacier" style={{ borderColor: roleBd(s.roles[String(it.id)]), background: roleBg(s.roles[String(it.id)]) }}>
                      {it.v}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <span className="t-small text-mist">← back</span>
          </div>
        )
      }
      input={
        <>
          <Field label={L.value[lang]} value={v} onChange={setV} />
          <Op onClick={() => ds.run(add())}>{kind === "stack" ? `push(${num(v)})` : `enqueue(${num(v)})`}</Op>
          <Op onClick={() => ds.run(remove())}>{kind === "stack" ? "pop()" : "dequeue()"}</Op>
          <Op onClick={() => ds.run(peek())}>peek()</Op>
          <Op tone="erase" onClick={ds.reset}>{L.reset[lang]}</Op>
        </>
      }
    />
  );
}

/* ───────────── Hash table and set ───────────── */

export function HashViz({ set = false }: { set?: boolean }) {
  const { lang } = useI18n();
  const init: M.HashTable = { buckets: Array.from({ length: 5 }, () => []), size: 0 };
  const seeded = ["cat", "dog", "owl"].reduce((acc, k, i) => M.htPut(acc, k, set ? "" : String(i + 1), set).at(-1)!.state.model, init);
  const ds = useDs(seeded, set ? tr("A hash set stores keys in buckets chosen by a hash function, so membership checks are O(1) on average.", "Хеш-множество хранит ключи в корзинах, выбранных хеш-функцией, поэтому проверка принадлежности — O(1) в среднем.", "ჰეშ-სიმრავლე გასაღებებს ჰეშ-ფუნქციით არჩეულ კალათებში ინახავს, ამიტომ კუთვნილების შემოწმება საშუალოდ O(1)-ია.") : tr("A hash table turns a key into a bucket number. Keys that land in the same bucket form a chain.", "Хеш-таблица превращает ключ в номер корзины. Ключи с одной корзиной образуют цепочку.", "ჰეშ-ცხრილი გასაღებს კალათის ნომრად აქცევს. ერთ კალათაში მოხვედრილი გასაღებები ჯაჭვს ქმნის."));
  const [k, setK] = useState("cow");
  const [v, setV] = useState("4");
  const m = ds.model;
  return (
    <Player
      label={L.label[lang]}
      autoPlay
      baseMs={800}
      frames={ds.frames}
      render={(s) => (
        <div className="flex flex-col gap-1.5">
          {s.model.buckets.map((chain, b) => (
            <div key={b} className="flex items-center gap-2">
              <span className="t-data w-10 rounded-[8px] border px-1.5 py-1.5 text-center text-[0.8rem] text-mist" style={{ borderColor: roleBd(s.roles[`b${b}`]), background: roleBg(s.roles[`b${b}`]) }}>
                {b}
              </span>
              {chain.length === 0 && <span className="t-small text-mist/50">—</span>}
              {chain.map((e, i) => (
                <span key={e.k} className="flex items-center gap-2">
                  {i > 0 && <span className="text-mist/60">→</span>}
                  <span className="t-data rounded-[9px] border px-2.5 py-1.5 text-[0.85rem] text-glacier" style={{ borderColor: roleBd(s.roles[`b${b}:${i}`]), background: roleBg(s.roles[`b${b}:${i}`]) }}>
                    {set ? e.k : `${e.k}: ${e.v}`}
                  </span>
                </span>
              ))}
            </div>
          ))}
          <p className="t-small mt-2 text-mist">
            n = <span className="t-data text-glacier">{s.model.size}</span> · buckets = <span className="t-data text-glacier">{s.model.buckets.length}</span> · load = <span className="t-data text-glacier">{(s.model.size / s.model.buckets.length).toFixed(2)}</span>
          </p>
        </div>
      )}
      input={
        <>
          <Field label={L.key[lang]} value={k} onChange={(x) => setK(x.slice(0, 8))} />
          {!set && <Field label={L.value[lang]} value={v} onChange={setV} width="4.5rem" />}
          <Op onClick={() => k && ds.run(M.htPut(m, k, v, set))}>{set ? `add("${k}")` : `put("${k}", ${v})`}</Op>
          <Op onClick={() => k && ds.run(M.htGet(m, k))}>{set ? `"${k}" in s` : `get("${k}")`}</Op>
          <Op onClick={() => k && ds.run(M.htDelete(m, k))}>{set ? `remove("${k}")` : `del("${k}")`}</Op>
          <Op tone="erase" onClick={ds.reset}>{L.reset[lang]}</Op>
        </>
      }
    />
  );
}

/* ───────────── Binary search tree ───────────── */

export function BstViz() {
  const { lang } = useI18n();
  const seeded = [50, 30, 70, 20, 40, 60, 80].reduce((acc, x) => M.bstInsert(acc, x).at(-1)!.state.model, { root: null, next: 1 } as M.BST);
  const ds = useDs(seeded, tr("Every node: smaller values to the left, larger to the right. Search follows one path from the root.", "В каждом узле: меньшие значения слева, большие справа. Поиск идёт по одному пути от корня.", "ყოველ კვანძში: მცირე მნიშვნელობები მარცხნივ, დიდი — მარჯვნივ. ძებნა ფესვიდან ერთ გზას მიჰყვება."));
  const [v, setV] = useState("45");
  const m = ds.model;
  return (
    <Player
      label={L.label[lang]}
      autoPlay
      baseMs={700}
      frames={ds.frames}
      render={(s) => (
        <div className="flex flex-col gap-3">
          <TreeView roots={[M.bstToTree(s.model.root)]} roles={s.roles} label="binary search tree" />
          <p className="t-small text-mist">
            in-order: <span className="t-data text-glacier">{M.bstInorder(s.model.root).join(" ") || "—"}</span> · height <span className="t-data text-glacier">{M.bstHeight(s.model.root)}</span>
          </p>
        </div>
      )}
      input={
        <>
          <Field label={L.value[lang]} value={v} onChange={setV} />
          <Op onClick={() => ds.run(M.bstInsert(m, num(v)))}>insert({num(v)})</Op>
          <Op onClick={() => ds.run(M.bstSearch(m, num(v)))}>search({num(v)})</Op>
          <Op onClick={() => ds.run(M.bstDelete(m, num(v)))}>delete({num(v)})</Op>
          <Op onClick={() => ds.run([1, 2, 3, 4, 5, 6].reduce<F<M.BST>[]>((acc, x) => [...acc, ...M.bstInsert(acc.at(-1)?.state.model ?? { root: null, next: 1 }, x)], []))}>1…6 sorted</Op>
          <Op tone="erase" onClick={ds.reset}>{L.reset[lang]}</Op>
        </>
      }
    />
  );
}

/* ───────────── Heap / priority queue ───────────── */

function heapTree(a: M.Heap["a"], i = 0): TNode | null {
  if (i >= a.length) return null;
  const l = heapTree(a, 2 * i + 1);
  const r = heapTree(a, 2 * i + 2);
  return { id: String(i), label: String(a[i].v), sub: a[i].label, children: l || r ? [l, r] : undefined };
}

export function HeapViz({ pq = false }: { pq?: boolean }) {
  const { lang } = useI18n();
  const start = pq ? [[3, "email"], [1, "fire"], [4, "lunch"], [2, "call"]] : [[7], [3], [9], [1], [5]];
  const seeded = start.reduce((acc, [x, lab]) => M.heapPush(acc, x as number, lab as string | undefined).at(-1)!.state.model, { a: [] } as M.Heap);
  const ds = useDs(seeded, pq ? tr("A priority queue always serves the most urgent item first (here: smallest number). It is usually built on a binary heap.", "Очередь с приоритетом всегда выдаёт самый срочный элемент (здесь — с наименьшим числом). Обычно её строят на двоичной куче.", "პრიორიტეტული რიგი ყოველთვის ყველაზე სასწრაფოს გასცემს (აქ — უმცირესი რიცხვით). ჩვეულებრივ ორობით გროვაზეა აგებული.") : tr("A min-heap is a complete binary tree stored in an array: every parent ≤ its children, so the minimum sits at index 0.", "Min-куча — полное двоичное дерево в массиве: каждый родитель ≤ потомков, поэтому минимум в индексе 0.", "min-გროვა მასივში შენახული სრული ორობითი ხეა: ყოველი მშობელი ≤ შვილებზე, ამიტომ მინიმუმი ინდექს 0-ზეა."));
  const [v, setV] = useState("2");
  const [t, setT] = useState("homework");
  const m = ds.model;
  return (
    <Player
      label={L.label[lang]}
      autoPlay
      baseMs={750}
      frames={ds.frames}
      render={(s) => (
        <div className="flex flex-col gap-4">
          <TreeView roots={[heapTree(s.model.a)]} roles={s.roles} label="heap" />
          <div className="flex flex-wrap gap-1.5">
            {s.model.a.map((x, k) => (
              <Cell key={k} v={pq ? `${x.v}·${x.label}` : x.v} role={s.roles[String(k)]} sub={String(k)} />
            ))}
          </div>
        </div>
      )}
      input={
        <>
          <Field label={pq ? L.priority[lang] : L.value[lang]} value={v} onChange={setV} width="5rem" />
          {pq && <Field label={L.task[lang]} value={t} onChange={(x) => setT(x.slice(0, 10))} width="8rem" />}
          <Op onClick={() => ds.run(M.heapPush(m, num(v), pq ? t || "task" : undefined))}>{pq ? `push(${num(v)}, "${t}")` : `push(${num(v)})`}</Op>
          <Op onClick={() => ds.run(M.heapPop(m))}>pop()</Op>
          <Op tone="erase" onClick={ds.reset}>{L.reset[lang]}</Op>
        </>
      }
    />
  );
}

/* ───────────── Trie ───────────── */

export function TrieViz() {
  const { lang } = useI18n();
  const ds = useDs<M.Trie>({ words: ["car", "cart", "cat", "dog"] }, tr("A trie stores words letter by letter; words with a common prefix share the path. • marks the end of a word.", "Префиксное дерево хранит слова по буквам; слова с общим префиксом делят путь. • отмечает конец слова.", "პრეფიქსული ხე სიტყვებს ასო-ასო ინახავს; საერთო პრეფიქსის მქონე სიტყვები გზას იზიარებენ. • სიტყვის ბოლოს აღნიშნავს."));
  const [w, setW] = useState("care");
  const m = ds.model;
  const clean = w.toLowerCase().replace(/[^a-z]/g, "").slice(0, 8);
  return (
    <Player
      label={L.label[lang]}
      autoPlay
      baseMs={650}
      frames={ds.frames}
      render={(s) => <TreeView roots={[M.trieToTree(s.model.words, s.model.partial)]} roles={s.roles} label="trie" />}
      input={
        <>
          <Field label={L.word[lang]} value={w} onChange={setW} width="8rem" />
          <Op onClick={() => clean && ds.run(M.trieInsert(m, clean))}>insert("{clean}")</Op>
          <Op onClick={() => clean && ds.run(M.triePrefix(m, clean))}>starts_with("{clean}")</Op>
          <Op tone="erase" onClick={ds.reset}>{L.reset[lang]}</Op>
        </>
      }
    />
  );
}

/* ───────────── Union–Find ───────────── */

export function UnionFindViz() {
  const { lang } = useI18n();
  const n = 8;
  const ds = useDs<M.UF>({ parent: Array.from({ length: n }, (_, i) => i), size: new Array(n).fill(1) }, tr("Union–Find tracks which elements are connected. Each set is a tree; its root is the set's name.", "Система непересекающихся множеств отслеживает, какие элементы связаны. Каждое множество — дерево, его корень — имя множества.", "თანაუკვეთი სიმრავლეები აკონტროლებს, რომელი ელემენტებია დაკავშირებული. ყოველი სიმრავლე ხეა, მისი ფესვი — სიმრავლის სახელი."));
  const [a, setA] = useState("1");
  const [b, setB] = useState("2");
  const m = ds.model;
  const ok = (x: number) => Math.max(0, Math.min(n - 1, x));
  return (
    <Player
      label={L.label[lang]}
      autoPlay
      baseMs={700}
      frames={ds.frames}
      render={(s) => (
        <div className="flex flex-col gap-4">
          <TreeView roots={M.ufToForest(s.model)} roles={s.roles} label="union-find forest" />
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="t-small mr-1 text-mist">parent</span>
            {s.model.parent.map((p, i) => (
              <Cell key={i} v={p} role={s.roles[String(i)]} sub={String(i)} />
            ))}
          </div>
        </div>
      )}
      input={
        <>
          <Field label="a (0–7)" value={a} onChange={setA} width="4.5rem" />
          <Field label="b (0–7)" value={b} onChange={setB} width="4.5rem" />
          <Op onClick={() => ds.run(M.ufUnion(m, ok(num(a)), ok(num(b))))}>union({ok(num(a))}, {ok(num(b))})</Op>
          <Op onClick={() => ds.run(M.ufFind(m, ok(num(a))))}>find({ok(num(a))})</Op>
          <Op tone="erase" onClick={ds.reset}>{L.reset[lang]}</Op>
        </>
      }
    />
  );
}

/* ───────────── Graph representations ───────────── */

export function GraphRepViz() {
  const { lang } = useI18n();
  const names = "ABCDE".split("");
  const pos = [[10, 50], [35, 12], [35, 88], [68, 30], [92, 70]].map(([x, y]) => ({ x, y }));
  const [edges, setEdges] = useState<[number, number][]>([[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]]);
  const [directed, setDirected] = useState(false);
  const [u, setU] = useState("A");
  const [v, setV] = useState("E");
  const g: Graph = { names, pos, edges: edges.map(([a, b]) => ({ u: a, v: b, w: 1 })), directed, weighted: false };
  const has = (a: number, b: number) => edges.some(([x, y]) => (x === a && y === b) || (!directed && x === b && y === a));
  const iu = names.indexOf(u.toUpperCase());
  const iv = names.indexOf(v.toUpperCase());
  return (
    <figure className="viz glass-stack flex flex-col gap-5 rounded-[26px] p-4 sm:p-6" aria-label={L.label[lang]}>
      <div className="flex flex-wrap items-end gap-3">
        <Field label="u" value={u} onChange={(x) => setU(x.slice(0, 1))} width="3.5rem" />
        <Field label="v" value={v} onChange={(x) => setV(x.slice(0, 1))} width="3.5rem" />
        <Op onClick={() => iu >= 0 && iv >= 0 && iu !== iv && !has(iu, iv) && setEdges([...edges, [iu, iv]])}>add_edge({u.toUpperCase()}, {v.toUpperCase()})</Op>
        <Op onClick={() => setEdges(edges.filter(([x, y]) => !((x === iu && y === iv) || (!directed && x === iv && y === iu))))}>remove_edge({u.toUpperCase()}, {v.toUpperCase()})</Op>
        <Button variant="toggle" aria-pressed={directed} onClick={() => setDirected(!directed)}>
          {lang === "ru" ? "Ориентированный" : lang === "ka" ? "მიმართული" : "Directed"}
        </Button>
      </div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="viz-stage rounded-[18px] p-3">
          <GraphView g={g} s={{ roles: {}, edgeRoles: {} }} />
        </div>
        <div className="flex flex-col gap-4">
          <div className="rounded-[14px] border border-glacier/10 bg-ink/35 p-3">
            <p className="t-small mb-2 text-mist">{lang === "ru" ? "Список смежности" : lang === "ka" ? "მოსაზღვრეობის სია" : "Adjacency list"} · O(V + E)</p>
            {names.map((n, i) => (
              <p key={n} className="t-data text-[0.85rem] text-glacier">
                {n}: [{names.filter((_, j) => has(i, j)).join(", ")}]
              </p>
            ))}
          </div>
          <div className="rounded-[14px] border border-glacier/10 bg-ink/35 p-3">
            <p className="t-small mb-2 text-mist">{lang === "ru" ? "Матрица смежности" : lang === "ka" ? "მოსაზღვრეობის მატრიცა" : "Adjacency matrix"} · O(V²)</p>
            <table className="t-data text-[0.82rem]">
              <tbody>
                <tr>
                  <td />
                  {names.map((n) => (
                    <td key={n} className="w-7 text-center text-mist">
                      {n}
                    </td>
                  ))}
                </tr>
                {names.map((n, i) => (
                  <tr key={n}>
                    <td className="pr-2 text-mist">{n}</td>
                    {names.map((_, j) => (
                      <td key={j} className="w-7 text-center" style={{ color: has(i, j) ? "#5EE6C1" : "rgb(167 179 209 / .45)" }}>
                        {has(i, j) ? 1 : 0}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <figcaption className="t-small text-mist">
        {lang === "ru"
          ? "Список хранит только существующие рёбра — хорош для разреженных графов. Матрица отвечает «есть ли ребро u–v?» за O(1), но занимает V² ячеек."
          : lang === "ka"
            ? "სია მხოლოდ არსებულ წიბოებს ინახავს — კარგია იშვიათი გრაფებისთვის. მატრიცა კითხვას „არის თუ არა წიბო u–v?“ O(1)-ში პასუხობს, მაგრამ V² უჯრას იკავებს."
            : "The list stores only edges that exist — good for sparse graphs. The matrix answers “is there an edge u–v?” in O(1) but always takes V² cells."}
      </figcaption>
    </figure>
  );
}
