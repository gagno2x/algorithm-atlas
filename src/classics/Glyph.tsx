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
