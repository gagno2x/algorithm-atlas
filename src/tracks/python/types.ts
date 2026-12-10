import type { Lang } from "../../i18n/strings";

export type Topic = "basics" | "strings" | "lists" | "dicts" | "recursion" | "sorting" | "searching" | "dp" | "graphs";
export type Difficulty = 1 | 2 | 3;
export type L10n = Record<Lang, string>;

/**
 * One hidden test. `args` and `expected` are Python literals (evaluated with ast.literal_eval),
 * so big integers, tuples and None survive exactly. `args` is the inside of the call: "[1, 2], 3".
 */
export interface TestCase {
  args: string;
  expected: string;
}

/**
 * How the harness compares the result with the expected value.
 * - exact: equality after tuples become lists
 * - groups: a list of lists where neither the order of groups nor the order inside a group matters
 */
export type Compare = "exact" | "groups";

export interface Problem {
  id: string;
  topic: Topic;
  difficulty: Difficulty;
  title: L10n;
  /** Paragraphs separated by blank lines. `code` spans in backticks. */
  statement: L10n;
  /** Name of the function the harness calls. */
  fn: string;
  signature: string;
  starter: string;
  /** 1–3 tests shown in the statement as examples (indexes into `tests`). */
  examples: number[];
  tests: TestCase[];
  compare?: Compare;
  /** Names that must not appear in the code (e.g. "sorted" in a sort-it-yourself problem). */
  forbid?: string[];
  hints: [L10n, L10n];
  solution: { code: string; explain: L10n; bigO: string };
  /** Optional link to an animated lab in the Algorithms track. */
  lab?: "cargo" | "ambulance";
  /** Optional link to a famous algorithm page (src/classics). */
  classic?: string;
}
