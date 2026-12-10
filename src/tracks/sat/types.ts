import type { ChapterId, Lang } from "../../i18n/strings";

/** A string in all three site languages. Maths inside `$…$` (inline) or `$$…$$` (display) is LaTeX. */
export type L = Record<Lang, string>;

export type Domain = "algebra" | "advanced" | "psda" | "geometry";
export const DOMAINS: Domain[] = ["algebra", "advanced", "psda", "geometry"];

export type SkillId =
  | "linear-eq"
  | "linear-ineq"
  | "systems"
  | "linear-fn"
  | "quadratics"
  | "exponential"
  | "functions"
  | "expressions"
  | "polynomials"
  | "ratios"
  | "percent"
  | "units"
  | "statistics"
  | "probability"
  | "scatter"
  | "inference"
  | "triangles"
  | "trig"
  | "circles"
  | "volume"
  | "angles";

/** Figures are drawn from this data; nothing is a picture. */
export type Figure =
  | {
      kind: "plot";
      x: [number, number];
      y: [number, number];
      /** y = m x + b */
      line?: { m: number; b: number };
      /** y = a x² + b x + c */
      quad?: { a: number; b: number; c: number };
      points: [number, number][];
    }
  | {
      kind: "scatter";
      x: [number, number];
      y: [number, number];
      points: [number, number][];
      fit: { m: number; b: number };
      xLabel: L;
      yLabel: L;
      xStep: number;
      yStep: number;
    }
  | {
      kind: "triangle";
      /** right angle at C (bottom left); a = BC (bottom), b = AC (left side), drawn to scale */
      a: number;
      b: number;
      labels: { a?: string; b?: string; c?: string };
      vertices?: boolean;
    }
  | { kind: "circle"; angle: number; mode: "arc" | "sector"; radiusLabel?: string }
  | { kind: "dots"; values: number[]; x: [number, number]; step: number; highlight?: number }
  | { kind: "table"; cols: L[]; rows: { head: L; cells: number[] }[]; total: L };

export type Choice = string | L;

interface Base {
  id: string;
  domain: Domain;
  skill: SkillId;
  difficulty: 1 | 2 | 3;
  stem: L;
  /** 2–4 short steps */
  steps: L[];
  fast?: L;
  figure?: Figure;
  /** subtle link into the Algorithms track */
  link?: { chapter: ChapterId; text: L };
}

export interface MCQuestion extends Base {
  type: "mc";
  /** LaTeX shared across languages, or localized text (may contain $…$) */
  choices: [Choice, Choice, Choice, Choice];
  answer: 0 | 1 | 2 | 3;
}

export interface GridQuestion extends Base {
  type: "grid";
  answer: number;
}

export type Question = MCQuestion | GridQuestion;
