/**
 * A small drawing of what each project is about: bars for data, a graph for routes, a tree for
 * parsers, a table for databases. Shapes are seeded by the project id, so a cover never changes
 * between visits but no two projects look identical.
 */
type Motif = "bars" | "graph" | "text" | "table" | "tree" | "lock" | "cards" | "api" | "stars" | "commits";

const MOTIF: Record<string, Motif> = {
  "study-planner": "cards",
  "url-shortener": "api",
  "task-api": "api",
  "search-engine": "text",
  "pathfinding-visualizer": "graph",
  "db-app": "table",
  recommender: "stars",
  "auth-system": "lock",
  "sorting-visualizer": "bars",
  "fastapi-api": "api",
  "social-network": "graph",
  "expense-analyzer": "bars",
  "password-checker": "lock",
  "quiz-engine": "cards",
  "text-analyzer": "text",
  "inventory-tracker": "table",
  "log-analyzer": "text",
  "task-scheduler": "graph",
  "route-planner": "graph",
  "expression-calculator": "tree",
  "mini-vcs": "commits",
};

function seeded(id: string) {
  let h = 2166136261;
  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const ACC = "var(--accent, #4F9DFF)";
const INK = "rgb(238 243 255 / 0.55)";
const DIM = "rgb(238 243 255 / 0.16)";

function Art({ motif, r }: { motif: Motif; r: () => number }) {
  switch (motif) {
    case "bars": {
      const hs = Array.from({ length: 9 }, () => 14 + r() * 46);
      return (
        <g>
          {hs.map((h, i) => (
            <rect key={i} x={22 + i * 19} y={72 - h} width={12} height={h} rx={3} fill={i === 5 ? ACC : DIM} stroke={i === 5 ? ACC : INK} strokeOpacity={0.5} />
          ))}
          <line x1={16} y1={73} x2={200} y2={73} stroke={INK} strokeOpacity={0.4} />
        </g>
      );
    }
    case "graph": {
      const pts = Array.from({ length: 7 }, (_, i) => [24 + (i % 4) * 54 + r() * 18, 18 + Math.floor(i / 4) * 40 + r() * 16] as [number, number]);
      const edges: [number, number][] = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [1, 5], [2, 6]];
      const path = new Set(["0-1", "1-5", "5-6"]);
      return (
        <g>
          {edges.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={path.has(`${a}-${b}`) ? ACC : INK} strokeOpacity={path.has(`${a}-${b}`) ? 0.95 : 0.35} strokeWidth={path.has(`${a}-${b}`) ? 2.5 : 1.2} />
          ))}
          {pts.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 0 || i === 6 ? 6 : 4.5} fill={i === 0 || i === 6 ? ACC : "rgb(15 23 48)"} stroke={i === 0 || i === 6 ? ACC : INK} strokeWidth={1.4} />
          ))}
        </g>
      );
    }
    case "text":
      return (
        <g>
          {Array.from({ length: 6 }, (_, i) => {
            const w = 60 + r() * 110;
            const hit = i === 2;
            return (
              <g key={i}>
                <rect x={22} y={12 + i * 10.5} width={w} height={4.5} rx={2.25} fill={DIM} />
                {hit && <rect x={22 + w * 0.3} y={10.5 + i * 10.5} width={34} height={7.5} rx={3} fill={ACC} fillOpacity={0.45} stroke={ACC} />}
              </g>
            );
          })}
        </g>
      );
    case "table":
      return (
        <g>
          {Array.from({ length: 5 }, (_, row) =>
            Array.from({ length: 4 }, (_, col) => (
              <rect key={`${row}-${col}`} x={24 + col * 44} y={10 + row * 13} width={40} height={10} rx={2.5} fill={row === 0 ? ACC : row === 3 ? "rgb(255 178 63 / 0.35)" : DIM} fillOpacity={row === 0 ? 0.55 : 1} />
            )),
          )}
        </g>
      );
    case "tree": {
      const nodes: [number, number, string][] = [[110, 14, "*"], [70, 40, "2"], [150, 40, "^"], [128, 66, "+"], [172, 66, "2"]];
      const links: [number, number][] = [[0, 1], [0, 2], [2, 3], [2, 4]];
      return (
        <g>
          {links.map(([a, b]) => (
            <line key={`${a}${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={INK} strokeOpacity={0.45} />
          ))}
          {nodes.map(([x, y, t], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={9} fill={i === 0 ? ACC : "rgb(15 23 48)"} fillOpacity={i === 0 ? 0.5 : 1} stroke={i === 0 ? ACC : INK} />
              <text x={x} y={y + 3.5} textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#EEF3FF">
                {t}
              </text>
            </g>
          ))}
        </g>
      );
    }
    case "lock":
      return (
        <g>
          <path d="M96 38 v-10 a14 14 0 0 1 28 0 v10" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <rect x={88} y={38} width={44} height={32} rx={7} fill={ACC} fillOpacity={0.4} stroke={ACC} />
          <circle cx={110} cy={52} r={3.5} fill="#EEF3FF" />
          {Array.from({ length: 4 }, (_, i) => (
            <rect key={i} x={146 + i * 13} y={48} width={9} height={9} rx={2} fill={i < 1 + Math.floor(r() * 3) ? "#5EE6C1" : DIM} />
          ))}
        </g>
      );
    case "cards":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={60 + i * 16} y={14 + i * 8} width={84} height={52} rx={8} fill={i === 2 ? "rgb(15 23 48)" : DIM} stroke={i === 2 ? ACC : INK} strokeOpacity={i === 2 ? 0.9 : 0.3} transform={`rotate(${(i - 1) * 5} ${102 + i * 16} ${40 + i * 8})`} />
          ))}
          <rect x={100} y={44} width={44} height={4} rx={2} fill={INK} />
          <rect x={100} y={54} width={30} height={4} rx={2} fill={ACC} />
        </g>
      );
    case "api":
      return (
        <g>
          <rect x={24} y={24} width={54} height={34} rx={7} fill={DIM} stroke={INK} strokeOpacity={0.4} />
          <rect x={142} y={24} width={54} height={34} rx={7} fill={ACC} fillOpacity={0.3} stroke={ACC} />
          <path d="M82 34 H136 M136 34 l-6 -4 M136 34 l-6 4" stroke={ACC} strokeWidth={1.6} fill="none" />
          <path d="M138 50 H84 M84 50 l6 -4 M84 50 l6 4" stroke={INK} strokeOpacity={0.6} strokeWidth={1.6} fill="none" />
          <text x={51} y={45} textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#EEF3FF">GET</text>
          <text x={169} y={45} textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#EEF3FF">200</text>
        </g>
      );
    case "stars":
      return (
        <g>
          {Array.from({ length: 4 }, (_, row) => (
            <g key={row}>
              <rect x={22} y={12 + row * 16} width={70} height={9} rx={3} fill={DIM} />
              {Array.from({ length: 5 }, (_, s) => (
                <circle key={s} cx={110 + s * 15} cy={16.5 + row * 16} r={4.5} fill={s < 2 + Math.floor(r() * 4) ? ACC : DIM} />
              ))}
            </g>
          ))}
        </g>
      );
    case "commits":
      return (
        <g>
          <line x1={24} y1={42} x2={196} y2={42} stroke={INK} strokeOpacity={0.4} strokeWidth={2} />
          <path d="M90 42 C 110 42, 110 18, 130 18 H 170" stroke={ACC} strokeOpacity={0.7} strokeWidth={2} fill="none" />
          {[34, 62, 90, 118, 146, 174].map((x, i) => (
            <circle key={x} cx={x} cy={42} r={6} fill={i === 5 ? ACC : "rgb(15 23 48)"} stroke={i === 5 ? ACC : INK} strokeWidth={1.5} />
          ))}
          {[136, 166].map((x) => (
            <circle key={x} cx={x} cy={18} r={5} fill="rgb(15 23 48)" stroke={ACC} strokeWidth={1.5} />
          ))}
        </g>
      );
  }
}

export function ProjectCover({ id, className }: { id: string; className?: string }) {
  const motif = MOTIF[id] ?? "graph";
  return (
    <div className={`card-cover ${className ?? ""}`} aria-hidden>
      <svg viewBox="0 0 220 86" className="block h-auto w-full">
        <Art motif={motif} r={seeded(id)} />
      </svg>
    </div>
  );
}
