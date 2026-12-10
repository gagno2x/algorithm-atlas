import { useEffect, useMemo, useState } from "react";
import { Play } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { Button, RunWell } from "../../ui/Button";
import { useRunner, useRunnerPhase } from "../../tracks/python/runner";
import type { TraceResult, TraceStep } from "../../tracks/python/tracer";
import { tr, type Frame } from "../viz/core";
import { Player } from "../viz/Player";
import { UI } from "../ui";
import type { L } from "../types";

function describe(step: TraceStep, prev: TraceStep | undefined, src: string[]): L {
  const code = (src[step.line - 1] ?? "").trim();
  if (step.event === "call") {
    const args = Object.entries(step.vars).map(([k, v]) => `${k}=${v}`).join(", ");
    return tr(`Call ${step.func}(${args}). A new frame with its own local variables goes on the call stack (depth ${step.depth}).`, `Вызов ${step.func}(${args}). На стек вызовов кладётся новый кадр со своими локальными переменными (глубина ${step.depth}).`, `გამოძახება ${step.func}(${args}). გამოძახებების სტეკზე ახალი ჩარჩო იდება საკუთარი ლოკალური ცვლადებით (სიღრმე ${step.depth}).`);
  }
  if (step.event === "return") return tr(`${step.func} returns ${step.value}; its frame is removed from the stack.`, `${step.func} возвращает ${step.value}; её кадр снимается со стека.`, `${step.func} აბრუნებს ${step.value}-ს; მისი ჩარჩო სტეკიდან იხსნება.`);
  if (step.event === "exception") return tr(`An exception is raised: ${step.value}.`, `Возникает исключение: ${step.value}.`, `წარმოიქმნა გამონაკლისი: ${step.value}.`);
  const changed = prev && prev.func === step.func ? Object.keys(step.vars).filter((k) => prev.vars[k] !== step.vars[k]) : [];
  const ch = changed.length ? changed.map((k) => `${k} = ${step.vars[k]}`).join(", ") : "";
  return tr(
    `Line ${step.line} is about to run: \`${code}\`${ch ? `. The previous line set ${ch}.` : "."}`,
    `Сейчас выполнится строка ${step.line}: \`${code}\`${ch ? `. Предыдущая строка установила ${ch}.` : "."}`,
    `ახლა შესრულდება სტრიქონი ${step.line}: \`${code}\`${ch ? `. წინა სტრიქონმა დააყენა ${ch}.` : "."}`,
  );
}

/** Plays a recorded trace: code with the current line, variables (changed ones lit), call stack and output. */
export function TracePlayer({ code, result, autoPlay = false }: { code: string; result: TraceResult; autoPlay?: boolean }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const src = useMemo(() => code.split("\n"), [code]);
  const frames = useMemo<Frame<{ step: TraceStep; prev?: TraceStep }>[]>(() => {
    const fs: Frame<{ step: TraceStep; prev?: TraceStep }>[] = result.steps.map((st, i) => ({ state: { step: st, prev: result.steps[i - 1] as TraceStep | undefined }, say: describe(st, result.steps[i - 1], src), line: st.line }));
    if (result.error && fs.length) fs.push({ state: { step: fs[fs.length - 1].state.step, prev: undefined }, say: tr(`The program stopped: ${result.error}`, `Программа остановилась: ${result.error}`, `პროგრამა გაჩერდა: ${result.error}`), line: fs[fs.length - 1].line });
    return fs;
  }, [result, src]);
  if (frames.length === 0) return <p className="t-small text-pom">{result.error ?? u.explorerEmpty}</p>;
  return (
    <Player
      label={u.explorerSteps}
      frames={frames}
      code={code}
      baseMs={700}
      autoPlay={autoPlay}
      render={({ step, prev }) => (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <p className="t-small text-mist">{u.explorerVars}</p>
            <div className="flex flex-col gap-1">
              {Object.entries(step.vars).length === 0 && <span className="t-small text-mist/60">—</span>}
              {Object.entries(step.vars).map(([k, v]) => {
                const changed = prev && prev.func === step.func && prev.vars[k] !== v;
                return (
                  <div key={k} className="code-font flex gap-2 rounded-[9px] border px-2.5 py-1.5 text-[0.82rem] transition-colors duration-200" style={{ borderColor: changed ? "#F2C14E" : "rgb(238 243 255 / .1)", background: changed ? "rgb(242 193 78 / .1)" : "rgb(238 243 255 / .03)" }}>
                    <span className="text-[#C3A6FF]">{k}</span>
                    <span className="text-mist">=</span>
                    <span className="break-all text-glacier">{v}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div>
              <p className="t-small mb-1.5 text-mist">{lang === "ru" ? "Стек вызовов" : lang === "ka" ? "გამოძახებების სტეკი" : "Call stack"}</p>
              <div className="flex flex-col-reverse gap-1">
                {step.stack.map((f, i) => (
                  <span key={i} className="code-font rounded-[8px] border border-[#4F9DFF]/35 bg-[#4F9DFF]/10 px-2 py-1 text-[0.78rem] text-glacier" style={{ marginLeft: i * 10 }}>
                    {f}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="t-small mb-1.5 text-mist">{u.explorerOutput}</p>
              <pre className="code-font min-h-10 overflow-x-auto rounded-[10px] bg-ink/60 px-3 py-2 text-[0.8rem] whitespace-pre-wrap text-[#5EE6C1]">{step.out || " "}</pre>
            </div>
          </div>
        </div>
      )}
    />
  );
}

/** Lesson widget: a fixed program the learner can run and step through (real Python, traced). */
export function RunViz({ code: initial }: { code: string }) {
  const { lang } = useI18n();
  const u = UI[lang];
  const runner = useRunner();
  const phase = useRunnerPhase(runner);
  const [code] = useState(initial);
  const [result, setResult] = useState<TraceResult | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const busy = phase === "download" || phase === "boot" || phase === "running";
  const go = async () => {
    setErr(null);
    const r = await runner.trace?.(code);
    if (!r) return setErr("tracing unavailable");
    if (r.kind === "done") setResult(r);
    else setErr(r.kind === "timeout" ? "timeout" : r.message);
  };
  useEffect(() => setResult(null), [initial]);
  if (result) return <TracePlayer code={code} result={result} />;
  return (
    <div className="viz glass-stack flex flex-col gap-4 rounded-[26px] p-4 sm:p-6">
      <pre className="code-font viz-code overflow-x-auto rounded-[14px] px-4 py-3 text-[0.82rem] leading-[1.65]">{code}</pre>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="run" onClick={go} loading={busy} disabled={busy}>
          <RunWell>
            <Play size={16} strokeWidth={2.4} />
          </RunWell>
          {lang === "ru" ? "Выполнить по шагам" : lang === "ka" ? "ნაბიჯ-ნაბიჯ შესრულება" : "Run it step by step"}
        </Button>
        {busy && <span className="t-small text-mist">{phase === "running" ? u.running : u.loadingPython}</span>}
        {err && <span className="t-small text-pom">{err}</span>}
      </div>
    </div>
  );
}
