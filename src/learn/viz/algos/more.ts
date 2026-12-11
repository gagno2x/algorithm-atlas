import { tr, type Frame, type Role } from "../core";
import type { L } from "../../types";
import type { ArrayState } from "./arrays";
import type { GridState } from "./grids";

/**
 * Traces for the algorithms added with the Level 3–4 curriculum. Each one runs the real algorithm
 * and records a frame at every decision, so the picture, the variables and the caption always agree.
 */

const key = (r: number, c: number) => `${r},${c}`;
type V = [string, string][];

class GridRec {
  frames: Frame<GridState>[] = [];
  push(s: GridState, say: L, line?: number, vars?: V) {
    this.frames.push({
      state: { ...s, cells: s.cells.map((r) => [...r]), roles: { ...s.roles }, side: s.side?.map((x) => ({ ...x, items: [...x.items] })), vars: vars ?? s.vars },
      say,
      line,
      vars,
    });
  }
}

class ArrRec {
  frames: Frame<ArrayState>[] = [];
  push(s: ArrayState, say: L, line?: number, vars?: V) {
    this.frames.push({
      state: { ...s, a: [...s.a], roles: { ...s.roles }, aux: s.aux?.map((x) => ({ ...x, values: [...x.values], roles: x.roles && { ...x.roles }, ptr: x.ptr?.map((p) => ({ ...p })) })), ptr: s.ptr?.map((p) => ({ ...p })) },
      say,
      line,
      vars,
    });
  }
}

/* ───────────── Radix sort (LSD, base 10) ───────────── */

export const RADIX_CODE = `def radix_sort(a):              # non-negative integers
    exp = 1
    while max(a) // exp > 0:
        buckets = [[] for _ in range(10)]
        for x in a:
            buckets[(x // exp) % 10].append(x)
        a = [x for b in buckets for x in b]
        exp *= 10
    return a`;

export function traceRadix(input: number[]): Frame<ArrayState>[] {
  let a = input.map((x) => Math.abs(Math.trunc(x)));
  const R = new ArrRec();
  const max = Math.max(...a, 0);
  const passes = Math.max(1, String(max).length);
  const bucketsRow = (b: number[][]) => b.map((x, d) => ({ label: tr(`digit ${d}`, `цифра ${d}`, `ციფრი ${d}`), values: x.length ? x : [null] }));
  R.push({ a, roles: {} }, tr(`Radix sort never compares two numbers. It sorts by the last digit, then the tens, then the hundreds, keeping earlier order inside each bucket. The largest value ${max} has ${passes} digit(s), so ${passes} pass(es).`, `Поразрядная сортировка не сравнивает числа. Она раскладывает по последней цифре, потом по десяткам, потом по сотням, сохраняя порядок внутри корзины. У наибольшего ${max} ${passes} цифр(ы), значит ${passes} проход(а).`, `თანრიგობრივი დალაგება რიცხვებს არ ადარებს. ის ალაგებს ბოლო ციფრით, შემდეგ ათეულებით, შემდეგ ასეულებით და თითოეულ კალათაში წინა რიგს ინარჩუნებს. უდიდეს ${max}-ს აქვს ${passes} ციფრი, ამიტომ ${passes} გავლაა.`), 2, [["exp", "1"], ["passes", String(passes)]]);
  let exp = 1;
  for (let p = 0; p < passes; p++, exp *= 10) {
    const buckets: number[][] = Array.from({ length: 10 }, () => []);
    const place = tr(exp === 1 ? "ones" : exp === 10 ? "tens" : exp === 100 ? "hundreds" : `×${exp}`, exp === 1 ? "единиц" : exp === 10 ? "десятков" : exp === 100 ? "сотен" : `×${exp}`, exp === 1 ? "ერთეულების" : exp === 10 ? "ათეულების" : exp === 100 ? "ასეულების" : `×${exp}`);
    for (let i = 0; i < a.length; i++) {
      const d = Math.floor(a[i] / exp) % 10;
      buckets[d].push(a[i]);
      const aux = bucketsRow(buckets).filter((_, k) => buckets[k].length);
      R.push({ a, roles: { [i]: "active" }, aux }, tr(`${a[i]}: ${place.en} digit is ${d} → bucket ${d}.`, `${a[i]}: цифра ${place.ru} = ${d} → корзина ${d}.`, `${a[i]}: ${place.ka} ციფრია ${d} → კალათა ${d}.`), 6, [["exp", String(exp)], ["x", String(a[i])], ["digit", String(d)], ["pass", `${p + 1}/${passes}`]]);
    }
    a = buckets.flat();
    R.push({ a, roles: Object.fromEntries(a.map((_, i) => [i, "swap" as Role])) }, tr(`Read the buckets 0 → 9 back into the array. Now it is sorted by the last ${p + 1} digit(s).`, `Собираем корзины 0 → 9 обратно. Теперь массив упорядочен по последним ${p + 1} цифрам.`, `კალათებს 0 → 9 ვაბრუნებთ მასივში. ახლა ის დალაგებულია ბოლო ${p + 1} ციფრით.`), 7, [["exp", String(exp)], ["pass", `${p + 1}/${passes}`]]);
  }
  R.push({ a, roles: Object.fromEntries(a.map((_, i) => [i, "done" as Role])) }, tr(`Sorted with ${passes} pass(es) over ${a.length} numbers: O(d·(n + 10)) and no comparisons at all.`, `Отсортировано за ${passes} проход(а) по ${a.length} числам: O(d·(n + 10)) и ни одного сравнения.`, `დალაგდა ${passes} გავლით ${a.length} რიცხვზე: O(d·(n + 10)) და არც ერთი შედარება.`), 9, [["passes", String(passes)]]);
  return R.frames;
}

/* ───────────── Edit distance ───────────── */

export const EDIT_CODE = `def edit_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i      # delete all
    for j in range(n + 1): dp[0][j] = j      # insert all
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j],      # delete
                                   dp[i][j - 1],      # insert
                                   dp[i - 1][j - 1])  # replace
    return dp[m][n]`;

export function traceEdit(a: string, b: string): Frame<GridState>[] {
  const R = new GridRec();
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  const s: GridState = { cells: dp.map((r, i) => r.map((v, j) => (i === 0 || j === 0 ? String(v) : ""))), roles: {}, rowLabels: ["ε", ...a], colLabels: ["ε", ...b] };
  R.push(s, tr(`dp[i][j] = fewest edits that turn the first i letters of "${a}" into the first j of "${b}". The first row and column are filled: turning "" into j letters takes j insertions.`, `dp[i][j] — наименьшее число правок, превращающих первые i букв "${a}" в первые j букв "${b}". Первая строка и столбец заполнены: из "" в j букв — j вставок.`, `dp[i][j] — რედაქტირების უმცირესი რაოდენობა, რომელიც "${a}"-ის პირველ i ასოს "${b}"-ის პირველ j ასოდ აქცევს. პირველი სტრიქონი და სვეტი შევსებულია: ""-დან j ასომდე — j ჩასმა.`), 4);
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++) {
      const same = a[i - 1] === b[j - 1];
      const del = dp[i - 1][j];
      const ins = dp[i][j - 1];
      const rep = dp[i - 1][j - 1];
      dp[i][j] = same ? rep : 1 + Math.min(del, ins, rep);
      s.cells[i][j] = String(dp[i][j]);
      s.roles = same ? { [key(i - 1, j - 1)]: "compare", [key(i, j)]: "swap" } : { [key(i - 1, j)]: "compare", [key(i, j - 1)]: "compare", [key(i - 1, j - 1)]: "compare", [key(i, j)]: "swap" };
      const op = !same ? (dp[i][j] === 1 + rep ? "replace" : dp[i][j] === 1 + del ? "delete" : "insert") : "keep";
      R.push(
        s,
        same
          ? tr(`'${a[i - 1]}' = '${b[j - 1]}': no edit needed, copy the diagonal ${rep}.`, `'${a[i - 1]}' = '${b[j - 1]}': правка не нужна, берём диагональ ${rep}.`, `'${a[i - 1]}' = '${b[j - 1]}': რედაქტირება არ სჭირდება, ვიღებთ დიაგონალს ${rep}.`)
          : tr(`'${a[i - 1]}' ≠ '${b[j - 1]}': 1 + min(delete ${del}, insert ${ins}, replace ${rep}) = ${dp[i][j]}.`, `'${a[i - 1]}' ≠ '${b[j - 1]}': 1 + min(удалить ${del}, вставить ${ins}, заменить ${rep}) = ${dp[i][j]}.`, `'${a[i - 1]}' ≠ '${b[j - 1]}': 1 + min(წაშლა ${del}, ჩასმა ${ins}, ჩანაცვლება ${rep}) = ${dp[i][j]}.`),
        same ? 9 : 11,
        [["i", String(i)], ["j", String(j)], ["a[i-1]", a[i - 1]], ["b[j-1]", b[j - 1]], ["delete", String(del)], ["insert", String(ins)], ["replace", String(rep)], ["dp[i][j]", `${dp[i][j]} (${op})`]],
      );
    }
  // Walk back to list the edits.
  const roles: Record<string, Role> = {};
  const ops: string[] = [];
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    roles[key(i, j)] = "path";
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) {
      i--;
      j--;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      ops.unshift(`${a[i - 1]}→${b[j - 1]}`);
      i--;
      j--;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      ops.unshift(`−${a[i - 1]}`);
      i--;
    } else {
      ops.unshift(`+${b[j - 1]}`);
      j--;
    }
  }
  roles[key(0, 0)] = "path";
  s.roles = roles;
  s.side = [{ label: tr("edits", "правки", "რედაქტირებები"), items: ops.length ? ops : ["—"] }];
  R.push(s, tr(`Distance ${dp[m][n]}. Walking back from the corner gives one shortest list of edits. Spell checkers rank suggestions this way. O(m·n).`, `Расстояние ${dp[m][n]}. Обратный проход из угла даёт один кратчайший список правок. Так проверка орфографии ранжирует подсказки. O(m·n).`, `მანძილი ${dp[m][n]}. კუთხიდან უკან სვლა რედაქტირებების ერთ უმოკლეს სიას იძლევა. ასე ალაგებს ორთოგრაფიის შემმოწმებელი შეთავაზებებს. O(m·n).`), 14, [["distance", String(dp[m][n])], ["edits", ops.join(" ") || "—"]]);
  return R.frames;
}

/* ───────────── Longest increasing subsequence (O(n²) DP) ───────────── */

export const LIS_CODE = `def lis(a):
    n = len(a)
    dp = [1] * n               # dp[i]: longest ending at i
    for i in range(n):
        for j in range(i):
            if a[j] < a[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp, default=0)`;

export function traceLIS(a: number[]): Frame<GridState>[] {
  const R = new GridRec();
  const n = a.length;
  const dp = new Array<number>(n).fill(1);
  const prev = new Array<number>(n).fill(-1);
  const s: GridState = { cells: [a.map(String), dp.map(() => "")], roles: {}, rowLabels: ["a", "dp"], colLabels: a.map((_, i) => String(i)) };
  R.push(s, tr(`dp[i] = length of the longest increasing subsequence that ends exactly at a[i]. Every element alone has length 1.`, `dp[i] — длина наибольшей возрастающей подпоследовательности, оканчивающейся ровно на a[i]. Каждый элемент сам по себе даёт 1.`, `dp[i] — ზრდადი ქვემიმდევრობის უდიდესი სიგრძე, რომელიც ზუსტად a[i]-ზე მთავრდება. ყოველი ელემენტი თავისთავად 1-ს იძლევა.`), 3);
  for (let i = 0; i < n; i++) {
    s.cells[1][i] = "1";
    for (let j = 0; j < i; j++) {
      const ok = a[j] < a[i];
      const better = ok && dp[j] + 1 > dp[i];
      if (better) {
        dp[i] = dp[j] + 1;
        prev[i] = j;
      }
      s.cells[1][i] = String(dp[i]);
      s.roles = { [key(0, j)]: "compare", [key(0, i)]: "active", [key(1, j)]: ok ? "pivot" : "muted", [key(1, i)]: better ? "swap" : "active" };
      R.push(
        s,
        !ok
          ? tr(`a[${j}] = ${a[j]} is not smaller than a[${i}] = ${a[i]}: it cannot come before it.`, `a[${j}] = ${a[j]} не меньше a[${i}] = ${a[i]}: стоять перед ним не может.`, `a[${j}] = ${a[j]} არ არის a[${i}] = ${a[i]}-ზე ნაკლები: მის წინ ვერ დადგება.`)
          : better
            ? tr(`${a[j]} < ${a[i]}: extend the run ending at ${j}: dp[${i}] = ${dp[j]} + 1 = ${dp[i]}.`, `${a[j]} < ${a[i]}: продлеваем цепочку, оканчивающуюся на ${j}: dp[${i}] = ${dp[j]} + 1 = ${dp[i]}.`, `${a[j]} < ${a[i]}: ვაგრძელებთ ${j}-ზე დამთავრებულ ჯაჭვს: dp[${i}] = ${dp[j]} + 1 = ${dp[i]}.`)
            : tr(`${a[j]} < ${a[i]}, but dp[${j}] + 1 = ${dp[j] + 1} does not beat ${dp[i]}.`, `${a[j]} < ${a[i]}, но dp[${j}] + 1 = ${dp[j] + 1} не лучше ${dp[i]}.`, `${a[j]} < ${a[i]}, მაგრამ dp[${j}] + 1 = ${dp[j] + 1} არ სჯობს ${dp[i]}-ს.`),
        better ? 7 : 6,
        [["i", String(i)], ["j", String(j)], ["a[j]", String(a[j])], ["a[i]", String(a[i])], ["dp[j]+1", ok ? String(dp[j] + 1) : "—"], ["dp[i]", String(dp[i])]],
      );
    }
  }
  const best = n ? dp.indexOf(Math.max(...dp)) : -1;
  const seq: number[] = [];
  const roles: Record<string, Role> = {};
  for (let x = best; x >= 0; x = prev[x]) {
    seq.unshift(a[x]);
    roles[key(0, x)] = "path";
    roles[key(1, x)] = "path";
  }
  s.roles = roles;
  s.side = [{ label: tr("one LIS", "одна НВП", "ერთი უზქ"), items: [seq.join(", ") || "—"] }];
  R.push(s, tr(`Longest length ${n ? dp[best] : 0}: ${seq.join(", ")}. Following the links back from the best cell rebuilds it. O(n²); a patience-sorting trick gives O(n log n).`, `Наибольшая длина ${n ? dp[best] : 0}: ${seq.join(", ")}. Ссылки назад от лучшей клетки восстанавливают её. O(n²); приём «пасьянса» даёт O(n log n).`, `უდიდესი სიგრძე ${n ? dp[best] : 0}: ${seq.join(", ")}. საუკეთესო უჯრიდან უკან ბმულები მას აღადგენს. O(n²); „პასიანსის“ ხერხი O(n log n)-ს იძლევა.`), 8, [["length", String(n ? dp[best] : 0)], ["sequence", seq.join(",")]]);
  return R.frames;
}

/* ───────────── KMP string matching ───────────── */

export const KMP_CODE = `def kmp_search(text, pat):
    lps = prefix_table(pat)     # longest proper prefix = suffix
    hits, k = [], 0             # k = letters of pat matched
    for i, ch in enumerate(text):
        while k > 0 and ch != pat[k]:
            k = lps[k - 1]      # fall back, do not restart
        if ch == pat[k]:
            k += 1
        if k == len(pat):
            hits.append(i - k + 1)
            k = lps[k - 1]
    return hits`;

export function prefixTable(p: string): number[] {
  const lps = new Array<number>(p.length).fill(0);
  let k = 0;
  for (let i = 1; i < p.length; i++) {
    while (k > 0 && p[i] !== p[k]) k = lps[k - 1];
    if (p[i] === p[k]) k++;
    lps[i] = k;
  }
  return lps;
}

export function traceKMP(text: string, pat: string): Frame<GridState>[] {
  const R = new GridRec();
  const lps = prefixTable(pat);
  const n = text.length;
  const empty = () => new Array<string>(n).fill("");
  const s: GridState = { cells: [text.split(""), empty(), empty()], roles: {}, rowLabels: ["text", "pattern", "lps"], colLabels: text.split("").map((_, i) => String(i)) };
  const place = (start: number, k: number) => {
    s.cells[1] = empty();
    s.cells[2] = empty();
    for (let x = 0; x < pat.length && start + x < n; x++) {
      if (start + x < 0) continue;
      s.cells[1][start + x] = pat[x];
      s.cells[2][start + x] = String(lps[x]);
    }
    return k;
  };
  const hits: number[] = [];
  let comparisons = 0;
  place(0, 0);
  R.push(s, tr(`First build the prefix table lps = [${lps.join(", ")}]: for each position, how many letters at the end of the pattern so far repeat its beginning. It tells KMP how far it can fall back without re-reading text.`, `Сначала таблица префиксов lps = [${lps.join(", ")}]: для каждой позиции — сколько последних букв повторяют начало образца. Она говорит KMP, насколько откатиться, не перечитывая текст.`, `ჯერ პრეფიქსების ცხრილი lps = [${lps.join(", ")}]: ყოველი პოზიციისთვის — რამდენი ბოლო ასო იმეორებს ნიმუშის დასაწყისს. ის KMP-ს ეუბნება, რამდენით დაიხიოს ტექსტის თავიდან წაკითხვის გარეშე.`), 2, [["lps", `[${lps.join(",")}]`], ["i", "0"], ["k", "0"]]);
  let k = 0;
  for (let i = 0; i < n; i++) {
    while (k > 0 && text[i] !== pat[k]) {
      comparisons++;
      const from = k;
      k = lps[k - 1];
      place(i - k, k);
      s.roles = { [key(0, i)]: "compare", [key(1, i)]: "compare" };
      R.push(s, tr(`'${text[i]}' ≠ '${pat[from]}'. Instead of restarting, slide the pattern: k = lps[${from - 1}] = ${k}. The text pointer i stays at ${i}.`, `'${text[i]}' ≠ '${pat[from]}'. Вместо перезапуска сдвигаем образец: k = lps[${from - 1}] = ${k}. Указатель i остаётся на ${i}.`, `'${text[i]}' ≠ '${pat[from]}'. თავიდან დაწყების ნაცვლად ნიმუშს ვწევთ: k = lps[${from - 1}] = ${k}. მაჩვენებელი i რჩება ${i}-ზე.`), 6, [["i", String(i)], ["k", String(k)], ["text[i]", text[i]], ["comparisons", String(comparisons)], ["matches", String(hits.length)]]);
    }
    comparisons++;
    const roles: Record<string, Role> = {};
    for (let x = i - k; x < i; x++) roles[key(1, x)] = "path";
    if (text[i] === pat[k]) {
      k++;
      place(i - k + 1, k);
      for (let x = i - k + 1; x <= i; x++) roles[key(1, x)] = "path";
      roles[key(0, i)] = "swap";
      s.roles = roles;
      R.push(s, tr(`text[${i}] = '${text[i]}' matches pattern[${k - 1}]: k = ${k}.`, `text[${i}] = '${text[i]}' совпадает с pattern[${k - 1}]: k = ${k}.`, `text[${i}] = '${text[i]}' ემთხვევა pattern[${k - 1}]-ს: k = ${k}.`), 8, [["i", String(i)], ["k", String(k)], ["text[i]", text[i]], ["comparisons", String(comparisons)], ["matches", String(hits.length)]]);
    } else {
      place(i + 1, 0);
      s.roles = { [key(0, i)]: "compare" };
      R.push(s, tr(`text[${i}] = '${text[i]}' ≠ pattern[0]: move on.`, `text[${i}] = '${text[i]}' ≠ pattern[0]: идём дальше.`, `text[${i}] = '${text[i]}' ≠ pattern[0]: გავდივართ წინ.`), 7, [["i", String(i)], ["k", "0"], ["text[i]", text[i]], ["comparisons", String(comparisons)], ["matches", String(hits.length)]]);
    }
    if (k === pat.length) {
      const at = i - k + 1;
      hits.push(at);
      const fr: Record<string, Role> = {};
      for (let x = at; x <= i; x++) {
        fr[key(0, x)] = "found";
        fr[key(1, x)] = "found";
      }
      s.roles = fr;
      R.push(s, tr(`Full match at index ${at}. Continue with k = lps[${k - 1}] = ${lps[k - 1]} to catch overlapping matches.`, `Полное совпадение на индексе ${at}. Продолжаем с k = lps[${k - 1}] = ${lps[k - 1]}, чтобы найти и перекрывающиеся.`, `სრული დამთხვევა ინდექსზე ${at}. ვაგრძელებთ k = lps[${k - 1}] = ${lps[k - 1]}-ით, რომ გადამფარავებიც ვიპოვოთ.`), 10, [["i", String(i)], ["k", String(k)], ["match at", String(at)], ["comparisons", String(comparisons)], ["matches", String(hits.length)]]);
      k = lps[k - 1];
    }
  }
  s.roles = {};
  s.side = [{ label: tr("matches at", "совпадения на", "დამთხვევები"), items: hits.length ? hits.map(String) : ["—"] }];
  R.push(s, tr(`Done with ${comparisons} letter comparisons for a ${n}-letter text: KMP never moves i backwards, so it is O(n + m). A naive search can need about n·m.`, `Готово: ${comparisons} сравнений букв для текста из ${n} букв. KMP никогда не двигает i назад, поэтому O(n + m). Наивный поиск может потребовать около n·m.`, `მზადაა: ${comparisons} ასოს შედარება ${n}-ასოიანი ტექსტისთვის. KMP i-ს უკან არასოდეს წევს, ამიტომ O(n + m). გულუბრყვილო ძებნას შეიძლება დაახლოებით n·m დასჭირდეს.`), 12, [["comparisons", String(comparisons)], ["matches", String(hits.length)]]);
  return R.frames;
}

/* ───────────── Sliding window (max sum of k consecutive) ───────────── */

export const WINDOW_CODE = `def best_window(a, k):
    s = sum(a[:k])              # first window
    best, at = s, 0
    for i in range(k, len(a)):
        s += a[i] - a[i - k]    # slide: add new, drop old
        if s > best:
            best, at = s, i - k + 1
    return best, at`;

export function traceWindow(a: number[], k: number): Frame<ArrayState>[] {
  const R = new ArrRec();
  k = Math.max(1, Math.min(k, a.length));
  let s = 0;
  for (let i = 0; i < k; i++) s += a[i];
  let best = s;
  let at = 0;
  const win = (lo: number, hi: number, extra: Record<number, Role> = {}) => {
    const r: Record<number, Role> = {};
    for (let x = lo; x <= hi; x++) r[x] = "active";
    for (let x = at; x < at + k; x++) if (r[x] === undefined) r[x] = "muted";
    return { ...r, ...extra };
  };
  R.push({ a, roles: win(0, k - 1), ptr: [{ i: 0, label: "lo" }, { i: k - 1, label: "hi" }] }, tr(`Add up the first window of ${k}: sum = ${s}. Recomputing every window from scratch would cost k additions each time.`, `Складываем первое окно из ${k}: сумма = ${s}. Пересчёт каждого окна с нуля стоил бы k сложений.`, `ვკრებთ ${k}-ის პირველ ფანჯარას: ჯამი = ${s}. ყოველი ფანჯრის თავიდან დათვლა ყოველ ჯერზე k მიმატება დაჯდებოდა.`), 2, [["k", String(k)], ["sum", String(s)], ["best", String(best)], ["at", "0"]]);
  for (let i = k; i < a.length; i++) {
    const old = s;
    s += a[i] - a[i - k];
    const better = s > best;
    if (better) {
      best = s;
      at = i - k + 1;
    }
    R.push({ a, roles: win(i - k + 1, i, { [i]: "swap", [i - k]: "compare" }), ptr: [{ i: i - k + 1, label: "lo" }, { i, label: "hi" }] }, tr(`Slide right: + ${a[i]} (enters), − ${a[i - k]} (leaves): ${old} → ${s}.${better ? " New best." : ""}`, `Сдвиг вправо: + ${a[i]} (входит), − ${a[i - k]} (выходит): ${old} → ${s}.${better ? " Новый максимум." : ""}`, `ვწევთ მარჯვნივ: + ${a[i]} (შემოდის), − ${a[i - k]} (გადის): ${old} → ${s}.${better ? " ახალი საუკეთესო." : ""}`), better ? 7 : 5, [["k", String(k)], ["in", String(a[i])], ["out", String(a[i - k])], ["sum", String(s)], ["best", String(best)], ["at", String(at)]]);
  }
  const r: Record<number, Role> = {};
  for (let x = at; x < at + k; x++) r[x] = "found";
  R.push({ a, roles: r, ptr: [{ i: at, label: "lo" }, { i: at + k - 1, label: "hi" }] }, tr(`Best window starts at ${at} with sum ${best}. Each slide cost one addition and one subtraction: O(n) instead of O(n·k).`, `Лучшее окно начинается с ${at}, сумма ${best}. Каждый сдвиг — одно сложение и одно вычитание: O(n) вместо O(n·k).`, `საუკეთესო ფანჯარა იწყება ${at}-დან, ჯამი ${best}. ყოველი გაწევა — ერთი მიმატება და ერთი გამოკლება: O(n) O(n·k)-ს ნაცვლად.`), 8, [["best", String(best)], ["at", String(at)]]);
  return R.frames;
}

/* ───────────── Prefix sums ───────────── */

export const PREFIX_CODE = `def build(a):
    p = [0]
    for x in a:
        p.append(p[-1] + x)     # p[i] = sum of a[:i]
    return p

def range_sum(p, lo, hi):        # sum of a[lo..hi]
    return p[hi + 1] - p[lo]`;

export function tracePrefix(a: number[], lo: number, hi: number): Frame<ArrayState>[] {
  const R = new ArrRec();
  lo = Math.max(0, Math.min(lo, a.length - 1));
  hi = Math.max(lo, Math.min(hi, a.length - 1));
  const p: (number | null)[] = new Array(a.length + 1).fill(null);
  p[0] = 0;
  const row = (roles: Record<number, Role> = {}) => [{ label: tr("p", "p", "p"), values: p, roles, labels: p.map((_, i) => String(i)) }];
  R.push({ a, roles: {}, aux: row({ 0: "done" }) }, tr(`p[i] will hold the sum of the first i values. p[0] = 0 (sum of nothing).`, `p[i] будет хранить сумму первых i значений. p[0] = 0 (сумма пустого).`, `p[i] შეინახავს პირველი i მნიშვნელობის ჯამს. p[0] = 0 (ცარიელის ჯამი).`), 2, [["i", "0"], ["p[0]", "0"]]);
  for (let i = 0; i < a.length; i++) {
    p[i + 1] = (p[i] as number) + a[i];
    R.push({ a, roles: { [i]: "active" }, aux: row({ [i]: "compare", [i + 1]: "swap" }) }, tr(`p[${i + 1}] = p[${i}] + a[${i}] = ${p[i]} + ${a[i]} = ${p[i + 1]}.`, `p[${i + 1}] = p[${i}] + a[${i}] = ${p[i]} + ${a[i]} = ${p[i + 1]}.`, `p[${i + 1}] = p[${i}] + a[${i}] = ${p[i]} + ${a[i]} = ${p[i + 1]}.`), 4, [["i", String(i)], ["a[i]", String(a[i])], [`p[${i + 1}]`, String(p[i + 1])]]);
  }
  const r: Record<number, Role> = {};
  for (let x = lo; x <= hi; x++) r[x] = "found";
  const ans = (p[hi + 1] as number) - (p[lo] as number);
  R.push({ a, roles: r, aux: row({ [hi + 1]: "pivot", [lo]: "compare" }), ptr: [{ i: lo, label: "lo" }, { i: hi, label: "hi" }] }, tr(`Any range sum is now one subtraction: sum(a[${lo}..${hi}]) = p[${hi + 1}] − p[${lo}] = ${p[hi + 1]} − ${p[lo]} = ${ans}. Building costs O(n) once; each query is O(1).`, `Сумма любого отрезка — одно вычитание: sum(a[${lo}..${hi}]) = p[${hi + 1}] − p[${lo}] = ${p[hi + 1]} − ${p[lo]} = ${ans}. Построение — O(n) один раз, каждый запрос — O(1).`, `ნებისმიერი მონაკვეთის ჯამი — ერთი გამოკლებაა: sum(a[${lo}..${hi}]) = p[${hi + 1}] − p[${lo}] = ${p[hi + 1]} − ${p[lo]} = ${ans}. აგება — O(n) ერთხელ, ყოველი მოთხოვნა — O(1).`), 8, [["lo", String(lo)], ["hi", String(hi)], [`p[${hi + 1}]`, String(p[hi + 1])], [`p[${lo}]`, String(p[lo])], ["sum", String(ans)]]);
  return R.frames;
}

/* ───────────── A* on a grid map ───────────── */

export const ASTAR_CODE = `import heapq

def a_star(grid, start, goal):
    h = lambda p: abs(p[0] - goal[0]) + abs(p[1] - goal[1])
    g = {start: 0}
    came = {}
    open_ = [(h(start), start)]
    while open_:
        f, cur = heapq.heappop(open_)
        if cur == goal:
            return rebuild(came, cur)
        for nxt in neighbours(grid, cur):
            cost = g[cur] + 1
            if cost < g.get(nxt, float("inf")):
                g[nxt] = cost
                came[nxt] = cur
                heapq.heappush(open_, (cost + h(nxt), nxt))
    return None`;

/** rows: strings of '.', '#', 'S', 'G'. With guided=false it is Dijkstra on the same map (h = 0). */
export function traceAStar(rows: string[], guided = true): Frame<GridState>[] {
  const R = new GridRec();
  const H = rows.length;
  const W = rows[0].length;
  let start: [number, number] = [0, 0];
  let goal: [number, number] = [H - 1, W - 1];
  const solid: Record<string, boolean> = {};
  rows.forEach((row, r) =>
    row.split("").forEach((ch, c) => {
      if (ch === "#") solid[key(r, c)] = true;
      if (ch === "S") start = [r, c];
      if (ch === "G") goal = [r, c];
    }),
  );
  const h = (r: number, c: number) => (guided ? Math.abs(r - goal[0]) + Math.abs(c - goal[1]) : 0);
  const g = new Map<string, number>([[key(...start), 0]]);
  const came = new Map<string, string>();
  const closed = new Set<string>();
  const open: [number, number, number, number][] = [[h(...start), 0, ...start]]; // f, tie (h), r, c
  const cells = rows.map((row) => row.split("").map((ch) => (ch === "#" ? "" : ch === "S" ? "S" : ch === "G" ? "G" : "")));
  const s: GridState = { cells, roles: {}, solid };
  const paint = (cur?: string) => {
    const roles: Record<string, Role> = {};
    closed.forEach((x) => (roles[x] = "muted"));
    open.forEach(([, , r, c]) => (roles[key(r, c)] = "frontier"));
    if (cur) roles[cur] = "active";
    roles[key(...goal)] = roles[key(...goal)] ?? "pivot";
    s.roles = roles;
  };
  const label = (r: number, c: number) => {
    if (key(r, c) === key(...start)) return "S";
    if (key(r, c) === key(...goal)) return "G";
    return String(g.get(key(r, c))! + h(r, c));
  };
  paint();
  R.push(s, guided ? tr(`A* searches from S to G. Each cell gets f = g + h: g = steps taken so far, h = straight-line (Manhattan) guess of steps left. It always expands the open cell with the smallest f. Cell numbers below show f.`, `A* ищет путь от S к G. Каждая клетка получает f = g + h: g — пройденные шаги, h — оценка оставшихся по прямой (манхэттенская). Всегда раскрывается открытая клетка с наименьшим f. Числа в клетках — f.`, `A* ეძებს გზას S-დან G-მდე. ყოველი უჯრა იღებს f = g + h: g — გავლილი ნაბიჯები, h — დარჩენილი ნაბიჯების პირდაპირი (მანჰეტენის) შეფასება. ყოველთვის იხსნება ღია უჯრა უმცირესი f-ით. უჯრებში რიცხვები f-ია.`) : tr(`Same map without a guess (h = 0): this is Dijkstra. It expands cells in rings of equal distance, in every direction. Cell numbers show g.`, `Та же карта без оценки (h = 0): это Дейкстра. Он раскрывает клетки кольцами равного расстояния во все стороны. Числа — g.`, `იგივე რუკა შეფასების გარეშე (h = 0): ეს დეიქსტრაა. ის უჯრებს ტოლი მანძილის რგოლებად ხსნის ყველა მიმართულებით. რიცხვები — g.`), 4, [["start", `(${start})`], ["goal", `(${goal})`], ["open", "1"], ["closed", "0"]]);
  let found = false;
  let expanded = 0;
  while (open.length) {
    open.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
    const [f, , r, c] = open.shift()!;
    const k = key(r, c);
    if (closed.has(k)) continue;
    closed.add(k);
    expanded++;
    if (r === goal[0] && c === goal[1]) {
      found = true;
      break;
    }
    paint(k);
    const gc = g.get(k)!;
    const added: string[] = [];
    for (const [dr, dc] of [
      [-1, 0],
      [0, 1],
      [1, 0],
      [0, -1],
    ]) {
      const nr = r + dr;
      const nc = c + dc;
      const nk = key(nr, nc);
      if (nr < 0 || nc < 0 || nr >= H || nc >= W || solid[nk] || closed.has(nk)) continue;
      const cost = gc + 1;
      if (cost < (g.get(nk) ?? Infinity)) {
        g.set(nk, cost);
        came.set(nk, k);
        open.push([cost + h(nr, nc), h(nr, nc), nr, nc]);
        s.cells[nr][nc] = label(nr, nc);
        added.push(`(${nr},${nc})`);
      }
    }
    paint(k);
    R.push(s, tr(`Expand (${r},${c}) with f = ${f} (g = ${gc}, h = ${h(r, c)}). ${added.length ? `Open ${added.join(", ")}.` : "No new cells."}`, `Раскрываем (${r},${c}) с f = ${f} (g = ${gc}, h = ${h(r, c)}). ${added.length ? `Открываем ${added.join(", ")}.` : "Новых клеток нет."}`, `ვხსნით (${r},${c})-ს f = ${f}-ით (g = ${gc}, h = ${h(r, c)}). ${added.length ? `ვხსნით ${added.join(", ")}.` : "ახალი უჯრები არ არის."}`), 12, [["cur", `(${r},${c})`], ["g", String(gc)], ["h", String(h(r, c))], ["f", String(f)], ["open", String(open.length)], ["expanded", String(expanded)]]);
  }
  const roles: Record<string, Role> = {};
  closed.forEach((x) => (roles[x] = "muted"));
  if (found) {
    let x: string | undefined = key(...goal);
    let len = 0;
    while (x) {
      roles[x] = "path";
      x = came.get(x);
      if (x) len++;
    }
    s.roles = roles;
    R.push(s, tr(`Reached G: a shortest route of ${len} steps, after expanding ${expanded} cells. ${guided ? "The guess h pulled the search toward the goal; switch to Dijkstra to compare the count." : "Switch to A* to see how many fewer cells a good guess needs."}`, `Дошли до G: кратчайший маршрут из ${len} шагов, раскрыто ${expanded} клеток. ${guided ? "Оценка h тянула поиск к цели; переключитесь на Дейкстру и сравните число." : "Переключитесь на A*, чтобы увидеть, насколько меньше клеток нужно с хорошей оценкой."}`, `მივედით G-მდე: უმოკლესი მარშრუტი ${len} ნაბიჯით, გაიხსნა ${expanded} უჯრა. ${guided ? "შეფასება h ძებნას მიზნისკენ ექაჩებოდა; გადაერთეთ დეიქსტრაზე და შეადარეთ რიცხვი." : "გადაერთეთ A*-ზე და ნახეთ, რამდენად ნაკლები უჯრა სჭირდება კარგ შეფასებას."}`), 11, [["route", `${len} steps`], ["expanded", String(expanded)]]);
  } else {
    s.roles = roles;
    R.push(s, tr(`No open cells left: G cannot be reached.`, `Открытых клеток не осталось: G недостижима.`, `ღია უჯრები აღარ დარჩა: G მიუწვდომელია.`), 18, [["expanded", String(expanded)]]);
  }
  return R.frames;
}

/* ───────────── Sieve of Eratosthenes ───────────── */

export const SIEVE_CODE = `def primes_up_to(n):
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    p = 2
    while p * p <= n:
        if is_prime[p]:
            for m in range(p * p, n + 1, p):
                is_prime[m] = False
        p += 1
    return [i for i in range(n + 1) if is_prime[i]]`;

export function traceSieve(n: number): Frame<GridState>[] {
  n = Math.max(10, Math.min(100, n));
  const R = new GridRec();
  const cols = 10;
  const rowsN = Math.ceil((n + 1) / cols);
  const prime = new Array<boolean>(n + 1).fill(true);
  prime[0] = prime[1] = false;
  const cells = Array.from({ length: rowsN }, (_, r) => Array.from({ length: cols }, (_, c) => (r * cols + c <= n ? String(r * cols + c) : "")));
  const s: GridState = { cells, roles: {} };
  const at = (x: number) => key(Math.floor(x / cols), x % cols);
  const base = () => {
    const roles: Record<string, Role> = {};
    for (let x = 0; x <= n; x++) if (!prime[x]) roles[at(x)] = "muted";
    return roles;
  };
  s.roles = base();
  R.push(s, tr(`Write down 0..${n}. 0 and 1 are not prime. Every number we never cross out will be prime.`, `Выписываем 0..${n}. 0 и 1 не простые. Каждое число, которое мы так и не вычеркнем, окажется простым.`, `ვწერთ 0..${n}-ს. 0 და 1 მარტივი არ არის. ყოველი რიცხვი, რომელსაც არ გადავხაზავთ, მარტივი აღმოჩნდება.`), 3, [["n", String(n)], ["p", "2"], ["crossed", "2"]]);
  let crossed = 2;
  for (let p = 2; p * p <= n; p++) {
    if (!prime[p]) continue;
    const hit: number[] = [];
    for (let m = p * p; m <= n; m += p) {
      if (prime[m]) crossed++;
      prime[m] = false;
      hit.push(m);
    }
    const roles = base();
    roles[at(p)] = "found";
    hit.forEach((m) => (roles[at(m)] = "compare"));
    s.roles = roles;
    R.push(s, tr(`${p} is prime. Cross out its multiples starting at ${p}² = ${p * p} (smaller ones were already crossed by smaller primes): ${hit.slice(0, 8).join(", ")}${hit.length > 8 ? ", …" : ""}.`, `${p} — простое. Вычёркиваем его кратные, начиная с ${p}² = ${p * p} (меньшие уже вычеркнуты меньшими простыми): ${hit.slice(0, 8).join(", ")}${hit.length > 8 ? ", …" : ""}.`, `${p} მარტივია. ვხაზავთ მის ჯერადებს ${p}² = ${p * p}-დან დაწყებული (უმცირესები უკვე გადახაზეს უმცირესმა მარტივებმა): ${hit.slice(0, 8).join(", ")}${hit.length > 8 ? ", …" : ""}.`), 7, [["p", String(p)], ["p²", String(p * p)], ["step", String(p)], ["crossed", String(crossed)]]);
  }
  const primes = prime.map((v, i) => (v ? i : -1)).filter((x) => x >= 0);
  const roles = base();
  primes.forEach((x) => (roles[at(x)] = "found"));
  s.roles = roles;
  R.push(s, tr(`We could stop once p² > ${n}: any composite ≤ ${n} has a factor ≤ √${n}. ${primes.length} primes remain. O(n log log n).`, `Можно остановиться, когда p² > ${n}: любое составное ≤ ${n} имеет делитель ≤ √${n}. Осталось ${primes.length} простых. O(n log log n).`, `შეგვიძლია გავჩერდეთ, როცა p² > ${n}: ყოველ შედგენილს ≤ ${n} აქვს გამყოფი ≤ √${n}. დარჩა ${primes.length} მარტივი. O(n log log n).`), 10, [["primes", String(primes.length)], ["crossed", String(crossed)]]);
  return R.frames;
}
