import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{E as t,K as n,P as r,T as i,_ as a,f as o,k as s,l as c,n as l,t as u}from"./index-CENX7FxW.js";import{a as d,i as f,o as p,t as m}from"./motion-2RkcJiwJ.js";import{n as h}from"./rotate-ccw-BRkhIF4U.js";import{n as g,t as _}from"./StepBar-DzLVWW1U.js";var v={name:`footprints`,size:24,node:[[`path`,{d:`M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0`,key:`1vh1yy`}],[`path`,{d:`M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0`,key:`daeax6`}],[`path`,{d:`M16 17h4`,key:`1dejxt`}],[`path`,{d:`M4 13h4`,key:`1bwh8b`}]]};v.node;var y=r(v),b={name:`lightbulb`,size:24,node:[[`path`,{d:`M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,key:`1gvzjb`}],[`path`,{d:`M9 18h6`,key:`x1upvd`}],[`path`,{d:`M10 22h4`,key:`ceow96`}]]};b.node;var x=r(b),S=e(p(),1),C=(e,t,n)=>({en:e,ru:t,ka:n}),w={active:`var(--accent)`,compare:`#FFB23F`,swap:`#F24E6E`,done:`#5EE6C1`,found:`#5EE6C1`,muted:`rgb(167 179 209 / .28)`,pivot:`#C3A6FF`,path:`#5EE6C1`,frontier:`#4F9DFF`},T={active:C(`current`,`текущий`,`მიმდინარე`),compare:C(`compared`,`сравнивается`,`შედარება`),swap:C(`swapped / written`,`обмен / запись`,`გაცვლა / ჩაწერა`),done:C(`in final place`,`на своём месте`,`საბოლოო ადგილზე`),found:C(`found`,`найдено`,`ნაპოვნია`),muted:C(`out of range`,`вне диапазона`,`დიაპაზონს გარეთ`),pivot:C(`pivot`,`опорный`,`საყრდენი`),path:C(`on the path`,`на пути`,`გზაზე`),frontier:C(`waiting (frontier)`,`в очереди (фронт)`,`რიგში (ფრონტი)`)};function E(e,{min:t=-999,max:n=999,limit:r=16}={}){let i=e.split(/[\s,;]+/).filter(Boolean).map(Number).filter(e=>Number.isFinite(e)&&Number.isInteger(e)&&e>=t&&e<=n).slice(0,r);return i.length?i:null}function D(e){let t=e>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)%1e6/1e6)}function O(e,t=1,n=40,r=Date.now()){let i=D(r);return Array.from({length:e},()=>t+Math.floor(i()*(n-t+1)))}var k=1/0,A=e=>e===k?`∞`:e===-k?`−∞`:String(e),j=5e3,M=class{worker=null;ready=null;phase=`idle`;listeners=new Set;nextId=1;pending=new Map;getPhase=()=>this.phase;subscribe=e=>(this.listeners.add(e),()=>this.listeners.delete(e));set(e){this.phase=e,this.listeners.forEach(e=>e())}spawn(){let e=new Worker(new URL(new URL(`py.worker-Cqrw2qzi.js`,import.meta.url).href,``+import.meta.url),{type:`module`});return this.worker=e,this.set(`download`),this.ready=new Promise((t,n)=>{e.onmessage=e=>{let r=e.data;if(r.type===`stage`)this.set(r.stage);else if(r.type===`ready`)this.set(`ready`),t();else if(r.type===`init-error`)this.fail(),n(Error(r.message));else if(r.type===`result`||r.type===`run-error`){let e=this.pending.get(r.id);this.pending.delete(r.id),e?.(r)}},e.onerror=e=>{e.preventDefault(),this.fail(),n(Error(e.message||`worker failed`))}}),this.ready.catch(()=>void 0),e.postMessage({type:`init`}),this.ready}fail(){this.worker?.terminate(),this.worker=null,this.ready=null,this.set(`error`)}ensure(){return this.ready??this.spawn()}warm=()=>{typeof Worker<`u`&&this.ensure().catch(()=>void 0)};run=async(e,t=j)=>{if(typeof Worker>`u`)return{kind:`load-error`,message:`Web Workers are not available`};try{await this.ensure()}catch(e){return{kind:`load-error`,message:String(e)}}let n=this.worker,r=this.nextId++;this.set(`running`);let i=performance.now();return new Promise(a=>{let o=window.setTimeout(()=>{this.pending.delete(r),n.terminate(),this.worker=null,this.ready=null,a({kind:`timeout`,ms:performance.now()-i}),this.warm()},t);this.pending.set(r,e=>{window.clearTimeout(o),this.set(`ready`);let t=performance.now()-i;e.type===`result`?a({kind:`done`,ms:t,...JSON.parse(e.json)}):e.type===`run-error`&&a({kind:`load-error`,message:e.message})}),n.postMessage({type:`run`,id:r,payload:e})})};trace=async(e,t=400,n=6e3)=>{if(typeof Worker>`u`)return{kind:`load-error`,message:`Web Workers are not available`};try{await this.ensure()}catch(e){return{kind:`load-error`,message:String(e)}}let r=this.worker,i=this.nextId++;return this.set(`running`),new Promise(a=>{let o=window.setTimeout(()=>{this.pending.delete(i),r.terminate(),this.worker=null,this.ready=null,a({kind:`timeout`}),this.warm()},n);this.pending.set(i,e=>{window.clearTimeout(o),this.set(`ready`),e.type===`result`?a({kind:`done`,...JSON.parse(e.json)}):e.type===`run-error`&&a({kind:`load-error`,message:e.message})}),r.postMessage({type:`trace`,id:i,code:e,limit:t})})}},N=null;function P(){return N??=new M}var F=(0,S.createContext)(null);function I(){return(0,S.useContext)(F)??P()}function L(e){return(0,S.useSyncExternalStore)(e.subscribe,e.getPhase,e.getPhase)}var R=d();function z({frames:e,render:r,code:o,roles:s,input:c,aside:u,baseMs:d=750,label:p,autoPlay:h=!1}){let{lang:v}=n(),y=g(Math.max(0,e.length-1),d),{reset:b,play:x}=y;(0,S.useEffect)(()=>{b(),h&&e.length>1&&x()},[e]);let C=Math.min(y.index,e.length-1),E=e[C],D=o?.split(`
`);return(0,R.jsxs)(`figure`,{className:`viz glass-stack flex flex-col gap-5 rounded-[26px] p-4 sm:p-6`,"aria-label":p,children:[c&&(0,R.jsx)(`div`,{className:`flex flex-wrap items-end gap-3`,children:c}),(0,R.jsxs)(`div`,{className:a(`grid gap-5`,(D||u)&&`xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]`),children:[(0,R.jsx)(`div`,{className:`viz-stage relative min-h-[220px] overflow-x-auto rounded-[18px] p-3 sm:p-4`,children:E&&r(E.state,C)}),(D||u)&&(0,R.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-4`,children:[u&&E&&u(E.state),D&&(0,R.jsx)(`pre`,{className:`code-font viz-code overflow-x-auto rounded-[14px] py-3 text-[0.8rem] leading-[1.65]`,"aria-label":`code`,children:D.map((e,t)=>(0,R.jsxs)(`div`,{className:a(`relative px-4 whitespace-pre`,E?.line===t+1&&`viz-line-on`),children:[(0,R.jsx)(`span`,{"aria-hidden":!0,className:`mr-3 inline-block w-5 text-right text-mist/50 select-none`,children:t+1}),e||` `]},t))})]})]}),(0,R.jsx)(`figcaption`,{className:`min-h-[3.2rem] rounded-[14px] border border-glacier/10 bg-ink/40 px-4 py-3`,"aria-live":`polite`,children:(0,R.jsx)(f,{mode:`wait`,initial:!1,children:(0,R.jsx)(m.p,{className:`t-body text-glacier`,initial:{opacity:0,y:4},animate:{opacity:1,y:0},exit:{opacity:0,y:-4},transition:{duration:i.quick,ease:t.out},children:E?(0,R.jsx)(l,{text:E.say[v]}):null},C)})}),(0,R.jsx)(_,{s:y}),s&&s.length>0&&(0,R.jsx)(`ul`,{className:`flex flex-wrap gap-x-4 gap-y-1.5`,"aria-label":`legend`,children:s.map(e=>(0,R.jsxs)(`li`,{className:`t-small flex items-center gap-2 text-mist`,children:[(0,R.jsx)(`span`,{"aria-hidden":!0,className:`size-2.5 rounded-full`,style:{background:w[e]}}),T[e][v]]},e))})]})}function B({label:e,value:t,onChange:n,width:r=`14rem`,hint:i}){return(0,R.jsxs)(`label`,{className:`flex flex-col gap-1.5`,children:[(0,R.jsx)(`span`,{className:`t-small text-mist`,children:e}),(0,R.jsx)(`input`,{className:`viz-input code-font`,style:{width:r},value:t,onChange:e=>n(e.target.value),spellCheck:!1,"aria-describedby":void 0,title:i})]})}function V({label:e,value:t,options:n,onChange:r}){return(0,R.jsxs)(`label`,{className:`flex flex-col gap-1.5`,children:[(0,R.jsx)(`span`,{className:`t-small text-mist`,children:e}),(0,R.jsx)(`select`,{className:`viz-input`,value:t,onChange:e=>r(e.target.value),children:n.map(e=>(0,R.jsx)(`option`,{value:e.id,children:e.label},e.id))})]})}function H(e,t,n){let r=(n[e.line-1]??``).trim();if(e.event===`call`){let t=Object.entries(e.vars).map(([e,t])=>`${e}=${t}`).join(`, `);return C(`Call ${e.func}(${t}). A new frame with its own local variables goes on the call stack (depth ${e.depth}).`,`Вызов ${e.func}(${t}). На стек вызовов кладётся новый кадр со своими локальными переменными (глубина ${e.depth}).`,`გამოძახება ${e.func}(${t}). გამოძახებების სტეკზე ახალი ჩარჩო იდება საკუთარი ლოკალური ცვლადებით (სიღრმე ${e.depth}).`)}if(e.event===`return`)return C(`${e.func} returns ${e.value}; its frame is removed from the stack.`,`${e.func} возвращает ${e.value}; её кадр снимается со стека.`,`${e.func} აბრუნებს ${e.value}-ს; მისი ჩარჩო სტეკიდან იხსნება.`);if(e.event===`exception`)return C(`An exception is raised: ${e.value}.`,`Возникает исключение: ${e.value}.`,`წარმოიქმნა გამონაკლისი: ${e.value}.`);let i=t&&t.func===e.func?Object.keys(e.vars).filter(n=>t.vars[n]!==e.vars[n]):[],a=i.length?i.map(t=>`${t} = ${e.vars[t]}`).join(`, `):``;return C(`Line ${e.line} is about to run: \`${r}\`${a?`. The previous line set ${a}.`:`.`}`,`Сейчас выполнится строка ${e.line}: \`${r}\`${a?`. Предыдущая строка установила ${a}.`:`.`}`,`ახლა შესრულდება სტრიქონი ${e.line}: \`${r}\`${a?`. წინა სტრიქონმა დააყენა ${a}.`:`.`}`)}function U({code:e,result:t,autoPlay:r=!1}){let{lang:i}=n(),a=u[i],o=(0,S.useMemo)(()=>e.split(`
`),[e]),s=(0,S.useMemo)(()=>{let e=t.steps.map((e,n)=>({state:{step:e,prev:t.steps[n-1]},say:H(e,t.steps[n-1],o),line:e.line}));return t.error&&e.length&&e.push({state:{step:e[e.length-1].state.step,prev:void 0},say:C(`The program stopped: ${t.error}`,`Программа остановилась: ${t.error}`,`პროგრამა გაჩერდა: ${t.error}`),line:e[e.length-1].line}),e},[t,o]);return s.length===0?(0,R.jsx)(`p`,{className:`t-small text-pom`,children:t.error??a.explorerEmpty}):(0,R.jsx)(z,{label:a.explorerSteps,frames:s,code:e,baseMs:700,autoPlay:r,render:({step:e,prev:t})=>(0,R.jsxs)(`div`,{className:`grid gap-4 sm:grid-cols-2`,children:[(0,R.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,R.jsx)(`p`,{className:`t-small text-mist`,children:a.explorerVars}),(0,R.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[Object.entries(e.vars).length===0&&(0,R.jsx)(`span`,{className:`t-small text-mist/60`,children:`—`}),Object.entries(e.vars).map(([n,r])=>{let i=t&&t.func===e.func&&t.vars[n]!==r;return(0,R.jsxs)(`div`,{className:`code-font flex gap-2 rounded-[9px] border px-2.5 py-1.5 text-[0.82rem] transition-colors duration-200`,style:{borderColor:i?`#F2C14E`:`rgb(238 243 255 / .1)`,background:i?`rgb(242 193 78 / .1)`:`rgb(238 243 255 / .03)`},children:[(0,R.jsx)(`span`,{className:`text-[#C3A6FF]`,children:n}),(0,R.jsx)(`span`,{className:`text-mist`,children:`=`}),(0,R.jsx)(`span`,{className:`break-all text-glacier`,children:r})]},n)})]})]}),(0,R.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`p`,{className:`t-small mb-1.5 text-mist`,children:i===`ru`?`Стек вызовов`:i===`ka`?`გამოძახებების სტეკი`:`Call stack`}),(0,R.jsx)(`div`,{className:`flex flex-col-reverse gap-1`,children:e.stack.map((e,t)=>(0,R.jsx)(`span`,{className:`code-font rounded-[8px] border border-[#4F9DFF]/35 bg-[#4F9DFF]/10 px-2 py-1 text-[0.78rem] text-glacier`,style:{marginLeft:t*10},children:e},t))})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`p`,{className:`t-small mb-1.5 text-mist`,children:a.explorerOutput}),(0,R.jsx)(`pre`,{className:`code-font min-h-10 overflow-x-auto rounded-[10px] bg-ink/60 px-3 py-2 text-[0.8rem] whitespace-pre-wrap text-[#5EE6C1]`,children:e.out||` `})]})]})]})})}function W({code:e}){let{lang:t}=n(),r=u[t],i=I(),a=L(i),[s]=(0,S.useState)(e),[l,d]=(0,S.useState)(null),[f,p]=(0,S.useState)(null),m=a===`download`||a===`boot`||a===`running`;return(0,S.useEffect)(()=>d(null),[e]),l?(0,R.jsx)(U,{code:s,result:l}):(0,R.jsxs)(`div`,{className:`viz glass-stack flex flex-col gap-4 rounded-[26px] p-4 sm:p-6`,children:[(0,R.jsx)(`pre`,{className:`code-font viz-code overflow-x-auto rounded-[14px] px-4 py-3 text-[0.82rem] leading-[1.65]`,children:s}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,R.jsxs)(c,{variant:`run`,onClick:async()=>{p(null);let e=await i.trace?.(s);if(!e)return p(`tracing unavailable`);e.kind===`done`?d(e):p(e.kind===`timeout`?`timeout`:e.message)},loading:m,disabled:m,children:[(0,R.jsx)(o,{children:(0,R.jsx)(h,{size:16,strokeWidth:2.4})}),t===`ru`?`Выполнить по шагам`:t===`ka`?`ნაბიჯ-ნაბიჯ შესრულება`:`Run it step by step`]}),m&&(0,R.jsx)(`span`,{className:`t-small text-mist`,children:a===`running`?r.running:r.loadingPython}),f&&(0,R.jsx)(`span`,{className:`t-small text-pom`,children:f})]})]})}String.raw`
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
`;function G(e){let t=(e.split(/\r?\n/).map(e=>e.trimEnd()).filter(e=>e.trim()!==``).at(-1)??``).trim(),n=null;for(let t of e.matchAll(/File "main\.py", line (\d+)/g))n=Number(t[1]);let r=/^([A-Za-z_][\w.]*)(?::|$)/.exec(t);return{message:t,line:n,type:r?r[1]:null}}function K(e,t){return`${e}(${t})`}var q={en:{watch:`Show it step by step`,close:`Hide the steps`,tracing:`Tracing your code…`,on:e=>`Your code, run on ${e}. The highlighted line is the one about to run; changed variables light up.`,cut:`Only the first 400 steps are shown.`,fail:`Could not trace this code.`},ru:{watch:`Показать по шагам`,close:`Скрыть шаги`,tracing:`Прослеживаю ваш код…`,on:e=>`Ваш код, запущенный на ${e}. Подсвечена строка, которая сейчас выполнится; изменившиеся переменные загораются.`,cut:`Показаны только первые 400 шагов.`,fail:`Не удалось проследить этот код.`},ka:{watch:`ნაბიჯ-ნაბიჯ ჩვენება`,close:`ნაბიჯების დამალვა`,tracing:`თქვენი კოდის თვალყურის დევნება…`,on:e=>`თქვენი კოდი, გაშვებული ${e}-ზე. მონიშნულია სტრიქონი, რომელიც ახლა შესრულდება; შეცვლილი ცვლადები ნათდება.`,cut:`ნაჩვენებია მხოლოდ პირველი 400 ნაბიჯი.`,fail:`ამ კოდის თვალყურის დევნება ვერ მოხერხდა.`}};function J({runner:e,code:t,fn:n,args:r,lang:i}){let a=q[i],[o,l]=(0,S.useState)(null),[u,d]=(0,S.useState)(!1),[f,p]=(0,S.useState)(null),m=r===void 0?null:K(n,r),h=async()=>{if(!e.trace)return p(a.fail);d(!0),p(null);let n=m?`${t.replace(/\s+$/,``)}\n\nprint(${m})`:t,r=await e.trace(n);d(!1),r.kind===`done`?l({code:n,result:r}):p(r.kind===`timeout`?a.fail:r.message)};return{button:o?(0,R.jsxs)(c,{variant:`ghost`,onClick:()=>l(null),children:[(0,R.jsx)(s,{size:17,"aria-hidden":!0}),` `,a.close]}):(0,R.jsxs)(c,{variant:`ghost`,onClick:()=>void h(),loading:u,disabled:u,onPointerEnter:()=>e.warm(),children:[(0,R.jsx)(y,{size:17,"aria-hidden":!0}),` `,a.watch]}),panel:o?(0,R.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[m&&(0,R.jsx)(`p`,{className:`t-small text-mist`,children:a.on(m)}),o.result.truncated&&(0,R.jsx)(`p`,{className:`t-small text-mist`,children:a.cut}),(0,R.jsx)(U,{code:o.code,result:o.result,autoPlay:!0})]}):u?(0,R.jsx)(`p`,{className:`t-small text-mist`,children:a.tracing}):f?(0,R.jsx)(`p`,{className:`t-small text-pom`,children:f}):null}}export{A as _,U as a,V as c,L as d,k as f,D as g,O as h,W as i,j as l,E as m,K as n,z as o,w as p,G as r,B as s,J as t,I as u,C as v,x as y};