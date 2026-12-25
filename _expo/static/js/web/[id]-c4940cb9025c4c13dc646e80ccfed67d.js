__d(function(g,_r,i,a,_m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return B}});var e,t=_r(d[0]),n=_r(d[1]),s=_r(d[2]),l=_r(d[3]),r=(e=l)&&e.__esModule?e:{default:e},o=_r(d[4]),u=_r(d[5]),c=_r(d[6]),f=_r(d[7]),h=_r(d[8]),x=_r(d[9]),m=_r(d[10]),b=_r(d[11]),p=_r(d[12]),j=_r(d[13]),y=_r(d[14]),S=_r(d[15]),w=_r(d[16]),P=_r(d[17]),k=_r(d[18]);const v={none:'\uc5bc\uad74\uc744 \ud654\uba74\uc5d0 \ubcf4\uc5ec \uc8fc\uc138\uc694',turn:'\uc815\uba74 \ucabd\uc744 \ubd10 \uc8fc\uc138\uc694',good:null},R={camera:{title:'\uce74\uba54\ub77c\ub97c \ucf24 \uc218 \uc5c6\uc5b4\uc694',text:x.insideApp?'\uba54\ub274\uc5d0\uc11c \ub2e4\ub978 \ube0c\ub77c\uc6b0\uc800\ub85c \uc5f4\uc5b4 \uc8fc\uc138\uc694':'\ub2e4\ub978 \uc571\uc774 \uce74\uba54\ub77c\ub97c \uc4f0\uace0 \uc788\uc73c\uba74 \ub044\uace0 \ub2e4\uc2dc \uc5f4\uc5b4 \uc8fc\uc138\uc694',again:!0},load:{title:'\uac70\uc6b8\uc744 \ubd88\ub7ec\uc624\uc9c0 \ubabb\ud588\uc5b4\uc694',text:'\uc778\ud130\ub137 \uc5f0\uacb0\uc744 \ud655\uc778\ud558\uace0 \ub2e4\uc2dc \uc5f4\uc5b4 \uc8fc\uc138\uc694',again:!0},old:{title:'\uc5ec\uae30\uc11c\ub294 \uac70\uc6b8\uc774 \uc5f4\ub9ac\uc9c0 \uc54a\uc544\uc694',text:'\ud734\ub300\ud3f0\uc774\ub098 \ube0c\ub77c\uc6b0\uc800\ub97c \uc5c5\ub370\uc774\ud2b8\ud558\uba74 \uc5f4\ub9b4 \uc218 \uc788\uc5b4\uc694'},face:{title:'\uc774 \uacb0\uacfc\ub85c\ub294 \uac70\uc6b8\uc744 \ub9cc\ub4e4 \uc218 \uc5c6\uc5b4\uc694',text:'\uc0ac\uc9c4\uc5d0\uc11c \uc5bc\uad74\uc744 \ucc3e\uc9c0 \ubabb\ud588\uc5b4\uc694. \ub2e4\ub978 \uacb0\uacfc\uc5d0\uc11c \uc5f4\uc5b4 \uc8fc\uc138\uc694'}};function B(){const e=(0,y.useTheme)(),l=(0,o.useSafeAreaInsets)(),x=(0,n.useIsFocused)(),B=(0,S.useAwake)(),{id:C,...M}=(0,n.useLocalSearchParams)(),{ready:A,results:I}=(0,j.useStore)(),_=(0,s.useRef)(null),E=(0,s.useRef)(null),[L,O]=(0,t.useCameraPermissions)(),[T,D]=(0,s.useState)(0),[F,N]=(0,s.useState)(0),[V,W]=(0,s.useState)(!1),[$,q]=(0,s.useState)(null),[z,G]=(0,s.useState)('now'),[H,J]=(0,s.useState)(null),[K,Q]=(0,s.useState)(!1),[U,X]=(0,s.useState)(!1),[Y,Z]=(0,s.useState)(!1),[ee,te]=(0,s.useState)(null),[ne,se]=(0,s.useState)('both'),le=(0,s.useMemo)(()=>A?(0,m.loadPair)(C):null,[A,C]),ae=(0,s.useRef)(!1);if((0,s.useEffect)(()=>{'undetermined'!==L?.status||ae.current||(ae.current=!0,O().catch(()=>{}))},[L,O]),(0,s.useEffect)(()=>()=>{ee&&[ee.before,ee.after].forEach(m.discardPhoto)},[ee]),!A)return null;const re=I.find(e=>e.id===C);if(!re)return(0,k.jsx)(n.Redirect,{href:"/"});if(!le)return(0,k.jsx)(n.Redirect,{href:{pathname:'/result/[id]',params:{id:C}}});const oe=le[(0,P.lookOf)(M.look)]?(0,P.lookOf)(M.look):'after',ie=re.effect&&'after'===oe,ue='denied'===H||null!==L&&!L.granted&&'denied'===L.status,de=H&&'denied'!==H?R[H]:null,ce=V&&'good'===$,fe=V?$?v[$]:null:"\uac70\uc6b8\uc744 \uc900\ube44\ud558\uace0 \uc788\uc5b4\uc694"+(F?` ${Math.round(100*F)}%`:''),he=re.spots.flatMap(e=>{const t=(0,f.getTreatment)(e.id);return t?[{x:e.x,y:e.y,name:t.name}]:[]}),xe={width:'100%',maxWidth:560,alignSelf:'center'};return(0,k.jsxs)(r.default,{style:{flex:1,backgroundColor:e.bg},children:[ee?(0,k.jsx)(p.ShareView,{card:(0,b.makeCard)({...re,effect:ie},ne,e),photos:ee,below:(0,k.jsx)(c.Button,{kind:"secondary",label:"\ub2e4\uc2dc \ucc0d\uae30",onPress:()=>te(null)}),children:(0,k.jsx)(c.Segments,{value:ne,onChange:se,options:[{value:'both',label:'\uc804\ud6c4 \ud568\uaed8'},{value:'after',label:'\ud6c4\ub9cc'}]})}):null,(0,k.jsxs)(r.default,{style:{flex:1,display:ee?'none':'flex'},children:[(0,k.jsx)(r.default,{style:{...xe,flex:1,overflow:'hidden',borderBottomLeftRadius:y.radius.l,borderBottomRightRadius:y.radius.l},children:ue?(0,k.jsx)(u.CameraDenied,{text:"\uce74\uba54\ub77c\ub97c \ucf1c\uba74 \uc6c0\uc9c1\uc774\ub294 \ub0b4 \uc5bc\uad74\ub85c \ubcfc \uc218 \uc788\uc5b4\uc694"}):de?(0,k.jsx)(u.NoCamera,{title:de.title,text:de.text,children:de.again?(0,k.jsx)(c.Button,{kind:"secondary",label:"\ub2e4\uc2dc \uc5f4\uae30",onPress:()=>{J(null),W(!1),Z(!1),q(null),D(T+1)}}):null}):L?.granted?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(h.LiveMirror,{ref:_,active:x&&B&&!ee,photos:[le.before,'after'===oe?le.bare??le.after:le[oe]],names:he,onLoad:N,onReady:()=>W(!0),onSee:q,onSide:G,onPhoto:e=>E.current?.(e),onError:J},T),(0,k.jsxs)(r.default,{pointerEvents:"none",accessibilityLiveRegion:"polite",style:{position:'absolute',left:y.space.s,right:y.space.s,bottom:y.space.m,alignItems:'center',gap:y.space.s},children:[fe?(0,k.jsx)(c.Pill,{big:!0,children:fe}):null,(0,k.jsx)(c.Pill,{children:re.test?'\uc2dc\ud5d8\uc6a9 \xb7 AI \uacb0\uacfc \uc544\ub2d8':'AI \uc608\uc0c1 \xb7 \uc2e4\uc81c \uacb0\uacfc\uc640 \ub2ec\ub77c\uc694'})]})]}):null}),(0,k.jsxs)(r.default,{style:{...xe,padding:y.space.l,paddingBottom:l.bottom+y.space.m,gap:y.space.m},children:[U?(0,k.jsx)(c.Notice,{children:"\uc0ac\uc9c4\uc744 \ucc0d\uc9c0 \ubabb\ud588\uc5b4\uc694. \uc5bc\uad74\uc774 \ubcf4\uc77c \ub54c \ub2e4\uc2dc \ub20c\ub7ec \uc8fc\uc138\uc694."}):null,ue||de?null:(0,k.jsxs)(r.default,{style:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',opacity:V?1:.4},children:[(0,k.jsx)(u.SideButton,{icon:"compare",label:'made'===z?'\uc9c0\uae08 \uc5bc\uad74':'\uc608\uc0c1 \uc5bc\uad74',disabled:!V,onPress:()=>_.current?.show('made'===z?'now':'made')}),(0,k.jsx)(u.Shutter,{good:ce,busy:K,disabled:K||!ce,onPress:async()=>{Q(!0),X(!1);const e=await new Promise(e=>{E.current=e,_.current?.shoot(),setTimeout(()=>e(null),5e3)});try{e&&te({before:await(0,m.keepShot)(e.before),after:await(0,m.keepShot)(e.after)}),X(!e)}catch{X(!0)}finally{Q(!1)}}}),he.length?(0,k.jsx)(u.SideButton,{icon:"tag",label:"\ubc14\ub010 \uacf3",on:Y,disabled:!V,onPress:()=>{Z(!Y),_.current?.name(!Y)}}):(0,k.jsx)(r.default,{style:{width:76}})]}),ue||de?null:(0,k.jsxs)(c.T,{kind:"small",muted:!0,style:{textAlign:'center'},children:[V?ie?'\uc870\uba85\xb7\ud654\uc7a5 \ud6a8\uacfc\ub3c4 \ud568\uaed8 \ubcf4\uc5ec\uc694. ':'':'\ucc98\uc74c \ud55c \ubc88\ub9cc \ud30c\uc77c\uc744 \ubc1b\uc544\uc694(\uc57d 6MB). ',"\uc601\uc0c1\uc740 ",w.here," \uc548\uc5d0\uc11c\ub9cc \uc4f0\uace0 \ubcf4\ub0b4\uc9c0 \uc54a\uc544\uc694."]})]})]})]})}},774,[822,792,12,109,271,824,794,801,827,825,797,807,806,789,790,826,803,798,6]);
__d(function(g,r,i,a,_m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.LiveMirror=function(s){const c=(0,e.c)(12),{ref:l,active:m}=s,u=(0,t.useRef)(null),f=(0,t.useRef)(s),h=(0,n.useMirrorPage)();let _;c[0]===Symbol.for("react.memo_cache_sentinel")?(_=e=>u.current?.contentWindow?.postMessage(e,"*"),c[0]=_):_=c[0];const w=_;let b,p,v,y,E,M,S,L;c[1]!==s?(b=()=>{f.current=s},c[1]=s,c[2]=b):b=c[2];(0,t.useEffect)(b),c[3]===Symbol.for("react.memo_cache_sentinel")?(p=()=>({shoot:()=>w("shoot"),show:e=>w(e),name:e=>w(e?"named":"plain")}),c[3]=p):p=c[3];(0,t.useImperativeHandle)(l,p),c[4]===Symbol.for("react.memo_cache_sentinel")?(v=()=>{const e=e=>e.source===u.current?.contentWindow&&(0,n.handle)(e.data,f.current,{hello:()=>w({photos:f.current.photos,names:f.current.names}),tags:e=>w({tags:e})});return window.addEventListener("message",e),()=>window.removeEventListener("message",e)},y=[],c[4]=v,c[5]=y):(v=c[4],y=c[5]);(0,t.useEffect)(v,y),c[6]!==m?(E=()=>{w(m?"start":"stop")},M=[m],c[6]=m,c[7]=E,c[8]=M):(E=c[7],M=c[8]);(0,t.useEffect)(E,M),c[9]===Symbol.for("react.memo_cache_sentinel")?(S={border:0,width:"100%",height:"100%",display:"block"},c[9]=S):S=c[9];c[10]!==h?(L=(0,o.jsx)("iframe",{ref:u,title:"\uac70\uc6b8","aria-hidden":!0,tabIndex:-1,srcDoc:h,allow:"camera",style:S}),c[10]=h,c[11]=L):L=c[11];return L};var e=r(d[0]),t=r(d[1]),n=r(d[2]),o=r(d[3])},827,[786,12,828,6]);
__d(function(g,r,_i,a,_m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.useMirrorPage=function(){const n=(0,t.c)(2),i=(0,s.useTheme)();let f;n[0]!==i?(f=(0,l.mirrorPage)(o.meshUrl,i),n[0]=i,n[1]=f):f=n[1];return f},e.handle=function(t,o,s){let l;try{l=JSON.parse(String(t))}catch{return}if('hello'===l.t)s.hello();else if('load'===l.t)o.onLoad(l.part);else if('ready'===l.t)o.onReady();else if('see'===l.t)o.onSee(l.see);else if('side'===l.t)o.onSide(l.side);else if('dots'===l.t){const t=l.dots.map(([t,s],n)=>({x:t,y:s,w:12.6*(o.names[n]?.name.length??0)+16}));s.tags((0,n.placeLabels)(t,l.w,l.h,l.keep).map((o,s)=>[o.x-t[s].x,o.y-t[s].y,o.w]))}else'photo'===l.t?o.onPhoto(l.before&&l.after?{before:l.before,after:l.after}:null):'error'===l.t&&o.onError(l.why)};var t=r(d[0]),o=r(d[1]),s=r(d[2]),n=r(d[3]),l=r(d[4])},828,[786,795,790,831,829]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"SIZE",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"mirrorPage",{enumerable:!0,get:function(){return l}});var t=r(d[0]);const n=String.raw`
var video = document.querySelector('video'), canvas = document.querySelector('canvas'), line = document.querySelector('i'), sides = document.querySelectorAll('b');
var small = document.createElement('canvas'), ctx = small.getContext('2d'), base = new URL(BASE, document.baseURI).href;
var on = false, stream = null, finder = null, mesh = null, glass = null, guide = null, photos = null, calm = null, failed = false;
// split은 화면에서 지금 얼굴이 차지하는 너비, power는 변화를 입히는 정도
var names = [], naming = false, laid = 0, asked = 0, drawn = 0, list = document.querySelector('p');
var split = 1, glide = null, power = 0, face = null, spots = null, view = null, met = 0, seen = -1, past = 0, see = '', next = '', side = 'now', swept = false;
function send(m) { var s = JSON.stringify(m); if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(s); else parent.postMessage(s, '*'); }
function fail(why) { if (failed) return; failed = true; stop(); send({ t: 'error', why: why }); }

/** 크기를 아는 파일을 받으며 얼마나 받았는지 알린다. 크기가 다르면 다른 것이 온 것이다. */
async function pull(name, size, more) {
  var r = await fetch(base + name), out = new Uint8Array(size), at = 0;
  if (!r.ok) throw new Error(name);
  for (var read = r.body.getReader(), p = await read.read(); !p.done; p = await read.read()) { out.set(p.value, at); at += p.value.length; more(p.value.length); }
  if (at !== size) throw new Error(name);
  return out;
}
async function load() {
  var got = 0, told = 0;
  function more(n) { got += n; var part = got / (SIZE.wasm + SIZE.model); if (part - told > 0.02 || part === 1) { told = part; send({ t: 'load', part: part }); } }
  var parts;
  try { parts = await Promise.all([import(base + 'vision_bundle.js'), pull('vision_wasm_internal.wasm', SIZE.wasm, more), pull('face_landmarker.task', SIZE.model, more)]); } catch (e) { return fail('load'); }
  try {
    var V = parts[0].FaceLandmarker, wasm = URL.createObjectURL(new Blob([parts[1]], { type: 'application/wasm' }));
    finder = await V.createFromOptions({ wasmLoaderPath: base + 'vision_wasm_internal.js', wasmBinaryPath: wasm }, { baseOptions: { modelAssetBuffer: parts[2], delegate: 'CPU' }, runningMode: 'IMAGE', numFaces: 1 });
    URL.revokeObjectURL(wasm);
    mesh = makeMesh(V.FACE_LANDMARKS_TESSELATION); glass = makeGlass(canvas, mesh);
  } catch (e) { glass = null; }
  if (!glass) return fail('old');
  prepare();
}
function points(found, w, h) { var l = found.faceLandmarks[0]; return l && l.map(function (p) { return { x: p.x * w, y: p.y * h, z: p.z * w }; }); }
/** 두 사진의 같은 점을 찾아 무엇을 얼마나 바꿀지 정한다. */
async function prepare() {
  if (!photos || !finder || guide) return;
  try {
    var pics = await Promise.all(photos.map(async function (src) { var i = new Image(); i.src = src; await i.decode(); return i; }));
    var k = Math.min(1, 1280 / Math.max(pics[0].naturalWidth, pics[0].naturalHeight)), W = Math.round(pics[0].naturalWidth * k), H = Math.round(pics[0].naturalHeight * k);
    var flat = pics.map(function (i) { var c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }); c.width = W; c.height = H; g.drawImage(i, 0, 0, W, H); return { c: c, d: g.getImageData(0, 0, W, H) }; });
    var was = points(finder.detect(flat[0].c), W, H), now = points(finder.detect(flat[1].c), W, H);
    if (!was || !now) return fail('face');
    var made = plan(mesh, was, now);
    glass.photos([flat[0].c, flat[1].c], made, W, H, gainOf(was, now, flat[0].d, flat[1].d));
    names.forEach(function (n, k) {
      var at = { x: n.x * W, y: n.y * H }; n.i = 0;
      was.forEach(function (p, i) { if (far(p, at) < far(was[n.i], at)) n.i = i; });
      n.dx = (at.x - was[n.i].x) / made.face; n.dy = (at.y - was[n.i].y) / made.face;
      n.dot = list.appendChild(document.createElement('u')); n.dot.textContent = k + 1; n.tag = list.appendChild(document.createElement('s')); n.tag.textContent = n.name;
    });
    await finder.setOptions({ runningMode: 'VIDEO' });
    guide = made; calm = steady();
  } catch (e) { fail('old'); }
}

function ease(v) { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); }
/** 가운데 선을 옮긴다. ms를 주면 스르르 움직인다. */
function slide(to, ms) {
  glide = ms ? { from: split, to: to, at: performance.now(), ms: ms } : null;
  if (!ms) split = to;
  var s = to > 0.5 ? 'now' : 'made';
  if (s !== side) { side = s; send({ t: 'side', side: s }); }
}
function show(s) { slide(s === 'now' ? 1 : 0, 450); }
function mark() {
  var x = split * innerWidth;
  line.style.transform = 'translateX(' + clamp(x, 0, innerWidth) + 'px)'; line.firstChild.style.transform = 'translate(' + (clamp(x, 14, innerWidth - 14) - x) + 'px,-50%)';
  sides[0].style.opacity = clamp((split - 0.12) * 12, 0, 1); sides[1].style.opacity = clamp((0.88 - split) * 12, 0, 1);
}
/** 바뀐 곳의 번호와 이름이 얼굴을 따라다니게 한다. */
function label(now) {
  var on = naming && spots && power > 0.5, k = innerWidth / small.width, tall = on && far(face[10], face[152]) * k, cramped = false, step = 1 - Math.exp((drawn - now) / 90); drawn = now;
  if (on) names.forEach(function (n) { var p = spots.to[n.i]; n.at = [(p.x + n.dx * spots.face) * k, (p.y + n.dy * spots.face) * k]; });
  var ready = on && names.every(function (n) { return n.w; });
  list.className = ready ? 'on' : '';
  if (ready) names.forEach(function (n) {
    n.gx += (n.tx - n.gx) * step; n.gy += (n.ty - n.gy) * step;
    var x = n.at[0] + n.gx, inside = clamp(x, 8, innerWidth - 8 - n.w); if (Math.abs(x - inside) > 6) cramped = true;
    n.dot.style.transform = 'translate(' + n.at[0] + 'px,' + n.at[1] + 'px)';
    n.tag.style.transform = 'translate(' + inside + 'px,' + (n.at[1] + n.gy) + 'px)';
  });
  // 처음 켤 때, 얼굴 크기가 많이 달라졌을 때, 이름표가 화면 끝에 걸렸을 때만 자리를 다시 정한다. 그 사이에는 번호 옆에 붙어 다닌다.
  if (on && now - asked > 500 && (cramped || Math.abs(Math.log(tall / laid)) > 0.2)) {
    laid = tall; asked = now;
    var area = function (ids, above, below) {
      var x = ids.map(function (i) { return spots.to[i].x * k; }), y = ids.map(function (i) { return spots.to[i].y * k; }), l = Math.min.apply(null, x), w = Math.max.apply(null, x) - l, t = Math.min.apply(null, y) - w * above;
      return { x: l, y: t, w: w, h: Math.max.apply(null, y) + w * below - t, light: ids[0] === 129 };
    };
    send({ t: 'dots', dots: names.map(function (n) { return n.at; }), keep: [area(EYES[0], 0.2, 0.05), area(EYES[1], 0.2, 0.05), area(LIPS, 0, 0), area([129, 358, 4, 2], 0, 0)], w: innerWidth, h: innerHeight - 88 });
  }
}
function tags(all) { all.forEach(function (a, k) { var n = names[k]; if (!n.w) { n.gx = a[0]; n.gy = a[1]; } n.tx = a[0]; n.ty = a[1]; n.w = a[2]; n.tag.style.width = a[2] + 'px'; }); }
function named(on) { naming = on; }
/** 화면을 꽉 채운 영상에서 보이는 부분. 거울처럼 좌우를 뒤집는다. */
function frame() {
  var VW = video.videoWidth, VH = video.videoHeight, A = innerWidth, B = innerHeight, s = Math.max(A / VW, B / VH), w = A / VW / s, h = B / VH / s, k = 640 / Math.max(A, B);
  small.width = Math.round(A * k); small.height = Math.round(B * k);
  ctx.setTransform(-1, 0, 0, 1, small.width, 0);
  ctx.drawImage(video, (1 - w) / 2 * VW, (1 - h) / 2 * VH, w * VW, h * VH, 0, 0, small.width, small.height);
  view = [(1 + w) / 2, (1 - h) / 2, -w, h];
  size(Math.min(1280, Math.max(A, B) * Math.min(2, devicePixelRatio || 1)));
}
function size(long) {
  var k = long / Math.max(innerWidth, innerHeight), w = Math.round(innerWidth * k), h = Math.round(innerHeight * k);
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
}
/** cut 왼쪽은 지금 얼굴, 오른쪽은 예상 얼굴 */
function paint(cut) { glass.draw(spots, { w: small.width, h: small.height }, view, power, cut); }
function look(now) {
  if (!on) return;
  requestAnimationFrame(look);
  if (document.hidden || !guide || !innerWidth || !innerHeight || !video.videoWidth || video.readyState < 2) return;
  if (glide) { var g = (now - glide.at) / glide.ms; split = glide.from + (glide.to - glide.from) * ease(g); if (g >= 1) glide = null; }
  if (video.currentTime !== seen) { seen = video.currentTime; follow(now); } else if (!glide && !held) return;
  mark(); label(now); paint(split);
}
/** 새 장면에서 얼굴을 찾아 변화를 입힐 자리를 정한다. 찾은 장면과 그리는 장면이 같아야 어긋나지 않는다. */
function follow(now) {
  var dt = Math.min(200, now - past), found, want; past = now;
  frame(); glass.take(video);
  try { found = points(finder.detectForVideo(small, performance.now()), small.width, small.height); } catch (e) { return fail('old'); }
  // 잠깐 놓친 것은 앞의 자리를 그대로 쓴다.
  if (found) { met = now; face = calm(found, now); } else if (now - met > 180) face = null;
  want = found ? facing(guide, face) : face ? power : 0;
  power = face ? power + (want - power) * (1 - Math.exp(-dt / 160)) : 0;
  spots = power > 0.01 ? place(mesh, guide, face, power) : null;
  var s = !found ? 'none' : want < 0.5 ? 'turn' : 'good';
  if (s === next && s !== see) { see = s; send({ t: 'see', see: s }); }
  next = s;
  if (!canvas.className) { canvas.className = 'on'; send({ t: 'ready' }); }
  // 처음에는 지금 얼굴에서 예상 얼굴로 스르르 바뀌는 것을 보여 준다.
  if (!swept && see === 'good') { swept = true; line.className = 'on'; slide(0, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1800); }
}
var held = false;
function drag(e) { if (!swept) return; held = true; slide(clamp(e.clientX / innerWidth, 0, 1), 0); }
addEventListener('pointerdown', drag);
addEventListener('pointermove', function (e) { if (held) drag(e); });
['pointerup', 'pointercancel'].forEach(function (n) { addEventListener(n, function () { held = false; }); });

function start() {
  if (on || failed) return;
  on = true; seen = -1; see = next = '';
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return fail('camera');
  navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 }, frameRate: { ideal: 30 } } }).then(function (s) {
    if (!on) return s.getTracks().forEach(function (t) { t.stop(); });
    stream = s; video.srcObject = s;
    s.getVideoTracks()[0].onended = function () { if (on) fail('camera'); };
    video.play().catch(function () {});
    requestAnimationFrame(look);
  }).catch(function (e) { fail(e && e.name === 'NotAllowedError' ? 'denied' : 'camera'); });
}
function stop() {
  on = false;
  if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
  stream = null; video.srcObject = null;
}
/** 보고 있는 장면을 지금 얼굴과 예상 얼굴 두 장으로 남긴다. 얼굴이 막 돌아와 변화가 옅을 때 찍어도 다 입힌다. */
function shoot() {
  var full = on && face ? facing(guide, face) : 0;
  if (full < 0.5) return send({ t: 'photo' });
  power = full; spots = place(mesh, guide, face, power);
  size(clamp(view[3] * video.videoHeight * Math.max(1, innerWidth / innerHeight), 720, 1600));
  var two = [1.1, -1].map(function (cut) { paint(cut); return canvas.toDataURL('image/jpeg', 0.93).split(',')[1]; });
  send({ t: 'photo', before: two[0], after: two[1] });
}
function begin(two, all) { photos = two; names = all; prepare(); }
addEventListener('resize', function () { laid = 0; });
canvas.addEventListener('webglcontextlost', function () { fail('load'); });
addEventListener('message', function (e) {
  if (e.source !== parent) return;
  var d = e.data;
  if (d === 'start') start(); else if (d === 'stop') stop(); else if (d === 'shoot') shoot(); else if (d === 'now' || d === 'made') show(d); else if (d === 'named' || d === 'plain') named(d === 'named'); else if (d && d.photos) begin(d.photos, d.names); else if (d && d.tags) tags(d.tags);
});
send({ t: 'hello' }); start(); load();`,o={wasm:9574032,model:3758596},s='-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',l=(l,c)=>`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><style>\nhtml,body{margin:0;height:100%;background:#000;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\nvideo,canvas{position:absolute;inset:0;width:100%;height:100%}video{object-fit:cover;transform:scaleX(-1)}canvas{opacity:0}canvas.on{opacity:1}\np{position:absolute;inset:0;margin:0;opacity:0;transition:opacity .2s;pointer-events:none}p.on{opacity:1}\nu,s{position:absolute;left:0;top:0;text-decoration:none;text-align:center;white-space:nowrap;font-family:${s}}\nu{margin:-12px;width:20px;height:20px;border:2px solid ${c.onPhoto};border-radius:12px;font-size:12px;line-height:20px;font-weight:800;color:${c.onBrand};background:${c.brand}}\ns{height:30px;border-radius:15px;font-size:14px;line-height:30px;font-weight:700;color:${c.onPhoto};background:${c.scrim}}\ni{position:absolute;left:-1px;top:0;bottom:0;width:2px;background:${c.onPhoto};display:none}i.on{display:block}\ni span{position:absolute;left:-21px;top:50%;width:44px;height:44px;border-radius:22px;background:${c.onPhoto};display:flex;align-items:center;justify-content:center}\nb{position:absolute;top:12px;padding:3px 12px;border-radius:20px;font:700 14px/21px ${s};color:${c.onPhoto};background:${c.scrim};opacity:0}\nb+b{color:${c.onBrand};background:${c.brand}}\n</style></head><body><video playsinline muted autoplay></video><canvas></canvas><p></p><i><span><svg width="32" height="16" viewBox="0 0 48 24" fill="none" stroke="${c.onBrand}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7M33 5l7 7-7 7"/></svg></span></i><b style="left:12px">\uc9c0\uae08</b><b style="right:12px">\uc608\uc0c1</b><script>var BASE=${JSON.stringify(l)},SIZE=${JSON.stringify(o)};${t.engineSource}\n${n}<\/script></body></html>`},829,[830]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"engineSource",{enumerable:!0,get:function(){return t}});const t=String.raw`
var OVAL = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109];
var EYES = [[33, 246, 161, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7], [362, 398, 384, 385, 386, 387, 388, 466, 263, 249, 390, 373, 374, 380, 381, 382]];
var MOUTH = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95];
var LIPS = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146].concat(MOUTH);
var BROWS = [70, 63, 105, 66, 107, 55, 65, 52, 53, 46, 300, 293, 334, 296, 336, 285, 295, 282, 283, 276];
var HOLES = [98, 97, 2, 326, 327, 60, 75, 290, 305, 64, 294, 240, 460, 99, 328, 238, 458];
var SKIN = [50, 280, 101, 330, 205, 425, 151, 199], N = 468;
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function far(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

/** 얼굴 그물. 눈과 입 구멍은 가운데 점으로 메우고, 얼굴 바깥은 고리 셋으로 원래 화면과 잇는다. */
function makeMesh(edges) {
  var index = [], extra = [], i;
  for (i = 0; i < edges.length; i += 3) index.push(edges[i].start, edges[i + 1].start, edges[i + 2].start);
  function add(e) { extra.push(e); return N + extra.length - 1; }
  EYES.concat([MOUTH]).forEach(function (loop) {
    var rim = loop.map(function (p) { return add({ same: p }); }), mid = add({ mid: loop });
    rim.forEach(function (p, k) { index.push(p, rim[(k + 1) % rim.length], mid); });
  });
  // 고리마다 [크기, 따라 움직이는 몫, 색을 입히는 몫]. 이마와 목은 피부가 이어지므로 넓게, 볼 옆은 배경이므로 좁게 잇는다.
  var top = [[1.15, 0.8, 1], [1.36, 0.35, 0.9], [1.62, 0, 0]], neck = [[1.08, 0.8, 1], [1.3, 0.35, 0.8], [1.62, 0, 0]], cheek = [[1.05, 0.85, 0.5], [1.16, 0.45, 0], [1.5, 0, 0]];
  var rings = [0, 1, 2].map(function (r) {
    return OVAL.map(function (p, k) {
      var a = Math.min(k, 36 - k) / 18, side = clamp(Math.min(a - 0.2, 0.78 - a) / 0.12, 0, 1), skin = (a > 0.5 ? neck : top)[r];
      var v = skin.map(function (x, j) { return x + (cheek[r][j] - x) * side; });
      return add({ ring: p, s: v[0], d: v[1], k: v[2], far: [0.6, 1, 1][r] });
    });
  });
  [OVAL].concat(rings).forEach(function (a, r, all) {
    var b = all[r + 1];
    if (b) a.forEach(function (p, k) { var n = (k + 1) % a.length; index.push(p, a[n], b[k], a[n], b[n], b[k]); });
  });
  return { index: index, extra: extra, size: N + extra.length };
}
/** 특징점에 구멍과 고리의 점을 더한다. */
function fill(mesh, p, z) {
  var c = { x: (p[234].x + p[454].x) / 2, y: (p[10].y + p[152].y) / 2 };
  return p.slice(0, N).concat(mesh.extra.map(function (e) {
    if (e.same !== undefined) return p[e.same];
    if (e.mid) { var m = { x: 0, y: 0, z: 0 }; e.mid.forEach(function (i) { m.x += p[i].x; m.y += p[i].y; m.z += p[i].z; }); return { x: m.x / e.mid.length, y: m.y / e.mid.length, z: m.z / e.mid.length }; }
    var q = p[e.ring]; return { x: c.x + (q.x - c.x) * e.s, y: c.y + (q.y - c.y) * e.s, z: z };
  }));
}
/** 두 눈을 잇는 방향과 이마에서 턱까지의 방향 */
function axes(p) {
  return { ex: (p[362].x + p[263].x - p[33].x - p[133].x) / 2, ey: (p[362].y + p[263].y - p[33].y - p[133].y) / 2, vx: p[152].x - p[10].x, vy: p[152].y - p[10].y };
}
/** 얼굴 너비 */
function wide(p) { return far(p[234], p[454]); }
/** 눈을 뜬 정도 */
function opened(p, e) { var l = EYES[e]; return far(p[l[4]], p[l[12]]) / far(p[l[0]], p[l[8]]); }
/** 고개 방향(라디안). 정면이면 0에 가깝다. */
function pose(p) {
  return { yaw: Math.atan2(p[454].z - p[234].z, p[454].x - p[234].x), pitch: Math.atan2(p[152].z - p[10].z, p[152].y - p[10].y), roll: Math.atan2(p[263].y - p[33].y, p[263].x - p[33].x) };
}
/** 원본과 예상 사진에서 점마다 옮길 거리와 색을 입히는 방법을 정한다. */
function plan(mesh, before, after) {
  var f = wide(before), b = fill(mesh, before, 0), i, n;
  var near = function (i, ids, r) { var m = 1e9; ids.forEach(function (j) { m = Math.min(m, far(before[i], before[j])); }); return clamp(m / (f * r), 0, 1); };
  var shift = []; for (i = 0; i < N; i++) shift.push({ x: after[i].x - before[i].x, y: after[i].y - before[i].y });
  // 이목구비는 그대로 두고, 볼과 턱은 이웃과 고르게 움직이게 한다.
  var hold = LIPS.concat(EYES[0], EYES[1], [98, 327, 2, 129, 358, 4, 1, 64, 294]), next = shift.map(function () { return []; });
  for (i = 0; i < mesh.index.length; i += 3) { var t = mesh.index.slice(i, i + 3); if (Math.max(t[0], t[1], t[2]) < N) t.forEach(function (a) { t.forEach(function (c) { if (a !== c && next[a].indexOf(c) < 0) next[a].push(c); }); }); }
  var loose = shift.map(function (_, i) { return near(i, hold, 0.09) * 0.6; });
  for (n = 0; n < 4; n++) shift = shift.map(function (s, i) {
    var x = 0, y = 0, l = next[i].length; next[i].forEach(function (j) { x += shift[j].x / l; y += shift[j].y / l; });
    return { x: s.x + (x - s.x) * loose[i], y: s.y + (y - s.y) * loose[i] };
  });
  var c = { x: (before[234].x + before[454].x) / 2, y: (before[10].y + before[152].y) / 2 }, ca = { x: (after[234].x + after[454].x) / 2, y: (after[10].y + after[152].y) / 2 };
  // 얼굴선 바로 위에는 배경과 머리카락이 섞이므로, 색은 조금 안쪽 피부에서 가져온다.
  var inside = function (p, c, i) { return { x: c.x + (p[i].x - c.x) * 0.93, y: c.y + (p[i].y - c.y) * 0.93 }; };
  var a = fill(mesh, after, 0), how = [], from = [], to = [], blink = [];
  for (i = 0; i < mesh.size; i++) {
    var e = mesh.extra[i - N], edge = e ? e.ring : OVAL.indexOf(i) < 0 ? undefined : i;
    if (e) shift.push(e.ring !== undefined ? { x: shift[e.ring].x * e.d, y: shift[e.ring].y * e.d } : { x: a[i].x - b[i].x, y: a[i].y - b[i].y });
    from.push(edge === undefined ? b[i] : inside(before, c, edge)); to.push(edge === undefined ? a[i] : inside(after, ca, edge));
    // k: 색을 입히는 몫, lod: 색의 고운 정도, soft: 피부를 고르게 하는 몫, mask: 피부색인 곳에만, far: 얼굴 전체의 색 차이를 쓰는 몫
    if (e) how.push(e.ring === undefined ? { k: 0, lod: 1.8, soft: 0, mask: 0, far: 0 } : { k: e.k, lod: 3, soft: e.k, mask: 1, far: e.far });
    else { var eye = near(i, EYES[0].concat(EYES[1]), 0.09); how.push({ k: 1, lod: 0.6 + 2.4 * Math.max(eye * near(i, LIPS, 0.05), 1 - near(i, HOLES, 0.05)), soft: Math.min(near(i, EYES[0].concat(EYES[1]), 0.05), near(i, BROWS, 0.03), near(i, LIPS, 0.04), near(i, [98, 327, 2, 129, 358], 0.03)), mask: edge === undefined ? 0 : 1, far: edge === undefined ? 0 : 0.5 }); }
    var spot = e ? (e.mid ? e.mid[0] : e.same !== undefined ? e.same : -1) : i;
    blink.push([0, 1].map(function (k) { return spot < 0 ? 0 : 1 - near(spot, EYES[k], 0.1); }));
  }
  return { shift: shift, from: from, to: to, how: how, blink: blink, axes: axes(before), open: [opened(before, 0), opened(before, 1)], pose: pose(before), face: f };
}
/** 사진에서 잰 이동을 지금 얼굴의 크기와 방향에 맞춘 자리. 눈을 감으면 눈가는 옮기지 않는다. */
function place(mesh, plan, live, amount) {
  // 고리는 얼굴 뒤에 둔다. 고개를 돌려도 볼을 덮지 않는다.
  var p = fill(mesh, live, 1e6), a = axes(live), b = plan.axes, D = b.ex * b.vy - b.ey * b.vx;
  var m = [(a.ex * b.vy - a.vx * b.ey) / D, (a.vx * b.ex - a.ex * b.vx) / D, (a.ey * b.vy - a.vy * b.ey) / D, (a.vy * b.ex - a.ey * b.vx) / D];
  var shut = [0, 1].map(function (k) { return 1 - clamp((opened(live, k) / plan.open[k] - 0.35) / 0.4, 0, 1); });
  return { face: wide(live), from: p, to: p.map(function (q, i) { var s = plan.shift[i], k = amount * (1 - Math.max(plan.blink[i][0] * shut[0], plan.blink[i][1] * shut[1])); return { x: q.x + (m[0] * s.x + m[1] * s.y) * k, y: q.y + (m[2] * s.x + m[3] * s.y) * k, z: q.z }; }) };
}
/** 고개를 많이 돌리면 변화를 서서히 거둔다. 1이면 그대로, 0이면 원래 얼굴. */
function facing(plan, live) {
  var p = pose(live), d = 180 / Math.PI, y = Math.abs(p.yaw - plan.pose.yaw) * d, t = Math.abs(p.pitch - plan.pose.pitch) * d;
  return Math.min(clamp((40 - y) / 14, 0, 1), clamp((34 - t) / 12, 0, 1));
}
/** 떨림을 줄인다. 천천히 움직일 때만 많이 누르고, 빨리 움직이면 바로 따라간다(1유로 필터). */
function steady() {
  var last = null, speed = null, at = 0;
  return function (p, now) {
    var dt = (now - at) / 1000, f = wide(p); at = now;
    if (!last || dt > 0.4 || dt <= 0 || far(p[4], last[4]) > f * 0.5) { last = p; speed = 0; return p; }
    var alpha = function (hz) { var r = 2 * Math.PI * hz * dt; return r / (r + 1); }, move = 0;
    // 얼굴선을 네 토막으로 나눠 평균을 내면, 점마다 제각각인 떨림은 지워지고 진짜 움직임만 남는다.
    for (var s = 0; s < 36; s += 9) { var x = 0, y = 0; OVAL.slice(s, s + 9).forEach(function (i) { x += (p[i].x - last[i].x) / 9; y += (p[i].y - last[i].y) / 9; }); move += Math.hypot(x, y) / 4; }
    speed += (move / f / dt - speed) * alpha(2);
    var k = alpha(1.6 + 60 * speed);
    last = p.map(function (q, i) { var o = last[i], own = Math.max(k, Math.min(1, far(q, o) / f * 25)); return { x: o.x + (q.x - o.x) * own, y: o.y + (q.y - o.y) * own, z: o.z + (q.z - o.z) * k }; });
    return last;
  };
}
/** 화면에 그리는 유리. 사진 두 장의 색 차이를 지금 얼굴에 곱한다. */
function makeGlass(canvas, mesh) {
  var gl = canvas.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: false }), V = mesh.size + 4, count = mesh.index.length + 6;
  if (!gl) return null;
  function shader(type, text) { var s = gl.createShader(type); gl.shaderSource(s, '#version 300 es\nprecision highp float;' + text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
  var prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, 'in vec3 to;in vec2 from,ub,ua;in vec4 how;in float away;out vec2 vf,vb,va;out vec4 vh;out float vw;flat out vec3 tone;uniform sampler2D live;uniform vec2 skin[8];uniform vec4 view;' +
    'void main(){gl_Position=vec4(to.x*2.-1.,1.-to.y*2.,to.z,1.);vf=from*view.zw+view.xy;vb=ub;va=ua;vh=how;vw=away;tone=vec3(0.);for(int i=0;i<8;i++)tone+=textureLod(live,skin[i]*view.zw+view.xy,0.).rgb/8.;}'));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, 'in vec2 vf,vb,va;in vec4 vh;in float vw;flat in vec3 tone;out vec4 o;uniform sampler2D live,was,now;uniform vec4 view;uniform vec2 px,size;uniform vec3 gain;uniform float face,power,split;' +
    'vec3 ratio(float lod){return (textureLod(now,va,lod).rgb+.04)/(textureLod(was,vb,lod).rgb+.04);}' +
    // 큰 흐름은 그대로 따르고, 잔 무늬는 어두워지는 쪽(쌍꺼풀 선)만 많이 허락한다. 밝은 줄이 덧그려지지 않는다.
    'float skinny(vec3 c){float r=c.r/max(.05,c.r+c.g+c.b)-tone.r/max(.05,tone.r+tone.g+tone.b),l=dot(c,vec3(.3,.6,.1))/max(.05,dot(tone,vec3(.3,.6,.1)));return smoothstep(-.045,-.012,r)*(1.-smoothstep(.1,.17,r))*smoothstep(.35,.6,l);}' +
    'void main(){vec2 at=gl_FragCoord.xy/size;if(at.x<split){o=vec4(texture(live,vec2(at.x,1.-at.y)*view.zw+view.xy).rgb,1.);return;}' +
    'vec3 c=texture(live,vf).rgb;float own=vh.w>0.?mix(1.,skinny(c),vh.w):1.,soft=vh.z*power*own;' +
    // 잡티: 둘레가 고른 피부인데 가운데만 다르면 둘레 색으로 맞추고, 결은 조금 남긴다.
    'if(soft>0.){vec3 s=vec3(0.);float q=0.,m=0.,n=0.;for(int i=0;i<14;i++){float a=float(i)*.4488;vec3 t=texture(live,vf+vec2(cos(a),sin(a))*face*(i%2==0?.013:.024)*px).rgb;float l=dot(t,vec3(.3,.6,.1)),w=exp(l*9.);s+=t*w;n+=w;q+=l*l;m+=l;}s/=n;m/=14.;float rough=sqrt(max(0.,q/14.-m*m))/max(.1,m);c=mix(c,s+(c-s)*.35,soft*(1.-smoothstep(.08,.18,rough)));}' +
    'if(vh.x>0.){vec3 big=gain*clamp(ratio(vh.y+2.2)/gain,.7,1.3),r=big*clamp(ratio(vh.y)/big,.6,mix(1.1,1.03,smoothstep(1.,2.5,vh.y)));c*=mix(vec3(1.),mix(r,gain,vw),vh.x*power*own);}o=vec4(c,1.);}'));
  gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog)); gl.useProgram(prog);
  function set(name) { return gl.getUniformLocation(prog, name); }
  function buffer(name, size) { var b = gl.createBuffer(), data = new Float32Array(V * size), l = gl.getAttribLocation(prog, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); return { data: data, send: function () { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data); } }; }
  var to = buffer('to', 3), from = buffer('from', 2), ub = buffer('ub', 2), ua = buffer('ua', 2), how = buffer('how', 4), away = buffer('away', 1), S = mesh.size;
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([S, S + 1, S + 2, S + 1, S + 3, S + 2].concat(mesh.index)), gl.STATIC_DRAW);
  function texture(unit, mip) { var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (p) { gl.texParameteri(gl.TEXTURE_2D, p[0], p[1]); }); return t; }
  texture(0); var pics = [texture(1, true), texture(2, true)]; gl.uniform1i(set('live'), 0); gl.uniform1i(set('was'), 1); gl.uniform1i(set('now'), 2);
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
  function quad(flip) { [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (p, i) { var v = S + i; to.data.set([p[0], p[1], 0.99], v * 3); from.data.set([p[0], flip ? 1 - p[1] : p[1]], v * 2); how.data.set([0, 0, flip ? 1 : 0, 0], v * 4); }); }
  return {
    /** 원본과 예상 사진을 넣는다. 잡티를 먼저 빼서, 사진 속 점이 지금 얼굴에 얼룩으로 남지 않게 한다. gain은 얼굴 전체의 색 차이다. */
    photos: function (images, plan, W, H, gain) {
      plan.from.forEach(function (p, i) { ub.data[i * 2] = p.x / W; ub.data[i * 2 + 1] = p.y / H; }); plan.to.forEach(function (p, i) { ua.data[i * 2] = p.x / W; ua.data[i * 2 + 1] = p.y / H; });
      plan.how.forEach(function (h, i) { how.data.set([h.k, h.lod, h.soft, h.mask], i * 4); away.data[i] = h.far; });
      quad(true); [to, from, ub, ua, how, away].forEach(function (b) { b.send(); });
      var frame = gl.createFramebuffer(); gl.disable(gl.DEPTH_TEST); gl.viewport(0, 0, W, H);
      gl.uniform4f(set('view'), 0, 0, 1, 1); gl.uniform2f(set('px'), 1 / W, 1 / H); gl.uniform2f(set('size'), W, H); gl.uniform1f(set('face'), plan.face); gl.uniform1f(set('power'), 1); gl.uniform1f(set('split'), -1); gl.uniform3fv(set('gain'), gain);
      images.forEach(function (img, i) {
        gl.activeTexture(gl.TEXTURE1 + i); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.generateMipmap(gl.TEXTURE_2D); gl.bindTexture(gl.TEXTURE_2D, null);
        gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, pics[i], 0);
        gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
        gl.activeTexture(gl.TEXTURE1 + i); gl.bindTexture(gl.TEXTURE_2D, pics[i]); gl.generateMipmap(gl.TEXTURE_2D);
      });
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(frame); gl.enable(gl.DEPTH_TEST); quad(false); how.send();
    },
    /** 영상을 유리에 올린다. */
    take: function (image) { gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); },
    /** spots는 place의 결과이고 frame은 그 자리를 잰 그림의 크기다. view는 영상에서 보이는 부분 [x, y, 너비, 높이](0~1)이고, 너비가 음수면 좌우를 뒤집는다. split 왼쪽은 원래 얼굴이다. */
    draw: function (spots, frame, view, power, split) {
      var w = canvas.width, h = canvas.height, on = spots && power > 0; gl.viewport(0, 0, w, h);
      if (on) {
        var p = spots.from, q = spots.to; for (var i = 0; i < S; i++) { from.data[i * 2] = p[i].x / frame.w; from.data[i * 2 + 1] = p[i].y / frame.h; to.data[i * 3] = q[i].x / frame.w; to.data[i * 3 + 1] = q[i].y / frame.h; to.data[i * 3 + 2] = clamp(q[i].z / frame.w, -0.9, 0.9); }
        gl.uniform1f(set('face'), spots.face); gl.uniform2fv(set('skin'), SKIN.reduce(function (o, i) { return o.concat(p[i].x / frame.w, p[i].y / frame.h); }, []));
      }
      from.send(); to.send(); gl.uniform4fv(set('view'), view); gl.uniform2f(set('px'), view[2] / frame.w, view[3] / frame.h); gl.uniform2f(set('size'), w, h); gl.uniform1f(set('power'), power); gl.uniform1f(set('split'), split);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.drawElements(gl.TRIANGLES, on ? count : 6, gl.UNSIGNED_SHORT, 0);
    },
    lost: function () { return gl.isContextLost(); },
  };
}
/** 두 사진에서 볼과 이마의 색이 얼마나 달라졌는지 */
function gainOf(before, after, was, now) {
  var mean = function (d, p) { var t = [0, 0, 0], n = 0; SKIN.forEach(function (i) { for (var y = -3; y <= 3; y++) for (var x = -3; x <= 3; x++) { var a = (clamp(Math.round(p[i].y) + y, 0, d.height - 1) * d.width + clamp(Math.round(p[i].x) + x, 0, d.width - 1)) * 4; for (var c = 0; c < 3; c++) t[c] += d.data[a + c]; n++; } }); return t.map(function (v) { return v / n / 255 + 0.03; }); };
  var b = mean(was, before), a = mean(now, after); return a.map(function (v, c) { return clamp(v / b[c], 0.6, 1.6); });
}`},830,[]);