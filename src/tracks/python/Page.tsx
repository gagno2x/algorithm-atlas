import { lazy, Suspense, type CSSProperties } from "react";
import { useI18n } from "../../i18n/I18n";
import { href } from "../../router";
import ProblemList from "./ProblemList";
import { PROBLEMS } from "./problems";
import { PY_ACCENT, PY_TEXT } from "./text";
import "./python.css";

// The problem page pulls in CodeMirror and the runner; the list does not need them.
const ProblemView = lazy(() => import("./ProblemView"));

/** Python track. `item` is the problem id from #/python/<id>; undefined shows the list. */
export default function Page({ item }: { item?: string }) {
  const { lang } = useI18n();
  const tx = PY_TEXT[lang];
  const problem = item ? PROBLEMS.find((p) => p.id === item) : undefined;

  return (
    <div className="py-root px-[var(--page-x)] pb-24 pt-[112px]" style={{ "--accent": PY_ACCENT } as CSSProperties}>
      {!item ? (
        <ProblemList />
      ) : problem ? (
        <Suspense fallback={<div className="mx-auto h-[60vh] max-w-[1240px]" aria-busy="true" />}>
          <ProblemView key={problem.id} problem={problem} />
        </Suspense>
      ) : (
        <div className="mx-auto flex max-w-[1240px] flex-col items-start gap-4">
          <p className="t-body-l text-mist">{tx.notFound}</p>
          <a className="btn btn-ghost" href={href("python")}>
            {tx.backToList}
          </a>
        </div>
      )}
    </div>
  );
}
