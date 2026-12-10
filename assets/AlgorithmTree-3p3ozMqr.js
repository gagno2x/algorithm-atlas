import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as t,o as n}from"./motion-2RkcJiwJ.js";import{_ as r,b as i,c as a,d as o,f as s,g as c,h as l,m as u,n as d,p as f,r as p,t as m,u as h,v as g,x as _,y as v}from"./three-Dvdz6bMZ.js";import{a as y,c as b,o as x,s as S}from"./index-BC7MMX7V.js";var C=e(n(),1),w=t(),T=`
  uniform float uTime;
  uniform float uSway;
  vec3 sway(vec3 p) {
    float h = clamp((p.y + 2.35) / 4.5, 0.0, 1.0);
    float w = h * h * uSway;
    return vec3(sin(uTime * 0.55 + p.y * 1.1 + p.z) * 0.06 * w, 0.0, cos(uTime * 0.45 + p.y * 0.9 + p.x) * 0.05 * w);
  }
`,E=`
  uniform float uHover;
  uniform float uGlow;
  uniform vec3 uAccent;
  float selected(float mask) {
    if (uHover < 0.0) return 0.0;
    return mod(floor(mask / exp2(uHover) + 0.001), 2.0);
  }
`;function D(e,t){let n=[],r=[],i=[],a=[],o=[],s=[],l=[],d=e=>new _(...e),p=(t,c,u,d,f=1)=>{let p=Math.max(6,Math.ceil(t.getLength()*26)),m=t.computeFrenetFrames(p,!1),h=n.length/3;for(let l=0;l<=p;l++){let h=l/p,g=t.getPointAt(h),_=c(h),v=m.normals[l],y=m.binormals[l];for(let t=0;t<=d;t++){let c=t/d*Math.PI*2,l=Math.cos(c)*v.x+Math.sin(c)*y.x,p=Math.cos(c)*v.y+Math.sin(c)*y.y,m=Math.cos(c)*v.z+Math.sin(c)*y.z;n.push(g.x+l*_,g.y+p*_,g.z+m*_),r.push(l,p,m),i.push((u.d0+(u.d1-u.d0)*h)/e.maxDepth),a.push(u.mask),o.push(+!!u.root),s.push(f<1?-f:h)}}for(let e=0;e<p;e++)for(let t=0;t<d;t++){let n=h+e*(d+1)+t,r=n+d+1;l.push(n,r,n+1,r,r+1,n+1)}};e.segs.forEach((e,n)=>{let r=new v(d(e.a),d(e.c),d(e.b));p(r,t=>e.r0+(e.r1-e.r0)*t,e,t);let i=e.fibres??0;if(!i)return;let a=r.computeFrenetFrames(48,!1);for(let t=0;t<i;t++){let o=t/i*Math.PI*2+n,s=.6+t%2*.35,c=[];for(let n=0;n<=48;n++){let i=n/48,l=r.getPointAt(i),u=(e.r0+(e.r1-e.r0)*i)*(1.55+.35*Math.sin(i*9+t)),d=o+i*s*Math.PI*2*(t%2?-1:1);l.addScaledVector(a.normals[n],Math.cos(d)*u).addScaledVector(a.binormals[n],Math.sin(d)*u),c.push(l)}p(new u(c),()=>.0055,e,5,.55)}});let m=new f;return m.setAttribute(`position`,new c(n,3)),m.setAttribute(`normal`,new c(r,3)),m.setAttribute(`aDepth`,new c(i,1)),m.setAttribute(`aMask`,new c(a,1)),m.setAttribute(`aRoot`,new c(o,1)),m.setAttribute(`aT`,new c(s,1)),m.setIndex(l),m}function O({shape:e,radial:t,u:n}){let r=(0,C.useMemo)(()=>D(e,t),[e,t]),a=(0,C.useMemo)(()=>new i({uniforms:n,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
          ${T}
          attribute float aDepth; attribute float aMask; attribute float aRoot; attribute float aT;
          varying float vDepth; varying float vMask; varying float vRoot; varying float vT;
          varying vec3 vN; varying vec3 vV;
          void main() {
            vDepth = aDepth; vMask = aMask; vRoot = aRoot; vT = aT;
            vec4 mv = modelViewMatrix * vec4(position + sway(position), 1.0);
            vN = normalize(normalMatrix * normal);
            vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,fragmentShader:`
          ${E}
          uniform float uTime; uniform float uGrow; uniform float uFade; uniform float uPulse;
          varying float vDepth; varying float vMask; varying float vRoot; varying float vT;
          varying vec3 vN; varying vec3 vV;
          void main() {
            // Growth: the filament exists up to the growing front, which glows as it advances.
            float front = uGrow * 1.08;
            if (vDepth > front) discard;
            float tip = smoothstep(front - 0.05, front, vDepth) * (1.0 - step(1.0, uGrow));

            float fres = 1.0 - abs(dot(normalize(vN), normalize(vV)));
            float rim = pow(fres, 1.7);
            float core = pow(1.0 - fres, 6.0);
            vec3 silver = vec3(0.62, 0.72, 0.95);
            vec3 cyan = vec3(0.55, 0.9, 1.0);
            vec3 col = mix(silver, cyan, smoothstep(0.2, 1.0, vDepth)) * (0.45 + 0.9 * rim) + vec3(0.9, 0.97, 1.0) * core * 0.35;
            float a = 0.08 + 0.5 * rim + 0.2 * core;

            // One slow wave of light from the root to every tip.
            float w = fract(uTime * 0.085) * 1.35 - 0.15;
            float band = exp(-pow((vDepth - w) / 0.03, 2.0)) * uPulse;
            col += vec3(0.85, 0.97, 1.0) * band * 1.5;
            a += band * 0.55;

            // Selection: the path to the chosen area takes its colour and carries faster pulses; the rest steps back.
            float sel = selected(vMask) * uGlow;
            float run = exp(-pow((fract(vDepth * 2.2 - uTime * 0.55) - 0.5) / 0.07, 2.0)) * max(uPulse, 0.35);
            col = mix(col, uAccent * (0.75 + 0.9 * rim) + uAccent * run * 1.3 + vec3(1.0) * run * 0.25, sel);
            a = mix(a, 0.2 + 0.6 * rim + run * 0.5, sel);
            a *= 1.0 - 0.5 * uGlow * step(0.0, uHover) * (1.0 - selected(vMask));

            col += vec3(0.9, 0.97, 1.0) * tip * 1.2;
            a += tip * 0.6;
            if (vT < 0.0) a *= -vT; else a *= mix(1.0, pow(1.0 - vT, 1.5), vRoot);
            gl_FragColor = vec4(col, a * uFade);
          }`}),[n]);return(0,C.useEffect)(()=>()=>(r.dispose(),a.dispose()),[r,a]),(0,w.jsx)(`mesh`,{geometry:r,material:a,frustumCulled:!1})}function k({shape:e,u:t}){let{size:n,viewport:a,camera:l}=s(),u=(0,C.useMemo)(()=>{let t=new f;return t.setAttribute(`position`,new c(e.beads.flatMap(e=>e.pos),3)),t.setAttribute(`aSize`,new c(e.beads.map(e=>e.size),1)),t.setAttribute(`aMask`,new c(e.beads.map(e=>e.mask),1)),t.setAttribute(`aDepth`,new c(e.beads.map(e=>e.depth),1)),t},[e]),d=(0,C.useMemo)(()=>new i({uniforms:{...t,uScale:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
          ${T}
          uniform float uScale; uniform float uGrow;
          attribute float aSize; attribute float aMask; attribute float aDepth;
          varying float vMask; varying float vOn;
          void main() {
            vMask = aMask;
            vOn = smoothstep(aDepth - 0.02, aDepth + 0.06, uGrow * 1.08);
            vec4 mv = modelViewMatrix * vec4(position + sway(position), 1.0);
            gl_PointSize = aSize * uScale / -mv.z * vOn;
            gl_Position = projectionMatrix * mv;
          }`,fragmentShader:`
          ${E}
          uniform float uFade;
          varying float vMask; varying float vOn;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5) discard;
            float rim = smoothstep(0.5, 0.42, d) * smoothstep(0.22, 0.44, d);
            float core = smoothstep(0.2, 0.0, d);
            float sel = selected(vMask) * uGlow;
            vec3 base = vec3(0.78, 0.9, 1.0);
            vec3 col = mix(base, uAccent, sel * 0.85);
            float a = (rim * 0.55 + core * 0.9) * (1.0 - 0.55 * uGlow * step(0.0, uHover) * (1.0 - selected(vMask)));
            gl_FragColor = vec4(col * (1.0 + sel * 0.6), a * vOn * uFade);
          }`}),[t]);return o(()=>{let e=l.fov;d.uniforms.uScale.value=n.height*a.dpr/(2*Math.tan(r.degToRad(e)/2))}),(0,C.useEffect)(()=>()=>(u.dispose(),d.dispose()),[u,d]),(0,w.jsx)(`points`,{geometry:u,material:d,frustumCulled:!1})}var A=`
  varying vec3 vN; varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;function j({i:e,shape:t,u:n,hover:s,onHover:c,onPick:u,label:d,openLabel:f,reduced:p}){let m=(0,C.useRef)(null),h=(0,C.useRef)(null),_=y[x[e]],{pos:v,depth:S}=t.areas[e],T=(0,C.useMemo)(()=>new i({uniforms:{uAccent:{value:new l(_)},uOn:{value:0},uFade:n.uFade,uTime:n.uTime,uPhase:{value:e*1.3}},transparent:!0,depthWrite:!1,blending:2,vertexShader:A,fragmentShader:`
          uniform vec3 uAccent; uniform float uOn; uniform float uFade; uniform float uTime; uniform float uPhase;
          varying vec3 vN; varying vec3 vV;
          void main() {
            float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
            // Thin-film tint that shifts with the viewing angle: cyan, lilac, silver.
            vec3 film = 0.55 + 0.45 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + f * 0.7 + uTime * 0.03 + uPhase));
            film = mix(vec3(0.8, 0.9, 1.0), film, 0.45);
            vec3 col = mix(film, uAccent, 0.25 + 0.6 * uOn) * (0.25 + 1.4 * pow(f, 2.2));
            float a = 0.05 + 0.85 * pow(f, 2.4) + 0.1 * uOn;
            gl_FragColor = vec4(col, a * uFade);
          }`}),[_,e,n]),E=(0,C.useMemo)(()=>new g({color:new l(_).lerp(new l(`#EEF3FF`),.55),transparent:!0,toneMapped:!1}),[_]);(0,C.useEffect)(()=>()=>(T.dispose(),E.dispose()),[T,E]);let D=s===e;return o((t,i)=>{let a=m.current;if(!a)return;let o=n.uTime.value,s=b(v,o,n.uSway.value);a.position.set(v[0]+s[0],v[1]+s[1],v[2]+s[2]);let c=r.smoothstep(n.uGrow.value*1.08,S-.02,S+.08),l=+!!D,u=p?1:Math.min(1,i*7);T.uniforms.uOn.value+=(l-T.uniforms.uOn.value)*u;let d=p?1:1+Math.sin(o*1.4+e)*.025;if(a.scale.setScalar(c*(1+T.uniforms.uOn.value*.22)*d),E.opacity=n.uFade.value,h.current){h.current.quaternion.copy(t.camera.quaternion);let e=T.uniforms.uOn.value;h.current.scale.setScalar(.7+e*.3),h.current.material.opacity=e*.9*n.uFade.value}}),(0,w.jsxs)(`group`,{ref:m,position:v,children:[(0,w.jsx)(`mesh`,{material:T,children:(0,w.jsx)(`sphereGeometry`,{args:[.2,40,28]})}),(0,w.jsx)(`mesh`,{material:E,children:(0,w.jsx)(`sphereGeometry`,{args:[.058,20,14]})}),(0,w.jsxs)(`mesh`,{ref:h,children:[(0,w.jsx)(`torusGeometry`,{args:[.32,.0045,8,96]}),(0,w.jsx)(`meshBasicMaterial`,{color:_,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})]}),(0,w.jsxs)(`mesh`,{onPointerOver:t=>{t.stopPropagation(),t.nativeEvent.pointerType!==`touch`&&c(e)},onPointerOut:()=>c(-1),onClick:t=>{t.stopPropagation(),t.nativeEvent.pointerType===`touch`&&s!==e?c(e):u(e)},children:[(0,w.jsx)(`sphereGeometry`,{args:[.42,12,8]}),(0,w.jsx)(`meshBasicMaterial`,{colorWrite:!1,depthWrite:!1})]}),D&&(0,w.jsx)(a,{center:!0,position:[0,.48,0],zIndexRange:[20,0],style:{pointerEvents:`none`},children:(0,w.jsxs)(`span`,{className:`tree-label`,style:{"--accent":_},children:[(0,w.jsx)(`span`,{className:`tree-label-dot`,"aria-hidden":!0}),(0,w.jsx)(`span`,{children:d}),(0,w.jsx)(`span`,{className:`tree-label-open`,children:f})]})})]})}function M({n:e,u:t}){let n=(0,C.useMemo)(()=>{let t=5,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[],i=[];for(let t=0;t<e;t++){let e=t%3;r.push((n()-.5)*11,(n()-.5)*7,[-3.5,-1.2,1.6][e]+(n()-.5)*.8),i.push([.018,.026,.04][e]*(.6+n()*.8))}let a=new f;return a.setAttribute(`position`,new c(r,3)),a.setAttribute(`aSize`,new c(i,1)),a},[e]),r=(0,C.useMemo)(()=>new i({uniforms:{uTime:t.uTime,uFade:t.uFade,uScale:{value:900}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
          uniform float uTime; uniform float uScale; attribute float aSize; varying float vA;
          void main() {
            vec3 p = position;
            p.y = mod(p.y + 3.5 + uTime * 0.05 * (1.0 + aSize * 10.0), 7.0) - 3.5;
            vA = smoothstep(3.5, 2.2, abs(p.y));
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_PointSize = aSize * uScale / -mv.z;
            gl_Position = projectionMatrix * mv;
          }`,fragmentShader:`
          uniform float uFade; varying float vA;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.0, d) * 0.5 * vA;
            gl_FragColor = vec4(vec3(0.75, 0.85, 1.0), a * uFade);
          }`}),[t]);return(0,C.useEffect)(()=>()=>(n.dispose(),r.dispose()),[n,r]),(0,w.jsx)(`points`,{geometry:n,material:r,frustumCulled:!1})}function N({u:e,reduced:t,hover:n,dist:r,children:i}){let a=(0,C.useRef)(null),c=(0,C.useRef)({x:0,y:0}),l=(0,C.useRef)(null),{invalidate:u}=s();return(0,C.useEffect)(()=>{let e=e=>{c.current.x=e.clientX/window.innerWidth*2-1,c.current.y=e.clientY/window.innerHeight*2-1};window.addEventListener(`pointermove`,e,{passive:!0});let t=()=>u();return window.addEventListener(`scroll`,t,{passive:!0}),()=>{window.removeEventListener(`pointermove`,e),window.removeEventListener(`scroll`,t)}},[u]),(0,C.useEffect)(()=>{e.uHover.value=n,n>=0&&e.uAccent.value.set(y[x[n]]),u()},[n,e,u]),o((i,o)=>{let s=Math.min(o,.05);l.current===null&&(l.current=i.clock.elapsedTime);let d=i.clock.elapsedTime;e.uTime.value=t?0:d,e.uGrow.value=t?1.2:Math.min(1.2,((d-l.current)/2.6)**.8*1.2),e.uGlow.value+=(+(n>=0)-e.uGlow.value)*(t?1:Math.min(1,s*6));let f=Math.min(1,window.scrollY/Math.max(1,window.innerHeight*.85));e.uFade.value=1-f*.75;let p=a.current;if(p){let e=t?{x:0,y:0}:c.current,n=(t?0:Math.sin(d*.07)*.22)+e.x*.28;p.rotation.y+=(n-p.rotation.y)*Math.min(1,s*2.5),p.rotation.x+=(e.y*.06-p.rotation.x)*Math.min(1,s*2.5),p.position.y=-.1+f*.7}let m=i.camera,h=t?0:c.current.x*.35,g=t?0:-c.current.y*.22;m.position.x+=(h-m.position.x)*Math.min(1,s*2),m.position.y+=(g-m.position.y)*Math.min(1,s*2),m.position.z=r+f*1.2,m.lookAt(0,.12,0),e.uGlow.value>.001&&e.uGlow.value<.999&&u()}),(0,w.jsx)(`group`,{ref:a,children:i})}function P({compact:e,reduced:t,hover:n,onHover:r,onPick:i,labels:a,openLabel:o}){let s=(0,C.useRef)(null),[c,u]=(0,C.useState)(!0),[f,g]=(0,C.useState)(!1),_=(0,C.useMemo)(()=>S(e),[e]),v=(0,C.useMemo)(()=>({uTime:{value:0},uSway:{value:+!t},uHover:{value:-1},uGlow:{value:0},uAccent:{value:new l(`#EEF3FF`)},uGrow:{value:t?1.2:0},uFade:{value:1},uPulse:{value:+!t}}),[t]);return(0,C.useEffect)(()=>{let e=s.current;if(!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(e=>u(e[0]?.isIntersecting??!0));return t.observe(e),()=>t.disconnect()},[]),(0,w.jsx)(`div`,{ref:s,className:`absolute -inset-x-[10%] -inset-y-[6%] touch-pan-y`,style:{cursor:n>=0?`pointer`:`default`},children:(0,w.jsxs)(h,{frameloop:c?t?`demand`:`always`:`never`,dpr:f?1:[1,e?1.5:1.75],gl:{alpha:!0,antialias:!0,powerPreference:`high-performance`},camera:{fov:32,near:.1,far:40,position:[0,0,e?10.8:8.9]},onCreated:({gl:e})=>e.setClearColor(0,0),onPointerMissed:()=>r(-1),children:[(0,w.jsx)(p,{onDecline:()=>g(!0),flipflops:1}),(0,w.jsx)(M,{n:e?140:300,u:v}),(0,w.jsxs)(N,{u:v,reduced:t,hover:n,dist:e?10.8:8.9,children:[(0,w.jsx)(O,{shape:_,radial:e?6:10,u:v}),(0,w.jsx)(k,{shape:_,u:v}),_.areas.map((e,s)=>(0,w.jsx)(j,{i:s,shape:_,u:v,hover:n,onHover:r,onPick:i,label:a[s],openLabel:o,reduced:t},s))]}),!e&&!f&&(0,w.jsx)(d,{multisampling:0,children:(0,w.jsx)(m,{mipmapBlur:!0,intensity:.85,luminanceThreshold:.7,luminanceSmoothing:.25,radius:.6})})]})})}export{P as default};