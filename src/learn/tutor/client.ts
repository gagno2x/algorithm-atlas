import type { Lang } from "../../i18n/strings";
import type { TutorContext } from "./bus";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export type TutorReply = { ok: true; text: string } | { ok: false; reason: "offline" | "rate" | "error" | "refusal" };

/** Tutor backend URL, set at build time. Empty means no AI backend is configured on this copy of the site. */
export const TUTOR_URL: string = (import.meta.env.VITE_TUTOR_URL as string | undefined)?.trim() ?? "";
export const tutorConfigured = (): boolean => TUTOR_URL.length > 0;

/**
 * Ask the tutor backend (see tutor-worker/). The browser only ever sends the conversation and page context;
 * the API key and model call live on the server.
 */
export async function askTutor(lang: Lang, context: TutorContext, messages: ChatMessage[], signal?: AbortSignal): Promise<TutorReply> {
  if (!tutorConfigured()) return { ok: false, reason: "offline" };
  try {
    const res = await fetch(TUTOR_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ lang, context, messages: messages.slice(-12) }),
      signal,
    });
    if (res.status === 429) return { ok: false, reason: "rate" };
    if (!res.ok) return { ok: false, reason: "error" };
    const data = (await res.json()) as { text?: string; error?: string };
    if (data.error === "refusal") return { ok: false, reason: "refusal" };
    if (typeof data.text !== "string" || !data.text) return { ok: false, reason: "error" };
    return { ok: true, text: data.text };
  } catch {
    return { ok: false, reason: "error" };
  }
}
