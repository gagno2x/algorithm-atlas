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
`,t=self,n=e=>t.postMessage(e),r=null;async function i(){n({type:`stage`,stage:`download`});let t=await import(
/* @vite-ignore */
`https://cdn.jsdelivr.net/pyodide/v0.28.3/full/pyodide.mjs`);n({type:`stage`,stage:`boot`});let r=await t.loadPyodide();return r.runPython(e),r}function a(){return r||(r=i(),r.catch(()=>{r=null})),r}t.onmessage=async e=>{let t=e.data;if(t.type===`init`)try{await a(),n({type:`ready`})}catch(e){n({type:`init-error`,message:String(e)})}else if(t.type===`run`)try{let e=(await a()).globals.get(`__atlas_run`),r=e(JSON.stringify(t.payload));e.destroy?.(),n({type:`result`,id:t.id,json:r})}catch(e){n({type:`run-error`,id:t.id,message:String(e)})}}})();