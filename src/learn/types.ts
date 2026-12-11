import type { Lang } from "../i18n/strings";
import type { ClassDef, FlowDef } from "./viz/ConceptViz";

/** One string in the three site languages. English is the source; ru and ka are reviewed translations. */
export type L = Record<Lang, string>;

export type AreaId = "foundations" | "fundamentals" | "oop" | "ds" | "algorithms" | "engineering" | "tech";

export type Level = "beginner" | "intermediate" | "advanced" | "expert";

/** Points for a first solve, by level. A solve without hints earns a 50% bonus. Repeats earn nothing. */
export const LEVEL_POINTS: Record<Level, number> = { beginner: 10, intermediate: 20, advanced: 35, expert: 50 };

/** Ids of the interactive visualizations a topic can embed (see learn/viz/registry). */
export type VizId = string;

/**
 * The body of a lesson is a list of blocks. Text supports `inline code` in backticks and **bold**.
 */
export type Block =
  | { kind: "p"; text: L }
  | { kind: "h"; text: L }
  | { kind: "list"; items: L[]; ordered?: boolean }
  | { kind: "code"; code: string; lang?: "python" | "js" | "ts" | "sql" | "bash" | "http" | "json" | "html" | "css" | "text"; caption?: L }
  | { kind: "note"; text: L; tone?: "tip" | "warn" }
  /**
   * Interactive picture. `run` traces `code` in real Python; `class` animates method lookup on `classes`;
   * `flow` steps a request through `flow`. Other ids name algorithm or data-structure widgets.
   */
  | { kind: "viz"; id: VizId; caption?: L; code?: string; classes?: ClassDef[]; calls?: { cls: string; method: string }[]; flow?: FlowDef }
  /** Time/space complexity table: one row per case or operation. */
  | { kind: "complexity"; rows: { label: L; time: string; space?: string }[] }
  /** Two-column comparison (e.g. array vs linked list). */
  | { kind: "compare"; head: [L, L, L]; rows: [L, L, L][] }
  /** A reference table with any number of columns. Cells are text in three languages, or plain code/notation. */
  | { kind: "table"; caption?: L; head: L[]; rows: (L | string)[][] }
  /**
   * What to keep from the lesson, split by how it should be used: ideas to understand and remember,
   * the words to know, the usual mistakes, and details that are fine to look up later.
   */
  | { kind: "summary"; remember: L[]; terms?: [L, L][]; mistakes?: L[]; lookup?: L[] };

interface ExerciseBase {
  id: string;
  level: Level;
  /** The task. Supports the same inline markup as blocks. */
  prompt: L;
  /** Optional code shown with the task. */
  code?: string;
  hints: L[];
  /** Shown after a correct answer, or when the learner chooses to see the solution. */
  explain: L;
}

/** Multiple choice, predict-the-output and conceptual questions. `why` explains each wrong option. */
export interface ChoiceExercise extends ExerciseBase {
  type: "choice" | "predict";
  options: { text: L | string; correct?: boolean; why?: L }[];
}

/** Put the steps of an algorithm or process into the right order. `steps` is the correct order. */
export interface OrderExercise extends ExerciseBase {
  type: "order";
  steps: L[];
}

/** Click the line that contains the bug. Lines are 1-based. */
export interface BugExercise extends ExerciseBase {
  type: "bug";
  code: string;
  line: number;
  /** Explanation shown for a wrong line, if a specific trap is worth calling out. */
  traps?: Record<number, L>;
}

/** Fill the blank (`____` in the code) with a short expression. Answers are compared after trimming spaces. */
export interface FillExercise extends ExerciseBase {
  type: "fill";
  code: string;
  answers: string[];
}

/** Write a Python function; hidden tests run in the browser (Pyodide). */
export interface CodeExercise extends ExerciseBase {
  type: "code";
  fn: string;
  starter: string;
  tests: { args: string; expected: string }[];
  solution: string;
  /** Optimise-an-existing-solution tasks set a time budget per test run (ms). */
  forbid?: string[];
}

export type Exercise = ChoiceExercise | OrderExercise | BugExercise | FillExercise | CodeExercise;

export interface Topic {
  id: string;
  area: AreaId;
  /** Sub-group inside the area, e.g. "sorting" or "graphs". */
  group?: string;
  title: L;
  /** One sentence for cards and the knowledge map. */
  summary: L;
  /** Topic ids the lesson relies on: without them it is hard to follow. */
  prereqs: string[];
  /** Topics that help but are not needed to follow the lesson. */
  recommended?: string[];
  minutes: number;
  body: Block[];
  exercises: Exercise[];
}

export interface Area {
  id: AreaId;
  title: L;
  blurb: L;
  accent: string;
  groups?: { id: string; title: L }[];
}

export interface Project {
  id: string;
  level: Level;
  title: L;
  goal: L;
  /** The real situation the project answers, in one or two sentences. */
  problem?: L;
  /** Honest estimate of focused work, in hours. */
  hours?: number;
  /** What exists when the project is finished. */
  result?: L;
  requirements: L[];
  tech: string[];
  /** Ordered stages; `result` says what works at the end of the stage. */
  steps: { title: L; body: L; code?: string; result?: L }[];
  /** How to check it works. */
  testing?: L[];
  /** Concrete conditions for calling it done. */
  criteria?: L[];
  challenges: L[];
  extensions: L[];
  skills: L[];
  /** Topics the project builds on (links to lessons). */
  topics: string[];
}

export interface LearningPath {
  id: string;
  title: L;
  blurb: L;
  accent: string;
  /** Ordered stages; each is a list of topic ids (and optionally project ids prefixed "project:"). */
  stages: PathStage[];
}

export interface PathStage {
  /** Stable id inside the path (used for checkpoint results). */
  id: string;
  title: L;
  /** Why this stage exists and what it builds on. */
  intro: L;
  /** What the learner can do after the stage. */
  goals: L[];
  /** Core lessons and projects: these count towards completing the stage. */
  items: string[];
  /** Deeper or neighbouring material: useful, never required. */
  optional?: string[];
}
