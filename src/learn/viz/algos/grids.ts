import { tr, type Frame, type Role } from "../core";
import type { L } from "../../types";

/** A table or board: DP tables, chess boards, mazes, sudoku. */
export interface GridState {
  cells: string[][];
  roles: Record<string, Role>;
  rowLabels?: string[];
  colLabels?: string[];
  /** Cells drawn as walls (mazes) or fixed givens (sudoku). */
  solid?: Record<string, boolean>;
  /** A list shown beside the grid: results found, the current recursion path... */
  side?: { label: L; items: string[] }[];
  square?: boolean;
  /** Variables for the state panel. */
  vars?: [string, string][];
}

const k = (r: number, c: number) => `${r},${c}`;

class Rec {
  frames: Frame<GridState>[] = [];
  push(s: GridState, say: L, line?: number) {
    this.frames.push({
      state: {
        ...s,
        cells: s.cells.map((r) => [...r]),
        roles: { ...s.roles },
        side: s.side?.map((x) => ({ ...x, items: [...x.items] })),
      },
      say,
      line,
    });
  }
}

/* ───────────── Fibonacci (bottom-up) ───────────── */

export const FIB_CODE = `def fib(n):
    if n < 2:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]`;

export function traceFib(n: number): Frame<GridState>[] {
  n = Math.max(1, Math.min(20, n));
  const R = new Rec();
  const dp = new Array<number>(n + 1).fill(0);
  dp[1] = 1;
  const s: GridState = { cells: [dp.map((_, i) => (i < 2 ? String(dp[i]) : ""))], roles: {}, colLabels: dp.map((_, i) => String(i)) };
  R.push(s, tr(`Naive recursion recomputes the same values again and again (fib(${n}) makes about ${Math.round(1.618 ** n)} calls). Instead, fill a table from the bottom: dp[0] = 0, dp[1] = 1.`, `Наивная рекурсия пересчитывает одно и то же (fib(${n}) делает около ${Math.round(1.618 ** n)} вызовов). Вместо этого заполняем таблицу снизу: dp[0] = 0, dp[1] = 1.`, `გულუბრყვილო რეკურსია ერთსა და იმავეს ხელახლა ითვლის (fib(${n}) დაახლოებით ${Math.round(1.618 ** n)} გამოძახებას აკეთებს). სანაცვლოდ ცხრილს ქვემოდან ვავსებთ: dp[0] = 0, dp[1] = 1.`), 5);
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
    s.cells[0][i] = String(dp[i]);
    s.roles = { [k(0, i - 1)]: "compare", [k(0, i - 2)]: "compare", [k(0, i)]: "swap" };
    s.vars = [["i", String(i)], ["dp[i-1]", String(dp[i - 1])], ["dp[i-2]", String(dp[i - 2])], ["dp[i]", String(dp[i])], ["additions", String(i - 1)]];
    R.push(s, tr(`dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.`, `dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.`, `dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.`), 7);
  }
  s.roles = { [k(0, n)]: "found" };
  R.push(s, tr(`fib(${n}) = ${dp[n]}, with ${Math.max(0, n - 1)} additions: O(n) time instead of exponential.`, `fib(${n}) = ${dp[n]} за ${Math.max(0, n - 1)} сложений: O(n) вместо экспоненты.`, `fib(${n}) = ${dp[n]}, ${Math.max(0, n - 1)} მიმატებით: O(n) ექსპონენციალურის ნაცვლად.`), 8);
  return R.frames;
}

/* ───────────── 0/1 Knapsack ───────────── */

export const KNAPSACK_CODE = `def knapsack(items, cap):        # items: [(weight, value)]
    n = len(items)
    dp = [[0] * (cap + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        w, v = items[i - 1]
        for c in range(cap + 1):
            dp[i][c] = dp[i - 1][c]               # skip item i
            if w <= c:
                dp[i][c] = max(dp[i][c], dp[i - 1][c - w] + v)
    return dp[n][cap]`;

export function traceKnapsack(items: [number, number][], cap: number): Frame<GridState>[] {
  const R = new Rec();
  const n = items.length;
  const dp = Array.from({ length: n + 1 }, () => new Array<number>(cap + 1).fill(0));
  const s: GridState = {
    cells: dp.map((r, i) => r.map((v) => (i === 0 ? String(v) : ""))),
    roles: {},
    rowLabels: ["—", ...items.map(([w, v], i) => `#${i + 1} (${w}kg, ${v})`)],
    colLabels: dp[0].map((_, c) => String(c)),
  };
  R.push(s, tr(`dp[i][c] = best value using the first i items with capacity c. Row 0 (no items) is all zeros.`, `dp[i][c] — лучшая ценность из первых i предметов при вместимости c. Строка 0 (без предметов) — нули.`, `dp[i][c] — საუკეთესო ღირებულება პირველი i ნივთით, ტევადობით c. სტრიქონი 0 (ნივთების გარეშე) — ნულები.`), 3);
  for (let i = 1; i <= n; i++) {
    const [w, v] = items[i - 1];
    for (let c = 0; c <= cap; c++) {
      dp[i][c] = dp[i - 1][c];
      const roles: Record<string, Role> = { [k(i - 1, c)]: "compare" };
      let say = tr(`Item ${i} (${w}kg) does not fit in ${c}: copy ${dp[i - 1][c]} from above.`, `Предмет ${i} (${w}кг) не влезает в ${c}: копируем ${dp[i - 1][c]} сверху.`, `ნივთი ${i} (${w}კგ) ${c}-ში არ ეტევა: ზემოდან ვაკოპირებთ ${dp[i - 1][c]}-ს.`);
      if (w <= c) {
        roles[k(i - 1, c - w)] = "pivot";
        const take = dp[i - 1][c - w] + v;
        if (take > dp[i][c]) {
          say = tr(`c = ${c}: take item ${i}: ${dp[i - 1][c - w]} + ${v} = ${take} beats skipping (${dp[i][c]}).`, `c = ${c}: берём предмет ${i}: ${dp[i - 1][c - w]} + ${v} = ${take} лучше, чем без него (${dp[i][c]}).`, `c = ${c}: ვიღებთ ნივთს ${i}: ${dp[i - 1][c - w]} + ${v} = ${take} სჯობს გამოტოვებას (${dp[i][c]}).`);
          dp[i][c] = take;
        } else {
          say = tr(`c = ${c}: taking item ${i} gives ${take}, skipping keeps ${dp[i][c]}: skip.`, `c = ${c}: с предметом ${i} — ${take}, без него — ${dp[i][c]}: не берём.`, `c = ${c}: ნივთით ${i} — ${take}, მის გარეშე — ${dp[i][c]}: არ ვიღებთ.`);
        }
      }
      s.cells[i][c] = String(dp[i][c]);
      roles[k(i, c)] = "swap";
      s.vars = [["i", String(i)], ["c", String(c)], ["w", String(w)], ["v", String(v)], ["skip", String(dp[i - 1][c])], ["take", w <= c ? String(dp[i - 1][c - w] + v) : "—"], ["dp[i][c]", String(dp[i][c])]];
      s.roles = roles;
      R.push(s, say, w <= c ? 9 : 7);
    }
  }
  // Trace back which items were taken.
  const taken: number[] = [];
  let c = cap;
  const roles: Record<string, Role> = {};
  for (let i = n; i >= 1; i--) {
    roles[k(i, c)] = "path";
    if (dp[i][c] !== dp[i - 1][c]) {
      taken.unshift(i);
      c -= items[i - 1][0];
    }
  }
  s.roles = { ...roles, [k(n, cap)]: "found" };
  s.side = [{ label: tr("items taken", "взятые предметы", "აღებული ნივთები"), items: taken.map((i) => `#${i}`) }];
  R.push(s, tr(`Best value ${dp[n][cap]}. Walking back up the table shows the items: ${taken.map((i) => "#" + i).join(", ") || "none"}. O(n·C) time.`, `Лучшая ценность ${dp[n][cap]}. Обратный проход по таблице даёт предметы: ${taken.map((i) => "#" + i).join(", ") || "никаких"}. O(n·C).`, `საუკეთესო ღირებულება ${dp[n][cap]}. ცხრილში უკან სვლა ნივთებს გვაჩვენებს: ${taken.map((i) => "#" + i).join(", ") || "არცერთი"}. O(n·C).`), 10);
  return R.frames;
}

/* ───────────── LCS ───────────── */

export const LCS_CODE = `def lcs(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`;

export function traceLCS(a: string, b: string): Frame<GridState>[] {
  const R = new Rec();
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  const s: GridState = {
    cells: dp.map((r, i) => r.map((v, j) => (i === 0 || j === 0 ? String(v) : ""))),
    roles: {},
    rowLabels: ["ε", ...a.split("")],
    colLabels: ["ε", ...b.split("")],
  };
  R.push(s, tr(`dp[i][j] = length of the longest common subsequence of the first i letters of "${a}" and the first j of "${b}".`, `dp[i][j] — длина наибольшей общей подпоследовательности первых i букв "${a}" и первых j букв "${b}".`, `dp[i][j] — "${a}"-ის პირველი i ასოსა და "${b}"-ის პირველი j ასოს უგრძესი საერთო ქვემიმდევრობის სიგრძე.`), 3);
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++) {
      let say: L;
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
        s.roles = { [k(i - 1, j - 1)]: "compare", [k(i, j)]: "swap" };
        say = tr(`'${a[i - 1]}' = '${b[j - 1]}': extend the diagonal, ${dp[i - 1][j - 1]} + 1 = ${dp[i][j]}.`, `'${a[i - 1]}' = '${b[j - 1]}': продлеваем диагональ, ${dp[i - 1][j - 1]} + 1 = ${dp[i][j]}.`, `'${a[i - 1]}' = '${b[j - 1]}': დიაგონალს ვაგრძელებთ, ${dp[i - 1][j - 1]} + 1 = ${dp[i][j]}.`);
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        s.roles = { [k(i - 1, j)]: "compare", [k(i, j - 1)]: "compare", [k(i, j)]: "swap" };
        say = tr(`'${a[i - 1]}' ≠ '${b[j - 1]}': take the better of above (${dp[i - 1][j]}) and left (${dp[i][j - 1]}).`, `'${a[i - 1]}' ≠ '${b[j - 1]}': берём лучшее из верхней (${dp[i - 1][j]}) и левой (${dp[i][j - 1]}).`, `'${a[i - 1]}' ≠ '${b[j - 1]}': ვიღებთ საუკეთესოს ზედასა (${dp[i - 1][j]}) და მარცხენას (${dp[i][j - 1]}) შორის.`);
      }
      s.cells[i][j] = String(dp[i][j]);
      s.vars = [["i", String(i)], ["j", String(j)], ["a[i-1]", a[i - 1]], ["b[j-1]", b[j - 1]], ["match", a[i - 1] === b[j - 1] ? "yes" : "no"], ["dp[i][j]", String(dp[i][j])]];
      R.push(s, say, a[i - 1] === b[j - 1] ? 7 : 9);
    }
  let i = m;
  let j = n;
  const out: string[] = [];
  const roles: Record<string, Role> = {};
  while (i > 0 && j > 0) {
    roles[k(i, j)] = "path";
    if (a[i - 1] === b[j - 1]) {
      out.unshift(a[i - 1]);
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
    else j--;
  }
  s.roles = roles;
  s.side = [{ label: tr("one LCS", "одна НОП", "ერთი უსქ"), items: [out.join("") || "∅"] }];
  R.push(s, tr(`LCS length ${dp[m][n]}: "${out.join("")}". Diagonal steps on the path are the shared letters. O(m·n).`, `Длина НОП ${dp[m][n]}: "${out.join("")}". Диагональные шаги пути — общие буквы. O(m·n).`, `უსქ-ის სიგრძე ${dp[m][n]}: "${out.join("")}". გზის დიაგონალური ნაბიჯები საერთო ასოებია. O(m·n).`), 10);
  return R.frames;
}

/* ───────────── Coin change (fewest coins) ───────────── */

export const COIN_CODE = `def min_coins(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1
    return dp[amount] if dp[amount] < INF else -1`;

export function traceCoins(coins: number[], amount: number): Frame<GridState>[] {
  const R = new Rec();
  const dp = [0, ...new Array<number>(amount).fill(Infinity)];
  const show = (v: number) => (v === Infinity ? "∞" : String(v));
  const s: GridState = { cells: [dp.map(show)], roles: {}, colLabels: dp.map((_, a) => String(a)) };
  R.push(s, tr(`dp[a] = fewest coins that make amount a. dp[0] = 0; the rest start at ∞. Coins: ${coins.join(", ")}.`, `dp[a] — наименьшее число монет для суммы a. dp[0] = 0, остальные ∞. Монеты: ${coins.join(", ")}.`, `dp[a] — მონეტების უმცირესი რაოდენობა a თანხისთვის. dp[0] = 0, დანარჩენი ∞. მონეტები: ${coins.join(", ")}.`), 3);
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c > a) continue;
      const better = dp[a - c] + 1 < dp[a];
      if (better) dp[a] = dp[a - c] + 1;
      s.cells[0][a] = show(dp[a]);
      s.roles = { [k(0, a - c)]: "compare", [k(0, a)]: better ? "swap" : "active" };
      s.vars = [["a", String(a)], ["coin", String(c)], [`dp[${a - c}]+1`, show(dp[a - c] + 1)], ["dp[a]", show(dp[a])], ["better", better ? "yes" : "no"]];
      R.push(
        s,
        better
          ? tr(`a = ${a}, coin ${c}: dp[${a - c}] + 1 = ${dp[a]} — new best.`, `a = ${a}, монета ${c}: dp[${a - c}] + 1 = ${dp[a]} — новый лучший.`, `a = ${a}, მონეტა ${c}: dp[${a - c}] + 1 = ${dp[a]} — ახალი საუკეთესო.`)
          : tr(`a = ${a}, coin ${c}: dp[${a - c}] + 1 = ${show(dp[a - c] + 1)} is not better than ${show(dp[a])}.`, `a = ${a}, монета ${c}: dp[${a - c}] + 1 = ${show(dp[a - c] + 1)} не лучше ${show(dp[a])}.`, `a = ${a}, მონეტა ${c}: dp[${a - c}] + 1 = ${show(dp[a - c] + 1)} არ სჯობს ${show(dp[a])}-ს.`),
        6,
      );
    }
  }
  s.roles = { [k(0, amount)]: "found" };
  R.push(s, dp[amount] === Infinity ? tr(`${amount} cannot be made from these coins: return −1.`, `${amount} нельзя набрать этими монетами: −1.`, `${amount} ამ მონეტებით ვერ შედგება: −1.`) : tr(`Fewest coins for ${amount}: ${dp[amount]}. Greedy "largest coin first" can fail (try coins 1, 3, 4 and amount 6); DP cannot.`, `Наименьшее число монет для ${amount}: ${dp[amount]}. Жадный «сначала крупная» может ошибиться (монеты 1, 3, 4 и сумма 6); DP — нет.`, `${amount}-ისთვის უმცირესი რაოდენობა: ${dp[amount]}. ხარბი „ჯერ დიდი მონეტა“ შეიძლება შეცდეს (მონეტები 1, 3, 4 და თანხა 6); DP — არა.`), 8);
  return R.frames;
}

/* ───────────── Grid paths ───────────── */

export const GRIDPATH_CODE = `def count_paths(grid):           # 1 = blocked
    rows, cols = len(grid), len(grid[0])
    dp = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                dp[r][c] = 0
            elif r == 0 and c == 0:
                dp[r][c] = 1
            else:
                up = dp[r - 1][c] if r > 0 else 0
                left = dp[r][c - 1] if c > 0 else 0
                dp[r][c] = up + left
    return dp[-1][-1]`;

export function traceGridPaths(blocked: boolean[][]): Frame<GridState>[] {
  const R = new Rec();
  const rows = blocked.length;
  const cols = blocked[0].length;
  const dp = Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
  const solid: Record<string, boolean> = {};
  blocked.forEach((row, r) => row.forEach((b, c) => b && (solid[k(r, c)] = true)));
  const s: GridState = { cells: dp.map((r) => r.map(() => "")), roles: {}, solid, square: true };
  R.push(s, tr(`Count paths from the top-left to the bottom-right moving only right or down. Dark cells are blocked.`, `Считаем пути из левого верхнего угла в правый нижний, двигаясь только вправо или вниз. Тёмные клетки закрыты.`, `ვითვლით გზებს ზედა მარცხენადან ქვედა მარჯვენამდე, მხოლოდ მარჯვნივ ან ქვემოთ. მუქი უჯრები დაკეტილია.`), 1);
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      if (blocked[r][c]) continue;
      if (r === 0 && c === 0) dp[r][c] = 1;
      else dp[r][c] = (r > 0 ? dp[r - 1][c] : 0) + (c > 0 ? dp[r][c - 1] : 0);
      s.cells[r][c] = String(dp[r][c]);
      s.roles = { [k(r, c)]: "swap", ...(r > 0 && !blocked[r - 1][c] ? { [k(r - 1, c)]: "compare" as Role } : {}), ...(c > 0 && !blocked[r][c - 1] ? { [k(r, c - 1)]: "compare" as Role } : {}) };
      R.push(s, r === 0 && c === 0 ? tr(`The start has exactly 1 path (stand still).`, `В старт ровно 1 путь.`, `სტარტამდე ზუსტად 1 გზაა.`) : tr(`(${r},${c}) = from above ${r > 0 ? dp[r - 1][c] : 0} + from the left ${c > 0 ? dp[r][c - 1] : 0} = ${dp[r][c]}.`, `(${r},${c}) = сверху ${r > 0 ? dp[r - 1][c] : 0} + слева ${c > 0 ? dp[r][c - 1] : 0} = ${dp[r][c]}.`, `(${r},${c}) = ზემოდან ${r > 0 ? dp[r - 1][c] : 0} + მარცხნიდან ${c > 0 ? dp[r][c - 1] : 0} = ${dp[r][c]}.`), r === 0 && c === 0 ? 9 : 13);
    }
  s.roles = { [k(rows - 1, cols - 1)]: "found" };
  R.push(s, tr(`${dp[rows - 1][cols - 1]} different paths. Each cell is computed once: O(rows · cols).`, `${dp[rows - 1][cols - 1]} различных путей. Каждая клетка считается один раз: O(rows · cols).`, `${dp[rows - 1][cols - 1]} განსხვავებული გზა. ყოველი უჯრა ერთხელ ითვლება: O(rows · cols).`), 14);
  return R.frames;
}

/* ───────────── N-Queens ───────────── */

export const QUEENS_CODE = `def solve(n):
    cols, d1, d2 = set(), set(), set()
    board = []
    def place(r):
        if r == n:
            return True
        for c in range(n):
            if c in cols or r - c in d1 or r + c in d2:
                continue                    # attacked
            cols.add(c); d1.add(r - c); d2.add(r + c)
            board.append(c)
            if place(r + 1):
                return True
            cols.remove(c); d1.remove(r - c); d2.remove(r + c)
            board.pop()                     # backtrack
        return False
    place(0)
    return board`;

export function traceQueens(n: number): Frame<GridState>[] {
  n = Math.max(4, Math.min(8, n));
  const R = new Rec();
  const board: number[] = [];
  const cols = new Set<number>();
  const d1 = new Set<number>();
  const d2 = new Set<number>();
  const s: GridState = { cells: Array.from({ length: n }, () => new Array<string>(n).fill("")), roles: {}, square: true, side: [{ label: tr("backtracks", "откаты", "უკან დაბრუნებები"), items: ["0"] }] };
  let backs = 0;
  const draw = () => {
    s.cells = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => (board[r] === c ? "♛" : "")));
    s.side![0].items = [String(backs)];
  };
  R.push(s, tr(`Place ${n} queens so that none attack each other: one per row, trying columns left to right.`, `Расставляем ${n} ферзей так, чтобы они не били друг друга: по одному в ряд, перебирая столбцы слева направо.`, `ვსვამთ ${n} ლაზიერს ისე, რომ ერთმანეთს არ ესხმოდნენ: თითო რიგში, სვეტებს მარცხნიდან მარჯვნივ ვცდით.`), 4);
  const LIMIT = 420;
  const place = (r: number): boolean => {
    if (r === n) return true;
    for (let c = 0; c < n; c++) {
      if (R.frames.length > LIMIT) return false;
      if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) {
        draw();
        s.roles = { [k(r, c)]: "swap" };
        R.push(s, tr(`Row ${r}, column ${c} is attacked.`, `Ряд ${r}, столбец ${c} под боем.`, `რიგი ${r}, სვეტი ${c} დარტყმის ქვეშაა.`), 9);
        continue;
      }
      cols.add(c);
      d1.add(r - c);
      d2.add(r + c);
      board.push(c);
      draw();
      s.roles = { [k(r, c)]: "active" };
      R.push(s, tr(`Row ${r}: put a queen in column ${c}.`, `Ряд ${r}: ставим ферзя в столбец ${c}.`, `რიგი ${r}: ლაზიერს ვსვამთ სვეტში ${c}.`), 11);
      if (place(r + 1)) return true;
      cols.delete(c);
      d1.delete(r - c);
      d2.delete(r + c);
      board.pop();
      backs++;
      draw();
      s.roles = { [k(r, c)]: "pivot" };
      R.push(s, tr(`Dead end below: remove the queen from (${r}, ${c}) and try the next column.`, `Ниже тупик: убираем ферзя с (${r}, ${c}) и пробуем следующий столбец.`, `ქვემოთ ჩიხია: ლაზიერს ვიღებთ (${r}, ${c})-დან და შემდეგ სვეტს ვცდით.`), 16);
    }
    return false;
  };
  const ok = place(0);
  draw();
  s.roles = ok ? Object.fromEntries(board.map((c, r) => [k(r, c), "found" as Role])) : {};
  R.push(s, ok ? tr(`Solved after ${backs} backtracks: columns ${board.join(", ")}.`, `Решено после ${backs} откатов: столбцы ${board.join(", ")}.`, `ამოიხსნა ${backs} უკან დაბრუნების შემდეგ: სვეტები ${board.join(", ")}.`) : tr(`Stopped: too many steps to show.`, `Остановлено: слишком много шагов для показа.`, `შეჩერდა: საჩვენებლად მეტისმეტად ბევრი ნაბიჯია.`), 18);
  return R.frames;
}

/* ───────────── Sudoku (4×4) ───────────── */

export const SUDOKU_CODE = `def solve(board):                 # 0 = empty, 4×4 with 2×2 boxes
    for r in range(4):
        for c in range(4):
            if board[r][c] == 0:
                for v in range(1, 5):
                    if ok(board, r, c, v):
                        board[r][c] = v
                        if solve(board):
                            return True
                        board[r][c] = 0      # backtrack
                return False                 # nothing fits here
    return True                              # no empty cell left

def ok(b, r, c, v):
    br, bc = r - r % 2, c - c % 2
    return (v not in b[r] and all(b[i][c] != v for i in range(4))
            and all(b[i][j] != v for i in range(br, br + 2) for j in range(bc, bc + 2)))`;

export function traceSudoku(puzzle: number[][]): Frame<GridState>[] {
  const R = new Rec();
  const b = puzzle.map((r) => [...r]);
  const solid: Record<string, boolean> = {};
  b.forEach((row, r) => row.forEach((v, c) => v && (solid[k(r, c)] = true)));
  const s: GridState = { cells: b.map((r) => r.map((v) => (v ? String(v) : ""))), roles: {}, solid, square: true };
  const sync = () => (s.cells = b.map((r) => r.map((v) => (v ? String(v) : ""))));
  const ok = (r: number, c: number, v: number) => {
    const br = r - (r % 2);
    const bc = c - (c % 2);
    if (b[r].includes(v)) return false;
    for (let i = 0; i < 4; i++) if (b[i][c] === v) return false;
    for (let i = br; i < br + 2; i++) for (let j = bc; j < bc + 2; j++) if (b[i][j] === v) return false;
    return true;
  };
  R.push(s, tr(`Fill each empty cell with 1–4 so every row, column and 2×2 box has each digit once. Bold cells are given.`, `Заполняем пустые клетки цифрами 1–4, чтобы в каждой строке, столбце и квадрате 2×2 каждая цифра была один раз. Жирные — заданы.`, `ცარიელ უჯრებს 1–4-ით ვავსებთ ისე, რომ ყოველ სტრიქონში, სვეტსა და 2×2 კვადრატში თითო ციფრი ერთხელ იყოს. მუქი — მოცემულია.`), 1);
  const solve = (): boolean => {
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++)
        if (b[r][c] === 0) {
          for (let v = 1; v <= 4; v++) {
            if (!ok(r, c, v)) continue;
            b[r][c] = v;
            sync();
            s.roles = { [k(r, c)]: "active" };
            R.push(s, tr(`Try ${v} at (${r}, ${c}): no conflict so far.`, `Пробуем ${v} в (${r}, ${c}): пока конфликтов нет.`, `ვცდით ${v}-ს (${r}, ${c})-ში: ჯერჯერობით კონფლიქტი არ არის.`), 7);
            if (solve()) return true;
            b[r][c] = 0;
            sync();
            s.roles = { [k(r, c)]: "pivot" };
            R.push(s, tr(`${v} at (${r}, ${c}) led to a dead end: erase it.`, `${v} в (${r}, ${c}) привело в тупик: стираем.`, `${v} (${r}, ${c})-ში ჩიხამდე მიგვიყვანა: ვშლით.`), 10);
          }
          s.roles = { [k(r, c)]: "swap" };
          R.push(s, tr(`No digit fits at (${r}, ${c}): go back to the previous choice.`, `В (${r}, ${c}) ничего не подходит: возвращаемся к предыдущему выбору.`, `(${r}, ${c})-ში არაფერი ჯდება: წინა არჩევანს ვუბრუნდებით.`), 11);
          return false;
        }
    return true;
  };
  const ok2 = solve();
  s.roles = {};
  R.push(s, ok2 ? tr(`Solved. The same backtracking solves 9×9 sudoku, just with a much bigger search.`, `Решено. Тот же перебор с возвратом решает судоку 9×9, только поиск намного больше.`, `ამოიხსნა. იგივე უკუსვლით ძებნა 9×9 სუდოკუსაც ხსნის, უბრალოდ ძებნა გაცილებით დიდია.`) : tr(`This puzzle has no solution.`, `У этой головоломки нет решения.`, `ამ თავსატეხს ამოხსნა არ აქვს.`), 12);
  return R.frames;
}

/* ───────────── Maze (DFS with backtracking) ───────────── */

export const MAZE_CODE = `def solve(maze, r, c, seen, path):    # 1 = wall
    if not (0 <= r < len(maze) and 0 <= c < len(maze[0])):
        return False
    if maze[r][c] == 1 or (r, c) in seen:
        return False
    seen.add((r, c))
    path.append((r, c))
    if (r, c) == (len(maze) - 1, len(maze[0]) - 1):
        return True                     # exit reached
    for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
        if solve(maze, r + dr, c + dc, seen, path):
            return True
    path.pop()                          # dead end: backtrack
    return False`;

export function traceMaze(walls: boolean[][]): Frame<GridState>[] {
  const R = new Rec();
  const rows = walls.length;
  const cols = walls[0].length;
  const solid: Record<string, boolean> = {};
  walls.forEach((row, r) => row.forEach((w, c) => w && (solid[k(r, c)] = true)));
  const s: GridState = { cells: walls.map((row) => row.map(() => "")), roles: {}, solid, square: true };
  const path: [number, number][] = [];
  const dead = new Set<string>();
  const draw = (cur?: [number, number], role: Role = "active") => {
    const roles: Record<string, Role> = {};
    dead.forEach((d) => (roles[d] = "muted"));
    path.forEach(([r, c]) => (roles[k(r, c)] = "path"));
    if (cur) roles[k(cur[0], cur[1])] = role;
    s.roles = roles;
    s.cells = walls.map((row, r) => row.map((_, c) => (r === 0 && c === 0 ? "S" : r === rows - 1 && c === cols - 1 ? "E" : "")));
  };
  draw();
  R.push(s, tr(`Find a way from S to E. Try right, down, left, up; on a dead end, step back.`, `Ищем путь из S в E. Пробуем вправо, вниз, влево, вверх; в тупике — шаг назад.`, `ვეძებთ გზას S-დან E-მდე. ვცდით მარჯვნივ, ქვემოთ, მარცხნივ, ზემოთ; ჩიხში — ნაბიჯი უკან.`), 1);
  const LIMIT = 400;
  const solve = (r: number, c: number): boolean => {
    if (R.frames.length > LIMIT) return false;
    if (r < 0 || c < 0 || r >= rows || c >= cols) return false;
    if (walls[r][c] || path.some(([a, b]) => a === r && b === c) || dead.has(k(r, c))) return false;
    path.push([r, c]);
    draw([r, c]);
    R.push(s, tr(`Step into (${r}, ${c}).`, `Шагаем в (${r}, ${c}).`, `ვდგამთ ნაბიჯს (${r}, ${c})-ში.`), 7);
    if (r === rows - 1 && c === cols - 1) return true;
    for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) if (solve(r + dr, c + dc)) return true;
    path.pop();
    dead.add(k(r, c));
    draw([r, c], "swap");
    R.push(s, tr(`(${r}, ${c}) leads nowhere: backtrack.`, `(${r}, ${c}) никуда не ведёт: возвращаемся.`, `(${r}, ${c}) არსად მიდის: ვბრუნდებით.`), 13);
    return false;
  };
  const ok = solve(0, 0);
  draw();
  R.push(s, ok ? tr(`Exit reached. Path length ${path.length} cells. DFS finds a path, not necessarily the shortest — BFS would.`, `Выход найден. Длина пути ${path.length} клеток. DFS находит путь, но не обязательно кратчайший — для этого BFS.`, `გასასვლელი ნაპოვნია. გზის სიგრძე ${path.length} უჯრა. DFS პოულობს გზას, მაგრამ არა აუცილებლად უმოკლესს — ამისთვის BFS-ია.`) : tr(`No way out exists.`, `Выхода нет.`, `გასასვლელი არ არსებობს.`), 8);
  return R.frames;
}

/* ───────────── Permutations ───────────── */

export const PERM_CODE = `def permutations(items):
    out, path = [], []
    used = [False] * len(items)
    def go():
        if len(path) == len(items):
            out.append(path[:])
            return
        for i, x in enumerate(items):
            if not used[i]:
                used[i] = True; path.append(x)
                go()
                used[i] = False; path.pop()   # undo the choice
    go()
    return out`;

export function tracePermutations(items: string[]): Frame<GridState>[] {
  const R = new Rec();
  const n = items.length;
  const used = new Array<boolean>(n).fill(false);
  const path: string[] = [];
  const out: string[] = [];
  const s: GridState = { cells: [items.slice(), new Array<string>(n).fill("")], roles: {}, rowLabels: ["items", "path"], side: [{ label: tr("permutations found", "найденные перестановки", "ნაპოვნი გადანაცვლებები"), items: [] }] };
  const draw = (hi?: number) => {
    s.cells = [items.slice(), Array.from({ length: n }, (_, i) => path[i] ?? "")];
    const roles: Record<string, Role> = {};
    used.forEach((u, i) => u && (roles[k(0, i)] = "muted"));
    if (hi !== undefined) roles[k(0, hi)] = "active";
    path.forEach((_, i) => (roles[k(1, i)] = "path"));
    s.roles = roles;
    s.side![0].items = [...out];
  };
  draw();
  R.push(s, tr(`Build each ordering one choice at a time; after exploring a choice, undo it and try the next.`, `Строим каждый порядок по одному выбору; исследовав выбор, отменяем его и пробуем следующий.`, `ყოველ რიგს თითო არჩევანით ვაგებთ; არჩევანის შესწავლის შემდეგ ვაუქმებთ და შემდეგს ვცდით.`), 4);
  const go = () => {
    if (path.length === n) {
      out.push(path.join(""));
      draw();
      R.push(s, tr(`Full path: record ${path.join("")}.`, `Путь полный: записываем ${path.join("")}.`, `გზა სრულია: ვიწერთ ${path.join("")}-ს.`), 6);
      return;
    }
    for (let i = 0; i < n; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(items[i]);
      draw(i);
      R.push(s, tr(`Choose ${items[i]} for position ${path.length}.`, `Выбираем ${items[i]} на позицию ${path.length}.`, `${path.length} პოზიციისთვის ვირჩევთ ${items[i]}-ს.`), 10);
      go();
      used[i] = false;
      path.pop();
      draw(i);
      R.push(s, tr(`Undo ${items[i]}.`, `Отменяем ${items[i]}.`, `ვაუქმებთ ${items[i]}-ს.`), 12);
    }
  };
  go();
  draw();
  R.push(s, tr(`${out.length} permutations = ${n}! . The search tree has n! leaves, so the time is O(n · n!).`, `${out.length} перестановок = ${n}! . В дереве поиска n! листьев, время O(n · n!).`, `${out.length} გადანაცვლება = ${n}! . ძებნის ხეს n! ფოთოლი აქვს, დრო O(n · n!).`), 14);
  return R.frames;
}
