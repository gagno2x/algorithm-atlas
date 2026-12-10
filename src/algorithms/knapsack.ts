export interface Cargo {
  id: string;
  /** weight in hundreds of kg */
  weight: number;
  /** people helped */
  value: number;
}

/** Relief supplies for one cargo plane. Values are people helped; weights in 100 kg units. */
export const RELIEF_CARGO: Cargo[] = [
  { id: "water", weight: 6, value: 2400 },
  { id: "tents", weight: 5, value: 900 },
  { id: "medkits", weight: 2, value: 1500 },
  { id: "food", weight: 7, value: 2600 },
  { id: "generator", weight: 4, value: 700 },
  { id: "blankets", weight: 3, value: 1000 },
  { id: "vaccines", weight: 1, value: 800 },
  { id: "purifiers", weight: 2, value: 1300 },
  { id: "surgery", weight: 5, value: 1200 },
  { id: "formula", weight: 3, value: 1100 },
];

export interface KnapsackResult {
  best: number;
  chosen: string[];
  /** table[i][w]: best value using the first i items with capacity w */
  table: number[][];
}

/** Classic 0/1 knapsack, dynamic programming, O(n * capacity). */
export function knapsack(items: Cargo[], capacity: number): KnapsackResult {
  const n = items.length;
  const table = Array.from({ length: n + 1 }, () => new Array<number>(capacity + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    const { weight, value } = items[i - 1];
    for (let w = 0; w <= capacity; w++) {
      table[i][w] = table[i - 1][w];
      if (weight <= w) table[i][w] = Math.max(table[i][w], table[i - 1][w - weight] + value);
    }
  }
  const chosen: string[] = [];
  for (let i = n, w = capacity; i > 0; i--) {
    if (table[i][w] !== table[i - 1][w]) {
      chosen.push(items[i - 1].id);
      w -= items[i - 1].weight;
    }
  }
  return { best: table[n][capacity], chosen: chosen.reverse(), table };
}

/** Greedy by value density: fast and intuitive, but not always optimal. */
export function greedyKnapsack(items: Cargo[], capacity: number): { value: number; chosen: string[] } {
  const sorted = [...items].sort((a, b) => b.value / b.weight - a.value / a.weight);
  let left = capacity;
  let value = 0;
  const chosen: string[] = [];
  for (const it of sorted) {
    if (it.weight <= left) {
      left -= it.weight;
      value += it.value;
      chosen.push(it.id);
    }
  }
  return { value, chosen };
}

export function totals(items: Cargo[], ids: Iterable<string>) {
  const set = new Set(ids);
  let weight = 0;
  let value = 0;
  for (const it of items) if (set.has(it.id)) {
    weight += it.weight;
    value += it.value;
  }
  return { weight, value };
}
