import { lazy, Suspense, useEffect, useState } from "react";
import { Box, GitBranch, Play, Repeat, Sparkles } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { RevealHeading } from "../../layout/Reveal";
import { Button, RunWell } from "../../ui/Button";
import { useRunner, useRunnerPhase } from "../../tracks/python/runner";
import type { TraceResult } from "../../tracks/python/tracer";
import { TracePlayer } from "../explorer/TraceView";
import { openTutor, setPageContext } from "../tutor/bus";
import { UI } from "../ui";

const CodeEditor = lazy(() => import("../../tracks/python/CodeEditor"));

const EXAMPLES: { id: string; label: string; code: string }[] = [
  {
    id: "binary",
    label: "binary_search",
    code: `def binary_search(xs, target):
    lo, hi = 0, len(xs) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if xs[mid] == target:
            return mid
        if xs[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(binary_search([2, 5, 8, 12, 16, 23, 38], 23))`,
  },
  {
    id: "fib",
    label: "fib (recursion)",
    code: `def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(4))`,
  },
  {
    id: "class",
    label: "class Account",
    code: `class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self.balance += amount
        return self.balance

acc = Account("Nino")
acc.deposit(50)
acc.deposit(25)
print(acc.owner, acc.balance)`,
  },
  {
    id: "bubble",
    label: "bubble_sort",
    code: `def bubble_sort(a):
    n = len(a)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:
            break
    return a

print(bubble_sort([5, 1, 4, 2]))`,
  },
];

/** Paste any Python, trace it line by line in the browser, and see its structure. */
export function ExplorePage() {
  const { lang } = useI18n();
  const u = UI[lang];
  const runner = useRunner();
  const phase = useRunnerPhase(runner);
  const [code, setCode] = useState(EXAMPLES[0].code);
  const [result, setResult] = useState<{ code: string; r: TraceResult } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const busy = phase === "download" || phase === "boot" || phase === "running";
  useEffect(() => setPageContext({ topic: u.explorerTitle, code }), [u, code]);

  const trace = async () => {
    setErr(null);
    if (!code.trim()) return setErr(u.explorerEmpty);
    const r = await runner.trace?.(code);
    if (!r) return setErr("Tracing is not available in this browser.");
    if (r.kind === "done") {
      setResult({ code, r });
      if (!r.steps.length && r.error) setErr(r.error);
    } else setErr(r.kind === "timeout" ? (lang === "ru" ? "Код работал слишком долго (более 6 с)." : lang === "ka" ? "კოდი ძალიან დიდხანს მუშაობდა (6 წამზე მეტი)." : "The code ran for too long (over 6 s).") : r.message);
  };
  const st = result?.r.structure;

  return (
    <div className="mx-auto flex max-w-[1360px] flex-col gap-10 px-[var(--page-x)] pt-[120px] pb-28 md:pt-[140px]" style={{ "--accent": "#5EE6C1" } as React.CSSProperties}>
      <header className="flex max-w-[66ch] flex-col gap-4">
        <RevealHeading as="h1" className="t-h1">
          {u.explorerTitle}
        </RevealHeading>
        <p className="t-body-l text-mist">{u.explorerSub}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="t-small text-mist">{u.explorerExamples}:</span>
            {EXAMPLES.map((e) => (
              <button key={e.id} type="button" className="btn btn-bead code-font h-9 px-3 text-[0.8rem]" onClick={() => (setCode(e.code), setResult(null))}>
                {e.label}
              </button>
            ))}
          </div>
          <div className="overflow-hidden rounded-[18px] border border-glacier/10">
            <Suspense fallback={<pre className="code-font viz-code min-h-64 px-4 py-3 text-[0.84rem]">{code}</pre>}>
              <CodeEditor value={code} onChange={setCode} onRun={trace} label={u.explorerTitle} errorLine={null} />
            </Suspense>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="run" onClick={trace} loading={busy} disabled={busy} onPointerEnter={() => runner.warm()}>
              <RunWell>
                <Play size={16} strokeWidth={2.4} />
              </RunWell>
              {u.explorerRun}
            </Button>
            <Button variant="ghost" onClick={() => openTutor({ code })}>
              <Sparkles size={16} /> {u.explorerAsk}
            </Button>
            {busy && <span className="t-small text-mist">{phase === "running" ? u.running : u.loadingPython}</span>}
            {err && <span className="t-small text-pom">{err}</span>}
          </div>
        </div>

        <aside className="glass-stack flex flex-col gap-4 self-start rounded-[22px] p-5">
          <h2 className="t-h3">{u.explorerStructure}</h2>
          {st ? (
            <div className="flex flex-col gap-4">
              {st.functions.map((f) => (
                <div key={f.name + f.line} className="flex flex-col gap-1">
                  <span className="code-font flex items-center gap-2 text-[0.85rem] text-[#5EE6C1]">
                    <GitBranch size={14} /> def {f.name}({f.args.join(", ")})
                  </span>
                  <span className="t-small text-mist">
                    {u.explorerLine(f.line)}–{f.end}
                    {f.recursive && (lang === "ru" ? " · рекурсивная" : lang === "ka" ? " · რეკურსიული" : " · recursive")}
                    {f.calls.length > 0 && ` · ${lang === "ru" ? "вызывает" : lang === "ka" ? "იძახებს" : "calls"} ${f.calls.join(", ")}`}
                  </span>
                </div>
              ))}
              {st.classes.map((c) => (
                <div key={c.name} className="flex flex-col gap-1">
                  <span className="code-font flex items-center gap-2 text-[0.85rem] text-[#C3A6FF]">
                    <Box size={14} /> class {c.name}
                    {c.bases.length ? `(${c.bases.join(", ")})` : ""}
                  </span>
                  <span className="t-small text-mist">{c.methods.join(", ")}</span>
                </div>
              ))}
              {st.loops.length > 0 && (
                <span className="t-small flex items-center gap-2 text-mist">
                  <Repeat size={14} /> {st.loops.map((l) => `${l.kind} · ${u.explorerLine(l.line)}`).join("; ")}
                </span>
              )}
              {st.imports.length > 0 && <span className="code-font text-[0.8rem] text-mist">import {st.imports.join(", ")}</span>}
              <span className="t-small text-mist">
                {result!.r.steps.length} {lang === "ru" ? "шагов" : lang === "ka" ? "ნაბიჯი" : "steps"}
                {result!.r.truncated && ` · ${u.explorerLimit}`}
              </span>
            </div>
          ) : (
            <p className="t-small text-mist">{lang === "ru" ? "Нажмите «Проследить», чтобы увидеть функции, классы и циклы программы." : lang === "ka" ? "დააჭირეთ „მიკვლევას“, რომ ნახოთ პროგრამის ფუნქციები, კლასები და ციკლები." : "Press Trace it to see the program's functions, classes and loops."}</p>
          )}
        </aside>
      </div>

      {result && result.r.steps.length > 0 && <TracePlayer key={result.code + result.r.steps.length} code={result.code} result={result.r} />}
    </div>
  );
}
