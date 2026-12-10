import { useSyncExternalStore } from "react";

/** What the tutor knows about the page the learner is on. Set by pages; read by the tutor panel. */
export interface TutorContext {
  /** Human-readable topic or page name, in the current language. */
  topic: string;
  /** A short summary of the lesson, for grounding answers. */
  summary?: string;
  /** The exercise text, when help was asked from an exercise. */
  exercise?: string;
  /** Code the question is about. */
  code?: string;
  /** Current visualization step caption, when asked from a player. */
  step?: string;
}

type Listener = () => void;
let ctx: TutorContext = { topic: "Algorithm Atlas" };
let open = false;
let pending: TutorContext | null = null;
const listeners = new Set<Listener>();
const emit = () => listeners.forEach((l) => l());

export function setPageContext(c: TutorContext) {
  ctx = c;
  emit();
}

/** Open the tutor panel, optionally with extra context (an exercise, a code snippet). */
export function openTutor(extra?: Partial<TutorContext>) {
  pending = extra ? { ...ctx, ...extra } : null;
  open = true;
  emit();
}

export function closeTutor() {
  open = false;
  emit();
}

export function takePending(): TutorContext | null {
  const p = pending;
  pending = null;
  return p;
}

const subscribe = (l: Listener) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useTutorState() {
  const isOpen = useSyncExternalStore(subscribe, () => open, () => open);
  const context = useSyncExternalStore(subscribe, () => ctx, () => ctx);
  return { isOpen, context };
}
