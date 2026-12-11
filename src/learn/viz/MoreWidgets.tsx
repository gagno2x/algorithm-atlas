import { useMemo, useState } from "react";
import { Shuffle } from "lucide-react";
import { useI18n } from "../../i18n/I18n";
import { Button } from "../../ui/Button";
import { UI } from "../ui";
import { parseNumbers, randomArray } from "./core";
import { Player, VizField, VizSelect } from "./Player";
import { ArrayView } from "./ArrayView";
import { GridView } from "./GridView";
import * as M from "./algos/more";

const TXT = {
  en: { text: "Text", pattern: "Pattern", window: "Window size k", from: "From index", to: "To index", limit: "Numbers up to (10–100)", map: "Map", mode: "Search", astar: "A* (with a guess)", dijkstra: "Dijkstra (no guess)", word1: "From word", word2: "To word", maps: { city: "City blocks", wall: "Long wall", open: "Open field" }, mapHint: "Map rows: . road, # building, S start, G goal" },
  ru: { text: "Текст", pattern: "Образец", window: "Размер окна k", from: "С индекса", to: "По индекс", limit: "Числа до (10–100)", map: "Карта", mode: "Поиск", astar: "A* (с оценкой)", dijkstra: "Дейкстра (без оценки)", word1: "Из слова", word2: "В слово", maps: { city: "Городские кварталы", wall: "Длинная стена", open: "Открытое поле" }, mapHint: "Строки карты: . дорога, # здание, S старт, G цель" },
  ka: { text: "ტექსტი", pattern: "ნიმუში", window: "ფანჯრის ზომა k", from: "ინდექსიდან", to: "ინდექსამდე", limit: "რიცხვები (10–100)-მდე", map: "რუკა", mode: "ძებნა", astar: "A* (შეფასებით)", dijkstra: "დეიქსტრა (შეფასების გარეშე)", word1: "სიტყვიდან", word2: "სიტყვამდე", maps: { city: "ქალაქის კვარტლები", wall: "გრძელი კედელი", open: "ღია ველი" }, mapHint: "რუკის სტრიქონები: . გზა, # შენობა, S სტარტი, G მიზანი" },
};

function Shuffler({ onClick }: { onClick: () => void }) {
  const { lang } = useI18n();
  return (
    <Button variant="shuffle" onClick={onClick}>
      <Shuffle size={16} strokeWidth={2} className="shuffle-icon" />
      {UI[lang].randomInput}
    </Button>
  );
}

export function RadixViz() {
  const { lang } = useI18n();
  const u = UI[lang];
  const [text, setText] = useState("170, 45, 75, 90, 802, 24, 2, 66");
  const nums = parseNumbers(text, { min: 0, max: 999, limit: 10 });
  const k = (nums ?? [3, 1, 2]).join(",");
  const frames = useMemo(() => M.traceRadix(k.split(",").map(Number)), [k]);
  return (
    <Player
      label={u.vizLabel}
      frames={frames}
      code={M.RADIX_CODE}
      baseMs={650}
      roles={["active", "swap", "done"]}
      render={(s) => <ArrayView s={s} />}
      input={
        <>
          <VizField label={u.arrayInput} value={text} onChange={setText} width="18rem" />
          <Shuffler onClick={() => setText(randomArray(8, 1, 999).join(", "))} />
          {!nums && <span className="t-small text-pom">{u.badInput}</span>}
        </>
      }
    />
  );
}

const letters = (x: string, n: number) => x.toLowerCase().replace(/[^a-zа-яёა-ჰ]/g, "").slice(0, n);

export function EditViz() {
  const { lang } = useI18n();
  const t = TXT[lang];
  const [a, setA] = useState("kitten");
  const [b, setB] = useState("sitting");
  const A = letters(a, 9) || "a";
  const B = letters(b, 9) || "b";
  const frames = useMemo(() => M.traceEdit(A, B), [A, B]);
  return (
    <Player
      label={UI[lang].vizLabel}
      frames={frames}
      code={M.EDIT_CODE}
      baseMs={520}
      roles={["compare", "swap", "path"]}
      render={(s) => <GridView s={s} />}
      input={
        <>
          <VizField label={t.word1} value={a} onChange={setA} width="9rem" />
          <VizField label={t.word2} value={b} onChange={setB} width="9rem" />
        </>
      }
    />
  );
}

export function LisViz() {
  const { lang } = useI18n();
  const u = UI[lang];
  const [text, setText] = useState("3, 10, 2, 1, 20, 4, 6, 7");
  const nums = parseNumbers(text, { min: -99, max: 99, limit: 9 });
  const k = (nums ?? [1, 2]).join(",");
  const frames = useMemo(() => M.traceLIS(k.split(",").map(Number)), [k]);
  return (
    <Player
      label={u.vizLabel}
      frames={frames}
      code={M.LIS_CODE}
      baseMs={560}
      roles={["active", "compare", "pivot", "swap", "path"]}
      render={(s) => <GridView s={s} />}
      input={
        <>
          <VizField label={u.arrayInput} value={text} onChange={setText} width="17rem" />
          <Shuffler onClick={() => setText(randomArray(8, 1, 30).join(", "))} />
        </>
      }
    />
  );
}

export function KmpViz() {
  const { lang } = useI18n();
  const t = TXT[lang];
  const [text, setText] = useState("abababcabababd");
  const [pat, setPat] = useState("ababd");
  const T = text.replace(/\s+/g, "").slice(0, 18) || "a";
  const P = pat.replace(/\s+/g, "").slice(0, 8) || "a";
  const frames = useMemo(() => M.traceKMP(T, P), [T, P]);
  return (
    <Player
      label={UI[lang].vizLabel}
      frames={frames}
      code={M.KMP_CODE}
      baseMs={650}
      roles={["compare", "swap", "path", "found"]}
      render={(s) => <GridView s={s} />}
      input={
        <>
          <VizField label={t.text} value={text} onChange={setText} width="16rem" />
          <VizField label={t.pattern} value={pat} onChange={setPat} width="8rem" />
        </>
      }
    />
  );
}

export function WindowViz() {
  const { lang } = useI18n();
  const u = UI[lang];
  const t = TXT[lang];
  const [text, setText] = useState("4, 2, 12, 3, 8, 1, 9, 7, 5, 6");
  const [k, setK] = useState("3");
  const nums = parseNumbers(text, { min: -50, max: 99, limit: 14 });
  const key = (nums ?? [1, 2, 3]).join(",");
  const kk = Math.max(1, Number(k) || 1);
  const frames = useMemo(() => M.traceWindow(key.split(",").map(Number), kk), [key, kk]);
  return (
    <Player
      label={u.vizLabel}
      frames={frames}
      code={M.WINDOW_CODE}
      roles={["active", "swap", "compare", "found"]}
      render={(s) => <ArrayView s={s} />}
      input={
        <>
          <VizField label={u.arrayInput} value={text} onChange={setText} width="18rem" />
          <VizField label={t.window} value={k} onChange={setK} width="6rem" />
          <Shuffler onClick={() => setText(randomArray(10, 1, 20).join(", "))} />
        </>
      }
    />
  );
}

export function PrefixViz() {
  const { lang } = useI18n();
  const u = UI[lang];
  const t = TXT[lang];
  const [text, setText] = useState("5, 3, 8, 6, 2, 7, 4");
  const [lo, setLo] = useState("2");
  const [hi, setHi] = useState("5");
  const nums = parseNumbers(text, { min: -50, max: 99, limit: 10 });
  const key = (nums ?? [1, 2, 3]).join(",");
  const frames = useMemo(() => M.tracePrefix(key.split(",").map(Number), Number(lo) || 0, Number(hi) || 0), [key, lo, hi]);
  return (
    <Player
      label={u.vizLabel}
      frames={frames}
      code={M.PREFIX_CODE}
      roles={["active", "compare", "swap", "pivot", "found"]}
      render={(s) => <ArrayView s={s} />}
      input={
        <>
          <VizField label={u.arrayInput} value={text} onChange={setText} width="16rem" />
          <VizField label={t.from} value={lo} onChange={setLo} width="5rem" />
          <VizField label={t.to} value={hi} onChange={setHi} width="5rem" />
        </>
      }
    />
  );
}

const MAPS = {
  city: ["S..#.....", ".#.#.###.", ".#...#...", ".####.#.#", "......#.G"],
  wall: ["S........", "........", "#######.#", ".........", "....G...."].map((r) => r.padEnd(9, ".")),
  open: ["S........", ".........", "....#....", ".........", "........G"],
};

export function AStarViz() {
  const { lang } = useI18n();
  const t = TXT[lang];
  const [map, setMap] = useState<keyof typeof MAPS>("city");
  const [text, setText] = useState(MAPS.city.join(" "));
  const [mode, setMode] = useState<"astar" | "dijkstra">("astar");
  const rows = text.trim().split(/\s+/).filter((r) => /^[.#SG]+$/.test(r)).slice(0, 8);
  const ok = rows.length >= 2 && rows.every((r) => r.length === rows[0].length) && rows.join("").split("S").length === 2 && rows.join("").split("G").length === 2;
  const grid = ok ? rows : MAPS[map];
  const key = grid.join("|");
  const frames = useMemo(() => M.traceAStar(key.split("|"), mode === "astar"), [key, mode]);
  return (
    <Player
      label={UI[lang].vizLabel}
      frames={frames}
      code={M.ASTAR_CODE}
      baseMs={420}
      roles={["active", "frontier", "muted", "path", "pivot"]}
      render={(s) => <GridView s={s} />}
      input={
        <>
          <VizSelect
            label={t.map}
            value={map}
            options={(Object.keys(MAPS) as (keyof typeof MAPS)[]).map((id) => ({ id, label: t.maps[id] }))}
            onChange={(v) => {
              setMap(v);
              setText(MAPS[v].join(" "));
            }}
          />
          <VizSelect label={t.mode} value={mode} options={[{ id: "astar", label: t.astar }, { id: "dijkstra", label: t.dijkstra }]} onChange={setMode} />
          <label className="flex flex-col gap-1.5">
            <span className="t-small text-mist">{t.mapHint}</span>
            <input className="viz-input code-font" style={{ width: "min(100%, 30rem)" }} value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
          </label>
        </>
      }
    />
  );
}

export function SieveViz() {
  const { lang } = useI18n();
  const t = TXT[lang];
  const [n, setN] = useState("60");
  const nn = Math.max(10, Math.min(100, Number(n) || 60));
  const frames = useMemo(() => M.traceSieve(nn), [nn]);
  return (
    <Player label={UI[lang].vizLabel} frames={frames} code={M.SIEVE_CODE} baseMs={1100} roles={["found", "compare", "muted"]} render={(s) => <GridView s={s} />} input={<VizField label={t.limit} value={n} onChange={setN} width="7rem" />} />
  );
}
