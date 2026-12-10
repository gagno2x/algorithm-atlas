import { rng } from "./random";

export interface Market {
  students: string[];
  schools: { id: string; seats: number }[];
  /** student -> ranked school ids */
  studentPrefs: Record<string, string[]>;
  /** school -> ranked student ids */
  schoolPrefs: Record<string, string[]>;
}

export type GSStep =
  | { kind: "propose"; student: string; school: string }
  | { kind: "accept"; student: string; school: string }
  | { kind: "reject"; student: string; school: string }
  | { kind: "bump"; student: string; school: string; by: string };

const NAMES = ["Nino", "Luka", "Mariam", "Giorgi", "Ana", "Saba", "Elene", "Davit", "Tamar", "Nika", "Salome", "Levan"];

export function makeMarket(seed = 2, nStudents = 10): Market {
  const r = rng(seed);
  const shuffle = <T,>(a: T[]) => {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  };
  const students = NAMES.slice(0, nStudents);
  const schools = [
    { id: "s1", seats: 3 },
    { id: "s2", seats: 3 },
    { id: "s3", seats: 2 },
    { id: "s4", seats: 2 },
  ];
  // Correlated preferences: some schools are popular with everyone, as in real life.
  const popularity = { s1: 1.0, s2: 0.8, s3: 0.55, s4: 0.4 } as Record<string, number>;
  const studentPrefs: Record<string, string[]> = {};
  for (const s of students) {
    studentPrefs[s] = [...schools]
      .map((sc) => ({ id: sc.id, score: popularity[sc.id] + r() * 0.7 }))
      .sort((a, b) => b.score - a.score)
      .map((x) => x.id);
  }
  const schoolPrefs: Record<string, string[]> = {};
  const grades = Object.fromEntries(students.map((s) => [s, r()]));
  for (const sc of schools) {
    // Schools rank mostly by grades, with some school-specific noise (distance, siblings).
    schoolPrefs[sc.id] = shuffle(students).sort((a, b) => grades[b] + r() * 0.3 - (grades[a] + r() * 0.3));
  }
  return { students, schools, studentPrefs, schoolPrefs };
}

/** Student-proposing deferred acceptance (Gale–Shapley) with school capacities. */
export function galeShapley(m: Market) {
  const rank: Record<string, Record<string, number>> = {};
  for (const sc of m.schools) rank[sc.id] = Object.fromEntries(m.schoolPrefs[sc.id].map((s, i) => [s, i]));
  const seats = Object.fromEntries(m.schools.map((s) => [s.id, s.seats]));
  const held: Record<string, string[]> = Object.fromEntries(m.schools.map((s) => [s.id, []]));
  const next: Record<string, number> = Object.fromEntries(m.students.map((s) => [s, 0]));
  const free = [...m.students];
  const steps: GSStep[] = [];
  while (free.length) {
    const st = free.shift()!;
    const prefs = m.studentPrefs[st];
    if (next[st] >= prefs.length) continue; // unmatched
    const sc = prefs[next[st]++];
    steps.push({ kind: "propose", student: st, school: sc });
    const list = held[sc];
    if (list.length < seats[sc]) {
      list.push(st);
      steps.push({ kind: "accept", student: st, school: sc });
      continue;
    }
    const worst = list.reduce((w, s) => (rank[sc][s] > rank[sc][w] ? s : w), list[0]);
    if (rank[sc][st] < rank[sc][worst]) {
      list.splice(list.indexOf(worst), 1, st);
      steps.push({ kind: "bump", student: worst, school: sc, by: st });
      free.push(worst);
    } else {
      steps.push({ kind: "reject", student: st, school: sc });
      free.push(st);
    }
  }
  const match: Record<string, string | null> = Object.fromEntries(m.students.map((s) => [s, null]));
  for (const [sc, list] of Object.entries(held)) for (const s of list) match[s] = sc;
  return { match, steps };
}

/**
 * A blocking pair is a student and a school that would both rather be together than with their assignment.
 * A matching is stable when there are none: nobody has a reason to cheat or appeal.
 */
export function blockingPairs(m: Market, match: Record<string, string | null>): [string, string][] {
  const out: [string, string][] = [];
  const cap = Object.fromEntries(m.schools.map((s) => [s.id, s.seats]));
  for (const st of m.students) {
    const prefs = m.studentPrefs[st];
    const mine = match[st];
    const better = mine ? prefs.slice(0, prefs.indexOf(mine)) : prefs;
    for (const sc of better) {
      const enrolled = m.students.filter((s) => match[s] === sc);
      const rankSc = m.schoolPrefs[sc];
      if (enrolled.length < cap[sc] || enrolled.some((e) => rankSc.indexOf(st) < rankSc.indexOf(e))) out.push([st, sc]);
    }
  }
  return out;
}

/** "Best grades pick first" style serial assignment that ignores schools' priorities. For comparison. */
export function naiveMatch(m: Market): Record<string, string | null> {
  const left = Object.fromEntries(m.schools.map((s) => [s.id, s.seats]));
  const match: Record<string, string | null> = {};
  for (const st of m.students) {
    const sc = m.studentPrefs[st].find((x) => left[x] > 0) ?? null;
    if (sc) left[sc]--;
    match[st] = sc;
  }
  return match;
}
