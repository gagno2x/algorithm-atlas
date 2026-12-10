import { useState, type ReactNode } from "react";
import { Footprints, X } from "lucide-react";
import type { Lang } from "../../i18n/strings";
import { TracePlayer } from "../../learn/explorer/TraceView";
import { Button } from "../../ui/Button";
import { callText } from "./harness";
import type { Runner } from "./runner";
import type { TraceResult } from "./tracer";

const T: Record<Lang, { watch: string; close: string; tracing: string; on: (call: string) => string; cut: string; fail: string }> = {
  en: {
    watch: "Show it step by step",
    close: "Hide the steps",
    tracing: "Tracing your code…",
    on: (c) => `Your code, run on ${c}. The highlighted line is the one about to run; changed variables light up.`,
    cut: "Only the first 400 steps are shown.",
    fail: "Could not trace this code.",
  },
  ru: {
    watch: "Показать по шагам",
    close: "Скрыть шаги",
    tracing: "Прослеживаю ваш код…",
    on: (c) => `Ваш код, запущенный на ${c}. Подсвечена строка, которая сейчас выполнится; изменившиеся переменные загораются.`,
    cut: "Показаны только первые 400 шагов.",
    fail: "Не удалось проследить этот код.",
  },
  ka: {
    watch: "ნაბიჯ-ნაბიჯ ჩვენება",
    close: "ნაბიჯების დამალვა",
    tracing: "თქვენი კოდის თვალყურის დევნება…",
    on: (c) => `თქვენი კოდი, გაშვებული ${c}-ზე. მონიშნულია სტრიქონი, რომელიც ახლა შესრულდება; შეცვლილი ცვლადები ნათდება.`,
    cut: "ნაჩვენებია მხოლოდ პირველი 400 ნაბიჯი.",
    fail: "ამ კოდის თვალყურის დევნება ვერ მოხერხდა.",
  },
};

/**
 * "Show it step by step" for a function exercise: runs the learner's own code on the first test, traced line by line,
 * and plays it back (moving line, variables, call stack, output). Returns the button and the panel separately so
 * each editor can place them in its own layout.
 */
export function useWatchRun({ runner, code, fn, args, lang }: { runner: Runner; code: string; fn: string; args?: string; lang: Lang }): { button: ReactNode; panel: ReactNode } {
  const t = T[lang];
  const [state, setState] = useState<{ code: string; result: TraceResult } | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const call = args !== undefined ? callText(fn, args) : null;

  const start = async () => {
    if (!runner.trace) return setErr(t.fail);
    setBusy(true);
    setErr(null);
    // The learner's lines keep their numbers; the call goes on a line of its own after them.
    const traced = call ? `${code.replace(/\s+$/, "")}\n\nprint(${call})` : code;
    const r = await runner.trace(traced);
    setBusy(false);
    if (r.kind === "done") setState({ code: traced, result: r });
    else setErr(r.kind === "timeout" ? t.fail : r.message);
  };

  const button = state ? (
    <Button variant="ghost" onClick={() => setState(null)}>
      <X size={17} aria-hidden /> {t.close}
    </Button>
  ) : (
    <Button variant="ghost" onClick={() => void start()} loading={busy} disabled={busy} onPointerEnter={() => runner.warm()}>
      <Footprints size={17} aria-hidden /> {t.watch}
    </Button>
  );

  const panel = state ? (
    <div className="flex flex-col gap-2">
      {call && <p className="t-small text-mist">{t.on(call)}</p>}
      {state.result.truncated && <p className="t-small text-mist">{t.cut}</p>}
      <TracePlayer code={state.code} result={state.result} autoPlay />
    </div>
  ) : busy ? (
    <p className="t-small text-mist">{t.tracing}</p>
  ) : err ? (
    <p className="t-small text-pom">{err}</p>
  ) : null;

  return { button, panel };
}
