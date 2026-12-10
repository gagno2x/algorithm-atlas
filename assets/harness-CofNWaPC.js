import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{D as t}from"./index-D8vZTzQ-.js";import{o as n}from"./motion-2RkcJiwJ.js";var r={name:`lightbulb`,size:24,node:[[`path`,{d:`M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,key:`1gvzjb`}],[`path`,{d:`M9 18h6`,key:`x1upvd`}],[`path`,{d:`M10 22h4`,key:`ceow96`}]]};r.node;var i=t(r),a=e(n(),1),o=5e3,s=class{worker=null;ready=null;phase=`idle`;listeners=new Set;nextId=1;pending=new Map;getPhase=()=>this.phase;subscribe=e=>(this.listeners.add(e),()=>this.listeners.delete(e));set(e){this.phase=e,this.listeners.forEach(e=>e())}spawn(){let e=new Worker(new URL(new URL(`py.worker-Cqrw2qzi.js`,import.meta.url).href,``+import.meta.url),{type:`module`});return this.worker=e,this.set(`download`),this.ready=new Promise((t,n)=>{e.onmessage=e=>{let r=e.data;if(r.type===`stage`)this.set(r.stage);else if(r.type===`ready`)this.set(`ready`),t();else if(r.type===`init-error`)this.fail(),n(Error(r.message));else if(r.type===`result`||r.type===`run-error`){let e=this.pending.get(r.id);this.pending.delete(r.id),e?.(r)}},e.onerror=e=>{e.preventDefault(),this.fail(),n(Error(e.message||`worker failed`))}}),this.ready.catch(()=>void 0),e.postMessage({type:`init`}),this.ready}fail(){this.worker?.terminate(),this.worker=null,this.ready=null,this.set(`error`)}ensure(){return this.ready??this.spawn()}warm=()=>{typeof Worker<`u`&&this.ensure().catch(()=>void 0)};run=async(e,t=o)=>{if(typeof Worker>`u`)return{kind:`load-error`,message:`Web Workers are not available`};try{await this.ensure()}catch(e){return{kind:`load-error`,message:String(e)}}let n=this.worker,r=this.nextId++;this.set(`running`);let i=performance.now();return new Promise(a=>{let o=window.setTimeout(()=>{this.pending.delete(r),n.terminate(),this.worker=null,this.ready=null,a({kind:`timeout`,ms:performance.now()-i}),this.warm()},t);this.pending.set(r,e=>{window.clearTimeout(o),this.set(`ready`);let t=performance.now()-i;e.type===`result`?a({kind:`done`,ms:t,...JSON.parse(e.json)}):e.type===`run-error`&&a({kind:`load-error`,message:e.message})}),n.postMessage({type:`run`,id:r,payload:e})})};trace=async(e,t=400,n=6e3)=>{if(typeof Worker>`u`)return{kind:`load-error`,message:`Web Workers are not available`};try{await this.ensure()}catch(e){return{kind:`load-error`,message:String(e)}}let r=this.worker,i=this.nextId++;return this.set(`running`),new Promise(a=>{let o=window.setTimeout(()=>{this.pending.delete(i),r.terminate(),this.worker=null,this.ready=null,a({kind:`timeout`}),this.warm()},n);this.pending.set(i,e=>{window.clearTimeout(o),this.set(`ready`),e.type===`result`?a({kind:`done`,...JSON.parse(e.json)}):e.type===`run-error`&&a({kind:`load-error`,message:e.message})}),r.postMessage({type:`trace`,id:i,code:e,limit:t})})}},c=null;function l(){return c??=new s}var u=(0,a.createContext)(null);function d(){return(0,a.useContext)(u)??l()}function f(e){return(0,a.useSyncExternalStore)(e.subscribe,e.getPhase,e.getPhase)}String.raw`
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
`;function p(e){let t=(e.split(/\r?\n/).map(e=>e.trimEnd()).filter(e=>e.trim()!==``).at(-1)??``).trim(),n=null;for(let t of e.matchAll(/File "main\.py", line (\d+)/g))n=Number(t[1]);let r=/^([A-Za-z_][\w.]*)(?::|$)/.exec(t);return{message:t,line:n,type:r?r[1]:null}}function m(e,t){return`${e}(${t})`}export{f as a,d as i,p as n,i as o,o as r,m as t};