import type { ClassicId } from "./content";

/** A small line drawing for each classic, in the card's accent. Decorative only. */
export function Glyph({ id }: { id: ClassicId }) {
  const s = { stroke: "currentColor", fill: "none", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const f = { fill: "currentColor" };
  let body;
  switch (id) {
    case "euclid":
      body = (
        <>
          <rect x={4} y={10} width={56} height={34} rx={3} {...s} />
          <rect x={4} y={10} width={34} height={34} rx={3} {...s} />
          <rect x={38} y={10} width={22} height={22} rx={3} {...s} />
          <rect x={38} y={32} width={12} height={12} rx={2} {...s} />
        </>
      );
      break;
    case "sieve":
      body = (
        <>
          {Array.from({ length: 20 }, (_, k) => {
            const x = 8 + (k % 5) * 12;
            const y = 8 + Math.floor(k / 5) * 12;
            const prime = [1, 2, 4, 6, 10, 12, 16, 18].includes(k);
            return prime ? <circle key={k} cx={x} cy={y} r={3.6} {...f} /> : <circle key={k} cx={x} cy={y} r={1.6} {...f} opacity={0.35} />;
          })}
        </>
      );
      break;
    case "heron":
      body = (
        <>
          <path d="M4 44H60" {...s} opacity={0.4} />
          <path d="M6 50C16 50 26 40 34 30S50 6 58 4" {...s} />
          <path d="M58 4L30 46" {...s} opacity={0.6} />
          <circle cx={30} cy={44} r={3} {...f} />
        </>
      );
      break;
    case "hanoi":
      body = (
        <>
          <path d="M4 48H60M14 48V14M32 48V14M50 48V14" {...s} opacity={0.4} />
          <rect x={4} y={40} width={20} height={6} rx={3} {...f} />
          <rect x={7} y={32} width={14} height={6} rx={3} {...f} opacity={0.8} />
          <rect x={44} y={40} width={12} height={6} rx={3} {...f} opacity={0.6} />
        </>
      );
      break;
    case "fisher-yates":
      body = (
        <>
          {[6, 20, 34, 48].map((x, k) => (
            <rect key={x} x={x} y={14} width={10} height={16} rx={2} {...s} opacity={k === 0 || k === 3 ? 1 : 0.45} />
          ))}
          <path d="M11 36C11 48 53 48 53 36" {...s} />
          <path d="M49 39L53 35L57 39" {...s} />
        </>
      );
      break;
    case "bresenham":
      body = (
        <>
          {[
            [4, 42],
            [14, 42],
            [24, 34],
            [34, 26],
            [44, 18],
            [54, 10],
          ].map(([x, y], k) => (
            <rect key={k} x={x} y={y} width={8} height={8} rx={1.5} {...f} opacity={0.85} />
          ))}
          <path d="M8 46L58 14" {...s} opacity={0.5} />
        </>
      );
      break;
    case "floyd":
      body = (
        <>
          <path d="M4 32H22" {...s} />
          <circle cx={38} cy={28} r={16} {...s} />
          <circle cx={4} cy={32} r={3} {...f} />
          <circle cx={22} cy={30} r={3.4} {...f} />
          <circle cx={50} cy={18} r={3} {...f} opacity={0.6} />
        </>
      );
      break;
    case "kmp":
      body = (
        <>
          {Array.from({ length: 6 }, (_, k) => (
            <rect key={`t${k}`} x={4 + k * 10} y={12} width={8} height={10} rx={2} {...s} opacity={0.5} />
          ))}
          {Array.from({ length: 3 }, (_, k) => (
            <rect key={`p${k}`} x={24 + k * 10} y={30} width={8} height={10} rx={2} {...f} />
          ))}
          <path d="M8 48H22" {...s} />
          <path d="M18 44L22 48L18 52" {...s} />
        </>
      );
      break;
    case "kadane":
      body = (
        <>
          <path d="M4 30H60" {...s} opacity={0.4} />
          {[-6, 8, -10, 14, -4, 10, 6, -12].map((v, k) => (
            <rect key={k} x={6 + k * 7} y={v > 0 ? 30 - v * 1.4 : 30} width={5} height={Math.abs(v) * 1.4} rx={1.5} {...f} opacity={k >= 3 && k <= 6 ? 1 : 0.35} />
          ))}
        </>
      );
      break;
    case "queens":
      body = (
        <>
          {Array.from({ length: 16 }, (_, k) => (
            <rect key={k} x={8 + (k % 4) * 12} y={4 + Math.floor(k / 4) * 12} width={12} height={12} {...f} opacity={(k + Math.floor(k / 4)) % 2 ? 0.12 : 0.04} />
          ))}
          {[1, 3, 0, 2].map((c, r) => (
            <circle key={r} cx={14 + c * 12} cy={10 + r * 12} r={3.6} {...f} />
          ))}
        </>
      );
      break;
    case "merge-sort":
    case "quicksort":
    case "heapsort":
    case "insertion-sort":
    case "bubble-sort":
    case "counting-sort": {
      const h = {
        "merge-sort": [3, 6, 9, 12, 2, 5, 8, 11],
        quicksort: [4, 2, 6, 3, 8, 12, 10, 11],
        heapsort: [12, 9, 11, 5, 7, 8, 3, 2],
        "insertion-sort": [2, 5, 8, 11, 6, 3, 9, 4],
        "bubble-sort": [5, 3, 7, 2, 8, 9, 11, 12],
        "counting-sort": [2, 2, 5, 5, 5, 9, 12, 12],
      }[id];
      body = (
        <>
          {h.map((v, k) => (
            <rect key={k} x={4 + k * 7.2} y={50 - v * 3.6} width={5} height={v * 3.6} rx={1.5} {...f} opacity={id === "quicksort" && k === 4 ? 1 : 0.4 + (v / 12) * 0.6} />
          ))}
          {id === "merge-sort" && <path d="M32 4V52" {...s} opacity={0.5} />}
        </>
      );
      break;
    }
    case "binary-search":
      body = (
        <>
          <path d="M4 40H60" {...s} opacity={0.4} />
          {[4, 18, 32, 46].map((x, k) => (
            <path key={x} d={`M${x} 34V46`} {...s} opacity={k === 2 ? 1 : 0.4} />
          ))}
          <path d="M8 26H56M18 18H46M26 10H38" {...s} />
        </>
      );
      break;
    case "huffman":
      body = (
        <>
          <path d="M32 6L16 24M32 6L48 24M16 24L8 44M16 24L24 44" {...s} />
          <circle cx={32} cy={6} r={3} {...f} />
          <circle cx={16} cy={24} r={3} {...f} />
          <rect x={44} y={22} width={8} height={8} rx={2} {...f} />
          <rect x={4} y={42} width={8} height={8} rx={2} {...f} opacity={0.6} />
          <rect x={20} y={42} width={8} height={8} rx={2} {...f} opacity={0.6} />
        </>
      );
      break;
    case "bellman-ford":
    case "dijkstra":
    case "bfs":
    case "floyd-warshall": {
      const pts: [number, number][] = [
        [8, 28],
        [26, 10],
        [26, 46],
        [44, 20],
        [56, 42],
      ];
      const lit = id === "dijkstra" ? [0, 1, 3, 4] : id === "bfs" ? [0, 1, 2] : id === "bellman-ford" ? [0, 2, 4] : [0, 1, 2, 3, 4];
      body = (
        <>
          <path d="M8 28L26 10L44 20L56 42L26 46L8 28M26 10L26 46M44 20L26 46" {...s} opacity={0.35} />
          {id === "dijkstra" && <path d="M8 28L26 10L44 20L56 42" {...s} />}
          {id === "bellman-ford" && <path d="M8 28L26 46L56 42" {...s} />}
          {pts.map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r={4} {...f} opacity={lit.includes(k) ? 1 : 0.35} />
          ))}
        </>
      );
      break;
    }
    case "kruskal":
    case "prim":
      body = (
        <>
          <path d="M8 40L22 14L40 30L56 10M40 30L54 48M22 14L8 40" {...s} opacity={0.3} />
          <path d={id === "kruskal" ? "M8 40L22 14M40 30L54 48M40 30L56 10" : "M8 40L22 14L40 30L56 10"} {...s} />
          {[
            [8, 40],
            [22, 14],
            [40, 30],
            [56, 10],
            [54, 48],
          ].map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r={3.4} {...f} />
          ))}
        </>
      );
      break;
    case "topo-sort":
      body = (
        <>
          {[6, 22, 38, 54].map((x, k) => (
            <rect key={x} x={x - 4} y={22} width={10} height={10} rx={2} {...f} opacity={0.5 + k * 0.15} />
          ))}
          <path d="M11 20C16 8 26 8 31 20M27 34C32 46 42 46 47 34" {...s} />
        </>
      );
      break;
    case "fibonacci":
      body = (
        <>
          <rect x={6} y={18} width={8} height={8} {...s} />
          <rect x={6} y={26} width={8} height={8} {...s} />
          <rect x={14} y={18} width={16} height={16} {...s} />
          <rect x={6} y={34} width={24} height={16} {...s} opacity={0.6} />
          <rect x={30} y={10} width={28} height={40} {...s} opacity={0.4} />
          <path d="M14 26A8 8 0 0 1 22 18A12 12 0 0 1 30 34A24 24 0 0 1 6 50" {...s} />
        </>
      );
      break;
    case "dfs":
      body = (
        <>
          <path d="M32 6L16 22L10 38L14 50M16 22L26 38M32 6L48 22L54 38" {...s} opacity={0.35} />
          <path d="M32 6L16 22L10 38L14 50" {...s} />
          {[[32, 6], [16, 22], [10, 38], [14, 50]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={3.2} {...f} />
          ))}
          {[[26, 38], [48, 22], [54, 38]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={3} {...s} />
          ))}
        </>
      );
      break;
    case "knapsack":
    case "lcs":
      body = (
        <>
          {Array.from({ length: 20 }, (_, k) => (
            <rect key={k} x={6 + (k % 5) * 11} y={6 + Math.floor(k / 5) * 11} width={9} height={9} rx={2} {...f} opacity={id === "lcs" && k % 5 === Math.floor(k / 5) + 1 ? 0.9 : 0.12 + ((k % 5) + Math.floor(k / 5)) * 0.08} />
          ))}
          {id === "knapsack" && <path d="M6 50H60" {...s} />}
        </>
      );
      break;
    case "trie":
      body = (
        <>
          <path d="M32 6L18 22M32 6L46 22M18 22L10 38M18 22L26 38M46 22L46 38M26 38L26 50" {...s} />
          <circle cx={32} cy={6} r={3} {...f} />
          {[[18, 22], [46, 22], [10, 38], [26, 38], [46, 38], [26, 50]].map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r={3} {...f} opacity={k > 1 ? 1 : 0.6} />
          ))}
        </>
      );
      break;
    case "union-find":
      body = (
        <>
          <path d="M18 14L10 34M18 14L26 34M46 14L46 34M26 34L46 14" {...s} />
          <path d="M26 34L46 14" {...s} strokeDasharray="3 3" opacity={0.6} />
          {[[18, 14], [46, 14]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={4} {...f} />
          ))}
          {[[10, 34], [26, 34], [46, 34]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={3} {...f} opacity={0.55} />
          ))}
        </>
      );
      break;
    case "majority":
      body = (
        <>
          {[0, 1, 0, 2, 0, 0, 1, 0].map((v, k) => (
            <circle key={k} cx={8 + k * 7} cy={22} r={3.2} {...f} opacity={v === 0 ? 1 : 0.3} />
          ))}
          <rect x={22} y={34} width={20} height={14} rx={4} {...s} />
        </>
      );
      break;
  }
  return (
    <svg viewBox="0 0 64 56" className="h-12 w-14" aria-hidden>
      {body}
    </svg>
  );
}
