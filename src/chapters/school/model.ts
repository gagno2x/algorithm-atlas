import { blockingPairs, galeShapley, makeMarket, naiveMatch, type GSStep, type Market } from "../../algorithms/galeShapley";

/** Seeds for "New scenario". All have several bumps, so the deferred part of the algorithm is visible. */
export const SEEDS = [2, 3, 4, 1, 5, 6];

export interface Seat {
  school: string;
  slot: number;
  /** Which application of this student got the seat (keeps the ribbon's identity stable). */
  attempt: number;
}

/** State of the Watch animation after a number of steps. */
export interface Snapshot {
  seat: Record<string, Seat | null>;
  /** An application waiting for the school's answer. */
  pending: { student: string; school: string; attempt: number } | null;
  step: GSStep | null;
}

export function snapshots(m: Market, steps: GSStep[]): Snapshot[] {
  const seat: Record<string, Seat | null> = Object.fromEntries(m.students.map((s) => [s, null]));
  const slots: Record<string, (string | null)[]> = Object.fromEntries(
    m.schools.map((sc) => [sc.id, Array<string | null>(sc.seats).fill(null)]),
  );
  const attempts: Record<string, number> = Object.fromEntries(m.students.map((s) => [s, 0]));
  let pending: Snapshot["pending"];
  const out: Snapshot[] = [{ seat: { ...seat }, pending: null, step: null }];
  for (const st of steps) {
    if (st.kind === "propose") {
      attempts[st.student]++;
      pending = { student: st.student, school: st.school, attempt: attempts[st.student] };
    } else if (st.kind === "accept") {
      const i = slots[st.school].indexOf(null);
      slots[st.school][i] = st.student;
      seat[st.student] = { school: st.school, slot: i, attempt: attempts[st.student] };
      pending = null;
    } else if (st.kind === "reject") {
      pending = null;
    } else {
      const i = slots[st.school].indexOf(st.student);
      slots[st.school][i] = st.by;
      seat[st.student] = null;
      seat[st.by] = { school: st.school, slot: i, attempt: attempts[st.by] };
      pending = null;
    }
    out.push({ seat: { ...seat }, pending, step: st });
  }
  return out;
}

export interface SchoolScenario {
  market: Market;
  steps: GSStep[];
  snaps: Snapshot[];
  gsMatch: Record<string, string | null>;
  naive: Record<string, string | null>;
  naiveBlocking: [string, string][];
  firstBump: number;
}

export function buildSchoolScenario(index: number): SchoolScenario {
  const market = makeMarket(SEEDS[index % SEEDS.length], 10);
  const { match, steps } = galeShapley(market);
  const naive = naiveMatch(market);
  const fb = steps.findIndex((s) => s.kind === "bump");
  return {
    market,
    steps,
    snaps: snapshots(market, steps),
    gsMatch: match,
    naive,
    naiveBlocking: blockingPairs(market, naive),
    firstBump: fb < 0 ? Math.floor(steps.length / 2) : fb,
  };
}

/** Turns the reader's seat map into the match shape the algorithms use. */
export function toMatch(m: Market, seats: Record<string, { school: string; slot: number }>): Record<string, string | null> {
  return Object.fromEntries(m.students.map((s) => [s, seats[s]?.school ?? null]));
}

/** Seats for a finished match, filled in each school's preference order (so ribbons barely cross). */
export function seatsOf(m: Market, match: Record<string, string | null>): Record<string, { school: string; slot: number }> {
  const out: Record<string, { school: string; slot: number }> = {};
  for (const sc of m.schools) {
    const mine = m.students.filter((s) => match[s] === sc.id);
    mine.forEach((s, i) => (out[s] = { school: sc.id, slot: i }));
  }
  return out;
}
