import { rng, tr, type Frame } from "../learn/viz/core";

/*
 * Step recorders for the famous algorithms. Each one runs the real algorithm on the reader's input
 * and records a frame at every meaningful moment. `line` points at the shown Python code.
 */

/* ------------------------------------------------------------------ Euclid */

export const EUCLID_CODE = `def gcd(a, b):
    while b:
        a, b = b, a % b
    return a`;

export interface Sq {
  x: number;
  y: number;
  s: number;
  step: number;
}
export interface EuclidState {
  W: number;
  H: number;
  squares: Sq[];
  rest: { x: number; y: number; w: number; h: number } | null;
  a: number;
  b: number;
  g?: number;
}

export function traceEuclid(a0: number, b0: number): Frame<EuclidState>[] {
  const A = Math.max(a0, b0);
  const B = Math.min(a0, b0);
  const frames: Frame<EuclidState>[] = [];
  const squares: Sq[] = [];
  let rest = { x: 0, y: 0, w: A, h: B };
  let a = A;
  let b = B;
  const snap = (g?: number) => ({ W: A, H: B, squares: squares.slice(), rest: rest.w && rest.h ? { ...rest } : null, a, b, g });
  frames.push({
    state: snap(),
    line: 1,
    say: tr(
      `A ${A} × ${B} rectangle. The largest square that tiles it exactly has side gcd(${A}, ${B}).`,
      `Прямоугольник ${A} × ${B}. Наибольший квадрат, которым его можно замостить без остатка, имеет сторону НОД(${A}, ${B}).`,
      `მართკუთხედი ${A} × ${B}. უდიდეს კვადრატს, რომლითაც მისი ზუსტად დაფარვა შეიძლება, აქვს გვერდი გსს(${A}, ${B}).`,
    ),
  });
  let step = 0;
  while (b > 0) {
    step++;
    const q = Math.floor(a / b);
    const r = a % b;
    const side = Math.min(rest.w, rest.h);
    const horizontal = rest.w >= rest.h;
    for (let k = 0; k < q; k++)
      squares.push(horizontal ? { x: rest.x + k * side, y: rest.y, s: side, step } : { x: rest.x, y: rest.y + k * side, s: side, step });
    rest = horizontal
      ? { x: rest.x + q * side, y: rest.y, w: rest.w - q * side, h: rest.h }
      : { x: rest.x, y: rest.y + q * side, w: rest.w, h: rest.h - q * side };
    const pa = a;
    const pb = b;
    a = b;
    b = r;
    frames.push({
      state: snap(),
      line: 3,
      say: tr(
        `${pa} = ${q} · ${pb} + ${r}. Cut off ${q} ${q === 1 ? "square" : "squares"} ${pb} × ${pb}; the leftover strip is ${pb} × ${r}. Now (a, b) = (${a}, ${b}).`,
        `${pa} = ${q} · ${pb} + ${r}. Отрезаем квадраты ${pb} × ${pb} (${q} шт.); остаётся полоса ${pb} × ${r}. Теперь (a, b) = (${a}, ${b}).`,
        `${pa} = ${q} · ${pb} + ${r}. ვჭრით ${q} კვადრატს ${pb} × ${pb}; რჩება ზოლი ${pb} × ${r}. ახლა (a, b) = (${a}, ${b}).`,
      ),
    });
  }
  frames.push({
    state: snap(a),
    line: 4,
    say: tr(
      `b = 0, so gcd = ${a}. The last squares are ${a} × ${a}, and they tile every strip above them, so ${a} divides both ${A} and ${B}.`,
      `b = 0, значит НОД = ${a}. Последние квадраты — ${a} × ${a}, и они укладываются во все полосы выше, поэтому ${a} делит и ${A}, и ${B}.`,
      `b = 0, ანუ გსს = ${a}. ბოლო კვადრატებია ${a} × ${a} და ისინი ყველა ზედა ზოლში ეტევა, ამიტომ ${a} ყოფს ${A}-საც და ${B}-საც.`,
    ),
  });
  return frames;
}

export function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

/* ------------------------------------------------------------------ Sieve */

export const SIEVE_CODE = `def sieve(n):
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    p = 2
    while p * p <= n:
        if is_prime[p]:
            for m in range(p * p, n + 1, p):
                is_prime[m] = False
        p += 1
    return [i for i in range(n + 1) if is_prime[i]]`;

export type Cell = "open" | "prime" | "out";
export interface SieveState {
  n: number;
  cells: Cell[];
  p: number | null;
  fresh: number[];
  by: number[];
}

export function traceSieve(n: number): Frame<SieveState>[] {
  const cells: Cell[] = Array.from({ length: n + 1 }, (_, i) => (i < 2 ? "out" : "open"));
  const by: number[] = Array(n + 1).fill(0);
  const frames: Frame<SieveState>[] = [];
  const snap = (p: number | null, fresh: number[] = []) => ({ n, cells: cells.slice(), p, fresh, by: by.slice() });
  frames.push({
    state: snap(null),
    line: 3,
    say: tr(
      `All numbers from 2 to ${n} start as candidates.`,
      `Все числа от 2 до ${n} — пока кандидаты.`,
      `ყველა რიცხვი 2-დან ${n}-მდე ჯერ კანდიდატია.`,
    ),
  });
  for (let p = 2; p * p <= n; p++) {
    if (cells[p] === "out") continue;
    cells[p] = "prime";
    const fresh: number[] = [];
    for (let m = p * p; m <= n; m += p)
      if (cells[m] !== "out") {
        cells[m] = "out";
        by[m] = p;
        fresh.push(m);
      }
    frames.push({
      state: snap(p, fresh),
      line: 8,
      say: tr(
        `${p} is prime. Cross out its multiples from ${p}² = ${p * p}: smaller ones already have a smaller factor. ${fresh.length} new.`,
        `${p} — простое. Вычёркиваем его кратные, начиная с ${p}² = ${p * p}: меньшие уже имеют меньший делитель. Новых: ${fresh.length}.`,
        `${p} მარტივია. ვშლით მის ჯერადებს ${p}² = ${p * p}-დან: უფრო პატარებს უკვე აქვთ უფრო პატარა გამყოფი. ახალი: ${fresh.length}.`,
      ),
    });
  }
  const last = cells.reduce((acc, c, i) => (c === "open" ? [...acc, i] : acc), [] as number[]);
  for (const i of last) cells[i] = "prime";
  const count = cells.filter((c) => c === "prime").length;
  const nextP = Math.floor(Math.sqrt(n)) + 1;
  frames.push({
    state: snap(null, last),
    line: 10,
    say: tr(
      `${nextP}² > ${n}: every composite up to ${n} has a factor ≤ √${n}, so whatever is left is prime. ${count} primes.`,
      `${nextP}² > ${n}: у каждого составного числа до ${n} есть делитель ≤ √${n}, поэтому всё оставшееся — простые. Всего ${count}.`,
      `${nextP}² > ${n}: ${n}-მდე ყოველ შედგენილ რიცხვს აქვს გამყოფი ≤ √${n}, ამიტომ დარჩენილი ყველა მარტივია. სულ ${count}.`,
    ),
  });
  return frames;
}

/* ------------------------------------------------------------------ Heron / Newton */

export const NEWTON_CODE = `def sqrt(s):
    x = max(s, 1.0)
    while abs(x * x - s) > 1e-12 * s:
        x = (x + s / x) / 2
    return x`;

export interface NewtonState {
  s: number;
  xs: number[];
  digits: number[];
}

/** How many leading significant digits of x agree with the true root. */
export function correctDigits(x: number, s: number): number {
  const root = Math.sqrt(s);
  const err = Math.abs(x - root) / root;
  if (err === 0) return 16;
  return Math.max(0, Math.min(16, Math.floor(-Math.log10(err))));
}

export function traceNewton(s: number): Frame<NewtonState>[] {
  const xs = [Math.max(s, 1)];
  const frames: Frame<NewtonState>[] = [];
  const snap = () => ({ s, xs: xs.slice(), digits: xs.map((x) => correctDigits(x, s)) });
  frames.push({
    state: snap(),
    line: 2,
    say: tr(
      `Start with x₀ = ${fmtX(xs[0])}. It is far too big, and that is fine.`,
      `Начинаем с x₀ = ${fmtX(xs[0])}. Слишком много — и это нормально.`,
      `ვიწყებთ x₀ = ${fmtX(xs[0])}-ით. ძალიან დიდია და ეს ნორმალურია.`,
    ),
  });
  for (let k = 0; k < 12; k++) {
    const x = xs[xs.length - 1];
    if (Math.abs(x * x - s) <= 1e-12 * s) break;
    const nx = (x + s / x) / 2;
    xs.push(nx);
    const d = correctDigits(nx, s);
    frames.push({
      state: snap(),
      line: 4,
      say: tr(
        `The tangent at x${sub(k)} meets the axis at x${sub(k + 1)} = (x + s/x) / 2 = ${fmtX(nx)}. Correct digits: ${d}.`,
        `Касательная в точке x${sub(k)} пересекает ось в x${sub(k + 1)} = (x + s/x) / 2 = ${fmtX(nx)}. Верных цифр: ${d}.`,
        `მხები x${sub(k)} წერტილში ღერძს კვეთს x${sub(k + 1)} = (x + s/x) / 2 = ${fmtX(nx)}-ში. სწორი ციფრები: ${d}.`,
      ),
    });
  }
  const last = xs[xs.length - 1];
  frames.push({
    state: snap(),
    line: 5,
    say: tr(
      `Done after ${xs.length - 1} steps: √${s} ≈ ${fmtX(last)}. Near the root the error is squared each step, so the correct digits roughly double.`,
      `Готово за ${xs.length - 1} шагов: √${s} ≈ ${fmtX(last)}. Рядом с корнем ошибка каждый шаг возводится в квадрат, поэтому верных цифр примерно вдвое больше.`,
      `მზადაა ${xs.length - 1} ნაბიჯში: √${s} ≈ ${fmtX(last)}. ფესვთან ახლოს ცდომილება ყოველ ნაბიჯზე კვადრატში ადის, ამიტომ სწორი ციფრები დაახლოებით ორმაგდება.`,
    ),
  });
  return frames;
}

export const fmtX = (x: number) => (Number.isInteger(x) ? String(x) : x.toPrecision(13).replace(/0+$/, "").replace(/\.$/, ""));
const SUB = "₀₁₂₃₄₅₆₇₈₉";
export const sub = (n: number) => String(n).replace(/\d/g, (d) => SUB[+d]);

/* ------------------------------------------------------------------ Tower of Hanoi */

export const HANOI_CODE = `def hanoi(n, src, dst, via, moves):
    if n == 0:
        return
    hanoi(n - 1, src, via, dst, moves)
    moves.append((src, dst))
    hanoi(n - 1, via, dst, src, moves)`;

export interface HanoiState {
  n: number;
  pegs: number[][];
  moved: number | null;
  k: number;
  total: number;
}

export const PEG_NAMES = ["A", "B", "C"];

export function hanoiMoves(n: number, src = 0, dst = 2, via = 1, out: [number, number, number][] = []) {
  if (n === 0) return out;
  hanoiMoves(n - 1, src, via, dst, out);
  out.push([src, dst, n]);
  hanoiMoves(n - 1, via, dst, src, out);
  return out;
}

export function traceHanoi(n: number): Frame<HanoiState>[] {
  const pegs: number[][] = [Array.from({ length: n }, (_, i) => n - i), [], []];
  const total = 2 ** n - 1;
  const frames: Frame<HanoiState>[] = [
    {
      state: { n, pegs: pegs.map((p) => p.slice()), moved: null, k: 0, total },
      line: 1,
      say: tr(
        `Move all ${n} disks from A to C. Never put a larger disk on a smaller one. The minimum is 2^${n} − 1 = ${total} moves.`,
        `Перенесите все ${n} дисков с A на C, никогда не кладя больший диск на меньший. Минимум — 2^${n} − 1 = ${total} ходов.`,
        `გადაიტანეთ ყველა ${n} დისკო A-დან C-ზე, დიდი დისკო პატარაზე არასოდეს დადოთ. მინიმუმი 2^${n} − 1 = ${total} სვლაა.`,
      ),
    },
  ];
  hanoiMoves(n).forEach(([s, d, disk], i) => {
    pegs[d].push(pegs[s].pop()!);
    const big = disk === n;
    frames.push({
      state: { n, pegs: pegs.map((p) => p.slice()), moved: disk, k: i + 1, total },
      line: 5,
      say: big
        ? tr(
            `Move ${i + 1}: the largest disk goes ${PEG_NAMES[s]} → ${PEG_NAMES[d]}. The other ${n - 1} wait on ${PEG_NAMES[3 - s - d]}, moved there by the same method.`,
            `Ход ${i + 1}: самый большой диск ${PEG_NAMES[s]} → ${PEG_NAMES[d]}. Остальные ${n - 1} ждут на ${PEG_NAMES[3 - s - d]} — их перенёс тот же метод.`,
            `სვლა ${i + 1}: ყველაზე დიდი დისკო ${PEG_NAMES[s]} → ${PEG_NAMES[d]}. დანარჩენი ${n - 1} ${PEG_NAMES[3 - s - d]}-ზე ელოდება, იგივე მეთოდით გადატანილი.`,
          )
        : tr(
            `Move ${i + 1} of ${total}: disk ${disk} ${PEG_NAMES[s]} → ${PEG_NAMES[d]}.`,
            `Ход ${i + 1} из ${total}: диск ${disk} ${PEG_NAMES[s]} → ${PEG_NAMES[d]}.`,
            `სვლა ${i + 1} / ${total}: დისკო ${disk} ${PEG_NAMES[s]} → ${PEG_NAMES[d]}.`,
          ),
    });
  });
  return frames;
}

/* ------------------------------------------------------------------ Fisher–Yates */

export const SHUFFLE_CODE = `import random

def shuffle(a):
    for i in range(len(a) - 1, 0, -1):
        j = random.randint(0, i)
        a[i], a[j] = a[j], a[i]
    return a`;

export interface ShuffleState {
  a: number[];
  i: number | null;
  j: number | null;
  fixedFrom: number;
  swapped: boolean;
}

export function traceShuffle(n: number, seed: number): Frame<ShuffleState>[] {
  const a = Array.from({ length: n }, (_, k) => k + 1);
  const rand = rng(seed);
  const frames: Frame<ShuffleState>[] = [
    {
      state: { a: a.slice(), i: null, j: null, fixedFrom: n, swapped: false },
      line: 3,
      say: tr(
        `${n} cards in order. There are ${n}! = ${fact(n).toLocaleString("en-US")} orders, and each must come out equally often.`,
        `${n} карт по порядку. Всего ${n}! = ${fact(n).toLocaleString("ru-RU")} порядков, и каждый должен выпадать одинаково часто.`,
        `${n} ბარათი თანმიმდევრობით. სულ ${n}! = ${fact(n).toLocaleString("en-US")} წყობაა და თითოეული თანაბრად ხშირად უნდა მოვიდეს.`,
      ),
    },
  ];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    frames.push({
      state: { a: a.slice(), i, j, fixedFrom: i + 1, swapped: false },
      line: 5,
      say: tr(
        `Position ${i}: pick j uniformly from 0…${i}. Got j = ${j}${j === i ? " (the card stays)" : ""}.`,
        `Позиция ${i}: выбираем j равновероятно из 0…${i}. Выпало j = ${j}${j === i ? " (карта остаётся)" : ""}.`,
        `პოზიცია ${i}: j-ს თანაბარი ალბათობით ვირჩევთ 0…${i}-დან. მოვიდა j = ${j}${j === i ? " (ბარათი რჩება)" : ""}.`,
      ),
    });
    [a[i], a[j]] = [a[j], a[i]];
    frames.push({
      state: { a: a.slice(), i, j, fixedFrom: i, swapped: true },
      line: 6,
      say: tr(
        `Swap. Position ${i} is now final: each of the ${i + 1} remaining cards had the same 1/${i + 1} chance to land there.`,
        `Меняем. Позиция ${i} теперь окончательна: у каждой из ${i + 1} оставшихся карт был одинаковый шанс 1/${i + 1} попасть сюда.`,
        `ვცვლით. პოზიცია ${i} ახლა საბოლოოა: დარჩენილი ${i + 1} ბარათიდან თითოეულს ჰქონდა ერთნაირი შანსი 1/${i + 1} აქ მოხვედრის.`,
      ),
    });
  }
  frames.push({
    state: { a: a.slice(), i: null, j: null, fixedFrom: 0, swapped: false },
    line: 7,
    say: tr(
      `Done in ${n - 1} swaps. Probability of this exact order: 1/${n} · 1/${n - 1} · … · 1/2 = 1/${n}!.`,
      `Готово за ${n - 1} обменов. Вероятность именно этого порядка: 1/${n} · 1/${n - 1} · … · 1/2 = 1/${n}!.`,
      `მზადაა ${n - 1} გაცვლაში. ზუსტად ამ წყობის ალბათობა: 1/${n} · 1/${n - 1} · … · 1/2 = 1/${n}!.`,
    ),
  });
  return frames;
}

const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));

/* ------------------------------------------------------------------ Floyd: tortoise and hare */

export const FLOYD_CODE = `def cycle_start(nxt, x0):
    slow, fast = nxt[x0], nxt[nxt[x0]]
    while slow != fast:
        slow, fast = nxt[slow], nxt[nxt[fast]]
    slow = x0
    while slow != fast:
        slow, fast = nxt[slow], nxt[fast]
    return slow`;

export interface FloydState {
  mu: number;
  lam: number;
  slow: number;
  fast: number;
  phase: 1 | 2 | 3;
  steps: number;
  meet: number | null;
}

export function rhoNext(mu: number, lam: number) {
  const n = mu + lam;
  return Array.from({ length: n }, (_, i) => (i + 1 < n ? i + 1 : mu));
}

export function traceFloyd(mu: number, lam: number): Frame<FloydState>[] {
  const nxt = rhoNext(mu, lam);
  const frames: Frame<FloydState>[] = [];
  let slow = nxt[0];
  let fast = nxt[nxt[0]];
  let steps = 1;
  frames.push({
    state: { mu, lam, slow, fast, phase: 1, steps, meet: null },
    line: 2,
    say: tr(
      `A list that runs into a loop. The tortoise moves 1 step, the hare 2 steps, both from node 0.`,
      `Список, который уходит в петлю. Черепаха делает 1 шаг, заяц — 2, оба от узла 0.`,
      `სია, რომელიც მარყუჟში გადადის. კუს 1 ნაბიჯი გადააქვს, კურდღელს — 2, ორივე 0 კვანძიდან.`,
    ),
  });
  while (slow !== fast) {
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
    steps++;
    frames.push({
      state: { mu, lam, slow, fast, phase: 1, steps, meet: null },
      line: 4,
      say:
        slow === fast
          ? tr(
              `They meet at node ${slow} after ${steps} steps. Inside the loop the hare gains 1 node per step, so it must catch up.`,
              `Встретились в узле ${slow} через ${steps} шагов. В петле заяц догоняет на 1 узел за шаг, поэтому встреча неизбежна.`,
              `შეხვდნენ ${slow} კვანძში ${steps} ნაბიჯის შემდეგ. მარყუჟში კურდღელი ყოველ ნაბიჯზე 1 კვანძით უახლოვდება, ამიტომ შეხვედრა გარდაუვალია.`,
            )
          : tr(
              `Tortoise at ${slow}, hare at ${fast}.`,
              `Черепаха в ${slow}, заяц в ${fast}.`,
              `კუ ${slow}-შია, კურდღელი ${fast}-ში.`,
            ),
    });
  }
  const meet = slow;
  slow = 0;
  frames.push({
    state: { mu, lam, slow, fast, phase: 2, steps, meet },
    line: 5,
    say: tr(
      `Phase 2: the tortoise goes back to node 0, the hare stays at ${meet}. Now both move 1 step at a time.`,
      `Фаза 2: черепаха возвращается в узел 0, заяц остаётся в ${meet}. Теперь оба идут по 1 шагу.`,
      `ფაზა 2: კუ 0 კვანძში ბრუნდება, კურდღელი ${meet}-ში რჩება. ახლა ორივე 1 ნაბიჯით მიდის.`,
    ),
  });
  while (slow !== fast) {
    slow = nxt[slow];
    fast = nxt[fast];
    frames.push({
      state: { mu, lam, slow, fast, phase: slow === fast ? 3 : 2, steps, meet },
      line: slow === fast ? 8 : 7,
      say:
        slow === fast
          ? tr(
              `They meet at node ${slow}: the start of the loop. The distance from 0 to the loop equals the distance from the meeting point to the loop, modulo its length ${lam}.`,
              `Встреча в узле ${slow} — это начало петли. Путь от 0 до петли равен пути от точки встречи до начала петли по модулю её длины ${lam}.`,
              `შეხვედრა ${slow} კვანძშია — ეს მარყუჟის დასაწყისია. მანძილი 0-დან მარყუჟამდე ტოლია მანძილისა შეხვედრის წერტილიდან მარყუჟის დასაწყისამდე, მისი სიგრძის ${lam} მოდულით.`,
            )
          : tr(`Tortoise at ${slow}, hare at ${fast}.`, `Черепаха в ${slow}, заяц в ${fast}.`, `კუ ${slow}-შია, კურდღელი ${fast}-ში.`),
    });
  }
  if (frames[frames.length - 1].state.phase !== 3) {
    // mu = 0: the meeting point already is node 0, the loop start.
    frames.push({
      state: { mu, lam, slow, fast, phase: 3, steps, meet },
      line: 8,
      say: tr(
        `Both already stand on node ${slow}: the loop starts at the head.`,
        `Оба уже стоят в узле ${slow}: петля начинается с головы списка.`,
        `ორივე უკვე ${slow} კვანძზე დგას: მარყუჟი სიის თავიდან იწყება.`,
      ),
    });
  }
  return frames;
}

/* ------------------------------------------------------------------ Boyer–Moore majority */

export const MAJORITY_CODE = `def majority(a):
    candidate, votes = None, 0
    for x in a:
        if votes == 0:
            candidate = x
        votes += 1 if x == candidate else -1
    return candidate`;

export interface MajorityState {
  a: string[];
  i: number;
  candidate: string | null;
  votes: number;
  event: "start" | "new" | "plus" | "minus" | "done";
}

export function traceMajority(a: string[]): Frame<MajorityState>[] {
  const frames: Frame<MajorityState>[] = [
    {
      state: { a, i: -1, candidate: null, votes: 0, event: "start" },
      line: 2,
      say: tr(
        `One pass, two variables. Think of it as a fight: different values cancel each other out in pairs.`,
        `Один проход, две переменные. Представьте драку: разные значения выбивают друг друга парами.`,
        `ერთი გავლა, ორი ცვლადი. წარმოიდგინეთ ბრძოლა: განსხვავებული მნიშვნელობები ერთმანეთს წყვილებად აქრობს.`,
      ),
    },
  ];
  let candidate: string | null = null;
  let votes = 0;
  a.forEach((x, i) => {
    if (votes === 0) {
      candidate = x;
      votes = 1;
      frames.push({
        state: { a, i, candidate, votes, event: "new" },
        line: 5,
        say: tr(
          `No one is standing, so ${x} becomes the candidate. Votes: 1.`,
          `Никого нет, поэтому кандидатом становится ${x}. Голосов: 1.`,
          `არავინ დგას, ამიტომ კანდიდატი ხდება ${x}. ხმები: 1.`,
        ),
      });
    } else if (x === candidate) {
      votes++;
      frames.push({
        state: { a, i, candidate, votes, event: "plus" },
        line: 6,
        say: tr(`${x} supports the candidate: ${votes}.`, `${x} поддерживает кандидата: ${votes}.`, `${x} კანდიდატს უჭერს მხარს: ${votes}.`),
      });
    } else {
      votes--;
      frames.push({
        state: { a, i, candidate, votes, event: "minus" },
        line: 6,
        say: tr(
          `${x} cancels one ${candidate}: ${votes}.`,
          `${x} выбивает одного ${candidate}: ${votes}.`,
          `${x} ერთ ${candidate}-ს აქრობს: ${votes}.`,
        ),
      });
    }
  });
  frames.push({
    state: { a, i: a.length, candidate, votes, event: "done" },
    line: 7,
    say: tr(
      `Candidate: ${candidate}. If some value fills more than half, every cancelled pair took at most one of its copies, so it survives.`,
      `Кандидат: ${candidate}. Если какое-то значение занимает больше половины, каждая выбитая пара забрала не больше одной его копии, поэтому оно выживает.`,
      `კანდიდატი: ${candidate}. თუ რომელიმე მნიშვნელობა ნახევარზე მეტს იკავებს, ყოველმა გაქრობილმა წყვილმა მისი მაქსიმუმ ერთი ასლი წაიღო, ამიტომ ის გადარჩება.`,
    ),
  });
  return frames;
}

/* ------------------------------------------------------------------ Kadane */

export const KADANE_CODE = `def max_subarray(a):
    best = cur = a[0]
    for x in a[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`;

export interface KadaneState {
  a: number[];
  i: number;
  cur: number;
  curL: number;
  best: number;
  bestL: number;
  bestR: number;
  restart: boolean;
  done: boolean;
}

export function traceKadane(a: number[]): Frame<KadaneState>[] {
  let cur = a[0];
  let best = a[0];
  let curL = 0;
  let bestL = 0;
  let bestR = 0;
  const frames: Frame<KadaneState>[] = [
    {
      state: { a, i: 0, cur, curL, best, bestL, bestR, restart: false, done: false },
      line: 2,
      say: tr(
        `cur = best sum of a run ending here; best = best sum seen so far. Both start at ${a[0]}.`,
        `cur — лучшая сумма отрезка, который заканчивается здесь; best — лучшая из виденных. Обе начинаются с ${a[0]}.`,
        `cur — აქ დამთავრებული მონაკვეთის საუკეთესო ჯამი; best — აქამდე ნანახი საუკეთესო. ორივე იწყება ${a[0]}-ით.`,
      ),
    },
  ];
  for (let i = 1; i < a.length; i++) {
    const x = a[i];
    const restart = x > cur + x;
    const prev = cur;
    if (restart) {
      cur = x;
      curL = i;
    } else cur = cur + x;
    const better = cur > best;
    if (better) {
      best = cur;
      bestL = curL;
      bestR = i;
    }
    frames.push({
      state: { a, i, cur, curL, best, bestL, bestR, restart, done: false },
      line: better ? 5 : 4,
      say: restart
        ? tr(
            `${prev} + ${x} < ${x}: the past only hurts, start a new run at ${x}.${better ? ` New best: ${best}.` : ""}`,
            `${prev} + ${x} < ${x}: прошлое только мешает, начинаем новый отрезок с ${x}.${better ? ` Новый рекорд: ${best}.` : ""}`,
            `${prev} + ${x} < ${x}: წარსული მხოლოდ ხელს უშლის, ახალ მონაკვეთს ${x}-ით ვიწყებთ.${better ? ` ახალი რეკორდი: ${best}.` : ""}`,
          )
        : tr(
            `Extend the run: cur = ${prev} + ${x} = ${cur}.${better ? ` New best: ${best}.` : ""}`,
            `Продлеваем отрезок: cur = ${prev} + ${x} = ${cur}.${better ? ` Новый рекорд: ${best}.` : ""}`,
            `მონაკვეთს ვაგრძელებთ: cur = ${prev} + ${x} = ${cur}.${better ? ` ახალი რეკორდი: ${best}.` : ""}`,
          ),
    });
  }
  frames.push({
    state: { a, i: a.length - 1, cur, curL, best, bestL, bestR, restart: false, done: true },
    line: 6,
    say: tr(
      `The best run is a[${bestL}…${bestR}] with sum ${best}. One pass, O(n), instead of checking all ${(a.length * (a.length + 1)) / 2} runs.`,
      `Лучший отрезок — a[${bestL}…${bestR}] с суммой ${best}. Один проход, O(n), вместо проверки всех ${(a.length * (a.length + 1)) / 2} отрезков.`,
      `საუკეთესო მონაკვეთია a[${bestL}…${bestR}] ჯამით ${best}. ერთი გავლა, O(n), ყველა ${(a.length * (a.length + 1)) / 2} მონაკვეთის შემოწმების ნაცვლად.`,
    ),
  });
  return frames;
}

/* ------------------------------------------------------------------ Knuth–Morris–Pratt */

export const KMP_CODE = `def kmp_search(text, pat):
    fail = prefix_table(pat)   # longest border of pat[:i+1]
    hits, k = [], 0
    for i, ch in enumerate(text):
        while k and ch != pat[k]:
            k = fail[k - 1]
        if ch == pat[k]:
            k += 1
        if k == len(pat):
            hits.append(i - k + 1)
            k = fail[k - 1]
    return hits`;

export interface KmpState {
  text: string;
  pat: string;
  fail: number[];
  i: number;
  k: number;
  /** Where the pattern is drawn under the text. */
  shift: number;
  result: "eq" | "ne" | "fall" | "hit" | null;
  hits: number[];
  compares: number;
}

export function prefixTable(p: string): number[] {
  const fail = Array(p.length).fill(0);
  let k = 0;
  for (let i = 1; i < p.length; i++) {
    while (k && p[i] !== p[k]) k = fail[k - 1];
    if (p[i] === p[k]) k++;
    fail[i] = k;
  }
  return fail;
}

export function kmpSearch(text: string, pat: string): number[] {
  const fail = prefixTable(pat);
  const hits: number[] = [];
  let k = 0;
  for (let i = 0; i < text.length; i++) {
    while (k && text[i] !== pat[k]) k = fail[k - 1];
    if (text[i] === pat[k]) k++;
    if (k === pat.length) {
      hits.push(i - k + 1);
      k = fail[k - 1];
    }
  }
  return hits;
}

export function traceKmp(text: string, pat: string): Frame<KmpState>[] {
  const fail = prefixTable(pat);
  const hits: number[] = [];
  let k = 0;
  let compares = 0;
  const frames: Frame<KmpState>[] = [];
  const push = (i: number, result: KmpState["result"], line: number, say: Frame<KmpState>["say"]) =>
    frames.push({
      // After a match k already counts text[i]; before a comparison it does not.
      state: { text, pat, fail, i, k, shift: result === "eq" || result === "hit" ? i - k + 1 : i - k, result, hits: hits.slice(), compares },
      line,
      say,
    });
  push(
    0,
    null,
    2,
    tr(
      `First, the table: fail[i] is the length of the longest proper prefix of the pattern that is also a suffix of pat[0…i]. For "${pat}": [${fail.join(", ")}].`,
      `Сначала таблица: fail[i] — длина наибольшего собственного префикса образца, который одновременно суффикс pat[0…i]. Для "${pat}": [${fail.join(", ")}].`,
      `ჯერ ცხრილი: fail[i] არის ნიმუშის უგრძესი საკუთრივი პრეფიქსის სიგრძე, რომელიც ამავე დროს pat[0…i]-ის სუფიქსია. "${pat}"-ისთვის: [${fail.join(", ")}].`,
    ),
  );
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    while (k && ch !== pat[k]) {
      compares++;
      const from = k;
      push(
        i,
        "ne",
        5,
        tr(
          `text[${i}] = '${ch}' ≠ pat[${k}] = '${pat[k]}'. Mismatch.`,
          `text[${i}] = '${ch}' ≠ pat[${k}] = '${pat[k]}'. Несовпадение.`,
          `text[${i}] = '${ch}' ≠ pat[${k}] = '${pat[k]}'. არ ემთხვევა.`,
        ),
      );
      k = fail[k - 1];
      push(
        i,
        "fall",
        6,
        tr(
          `Slide the pattern instead of going back in the text: the ${k} characters we already matched are still matched. k = fail[${from - 1}] = ${k}.`,
          `Сдвигаем образец, а не возвращаемся по тексту: ${k} уже совпавших символов остаются совпавшими. k = fail[${from - 1}] = ${k}.`,
          `ნიმუშს ვწევთ და ტექსტში უკან არ ვბრუნდებით: უკვე დამთხვეული ${k} სიმბოლო ისევ ემთხვევა. k = fail[${from - 1}] = ${k}.`,
        ),
      );
    }
    compares++;
    if (ch === pat[k]) {
      k++;
      if (k === pat.length) {
        hits.push(i - k + 1);
        push(
          i,
          "hit",
          10,
          tr(
            `Full match at position ${i - k + 1}! Keep going with k = fail[${k - 1}] = ${fail[k - 1]}, so overlapping matches are found too.`,
            `Полное совпадение на позиции ${i - k + 1}! Продолжаем с k = fail[${k - 1}] = ${fail[k - 1]}, чтобы найти и перекрывающиеся вхождения.`,
            `სრული დამთხვევა პოზიციაზე ${i - k + 1}! ვაგრძელებთ k = fail[${k - 1}] = ${fail[k - 1]}-ით, რომ გადაფარული შემთხვევებიც ვიპოვოთ.`,
          ),
        );
        k = fail[k - 1];
      } else
        push(
          i,
          "eq",
          8,
          tr(`'${ch}' matches. k = ${k}.`, `'${ch}' совпадает. k = ${k}.`, `'${ch}' ემთხვევა. k = ${k}.`),
        );
    } else
      push(
        i,
        "ne",
        7,
        tr(
          `'${ch}' ≠ '${pat[0]}' and nothing is matched yet: move to the next character.`,
          `'${ch}' ≠ '${pat[0]}', а совпавшего пока нет: идём к следующему символу.`,
          `'${ch}' ≠ '${pat[0]}' და ჯერ არაფერი ემთხვევა: შემდეგ სიმბოლოზე გადავდივართ.`,
        ),
      );
  }
  push(
    text.length - 1,
    null,
    12,
    tr(
      `Matches at [${hits.join(", ")}]. ${compares} character comparisons for a text of ${text.length}: the text pointer never moved back, so it is always O(n + m).`,
      `Вхождения: [${hits.join(", ")}]. ${compares} сравнений символов для текста длины ${text.length}: указатель по тексту ни разу не вернулся назад, поэтому всегда O(n + m).`,
      `შემთხვევები: [${hits.join(", ")}]. ${compares} სიმბოლოს შედარება ${text.length} სიგრძის ტექსტისთვის: ტექსტის მაჩვენებელი უკან არასოდეს წასულა, ამიტომ ყოველთვის O(n + m)-ია.`,
    ),
  );
  return frames;
}

/* ------------------------------------------------------------------ Bresenham */

export const BRESENHAM_CODE = `def line(x0, y0, x1, y1):
    dx, dy = abs(x1 - x0), -abs(y1 - y0)
    sx = 1 if x0 < x1 else -1
    sy = 1 if y0 < y1 else -1
    err = dx + dy
    points = []
    while True:
        points.append((x0, y0))
        if x0 == x1 and y0 == y1:
            return points
        e2 = 2 * err
        if e2 >= dy:
            err += dy
            x0 += sx
        if e2 <= dx:
            err += dx
            y0 += sy`;

export interface LineState {
  from: [number, number];
  to: [number, number];
  pts: [number, number][];
  err: number;
  moveX: boolean;
  moveY: boolean;
  done: boolean;
}

export function bresenham(x0: number, y0: number, x1: number, y1: number): [number, number][] {
  const dx = Math.abs(x1 - x0);
  const dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  const pts: [number, number][] = [];
  for (;;) {
    pts.push([x0, y0]);
    if (x0 === x1 && y0 === y1) return pts;
    const e2 = 2 * err;
    if (e2 >= dy) {
      err += dy;
      x0 += sx;
    }
    if (e2 <= dx) {
      err += dx;
      y0 += sy;
    }
  }
}

export function traceLine(x0: number, y0: number, x1: number, y1: number): Frame<LineState>[] {
  const from: [number, number] = [x0, y0];
  const to: [number, number] = [x1, y1];
  const dx = Math.abs(x1 - x0);
  const dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  const pts: [number, number][] = [];
  const frames: Frame<LineState>[] = [
    {
      state: { from, to, pts: [], err, moveX: false, moveY: false, done: false },
      line: 5,
      say: tr(
        `From (${x0}, ${y0}) to (${x1}, ${y1}): dx = ${dx}, dy = ${dy}. err tracks how far the pixels drift from the true line, in whole numbers only.`,
        `От (${x0}, ${y0}) до (${x1}, ${y1}): dx = ${dx}, dy = ${dy}. err следит, насколько пиксели отходят от настоящей прямой, — только целыми числами.`,
        `(${x0}, ${y0})-დან (${x1}, ${y1})-მდე: dx = ${dx}, dy = ${dy}. err თვალყურს ადევნებს, რამდენად შორდება პიქსელები ნამდვილ წრფეს, მხოლოდ მთელი რიცხვებით.`,
      ),
    },
  ];
  for (;;) {
    pts.push([x0, y0]);
    if (x0 === x1 && y0 === y1) {
      frames.push({
        state: { from, to, pts: pts.slice(), err, moveX: false, moveY: false, done: true },
        line: 10,
        say: tr(
          `${pts.length} pixels, no division, no fractions, no multiplication except by 2 (a bit shift). That is why plotters and GPUs loved it.`,
          `${pts.length} пикселей — без деления, без дробей, умножение только на 2 (сдвиг битов). Поэтому его так любили плоттеры и видеокарты.`,
          `${pts.length} პიქსელი — გაყოფის და წილადების გარეშე, გამრავლება მხოლოდ 2-ზე (ბიტური ძვრა). ამიტომ უყვარდათ ის პლოტერებსა და ვიდეობარათებს.`,
        ),
      });
      return frames;
    }
    const e2 = 2 * err;
    const moveX = e2 >= dy;
    const moveY = e2 <= dx;
    const before = err;
    if (moveX) {
      err += dy;
      x0 += sx;
    }
    if (moveY) {
      err += dx;
      y0 += sy;
    }
    frames.push({
      state: { from, to, pts: pts.slice(), err, moveX, moveY, done: false },
      line: moveY ? 16 : 13,
      say: tr(
        `Pixel (${pts[pts.length - 1].join(", ")}). e2 = 2·${before} = ${e2}: ${moveX && moveY ? "step diagonally" : moveX ? "step along x only" : "step along y only"}. err = ${err}.`,
        `Пиксель (${pts[pts.length - 1].join(", ")}). e2 = 2·${before} = ${e2}: ${moveX && moveY ? "шаг по диагонали" : moveX ? "шаг только по x" : "шаг только по y"}. err = ${err}.`,
        `პიქსელი (${pts[pts.length - 1].join(", ")}). e2 = 2·${before} = ${e2}: ${moveX && moveY ? "ნაბიჯი დიაგონალზე" : moveX ? "ნაბიჯი მხოლოდ x-ზე" : "ნაბიჯი მხოლოდ y-ზე"}. err = ${err}.`,
      ),
    });
  }
}
