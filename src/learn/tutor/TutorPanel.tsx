import { Fragment, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, GraduationCap, PlugZap, X } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { href } from "../../router";
import { cn } from "../../ui/cn";
import { Rich } from "../Rich";
import { UI } from "../ui";
import { closeTutor, openTutor, takePending, useTutorState, type TutorContext } from "./bus";
import { askTutor, tutorConfigured, type ChatMessage } from "./client";

/** Renders tutor text: fenced code blocks as code, the rest with the lesson's inline markup (no HTML is interpreted). */
function Answer({ text }: { text: string }) {
  const parts = text.split(/```[a-zA-Z]*\n?([\s\S]*?)```/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <pre key={i} className="code-font viz-code my-2 overflow-x-auto rounded-[10px] px-3 py-2 text-[0.78rem]">
            {p.replace(/\n$/, "")}
          </pre>
        ) : (
          <Fragment key={i}>
            {p
              .split(/\n{2,}/)
              .filter((x) => x.trim())
              .map((para, j) => (
                <p key={j} className="mb-2 whitespace-pre-wrap last:mb-0">
                  <Rich text={para.trim()} />
                </p>
              ))}
          </Fragment>
        ),
      )}
    </>
  );
}

/**
 * Floating CS tutor. It knows the page the learner is on (via the tutor bus). When no backend is configured
 * it says so plainly and sends nothing anywhere; it never pretends to answer.
 */
export function TutorPanel() {
  const { lang } = useI18n();
  const u = UI[lang];
  const { isOpen, context } = useTutorState();
  const [focus, setFocus] = useState<TutorContext | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const online = tutorConfigured();

  useEffect(() => {
    if (!isOpen) return;
    const p = takePending();
    if (p) setFocus(p);
    window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeTutor();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  const ctx = focus ?? context;
  const send = async (text: string) => {
    const q = text.trim();
    if (!q || busy || !online) return;
    const next: ChatMessage[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setDraft("");
    setNotice(null);
    setBusy(true);
    const r = await askTutor(lang, ctx, next);
    setBusy(false);
    if (r.ok) setMessages([...next, { role: "assistant", content: r.text }]);
    else {
      setMessages(messages);
      setDraft(q);
      setNotice(r.reason === "rate" ? u.tutorRate : u.tutorError);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="fab"
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => openTutor()}
            title={u.tutor}
            className="glass-bench fixed right-3 bottom-3 z-50 flex size-11 items-center justify-center gap-2 rounded-full text-[0.9rem] font-semibold text-glacier shadow-[0_10px_30px_-10px_rgb(0_0_0/.6)] transition-colors hover:border-[var(--border-strong)] sm:right-5 sm:bottom-5 min-[1536px]:w-auto min-[1536px]:px-4"
            aria-label={u.tutorTitle}
          >
            <GraduationCap size={19} aria-hidden />
            <span className="hidden min-[1536px]:inline">{u.tutor}</span>
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="panel"
            role="dialog"
            aria-label={u.tutorTitle}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-2 bottom-2 z-50 flex max-h-[min(80svh,680px)] flex-col overflow-hidden rounded-[24px] border border-glacier/12 bg-[#0b0c0e]/95 shadow-[0_30px_80px_-20px_rgb(0_0_0/.7)] backdrop-blur-xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[420px]"
          >
            <header className="flex items-start gap-3 border-b border-glacier/10 px-4 py-3">
              <GraduationCap size={20} className="mt-0.5 shrink-0 text-[#a3e635]" />
              <div className="flex min-w-0 flex-1 flex-col">
                <h2 className="t-body font-semibold">{u.tutorTitle}</h2>
                <p className="t-small truncate text-mist">{u.tutorContext(ctx.exercise ? `${ctx.topic} · ${ctx.exercise.slice(0, 40)}…` : ctx.topic)}</p>
              </div>
              <button type="button" className="btn btn-icon size-9" onClick={closeTutor} aria-label={u.tutorClose}>
                <X size={17} />
              </button>
            </header>

            <div ref={listRef} className="flex min-h-[180px] flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
              {!online ? (
                <div className="flex flex-col gap-3 rounded-[16px] border border-[#FFB23F]/25 bg-[#FFB23F]/[0.06] p-4">
                  <span className="t-body flex items-center gap-2 font-semibold text-glacier">
                    <PlugZap size={17} className="text-[#FFB23F]" /> {u.tutorOffline}
                  </span>
                  <p className="t-small text-glacier/85">{u.tutorOfflineBody}</p>
                  <a href={href("explore")} onClick={closeTutor} className="btn btn-ghost self-start">
                    {u.explorerTitle}
                  </a>
                </div>
              ) : messages.length === 0 ? (
                <div className="flex flex-wrap gap-2">
                  {u.tutorSuggestions.map((s) => (
                    <button key={s} type="button" onClick={() => send(s)} className="t-small rounded-full border border-glacier/14 px-3 py-1.5 text-left text-glacier/90 transition-colors hover:bg-glacier/5">
                      {s}
                    </button>
                  ))}
                </div>
              ) : (
                messages.map((m, i) => (
                  <div key={i} className={cn("t-small max-w-[92%] rounded-[16px] px-3.5 py-2.5 leading-relaxed", m.role === "user" ? "self-end bg-[#5b9dff]/25 text-glacier" : "self-start border border-glacier/10 bg-glacier/[0.04] text-glacier/95")}>
                    {m.role === "user" ? <p className="whitespace-pre-wrap">{m.content}</p> : <Answer text={m.content} />}
                  </div>
                ))
              )}
              {busy && <span className="t-small animate-pulse self-start text-mist">{u.tutorThinking}</span>}
              {notice && (
                <p className="t-small text-pom" role="alert">
                  {notice}
                </p>
              )}
            </div>

            <form
              className="flex flex-col gap-2 border-t border-glacier/10 px-3 py-3"
              onSubmit={(e) => {
                e.preventDefault();
                send(draft);
              }}
            >
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={draft}
                  disabled={!online}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send(draft);
                    }
                  }}
                  rows={2}
                  maxLength={4000}
                  placeholder={u.tutorPlaceholder}
                  aria-label={u.tutorPlaceholder}
                  className="viz-input max-h-32 min-h-[44px] flex-1 resize-none"
                />
                <button type="submit" className="btn btn-seed size-11 shrink-0 p-0" disabled={!online || busy || !draft.trim()} aria-label={u.tutorSend}>
                  <ArrowUp size={18} />
                </button>
              </div>
              {online && <p className="t-small px-1 text-[0.72rem] text-mist/80">{u.tutorDisclaimer}</p>}
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
