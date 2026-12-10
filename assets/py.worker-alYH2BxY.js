(function(){let e=String.raw`
import ast as _ast, contextlib as _ctx, copy as _copy, io as _io, json as _json, math as _math, tokenize as _tok, traceback as _tb

_LIMIT = 20000

def _atlas_clip(s):
    return s if len(s) <= _LIMIT else s[:_LIMIT] + "\n..."

_SRC = []

def _atlas_fmt(e):
    lines = []
    frames = [f for f in _tb.extract_tb(e.__traceback__) if f.filename == "main.py"]
    if frames:
        lines.append("Traceback (most recent call last):")
        for f in frames:
            lines.append('  File "main.py", line %d, in %s' % (f.lineno, f.name))
            if f.lineno and 0 < f.lineno <= len(_SRC) and _SRC[f.lineno - 1].strip():
                lines.append("    " + _SRC[f.lineno - 1].strip())
    lines.extend(x.rstrip("\n") for x in _tb.format_exception_only(type(e), e))
    return _atlas_clip("\n".join(lines))

def _atlas_norm(x, mode):
    if isinstance(x, tuple):
        x = list(x)
    if isinstance(x, list):
        x = [_atlas_norm(v, "exact") for v in x]
        if mode == "groups" and all(isinstance(g, list) for g in x):
            x = sorted((sorted(g, key=repr) for g in x), key=repr)
    elif isinstance(x, dict):
        x = {k: _atlas_norm(v, "exact") for k, v in x.items()}
    return x

def _atlas_eq(a, b):
    if isinstance(b, bool) or isinstance(a, bool):
        return type(a) is type(b) and a == b
    if isinstance(b, float) or isinstance(a, float):
        try:
            return _math.isclose(a, b, rel_tol=1e-9, abs_tol=1e-9)
        except TypeError:
            return False
    if isinstance(b, list):
        return isinstance(a, list) and len(a) == len(b) and all(_atlas_eq(x, y) for x, y in zip(a, b))
    if isinstance(b, dict):
        return isinstance(a, dict) and a.keys() == b.keys() and all(_atlas_eq(a[k], b[k]) for k in b)
    try:
        return bool(a == b)
    except Exception:
        return False

def _atlas_args(s):
    s = s.strip()
    return () if not s else _ast.literal_eval("(" + s + ",)")

def __atlas_run(payload_json):
    p = _json.loads(payload_json)
    code, fn, mode = p["code"], p["fn"], p.get("compare") or "exact"
    _SRC[:] = code.split("\n")
    out, err = _io.StringIO(), _io.StringIO()
    res = {"stdout": "", "stderr": "", "tests": [], "error": None, "forbidden": None, "missing": None}
    forbid = set(p.get("forbid") or [])
    if forbid:
        try:
            for t in _tok.generate_tokens(_io.StringIO(code).readline):
                if t.type == _tok.NAME and t.string in forbid:
                    res["forbidden"] = {"name": t.string, "line": t.start[0]}
                    break
        except Exception:
            pass
    ns = {"__name__": "__main__"}
    with _ctx.redirect_stdout(out), _ctx.redirect_stderr(err):
        try:
            exec(compile(code, "main.py", "exec"), ns)
        except BaseException as e:
            res["error"] = _atlas_fmt(e)
        if res["error"] is None and res["forbidden"] is None:
            f = ns.get(fn)
            if not callable(f):
                res["missing"] = fn
            else:
                for t in p["tests"]:
                    row = {"args": t["args"], "expected": t["expected"], "pass": False, "actual": None, "error": None}
                    try:
                        args = _atlas_args(t["args"])
                        expected = _ast.literal_eval(t["expected"])
                        actual = f(*_copy.deepcopy(args))
                        row["actual"] = _atlas_clip(repr(actual))
                        row["pass"] = _atlas_eq(_atlas_norm(actual, mode), _atlas_norm(expected, mode))
                    except BaseException as e:
                        row["error"] = _atlas_fmt(e)
                    res["tests"].append(row)
    res["stdout"] = _atlas_clip(out.getvalue())
    res["stderr"] = _atlas_clip(err.getvalue())
    return _json.dumps(res)
`,t=String.raw`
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
`,n=self,r=e=>n.postMessage(e),i=null;async function a(){r({type:`stage`,stage:`download`});let n=await import(
/* @vite-ignore */
`https://cdn.jsdelivr.net/pyodide/v0.28.3/full/pyodide.mjs`);r({type:`stage`,stage:`boot`});let i=await n.loadPyodide();return i.runPython(e),i.runPython(t),i}function o(){return i||(i=a(),i.catch(()=>{i=null})),i}n.onmessage=async e=>{let t=e.data;if(t.type===`init`)try{await o(),r({type:`ready`})}catch(e){r({type:`init-error`,message:String(e)})}else if(t.type===`trace`)try{let e=(await o()).globals.get(`__atlas_trace`),n=e(t.code,t.limit);e.destroy?.(),r({type:`result`,id:t.id,json:n})}catch(e){r({type:`run-error`,id:t.id,message:String(e)})}else if(t.type===`run`)try{let e=(await o()).globals.get(`__atlas_run`),n=e(JSON.stringify(t.payload));e.destroy?.(),r({type:`result`,id:t.id,json:n})}catch(e){r({type:`run-error`,id:t.id,message:String(e)})}}})();