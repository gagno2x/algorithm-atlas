import { useI18n } from "../i18n/I18n";
import { RevealHeading } from "./Reveal";

const SOURCES = [
  ["Roth, Sönmez, Ünver — Kidney Exchange (QJE, 2004)", "https://doi.org/10.1162/0033553041382157"],
  ["The Nobel Prize in Economic Sciences 2012", "https://www.nobelprize.org/prizes/economic-sciences/2012/summary/"],
  ["OPTN / UNOS — US transplant waiting list data", "https://optn.transplant.hrsa.gov/data/"],
  ["American Heart Association — CPR and survival", "https://cpr.heart.org/"],
  ["Gavi — COVAX facility", "https://www.gavi.org/covax-facility"],
  ["Gale & Shapley — College Admissions and the Stability of Marriage (1962)", "https://doi.org/10.2307/2312726"],
];

export function Outro() {
  const { t } = useI18n();
  return (
    <footer className="relative mx-auto max-w-[1360px] px-[var(--page-x)] pt-24 pb-16 md:pt-36">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <RevealHeading as="h2" className="t-h1">
            {t.outro.title}
          </RevealHeading>
          <p className="t-body-l measure text-mist">{t.outro.body}</p>
          <p className="t-small text-mist">{t.by}</p>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5 lg:col-start-8">
          <h3 className="t-h3">{t.outro.source}</h3>
          <ul className="flex flex-col gap-2.5">
            {SOURCES.map(([label, href]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer" className="btn-ghost t-small inline-block h-auto py-0.5 text-glacier/90 underline decoration-mist/60 underline-offset-[6px] hover:decoration-pom">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
