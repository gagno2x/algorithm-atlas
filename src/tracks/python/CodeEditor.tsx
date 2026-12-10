import { useEffect, useMemo, useRef } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { Decoration, EditorView, keymap, type DecorationSet } from "@codemirror/view";
import { Prec, StateEffect, StateField } from "@codemirror/state";
import { syntaxHighlighting } from "@codemirror/language";
import { classHighlighter } from "@lezer/highlight";

/** Highlights one line (the traceback's line) until the user edits the code. */
const setErrorLine = StateEffect.define<number | null>();
const errorLineField = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(deco, tr) {
    let next = tr.docChanged ? Decoration.none : deco;
    for (const e of tr.effects) {
      if (!e.is(setErrorLine)) continue;
      const n = e.value;
      next =
        n == null || n < 1 || n > tr.state.doc.lines
          ? Decoration.none
          : Decoration.set([Decoration.line({ class: "cm-py-errorline" }).range(tr.state.doc.line(n).from)]);
    }
    return next;
  },
  provide: (f) => EditorView.decorations.from(f),
});

const MONO = '"JetBrains Mono", "Cascadia Code", ui-monospace, SFMono-Regular, Consolas, monospace';

/** DESIGN.md palette: Ink ground, Glacier text, Nebula selection, a visible Glacier caret. */
const atlasTheme = EditorView.theme(
  {
    "&": { backgroundColor: "#0F1730", color: "#EEF3FF", fontSize: "14px", height: "100%" },
    ".cm-scroller": { fontFamily: MONO, lineHeight: "1.65" },
    ".cm-content": { caretColor: "#EEF3FF", padding: "14px 0" },
    ".cm-line": { padding: "0 16px 0 8px" },
    ".cm-cursor, .cm-dropCursor": { borderLeft: "2px solid #EEF3FF" },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
      backgroundColor: "rgba(106, 92, 255, 0.45) !important",
    },
    ".cm-selectionMatch": { backgroundColor: "rgba(106, 92, 255, 0.2)" },
    ".cm-gutters": { backgroundColor: "#0F1730", color: "rgba(167, 179, 209, 0.5)", border: "none", paddingLeft: "6px" },
    ".cm-activeLine": { backgroundColor: "rgba(238, 243, 255, 0.035)" },
    ".cm-activeLineGutter": { backgroundColor: "transparent", color: "#EEF3FF" },
    ".cm-matchingBracket, &.cm-focused .cm-matchingBracket": {
      backgroundColor: "rgba(94, 230, 193, 0.16)",
      outline: "1px solid rgba(94, 230, 193, 0.5)",
    },
    ".cm-py-errorline": { backgroundColor: "rgba(242, 78, 110, 0.14)", boxShadow: "inset 3px 0 0 #F24E6E" },
    "&.cm-focused": { outline: "none" },
    ".cm-tooltip": {
      backgroundColor: "rgba(15, 23, 48, 0.96)",
      border: "1px solid rgba(238, 243, 255, 0.14)",
      borderRadius: "12px",
      overflow: "hidden",
    },
    ".cm-tooltip-autocomplete > ul > li[aria-selected]": { backgroundColor: "rgba(106, 92, 255, 0.45)", color: "#EEF3FF" },
    ".cm-panels": { backgroundColor: "#0F1730", color: "#EEF3FF" },
  },
  { dark: true },
);

export interface CodeEditorProps {
  value: string;
  onChange: (v: string) => void;
  onRun: () => void;
  errorLine: number | null;
  label: string;
  describedBy?: string;
}

export default function CodeEditor({ value, onChange, onRun, errorLine, label, describedBy }: CodeEditorProps) {
  const viewRef = useRef<EditorView | null>(null);
  const runRef = useRef(onRun);
  runRef.current = onRun;

  const extensions = useMemo(
    () => [
      python(),
      syntaxHighlighting(classHighlighter),
      errorLineField,
      Prec.highest(keymap.of([{ key: "Mod-Enter", run: () => (runRef.current(), true), preventDefault: true }])),
      EditorView.contentAttributes.of({
        "aria-label": label,
        ...(describedBy ? { "aria-describedby": describedBy } : {}),
      }),
      EditorView.lineWrapping,
    ],
    [label, describedBy],
  );

  useEffect(() => {
    const v = viewRef.current;
    if (!v) return;
    const effects: StateEffect<unknown>[] = [setErrorLine.of(errorLine)];
    if (errorLine && errorLine <= v.state.doc.lines) {
      effects.push(EditorView.scrollIntoView(v.state.doc.line(errorLine).from, { y: "center" }));
    }
    v.dispatch({ effects });
  }, [errorLine]);

  return (
    <CodeMirror
      value={value}
      onChange={onChange}
      theme={atlasTheme}
      extensions={extensions}
      onCreateEditor={(v) => {
        viewRef.current = v;
        if (errorLine) v.dispatch({ effects: setErrorLine.of(errorLine) });
      }}
      basicSetup={{ foldGutter: false, highlightActiveLine: true, searchKeymap: false, syntaxHighlighting: false }}
      indentWithTab
      className="h-full"
      height="100%"
    />
  );
}
