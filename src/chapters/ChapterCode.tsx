import type { ChapterId } from "../i18n/strings";
import { CodeBlock } from "../ui/CodeBlock";
import { PYTHON_CODE } from "./pythonCode";

/** Loaded on demand when a reader opens "Show the code": keeps the Python parser and sources out of the first load. */
export default function ChapterCode({ id, label, copyLabel, copiedLabel }: { id: ChapterId; label: string; copyLabel: string; copiedLabel: string }) {
  const py = PYTHON_CODE[id];
  return (
    <CodeBlock
      code={py.code}
      label={label}
      copyLabel={copyLabel}
      copiedLabel={copiedLabel}
      footer={<span className="t-small text-mist">{py.complexity}</span>}
    />
  );
}
