import { tr, type Frame, type Role } from "../core";
import type { TNode } from "../TreeView";

/**
 * Pure models of the data structures. Every operation returns the frames that show
 * what happens inside, and the last frame's `model` is the new state.
 */

type Fr<M> = Frame<{ model: M; roles: Record<string, Role>; note?: string }>;
const fr = <M,>(model: M, roles: Record<string, Role>, say: ReturnType<typeof tr>, note?: string): Fr<M> => ({ state: { model, roles, note }, say });

/* ───────────── Dynamic array ───────────── */

export interface DynArray {
  data: (number | null)[];
  size: number;
}

export function daAppend(m: DynArray, x: number): Fr<DynArray>[] {
  const out: Fr<DynArray>[] = [];
  let cur = m;
  if (m.size === m.data.length) {
    const cap = Math.max(1, m.data.length * 2);
    out.push(fr(cur, Object.fromEntries(m.data.map((_, i) => [String(i), "swap" as Role])), tr(`Full (size ${m.size} = capacity ${m.data.length}). Allocate a new block of capacity ${cap} and copy ${m.size} elements: O(n) this time.`, `Заполнен (размер ${m.size} = ёмкость ${m.data.length}). Выделяем новый блок ёмкостью ${cap} и копируем ${m.size} элементов: в этот раз O(n).`, `სავსეა (ზომა ${m.size} = ტევადობა ${m.data.length}). ვიღებთ ახალ ბლოკს ტევადობით ${cap} და ვაკოპირებთ ${m.size} ელემენტს: ამჯერად O(n).`)));
    cur = { data: [...m.data, ...new Array(cap - m.data.length).fill(null)], size: m.size };
    out.push(fr(cur, Object.fromEntries(m.data.map((_, i) => [String(i), "done" as Role])), tr(`Copied. Doubling means this happens rarely: n appends cost O(n) in total, O(1) amortized each.`, `Скопировано. Удвоение означает, что это редкость: n добавлений стоят O(n) суммарно, O(1) амортизированно на каждое.`, `დაკოპირდა. გაორმაგება ნიშნავს, რომ ეს იშვიათად ხდება: n დამატება ჯამში O(n) ღირს, თითო — ამორტიზებულად O(1).`)));
  }
  const data = [...cur.data];
  data[cur.size] = x;
  const next = { data, size: cur.size + 1 };
  out.push(fr(next, { [String(cur.size)]: "active" }, tr(`Write ${x} at index ${cur.size}. Size ${next.size}, capacity ${data.length}.`, `Пишем ${x} в индекс ${cur.size}. Размер ${next.size}, ёмкость ${data.length}.`, `${x}-ს ვწერთ ინდექსზე ${cur.size}. ზომა ${next.size}, ტევადობა ${data.length}.`)));
  return out;
}

export function daInsert(m: DynArray, i: number, x: number): Fr<DynArray>[] {
  i = Math.max(0, Math.min(m.size, i));
  if (m.size === m.data.length) {
    const grow = daAppend(m, 0);
    const grown = grow[grow.length - 2]?.state.model ?? m;
    return [...grow.slice(0, -1), ...daInsert({ data: grown.data, size: m.size }, i, x)];
  }
  const out: Fr<DynArray>[] = [];
  const data = [...m.data];
  for (let k = m.size; k > i; k--) {
    data[k] = data[k - 1];
    out.push(fr({ data: [...data], size: m.size }, { [String(k)]: "swap" }, tr(`Shift ${data[k]} right to index ${k}.`, `Сдвигаем ${data[k]} вправо на индекс ${k}.`, `${data[k]}-ს მარჯვნივ, ინდექსზე ${k} ვწევთ.`)));
  }
  data[i] = x;
  out.push(fr({ data, size: m.size + 1 }, { [String(i)]: "active" }, tr(`Write ${x} at index ${i}. Inserting in the middle moved ${m.size - i} elements: O(n).`, `Пишем ${x} в индекс ${i}. Вставка в середину сдвинула ${m.size - i} элементов: O(n).`, `${x}-ს ვწერთ ინდექსზე ${i}. შუაში ჩასმამ ${m.size - i} ელემენტი გადაწია: O(n).`)));
  return out;
}

export function daRemoveAt(m: DynArray, i: number): Fr<DynArray>[] {
  if (i < 0 || i >= m.size) return [fr(m, {}, tr(`Index ${i} is out of range (size ${m.size}): IndexError.`, `Индекс ${i} вне диапазона (размер ${m.size}): IndexError.`, `ინდექსი ${i} დიაპაზონს გარეთაა (ზომა ${m.size}): IndexError.`))];
  const out: Fr<DynArray>[] = [fr(m, { [String(i)]: "swap" }, tr(`Remove index ${i} (${m.data[i]}).`, `Удаляем индекс ${i} (${m.data[i]}).`, `ვშლით ინდექსს ${i} (${m.data[i]}).`))];
  const data = [...m.data];
  for (let k = i; k < m.size - 1; k++) {
    data[k] = data[k + 1];
    out.push(fr({ data: [...data], size: m.size }, { [String(k)]: "compare" }, tr(`Shift ${data[k]} left to index ${k}.`, `Сдвигаем ${data[k]} влево на индекс ${k}.`, `${data[k]}-ს მარცხნივ, ინდექსზე ${k} ვწევთ.`)));
  }
  data[m.size - 1] = null;
  out.push(fr({ data, size: m.size - 1 }, {}, tr(`Done: size ${m.size - 1}. Removing from the end would be O(1); from the front, O(n).`, `Готово: размер ${m.size - 1}. Удаление с конца — O(1), с начала — O(n).`, `მზადაა: ზომა ${m.size - 1}. ბოლოდან წაშლა O(1)-ია, თავიდან — O(n).`)));
  return out;
}

/* ───────────── Linked list ───────────── */

export interface LList {
  nodes: { id: number; v: number }[];
  next: number;
}

export function llPushFront(m: LList, v: number): Fr<LList>[] {
  const node = { id: m.next, v };
  const next = { nodes: [node, ...m.nodes], next: m.next + 1 };
  return [
    fr({ nodes: [...m.nodes], next: m.next }, m.nodes[0] ? { [String(m.nodes[0].id)]: "compare" } : {}, tr(`Create a node ${v} whose next pointer is the current head.`, `Создаём узел ${v}, его next указывает на текущую голову.`, `ვქმნით კვანძს ${v}, რომლის next მიმდინარე თავზე მიუთითებს.`)),
    fr(next, { [String(node.id)]: "active" }, tr(`Move head to the new node. Two pointer changes, no shifting: O(1).`, `Переносим head на новый узел. Два изменения указателей, без сдвигов: O(1).`, `head ახალ კვანძზე გადაგვაქვს. ორი მიმთითებლის ცვლილება, წანაცვლების გარეშე: O(1).`)),
  ];
}

export function llAppend(m: LList, v: number): Fr<LList>[] {
  const out: Fr<LList>[] = [];
  m.nodes.forEach((n) => out.push(fr(m, { [String(n.id)]: "compare" }, tr(`Walk to the tail: at ${n.v}.`, `Идём к хвосту: в узле ${n.v}.`, `კუდამდე მივდივართ: კვანძში ${n.v}.`))));
  const node = { id: m.next, v };
  out.push(fr({ nodes: [...m.nodes, node], next: m.next + 1 }, { [String(node.id)]: "active" }, tr(`Link the tail to ${v}. Without a tail pointer, appending walks the whole list: O(n).`, `Присоединяем ${v} к хвосту. Без указателя на хвост добавление в конец проходит весь список: O(n).`, `კუდს ${v}-ს ვაბამთ. კუდის მიმთითებლის გარეშე ბოლოში დამატება მთელ სიას გაივლის: O(n).`)));
  return out;
}

export function llFind(m: LList, v: number): Fr<LList>[] {
  const out: Fr<LList>[] = [];
  for (const n of m.nodes) {
    if (n.v === v) {
      out.push(fr(m, { [String(n.id)]: "found" }, tr(`Found ${v}. Lists have no index: reaching the k-th node always walks k steps.`, `Нашли ${v}. У списка нет индексов: до k-го узла всегда k шагов.`, `ვიპოვეთ ${v}. სიას ინდექსი არ აქვს: k-ურ კვანძამდე ყოველთვის k ნაბიჯია.`)));
      return out;
    }
    out.push(fr(m, { [String(n.id)]: "compare" }, tr(`${n.v} ≠ ${v}, follow next.`, `${n.v} ≠ ${v}, идём по next.`, `${n.v} ≠ ${v}, next-ს მივყვებით.`)));
  }
  out.push(fr(m, {}, tr(`Reached None: ${v} is not in the list.`, `Дошли до None: ${v} нет в списке.`, `None-მდე მივედით: ${v} სიაში არ არის.`)));
  return out;
}

export function llRemove(m: LList, v: number): Fr<LList>[] {
  const out: Fr<LList>[] = [];
  const idx = m.nodes.findIndex((n) => n.v === v);
  m.nodes.slice(0, Math.max(0, idx === -1 ? m.nodes.length : idx)).forEach((n) => out.push(fr(m, { [String(n.id)]: "compare" }, tr(`${n.v} ≠ ${v}, keep walking (remember the previous node).`, `${n.v} ≠ ${v}, идём дальше (запоминаем предыдущий узел).`, `${n.v} ≠ ${v}, ვაგრძელებთ (წინა კვანძს ვიმახსოვრებთ).`))));
  if (idx === -1) {
    out.push(fr(m, {}, tr(`${v} is not in the list; nothing to remove.`, `${v} нет в списке; удалять нечего.`, `${v} სიაში არ არის; წასაშლელი არაფერია.`)));
    return out;
  }
  const target = m.nodes[idx];
  out.push(fr(m, { [String(target.id)]: "swap", ...(idx > 0 ? { [String(m.nodes[idx - 1].id)]: "active" as Role } : {}) }, idx > 0 ? tr(`Point ${m.nodes[idx - 1].v}.next past ${v} to ${m.nodes[idx + 1]?.v ?? "None"}.`, `Перенаправляем ${m.nodes[idx - 1].v}.next мимо ${v} на ${m.nodes[idx + 1]?.v ?? "None"}.`, `${m.nodes[idx - 1].v}.next ${v}-ს გვერდის ავლით ${m.nodes[idx + 1]?.v ?? "None"}-ზე მივმართავთ.`) : tr(`${v} is the head: move head to the next node.`, `${v} — голова: переносим head на следующий узел.`, `${v} თავია: head შემდეგ კვანძზე გადაგვაქვს.`)));
  out.push(fr({ nodes: m.nodes.filter((_, i) => i !== idx), next: m.next }, {}, tr(`Unlinked. No elements moved — only one pointer changed.`, `Отсоединён. Ни один элемент не сдвинут — изменён один указатель.`, `მოიხსნა. არცერთი ელემენტი არ გადაადგილებულა — მხოლოდ ერთი მიმთითებელი შეიცვალა.`)));
  return out;
}

/* ───────────── Hash table (separate chaining) ───────────── */

export interface HashTable {
  buckets: { k: string; v: string }[][];
  size: number;
}

export function hashOf(key: string, m: number): { sum: number; h: number } {
  let sum = 0;
  for (const ch of key) sum += ch.charCodeAt(0);
  return { sum, h: sum % m };
}

const B = (b: number, i?: number) => (i === undefined ? `b${b}` : `b${b}:${i}`);

export function htPut(m: HashTable, k: string, v: string, set = false): Fr<HashTable>[] {
  const out: Fr<HashTable>[] = [];
  const n = m.buckets.length;
  const { sum, h } = hashOf(k, n);
  out.push(fr(m, { [B(h)]: "active" }, tr(`hash("${k}") = sum of character codes ${sum}; ${sum} mod ${n} = bucket ${h}.`, `hash("${k}") = сумма кодов символов ${sum}; ${sum} mod ${n} = корзина ${h}.`, `hash("${k}") = სიმბოლოთა კოდების ჯამი ${sum}; ${sum} mod ${n} = კალათა ${h}.`)));
  const chain = m.buckets[h];
  for (let i = 0; i < chain.length; i++) {
    if (chain[i].k === k) {
      if (set) {
        out.push(fr(m, { [B(h, i)]: "found" }, tr(`"${k}" is already in the set: nothing changes.`, `"${k}" уже есть в множестве: ничего не меняется.`, `"${k}" სიმრავლეში უკვე არის: არაფერი იცვლება.`)));
        return out;
      }
      const buckets = m.buckets.map((c) => c.map((e) => ({ ...e })));
      buckets[h][i].v = v;
      out.push(fr({ buckets, size: m.size }, { [B(h, i)]: "swap" }, tr(`Key "${k}" exists in the chain: overwrite its value with ${v}.`, `Ключ "${k}" уже в цепочке: перезаписываем значение на ${v}.`, `გასაღები "${k}" ჯაჭვში უკვე არის: მნიშვნელობას ${v}-ით ვცვლით.`)));
      return out;
    }
    out.push(fr(m, { [B(h, i)]: "compare" }, tr(`Compare with "${chain[i].k}": different key (a collision).`, `Сравниваем с "${chain[i].k}": другой ключ (коллизия).`, `ვადარებთ "${chain[i].k}"-ს: სხვა გასაღებია (კოლიზია).`)));
  }
  let buckets = m.buckets.map((c) => c.map((e) => ({ ...e })));
  buckets[h].push({ k, v });
  let next: HashTable = { buckets, size: m.size + 1 };
  out.push(fr(next, { [B(h, buckets[h].length - 1)]: "active" }, tr(`Add "${k}" to the end of bucket ${h}. Load factor ${next.size}/${n} = ${(next.size / n).toFixed(2)}.`, `Добавляем "${k}" в конец корзины ${h}. Коэффициент заполнения ${next.size}/${n} = ${(next.size / n).toFixed(2)}.`, `"${k}"-ს კალათა ${h}-ის ბოლოში ვამატებთ. შევსების კოეფიციენტი ${next.size}/${n} = ${(next.size / n).toFixed(2)}.`)));
  if (next.size / n > 0.75 && n < 23) {
    const m2 = n === 5 ? 11 : 23;
    buckets = Array.from({ length: m2 }, () => []);
    next.buckets.flat().forEach((e) => buckets[hashOf(e.k, m2).h].push(e));
    next = { buckets, size: next.size };
    out.push(fr(next, {}, tr(`Load factor above 0.75: resize to ${m2} buckets and rehash every key. Chains stay short, so lookups stay O(1) on average.`, `Заполнение выше 0.75: увеличиваем до ${m2} корзин и перехешируем все ключи. Цепочки остаются короткими, поиск — O(1) в среднем.`, `შევსება 0.75-ს აღემატება: ${m2} კალათამდე ვზრდით და ყველა გასაღებს ხელახლა ვჰეშავთ. ჯაჭვები მოკლე რჩება, ძებნა საშუალოდ O(1)-ია.`)));
  }
  return out;
}

export function htGet(m: HashTable, k: string): Fr<HashTable>[] {
  const n = m.buckets.length;
  const { sum, h } = hashOf(k, n);
  const out: Fr<HashTable>[] = [fr(m, { [B(h)]: "active" }, tr(`hash("${k}") = ${sum} mod ${n} = ${h}: only bucket ${h} needs checking.`, `hash("${k}") = ${sum} mod ${n} = ${h}: проверяем только корзину ${h}.`, `hash("${k}") = ${sum} mod ${n} = ${h}: მხოლოდ კალათა ${h}-ს ვამოწმებთ.`))];
  const chain = m.buckets[h];
  for (let i = 0; i < chain.length; i++) {
    if (chain[i].k === k) {
      out.push(fr(m, { [B(h, i)]: "found" }, tr(`Found "${k}" → ${chain[i].v}.`, `Нашли "${k}" → ${chain[i].v}.`, `ვიპოვეთ "${k}" → ${chain[i].v}.`)));
      return out;
    }
    out.push(fr(m, { [B(h, i)]: "compare" }, tr(`"${chain[i].k}" ≠ "${k}".`, `"${chain[i].k}" ≠ "${k}".`, `"${chain[i].k}" ≠ "${k}".`)));
  }
  out.push(fr(m, {}, tr(`End of the chain: "${k}" is not stored (KeyError in Python).`, `Конец цепочки: "${k}" нет (в Python — KeyError).`, `ჯაჭვის ბოლო: "${k}" არ ინახება (Python-ში KeyError).`)));
  return out;
}

export function htDelete(m: HashTable, k: string): Fr<HashTable>[] {
  const out = htGet(m, k);
  const { h } = hashOf(k, m.buckets.length);
  const i = m.buckets[h].findIndex((e) => e.k === k);
  if (i < 0) return out;
  const buckets = m.buckets.map((c) => c.filter((e) => e.k !== k));
  out.push(fr({ buckets, size: m.size - 1 }, {}, tr(`Remove it from the chain.`, `Удаляем из цепочки.`, `ჯაჭვიდან ვშლით.`)));
  return out;
}

/* ───────────── Binary search tree ───────────── */

export interface BNode {
  id: number;
  v: number;
  l: BNode | null;
  r: BNode | null;
}
export interface BST {
  root: BNode | null;
  next: number;
}

const cloneB = (n: BNode | null): BNode | null => (n ? { ...n, l: cloneB(n.l), r: cloneB(n.r) } : null);

export function bstToTree(n: BNode | null): TNode | null {
  if (!n) return null;
  return { id: String(n.id), label: String(n.v), children: n.l || n.r ? [bstToTree(n.l), bstToTree(n.r)] : undefined };
}

export function bstInsert(m: BST, v: number): Fr<BST>[] {
  const out: Fr<BST>[] = [];
  const root = cloneB(m.root);
  const node: BNode = { id: m.next, v, l: null, r: null };
  if (!root) return [fr({ root: node, next: m.next + 1 }, { [String(node.id)]: "active" }, tr(`Empty tree: ${v} becomes the root.`, `Дерево пустое: ${v} становится корнем.`, `ხე ცარიელია: ${v} ფესვი ხდება.`))];
  let cur = root;
  for (;;) {
    if (v === cur.v) {
      out.push(fr({ root, next: m.next }, { [String(cur.id)]: "found" }, tr(`${v} is already in the tree (no duplicates here).`, `${v} уже есть в дереве (без дубликатов).`, `${v} ხეში უკვე არის (დუბლიკატების გარეშე).`)));
      return out;
    }
    const left = v < cur.v;
    out.push(fr({ root, next: m.next }, { [String(cur.id)]: "compare" }, left ? tr(`${v} < ${cur.v}: go left.`, `${v} < ${cur.v}: налево.`, `${v} < ${cur.v}: მარცხნივ.`) : tr(`${v} > ${cur.v}: go right.`, `${v} > ${cur.v}: направо.`, `${v} > ${cur.v}: მარჯვნივ.`)));
    const nxt = left ? cur.l : cur.r;
    if (!nxt) {
      if (left) cur.l = node;
      else cur.r = node;
      out.push(fr({ root, next: m.next + 1 }, { [String(node.id)]: "active" }, tr(`Empty spot: attach ${v} as the ${left ? "left" : "right"} child of ${cur.v}. Cost = height of the tree.`, `Пустое место: ${v} становится ${left ? "левым" : "правым"} потомком ${cur.v}. Стоимость = высота дерева.`, `ცარიელი ადგილი: ${v} ხდება ${cur.v}-ის ${left ? "მარცხენა" : "მარჯვენა"} შვილი. ღირებულება = ხის სიმაღლე.`)));
      return out;
    }
    cur = nxt;
  }
}

export function bstSearch(m: BST, v: number): Fr<BST>[] {
  const out: Fr<BST>[] = [];
  let cur = m.root;
  while (cur) {
    if (cur.v === v) {
      out.push(fr(m, { [String(cur.id)]: "found" }, tr(`Found ${v} after ${out.length + 1} comparisons.`, `Нашли ${v} за ${out.length + 1} сравнений.`, `ვიპოვეთ ${v} ${out.length + 1} შედარებით.`)));
      return out;
    }
    out.push(fr(m, { [String(cur.id)]: "compare" }, v < cur.v ? tr(`${v} < ${cur.v}: left.`, `${v} < ${cur.v}: налево.`, `${v} < ${cur.v}: მარცხნივ.`) : tr(`${v} > ${cur.v}: right.`, `${v} > ${cur.v}: направо.`, `${v} > ${cur.v}: მარჯვნივ.`)));
    cur = v < cur.v ? cur.l : cur.r;
  }
  out.push(fr(m, {}, tr(`Fell off the tree: ${v} is not present.`, `Вышли за пределы дерева: ${v} нет.`, `ხიდან გავედით: ${v} არ არის.`)));
  return out;
}

export function bstDelete(m: BST, v: number): Fr<BST>[] {
  const out = bstSearch(m, v).filter((f) => !Object.values(f.state.roles).includes("found"));
  const root = cloneB(m.root);
  let parent: BNode | null = null;
  let cur = root;
  while (cur && cur.v !== v) {
    parent = cur;
    cur = v < cur.v ? cur.l : cur.r;
  }
  if (!cur) return out;
  const replace = (p: BNode | null, old: BNode, nw: BNode | null): BNode | null => {
    if (!p) return nw;
    if (p.l === old) p.l = nw;
    else p.r = nw;
    return root;
  };
  let newRoot: BNode | null;
  if (!cur.l || !cur.r) {
    const child = cur.l ?? cur.r;
    out.push(fr({ root, next: m.next }, { [String(cur.id)]: "swap" }, child ? tr(`${v} has one child: link its parent straight to ${child.v}.`, `У ${v} один потомок: связываем родителя напрямую с ${child.v}.`, `${v}-ს ერთი შვილი ჰყავს: მშობელს პირდაპირ ${child.v}-ს ვუკავშირებთ.`) : tr(`${v} is a leaf: just remove it.`, `${v} — лист: просто удаляем.`, `${v} ფოთოლია: უბრალოდ ვშლით.`)));
    newRoot = replace(parent, cur, child);
  } else {
    let sp = cur;
    let s = cur.r;
    while (s.l) {
      sp = s;
      s = s.l;
    }
    out.push(fr({ root, next: m.next }, { [String(cur.id)]: "swap", [String(s.id)]: "pivot" }, tr(`${v} has two children. Its in-order successor (smallest in the right subtree) is ${s.v}.`, `У ${v} два потомка. Его преемник (наименьший в правом поддереве) — ${s.v}.`, `${v}-ს ორი შვილი ჰყავს. მისი მემკვიდრე (მარჯვენა ქვეხის უმცირესი) არის ${s.v}.`)));
    cur.v = s.v;
    if (sp === cur) sp.r = s.r;
    else sp.l = s.r;
    newRoot = root;
    out.push(fr({ root: newRoot, next: m.next }, { [String(cur.id)]: "active" }, tr(`Copy ${s.v} into the node and remove the successor from below. The order stays valid.`, `Копируем ${s.v} в узел и удаляем преемника снизу. Порядок сохраняется.`, `${s.v}-ს კვანძში ვაკოპირებთ და მემკვიდრეს ქვემოდან ვშლით. რიგი შენარჩუნებულია.`)));
    return out;
  }
  out.push(fr({ root: newRoot, next: m.next }, {}, tr(`Deleted ${v}.`, `${v} удалён.`, `${v} წაიშალა.`)));
  return out;
}

export function bstHeight(n: BNode | null): number {
  return n ? 1 + Math.max(bstHeight(n.l), bstHeight(n.r)) : 0;
}
export function bstInorder(n: BNode | null, out: number[] = []): number[] {
  if (n) {
    bstInorder(n.l, out);
    out.push(n.v);
    bstInorder(n.r, out);
  }
  return out;
}

/* ───────────── Binary heap (min) / priority queue ───────────── */

export interface Heap {
  a: { v: number; label?: string }[];
}

export function heapPush(m: Heap, v: number, label?: string): Fr<Heap>[] {
  const a = [...m.a, { v, label }];
  let i = a.length - 1;
  const out: Fr<Heap>[] = [fr({ a: [...a] }, { [String(i)]: "active" }, tr(`Append ${label ?? v} at the end (index ${i}), then sift it up.`, `Добавляем ${label ?? v} в конец (индекс ${i}) и поднимаем.`, `${label ?? v}-ს ბოლოში (ინდექსი ${i}) ვამატებთ და ზემოთ ვწევთ.`))];
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (a[p].v <= a[i].v) {
      out.push(fr({ a: [...a] }, { [String(p)]: "compare", [String(i)]: "found" }, tr(`Parent ${a[p].v} ≤ ${a[i].v}: heap order holds. Stop. At most log₂ n swaps.`, `Родитель ${a[p].v} ≤ ${a[i].v}: порядок кучи соблюдён. Стоп. Не более log₂ n обменов.`, `მშობელი ${a[p].v} ≤ ${a[i].v}: გროვის რიგი დაცულია. ვჩერდებით. მაქსიმუმ log₂ n გაცვლა.`)));
      return out;
    }
    [a[p], a[i]] = [a[i], a[p]];
    out.push(fr({ a: [...a] }, { [String(p)]: "swap", [String(i)]: "swap" }, tr(`Parent ${a[i].v} > ${a[p].v}: swap them.`, `Родитель ${a[i].v} > ${a[p].v}: меняем местами.`, `მშობელი ${a[i].v} > ${a[p].v}: ადგილებს ვცვლით.`)));
    i = p;
  }
  out.push(fr({ a: [...a] }, { "0": "found" }, tr(`${a[0].label ?? a[0].v} reached the root: it is the new minimum.`, `${a[0].label ?? a[0].v} в корне: это новый минимум.`, `${a[0].label ?? a[0].v} ფესვამდე ავიდა: ის ახალი მინიმუმია.`)));
  return out;
}

export function heapPop(m: Heap): Fr<Heap>[] {
  if (m.a.length === 0) return [fr(m, {}, tr(`The heap is empty.`, `Куча пуста.`, `გროვა ცარიელია.`))];
  const top = m.a[0];
  const a = [...m.a];
  const out: Fr<Heap>[] = [fr({ a: [...a] }, { "0": "found" }, tr(`The minimum ${top.label ?? top.v} is always at the root: take it.`, `Минимум ${top.label ?? top.v} всегда в корне: забираем.`, `მინიმუმი ${top.label ?? top.v} ყოველთვის ფესვშია: ვიღებთ.`))];
  const lastEl = a.pop()!;
  if (a.length === 0) {
    out.push(fr({ a }, {}, tr(`Heap is now empty.`, `Куча теперь пуста.`, `გროვა ახლა ცარიელია.`)));
    return out;
  }
  a[0] = lastEl;
  out.push(fr({ a: [...a] }, { "0": "active" }, tr(`Move the last element ${lastEl.v} to the root, then sift it down.`, `Переносим последний элемент ${lastEl.v} в корень и опускаем.`, `ბოლო ელემენტი ${lastEl.v} ფესვში გადაგვაქვს და ქვემოთ ვწევთ.`)));
  let i = 0;
  for (;;) {
    const l = 2 * i + 1;
    const r = l + 1;
    let c = l;
    if (l >= a.length) break;
    if (r < a.length && a[r].v < a[l].v) c = r;
    if (a[i].v <= a[c].v) {
      out.push(fr({ a: [...a] }, { [String(i)]: "found", [String(c)]: "compare" }, tr(`${a[i].v} ≤ smaller child ${a[c].v}: done.`, `${a[i].v} ≤ меньшего потомка ${a[c].v}: готово.`, `${a[i].v} ≤ უმცირეს შვილზე ${a[c].v}: მზადაა.`)));
      return out;
    }
    [a[i], a[c]] = [a[c], a[i]];
    out.push(fr({ a: [...a] }, { [String(i)]: "swap", [String(c)]: "swap" }, tr(`Smaller child ${a[i].v} < ${a[c].v}: swap.`, `Меньший потомок ${a[i].v} < ${a[c].v}: обмен.`, `უმცირესი შვილი ${a[i].v} < ${a[c].v}: გაცვლა.`)));
    i = c;
  }
  out.push(fr({ a: [...a] }, {}, tr(`Reached a leaf: done. O(log n).`, `Дошли до листа: готово. O(log n).`, `ფოთლამდე მივედით: მზადაა. O(log n).`)));
  return out;
}

/* ───────────── Trie ───────────── */

export interface Trie {
  words: string[];
  /** A word being inserted: its path is drawn without the end-of-word mark. */
  partial?: string;
}

interface TrieBuild {
  id: string;
  label: string;
  kids: Map<string, TrieBuild>;
  end?: boolean;
}

export function trieToTree(words: string[], partial?: string): TNode {
  const root: TrieBuild = { id: "root", label: "·", kids: new Map() };
  const add = (w: string, end: boolean) => {
    let cur = root;
    let path = "";
    for (const ch of w) {
      path += ch;
      if (!cur.kids.has(ch)) cur.kids.set(ch, { id: path, label: ch, kids: new Map() });
      cur = cur.kids.get(ch)!;
    }
    if (end) cur.end = true;
  };
  words.forEach((w) => add(w, true));
  if (partial) add(partial, false);
  const conv = (n: TrieBuild): TNode => ({
    id: n.id,
    label: n.end ? `${n.label}•` : n.label,
    children: n.kids.size ? [...n.kids.values()].sort((x, y) => x.label.localeCompare(y.label)).map(conv) : undefined,
  });
  return conv(root);
}

export function trieInsert(m: Trie, w: string): Fr<Trie>[] {
  const out: Fr<Trie>[] = [];
  const known = new Set(m.words.flatMap((x) => [...x].map((_, i) => x.slice(0, i + 1))));
  let created = 0;
  for (let i = 1; i <= w.length; i++) {
    const p = w.slice(0, i);
    const exists = known.has(p);
    if (!exists) created++;
    out.push(
      fr({ words: m.words, partial: p }, { [p]: exists ? "compare" : "active" }, exists ? tr(`'${w[i - 1]}': the path "${p}" already exists, follow it.`, `'${w[i - 1]}': путь "${p}" уже есть, идём по нему.`, `'${w[i - 1]}': გზა "${p}" უკვე არსებობს, მივყვებით.`) : tr(`'${w[i - 1]}': no child for it yet, create node "${p}".`, `'${w[i - 1]}': такого потомка ещё нет, создаём узел "${p}".`, `'${w[i - 1]}': ასეთი შვილი ჯერ არ არის, ვქმნით კვანძს "${p}".`)),
    );
  }
  const words = m.words.includes(w) ? m.words : [...m.words, w];
  out.push(fr({ words }, { [w]: "found" }, tr(`Mark "${w}" as the end of a word (•). ${created} new node(s). The cost is O(length of the word), however many words are stored.`, `Отмечаем конец слова "${w}" (•). Новых узлов: ${created}. Стоимость — O(длина слова), сколько бы слов ни хранилось.`, `"${w}"-ს სიტყვის ბოლოდ ვნიშნავთ (•). ახალი კვანძები: ${created}. ღირებულება O(სიტყვის სიგრძე)-ია, რამდენი სიტყვაც არ უნდა ინახებოდეს.`)));
  return out;
}

export function triePrefix(m: Trie, p: string): Fr<Trie>[] {
  const out: Fr<Trie>[] = [];
  const known = new Set(m.words.flatMap((x) => [...x].map((_, i) => x.slice(0, i + 1))));
  for (let i = 1; i <= p.length; i++) {
    const q = p.slice(0, i);
    if (!known.has(q)) {
      out.push(fr(m, {}, tr(`No child '${p[i - 1]}' after "${q.slice(0, -1)}": no word starts with "${p}".`, `Нет потомка '${p[i - 1]}' после "${q.slice(0, -1)}": слов на "${p}" нет.`, `"${q.slice(0, -1)}"-ის შემდეგ '${p[i - 1]}' შვილი არ არის: "${p}"-ით დაწყებული სიტყვა არ არის.`)));
      return out;
    }
    out.push(fr(m, { [q]: "compare" }, tr(`Follow '${p[i - 1]}' to "${q}".`, `Идём по '${p[i - 1]}' в "${q}".`, `'${p[i - 1]}'-ს მივყვებით "${q}"-მდე.`)));
  }
  const matches = m.words.filter((w) => w.startsWith(p));
  out.push(fr(m, Object.fromEntries(matches.map((w) => [w, "found" as Role])), tr(`Every word below this node starts with "${p}": ${matches.join(", ")}. This is how autocomplete works.`, `Все слова ниже этого узла начинаются с "${p}": ${matches.join(", ")}. Так работает автодополнение.`, `ამ კვანძის ქვემოთ ყველა სიტყვა "${p}"-ით იწყება: ${matches.join(", ")}. ასე მუშაობს ავტოშევსება.`)));
  return out;
}

/* ───────────── Union–Find ───────────── */

export interface UF {
  parent: number[];
  size: number[];
}

export function ufToForest(m: UF): TNode[] {
  const kids = m.parent.map(() => [] as number[]);
  m.parent.forEach((p, i) => p !== i && kids[p].push(i));
  const conv = (i: number): TNode => ({ id: String(i), label: String(i), children: kids[i].length ? kids[i].map(conv) : undefined });
  return m.parent.map((p, i) => (p === i ? conv(i) : null)).filter(Boolean) as TNode[];
}

function ufFindTrace(m: UF, x: number, out: Fr<UF>[]): { root: number; m: UF } {
  const path: number[] = [];
  let r = x;
  while (m.parent[r] !== r) {
    path.push(r);
    out.push(fr(m, { [String(r)]: "compare" }, tr(`find(${x}): ${r} is not a root, go to its parent ${m.parent[r]}.`, `find(${x}): ${r} не корень, идём к родителю ${m.parent[r]}.`, `find(${x}): ${r} ფესვი არ არის, მშობელთან ${m.parent[r]} მივდივართ.`)));
    r = m.parent[r];
  }
  out.push(fr(m, { [String(r)]: "found" }, tr(`find(${x}) = ${r} (the root names the set).`, `find(${x}) = ${r} (корень — имя множества).`, `find(${x}) = ${r} (ფესვი სიმრავლის სახელია).`)));
  if (path.length > 1) {
    const parent = [...m.parent];
    path.forEach((p) => (parent[p] = r));
    m = { parent, size: m.size };
    out.push(fr(m, Object.fromEntries(path.map((p) => [String(p), "path" as Role])), tr(`Path compression: point ${path.join(", ")} straight at ${r}, so the next find is faster.`, `Сжатие пути: ${path.join(", ")} теперь указывают прямо на ${r}, следующий find быстрее.`, `გზის შეკუმშვა: ${path.join(", ")} ახლა პირდაპირ ${r}-ზე მიუთითებს, შემდეგი find უფრო სწრაფია.`)));
  }
  return { root: r, m };
}

export function ufFind(m: UF, x: number): Fr<UF>[] {
  const out: Fr<UF>[] = [];
  ufFindTrace(m, x, out);
  return out;
}

export function ufUnion(m: UF, a: number, b: number): Fr<UF>[] {
  const out: Fr<UF>[] = [];
  const A = ufFindTrace(m, a, out);
  const Bn = ufFindTrace(A.m, b, out);
  let cur = Bn.m;
  if (A.root === Bn.root) {
    out.push(fr(cur, { [String(A.root)]: "found" }, tr(`${a} and ${b} are already in the same set.`, `${a} и ${b} уже в одном множестве.`, `${a} და ${b} უკვე ერთ სიმრავლეშია.`)));
    return out;
  }
  let [big, small] = cur.size[A.root] >= cur.size[Bn.root] ? [A.root, Bn.root] : [Bn.root, A.root];
  if (cur.size[A.root] === cur.size[Bn.root]) [big, small] = [A.root, Bn.root];
  const parent = [...cur.parent];
  const size = [...cur.size];
  parent[small] = big;
  size[big] += size[small];
  cur = { parent, size };
  out.push(fr(cur, { [String(small)]: "active", [String(big)]: "found" }, tr(`Union by size: attach the smaller tree (root ${small}) under the larger one (root ${big}). Trees stay shallow: almost O(1) per operation.`, `Объединение по размеру: меньшее дерево (корень ${small}) под большее (корень ${big}). Деревья остаются низкими: почти O(1) на операцию.`, `გაერთიანება ზომით: პატარა ხე (ფესვი ${small}) დიდის (ფესვი ${big}) ქვეშ. ხეები დაბალი რჩება: თითქმის O(1) ოპერაციაზე.`)));
  return out;
}
