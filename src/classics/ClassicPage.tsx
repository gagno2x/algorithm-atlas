import { useEffect, type CSSProperties, type ReactElement } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { RevealHeading } from "../layout/Reveal";
import { Rich } from "../learn/Rich";
import { href, navigate } from "../router";
import { Button } from "../ui/Button";
import { CLASSICS, CLASSICS_UI, type Classic, type ClassicId } from "./content";
import {
  EuclidDemo,
  FloydDemo,
  HanoiDemo,
  KadaneDemo,
  KmpDemo,
  LineDemo,
  MajorityDemo,
  NewtonDemo,
  ShuffleDemo,
  SieveDemo,
} from "./demos";
import { Glyph } from "./Glyph";
import { BacktrackViz, DpViz, GraphViz, GreedyViz, SearchViz, SortViz } from "../learn/viz/AlgoWidgets";
import { TrieViz, UnionFindViz } from "../learn/viz/ds/DsWidgets";

const DEMOS: Record<ClassicId, () => ReactElement> = {
  euclid: EuclidDemo,
  sieve: SieveDemo,
  heron: NewtonDemo,
  hanoi: HanoiDemo,
  "fisher-yates": ShuffleDemo,
  bresenham: LineDemo,
  floyd: FloydDemo,
  kmp: KmpDemo,
  kadane: KadaneDemo,
  majority: MajorityDemo,
  // The later classics reuse the lesson players, which already run real Python step by step.
  queens: () => <BacktrackViz algo="queens" />,
  "merge-sort": () => <SortViz algo="merge" />,
  "binary-search": () => <SearchViz algo="binary" />,
  huffman: () => <GreedyViz algo="huffman" />,
  "bellman-ford": () => <GraphViz algo="bellman" />,
  dijkstra: () => <GraphViz algo="dijkstra" />,
  kruskal: () => <GraphViz algo="kruskal" />,
  prim: () => <GraphViz algo="prim" />,
  bfs: () => <GraphViz algo="bfs" />,
  quicksort: () => <SortViz algo="quick" />,
  "floyd-warshall": () => <GraphViz algo="floyd" />,
  "topo-sort": () => <GraphViz algo="topo" />,
  heapsort: () => <SortViz algo="heap" />,
  fibonacci: () => <DpViz algo="fib" />,
  dfs: () => <GraphViz algo="dfs" />,
  "insertion-sort": () => <SortViz algo="insertion" />,
  "counting-sort": () => <SortViz algo="counting" />,
  "bubble-sort": () => <SortViz algo="bubble" />,
  knapsack: () => <DpViz algo="knapsack" />,
  trie: () => <TrieViz />,
  "union-find": () => <UnionFindViz />,
  lcs: () => <DpViz algo="lcs" />,
};

/** One famous algorithm: who and when, the story, the idea, a live run of the Python code, and a problem. */
export default function ClassicPage({ c }: { c: Classic }) {
  const { lang } = useI18n();
  const u = CLASSICS_UI;
  const i = CLASSICS.findIndex((x) => x.id === c.id);
  const prev = CLASSICS[i - 1];
  const next = CLASSICS[i + 1];
  const Demo = DEMOS[c.id];
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [c.id]);

  return (
    <article className="relative mx-auto max-w-[1240px] px-[var(--page-x)] pt-32 pb-12 md:pt-40" style={{ "--accent": c.accent } as CSSProperties}>
      <a href={href("algorithms", "classics")} className="t-small inline-flex items-center gap-1.5 text-mist hover:text-glacier">
        <ArrowLeft size={15} aria-hidden />
        {u.back[lang]}
      </a>

      <header className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div className="flex flex-col gap-5">
          <p className="t-small flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-[var(--accent)]">
            <span>{c.who[lang]}</span>
            <span aria-hidden className="text-mist">
              ·
            </span>
            <span className="t-data">{c.when[lang]}</span>
          </p>
          <RevealHeading as="h1" className="t-display max-w-[18ch]">
            {c.name[lang]}
          </RevealHeading>
          <p className="t-body-l measure text-glacier/85">{c.tagline[lang]}</p>
        </div>
        <div className="flex gap-3 lg:flex-col">
          {c.facts.map((f) => (
            <div key={f.value} className="glass-note min-w-[11rem] rounded-[18px] px-5 py-4">
              <p className="t-data text-2xl font-bold text-[var(--accent)]">{f.value}</p>
              <p className="t-small mt-1 text-mist">{f.label[lang]}</p>
            </div>
          ))}
        </div>
      </header>

      <section className="mt-16 grid gap-10 lg:grid-cols-12" aria-labelledby="classic-story">
        <div className="flex flex-col gap-4 lg:col-span-7">
          <h2 id="classic-story" className="t-h3">
            {u.story[lang]}
          </h2>
          {c.history.map((p, k) => (
            <p key={k} className="t-body measure text-glacier/85">
              <Rich text={p[lang]} />
            </p>
          ))}
          <a href={c.source.href} target="_blank" rel="noreferrer" className="t-small inline-flex w-fit items-center gap-1 text-mist underline decoration-mist/50 underline-offset-4 hover:text-glacier">
            {u.source[lang]}: {c.source.label}
            <ArrowUpRight size={13} aria-hidden />
          </a>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5">
          <h2 className="t-h3">{u.how[lang]}</h2>
          <ol className="flex flex-col gap-3">
            {c.how.map((h, k) => (
              <li key={k} className="glass-note flex gap-4 rounded-[18px] p-4">
                <span className="t-data flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--accent)] text-[0.85rem] text-[var(--accent)]">
                  {k + 1}
                </span>
                <p className="t-body text-glacier/90">
                  <Rich text={h[lang]} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-20 flex flex-col gap-5" aria-labelledby="classic-watch">
        <div className="flex flex-col gap-2">
          <h2 id="classic-watch" className="t-h2">
            {u.watch[lang]}
          </h2>
          <p className="t-body text-mist">{u.watchHint[lang]}</p>
        </div>
        <Demo />
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-12" aria-labelledby="classic-why">
        <div className="flex flex-col gap-3 lg:col-span-7">
          <h2 id="classic-why" className="t-h3">
            {u.why[lang]}
          </h2>
          <p className="t-body-l measure text-glacier/85">
            <Rich text={c.insight[lang]} />
          </p>
        </div>
        <div className="glass-note flex flex-col gap-4 rounded-[22px] p-6 lg:col-span-5">
          <div className="flex items-center gap-3 text-[var(--accent)]">
            <Glyph id={c.id} />
            <h2 className="t-h3 text-glacier">{u.practice[lang]}</h2>
          </div>
          <p className="t-body text-mist">{u.practiceBody[lang]}</p>
          <Button variant="seed" className="w-fit" onClick={() => navigate("python", c.problem)}>
            <Code2 size={17} aria-hidden />
            {u.practiceCta[lang]}
          </Button>
        </div>
      </section>

      <nav className="mt-20 grid gap-3 border-t border-glacier/10 pt-8 sm:grid-cols-2" aria-label={u.kicker[lang]}>
        {prev ? (
          <a href={href("algorithms", prev.id)} className="group flex flex-col gap-1 rounded-[16px] p-3 hover:bg-glacier/5">
            <span className="t-small inline-flex items-center gap-1.5 text-mist">
              <ArrowLeft size={14} aria-hidden /> {u.prev[lang]}
            </span>
            <span className="t-h3 text-glacier">{prev.name[lang]}</span>
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a href={href("algorithms", next.id)} className="group flex flex-col items-end gap-1 rounded-[16px] p-3 text-right hover:bg-glacier/5">
            <span className="t-small inline-flex items-center gap-1.5 text-mist">
              {u.next[lang]} <ArrowRight size={14} aria-hidden />
            </span>
            <span className="t-h3 text-glacier">{next.name[lang]}</span>
          </a>
        )}
      </nav>
    </article>
  );
}
