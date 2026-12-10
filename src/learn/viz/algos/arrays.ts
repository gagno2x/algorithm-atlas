import { tr, type Frame, type Role } from "../core";
import type { L } from "../../types";

/** What the array renderer draws for one frame. */
export interface ArrayState {
  a: number[];
  roles: Record<number, Role>;
  /** Indices outside [lo, hi] are dimmed. */
  range?: [number, number];
  ptr?: { i: number; label: string }[];
  /** Extra rows: merge halves, the count array, the key being inserted. */
  aux?: { label: L; values: (number | null)[]; roles?: Record<number, Role>; ptr?: { i: number; label: string }[]; labels?: string[] }[];
  /** Recursive calls currently open (merge sort, quick sort), outermost first. */
  calls?: { lo: number; hi: number }[];
  /** Heap size: the first `heap` cells are also drawn as a tree. */
  heap?: number;
  /** Simple counters shown next to the picture. */
  stats?: { comparisons: number; writes: number };
}

class Rec {
  frames: Frame<ArrayState>[] = [];
  done = new Set<number>();
  comparisons = 0;
  writes = 0;
  constructor(public a: number[]) {}
  push(say: L, line: number | undefined, extra: Partial<ArrayState> = {}, roles: Record<number, Role> = {}) {
    const r: Record<number, Role> = {};
    this.done.forEach((i) => (r[i] = "done"));
    Object.assign(r, roles);
    this.frames.push({
      state: {
        a: [...this.a],
        roles: r,
        stats: { comparisons: this.comparisons, writes: this.writes },
        ...extra,
        aux: extra.aux?.map((x) => ({ ...x, values: [...x.values] })),
        calls: extra.calls?.map((c) => ({ ...c })),
      },
      say,
      line,
    });
  }
}

const all = (n: number) => Array.from({ length: n }, (_, i) => i);

/* ───────────────────────── Bubble sort ───────────────────────── */

export const BUBBLE_CODE = `def bubble_sort(a):
    n = len(a)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:
            break
    return a`;

export function traceBubble(input: number[]): Frame<ArrayState>[] {
  const R = new Rec([...input]);
  const a = R.a;
  const n = a.length;
  R.push(tr(`Start: ${n} values. Each pass carries the largest remaining value to the end.`, `Начало: ${n} значений. Каждый проход уносит наибольшее оставшееся значение в конец.`, `დასაწყისი: ${n} მნიშვნელობა. ყოველი გავლა უდიდეს დარჩენილ მნიშვნელობას ბოლოში გადაიტანს.`), 1);
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      R.comparisons++;
      R.push(tr(`Pass ${i + 1}: compare ${a[j]} and ${a[j + 1]}.`, `Проход ${i + 1}: сравниваем ${a[j]} и ${a[j + 1]}.`, `გავლა ${i + 1}: ვადარებთ ${a[j]}-ს და ${a[j + 1]}-ს.`), 6, { ptr: [{ i: j, label: "j" }, { i: j + 1, label: "j+1" }] }, { [j]: "compare", [j + 1]: "compare" });
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        R.writes += 2;
        swapped = true;
        R.push(tr(`${a[j + 1]} > ${a[j]}, so they swap.`, `${a[j + 1]} > ${a[j]}, меняем местами.`, `${a[j + 1]} > ${a[j]}, ამიტომ ადგილებს ვცვლით.`), 7, { ptr: [{ i: j, label: "j" }, { i: j + 1, label: "j+1" }] }, { [j]: "swap", [j + 1]: "swap" });
      }
    }
    R.done.add(n - 1 - i);
    if (!swapped) {
      all(n).forEach((k) => R.done.add(k));
      R.push(tr(`No swaps in this pass: the array is already sorted, so we stop early.`, `За проход не было обменов: массив уже отсортирован, останавливаемся раньше.`, `ამ გავლაში გაცვლა არ მომხდარა: მასივი უკვე დალაგებულია, ამიტომ ადრე ვჩერდებით.`), 10);
      return R.frames;
    }
    R.push(tr(`End of pass ${i + 1}: ${a[n - 1 - i]} is in its final place.`, `Конец прохода ${i + 1}: ${a[n - 1 - i]} на своём месте.`, `გავლა ${i + 1} დასრულდა: ${a[n - 1 - i]} თავის საბოლოო ადგილზეა.`), 9);
  }
  all(n).forEach((k) => R.done.add(k));
  R.push(tr(`Sorted after ${R.comparisons} comparisons.`, `Отсортировано за ${R.comparisons} сравнений.`, `დალაგდა ${R.comparisons} შედარებით.`), 11);
  return R.frames;
}

/* ───────────────────────── Selection sort ───────────────────────── */

export const SELECTION_CODE = `def selection_sort(a):
    n = len(a)
    for i in range(n - 1):
        m = i
        for j in range(i + 1, n):
            if a[j] < a[m]:
                m = j
        a[i], a[m] = a[m], a[i]
    return a`;

export function traceSelection(input: number[]): Frame<ArrayState>[] {
  const R = new Rec([...input]);
  const a = R.a;
  const n = a.length;
  R.push(tr(`Start. Each round finds the smallest value in the unsorted part and moves it to the front of that part.`, `Начало. Каждый раунд находит минимум в неотсортированной части и ставит его в её начало.`, `დასაწყისი. ყოველ რაუნდში დაულაგებელ ნაწილში ვპოულობთ უმცირესს და მის დასაწყისში ვსვამთ.`), 1);
  for (let i = 0; i < n - 1; i++) {
    let m = i;
    R.push(tr(`Round ${i + 1}: assume ${a[i]} (index ${i}) is the smallest.`, `Раунд ${i + 1}: считаем минимумом ${a[i]} (индекс ${i}).`, `რაუნდი ${i + 1}: ვთვლით, რომ უმცირესია ${a[i]} (ინდექსი ${i}).`), 4, { ptr: [{ i, label: "i" }, { i: m, label: "min" }] }, { [m]: "active" });
    for (let j = i + 1; j < n; j++) {
      R.comparisons++;
      R.push(tr(`Compare ${a[j]} with the current minimum ${a[m]}.`, `Сравниваем ${a[j]} с текущим минимумом ${a[m]}.`, `ვადარებთ ${a[j]}-ს მიმდინარე მინიმუმს ${a[m]}.`), 6, { ptr: [{ i, label: "i" }, { i: m, label: "min" }, { i: j, label: "j" }] }, { [m]: "active", [j]: "compare" });
      if (a[j] < a[m]) {
        m = j;
        R.push(tr(`${a[j]} is smaller: it becomes the new minimum.`, `${a[j]} меньше: это новый минимум.`, `${a[j]} უფრო მცირეა: ის ახალი მინიმუმია.`), 7, { ptr: [{ i, label: "i" }, { i: m, label: "min" }] }, { [m]: "active" });
      }
    }
    if (m !== i) {
      [a[i], a[m]] = [a[m], a[i]];
      R.writes += 2;
    }
    R.done.add(i);
    R.push(tr(m !== i ? `Swap the minimum into position ${i}.` : `The minimum is already at position ${i}.`, m !== i ? `Ставим минимум на позицию ${i}.` : `Минимум уже на позиции ${i}.`, m !== i ? `მინიმუმი გადაგვაქვს ${i} პოზიციაზე.` : `მინიმუმი უკვე ${i} პოზიციაზეა.`), 8, { ptr: [{ i, label: "i" }] }, m !== i ? { [i]: "swap", [m]: "swap" } : { [i]: "done" });
  }
  all(n).forEach((k) => R.done.add(k));
  R.push(tr(`Sorted. Selection sort always makes n(n−1)/2 = ${(n * (n - 1)) / 2} comparisons, but at most n−1 swaps.`, `Отсортировано. Сортировка выбором всегда делает n(n−1)/2 = ${(n * (n - 1)) / 2} сравнений, но не более n−1 обменов.`, `დალაგდა. ამორჩევით დალაგება ყოველთვის აკეთებს n(n−1)/2 = ${(n * (n - 1)) / 2} შედარებას, მაგრამ მაქსიმუმ n−1 გაცვლას.`), 9);
  return R.frames;
}

/* ───────────────────────── Insertion sort ───────────────────────── */

export const INSERTION_CODE = `def insertion_sort(a):
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return a`;

export function traceInsertion(input: number[]): Frame<ArrayState>[] {
  const R = new Rec([...input]);
  const a = R.a;
  const n = a.length;
  const keyRow = (k: number | null) => [{ label: tr("key", "key", "key"), values: [k], roles: { 0: "active" as Role } }];
  R.push(tr(`The first value alone is a sorted prefix. Each next value is inserted into that prefix.`, `Первое значение само по себе — отсортированный префикс. Каждое следующее вставляем в него.`, `პირველი მნიშვნელობა თავისთავად დალაგებული პრეფიქსია. ყოველ შემდეგს მასში ვსვამთ.`), 1);
  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    R.push(tr(`Take key = ${key} (index ${i}).`, `Берём key = ${key} (индекс ${i}).`, `ვიღებთ key = ${key} (ინდექსი ${i}).`), 3, { aux: keyRow(key), ptr: [{ i, label: "i" }] }, { [i]: "active" });
    while (j >= 0) {
      R.comparisons++;
      R.push(tr(`Is ${a[j]} > ${key}?`, `${a[j]} > ${key}?`, `${a[j]} > ${key}?`), 5, { aux: keyRow(key), ptr: [{ i: j, label: "j" }] }, { [j]: "compare" });
      if (!(a[j] > key)) break;
      a[j + 1] = a[j];
      R.writes++;
      R.push(tr(`Yes: shift ${a[j]} one place right.`, `Да: сдвигаем ${a[j]} на одну позицию вправо.`, `კი: ${a[j]} ერთი პოზიციით მარჯვნივ გადაგვაქვს.`), 6, { aux: keyRow(key), ptr: [{ i: j, label: "j" }] }, { [j + 1]: "swap" });
      j--;
    }
    a[j + 1] = key;
    R.writes++;
    R.push(tr(`Place key ${key} at index ${j + 1}. The first ${i + 1} values are now sorted.`, `Ставим key ${key} на индекс ${j + 1}. Первые ${i + 1} значений отсортированы.`, `key ${key} ვსვამთ ინდექსზე ${j + 1}. პირველი ${i + 1} მნიშვნელობა დალაგებულია.`), 8, { aux: keyRow(null) }, { [j + 1]: "swap" });
  }
  all(n).forEach((k) => R.done.add(k));
  R.push(tr(`Sorted with ${R.comparisons} comparisons. On nearly sorted input insertion sort is close to linear.`, `Отсортировано за ${R.comparisons} сравнений. На почти отсортированных данных сортировка вставками почти линейна.`, `დალაგდა ${R.comparisons} შედარებით. თითქმის დალაგებულ მონაცემებზე ჩასმით დალაგება თითქმის წრფივია.`), 9);
  return R.frames;
}

/* ───────────────────────── Merge sort ───────────────────────── */

export const MERGE_CODE = `def merge_sort(a, lo, hi):      # sorts a[lo:hi]
    if hi - lo <= 1:
        return
    mid = (lo + hi) // 2
    merge_sort(a, lo, mid)
    merge_sort(a, mid, hi)
    merge(a, lo, mid, hi)

def merge(a, lo, mid, hi):
    left, right = a[lo:mid], a[mid:hi]
    i = j = 0
    for k in range(lo, hi):
        if j >= len(right) or (i < len(left) and left[i] <= right[j]):
            a[k] = left[i]; i += 1
        else:
            a[k] = right[j]; j += 1`;

export function traceMerge(input: number[]): Frame<ArrayState>[] {
  const R = new Rec([...input]);
  const a = R.a;
  const calls: { lo: number; hi: number }[] = [];
  R.push(tr(`Merge sort splits the array in half until pieces have one element, then merges sorted pieces back together.`, `Сортировка слиянием делит массив пополам, пока куски не станут по одному элементу, затем сливает отсортированные куски.`, `შერწყმით დალაგება მასივს შუაზე ყოფს, სანამ ნაწილები ერთელემენტიანი არ გახდება, შემდეგ დალაგებულ ნაწილებს აერთიანებს.`), 1, { calls: [] });
  const sort = (lo: number, hi: number) => {
    calls.push({ lo, hi });
    if (hi - lo <= 1) {
      R.push(tr(`[${lo}:${hi}] has one element: already sorted.`, `[${lo}:${hi}] — один элемент: уже отсортирован.`, `[${lo}:${hi}] ერთი ელემენტია: უკვე დალაგებულია.`), 3, { calls: [...calls], range: [lo, hi - 1] }, { [lo]: "active" });
      calls.pop();
      return;
    }
    const mid = (lo + hi) >> 1;
    R.push(tr(`Split [${lo}:${hi}] into [${lo}:${mid}] and [${mid}:${hi}].`, `Делим [${lo}:${hi}] на [${lo}:${mid}] и [${mid}:${hi}].`, `[${lo}:${hi}] ვყოფთ [${lo}:${mid}]-ად და [${mid}:${hi}]-ად.`), 4, { calls: [...calls], range: [lo, hi - 1], ptr: [{ i: mid, label: "mid" }] });
    sort(lo, mid);
    sort(mid, hi);
    const left = a.slice(lo, mid);
    const right = a.slice(mid, hi);
    let i = 0;
    let j = 0;
    const rows = (k: number) => [
      { label: tr("left", "left", "left"), values: left, roles: { [i]: "compare" as Role }, ptr: i < left.length ? [{ i, label: "i" }] : [] },
      { label: tr("right", "right", "right"), values: right, roles: { [j]: "compare" as Role }, ptr: j < right.length ? [{ i: j, label: "j" }] : [] },
      ...(k < 0 ? [] : []),
    ];
    R.push(tr(`Merge the sorted halves ${JSON.stringify(left)} and ${JSON.stringify(right)}.`, `Сливаем отсортированные половины ${JSON.stringify(left)} и ${JSON.stringify(right)}.`, `ვაერთიანებთ დალაგებულ ნახევრებს ${JSON.stringify(left)} და ${JSON.stringify(right)}.`), 10, { calls: [...calls], range: [lo, hi - 1], aux: rows(-1) });
    for (let k = lo; k < hi; k++) {
      const takeLeft = j >= right.length || (i < left.length && left[i] <= right[j]);
      if (i < left.length && j < right.length) R.comparisons++;
      const v = takeLeft ? left[i] : right[j];
      a[k] = v;
      R.writes++;
      const say = i < left.length && j < right.length
        ? tr(`${left[i]} vs ${right[j]}: write the smaller, ${v}, to index ${k}.`, `${left[i]} или ${right[j]}: пишем меньшее, ${v}, в индекс ${k}.`, `${left[i]} თუ ${right[j]}: უმცირესს, ${v}-ს, ვწერთ ინდექსზე ${k}.`)
        : tr(`One half is used up: copy ${v} to index ${k}.`, `Одна половина закончилась: копируем ${v} в индекс ${k}.`, `ერთი ნახევარი ამოიწურა: ${v} ინდექსზე ${k} გადაგვაქვს.`);
      R.push(say, takeLeft ? 14 : 16, { calls: [...calls], range: [lo, hi - 1], aux: rows(k), ptr: [{ i: k, label: "k" }] }, { [k]: "swap" });
      if (takeLeft) i++;
      else j++;
    }
    R.push(tr(`[${lo}:${hi}] is sorted: ${JSON.stringify(a.slice(lo, hi))}.`, `[${lo}:${hi}] отсортирован: ${JSON.stringify(a.slice(lo, hi))}.`, `[${lo}:${hi}] დალაგებულია: ${JSON.stringify(a.slice(lo, hi))}.`), 7, { calls: [...calls], range: [lo, hi - 1] }, Object.fromEntries(all(hi - lo).map((d) => [lo + d, "found" as Role])));
    calls.pop();
  };
  sort(0, a.length);
  all(a.length).forEach((k) => R.done.add(k));
  R.push(tr(`Sorted. About log₂(n) levels of splitting, each merged in O(n): O(n log n) in every case.`, `Отсортировано. Около log₂(n) уровней деления, каждый сливается за O(n): O(n log n) в любом случае.`, `დალაგდა. დაახლოებით log₂(n) დონე, თითოეული O(n)-ში ერთიანდება: O(n log n) ნებისმიერ შემთხვევაში.`), 1, { calls: [] });
  return R.frames;
}

/* ───────────────────────── Quick sort ───────────────────────── */

export const QUICK_CODE = `def quick_sort(a, lo, hi):      # sorts a[lo..hi]
    if lo >= hi:
        return
    p = partition(a, lo, hi)
    quick_sort(a, lo, p - 1)
    quick_sort(a, p + 1, hi)

def partition(a, lo, hi):
    pivot = a[hi]
    i = lo
    for j in range(lo, hi):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[hi] = a[hi], a[i]
    return i`;

export function traceQuick(input: number[]): Frame<ArrayState>[] {
  const R = new Rec([...input]);
  const a = R.a;
  const calls: { lo: number; hi: number }[] = [];
  R.push(tr(`Quick sort picks a pivot (here the last element), moves smaller values to its left, then sorts both sides.`, `Быстрая сортировка выбирает опорный элемент (здесь последний), переносит меньшие влево и сортирует обе части.`, `სწრაფი დალაგება ირჩევს საყრდენ ელემენტს (აქ ბოლოს), უმცირესებს მარცხნივ გადაიტანს და ორივე ნაწილს ალაგებს.`), 1, { calls: [] });
  const sort = (lo: number, hi: number) => {
    if (lo > hi) return;
    calls.push({ lo, hi: hi + 1 });
    if (lo === hi) {
      R.done.add(lo);
      R.push(tr(`[${lo}..${hi}] has one element: in place.`, `[${lo}..${hi}] — один элемент: на месте.`, `[${lo}..${hi}] ერთი ელემენტია: ადგილზეა.`), 3, { calls: [...calls], range: [lo, hi] });
      calls.pop();
      return;
    }
    const pivot = a[hi];
    let i = lo;
    R.push(tr(`Partition [${lo}..${hi}] around pivot ${pivot}.`, `Разбиваем [${lo}..${hi}] вокруг опорного ${pivot}.`, `[${lo}..${hi}]-ს ვყოფთ საყრდენი ${pivot}-ის მიხედვით.`), 9, { calls: [...calls], range: [lo, hi], ptr: [{ i, label: "i" }] }, { [hi]: "pivot" });
    for (let j = lo; j < hi; j++) {
      R.comparisons++;
      R.push(tr(`Is ${a[j]} < ${pivot}?`, `${a[j]} < ${pivot}?`, `${a[j]} < ${pivot}?`), 12, { calls: [...calls], range: [lo, hi], ptr: [{ i, label: "i" }, { i: j, label: "j" }] }, { [hi]: "pivot", [j]: "compare" });
      if (a[j] < pivot) {
        [a[i], a[j]] = [a[j], a[i]];
        R.writes += 2;
        R.push(tr(`Yes: swap it into the "smaller" zone at index ${i}.`, `Да: переносим в зону «меньших» на индекс ${i}.`, `კი: ის „უმცირესების“ ზონაში, ინდექსზე ${i} გადაგვაქვს.`), 13, { calls: [...calls], range: [lo, hi], ptr: [{ i, label: "i" }, { i: j, label: "j" }] }, { [hi]: "pivot", [i]: "swap", [j]: "swap" });
        i++;
      }
    }
    [a[i], a[hi]] = [a[hi], a[i]];
    R.writes += 2;
    R.done.add(i);
    R.push(tr(`Put the pivot ${pivot} at index ${i}: everything left is smaller, everything right is not.`, `Ставим опорный ${pivot} на индекс ${i}: слева всё меньше, справа — нет.`, `საყრდენი ${pivot} ინდექსზე ${i} ვსვამთ: მარცხნივ ყველა ნაკლებია, მარჯვნივ — არა.`), 15, { calls: [...calls], range: [lo, hi] }, { [i]: "pivot" });
    sort(lo, i - 1);
    sort(i + 1, hi);
    calls.pop();
  };
  sort(0, a.length - 1);
  all(a.length).forEach((k) => R.done.add(k));
  R.push(tr(`Sorted with ${R.comparisons} comparisons. Average O(n log n); a bad pivot every time (e.g. sorted input here) gives O(n²).`, `Отсортировано за ${R.comparisons} сравнений. В среднем O(n log n); если опорный каждый раз плохой (например, здесь на отсортированном входе) — O(n²).`, `დალაგდა ${R.comparisons} შედარებით. საშუალოდ O(n log n); თუ საყრდენი ყოველ ჯერზე ცუდია (მაგ. აქ დალაგებულ შესავალზე) — O(n²).`), 1, { calls: [] });
  return R.frames;
}

/* ───────────────────────── Heap sort ───────────────────────── */

export const HEAP_CODE = `def heap_sort(a):
    n = len(a)
    for i in range(n // 2 - 1, -1, -1):
        sift_down(a, i, n)
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]
        sift_down(a, 0, end)

def sift_down(a, i, n):
    while 2 * i + 1 < n:
        c = 2 * i + 1
        if c + 1 < n and a[c + 1] > a[c]:
            c += 1
        if a[i] >= a[c]:
            return
        a[i], a[c] = a[c], a[i]
        i = c`;

export function traceHeap(input: number[]): Frame<ArrayState>[] {
  const R = new Rec([...input]);
  const a = R.a;
  const n = a.length;
  let size = n;
  const sift = (start: number, lim: number, line: number) => {
    let i = start;
    while (2 * i + 1 < lim) {
      let c = 2 * i + 1;
      if (c + 1 < lim) R.comparisons++;
      if (c + 1 < lim && a[c + 1] > a[c]) c++;
      R.comparisons++;
      R.push(tr(`Node ${a[i]}: its larger child is ${a[c]}.`, `Узел ${a[i]}: больший потомок — ${a[c]}.`, `კვანძი ${a[i]}: უფრო დიდი შვილია ${a[c]}.`), 12, { heap: size }, { [i]: "active", [c]: "compare" });
      if (a[i] >= a[c]) {
        R.push(tr(`${a[i]} ≥ ${a[c]}: the heap property holds here.`, `${a[i]} ≥ ${a[c]}: свойство кучи выполнено.`, `${a[i]} ≥ ${a[c]}: გროვის თვისება დაცულია.`), 15, { heap: size }, { [i]: "found" });
        return;
      }
      [a[i], a[c]] = [a[c], a[i]];
      R.writes += 2;
      R.push(tr(`Swap: ${a[i]} moves up, ${a[c]} sinks down.`, `Обмен: ${a[i]} поднимается, ${a[c]} опускается.`, `გაცვლა: ${a[i]} ზემოთ ადის, ${a[c]} ქვემოთ ჩადის.`), 16, { heap: size }, { [i]: "swap", [c]: "swap" });
      i = c;
    }
    void line;
  };
  R.push(tr(`Step 1: turn the array into a max-heap (every parent ≥ its children). The array is drawn as a tree too.`, `Шаг 1: превращаем массив в max-кучу (каждый родитель ≥ потомков). Массив показан и как дерево.`, `ნაბიჯი 1: მასივს max-გროვად ვაქცევთ (ყოველი მშობელი ≥ შვილებზე). მასივი ხეადაც არის ნაჩვენები.`), 3, { heap: size });
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) sift(i, n, 4);
  R.push(tr(`Max-heap built: the largest value ${a[0]} sits at the root.`, `Max-куча построена: наибольшее значение ${a[0]} в корне.`, `max-გროვა აშენდა: უდიდესი მნიშვნელობა ${a[0]} ფესვშია.`), 5, { heap: size }, { 0: "pivot" });
  for (let end = n - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    R.writes += 2;
    size = end;
    R.done.add(end);
    R.push(tr(`Move the root ${a[end]} to the end (index ${end}); the heap shrinks to ${end}.`, `Переносим корень ${a[end]} в конец (индекс ${end}); куча уменьшается до ${end}.`, `ფესვი ${a[end]} ბოლოში (ინდექსი ${end}) გადაგვაქვს; გროვა ${end}-მდე მცირდება.`), 6, { heap: size }, { 0: "swap" });
    sift(0, end, 7);
  }
  all(n).forEach((k) => R.done.add(k));
  R.push(tr(`Sorted. Heap sort is O(n log n) in every case and needs only O(1) extra memory.`, `Отсортировано. Пирамидальная сортировка — O(n log n) в любом случае и O(1) доп. памяти.`, `დალაგდა. გროვით დალაგება ნებისმიერ შემთხვევაში O(n log n)-ია და O(1) დამატებით მეხსიერებას საჭიროებს.`), 1, { heap: 0 });
  return R.frames;
}

/* ───────────────────────── Counting sort ───────────────────────── */

export const COUNTING_CODE = `def counting_sort(a):
    k = max(a)
    count = [0] * (k + 1)
    for x in a:
        count[x] += 1
    out = []
    for v in range(k + 1):
        out += [v] * count[v]
    return out`;

export function traceCounting(input: number[]): Frame<ArrayState>[] {
  const a = input.map((x) => Math.max(0, Math.min(20, x)));
  const R = new Rec([...a]);
  const k = Math.max(...a);
  const count = new Array<number>(k + 1).fill(0);
  const out: (number | null)[] = new Array(a.length).fill(null);
  const labels = count.map((_, i) => String(i));
  const rows = (cr: Record<number, Role> = {}, or: Record<number, Role> = {}) => [
    { label: tr("count", "count", "count"), values: count, roles: cr, labels },
    { label: tr("out", "out", "out"), values: out, roles: or },
  ];
  R.push(tr(`Counting sort never compares values. It counts how many times each value 0..${k} occurs.`, `Сортировка подсчётом не сравнивает значения. Она считает, сколько раз встречается каждое значение 0..${k}.`, `დათვლით დალაგება მნიშვნელობებს არ ადარებს. ის ითვლის, რამდენჯერ გვხვდება თითოეული მნიშვნელობა 0..${k}.`), 3, { aux: rows() });
  a.forEach((x, i) => {
    count[x]++;
    R.writes++;
    R.push(tr(`Read ${x}: count[${x}] becomes ${count[x]}.`, `Читаем ${x}: count[${x}] = ${count[x]}.`, `ვკითხულობთ ${x}-ს: count[${x}] ხდება ${count[x]}.`), 5, { aux: rows({ [x]: "swap" }) }, { [i]: "active" });
  });
  let p = 0;
  for (let v = 0; v <= k; v++) {
    if (!count[v]) continue;
    for (let c = 0; c < count[v]; c++) out[p++] = v;
    R.push(tr(`Write ${v} × ${count[v]} into the output.`, `Пишем ${v} × ${count[v]} в результат.`, `შედეგში ვწერთ ${v} × ${count[v]}.`), 8, { aux: rows({ [v]: "active" }, Object.fromEntries(Array.from({ length: count[v] }, (_, d) => [p - 1 - d, "swap" as Role]))) });
  }
  const sorted = out as number[];
  R.a.splice(0, R.a.length, ...sorted);
  all(a.length).forEach((x) => R.done.add(x));
  R.push(tr(`Sorted in O(n + k) with k = ${k}. Great when the range of values is small, wasteful when k is huge.`, `Отсортировано за O(n + k), где k = ${k}. Отлично при малом диапазоне значений, расточительно при огромном k.`, `დალაგდა O(n + k)-ში, სადაც k = ${k}. შესანიშნავია მცირე დიაპაზონისთვის, უხეირო — უზარმაზარი k-სთვის.`), 9, { aux: rows() });
  return R.frames;
}

/* ───────────────────────── Linear search ───────────────────────── */

export const LINEAR_CODE = `def linear_search(a, target):
    for i in range(len(a)):
        if a[i] == target:
            return i
    return -1`;

export function traceLinear(input: number[], target: number): Frame<ArrayState>[] {
  const R = new Rec([...input]);
  const a = R.a;
  R.push(tr(`Look for ${target} by checking every element from left to right.`, `Ищем ${target}, проверяя элементы слева направо.`, `${target}-ს ვეძებთ ელემენტების მარცხნიდან მარჯვნივ შემოწმებით.`), 1);
  for (let i = 0; i < a.length; i++) {
    R.comparisons++;
    if (a[i] === target) {
      R.push(tr(`a[${i}] = ${a[i]} — found after ${i + 1} checks.`, `a[${i}] = ${a[i]} — найдено за ${i + 1} проверок.`, `a[${i}] = ${a[i]} — ნაპოვნია ${i + 1} შემოწმებით.`), 4, { ptr: [{ i, label: "i" }] }, { [i]: "found" });
      return R.frames;
    }
    R.push(tr(`a[${i}] = ${a[i]} ≠ ${target}.`, `a[${i}] = ${a[i]} ≠ ${target}.`, `a[${i}] = ${a[i]} ≠ ${target}.`), 3, { ptr: [{ i, label: "i" }] }, { [i]: "compare" });
  }
  R.push(tr(`Checked all ${a.length} elements: ${target} is not here, return −1.`, `Проверены все ${a.length} элементов: ${target} нет, возвращаем −1.`, `შემოწმდა ყველა ${a.length} ელემენტი: ${target} არ არის, ვაბრუნებთ −1-ს.`), 5);
  return R.frames;
}

/* ───────────────────────── Binary search ───────────────────────── */

export const BINARY_CODE = `def binary_search(a, target):    # a is sorted
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`;

export function traceBinary(input: number[], target: number): Frame<ArrayState>[] {
  const a = [...input].sort((x, y) => x - y);
  const R = new Rec(a);
  let lo = 0;
  let hi = a.length - 1;
  R.push(tr(`Binary search needs sorted data, so the input is shown sorted. Search for ${target} in [${lo}..${hi}].`, `Бинарному поиску нужны отсортированные данные, поэтому вход показан отсортированным. Ищем ${target} в [${lo}..${hi}].`, `ორობით ძებნას დალაგებული მონაცემები სჭირდება, ამიტომ შესავალი დალაგებულია. ვეძებთ ${target}-ს [${lo}..${hi}]-ში.`), 2, { range: [lo, hi], ptr: [{ i: lo, label: "lo" }, { i: hi, label: "hi" }] });
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    R.comparisons++;
    R.push(tr(`mid = (${lo} + ${hi}) // 2 = ${mid}; a[mid] = ${a[mid]}.`, `mid = (${lo} + ${hi}) // 2 = ${mid}; a[mid] = ${a[mid]}.`, `mid = (${lo} + ${hi}) // 2 = ${mid}; a[mid] = ${a[mid]}.`), 4, { range: [lo, hi], ptr: [{ i: lo, label: "lo" }, { i: mid, label: "mid" }, { i: hi, label: "hi" }] }, { [mid]: "compare" });
    if (a[mid] === target) {
      R.push(tr(`a[${mid}] = ${target}: found in ${R.comparisons} steps (linear search could need ${a.length}).`, `a[${mid}] = ${target}: найдено за ${R.comparisons} шагов (линейному поиску могло понадобиться ${a.length}).`, `a[${mid}] = ${target}: ნაპოვნია ${R.comparisons} ნაბიჯში (წრფივ ძებნას შეიძლება ${a.length} დასჭირდეს).`), 6, { range: [lo, hi], ptr: [{ i: mid, label: "mid" }] }, { [mid]: "found" });
      return R.frames;
    }
    if (a[mid] < target) {
      lo = mid + 1;
      R.push(tr(`${a[mid]} < ${target}: the target can only be to the right. lo = ${lo}.`, `${a[mid]} < ${target}: цель может быть только справа. lo = ${lo}.`, `${a[mid]} < ${target}: სამიზნე მხოლოდ მარჯვნივ შეიძლება იყოს. lo = ${lo}.`), 8, { range: [lo, hi], ptr: [{ i: lo, label: "lo" }, { i: hi, label: "hi" }] });
    } else {
      hi = mid - 1;
      R.push(tr(`${a[mid]} > ${target}: the target can only be to the left. hi = ${hi}.`, `${a[mid]} > ${target}: цель может быть только слева. hi = ${hi}.`, `${a[mid]} > ${target}: სამიზნე მხოლოდ მარცხნივ შეიძლება იყოს. hi = ${hi}.`), 10, { range: [lo, hi], ptr: [{ i: lo, label: "lo" }, { i: hi, label: "hi" }] });
    }
  }
  R.push(tr(`lo > hi: the range is empty, so ${target} is not in the array. Return −1.`, `lo > hi: диапазон пуст, значит ${target} нет. Возвращаем −1.`, `lo > hi: დიაპაზონი ცარიელია, ე.ი. ${target} მასივში არ არის. ვაბრუნებთ −1-ს.`), 11, { range: [lo, Math.max(lo - 1, hi)] });
  return R.frames;
}
