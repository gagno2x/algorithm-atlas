import { useI18n } from "../i18n/I18n";
import { RevealHeading } from "./Reveal";

const SOURCES = [
  ["Dijkstra — A note on two problems in connexion with graphs (1959)", "https://doi.org/10.1007/BF01386390"],
  ["Dantzig — Discrete-variable extremum problems (1957)", "https://doi.org/10.1287/opre.5.2.266"],
  ["Ford & Fulkerson — Maximal flow through a network (1956)", "https://doi.org/10.4153/CJM-1956-045-5"],
  ["Edmonds & Karp — Theoretical improvements in algorithmic efficiency for network flow problems (1972)", "https://doi.org/10.1145/321694.321699"],
  ["Lloyd — Least squares quantization in PCM (1982)", "https://doi.org/10.1109/TIT.1982.1056489"],
  ["Gale & Shapley — College Admissions and the Stability of Marriage (1962)", "https://doi.org/10.2307/2312726"],
  ["Abraham, Blum & Sandholm — Clearing algorithms for barter exchange markets (2007)", "https://doi.org/10.1145/1250910.1250954"],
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
