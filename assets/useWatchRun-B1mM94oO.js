import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{F as t,f as n,k as r,l as i,q as a,t as o}from"./index-BC7MMX7V.js";import{a as s,o as c}from"./motion-2RkcJiwJ.js";import{t as l,u}from"./Player-CmJJjJMm.js";import{n as d}from"./rotate-ccw-CFzo_z5S.js";var f={name:`footprints`,size:24,node:[[`path`,{d:`M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0`,key:`1vh1yy`}],[`path`,{d:`M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0`,key:`daeax6`}],[`path`,{d:`M16 17h4`,key:`1dejxt`}],[`path`,{d:`M4 13h4`,key:`1bwh8b`}]]};f.node;var p=t(f),m={name:`lightbulb`,size:24,node:[[`path`,{d:`M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,key:`1gvzjb`}],[`path`,{d:`M9 18h6`,key:`x1upvd`}],[`path`,{d:`M10 22h4`,key:`ceow96`}]]};m.node;var h=t(m),g=e(c(),1),_=5e3,v=class{worker=null;ready=null;phase=`idle`;listeners=new Set;nextId=1;pending=new Map;getPhase=()=>this.phase;subscribe=e=>(this.listeners.add(e),()=>this.listeners.delete(e));set(e){this.phase=e,this.listeners.forEach(e=>e())}spawn(){let e=new Worker(new URL(new URL(`py.worker-Cqrw2qzi.js`,import.meta.url).href,``+import.meta.url),{type:`module`});return this.worker=e,this.set(`download`),this.ready=new Promise((t,n)=>{e.onmessage=e=>{let r=e.data;if(r.type===`stage`)this.set(r.stage);else if(r.type===`ready`)this.set(`ready`),t();else if(r.type===`init-error`)this.fail(),n(Error(r.message));else if(r.type===`result`||r.type===`run-error`){let e=this.pending.get(r.id);this.pending.delete(r.id),e?.(r)}},e.onerror=e=>{e.preventDefault(),this.fail(),n(Error(e.message||`worker failed`))}}),this.ready.catch(()=>void 0),e.postMessage({type:`init`}),this.ready}fail(){this.worker?.terminate(),this.worker=null,this.ready=null,this.set(`error`)}ensure(){return this.ready??this.spawn()}warm=()=>{typeof Worker<`u`&&this.ensure().catch(()=>void 0)};run=async(e,t=_)=>{if(typeof Worker>`u`)return{kind:`load-error`,message:`Web Workers are not available`};try{await this.ensure()}catch(e){return{kind:`load-error`,message:String(e)}}let n=this.worker,r=this.nextId++;this.set(`running`);let i=performance.now();return new Promise(a=>{let o=window.setTimeout(()=>{this.pending.delete(r),n.terminate(),this.worker=null,this.ready=null,a({kind:`timeout`,ms:performance.now()-i}),this.warm()},t);this.pending.set(r,e=>{window.clearTimeout(o),this.set(`ready`);let t=performance.now()-i;e.type===`result`?a({kind:`done`,ms:t,...JSON.parse(e.json)}):e.type===`run-error`&&a({kind:`load-error`,message:e.message})}),n.postMessage({type:`run`,id:r,payload:e})})};trace=async(e,t=400,n=6e3)=>{if(typeof Worker>`u`)return{kind:`load-error`,message:`Web Workers are not available`};try{await this.ensure()}catch(e){return{kind:`load-error`,message:String(e)}}let r=this.worker,i=this.nextId++;return this.set(`running`),new Promise(a=>{let o=window.setTimeout(()=>{this.pending.delete(i),r.terminate(),this.worker=null,this.ready=null,a({kind:`timeout`}),this.warm()},n);this.pending.set(i,e=>{window.clearTimeout(o),this.set(`ready`),e.type===`result`?a({kind:`done`,...JSON.parse(e.json)}):e.type===`run-error`&&a({kind:`load-error`,message:e.message})}),r.postMessage({type:`trace`,id:i,code:e,limit:t})})}},y=null;function b(){return y??=new v}var x=(0,g.createContext)(null);function S(){return(0,g.useContext)(x)??b()}function C(e){return(0,g.useSyncExternalStore)(e.subscribe,e.getPhase,e.getPhase)}var w=s();function T(e,t,n){let r=(n[e.line-1]??``).trim();if(e.event===`call`){let t=Object.entries(e.vars).map(([e,t])=>`${e}=${t}`).join(`, `);return u(`Call ${e.func}(${t}). A new frame with its own local variables goes on the call stack (depth ${e.depth}).`,`Вызов ${e.func}(${t}). На стек вызовов кладётся новый кадр со своими локальными переменными (глубина ${e.depth}).`,`გამოძახება ${e.func}(${t}). გამოძახებების სტეკზე ახალი ჩარჩო იდება საკუთარი ლოკალური ცვლადებით (სიღრმე ${e.depth}).`)}if(e.event===`return`)return u(`${e.func} returns ${e.value}; its frame is removed from the stack.`,`${e.func} возвращает ${e.value}; её кадр снимается со стека.`,`${e.func} აბრუნებს ${e.value}-ს; მისი ჩარჩო სტეკიდან იხსნება.`);if(e.event===`exception`)return u(`An exception is raised: ${e.value}.`,`Возникает исключение: ${e.value}.`,`წარმოიქმნა გამონაკლისი: ${e.value}.`);let i=t&&t.func===e.func?Object.keys(e.vars).filter(n=>t.vars[n]!==e.vars[n]):[],a=i.length?i.map(t=>`${t} = ${e.vars[t]}`).join(`, `):``;return u(`Line ${e.line} is about to run: \`${r}\`${a?`. The previous line set ${a}.`:`.`}`,`Сейчас выполнится строка ${e.line}: \`${r}\`${a?`. Предыдущая строка установила ${a}.`:`.`}`,`ახლა შესრულდება სტრიქონი ${e.line}: \`${r}\`${a?`. წინა სტრიქონმა დააყენა ${a}.`:`.`}`)}function E({code:e,result:t,autoPlay:n=!1}){let{lang:r}=a(),i=o[r],s=(0,g.useMemo)(()=>e.split(`
`),[e]),c=(0,g.useMemo)(()=>{let e=t.steps.map((e,n)=>({state:{step:e,prev:t.steps[n-1]},say:T(e,t.steps[n-1],s),line:e.line}));return t.error&&e.length&&e.push({state:{step:e[e.length-1].state.step,prev:void 0},say:u(`The program stopped: ${t.error}`,`Программа остановилась: ${t.error}`,`პროგრამა გაჩერდა: ${t.error}`),line:e[e.length-1].line}),e},[t,s]);return c.length===0?(0,w.jsx)(`p`,{className:`t-small text-pom`,children:t.error??i.explorerEmpty}):(0,w.jsx)(l,{label:i.explorerSteps,frames:c,code:e,baseMs:700,autoPlay:n,render:({step:e,prev:t})=>(0,w.jsxs)(`div`,{className:`grid gap-4 sm:grid-cols-2`,children:[(0,w.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,w.jsx)(`p`,{className:`t-small text-mist`,children:i.explorerVars}),(0,w.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[Object.entries(e.vars).length===0&&(0,w.jsx)(`span`,{className:`t-small text-mist/60`,children:`—`}),Object.entries(e.vars).map(([n,r])=>{let i=t&&t.func===e.func&&t.vars[n]!==r;return(0,w.jsxs)(`div`,{className:`code-font flex gap-2 rounded-[9px] border px-2.5 py-1.5 text-[0.82rem] transition-colors duration-200`,style:{borderColor:i?`#F2C14E`:`rgb(238 243 255 / .1)`,background:i?`rgb(242 193 78 / .1)`:`rgb(238 243 255 / .03)`},children:[(0,w.jsx)(`span`,{className:`text-[#C3A6FF]`,children:n}),(0,w.jsx)(`span`,{className:`text-mist`,children:`=`}),(0,w.jsx)(`span`,{className:`break-all text-glacier`,children:r})]},n)})]})]}),(0,w.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`p`,{className:`t-small mb-1.5 text-mist`,children:r===`ru`?`Стек вызовов`:r===`ka`?`გამოძახებების სტეკი`:`Call stack`}),(0,w.jsx)(`div`,{className:`flex flex-col-reverse gap-1`,children:e.stack.map((e,t)=>(0,w.jsx)(`span`,{className:`code-font rounded-[8px] border border-[#4F9DFF]/35 bg-[#4F9DFF]/10 px-2 py-1 text-[0.78rem] text-glacier`,style:{marginLeft:t*10},children:e},t))})]}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`p`,{className:`t-small mb-1.5 text-mist`,children:i.explorerOutput}),(0,w.jsx)(`pre`,{className:`code-font min-h-10 overflow-x-auto rounded-[10px] bg-ink/60 px-3 py-2 text-[0.8rem] whitespace-pre-wrap text-[#5EE6C1]`,children:e.out||` `})]})]})]})})}function D({code:e}){let{lang:t}=a(),r=o[t],s=S(),c=C(s),[l]=(0,g.useState)(e),[u,f]=(0,g.useState)(null),[p,m]=(0,g.useState)(null),h=c===`download`||c===`boot`||c===`running`;return(0,g.useEffect)(()=>f(null),[e]),u?(0,w.jsx)(E,{code:l,result:u}):(0,w.jsxs)(`div`,{className:`viz glass-stack flex flex-col gap-4 rounded-[26px] p-4 sm:p-6`,children:[(0,w.jsx)(`pre`,{className:`code-font viz-code overflow-x-auto rounded-[14px] px-4 py-3 text-[0.82rem] leading-[1.65]`,children:l}),(0,w.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,w.jsxs)(i,{variant:`run`,onClick:async()=>{m(null);let e=await s.trace?.(l);if(!e)return m(`tracing unavailable`);e.kind===`done`?f(e):m(e.kind===`timeout`?`timeout`:e.message)},loading:h,disabled:h,children:[(0,w.jsx)(n,{children:(0,w.jsx)(d,{size:16,strokeWidth:2.4})}),t===`ru`?`Выполнить по шагам`:t===`ka`?`ნაბიჯ-ნაბიჯ შესრულება`:`Run it step by step`]}),h&&(0,w.jsx)(`span`,{className:`t-small text-mist`,children:c===`running`?r.running:r.loadingPython}),p&&(0,w.jsx)(`span`,{className:`t-small text-pom`,children:p})]})]})}String.raw`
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
`;function O(e){let t=(e.split(/\r?\n/).map(e=>e.trimEnd()).filter(e=>e.trim()!==``).at(-1)??``).trim(),n=null;for(let t of e.matchAll(/File "main\.py", line (\d+)/g))n=Number(t[1]);let r=/^([A-Za-z_][\w.]*)(?::|$)/.exec(t);return{message:t,line:n,type:r?r[1]:null}}function k(e,t){return`${e}(${t})`}var A={en:{watch:`Show it step by step`,close:`Hide the steps`,tracing:`Tracing your code…`,on:e=>`Your code, run on ${e}. The highlighted line is the one about to run; changed variables light up.`,cut:`Only the first 400 steps are shown.`,fail:`Could not trace this code.`},ru:{watch:`Показать по шагам`,close:`Скрыть шаги`,tracing:`Прослеживаю ваш код…`,on:e=>`Ваш код, запущенный на ${e}. Подсвечена строка, которая сейчас выполнится; изменившиеся переменные загораются.`,cut:`Показаны только первые 400 шагов.`,fail:`Не удалось проследить этот код.`},ka:{watch:`ნაბიჯ-ნაბიჯ ჩვენება`,close:`ნაბიჯების დამალვა`,tracing:`თქვენი კოდის თვალყურის დევნება…`,on:e=>`თქვენი კოდი, გაშვებული ${e}-ზე. მონიშნულია სტრიქონი, რომელიც ახლა შესრულდება; შეცვლილი ცვლადები ნათდება.`,cut:`ნაჩვენებია მხოლოდ პირველი 400 ნაბიჯი.`,fail:`ამ კოდის თვალყურის დევნება ვერ მოხერხდა.`}};function j({runner:e,code:t,fn:n,args:a,lang:o}){let s=A[o],[c,l]=(0,g.useState)(null),[u,d]=(0,g.useState)(!1),[f,m]=(0,g.useState)(null),h=a===void 0?null:k(n,a),_=async()=>{if(!e.trace)return m(s.fail);d(!0),m(null);let n=h?`${t.replace(/\s+$/,``)}\n\nprint(${h})`:t,r=await e.trace(n);d(!1),r.kind===`done`?l({code:n,result:r}):m(r.kind===`timeout`?s.fail:r.message)};return{button:c?(0,w.jsxs)(i,{variant:`ghost`,onClick:()=>l(null),children:[(0,w.jsx)(r,{size:17,"aria-hidden":!0}),` `,s.close]}):(0,w.jsxs)(i,{variant:`ghost`,onClick:()=>void _(),loading:u,disabled:u,onPointerEnter:()=>e.warm(),children:[(0,w.jsx)(p,{size:17,"aria-hidden":!0}),` `,s.watch]}),panel:c?(0,w.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[h&&(0,w.jsx)(`p`,{className:`t-small text-mist`,children:s.on(h)}),c.result.truncated&&(0,w.jsx)(`p`,{className:`t-small text-mist`,children:s.cut}),(0,w.jsx)(E,{code:c.code,result:c.result,autoPlay:!0})]}):u?(0,w.jsx)(`p`,{className:`t-small text-mist`,children:s.tracing}):f?(0,w.jsx)(`p`,{className:`t-small text-pom`,children:f}):null}}export{E as a,C as c,D as i,h as l,k as n,_ as o,O as r,S as s,j as t};