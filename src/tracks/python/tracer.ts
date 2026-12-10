/**
 * Line-by-line Python tracer for the code explorer and the "watch it run" lesson widgets.
 * Runs inside Pyodide (same worker as the test harness). No runtime imports: the worker loads this file.
 */

export interface TraceStep {
  line: number;
  /** "line" before a line runs, "call" on entering a function, "return" with its value, "exception" when one is raised. */
  event: "line" | "call" | "return" | "exception";
  func: string;
  depth: number;
  /** Call stack, outermost first, as "name:line". */
  stack: string[];
  /** Locals of the current frame (repr, clipped). Module level shows globals defined by the user. */
  vars: Record<string, string>;
  /** stdout so far. */
  out: string;
  value?: string;
  /** Structured copies of the same variables, for drawing them (lists, grids, dicts…). Absent in old traces. */
  data?: Record<string, Enc>;
}

/** A value as the tracer saw it. `r` is always the clipped repr. */
export type Enc =
  | { k: "num"; r: string; n: number | null }
  | { k: "atom"; r: string }
  | { k: "str"; r: string; s: string | null }
  | { k: "list" | "tuple" | "deque"; r: string; items: Enc[] }
  | { k: "dict"; r: string; items: [string, Enc][] }
  | { k: "set"; r: string; items: string[] }
  | { k: "other"; r: string };

export interface TraceStructure {
  functions: { name: string; args: string[]; line: number; end: number; calls: string[]; recursive: boolean }[];
  classes: { name: string; bases: string[]; line: number; methods: string[] }[];
  loops: { kind: "for" | "while"; line: number }[];
  imports: string[];
}

export interface TraceResult {
  steps: TraceStep[];
  structure: TraceStructure | null;
  error: string | null;
  truncated: boolean;
}

export const TRACER_PY = String.raw`
import ast as _tast, io as _tio, json as _tjson, sys as _tsys, contextlib as _tctx, traceback as _ttb, math as _tmath, collections as _tcol

class _AtlasStop(Exception):
    pass

def _atlas_short(v):
    try:
        r = repr(v)
    except Exception:
        r = "<?>"
    return r if len(r) <= 80 else r[:77] + "..."

def _atlas_enc(v, d=0):
    t = type(v)
    r = _atlas_short(v)
    if v is None or t is bool:
        return {"k": "atom", "r": r}
    if t is int or t is float:
        ok = (t is int and abs(v) < 2 ** 53) or (t is float and _tmath.isfinite(v))
        return {"k": "num", "r": r, "n": v if ok else None}
    if t is str:
        return {"k": "str", "r": r, "s": v if len(v) <= 40 else None}
    if t is list or t is tuple or t is _tcol.deque:
        if len(v) > 40 or d >= 2:
            return {"k": "other", "r": r}
        kind = "list" if t is list else ("tuple" if t is tuple else "deque")
        return {"k": kind, "r": r, "items": [_atlas_enc(x, d + 1) for x in v]}
    if t is dict:
        if len(v) > 24 or d >= 2:
            return {"k": "other", "r": r}
        return {"k": "dict", "r": r, "items": [[_atlas_short(a), _atlas_enc(b, d + 1)] for a, b in v.items()]}
    if t is set or t is frozenset:
        if len(v) > 30:
            return {"k": "other", "r": r}
        try:
            items = sorted(v)
        except Exception:
            items = list(v)
        return {"k": "set", "r": r, "items": [_atlas_short(x) for x in items]}
    return {"k": "other", "r": r}

def _atlas_structure(tree):
    funcs, classes, loops, imports = [], [], [], []
    names = {n.name for n in _tast.walk(tree) if isinstance(n, (_tast.FunctionDef, _tast.AsyncFunctionDef))}
    for n in _tast.walk(tree):
        if isinstance(n, (_tast.FunctionDef, _tast.AsyncFunctionDef)):
            calls = []
            for c in _tast.walk(n):
                if isinstance(c, _tast.Call):
                    f = c.func
                    nm = f.id if isinstance(f, _tast.Name) else (f.attr if isinstance(f, _tast.Attribute) else None)
                    if nm and nm not in calls:
                        calls.append(nm)
            funcs.append({"name": n.name, "args": [a.arg for a in n.args.args], "line": n.lineno,
                          "end": getattr(n, "end_lineno", n.lineno), "calls": calls, "recursive": n.name in calls})
        elif isinstance(n, _tast.ClassDef):
            classes.append({"name": n.name, "bases": [_tast.unparse(b) for b in n.bases], "line": n.lineno,
                            "methods": [m.name for m in n.body if isinstance(m, (_tast.FunctionDef, _tast.AsyncFunctionDef))]})
        elif isinstance(n, (_tast.For, _tast.While)):
            loops.append({"kind": "for" if isinstance(n, _tast.For) else "while", "line": n.lineno})
        elif isinstance(n, (_tast.Import, _tast.ImportFrom)):
            imports.extend(a.name for a in n.names)
    funcs.sort(key=lambda f: f["line"]); classes.sort(key=lambda c: c["line"]); loops.sort(key=lambda l: l["line"])
    return {"functions": funcs, "classes": classes, "loops": loops, "imports": imports}

def __atlas_trace(code, limit=400):
    res = {"steps": [], "structure": None, "error": None, "truncated": False}
    try:
        tree = _tast.parse(code, "main.py")
        res["structure"] = _atlas_structure(tree)
    except SyntaxError as e:
        res["error"] = "SyntaxError: %s (line %s)" % (e.msg, e.lineno)
        return _tjson.dumps(res)
    out = _tio.StringIO()
    ns = {"__name__": "__main__"}
    base = set(ns.keys()) | {"__builtins__"}
    steps = res["steps"]

    def snapshot(frame):
        if frame.f_code.co_name == "<module>":
            items = {k: v for k, v in frame.f_globals.items() if k not in base and not k.startswith("__")}
        else:
            items = dict(frame.f_locals)
        vars_ = {}
        data = {}
        for k, v in items.items():
            if callable(v) and not isinstance(v, type) and getattr(v, "__module__", None) not in (None, "__main__"):
                continue
            if isinstance(v, type(_tsys)):
                vars_[k] = "<module %s>" % v.__name__
            elif callable(v) and hasattr(v, "__code__"):
                vars_[k] = "<function %s>" % v.__name__
            elif isinstance(v, type):
                vars_[k] = "<class %s>" % v.__name__
            else:
                vars_[k] = _atlas_short(v)
                data[k] = _atlas_enc(v)
        return vars_, data

    def stack_of(frame):
        st = []
        f = frame
        while f is not None:
            if f.f_code.co_filename == "main.py":
                st.append("%s:%d" % ("module" if f.f_code.co_name == "<module>" else f.f_code.co_name, f.f_lineno))
            f = f.f_back
        return list(reversed(st))

    def record(frame, event, value=None):
        if len(steps) >= limit:
            res["truncated"] = True
            raise _AtlasStop()
        st = stack_of(frame)
        step = {"line": frame.f_lineno, "event": event,
                "func": "module" if frame.f_code.co_name == "<module>" else frame.f_code.co_name,
                "depth": len(st) - 1, "stack": st, "out": out.getvalue()[-2000:]}
        step["vars"], step["data"] = snapshot(frame)
        if value is not None:
            step["value"] = value
        steps.append(step)

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != "main.py":
            return None
        if event == "call":
            if frame.f_code.co_name != "<module>":
                record(frame, "call")
            return tracer
        if event == "line":
            record(frame, "line")
        elif event == "return":
            if frame.f_code.co_name != "<module>":
                record(frame, "return", _atlas_short(arg))
        elif event == "exception":
            record(frame, "exception", "%s: %s" % (arg[0].__name__, arg[1]))
        return tracer

    with _tctx.redirect_stdout(out):
        _tsys.settrace(tracer)
        try:
            exec(compile(code, "main.py", "exec"), ns)
        except _AtlasStop:
            pass
        except BaseException as e:
            frames = [f for f in _ttb.extract_tb(e.__traceback__) if f.filename == "main.py"]
            where = (" (line %d)" % frames[-1].lineno) if frames else ""
            res["error"] = "%s: %s%s" % (type(e).__name__, e, where)
        finally:
            _tsys.settrace(None)
    if steps:
        steps[-1]["out"] = out.getvalue()[-2000:]
    return _tjson.dumps(res)
`;
