import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useI18n } from "../../../i18n/I18n";

const TXT = {
  en: { label: "Eight bits: one byte", hint: "Click a bit to switch it.", dec: "Decimal", hex: "Hex", chr: "Character", sum: "Sum of switched-on places", none: "no bits on", clear: "All off", max: "All on", printable: "not a printable letter" },
  ru: { label: "Восемь битов — один байт", hint: "Нажмите на бит, чтобы переключить его.", dec: "Десятичное", hex: "Hex", chr: "Символ", sum: "Сумма включённых разрядов", none: "все биты выключены", clear: "Всё выкл.", max: "Всё вкл.", printable: "не печатный символ" },
  ka: { label: "რვა ბიტი — ერთი ბაიტი", hint: "ბიტის გადასართავად დააჭირეთ მას.", dec: "ათობითი", hex: "Hex", chr: "სიმბოლო", sum: "ჩართული თანრიგების ჯამი", none: "ყველა ბიტი გამორთულია", clear: "ყველა გამორთ.", max: "ყველა ჩართ.", printable: "არ არის დასაბეჭდი სიმბოლო" },
};

/** A real byte: toggling bits changes the value, and every number shown is computed from the bits. */
export function BitsViz() {
  const { lang } = useI18n();
  const t = TXT[lang];
  const reduce = useReducedMotion();
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 0, 0, 0, 1]); // 65 = 'A'
  const value = bits.reduce((acc, b) => acc * 2 + b, 0);
  const on = bits.map((b, i) => (b ? 2 ** (7 - i) : 0)).filter(Boolean);
  const printable = value >= 32 && value < 127;
  return (
    <figure className="viz glass-stack flex flex-col gap-5 rounded-[26px] p-4 sm:p-6" aria-label={t.label}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="t-small text-mist">{t.hint}</p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-ghost" onClick={() => setBits(Array(8).fill(0))}>
            {t.clear}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setBits(Array(8).fill(1))}>
            {t.max}
          </button>
        </div>
      </div>
      <div className="viz-stage grid grid-cols-8 gap-1.5 rounded-[18px] p-3 sm:gap-3 sm:p-5" style={{ perspective: 600 }}>
        {bits.map((b, i) => {
          const weight = 2 ** (7 - i);
          return (
            <div key={i} className="flex flex-col items-center gap-2">
              <span className="code-font text-[0.7rem] text-mist sm:text-[0.8rem]">{weight}</span>
              <motion.button
                type="button"
                aria-pressed={b === 1}
                aria-label={`bit ${7 - i} (${weight})`}
                onClick={() => setBits((x) => x.map((v, k) => (k === i ? 1 - v : v)))}
                className="code-font grid aspect-[3/4] w-full place-items-center rounded-[12px] border text-[1.1rem] font-bold sm:text-[1.5rem]"
                animate={{
                  rotateX: reduce ? 0 : b ? 0 : 180,
                  backgroundColor: b ? "rgba(159,180,255,0.22)" : "rgba(15,23,48,0.6)",
                  borderColor: b ? "rgba(159,180,255,0.75)" : "rgba(238,243,255,0.12)",
                  color: b ? "#EEF3FF" : "#6B7699",
                  boxShadow: b ? "0 10px 24px -12px rgba(159,180,255,0.8), inset 0 1px 0 rgba(255,255,255,0.2)" : "inset 0 1px 0 rgba(255,255,255,0.04)",
                }}
                transition={{ duration: reduce ? 0 : 0.35 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <span style={{ transform: b || reduce ? undefined : "rotateX(180deg)" }}>{b}</span>
              </motion.button>
            </div>
          );
        })}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          [t.dec, String(value)],
          [t.hex, "0x" + value.toString(16).toUpperCase().padStart(2, "0")],
          [t.chr, printable ? `'${String.fromCharCode(value)}'` : "—"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[14px] border border-glacier/10 bg-ink/40 px-4 py-3">
            <p className="t-small text-mist">{k}</p>
            <p className="code-font text-[1.4rem] text-glacier">{v}</p>
          </div>
        ))}
      </div>
      <figcaption className="t-body rounded-[14px] border border-glacier/10 bg-ink/40 px-4 py-3 text-glacier" aria-live="polite">
        {t.sum}: <span className="code-font text-[#FFD27A]">{on.length ? `${on.join(" + ")} = ${value}` : `${t.none} = 0`}</span>
        {!printable && <span className="t-small ml-2 text-mist">({t.printable})</span>}
      </figcaption>
    </figure>
  );
}
