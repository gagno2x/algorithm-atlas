import { useRef, useState } from "react";
import type { Lang } from "../../i18n/strings";
import { href, navigate } from "../../router";
import { RotateCcw } from "lucide-react";
import { Button } from "../../ui/Button";
import { BANK, BY_ID } from "./bank";
import { latest, recordAttempt, toggleFlag, useProgress } from "./progress";
import { QuestionView } from "./QuestionView";
import type { SatText } from "./text";

/** `#/sat/<id>`: one question in review mode (answer and solution shown), with the option to try again. */
export function SingleView({ id, lang, T }: { id: string; lang: Lang; T: SatText }) {
  const progress = useProgress();
  const [retry, setRetry] = useState(0);
  const shownAt = useRef(0);
  const q = BY_ID[id];

  if (!q) {
    return (
      <div className="flex max-w-[640px] flex-col items-start gap-6">
        <h1 className="t-h2 text-glacier m-0">{T.single.missing}</h1>
        <a href={href("sat")} className="btn btn-ghost min-h-[44px]">
          {T.single.back}
        </a>
      </div>
    );
  }

  const i = BANK.indexOf(q);
  const prev = BANK[(i - 1 + BANK.length) % BANK.length];
  const next = BANK[(i + 1) % BANK.length];
  const last = latest(progress).get(id);
  const reviewing = retry === 0;

  return (
    <div className="flex flex-col gap-8">
      <nav className="flex flex-wrap items-center justify-between gap-3">
        <a href={href("sat")} className="btn btn-ghost min-h-[44px]">
          {T.single.back}
        </a>
        <div className="flex flex-wrap gap-2">
          <a href={href("sat", prev.id)} className="btn btn-bead">
            {T.single.prev}
          </a>
          <a href={href("sat", next.id)} className="btn btn-bead">
            {T.single.next}
          </a>
        </div>
      </nav>
      <QuestionView
        key={`${id}-${retry}`}
        q={q}
        lang={lang}
        T={T}
        revealed={reviewing ? { given: last?.given } : undefined}
        onCheck={(given, ok) =>
          recordAttempt({
            id,
            ok,
            ms: Math.max(0, Math.round(performance.now() - shownAt.current)),
            at: Date.now(),
            given,
          })
        }
        onContinue={() => navigate("sat", next.id)}
        continueLabel={T.single.next}
        extra={
          <Button
            variant="erase"
            onClick={() => {
              shownAt.current = performance.now();
              setRetry((r) => r + 1);
            }}
          >
            <RotateCcw size={17} strokeWidth={1.75} aria-hidden />
            {T.single.retry}
          </Button>
        }
        flagged={progress.flags.includes(id)}
        onFlag={() => toggleFlag(id)}
        header={
          <div className="flex flex-col gap-1">
            <p className="t-small m-0 text-[var(--accent)]">{T.single.mode}</p>
            <h1 className="t-small text-mist m-0">
              {T.q.of(i + 1, BANK.length)}
              {reviewing && (
                <span className="text-glacier ml-3">
                  {last ? T.single.yourLast(last.given) : T.single.notTried}
                </span>
              )}
            </h1>
          </div>
        }
      />
    </div>
  );
}
