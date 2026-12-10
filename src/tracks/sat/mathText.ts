/** Splits text on $$…$$ (display) and $…$ (inline) maths. */
export function splitMath(s: string): { text: string; math?: "inline" | "display" }[] {
  const out: { text: string; math?: "inline" | "display" }[] = [];
  const re = /\$\$([^$]+)\$\$|\$([^$]+)\$/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index) });
    out.push(m[1] !== undefined ? { text: m[1], math: "display" } : { text: m[2], math: "inline" });
    last = re.lastIndex;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
}
