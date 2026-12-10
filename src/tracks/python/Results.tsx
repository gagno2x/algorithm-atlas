import { useId, useState } from "react";
import { motion } from "motion/react";
import { Check, ChevronDown, X } from "lucide-react";
import { DUR, EASE } from "../../motion/tokens";
import { cn } from "../../ui/cn";
import { Button } from "../../ui/Button";
import { callText, parseTraceback, type TestOutcome } from "./harness";
import type { RunOutcome, RunnerPhase } from "./runner";
import type { PyText } from "./text";

/** Loading state for the first Pyodide download. */
export function RuntimeStatus({ phase, tx, onRetry }: { phase: RunnerPhase; tx: PyText; onRetry: () => void }) {
  if (phase === "error") {
    return (
      <div className="glass-note glass-sheen flex flex-wrap items-center justify-between gap-3 px-5 py-4" style={{ borderLeftColor: "var(--color-pom)" }}>
        <p className="t-small text-glacier">{tx.loadError}</p>
        <Button variant="ghost" onClick={onRetry}>
          {tx.retry}
        </Button>
      </div>
    );
  }
  const loading = phase === "download" || phase === "boot" || phase === "idle";
  return (
    <div className="flex flex-col gap-3 px-1 py-2">
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden
          className={cn("h-2 w-2 rounded-full", loading ? "bg-mist/60" : "bg-[var(--accent)]")}
          style={loading ? undefined : { boxShadow: "0 0 10px var(--accent)" }}
        />
        <span className="t-small text-mist">{tx.stage[phase]}</span>
      </div>
      {(phase === "download" || phase === "boot") && <div className="py-loading-line" aria-hidden />}
    </div>
  );
}

/** T5 Stack: the summary sheet in front, a ghost sheet behind that slides in when every test passes. */
export function TestStack({ outcome, fn, tx, allPass }: { outcome: Extract<RunOutcome, { kind: "done" }>; fn: string; tx: PyText; allPass: boolean }) {
  const total = outcome.tests.length;
  const passed = outcome.tests.filter((t) => t.pass).length;
  const firstFail = outcome.tests.findIndex((t) => !t.pass);
  const [open, setOpen] = useState<Set<number>>(() => new Set(firstFail >= 0 ? [firstFail] : []));
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <div className="relative rounded-[14px]">
      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-[14px] border border-glacier/14 bg-[rgb(15_23_48/.78)]"
        initial={{ x: 10, y: 10, opacity: 0 }}
        animate={{ x: allPass ? 0 : 10, y: allPass ? 0 : 10, opacity: allPass ? 0 : 0.5 }}
        transition={{ duration: DUR.slow, ease: EASE.out }}
      />
      <motion.div
        className="glass-stack glass-sheen relative flex flex-col gap-4 p-5"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR.base, ease: EASE.out, delay: 0.06 }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="t-h3 text-[1.15rem] text-glacier">{tx.testsPassed(passed, total)}</h3>
          <span className="t-data t-small text-mist">{tx.ms(Math.round(outcome.ms).toString())}</span>
        </div>
        <div className="flex gap-1" aria-hidden>
          {outcome.tests.map((t, i) => (
            <span key={i} className={cn("h-1 flex-1 rounded-full", t.pass ? "bg-[var(--accent)]" : "bg-pom")} />
          ))}
        </div>
        <ul className="-mx-2 flex flex-col">
          {outcome.tests.map((t, i) => (
            <TestRow key={i} t={t} i={i} fn={fn} tx={tx} open={open.has(i)} onToggle={() => toggle(i)} />
          ))}
        </ul>
      </motion.div>
      {allPass && <span aria-hidden className="py-pulse rounded-[14px]" />}
    </div>
  );
}

function TestRow({ t, i, fn, tx, open, onToggle }: { t: TestOutcome; i: number; fn: string; tx: PyText; open: boolean; onToggle: () => void }) {
  const id = useId();
  const err = t.error ? parseTraceback(t.error) : null;
  return (
    <li className="border-t border-glacier/8 first:border-t-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className="flex min-h-11 w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-glacier/5"
      >
        <span
          className={cn(
            "grid h-5 w-5 shrink-0 place-items-center rounded-full",
            t.pass ? "bg-[var(--accent)] text-ink" : "bg-pom/20 text-pom",
          )}
          aria-hidden
        >
          {t.pass ? <Check size={12} strokeWidth={3} /> : <X size={12} strokeWidth={3} />}
        </span>
        <span className="t-small shrink-0 text-glacier">{tx.testN(i + 1)}</span>
        <span className="sr-only">{t.pass ? tx.passed : tx.failed}</span>
        <code className="min-w-0 flex-1 truncate !bg-transparent text-[0.8rem] text-mist">{callText(fn, t.args)}</code>
        <ChevronDown size={16} strokeWidth={1.75} aria-hidden className={cn("shrink-0 text-mist transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <dl id={id} className="mb-2 ml-10 mr-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[0.85rem]">
          <dt className="t-small text-mist">{tx.call}</dt>
          <dd className="min-w-0">
            <code className="break-all">{callText(fn, t.args)}</code>
          </dd>
          <dt className="t-small text-mist">{tx.expected}</dt>
          <dd className="min-w-0">
            <code className="break-all">{t.expected}</code>
          </dd>
          {err ? (
            <>
              <dt className="t-small text-pom">{tx.raised}</dt>
              <dd className="min-w-0">
                <code className="break-all !text-[#ff9bae]">{err.message}</code>
                {err.line && <span className="t-small ml-2 text-mist">{tx.errorAt(err.line)}</span>}
              </dd>
            </>
          ) : (
            <>
              <dt className="t-small text-mist">{tx.got}</dt>
              <dd className="min-w-0">
                <code className={cn("break-all", !t.pass && "!text-[#ff9bae]")}>{t.actual}</code>
              </dd>
            </>
          )}
        </dl>
      )}
    </li>
  );
}

/** T3 note for module-level errors, forbidden names, missing functions and timeouts. */
export function ErrorNote({ title, message, detail, tx }: { title: string; message?: string; detail?: string; tx: PyText }) {
  return (
    <div className="glass-note glass-sheen flex flex-col gap-2 px-5 py-4" style={{ borderLeftColor: "var(--color-pom)" }}>
      <p className="t-small text-glacier">{title}</p>
      {message && <code className="block break-words !bg-transparent !p-0 text-[0.85rem] !text-[#ff9bae]">{message}</code>}
      {detail && (
        <details className="mt-1">
          <summary className="t-small cursor-pointer text-mist">{tx.fullTraceback}</summary>
          <pre className="py-console mt-2 max-h-56 overflow-auto rounded-xl bg-ink p-3 text-mist">{detail}</pre>
        </details>
      )}
    </div>
  );
}

export function Console({ stdout, stderr, tx }: { stdout: string; stderr: string; tx: PyText }) {
  const empty = !stdout && !stderr;
  return (
    <section aria-label={tx.console} className="rounded-2xl border border-glacier/8 bg-ink/70">
      <h3 className="t-small border-b border-glacier/8 px-4 py-2.5 text-mist">{tx.console}</h3>
      <div className="max-h-52 overflow-auto px-4 py-3">
        {empty ? (
          <p className="t-small text-mist/80">{tx.consoleEmpty}</p>
        ) : (
          <pre className="py-console">
            {stdout && <span className="text-glacier">{stdout}</span>}
            {stderr && <span className="text-[#ff9bae]">{stderr}</span>}
          </pre>
        )}
      </div>
    </section>
  );
}
