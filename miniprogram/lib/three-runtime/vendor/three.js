"use strict";var Cm=Object.create;var Va=Object.defineProperty;var Pm=Object.getOwnPropertyDescriptor;var Im=Object.getOwnPropertyNames;var Lm=Object.getPrototypeOf,Dm=Object.prototype.hasOwnProperty;var Nm=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Cc=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Pc=(i,e)=>{for(var t in e)Va(i,t,{get:e[t],enumerable:!0})},cf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Im(e))!Dm.call(i,r)&&r!==t&&Va(i,r,{get:()=>e[r],enumerable:!(n=Pm(e,r))||n.enumerable});return i};var Ha=(i,e,t)=>(t=i!=null?Cm(Lm(i)):{},cf(e||!i||!i.__esModule?Va(t,"default",{value:i,enumerable:!0}):t,i)),Um=i=>cf(Va({},"__esModule",{value:!0}),i);var yf=Cc((bs,Ms)=>{"use strict";fe();Object.defineProperty(bs,"__esModule",{value:!0});var mf=new WeakMap,Ic=new WeakMap;function Mt(i){let e=mf.get(i);return console.assert(e!=null,"'this' is expected an Event object, but got",i),e}function uf(i){if(i.passiveListener!=null){typeof console!="undefined"&&typeof console.error=="function"&&console.error("Unable to preventDefault inside passive event listener invocation.",i.passiveListener);return}i.event.cancelable&&(i.canceled=!0,typeof i.event.preventDefault=="function"&&i.event.preventDefault())}function br(i,e){mf.set(this,{eventTarget:i,event:e,eventPhase:2,currentTarget:i,canceled:!1,stopped:!1,immediateStopped:!1,passiveListener:null,timeStamp:e.timeStamp||Date.now()}),Object.defineProperty(this,"isTrusted",{value:!1,enumerable:!0});let t=Object.keys(e);for(let n=0;n<t.length;++n){let r=t[n];r in this||Object.defineProperty(this,r,gf(r))}}br.prototype={get type(){return Mt(this).event.type},get target(){return Mt(this).eventTarget},get currentTarget(){return Mt(this).currentTarget},composedPath(){let i=Mt(this).currentTarget;return i==null?[]:[i]},get NONE(){return 0},get CAPTURING_PHASE(){return 1},get AT_TARGET(){return 2},get BUBBLING_PHASE(){return 3},get eventPhase(){return Mt(this).eventPhase},stopPropagation(){let i=Mt(this);i.stopped=!0,typeof i.event.stopPropagation=="function"&&i.event.stopPropagation()},stopImmediatePropagation(){let i=Mt(this);i.stopped=!0,i.immediateStopped=!0,typeof i.event.stopImmediatePropagation=="function"&&i.event.stopImmediatePropagation()},get bubbles(){return!!Mt(this).event.bubbles},get cancelable(){return!!Mt(this).event.cancelable},preventDefault(){uf(Mt(this))},get defaultPrevented(){return Mt(this).canceled},get composed(){return!!Mt(this).event.composed},get timeStamp(){return Mt(this).timeStamp},get srcElement(){return Mt(this).eventTarget},get cancelBubble(){return Mt(this).stopped},set cancelBubble(i){if(!i)return;let e=Mt(this);e.stopped=!0,typeof e.event.cancelBubble=="boolean"&&(e.event.cancelBubble=!0)},get returnValue(){return!Mt(this).canceled},set returnValue(i){i||uf(Mt(this))},initEvent(){}};Object.defineProperty(br.prototype,"constructor",{value:br,configurable:!0,writable:!0});typeof window!="undefined"&&typeof window.Event!="undefined"&&(Object.setPrototypeOf(br.prototype,window.Event.prototype),Ic.set(window.Event.prototype,br));function gf(i){return{get(){return Mt(this).event[i]},set(e){Mt(this).event[i]=e},configurable:!0,enumerable:!0}}function Fm(i){return{value(){let e=Mt(this).event;return e[i].apply(e,arguments)},configurable:!0,enumerable:!0}}function Om(i,e){let t=Object.keys(e);if(t.length===0)return i;function n(r,s){i.call(this,r,s)}n.prototype=Object.create(i.prototype,{constructor:{value:n,configurable:!0,writable:!0}});for(let r=0;r<t.length;++r){let s=t[r];if(!(s in i.prototype)){let o=typeof Object.getOwnPropertyDescriptor(e,s).value=="function";Object.defineProperty(n.prototype,s,o?Fm(s):gf(s))}}return n}function xf(i){if(i==null||i===Object.prototype)return br;let e=Ic.get(i);return e==null&&(e=Om(xf(Object.getPrototypeOf(i)),i),Ic.set(i,e)),e}function Bm(i,e){let t=xf(Object.getPrototypeOf(e));return new t(i,e)}function zm(i){return Mt(i).immediateStopped}function km(i,e){Mt(i).eventPhase=e}function Vm(i,e){Mt(i).currentTarget=e}function hf(i,e){Mt(i).passiveListener=e}var vf=new WeakMap,ff=1,df=2,Ga=3;function Wa(i){return i!==null&&typeof i=="object"}function _s(i){let e=vf.get(i);if(e==null)throw new TypeError("'this' is expected an EventTarget object, but got another value.");return e}function Hm(i){return{get(){let t=_s(this).get(i);for(;t!=null;){if(t.listenerType===Ga)return t.listener;t=t.next}return null},set(e){typeof e!="function"&&!Wa(e)&&(e=null);let t=_s(this),n=null,r=t.get(i);for(;r!=null;)r.listenerType===Ga?n!==null?n.next=r.next:r.next!==null?t.set(i,r.next):t.delete(i):n=r,r=r.next;if(e!==null){let s={listener:e,listenerType:Ga,passive:!1,once:!1,next:null};n===null?t.set(i,s):n.next=s}},configurable:!0,enumerable:!0}}function Lc(i,e){Object.defineProperty(i,`on${e}`,Hm(e))}function pf(i){function e(){En.call(this)}e.prototype=Object.create(En.prototype,{constructor:{value:e,configurable:!0,writable:!0}});for(let t=0;t<i.length;++t)Lc(e.prototype,i[t]);return e}function En(){if(this instanceof En){vf.set(this,new Map);return}if(arguments.length===1&&Array.isArray(arguments[0]))return pf(arguments[0]);if(arguments.length>0){let i=new Array(arguments.length);for(let e=0;e<arguments.length;++e)i[e]=arguments[e];return pf(i)}throw new TypeError("Cannot call a class as a function")}En.prototype={addEventListener(i,e,t){if(e==null)return;if(typeof e!="function"&&!Wa(e))throw new TypeError("'listener' should be a function or an object.");let n=_s(this),r=Wa(t),a=(r?!!t.capture:!!t)?ff:df,o={listener:e,listenerType:a,passive:r&&!!t.passive,once:r&&!!t.once,next:null},l=n.get(i);if(l===void 0){n.set(i,o);return}let c=null;for(;l!=null;){if(l.listener===e&&l.listenerType===a)return;c=l,l=l.next}c.next=o},removeEventListener(i,e,t){if(e==null)return;let n=_s(this),s=(Wa(t)?!!t.capture:!!t)?ff:df,a=null,o=n.get(i);for(;o!=null;){if(o.listener===e&&o.listenerType===s){a!==null?a.next=o.next:o.next!==null?n.set(i,o.next):n.delete(i);return}a=o,o=o.next}},dispatchEvent(i){if(i==null||typeof i.type!="string")throw new TypeError('"event.type" should be a string.');let e=_s(this),t=i.type,n=e.get(t);if(n==null)return!0;let r=Bm(this,i),s=null;for(;n!=null;){if(n.once?s!==null?s.next=n.next:n.next!==null?e.set(t,n.next):e.delete(t):s=n,hf(r,n.passive?n.listener:null),typeof n.listener=="function")try{n.listener.call(this,r)}catch(a){typeof console!="undefined"&&typeof console.error=="function"&&console.error(a)}else n.listenerType!==Ga&&typeof n.listener.handleEvent=="function"&&n.listener.handleEvent(r);if(zm(r))break;n=n.next}return hf(r,null),km(r,0),Vm(r,null),!r.defaultPrevented}};Object.defineProperty(En.prototype,"constructor",{value:En,configurable:!0,writable:!0});typeof window!="undefined"&&typeof window.EventTarget!="undefined"&&Object.setPrototypeOf(En.prototype,window.EventTarget.prototype);bs.defineEventAttribute=Lc;bs.EventTarget=En;bs.default=En;Ms.exports=En;Ms.exports.EventTarget=Ms.exports.default=En;Ms.exports.defineEventAttribute=Lc});var bf=Cc((Ts,Ss)=>{"use strict";fe();Object.defineProperty(Ts,"__esModule",{value:!0});var Dc=yf(),bi=class extends Dc.EventTarget{constructor(){throw super(),new TypeError("AbortSignal cannot be constructed directly")}get aborted(){let e=Xa.get(this);if(typeof e!="boolean")throw new TypeError(`Expected 'this' to be an 'AbortSignal' object, but got ${this===null?"null":typeof this}`);return e}};Dc.defineEventAttribute(bi.prototype,"abort");function Gm(){let i=Object.create(bi.prototype);return Dc.EventTarget.call(i),Xa.set(i,!1),i}function Wm(i){Xa.get(i)===!1&&(Xa.set(i,!0),i.dispatchEvent({type:"abort"}))}var Xa=new WeakMap;Object.defineProperties(bi.prototype,{aborted:{enumerable:!0}});typeof Symbol=="function"&&typeof Symbol.toStringTag=="symbol"&&Object.defineProperty(bi.prototype,Symbol.toStringTag,{configurable:!0,value:"AbortSignal"});var Si=class{constructor(){Mf.set(this,Gm())}get signal(){return _f(this)}abort(){Wm(_f(this))}},Mf=new WeakMap;function _f(i){let e=Mf.get(i);if(e==null)throw new TypeError(`Expected 'this' to be an 'AbortController' object, but got ${i===null?"null":typeof i}`);return e}Object.defineProperties(Si.prototype,{signal:{enumerable:!0},abort:{enumerable:!0}});typeof Symbol=="function"&&typeof Symbol.toStringTag=="symbol"&&Object.defineProperty(Si.prototype,Symbol.toStringTag,{configurable:!0,value:"AbortController"});Ts.AbortController=Si;Ts.AbortSignal=bi;Ts.default=Si;Ss.exports=Si;Ss.exports.AbortController=Ss.exports.default=Si;Ss.exports.AbortSignal=bi});var Sf,Nc,Ve,Ze,fe=Nm(()=>{"use strict";Sf=Ha(bf(),1),Nc=class{constructor(e="utf-8"){if(!/^utf-?8$/i.test(e))throw new Error("Lab decoder only supports UTF-8")}decode(e=new Uint8Array){let t=ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e),n="";for(let r=0;r<t.length;r++)n+="%"+t[r].toString(16).padStart(2,"0");return decodeURIComponent(n).replace(/^\uFEFF/,"")}},Ve=typeof globalThis.TextDecoder=="function"?globalThis.TextDecoder:Nc,Ze=typeof globalThis.AbortController=="function"?globalThis.AbortController:Sf.AbortController});var lc=Cc((m1,cm)=>{"use strict";fe();var FM=["position.x","position.y","position.z","rotation.x","rotation.y","rotation.z","scale.x","scale.y","scale.z"],qh=i=>({x:i[0],y:i[1],z:i[2]}),$p=Object.freeze([0,1.5,2]);function OM(i,e,t=$p){for(let l of[i,e,t])if(!Array.isArray(l)||l.length!==3||!l.every(Number.isFinite))throw new Error("Scene placement requires finite three-component vectors");if(e[0]===0&&e[2]===0)throw new Error("Camera forward must have a horizontal direction");if(t[0]===0&&t[2]===0)throw new Error("Viewer position must have a nonzero horizontal distance");let n=Math.atan2(-e[0],-e[2]),r=Math.atan2(t[0],t[2]),s=n-r||0,a=Math.cos(s),o=Math.sin(s);return{position:[i[0]-(a*t[0]+o*t[2]),i[1]-t[1],i[2]-(-o*t[0]+a*t[2])],yaw:s}}function em(i){return{position:qh(i.position),rotation:qh(i.rotation),scale:qh(i.scale)}}function tm(i,e){i.position.set(e.position.x,e.position.y,e.position.z),i.rotation.set(e.rotation.x,e.rotation.y,e.rotation.z,"XYZ"),i.scale.set(e.scale.x,e.scale.y,e.scale.z)}var Jp=(i,e,t)=>3*(1-i)*(1-i)*i*e+3*(1-i)*i*i*t+i*i*i;function oc(i,e,t){if(!i||!i.length)return t;if(e<=i[0].time)return i[0].value;let n=0,r=i.length;for(;n<r;){let d=n+r>>>1;i[d].time<=e?n=d+1:r=d}let s=i[n-1],a=i[n];if(!a||e===s.time||!s.connectedRight)return s.value;let o=(e-s.time)/(a.time-s.time),l=s.handles[2],c=s.handles[3],h=a.handles[0],f=a.handles[1],u=o;if(l!==c||h!==f){let d=0,g=1;for(let x=0;x<32;x++){let m=(d+g)/2;Jp(m,l,h)<o?d=m:g=m}u=Jp((d+g)/2,c,f)}return s.value+(a.value-s.value)*u}function nm(i,e){let t=em(i);for(let n of FM){let[r,s]=n.split(".");t[r][s]=oc(i.tracks&&i.tracks[n],e,t[r][s])}return t}function BM(i,e,t){let n=Math.max(0,i-e.startSeconds);return t>0?e.loop?n%t:Math.min(n,t):0}function im(i,e,t=null){let n=i.timing;if(!n)return{visible:!0,opacity:1,localTime:Math.max(0,e)};let r=n.startSeconds,s=n.endSeconds===null?t===null?1/0:t:n.endSeconds,a=Math.max(0,e-r),o=e>=r&&e<s,l=n.fadeInSeconds>0?a/n.fadeInSeconds:1,c=n.fadeOutSeconds>0?(s-e)/n.fadeOutSeconds:1;return{visible:o,opacity:o?Math.max(0,Math.min(1,l,c)):0,localTime:a}}var rm=i=>Number.isFinite(i)?Math.max(0,Math.min(1,i)):1;function sm(i,e){return rm(oc(i.tracks&&i.tracks.opacity,e,i.opacity===void 0?1:i.opacity))}function zM(i,e){return rm(oc(i.tracks&&i.tracks.volume,e,i.media&&i.media.volume!==void 0?i.media.volume:1))}function am(i,e,t=null){let n=im(i,e,t);return n.opacity*=sm(i,e),n}var ac=i=>i&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&Number.isFinite(i.z);function kM(i,e,t){if(!i||!i.enabled)return{gain:1,pan:0};if(!ac(e)||!t||!ac(t.position)||!ac(t.forward)||!ac(t.up))return{gain:0,pan:0};let n=Number.isFinite(i.refDistance)&&i.refDistance>0?i.refDistance:1,r=Number.isFinite(i.maxDistance)?Math.max(n,i.maxDistance):Math.max(n,30),s=Number.isFinite(i.rolloffFactor)?Math.max(0,i.rolloffFactor):1,a=e.x-t.position.x,o=e.y-t.position.y,l=e.z-t.position.z,c=Math.hypot(a,o,l),h=Math.max(n,Math.min(r,c)),f=n/(n+s*(h-n)),u=t.forward,d=t.up,g=u.y*d.z-u.z*d.y,x=u.z*d.x-u.x*d.z,m=u.x*d.y-u.y*d.x,p=Math.hypot(g,x,m),y=c>1e-8&&p>1e-8?Math.max(-1,Math.min(1,(a*g+o*x+l*m)/(c*p))):0;return{gain:f,pan:y}}function VM(i,e={trimStartSeconds:0,trimEndSeconds:null,playbackRate:1,loop:!1},t,n){let r=Number.isFinite(n)&&n>=0?n:1/0,s=Math.min(r,e.trimStartSeconds),o=Math.max(s,Math.min(r,e.trimEndSeconds===null?1/0:e.trimEndSeconds))-s;if(o<=0)return s;let l=Math.max(0,i-(t?t.startSeconds:0));return s+(e.loop&&Number.isFinite(o)?l%o:Math.min(l,o))}var om=5,lm=2;function HM(i,e,t=null,n=!1){let r=[],s=[];for(let a of i){let o=a.timing?a.timing.startSeconds:0,l=Math.min(a.timing&&a.timing.endSeconds!==null?a.timing.endSeconds:1/0,t===null?1/0:t);if(o>=l)continue;if(am(a,e,t).visible){r.push(a.id);continue}let c=o>e?o-e:n&&t>0?t-e+o:1/0;c>=0&&c<=om&&s.push({id:a.id,delay:c})}return s.sort((a,o)=>a.delay-o.delay),r.concat(s.slice(0,lm).map(a=>a.id))}var Qp=i=>new Map([...i.groups||[],...i.instances].map(e=>[e.id,e]));function GM({content:i}){let e=i,t=0,n=!1,r=!!i.loop,s=!1,a=Qp(e),o=new Set,l=new Map,c=()=>e.durationSeconds,h=d=>{let g=a.get(d);return g?nm(g,t):void 0};function f(){if(!s){for(let[d,g]of l){let x=h(d);if(x)for(let m of g)m(x)}for(let d of o)d()}}let u={get time(){return t},get playing(){return n},get duration(){return c()},get looping(){return r},sample:h,sync(d){if(!s){e=d,a=Qp(d);for(let g of l.keys())a.has(g)||l.delete(g);c()!==null&&(t=Math.min(t,c())),c()!==null&&t>=c()&&(n=!1),f()}},subscribe(d){return s?()=>{}:(o.add(d),d(),()=>o.delete(d))},observe(d,g){if(s)return()=>{};let x=h(d);if(!x)throw new Error(`Unknown scene node: ${d}`);let m=l.get(d);return m||l.set(d,m=new Set),m.add(g),g(x),()=>{m.delete(g),!m.size&&l.get(d)===m&&l.delete(d)}},bind(d,g){return u.observe(d,x=>tm(g,x))},seek(d){s||!Number.isFinite(d)||(n=!1,t=Math.max(0,Math.min(c()===null?1/0:c(),d)),f())},pause(){s||(n=!1,f())},play(d=e.loop){s||(c()!==null&&t>=c()&&(t=0),r=d,n=!0,f())},advance(d){s||!n||!Number.isFinite(d)||d<0||(t+=d,c()!==null&&t>=c()&&(r?t%=c():(t=c(),n=!1)),f())},dispose(){s=!0,n=!1,o.clear(),l.clear(),a.clear(),e={instances:[],durationSeconds:null,loop:!1}}};return u}cm.exports={createSceneCore:GM,instanceValues:em,applyTransform:tm,clipTime:BM,sampleTrack:oc,sampleInstance:nm,sampleFade:im,sampleOpacity:sm,sampleVolume:zM,samplePresentation:am,sampleSpatialAudio:kM,mediaTime:VM,mediaPreloadIds:HM,MEDIA_PRELOAD_SECONDS:om,MEDIA_PRELOAD_UPCOMING_LIMIT:lm,DEFAULT_SCENE_VIEWER_POSITION:$p,scenePlacementFromCamera:OM}});var YM={};Pc(YM,{AR:()=>Ac,AmbientLight:()=>ur,AnimationClip:()=>pi,AnimationMixer:()=>hr,Box3:()=>Ot,BoxGeometry:()=>Ui,CircleGeometry:()=>Qs,ClampToEdgeWrapping:()=>Jt,Color:()=>Oe,DEFAULT_SCENE_LIGHTING:()=>Hi,DataTexture:()=>an,DirectionalLight:()=>mi,DoubleSide:()=>Et,DynamicDrawUsage:()=>Gu,GLTFLoader:()=>hs,Group:()=>xt,InstancedMesh:()=>sr,LinearFilter:()=>it,LinearMipmapLinearFilter:()=>Wt,LinearMipmapNearestFilter:()=>Kn,Matrix4:()=>Fe,Mesh:()=>ht,MeshBasicMaterial:()=>Lt,MeshStandardMaterial:()=>hi,MirroredRepeatWrapping:()=>Gn,NearestFilter:()=>vt,NearestMipmapLinearFilter:()=>Fn,NearestMipmapNearestFilter:()=>Bi,Object3D:()=>bt,PerspectiveCamera:()=>St,PlaneGeometry:()=>en,Quaternion:()=>Pt,QuaternionKeyframeTrack:()=>yn,REVISION:()=>rl,RGBAFormat:()=>Dt,Raycaster:()=>ga,RepeatWrapping:()=>nn,RingGeometry:()=>oa,SRGBColorSpace:()=>gt,Scene:()=>rr,SceneCore:()=>Mm,ScenePlayer:()=>yc,ShaderMaterial:()=>Bt,Shape:()=>Un,ShapeGeometry:()=>lr,Texture:()=>It,UnsignedByteType:()=>Xt,Vector2:()=>pe,Vector3:()=>I,VectorKeyframeTrack:()=>_n,WebGLRenderer:()=>os,cloneSkinned:()=>cs,createSceneLighting:()=>sc,createTextTexture:()=>La,decodeUTF8:()=>ZM,lightingIssues:()=>Ra,renderSceneContent:()=>ps});module.exports=Um(YM);fe();fe();fe();var rl="183";var dd=0,Su=1,pd=2;var xa=1,md=2,ts=3,Dn=0,tn=1,Et=2,jn=0,$i=1,Tu=2,wu=3,Au=4,gd=5;var Ii=100,xd=101,vd=102,yd=103,_d=104,Md=200,bd=201,Sd=202,Td=203,So=204,To=205,wd=206,Ad=207,Ed=208,Rd=209,Cd=210,Pd=211,Id=212,Ld=213,Dd=214,wo=0,Ao=1,Eo=2,er=3,Ro=4,Co=5,Po=6,Io=7,Eu=0,Nd=1,Ud=2,mn=0,Ru=1,Cu=2,Pu=3,Iu=4,Lu=5,Du=6,Nu=7,uu="attached",Fd="detached",Uu=300,Oi=301,fr=302,sl=303,al=304,dr=306,nn=1e3,Jt=1001,Gn=1002,vt=1003,Bi=1004;var Fn=1005;var it=1006,Kn=1007;var Wt=1008;var Xt=1009,Fu=1010,Ou=1011,ns=1012,ol=1013,On=1014,gn=1015,Mn=1016,ll=1017,cl=1018,is=1020,Bu=35902,zu=35899,ku=1021,va=1022,Dt=1023,Wn=1026,zi=1027,ul=1028,hl=1029,pr=1030,fl=1031;var dl=1033,ya=33776,_a=33777,Ma=33778,ba=33779,pl=35840,ml=35841,gl=35842,xl=35843,vl=36196,yl=37492,_l=37496,Ml=37488,bl=37489,Sl=37490,Tl=37491,wl=37808,Al=37809,El=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,zl=36492,kl=36494,Vl=36495,Hl=36283,Gl=36284,Wl=36285,Xl=36286,ql=2200,Od=2201,Bd=2202,tr=2300,nr=2301,bo=2302,hu=2303,Ji=2400,Qi=2401,Os=2402,Zl=2500,zd=2501,Vu=0,Sa=1,rs=2,kd=3200;var Hu=0,Vd=1,xi="",gt="srgb",Zt="srgb-linear",Bs="linear",lt="srgb";var Ki=7680;var fu=519,Hd=512,Gd=513,Wd=514,Yl=515,Xd=516,qd=517,jl=518,Zd=519,Lo=35044,Gu=35048;var Wu="300 es",Ln=2e3,zr=2001;function Xm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){let i=kr("canvas");return i.style.display="block",i}var Tf={},Vr=null;function zs(...i){let e="THREE."+i.shift();Vr?Vr("log",e,...i):console.log(e,...i)}function jd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=jd(i);let e="THREE."+i.shift();if(Vr)Vr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=jd(i);let e="THREE."+i.shift();if(Vr)Vr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ks(...i){let e=i.join(" ");e in Tf||(Tf[e]=!0,Ee(...i))}function Kd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Jd={[wo]:Ao,[Eo]:Po,[Ro]:Io,[er]:Co,[Ao]:wo,[Po]:Eo,[Io]:Ro,[Co]:er},Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wf=1234567,Ds=Math.PI/180,ir=180/Math.PI;function vn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function Xu(i,e){return(i%e+e)%e}function Zm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ym(i,e,t){return i!==e?(t-i)/(e-i):0}function Ns(i,e,t){return(1-t)*i+t*e}function jm(i,e,t,n){return Ns(i,e,1-Math.exp(-t*n))}function Km(i,e=1){return e-Math.abs(Xu(i,e*2)-e)}function Jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $m(i,e){return i+Math.floor(Math.random()*(e-i+1))}function eg(i,e){return i+Math.random()*(e-i)}function tg(i){return i*(.5-Math.random())}function ng(i){i!==void 0&&(wf=i);let e=wf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ig(i){return i*Ds}function rg(i){return i*ir}function sg(i){return(i&i-1)===0&&i!==0}function ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function og(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lg(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),f=s((e-n)/2),u=a((e-n)/2),d=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function In(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qu={DEG2RAD:Ds,RAD2DEG:ir,generateUUID:vn,clamp:Ye,euclideanModulo:Xu,mapLinear:Zm,inverseLerp:Ym,lerp:Ns,damp:jm,pingpong:Km,smoothstep:Jm,smootherstep:Qm,randInt:$m,randFloat:eg,randFloatSpread:tg,seededRandom:ng,degToRad:ig,radToDeg:rg,isPowerOfTwo:sg,ceilPowerOfTwo:ag,floorPowerOfTwo:og,setQuaternionFromProperEuler:lg,normalize:ut,denormalize:In},pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],f=n[r+3],u=s[a+0],d=s[a+1],g=s[a+2],x=s[a+3];if(f!==x||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*x;m<0&&(u=-u,d=-d,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);p=Math.sin(p*y)/M,o=Math.sin(o*y)/M,l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+x*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],f=s[a],u=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-o*d,e[t+2]=c*g+h*d+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),f=o(s/2),u=l(n/2),d=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Af.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Af.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uc.copy(this).projectOnVector(e),this.sub(Uc)}reflect(e){return this.sub(Uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new I,Af=new Pt,Xe=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=r[0],m=r[3],p=r[6],y=r[1],M=r[4],b=r[7],A=r[2],E=r[5],P=r[8];return s[0]=a*x+o*y+l*A,s[3]=a*m+o*M+l*E,s[6]=a*p+o*b+l*P,s[1]=c*x+h*y+f*A,s[4]=c*m+h*M+f*E,s[7]=c*p+h*b+f*P,s[2]=u*x+d*y+g*A,s[5]=u*m+d*M+g*E,s[8]=u*p+d*b+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*s,d=c*s-a*l,g=t*f+n*u+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*c-h*n)*x,e[2]=(o*n-r*a)*x,e[3]=u*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new Xe,Ef=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cg(){let i={enabled:!0,workingColorSpace:Zt,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===lt&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xi?Bs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ks("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ks("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zt]:{primaries:e,whitePoint:n,transfer:Bs,toXYZ:Ef,fromXYZ:Rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Ef,fromXYZ:Rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),i}var tt=cg();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,Do=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=kr("canvas")),Sr.width=e.width,Sr.height=e.height;let r=Sr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ui(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ug=0,Hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Oc(r[a].image)):s.push(Oc(r[a]))}else s=Oc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var hg=0,Bc=new I,It=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jt,r=Jt,s=it,a=Wt,o=Dt,l=Xt,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=vn(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ee(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ee(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nn:e.x=e.x-Math.floor(e.x);break;case Jt:e.x=e.x<0?0:1;break;case Gn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nn:e.y=e.y-Math.floor(e.y);break;case Jt:e.y=e.y<0?0:1;break;case Gn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Uu;It.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(d+1)/2,A=(p+1)/2,E=(h+u)/4,P=(f+x)/4,_=(g+m)/4;return M>b&&M>A?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=E/n,s=P/n):b>A?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=E/r,s=_/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=P/s,r=_/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:it,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:n.depth},s=new It(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:it,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends No{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vs=class extends It{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vt,this.minFilter=vt,this.wrapR=Jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends It{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vt,this.minFilter=vt,this.wrapR=Jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fe=class i{constructor(e,t,n,r,s,a,o,l,c,h,f,u,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,f,u,d,g,x,m)}set(e,t,n,r,s,a,o,l,c,h,f,u,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Tr.setFromMatrixColumn(e,0).length(),s=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=a*h,d=a*f,g=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;t[0]=u+x*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;t[0]=u-x*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,g=o*h,x=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fg,e,dg)}lookAt(e,t,n){let r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Ti.crossVectors(n,hn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Ti.crossVectors(n,hn)),Ti.normalize(),qa.crossVectors(hn,Ti),r[0]=Ti.x,r[4]=qa.x,r[8]=hn.x,r[1]=Ti.y,r[5]=qa.y,r[9]=hn.y,r[2]=Ti.z,r[6]=qa.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],M=n[7],b=n[11],A=n[15],E=r[0],P=r[4],_=r[8],T=r[12],k=r[1],R=r[5],F=r[9],z=r[13],W=r[2],V=r[6],O=r[10],B=r[14],$=r[3],J=r[7],oe=r[11],me=r[15];return s[0]=a*E+o*k+l*W+c*$,s[4]=a*P+o*R+l*V+c*J,s[8]=a*_+o*F+l*O+c*oe,s[12]=a*T+o*z+l*B+c*me,s[1]=h*E+f*k+u*W+d*$,s[5]=h*P+f*R+u*V+d*J,s[9]=h*_+f*F+u*O+d*oe,s[13]=h*T+f*z+u*B+d*me,s[2]=g*E+x*k+m*W+p*$,s[6]=g*P+x*R+m*V+p*J,s[10]=g*_+x*F+m*O+p*oe,s[14]=g*T+x*z+m*B+p*me,s[3]=y*E+M*k+b*W+A*$,s[7]=y*P+M*R+b*V+A*J,s[11]=y*_+M*F+b*O+A*oe,s[15]=y*T+M*z+b*B+A*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15],y=l*d-c*u,M=o*d-c*f,b=o*u-l*f,A=a*d-c*h,E=a*u-l*h,P=a*f-o*h;return t*(x*y-m*M+p*b)-n*(g*y-m*A+p*E)+r*(g*M-x*A+p*P)-s*(g*b-x*E+m*P)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=t*o-n*a,M=t*l-r*a,b=t*c-s*a,A=n*l-r*o,E=n*c-s*o,P=r*c-s*l,_=h*x-f*g,T=h*m-u*g,k=h*p-d*g,R=f*m-u*x,F=f*p-d*x,z=u*p-d*m,W=y*z-M*F+b*R+A*k-E*T+P*_;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/W;return e[0]=(o*z-l*F+c*R)*V,e[1]=(r*F-n*z-s*R)*V,e[2]=(x*P-m*E+p*A)*V,e[3]=(u*E-f*P-d*A)*V,e[4]=(l*k-a*z-c*T)*V,e[5]=(t*z-r*k+s*T)*V,e[6]=(m*b-g*P-p*M)*V,e[7]=(h*P-u*b+d*M)*V,e[8]=(a*F-o*k+c*_)*V,e[9]=(n*k-t*F-s*_)*V,e[10]=(g*E-x*b+p*y)*V,e[11]=(f*b-h*E-d*y)*V,e[12]=(o*T-a*R-l*_)*V,e[13]=(t*R-n*T+r*_)*V,e[14]=(x*M-g*A-m*y)*V,e[15]=(h*A-f*M+u*y)*V,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,f=o+o,u=s*c,d=s*h,g=s*f,x=a*h,m=a*f,p=o*f,y=l*c,M=l*h,b=l*f,A=n.x,E=n.y,P=n.z;return r[0]=(1-(x+p))*A,r[1]=(d+b)*A,r[2]=(g-M)*A,r[3]=0,r[4]=(d-b)*E,r[5]=(1-(u+p))*E,r[6]=(m+y)*E,r[7]=0,r[8]=(g+M)*P,r[9]=(m-y)*P,r[10]=(1-(u+x))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Tr.set(r[0],r[1],r[2]).length(),o=Tr.set(r[4],r[5],r[6]).length(),l=Tr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Rn.copy(this);let c=1/a,h=1/o,f=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,t.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Ln,l=!1){let c=this.elements,h=2*s/(t-e),f=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===Ln)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===zr)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Ln,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-r),u=-(t+e)/(t-e),d=-(n+r)/(n-r),g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===Ln)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===zr)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Tr=new I,Rn=new Fe,fg=new I(0,0,0),dg=new I(1,1,1),Ti=new I,qa=new I,hn=new I,Cf=new Fe,Pf=new Pt,Nn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pg=0,If=new I,wr=new Pt,ii=new Fe,Za=new I,ws=new I,mg=new I,gg=new Pt,Lf=new I(1,0,0),Df=new I(0,1,0),Nf=new I(0,0,1),Uf={type:"added"},xg={type:"removed"},Ar={type:"childadded",child:null},zc={type:"childremoved",child:null},bt=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Nn,n=new Pt,r=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Xe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Lf,e)}rotateY(e){return this.rotateOnAxis(Df,e)}rotateZ(e){return this.rotateOnAxis(Nf,e)}translateOnAxis(e,t){return If.copy(e).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lf,e)}translateY(e){return this.translateOnAxis(Df,e)}translateZ(e){return this.translateOnAxis(Nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(ws,Za,this.up):ii.lookAt(Za,ws,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(ii),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uf),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xg),zc.child=e,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uf),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};bt.DEFAULT_UP=new I(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xt=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vg={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=Xu(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=kc(a,s,e+1/3),this.g=kc(a,s,e),this.b=kc(a,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(s){s!==void 0&&parseFloat(s)<1&&Ee("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ee("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ee("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=Qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ee("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return tt.workingToColorSpace(Kt.copy(this),e),Math.round(Ye(Kt.r*255,0,255))*65536+Math.round(Ye(Kt.g*255,0,255))*256+Math.round(Ye(Kt.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Kt.copy(this),t);let n=Kt.r,r=Kt.g,s=Kt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=gt){tt.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,r=Kt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Ya);let n=Ns(wi.h,Ya.h,t),r=Ns(wi.s,Ya.s,t),s=Ns(wi.l,Ya.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Oe;Oe.NAMES=Qd;var rr=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new I,ri=new I,Vc=new I,si=new I,Er=new I,Rr=new I,Ff=new I,Hc=new I,Gc=new I,Wc=new I,Xc=new _t,qc=new _t,Zc=new _t,Pi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Cn.subVectors(e,t),r.cross(Cn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Cn.subVectors(r,t),ri.subVectors(n,t),Vc.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(ri),l=Cn.dot(Vc),c=ri.dot(ri),h=ri.dot(Vc),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Xc.setScalar(0),qc.setScalar(0),Zc.setScalar(0),Xc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Xc,s.x),a.addScaledVector(qc,s.y),a.addScaledVector(Zc,s.z),a}static isFrontFacing(e,t,n,r){return Cn.subVectors(n,t),ri.subVectors(e,t),Cn.cross(ri).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Cn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Er.subVectors(r,n),Rr.subVectors(s,n),Hc.subVectors(e,n);let l=Er.dot(Hc),c=Rr.dot(Hc);if(l<=0&&c<=0)return t.copy(n);Gc.subVectors(e,r);let h=Er.dot(Gc),f=Rr.dot(Gc);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Er,a);Wc.subVectors(e,s);let d=Er.dot(Wc),g=Rr.dot(Wc);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Rr,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Ff.subVectors(s,r),o=(f-h)/(f-h+(d-g)),t.copy(r).addScaledVector(Ff,o);let p=1/(m+x+u);return a=x*p,o=u*p,t.copy(n).addScaledVector(Er,a).addScaledVector(Rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ot=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(s,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),Ka.subVectors(this.max,As),Cr.subVectors(e.a,As),Pr.subVectors(e.b,As),Ir.subVectors(e.c,As),Ai.subVectors(Pr,Cr),Ei.subVectors(Ir,Pr),qi.subVectors(Cr,Ir);let t=[0,-Ai.z,Ai.y,0,-Ei.z,Ei.y,0,-qi.z,qi.y,Ai.z,0,-Ai.x,Ei.z,0,-Ei.x,qi.z,0,-qi.x,-Ai.y,Ai.x,0,-Ei.y,Ei.x,0,-qi.y,qi.x,0];return!Yc(t,Cr,Pr,Ir,Ka)||(t=[1,0,0,0,1,0,0,0,1],!Yc(t,Cr,Pr,Ir,Ka))?!1:(Ja.crossVectors(Ai,Ei),t=[Ja.x,Ja.y,Ja.z],Yc(t,Cr,Pr,Ir,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new I,new I,new I,new I,new I,new I,new I,new I],Pn=new I,ja=new Ot,Cr=new I,Pr=new I,Ir=new I,Ai=new I,Ei=new I,qi=new I,As=new I,Ka=new I,Ja=new I,Zi=new I;function Yc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Zi.fromArray(i,s);let o=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ci=yg();function yg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function _g(i){Math.abs(i)>65504&&Ee("DataUtils.toHalfFloat(): Value out of range."),i=Ye(i,-65504,65504),ci.floatView[0]=i;let e=ci.uint32View[0],t=e>>23&511;return ci.baseTable[t]+((e&8388607)>>ci.shiftTable[t])}function Mg(i){let e=i>>10;return ci.uint32View[0]=ci.mantissaTable[ci.offsetTable[e]+(i&1023)]+ci.exponentTable[e],ci.floatView[0]}var Xr=class{static toHalfFloat(e){return _g(e)}static fromHalfFloat(e){return Mg(e)}},Ut=new I,Qa=new pe,bg=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lo,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lo&&(e.usage=this.usage),e}};var Hs=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gs=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sg=new Ot,Es=new I,jc=new I,rn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Es,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(jc)),this.expandByPoint(Es.copy(e.center).sub(jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tg=0,xn=new Fe,Kc=new bt,Lr=new I,fn=new Ot,Rs=new Ot,Ht=new I,Gt=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xm(e)?Gs:Hs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(fn.min,Rs.min),fn.expandByPoint(Ht),Ht.addVectors(fn.max,Rs.max),fn.expandByPoint(Ht)):(fn.expandByPoint(Rs.min),fn.expandByPoint(Rs.max))}fn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ht.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ht));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ht.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(e,c),Ht.add(Lr)),r=Math.max(r,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new I,l[_]=new I;let c=new I,h=new I,f=new I,u=new pe,d=new pe,g=new pe,x=new I,m=new I;function p(_,T,k){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,k),u.fromBufferAttribute(s,_),d.fromBufferAttribute(s,T),g.fromBufferAttribute(s,k),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[_].add(x),o[T].add(x),o[k].add(x),l[_].add(m),l[T].add(m),l[k].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let _=0,T=y.length;_<T;++_){let k=y[_],R=k.start,F=k.count;for(let z=R,W=R+F;z<W;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new I,b=new I,A=new I,E=new I;function P(_){A.fromBufferAttribute(r,_),E.copy(A);let T=o[_];M.copy(T),M.sub(A.multiplyScalar(A.dot(T))).normalize(),b.crossVectors(E,T);let R=b.dot(l[_])<0?-1:1;a.setXYZW(_,M.x,M.y,M.z,R)}for(let _=0,T=y.length;_<T;++_){let k=y[_],R=k.start,F=k.count;for(let z=R,W=R+F;z<W;z+=3)P(e.getX(z+0)),P(e.getX(z+1)),P(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let r=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,f=new I;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Ft(u,h,f)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lo,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new I,Zr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){zs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wg=0,sn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=$i,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=To,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ee(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ee(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==So&&(n.blendSrc=this.blendSrc),this.blendDst!==To&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var oi=new I,Jc=new I,$a=new I,Ri=new I,Qc=new I,eo=new I,$c=new I,Li=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Jc.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(Jc);let s=e.distanceTo(t)*.5,a=-this.direction.dot($a),o=Ri.dot(this.direction),l=-Ri.dot($a),c=Ri.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=s*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Jc).addScaledVector($a,u),d}intersectSphere(e,t){oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),r=oi.dot(oi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,r,s){Qc.subVectors(t,e),eo.subVectors(n,e),$c.crossVectors(Qc,eo);let a=this.direction.dot($c),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);let l=o*this.direction.dot(eo.crossVectors(Ri,eo));if(l<0)return null;let c=o*this.direction.dot(Qc.cross(Ri));if(c<0||l+c>a)return null;let h=-o*Ri.dot($c);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Of=new Fe,Yi=new Li,to=new rn,Bf=new I,no=new I,io=new I,ro=new I,eu=new I,so=new I,zf=new I,ao=new I,ht=class extends bt{constructor(e=new Gt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){so.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],f=s[l];h!==0&&(eu.fromBufferAttribute(f,e),a?so.addScaledVector(eu,h):so.addScaledVector(eu.sub(t),h))}t.add(so)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),Yi.copy(e.ray).recast(e.near),!(to.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(to,Bf)===null||Yi.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(Of.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(Of),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,A=M;b<A;b+=3){let E=o.getX(b),P=o.getX(b+1),_=o.getX(b+2);r=oo(this,p,e,n,c,h,f,E,P,_),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);r=oo(this,a,e,n,c,h,f,y,M,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,A=M;b<A;b+=3){let E=b,P=b+1,_=b+2;r=oo(this,p,e,n,c,h,f,E,P,_),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,M=m+1,b=m+2;r=oo(this,a,e,n,c,h,f,y,M,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Ag(i,e,t,n,r,s,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Dn,o),l===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ao);return c<t.near||c>t.far?null:{distance:c,point:ao.clone(),object:i}}function oo(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,no),i.getVertexPosition(l,io),i.getVertexPosition(c,ro);let h=Ag(i,e,t,n,no,io,ro,zf);if(h){let f=new I;Pi.getBarycoord(zf,no,io,ro,f),r&&(h.uv=Pi.getInterpolatedAttribute(r,o,l,c,f,new pe)),s&&(h.uv1=Pi.getInterpolatedAttribute(s,o,l,c,f,new pe)),a&&(h.normal=Pi.getInterpolatedAttribute(a,o,l,c,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Pi.getNormal(no,io,ro,u.normal),h.face=u,h.barycoord=f}return h}var kf=new I,Vf=new _t,Hf=new _t,Eg=new I,Gf=new Fe,lo=new I,tu=new rn,Wf=new Fe,nu=new Li,Ws=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uu,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ot),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingSphere.expandByPoint(lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tu.copy(this.boundingSphere),tu.applyMatrix4(r),e.ray.intersectsSphere(tu)!==!1&&(Wf.copy(r).invert(),nu.copy(e.ray).applyMatrix4(Wf),!(this.boundingBox!==null&&nu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ee("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Vf.fromBufferAttribute(r.attributes.skinIndex,e),Hf.fromBufferAttribute(r.attributes.skinWeight,e),kf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Hf.getComponent(s);if(a!==0){let o=Vf.getComponent(s);Gf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Eg.copy(kf).applyMatrix4(Gf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},an=class extends It{constructor(e=null,t=1,n=1,r,s,a,o,l,c=vt,h=vt,f,u){super(null,a,o,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xf=new Fe,Rg=new Fe,Xs=class i{constructor(e=[],t=[]){this.uuid=vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ee("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Rg;Xf.multiplyMatrices(o,t[s]),Xf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new an(t,e,e,Dt,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(Ee("Skeleton: No bone found with UUID:",s),a=new Yr),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Di=class extends Ft{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new Fe,qf=new Fe,co=[],Zf=new Ot,Cg=new Fe,Cs=new ht,Ps=new rn,sr=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Cg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ot),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),Zf.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Zf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),Ps.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),e.ray.intersectsSphere(Ps)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Dr),qf.multiplyMatrices(n,Dr),Cs.matrixWorld=qf,Cs.raycast(e,co);for(let a=0,o=co.length;a<o;a++){let l=co[a];l.instanceId=s,l.object=this,t.push(l)}co.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new an(new Float32Array(r*this.count),r,this.count,ul,gn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},iu=new I,Pg=new I,Ig=new Xe,Vn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=iu.subVectors(n,t).cross(Pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(iu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ig.getNormalMatrix(e),r=this.coplanarPoint(iu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new rn,Lg=new pe(.5,.5),uo=new I,jr=class{constructor(e=new Vn,t=new Vn,n=new Vn,r=new Vn,s=new Vn,a=new Vn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],y=s[12],M=s[13],b=s[14],A=s[15];if(r[0].setComponents(c-a,d-h,p-g,A-y).normalize(),r[1].setComponents(c+a,d+h,p+g,A+y).normalize(),r[2].setComponents(c+o,d+f,p+x,A+M).normalize(),r[3].setComponents(c-o,d-f,p-x,A-M).normalize(),n)r[4].setComponents(l,u,m,b).normalize(),r[5].setComponents(c-l,d-u,p-m,A-b).normalize();else if(r[4].setComponents(c-l,d-u,p-m,A-b).normalize(),t===Ln)r[5].setComponents(c+l,d+u,p+m,A+b).normalize();else if(t===zr)r[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=Lg.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(uo.x=r.normal.x>0?e.max.x:e.min.x,uo.y=r.normal.y>0?e.max.y:e.min.y,uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Kr=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fo=new I,Oo=new I,Yf=new Fe,Is=new Li,ho=new rn,ru=new I,jf=new I,ar=class extends bt{constructor(e=new Gt,t=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Fo.fromBufferAttribute(t,r-1),Oo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Fo.distanceTo(Oo);e.setAttribute("lineDistance",new Tt(n,1))}else Ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ho.radius+=s,e.ray.intersectsSphere(ho)===!1)return;Yf.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Yf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),y=h.getX(x+1),M=fo(this,e,Is,l,p,y,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=fo(this,e,Is,l,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=fo(this,e,Is,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=fo(this,e,Is,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function fo(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Fo.fromBufferAttribute(o,r),Oo.fromBufferAttribute(o,s),t.distanceSqToSegment(Fo,Oo,ru,jf)>n)return;ru.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ru);if(!(c<e.near||c>e.far))return{distance:c,point:jf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Kf=new I,Jf=new I,qs=class extends ar{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Kf.fromBufferAttribute(t,r),Jf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Kf.distanceTo(Jf);e.setAttribute("lineDistance",new Tt(n,1))}else Ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zs=class extends ar{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Jr=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qf=new Fe,du=new Li,po=new rn,mo=new I,Ys=class extends bt{constructor(e=new Gt,t=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),po.radius+=s,e.ray.intersectsSphere(po)===!1)return;Qf.copy(r).invert(),du.copy(e.ray).applyMatrix4(Qf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,x=d;g<x;g++){let m=c.getX(g);mo.fromBufferAttribute(f,m),$f(mo,m,l,r,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,x=d;g<x;g++)mo.fromBufferAttribute(f,g),$f(mo,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function $f(i,e,t,n,r,s,a){let o=du.distanceSqToPoint(i);if(o<t){let l=new I;du.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var js=class extends It{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=vt,this.minFilter=vt,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ks=class extends It{constructor(e=[],t=Oi,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ni=class extends It{constructor(e,t,n=On,r,s,a,o=vt,l=vt,c,h=Wn,f=1){if(h!==Wn&&h!==zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bo=class extends Ni{constructor(e,t=On,n=Oi,r,s,a=vt,o=vt,l,c=Wn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Js=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class i extends Gt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(f,2));function g(x,m,p,y,M,b,A,E,P,_,T){let k=b/P,R=A/_,F=b/2,z=A/2,W=E/2,V=P+1,O=_+1,B=0,$=0,J=new I;for(let oe=0;oe<O;oe++){let me=oe*R-z;for(let ee=0;ee<V;ee++){let xe=ee*k-F;J[x]=xe*y,J[m]=me*M,J[p]=W,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[p]=E>0?1:-1,h.push(J.x,J.y,J.z),f.push(ee/P),f.push(1-oe/_),B+=1}}for(let oe=0;oe<_;oe++)for(let me=0;me<P;me++){let ee=u+me+V*oe,xe=u+me+V*(oe+1),Ne=u+(me+1)+V*(oe+1),Re=u+(me+1)+V*oe;l.push(ee,xe,Re),l.push(xe,Ne,Re),$+=6}o.addGroup(d,$,T),d+=$,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qs=class i extends Gt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new I,h=new pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(o,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],u=n[r+1]-h,d=(a-h)/u;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new pe:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,r=[],s=[],a=[],o=new I,l=new Fe;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new I)}s[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ye(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ye(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qr=class extends pn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zo=class extends Qr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,f){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,r(a,o,u,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var go=new I,su=new Zu,au=new Zu,ou=new Zu,ko=class extends pn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(go.subVectors(r[0],r[1]).add(r[0]),c=go);let f=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(go.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=go),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),su.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,x,m),au.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,x,m),ou.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(su.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),au.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ou.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(su.calc(l),au.calc(l),ou.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ed(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Dg(i,e){let t=1-i;return t*t*e}function Ng(i,e){return 2*(1-i)*i*e}function Ug(i,e){return i*i*e}function Us(i,e,t,n){return Dg(i,e)+Ng(i,t)+Ug(i,n)}function Fg(i,e){let t=1-i;return t*t*t*e}function Og(i,e){let t=1-i;return 3*t*t*i*e}function Bg(i,e){return 3*(1-i)*i*i*e}function zg(i,e){return i*i*i*e}function Fs(i,e,t,n,r){return Fg(i,e)+Og(i,t)+Bg(i,n)+zg(i,r)}var $s=class extends pn{constructor(e=new pe,t=new pe,n=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new pe){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Fs(e,r.x,s.x,a.x,o.x),Fs(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vo=class extends pn{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Fs(e,r.x,s.x,a.x,o.x),Fs(e,r.y,s.y,a.y,o.y),Fs(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends pn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends pn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends pn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Us(e,r.x,s.x,a.x),Us(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends pn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Us(e,r.x,s.x,a.x),Us(e,r.y,s.y,a.y),Us(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return n.set(ed(o,l.x,c.x,h.x,f.x),ed(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},td=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:ko,CubicBezierCurve:$s,CubicBezierCurve3:Vo,EllipseCurve:Qr,LineCurve:ea,LineCurve3:Ho,QuadraticBezierCurve:ta,QuadraticBezierCurve3:Go,SplineCurve:na}),Wo=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new td[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new td[r.type]().fromJSON(r))}return this}},ia=class extends Wo{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ea(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ta(this.currentPoint.clone(),new pe(e,t),new pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new $s(this.currentPoint.clone(),new pe(e,t),new pe(n,r),new pe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new Qr(e,t,n,r,s,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Un=class extends ia{constructor(e){super(e),this.uuid=vn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ia().fromJSON(r))}return this}};function kg(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=$d(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Xg(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<r;u+=t){let d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ra(s,a,t,o,l,c,0),a}function $d(i,e,t,n,r){let s;if(r===n0(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=nd(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=nd(a/n|0,i[a],i[a+1],s);return s&&$r(s,s.next)&&(aa(s),s=s.next),s}function or(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($r(t,t.next)||wt(t.prev,t,t.next)===0)){if(aa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ra(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Kg(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Hg(i,n,r,s):Vg(i)){e.push(l.i,i.i,c.i),aa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Gg(or(i),e),ra(i,e,t,n,r,s,2)):a===2&&Wg(i,e,t,n,r,s):ra(or(i),e,t,n,r,s,1);break}}}function Vg(i){let e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(r,s,a),f=Math.min(o,l,c),u=Math.max(r,s,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Ls(r,o,s,l,a,c,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hg(i,e,t,n){let r=i.prev,s=i,a=i.next;if(wt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,f=s.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),x=Math.max(o,l,c),m=Math.max(h,f,u),p=pu(d,g,e,t,n),y=pu(x,m,e,t,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=p&&b&&b.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&Ls(o,h,l,f,c,u,M.x,M.y)&&wt(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&Ls(o,h,l,f,c,u,b.x,b.y)&&wt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==a&&Ls(o,h,l,f,c,u,M.x,M.y)&&wt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&Ls(o,h,l,f,c,u,b.x,b.y)&&wt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Gg(i,e){let t=i;do{let n=t.prev,r=t.next.next;!$r(n,r)&&tp(n,t,t.next,r)&&sa(n,r)&&sa(r,n)&&(e.push(n.i,t.i,r.i),aa(t),aa(t.next),t=i=r),t=t.next}while(t!==i);return or(t)}function Wg(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$g(a,o)){let l=np(a,o);a=or(a,a.next),l=or(l,l.next),ra(a,e,t,n,r,s,0),ra(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Xg(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=$d(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Qg(c))}r.sort(qg);for(let s=0;s<r.length;s++)t=Zg(r[s],t);return t}function qg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Zg(i,e){let t=Yg(i,e);if(!t)return e;let n=np(t,i);return or(n,n.next),or(t,t.next)}function Yg(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if($r(i,t))return t;do{if($r(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ep(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);sa(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&jg(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function jg(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function Kg(i,e,t,n){let r=i;do r.z===0&&(r.z=pu(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Jg(r)}function Jg(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function pu(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ep(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ls(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&ep(i,e,t,n,r,s,a,o)}function $g(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!e0(i,e)&&(sa(i,e)&&sa(e,i)&&t0(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||$r(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $r(i,e){return i.x===e.x&&i.y===e.y}function tp(i,e,t,n){let r=vo(wt(i,e,t)),s=vo(wt(i,e,n)),a=vo(wt(t,n,i)),o=vo(wt(t,n,e));return!!(r!==s&&a!==o||r===0&&xo(i,t,e)||s===0&&xo(i,n,e)||a===0&&xo(t,i,n)||o===0&&xo(t,e,n))}function xo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vo(i){return i>0?1:i<0?-1:0}function e0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&tp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function sa(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function t0(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function np(i,e){let t=mu(i.i,i.x,i.y),n=mu(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function nd(i,e,t,n){let r=mu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n0(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var gu=class{static triangulate(e,t,n=2){return kg(e,t,n)}},Br=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];id(e),rd(n,e);let a=e.length;t.forEach(id);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,rd(n,t[l]);let o=gu.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function id(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var en=class i extends Gt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,f=e/o,u=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*u-a;for(let M=0;M<c;M++){let b=M*f-s;g.push(b,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let M=y+c*p,b=y+c*(p+1),A=y+1+c*(p+1),E=y+1+c*p;d.push(M,b,E),d.push(b,A,E)}this.setIndex(d),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},oa=class i extends Gt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/r,d=new I,g=new pe;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let p=s+m/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<r;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,M=y,b=y+n+1,A=y+n+2,E=y+1;o.push(M,b,E),o.push(b,A,E)}}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},lr=class i extends Gt{constructor(e=new Un([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(s,3)),this.setAttribute("uv",new Tt(a,2));function c(h){let f=r.length/3,u=h.extractPoints(t),d=u.shape,g=u.holes;Br.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];Br.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=Br.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){let y=d[m];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],M=y[0]+f,b=y[1]+f,A=y[2]+f;n.push(M,b,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return i0(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function i0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}function mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=mr(i[t]);for(let r in n)e[r]=n[r]}return e}function r0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var ip={clone:mr,merge:Qt},s0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=r0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xo=class extends Bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hi=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},on=class extends hi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qo=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zo=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function o0(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function sd(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function rp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var qn=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yo=class extends qn{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ji,endingEnd:Ji}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qi:s=e,o=2*t-n;break;case Os:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qi:a=e,l=2*n-t;break;case Os:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,b=d*m-d*x;for(let A=0;A!==o;++A)s[A]=p*a[h+A]+y*a[c+A]+M*a[l+A]+b*a[f+A];return s}},la=class extends qn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),f=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*f+a[l+u]*h;return s}},jo=class extends qn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ko=class extends qn{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.settings||this.DefaultSettings_,f=h.inTangents,u=h.outTangents;if(!f||!u){let x=(n-t)/(r-t),m=1-x;for(let p=0;p!==o;++p)s[p]=a[c+p]*m+a[l+p]*x;return s}let d=o*2,g=e-1;for(let x=0;x!==o;++x){let m=a[c+x],p=a[l+x],y=g*d+x*2,M=u[y],b=u[y+1],A=e*d+x*2,E=f[A],P=f[A+1],_=(n-t)/(r-t),T,k,R,F,z;for(let W=0;W<8;W++){T=_*_,k=T*_,R=1-_,F=R*R,z=F*R;let O=z*t+3*F*_*M+3*R*T*E+k*r-n;if(Math.abs(O)<1e-10)break;let B=3*F*(M-t)+6*R*_*(E-M)+3*T*(r-E);if(Math.abs(B)<1e-10)break;_=_-O/B,_=Math.max(0,Math.min(1,_))}s[x]=z*m+3*F*_*b+3*R*T*P+k*p}return s}},ln=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yo(t,this.TimeBufferType),this.values=yo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yo(e.times,Array),values:yo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ko(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case nr:t=this.InterpolantFactoryMethodLinear;break;case bo:t=this.InterpolantFactoryMethodSmooth;break;case hu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return nr;case this.InterpolantFactoryMethodSmooth:return bo;case this.InterpolantFactoryMethodBezier:return hu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&qm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[u+g]||x!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=nr;var fi=class extends ln{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=tr;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}};ca.prototype.ValueTypeName="color";var Zn=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}};Zn.prototype.ValueTypeName="number";var Jo=class extends qn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pt.slerpFlat(s,0,a,c-o,a,c,l);return s}},yn=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};yn.prototype.ValueTypeName="quaternion";yn.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends ln{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=tr;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var _n=class extends ln{constructor(e,t,n,r){super(e,t,n,r)}};_n.prototype.ValueTypeName="vector";var pi=class{constructor(e="",t=-1,n=[],r=Zl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=vn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(c0(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(ln.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=o0(l);l=sd(l,1,h),c=sd(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Zn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let f=h[1],u=r[f];u||(r[f]=u=[]),u.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(Ee("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ue("AnimationClip: No animation in JSONLoader data."),null;let n=function(f,u,d,g,x){if(d.length!==0){let m=[],p=[];rp(d,m,p,g),m.length!==0&&x.push(new f(u,m,p))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let f=0;f<c.length;f++){let u=c[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let d={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let x=0;x<u[g].morphTargets.length;x++)d[u[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let y=0;y!==u[g].morphTargets.length;++y){let M=u[g];m.push(M.time),p.push(M.morphTarget===x?1:0)}r.push(new Zn(".morphTargetInfluence["+x+"]",m,p))}l=d.length*a}else{let d=".bones["+t[f].name+"]";n(_n,d+".position",u,"pos",r),n(yn,d+".quaternion",u,"rot",r),n(_n,d+".scale",u,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function l0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zn;case"vector":case"vector2":case"vector3":case"vector4":return _n;case"color":return ca;case"quaternion":return yn;case"bool":case"boolean":return fi;case"string":return di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function c0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=l0(i.type);if(i.times===void 0){let t=[],n=[];rp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Hn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ad(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ad(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ad(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var Qo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new Ze),this._abortController}},sp=new Qo,Yn=class{constructor(e){this.manager=e!==void 0?e:sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var li={},xu=class extends Error{constructor(e,t){super(e),this.response=t}},es=class extends Yn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new Ze}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Hn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(li[e]!==void 0){li[e].push({onLoad:t,onProgress:n,onError:r});return}li[e]=[],li[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ee("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=li[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,g=d!==0,x=0,m=new ReadableStream({start(p){y();function y(){f.read().then(({done:M,value:b})=>{if(M)p.close();else{x+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let E=0,P=h.length;E<P;E++){let _=h[E];_.onProgress&&_.onProgress(A)}p.enqueue(b),y()}},M=>{p.error(M)})}}});return new Response(m)}else throw new xu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new Ve(u);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Hn.add(`file:${e}`,c);let h=li[e];delete li[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=li[e];if(h===void 0)throw this.manager.itemError(e),c;delete li[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new Ze,this}};var Nr=new WeakMap,$o=class extends Yn{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Hn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=Nr.get(a);f===void 0&&(f=[],Nr.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=kr("img");function l(){h(),t&&t(this);let f=Nr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Nr.delete(this),s.manager.itemEnd(e)}function c(f){h(),r&&r(f),Hn.remove(`image:${e}`);let u=Nr.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}Nr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hn.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var ua=class extends Yn{constructor(e){super(e)}load(e,t,n,r){let s=new It,a=new $o(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},cr=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var lu=new Fe,od=new I,ld=new I,ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Xt,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ld),t.updateMatrixWorld(),lu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lu,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===zr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_o=new I,Mo=new Pt,kn=new I,fa=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_o,Mo,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,Mo,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(_o,Mo,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,Mo,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ci=new I,cd=new pe,ud=new pe,St=class extends fa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,cd,ud),t.subVectors(ud,cd)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vu=class extends ha{constructor(){super(new St(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ir*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},da=class extends cr{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new vu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},yu=class extends ha{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0}},pa=class extends cr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fi=class extends fa{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_u=class extends ha{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mi=class extends cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ur=class extends cr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var gi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var cu=new WeakMap,ma=class extends Yn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Ee("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Ee("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new Ze}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Hn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(cu.has(a)===!0)r&&r(cu.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Hn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),cu.set(l,c),Hn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Hn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new Ze,this}};var Ur=-90,Fr=1,el=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new St(Ur,Fr,e,t);r.layers=this.layers,this.add(r);let s=new St(Ur,Fr,e,t);s.layers=this.layers,this.add(s);let a=new St(Ur,Fr,e,t);a.layers=this.layers,this.add(a);let o=new St(Ur,Fr,e,t);o.layers=this.layers,this.add(o);let l=new St(Ur,Fr,e,t);l.layers=this.layers,this.add(l);let c=new St(Ur,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tl=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,a;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==r;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,a=r;s!==a;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,r){Pt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let a=this._workIndex*s;Pt.multiplyQuaternionsFlat(e,a,e,t,e,n),Pt.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,s){let a=1-r;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*r}}},ju="\\[\\]\\.:\\/",u0=new RegExp("["+ju+"]","g"),Ku="[^"+ju+"]",h0="[^"+ju.replace("\\.","")+"]",f0=/((?:WC+[\/:])*)/.source.replace("WC",Ku),d0=/(WCOD+)?/.source.replace("WCOD",h0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ku),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ku),g0=new RegExp("^"+f0+d0+p0+m0+"$"),x0=["material","materials","bones","map"],Mu=class{constructor(e,t,n){let r=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(e){let t=g0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);x0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Mu;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var il=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Ji,endingEnd:Ji};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Od,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let r=this._clip.duration,s=e._clip.duration,a=s/r,o=r/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case zd:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Zl:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,a=n===Bd;if(e===0)return s===-1?r:a&&(s&1)===1?t-r:r;if(n===ql){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let o=Math.floor(r/t);r-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=r;if(a&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Qi,r.endingEnd=Qi):(e?r.endingStart=this.zeroSlopeAtStart?Qi:Ji:r.endingStart=Os,t?r.endingEnd=this.zeroSlopeAtEnd?Qi:Ji:r.endingEnd=Os)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},v0=new Float32Array(1),hr=class extends Xn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let f=0;f!==s;++f){let u=r[f],d=u.name,g=h[d];if(g!==void 0)++g.referenceCount,a[f]=g;else{if(g=a[f],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;g=new nl(pt.create(n,d,x),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),a[f]=g}o[f].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete f[u],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new la(new Float32Array(2),new Float32Array(2),1,v0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,a=typeof e=="string"?pi.findByName(r,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Zl),l!==void 0){let f=l.actionByRoot[s];if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new il(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?pi.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var hd=new Fe,ga=class{constructor(e,t,n=0,r=1/0){this.ray=new Li(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hd),this}intersectObject(e,t=!0,n=[]){return bu(e,this,n,t),n.sort(fd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)bu(e[r],this,n,t);return n.sort(fd),n}};function fd(i,e){return i.distance-e.distance}function bu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)bu(s[a],e,t,!0)}}function Ju(i,e,t,n){let r=y0(n);switch(t){case ku:return i*e;case ul:return i*e/r.components*r.byteLength;case hl:return i*e/r.components*r.byteLength;case pr:return i*e*2/r.components*r.byteLength;case fl:return i*e*2/r.components*r.byteLength;case va:return i*e*3/r.components*r.byteLength;case Dt:return i*e*4/r.components*r.byteLength;case dl:return i*e*4/r.components*r.byteLength;case ya:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case xl:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case vl:case yl:case Ml:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:case Sl:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zl:case kl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(i){switch(i){case Xt:case Fu:return{byteLength:1,components:1};case ns:case Ou:case Mn:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case On:case ol:case gn:return{byteLength:4,components:1};case Bu:case zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window!="undefined"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Rp(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function _0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,N0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,U0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,q0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,dx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_x=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Px=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ev=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Rv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Cv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Uv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ov=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Xv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$v=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:M0,alphahash_pars_fragment:b0,alphamap_fragment:S0,alphamap_pars_fragment:T0,alphatest_fragment:w0,alphatest_pars_fragment:A0,aomap_fragment:E0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:P0,begin_vertex:I0,beginnormal_vertex:L0,bsdfs:D0,iridescence_fragment:N0,bumpmap_pars_fragment:U0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:z0,color_fragment:k0,color_pars_fragment:V0,color_pars_vertex:H0,color_vertex:G0,common:W0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:Z0,displacementmap_vertex:Y0,emissivemap_fragment:j0,emissivemap_pars_fragment:K0,colorspace_fragment:J0,colorspace_pars_fragment:Q0,envmap_fragment:$0,envmap_common_pars_fragment:ex,envmap_pars_fragment:tx,envmap_pars_vertex:nx,envmap_physical_pars_fragment:dx,envmap_vertex:ix,fog_vertex:rx,fog_pars_vertex:sx,fog_fragment:ax,fog_pars_fragment:ox,gradientmap_pars_fragment:lx,lightmap_pars_fragment:cx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:hx,lights_pars_begin:fx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:gx,lights_phong_pars_fragment:xx,lights_physical_fragment:vx,lights_physical_pars_fragment:yx,lights_fragment_begin:_x,lights_fragment_maps:Mx,lights_fragment_end:bx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:wx,logdepthbuf_vertex:Ax,map_fragment:Ex,map_pars_fragment:Rx,map_particle_fragment:Cx,map_particle_pars_fragment:Px,metalnessmap_fragment:Ix,metalnessmap_pars_fragment:Lx,morphinstance_vertex:Dx,morphcolor_vertex:Nx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Fx,morphtarget_vertex:Ox,normal_fragment_begin:Bx,normal_fragment_maps:zx,normal_pars_fragment:kx,normal_pars_vertex:Vx,normal_vertex:Hx,normalmap_pars_fragment:Gx,clearcoat_normal_fragment_begin:Wx,clearcoat_normal_fragment_maps:Xx,clearcoat_pars_fragment:qx,iridescence_pars_fragment:Zx,opaque_fragment:Yx,packing:jx,premultiplied_alpha_fragment:Kx,project_vertex:Jx,dithering_fragment:Qx,dithering_pars_fragment:$x,roughnessmap_fragment:ev,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:nv,shadowmap_pars_vertex:iv,shadowmap_vertex:rv,shadowmask_pars_fragment:sv,skinbase_vertex:av,skinning_pars_vertex:ov,skinning_vertex:lv,skinnormal_vertex:cv,specularmap_fragment:uv,specularmap_pars_fragment:hv,tonemapping_fragment:fv,tonemapping_pars_fragment:dv,transmission_fragment:pv,transmission_pars_fragment:mv,uv_pars_fragment:gv,uv_pars_vertex:xv,uv_vertex:vv,worldpos_vertex:yv,background_vert:_v,background_frag:Mv,backgroundCube_vert:bv,backgroundCube_frag:Sv,cube_vert:Tv,cube_frag:wv,depth_vert:Av,depth_frag:Ev,distance_vert:Rv,distance_frag:Cv,equirect_vert:Pv,equirect_frag:Iv,linedashed_vert:Lv,linedashed_frag:Dv,meshbasic_vert:Nv,meshbasic_frag:Uv,meshlambert_vert:Fv,meshlambert_frag:Ov,meshmatcap_vert:Bv,meshmatcap_frag:zv,meshnormal_vert:kv,meshnormal_frag:Vv,meshphong_vert:Hv,meshphong_frag:Gv,meshphysical_vert:Wv,meshphysical_frag:Xv,meshtoon_vert:qv,meshtoon_frag:Zv,points_vert:Yv,points_frag:jv,shadow_vert:Kv,shadow_frag:Jv,sprite_vert:Qv,sprite_frag:$v},ce={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Qn={basic:{uniforms:Qt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Qt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Qt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Qt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Qt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Oe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Qt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Qt([ce.points,ce.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Qt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Qt([ce.common,ce.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Qt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Qt([ce.sprite,ce.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Qt([ce.common,ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Qt([ce.lights,ce.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Qn.physical={uniforms:Qt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Kl={r:0,b:0,g:0},gr=new Nn,ey=new Fe;function ty(i,e,t,n,r,s){let a=new Oe(0),o=r===!0?0:1,l,c,h=null,f=0,u=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let b=y.backgroundBlurriness>0;M=e.get(M,b)}return M}function g(y){let M=!1,b=d(y);b===null?m(a,o):b&&b.isColor&&(m(b,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){let b=d(M);b&&(b.isCubeTexture||b.mapping===dr)?(c===void 0&&(c=new ht(new Ui(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:mr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),gr.copy(M.backgroundRotation),gr.x*=-1,gr.y*=-1,gr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(gr)),c.material.toneMapped=tt.getTransfer(b.colorSpace)!==lt,(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ht(new en(2,2),new Bt({name:"BackgroundMaterial",uniforms:mr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=tt.getTransfer(b.colorSpace)!==lt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Kl,Yu(i)),t.buffers.color.setClear(Kl.r,Kl.g,Kl.b,M,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:x,dispose:p}}function ny(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,a=!1;function o(R,F,z,W,V){let O=!1,B=f(R,W,z,F);s!==B&&(s=B,c(s.object)),O=d(R,W,z,V),O&&g(R,W,z,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,b(R,F,z,W),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,F,z,W){let V=W.wireframe===!0,O=n[F.id];O===void 0&&(O={},n[F.id]=O);let B=R.isInstancedMesh===!0?R.id:0,$=O[B];$===void 0&&($={},O[B]=$);let J=$[z.id];J===void 0&&(J={},$[z.id]=J);let oe=J[V];return oe===void 0&&(oe=u(l()),J[V]=oe),oe}function u(R){let F=[],z=[],W=[];for(let V=0;V<t;V++)F[V]=0,z[V]=0,W[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:W,object:R,attributes:{},index:null}}function d(R,F,z,W){let V=s.attributes,O=F.attributes,B=0,$=z.getAttributes();for(let J in $)if($[J].location>=0){let me=V[J],ee=O[J];if(ee===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor)),me===void 0||me.attribute!==ee||ee&&me.data!==ee.data)return!0;B++}return s.attributesNum!==B||s.index!==W}function g(R,F,z,W){let V={},O=F.attributes,B=0,$=z.getAttributes();for(let J in $)if($[J].location>=0){let me=O[J];me===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(me=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(me=R.instanceColor));let ee={};ee.attribute=me,me&&me.data&&(ee.data=me.data),V[J]=ee,B++}s.attributes=V,s.attributesNum=B,s.index=W}function x(){let R=s.newAttributes;for(let F=0,z=R.length;F<z;F++)R[F]=0}function m(R){p(R,0)}function p(R,F){let z=s.newAttributes,W=s.enabledAttributes,V=s.attributeDivisors;z[R]=1,W[R]===0&&(i.enableVertexAttribArray(R),W[R]=1),V[R]!==F&&(i.vertexAttribDivisor(R,F),V[R]=F)}function y(){let R=s.newAttributes,F=s.enabledAttributes;for(let z=0,W=F.length;z<W;z++)F[z]!==R[z]&&(i.disableVertexAttribArray(z),F[z]=0)}function M(R,F,z,W,V,O,B){B===!0?i.vertexAttribIPointer(R,F,z,V,O):i.vertexAttribPointer(R,F,z,W,V,O)}function b(R,F,z,W){x();let V=W.attributes,O=z.getAttributes(),B=F.defaultAttributeValues;for(let $ in O){let J=O[$];if(J.location>=0){let oe=V[$];if(oe===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(oe=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(oe=R.instanceColor)),oe!==void 0){let me=oe.normalized,ee=oe.itemSize,xe=e.get(oe);if(xe===void 0)continue;let Ne=xe.buffer,Re=xe.type,N=xe.bytesPerElement,j=Re===i.INT||Re===i.UNSIGNED_INT||oe.gpuType===ol;if(oe.isInterleavedBufferAttribute){let K=oe.data,Ce=K.stride,Se=oe.offset;if(K.isInstancedInterleavedBuffer){for(let Ie=0;Ie<J.locationSize;Ie++)p(J.location+Ie,K.meshPerAttribute);R.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ie=0;Ie<J.locationSize;Ie++)m(J.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let Ie=0;Ie<J.locationSize;Ie++)M(J.location+Ie,ee/J.locationSize,Re,me,Ce*N,(Se+ee/J.locationSize*Ie)*N,j)}else{if(oe.isInstancedBufferAttribute){for(let K=0;K<J.locationSize;K++)p(J.location+K,oe.meshPerAttribute);R.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let K=0;K<J.locationSize;K++)m(J.location+K);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let K=0;K<J.locationSize;K++)M(J.location+K,ee/J.locationSize,Re,me,ee*N,ee/J.locationSize*K*N,j)}}else if(B!==void 0){let me=B[$];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(J.location,me);break;case 3:i.vertexAttrib3fv(J.location,me);break;case 4:i.vertexAttrib4fv(J.location,me);break;default:i.vertexAttrib1fv(J.location,me)}}}}y()}function A(){T();for(let R in n){let F=n[R];for(let z in F){let W=F[z];for(let V in W){let O=W[V];for(let B in O)h(O[B].object),delete O[B];delete W[V]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let F=n[R.id];for(let z in F){let W=F[z];for(let V in W){let O=W[V];for(let B in O)h(O[B].object),delete O[B];delete W[V]}}delete n[R.id]}function P(R){for(let F in n){let z=n[F];for(let W in z){let V=z[W];if(V[R.id]===void 0)continue;let O=V[R.id];for(let B in O)h(O[B].object),delete O[B];delete V[R.id]}}}function _(R){for(let F in n){let z=n[F],W=R.isInstancedMesh===!0?R.id:0,V=z[W];if(V!==void 0){for(let O in V){let B=V[O];for(let $ in B)h(B[$].object),delete B[$];delete V[O]}delete z[W],Object.keys(z).length===0&&delete n[F]}}}function T(){k(),a=!0,s!==r&&(s=r,c(s.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:k,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function iy(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ry(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(P){return!(P!==Dt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let _=P===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Xt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==gn&&!_)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,maxSamples:A,samples:E}}function sy(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Vn,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||r;return r=u,n=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let y=s?0:n,M=y*4,b=p.clippingState||null;l.value=b,b=h(g,u,M,d);for(let A=0;A!==M;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,b=d;M!==x;++M,b+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ki=4,ap=[.125,.215,.35,.446,.526,.582],vr=20,ay=256,Ta=new Fi,op=new Oe,Qu=null,$u=0,eh=0,th=!1,oy=new I,Ql=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=oy}=s;Qu=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Qu,$u,eh),this._renderer.xr.enabled=th,e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Oi||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qu=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:it,minFilter:it,generateMipmaps:!1,type:Mn,format:Dt,colorSpace:Zt,depthBuffer:!1},r=lp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lp(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ly(s)),this._blurMaterial=uy(s,e,t),this._ggxMaterial=cy(s,e,t)}return r}_compileMaterial(e){let t=new ht(new Gt,e);this._renderer.compile(t,Ta)}_sceneToCubeUV(e,t,n,r,s){let l=new St(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(op),f.toneMapping=mn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new Ui,new Lt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,p=!0):(m.color.copy(op),p=!0);for(let M=0;M<6;M++){let b=M%3;b===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):b===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));let A=this._cubeSize;ss(r,b*A,M>2?A:0,A,A),f.setRenderTarget(r),p&&f.render(x,l),f.render(e,l)}f.toneMapping=d,f.autoClear=u,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Oi||e.mapping===fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=up()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cp());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;ss(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ta)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,d=f*u,{_lodMax:g}=this,x=this._sizeLods[n],m=3*x*(n>g-ki?n-g+ki:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=g-t,ss(s,m,p,3*x,2*x),r.setRenderTarget(s),r.render(o,Ta),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,ss(e,m,p,3*x,2*x),r.setRenderTarget(e),r.render(o,Ta)}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ue("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[r];f.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*vr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):vr;m>vr&&Ee(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vr}`);let p=[],y=0;for(let P=0;P<vr;++P){let _=P/x,T=Math.exp(-_*_/2);p.push(T),P===0?y+=T:P<m&&(y+=2*T)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;let b=this._sizeLods[r],A=3*b*(r>M-ki?r-M+ki:0),E=4*(this._cubeSize-b);ss(t,A,E,3*b,2*b),l.setRenderTarget(t),l.render(f,Ta)}};function ly(i){let e=[],t=[],n=[],r=i,s=i-ki+1+ap.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let l=1/o;a>i-ki?l=ap[a-i+ki-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),M=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let E=0;E<d;E++){let P=E%3*2/3-1,_=E>2?0:-1,T=[P,_,0,P+2/3,_,0,P+2/3,_+1,0,P,_,0,P+2/3,_+1,0,P,_+1,0];y.set(T,x*g*E),M.set(u,m*g*E);let k=[E,E,E,E,E,E];b.set(k,p*g*E)}let A=new Gt;A.setAttribute("position",new Ft(y,x)),A.setAttribute("uv",new Ft(M,m)),A.setAttribute("faceIndex",new Ft(b,p)),n.push(new ht(A,null)),r>ki&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function lp(i,e,t){let n=new dn(i,e,t);return n.texture.mapping=dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ss(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function cy(i,e,t){return new Bt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ay,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ec(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function uy(i,e,t){let n=new Float32Array(vr),r=new I(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function cp(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function up(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function ec(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var $l=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ks(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ui(5,5,5),s=new Bt({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:jn});s.uniforms.tEquirect.value=t;let a=new ht(r,s),o=t.minFilter;return t.minFilter===Wt&&(t.minFilter=it),new el(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};function hy(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,d=!1){return u==null?null:d?a(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===sl||d===al)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new $l(g.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let d=u.mapping,g=d===sl||d===al,x=d===Oi||d===fr;if(g||x){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ql(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return g&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Ql(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===sl?u.mapping=Oi:d===al&&(u.mapping=fr),u}function l(u){let d=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function fy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ks("WebGLRenderer: "+n+" extension not supported."),r}}}function dy(i,e,t,n){let r={},s=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];let d=s.get(u);d&&(e.remove(d),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(g===void 0)return;if(d!==null){let y=d.array;x=d.version;for(let M=0,b=y.length;M<b;M+=3){let A=y[M+0],E=y[M+1],P=y[M+2];u.push(A,E,E,P,P,A)}}else{let y=g.array;x=g.version;for(let M=0,b=y.length/3-1;M<b;M+=3){let A=M+0,E=M+1,P=M+2;u.push(A,E,E,P,P,A)}}let m=new(g.count>=65535?Gs:Hs)(u,1);m.version=x;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function h(f){let u=s.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function py(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,s,u*a),t.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,u*a,g),t.update(d,n,g))}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(u,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,u,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function my(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function gy(i,e,t){let n=new WeakMap,r=new _t;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let T=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let b=o.attributes.position.count*M,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*A*4*f),P=new Vs(E,b,A,f);P.type=gn,P.needsUpdate=!0;let _=M*4;for(let k=0;k<f;k++){let R=m[k],F=p[k],z=y[k],W=b*A*4*k;for(let V=0;V<R.count;V++){let O=V*_;d===!0&&(r.fromBufferAttribute(R,V),E[W+O+0]=r.x,E[W+O+1]=r.y,E[W+O+2]=r.z,E[W+O+3]=0),g===!0&&(r.fromBufferAttribute(F,V),E[W+O+4]=r.x,E[W+O+5]=r.y,E[W+O+6]=r.z,E[W+O+7]=0),x===!0&&(r.fromBufferAttribute(z,V),E[W+O+8]=r.x,E[W+O+9]=r.y,E[W+O+10]=r.z,E[W+O+11]=z.itemSize===4?r.w:1)}}u={count:f,texture:P,size:new pe(b,A)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function xy(i,e,t,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var vy={[Ru]:"LINEAR_TONE_MAPPING",[Cu]:"REINHARD_TONE_MAPPING",[Pu]:"CINEON_TONE_MAPPING",[Iu]:"ACES_FILMIC_TONE_MAPPING",[Du]:"AGX_TONE_MAPPING",[Nu]:"NEUTRAL_TONE_MAPPING",[Lu]:"CUSTOM_TONE_MAPPING"};function yy(i,e,t,n,r){let s=new dn(e,t,{type:i,depthBuffer:n,stencilBuffer:r}),a=new dn(e,t,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),o=new Gt;o.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let l=new Xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new ht(o,l),h=new Fi(-1,1,1,-1,0,1),f=null,u=null,d=!1,g,x=null,m=[],p=!1;this.setSize=function(y,M){s.setSize(y,M),a.setSize(y,M);for(let b=0;b<m.length;b++){let A=m[b];A.setSize&&A.setSize(y,M)}},this.setEffects=function(y){m=y,p=m.length>0&&m[0].isRenderPass===!0;let M=s.width,b=s.height;for(let A=0;A<m.length;A++){let E=m[A];E.setSize&&E.setSize(M,b)}},this.begin=function(y,M){if(d||y.toneMapping===mn&&m.length===0)return!1;if(x=M,M!==null){let b=M.width,A=M.height;(s.width!==b||s.height!==A)&&this.setSize(b,A)}return p===!1&&y.setRenderTarget(s),g=y.toneMapping,y.toneMapping=mn,!0},this.hasRenderPass=function(){return p},this.end=function(y,M){y.toneMapping=g,d=!0;let b=s,A=a;for(let E=0;E<m.length;E++){let P=m[E];if(P.enabled!==!1&&(P.render(y,A,b,M),P.needsSwap!==!1)){let _=b;b=A,A=_}}if(f!==y.outputColorSpace||u!==y.toneMapping){f=y.outputColorSpace,u=y.toneMapping,l.defines={},tt.getTransfer(f)===lt&&(l.defines.SRGB_TRANSFER="");let E=vy[u];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,y.setRenderTarget(x),y.render(c,h),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Cp=new It,rh=new Ni(1,1),Pp=new Vs,Ip=new Uo,Lp=new Ks,hp=[],fp=[],dp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function ls(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=hp[r];if(s===void 0&&(s=new Float32Array(r),hp[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tc(i,e){let t=fp[e];t===void 0&&(t=new Int32Array(e),fp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _y(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Ty(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;mp.set(n),i.uniformMatrix2fv(this.addr,!1,mp),kt(t,n)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;pp.set(n),i.uniformMatrix3fv(this.addr,!1,pp),kt(t,n)}}function Ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;dp.set(n),i.uniformMatrix4fv(this.addr,!1,dp),kt(t,n)}}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function Iy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Uy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(rh.compareFunction=t.isReversedDepthBuffer()?jl:Yl,s=rh):s=Cp,t.setTexture2D(e||s,r)}function Fy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ip,r)}function Oy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Lp,r)}function By(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Pp,r)}function zy(i){switch(i){case 5126:return _y;case 35664:return My;case 35665:return by;case 35666:return Sy;case 35674:return Ty;case 35675:return wy;case 35676:return Ay;case 5124:case 35670:return Ey;case 35667:case 35671:return Ry;case 35668:case 35672:return Cy;case 35669:case 35673:return Py;case 5125:return Iy;case 36294:return Ly;case 36295:return Dy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}function ky(i,e){i.uniform1fv(this.addr,e)}function Vy(i,e){let t=ls(e,this.size,2);i.uniform2fv(this.addr,t)}function Hy(i,e){let t=ls(e,this.size,3);i.uniform3fv(this.addr,t)}function Gy(i,e){let t=ls(e,this.size,4);i.uniform4fv(this.addr,t)}function Wy(i,e){let t=ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xy(i,e){let t=ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qy(i,e){let t=ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zy(i,e){i.uniform1iv(this.addr,e)}function Yy(i,e){i.uniform2iv(this.addr,e)}function jy(i,e){i.uniform3iv(this.addr,e)}function Ky(i,e){i.uniform4iv(this.addr,e)}function Jy(i,e){i.uniform1uiv(this.addr,e)}function Qy(i,e){i.uniform2uiv(this.addr,e)}function $y(i,e){i.uniform3uiv(this.addr,e)}function e_(i,e){i.uniform4uiv(this.addr,e)}function t_(i,e,t){let n=this.cache,r=e.length,s=tc(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=rh:a=Cp;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function n_(i,e,t){let n=this.cache,r=e.length,s=tc(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ip,s[a])}function i_(i,e,t){let n=this.cache,r=e.length,s=tc(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Lp,s[a])}function r_(i,e,t){let n=this.cache,r=e.length,s=tc(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Pp,s[a])}function s_(i){switch(i){case 5126:return ky;case 35664:return Vy;case 35665:return Hy;case 35666:return Gy;case 35674:return Wy;case 35675:return Xy;case 35676:return qy;case 5124:case 35670:return Zy;case 35667:case 35671:return Yy;case 35668:case 35672:return jy;case 35669:case 35673:return Ky;case 5125:return Jy;case 36294:return Qy;case 36295:return $y;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return r_}}var sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zy(t.type)}},ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s_(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function gp(i,e){i.seq.push(e),i.map[e.id]=e}function a_(i,e,t){let n=i.name,r=n.length;for(nh.lastIndex=0;;){let s=nh.exec(n),a=nh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){gp(t,c===void 0?new sh(o,i,e):new ah(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new oh(o),gp(t,f)),t=f}}}var as=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);a_(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function xp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var o_=37297,l_=0;function c_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vp=new Xe;function u_(i){tt._getMatrix(vp,tt.workingColorSpace,i);let e=`mat3( ${vp.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Bs:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+c_(i.getShaderSource(e),o)}else return s}function h_(i,e){let t=u_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var f_={[Ru]:"Linear",[Cu]:"Reinhard",[Pu]:"Cineon",[Iu]:"ACESFilmic",[Du]:"AgX",[Nu]:"Neutral",[Lu]:"Custom"};function d_(i,e){let t=f_[e];return t===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new I;function p_(){tt.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function g_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Aa(i){return i!==""}function _p(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(i){return i.replace(v_,__)}var y_=new Map;function __(i,e){let t=je[e];if(t===void 0){let n=y_.get(e);if(n!==void 0)t=je[n],Ee('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return lh(t)}var M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(i){return i.replace(M_,b_)}function b_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var S_={[xa]:"SHADOWMAP_TYPE_PCF",[ts]:"SHADOWMAP_TYPE_VSM"};function T_(i){return S_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w_={[Oi]:"ENVMAP_TYPE_CUBE",[fr]:"ENVMAP_TYPE_CUBE",[dr]:"ENVMAP_TYPE_CUBE_UV"};function A_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":w_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var E_={[fr]:"ENVMAP_MODE_REFRACTION"};function R_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":E_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C_={[Eu]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[Ud]:"ENVMAP_BLENDING_ADD"};function P_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C_[i.combine]||"ENVMAP_BLENDING_NONE"}function I_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function L_(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=T_(t),c=A_(t),h=R_(t),f=P_(t),u=I_(t),d=m_(t),g=g_(s),x=r.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Aa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Aa).join(`
`),p.length>0&&(p+=`
`)):(m=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?je.tonemapping_pars_fragment:"",t.toneMapping!==mn?d_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,h_("linearToOutputTexel",t.outputColorSpace),p_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),a=lh(a),a=_p(a,t),a=Mp(a,t),o=lh(o),o=_p(o,t),o=Mp(o,t),a=bp(a),o=bp(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+a,b=y+p+o,A=xp(r,r.VERTEX_SHADER,M),E=xp(r,r.FRAGMENT_SHADER,b);r.attachShader(x,A),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function P(R){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(x)||"",z=r.getShaderInfoLog(A)||"",W=r.getShaderInfoLog(E)||"",V=F.trim(),O=z.trim(),B=W.trim(),$=!0,J=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,A,E);else{let oe=yp(r,A,"vertex"),me=yp(r,E,"fragment");Ue("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+oe+`
`+me)}else V!==""?Ee("WebGLProgram: Program Info Log:",V):(O===""||B==="")&&(J=!1);J&&(R.diagnostics={runnable:$,programLog:V,vertexShader:{log:O,prefix:m},fragmentShader:{log:B,prefix:p}})}r.deleteShader(A),r.deleteShader(E),_=new as(r,x),T=x_(r,x)}let _;this.getUniforms=function(){return _===void 0&&P(this),_};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(x,o_)),k},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}var D_=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uh(e),t.set(e,n)),n}},uh=class{constructor(e){this.id=D_++,this.code=e,this.usedTimes=0}};function N_(i,e,t,n,r,s){let a=new Gr,o=new ch,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,T,k,R,F){let z=R.fog,W=F.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||V,O),$=B&&B.mapping===dr?B.image.height:null,J=d[_.type];_.precision!==null&&(u=n.getMaxPrecision(_.precision),u!==_.precision&&Ee("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,me=oe!==void 0?oe.length:0,ee=0;W.morphAttributes.position!==void 0&&(ee=1),W.morphAttributes.normal!==void 0&&(ee=2),W.morphAttributes.color!==void 0&&(ee=3);let xe,Ne,Re,N;if(J){let ct=Qn[J];xe=ct.vertexShader,Ne=ct.fragmentShader}else xe=_.vertexShader,Ne=_.fragmentShader,o.update(_),Re=o.getVertexShaderID(_),N=o.getFragmentShaderID(_);let j=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),Ce=F.isInstancedMesh===!0,Se=F.isBatchedMesh===!0,Ie=!!_.map,nt=!!_.matcap,He=!!B,$e=!!_.aoMap,et=!!_.lightMap,de=!!_.bumpMap,st=!!_.normalMap,C=!!_.displacementMap,ze=!!_.emissiveMap,Ge=!!_.metalnessMap,qe=!!_.roughnessMap,le=_.anisotropy>0,w=_.clearcoat>0,v=_.dispersion>0,D=_.iridescence>0,Z=_.sheen>0,Q=_.transmission>0,Y=le&&!!_.anisotropyMap,_e=w&&!!_.clearcoatMap,se=w&&!!_.clearcoatNormalMap,De=w&&!!_.clearcoatRoughnessMap,Be=D&&!!_.iridescenceMap,te=D&&!!_.iridescenceThicknessMap,ie=Z&&!!_.sheenColorMap,Me=Z&&!!_.sheenRoughnessMap,Te=!!_.specularMap,ge=!!_.specularColorMap,Ke=!!_.specularIntensityMap,L=Q&&!!_.transmissionMap,ae=Q&&!!_.thicknessMap,re=!!_.gradientMap,ye=!!_.alphaMap,ne=_.alphaTest>0,q=!!_.alphaHash,be=!!_.extensions,ke=mn;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ke=i.toneMapping);let yt={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:xe,fragmentShader:Ne,defines:_.defines,customVertexShaderID:Re,customFragmentShaderID:N,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Se,batchingColor:Se&&F._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&F.instanceColor!==null,instancingMorph:Ce&&F.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Zt,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:nt,envMap:He,envMapMode:He&&B.mapping,envMapCubeUVHeight:$,aoMap:$e,lightMap:et,bumpMap:de,normalMap:st,displacementMap:C,emissiveMap:ze,normalMapObjectSpace:st&&_.normalMapType===Vd,normalMapTangentSpace:st&&_.normalMapType===Hu,metalnessMap:Ge,roughnessMap:qe,anisotropy:le,anisotropyMap:Y,clearcoat:w,clearcoatMap:_e,clearcoatNormalMap:se,clearcoatRoughnessMap:De,dispersion:v,iridescence:D,iridescenceMap:Be,iridescenceThicknessMap:te,sheen:Z,sheenColorMap:ie,sheenRoughnessMap:Me,specularMap:Te,specularColorMap:ge,specularIntensityMap:Ke,transmission:Q,transmissionMap:L,thicknessMap:ae,gradientMap:re,opaque:_.transparent===!1&&_.blending===$i&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:ne,alphaHash:q,combine:_.combine,mapUv:Ie&&g(_.map.channel),aoMapUv:$e&&g(_.aoMap.channel),lightMapUv:et&&g(_.lightMap.channel),bumpMapUv:de&&g(_.bumpMap.channel),normalMapUv:st&&g(_.normalMap.channel),displacementMapUv:C&&g(_.displacementMap.channel),emissiveMapUv:ze&&g(_.emissiveMap.channel),metalnessMapUv:Ge&&g(_.metalnessMap.channel),roughnessMapUv:qe&&g(_.roughnessMap.channel),anisotropyMapUv:Y&&g(_.anisotropyMap.channel),clearcoatMapUv:_e&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:se&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:te&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(_.sheenRoughnessMap.channel),specularMapUv:Te&&g(_.specularMap.channel),specularColorMapUv:ge&&g(_.specularColorMap.channel),specularIntensityMapUv:Ke&&g(_.specularIntensityMap.channel),transmissionMapUv:L&&g(_.transmissionMap.channel),thicknessMapUv:ae&&g(_.thicknessMap.channel),alphaMapUv:ye&&g(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(st||le),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(Ie||ye),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||W.attributes.normal===void 0&&st===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:K,skinning:F.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ee,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===lt,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&tt.getTransfer(_.emissiveMap.colorSpace)===lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Et,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:be&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&_.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function m(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let k in _.defines)T.push(k),T.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(p(T,_),y(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function y(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let T=d[_.type],k;if(T){let R=Qn[T];k=ip.clone(R.uniforms)}else k=_.uniforms;return k}function b(_,T){let k=h.get(T);return k!==void 0?++k.usedTimes:(k=new L_(i,T,_,r),c.push(k),h.set(T,k)),k}function A(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function P(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:M,acquireProgram:b,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:P}}function U_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function F_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Tp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wp(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,x,m,p){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},i[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=g,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=p),e++,y}function l(u,d,g,x,m,p){let y=o(u,d,g,x,m,p);g.transmission>0?n.push(y):g.transparent===!0?r.push(y):t.push(y)}function c(u,d,g,x,m,p){let y=o(u,d,g,x,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?r.unshift(y):t.unshift(y)}function h(u,d){t.length>1&&t.sort(u||F_),n.length>1&&n.sort(d||Tp),r.length>1&&r.sort(d||Tp)}function f(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:h}}function O_(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new wp,i.set(n,[a])):r>=s.length?(a=new wp,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function B_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Oe};break;case"SpotLight":t={position:new I,direction:new I,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function z_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k_=0;function V_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function H_(i){let e=new B_,t=z_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let r=new I,s=new Fe,a=new Fe;function o(c){let h=0,f=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,M=0,b=0,A=0,E=0,P=0;c.sort(V_);for(let T=0,k=c.length;T<k;T++){let R=c[T],F=R.color,z=R.intensity,W=R.distance,V=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===pr?V=R.shadow.map.texture:V=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*z,f+=F.g*z,u+=F.b*z;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],z);P++}else if(R.isDirectionalLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,$=t.get(R);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=O,d++}else if(R.isSpotLight){let O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(F).multiplyScalar(z),O.distance=W,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[x]=O;let B=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,B.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[x]=B.matrix,R.castShadow){let $=t.get(R);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=V,b++}x++}else if(R.isRectAreaLight){let O=e.get(R);O.color.copy(F).multiplyScalar(z),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=O,m++}else if(R.isPointLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let B=R.shadow,$=t.get(R);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,$.shadowCameraNear=B.camera.near,$.shadowCameraFar=B.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=O,g++}else if(R.isHemisphereLight){let O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(z),O.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let _=n.hash;(_.directionalLength!==d||_.pointLength!==g||_.spotLength!==x||_.rectAreaLength!==m||_.hemiLength!==p||_.numDirectionalShadows!==y||_.numPointShadows!==M||_.numSpotShadows!==b||_.numSpotMaps!==A||_.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=b+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,_.directionalLength=d,_.pointLength=g,_.spotLength=x,_.rectAreaLength=m,_.hemiLength=p,_.numDirectionalShadows=y,_.numPointShadows=M,_.numSpotShadows=b,_.numSpotMaps=A,_.numLightProbes=P,n.version=k_++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let M=c[p];if(M.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),f++}else if(M.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Ap(i){let e=new H_(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function G_(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Ap(i),e.set(r,[o])):s>=a.length?(o=new Ap(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,q_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Z_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ep=new Fe,wa=new I,ih=new I;function Y_(i,e,t){let n=new jr,r=new pe,s=new pe,a=new _t,o=new qo,l=new Zo,c={},h=t.maxTextureSize,f={[Dn]:tn,[tn]:Dn,[Et]:Et},u=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let p=this.type;this.render=function(E,P,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===md&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=xa);let T=i.getRenderTarget(),k=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(jn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=p!==this.type;z&&P.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(V=>V.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,V=E.length;W<V;W++){let O=E[W],B=O.shadow;if(B===void 0){Ee("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let $=B.getFrameExtents();r.multiply($),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/$.x),r.x=s.x*$.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/$.y),r.y=s.y*$.y,B.mapSize.y=s.y));let J=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=J,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ts){if(O.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new dn(r.x,r.y,{format:pr,type:Mn,minFilter:it,magFilter:it,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new Ni(r.x,r.y,gn),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=Wn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vt,B.map.depthTexture.magFilter=vt}else O.isPointLight?(B.map=new $l(r.x),B.map.depthTexture=new Bo(r.x,On)):(B.map=new dn(r.x,r.y),B.map.depthTexture=new Ni(r.x,r.y,On)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=Wn,this.type===xa?(B.map.depthTexture.compareFunction=J?jl:Yl,B.map.depthTexture.minFilter=it,B.map.depthTexture.magFilter=it):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vt,B.map.depthTexture.magFilter=vt);B.camera.updateProjectionMatrix()}let oe=B.map.isWebGLCubeRenderTarget?6:1;for(let me=0;me<oe;me++){if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,me),i.clear();else{me===0&&(i.setRenderTarget(B.map),i.clear());let ee=B.getViewport(me);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),F.viewport(a)}if(O.isPointLight){let ee=B.camera,xe=B.matrix,Ne=O.distance||ee.far;Ne!==ee.far&&(ee.far=Ne,ee.updateProjectionMatrix()),wa.setFromMatrixPosition(O.matrixWorld),ee.position.copy(wa),ih.copy(ee.position),ih.add(q_[me]),ee.up.copy(Z_[me]),ee.lookAt(ih),ee.updateMatrixWorld(),xe.makeTranslation(-wa.x,-wa.y,-wa.z),Ep.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ep,ee.coordinateSystem,ee.reversedDepth)}else B.updateMatrices(O);n=B.getFrustum(),b(P,_,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===ts&&y(B,_),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,k,R)};function y(E,P){let _=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new dn(r.x,r.y,{format:pr,type:Mn})),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(P,null,_,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(P,null,_,d,x,null)}function M(E,P,_,T){let k=null,R=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)k=R;else if(k=_.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let F=k.uuid,z=P.uuid,W=c[F];W===void 0&&(W={},c[F]=W);let V=W[z];V===void 0&&(V=k.clone(),W[z]=V,P.addEventListener("dispose",A)),k=V}if(k.visible=P.visible,k.wireframe=P.wireframe,T===ts?k.side=P.shadowSide!==null?P.shadowSide:P.side:k.side=P.shadowSide!==null?P.shadowSide:f[P.side],k.alphaMap=P.alphaMap,k.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,k.map=P.map,k.clipShadows=P.clipShadows,k.clippingPlanes=P.clippingPlanes,k.clipIntersection=P.clipIntersection,k.displacementMap=P.displacementMap,k.displacementScale=P.displacementScale,k.displacementBias=P.displacementBias,k.wireframeLinewidth=P.wireframeLinewidth,k.linewidth=P.linewidth,_.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let F=i.properties.get(k);F.light=_}return k}function b(E,P,_,T,k){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&k===ts)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let z=e.update(E),W=E.material;if(Array.isArray(W)){let V=z.groups;for(let O=0,B=V.length;O<B;O++){let $=V[O],J=W[$.materialIndex];if(J&&J.visible){let oe=M(E,J,T,k);E.onBeforeShadow(i,E,P,_,z,oe,$),i.renderBufferDirect(_,null,z,oe,E,$),E.onAfterShadow(i,E,P,_,z,oe,$)}}}else if(W.visible){let V=M(E,W,T,k);E.onBeforeShadow(i,E,P,_,z,V,null),i.renderBufferDirect(_,null,z,V,E,null),E.onAfterShadow(i,E,P,_,z,V,null)}}let F=E.children;for(let z=0,W=F.length;z<W;z++)b(F[z],P,_,T,k)}function A(E){E.target.removeEventListener("dispose",A);for(let _ in c){let T=c[_],k=E.target.uuid;k in T&&(T[k].dispose(),delete T[k])}}}function j_(i,e){function t(){let L=!1,ae=new _t,re=null,ye=new _t(0,0,0,0);return{setMask:function(ne){re!==ne&&!L&&(i.colorMask(ne,ne,ne,ne),re=ne)},setLocked:function(ne){L=ne},setClear:function(ne,q,be,ke,yt){yt===!0&&(ne*=ke,q*=ke,be*=ke),ae.set(ne,q,be,ke),ye.equals(ae)===!1&&(i.clearColor(ne,q,be,ke),ye.copy(ae))},reset:function(){L=!1,re=null,ye.set(-1,0,0,0)}}}function n(){let L=!1,ae=!1,re=null,ye=null,ne=null;return{setReversed:function(q){if(ae!==q){let be=e.get("EXT_clip_control");q?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ae=q;let ke=ne;ne=null,this.setClear(ke)}},getReversed:function(){return ae},setTest:function(q){q?j(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(q){re!==q&&!L&&(i.depthMask(q),re=q)},setFunc:function(q){if(ae&&(q=Jd[q]),ye!==q){switch(q){case wo:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=q}},setLocked:function(q){L=q},setClear:function(q){ne!==q&&(ne=q,ae&&(q=1-q),i.clearDepth(q))},reset:function(){L=!1,re=null,ye=null,ne=null,ae=!1}}}function r(){let L=!1,ae=null,re=null,ye=null,ne=null,q=null,be=null,ke=null,yt=null;return{setTest:function(ct){L||(ct?j(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(ct){ae!==ct&&!L&&(i.stencilMask(ct),ae=ct)},setFunc:function(ct,ti,ni){(re!==ct||ye!==ti||ne!==ni)&&(i.stencilFunc(ct,ti,ni),re=ct,ye=ti,ne=ni)},setOp:function(ct,ti,ni){(q!==ct||be!==ti||ke!==ni)&&(i.stencilOp(ct,ti,ni),q=ct,be=ti,ke=ni)},setLocked:function(ct){L=ct},setClear:function(ct){yt!==ct&&(i.clearStencil(ct),yt=ct)},reset:function(){L=!1,ae=null,re=null,ye=null,ne=null,q=null,be=null,ke=null,yt=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,M=null,b=null,A=null,E=null,P=new Oe(0,0,0),_=0,T=!1,k=null,R=null,F=null,z=null,W=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,B=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec($)[1]),O=B>=1):$.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),O=B>=2);let J=null,oe={},me=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),xe=new _t().fromArray(me),Ne=new _t().fromArray(ee);function Re(L,ae,re,ye){let ne=new Uint8Array(4),q=i.createTexture();i.bindTexture(L,q),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<re;be++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(ae+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return q}let N={};N[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),N[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),N[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(er),de(!1),st(Su),j(i.CULL_FACE),$e(jn);function j(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function K(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ce(L,ae){return f[L]!==ae?(i.bindFramebuffer(L,ae),f[L]=ae,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Se(L,ae){let re=d,ye=!1;if(L){re=u.get(ae),re===void 0&&(re=[],u.set(ae,re));let ne=L.textures;if(re.length!==ne.length||re[0]!==i.COLOR_ATTACHMENT0){for(let q=0,be=ne.length;q<be;q++)re[q]=i.COLOR_ATTACHMENT0+q;re.length=ne.length,ye=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ye=!0);ye&&i.drawBuffers(re)}function Ie(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let nt={[Ii]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[vd]:i.FUNC_REVERSE_SUBTRACT};nt[yd]=i.MIN,nt[_d]=i.MAX;let He={[Md]:i.ZERO,[bd]:i.ONE,[Sd]:i.SRC_COLOR,[So]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Td]:i.ONE_MINUS_SRC_COLOR,[To]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Pd]:i.CONSTANT_COLOR,[Id]:i.ONE_MINUS_CONSTANT_COLOR,[Ld]:i.CONSTANT_ALPHA,[Dd]:i.ONE_MINUS_CONSTANT_ALPHA};function $e(L,ae,re,ye,ne,q,be,ke,yt,ct){if(L===jn){x===!0&&(K(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),L!==gd){if(L!==m||ct!==T){if((p!==Ii||b!==Ii)&&(i.blendEquation(i.FUNC_ADD),p=Ii,b=Ii),ct)switch(L){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tu:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",L);break}else switch(L){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wu:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",L);break}y=null,M=null,A=null,E=null,P.set(0,0,0),_=0,m=L,T=ct}return}ne=ne||ae,q=q||re,be=be||ye,(ae!==p||ne!==b)&&(i.blendEquationSeparate(nt[ae],nt[ne]),p=ae,b=ne),(re!==y||ye!==M||q!==A||be!==E)&&(i.blendFuncSeparate(He[re],He[ye],He[q],He[be]),y=re,M=ye,A=q,E=be),(ke.equals(P)===!1||yt!==_)&&(i.blendColor(ke.r,ke.g,ke.b,yt),P.copy(ke),_=yt),m=L,T=!1}function et(L,ae){L.side===Et?K(i.CULL_FACE):j(i.CULL_FACE);let re=L.side===tn;ae&&(re=!re),de(re),L.blending===$i&&L.transparent===!1?$e(jn):$e(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let ye=L.stencilWrite;o.setTest(ye),ye&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ze(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(L){k!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),k=L)}function st(L){L!==dd?(j(i.CULL_FACE),L!==R&&(L===Su?i.cullFace(i.BACK):L===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),R=L}function C(L){L!==F&&(O&&i.lineWidth(L),F=L)}function ze(L,ae,re){L?(j(i.POLYGON_OFFSET_FILL),(z!==ae||W!==re)&&(z=ae,W=re,a.getReversed()&&(ae=-ae),i.polygonOffset(ae,re))):K(i.POLYGON_OFFSET_FILL)}function Ge(L){L?j(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function qe(L){L===void 0&&(L=i.TEXTURE0+V-1),J!==L&&(i.activeTexture(L),J=L)}function le(L,ae,re){re===void 0&&(J===null?re=i.TEXTURE0+V-1:re=J);let ye=oe[re];ye===void 0&&(ye={type:void 0,texture:void 0},oe[re]=ye),(ye.type!==L||ye.texture!==ae)&&(J!==re&&(i.activeTexture(re),J=re),i.bindTexture(L,ae||N[L]),ye.type=L,ye.texture=ae)}function w(){let L=oe[J];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Z(){try{i.texSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Q(){try{i.texSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function se(){try{i.texStorage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function De(){try{i.texStorage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function Be(){try{i.texImage2D(...arguments)}catch(L){Ue("WebGLState:",L)}}function te(){try{i.texImage3D(...arguments)}catch(L){Ue("WebGLState:",L)}}function ie(L){xe.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),xe.copy(L))}function Me(L){Ne.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ne.copy(L))}function Te(L,ae){let re=c.get(ae);re===void 0&&(re=new WeakMap,c.set(ae,re));let ye=re.get(L);ye===void 0&&(ye=i.getUniformBlockIndex(ae,L.name),re.set(L,ye))}function ge(L,ae){let ye=c.get(ae).get(L);l.get(ae)!==ye&&(i.uniformBlockBinding(ae,ye,L.__bindingPointIndex),l.set(ae,ye))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,oe={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,M=null,b=null,A=null,E=null,P=new Oe(0,0,0),_=0,T=!1,k=null,R=null,F=null,z=null,W=null,xe.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:K,bindFramebuffer:Ce,drawBuffers:Se,useProgram:Ie,setBlending:$e,setMaterial:et,setFlipSided:de,setCullFace:st,setLineWidth:C,setPolygonOffset:ze,setScissorTest:Ge,activeTexture:qe,bindTexture:le,unbindTexture:w,compressedTexImage2D:v,compressedTexImage3D:D,texImage2D:Be,texImage3D:te,updateUBOMapping:Te,uniformBlockBinding:ge,texStorage2D:se,texStorage3D:De,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:_e,scissor:ie,viewport:Me,reset:Ke}}function K_(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function g(w,v){return d?new OffscreenCanvas(w,v):kr("canvas")}function x(w,v,D){let Z=1,Q=le(w);if((Q.width>D||Q.height>D)&&(Z=D/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let Y=Math.floor(Z*Q.width),_e=Math.floor(Z*Q.height);f===void 0&&(f=g(Y,_e));let se=v?g(Y,_e):f;return se.width=Y,se.height=_e,se.getContext("2d").drawImage(w,0,0,Y,_e),Ee("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+_e+")."),se}else return"data"in w&&Ee("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,v,D,Z,Q=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=v;if(v===i.RED&&(D===i.FLOAT&&(Y=i.R32F),D===i.HALF_FLOAT&&(Y=i.R16F),D===i.UNSIGNED_BYTE&&(Y=i.R8)),v===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.R8UI),D===i.UNSIGNED_SHORT&&(Y=i.R16UI),D===i.UNSIGNED_INT&&(Y=i.R32UI),D===i.BYTE&&(Y=i.R8I),D===i.SHORT&&(Y=i.R16I),D===i.INT&&(Y=i.R32I)),v===i.RG&&(D===i.FLOAT&&(Y=i.RG32F),D===i.HALF_FLOAT&&(Y=i.RG16F),D===i.UNSIGNED_BYTE&&(Y=i.RG8)),v===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RG8UI),D===i.UNSIGNED_SHORT&&(Y=i.RG16UI),D===i.UNSIGNED_INT&&(Y=i.RG32UI),D===i.BYTE&&(Y=i.RG8I),D===i.SHORT&&(Y=i.RG16I),D===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),D===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),D===i.UNSIGNED_INT&&(Y=i.RGB32UI),D===i.BYTE&&(Y=i.RGB8I),D===i.SHORT&&(Y=i.RGB16I),D===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),D===i.UNSIGNED_INT&&(Y=i.RGBA32UI),D===i.BYTE&&(Y=i.RGBA8I),D===i.SHORT&&(Y=i.RGBA16I),D===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(D===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){let _e=Q?Bs:tt.getTransfer(Z);D===i.FLOAT&&(Y=i.RGBA32F),D===i.HALF_FLOAT&&(Y=i.RGBA16F),D===i.UNSIGNED_BYTE&&(Y=_e===lt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(w,v){let D;return w?v===null||v===On||v===is?D=i.DEPTH24_STENCIL8:v===gn?D=i.DEPTH32F_STENCIL8:v===ns&&(D=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===On||v===is?D=i.DEPTH_COMPONENT24:v===gn?D=i.DEPTH_COMPONENT32F:v===ns&&(D=i.DEPTH_COMPONENT16),D}function A(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==vt&&w.minFilter!==it?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function E(w){let v=w.target;v.removeEventListener("dispose",E),_(v),v.isVideoTexture&&h.delete(v)}function P(w){let v=w.target;v.removeEventListener("dispose",P),k(v)}function _(w){let v=n.get(w);if(v.__webglInit===void 0)return;let D=w.source,Z=u.get(D);if(Z){let Q=Z[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(w),Object.keys(Z).length===0&&u.delete(D)}n.remove(w)}function T(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let D=w.source,Z=u.get(D);delete Z[v.__cacheKey],a.memory.textures--}function k(w){let v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let Q=0;Q<v.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let D=w.textures;for(let Z=0,Q=D.length;Z<Q;Z++){let Y=n.get(D[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(D[Z])}n.remove(w)}let R=0;function F(){R=0}function z(){let w=R;return w>=r.maxTextures&&Ee("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),R+=1,w}function W(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function V(w,v){let D=n.get(w);if(w.isVideoTexture&&Ge(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&D.__version!==w.version){let Z=w.image;if(Z===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{N(D,w,v);return}}else w.isExternalTexture&&(D.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+v)}function O(w,v){let D=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){N(D,w,v);return}else w.isExternalTexture&&(D.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+v)}function B(w,v){let D=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){N(D,w,v);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+v)}function $(w,v){let D=n.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&D.__version!==w.version){j(D,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+v)}let J={[nn]:i.REPEAT,[Jt]:i.CLAMP_TO_EDGE,[Gn]:i.MIRRORED_REPEAT},oe={[vt]:i.NEAREST,[Bi]:i.NEAREST_MIPMAP_NEAREST,[Fn]:i.NEAREST_MIPMAP_LINEAR,[it]:i.LINEAR,[Kn]:i.LINEAR_MIPMAP_NEAREST,[Wt]:i.LINEAR_MIPMAP_LINEAR},me={[Hd]:i.NEVER,[Zd]:i.ALWAYS,[Gd]:i.LESS,[Yl]:i.LEQUAL,[Wd]:i.EQUAL,[jl]:i.GEQUAL,[Xd]:i.GREATER,[qd]:i.NOTEQUAL};function ee(w,v){if(v.type===gn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===it||v.magFilter===Kn||v.magFilter===Fn||v.magFilter===Wt||v.minFilter===it||v.minFilter===Kn||v.minFilter===Fn||v.minFilter===Wt)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,J[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,J[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,J[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,oe[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,oe[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,me[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===vt||v.minFilter!==Fn&&v.minFilter!==Wt||v.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function xe(w,v){let D=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",E));let Z=v.source,Q=u.get(Z);Q===void 0&&(Q={},u.set(Z,Q));let Y=W(v);if(Y!==w.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),Q[Y].usedTimes++;let _e=Q[w.__cacheKey];_e!==void 0&&(Q[w.__cacheKey].usedTimes--,_e.usedTimes===0&&T(v)),w.__cacheKey=Y,w.__webglTexture=Q[Y].texture}return D}function Ne(w,v,D){return Math.floor(Math.floor(w/D)/v)}function Re(w,v,D,Z){let Y=w.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,D,Z,v.data);else{Y.sort((te,ie)=>te.start-ie.start);let _e=0;for(let te=1;te<Y.length;te++){let ie=Y[_e],Me=Y[te],Te=ie.start+ie.count,ge=Ne(Me.start,v.width,4),Ke=Ne(ie.start,v.width,4);Me.start<=Te+1&&ge===Ke&&Ne(Me.start+Me.count-1,v.width,4)===ge?ie.count=Math.max(ie.count,Me.start+Me.count-ie.start):(++_e,Y[_e]=Me)}Y.length=_e+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let te=0,ie=Y.length;te<ie;te++){let Me=Y[te],Te=Math.floor(Me.start/4),ge=Math.ceil(Me.count/4),Ke=Te%v.width,L=Math.floor(Te/v.width),ae=ge,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Ke,L,ae,re,D,Z,v.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function N(w,v,D){let Z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=i.TEXTURE_3D);let Q=xe(w,v),Y=v.source;t.bindTexture(Z,w.__webglTexture,i.TEXTURE0+D);let _e=n.get(Y);if(Y.version!==_e.__version||Q===!0){t.activeTexture(i.TEXTURE0+D);let se=tt.getPrimaries(tt.workingColorSpace),De=v.colorSpace===xi?null:tt.getPrimaries(v.colorSpace),Be=v.colorSpace===xi||se===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let te=x(v.image,!1,r.maxTextureSize);te=qe(v,te);let ie=s.convert(v.format,v.colorSpace),Me=s.convert(v.type),Te=M(v.internalFormat,ie,Me,v.colorSpace,v.isVideoTexture);ee(Z,v);let ge,Ke=v.mipmaps,L=v.isVideoTexture!==!0,ae=_e.__version===void 0||Q===!0,re=Y.dataReady,ye=A(v,te);if(v.isDepthTexture)Te=b(v.format===zi,v.type),ae&&(L?t.texStorage2D(i.TEXTURE_2D,1,Te,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Te,te.width,te.height,0,ie,Me,null));else if(v.isDataTexture)if(Ke.length>0){L&&ae&&t.texStorage2D(i.TEXTURE_2D,ye,Te,Ke[0].width,Ke[0].height);for(let ne=0,q=Ke.length;ne<q;ne++)ge=Ke[ne],L?re&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ge.width,ge.height,ie,Me,ge.data):t.texImage2D(i.TEXTURE_2D,ne,Te,ge.width,ge.height,0,ie,Me,ge.data);v.generateMipmaps=!1}else L?(ae&&t.texStorage2D(i.TEXTURE_2D,ye,Te,te.width,te.height),re&&Re(v,te,ie,Me)):t.texImage2D(i.TEXTURE_2D,0,Te,te.width,te.height,0,ie,Me,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){L&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Te,Ke[0].width,Ke[0].height,te.depth);for(let ne=0,q=Ke.length;ne<q;ne++)if(ge=Ke[ne],v.format!==Dt)if(ie!==null)if(L){if(re)if(v.layerUpdates.size>0){let be=Ju(ge.width,ge.height,v.format,v.type);for(let ke of v.layerUpdates){let yt=ge.data.subarray(ke*be/ge.data.BYTES_PER_ELEMENT,(ke+1)*be/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ke,ge.width,ge.height,1,ie,yt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ge.width,ge.height,te.depth,ie,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Te,ge.width,ge.height,te.depth,0,ge.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ge.width,ge.height,te.depth,ie,Me,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Te,ge.width,ge.height,te.depth,0,ie,Me,ge.data)}else{L&&ae&&t.texStorage2D(i.TEXTURE_2D,ye,Te,Ke[0].width,Ke[0].height);for(let ne=0,q=Ke.length;ne<q;ne++)ge=Ke[ne],v.format!==Dt?ie!==null?L?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,ge.width,ge.height,ie,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Te,ge.width,ge.height,0,ge.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?re&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ge.width,ge.height,ie,Me,ge.data):t.texImage2D(i.TEXTURE_2D,ne,Te,ge.width,ge.height,0,ie,Me,ge.data)}else if(v.isDataArrayTexture)if(L){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Te,te.width,te.height,te.depth),re)if(v.layerUpdates.size>0){let ne=Ju(te.width,te.height,v.format,v.type);for(let q of v.layerUpdates){let be=te.data.subarray(q*ne/te.data.BYTES_PER_ELEMENT,(q+1)*ne/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,te.width,te.height,1,ie,Me,be)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ie,Me,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,te.width,te.height,te.depth,0,ie,Me,te.data);else if(v.isData3DTexture)L?(ae&&t.texStorage3D(i.TEXTURE_3D,ye,Te,te.width,te.height,te.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ie,Me,te.data)):t.texImage3D(i.TEXTURE_3D,0,Te,te.width,te.height,te.depth,0,ie,Me,te.data);else if(v.isFramebufferTexture){if(ae)if(L)t.texStorage2D(i.TEXTURE_2D,ye,Te,te.width,te.height);else{let ne=te.width,q=te.height;for(let be=0;be<ye;be++)t.texImage2D(i.TEXTURE_2D,be,Te,ne,q,0,ie,Me,null),ne>>=1,q>>=1}}else if(Ke.length>0){if(L&&ae){let ne=le(Ke[0]);t.texStorage2D(i.TEXTURE_2D,ye,Te,ne.width,ne.height)}for(let ne=0,q=Ke.length;ne<q;ne++)ge=Ke[ne],L?re&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ie,Me,ge):t.texImage2D(i.TEXTURE_2D,ne,Te,ie,Me,ge);v.generateMipmaps=!1}else if(L){if(ae){let ne=le(te);t.texStorage2D(i.TEXTURE_2D,ye,Te,ne.width,ne.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,Me,te)}else t.texImage2D(i.TEXTURE_2D,0,Te,ie,Me,te);m(v)&&p(Z),_e.__version=Y.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function j(w,v,D){if(v.image.length!==6)return;let Z=xe(w,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+D);let Y=n.get(Q);if(Q.version!==Y.__version||Z===!0){t.activeTexture(i.TEXTURE0+D);let _e=tt.getPrimaries(tt.workingColorSpace),se=v.colorSpace===xi?null:tt.getPrimaries(v.colorSpace),De=v.colorSpace===xi||_e===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Be=v.isCompressedTexture||v.image[0].isCompressedTexture,te=v.image[0]&&v.image[0].isDataTexture,ie=[];for(let q=0;q<6;q++)!Be&&!te?ie[q]=x(v.image[q],!0,r.maxCubemapSize):ie[q]=te?v.image[q].image:v.image[q],ie[q]=qe(v,ie[q]);let Me=ie[0],Te=s.convert(v.format,v.colorSpace),ge=s.convert(v.type),Ke=M(v.internalFormat,Te,ge,v.colorSpace),L=v.isVideoTexture!==!0,ae=Y.__version===void 0||Z===!0,re=Q.dataReady,ye=A(v,Me);ee(i.TEXTURE_CUBE_MAP,v);let ne;if(Be){L&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ke,Me.width,Me.height);for(let q=0;q<6;q++){ne=ie[q].mipmaps;for(let be=0;be<ne.length;be++){let ke=ne[be];v.format!==Dt?Te!==null?L?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,be,0,0,ke.width,ke.height,Te,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,be,Ke,ke.width,ke.height,0,ke.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,be,0,0,ke.width,ke.height,Te,ge,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,be,Ke,ke.width,ke.height,0,Te,ge,ke.data)}}}else{if(ne=v.mipmaps,L&&ae){ne.length>0&&ye++;let q=le(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ke,q.width,q.height)}for(let q=0;q<6;q++)if(te){L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ie[q].width,ie[q].height,Te,ge,ie[q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ke,ie[q].width,ie[q].height,0,Te,ge,ie[q].data);for(let be=0;be<ne.length;be++){let yt=ne[be].image[q].image;L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,be+1,0,0,yt.width,yt.height,Te,ge,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,be+1,Ke,yt.width,yt.height,0,Te,ge,yt.data)}}else{L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Te,ge,ie[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Ke,Te,ge,ie[q]);for(let be=0;be<ne.length;be++){let ke=ne[be];L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,be+1,0,0,Te,ge,ke.image[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,be+1,Ke,Te,ge,ke.image[q])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function K(w,v,D,Z,Q,Y){let _e=s.convert(D.format,D.colorSpace),se=s.convert(D.type),De=M(D.internalFormat,_e,se,D.colorSpace),Be=n.get(v),te=n.get(D);if(te.__renderTarget=v,!Be.__hasExternalTextures){let ie=Math.max(1,v.width>>Y),Me=Math.max(1,v.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,De,ie,Me,v.depth,0,_e,se,null):t.texImage2D(Q,Y,De,ie,Me,0,_e,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ze(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,te.__webglTexture,0,C(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,te.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(w,v,D){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let Z=v.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,Y=b(v.stencilBuffer,Q),_e=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ze(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,C(v),Y,v.width,v.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,C(v),Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,w)}else{let Z=v.textures;for(let Q=0;Q<Z.length;Q++){let Y=Z[Q],_e=s.convert(Y.format,Y.colorSpace),se=s.convert(Y.type),De=M(Y.internalFormat,_e,se,Y.colorSpace);ze(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,C(v),De,v.width,v.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,C(v),De,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,De,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(w,v,D){let Z=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(v.depthTexture);if(Q.__renderTarget=v,(!Q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,v.depthTexture.addEventListener("dispose",E)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ee(i.TEXTURE_CUBE_MAP,v.depthTexture);let Be=s.convert(v.depthTexture.format),te=s.convert(v.depthTexture.type),ie;v.depthTexture.format===Wn?ie=i.DEPTH_COMPONENT24:v.depthTexture.format===zi&&(ie=i.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ie,v.width,v.height,0,Be,te,null)}}else V(v.depthTexture,0);let Y=Q.__webglTexture,_e=C(v),se=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,De=v.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Wn)ze(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,se,Y,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,De,se,Y,0);else if(v.depthTexture.format===zi)ze(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,se,Y,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,De,se,Y,0);else throw new Error("Unknown depthTexture format")}function Ie(w){let v=n.get(w),D=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Z}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(D)for(let Z=0;Z<6;Z++)Se(v.__webglFramebuffer[Z],w,Z);else{let Z=w.texture.mipmaps;Z&&Z.length>0?Se(v.__webglFramebuffer[0],w,0):Se(v.__webglFramebuffer,w,0)}else if(D){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=i.createRenderbuffer(),Ce(v.__webglDepthbuffer[Z],w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else{let Z=w.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ce(v.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(w,v,D){let Z=n.get(w);v!==void 0&&K(Z.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Ie(w)}function He(w){let v=w.texture,D=n.get(w),Z=n.get(v);w.addEventListener("dispose",P);let Q=w.textures,Y=w.isWebGLCubeRenderTarget===!0,_e=Q.length>1;if(_e||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=v.version,a.memory.textures++),Y){D.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer[se]=[];for(let De=0;De<v.mipmaps.length;De++)D.__webglFramebuffer[se][De]=i.createFramebuffer()}else D.__webglFramebuffer[se]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){D.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)D.__webglFramebuffer[se]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(_e)for(let se=0,De=Q.length;se<De;se++){let Be=n.get(Q[se]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ze(w)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let se=0;se<Q.length;se++){let De=Q[se];D.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[se]);let Be=s.convert(De.format,De.colorSpace),te=s.convert(De.type),ie=M(De.internalFormat,Be,te,De.colorSpace,w.isXRRenderTarget===!0),Me=C(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,ie,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,D.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(D.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ee(i.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0)for(let De=0;De<v.mipmaps.length;De++)K(D.__webglFramebuffer[se][De],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,De);else K(D.__webglFramebuffer[se],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let se=0,De=Q.length;se<De;se++){let Be=Q[se],te=n.get(Be),ie=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ie=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,te.__webglTexture),ee(ie,Be),K(D.__webglFramebuffer,w,Be,i.COLOR_ATTACHMENT0+se,ie,0),m(Be)&&p(ie)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(se=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,Z.__webglTexture),ee(se,v),v.mipmaps&&v.mipmaps.length>0)for(let De=0;De<v.mipmaps.length;De++)K(D.__webglFramebuffer[De],w,v,i.COLOR_ATTACHMENT0,se,De);else K(D.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,se,0);m(v)&&p(se),t.unbindTexture()}w.depthBuffer&&Ie(w)}function $e(w){let v=w.textures;for(let D=0,Z=v.length;D<Z;D++){let Q=v[D];if(m(Q)){let Y=y(w),_e=n.get(Q).__webglTexture;t.bindTexture(Y,_e),p(Y),t.unbindTexture()}}}let et=[],de=[];function st(w){if(w.samples>0){if(ze(w)===!1){let v=w.textures,D=w.width,Z=w.height,Q=i.COLOR_BUFFER_BIT,Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(w),se=v.length>1;if(se)for(let Be=0;Be<v.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let De=w.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Be=0;Be<v.length;Be++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Be]);let te=n.get(v[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,D,Z,0,0,D,Z,Q,i.NEAREST),l===!0&&(et.length=0,de.length=0,et.push(i.COLOR_ATTACHMENT0+Be),w.depthBuffer&&w.resolveDepthBuffer===!1&&(et.push(Y),de.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,de)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Be=0;Be<v.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Be]);let te=n.get(v[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function C(w){return Math.min(r.maxSamples,w.samples)}function ze(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ge(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function qe(w,v){let D=w.colorSpace,Z=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||D!==Zt&&D!==xi&&(tt.getTransfer(D)===lt?(Z!==Dt||Q!==Xt)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",D)),v}function le(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=$,this.rebindTextures=nt,this.setupRenderTarget=He,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ze,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function J_(i,e){function t(n,r=xi){let s,a=tt.getTransfer(r);if(n===Xt)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fu)return i.BYTE;if(n===Ou)return i.SHORT;if(n===ns)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===ku)return i.ALPHA;if(n===va)return i.RGB;if(n===Dt)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===pr)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===ya||n===_a||n===Ma||n===ba)if(a===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===yl||n===_l||n===Ml||n===bl||n===Sl||n===Tl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===vl||n===yl)return a===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_l)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ml)return s.COMPRESSED_R11_EAC;if(n===bl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Sl)return s.COMPRESSED_RG11_EAC;if(n===Tl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===Al||n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===wl)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===kl||n===Vl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===zl)return a===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Gl||n===Wl||n===Xl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Hl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Js(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bt({vertexShader:Q_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends Xn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding!="undefined",m=new hh,p={},y=t.getContextAttributes(),M=null,b=null,A=[],E=[],P=new pe,_=null,T=new St;T.viewport=new _t;let k=new St;k.viewport=new _t;let R=[T,k],F=new tl,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let j=A[N];return j===void 0&&(j=new Wr,A[N]=j),j.getTargetRaySpace()},this.getControllerGrip=function(N){let j=A[N];return j===void 0&&(j=new Wr,A[N]=j),j.getGripSpace()},this.getHand=function(N){let j=A[N];return j===void 0&&(j=new Wr,A[N]=j),j.getHandSpace()};function V(N){let j=E.indexOf(N.inputSource);if(j===-1)return;let K=A[j];K!==void 0&&(K.update(N.inputSource,N.frame,c||a),K.dispatchEvent({type:N.type,data:N.inputSource}))}function O(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",B);for(let N=0;N<A.length;N++){let j=E[N];j!==null&&(E[N]=null,A[N].disconnect(j))}z=null,W=null,m.reset();for(let N in p)delete p[N];e.setRenderTarget(M),d=null,u=null,f=null,r=null,b=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){s=N,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(N){if(r=N,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",O),r.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,Ce=null,Se=null;y.depth&&(Se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=y.stencil?zi:Wn,Ce=y.stencil?is:On);let Ie={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Ie),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new dn(u.textureWidth,u.textureHeight,{format:Dt,type:Xt,depthTexture:new Ni(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let K={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new dn(d.framebufferWidth,d.framebufferHeight,{format:Dt,type:Xt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Re.setContext(r),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(N){for(let j=0;j<N.removed.length;j++){let K=N.removed[j],Ce=E.indexOf(K);Ce>=0&&(E[Ce]=null,A[Ce].disconnect(K))}for(let j=0;j<N.added.length;j++){let K=N.added[j],Ce=E.indexOf(K);if(Ce===-1){for(let Ie=0;Ie<A.length;Ie++)if(Ie>=E.length){E.push(K),Ce=Ie;break}else if(E[Ie]===null){E[Ie]=K,Ce=Ie;break}if(Ce===-1)break}let Se=A[Ce];Se&&Se.connect(K)}}let $=new I,J=new I;function oe(N,j,K){$.setFromMatrixPosition(j.matrixWorld),J.setFromMatrixPosition(K.matrixWorld);let Ce=$.distanceTo(J),Se=j.projectionMatrix.elements,Ie=K.projectionMatrix.elements,nt=Se[14]/(Se[10]-1),He=Se[14]/(Se[10]+1),$e=(Se[9]+1)/Se[5],et=(Se[9]-1)/Se[5],de=(Se[8]-1)/Se[0],st=(Ie[8]+1)/Ie[0],C=nt*de,ze=nt*st,Ge=Ce/(-de+st),qe=Ge*-de;if(j.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(qe),N.translateZ(Ge),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Se[10]===-1)N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let le=nt+Ge,w=He+Ge,v=C-qe,D=ze+(Ce-qe),Z=$e*He/w*le,Q=et*He/w*le;N.projectionMatrix.makePerspective(v,D,Z,Q,le,w),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function me(N,j){j===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(j.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(r===null)return;let j=N.near,K=N.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(K=m.depthFar)),F.near=k.near=T.near=j,F.far=k.far=T.far=K,(z!==F.near||W!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,W=F.far),F.layers.mask=N.layers.mask|6,T.layers.mask=F.layers.mask&-5,k.layers.mask=F.layers.mask&-3;let Ce=N.parent,Se=F.cameras;me(F,Ce);for(let Ie=0;Ie<Se.length;Ie++)me(Se[Ie],Ce);Se.length===2?oe(F,T,k):F.projectionMatrix.copy(T.projectionMatrix),ee(N,F,Ce)};function ee(N,j,K){K===null?N.matrix.copy(j.matrixWorld):(N.matrix.copy(K.matrixWorld),N.matrix.invert(),N.matrix.multiply(j.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ir*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(N){l=N,u!==null&&(u.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(N){return p[N]};let xe=null;function Ne(N,j){if(h=j.getViewerPose(c||a),g=j,h!==null){let K=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Ce=!1;K.length!==F.cameras.length&&(F.cameras.length=0,Ce=!0);for(let He=0;He<K.length;He++){let $e=K[He],et=null;if(d!==null)et=d.getViewport($e);else{let st=f.getViewSubImage(u,$e);et=st.viewport,He===0&&(e.setRenderTargetTextures(b,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(b))}let de=R[He];de===void 0&&(de=new St,de.layers.enable(He),de.viewport=new _t,R[He]=de),de.matrix.fromArray($e.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray($e.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(et.x,et.y,et.width,et.height),He===0&&(F.matrix.copy(de.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ce===!0&&F.cameras.push(de)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let He=f.getDepthInformation(K[0]);He&&He.isValid&&He.texture&&m.init(He,r.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let He=0;He<K.length;He++){let $e=K[He].camera;if($e){let et=p[$e];et||(et=new Js,p[$e]=et);let de=f.getCameraImage($e);et.sourceTexture=de}}}}for(let K=0;K<A.length;K++){let Ce=E[K],Se=A[K];Ce!==null&&Se!==void 0&&Se.update(Ce,j,c||a)}xe&&xe(N,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Re=new Rp;Re.setAnimationLoop(Ne),this.setAnimationLoop=function(N){xe=N},this.dispose=function(){}}},xr=new Nn,eM=new Fe;function tM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,M,b){p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,b=y.envMapRotation;M&&(m.envMap.value=M,xr.copy(b),xr.x*=-1,xr.y*=-1,xr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),m.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(xr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function nM(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let b=M.program;n.uniformBlockBinding(y,b)}function c(y,M){let b=r[y.id];b===void 0&&(g(y),b=h(y),r[y.id]=b,y.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(y,A);let E=e.render.frame;s[y.id]!==E&&(u(y),s[y.id]=E)}function h(y){let M=f();y.__bindingPointIndex=M;let b=i.createBuffer(),A=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Ue("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let M=r[y.id],b=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,P=b.length;E<P;E++){let _=Array.isArray(b[E])?b[E]:[b[E]];for(let T=0,k=_.length;T<k;T++){let R=_[T];if(d(R,E,T,A)===!0){let F=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],W=0;for(let V=0;V<z.length;V++){let O=z[V],B=x(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,F+W,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,W),W+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,b,A){let E=y.value,P=M+"_"+b;if(A[P]===void 0)return typeof E=="number"||typeof E=="boolean"?A[P]=E:A[P]=E.clone(),!0;{let _=A[P];if(typeof E=="number"||typeof E=="boolean"){if(_!==E)return A[P]=E,!0}else if(_.equals(E)===!1)return _.copy(E),!0}return!1}function g(y){let M=y.uniforms,b=0,A=16;for(let P=0,_=M.length;P<_;P++){let T=Array.isArray(M[P])?M[P]:[M[P]];for(let k=0,R=T.length;k<R;k++){let F=T[k],z=Array.isArray(F.value)?F.value:[F.value];for(let W=0,V=z.length;W<V;W++){let O=z[W],B=x(O),$=b%A,J=$%B.boundary,oe=$+J;b+=J,oe!==0&&A-oe<B.storage&&(b+=A-oe),F.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=B.storage}}}let E=b%A;return E>0&&(b+=A-E),y.__size=b,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ee("WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let y in r)i.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var iM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function rM(){return Jn===null&&(Jn=new an(iM,16,16,pr,Mn),Jn.name="DFG_LUT",Jn.minFilter=it,Jn.magFilter=it,Jn.wrapS=Jt,Jn.wrapT=Jt,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var os=class{constructor(e={}){let{canvas:t=Yd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Xt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=d,m=new Set([dl,fl,hl]),p=new Set([Xt,On,ns,is,ll,cl]),y=new Uint32Array(4),M=new Int32Array(4),b=null,A=null,E=[],P=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,k=!1;this._outputColorSpace=gt;let R=0,F=0,z=null,W=-1,V=null,O=new _t,B=new _t,$=null,J=new Oe(0),oe=0,me=t.width,ee=t.height,xe=1,Ne=null,Re=null,N=new _t(0,0,me,ee),j=new _t(0,0,me,ee),K=!1,Ce=new jr,Se=!1,Ie=!1,nt=new Fe,He=new I,$e=new _t,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function st(){return z===null?xe:1}let C=n;function ze(S,U){return t.getContext(S,U)}try{let S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",yt,!1),C===null){let U="webgl2";if(C=ze(U,S),C===null)throw ze(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw Ue("WebGLRenderer: "+S.message),S}let Ge,qe,le,w,v,D,Z,Q,Y,_e,se,De,Be,te,ie,Me,Te,ge,Ke,L,ae,re,ye;function ne(){Ge=new fy(C),Ge.init(),ae=new J_(C,Ge),qe=new ry(C,Ge,e,ae),le=new j_(C,Ge),qe.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),w=new my(C),v=new U_,D=new K_(C,Ge,le,v,qe,ae,w),Z=new hy(T),Q=new _0(C),re=new ny(C,Q),Y=new dy(C,Q,w,re),_e=new xy(C,Y,Q,re,w),ge=new gy(C,qe,D),ie=new sy(v),se=new N_(T,Z,Ge,qe,re,ie),De=new tM(T,v),Be=new O_,te=new G_(Ge),Te=new ty(T,Z,le,_e,g,l),Me=new Y_(T,_e,qe),ye=new nM(C,w,qe,le),Ke=new iy(C,Ge,w),L=new py(C,Ge,w),w.programs=se.programs,T.capabilities=qe,T.extensions=Ge,T.properties=v,T.renderLists=Be,T.shadowMap=Me,T.state=le,T.info=w}ne(),x!==Xt&&(_=new yy(x,t.width,t.height,r,s));let q=new fh(T,C);this.xr=q,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=Ge.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ge.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(S){S!==void 0&&(xe=S,this.setSize(me,ee,!1))},this.getSize=function(S){return S.set(me,ee)},this.setSize=function(S,U,X=!0){if(q.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}me=S,ee=U,t.width=Math.floor(S*xe),t.height=Math.floor(U*xe),X===!0&&(t.style.width=S+"px",t.style.height=U+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(me*xe,ee*xe).floor()},this.setDrawingBufferSize=function(S,U,X){me=S,ee=U,xe=X,t.width=Math.floor(S*X),t.height=Math.floor(U*X),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(x===Xt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(O)},this.getViewport=function(S){return S.copy(N)},this.setViewport=function(S,U,X,G){S.isVector4?N.set(S.x,S.y,S.z,S.w):N.set(S,U,X,G),le.viewport(O.copy(N).multiplyScalar(xe).round())},this.getScissor=function(S){return S.copy(j)},this.setScissor=function(S,U,X,G){S.isVector4?j.set(S.x,S.y,S.z,S.w):j.set(S,U,X,G),le.scissor(B.copy(j).multiplyScalar(xe).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(S){le.setScissorTest(K=S)},this.setOpaqueSort=function(S){Ne=S},this.setTransparentSort=function(S){Re=S},this.getClearColor=function(S){return S.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,X=!0){let G=0;if(S){let H=!1;if(z!==null){let ue=z.texture.format;H=m.has(ue)}if(H){let ue=z.texture.type,ve=p.has(ue),he=Te.getClearColor(),we=Te.getClearAlpha(),Pe=he.r,We=he.g,Je=he.b;ve?(y[0]=Pe,y[1]=We,y[2]=Je,y[3]=we,C.clearBufferuiv(C.COLOR,0,y)):(M[0]=Pe,M[1]=We,M[2]=Je,M[3]=we,C.clearBufferiv(C.COLOR,0,M))}else G|=C.COLOR_BUFFER_BIT}U&&(G|=C.DEPTH_BUFFER_BIT),X&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",yt,!1),Te.dispose(),Be.dispose(),te.dispose(),v.dispose(),Z.dispose(),_e.dispose(),re.dispose(),ye.dispose(),se.dispose(),q.dispose(),q.removeEventListener("sessionstart",ef),q.removeEventListener("sessionend",tf),Wi.stop()};function be(S){S.preventDefault(),zs("WebGLRenderer: Context Lost."),k=!0}function ke(){zs("WebGLRenderer: Context Restored."),k=!1;let S=w.autoReset,U=Me.enabled,X=Me.autoUpdate,G=Me.needsUpdate,H=Me.type;ne(),w.autoReset=S,Me.enabled=U,Me.autoUpdate=X,Me.needsUpdate=G,Me.type=H}function yt(S){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ct(S){let U=S.target;U.removeEventListener("dispose",ct),ti(U)}function ti(S){ni(S),v.remove(S)}function ni(S){let U=v.get(S).programs;U!==void 0&&(U.forEach(function(X){se.releaseProgram(X)}),S.isShaderMaterial&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,X,G,H,ue){U===null&&(U=et);let ve=H.isMesh&&H.matrixWorld.determinant()<0,he=Sm(S,U,X,G,H);le.setMaterial(G,ve);let we=X.index,Pe=1;if(G.wireframe===!0){if(we=Y.getWireframeAttribute(X),we===void 0)return;Pe=2}let We=X.drawRange,Je=X.attributes.position,Le=We.start*Pe,ft=(We.start+We.count)*Pe;ue!==null&&(Le=Math.max(Le,ue.start*Pe),ft=Math.min(ft,(ue.start+ue.count)*Pe)),we!==null?(Le=Math.max(Le,0),ft=Math.min(ft,we.count)):Je!=null&&(Le=Math.max(Le,0),ft=Math.min(ft,Je.count));let Ct=ft-Le;if(Ct<0||Ct===1/0)return;re.setup(H,G,he,X,we);let At,dt=Ke;if(we!==null&&(At=Q.get(we),dt=L,dt.setIndex(At)),H.isMesh)G.wireframe===!0?(le.setLineWidth(G.wireframeLinewidth*st()),dt.setMode(C.LINES)):dt.setMode(C.TRIANGLES);else if(H.isLine){let Yt=G.linewidth;Yt===void 0&&(Yt=1),le.setLineWidth(Yt*st()),H.isLineSegments?dt.setMode(C.LINES):H.isLineLoop?dt.setMode(C.LINE_LOOP):dt.setMode(C.LINE_STRIP)}else H.isPoints?dt.setMode(C.POINTS):H.isSprite&&dt.setMode(C.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ks("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))dt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Yt=H._multiDrawStarts,Ae=H._multiDrawCounts,un=H._multiDrawCount,rt=we?Q.get(we).bytesPerElement:1,An=v.get(G).currentProgram.getUniforms();for(let zn=0;zn<un;zn++)An.setValue(C,"_gl_DrawID",zn),dt.render(Yt[zn]/rt,Ae[zn])}else if(H.isInstancedMesh)dt.renderInstances(Le,Ct,H.count);else if(X.isInstancedBufferGeometry){let Yt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ae=Math.min(X.instanceCount,Yt);dt.renderInstances(Le,Ct,Ae)}else dt.render(Le,Ct)};function $h(S,U,X){S.transparent===!0&&S.side===Et&&S.forceSinglePass===!1?(S.side=tn,S.needsUpdate=!0,ka(S,U,X),S.side=Dn,S.needsUpdate=!0,ka(S,U,X),S.side=Et):ka(S,U,X)}this.compile=function(S,U,X=null){X===null&&(X=S),A=te.get(X),A.init(U),P.push(A),X.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),S!==X&&S.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights();let G=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ue=H.material;if(ue)if(Array.isArray(ue))for(let ve=0;ve<ue.length;ve++){let he=ue[ve];$h(he,X,H),G.add(he)}else $h(ue,X,H),G.add(ue)}),A=P.pop(),G},this.compileAsync=function(S,U,X=null){let G=this.compile(S,U,X);return new Promise(H=>{function ue(){if(G.forEach(function(ve){v.get(ve).currentProgram.isReady()&&G.delete(ve)}),G.size===0){H(S);return}setTimeout(ue,10)}Ge.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Ec=null;function bm(S){Ec&&Ec(S)}function ef(){Wi.stop()}function tf(){Wi.start()}let Wi=new Rp;Wi.setAnimationLoop(bm),typeof self!="undefined"&&Wi.setContext(self),this.setAnimationLoop=function(S){Ec=S,q.setAnimationLoop(S),S===null?Wi.stop():Wi.start()},q.addEventListener("sessionstart",ef),q.addEventListener("sessionend",tf),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;let X=q.enabled===!0&&q.isPresenting===!0,G=_!==null&&(z===null||X)&&_.begin(T,z);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),S.isScene===!0&&S.onBeforeRender(T,S,U,z),A=te.get(S,P.length),A.init(U),P.push(A),nt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ce.setFromProjectionMatrix(nt,Ln,U.reversedDepth),Ie=this.localClippingEnabled,Se=ie.init(this.clippingPlanes,Ie),b=Be.get(S,E.length),b.init(),E.push(b),q.enabled===!0&&q.isPresenting===!0){let ve=T.xr.getDepthSensingMesh();ve!==null&&Rc(ve,U,-1/0,T.sortObjects)}Rc(S,U,0,T.sortObjects),b.finish(),T.sortObjects===!0&&b.sort(Ne,Re),de=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,de&&Te.addToRenderList(b,S),this.info.render.frame++,Se===!0&&ie.beginShadows();let H=A.state.shadowsArray;if(Me.render(H,S,U),Se===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&_.hasRenderPass())===!1){let ve=b.opaque,he=b.transmissive;if(A.setupLights(),U.isArrayCamera){let we=U.cameras;if(he.length>0)for(let Pe=0,We=we.length;Pe<We;Pe++){let Je=we[Pe];rf(ve,he,S,Je)}de&&Te.render(S);for(let Pe=0,We=we.length;Pe<We;Pe++){let Je=we[Pe];nf(b,S,Je,Je.viewport)}}else he.length>0&&rf(ve,he,S,U),de&&Te.render(S),nf(b,S,U)}z!==null&&F===0&&(D.updateMultisampleRenderTarget(z),D.updateRenderTargetMipmap(z)),G&&_.end(T),S.isScene===!0&&S.onAfterRender(T,S,U),re.resetDefaultState(),W=-1,V=null,P.pop(),P.length>0?(A=P[P.length-1],Se===!0&&ie.setGlobalState(T.clippingPlanes,A.state.camera)):A=null,E.pop(),E.length>0?b=E[E.length-1]:b=null};function Rc(S,U,X,G){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Ce.intersectsSprite(S)){G&&$e.setFromMatrixPosition(S.matrixWorld).applyMatrix4(nt);let ve=_e.update(S),he=S.material;he.visible&&b.push(S,ve,he,X,$e.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Ce.intersectsObject(S))){let ve=_e.update(S),he=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),$e.copy(S.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),$e.copy(ve.boundingSphere.center)),$e.applyMatrix4(S.matrixWorld).applyMatrix4(nt)),Array.isArray(he)){let we=ve.groups;for(let Pe=0,We=we.length;Pe<We;Pe++){let Je=we[Pe],Le=he[Je.materialIndex];Le&&Le.visible&&b.push(S,ve,Le,X,$e.z,Je)}}else he.visible&&b.push(S,ve,he,X,$e.z,null)}}let ue=S.children;for(let ve=0,he=ue.length;ve<he;ve++)Rc(ue[ve],U,X,G)}function nf(S,U,X,G){let{opaque:H,transmissive:ue,transparent:ve}=S;A.setupLightsView(X),Se===!0&&ie.setGlobalState(T.clippingPlanes,X),G&&le.viewport(O.copy(G)),H.length>0&&za(H,U,X),ue.length>0&&za(ue,U,X),ve.length>0&&za(ve,U,X),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function rf(S,U,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){let Le=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new dn(1,1,{generateMipmaps:!0,type:Le?Mn:Xt,minFilter:Wt,samples:Math.max(4,qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let ue=A.state.transmissionRenderTarget[G.id],ve=G.viewport||O;ue.setSize(ve.z*T.transmissionResolutionScale,ve.w*T.transmissionResolutionScale);let he=T.getRenderTarget(),we=T.getActiveCubeFace(),Pe=T.getActiveMipmapLevel();T.setRenderTarget(ue),T.getClearColor(J),oe=T.getClearAlpha(),oe<1&&T.setClearColor(16777215,.5),T.clear(),de&&Te.render(X);let We=T.toneMapping;T.toneMapping=mn;let Je=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),Se===!0&&ie.setGlobalState(T.clippingPlanes,G),za(S,X,G),D.updateMultisampleRenderTarget(ue),D.updateRenderTargetMipmap(ue),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ft=0,Ct=U.length;ft<Ct;ft++){let At=U[ft],{object:dt,geometry:Yt,material:Ae,group:un}=At;if(Ae.side===Et&&dt.layers.test(G.layers)){let rt=Ae.side;Ae.side=tn,Ae.needsUpdate=!0,sf(dt,X,G,Yt,Ae,un),Ae.side=rt,Ae.needsUpdate=!0,Le=!0}}Le===!0&&(D.updateMultisampleRenderTarget(ue),D.updateRenderTargetMipmap(ue))}T.setRenderTarget(he,we,Pe),T.setClearColor(J,oe),Je!==void 0&&(G.viewport=Je),T.toneMapping=We}function za(S,U,X){let G=U.isScene===!0?U.overrideMaterial:null;for(let H=0,ue=S.length;H<ue;H++){let ve=S[H],{object:he,geometry:we,group:Pe}=ve,We=ve.material;We.allowOverride===!0&&G!==null&&(We=G),he.layers.test(X.layers)&&sf(he,U,X,we,We,Pe)}}function sf(S,U,X,G,H,ue){S.onBeforeRender(T,U,X,G,H,ue),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(T,U,X,G,S,ue),H.transparent===!0&&H.side===Et&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,T.renderBufferDirect(X,U,G,H,S,ue),H.side=Dn,H.needsUpdate=!0,T.renderBufferDirect(X,U,G,H,S,ue),H.side=Et):T.renderBufferDirect(X,U,G,H,S,ue),S.onAfterRender(T,U,X,G,H,ue)}function ka(S,U,X){U.isScene!==!0&&(U=et);let G=v.get(S),H=A.state.lights,ue=A.state.shadowsArray,ve=H.state.version,he=se.getParameters(S,H.state,ue,U,X),we=se.getProgramCacheKey(he),Pe=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let We=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=Z.get(S.envMap||G.environment,We),G.envMapRotation=G.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Pe===void 0&&(S.addEventListener("dispose",ct),Pe=new Map,G.programs=Pe);let Je=Pe.get(we);if(Je!==void 0){if(G.currentProgram===Je&&G.lightsStateVersion===ve)return of(S,he),Je}else he.uniforms=se.getUniforms(S),S.onBeforeCompile(he,T),Je=se.acquireProgram(he,we),Pe.set(we,Je),G.uniforms=he.uniforms;let Le=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=ie.uniform),of(S,he),G.needsLights=wm(S),G.lightsStateVersion=ve,G.needsLights&&(Le.ambientLightColor.value=H.state.ambient,Le.lightProbe.value=H.state.probe,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix),G.currentProgram=Je,G.uniformsList=null,Je}function af(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=as.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function of(S,U){let X=v.get(S);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Sm(S,U,X,G,H){U.isScene!==!0&&(U=et),D.resetTextureUnits();let ue=U.fog,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,he=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Zt,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pe=Z.get(G.envMap||ve,we),We=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Je=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!X.morphAttributes.position,ft=!!X.morphAttributes.normal,Ct=!!X.morphAttributes.color,At=mn;G.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(At=T.toneMapping);let dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Yt=dt!==void 0?dt.length:0,Ae=v.get(G),un=A.state.lights;if(Se===!0&&(Ie===!0||S!==V)){let Vt=S===V&&G.id===W;ie.setState(G,S,Vt)}let rt=!1;G.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==un.state.version||Ae.outputColorSpace!==he||H.isBatchedMesh&&Ae.batching===!1||!H.isBatchedMesh&&Ae.batching===!0||H.isBatchedMesh&&Ae.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ae.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ae.instancing===!1||!H.isInstancedMesh&&Ae.instancing===!0||H.isSkinnedMesh&&Ae.skinning===!1||!H.isSkinnedMesh&&Ae.skinning===!0||H.isInstancedMesh&&Ae.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ae.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ae.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ae.instancingMorph===!1&&H.morphTexture!==null||Ae.envMap!==Pe||G.fog===!0&&Ae.fog!==ue||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ie.numPlanes||Ae.numIntersection!==ie.numIntersection)||Ae.vertexAlphas!==We||Ae.vertexTangents!==Je||Ae.morphTargets!==Le||Ae.morphNormals!==ft||Ae.morphColors!==Ct||Ae.toneMapping!==At||Ae.morphTargetsCount!==Yt)&&(rt=!0):(rt=!0,Ae.__version=G.version);let An=Ae.currentProgram;rt===!0&&(An=ka(G,U,H));let zn=!1,Xi=!1,_r=!1,mt=An.getUniforms(),qt=Ae.uniforms;if(le.useProgram(An.program)&&(zn=!0,Xi=!0,_r=!0),G.id!==W&&(W=G.id,Xi=!0),zn||V!==S){le.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(C,"projectionMatrix",S.projectionMatrix),mt.setValue(C,"viewMatrix",S.matrixWorldInverse);let Mi=mt.map.cameraPosition;Mi!==void 0&&Mi.setValue(C,He.setFromMatrixPosition(S.matrixWorld)),qe.logarithmicDepthBuffer&&mt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&mt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),V!==S&&(V=S,Xi=!0,_r=!0)}if(Ae.needsLights&&(un.state.directionalShadowMap.length>0&&mt.setValue(C,"directionalShadowMap",un.state.directionalShadowMap,D),un.state.spotShadowMap.length>0&&mt.setValue(C,"spotShadowMap",un.state.spotShadowMap,D),un.state.pointShadowMap.length>0&&mt.setValue(C,"pointShadowMap",un.state.pointShadowMap,D)),H.isSkinnedMesh){mt.setOptional(C,H,"bindMatrix"),mt.setOptional(C,H,"bindMatrixInverse");let Vt=H.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),mt.setValue(C,"boneTexture",Vt.boneTexture,D))}H.isBatchedMesh&&(mt.setOptional(C,H,"batchingTexture"),mt.setValue(C,"batchingTexture",H._matricesTexture,D),mt.setOptional(C,H,"batchingIdTexture"),mt.setValue(C,"batchingIdTexture",H._indirectTexture,D),mt.setOptional(C,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(C,"batchingColorTexture",H._colorsTexture,D));let _i=X.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&ge.update(H,X,An),(Xi||Ae.receiveShadow!==H.receiveShadow)&&(Ae.receiveShadow=H.receiveShadow,mt.setValue(C,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(qt.envMapIntensity.value=U.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=rM()),Xi&&(mt.setValue(C,"toneMappingExposure",T.toneMappingExposure),Ae.needsLights&&Tm(qt,_r),ue&&G.fog===!0&&De.refreshFogUniforms(qt,ue),De.refreshMaterialUniforms(qt,G,xe,ee,A.state.transmissionRenderTarget[S.id]),as.upload(C,af(Ae),qt,D)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(as.upload(C,af(Ae),qt,D),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&mt.setValue(C,"center",H.center),mt.setValue(C,"modelViewMatrix",H.modelViewMatrix),mt.setValue(C,"normalMatrix",H.normalMatrix),mt.setValue(C,"modelMatrix",H.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Vt=G.uniformsGroups;for(let Mi=0,Mr=Vt.length;Mi<Mr;Mi++){let lf=Vt[Mi];ye.update(lf,An),ye.bind(lf,An)}}return An}function Tm(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function wm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(S,U,X){let G=v.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),v.get(S.texture).__webglTexture=U,v.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let X=v.get(S);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0};let Am=C.createFramebuffer();this.setRenderTarget=function(S,U=0,X=0){z=S,R=U,F=X;let G=null,H=!1,ue=!1;if(S){let he=v.get(S);if(he.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(C.FRAMEBUFFER,he.__webglFramebuffer),O.copy(S.viewport),B.copy(S.scissor),$=S.scissorTest,le.viewport(O),le.scissor(B),le.setScissorTest($),W=-1;return}else if(he.__webglFramebuffer===void 0)D.setupRenderTarget(S);else if(he.__hasExternalTextures)D.rebindTextures(S,v.get(S.texture).__webglTexture,v.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let We=S.depthTexture;if(he.__boundDepthTexture!==We){if(We!==null&&v.has(We)&&(S.width!==We.image.width||S.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(S)}}let we=S.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ue=!0);let Pe=v.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pe[U])?G=Pe[U][X]:G=Pe[U],H=!0):S.samples>0&&D.useMultisampledRTT(S)===!1?G=v.get(S).__webglMultisampledFramebuffer:Array.isArray(Pe)?G=Pe[X]:G=Pe,O.copy(S.viewport),B.copy(S.scissor),$=S.scissorTest}else O.copy(N).multiplyScalar(xe).floor(),B.copy(j).multiplyScalar(xe).floor(),$=K;if(X!==0&&(G=Am),le.bindFramebuffer(C.FRAMEBUFFER,G)&&le.drawBuffers(S,G),le.viewport(O),le.scissor(B),le.setScissorTest($),H){let he=v.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,X)}else if(ue){let he=U;for(let we=0;we<S.textures.length;we++){let Pe=v.get(S.textures[we]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+we,Pe.__webglTexture,X,he)}}else if(S!==null&&X!==0){let he=v.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,he.__webglTexture,X)}W=-1},this.readRenderTargetPixels=function(S,U,X,G,H,ue,ve,he=0){if(!(S&&S.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=v.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we){le.bindFramebuffer(C.FRAMEBUFFER,we);try{let Pe=S.textures[he],We=Pe.format,Je=Pe.type;if(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+he),!qe.textureFormatReadable(We)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Je)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-G&&X>=0&&X<=S.height-H&&C.readPixels(U,X,G,H,ae.convert(We),ae.convert(Je),ue)}finally{let Pe=z!==null?v.get(z).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(S,U,X,G,H,ue,ve,he=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=v.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we)if(U>=0&&U<=S.width-G&&X>=0&&X<=S.height-H){le.bindFramebuffer(C.FRAMEBUFFER,we);let Pe=S.textures[he],We=Pe.format,Je=Pe.type;if(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+he),!qe.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Le),C.bufferData(C.PIXEL_PACK_BUFFER,ue.byteLength,C.STREAM_READ),C.readPixels(U,X,G,H,ae.convert(We),ae.convert(Je),0);let ft=z!==null?v.get(z).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,ft);let Ct=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Kd(C,Ct,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Le),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ue),C.deleteBuffer(Le),C.deleteSync(Ct),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,X=0){let G=Math.pow(2,-X),H=Math.floor(S.image.width*G),ue=Math.floor(S.image.height*G),ve=U!==null?U.x:0,he=U!==null?U.y:0;D.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,X,0,0,ve,he,H,ue),le.unbindTexture()};let Em=C.createFramebuffer(),Rm=C.createFramebuffer();this.copyTextureToTexture=function(S,U,X=null,G=null,H=0,ue=0){let ve,he,we,Pe,We,Je,Le,ft,Ct,At=S.isCompressedTexture?S.mipmaps[ue]:S.image;if(X!==null)ve=X.max.x-X.min.x,he=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,Pe=X.min.x,We=X.min.y,Je=X.isBox3?X.min.z:0;else{let qt=Math.pow(2,-H);ve=Math.floor(At.width*qt),he=Math.floor(At.height*qt),S.isDataArrayTexture?we=At.depth:S.isData3DTexture?we=Math.floor(At.depth*qt):we=1,Pe=0,We=0,Je=0}G!==null?(Le=G.x,ft=G.y,Ct=G.z):(Le=0,ft=0,Ct=0);let dt=ae.convert(U.format),Yt=ae.convert(U.type),Ae;U.isData3DTexture?(D.setTexture3D(U,0),Ae=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(D.setTexture2DArray(U,0),Ae=C.TEXTURE_2D_ARRAY):(D.setTexture2D(U,0),Ae=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let un=C.getParameter(C.UNPACK_ROW_LENGTH),rt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),An=C.getParameter(C.UNPACK_SKIP_PIXELS),zn=C.getParameter(C.UNPACK_SKIP_ROWS),Xi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,At.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,At.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pe),C.pixelStorei(C.UNPACK_SKIP_ROWS,We),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Je);let _r=S.isDataArrayTexture||S.isData3DTexture,mt=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let qt=v.get(S),_i=v.get(U),Vt=v.get(qt.__renderTarget),Mi=v.get(_i.__renderTarget);le.bindFramebuffer(C.READ_FRAMEBUFFER,Vt.__webglFramebuffer),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let Mr=0;Mr<we;Mr++)_r&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,v.get(S).__webglTexture,H,Je+Mr),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,v.get(U).__webglTexture,ue,Ct+Mr)),C.blitFramebuffer(Pe,We,ve,he,Le,ft,ve,he,C.DEPTH_BUFFER_BIT,C.NEAREST);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||v.has(S)){let qt=v.get(S),_i=v.get(U);le.bindFramebuffer(C.READ_FRAMEBUFFER,Em),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,Rm);for(let Vt=0;Vt<we;Vt++)_r?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,qt.__webglTexture,H,Je+Vt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,qt.__webglTexture,H),mt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_i.__webglTexture,ue,Ct+Vt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,_i.__webglTexture,ue),H!==0?C.blitFramebuffer(Pe,We,ve,he,Le,ft,ve,he,C.COLOR_BUFFER_BIT,C.NEAREST):mt?C.copyTexSubImage3D(Ae,ue,Le,ft,Ct+Vt,Pe,We,ve,he):C.copyTexSubImage2D(Ae,ue,Le,ft,Pe,We,ve,he);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else mt?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Ae,ue,Le,ft,Ct,ve,he,we,dt,Yt,At.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(Ae,ue,Le,ft,Ct,ve,he,we,dt,At.data):C.texSubImage3D(Ae,ue,Le,ft,Ct,ve,he,we,dt,Yt,At):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ue,Le,ft,ve,he,dt,Yt,At.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ue,Le,ft,At.width,At.height,dt,At.data):C.texSubImage2D(C.TEXTURE_2D,ue,Le,ft,ve,he,dt,Yt,At);C.pixelStorei(C.UNPACK_ROW_LENGTH,un),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,rt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,An),C.pixelStorei(C.UNPACK_SKIP_ROWS,zn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Xi),ue===0&&U.generateMipmaps&&C.generateMipmap(Ae),le.unbindTexture()},this.initRenderTarget=function(S){v.get(S).__webglFramebuffer===void 0&&D.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?D.setTextureCube(S,0):S.isData3DTexture?D.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?D.setTexture2DArray(S,0):D.setTexture2D(S,0),le.unbindTexture()},this.resetState=function(){R=0,F=0,z=null,le.reset(),re.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};fe();fe();function dh(i,e){if(e===Vu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===rs||e===Sa){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===rs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}fe();function cs(i){let e=new Map,t=new Map,n=i.clone();return Dp(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Dp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Dp(i.children[n],e.children[n],t)}var hs=class extends Yn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _h(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new nc(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new nc(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dh(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=gi.extractUrlBase(e);a=gi.resolveURL(c,this.path)}else a=gi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new es(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new Ve;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Bp){try{a[Qe.KHR_BINARY_GLTF]=new Nh(e)}catch(f){r&&r(f);return}s=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Vh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let f=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(f){case Qe.KHR_MATERIALS_UNLIT:a[f]=new vh;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[f]=new Uh(s,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[f]=new Fh;break;case Qe.KHR_MESH_QUANTIZATION:a[f]=new Oh;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function sM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Nt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xh=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Zt);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new mi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new pa(h),c.distance=f;break;case"spot":c=new da(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),$n(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},vh=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Lt}extendParams(e,t,n){let r=[];e.color=new Oe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Zt),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,gt))}return Promise.all(r)}},yh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},_h=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(s,s)}return Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},bh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Zt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,gt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(s[0],s[1],s[2],Zt),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}},Eh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(s[0],s[1],s[2],Zt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,gt)),Promise.all(r)}},Rh=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Ch=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Ph=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Ih=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Lh=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},nc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,f=r.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,r.mode,r.filter),d})})}else return null}},Dh=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==bn.TRIANGLES&&c.mode!==bn.TRIANGLE_STRIP&&c.mode!==bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let g of f){let x=new Fe,m=new I,p=new Pt,y=new I(1,1,1),M=new sr(g.geometry,g.material,u);for(let b=0;b<u;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&y.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,x.compose(m,p,y));for(let b in l)if(b==="_COLOR_0"){let A=l[b];M.instanceColor=new Di(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,l[b]);bt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Bp="glTF",Ea=12,Np={JSON:1313821514,BIN:5130562},Nh=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ea),n=new Ve;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ea,s=new DataView(e,Ea),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===Np.JSON){let c=new Uint8Array(e,Ea+a,o);this.content=n.decode(c)}else if(l===Np.BIN){let c=Ea+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Uh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let f=zh[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=zh[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],d=us[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(f,u){r.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}f(d)},o,c,Zt,u)})})}},Fh=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Oh=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},ic=class extends qn{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,f=(n-t)/h,u=f*f,d=u*f,g=e*c,x=g-c,m=-2*d+3*u,p=d-u,y=1-m,M=p-u+f;for(let b=0;b!==o;b++){let A=a[x+b+o],E=a[x+b+l]*h,P=a[g+b+o],_=a[g+b]*h;s[b]=y*A+M*E+m*P+p*_}return s}},aM=new Pt,Bh=class extends ic{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return aM.fromArray(s).normalize().toArray(s),s}},bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Up={9728:vt,9729:it,9984:Bi,9985:Kn,9986:Fn,9987:Wt},Fp={33071:Jt,33648:Gn,10497:nn},ph={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oM={CUBICSPLINE:void 0,LINEAR:nr,STEP:tr},mh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new hi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Dn})),i.DefaultMaterial}function yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $n(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cM(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(r=!0),f.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(r){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(s){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=f),s&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function uM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hM(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gh(t.attributes):e=i.indices+":"+gh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+gh(i.targets[n]);return e}function gh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function kh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var dM=new Fe,Vh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&r<17||s&&a<98?this.textureLoader=new ua(this.options.manager):this.textureLoader=new ma(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new es(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return yr(s,o,r),$n(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(gi.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=ph[r.type],o=us[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new Ft(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=ph[r.type],c=us[r.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(d&&d!==f){let p=Math.floor(u/d),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,M=t.cache.get(y);M||(x=new c(o,p*d,r.count*d/h),M=new qr(x,d/h),t.cache.add(y,M)),m=new Zr(M,l,u%d/h,g)}else o===null?x=new c(r.count*l):x=new c(o,u,r.count*l),m=new Ft(x,l,g);if(r.sparse!==void 0){let p=ph.SCALAR,y=us[r.sparse.indices.componentType],M=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,A=new y(a[1],M,r.sparse.count*p),E=new c(a[2],b,r.sparse.count*l);o!==null&&(m=new Ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,_=A.length;P<_;P++){let T=A[P];if(m.setX(T,E[P*l]),l>=2&&m.setY(T,E[P*l+1]),l>=3&&m.setZ(T,E[P*l+2]),l>=4&&m.setW(T,E[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(s.samplers||{})[a.sampler]||{};return h.magFilter=Up[u.magFilter]||it,h.minFilter=Up[u.minFilter]||Wt,h.wrapS=Fp[u.wrapS]||nn,h.wrapT=Fp[u.wrapT]||nn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==vt&&h.minFilter!==it,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let u=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(f){return new Promise(function(u,d){let g=u;t.isImageBitmapLoader===!0&&(g=function(x){let m=new It(x);m.needsUpdate=!0,u(m)}),t.load(gi.resolveURL(f,s.path),g,void 0,d)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),$n(f,a),f.userData.mimeType=a.mimeType||fM(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Jr,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Kr,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return hi}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let f=r[Qe.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,s,t))}else{let f=s.pbrMetallicRoughness||{};if(o.color=new Oe(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Zt),o.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,gt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Et);let h=s.alphaMode||mh.OPAQUE;if(h===mh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===mh.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Lt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new pe(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;o.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&a!==Lt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Lt){let f=s.emissiveFactor;o.emissive=new Oe().setRGB(f[0],f[1],f[2],Zt)}return s.emissiveTexture!==void 0&&a!==Lt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,gt)),Promise.all(c).then(function(){let f=new a(o);return s.name&&(f.name=s.name),$n(f,s),t.associations.set(f,{materials:e}),s.extensions&&yr(r,f,s),f})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Op(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=hM(c),f=r[h];if(f)a.push(f.promise);else{let u;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=Op(new Gt,c,t),r[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?lM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=a[d],p,y=c[d];if(m.mode===bn.TRIANGLES||m.mode===bn.TRIANGLE_STRIP||m.mode===bn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Ws(x,y):new ht(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===bn.TRIANGLE_STRIP?p.geometry=dh(p.geometry,Sa):m.mode===bn.TRIANGLE_FAN&&(p.geometry=dh(p.geometry,rs));else if(m.mode===bn.LINES)p=new qs(x,y);else if(m.mode===bn.LINE_STRIP)p=new ar(x,y);else if(m.mode===bn.LINE_LOOP)p=new Zs(x,y);else if(m.mode===bn.POINTS)p=new Ys(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&uM(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),$n(p,s),m.extensions&&yr(r,p,m),t.assignFinalMaterial(p),f.push(p)}for(let d=0,g=f.length;d<g;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return s.extensions&&yr(r,f[0],s),f[0];let u=new xt;s.extensions&&yr(r,u,s),t.associations.set(u,{meshes:e});for(let d=0,g=f.length;d<g;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new St(qu.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Fi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$n(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let f=a[c];if(f){o.push(f);let u=new Fe;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Xs(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let f=0,u=r.channels.length;f<u;f++){let d=r.channels[f],g=r.samplers[d.sampler],x=d.target,m=x.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],g=f[2],x=f[3],m=f[4],p=[];for(let M=0,b=u.length;M<b;M++){let A=u[M],E=d[M],P=g[M],_=x[M],T=m[M];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let k=n._createAnimationTracks(A,E,P,_,T);if(k)for(let R=0;R<k.length;R++)p.push(k[R])}let y=new pi(s,void 0,p);return $n(y,r),y})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,dM)});for(let d=0,g=f.length;d<g;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,g=f[0];h.pivot=new I().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Yr:c.length>1?h=new xt:c.length===1?h=c[0]:h=new bt,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(s.name&&(h.userData.name=s.name,h.name=a),$n(h,s),s.extensions&&yr(n,h,s),s.matrix!==void 0){let f=new Fe;f.fromArray(s.matrix),h.applyMatrix4(f)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let f=r.associations.get(h);r.associations.set(h,{...f})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new xt;n.name&&(s.name=r.createUniqueName(n.name)),$n(s,n),n.extensions&&yr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?s.add(cs(u)):s.add(u)}let c=h=>{let f=new Map;for(let[u,d]of r.associations)(u instanceof sn||u instanceof It)&&f.set(u,d);return h.traverse(u=>{let d=r.associations.get(u);d!=null&&f.set(u,d)}),f};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];Vi[s.path]===Vi.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let c;switch(Vi[s.path]){case Vi.weights:c=Zn;break;case Vi.rotation:c=yn;break;case Vi.translation:case Vi.scale:c=_n;break;default:n.itemSize===1?c=Zn:c=_n;break}let h=r.interpolation!==void 0?oM[r.interpolation]:nr,f=this._getArrayFromAccessor(n);for(let u=0,d=l.length;u<d;u++){let g=new c(l[u]+"."+Vi[s.path],t.array,f,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=kh(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof yn?Bh:ic;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pM(i,e,t){let n=e.attributes,r=new Ot;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=kh(us[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new I,l=new I;for(let c=0,h=s.length;c<h;c++){let f=s[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,g=u.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),u.normalized){let x=kh(us[u.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new rn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function Op(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=zh[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return tt.workingColorSpace!==Zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),$n(i,e),pM(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?cM(i,e.targets,t):i})}fe();fe();var Hi=Object.freeze({ambientColor:"#ffffff",ambientIntensity:1.2,directionalColor:"#ffffff",directionalIntensity:2,azimuth:45,elevation:Math.atan2(8,Math.hypot(5,5))*180/Math.PI,environment:"studio",environmentIntensity:1,environmentRotation:0});function Ra(i){if(!i||typeof i!="object"||Array.isArray(i))return["lighting"];let e=Object.keys(i).filter(t=>!Object.prototype.hasOwnProperty.call(Hi,t));for(let t of["ambientColor","directionalColor"])(typeof i[t]!="string"||!/^#[0-9a-f]{6}$/i.test(i[t]))&&e.push(t);for(let[t,n,r]of[["ambientIntensity",0,10],["directionalIntensity",0,10],["azimuth",-180,180],["elevation",-90,90],["environmentIntensity",0,5],["environmentRotation",-180,180]])(typeof i[t]!="number"||!Number.isFinite(i[t])||i[t]<n||i[t]>r)&&e.push(t);return["none","studio"].includes(i.environment)||e.push("environment"),e}fe();fe();var Sn=Uint8Array,fs=Uint16Array,mM=Int32Array,zp=new Sn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),kp=new Sn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),gM=new Sn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Vp=function(i,e){for(var t=new fs(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new mM(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Hp=Vp(zp,2),Gp=Hp.b,xM=Hp.r;Gp[28]=258,xM[258]=28;var Wp=Vp(kp,0),vM=Wp.b,qT=Wp.r,Wh=new fs(32768);for(at=0;at<32768;++at)vi=(at&43690)>>1|(at&21845)<<1,vi=(vi&52428)>>2|(vi&13107)<<2,vi=(vi&61680)>>4|(vi&3855)<<4,Wh[at]=((vi&65280)>>8|(vi&255)<<8)>>1;var vi,at,Ca=(function(i,e,t){for(var n=i.length,r=0,s=new fs(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new fs(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new fs(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=e-i[r],f=a[i[r]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[Wh[f]>>l]=c}else for(o=new fs(n),r=0;r<n;++r)i[r]&&(o[r]=Wh[a[i[r]-1]++]>>15-i[r]);return o}),Pa=new Sn(288);for(at=0;at<144;++at)Pa[at]=8;var at;for(at=144;at<256;++at)Pa[at]=9;var at;for(at=256;at<280;++at)Pa[at]=7;var at;for(at=280;at<288;++at)Pa[at]=8;var at,Xp=new Sn(32);for(at=0;at<32;++at)Xp[at]=5;var at;var yM=Ca(Pa,9,1);var _M=Ca(Xp,5,1),Hh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Bn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Gh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},MM=function(i){return(i+7)/8|0},bM=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Sn(i.subarray(e,t))};var SM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],yi=function(i,e,t){var n=new Error(e||SM[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,yi),!t)throw n;return n},TM=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new Sn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Sn(r*3));var c=function(Ie){var nt=t.length;if(Ie>nt){var He=new Sn(Math.max(nt*2,Ie));He.set(t),t=He}},h=e.f||0,f=e.p||0,u=e.b||0,d=e.l,g=e.d,x=e.m,m=e.n,p=r*8;do{if(!d){h=Bn(i,f,1);var y=Bn(i,f+1,3);if(f+=3,y)if(y==1)d=yM,g=_M,x=9,m=5;else if(y==2){var E=Bn(i,f,31)+257,P=Bn(i,f+10,15)+4,_=E+Bn(i,f+5,31)+1;f+=14;for(var T=new Sn(_),k=new Sn(19),R=0;R<P;++R)k[gM[R]]=Bn(i,f+R*3,7);f+=P*3;for(var F=Hh(k),z=(1<<F)-1,W=Ca(k,F,1),R=0;R<_;){var V=W[Bn(i,f,z)];f+=V&15;var M=V>>4;if(M<16)T[R++]=M;else{var O=0,B=0;for(M==16?(B=3+Bn(i,f,3),f+=2,O=T[R-1]):M==17?(B=3+Bn(i,f,7),f+=3):M==18&&(B=11+Bn(i,f,127),f+=7);B--;)T[R++]=O}}var $=T.subarray(0,E),J=T.subarray(E);x=Hh($),m=Hh(J),d=Ca($,x,1),g=Ca(J,m,1)}else yi(1);else{var M=MM(f)+4,b=i[M-4]|i[M-3]<<8,A=M+b;if(A>r){l&&yi(0);break}o&&c(u+b),t.set(i.subarray(M,A),u),e.b=u+=b,e.p=f=A*8,e.f=h;continue}if(f>p){l&&yi(0);break}}o&&c(u+131072);for(var oe=(1<<x)-1,me=(1<<m)-1,ee=f;;ee=f){var O=d[Gh(i,f)&oe],xe=O>>4;if(f+=O&15,f>p){l&&yi(0);break}if(O||yi(2),xe<256)t[u++]=xe;else if(xe==256){ee=f,d=null;break}else{var Ne=xe-254;if(xe>264){var R=xe-257,Re=zp[R];Ne=Bn(i,f,(1<<Re)-1)+Gp[R],f+=Re}var N=g[Gh(i,f)&me],j=N>>4;N||yi(3),f+=N&15;var J=vM[j];if(j>3){var Re=kp[j];J+=Gh(i,f)&(1<<Re)-1,f+=Re}if(f>p){l&&yi(0);break}o&&c(u+131072);var K=u+Ne;if(u<J){var Ce=s-J,Se=Math.min(J,K);for(Ce+u<0&&yi(3);u<Se;++u)t[u]=n[Ce+u]}for(;u<K;++u)t[u]=t[u-J]}}e.l=d,e.p=ee,e.b=u,e.f=h,d&&(h=1,e.m=x,e.d=g,e.n=m)}while(!h);return u!=t.length&&a?bM(t,0,u):t.subarray(0,u)};var wM=new Sn(0);function qp(i,e){return TM(i,{i:2},e&&e.out,e&&e.dictionary)}var AM=typeof Ve!="undefined"&&new Ve,EM=0;try{AM.decode(wM,{stream:!0}),EM=1}catch(i){}fe();var Zp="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";fe();function RM(i,e,t){let n=t*384+e,r=e?i[n-1]:0,s=t?i[n-384]:0,a=e&&t?i[n-384-1]:0,o=Math.min(r,s),l=Math.max(r,s);return a>=l?o:a<=o?l:r+s-a}function Yp(i){let e=new Int32Array(i.length),t=new Float32Array(i.length);for(let n=0;n<512;n++)for(let r=0;r<384;r++){let s=n*384+r,a=i[s],o=e[s]=RM(e,r,n)+(a&1?-(a+1)/2:a/2);t[s]=o?2**((o-1)/32-8):0}return t}var IM="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";function LM(i){let e=i.endsWith("==")?i.length-2:i.endsWith("=")?i.length-1:i.length,t=new Uint8Array(e*3>>2);for(let n=0,r=0,s=0,a=0;n<e;n++)r=r<<6|IM.indexOf(i[n]),s+=6,s>=8&&(s-=8,t[a++]=r>>s&255);return t}var ds;function DM(){if(ds)return ds;let i=qp(LM(Zp)),e=Uint16Array.from({length:i.length/2},(r,s)=>i[s*2]|i[s*2+1]<<8),t=Yp(e),n=Xr.toHalfFloat(1);ds=new Uint16Array(t.length*4);for(let r=0;r<t.length;r++)ds.fill(Xr.toHalfFloat(t[r]),r*4,r*4+3),ds[r*4+3]=n;return ds}function jp(){let i=new an(DM(),384,512,Dt,Mn,dr);return i.name="studio-environment",i.minFilter=i.magFilter=it,i.generateMipmaps=!1,i.needsUpdate=!0,i}fe();var rc=96,Ia=24,Kp=4096;function La(i,e){let t=i.getContext("2d",{willReadFrequently:!0});if(!t)throw new Error("Canvas text rendering is unavailable");let n=`500 ${rc}px system-ui, sans-serif`,r=Math.max(rc,e.width/e.fontSize*rc);t.font=n;let s=[];for(let p of e.content.split(`
`)){let y="";for(let M of p)y&&t.measureText(y+M).width>r-Ia*2&&(s.push(y),y=""),y+=M;s.push(y)}let a=rc*1.35,o=s.length*a+Ia*2,l=Math.min(1,Kp/r,Kp/o);i.width=Math.max(1,Math.ceil(r*l)),i.height=Math.max(1,Math.ceil(o*l)),t.scale(l,l),t.font=n,t.textBaseline="middle",t.textAlign=e.align,e.backgroundColor&&(t.fillStyle=e.backgroundColor,t.fillRect(0,0,r,o)),t.fillStyle=e.color;let c=e.align==="left"?Ia:e.align==="right"?r-Ia:r/2;s.forEach((p,y)=>t.fillText(p,c,Ia+a*(y+.5)));let{width:h,height:f}=i,u=new Uint8Array(t.getImageData(0,0,h,f).data),[d,g,x]=[1,3,5].map(p=>parseInt(e.color.slice(p,p+2),16));for(let p=0;p<u.length;p+=4)u[p+3]||(u[p]=d,u[p+1]=g,u[p+2]=x);let m=new an(u,h,f,Dt);return m.colorSpace=gt,m.flipY=!0,m.magFilter=it,m.minFilter=Wt,m.generateMipmaps=!0,m.needsUpdate=!0,i.width=i.height=1,{texture:m,height:o/r*e.width}}function NM(i){let e=new pe,t=new Bt({uniforms:{map:{value:null}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`uniform sampler2D map; varying vec2 vUv;
      void main() { gl_FragColor = vec4(sRGBTransferEOTF(texture2D(map, vUv)).rgb, 1.);
      #include <colorspace_fragment>
      }`}),n=new ht(new en(2,2),t);n.name="scene-backdrop",n.frustumCulled=!1,n.renderOrder=-1/0,n.raycast=()=>{},n.onBeforeRender=()=>{t.colorWrite=i.getRenderTarget()!==null};let r;return{mesh:n,capture(){i.getDrawingBufferSize(e),((r==null?void 0:r.image.width)!==e.x||(r==null?void 0:r.image.height)!==e.y)&&(r==null||r.dispose(),r=new js(e.x,e.y),r.format=va,r.internalFormat="RGB8",r.minFilter=r.magFilter=it,t.uniforms.map.value=r),i.copyFramebufferToTexture(r)},dispose(){n.removeFromParent(),n.geometry.dispose(),t.dispose(),r==null||r.dispose()}}}var Xh=new WeakMap;function UM(i){if(!Xh.has(i)){let e=!1;i.traverse(({material:t})=>{for(let n of[].concat(t!=null?t:[]))e||(e=n.transmission>0)}),Xh.set(i,e)}return Xh.get(i)}function sc(i,e){i.outputColorSpace=gt,i.toneMapping=mn,i.toneMappingExposure=1,i.shadowMap.enabled=!1;let t=new xt;t.name="scene-lighting";let n=new ur,r=new mi;t.add(n,r,r.target),e.add(t);let s=new Pt,a=new Pt,o=new I(0,1,0),l=new I,c=new I,h,f,u=!1;function d(x=Hi,m){if(u)return;n.color.set(x.ambientColor),n.intensity=x.ambientIntensity,r.color.set(x.directionalColor),r.intensity=x.directionalIntensity;let p=x.azimuth*Math.PI/180,y=x.elevation*Math.PI/180;l.set(Math.sin(p)*Math.cos(y),Math.sin(y),Math.cos(p)*Math.cos(y)),s.identity(),c.set(0,0,0),m&&(m.getWorldQuaternion(s),m.getWorldPosition(c)),r.position.copy(l.applyQuaternion(s).multiplyScalar(10).add(c)),r.target.position.copy(c),x.environment==="studio"&&(h!=null||(h=jp())),e.environment=x.environment==="studio"?h:null,e.environmentIntensity=x.environmentIntensity,a.setFromAxisAngle(o,x.environmentRotation*Math.PI/180).premultiply(s).invert(),e.environmentRotation.setFromQuaternion(a),e.environmentRotation.x*=-1,e.environmentRotation.y*=-1,e.environmentRotation.z*=-1,t.updateMatrixWorld(!0)}function g(x){f!=null||(f=NM(i)),f.capture(),e.add(f.mesh);try{i.render(e,x)}finally{f.mesh.removeFromParent()}}return{root:t,ambient:n,sun:r,apply:d,renderGlass:g,dispose(){u||(u=!0,e.environment===h&&(e.environment=null),t.removeFromParent(),h==null||h.dispose(),f==null||f.dispose(),r.dispose(),n.dispose())}}}function ps(i,e,t,n,r){let s=n.children.map(c=>({root:c,visible:c.visible})),a=s.filter(({root:c,visible:h})=>h&&c.userData.sceneLighting),o=c=>{c.some(({root:h})=>UM(h))?r.renderGlass(t):i.render(e,t)};if(!a.length){r.apply(),o(s.filter(({visible:c})=>c));return}let l=i.autoClear;i.autoClear=!1;try{for(let{root:u}of a)u.visible=!1;let c=s.filter(({root:u,visible:d})=>d&&!u.userData.sceneLighting);c.length&&(r.apply(),o(c));for(let{root:u}of s)u.visible=!1;e.updateMatrixWorld(!0);let h=t.getWorldPosition(new I),f=new I;a.sort((u,d)=>d.root.getWorldPosition(f).distanceToSquared(h)-u.root.getWorldPosition(f).distanceToSquared(h));for(let u of a){let{root:d}=u;d.visible=!0,r.apply(d.userData.sceneLighting,d),o([u]),d.visible=!1}}finally{for(let{root:c,visible:h}of s)c.visible=h;i.autoClear=l,r.apply()}}var Mm=Ha(lc(),1);var yc={};Pc(yc,{BUBBLE:()=>cn,DEFAULT_MEDIA:()=>Ua,ModelCache:()=>pc,applyOpacity:()=>hc,clipTime:()=>Kh,createCompositionPlayer:()=>mm,createSurfaceFactory:()=>pm,createTextAsset:()=>ym,disposeTree:()=>Tn,groundOffset:()=>Zh,groundPivot:()=>cc,isolateMaterials:()=>uc,layoutText:()=>Jh,loadGLTF:()=>hm,materialRecord:()=>Na,resolveURI:()=>mc,roundedShape:()=>vm,sampleMediaPlayback:()=>xc,sceneFarPlane:()=>Da,selectClip:()=>fc,splitGraphemes:()=>vc,startClip:()=>dc,traceBubble:()=>Fa,unpackGLTF:()=>jh,unsupportedCompression:()=>Yh,updateCameraClipping:()=>um,validateManifest:()=>gc});fe();fe();function Zh(i,e){let t=new Ot().setFromObject(i);return t.isEmpty()?e.set(0,0,0):e.set(-(t.min.x+t.max.x)/2,-t.min.y,-(t.min.z+t.max.z)/2)}function cc(i){let e=new xt;return e.name="pivot",Zh(i,e.position),e.add(i),e}fe();function Da(i,e,t=100,n){let r=new Ot().setFromObject(e);if(n&&r.expandByObject(n),r.isEmpty())return t;let s=r.getCenter(new I),a=r.getSize(new I).length()/2,o=i.position.distanceTo(s)+a*1.05;return Number.isFinite(o)?Math.max(t,o,i.near*2):Math.max(t,i.far)}function um(i,e,t,n=100){let r=Da(i,e,n,t);r!==i.far&&(i.far=r,i.updateProjectionMatrix())}fe();function Na(i){return{material:i,opacity:i.opacity,transparent:i.transparent,depthWrite:i.depthWrite}}function uc(i){let e=new Map,t=[],n=r=>{let s=e.get(r);return s||(s=r.clone(),e.set(r,s),t.push(Na(s))),s};return i.traverse(r=>{r.material&&(r.material=Array.isArray(r.material)?r.material.map(n):n(r.material))}),t}function hc(i,e){for(let t of i){let n=t.transparent||e<1;t.material.transparent!==n&&(t.material.transparent=n,t.material.needsUpdate=!0),t.material.opacity=t.opacity*e,t.material.depthWrite=t.depthWrite&&e===1}}fe();function fc(i,e){if(!e||typeof e!="object")return null;if(Number.isInteger(e.clipIndex))return i[e.clipIndex]||null;if(typeof e.clipName=="string"){let t=null;for(let n of i)if(n.name===e.clipName){if(t)return null;t=n}return t}return null}function dc(i,e){let t=i.clipAction(e);return t.setLoop(ql,1),t.clampWhenFinished=!0,t.enabled=!0,t.play(),t}fe();function Tn(i,{shared:e=!1}={}){var a;let t=new Set,n=new Set,r=new Set;function s(o){var l,c,h;if(!e&&((l=o.userData)!=null&&l.sharedModel)){o.traverse(f=>{var u;return(u=f.skeleton)==null?void 0:u.dispose()});return}e&&((c=o.skeleton)==null||c.dispose()),o.geometry&&t.add(o.geometry);for(let f of[].concat(o.material||[])){n.add(f);for(let u of Object.values(f))u!=null&&u.isTexture&&r.add(u);for(let u of Object.values(f.uniforms||{}))(h=u==null?void 0:u.value)!=null&&h.isTexture&&r.add(u.value)}for(let f of o.children||[])s(f)}i&&s(i);for(let o of r){o.dispose();let l=e?(a=o.source)==null?void 0:a.data:null;l&&typeof l.close=="function"&&l.close()}n.forEach(o=>o.dispose()),t.forEach(o=>o.dispose())}var pc=class i{constructor({load:e,capacity:t=0,closedMessage:n="Model cache is closed"}){this.load=e,this.capacity=t,this.closedMessage=n,this.items=new Map,this.closed=!1}acquire(e){if(this.closed)throw new Error(this.closedMessage);let t=this.items.get(e);if(!t){let s=t={refs:0,usedAt:Date.now(),gltf:null,promise:null};s.promise=Promise.resolve().then(()=>this.load(e)).then(a=>{if(s.gltf=a,this.closed)throw Tn(a.scene,{shared:!0}),new Error(this.closedMessage);return this.trim(),a},a=>{throw this.items.get(e)===s&&this.items.delete(e),a}),this.items.set(e,s)}t.refs++,t.usedAt=Date.now();let n=t,r=!1;return{ready:n.promise,release:()=>{r||(r=!0,n.refs--,this.trim())}}}async instance(e){let t=i.prototype.acquire.call(this,e);try{let n=await t.ready;if(this.closed)throw new Error(this.closedMessage);let r=cs(n.scene);return r.userData.sharedModel=!0,{object:r,animations:n.animations,release:t.release}}catch(n){throw t.release(),n}}trim(){let e=[...this.items].filter(([,t])=>t.refs===0&&t.gltf).sort((t,n)=>t[1].usedAt-n[1].usedAt);for(let[t,n]of e){if(this.items.size<=this.capacity)break;this.items.delete(t),Tn(n.gltf.scene,{shared:!0})}}dispose(){this.closed=!0;for(let e of this.items.values())e.gltf&&Tn(e.gltf.scene,{shared:!0});this.items.clear()}};fe();function mc(i,e){if(/^(https?:|wxfile:|data:|file:)/.test(i))return i;let t=e.match(/^(https?:\/\/[^/]+)(\/.*)?$/);if(t&&i.startsWith("/"))return t[1]+i;if(i.startsWith("/"))return i;let r=(e.slice(0,e.lastIndexOf("/")+1)+i).split("/"),s=[];for(let a of r)a===".."?s.pop():a!=="."&&s.push(a);return s.join("/")}function Yh(i){let e=Array.isArray(i==null?void 0:i.extensionsRequired)?i.extensionsRequired:[];return["KHR_draco_mesh_compression","EXT_meshopt_compression"].filter(t=>e.includes(t))}function jh(i){let e=new DataView(i);if(i.byteLength>=12&&e.getUint32(0,!0)===1179937895){if(e.getUint32(4,!0)!==2||e.getUint32(8,!0)>i.byteLength)throw new Error("\u65E0\u6548 GLB");let t,n;for(let r=12;r+8<=i.byteLength;){let s=e.getUint32(r,!0),a=e.getUint32(r+4,!0);if(r+8+s>i.byteLength)throw new Error("GLB chunk \u8D8A\u754C");let o=i.slice(r+8,r+8+s);a===1313821514&&(t=JSON.parse(new Ve().decode(new Uint8Array(o)).replace(/\0+$/,""))),a===5130562&&(n=o),r+=8+s}if(!t)throw new Error("GLB \u7F3A\u5C11 JSON");return{json:t,binary:n}}return{json:JSON.parse(new Ve().decode(new Uint8Array(i)))}}async function hm({readBytes:i,loadTexture:e},t){let{json:n,binary:r}=jh(await i(t));for(let u of Yh(n))throw new Error(`\u6A21\u578B\u4F7F\u7528 ${u}\uFF0C\u8BF7\u5BFC\u51FA\u672A\u538B\u7F29 GLB \u540E\u91CD\u8BD5`);let s=await Promise.all((n.buffers||[]).map((u,d)=>u.uri?i(mc(u.uri,t)):d===0&&r?Promise.resolve(r):Promise.reject(new Error("\u6A21\u578B\u7F3A\u5C11 buffer"))));for(let u of n.textures||[]){let d=u.extensions||{};if(d.EXT_texture_webp&&(u.source=d.EXT_texture_webp.source),d.KHR_texture_basisu&&u.source==null)throw new Error("\u6A21\u578B\u4EC5\u5305\u542B KTX2 \u7EB9\u7406\uFF0C\u8BF7\u5BFC\u51FA PNG/JPEG/WebP \u7EB9\u7406");delete d.EXT_texture_webp,delete d.KHR_texture_basisu}n.extensionsRequired=(n.extensionsRequired||[]).filter(u=>!["EXT_texture_webp","KHR_texture_basisu"].includes(u));let a={9728:vt,9729:it,9984:Bi,9985:Kn,9986:Fn,9987:Wt},o={33071:Jt,33648:Gn,10497:nn},l=new Set,c=!1,h=u=>{let d=n.bufferViews[u],g=s[d.buffer],x=d.byteOffset||0;if(!g||x+d.byteLength>g.byteLength)throw new Error("\u6A21\u578B bufferView \u8D8A\u754C");return g.slice(x,x+d.byteLength)},f=new hs;f.register(()=>({name:"PLATFORM_RESOURCES",loadBufferView(u){return Promise.resolve(h(u))},async loadTexture(u){var p;let d=n.textures[u],g=n.images[d.source];if(!g)throw new Error("\u6A21\u578B\u7EB9\u7406\u7F3A\u5C11\u56FE\u7247\u6765\u6E90");let x=g.bufferView!=null?await e({buffer:h(g.bufferView),mimeType:g.mimeType}):await e({uri:mc(g.uri,t)});if(c)throw x.dispose(),new Error("\u6A21\u578B\u52A0\u8F7D\u5DF2\u53D6\u6D88");l.add(x),x.flipY=!1,x.colorSpace="";let m=((p=n.samplers)==null?void 0:p[d.sampler])||{};return x.magFilter=a[m.magFilter]||it,x.minFilter=a[m.minFilter]||Wt,x.wrapS=o[m.wrapS]||nn,x.wrapT=o[m.wrapT]||nn,x}}));try{return await new Promise((u,d)=>f.parse(JSON.stringify(n),"",u,d))}catch(u){throw c=!0,l.forEach(d=>d.dispose()),u}}fe();var fm=(i,e)=>Object.prototype.hasOwnProperty.call(i,e),wn=i=>!!i&&typeof i=="object"&&!Array.isArray(i),Rt=(i,e=-1/0,t=1/0)=>typeof i=="number"&&Number.isFinite(i)&&i>=e&&i<=t,dm=i=>typeof i=="string"&&/^[A-Za-z][A-Za-z0-9_-]{0,31}$/.test(i)&&!["constructor","prototype","__proto__"].includes(i),WM=["model","image","audio","video"],XM=["position.x","position.y","position.z","rotation.x","rotation.y","rotation.z","scale.x","scale.y","scale.z"];function ot(i,e){throw Object.assign(new Error(i),{kind:"protocol",instanceId:e==null?void 0:e.id,alias:e==null?void 0:e.asset})}function gc(i){var f,u,d,g;let e=i==null?void 0:i.schemaVersion,t=i==null?void 0:i.content;if((![4,5,7,8,9,10].includes(e)||!wn(t)||t.kind!=="composition")&&ot("\u4E0D\u652F\u6301\u7684\u573A\u666F\u64AD\u653E\u534F\u8BAE"),(t.units!=="meters"||typeof t.loop!="boolean")&&ot("\u573A\u666F\u5355\u4F4D\u6216\u5FAA\u73AF\u53C2\u6570\u65E0\u6548"),e===9||t.viewerPosition!==void 0){let x=t.viewerPosition;(e<9||!Array.isArray(x)||x.length!==3||!x.every(m=>Rt(m))||x[0]===0&&x[2]===0)&&ot("\u573A\u666F\u89C2\u770B\u4F4D\u7F6E\u65E0\u6548\u6216\u64AD\u653E\u534F\u8BAE\u4E0D\u5339\u914D")}(e===10||t.lighting!==void 0)&&(e!==10||Ra(t.lighting).length)&&ot("\u573A\u666F\u706F\u5149\u53C2\u6570\u65E0\u6548\u6216\u64AD\u653E\u534F\u8BAE\u4E0D\u5339\u914D"),t.durationSeconds!==null&&!Rt(t.durationSeconds,Number.MIN_VALUE)&&ot("\u573A\u666F\u65F6\u957F\u5FC5\u987B\u662F\u6709\u9650\u6B63\u6570");let n=t.instances,r=e===4||t.groups===void 0?[]:t.groups,s=i.resources;Array.isArray(n)||ot("\u573A\u666F\u5BF9\u8C61\u5FC5\u987B\u662F\u6570\u7EC4"),Array.isArray(r)||ot("\u573A\u666F\u5206\u7EC4\u6570\u91CF\u65E0\u6548"),(!wn(s)||!wn(t.assets))&&ot("\u573A\u666F\u8D44\u6E90\u5217\u8868\u65E0\u6548");let a=new Set,o=new Map,l=!1,c=(x,m=!1)=>{(!wn(x)||!dm(x.id)||a.has(x.id))&&ot("\u573A\u666F\u5BF9\u8C61\u6807\u8BC6\u65E0\u6548\u6216\u91CD\u590D",x),a.add(x.id);for(let p of["position","rotation","scale"]){let y=x[p];(!Array.isArray(y)||y.length!==3||!y.every(M=>Rt(M,p==="scale"?Number.MIN_VALUE:-1/0)))&&ot("\u573A\u666F\u7A7A\u95F4\u53D8\u6362\u65E0\u6548",x)}if(x.tracks!==void 0){wn(x.tracks)||ot("\u573A\u666F\u5173\u952E\u5E27\u65E0\u6548",x);for(let[p,y]of Object.entries(x.tracks)){let M=m&&["opacity","volume"].includes(p);(!XM.includes(p)&&!M||!Array.isArray(y)||!y.length)&&ot("\u573A\u666F\u5173\u952E\u5E27\u901A\u9053\u65E0\u6548",x),l=!0;let b=-1;for(let A of y)(!wn(A)||!Rt(A.time,0)||A.time<=b||!Rt(A.value,M?0:p.startsWith("scale.")?Number.MIN_VALUE:-1/0,M?1:1/0))&&ot("\u573A\u666F\u5173\u952E\u5E27\u65F6\u95F4\u6216\u6570\u503C\u65E0\u6548",x),(!Array.isArray(A.handles)||A.handles.length!==4||!A.handles.every(E=>Rt(E))||!Rt(A.handles[0],0,1)||!Rt(A.handles[2],0,1)||typeof A.connectedRight!="boolean")&&ot("\u573A\u666F\u5173\u952E\u5E27\u66F2\u7EBF\u65E0\u6548",x),b=A.time}}};for(let x of r)c(x),o.set(x.id,x);for(let x of r){let m=new Set([x.id]);for(let p=x.parent;p!==void 0;p=o.get(p).parent)(!o.has(p)||m.has(p))&&ot("\u573A\u666F\u5206\u7EC4\u5B58\u5728\u5FAA\u73AF\u6216\u7F3A\u5931\u7236\u7EA7",x),m.add(p)}let h=x=>{var m,p;return x.text!==void 0?"text":(p=(m=s[x.asset])==null?void 0:m.kind)!=null?p:"model"};for(let x of n){c(x,e>=8),e!==4&&x.parent!==void 0&&!o.has(x.parent)&&ot("\u573A\u666F\u5BF9\u8C61\u7684\u7236\u5206\u7EC4\u4E0D\u5B58\u5728",x);let m=h(x);if(e<7&&(m!=="model"||x.timing!==void 0||x.media!==void 0)&&ot("\u6B64\u573A\u666F\u9700\u8981\u6F14\u51FA\u64AD\u653E\u534F\u8BAE 7",x),e<8&&(x.opacity!==void 0||((f=x.tracks)==null?void 0:f.opacity)!==void 0||((u=x.tracks)==null?void 0:u.volume)!==void 0||((d=x.media)==null?void 0:d.spatial)!==void 0)&&ot("\u6B64\u573A\u666F\u9700\u8981\u53C2\u6570\u52A8\u753B\u4E0E\u7A7A\u95F4\u97F3\u9891\u64AD\u653E\u534F\u8BAE 8",x),x.opacity!==void 0&&!Rt(x.opacity,0,1)&&ot("\u573A\u666F\u900F\u660E\u5EA6\u65E0\u6548",x),((g=x.tracks)==null?void 0:g.volume)!==void 0&&!["audio","video"].includes(m)&&ot("\u97F3\u91CF\u5173\u952E\u5E27\u4EC5\u9002\u7528\u4E8E\u97F3\u9891\u4E0E\u89C6\u9891",x),x.text!==void 0){let p=x.text;(x.asset!==void 0||x.animation!=null||x.media!==void 0||!wn(p))&&ot("\u7A7A\u95F4\u6587\u5B57\u4E0D\u80FD\u540C\u65F6\u5F15\u7528\u7D20\u6750\u6216\u5A92\u4F53\u53C2\u6570",x),(typeof p.content!="string"||!p.content.trim()||!Rt(p.fontSize,Number.MIN_VALUE)||!Rt(p.width,Number.MIN_VALUE)||!["left","center","right"].includes(p.align))&&ot("\u7A7A\u95F4\u6587\u5B57\u5185\u5BB9\u6216\u6392\u7248\u53C2\u6570\u65E0\u6548",x),(typeof p.color!="string"||!/^#[0-9a-f]{6}$/i.test(p.color)||p.backgroundColor!==void 0&&(typeof p.backgroundColor!="string"||!/^#[0-9a-f]{6}$/i.test(p.backgroundColor)))&&ot("\u7A7A\u95F4\u6587\u5B57\u989C\u8272\u65E0\u6548",x)}else{let p=s[x.asset];(!dm(x.asset)||!fm(t.assets,x.asset)||!fm(s,x.asset)||!wn(p)||typeof p.url!="string"||!p.url.trim())&&ot(`\u8D44\u6E90 ${x.asset} \u7F3A\u5C11\u53EF\u7528 url`,x),WM.includes(m)||ot("\u4E0D\u652F\u6301\u7684\u573A\u666F\u7D20\u6750\u7C7B\u578B",x)}if(x.timing!==void 0){l=!0;let p=x.timing;(!wn(p)||!Rt(p.startSeconds,0)||p.endSeconds!==null&&(!Rt(p.endSeconds,0)||p.endSeconds<=p.startSeconds)||!Rt(p.fadeInSeconds,0)||!Rt(p.fadeOutSeconds,0))&&ot("\u573A\u666F\u51FA\u5165\u573A\u6216\u6DE1\u5165\u6DE1\u51FA\u53C2\u6570\u65E0\u6548",x)}if(x.media!==void 0){l=!0;let p=x.media;if((!["audio","video"].includes(m)||x.animation!=null||!wn(p)||!Rt(p.trimStartSeconds,0)||p.trimEndSeconds!==null&&(!Rt(p.trimEndSeconds,0)||p.trimEndSeconds<=p.trimStartSeconds)||p.playbackRate!==1||!Rt(p.volume,0,1)||typeof p.loop!="boolean"||typeof p.muted!="boolean")&&ot("\u573A\u666F\u5A92\u4F53\u64AD\u653E\u53C2\u6570\u65E0\u6548",x),p.spatial!==void 0){let y=p.spatial;(!wn(y)||typeof y.enabled!="boolean"||!Rt(y.refDistance,Number.MIN_VALUE)||!Rt(y.maxDistance,y.refDistance)||!Rt(y.rolloffFactor,0))&&ot("\u573A\u666F\u7A7A\u95F4\u97F3\u9891\u53C2\u6570\u65E0\u6548",x)}}if(x.animation!=null){l=!0;let p=x.animation;(m!=="model"||!wn(p)||!Rt(p.startSeconds,0)||t.durationSeconds!==null&&p.startSeconds>=t.durationSeconds||typeof p.loop!="boolean")&&ot("\u6A21\u578B\u52A8\u753B\u53C2\u6570\u65E0\u6548",x);let y=p.clipIndex!==void 0,M=p.clipName!==void 0;(y===M||y&&(!Number.isInteger(p.clipIndex)||p.clipIndex<0)||M&&(typeof p.clipName!="string"||!p.clipName))&&ot("\u6A21\u578B\u52A8\u753B\u7247\u6BB5\u6807\u8BC6\u65E0\u6548",x)}}return l&&t.durationSeconds===null&&ot("\u5E26\u52A8\u753B\u6216\u5A92\u4F53\u65F6\u5E8F\u7684\u573A\u666F\u5FC5\u987B\u8BBE\u7F6E\u65F6\u957F"),{content:t,resources:s,list:n,groupList:r,kindOf:h}}fe();var ms=Ha(lc(),1),Ua={trimStartSeconds:0,trimEndSeconds:null,playbackRate:1,volume:1,muted:!1,loop:!1};function xc(i,e,t,n,r,s=1){var g,x;let a={...Ua,...i.media},o=(0,ms.sampleFade)(i,e,n),l=Number.isFinite(r)&&r>=0?r:1/0,c=Math.min(l,a.trimStartSeconds),f=Math.min(l,a.trimEndSeconds===null?1/0:a.trimEndSeconds)-c,u=Math.max(0,e-((x=(g=i.timing)==null?void 0:g.startSeconds)!=null?x:0)),d=t&&o.visible&&f>0&&(a.loop||u<f);return{visible:o.visible,opacity:o.opacity,sourceTime:(0,ms.mediaTime)(o.visible?e:0,a,i.timing,r),shouldPlay:d,volume:Math.max(0,Math.min(1,(0,ms.sampleVolume)(i,e)*o.opacity*s)),cycle:a.loop&&Number.isFinite(f)&&f>0&&o.visible?Math.floor(u/f):0}}fe();function pm({loadTexture:i,createTextCanvas:e,createMediaContext:t,createAudioPlayback:n,createVideoPlayback:r,createVideoSoundtrack:s}){return async function(o,l,c={}){let{canvas:h,onError:f=()=>{},onWarning:u,onDiagnostic:d=()=>{},isCancelled:g=()=>!1}=c;function x(ee){if(!E)try{u?u(ee):console.warn("[scene-runtime] \u5A92\u4F53\u58F0\u97F3\u4E0D\u53EF\u7528",ee)}catch(xe){}}let m=new xt,p=[],y=o.text?"text":l==null?void 0:l.kind,M={...Ua,...o.media},b=null,A=null,E=!1,P=0,_=null,T=null,k,R,F=new Set;function z(){for(let ee of F)ee();F.clear()}let W=!c.mediaContext,V=c.mediaContext||t(),O=V.onDispose(J),B={onError(ee){J(),f(ee)},isCancelled:()=>E||V.disposed||g(),mediaContext:V,onDiagnostic:d};function $(ee,xe,Ne){p.push(ee);let Re=new ht(new en(1,1),ee);return Re.scale.set(xe,Ne,1),Re.position.y=Ne/2,m.add(Re),(N,j)=>{if(!(N>0&&j>0))return;let K=2*j/N;Re.scale.set(2,K,1),Re.position.y=K/2}}function J(){E||(E=!0,P++,z(),b==null||b.dispose(),A==null||A.dispose(),O(),Tn(m),m.clear(),W&&V.dispose())}function oe(){var nt;if(!T||E)return;let{time:ee,playing:xe,sceneDuration:Ne,spatial:Re,revision:N}=T,j=(nt=A==null?void 0:A.duration)!=null?nt:b==null?void 0:b.duration,{sourceTime:K,shouldPlay:Ce,volume:Se,cycle:Ie}=xc(o,ee,xe,Ne,j,Re==null?void 0:Re.gain);b==null||b.sync(K,Ce,Se,{revision:N,cycle:Ie}),A==null||A.sync(K,Ce,j)}function me(){let ee=++P,xe={...B,isCancelled:()=>ee!==P||B.isCancelled(),onCancel(Ne){return F.add(Ne),()=>F.delete(Ne)}};_=(async()=>{let Ne,Re;try{if(y==="audio")Ne=await n(l.url,M,xe);else if(Re=await r(l.url,k,R,xe),!M.muted&&Re.hasAudio){let N=null,j={...xe,onError(K){b===N&&N&&(b=null,N.dispose()),x(K)}};try{N=Ne=Re.path===l.url?await s(Re.path,j):await n(Re.path,M,{...j,forceBuffered:!0})}catch(K){if(xe.isCancelled())throw K;x(K),Ne=void 0}}if(xe.isCancelled()){Ne==null||Ne.dispose(),Re==null||Re.dispose();return}b=Ne||null,A=Re||null,oe()}catch(N){Ne==null||Ne.dispose(),Re==null||Re.dispose(),xe.isCancelled()||B.onError(N)}finally{ee===P&&(_=null)}})()}try{if(y==="text"){let{texture:ee,height:xe}=La(e(),o.text);$(new Lt({map:ee,transparent:!0,side:Et,depthWrite:!1,toneMapped:!1}),o.text.width,xe)}else if(y==="image"){let ee=await i(l.url,{canvas:h});if(B.isCancelled())throw ee.dispose(),ee.image=null,new Error("\u6F14\u51FA\u56FE\u7247\u52A0\u8F7D\u5DF2\u53D6\u6D88");$(new Lt({map:ee,transparent:!0,side:Et,toneMapped:!1}),2,1.5)(ee.image.width,ee.image.height)}else if(y!=="audio")if(y==="video")k=new Lt({side:Et,toneMapped:!1}),R=$(k,2,1.125);else throw new Error(`\u4E0D\u652F\u6301\u7684\u6F14\u51FA\u7D20\u6750\u7C7B\u578B: ${y}`);if(B.isCancelled())throw new Error("\u6F14\u51FA\u7D20\u6750\u52A0\u8F7D\u5DF2\u53D6\u6D88");return{object:m,materials:p,get audio(){return b},get video(){return A},sync(ee,xe,Ne,Re=!0,N,j=0){if(!E){if(T={time:ee,playing:xe,sceneDuration:Ne,spatial:N,revision:j},!Re){P++,z(),b==null||b.dispose(),A==null||A.dispose(),b=A=null,_=null;return}(y==="audio"||y==="video")&&!b&&!A&&!_&&me(),oe()}},dispose:J}}catch(ee){throw J(),ee}}}fe();var ei=Ha(lc(),1);function Kh(i,e,t){return(0,ei.clipTime)(i,{startSeconds:0,loop:t},e)}function Gi(i,e){return Object.assign(i instanceof Error?i:new Error((i==null?void 0:i.errMsg)||String(i)),e)}function mm(i,{loadModel:e,canvas:t,onState:n,onWarning:r,onDiagnostic:s,createSurface:a,createMediaContext:o,getListenerCamera:l}={}){let c=i&&i.content,h=new xt;h.name=`scene:${(i==null?void 0:i.assetId)||""}`;let f=[],u=new Map,d=[],g=[],x={position:new I,forward:new I,up:new I},m=null,p=null,y=null,M=Number.isFinite(c==null?void 0:c.durationSeconds)&&c.durationSeconds>0?c.durationSeconds:null,b=!!(c!=null&&c.loop),A="idle",E=0,P=0,_=!1,T=null,k=0,R={kind:"composition",get state(){return A},get root(){return h},get viewerPosition(){return c==null?void 0:c.viewerPosition},get time(){return E},get duration(){return M},get diagnostics(){return T},get instances(){return f},load:B,play:oe,pause:me,seek:ee,restart:xe,update:Ne,dispose:Re,tap(){return!1}};function F(N,j){if(!(_&&N!=="disposed")&&(A=N,typeof n=="function"))try{n(N,j||"",R)}catch(K){console.warn("[scene-runtime] onState \u56DE\u8C03\u5F02\u5E38",K)}}function z(N){if(N.surface)try{N.surface.dispose()}catch(j){}if(N.handle){try{Tn(N.handle.object)}catch(j){}try{N.handle.release()}catch(j){}}}function W(){g.splice(0).forEach(N=>N()),m==null||m.dispose(),m=null;for(let N of f){if(N.mixer)try{N.mixer.stopAllAction(),N.mixer.uncacheRoot(N.object)}catch(j){}if(z(N),N.handle)for(let j of N.materials)try{j.material.dispose()}catch(K){}}f.length=0,d.length=0,u.clear(),h.removeFromParent(),h.clear();try{p==null||p.dispose()}catch(N){}p=null}function V(N){return{assetId:i==null?void 0:i.assetId,instanceId:N.instanceId||null,alias:N.alias||null,kind:N.kind||"resource",message:N.message||String(N)}}function O(N){_||A==="error"||(P++,y==null||y(),T=V(N),W(),F("error",T.message))}async function B(){if(_||A!=="idle"&&A!=="error")return;T=null;let N=++P,j=[],K=null,Ce=!1,Se=()=>{Ce=!0,j.splice(0).forEach(z)},Ie=nt=>{K=K||nt,Se()};y=Se,F("loading");try{if(_||N!==P)return;let{list:nt,groupList:He,resources:$e,kindOf:et}=gc(i);if(h.userData.sceneLighting=c.lighting||Hi,nt.some(C=>et(C)==="model")&&!e)throw Gi(new Error("\u7F3A\u5C11 ModelCache"),{kind:"protocol"});if(nt.some(C=>et(C)!=="model")){if(!a)throw Gi(new Error("\u6B64\u5E73\u53F0\u4E0D\u80FD\u663E\u793A\u573A\u666F\u4E2D\u7684\u6587\u5B57\u3001\u56FE\u7247\u6216\u97F3\u89C6\u9891"),{kind:"protocol"});p=o?o():null}let de=await Promise.allSettled(nt.map(async C=>{let ze=C.asset,Ge=et(C);try{let qe;return Ge==="model"?qe={inst:C,alias:ze,kind:Ge,handle:await e($e[ze].url)}:qe={inst:C,alias:ze,kind:Ge,surface:await a(C,ze?$e[ze]:void 0,{canvas:t,mediaContext:p,isCancelled:()=>Ce||_||N!==P,onWarning(le){if(_||N!==P)return;let w=Gi(le,{alias:ze,instanceId:C.id,kind:"media"});try{r?r(w):console.warn("[scene-runtime] \u5A92\u4F53\u964D\u7EA7",w)}catch(v){}},onDiagnostic(le){if(!(_||N!==P||typeof s!="function"))try{s({...le,alias:ze,instanceId:C.id})}catch(w){}},onError(le){if(_||N!==P)return;let w=Gi(le,{alias:ze,instanceId:C.id,kind:"media"});A==="loading"?Ie(w):O(w)}})},Ce||_||N!==P?z(qe):j.push(qe),qe}catch(qe){let le=Gi(qe,{alias:ze,instanceId:C.id,kind:"resource"});throw Ie(le),le}}));if(_||N!==P){j.splice(0).forEach(z);return}let st=de.find(C=>C.status==="rejected");if(st||K)throw K||st.reason;for(let C of He){let ze=new xt;ze.name=`group:${C.id}`,u.set(C.id,ze)}for(let C of He)(u.get(C.parent)||h).add(u.get(C.id));for(let C of de){let ze=C.value,{inst:Ge,alias:qe,kind:le,handle:w,surface:v}=ze,D=(w==null?void 0:w.object)||(v==null?void 0:v.object);if(!(D!=null&&D.isObject3D))throw Gi(new Error("\u573A\u666F\u8D44\u6E90\u6CA1\u6709\u53EF\u6E32\u67D3\u5BF9\u8C61"),{alias:qe,instanceId:Ge.id,kind:"resource"});let Z=new xt;Z.name=`instance:${Ge.id}`;let Q={id:Ge.id,alias:qe,kind:le,inst:Ge,instanceRoot:Z,object:D,handle:w,surface:v,mixer:null,action:null,materials:[],worldPosition:new I};f.push(Q),j.splice(j.indexOf(ze),1),w?(Q.materials=uc(D),Z.add(cc(D))):(Z.add(D),Q.materials=(v.materials||[]).map(Na)),(u.get(Ge.parent)||h).add(Z)}for(let C of f){let{inst:ze,alias:Ge,handle:qe}=C;if(ze.animation==null)continue;let le=fc(qe.animations||[],ze.animation);if(!le||!(le.duration>0))throw Gi(new Error(`\u5B9E\u4F8B ${ze.id} \u6307\u5B9A\u7684 clip \u4E0D\u5B58\u5728\u3001\u540D\u79F0\u4E0D\u552F\u4E00\u6216\u65F6\u957F\u65E0\u6548`),{alias:Ge,instanceId:ze.id,kind:"animation"});let w=new hr(qe.object),v=dc(w,le);C.mixer=w,C.action=v,d.push({action:v,mixer:w,startSeconds:ze.animation.startSeconds,loop:ze.animation.loop,clipDuration:le.duration,lastClip:-1})}m=(0,ei.createSceneCore)({content:c});for(let C of f)g.push(m.bind(C.id,C.instanceRoot));for(let[C,ze]of u)g.push(m.bind(C,ze));if(m.seek(0),E=0,$(0,!1)){if(K)throw K;F("ready")}}catch(nt){j.splice(0).forEach(z),W(),T=V(nt),!_&&N===P&&F("error",T.message)}finally{y===Se&&(y=null)}}function $(N,j=A==="playing"){var Ce,Se,Ie,nt,He;let K;try{let $e=new Set((0,ei.mediaPreloadIds)(f.filter(de=>de.kind==="audio"||de.kind==="video").map(de=>de.inst),N,M,(Ce=m==null?void 0:m.looping)!=null?Ce:b)),et=l==null?void 0:l();et&&(h.updateWorldMatrix(!0,!0),et.getWorldPosition(x.position),et.getWorldDirection(x.forward),x.up.setFromMatrixColumn(et.matrixWorld,1).normalize());for(let de of f){K=de;let st=(0,ei.samplePresentation)(de.inst,N,M);if(de.instanceRoot.visible=st.visible,hc(de.materials,st.opacity),et&&((Ie=(Se=de.inst.media)==null?void 0:Se.spatial)!=null&&Ie.enabled)){de.worldPosition.setFromMatrixPosition(de.instanceRoot.matrixWorld);let C=(0,ei.sampleSpatialAudio)(de.inst.media.spatial,de.worldPosition,x);(nt=de.surface)==null||nt.sync(N,j,M,$e.has(de.id),C,k)}else(He=de.surface)==null||He.sync(N,j,M,$e.has(de.id),void 0,k);if(_||A==="error")return!1}for(let de of d){let st=Kh(N-de.startSeconds,de.clipDuration,de.loop);st!==de.lastClip&&(de.lastClip=st,de.action.time=st,de.mixer.update(0))}return!0}catch($e){return O(Gi($e,{kind:K!=null&&K.surface?"media":"resource",instanceId:K==null?void 0:K.id,alias:K==null?void 0:K.alias})),!1}}function J(){m.play(b),$(E,!0)&&F("playing")}function oe(){m&&(A==="ready"||A==="paused")&&J()}function me(){A!=="playing"||!m||(m.pause(),$(E,!1)&&F("paused"))}function ee(N){if(!m||!Number.isFinite(N)||!["ready","playing","paused","ended"].includes(A))return;let j=A==="playing";k++,m.seek(N),E=m.time;let K=!b&&M!==null&&E>=M;if(K?m.pause():j&&(m.play(b),E=m.time),!$(E,j&&!K))return;let Ce=K?"ended":j?"playing":"paused";A!==Ce&&F(Ce)}function xe(){!m||!["ready","playing","paused","ended"].includes(A)||(k++,m.seek(0),E=0,J())}function Ne(N){if(!m||!["ready","playing","paused","ended"].includes(A)||N<0||!Number.isFinite(N))return;let j=A==="playing";j&&N>0&&(m.looping&&M!==null&&E+N>=M&&k++,m.advance(N),E=m.time);let K=!b&&M!==null&&E>=M;$(E,j&&!K)&&K&&A!=="ended"&&F("ended")}function Re(){_||(_=!0,P++,y==null||y(),W(),F("disposed"))}return R}fe();function vc(i){if(typeof Intl!="undefined"&&Intl.Segmenter)return Array.from(new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(i),t=>t.segment);let e=[];for(let t of Array.from(i))e.length&&(/^[\u0300-\u036f\ufe00-\ufe0f\u200d]$/.test(t)||/[\u{1f3fb}-\u{1f3ff}]/u.test(t)||e[e.length-1].endsWith("\u200D"))?e[e.length-1]+=t:e.push(t);return e}var qM=/^[，。！？、；：）」』》】〉,.!?;:)\]}…—~～]$/;function Jh(i,e,t=560){let n=[];for(let r of String(i).replace(/\r\n?/g,`
`).split(`
`)){let s="";for(let a of vc(r)){if(s&&e(s+a)>t){let o=vc(s);qM.test(a)&&o.length>1?(n.push(o.slice(0,-1).join("")),s=o[o.length-1]):(n.push(s),s="")}s+=a}n.push(s)}return{lines:n,width:Math.max(1,...n.map(e))}}function vm(i,e,t){let n=-i/2,r=-e/2,s=Math.min(t,i/2,e/2),a=new Un;return a.moveTo(n+s,r),a.lineTo(n+i-s,r),a.quadraticCurveTo(n+i,r,n+i,r+s),a.lineTo(n+i,r+e-s),a.quadraticCurveTo(n+i,r+e,n+i-s,r+e),a.lineTo(n+s,r+e),a.quadraticCurveTo(n,r+e,n,r+e-s),a.lineTo(n,r+s),a.quadraticCurveTo(n,r,n+s,r),a}var cn={color:"#1d1a2b",opacity:.6,borderOpacity:.38,border:.007,radius:.09,tailWidth:.12,tailHeight:.075};function Fa(i,e,t,n,r=cn.tailWidth,s=cn.tailHeight,a=0){let o=-e/2,l=-t/2,c=Math.min(n,e/2,t/2),h=Math.max(0,Math.min(r,e-c*2))/2;return i.moveTo(o+c,l),h>0&&s>0&&(i.lineTo(a-h,l),i.lineTo(a-h*.18,l-s*.86),i.quadraticCurveTo(a,l-s,a+h*.18,l-s*.86),i.lineTo(a+h,l)),i.lineTo(o+e-c,l),i.quadraticCurveTo(o+e,l,o+e,l+c),i.lineTo(o+e,l+t-c),i.quadraticCurveTo(o+e,l+t,o+e-c,l+t),i.lineTo(o+c,l+t),i.quadraticCurveTo(o,l+t,o,l+t-c),i.lineTo(o,l+c),i.quadraticCurveTo(o,l,o+c,l),i}function gm(i){let e=new lr(i);return e.computeBoundingSphere(),e.boundingSphere.radius+=e.boundingSphere.center.length(),e.boundingSphere.center.set(0,0,0),e}function xm(i,e){return typeof i=="string"&&/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(i)?i:e}function ym(i,e={},t="dialog_decorated",n){let r=n({type:"2d",width:1,height:1}),s=r.getContext("2d"),a=48,o=64,l=12;s.font=`${a}px sans-serif`;let c=String(i||"\u65E0\u5185\u5BB9").slice(0,2e3),h=Jh(c,A=>s.measureText(A).width,560),f=h.lines.length>32;f&&(h.lines=h.lines.slice(0,32),h.lines[31]=h.lines[31].slice(0,-1)+"\u2026"),r.width=Math.min(1024,Math.ceil(h.width+l*2)),r.height=h.lines.length*o+l*2,s.clearRect(0,0,r.width,r.height),s.font=`${a}px sans-serif`,s.textBaseline="middle",s.textAlign="left",s.fillStyle=xm(e.text_color,"#ffffff"),t!=="plain_white"&&(s.shadowColor="rgba(0, 0, 0, 0.45)",s.shadowBlur=4,s.shadowOffsetY=1),h.lines.forEach((A,E)=>s.fillText(A,l,l+o*(E+.5)));let u=s.getImageData(0,0,r.width,r.height),d=new an(new Uint8Array(u.data.buffer,u.data.byteOffset,u.data.byteLength),r.width,r.height,Dt,Xt);d.colorSpace=gt,d.flipY=!0,d.magFilter=d.minFilter=it,d.needsUpdate=!0;let g=Number(e.text_size),m=Math.min(.4,Math.max(.06,(Number.isFinite(g)&&g>0?g:1.5)*.1))/a,p=r.width*m,y=r.height*m,M=new xt;if(t!=="plain_white"){let P=p+.16,_=y+.055*2,T=Math.min(cn.radius,_/2,P/4),k=cn.border,R=Math.min(cn.tailWidth,P*.2),F=Math.random()<.5?-1:1,z=F*Math.max(0,P/2-T-R/2-k*1.5),W=new ht(gm(Fa(new Un,P,_,T,R,cn.tailHeight,z)),new Lt({color:xm(e.background_color,cn.color),transparent:!0,opacity:cn.opacity,depthWrite:!1,side:Et})),V=Fa(new Un,P+k*2,_+k*2,T+k,R+k*2.4,cn.tailHeight+k*1.6,z);V.holes.push(Fa(new Un,P,_,T,R,cn.tailHeight,z));let O=new ht(gm(V),new Lt({color:16777215,transparent:!0,opacity:cn.borderOpacity,depthWrite:!1,side:Et}));W.position.z=-.003,O.position.z=-.002,M.add(W,O),M.userData.bubble={width:P,height:_,opacity:cn.opacity,tailSide:F<0?"left":"right"}}let b=new ht(new en(p,y),new Lt({map:d,transparent:!0,alphaTest:.01,depthWrite:!1,side:Et}));return b.position.z=.001,M.add(b),M.userData.textLayout={truncated:f,lines:h.lines.length,width:p,height:y,textureWidth:r.width,textureHeight:r.height,content:c},M}var Ac={};Pc(Ac,{ARRuntime:()=>Tc,CameraSessionController:()=>xs,RenderLayers:()=>vs,SimulatedCameraSession:()=>ys,ViewportFrameReader:()=>wc,applyHitMatrix:()=>_m,createCameraBackground:()=>_c,createCanvasFacade:()=>Sc,disposeRenderer:()=>Ba,probeWebGL2:()=>bc,syncCamera:()=>Oa,validMatrix:()=>gs,withSimulatedBackdrop:()=>Mc});fe();fe();fe();function gs(i,e=16){if(!i||i.length!==e)return!1;for(let t=0;t<e;t++)if(!Number.isFinite(i[t]))return!1;return!0}function Oa(i,e,t=.01,n=100){if(!e||!gs(e.viewMatrix))return!1;let r=e.getProjectionMatrix(t,n);return!gs(r)||(i.matrixWorldInverse.fromArray(e.viewMatrix),i.projectionMatrix.fromArray(r),Math.abs(i.matrixWorldInverse.determinant())<1e-12||Math.abs(i.projectionMatrix.determinant())<1e-12)?!1:(i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,i.matrixWorld.copy(i.matrixWorldInverse).invert(),i.matrix.copy(i.matrixWorld),i.matrixWorld.decompose(i.position,i.quaternion,i.scale),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.near=t,i.far=n,!0)}function _m(i,e){if(!gs(e))return!1;let t=new Fe().fromArray(e);return Math.abs(t.determinant())<1e-12?!1:(i.matrixAutoUpdate=!1,i.matrix.copy(t),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,!0)}function _c(i){let e=`#version 300 es
    layout(location=0) in vec2 position;
    layout(location=1) in vec2 uv;
    uniform mat3 displayTransform;
    out vec2 vUV;
    void main() {
      vec3 p = displayTransform * vec3(position, 0.0);
      gl_Position = vec4(p, 1.0);
      vUV = uv;
    }`,t=`#version 300 es
    precision highp float;
    uniform sampler2D yTexture;
    uniform sampler2D uvTexture;
    uniform bool uvUsesRG;
    in vec2 vUV;
    out vec4 color;
    void main() {
      float y = texture(yTexture, vUV).r;
      vec4 chroma = texture(uvTexture, vUV);
      float u = chroma.r - 0.5;
      float v = (uvUsesRG ? chroma.g : chroma.a) - 0.5;
      color = vec4(y + 1.402*v, y - 0.344*u - 0.714*v, y + 1.772*u, 1.0);
    }`,n,r,s,a=[],o=()=>{s&&i.deleteBuffer(s),r&&i.deleteVertexArray(r),n&&i.deleteProgram(n),a.forEach(l=>i.deleteShader(l)),n=r=s=null,a.length=0};try{n=i.createProgram();for(let[c,h]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,t]]){let f=i.createShader(c);if(a.push(f),i.shaderSource(f,h),i.compileShader(f),!i.getShaderParameter(f,i.COMPILE_STATUS))throw new Error(`\u76F8\u673A\u80CC\u666F shader \u7F16\u8BD1\u5931\u8D25: ${i.getShaderInfoLog(f)}`);i.attachShader(n,f)}if(i.linkProgram(n),!i.getProgramParameter(n,i.LINK_STATUS))throw new Error(`\u76F8\u673A\u80CC\u666F shader \u94FE\u63A5\u5931\u8D25: ${i.getProgramInfoLog(n)}`);r=i.createVertexArray(),s=i.createBuffer(),i.bindVertexArray(r),i.bindBuffer(i.ARRAY_BUFFER,s),i.bufferData(i.ARRAY_BUFFER,new Float32Array([1,1,1,1,-1,1,0,1,1,-1,1,0,-1,-1,0,0]),i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,16,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,2,i.FLOAT,!1,16,8),i.bindVertexArray(null),i.bindBuffer(i.ARRAY_BUFFER,null);let l=Object.fromEntries(["displayTransform","yTexture","uvTexture","uvUsesRG"].map(c=>[c,i.getUniformLocation(n,c)]));return{draw(c,h,f,u,d="ra"){let g=c.getCameraTexture(i,"yuv"),x=c.getDisplayTransform();if(!(g!=null&&g.yTexture)||!(g!=null&&g.uvTexture)||!gs(x,9))return!1;h.resetState();try{i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,f,u),i.disable(i.SCISSOR_TEST),i.disable(i.DEPTH_TEST),i.disable(i.CULL_FACE),i.disable(i.BLEND),i.disable(i.STENCIL_TEST),i.colorMask(!0,!0,!0,!0),i.depthMask(!0),i.clearColor(0,0,0,1),i.clearDepth(1),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.depthMask(!1),i.useProgram(n),i.bindVertexArray(r),i.uniformMatrix3fv(l.displayTransform,!1,x),i.uniform1i(l.yTexture,0),i.uniform1i(l.uvTexture,1),i.uniform1i(l.uvUsesRG,d==="rg"?1:0),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,g.yTexture),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,g.uvTexture),i.drawArrays(i.TRIANGLE_STRIP,0,4)}finally{i.bindVertexArray(null),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,null),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,null),h.resetState()}return!0},dispose:o}}catch(l){throw o(),l}}fe();var xs=class{constructor({api:e,gl:t,size:n,onFrame:r,onState:s,onAnchors:a,now:o=Date.now,maxFps:l=30,mode:c="plane",planeHitTest:h=!1,name:f="AR",metricName:u=f,describeStartError:d=g=>`${(g==null?void 0:g.errMsg)||(g==null?void 0:g.message)||`${f} \u542F\u52A8\u5931\u8D25`}`}){Object.assign(this,{api:e,gl:t,size:n,onFrame:r,onState:s,onAnchors:a,now:o,mode:c,planeHitTest:h,name:f,metricName:u,describeStartError:d}),this.frameIntervalMs=l>0?1e3/l:0,this.generation=0,this.running=!1}start(){var n;this.stop(),this.anchorEvents={};let e=this.generation,t=()=>e===this.generation;try{if(typeof((n=this.api)==null?void 0:n.createVKSession)!="function")throw new Error(`\u5F53\u524D\u73AF\u5883\u6CA1\u6709 ${this.name}\uFF0C\u8BF7\u7528\u652F\u6301 AR \u7684\u771F\u673A`);if(this.api.isVKSupport&&!this.api.isVKSupport("v2"))throw new Error(`\u5F53\u524D\u8BBE\u5907\u4E0D\u652F\u6301 ${this.metricName}\uFF0C\u4E0D\u80FD\u8FDB\u884C\u7C73\u5236\u7A7A\u95F4\u8FFD\u8E2A`);let r=this.session=this.api.createVKSession({version:"v2",track:{plane:{mode:1,...this.mode==="slam"?{force:!0}:{}}},gl:this.gl});if(!r)throw new Error(`${this.name} \u672A\u8FD4\u56DE\u4F1A\u8BDD`);this.listeners=(this.mode==="slam"?[]:["addAnchors","updateAnchors","removeAnchors"]).map(s=>{let a=o=>{var l;t()&&(this.anchorEvents[s]=(this.anchorEvents[s]||0)+1,(l=this.onAnchors)==null||l.call(this,s,o))};return r.on(s,a),[s,a]}),this.onState("starting"),this.timer=setTimeout(()=>{t()&&this.fail(new Error(`${this.name} \u542F\u52A8\u8D85\u8FC7 15 \u79D2\uFF0C\u8BF7\u68C0\u67E5\u76F8\u673A\u6743\u9650\u5E76\u91CD\u8BD5`))},15e3),r.start(s=>{if(!t())return;if(clearTimeout(this.timer),s){this.fail(new Error(this.describeStartError(s)));return}if(this.mode==="slam"&&r.version!=="v2"){this.fail(new Error(`\u5F53\u524D\u8BBE\u5907\u672A\u542F\u7528 ${this.metricName}\uFF0C\u65E0\u6CD5\u5C06\u5185\u5BB9\u56FA\u5B9A\u5728\u771F\u5B9E\u7A7A\u95F4\u4E2D`));return}if(this.planeHitTest&&typeof r.hitTest!="function"){this.fail(new Error(`\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u68C0\u6D4B AR \u5E73\u9762\uFF0C\u8BF7\u4F7F\u7528\u652F\u6301 ${this.metricName} \u7684\u771F\u673A`));return}this.running=!0,this.lastFrameAt=null,this.onState("running");let a=()=>{if(!(!t()||!this.running)){this.raf=null;try{let o=this.now(),l=this.frameIntervalMs;if(l===0||this.lastFrameAt==null||o-this.lastFrameAt>=l){let c=this.lastFrameAt==null?l:o-this.lastFrameAt;this.lastFrameAt=l===0?o:o-c%l;let{width:h,height:f}=this.size(),u=this.now(),d=r.getVKFrame(h,f);this.onFrame(d,{now:o,acquireMs:this.now()-u})}}catch(o){this.fail(o);return}t()&&this.running&&(this.raf=r.requestAnimationFrame(a))}};this.raf=r.requestAnimationFrame(a)})}catch(r){this.fail(r)}}fail(e){this.stop(),this.onState("error",e.message||String(e))}isTracking(){var e;return this.running&&((e=this.session)==null?void 0:e.state)===1}getDiagnostics(){var e,t,n,r;return{running:this.running,mode:this.mode,sessionGeneration:this.generation,actualVersion:(t=(e=this.session)==null?void 0:e.version)!=null?t:null,state:(r=(n=this.session)==null?void 0:n.state)!=null?r:null,anchorEvents:{...this.anchorEvents}}}hitTest(e=.5,t=.5){return!this.running||this.mode!=="plane"&&!(this.planeHitTest&&this.isTracking())?[]:this.session.hitTest(e,t)||[]}stop(){this.generation++,this.running=!1,clearTimeout(this.timer);let e=this.session;if(this.session=null,e){if(this.raf!=null)try{e.cancelAnimationFrame(this.raf)}catch(t){}for(let[t,n]of this.listeners||[])try{e.off(t,n)}catch(r){}try{e.stop()}catch(t){}try{e.destroy()}catch(t){}}this.raf=null,this.listeners=[]}};fe();var Qh=300,vs=class{constructor({renderer:e,camera:t,onError:n=console.error,onChange:r=()=>{},createLighting:s=sc,drawContent:a=ps,getRenderError:o=()=>null}){Object.assign(this,{renderer:e,camera:t,onError:n,onChange:r,createLighting:s,drawContent:a,getRenderError:o}),this.entries=new Map,this.nodeOwners=new WeakMap,this.sequence=0,this.running=!1,this.disposed=!1,this.size={width:1,height:1}}report(e,t,n){e.error=n.message||String(n);try{this.onError({moduleId:e.id,phase:t,error:n})}catch(r){}}call(e,t,...n){var r,s;try{return(s=(r=e.definition)[t])==null?void 0:s.call(r,...n)}catch(a){return this.report(e,t,a),!1}}notify(){this.pendingNotify||(this.pendingNotify=!0,Promise.resolve().then(()=>{this.pendingNotify=!1;try{this.onChange(this.snapshot())}catch(e){console.warn("[render-layers] diagnostics",e)}}))}snapshot(){return this.sorted().map(e=>({id:e.id,label:e.definition.label||e.id,enabled:e.enabled,state:e.disposed?"disposed":e.enabled?this.running?"running":"paused":"disabled",nodes:e.root.children.length,error:e.error||""}))}sorted(){return[...this.entries.values()].sort((e,t)=>+(e.depth==="isolated")-+(t.depth==="isolated")||e.order-t.order||e.sequence-t.sequence)}register(e){let{id:t,order:n=0,space:r="world",depth:s="shared"}=e;if(this.disposed)throw new Error("Render layer registry is disposed");if(typeof t!="string"||!t||this.entries.has(t))throw new Error(`Duplicate/invalid render module: ${t}`);if(!Number.isFinite(n)||!["world","view"].includes(r)||!["shared","isolated"].includes(s)||r==="view"&&s!=="isolated")throw new Error(`Invalid render policy: ${t}`);let a=new rr,o=new xt;o.name=`layer:${t}`,a.add(o);let l={id:t,definition:e,order:n,space:r,depth:s,scene:a,root:o,owned:new Map,enabled:e.enabled!==!1,generation:0,disposed:!1,clearing:!1,sequence:this.sequence++,camera:r==="world"?this.camera:new St(60,this.size.width/this.size.height,.01,Qh),lastNow:null},c=(u,d)=>{u.removeFromParent();try{d?d():Tn(u)}catch(g){this.report(l,"release",g)}},h=()=>this.running,f={root:o,get active(){return!l.disposed&&!l.clearing&&l.enabled&&h()},get enabled(){return l.enabled&&!l.disposed},capture:()=>{let u=l.generation;return()=>f.active&&u===l.generation},mount:(u,{current:d=f.capture(),dispose:g}={})=>{if(this.nodeOwners.has(u))throw new Error(`Node already owned by ${this.nodeOwners.get(u)}`);if(!f.active||!d())return c(u,g),!1;if(l.owned.has(u))throw new Error(`Node already owned by ${t}`);return this.nodeOwners.set(u,t),l.owned.set(u,g),o.add(u),this.notify(),!0},remove:u=>{if(!l.owned.has(u))return!1;let d=l.owned.get(u);return l.owned.delete(u),this.nodeOwners.delete(u),c(u,d),this.notify(),!0},clear:(u="clear")=>{if(!(l.disposed||l.clearing)){l.clearing=!0,l.generation++,l.lastNow=null,this.call(l,"onReset",u);for(let d of[...l.owned.keys()])f.remove(d);for(let d of[...o.children])c(d);l.clearing=!1,this.notify()}},setEnabled:u=>{l.disposed||l.enabled===!!u||(u?(l.enabled=!0,l.error="",this.running&&this.call(l,"onResume")):(l.enabled=!1,l.generation++,l.lastNow=null,this.running&&this.call(l,"onPause"),f.clear("disabled")),this.notify())},dispose:()=>{var u;l.disposed||(l.enabled=!1,this.running&&this.call(l,"onPause"),f.clear("dispose"),l.disposed=!0,this.call(l,"onDispose"),(u=l.lighting)==null||u.dispose(),Tn(a),this.entries.delete(t),this.notify())}};return l.handle=f,this.entries.set(t,l),this.call(l,"onResize",this.size),this.running&&l.enabled&&this.call(l,"onResume"),this.notify(),f}dispatch(e,t,n){let r=this.entries.get(e),s=r==null?void 0:r.definition.actions;if(!(r!=null&&r.handle.active)||!s||!Object.prototype.hasOwnProperty.call(s,t))return!1;try{return s[t](n),!0}catch(a){return this.report(r,`action:${t}`,a),this.notify(),!1}}start(){if(!(this.running||this.disposed)){this.running=!0;for(let e of this.entries.values())e.lastNow=null,e.enabled&&this.call(e,"onResume");this.notify()}}pause(){if(this.running){this.running=!1;for(let e of this.entries.values())e.generation++,e.lastNow=null,e.enabled&&this.call(e,"onPause");this.notify()}}clear(e="session"){for(let t of[...this.entries.values()])t.handle.clear(e)}resize(e,t){this.size={width:e,height:t};for(let n of this.entries.values())n.space==="view"&&(n.camera.aspect=e/t,n.camera.updateProjectionMatrix()),this.call(n,"onResize",this.size)}layerCamera(e){if(e.space==="view"){let t=this.camera.projectionMatrix;t.elements.every(Number.isFinite)&&Math.abs(t.determinant())>1e-12&&(e.camera.projectionMatrix.copy(t),e.camera.projectionMatrixInverse.copy(t).invert()),e.camera.near=this.camera.near,e.camera.far=this.camera.far,e.camera.updateMatrixWorld(!0)}return e.camera}update(e,t){if(this.running)for(let n of this.sorted()){if(!n.handle.active||n.space==="world"&&!t)continue;let r=n.lastNow==null?0:Math.max(0,(e-n.lastNow)/1e3);n.lastNow=e,this.call(n,"onFrame",{dt:r,now:e,camera:this.layerCamera(n),tracking:t})===!1&&n.handle.setEnabled(!1)}}farPlane(){let e=Qh;for(let t of this.entries.values())t.enabled&&t.space==="world"&&(e=Math.max(e,Da(this.camera,t.root,Qh)));return e}render(e){if(!this.running)return;let t=this.renderer.autoClear;this.renderer.autoClear=!1;try{for(let n of this.sorted())if(!(!n.handle.active||!n.root.children.length||n.space==="world"&&!e))try{n.depth==="isolated"&&this.renderer.clearDepth();let r=this.layerCamera(n);n.definition.lit===!1?this.renderer.render(n.scene,r):(n.lighting||(n.lighting=this.createLighting(this.renderer,n.scene)),this.drawContent(this.renderer,n.scene,r,n.root,n.lighting));let s=this.getRenderError();if(s)throw s}catch(r){this.getRenderError(),this.report(n,"render",r),n.handle.setEnabled(!1)}}finally{this.renderer.autoClear=t}}dispose(){if(!this.disposed){this.pause();for(let e of[...this.entries.values()])e.handle.dispose();this.disposed=!0}}};fe();var ys=class{constructor(e,t,n){this.canvas=e,this.onFrame=t,this.onState=n,this.mode="simulated"}start(){this.stop();let e=null,t=()=>{if(this.tick!==t)return;this.raf=null;let n=Date.now();try{(e===null||n-e>=1e3/30)&&(e=n,this.onFrame(n)),this.tick===t&&(this.raf=this.canvas.requestAnimationFrame(t))}catch(r){this.stop(),this.onState("error",r.message||String(r))}};this.tick=t,this.onState("running"),t()}stop(){this.tick=null,this.raf!=null&&this.canvas.cancelAnimationFrame(this.raf),this.raf=null}};function Mc(i,e=1.5){let t;function n(r){let s=new Bt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{toWorld:{value:new Fe},eye:{value:new I},eyeHeight:{value:e}},vertexShader:"varying vec2 ndc; void main() { ndc = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`
        uniform mat4 toWorld;
        uniform vec3 eye;
        uniform float eyeHeight;
        varying vec2 ndc;
        void main() {
          vec4 far = toWorld * vec4(ndc, 1.0, 1.0);
          vec3 ray = normalize(far.xyz / far.w - eye);
          float down = max(-ray.y, 0.0001);
          vec2 ground = eye.xz + ray.xz * eyeHeight / down;
          vec2 cell = abs(fract(ground + 0.5) - 0.5) / max(fwidth(ground), vec2(0.0001));
          float line = (1.0 - smoothstep(0.0, 1.2, min(cell.x, cell.y))) * smoothstep(0.03, 0.2, down);
          vec3 horizon = vec3(0.86, 0.90, 0.90);
          vec3 sky = mix(horizon, vec3(0.57, 0.68, 0.74), smoothstep(0.0, 0.6, ray.y));
          vec3 floorColor = mix(vec3(0.52, 0.58, 0.59), vec3(0.32, 0.40, 0.40), smoothstep(0.0, 0.7, down));
          vec3 display = ray.y < 0.0 ? mix(floorColor, horizon, 0.3 * line) : sky;
          gl_FragColor = vec4(sRGBTransferEOTF(vec4(display, 1.0)).rgb, 1.0);
          #include <colorspace_fragment>
        }`}),a=new ht(new en(2,2),s);return a.name="simulated-backdrop",a.frustumCulled=!1,a.renderOrder=-1e9,a.raycast=()=>{},a.onBeforeRender=(o,l,c)=>{s.colorWrite=r.getRenderTarget()!==null,s.uniforms.toWorld.value.multiplyMatrices(c.matrixWorld,c.projectionMatrixInverse),s.uniforms.eye.value.setFromMatrixPosition(c.matrixWorld)},a}return{draw(r,s,...a){t!=null||(t=n(r)),s.add(t);try{i(r,s,...a)}finally{t.removeFromParent()}},dispose(){t==null||t.geometry.dispose(),t==null||t.material.dispose(),t=null}}}fe();function bc(i){if(!i)throw new Error('Canvas.getContext("webgl2") \u8FD4\u56DE\u7A7A\u503C\uFF1B\u672C\u8BBE\u5907\u4E0D\u80FD\u8FD0\u884C\u672C\u5B9E\u9A8C\u7684\u65B0\u7248\u6E32\u67D3\u5668');let t=["createVertexArray","bindVertexArray","texStorage2D","drawBuffers","bindBufferBase","fenceSync"].filter(r=>typeof i[r]!="function"),n=String(i.getParameter(i.VERSION));if(!/WebGL\s*2/i.test(n)||t.length)throw new Error(`\u4E0D\u662F\u5B8C\u6574 WebGL 2\uFF1A${n}\uFF1B\u7F3A\u5C11 ${t.join(", ")||"\u7248\u672C\u6807\u8BC6"}`);return{version:n,shadingLanguage:String(i.getParameter(i.SHADING_LANGUAGE_VERSION)),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE)}}function Sc(i,e,t,n){let r=new Map;return{get width(){return i.width},set width(s){i.width=s},get height(){return i.height},set height(s){i.height=s},clientWidth:t,clientHeight:n,style:{},getContext:s=>s==="webgl2"?e:null,addEventListener(s,a){r.has(s)||r.set(s,new Set),r.get(s).add(a)},removeEventListener(s,a){var o;(o=r.get(s))==null||o.delete(a)},dispatch(s,a){let o={type:s,detail:a,preventDefault(){}};for(let l of r.get(s)||[])l(o)}}}function Ba(i){if(i)try{i.dispose()}catch(e){if(!(e instanceof TypeError&&/cancelAnimationFrame/.test(e.message)))throw e}}var Tc=class{constructor(e,{width:t,height:n,onReady:r,onTick:s,onState:a,onCameraFrame:o,requireTracking:l,onLayersChange:c,onLayerError:h,debugTimings:f=!1,simulatedCamera:u=!1,planeHitTest:d=!1,camera:g={},platform:x={}}){var M,b,A,E;let{probe:m=bc,createRenderer:p=P=>new os(P),createBackground:y=_c}=x;this.canvas=e,this.cameraName=g.name||"AR",this.onReady=r,this.onTick=s,this.onState=a,this.onCameraFrame=o,this.requireTracking=l,this.debugTimings=f,this.simulatedCamera=u;try{let P=this.gl=e.getContext("webgl2",{alpha:u,antialias:!1}),_=m(P);f&&console.log("[ThreeAR][webgl2]",_),this.facade=Sc(e,P,t,n),this.renderer=p({canvas:this.facade,context:P,alpha:u,antialias:!1}),this.renderer.autoClear=!1,this.renderer.setClearColor(1318955,u?0:1),this.renderer.debug.onShaderError=(k,R)=>{this.shaderError=k.getProgramInfoLog(R)||"Three shader \u7F16\u8BD1\u5931\u8D25"},this.camera=new St(60,1,.01,300),u&&(this.backdrop=Mc(ps)),this.layers=new vs({renderer:this.renderer,camera:this.camera,drawContent:(M=this.backdrop)==null?void 0:M.draw,onChange:c,onError:h,getRenderError:()=>{let k=this.shaderError;return this.shaderError=null,k?new Error(k):null}}),this.renderer.info.autoReset=!1,u||(this.background=y(P)),this.renderer.resetState(),this.resize(t,n);let T=(k,R)=>{k==="error"&&(this.ready=!1,this.layers.pause()),this.onState(k,R)};this.session=u?new ys(e,k=>{this.renderer.info.reset(),this.renderer.clear(),this.updateTracking(!0),this.renderTrackedContent(k)},T):new xs({...g,gl:P,maxFps:30,mode:"slam",planeHitTest:d,size:()=>({width:e.width,height:e.height}),onFrame:(k,R)=>this.frame(k,R),onState:T})}catch(P){throw(b=this.layers)==null||b.dispose(),(A=this.background)==null||A.dispose(),(E=this.backdrop)==null||E.dispose(),Ba(this.renderer),P}}resize(e,t){var n;e=Math.max(16,e),t=Math.max(16,t),this.renderer.setSize(e,t,!1),(n=this.layers)==null||n.resize(e,t),(!this.session||this.simulatedCamera)&&(this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}start(){this.stop(),this.layers.clear("session"),this.layers.start(),this.ready=!1,this.tracking=null,this.shaderError=null,this.frames=0,this.reportAt=null,this.startedAt=Date.now(),this.lastFrameAt=null,this.validFrameAt=null,this.cameraFrameAt=null,this.trackingWaitAt=null,this.session.start()}stop(){var e;this.ready=!1,(e=this.layers)==null||e.pause(),this.session.stop()}updateTracking(e){this.tracking!==e&&(this.tracking=e,this.onState(e?this.ready?"trackingrestored":"trackingready":"tracking",e?"\u7A7A\u95F4\u8FFD\u8E2A\u5DF2\u5C31\u7EEA":"\u8BF7\u7F13\u6162\u5DE6\u53F3\u79FB\u52A8\u624B\u673A\uFF0C\u5EFA\u7ACB\u7A7A\u95F4\u5B9A\u4F4D\u2026"))}frame(e,{now:t,acquireMs:n}){var c,h,f,u;let r=Date.now();if(!e){if(this.updateTracking(!1),r-(this.cameraFrameAt||this.startedAt)>1e4)throw new Error("\u672A\u53D6\u5F97\u76F8\u673A\u5E27\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u517C\u5BB9\u6027\u548C\u6743\u9650");return}(h=(c=this.renderer.info)==null?void 0:c.reset)==null||h.call(c);let s=this.session.isTracking()&&Oa(this.camera,e.camera,.01,this.camera.far),a=Date.now()-r,o=Date.now();if(!this.background.draw(e,this.renderer,this.canvas.width,this.canvas.height)){if(this.updateTracking(!1),r-(this.cameraFrameAt||this.startedAt)>1e4)throw new Error(`\u65E0\u6CD5\u83B7\u53D6\u76F8\u673A\u7EB9\u7406\uFF0C\u8BF7\u68C0\u67E5 ${this.cameraName}/WebGL2 \u517C\u5BB9\u6027`);return}this.cameraFrameAt=r;let l=Date.now()-o;if((f=this.onCameraFrame)==null||f.call(this,e),this.updateTracking(s),!s){if(this.layers.update(t,!1),this.layers.render(!1),((u=this.requireTracking)==null?void 0:u.call(this))===!1?this.trackingWaitAt=null:this.trackingWaitAt==null&&(this.trackingWaitAt=r),this.trackingWaitAt!=null&&r-this.trackingWaitAt>3e4)throw new Error("\u7A7A\u95F4\u5B9A\u4F4D\u8D85\u8FC7 30 \u79D2\uFF0C\u8BF7\u5728\u5149\u7EBF\u5145\u8DB3\u3001\u6709\u7EB9\u7406\u7684\u73AF\u5883\u4E2D\u91CD\u8BD5");return}this.renderTrackedContent(t,e.camera,this.debugTimings&&{start:r,acquireMs:n,matrixMs:a,backgroundMs:l})}renderTrackedContent(e,t,n){this.validFrameAt=Date.now(),this.trackingWaitAt=null,this.ready||(this.ready=!0,this.onReady());let r=this.lastFrameAt==null?0:Math.max(0,(e-this.lastFrameAt)/1e3);this.lastFrameAt=e;let s=Date.now();this.onTick(r),this.layers.update(e,!0);let a=this.layers.farPlane();a!==this.camera.far&&(t?Oa(this.camera,t,.01,a):(this.camera.far=a,this.camera.updateProjectionMatrix()));let o=Date.now()-s,l=Date.now();if(this.layers.render(!0),this.shaderError)throw new Error(this.shaderError);if(this.frames=(this.frames||0)+1,this.reportAt||(this.reportAt=e),n&&e-this.reportAt>=2e3){let{start:c,acquireMs:h,matrixMs:f,backgroundMs:u}=n;console.log("[ThreeAR][timings]",JSON.stringify({fps:+(this.frames*1e3/(e-this.reportAt)).toFixed(1),acquireMs:h,matrixMs:f,backgroundSubmitMs:u,businessMs:o,threeSubmitMs:Date.now()-l,frameWorkMs:Date.now()-c+h,drawCalls:this.renderer.info.render.calls,geometries:this.renderer.info.memory.geometries,textures:this.renderer.info.memory.textures,note:"JS/API submission time; GPU completion not measured"})),this.frames=0,this.reportAt=e}}dispose(){var e,t;this.disposed=!0,this.stop(),this.layers.dispose(),(e=this.background)==null||e.dispose(),(t=this.backdrop)==null||t.dispose(),Ba(this.renderer)}};fe();var wc=class{constructor(e,{cameraName:t="AR"}={}){this.gl=e,this.cameraName=t,this.asyncRead=typeof e.getBufferSubData=="function"&&typeof e.clientWaitSync=="function"}allocate(e,t){if(this.width===e&&this.height===t)return;this.dispose();let n=this.gl;if(this.width=e,this.height=t,this.target=n.createFramebuffer(),this.color=n.createRenderbuffer(),!this.target||!this.color)throw new Error("\u65E0\u6CD5\u5206\u914D VPS \u91C7\u6837\u753B\u5E03");if(n.bindRenderbuffer(n.RENDERBUFFER,this.color),n.renderbufferStorage(n.RENDERBUFFER,n.RGBA8,e,t),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,this.target),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,this.color),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("VPS \u76F8\u673A\u91C7\u6837\u753B\u5E03\u4E0D\u5B8C\u6574")}begin(e,t){let n=this.gl,r=Math.min(1,640/Math.max(e,t)),s=Math.round(e*r),a=Math.round(t*r);try{if(this.allocate(s,a),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,this.target),n.blitFramebuffer(0,0,e,t,0,a,s,0,n.COLOR_BUFFER_BIT,n.LINEAR),n.bindFramebuffer(n.READ_FRAMEBUFFER,this.target),this.asyncRead)try{if(this.pack)n.bindBuffer(n.PIXEL_PACK_BUFFER,this.pack);else{if(this.pack=n.createBuffer(),!this.pack)throw new Error("GPU readback buffer unavailable");n.bindBuffer(n.PIXEL_PACK_BUFFER,this.pack),n.bufferData(n.PIXEL_PACK_BUFFER,s*a*4,n.STREAM_READ)}if(n.readPixels(0,0,s,a,n.RGBA,n.UNSIGNED_BYTE,0),this.fence=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),!this.fence)throw new Error("GPU fence unavailable");return n.flush(),this.submittedAt=Date.now(),null}catch(o){this.asyncRead=!1,this.cancel(),n.bindBuffer(n.PIXEL_PACK_BUFFER,null)}return this.readNow()}finally{n.bindBuffer(n.PIXEL_PACK_BUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null)}}readNow(){let e=this.gl,t=new Uint8Array(this.width*this.height*4);e.bindFramebuffer(e.READ_FRAMEBUFFER,this.target);try{if(e.readPixels(0,0,this.width,this.height,e.RGBA,e.UNSIGNED_BYTE,t),!t[3])throw new Error(`\u8BBE\u5907\u65E0\u6CD5\u8BFB\u53D6 ${this.cameraName} \u76F8\u673A\u753B\u9762`);return t.buffer}finally{e.bindFramebuffer(e.READ_FRAMEBUFFER,null)}}poll(){let e=this.gl;try{let t=e.clientWaitSync(this.fence,0,0);if(t===e.TIMEOUT_EXPIRED&&Date.now()-this.submittedAt<500)return null;if(t!==e.CONDITION_SATISFIED&&t!==e.ALREADY_SIGNALED)throw new Error("GPU readback unavailable");let n=new Uint8Array(this.width*this.height*4);if(e.bindBuffer(e.PIXEL_PACK_BUFFER,this.pack),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,n),!n[3])throw new Error("GPU readback returned no pixels");return this.cancel(),n.buffer}catch(t){return this.asyncRead=!1,this.cancel(),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),this.readNow()}finally{e.bindBuffer(e.PIXEL_PACK_BUFFER,null)}}cancel(){this.fence&&this.gl.deleteSync(this.fence),this.fence=null}dispose(){this.cancel();let e=this.gl;this.pack&&e.deleteBuffer(this.pack),this.color&&e.deleteRenderbuffer(this.color),this.target&&e.deleteFramebuffer(this.target),this.pack=this.color=this.target=null,this.width=this.height=0}};function ZM(i){return new Ve().decode(i)}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
