"use strict";var Bp=Object.create;var Ea=Object.defineProperty;var zp=Object.getOwnPropertyDescriptor;var Vp=Object.getOwnPropertyNames;var kp=Object.getPrototypeOf,Hp=Object.prototype.hasOwnProperty;var Gp=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Nh=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},rc=(i,e)=>{for(var t in e)Ea(i,t,{get:e[t],enumerable:!0})},Uh=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Vp(e))!Hp.call(i,r)&&r!==t&&Ea(i,r,{get:()=>e[r],enumerable:!(n=zp(e,r))||n.enumerable});return i};var Wp=(i,e,t)=>(t=i!=null?Bp(kp(i)):{},Uh(e||!i||!i.__esModule?Ea(t,"default",{value:i,enumerable:!0}):t,i)),Xp=i=>Uh(Ea({},"__esModule",{value:!0}),i);var Xh=Nh((hs,us)=>{"use strict";Se();Object.defineProperty(hs,"__esModule",{value:!0});var kh=new WeakMap,sc=new WeakMap;function dt(i){let e=kh.get(i);return console.assert(e!=null,"'this' is expected an Event object, but got",i),e}function Fh(i){if(i.passiveListener!=null){typeof console!="undefined"&&typeof console.error=="function"&&console.error("Unable to preventDefault inside passive event listener invocation.",i.passiveListener);return}i.event.cancelable&&(i.canceled=!0,typeof i.event.preventDefault=="function"&&i.event.preventDefault())}function hr(i,e){kh.set(this,{eventTarget:i,event:e,eventPhase:2,currentTarget:i,canceled:!1,stopped:!1,immediateStopped:!1,passiveListener:null,timeStamp:e.timeStamp||Date.now()}),Object.defineProperty(this,"isTrusted",{value:!1,enumerable:!0});let t=Object.keys(e);for(let n=0;n<t.length;++n){let r=t[n];r in this||Object.defineProperty(this,r,Hh(r))}}hr.prototype={get type(){return dt(this).event.type},get target(){return dt(this).eventTarget},get currentTarget(){return dt(this).currentTarget},composedPath(){let i=dt(this).currentTarget;return i==null?[]:[i]},get NONE(){return 0},get CAPTURING_PHASE(){return 1},get AT_TARGET(){return 2},get BUBBLING_PHASE(){return 3},get eventPhase(){return dt(this).eventPhase},stopPropagation(){let i=dt(this);i.stopped=!0,typeof i.event.stopPropagation=="function"&&i.event.stopPropagation()},stopImmediatePropagation(){let i=dt(this);i.stopped=!0,i.immediateStopped=!0,typeof i.event.stopImmediatePropagation=="function"&&i.event.stopImmediatePropagation()},get bubbles(){return!!dt(this).event.bubbles},get cancelable(){return!!dt(this).event.cancelable},preventDefault(){Fh(dt(this))},get defaultPrevented(){return dt(this).canceled},get composed(){return!!dt(this).event.composed},get timeStamp(){return dt(this).timeStamp},get srcElement(){return dt(this).eventTarget},get cancelBubble(){return dt(this).stopped},set cancelBubble(i){if(!i)return;let e=dt(this);e.stopped=!0,typeof e.event.cancelBubble=="boolean"&&(e.event.cancelBubble=!0)},get returnValue(){return!dt(this).canceled},set returnValue(i){i||Fh(dt(this))},initEvent(){}};Object.defineProperty(hr.prototype,"constructor",{value:hr,configurable:!0,writable:!0});typeof window!="undefined"&&typeof window.Event!="undefined"&&(Object.setPrototypeOf(hr.prototype,window.Event.prototype),sc.set(window.Event.prototype,hr));function Hh(i){return{get(){return dt(this).event[i]},set(e){dt(this).event[i]=e},configurable:!0,enumerable:!0}}function qp(i){return{value(){let e=dt(this).event;return e[i].apply(e,arguments)},configurable:!0,enumerable:!0}}function Zp(i,e){let t=Object.keys(e);if(t.length===0)return i;function n(r,s){i.call(this,r,s)}n.prototype=Object.create(i.prototype,{constructor:{value:n,configurable:!0,writable:!0}});for(let r=0;r<t.length;++r){let s=t[r];if(!(s in i.prototype)){let o=typeof Object.getOwnPropertyDescriptor(e,s).value=="function";Object.defineProperty(n.prototype,s,o?qp(s):Hh(s))}}return n}function Gh(i){if(i==null||i===Object.prototype)return hr;let e=sc.get(i);return e==null&&(e=Zp(Gh(Object.getPrototypeOf(i)),i),sc.set(i,e)),e}function Yp(i,e){let t=Gh(Object.getPrototypeOf(e));return new t(i,e)}function jp(i){return dt(i).immediateStopped}function Kp(i,e){dt(i).eventPhase=e}function Jp(i,e){dt(i).currentTarget=e}function Oh(i,e){dt(i).passiveListener=e}var Wh=new WeakMap,Bh=1,zh=2,Ra=3;function Ca(i){return i!==null&&typeof i=="object"}function cs(i){let e=Wh.get(i);if(e==null)throw new TypeError("'this' is expected an EventTarget object, but got another value.");return e}function Qp(i){return{get(){let t=cs(this).get(i);for(;t!=null;){if(t.listenerType===Ra)return t.listener;t=t.next}return null},set(e){typeof e!="function"&&!Ca(e)&&(e=null);let t=cs(this),n=null,r=t.get(i);for(;r!=null;)r.listenerType===Ra?n!==null?n.next=r.next:r.next!==null?t.set(i,r.next):t.delete(i):n=r,r=r.next;if(e!==null){let s={listener:e,listenerType:Ra,passive:!1,once:!1,next:null};n===null?t.set(i,s):n.next=s}},configurable:!0,enumerable:!0}}function ac(i,e){Object.defineProperty(i,`on${e}`,Qp(e))}function Vh(i){function e(){_n.call(this)}e.prototype=Object.create(_n.prototype,{constructor:{value:e,configurable:!0,writable:!0}});for(let t=0;t<i.length;++t)ac(e.prototype,i[t]);return e}function _n(){if(this instanceof _n){Wh.set(this,new Map);return}if(arguments.length===1&&Array.isArray(arguments[0]))return Vh(arguments[0]);if(arguments.length>0){let i=new Array(arguments.length);for(let e=0;e<arguments.length;++e)i[e]=arguments[e];return Vh(i)}throw new TypeError("Cannot call a class as a function")}_n.prototype={addEventListener(i,e,t){if(e==null)return;if(typeof e!="function"&&!Ca(e))throw new TypeError("'listener' should be a function or an object.");let n=cs(this),r=Ca(t),a=(r?!!t.capture:!!t)?Bh:zh,o={listener:e,listenerType:a,passive:r&&!!t.passive,once:r&&!!t.once,next:null},l=n.get(i);if(l===void 0){n.set(i,o);return}let c=null;for(;l!=null;){if(l.listener===e&&l.listenerType===a)return;c=l,l=l.next}c.next=o},removeEventListener(i,e,t){if(e==null)return;let n=cs(this),s=(Ca(t)?!!t.capture:!!t)?Bh:zh,a=null,o=n.get(i);for(;o!=null;){if(o.listener===e&&o.listenerType===s){a!==null?a.next=o.next:o.next!==null?n.set(i,o.next):n.delete(i);return}a=o,o=o.next}},dispatchEvent(i){if(i==null||typeof i.type!="string")throw new TypeError('"event.type" should be a string.');let e=cs(this),t=i.type,n=e.get(t);if(n==null)return!0;let r=Yp(this,i),s=null;for(;n!=null;){if(n.once?s!==null?s.next=n.next:n.next!==null?e.set(t,n.next):e.delete(t):s=n,Oh(r,n.passive?n.listener:null),typeof n.listener=="function")try{n.listener.call(this,r)}catch(a){typeof console!="undefined"&&typeof console.error=="function"&&console.error(a)}else n.listenerType!==Ra&&typeof n.listener.handleEvent=="function"&&n.listener.handleEvent(r);if(jp(r))break;n=n.next}return Oh(r,null),Kp(r,0),Jp(r,null),!r.defaultPrevented}};Object.defineProperty(_n.prototype,"constructor",{value:_n,configurable:!0,writable:!0});typeof window!="undefined"&&typeof window.EventTarget!="undefined"&&Object.setPrototypeOf(_n.prototype,window.EventTarget.prototype);hs.defineEventAttribute=ac;hs.EventTarget=_n;hs.default=_n;us.exports=_n;us.exports.EventTarget=us.exports.default=_n;us.exports.defineEventAttribute=ac});var Yh=Nh((ds,fs)=>{"use strict";Se();Object.defineProperty(ds,"__esModule",{value:!0});var oc=Xh(),di=class extends oc.EventTarget{constructor(){throw super(),new TypeError("AbortSignal cannot be constructed directly")}get aborted(){let e=Pa.get(this);if(typeof e!="boolean")throw new TypeError(`Expected 'this' to be an 'AbortSignal' object, but got ${this===null?"null":typeof this}`);return e}};oc.defineEventAttribute(di.prototype,"abort");function $p(){let i=Object.create(di.prototype);return oc.EventTarget.call(i),Pa.set(i,!1),i}function em(i){Pa.get(i)===!1&&(Pa.set(i,!0),i.dispatchEvent({type:"abort"}))}var Pa=new WeakMap;Object.defineProperties(di.prototype,{aborted:{enumerable:!0}});typeof Symbol=="function"&&typeof Symbol.toStringTag=="symbol"&&Object.defineProperty(di.prototype,Symbol.toStringTag,{configurable:!0,value:"AbortSignal"});var pi=class{constructor(){Zh.set(this,$p())}get signal(){return qh(this)}abort(){em(qh(this))}},Zh=new WeakMap;function qh(i){let e=Zh.get(i);if(e==null)throw new TypeError(`Expected 'this' to be an 'AbortController' object, but got ${i===null?"null":typeof i}`);return e}Object.defineProperties(pi.prototype,{signal:{enumerable:!0},abort:{enumerable:!0}});typeof Symbol=="function"&&typeof Symbol.toStringTag=="symbol"&&Object.defineProperty(pi.prototype,Symbol.toStringTag,{configurable:!0,value:"AbortController"});ds.AbortController=pi;ds.AbortSignal=di;ds.default=pi;fs.exports=pi;fs.exports.AbortController=fs.exports.default=pi;fs.exports.AbortSignal=di});var jh,lc,Ze,Ye,Se=Gp(()=>{"use strict";jh=Wp(Yh(),1),lc=class{constructor(e="utf-8"){if(!/^utf-?8$/i.test(e))throw new Error("Lab decoder only supports UTF-8")}decode(e=new Uint8Array){let t=ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e),n="";for(let r=0;r<t.length;r++)n+="%"+t[r].toString(16).padStart(2,"0");return decodeURIComponent(n).replace(/^\uFEFF/,"")}},Ze=typeof globalThis.TextDecoder=="function"?globalThis.TextDecoder:lc,Ye=typeof globalThis.AbortController=="function"?globalThis.AbortController:jh.AbortController});var Z_={};rc(Z_,{AR:()=>tc,AmbientLight:()=>er,AnimationClip:()=>ri,AnimationMixer:()=>aa,Box3:()=>Lt,BoxGeometry:()=>Ei,CircleGeometry:()=>ks,ClampToEdgeWrapping:()=>Kt,Color:()=>Ie,DEFAULT_SCENE_LIGHTING:()=>ts,DataTexture:()=>dn,DirectionalLight:()=>si,DoubleSide:()=>tn,DynamicDrawUsage:()=>xu,GLTFLoader:()=>Hl,Group:()=>It,InstancedMesh:()=>Ki,LinearFilter:()=>it,LinearMipmapLinearFilter:()=>jt,LinearMipmapNearestFilter:()=>Pi,Matrix4:()=>Pe,Mesh:()=>_t,MeshBasicMaterial:()=>on,MeshStandardMaterial:()=>ti,MirroredRepeatWrapping:()=>Si,NearestFilter:()=>mt,NearestMipmapLinearFilter:()=>oi,NearestMipmapNearestFilter:()=>qr,Object3D:()=>gt,PerspectiveCamera:()=>xt,PlaneGeometry:()=>Rn,Quaternion:()=>At,QuaternionKeyframeTrack:()=>pn,REVISION:()=>Go,RGBAFormat:()=>Nt,Raycaster:()=>oa,RepeatWrapping:()=>Un,RingGeometry:()=>Ks,SRGBColorSpace:()=>pt,Scene:()=>ji,ScenePlayer:()=>Yl,ShaderMaterial:()=>Dt,Shape:()=>Hr,ShapeGeometry:()=>Js,Texture:()=>wt,UnsignedByteType:()=>Xt,Vector2:()=>he,Vector3:()=>P,VectorKeyframeTrack:()=>mn,WebGLRenderer:()=>Qr,cloneSkinned:()=>kl,createSceneLighting:()=>ql,createTextTexture:()=>_h,decodeUTF8:()=>q_,lightingIssues:()=>gh,renderSceneContent:()=>rs});module.exports=Xp(Z_);Se();Se();Se();var Go="183";var Vf=0,Jc=1,kf=2;var la=1,Hf=2,Xr=3,wn=0,Yt=1,tn=2,kn=0,Wi=1,Qc=2,$c=3,eu=4,Gf=5;var bi=100,Wf=101,Xf=102,qf=103,Zf=104,Yf=200,jf=201,Kf=202,Jf=203,oo=204,lo=205,Qf=206,$f=207,ed=208,td=209,nd=210,id=211,rd=212,sd=213,ad=214,co=0,uo=1,ho=2,Xi=3,fo=4,po=5,mo=6,go=7,tu=0,od=1,ld=2,cn=0,nu=1,iu=2,ru=3,su=4,au=5,ou=6,lu=7,Bc="attached",cd="detached",cu=300,Ci=301,tr=302,Wo=303,Xo=304,nr=306,Un=1e3,Kt=1001,Si=1002,mt=1003,qr=1004;var oi=1005;var it=1006,Pi=1007;var jt=1008;var Xt=1009,uu=1010,hu=1011,Zr=1012,qo=1013,Cn=1014,un=1015,gn=1016,Zo=1017,Yo=1018,Yr=1020,fu=35902,du=35899,pu=1021,ca=1022,Nt=1023,Fn=1026,Ii=1027,jo=1028,Ko=1029,ir=1030,Jo=1031;var Qo=1033,ua=33776,ha=33777,fa=33778,da=33779,$o=35840,el=35841,tl=35842,nl=35843,il=36196,rl=37492,sl=37496,al=37488,ol=37489,ll=37490,cl=37491,ul=37808,hl=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,xl=37815,vl=37816,yl=37817,_l=37818,Ml=37819,bl=37820,Sl=37821,Tl=36492,Al=36494,wl=36495,El=36283,Rl=36284,Cl=36285,Pl=36286,Il=2200,ud=2201,hd=2202,qi=2300,Zi=2301,ao=2302,zc=2303,Hi=2400,Gi=2401,ws=2402,Ll=2500,fd=2501,mu=0,pa=1,jr=2,dd=3200;var gu=0,pd=1,li="",pt="srgb",kt="srgb-linear",Es="linear",$e="srgb";var ki=7680;var Vc=519,md=512,gd=513,xd=514,Dl=515,vd=516,yd=517,Nl=518,_d=519,xo=35044,xu=35048;var vu="300 es",An=2e3,Rr=2001;function tm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Md(){let i=Cr("canvas");return i.style.display="block",i}var Kh={},Pr=null;function Rs(...i){let e="THREE."+i.shift();Pr?Pr("log",e,...i):console.log(e,...i)}function bd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Te(...i){i=bd(i);let e="THREE."+i.shift();if(Pr)Pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ce(...i){i=bd(i);let e="THREE."+i.shift();if(Pr)Pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Cs(...i){let e=i.join(" ");e in Kh||(Kh[e]=!0,Te(...i))}function Sd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Td={[co]:uo,[ho]:mo,[fo]:go,[Xi]:po,[uo]:co,[mo]:ho,[go]:fo,[po]:Xi},On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,bs=Math.PI/180,Yi=180/Math.PI;function fn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function ze(i,e,t){return Math.max(e,Math.min(t,i))}function yu(i,e){return(i%e+e)%e}function im(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function rm(i,e,t){return i!==e?(t-i)/(e-i):0}function Ss(i,e,t){return(1-t)*i+t*e}function sm(i,e,t,n){return Ss(i,e,1-Math.exp(-t*n))}function am(i,e=1){return e-Math.abs(yu(i,e*2)-e)}function om(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function lm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function cm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function um(i,e){return i+Math.random()*(e-i)}function hm(i){return i*(.5-Math.random())}function fm(i){i!==void 0&&(Jh=i);let e=Jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dm(i){return i*bs}function pm(i){return i*Yi}function mm(i){return(i&i-1)===0&&i!==0}function gm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vm(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),f=a((e-n)/2),d=s((n-e)/2),p=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*u,o*c);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _u={DEG2RAD:bs,RAD2DEG:Yi,generateUUID:fn,clamp:ze,euclideanModulo:yu,mapLinear:im,inverseLerp:rm,lerp:Ss,damp:sm,pingpong:am,smoothstep:om,smootherstep:lm,randInt:cm,randFloat:um,randFloatSpread:hm,seededRandom:fm,degToRad:dm,radToDeg:pm,isPowerOfTwo:mm,ceilPowerOfTwo:gm,floorPowerOfTwo:xm,setQuaternionFromProperEuler:vm,normalize:nt,denormalize:Tn},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[a+0],d=s[a+1],p=s[a+2],v=s[a+3];if(h!==v||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*v;g<0&&(f=-f,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,o=Math.sin(o*_)/b,l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+v*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-o*d,e[t+2]=c*p+u*d+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),f=l(n/2),d=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new P,Qh=new At,Be=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=r[0],g=r[3],m=r[6],_=r[1],b=r[4],S=r[7],R=r[2],w=r[5],C=r[8];return s[0]=a*v+o*_+l*R,s[3]=a*g+o*b+l*w,s[6]=a*m+o*S+l*C,s[1]=c*v+u*_+h*R,s[4]=c*g+u*b+h*w,s[7]=c*m+u*S+h*C,s[2]=f*v+d*_+p*R,s[5]=f*g+d*b+p*w,s[8]=f*m+d*S+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,p=t*h+n*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(r*c-u*n)*v,e[2]=(o*n-r*a)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(uc.makeScale(e,t)),this}rotate(e){return this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uc=new Be,$h=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ym(){let i={enabled:!0,workingColorSpace:kt,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===$e&&(r.r=ei(r.r),r.g=ei(r.g),r.b=ei(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===li?Es:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Cs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Cs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kt]:{primaries:e,whitePoint:n,transfer:Es,toXYZ:$h,fromXYZ:ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:$e,toXYZ:$h,fromXYZ:ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}var Xe=ym();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=Cr("canvas")),fr.width=e.width,fr.height=e.height;let r=fr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ei(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_m=0,Ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(hc(r[a].image)):s.push(hc(r[a]))}else s=hc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function hc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var Mm=0,fc=new P,wt=class i extends On{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kt,r=Kt,s=it,a=jt,o=Nt,l=Xt,c=i.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=fn(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Te(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Te(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case Kt:e.x=e.x<0?0:1;break;case Si:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case Kt:e.y=e.y<0?0:1;break;case Si:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=cu;wt.DEFAULT_ANISOTROPY=1;var ft=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(d+1)/2,R=(m+1)/2,w=(u+f)/4,C=(h+v)/4,y=(p+g)/4;return b>S&&b>R?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=w/n,s=C/n):S>R?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=w/r,s=y/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=C/s,r=y/s),this.set(n,r,s,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends On{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:it,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:n.depth},s=new wt(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:it,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ps=class extends wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mt,this.minFilter=mt,this.wrapR=Kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mt,this.minFilter=mt,this.wrapR=Kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pe=class i{constructor(e,t,n,r,s,a,o,l,c,u,h,f,d,p,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,f,d,p,v,g)}set(e,t,n,r,s,a,o,l,c,u,h,f,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),s=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*u,d=a*h,p=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f-v*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,p=o*u,v=o*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bm,e,Sm)}lookAt(e,t,n){let r=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),mi.crossVectors(n,rn),mi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),mi.crossVectors(n,rn)),mi.normalize(),Ia.crossVectors(rn,mi),r[0]=mi.x,r[4]=Ia.x,r[8]=rn.x,r[1]=mi.y,r[5]=Ia.y,r[9]=rn.y,r[2]=mi.z,r[6]=Ia.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],b=n[7],S=n[11],R=n[15],w=r[0],C=r[4],y=r[8],T=r[12],H=r[1],E=r[5],z=r[9],V=r[13],W=r[2],k=r[6],F=r[10],O=r[14],$=r[3],K=r[7],ue=r[11],me=r[15];return s[0]=a*w+o*H+l*W+c*$,s[4]=a*C+o*E+l*k+c*K,s[8]=a*y+o*z+l*F+c*ue,s[12]=a*T+o*V+l*O+c*me,s[1]=u*w+h*H+f*W+d*$,s[5]=u*C+h*E+f*k+d*K,s[9]=u*y+h*z+f*F+d*ue,s[13]=u*T+h*V+f*O+d*me,s[2]=p*w+v*H+g*W+m*$,s[6]=p*C+v*E+g*k+m*K,s[10]=p*y+v*z+g*F+m*ue,s[14]=p*T+v*V+g*O+m*me,s[3]=_*w+b*H+S*W+R*$,s[7]=_*C+b*E+S*k+R*K,s[11]=_*y+b*z+S*F+R*ue,s[15]=_*T+b*V+S*O+R*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15],_=l*d-c*f,b=o*d-c*h,S=o*f-l*h,R=a*d-c*u,w=a*f-l*u,C=a*h-o*u;return t*(v*_-g*b+m*S)-n*(p*_-g*R+m*w)+r*(p*b-v*R+m*C)-s*(p*S-v*w+g*C)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],_=t*o-n*a,b=t*l-r*a,S=t*c-s*a,R=n*l-r*o,w=n*c-s*o,C=r*c-s*l,y=u*v-h*p,T=u*g-f*p,H=u*m-d*p,E=h*g-f*v,z=h*m-d*v,V=f*m-d*g,W=_*V-b*z+S*E+R*H-w*T+C*y;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/W;return e[0]=(o*V-l*z+c*E)*k,e[1]=(r*z-n*V-s*E)*k,e[2]=(v*C-g*w+m*R)*k,e[3]=(f*w-h*C-d*R)*k,e[4]=(l*H-a*V-c*T)*k,e[5]=(t*V-r*H+s*T)*k,e[6]=(g*S-p*C-m*b)*k,e[7]=(u*C-f*S+d*b)*k,e[8]=(a*z-o*H+c*y)*k,e[9]=(n*H-t*z-s*y)*k,e[10]=(p*w-v*S+m*_)*k,e[11]=(h*S-u*w-d*_)*k,e[12]=(o*T-a*E-l*y)*k,e[13]=(t*E-n*T+r*y)*k,e[14]=(v*b-p*R-g*_)*k,e[15]=(u*R-h*b+f*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,p=s*h,v=a*u,g=a*h,m=o*h,_=l*c,b=l*u,S=l*h,R=n.x,w=n.y,C=n.z;return r[0]=(1-(v+m))*R,r[1]=(d+S)*R,r[2]=(p-b)*R,r[3]=0,r[4]=(d-S)*w,r[5]=(1-(f+m))*w,r[6]=(g+_)*w,r[7]=0,r[8]=(p+b)*C,r[9]=(g-_)*C,r[10]=(1-(f+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(r[0],r[1],r[2]).length(),o=dr.set(r[4],r[5],r[6]).length(),l=dr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Mn.copy(this);let c=1/a,u=1/o,h=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=h,Mn.elements[9]*=h,Mn.elements[10]*=h,t.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=An,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===An)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Rr)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=An,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===An)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===Rr)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new P,Mn=new Pe,bm=new P(0,0,0),Sm=new P(1,1,1),mi=new P,Ia=new P,rn=new P,tf=new Pe,nf=new At,En=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tm=0,rf=new P,pr=new At,Zn=new Pe,La=new P,ps=new P,Am=new P,wm=new At,sf=new P(1,0,0),af=new P(0,1,0),of=new P(0,0,1),lf={type:"added"},Em={type:"removed"},mr={type:"childadded",child:null},dc={type:"childremoved",child:null},gt=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new En,n=new At,r=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Be}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(sf,e)}rotateY(e){return this.rotateOnAxis(af,e)}rotateZ(e){return this.rotateOnAxis(of,e)}translateOnAxis(e,t){return rf.copy(e).applyQuaternion(this.quaternion),this.position.add(rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sf,e)}translateY(e){return this.translateOnAxis(af,e)}translateZ(e){return this.translateOnAxis(of,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?La.copy(e):La.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(ps,La,this.up):Zn.lookAt(La,ps,this.up),this.quaternion.setFromRotationMatrix(Zn),r&&(Zn.extractRotation(r.matrixWorld),pr.setFromRotationMatrix(Zn),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ce("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),mr.child=e,this.dispatchEvent(mr),mr.child=null):Ce("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Em),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,Am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};gt.DEFAULT_UP=new P(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var It=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rm={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Da={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Xe.workingColorSpace){if(e=yu(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=pc(a,s,e+1/3),this.g=pc(a,s,e),this.b=pc(a,s,e-1/3)}return Xe.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(s){s!==void 0&&parseFloat(s)<1&&Te("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Te("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Te("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=Ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Te("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Xe.workingToColorSpace(Wt.copy(this),e),Math.round(ze(Wt.r*255,0,255))*65536+Math.round(ze(Wt.g*255,0,255))*256+Math.round(ze(Wt.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,r=Wt.g,s=Wt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=pt){Xe.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,r=Wt.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Da);let n=Ss(gi.h,Da.h,t),r=Ss(gi.s,Da.s,t),s=Ss(gi.l,Da.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Ie;Ie.NAMES=Ad;var ji=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new P,Yn=new P,mc=new P,jn=new P,gr=new P,xr=new P,cf=new P,gc=new P,xc=new P,vc=new P,yc=new ft,_c=new ft,Mc=new ft,Mi=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bn.subVectors(e,t),r.cross(bn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){bn.subVectors(r,t),Yn.subVectors(n,t),mc.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(Yn),l=bn.dot(mc),c=Yn.dot(Yn),u=Yn.dot(mc),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return yc.setScalar(0),_c.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),Mc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(yc,s.x),a.addScaledVector(_c,s.y),a.addScaledVector(Mc,s.z),a}static isFrontFacing(e,t,n,r){return bn.subVectors(n,t),Yn.subVectors(e,t),bn.cross(Yn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),bn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;gr.subVectors(r,n),xr.subVectors(s,n),gc.subVectors(e,n);let l=gr.dot(gc),c=xr.dot(gc);if(l<=0&&c<=0)return t.copy(n);xc.subVectors(e,r);let u=gr.dot(xc),h=xr.dot(xc);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(gr,a);vc.subVectors(e,s);let d=gr.dot(vc),p=xr.dot(vc);if(p>=0&&d<=p)return t.copy(s);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xr,o);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return cf.subVectors(s,r),o=(h-u)/(h-u+(d-p)),t.copy(r).addScaledVector(cf,o);let m=1/(g+v+f);return a=v*m,o=f*m,t.copy(n).addScaledVector(gr,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(s,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),Ua.subVectors(this.max,ms),vr.subVectors(e.a,ms),yr.subVectors(e.b,ms),_r.subVectors(e.c,ms),xi.subVectors(yr,vr),vi.subVectors(_r,yr),Oi.subVectors(vr,_r);let t=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-Oi.z,Oi.y,xi.z,0,-xi.x,vi.z,0,-vi.x,Oi.z,0,-Oi.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-Oi.y,Oi.x,0];return!bc(t,vr,yr,_r,Ua)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,vr,yr,_r,Ua))?!1:(Fa.crossVectors(xi,vi),t=[Fa.x,Fa.y,Fa.z],bc(t,vr,yr,_r,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kn=[new P,new P,new P,new P,new P,new P,new P,new P],Sn=new P,Na=new Lt,vr=new P,yr=new P,_r=new P,xi=new P,vi=new P,Oi=new P,ms=new P,Ua=new P,Fa=new P,Bi=new P;function bc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Bi.fromArray(i,s);let o=r.x*Math.abs(Bi.x)+r.y*Math.abs(Bi.y)+r.z*Math.abs(Bi.z),l=e.dot(Bi),c=t.dot(Bi),u=n.dot(Bi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var $n=Cm();function Cm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Pm(i){Math.abs(i)>65504&&Te("DataUtils.toHalfFloat(): Value out of range."),i=ze(i,-65504,65504),$n.floatView[0]=i;let e=$n.uint32View[0],t=e>>23&511;return $n.baseTable[t]+((e&8388607)>>$n.shiftTable[t])}function Im(i){let e=i>>10;return $n.uint32View[0]=$n.mantissaTable[$n.offsetTable[e]+(i&1023)]+$n.exponentTable[e],$n.floatView[0]}var Nr=class{static toHalfFloat(e){return Pm(e)}static fromHalfFloat(e){return Im(e)}},Ct=new P,Oa=new he,Lm=0,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array),s=nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xo&&(e.usage=this.usage),e}};var Is=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ls=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dm=new Lt,gs=new P,Sc=new P,Jt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);let t=gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(gs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(Sc)),this.expandByPoint(gs.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nm=0,hn=new Pe,Tc=new gt,Mr=new P,sn=new Lt,xs=new Lt,Bt=new P,zt=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tm(e)?Ls:Is)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(sn.min,xs.min),sn.expandByPoint(Bt),Bt.addVectors(sn.max,xs.max),sn.expandByPoint(Bt)):(sn.expandByPoint(xs.min),sn.expandByPoint(xs.max))}sn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Bt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Bt.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(e,c),Bt.add(Mr)),r=Math.max(r,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let y=0;y<n.count;y++)o[y]=new P,l[y]=new P;let c=new P,u=new P,h=new P,f=new he,d=new he,p=new he,v=new P,g=new P;function m(y,T,H){c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,H),f.fromBufferAttribute(s,y),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,H),u.sub(c),h.sub(c),d.sub(f),p.sub(f);let E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(E),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(E),o[y].add(v),o[T].add(v),o[H].add(v),l[y].add(g),l[T].add(g),l[H].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let y=0,T=_.length;y<T;++y){let H=_[y],E=H.start,z=H.count;for(let V=E,W=E+z;V<W;V+=3)m(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let b=new P,S=new P,R=new P,w=new P;function C(y){R.fromBufferAttribute(r,y),w.copy(R);let T=o[y];b.copy(T),b.sub(R.multiplyScalar(R.dot(T))).normalize(),S.crossVectors(w,T);let E=S.dot(l[y])<0?-1:1;a.setXYZW(y,b.x,b.y,b.z,E)}for(let y=0,T=_.length;y<T;++y){let H=_[y],E=H.start,z=H.count;for(let V=E,W=E+z;V<W;V+=3)C(e.getX(V+0)),C(e.getX(V+1)),C(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new P,s=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new Pt(f,u,h)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xo,this.updateRanges=[],this.version=0,this.uuid=fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new P,Fr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array),s=nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Rs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Rs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Um=0,Qt=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=fn(),this.name="",this.type="Material",this.blending=Wi,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=lo,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Te(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Te(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oo&&(n.blendSrc=this.blendSrc),this.blendDst!==lo&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Jn=new P,Ac=new P,Ba=new P,yi=new P,wc=new P,za=new P,Ec=new P,Ti=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ac.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(Ac);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ba),o=yi.dot(this.direction),l=-yi.dot(Ba),c=yi.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=s*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ac).addScaledVector(Ba,f),d}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),r=Jn.dot(Jn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,r,s){wc.subVectors(t,e),za.subVectors(n,e),Ec.crossVectors(wc,za);let a=this.direction.dot(Ec),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,e);let l=o*this.direction.dot(za.crossVectors(yi,za));if(l<0)return null;let c=o*this.direction.dot(wc.cross(yi));if(c<0||l+c>a)return null;let u=-o*yi.dot(Ec);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uf=new Pe,zi=new Ti,Va=new Jt,hf=new P,ka=new P,Ha=new P,Ga=new P,Rc=new P,Wa=new P,ff=new P,Xa=new P,_t=class extends gt{constructor(e=new zt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Wa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(Rc.fromBufferAttribute(h,e),a?Wa.addScaledVector(Rc,u):Wa.addScaledVector(Rc.sub(t),u))}t.add(Wa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),zi.copy(e.ray).recast(e.near),!(Va.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Va,hf)===null||zi.origin.distanceToSquared(hf)>(e.far-e.near)**2))&&(uf.copy(s).invert(),zi.copy(e.ray).applyMatrix4(uf),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,R=b;S<R;S+=3){let w=o.getX(S),C=o.getX(S+1),y=o.getX(S+2);r=qa(this,m,e,n,c,u,h,w,C,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);r=qa(this,a,e,n,c,u,h,_,b,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,R=b;S<R;S+=3){let w=S,C=S+1,y=S+2;r=qa(this,m,e,n,c,u,h,w,C,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=g,b=g+1,S=g+2;r=qa(this,a,e,n,c,u,h,_,b,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Fm(i,e,t,n,r,s,a,o){let l;if(e.side===Yt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===wn,o),l===null)return null;Xa.copy(o),Xa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xa);return c<t.near||c>t.far?null:{distance:c,point:Xa.clone(),object:i}}function qa(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,ka),i.getVertexPosition(l,Ha),i.getVertexPosition(c,Ga);let u=Fm(i,e,t,n,ka,Ha,Ga,ff);if(u){let h=new P;Mi.getBarycoord(ff,ka,Ha,Ga,h),r&&(u.uv=Mi.getInterpolatedAttribute(r,o,l,c,h,new he)),s&&(u.uv1=Mi.getInterpolatedAttribute(s,o,l,c,h,new he)),a&&(u.normal=Mi.getInterpolatedAttribute(a,o,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};Mi.getNormal(ka,Ha,Ga,f.normal),u.face=f,u.barycoord=h}return u}var df=new P,pf=new ft,mf=new ft,Om=new P,gf=new Pe,Za=new P,Cc=new Jt,xf=new Pe,Pc=new Ti,Ds=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bc,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Lt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingSphere.expandByPoint(Za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cc.copy(this.boundingSphere),Cc.applyMatrix4(r),e.ray.intersectsSphere(Cc)!==!1&&(xf.copy(r).invert(),Pc.copy(e.ray).applyMatrix4(xf),!(this.boundingBox!==null&&Pc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Te("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;pf.fromBufferAttribute(r.attributes.skinIndex,e),mf.fromBufferAttribute(r.attributes.skinWeight,e),df.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=mf.getComponent(s);if(a!==0){let o=pf.getComponent(s);gf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Om.copy(df).applyMatrix4(gf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},dn=class extends wt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=mt,u=mt,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vf=new Pe,Bm=new Pe,Ns=class i{constructor(e=[],t=[]){this.uuid=fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Te("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Bm;vf.multiplyMatrices(o,t[s]),vf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dn(t,e,e,Nt,un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(Te("Skeleton: No bone found with UUID:",s),a=new Or),this.bones.push(a),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Ai=class extends Pt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new Pe,yf=new Pe,Ya=[],_f=new Lt,zm=new Pe,vs=new _t,ys=new Jt,Ki=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,zm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Lt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),_f.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(_f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),ys.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),e.ray.intersectsSphere(ys)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,br),yf.multiplyMatrices(n,br),vs.matrixWorld=yf,vs.raycast(e,Ya);for(let a=0,o=Ya.length;a<o;a++){let l=Ya[a];l.instanceId=s,l.object=this,t.push(l)}Ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new dn(new Float32Array(r*this.count),r,this.count,jo,un));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ic=new P,Vm=new P,km=new Be,Dn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ic.subVectors(n,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ic),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||km.getNormalMatrix(e),r=this.coplanarPoint(Ic).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new Jt,Hm=new he(.5,.5),ja=new P,Br=class{constructor(e=new Dn,t=new Dn,n=new Dn,r=new Dn,s=new Dn,a=new Dn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],p=s[8],v=s[9],g=s[10],m=s[11],_=s[12],b=s[13],S=s[14],R=s[15];if(r[0].setComponents(c-a,d-u,m-p,R-_).normalize(),r[1].setComponents(c+a,d+u,m+p,R+_).normalize(),r[2].setComponents(c+o,d+h,m+v,R+b).normalize(),r[3].setComponents(c-o,d-h,m-v,R-b).normalize(),n)r[4].setComponents(l,f,g,S).normalize(),r[5].setComponents(c-l,d-f,m-g,R-S).normalize();else if(r[4].setComponents(c-l,d-f,m-g,R-S).normalize(),t===An)r[5].setComponents(c+l,d+f,m+g,R+S).normalize();else if(t===Rr)r[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);let t=Hm.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ja.x=r.normal.x>0?e.max.x:e.min.x,ja.y=r.normal.y>0?e.max.y:e.min.y,ja.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zr=class extends Qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mo=new P,bo=new P,Mf=new Pe,_s=new Ti,Ka=new Jt,Lc=new P,bf=new P,Ji=class extends gt{constructor(e=new zt,t=new zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Mo.fromBufferAttribute(t,r-1),bo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Mo.distanceTo(bo);e.setAttribute("lineDistance",new vt(n,1))}else Te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),Ka.radius+=s,e.ray.intersectsSphere(Ka)===!1)return;Mf.copy(r).invert(),_s.copy(e.ray).applyMatrix4(Mf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){let m=u.getX(v),_=u.getX(v+1),b=Ja(this,e,_s,l,m,_,v);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(p-1),g=u.getX(d),m=Ja(this,e,_s,l,v,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){let m=Ja(this,e,_s,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Ja(this,e,_s,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ja(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Mo.fromBufferAttribute(o,r),bo.fromBufferAttribute(o,s),t.distanceSqToSegment(Mo,bo,Lc,bf)>n)return;Lc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lc);if(!(c<e.near||c>e.far))return{distance:c,point:bf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Sf=new P,Tf=new P,Us=class extends Ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Sf.fromBufferAttribute(t,r),Tf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Sf.distanceTo(Tf);e.setAttribute("lineDistance",new vt(n,1))}else Te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fs=class extends Ji{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vr=class extends Qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Af=new Pe,kc=new Ti,Qa=new Jt,$a=new P,Os=class extends gt{constructor(e=new zt,t=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),Qa.radius+=s,e.ray.intersectsSphere(Qa)===!1)return;Af.copy(r).invert(),kc.copy(e.ray).applyMatrix4(Af);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){let g=c.getX(p);$a.fromBufferAttribute(h,g),wf($a,g,l,r,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,v=d;p<v;p++)$a.fromBufferAttribute(h,p),wf($a,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function wf(i,e,t,n,r,s,a){let o=kc.distanceSqToPoint(i);if(o<t){let l=new P;kc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Bs=class extends wt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=mt,this.minFilter=mt,this.generateMipmaps=!1,this.needsUpdate=!0}};var zs=class extends wt{constructor(e=[],t=Ci,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var wi=class extends wt{constructor(e,t,n=Cn,r,s,a,o=mt,l=mt,c,u=Fn,h=1){if(u!==Fn&&u!==Ii)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},So=class extends wi{constructor(e,t=Cn,n=Ci,r,s,a=mt,o=mt,l,c=Fn){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vs=class extends wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ei=class i extends zt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2));function p(v,g,m,_,b,S,R,w,C,y,T){let H=S/C,E=R/y,z=S/2,V=R/2,W=w/2,k=C+1,F=y+1,O=0,$=0,K=new P;for(let ue=0;ue<F;ue++){let me=ue*E-V;for(let ce=0;ce<k;ce++){let Ne=ce*H-z;K[v]=Ne*_,K[g]=me*b,K[m]=W,c.push(K.x,K.y,K.z),K[v]=0,K[g]=0,K[m]=w>0?1:-1,u.push(K.x,K.y,K.z),h.push(ce/C),h.push(1-ue/y),O+=1}}for(let ue=0;ue<y;ue++)for(let me=0;me<C;me++){let ce=f+me+k*ue,Ne=f+me+k*(ue+1),ot=f+(me+1)+k*(ue+1),Ke=f+(me+1)+k*ue;l.push(ce,Ne,Ke),l.push(Ne,ot,Ke),$+=6}o.addGroup(d,$,T),d+=$,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ks=class i extends zt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new P,u=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Te("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(a-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new he:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,r=[],s=[],a=[],o=new P,l=new Pe;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ze(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ze(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},kr=class extends ln{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},To=class extends kr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var eo=new P,Dc=new Mu,Nc=new Mu,Uc=new Mu,Ao=class extends ln{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new P){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(eo.subVectors(r[0],r[1]).add(r[0]),c=eo);let h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(eo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=eo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Dc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,g),Nc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,g),Uc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Nc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Uc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Dc.calc(l),Nc.calc(l),Uc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ef(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Gm(i,e){let t=1-i;return t*t*e}function Wm(i,e){return 2*(1-i)*i*e}function Xm(i,e){return i*i*e}function Ts(i,e,t,n){return Gm(i,e)+Wm(i,t)+Xm(i,n)}function qm(i,e){let t=1-i;return t*t*t*e}function Zm(i,e){let t=1-i;return 3*t*t*i*e}function Ym(i,e){return 3*(1-i)*i*i*e}function jm(i,e){return i*i*i*e}function As(i,e,t,n,r){return qm(i,e)+Zm(i,t)+Ym(i,n)+jm(i,r)}var Hs=class extends ln{constructor(e=new he,t=new he,n=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(As(e,r.x,s.x,a.x,o.x),As(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wo=class extends ln{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(As(e,r.x,s.x,a.x,o.x),As(e,r.y,s.y,a.y,o.y),As(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gs=class extends ln{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends ln{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends ln{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ts(e,r.x,s.x,a.x),Ts(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends ln{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Ts(e,r.x,s.x,a.x),Ts(e,r.y,s.y,a.y),Ts(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(Ef(o,l.x,c.x,u.x,h.x),Ef(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},Rf=Object.freeze({__proto__:null,ArcCurve:To,CatmullRomCurve3:Ao,CubicBezierCurve:Hs,CubicBezierCurve3:wo,EllipseCurve:kr,LineCurve:Gs,LineCurve3:Eo,QuadraticBezierCurve:Ws,QuadraticBezierCurve3:Ro,SplineCurve:Xs}),Co=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Rf[r.type]().fromJSON(r))}return this}},qs=class extends Co{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gs(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ws(this.currentPoint.clone(),new he(e,t),new he(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Hs(this.currentPoint.clone(),new he(e,t),new he(n,r),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new kr(e,t,n,r,s,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hr=class extends qs{constructor(e){super(e),this.uuid=fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new qs().fromJSON(r))}return this}};function Km(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=wd(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=tg(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<r;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Zs(s,a,t,o,l,c,0),a}function wd(i,e,t,n,r){let s;if(r===fg(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Cf(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Cf(a/n|0,i[a],i[a+1],s);return s&&Gr(s,s.next)&&(js(s),s=s.next),s}function Qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gr(t,t.next)||yt(t.prev,t,t.next)===0)){if(js(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&ag(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Qm(i,n,r,s):Jm(i)){e.push(l.i,i.i,c.i),js(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$m(Qi(i),e),Zs(i,e,t,n,r,s,2)):a===2&&eg(i,e,t,n,r,s):Zs(Qi(i),e,t,n,r,s,1);break}}}function Jm(i){let e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,s,a),h=Math.min(o,l,c),f=Math.max(r,s,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Ms(r,o,s,l,a,c,p.x,p.y)&&yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qm(i,e,t,n){let r=i.prev,s=i,a=i.next;if(yt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),v=Math.max(o,l,c),g=Math.max(u,h,f),m=Hc(d,p,e,t,n),_=Hc(v,g,e,t,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=m&&S&&S.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&Ms(o,u,l,h,c,f,b.x,b.y)&&yt(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=d&&S.x<=v&&S.y>=p&&S.y<=g&&S!==r&&S!==a&&Ms(o,u,l,h,c,f,S.x,S.y)&&yt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==r&&b!==a&&Ms(o,u,l,h,c,f,b.x,b.y)&&yt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=_;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=g&&S!==r&&S!==a&&Ms(o,u,l,h,c,f,S.x,S.y)&&yt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function $m(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Gr(n,r)&&Rd(n,t,t.next,r)&&Ys(n,r)&&Ys(r,n)&&(e.push(n.i,t.i,r.i),js(t),js(t.next),t=i=r),t=t.next}while(t!==i);return Qi(t)}function eg(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cg(a,o)){let l=Cd(a,o);a=Qi(a,a.next),l=Qi(l,l.next),Zs(a,e,t,n,r,s,0),Zs(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function tg(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=wd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(lg(c))}r.sort(ng);for(let s=0;s<r.length;s++)t=ig(r[s],t);return t}function ng(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function ig(i,e){let t=rg(i,e);if(!t)return e;let n=Cd(t,i);return Qi(n,n.next),Qi(t,t.next)}function rg(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(Gr(i,t))return t;do{if(Gr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ed(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);Ys(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&sg(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function sg(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function ag(i,e,t,n){let r=i;do r.z===0&&(r.z=Hc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,og(r)}function og(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Hc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function lg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ed(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ms(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Ed(i,e,t,n,r,s,a,o)}function cg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ug(i,e)&&(Ys(i,e)&&Ys(e,i)&&hg(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||Gr(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gr(i,e){return i.x===e.x&&i.y===e.y}function Rd(i,e,t,n){let r=no(yt(i,e,t)),s=no(yt(i,e,n)),a=no(yt(t,n,i)),o=no(yt(t,n,e));return!!(r!==s&&a!==o||r===0&&to(i,t,e)||s===0&&to(i,n,e)||a===0&&to(t,i,n)||o===0&&to(t,e,n))}function to(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function no(i){return i>0?1:i<0?-1:0}function ug(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Rd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ys(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function hg(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cd(i,e){let t=Gc(i.i,i.x,i.y),n=Gc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Cf(i,e,t,n){let r=Gc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fg(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Wc=class{static triangulate(e,t,n=2){return Km(e,t,n)}},Er=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Pf(e),If(n,e);let a=e.length;t.forEach(Pf);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,If(n,t[l]);let o=Wc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Pf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function If(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Rn=class i extends zt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let _=m*f-a;for(let b=0;b<c;b++){let S=b*h-s;p.push(S,-_,0),v.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let b=_+c*m,S=_+c*(m+1),R=_+1+c*(m+1),w=_+1+c*m;d.push(b,S,w),d.push(S,R,w)}this.setIndex(d),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ks=class i extends zt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/r,d=new P,p=new he;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let m=s+g/n*a;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let v=0;v<r;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,b=_,S=_+n+1,R=_+n+2,w=_+1;o.push(b,S,w),o.push(S,R,w)}}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Js=class i extends zt{constructor(e=new Hr([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(s,3)),this.setAttribute("uv",new vt(a,2));function c(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;Er.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];Er.isClockWise(_)===!0&&(p[g]=_.reverse())}let v=Er.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];r.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){let _=v[g],b=_[0]+h,S=_[1]+h,R=_[2]+h;n.push(b,S,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return dg(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function dg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}function rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=rr(i[t]);for(let r in n)e[r]=n[r]}return e}function pg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Pd={clone:rr,merge:qt},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends Qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Po=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ti=class extends Qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$t=class extends ti{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Io=class extends Qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lo=class extends Qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function io(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xg(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Lf(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function Id(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Bn=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Do=class extends Bn{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hi,endingEnd:Hi}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gi:s=e,o=2*t-n;break;case ws:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gi:a=e,l=2*n-t;break;case ws:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,b=(-1-d)*g+(1.5+d)*v+.5*p,S=d*g-d*v;for(let R=0;R!==o;++R)s[R]=m*a[u+R]+_*a[c+R]+b*a[l+R]+S*a[h+R];return s}},Qs=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*h+a[l+f]*u;return s}},No=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Uo=class extends Bn{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,h=u.inTangents,f=u.outTangents;if(!h||!f){let v=(n-t)/(r-t),g=1-v;for(let m=0;m!==o;++m)s[m]=a[c+m]*g+a[l+m]*v;return s}let d=o*2,p=e-1;for(let v=0;v!==o;++v){let g=a[c+v],m=a[l+v],_=p*d+v*2,b=f[_],S=f[_+1],R=e*d+v*2,w=h[R],C=h[R+1],y=(n-t)/(r-t),T,H,E,z,V;for(let W=0;W<8;W++){T=y*y,H=T*y,E=1-y,z=E*E,V=z*E;let F=V*t+3*z*y*b+3*E*T*w+H*r-n;if(Math.abs(F)<1e-10)break;let O=3*z*(b-t)+6*E*y*(w-b)+3*T*(r-w);if(Math.abs(O)<1e-10)break;y=y-F/O,y=Math.max(0,Math.min(1,y))}s[v]=V*g+3*z*y*S+3*E*T*C+H*m}return s}},en=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Uo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case qi:t=this.InterpolantFactoryMethodDiscrete;break;case Zi:t=this.InterpolantFactoryMethodLinear;break;case ao:t=this.InterpolantFactoryMethodSmooth;break;case zc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Te("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qi;case this.InterpolantFactoryMethodLinear:return Zi;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ce("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Ce("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ce("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ce("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&nm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ce("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ao,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=t[h+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=Zi;var ni=class extends en{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=qi;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends en{constructor(e,t,n,r){super(e,t,n,r)}};$s.prototype.ValueTypeName="color";var zn=class extends en{constructor(e,t,n,r){super(e,t,n,r)}};zn.prototype.ValueTypeName="number";var Fo=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)At.slerpFlat(s,0,a,c-o,a,c,l);return s}},pn=class extends en{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};pn.prototype.ValueTypeName="quaternion";pn.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends en{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=qi;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var mn=class extends en{constructor(e,t,n,r){super(e,t,n,r)}};mn.prototype.ValueTypeName="vector";var ri=class{constructor(e="",t=-1,n=[],r=Ll){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(yg(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(en.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=xg(l);l=Lf(l,1,u),c=Lf(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new zn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(Te("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ce("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,p,v){if(d.length!==0){let g=[],m=[];Id(d,g,m,p),g.length!==0&&v.push(new h(f,g,m))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let v=0;v<f[p].morphTargets.length;v++)d[f[p].morphTargets[v]]=-1;for(let v in d){let g=[],m=[];for(let _=0;_!==f[p].morphTargets.length;++_){let b=f[p];g.push(b.time),m.push(b.morphTarget===v?1:0)}r.push(new zn(".morphTargetInfluence["+v+"]",g,m))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(mn,d+".position",f,"pos",r),n(pn,d+".quaternion",f,"rot",r),n(mn,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function vg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zn;case"vector":case"vector2":case"vector3":case"vector4":return mn;case"color":return $s;case"quaternion":return pn;case"bool":case"boolean":return ni;case"string":return ii}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function yg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=vg(i.type);if(i.times===void 0){let t=[],n=[];Id(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Nn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Df(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Df(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Df(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var Oo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new Ye),this._abortController}},Ld=new Oo,Vn=class{constructor(e){this.manager=e!==void 0?e:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qn={},Xc=class extends Error{constructor(e,t){super(e),this.response=t}},Wr=class extends Vn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new Ye}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Nn.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Qn[e]!==void 0){Qn[e].push({onLoad:t,onProgress:n,onError:r});return}Qn[e]=[],Qn[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Te("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let u=Qn[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,g=new ReadableStream({start(m){_();function _(){h.read().then(({done:b,value:S})=>{if(b)m.close();else{v+=S.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let w=0,C=u.length;w<C;w++){let y=u[w];y.onProgress&&y.onProgress(R)}m.enqueue(S),_()}},b=>{m.error(b)})}}});return new Response(g)}else throw new Xc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new Ze(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Nn.add(`file:${e}`,c);let u=Qn[e];delete Qn[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Qn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Qn[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new Ye,this}};var Sr=new WeakMap,Bo=class extends Vn{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Nn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=Sr.get(a);h===void 0&&(h=[],Sr.set(a,h)),h.push({onLoad:t,onError:r})}return a}let o=Cr("img");function l(){u(),t&&t(this);let h=Sr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Sr.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),Nn.remove(`image:${e}`);let f=Sr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Sr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Nn.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var ea=class extends Vn{constructor(e){super(e)}load(e,t,n,r){let s=new wt,a=new Bo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},$i=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Fc=new Pe,Nf=new P,Uf=new P,ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Xt,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nf),Uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uf),t.updateMatrixWorld(),Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Rr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ro=new P,so=new At,Ln=new P,na=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ro,so,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,so,Ln.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(ro,so,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,so,Ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_i=new P,Ff=new he,Of=new he,xt=class extends na{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yi*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Ff,Of),t.subVectors(Of,Ff)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qc=class extends ta{constructor(){super(new xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Yi*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ia=class extends $i{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new qc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Zc=class extends ta{constructor(){super(new xt(90,1,.5,500)),this.isPointLightShadow=!0}},ra=class extends $i{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ri=class extends na{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yc=class extends ta{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},si=class extends $i{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},er=class extends $i{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ai=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Oc=new WeakMap,sa=class extends Vn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Te("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Te("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new Ye}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Nn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(Oc.has(a)===!0)r&&r(Oc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Nn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Oc.set(l,c),Nn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Nn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new Ye,this}};var Tr=-90,Ar=1,zo=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xt(Tr,Ar,e,t);r.layers=this.layers,this.add(r);let s=new xt(Tr,Ar,e,t);s.layers=this.layers,this.add(s);let a=new xt(Tr,Ar,e,t);a.layers=this.layers,this.add(a);let o=new xt(Tr,Ar,e,t);o.layers=this.layers,this.add(o);let l=new xt(Tr,Ar,e,t);l.layers=this.layers,this.add(l);let c=new xt(Tr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vo=class extends xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ko=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,a;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==r;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,a=r;s!==a;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,r){At.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let a=this._workIndex*s;At.multiplyQuaternionsFlat(e,a,e,t,e,n),At.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,s){let a=1-r;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*r}}},Su="\\[\\]\\.:\\/",_g=new RegExp("["+Su+"]","g"),Tu="[^"+Su+"]",Mg="[^"+Su.replace("\\.","")+"]",bg=/((?:WC+[\/:])*)/.source.replace("WC",Tu),Sg=/(WCOD+)?/.source.replace("WCOD",Mg),Tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),Ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),wg=new RegExp("^"+bg+Sg+Tg+Ag+"$"),Eg=["material","materials","bones","map"],jc=class{constructor(e,t,n){let r=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(e){let t=wg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Eg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Ce("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=jc;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ho=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Hi,endingEnd:Hi};for(let c=0;c!==a;++c){let u=s[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ud,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let r=this._clip.duration,s=e._clip.duration,a=s/r,o=r/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case fd:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Ll:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,a=n===hd;if(e===0)return s===-1?r:a&&(s&1)===1?t-r:r;if(n===Il){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let o=Math.floor(r/t);r-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=r;if(a&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Gi,r.endingEnd=Gi):(e?r.endingStart=this.zeroSlopeAtStart?Gi:Hi:r.endingStart=ws,t?r.endingEnd=this.zeroSlopeAtEnd?Gi:Hi:r.endingEnd=ws)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},Rg=new Float32Array(1),aa=class extends On{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let f=r[h],d=f.name,p=u[d];if(p!==void 0)++p.referenceCount,a[h]=p;else{if(p=a[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let v=t&&t._propertyBindings[h].binding.parsedPath;p=new ko(at.create(n,d,v),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Qs(new Float32Array(2),new Float32Array(2),1,Rg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,a=typeof e=="string"?ri.findByName(r,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Ll),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new Ho(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,s),u}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?ri.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Bf=new Pe,oa=class{constructor(e,t,n=0,r=1/0){this.ray=new Ti(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ce("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bf),this}intersectObject(e,t=!0,n=[]){return Kc(e,this,n,t),n.sort(zf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Kc(e[r],this,n,t);return n.sort(zf),n}};function zf(i,e){return i.distance-e.distance}function Kc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Kc(s[a],e,t,!0)}}function Au(i,e,t,n){let r=Cg(n);switch(t){case pu:return i*e;case jo:return i*e/r.components*r.byteLength;case Ko:return i*e/r.components*r.byteLength;case ir:return i*e*2/r.components*r.byteLength;case Jo:return i*e*2/r.components*r.byteLength;case ca:return i*e*3/r.components*r.byteLength;case Nt:return i*e*4/r.components*r.byteLength;case Qo:return i*e*4/r.components*r.byteLength;case ua:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:case nl:return Math.max(i,16)*Math.max(e,8)/4;case $o:case tl:return Math.max(i,8)*Math.max(e,8)/2;case il:case rl:case al:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sl:case ll:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Al:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case El:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cg(i){switch(i){case Xt:case uu:return{byteLength:1,components:1};case Zr:case hu:case gn:return{byteLength:2,components:1};case Zo:case Yo:return{byteLength:2,components:4};case Cn:case qo:case un:return{byteLength:4,components:1};case fu:case du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window!="undefined"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function tp(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Pg(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lg=`#ifdef USE_ALPHAHASH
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
#endif`,Dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Og=`#ifdef USE_AOMAP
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
#endif`,Bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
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
#endif`,Vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Xg=`#ifdef USE_BUMPMAP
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,t0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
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
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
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
#endif`,C0=`uniform sampler2D dfgLUT;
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
}`,P0=`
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mx=`float getShadowMask() {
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
}`,gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`#include <common>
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
}`,Ox=`#if DEPTH_PACKING == 3200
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
}`,Bx=`#define DISTANCE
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
}`,zx=`#define DISTANCE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,Yx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Kx=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
}`,Qx=`#define PHONG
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
}`,$x=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,tv=`#define STANDARD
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
}`,nv=`#define TOON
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
}`,iv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,ov=`uniform vec3 color;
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
}`,lv=`uniform float rotation;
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
}`,cv=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Ig,alphahash_pars_fragment:Lg,alphamap_fragment:Dg,alphamap_pars_fragment:Ng,alphatest_fragment:Ug,alphatest_pars_fragment:Fg,aomap_fragment:Og,aomap_pars_fragment:Bg,batching_pars_vertex:zg,batching_vertex:Vg,begin_vertex:kg,beginnormal_vertex:Hg,bsdfs:Gg,iridescence_fragment:Wg,bumpmap_pars_fragment:Xg,clipping_planes_fragment:qg,clipping_planes_pars_fragment:Zg,clipping_planes_pars_vertex:Yg,clipping_planes_vertex:jg,color_fragment:Kg,color_pars_fragment:Jg,color_pars_vertex:Qg,color_vertex:$g,common:e0,cube_uv_reflection_fragment:t0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:r0,emissivemap_fragment:s0,emissivemap_pars_fragment:a0,colorspace_fragment:o0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:u0,envmap_pars_fragment:h0,envmap_pars_vertex:f0,envmap_physical_pars_fragment:S0,envmap_vertex:d0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:x0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:y0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:M0,lights_pars_begin:b0,lights_toon_fragment:T0,lights_toon_pars_fragment:A0,lights_phong_fragment:w0,lights_phong_pars_fragment:E0,lights_physical_fragment:R0,lights_physical_pars_fragment:C0,lights_fragment_begin:P0,lights_fragment_maps:I0,lights_fragment_end:L0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:N0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:F0,map_fragment:O0,map_pars_fragment:B0,map_particle_fragment:z0,map_particle_pars_fragment:V0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:H0,morphinstance_vertex:G0,morphcolor_vertex:W0,morphnormal_vertex:X0,morphtarget_pars_vertex:q0,morphtarget_vertex:Z0,normal_fragment_begin:Y0,normal_fragment_maps:j0,normal_pars_fragment:K0,normal_pars_vertex:J0,normal_vertex:Q0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:ex,clearcoat_normal_fragment_maps:tx,clearcoat_pars_fragment:nx,iridescence_pars_fragment:ix,opaque_fragment:rx,packing:sx,premultiplied_alpha_fragment:ax,project_vertex:ox,dithering_fragment:lx,dithering_pars_fragment:cx,roughnessmap_fragment:ux,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:fx,shadowmap_pars_vertex:dx,shadowmap_vertex:px,shadowmask_pars_fragment:mx,skinbase_vertex:gx,skinning_pars_vertex:xx,skinning_vertex:vx,skinnormal_vertex:yx,specularmap_fragment:_x,specularmap_pars_fragment:Mx,tonemapping_fragment:bx,tonemapping_pars_fragment:Sx,transmission_fragment:Tx,transmission_pars_fragment:Ax,uv_pars_fragment:wx,uv_pars_vertex:Ex,uv_vertex:Rx,worldpos_vertex:Cx,background_vert:Px,background_frag:Ix,backgroundCube_vert:Lx,backgroundCube_frag:Dx,cube_vert:Nx,cube_frag:Ux,depth_vert:Fx,depth_frag:Ox,distance_vert:Bx,distance_frag:zx,equirect_vert:Vx,equirect_frag:kx,linedashed_vert:Hx,linedashed_frag:Gx,meshbasic_vert:Wx,meshbasic_frag:Xx,meshlambert_vert:qx,meshlambert_frag:Zx,meshmatcap_vert:Yx,meshmatcap_frag:jx,meshnormal_vert:Kx,meshnormal_frag:Jx,meshphong_vert:Qx,meshphong_frag:$x,meshphysical_vert:ev,meshphysical_frag:tv,meshtoon_vert:nv,meshtoon_frag:iv,points_vert:rv,points_frag:sv,shadow_vert:av,shadow_frag:ov,sprite_vert:lv,sprite_frag:cv},ae={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Gn={basic:{uniforms:qt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:qt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:qt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:qt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:qt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:qt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:qt([ae.points,ae.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:qt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:qt([ae.common,ae.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:qt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:qt([ae.sprite,ae.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:qt([ae.common,ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:qt([ae.lights,ae.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Gn.physical={uniforms:qt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Ul={r:0,b:0,g:0},sr=new En,uv=new Pe;function hv(i,e,t,n,r,s){let a=new Ie(0),o=r===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let S=_.backgroundBlurriness>0;b=e.get(b,S)}return b}function p(_){let b=!1,S=d(_);S===null?g(a,o):S&&S.isColor&&(g(S,1),b=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,b){let S=d(b);S&&(S.isCubeTexture||S.mapping===nr)?(c===void 0&&(c=new _t(new Ei(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:rr(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),sr.copy(b.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),c.material.uniforms.envMap.value=S,c.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(sr)),c.material.toneMapped=Xe.getTransfer(S.colorSpace)!==$e,(u!==S||h!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new _t(new Rn(2,2),new Dt({name:"BackgroundMaterial",uniforms:rr(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(S.colorSpace)!==$e,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,b){_.getRGB(Ul,bu(i)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,b,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:v,dispose:m}}function fv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(E,z,V,W,k){let F=!1,O=h(E,W,V,z);s!==O&&(s=O,c(s.object)),F=d(E,W,V,k),F&&p(E,W,V,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,S(E,z,V,W),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,z,V,W){let k=W.wireframe===!0,F=n[z.id];F===void 0&&(F={},n[z.id]=F);let O=E.isInstancedMesh===!0?E.id:0,$=F[O];$===void 0&&($={},F[O]=$);let K=$[V.id];K===void 0&&(K={},$[V.id]=K);let ue=K[k];return ue===void 0&&(ue=f(l()),K[k]=ue),ue}function f(E){let z=[],V=[],W=[];for(let k=0;k<t;k++)z[k]=0,V[k]=0,W[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:V,attributeDivisors:W,object:E,attributes:{},index:null}}function d(E,z,V,W){let k=s.attributes,F=z.attributes,O=0,$=V.getAttributes();for(let K in $)if($[K].location>=0){let me=k[K],ce=F[K];if(ce===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(ce=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(ce=E.instanceColor)),me===void 0||me.attribute!==ce||ce&&me.data!==ce.data)return!0;O++}return s.attributesNum!==O||s.index!==W}function p(E,z,V,W){let k={},F=z.attributes,O=0,$=V.getAttributes();for(let K in $)if($[K].location>=0){let me=F[K];me===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(me=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(me=E.instanceColor));let ce={};ce.attribute=me,me&&me.data&&(ce.data=me.data),k[K]=ce,O++}s.attributes=k,s.attributesNum=O,s.index=W}function v(){let E=s.newAttributes;for(let z=0,V=E.length;z<V;z++)E[z]=0}function g(E){m(E,0)}function m(E,z){let V=s.newAttributes,W=s.enabledAttributes,k=s.attributeDivisors;V[E]=1,W[E]===0&&(i.enableVertexAttribArray(E),W[E]=1),k[E]!==z&&(i.vertexAttribDivisor(E,z),k[E]=z)}function _(){let E=s.newAttributes,z=s.enabledAttributes;for(let V=0,W=z.length;V<W;V++)z[V]!==E[V]&&(i.disableVertexAttribArray(V),z[V]=0)}function b(E,z,V,W,k,F,O){O===!0?i.vertexAttribIPointer(E,z,V,k,F):i.vertexAttribPointer(E,z,V,W,k,F)}function S(E,z,V,W){v();let k=W.attributes,F=V.getAttributes(),O=z.defaultAttributeValues;for(let $ in F){let K=F[$];if(K.location>=0){let ue=k[$];if(ue===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(ue=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(ue=E.instanceColor)),ue!==void 0){let me=ue.normalized,ce=ue.itemSize,Ne=e.get(ue);if(Ne===void 0)continue;let ot=Ne.buffer,Ke=Ne.type,Z=Ne.bytesPerElement,ee=Ke===i.INT||Ke===i.UNSIGNED_INT||ue.gpuType===qo;if(ue.isInterleavedBufferAttribute){let ie=ue.data,Ue=ie.stride,Re=ue.offset;if(ie.isInstancedInterleavedBuffer){for(let Le=0;Le<K.locationSize;Le++)m(K.location+Le,ie.meshPerAttribute);E.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Le=0;Le<K.locationSize;Le++)g(K.location+Le);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Le=0;Le<K.locationSize;Le++)b(K.location+Le,ce/K.locationSize,Ke,me,Ue*Z,(Re+ce/K.locationSize*Le)*Z,ee)}else{if(ue.isInstancedBufferAttribute){for(let ie=0;ie<K.locationSize;ie++)m(K.location+ie,ue.meshPerAttribute);E.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ie=0;ie<K.locationSize;ie++)g(K.location+ie);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let ie=0;ie<K.locationSize;ie++)b(K.location+ie,ce/K.locationSize,Ke,me,ce*Z,ce/K.locationSize*ie*Z,ee)}}else if(O!==void 0){let me=O[$];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(K.location,me);break;case 3:i.vertexAttrib3fv(K.location,me);break;case 4:i.vertexAttrib4fv(K.location,me);break;default:i.vertexAttrib1fv(K.location,me)}}}}_()}function R(){T();for(let E in n){let z=n[E];for(let V in z){let W=z[V];for(let k in W){let F=W[k];for(let O in F)u(F[O].object),delete F[O];delete W[k]}}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let z=n[E.id];for(let V in z){let W=z[V];for(let k in W){let F=W[k];for(let O in F)u(F[O].object),delete F[O];delete W[k]}}delete n[E.id]}function C(E){for(let z in n){let V=n[z];for(let W in V){let k=V[W];if(k[E.id]===void 0)continue;let F=k[E.id];for(let O in F)u(F[O].object),delete F[O];delete k[E.id]}}}function y(E){for(let z in n){let V=n[z],W=E.isInstancedMesh===!0?E.id:0,k=V[W];if(k!==void 0){for(let F in k){let O=k[F];for(let $ in O)u(O[$].object),delete O[$];delete k[F]}delete V[W],Object.keys(V).length===0&&delete n[z]}}}function T(){H(),a=!0,s!==r&&(s=r,c(s.object))}function H(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:H,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function dv(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let p=0;for(let v=0;v<h;v++)p+=u[v]*f[v];t.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function pv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==Nt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let y=C===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Xt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==un&&!y)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Te("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:S,maxSamples:R,samples:w}}function mv(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Dn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!g)s?u(null):c();else{let _=s?0:n,b=_*4,S=m.clippingState||null;l.value=S,S=u(p,f,b,d);for(let R=0;R!==b;++R)S[R]=t[R];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,S=d;b!==v;++b,S+=4)a.copy(h[b]).applyMatrix4(_,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Li=4,Dd=[.125,.215,.35,.446,.526,.582],or=20,gv=256,ma=new Ri,Nd=new Ie,wu=null,Eu=0,Ru=0,Cu=!1,xv=new P,Ol=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=xv}=s;wu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(wu,Eu,Ru),this._renderer.xr.enabled=Cu,e.scissorTest=!1,Kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ci||e.mapping===tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:it,minFilter:it,generateMipmaps:!1,type:gn,format:Nt,colorSpace:kt,depthBuffer:!1},r=Ud(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ud(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=vv(s)),this._blurMaterial=_v(s,e,t),this._ggxMaterial=yv(s,e,t)}return r}_compileMaterial(e){let t=new _t(new zt,e);this._renderer.compile(t,ma)}_sceneToCubeUV(e,t,n,r,s){let l=new xt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Nd),h.toneMapping=cn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new _t(new Ei,new on({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,g=v.material,m=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,m=!0):(g.color.copy(Nd),m=!0);for(let b=0;b<6;b++){let S=b%3;S===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[b],s.y,s.z)):S===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[b]));let R=this._cubeSize;Kr(r,S*R,b>2?R:0,R,R),h.setRenderTarget(r),m&&h.render(v,l),h.render(e,l)}h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ci||e.mapping===tr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Kr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ma)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=0+c*1.25,d=h*f,{_lodMax:p}=this,v=this._sizeLods[n],g=3*v*(n>p-Li?n-p+Li:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=p-t,Kr(s,g,m,3*v,2*v),r.setRenderTarget(s),r.render(o,ma),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=p-n,Kr(e,g,m,3*v,2*v),r.setRenderTarget(e),r.render(o,ma)}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ce("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[r];h.material=c;let f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*or-1),v=s/p,g=isFinite(s)?1+Math.floor(u*v):or;g>or&&Te(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${or}`);let m=[],_=0;for(let C=0;C<or;++C){let y=C/v,T=Math.exp(-y*y/2);m.push(T),C===0?_+=T:C<g&&(_+=2*T)}for(let C=0;C<m.length;C++)m[C]=m[C]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-n;let S=this._sizeLods[r],R=3*S*(r>b-Li?r-b+Li:0),w=4*(this._cubeSize-S);Kr(t,R,w,3*S,2*S),l.setRenderTarget(t),l.render(h,ma)}};function vv(i){let e=[],t=[],n=[],r=i,s=i-Li+1+Dd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Li?l=Dd[a-i+Li-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,v=3,g=2,m=1,_=new Float32Array(v*p*d),b=new Float32Array(g*p*d),S=new Float32Array(m*p*d);for(let w=0;w<d;w++){let C=w%3*2/3-1,y=w>2?0:-1,T=[C,y,0,C+2/3,y,0,C+2/3,y+1,0,C,y,0,C+2/3,y+1,0,C,y+1,0];_.set(T,v*p*w),b.set(f,g*p*w);let H=[w,w,w,w,w,w];S.set(H,m*p*w)}let R=new zt;R.setAttribute("position",new Pt(_,v)),R.setAttribute("uv",new Pt(b,g)),R.setAttribute("faceIndex",new Pt(S,m)),n.push(new _t(R,null)),r>Li&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Ud(i,e,t){let n=new an(i,e,t);return n.texture.mapping=nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function yv(i,e,t){return new Dt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:gv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zl(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function _v(i,e,t){let n=new Float32Array(or),r=new P(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:zl(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Fd(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Od(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}var Bl=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new zs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ei(5,5,5),s=new Dt({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:kn});s.uniforms.tEquirect.value=t;let a=new _t(r,s),o=t.minFilter;return t.minFilter===jt&&(t.minFilter=it),new zo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};function Mv(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===Wo||d===Xo)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Bl(p.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let d=f.mapping,p=d===Wo||d===Xo,v=d===Ci||d===tr;if(p||v){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ol(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Ol(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===Wo?f.mapping=Ci:d===Xo&&(f.mapping=tr),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function bv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Cs("WebGLRenderer: "+n+" extension not supported."),r}}}function Sv(i,e,t,n){let r={},s=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,p=h.attributes.position,v=0;if(p===void 0)return;if(d!==null){let _=d.array;v=d.version;for(let b=0,S=_.length;b<S;b+=3){let R=_[b+0],w=_[b+1],C=_[b+2];f.push(R,w,w,C,C,R)}}else{let _=p.array;v=p.version;for(let b=0,S=_.length/3-1;b<S;b+=3){let R=b+0,w=b+1,C=b+2;f.push(R,w,w,C,C,R)}}let g=new(p.count>=65535?Ls:Is)(f,1);g.version=v;let m=s.get(h);m&&e.remove(m),s.set(h,g)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Tv(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*a),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,s,f*a,p),t.update(d,n,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function h(f,d,p,v){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*v[_];t.update(m,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Av(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Ce("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function wv(i,e,t){let n=new WeakMap,r=new ft;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let T=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let S=o.attributes.position.count*b,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*R*4*h),C=new Ps(w,S,R,h);C.type=un,C.needsUpdate=!0;let y=b*4;for(let H=0;H<h;H++){let E=g[H],z=m[H],V=_[H],W=S*R*4*H;for(let k=0;k<E.count;k++){let F=k*y;d===!0&&(r.fromBufferAttribute(E,k),w[W+F+0]=r.x,w[W+F+1]=r.y,w[W+F+2]=r.z,w[W+F+3]=0),p===!0&&(r.fromBufferAttribute(z,k),w[W+F+4]=r.x,w[W+F+5]=r.y,w[W+F+6]=r.z,w[W+F+7]=0),v===!0&&(r.fromBufferAttribute(V,k),w[W+F+8]=r.x,w[W+F+9]=r.y,w[W+F+10]=r.z,w[W+F+11]=V.itemSize===4?r.w:1)}}f={count:h,texture:C,size:new he(S,R)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Ev(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Rv={[nu]:"LINEAR_TONE_MAPPING",[iu]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[su]:"ACES_FILMIC_TONE_MAPPING",[ou]:"AGX_TONE_MAPPING",[lu]:"NEUTRAL_TONE_MAPPING",[au]:"CUSTOM_TONE_MAPPING"};function Cv(i,e,t,n,r){let s=new an(e,t,{type:i,depthBuffer:n,stencilBuffer:r}),a=new an(e,t,{type:gn,depthBuffer:!1,stencilBuffer:!1}),o=new zt;o.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new vt([0,2,0,0,2,0],2));let l=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new _t(o,l),u=new Ri(-1,1,1,-1,0,1),h=null,f=null,d=!1,p,v=null,g=[],m=!1;this.setSize=function(_,b){s.setSize(_,b),a.setSize(_,b);for(let S=0;S<g.length;S++){let R=g[S];R.setSize&&R.setSize(_,b)}},this.setEffects=function(_){g=_,m=g.length>0&&g[0].isRenderPass===!0;let b=s.width,S=s.height;for(let R=0;R<g.length;R++){let w=g[R];w.setSize&&w.setSize(b,S)}},this.begin=function(_,b){if(d||_.toneMapping===cn&&g.length===0)return!1;if(v=b,b!==null){let S=b.width,R=b.height;(s.width!==S||s.height!==R)&&this.setSize(S,R)}return m===!1&&_.setRenderTarget(s),p=_.toneMapping,_.toneMapping=cn,!0},this.hasRenderPass=function(){return m},this.end=function(_,b){_.toneMapping=p,d=!0;let S=s,R=a;for(let w=0;w<g.length;w++){let C=g[w];if(C.enabled!==!1&&(C.render(_,R,S,b),C.needsSwap!==!1)){let y=S;S=R,R=y}}if(h!==_.outputColorSpace||f!==_.toneMapping){h=_.outputColorSpace,f=_.toneMapping,l.defines={},Xe.getTransfer(h)===$e&&(l.defines.SRGB_TRANSFER="");let w=Rv[f];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(v),_.render(c,u),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),l.dispose()}}var np=new wt,Lu=new wi(1,1),ip=new Ps,rp=new _o,sp=new zs,Bd=[],zd=[],Vd=new Float32Array(16),kd=new Float32Array(9),Hd=new Float32Array(4);function $r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Bd[r];if(s===void 0&&(s=new Float32Array(r),Bd[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Vl(i,e){let t=zd[e];t===void 0&&(t=new Int32Array(e),zd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Hd.set(n),i.uniformMatrix2fv(this.addr,!1,Hd),Ft(t,n)}}function Uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;kd.set(n),i.uniformMatrix3fv(this.addr,!1,kd),Ft(t,n)}}function Fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Vd.set(n),i.uniformMatrix4fv(this.addr,!1,Vd),Ft(t,n)}}function Ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Xv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Lu.compareFunction=t.isReversedDepthBuffer()?Nl:Dl,s=Lu):s=np,t.setTexture2D(e||s,r)}function qv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||rp,r)}function Zv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||sp,r)}function Yv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ip,r)}function jv(i){switch(i){case 5126:return Pv;case 35664:return Iv;case 35665:return Lv;case 35666:return Dv;case 35674:return Nv;case 35675:return Uv;case 35676:return Fv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return zv;case 35669:case 35673:return Vv;case 5125:return kv;case 36294:return Hv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Yv}}function Kv(i,e){i.uniform1fv(this.addr,e)}function Jv(i,e){let t=$r(e,this.size,2);i.uniform2fv(this.addr,t)}function Qv(i,e){let t=$r(e,this.size,3);i.uniform3fv(this.addr,t)}function $v(i,e){let t=$r(e,this.size,4);i.uniform4fv(this.addr,t)}function ey(i,e){let t=$r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ty(i,e){let t=$r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ny(i,e){let t=$r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function iy(i,e){i.uniform1iv(this.addr,e)}function ry(i,e){i.uniform2iv(this.addr,e)}function sy(i,e){i.uniform3iv(this.addr,e)}function ay(i,e){i.uniform4iv(this.addr,e)}function oy(i,e){i.uniform1uiv(this.addr,e)}function ly(i,e){i.uniform2uiv(this.addr,e)}function cy(i,e){i.uniform3uiv(this.addr,e)}function uy(i,e){i.uniform4uiv(this.addr,e)}function hy(i,e,t){let n=this.cache,r=e.length,s=Vl(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Lu:a=np;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function fy(i,e,t){let n=this.cache,r=e.length,s=Vl(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||rp,s[a])}function dy(i,e,t){let n=this.cache,r=e.length,s=Vl(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||sp,s[a])}function py(i,e,t){let n=this.cache,r=e.length,s=Vl(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ip,s[a])}function my(i){switch(i){case 5126:return Kv;case 35664:return Jv;case 35665:return Qv;case 35666:return $v;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return ry;case 35668:case 35672:return sy;case 35669:case 35673:return ay;case 5125:return oy;case 36294:return ly;case 36295:return cy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}var Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jv(t.type)}},Nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=my(t.type)}},Uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Pu=/(\w+)(\])?(\[|\.)?/g;function Gd(i,e){i.seq.push(e),i.map[e.id]=e}function gy(i,e,t){let n=i.name,r=n.length;for(Pu.lastIndex=0;;){let s=Pu.exec(n),a=Pu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Gd(t,c===void 0?new Du(o,i,e):new Nu(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Uu(o),Gd(t,h)),t=h}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);gy(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Wd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xy=37297,vy=0;function yy(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Xd=new Be;function _y(i){Xe._getMatrix(Xd,Xe.workingColorSpace,i);let e=`mat3( ${Xd.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case Es:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+yy(i.getShaderSource(e),o)}else return s}function My(i,e){let t=_y(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var by={[nu]:"Linear",[iu]:"Reinhard",[ru]:"Cineon",[su]:"ACESFilmic",[ou]:"AgX",[lu]:"Neutral",[au]:"Custom"};function Sy(i,e){let t=by[e];return t===void 0?(Te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fl=new P;function Ty(){Xe.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ay(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function wy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ey(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xa(i){return i!==""}function Zd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(i){return i.replace(Ry,Py)}var Cy=new Map;function Py(i,e){let t=Ve[e];if(t===void 0){let n=Cy.get(e);if(n!==void 0)t=Ve[n],Te('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Fu(t)}var Iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(Iy,Ly)}function Ly(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Kd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Dy={[la]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function Ny(i){return Dy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uy={[Ci]:"ENVMAP_TYPE_CUBE",[tr]:"ENVMAP_TYPE_CUBE",[nr]:"ENVMAP_TYPE_CUBE_UV"};function Fy(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Uy[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Oy={[tr]:"ENVMAP_MODE_REFRACTION"};function By(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Oy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zy={[tu]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};function Vy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zy[i.combine]||"ENVMAP_BLENDING_NONE"}function ky(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hy(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ny(t),c=Fy(t),u=By(t),h=Vy(t),f=ky(t),d=Ay(t),p=wy(s),v=r.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),m.length>0&&(m+=`
`)):(g=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),m=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cn?"#define TONE_MAPPING":"",t.toneMapping!==cn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==cn?Sy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,My("linearToOutputTexel",t.outputColorSpace),Ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=Fu(a),a=Zd(a,t),a=Yd(a,t),o=Fu(o),o=Zd(o,t),o=Yd(o,t),a=jd(a),o=jd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=_+g+a,S=_+m+o,R=Wd(r,r.VERTEX_SHADER,b),w=Wd(r,r.FRAGMENT_SHADER,S);r.attachShader(v,R),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(E){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(v)||"",V=r.getShaderInfoLog(R)||"",W=r.getShaderInfoLog(w)||"",k=z.trim(),F=V.trim(),O=W.trim(),$=!0,K=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,R,w);else{let ue=qd(r,R,"vertex"),me=qd(r,w,"fragment");Ce("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+ue+`
`+me)}else k!==""?Te("WebGLProgram: Program Info Log:",k):(F===""||O==="")&&(K=!1);K&&(E.diagnostics={runnable:$,programLog:k,vertexShader:{log:F,prefix:g},fragmentShader:{log:O,prefix:m}})}r.deleteShader(R),r.deleteShader(w),y=new Jr(r,v),T=Ey(r,v)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=r.getProgramParameter(v,xy)),H},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}var Gy=0,Ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bu(e),t.set(e,n)),n}},Bu=class{constructor(e){this.id=Gy++,this.code=e,this.usedTimes=0}};function Wy(i,e,t,n,r,s){let a=new Lr,o=new Ou,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,T,H,E,z){let V=E.fog,W=z.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=e.get(y.envMap||k,F),$=O&&O.mapping===nr?O.image.height:null,K=d[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&Te("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let ue=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,me=ue!==void 0?ue.length:0,ce=0;W.morphAttributes.position!==void 0&&(ce=1),W.morphAttributes.normal!==void 0&&(ce=2),W.morphAttributes.color!==void 0&&(ce=3);let Ne,ot,Ke,Z;if(K){let tt=Gn[K];Ne=tt.vertexShader,ot=tt.fragmentShader}else Ne=y.vertexShader,ot=y.fragmentShader,o.update(y),Ke=o.getVertexShaderID(y),Z=o.getFragmentShaderID(y);let ee=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),Ue=z.isInstancedMesh===!0,Re=z.isBatchedMesh===!0,Le=!!y.map,bt=!!y.matcap,qe=!!O,et=!!y.aoMap,lt=!!y.lightMap,ke=!!y.bumpMap,St=!!y.normalMap,I=!!y.displacementMap,Rt=!!y.emissiveMap,Qe=!!y.metalnessMap,ut=!!y.roughnessMap,Me=y.anisotropy>0,A=y.clearcoat>0,x=y.dispersion>0,D=y.iridescence>0,Y=y.sheen>0,j=y.transmission>0,q=Me&&!!y.anisotropyMap,ge=A&&!!y.clearcoatMap,re=A&&!!y.clearcoatNormalMap,Ee=A&&!!y.clearcoatRoughnessMap,De=D&&!!y.iridescenceMap,J=D&&!!y.iridescenceThicknessMap,te=Y&&!!y.sheenColorMap,xe=Y&&!!y.sheenRoughnessMap,ye=!!y.specularMap,fe=!!y.specularColorMap,He=!!y.specularIntensityMap,L=j&&!!y.transmissionMap,se=j&&!!y.thicknessMap,ne=!!y.gradientMap,pe=!!y.alphaMap,Q=y.alphaTest>0,X=!!y.alphaHash,ve=!!y.extensions,Fe=cn;y.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let ht={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:Ne,fragmentShader:ot,defines:y.defines,customVertexShaderID:Ke,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Re,batchingColor:Re&&z._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&z.instanceColor!==null,instancingMorph:Ue&&z.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:kt,alphaToCoverage:!!y.alphaToCoverage,map:Le,matcap:bt,envMap:qe,envMapMode:qe&&O.mapping,envMapCubeUVHeight:$,aoMap:et,lightMap:lt,bumpMap:ke,normalMap:St,displacementMap:I,emissiveMap:Rt,normalMapObjectSpace:St&&y.normalMapType===pd,normalMapTangentSpace:St&&y.normalMapType===gu,metalnessMap:Qe,roughnessMap:ut,anisotropy:Me,anisotropyMap:q,clearcoat:A,clearcoatMap:ge,clearcoatNormalMap:re,clearcoatRoughnessMap:Ee,dispersion:x,iridescence:D,iridescenceMap:De,iridescenceThicknessMap:J,sheen:Y,sheenColorMap:te,sheenRoughnessMap:xe,specularMap:ye,specularColorMap:fe,specularIntensityMap:He,transmission:j,transmissionMap:L,thicknessMap:se,gradientMap:ne,opaque:y.transparent===!1&&y.blending===Wi&&y.alphaToCoverage===!1,alphaMap:pe,alphaTest:Q,alphaHash:X,combine:y.combine,mapUv:Le&&p(y.map.channel),aoMapUv:et&&p(y.aoMap.channel),lightMapUv:lt&&p(y.lightMap.channel),bumpMapUv:ke&&p(y.bumpMap.channel),normalMapUv:St&&p(y.normalMap.channel),displacementMapUv:I&&p(y.displacementMap.channel),emissiveMapUv:Rt&&p(y.emissiveMap.channel),metalnessMapUv:Qe&&p(y.metalnessMap.channel),roughnessMapUv:ut&&p(y.roughnessMap.channel),anisotropyMapUv:q&&p(y.anisotropyMap.channel),clearcoatMapUv:ge&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:re&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:J&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:te&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(y.sheenRoughnessMap.channel),specularMapUv:ye&&p(y.specularMap.channel),specularColorMapUv:fe&&p(y.specularColorMap.channel),specularIntensityMapUv:He&&p(y.specularIntensityMap.channel),transmissionMapUv:L&&p(y.transmissionMap.channel),thicknessMapUv:se&&p(y.thicknessMap.channel),alphaMapUv:pe&&p(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(St||Me),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(Le||pe),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||W.attributes.normal===void 0&&St===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ce,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Le&&y.map.isVideoTexture===!0&&Xe.getTransfer(y.map.colorSpace)===$e,decodeVideoTextureEmissive:Rt&&y.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(y.emissiveMap.colorSpace)===$e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===tn,flipSided:y.side===Yt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ve&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&y.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function g(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let H in y.defines)T.push(H),T.push(y.defines[H]);return y.isRawShaderMaterial===!1&&(m(T,y),_(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function m(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function _(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),y.push(a.mask)}function b(y){let T=d[y.type],H;if(T){let E=Gn[T];H=Pd.clone(E.uniforms)}else H=y.uniforms;return H}function S(y,T){let H=u.get(T);return H!==void 0?++H.usedTimes:(H=new Hy(i,T,y,r),c.push(H),u.set(T,H)),H}function R(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function C(){o.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:b,acquireProgram:S,releaseProgram:R,releaseShaderCache:w,programs:c,dispose:C}}function Xy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function qy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,g,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=g,_.group=m),e++,_}function l(f,d,p,v,g,m){let _=o(f,d,p,v,g,m);p.transmission>0?n.push(_):p.transparent===!0?r.push(_):t.push(_)}function c(f,d,p,v,g,m){let _=o(f,d,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||qy),n.length>1&&n.sort(d||Jd),r.length>1&&r.sort(d||Jd)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function Zy(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Qd,i.set(n,[a])):r>=s.length?(a=new Qd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ie};break;case"SpotLight":t={position:new P,direction:new P,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function jy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ky=0;function Jy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qy(i){let e=new Yy,t=jy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let r=new P,s=new Pe,a=new Pe;function o(c){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,_=0,b=0,S=0,R=0,w=0,C=0;c.sort(Jy);for(let T=0,H=c.length;T<H;T++){let E=c[T],z=E.color,V=E.intensity,W=E.distance,k=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ir?k=E.shadow.map.texture:k=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=z.r*V,h+=z.g*V,f+=z.b*V;else if(E.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(E.sh.coefficients[F],V);C++}else if(E.isDirectionalLight){let F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,$=t.get(E);$.shadowIntensity=O.intensity,$.shadowBias=O.bias,$.shadowNormalBias=O.normalBias,$.shadowRadius=O.radius,$.shadowMapSize=O.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=E.shadow.matrix,_++}n.directional[d]=F,d++}else if(E.isSpotLight){let F=e.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(z).multiplyScalar(V),F.distance=W,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,n.spot[v]=F;let O=E.shadow;if(E.map&&(n.spotLightMap[R]=E.map,R++,O.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[v]=O.matrix,E.castShadow){let $=t.get(E);$.shadowIntensity=O.intensity,$.shadowBias=O.bias,$.shadowNormalBias=O.normalBias,$.shadowRadius=O.radius,$.shadowMapSize=O.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=k,S++}v++}else if(E.isRectAreaLight){let F=e.get(E);F.color.copy(z).multiplyScalar(V),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=F,g++}else if(E.isPointLight){let F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){let O=E.shadow,$=t.get(E);$.shadowIntensity=O.intensity,$.shadowBias=O.bias,$.shadowNormalBias=O.normalBias,$.shadowRadius=O.radius,$.shadowMapSize=O.mapSize,$.shadowCameraNear=O.camera.near,$.shadowCameraFar=O.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=E.shadow.matrix,b++}n.point[p]=F,p++}else if(E.isHemisphereLight){let F=e.get(E);F.skyColor.copy(E.color).multiplyScalar(V),F.groundColor.copy(E.groundColor).multiplyScalar(V),n.hemi[m]=F,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let y=n.hash;(y.directionalLength!==d||y.pointLength!==p||y.spotLength!==v||y.rectAreaLength!==g||y.hemiLength!==m||y.numDirectionalShadows!==_||y.numPointShadows!==b||y.numSpotShadows!==S||y.numSpotMaps!==R||y.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,y.directionalLength=d,y.pointLength=p,y.spotLength=v,y.rectAreaLength=g,y.hemiLength=m,y.numDirectionalShadows=_,y.numPointShadows=b,y.numSpotShadows=S,y.numSpotMaps=R,y.numLightProbes=C,n.version=Ky++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,g=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let b=c[m];if(b.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),h++}else if(b.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let S=n.rectArea[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let S=n.hemi[v];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function $d(i){let e=new Qy(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function $y(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new $d(i),e.set(r,[o])):s>=a.length?(o=new $d(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`,n_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],i_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],ep=new Pe,ga=new P,Iu=new P;function r_(i,e,t){let n=new Br,r=new he,s=new he,a=new ft,o=new Io,l=new Lo,c={},u=t.maxTextureSize,h={[wn]:Yt,[Yt]:wn,[tn]:tn},f=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:e_,fragmentShader:t_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new zt;p.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new _t(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=la;let m=this.type;this.render=function(w,C,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Hf&&(Te("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=la);let T=i.getRenderTarget(),H=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),z=i.state;z.setBlending(kn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let V=m!==this.type;V&&C.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(k=>k.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,k=w.length;W<k;W++){let F=w[W],O=F.shadow;if(O===void 0){Te("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let $=O.getFrameExtents();r.multiply($),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/$.x),r.x=s.x*$.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/$.y),r.y=s.y*$.y,O.mapSize.y=s.y));let K=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=K,O.map===null||V===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Xr){if(F.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new an(r.x,r.y,{format:ir,type:gn,minFilter:it,magFilter:it,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new wi(r.x,r.y,un),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=Fn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=mt,O.map.depthTexture.magFilter=mt}else F.isPointLight?(O.map=new Bl(r.x),O.map.depthTexture=new So(r.x,Cn)):(O.map=new an(r.x,r.y),O.map.depthTexture=new wi(r.x,r.y,Cn)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=Fn,this.type===la?(O.map.depthTexture.compareFunction=K?Nl:Dl,O.map.depthTexture.minFilter=it,O.map.depthTexture.magFilter=it):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=mt,O.map.depthTexture.magFilter=mt);O.camera.updateProjectionMatrix()}let ue=O.map.isWebGLCubeRenderTarget?6:1;for(let me=0;me<ue;me++){if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,me),i.clear();else{me===0&&(i.setRenderTarget(O.map),i.clear());let ce=O.getViewport(me);a.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),z.viewport(a)}if(F.isPointLight){let ce=O.camera,Ne=O.matrix,ot=F.distance||ce.far;ot!==ce.far&&(ce.far=ot,ce.updateProjectionMatrix()),ga.setFromMatrixPosition(F.matrixWorld),ce.position.copy(ga),Iu.copy(ce.position),Iu.add(n_[me]),ce.up.copy(i_[me]),ce.lookAt(Iu),ce.updateMatrixWorld(),Ne.makeTranslation(-ga.x,-ga.y,-ga.z),ep.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),O._frustum.setFromProjectionMatrix(ep,ce.coordinateSystem,ce.reversedDepth)}else O.updateMatrices(F);n=O.getFrustum(),S(C,y,O.camera,F,this.type)}O.isPointLightShadow!==!0&&this.type===Xr&&_(O,y),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,H,E)};function _(w,C){let y=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new an(r.x,r.y,{format:ir,type:gn})),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,y,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,y,d,v,null)}function b(w,C,y,T){let H=null,E=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)H=E;else if(H=y.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let z=H.uuid,V=C.uuid,W=c[z];W===void 0&&(W={},c[z]=W);let k=W[V];k===void 0&&(k=H.clone(),W[V]=k,C.addEventListener("dispose",R)),H=k}if(H.visible=C.visible,H.wireframe=C.wireframe,T===Xr?H.side=C.shadowSide!==null?C.shadowSide:C.side:H.side=C.shadowSide!==null?C.shadowSide:h[C.side],H.alphaMap=C.alphaMap,H.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,H.map=C.map,H.clipShadows=C.clipShadows,H.clippingPlanes=C.clippingPlanes,H.clipIntersection=C.clipIntersection,H.displacementMap=C.displacementMap,H.displacementScale=C.displacementScale,H.displacementBias=C.displacementBias,H.wireframeLinewidth=C.wireframeLinewidth,H.linewidth=C.linewidth,y.isPointLight===!0&&H.isMeshDistanceMaterial===!0){let z=i.properties.get(H);z.light=y}return H}function S(w,C,y,T,H){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&H===Xr)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let V=e.update(w),W=w.material;if(Array.isArray(W)){let k=V.groups;for(let F=0,O=k.length;F<O;F++){let $=k[F],K=W[$.materialIndex];if(K&&K.visible){let ue=b(w,K,T,H);w.onBeforeShadow(i,w,C,y,V,ue,$),i.renderBufferDirect(y,null,V,ue,w,$),w.onAfterShadow(i,w,C,y,V,ue,$)}}}else if(W.visible){let k=b(w,W,T,H);w.onBeforeShadow(i,w,C,y,V,k,null),i.renderBufferDirect(y,null,V,k,w,null),w.onAfterShadow(i,w,C,y,V,k,null)}}let z=w.children;for(let V=0,W=z.length;V<W;V++)S(z[V],C,y,T,H)}function R(w){w.target.removeEventListener("dispose",R);for(let y in c){let T=c[y],H=w.target.uuid;H in T&&(T[H].dispose(),delete T[H])}}}function s_(i,e){function t(){let L=!1,se=new ft,ne=null,pe=new ft(0,0,0,0);return{setMask:function(Q){ne!==Q&&!L&&(i.colorMask(Q,Q,Q,Q),ne=Q)},setLocked:function(Q){L=Q},setClear:function(Q,X,ve,Fe,ht){ht===!0&&(Q*=Fe,X*=Fe,ve*=Fe),se.set(Q,X,ve,Fe),pe.equals(se)===!1&&(i.clearColor(Q,X,ve,Fe),pe.copy(se))},reset:function(){L=!1,ne=null,pe.set(-1,0,0,0)}}}function n(){let L=!1,se=!1,ne=null,pe=null,Q=null;return{setReversed:function(X){if(se!==X){let ve=e.get("EXT_clip_control");X?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),se=X;let Fe=Q;Q=null,this.setClear(Fe)}},getReversed:function(){return se},setTest:function(X){X?ee(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(X){ne!==X&&!L&&(i.depthMask(X),ne=X)},setFunc:function(X){if(se&&(X=Td[X]),pe!==X){switch(X){case co:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case ho:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=X}},setLocked:function(X){L=X},setClear:function(X){Q!==X&&(Q=X,se&&(X=1-X),i.clearDepth(X))},reset:function(){L=!1,ne=null,pe=null,Q=null,se=!1}}}function r(){let L=!1,se=null,ne=null,pe=null,Q=null,X=null,ve=null,Fe=null,ht=null;return{setTest:function(tt){L||(tt?ee(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(tt){se!==tt&&!L&&(i.stencilMask(tt),se=tt)},setFunc:function(tt,Xn,qn){(ne!==tt||pe!==Xn||Q!==qn)&&(i.stencilFunc(tt,Xn,qn),ne=tt,pe=Xn,Q=qn)},setOp:function(tt,Xn,qn){(X!==tt||ve!==Xn||Fe!==qn)&&(i.stencilOp(tt,Xn,qn),X=tt,ve=Xn,Fe=qn)},setLocked:function(tt){L=tt},setClear:function(tt){ht!==tt&&(i.clearStencil(tt),ht=tt)},reset:function(){L=!1,se=null,ne=null,pe=null,Q=null,X=null,ve=null,Fe=null,ht=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,b=null,S=null,R=null,w=null,C=new Ie(0,0,0),y=0,T=!1,H=null,E=null,z=null,V=null,W=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,O=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec($)[1]),F=O>=1):$.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),F=O>=2);let K=null,ue={},me=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),Ne=new ft().fromArray(me),ot=new ft().fromArray(ce);function Ke(L,se,ne,pe){let Q=new Uint8Array(4),X=i.createTexture();i.bindTexture(L,X),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ve=0;ve<ne;ve++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(se+ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return X}let Z={};Z[i.TEXTURE_2D]=Ke(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(Xi),ke(!1),St(Jc),ee(i.CULL_FACE),et(kn);function ee(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function ie(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Ue(L,se){return h[L]!==se?(i.bindFramebuffer(L,se),h[L]=se,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Re(L,se){let ne=d,pe=!1;if(L){ne=f.get(se),ne===void 0&&(ne=[],f.set(se,ne));let Q=L.textures;if(ne.length!==Q.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let X=0,ve=Q.length;X<ve;X++)ne[X]=i.COLOR_ATTACHMENT0+X;ne.length=Q.length,pe=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,pe=!0);pe&&i.drawBuffers(ne)}function Le(L){return p!==L?(i.useProgram(L),p=L,!0):!1}let bt={[bi]:i.FUNC_ADD,[Wf]:i.FUNC_SUBTRACT,[Xf]:i.FUNC_REVERSE_SUBTRACT};bt[qf]=i.MIN,bt[Zf]=i.MAX;let qe={[Yf]:i.ZERO,[jf]:i.ONE,[Kf]:i.SRC_COLOR,[oo]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[Qf]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[lo]:i.ONE_MINUS_SRC_ALPHA,[td]:i.ONE_MINUS_DST_COLOR,[$f]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[ad]:i.ONE_MINUS_CONSTANT_ALPHA};function et(L,se,ne,pe,Q,X,ve,Fe,ht,tt){if(L===kn){v===!0&&(ie(i.BLEND),v=!1);return}if(v===!1&&(ee(i.BLEND),v=!0),L!==Gf){if(L!==g||tt!==T){if((m!==bi||S!==bi)&&(i.blendEquation(i.FUNC_ADD),m=bi,S=bi),tt)switch(L){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qc:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ce("WebGLState: Invalid blending: ",L);break}else switch(L){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:Ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:Ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ce("WebGLState: Invalid blending: ",L);break}_=null,b=null,R=null,w=null,C.set(0,0,0),y=0,g=L,T=tt}return}Q=Q||se,X=X||ne,ve=ve||pe,(se!==m||Q!==S)&&(i.blendEquationSeparate(bt[se],bt[Q]),m=se,S=Q),(ne!==_||pe!==b||X!==R||ve!==w)&&(i.blendFuncSeparate(qe[ne],qe[pe],qe[X],qe[ve]),_=ne,b=pe,R=X,w=ve),(Fe.equals(C)===!1||ht!==y)&&(i.blendColor(Fe.r,Fe.g,Fe.b,ht),C.copy(Fe),y=ht),g=L,T=!1}function lt(L,se){L.side===tn?ie(i.CULL_FACE):ee(i.CULL_FACE);let ne=L.side===Yt;se&&(ne=!ne),ke(ne),L.blending===Wi&&L.transparent===!1?et(kn):et(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let pe=L.stencilWrite;o.setTest(pe),pe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Rt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(L){H!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),H=L)}function St(L){L!==Vf?(ee(i.CULL_FACE),L!==E&&(L===Jc?i.cullFace(i.BACK):L===kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),E=L}function I(L){L!==z&&(F&&i.lineWidth(L),z=L)}function Rt(L,se,ne){L?(ee(i.POLYGON_OFFSET_FILL),(V!==se||W!==ne)&&(V=se,W=ne,a.getReversed()&&(se=-se),i.polygonOffset(se,ne))):ie(i.POLYGON_OFFSET_FILL)}function Qe(L){L?ee(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function ut(L){L===void 0&&(L=i.TEXTURE0+k-1),K!==L&&(i.activeTexture(L),K=L)}function Me(L,se,ne){ne===void 0&&(K===null?ne=i.TEXTURE0+k-1:ne=K);let pe=ue[ne];pe===void 0&&(pe={type:void 0,texture:void 0},ue[ne]=pe),(pe.type!==L||pe.texture!==se)&&(K!==ne&&(i.activeTexture(ne),K=ne),i.bindTexture(L,se||Z[L]),pe.type=L,pe.texture=se)}function A(){let L=ue[K];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(L){Ce("WebGLState:",L)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(L){Ce("WebGLState:",L)}}function Y(){try{i.texSubImage2D(...arguments)}catch(L){Ce("WebGLState:",L)}}function j(){try{i.texSubImage3D(...arguments)}catch(L){Ce("WebGLState:",L)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ce("WebGLState:",L)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ce("WebGLState:",L)}}function re(){try{i.texStorage2D(...arguments)}catch(L){Ce("WebGLState:",L)}}function Ee(){try{i.texStorage3D(...arguments)}catch(L){Ce("WebGLState:",L)}}function De(){try{i.texImage2D(...arguments)}catch(L){Ce("WebGLState:",L)}}function J(){try{i.texImage3D(...arguments)}catch(L){Ce("WebGLState:",L)}}function te(L){Ne.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ne.copy(L))}function xe(L){ot.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ot.copy(L))}function ye(L,se){let ne=c.get(se);ne===void 0&&(ne=new WeakMap,c.set(se,ne));let pe=ne.get(L);pe===void 0&&(pe=i.getUniformBlockIndex(se,L.name),ne.set(L,pe))}function fe(L,se){let pe=c.get(se).get(L);l.get(se)!==pe&&(i.uniformBlockBinding(se,pe,L.__bindingPointIndex),l.set(se,pe))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},K=null,ue={},h={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,b=null,S=null,R=null,w=null,C=new Ie(0,0,0),y=0,T=!1,H=null,E=null,z=null,V=null,W=null,Ne.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ee,disable:ie,bindFramebuffer:Ue,drawBuffers:Re,useProgram:Le,setBlending:et,setMaterial:lt,setFlipSided:ke,setCullFace:St,setLineWidth:I,setPolygonOffset:Rt,setScissorTest:Qe,activeTexture:ut,bindTexture:Me,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:D,texImage2D:De,texImage3D:J,updateUBOMapping:ye,uniformBlockBinding:fe,texStorage2D:re,texStorage3D:Ee,texSubImage2D:Y,texSubImage3D:j,compressedTexSubImage2D:q,compressedTexSubImage3D:ge,scissor:te,viewport:xe,reset:He}}function a_(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function p(A,x){return d?new OffscreenCanvas(A,x):Cr("canvas")}function v(A,x,D){let Y=1,j=Me(A);if((j.width>D||j.height>D)&&(Y=D/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let q=Math.floor(Y*j.width),ge=Math.floor(Y*j.height);h===void 0&&(h=p(q,ge));let re=x?p(q,ge):h;return re.width=q,re.height=ge,re.getContext("2d").drawImage(A,0,0,q,ge),Te("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+ge+")."),re}else return"data"in A&&Te("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,x,D,Y,j=!1){if(A!==null){if(i[A]!==void 0)return i[A];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=x;if(x===i.RED&&(D===i.FLOAT&&(q=i.R32F),D===i.HALF_FLOAT&&(q=i.R16F),D===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.R8UI),D===i.UNSIGNED_SHORT&&(q=i.R16UI),D===i.UNSIGNED_INT&&(q=i.R32UI),D===i.BYTE&&(q=i.R8I),D===i.SHORT&&(q=i.R16I),D===i.INT&&(q=i.R32I)),x===i.RG&&(D===i.FLOAT&&(q=i.RG32F),D===i.HALF_FLOAT&&(q=i.RG16F),D===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RG8UI),D===i.UNSIGNED_SHORT&&(q=i.RG16UI),D===i.UNSIGNED_INT&&(q=i.RG32UI),D===i.BYTE&&(q=i.RG8I),D===i.SHORT&&(q=i.RG16I),D===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RGB8UI),D===i.UNSIGNED_SHORT&&(q=i.RGB16UI),D===i.UNSIGNED_INT&&(q=i.RGB32UI),D===i.BYTE&&(q=i.RGB8I),D===i.SHORT&&(q=i.RGB16I),D===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),D===i.UNSIGNED_INT&&(q=i.RGBA32UI),D===i.BYTE&&(q=i.RGBA8I),D===i.SHORT&&(q=i.RGBA16I),D===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(D===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let ge=j?Es:Xe.getTransfer(Y);D===i.FLOAT&&(q=i.RGBA32F),D===i.HALF_FLOAT&&(q=i.RGBA16F),D===i.UNSIGNED_BYTE&&(q=ge===$e?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function S(A,x){let D;return A?x===null||x===Cn||x===Yr?D=i.DEPTH24_STENCIL8:x===un?D=i.DEPTH32F_STENCIL8:x===Zr&&(D=i.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Cn||x===Yr?D=i.DEPTH_COMPONENT24:x===un?D=i.DEPTH_COMPONENT32F:x===Zr&&(D=i.DEPTH_COMPONENT16),D}function R(A,x){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==mt&&A.minFilter!==it?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function w(A){let x=A.target;x.removeEventListener("dispose",w),y(x),x.isVideoTexture&&u.delete(x)}function C(A){let x=A.target;x.removeEventListener("dispose",C),H(x)}function y(A){let x=n.get(A);if(x.__webglInit===void 0)return;let D=A.source,Y=f.get(D);if(Y){let j=Y[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&T(A),Object.keys(Y).length===0&&f.delete(D)}n.remove(A)}function T(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let D=A.source,Y=f.get(D);delete Y[x.__cacheKey],a.memory.textures--}function H(A){let x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let j=0;j<x.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(x.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let D=A.textures;for(let Y=0,j=D.length;Y<j;Y++){let q=n.get(D[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(D[Y])}n.remove(A)}let E=0;function z(){E=0}function V(){let A=E;return A>=r.maxTextures&&Te("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),E+=1,A}function W(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function k(A,x){let D=n.get(A);if(A.isVideoTexture&&Qe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&D.__version!==A.version){let Y=A.image;if(Y===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(D,A,x);return}}else A.isExternalTexture&&(D.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function F(A,x){let D=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version){Z(D,A,x);return}else A.isExternalTexture&&(D.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function O(A,x){let D=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version){Z(D,A,x);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function $(A,x){let D=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&D.__version!==A.version){ee(D,A,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}let K={[Un]:i.REPEAT,[Kt]:i.CLAMP_TO_EDGE,[Si]:i.MIRRORED_REPEAT},ue={[mt]:i.NEAREST,[qr]:i.NEAREST_MIPMAP_NEAREST,[oi]:i.NEAREST_MIPMAP_LINEAR,[it]:i.LINEAR,[Pi]:i.LINEAR_MIPMAP_NEAREST,[jt]:i.LINEAR_MIPMAP_LINEAR},me={[md]:i.NEVER,[_d]:i.ALWAYS,[gd]:i.LESS,[Dl]:i.LEQUAL,[xd]:i.EQUAL,[Nl]:i.GEQUAL,[vd]:i.GREATER,[yd]:i.NOTEQUAL};function ce(A,x){if(x.type===un&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===it||x.magFilter===Pi||x.magFilter===oi||x.magFilter===jt||x.minFilter===it||x.minFilter===Pi||x.minFilter===oi||x.minFilter===jt)&&Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,K[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,K[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,K[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ue[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ue[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,me[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===mt||x.minFilter!==oi&&x.minFilter!==jt||x.type===un&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ne(A,x){let D=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",w));let Y=x.source,j=f.get(Y);j===void 0&&(j={},f.set(Y,j));let q=W(x);if(q!==A.__cacheKey){j[q]===void 0&&(j[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),j[q].usedTimes++;let ge=j[A.__cacheKey];ge!==void 0&&(j[A.__cacheKey].usedTimes--,ge.usedTimes===0&&T(x)),A.__cacheKey=q,A.__webglTexture=j[q].texture}return D}function ot(A,x,D){return Math.floor(Math.floor(A/D)/x)}function Ke(A,x,D,Y){let q=A.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,D,Y,x.data);else{q.sort((J,te)=>J.start-te.start);let ge=0;for(let J=1;J<q.length;J++){let te=q[ge],xe=q[J],ye=te.start+te.count,fe=ot(xe.start,x.width,4),He=ot(te.start,x.width,4);xe.start<=ye+1&&fe===He&&ot(xe.start+xe.count-1,x.width,4)===fe?te.count=Math.max(te.count,xe.start+xe.count-te.start):(++ge,q[ge]=xe)}q.length=ge+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let J=0,te=q.length;J<te;J++){let xe=q[J],ye=Math.floor(xe.start/4),fe=Math.ceil(xe.count/4),He=ye%x.width,L=Math.floor(ye/x.width),se=fe,ne=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,He,L,se,ne,D,Y,x.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function Z(A,x,D){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let j=Ne(A,x),q=x.source;t.bindTexture(Y,A.__webglTexture,i.TEXTURE0+D);let ge=n.get(q);if(q.version!==ge.__version||j===!0){t.activeTexture(i.TEXTURE0+D);let re=Xe.getPrimaries(Xe.workingColorSpace),Ee=x.colorSpace===li?null:Xe.getPrimaries(x.colorSpace),De=x.colorSpace===li||re===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let J=v(x.image,!1,r.maxTextureSize);J=ut(x,J);let te=s.convert(x.format,x.colorSpace),xe=s.convert(x.type),ye=b(x.internalFormat,te,xe,x.colorSpace,x.isVideoTexture);ce(Y,x);let fe,He=x.mipmaps,L=x.isVideoTexture!==!0,se=ge.__version===void 0||j===!0,ne=q.dataReady,pe=R(x,J);if(x.isDepthTexture)ye=S(x.format===Ii,x.type),se&&(L?t.texStorage2D(i.TEXTURE_2D,1,ye,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,ye,J.width,J.height,0,te,xe,null));else if(x.isDataTexture)if(He.length>0){L&&se&&t.texStorage2D(i.TEXTURE_2D,pe,ye,He[0].width,He[0].height);for(let Q=0,X=He.length;Q<X;Q++)fe=He[Q],L?ne&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,fe.width,fe.height,te,xe,fe.data):t.texImage2D(i.TEXTURE_2D,Q,ye,fe.width,fe.height,0,te,xe,fe.data);x.generateMipmaps=!1}else L?(se&&t.texStorage2D(i.TEXTURE_2D,pe,ye,J.width,J.height),ne&&Ke(x,J,te,xe)):t.texImage2D(i.TEXTURE_2D,0,ye,J.width,J.height,0,te,xe,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ye,He[0].width,He[0].height,J.depth);for(let Q=0,X=He.length;Q<X;Q++)if(fe=He[Q],x.format!==Nt)if(te!==null)if(L){if(ne)if(x.layerUpdates.size>0){let ve=Au(fe.width,fe.height,x.format,x.type);for(let Fe of x.layerUpdates){let ht=fe.data.subarray(Fe*ve/fe.data.BYTES_PER_ELEMENT,(Fe+1)*ve/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Fe,fe.width,fe.height,1,te,ht)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,fe.width,fe.height,J.depth,te,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,ye,fe.width,fe.height,J.depth,0,fe.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,fe.width,fe.height,J.depth,te,xe,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,ye,fe.width,fe.height,J.depth,0,te,xe,fe.data)}else{L&&se&&t.texStorage2D(i.TEXTURE_2D,pe,ye,He[0].width,He[0].height);for(let Q=0,X=He.length;Q<X;Q++)fe=He[Q],x.format!==Nt?te!==null?L?ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,fe.width,fe.height,te,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,ye,fe.width,fe.height,0,fe.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ne&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,fe.width,fe.height,te,xe,fe.data):t.texImage2D(i.TEXTURE_2D,Q,ye,fe.width,fe.height,0,te,xe,fe.data)}else if(x.isDataArrayTexture)if(L){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ye,J.width,J.height,J.depth),ne)if(x.layerUpdates.size>0){let Q=Au(J.width,J.height,x.format,x.type);for(let X of x.layerUpdates){let ve=J.data.subarray(X*Q/J.data.BYTES_PER_ELEMENT,(X+1)*Q/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,J.width,J.height,1,te,xe,ve)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,te,xe,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,J.width,J.height,J.depth,0,te,xe,J.data);else if(x.isData3DTexture)L?(se&&t.texStorage3D(i.TEXTURE_3D,pe,ye,J.width,J.height,J.depth),ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,te,xe,J.data)):t.texImage3D(i.TEXTURE_3D,0,ye,J.width,J.height,J.depth,0,te,xe,J.data);else if(x.isFramebufferTexture){if(se)if(L)t.texStorage2D(i.TEXTURE_2D,pe,ye,J.width,J.height);else{let Q=J.width,X=J.height;for(let ve=0;ve<pe;ve++)t.texImage2D(i.TEXTURE_2D,ve,ye,Q,X,0,te,xe,null),Q>>=1,X>>=1}}else if(He.length>0){if(L&&se){let Q=Me(He[0]);t.texStorage2D(i.TEXTURE_2D,pe,ye,Q.width,Q.height)}for(let Q=0,X=He.length;Q<X;Q++)fe=He[Q],L?ne&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,te,xe,fe):t.texImage2D(i.TEXTURE_2D,Q,ye,te,xe,fe);x.generateMipmaps=!1}else if(L){if(se){let Q=Me(J);t.texStorage2D(i.TEXTURE_2D,pe,ye,Q.width,Q.height)}ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te,xe,J)}else t.texImage2D(i.TEXTURE_2D,0,ye,te,xe,J);g(x)&&m(Y),ge.__version=q.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ee(A,x,D){if(x.image.length!==6)return;let Y=Ne(A,x),j=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+D);let q=n.get(j);if(j.version!==q.__version||Y===!0){t.activeTexture(i.TEXTURE0+D);let ge=Xe.getPrimaries(Xe.workingColorSpace),re=x.colorSpace===li?null:Xe.getPrimaries(x.colorSpace),Ee=x.colorSpace===li||ge===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let De=x.isCompressedTexture||x.image[0].isCompressedTexture,J=x.image[0]&&x.image[0].isDataTexture,te=[];for(let X=0;X<6;X++)!De&&!J?te[X]=v(x.image[X],!0,r.maxCubemapSize):te[X]=J?x.image[X].image:x.image[X],te[X]=ut(x,te[X]);let xe=te[0],ye=s.convert(x.format,x.colorSpace),fe=s.convert(x.type),He=b(x.internalFormat,ye,fe,x.colorSpace),L=x.isVideoTexture!==!0,se=q.__version===void 0||Y===!0,ne=j.dataReady,pe=R(x,xe);ce(i.TEXTURE_CUBE_MAP,x);let Q;if(De){L&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,He,xe.width,xe.height);for(let X=0;X<6;X++){Q=te[X].mipmaps;for(let ve=0;ve<Q.length;ve++){let Fe=Q[ve];x.format!==Nt?ye!==null?L?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve,0,0,Fe.width,Fe.height,ye,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve,He,Fe.width,Fe.height,0,Fe.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve,0,0,Fe.width,Fe.height,ye,fe,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve,He,Fe.width,Fe.height,0,ye,fe,Fe.data)}}}else{if(Q=x.mipmaps,L&&se){Q.length>0&&pe++;let X=Me(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,He,X.width,X.height)}for(let X=0;X<6;X++)if(J){L?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,te[X].width,te[X].height,ye,fe,te[X].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,He,te[X].width,te[X].height,0,ye,fe,te[X].data);for(let ve=0;ve<Q.length;ve++){let ht=Q[ve].image[X].image;L?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve+1,0,0,ht.width,ht.height,ye,fe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve+1,He,ht.width,ht.height,0,ye,fe,ht.data)}}else{L?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ye,fe,te[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,He,ye,fe,te[X]);for(let ve=0;ve<Q.length;ve++){let Fe=Q[ve];L?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve+1,0,0,ye,fe,Fe.image[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ve+1,He,ye,fe,Fe.image[X])}}}g(x)&&m(i.TEXTURE_CUBE_MAP),q.__version=j.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ie(A,x,D,Y,j,q){let ge=s.convert(D.format,D.colorSpace),re=s.convert(D.type),Ee=b(D.internalFormat,ge,re,D.colorSpace),De=n.get(x),J=n.get(D);if(J.__renderTarget=x,!De.__hasExternalTextures){let te=Math.max(1,x.width>>q),xe=Math.max(1,x.height>>q);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,q,Ee,te,xe,x.depth,0,ge,re,null):t.texImage2D(j,q,Ee,te,xe,0,ge,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,J.__webglTexture,0,I(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,J.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(A,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let Y=x.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,q=S(x.stencilBuffer,j),ge=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(x),q,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(x),q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,A)}else{let Y=x.textures;for(let j=0;j<Y.length;j++){let q=Y[j],ge=s.convert(q.format,q.colorSpace),re=s.convert(q.type),Ee=b(q.internalFormat,ge,re,q.colorSpace);Rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I(x),Ee,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,I(x),Ee,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(A,x,D){let Y=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(x.depthTexture);if(j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y){if(j.__webglInit===void 0&&(j.__webglInit=!0,x.depthTexture.addEventListener("dispose",w)),j.__webglTexture===void 0){j.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ce(i.TEXTURE_CUBE_MAP,x.depthTexture);let De=s.convert(x.depthTexture.format),J=s.convert(x.depthTexture.type),te;x.depthTexture.format===Fn?te=i.DEPTH_COMPONENT24:x.depthTexture.format===Ii&&(te=i.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,te,x.width,x.height,0,De,J,null)}}else k(x.depthTexture,0);let q=j.__webglTexture,ge=I(x),re=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,Ee=x.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Fn)Rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,re,q,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,re,q,0);else if(x.depthTexture.format===Ii)Rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,re,q,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,re,q,0);else throw new Error("Unknown depthTexture format")}function Le(A){let x=n.get(A),D=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let Y=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=Y}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(D)for(let Y=0;Y<6;Y++)Re(x.__webglFramebuffer[Y],A,Y);else{let Y=A.texture.mipmaps;Y&&Y.length>0?Re(x.__webglFramebuffer[0],A,0):Re(x.__webglFramebuffer,A,0)}else if(D){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ue(x.__webglDepthbuffer[Y],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}else{let Y=A.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ue(x.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(A,x,D){let Y=n.get(A);x!==void 0&&ie(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Le(A)}function qe(A){let x=A.texture,D=n.get(A),Y=n.get(x);A.addEventListener("dispose",C);let j=A.textures,q=A.isWebGLCubeRenderTarget===!0,ge=j.length>1;if(ge||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),q){D.__webglFramebuffer=[];for(let re=0;re<6;re++)if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[re]=[];for(let Ee=0;Ee<x.mipmaps.length;Ee++)D.__webglFramebuffer[re][Ee]=i.createFramebuffer()}else D.__webglFramebuffer[re]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let re=0;re<x.mipmaps.length;re++)D.__webglFramebuffer[re]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(ge)for(let re=0,Ee=j.length;re<Ee;re++){let De=n.get(j[re]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Rt(A)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let re=0;re<j.length;re++){let Ee=j[re];D.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[re]);let De=s.convert(Ee.format,Ee.colorSpace),J=s.convert(Ee.type),te=b(Ee.internalFormat,De,J,Ee.colorSpace,A.isXRRenderTarget===!0),xe=I(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,te,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,D.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(D.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ce(i.TEXTURE_CUBE_MAP,x);for(let re=0;re<6;re++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ee=0;Ee<x.mipmaps.length;Ee++)ie(D.__webglFramebuffer[re][Ee],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ee);else ie(D.__webglFramebuffer[re],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);g(x)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let re=0,Ee=j.length;re<Ee;re++){let De=j[re],J=n.get(De),te=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(te=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,J.__webglTexture),ce(te,De),ie(D.__webglFramebuffer,A,De,i.COLOR_ATTACHMENT0+re,te,0),g(De)&&m(te)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,Y.__webglTexture),ce(re,x),x.mipmaps&&x.mipmaps.length>0)for(let Ee=0;Ee<x.mipmaps.length;Ee++)ie(D.__webglFramebuffer[Ee],A,x,i.COLOR_ATTACHMENT0,re,Ee);else ie(D.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,re,0);g(x)&&m(re),t.unbindTexture()}A.depthBuffer&&Le(A)}function et(A){let x=A.textures;for(let D=0,Y=x.length;D<Y;D++){let j=x[D];if(g(j)){let q=_(A),ge=n.get(j).__webglTexture;t.bindTexture(q,ge),m(q),t.unbindTexture()}}}let lt=[],ke=[];function St(A){if(A.samples>0){if(Rt(A)===!1){let x=A.textures,D=A.width,Y=A.height,j=i.COLOR_BUFFER_BIT,q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(A),re=x.length>1;if(re)for(let De=0;De<x.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);let Ee=A.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let De=0;De<x.length;De++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[De]);let J=n.get(x[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,D,Y,0,0,D,Y,j,i.NEAREST),l===!0&&(lt.length=0,ke.length=0,lt.push(i.COLOR_ATTACHMENT0+De),A.depthBuffer&&A.resolveDepthBuffer===!1&&(lt.push(q),ke.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ke)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let De=0;De<x.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,ge.__webglColorRenderbuffer[De]);let J=n.get(x[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,J,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function I(A){return Math.min(r.maxSamples,A.samples)}function Rt(A){let x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Qe(A){let x=a.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function ut(A,x){let D=A.colorSpace,Y=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||D!==kt&&D!==li&&(Xe.getTransfer(D)===$e?(Y!==Nt||j!==Xt)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ce("WebGLTextures: Unsupported texture color space:",D)),x}function Me(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=z,this.setTexture2D=k,this.setTexture2DArray=F,this.setTexture3D=O,this.setTextureCube=$,this.rebindTextures=bt,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Rt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function o_(i,e){function t(n,r=li){let s,a=Xe.getTransfer(r);if(n===Xt)return i.UNSIGNED_BYTE;if(n===Zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===du)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uu)return i.BYTE;if(n===hu)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===qo)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===pu)return i.ALPHA;if(n===ca)return i.RGB;if(n===Nt)return i.RGBA;if(n===Fn)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===jo)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===ir)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===Qo)return i.RGBA_INTEGER;if(n===ua||n===ha||n===fa||n===da)if(a===$e)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===el||n===tl||n===nl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$o)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===il||n===rl)return a===$e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===sl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===al)return s.COMPRESSED_R11_EAC;if(n===ol)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ll)return s.COMPRESSED_RG11_EAC;if(n===cl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===yl||n===_l||n===Ml||n===bl||n===Sl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ul)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return a===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Al||n===wl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Tl)return a===$e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Rl||n===Cl||n===Pl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===El)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends On{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding!="undefined",g=new zu,m={},_=t.getContextAttributes(),b=null,S=null,R=[],w=[],C=new he,y=null,T=new xt;T.viewport=new ft;let H=new xt;H.viewport=new ft;let E=[T,H],z=new Vo,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=R[Z];return ee===void 0&&(ee=new Dr,R[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=R[Z];return ee===void 0&&(ee=new Dr,R[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=R[Z];return ee===void 0&&(ee=new Dr,R[Z]=ee),ee.getHandSpace()};function k(Z){let ee=w.indexOf(Z.inputSource);if(ee===-1)return;let ie=R[ee];ie!==void 0&&(ie.update(Z.inputSource,Z.frame,c||a),ie.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",O);for(let Z=0;Z<R.length;Z++){let ee=w[Z];ee!==null&&(w[Z]=null,R[Z].disconnect(ee))}V=null,W=null,g.reset();for(let Z in m)delete m[Z];e.setRenderTarget(b),d=null,f=null,h=null,r=null,S=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",F),r.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Ue=null,Re=null;_.depth&&(Re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=_.stencil?Ii:Fn,Ue=_.stencil?Yr:Cn);let Le={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Le),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new an(f.textureWidth,f.textureHeight,{format:Nt,type:Xt,depthTexture:new wi(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new an(d.framebufferWidth,d.framebufferHeight,{format:Nt,type:Xt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ke.setContext(r),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(Z){for(let ee=0;ee<Z.removed.length;ee++){let ie=Z.removed[ee],Ue=w.indexOf(ie);Ue>=0&&(w[Ue]=null,R[Ue].disconnect(ie))}for(let ee=0;ee<Z.added.length;ee++){let ie=Z.added[ee],Ue=w.indexOf(ie);if(Ue===-1){for(let Le=0;Le<R.length;Le++)if(Le>=w.length){w.push(ie),Ue=Le;break}else if(w[Le]===null){w[Le]=ie,Ue=Le;break}if(Ue===-1)break}let Re=R[Ue];Re&&Re.connect(ie)}}let $=new P,K=new P;function ue(Z,ee,ie){$.setFromMatrixPosition(ee.matrixWorld),K.setFromMatrixPosition(ie.matrixWorld);let Ue=$.distanceTo(K),Re=ee.projectionMatrix.elements,Le=ie.projectionMatrix.elements,bt=Re[14]/(Re[10]-1),qe=Re[14]/(Re[10]+1),et=(Re[9]+1)/Re[5],lt=(Re[9]-1)/Re[5],ke=(Re[8]-1)/Re[0],St=(Le[8]+1)/Le[0],I=bt*ke,Rt=bt*St,Qe=Ue/(-ke+St),ut=Qe*-ke;if(ee.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ut),Z.translateZ(Qe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Re[10]===-1)Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Me=bt+Qe,A=qe+Qe,x=I-ut,D=Rt+(Ue-ut),Y=et*qe/A*Me,j=lt*qe/A*Me;Z.projectionMatrix.makePerspective(x,D,Y,j,Me,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function me(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ee=Z.near,ie=Z.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(ie=g.depthFar)),z.near=H.near=T.near=ee,z.far=H.far=T.far=ie,(V!==z.near||W!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),V=z.near,W=z.far),z.layers.mask=Z.layers.mask|6,T.layers.mask=z.layers.mask&-5,H.layers.mask=z.layers.mask&-3;let Ue=Z.parent,Re=z.cameras;me(z,Ue);for(let Le=0;Le<Re.length;Le++)me(Re[Le],Ue);Re.length===2?ue(z,T,H):z.projectionMatrix.copy(T.projectionMatrix),ce(Z,z,Ue)};function ce(Z,ee,ie){ie===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy(ie.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Yi*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(Z){return m[Z]};let Ne=null;function ot(Z,ee){if(u=ee.getViewerPose(c||a),p=ee,u!==null){let ie=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Ue=!1;ie.length!==z.cameras.length&&(z.cameras.length=0,Ue=!0);for(let qe=0;qe<ie.length;qe++){let et=ie[qe],lt=null;if(d!==null)lt=d.getViewport(et);else{let St=h.getViewSubImage(f,et);lt=St.viewport,qe===0&&(e.setRenderTargetTextures(S,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(S))}let ke=E[qe];ke===void 0&&(ke=new xt,ke.layers.enable(qe),ke.viewport=new ft,E[qe]=ke),ke.matrix.fromArray(et.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(et.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(lt.x,lt.y,lt.width,lt.height),qe===0&&(z.matrix.copy(ke.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ue===!0&&z.cameras.push(ke)}let Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let qe=h.getDepthInformation(ie[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,r.renderState)}if(Re&&Re.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let qe=0;qe<ie.length;qe++){let et=ie[qe].camera;if(et){let lt=m[et];lt||(lt=new Vs,m[et]=lt);let ke=h.getCameraImage(et);lt.sourceTexture=ke}}}}for(let ie=0;ie<R.length;ie++){let Ue=w[ie],Re=R[ie];Ue!==null&&Re!==void 0&&Re.update(Ue,ee,c||a)}Ne&&Ne(Z,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}let Ke=new tp;Ke.setAnimationLoop(ot),this.setAnimationLoop=function(Z){Ne=Z},this.dispose=function(){}}},ar=new En,u_=new Pe;function h_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,bu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,_,b,S){m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),h(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Yt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Yt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,S=_.envMapRotation;b&&(g.envMap.value=b,ar.copy(S),ar.x*=-1,ar.y*=-1,ar.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),g.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(ar)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function f_(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let S=b.program;n.uniformBlockBinding(_,S)}function c(_,b){let S=r[_.id];S===void 0&&(p(_),S=u(_),r[_.id]=S,_.addEventListener("dispose",g));let R=b.program;n.updateUBOMapping(_,R);let w=e.render.frame;s[_.id]!==w&&(f(_),s[_.id]=w)}function u(_){let b=h();_.__bindingPointIndex=b;let S=i.createBuffer(),R=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Ce("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let b=r[_.id],S=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,C=S.length;w<C;w++){let y=Array.isArray(S[w])?S[w]:[S[w]];for(let T=0,H=y.length;T<H;T++){let E=y[T];if(d(E,w,T,R)===!0){let z=E.__offset,V=Array.isArray(E.value)?E.value:[E.value],W=0;for(let k=0;k<V.length;k++){let F=V[k],O=v(F);typeof F=="number"||typeof F=="boolean"?(E.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,z+W,E.__data)):F.isMatrix3?(E.__data[0]=F.elements[0],E.__data[1]=F.elements[1],E.__data[2]=F.elements[2],E.__data[3]=0,E.__data[4]=F.elements[3],E.__data[5]=F.elements[4],E.__data[6]=F.elements[5],E.__data[7]=0,E.__data[8]=F.elements[6],E.__data[9]=F.elements[7],E.__data[10]=F.elements[8],E.__data[11]=0):(F.toArray(E.__data,W),W+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,b,S,R){let w=_.value,C=b+"_"+S;if(R[C]===void 0)return typeof w=="number"||typeof w=="boolean"?R[C]=w:R[C]=w.clone(),!0;{let y=R[C];if(typeof w=="number"||typeof w=="boolean"){if(y!==w)return R[C]=w,!0}else if(y.equals(w)===!1)return y.copy(w),!0}return!1}function p(_){let b=_.uniforms,S=0,R=16;for(let C=0,y=b.length;C<y;C++){let T=Array.isArray(b[C])?b[C]:[b[C]];for(let H=0,E=T.length;H<E;H++){let z=T[H],V=Array.isArray(z.value)?z.value:[z.value];for(let W=0,k=V.length;W<k;W++){let F=V[W],O=v(F),$=S%R,K=$%O.boundary,ue=$+K;S+=K,ue!==0&&R-ue<O.storage&&(S+=R-ue),z.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=O.storage}}}let w=S%R;return w>0&&(S+=R-w),_.__size=S,_.__cache={},this}function v(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Te("WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let S=a.indexOf(b.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function m(){for(let _ in r)i.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:l,update:c,dispose:m}}var d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function p_(){return Hn===null&&(Hn=new dn(d_,16,16,ir,gn),Hn.name="DFG_LUT",Hn.minFilter=it,Hn.magFilter=it,Hn.wrapS=Kt,Hn.wrapT=Kt,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var Qr=class{constructor(e={}){let{canvas:t=Md(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Xt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,g=new Set([Qo,Jo,Ko]),m=new Set([Xt,Cn,Zr,Yr,Zo,Yo]),_=new Uint32Array(4),b=new Int32Array(4),S=null,R=null,w=[],C=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,H=!1;this._outputColorSpace=pt;let E=0,z=0,V=null,W=-1,k=null,F=new ft,O=new ft,$=null,K=new Ie(0),ue=0,me=t.width,ce=t.height,Ne=1,ot=null,Ke=null,Z=new ft(0,0,me,ce),ee=new ft(0,0,me,ce),ie=!1,Ue=new Br,Re=!1,Le=!1,bt=new Pe,qe=new P,et=new ft,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function St(){return V===null?Ne:1}let I=n;function Rt(M,N){return t.getContext(M,N)}try{let M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ht,!1),I===null){let N="webgl2";if(I=Rt(N,M),I===null)throw Rt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw Ce("WebGLRenderer: "+M.message),M}let Qe,ut,Me,A,x,D,Y,j,q,ge,re,Ee,De,J,te,xe,ye,fe,He,L,se,ne,pe;function Q(){Qe=new bv(I),Qe.init(),se=new o_(I,Qe),ut=new pv(I,Qe,e,se),Me=new s_(I,Qe),ut.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),A=new Av(I),x=new Xy,D=new a_(I,Qe,Me,x,ut,se,A),Y=new Mv(T),j=new Pg(I),ne=new fv(I,j),q=new Sv(I,j,A,ne),ge=new Ev(I,q,j,ne,A),fe=new wv(I,ut,D),te=new mv(x),re=new Wy(T,Y,Qe,ut,ne,te),Ee=new h_(T,x),De=new Zy,J=new $y(Qe),ye=new hv(T,Y,Me,ge,p,l),xe=new r_(T,ge,ut),pe=new f_(I,A,ut,Me),He=new dv(I,Qe,A),L=new Tv(I,Qe,A),A.programs=re.programs,T.capabilities=ut,T.extensions=Qe,T.properties=x,T.renderLists=De,T.shadowMap=xe,T.state=Me,T.info=A}Q(),v!==Xt&&(y=new Cv(v,t.width,t.height,r,s));let X=new Vu(T,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=Qe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Qe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Ne},this.setPixelRatio=function(M){M!==void 0&&(Ne=M,this.setSize(me,ce,!1))},this.getSize=function(M){return M.set(me,ce)},this.setSize=function(M,N,G=!0){if(X.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}me=M,ce=N,t.width=Math.floor(M*Ne),t.height=Math.floor(N*Ne),G===!0&&(t.style.width=M+"px",t.style.height=N+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(me*Ne,ce*Ne).floor()},this.setDrawingBufferSize=function(M,N,G){me=M,ce=N,Ne=G,t.width=Math.floor(M*G),t.height=Math.floor(N*G),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(v===Xt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(F)},this.getViewport=function(M){return M.copy(Z)},this.setViewport=function(M,N,G,B){M.isVector4?Z.set(M.x,M.y,M.z,M.w):Z.set(M,N,G,B),Me.viewport(F.copy(Z).multiplyScalar(Ne).round())},this.getScissor=function(M){return M.copy(ee)},this.setScissor=function(M,N,G,B){M.isVector4?ee.set(M.x,M.y,M.z,M.w):ee.set(M,N,G,B),Me.scissor(O.copy(ee).multiplyScalar(Ne).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(M){Me.setScissorTest(ie=M)},this.setOpaqueSort=function(M){ot=M},this.setTransparentSort=function(M){Ke=M},this.getClearColor=function(M){return M.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,G=!0){let B=0;if(M){let U=!1;if(V!==null){let oe=V.texture.format;U=g.has(oe)}if(U){let oe=V.texture.type,de=m.has(oe),le=ye.getClearColor(),_e=ye.getClearAlpha(),Ae=le.r,Oe=le.g,Ge=le.b;de?(_[0]=Ae,_[1]=Oe,_[2]=Ge,_[3]=_e,I.clearBufferuiv(I.COLOR,0,_)):(b[0]=Ae,b[1]=Oe,b[2]=Ge,b[3]=_e,I.clearBufferiv(I.COLOR,0,b))}else B|=I.COLOR_BUFFER_BIT}N&&(B|=I.DEPTH_BUFFER_BIT),G&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ht,!1),ye.dispose(),De.dispose(),J.dispose(),x.dispose(),Y.dispose(),ge.dispose(),ne.dispose(),pe.dispose(),re.dispose(),X.dispose(),X.removeEventListener("sessionstart",wh),X.removeEventListener("sessionend",Eh),Ui.stop()};function ve(M){M.preventDefault(),Rs("WebGLRenderer: Context Lost."),H=!0}function Fe(){Rs("WebGLRenderer: Context Restored."),H=!1;let M=A.autoReset,N=xe.enabled,G=xe.autoUpdate,B=xe.needsUpdate,U=xe.type;Q(),A.autoReset=M,xe.enabled=N,xe.autoUpdate=G,xe.needsUpdate=B,xe.type=U}function ht(M){Ce("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function tt(M){let N=M.target;N.removeEventListener("dispose",tt),Xn(N)}function Xn(M){qn(M),x.remove(M)}function qn(M){let N=x.get(M).programs;N!==void 0&&(N.forEach(function(G){re.releaseProgram(G)}),M.isShaderMaterial&&re.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,G,B,U,oe){N===null&&(N=lt);let de=U.isMesh&&U.matrixWorld.determinant()<0,le=Lp(M,N,G,B,U);Me.setMaterial(B,de);let _e=G.index,Ae=1;if(B.wireframe===!0){if(_e=q.getWireframeAttribute(G),_e===void 0)return;Ae=2}let Oe=G.drawRange,Ge=G.attributes.position,we=Oe.start*Ae,rt=(Oe.start+Oe.count)*Ae;oe!==null&&(we=Math.max(we,oe.start*Ae),rt=Math.min(rt,(oe.start+oe.count)*Ae)),_e!==null?(we=Math.max(we,0),rt=Math.min(rt,_e.count)):Ge!=null&&(we=Math.max(we,0),rt=Math.min(rt,Ge.count));let Tt=rt-we;if(Tt<0||Tt===1/0)return;ne.setup(U,B,le,G,_e);let Mt,st=He;if(_e!==null&&(Mt=j.get(_e),st=L,st.setIndex(Mt)),U.isMesh)B.wireframe===!0?(Me.setLineWidth(B.wireframeLinewidth*St()),st.setMode(I.LINES)):st.setMode(I.TRIANGLES);else if(U.isLine){let Ht=B.linewidth;Ht===void 0&&(Ht=1),Me.setLineWidth(Ht*St()),U.isLineSegments?st.setMode(I.LINES):U.isLineLoop?st.setMode(I.LINE_LOOP):st.setMode(I.LINE_STRIP)}else U.isPoints?st.setMode(I.POINTS):U.isSprite&&st.setMode(I.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Cs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))st.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ht=U._multiDrawStarts,be=U._multiDrawCounts,nn=U._multiDrawCount,je=_e?j.get(_e).bytesPerElement:1,yn=x.get(B).currentProgram.getUniforms();for(let In=0;In<nn;In++)yn.setValue(I,"_gl_DrawID",In),st.render(Ht[In]/je,be[In])}else if(U.isInstancedMesh)st.renderInstances(we,Tt,U.count);else if(G.isInstancedBufferGeometry){let Ht=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,be=Math.min(G.instanceCount,Ht);st.renderInstances(we,Tt,be)}else st.render(we,Tt)};function Ah(M,N,G){M.transparent===!0&&M.side===tn&&M.forceSinglePass===!1?(M.side=Yt,M.needsUpdate=!0,wa(M,N,G),M.side=wn,M.needsUpdate=!0,wa(M,N,G),M.side=tn):wa(M,N,G)}this.compile=function(M,N,G=null){G===null&&(G=M),R=J.get(G),R.init(N),C.push(R),G.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(R.pushLight(U),U.castShadow&&R.pushShadow(U))}),M!==G&&M.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(R.pushLight(U),U.castShadow&&R.pushShadow(U))}),R.setupLights();let B=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let oe=U.material;if(oe)if(Array.isArray(oe))for(let de=0;de<oe.length;de++){let le=oe[de];Ah(le,G,U),B.add(le)}else Ah(oe,G,U),B.add(oe)}),R=C.pop(),B},this.compileAsync=function(M,N,G=null){let B=this.compile(M,N,G);return new Promise(U=>{function oe(){if(B.forEach(function(de){x.get(de).currentProgram.isReady()&&B.delete(de)}),B.size===0){U(M);return}setTimeout(oe,10)}Qe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let nc=null;function Ip(M){nc&&nc(M)}function wh(){Ui.stop()}function Eh(){Ui.start()}let Ui=new tp;Ui.setAnimationLoop(Ip),typeof self!="undefined"&&Ui.setContext(self),this.setAnimationLoop=function(M){nc=M,X.setAnimationLoop(M),M===null?Ui.stop():Ui.start()},X.addEventListener("sessionstart",wh),X.addEventListener("sessionend",Eh),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;let G=X.enabled===!0&&X.isPresenting===!0,B=y!==null&&(V===null||G)&&y.begin(T,V);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,N,V),R=J.get(M,C.length),R.init(N),C.push(R),bt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ue.setFromProjectionMatrix(bt,An,N.reversedDepth),Le=this.localClippingEnabled,Re=te.init(this.clippingPlanes,Le),S=De.get(M,w.length),S.init(),w.push(S),X.enabled===!0&&X.isPresenting===!0){let de=T.xr.getDepthSensingMesh();de!==null&&ic(de,N,-1/0,T.sortObjects)}ic(M,N,0,T.sortObjects),S.finish(),T.sortObjects===!0&&S.sort(ot,Ke),ke=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,ke&&ye.addToRenderList(S,M),this.info.render.frame++,Re===!0&&te.beginShadows();let U=R.state.shadowsArray;if(xe.render(U,M,N),Re===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset(),(B&&y.hasRenderPass())===!1){let de=S.opaque,le=S.transmissive;if(R.setupLights(),N.isArrayCamera){let _e=N.cameras;if(le.length>0)for(let Ae=0,Oe=_e.length;Ae<Oe;Ae++){let Ge=_e[Ae];Ch(de,le,M,Ge)}ke&&ye.render(M);for(let Ae=0,Oe=_e.length;Ae<Oe;Ae++){let Ge=_e[Ae];Rh(S,M,Ge,Ge.viewport)}}else le.length>0&&Ch(de,le,M,N),ke&&ye.render(M),Rh(S,M,N)}V!==null&&z===0&&(D.updateMultisampleRenderTarget(V),D.updateRenderTargetMipmap(V)),B&&y.end(T),M.isScene===!0&&M.onAfterRender(T,M,N),ne.resetDefaultState(),W=-1,k=null,C.pop(),C.length>0?(R=C[C.length-1],Re===!0&&te.setGlobalState(T.clippingPlanes,R.state.camera)):R=null,w.pop(),w.length>0?S=w[w.length-1]:S=null};function ic(M,N,G,B){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)R.pushLight(M),M.castShadow&&R.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Ue.intersectsSprite(M)){B&&et.setFromMatrixPosition(M.matrixWorld).applyMatrix4(bt);let de=ge.update(M),le=M.material;le.visible&&S.push(M,de,le,G,et.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Ue.intersectsObject(M))){let de=ge.update(M),le=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),et.copy(M.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),et.copy(de.boundingSphere.center)),et.applyMatrix4(M.matrixWorld).applyMatrix4(bt)),Array.isArray(le)){let _e=de.groups;for(let Ae=0,Oe=_e.length;Ae<Oe;Ae++){let Ge=_e[Ae],we=le[Ge.materialIndex];we&&we.visible&&S.push(M,de,we,G,et.z,Ge)}}else le.visible&&S.push(M,de,le,G,et.z,null)}}let oe=M.children;for(let de=0,le=oe.length;de<le;de++)ic(oe[de],N,G,B)}function Rh(M,N,G,B){let{opaque:U,transmissive:oe,transparent:de}=M;R.setupLightsView(G),Re===!0&&te.setGlobalState(T.clippingPlanes,G),B&&Me.viewport(F.copy(B)),U.length>0&&Aa(U,N,G),oe.length>0&&Aa(oe,N,G),de.length>0&&Aa(de,N,G),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ch(M,N,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[B.id]===void 0){let we=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[B.id]=new an(1,1,{generateMipmaps:!0,type:we?gn:Xt,minFilter:jt,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let oe=R.state.transmissionRenderTarget[B.id],de=B.viewport||F;oe.setSize(de.z*T.transmissionResolutionScale,de.w*T.transmissionResolutionScale);let le=T.getRenderTarget(),_e=T.getActiveCubeFace(),Ae=T.getActiveMipmapLevel();T.setRenderTarget(oe),T.getClearColor(K),ue=T.getClearAlpha(),ue<1&&T.setClearColor(16777215,.5),T.clear(),ke&&ye.render(G);let Oe=T.toneMapping;T.toneMapping=cn;let Ge=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),R.setupLightsView(B),Re===!0&&te.setGlobalState(T.clippingPlanes,B),Aa(M,G,B),D.updateMultisampleRenderTarget(oe),D.updateRenderTargetMipmap(oe),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let rt=0,Tt=N.length;rt<Tt;rt++){let Mt=N[rt],{object:st,geometry:Ht,material:be,group:nn}=Mt;if(be.side===tn&&st.layers.test(B.layers)){let je=be.side;be.side=Yt,be.needsUpdate=!0,Ph(st,G,B,Ht,be,nn),be.side=je,be.needsUpdate=!0,we=!0}}we===!0&&(D.updateMultisampleRenderTarget(oe),D.updateRenderTargetMipmap(oe))}T.setRenderTarget(le,_e,Ae),T.setClearColor(K,ue),Ge!==void 0&&(B.viewport=Ge),T.toneMapping=Oe}function Aa(M,N,G){let B=N.isScene===!0?N.overrideMaterial:null;for(let U=0,oe=M.length;U<oe;U++){let de=M[U],{object:le,geometry:_e,group:Ae}=de,Oe=de.material;Oe.allowOverride===!0&&B!==null&&(Oe=B),le.layers.test(G.layers)&&Ph(le,N,G,_e,Oe,Ae)}}function Ph(M,N,G,B,U,oe){M.onBeforeRender(T,N,G,B,U,oe),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(T,N,G,B,M,oe),U.transparent===!0&&U.side===tn&&U.forceSinglePass===!1?(U.side=Yt,U.needsUpdate=!0,T.renderBufferDirect(G,N,B,U,M,oe),U.side=wn,U.needsUpdate=!0,T.renderBufferDirect(G,N,B,U,M,oe),U.side=tn):T.renderBufferDirect(G,N,B,U,M,oe),M.onAfterRender(T,N,G,B,U,oe)}function wa(M,N,G){N.isScene!==!0&&(N=lt);let B=x.get(M),U=R.state.lights,oe=R.state.shadowsArray,de=U.state.version,le=re.getParameters(M,U.state,oe,N,G),_e=re.getProgramCacheKey(le),Ae=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;let Oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=Y.get(M.envMap||B.environment,Oe),B.envMapRotation=B.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ae===void 0&&(M.addEventListener("dispose",tt),Ae=new Map,B.programs=Ae);let Ge=Ae.get(_e);if(Ge!==void 0){if(B.currentProgram===Ge&&B.lightsStateVersion===de)return Lh(M,le),Ge}else le.uniforms=re.getUniforms(M),M.onBeforeCompile(le,T),Ge=re.acquireProgram(le,_e),Ae.set(_e,Ge),B.uniforms=le.uniforms;let we=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(we.clippingPlanes=te.uniform),Lh(M,le),B.needsLights=Np(M),B.lightsStateVersion=de,B.needsLights&&(we.ambientLightColor.value=U.state.ambient,we.lightProbe.value=U.state.probe,we.directionalLights.value=U.state.directional,we.directionalLightShadows.value=U.state.directionalShadow,we.spotLights.value=U.state.spot,we.spotLightShadows.value=U.state.spotShadow,we.rectAreaLights.value=U.state.rectArea,we.ltc_1.value=U.state.rectAreaLTC1,we.ltc_2.value=U.state.rectAreaLTC2,we.pointLights.value=U.state.point,we.pointLightShadows.value=U.state.pointShadow,we.hemisphereLights.value=U.state.hemi,we.directionalShadowMatrix.value=U.state.directionalShadowMatrix,we.spotLightMatrix.value=U.state.spotLightMatrix,we.spotLightMap.value=U.state.spotLightMap,we.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=Ge,B.uniformsList=null,Ge}function Ih(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=Jr.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Lh(M,N){let G=x.get(M);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Lp(M,N,G,B,U){N.isScene!==!0&&(N=lt),D.resetTextureUnits();let oe=N.fog,de=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,le=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:kt,_e=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ae=Y.get(B.envMap||de,_e),Oe=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ge=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),we=!!G.morphAttributes.position,rt=!!G.morphAttributes.normal,Tt=!!G.morphAttributes.color,Mt=cn;B.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Mt=T.toneMapping);let st=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ht=st!==void 0?st.length:0,be=x.get(B),nn=R.state.lights;if(Re===!0&&(Le===!0||M!==k)){let Ot=M===k&&B.id===W;te.setState(B,M,Ot)}let je=!1;B.version===be.__version?(be.needsLights&&be.lightsStateVersion!==nn.state.version||be.outputColorSpace!==le||U.isBatchedMesh&&be.batching===!1||!U.isBatchedMesh&&be.batching===!0||U.isBatchedMesh&&be.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&be.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&be.instancing===!1||!U.isInstancedMesh&&be.instancing===!0||U.isSkinnedMesh&&be.skinning===!1||!U.isSkinnedMesh&&be.skinning===!0||U.isInstancedMesh&&be.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&be.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&be.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&be.instancingMorph===!1&&U.morphTexture!==null||be.envMap!==Ae||B.fog===!0&&be.fog!==oe||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==te.numPlanes||be.numIntersection!==te.numIntersection)||be.vertexAlphas!==Oe||be.vertexTangents!==Ge||be.morphTargets!==we||be.morphNormals!==rt||be.morphColors!==Tt||be.toneMapping!==Mt||be.morphTargetsCount!==Ht)&&(je=!0):(je=!0,be.__version=B.version);let yn=be.currentProgram;je===!0&&(yn=wa(B,N,U));let In=!1,Fi=!1,cr=!1,ct=yn.getUniforms(),Vt=be.uniforms;if(Me.useProgram(yn.program)&&(In=!0,Fi=!0,cr=!0),B.id!==W&&(W=B.id,Fi=!0),In||k!==M){Me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ct.setValue(I,"projectionMatrix",M.projectionMatrix),ct.setValue(I,"viewMatrix",M.matrixWorldInverse);let fi=ct.map.cameraPosition;fi!==void 0&&fi.setValue(I,qe.setFromMatrixPosition(M.matrixWorld)),ut.logarithmicDepthBuffer&&ct.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ct.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),k!==M&&(k=M,Fi=!0,cr=!0)}if(be.needsLights&&(nn.state.directionalShadowMap.length>0&&ct.setValue(I,"directionalShadowMap",nn.state.directionalShadowMap,D),nn.state.spotShadowMap.length>0&&ct.setValue(I,"spotShadowMap",nn.state.spotShadowMap,D),nn.state.pointShadowMap.length>0&&ct.setValue(I,"pointShadowMap",nn.state.pointShadowMap,D)),U.isSkinnedMesh){ct.setOptional(I,U,"bindMatrix"),ct.setOptional(I,U,"bindMatrixInverse");let Ot=U.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),ct.setValue(I,"boneTexture",Ot.boneTexture,D))}U.isBatchedMesh&&(ct.setOptional(I,U,"batchingTexture"),ct.setValue(I,"batchingTexture",U._matricesTexture,D),ct.setOptional(I,U,"batchingIdTexture"),ct.setValue(I,"batchingIdTexture",U._indirectTexture,D),ct.setOptional(I,U,"batchingColorTexture"),U._colorsTexture!==null&&ct.setValue(I,"batchingColorTexture",U._colorsTexture,D));let hi=G.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&fe.update(U,G,yn),(Fi||be.receiveShadow!==U.receiveShadow)&&(be.receiveShadow=U.receiveShadow,ct.setValue(I,"receiveShadow",U.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(Vt.envMapIntensity.value=N.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=p_()),Fi&&(ct.setValue(I,"toneMappingExposure",T.toneMappingExposure),be.needsLights&&Dp(Vt,cr),oe&&B.fog===!0&&Ee.refreshFogUniforms(Vt,oe),Ee.refreshMaterialUniforms(Vt,B,Ne,ce,R.state.transmissionRenderTarget[M.id]),Jr.upload(I,Ih(be),Vt,D)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Jr.upload(I,Ih(be),Vt,D),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ct.setValue(I,"center",U.center),ct.setValue(I,"modelViewMatrix",U.modelViewMatrix),ct.setValue(I,"normalMatrix",U.normalMatrix),ct.setValue(I,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let Ot=B.uniformsGroups;for(let fi=0,ur=Ot.length;fi<ur;fi++){let Dh=Ot[fi];pe.update(Dh,yn),pe.bind(Dh,yn)}}return yn}function Dp(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Np(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(M,N,G){let B=x.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),x.get(M.texture).__webglTexture=N,x.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let G=x.get(M);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let Up=I.createFramebuffer();this.setRenderTarget=function(M,N=0,G=0){V=M,E=N,z=G;let B=null,U=!1,oe=!1;if(M){let le=x.get(M);if(le.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(I.FRAMEBUFFER,le.__webglFramebuffer),F.copy(M.viewport),O.copy(M.scissor),$=M.scissorTest,Me.viewport(F),Me.scissor(O),Me.setScissorTest($),W=-1;return}else if(le.__webglFramebuffer===void 0)D.setupRenderTarget(M);else if(le.__hasExternalTextures)D.rebindTextures(M,x.get(M.texture).__webglTexture,x.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Oe=M.depthTexture;if(le.__boundDepthTexture!==Oe){if(Oe!==null&&x.has(Oe)&&(M.width!==Oe.image.width||M.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(M)}}let _e=M.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(oe=!0);let Ae=x.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ae[N])?B=Ae[N][G]:B=Ae[N],U=!0):M.samples>0&&D.useMultisampledRTT(M)===!1?B=x.get(M).__webglMultisampledFramebuffer:Array.isArray(Ae)?B=Ae[G]:B=Ae,F.copy(M.viewport),O.copy(M.scissor),$=M.scissorTest}else F.copy(Z).multiplyScalar(Ne).floor(),O.copy(ee).multiplyScalar(Ne).floor(),$=ie;if(G!==0&&(B=Up),Me.bindFramebuffer(I.FRAMEBUFFER,B)&&Me.drawBuffers(M,B),Me.viewport(F),Me.scissor(O),Me.setScissorTest($),U){let le=x.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,le.__webglTexture,G)}else if(oe){let le=N;for(let _e=0;_e<M.textures.length;_e++){let Ae=x.get(M.textures[_e]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+_e,Ae.__webglTexture,G,le)}}else if(M!==null&&G!==0){let le=x.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,le.__webglTexture,G)}W=-1},this.readRenderTargetPixels=function(M,N,G,B,U,oe,de,le=0){if(!(M&&M.isWebGLRenderTarget)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=x.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&de!==void 0&&(_e=_e[de]),_e){Me.bindFramebuffer(I.FRAMEBUFFER,_e);try{let Ae=M.textures[le],Oe=Ae.format,Ge=Ae.type;if(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+le),!ut.textureFormatReadable(Oe)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(Ge)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-B&&G>=0&&G<=M.height-U&&I.readPixels(N,G,B,U,se.convert(Oe),se.convert(Ge),oe)}finally{let Ae=V!==null?x.get(V).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(M,N,G,B,U,oe,de,le=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=x.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&de!==void 0&&(_e=_e[de]),_e)if(N>=0&&N<=M.width-B&&G>=0&&G<=M.height-U){Me.bindFramebuffer(I.FRAMEBUFFER,_e);let Ae=M.textures[le],Oe=Ae.format,Ge=Ae.type;if(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+le),!ut.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,we),I.bufferData(I.PIXEL_PACK_BUFFER,oe.byteLength,I.STREAM_READ),I.readPixels(N,G,B,U,se.convert(Oe),se.convert(Ge),0);let rt=V!==null?x.get(V).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,rt);let Tt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Sd(I,Tt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,we),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,oe),I.deleteBuffer(we),I.deleteSync(Tt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,G=0){let B=Math.pow(2,-G),U=Math.floor(M.image.width*B),oe=Math.floor(M.image.height*B),de=N!==null?N.x:0,le=N!==null?N.y:0;D.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,de,le,U,oe),Me.unbindTexture()};let Fp=I.createFramebuffer(),Op=I.createFramebuffer();this.copyTextureToTexture=function(M,N,G=null,B=null,U=0,oe=0){let de,le,_e,Ae,Oe,Ge,we,rt,Tt,Mt=M.isCompressedTexture?M.mipmaps[oe]:M.image;if(G!==null)de=G.max.x-G.min.x,le=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,Ae=G.min.x,Oe=G.min.y,Ge=G.isBox3?G.min.z:0;else{let Vt=Math.pow(2,-U);de=Math.floor(Mt.width*Vt),le=Math.floor(Mt.height*Vt),M.isDataArrayTexture?_e=Mt.depth:M.isData3DTexture?_e=Math.floor(Mt.depth*Vt):_e=1,Ae=0,Oe=0,Ge=0}B!==null?(we=B.x,rt=B.y,Tt=B.z):(we=0,rt=0,Tt=0);let st=se.convert(N.format),Ht=se.convert(N.type),be;N.isData3DTexture?(D.setTexture3D(N,0),be=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(D.setTexture2DArray(N,0),be=I.TEXTURE_2D_ARRAY):(D.setTexture2D(N,0),be=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let nn=I.getParameter(I.UNPACK_ROW_LENGTH),je=I.getParameter(I.UNPACK_IMAGE_HEIGHT),yn=I.getParameter(I.UNPACK_SKIP_PIXELS),In=I.getParameter(I.UNPACK_SKIP_ROWS),Fi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ae),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ge);let cr=M.isDataArrayTexture||M.isData3DTexture,ct=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let Vt=x.get(M),hi=x.get(N),Ot=x.get(Vt.__renderTarget),fi=x.get(hi.__renderTarget);Me.bindFramebuffer(I.READ_FRAMEBUFFER,Ot.__webglFramebuffer),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let ur=0;ur<_e;ur++)cr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,x.get(M).__webglTexture,U,Ge+ur),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,x.get(N).__webglTexture,oe,Tt+ur)),I.blitFramebuffer(Ae,Oe,de,le,we,rt,de,le,I.DEPTH_BUFFER_BIT,I.NEAREST);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(U!==0||M.isRenderTargetTexture||x.has(M)){let Vt=x.get(M),hi=x.get(N);Me.bindFramebuffer(I.READ_FRAMEBUFFER,Fp),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Op);for(let Ot=0;Ot<_e;Ot++)cr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Vt.__webglTexture,U,Ge+Ot):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Vt.__webglTexture,U),ct?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,hi.__webglTexture,oe,Tt+Ot):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,hi.__webglTexture,oe),U!==0?I.blitFramebuffer(Ae,Oe,de,le,we,rt,de,le,I.COLOR_BUFFER_BIT,I.NEAREST):ct?I.copyTexSubImage3D(be,oe,we,rt,Tt+Ot,Ae,Oe,de,le):I.copyTexSubImage2D(be,oe,we,rt,Ae,Oe,de,le);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ct?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(be,oe,we,rt,Tt,de,le,_e,st,Ht,Mt.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(be,oe,we,rt,Tt,de,le,_e,st,Mt.data):I.texSubImage3D(be,oe,we,rt,Tt,de,le,_e,st,Ht,Mt):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,oe,we,rt,de,le,st,Ht,Mt.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,oe,we,rt,Mt.width,Mt.height,st,Mt.data):I.texSubImage2D(I.TEXTURE_2D,oe,we,rt,de,le,st,Ht,Mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,nn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,je),I.pixelStorei(I.UNPACK_SKIP_PIXELS,yn),I.pixelStorei(I.UNPACK_SKIP_ROWS,In),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fi),oe===0&&N.generateMipmaps&&I.generateMipmap(be),Me.unbindTexture()},this.initRenderTarget=function(M){x.get(M).__webglFramebuffer===void 0&&D.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?D.setTextureCube(M,0):M.isData3DTexture?D.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?D.setTexture2DArray(M,0):D.setTexture2D(M,0),Me.unbindTexture()},this.resetState=function(){E=0,z=0,V=null,Me.reset(),ne.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};Se();Se();function ku(i,e){if(e===mu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===jr||e===pa){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===jr)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}Se();function kl(i){let e=new Map,t=new Map,n=i.clone();return ap(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function ap(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ap(i.children[n],e.children[n],t)}var Hl=class extends Vn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Gl(t,We.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Gl(t,We.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new oh(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ai.extractUrlBase(e);a=ai.resolveURL(c,this.path)}else a=ai.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Wr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new Ze;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===hp){try{a[We.KHR_BINARY_GLTF]=new lh(e)}catch(h){r&&r(h);return}s=JSON.parse(a[We.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new mh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case We.KHR_MATERIALS_UNLIT:a[h]=new qu;break;case We.KHR_DRACO_MESH_COMPRESSION:a[h]=new ch(s,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:a[h]=new uh;break;case We.KHR_MESH_QUANTIZATION:a[h]=new hh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function m_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Et(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xu=class{constructor(e){this.parser=e,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Ie(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],kt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new si(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ra(u),c.distance=h;break;case"spot":c=new ia(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Wn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},qu=class{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(e,t,n){let r=[];e.color=new Ie(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],kt),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,pt))}return Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Et(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(s,s)}return Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Et(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Et(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(e){return Et(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],kt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,pt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Et(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(e){return Et(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(s[0],s[1],s[2],kt),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IOR}getMaterialType(e){return Et(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}},th=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Et(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(s[0],s[1],s[2],kt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,pt)),Promise.all(r)}},nh=class{constructor(e){this.parser=e,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(e){return Et(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Et(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=We.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},sh=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ah=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Gl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},oh=class{constructor(e){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==xn.TRIANGLES&&c.mode!==xn.TRIANGLE_STRIP&&c.mode!==xn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let v=new Pe,g=new P,m=new At,_=new P(1,1,1),b=new Ki(p.geometry,p.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&_.fromBufferAttribute(l.SCALE,S),b.setMatrixAt(S,v.compose(g,m,_));for(let S in l)if(S==="_COLOR_0"){let R=l[S];b.instanceColor=new Ai(R.array,R.itemSize,R.normalized)}else S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"&&p.geometry.setAttribute(S,l[S]);gt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},hp="glTF",va=12,op={JSON:1313821514,BIN:5130562},lh=class{constructor(e){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,va),n=new Ze;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-va,s=new DataView(e,va),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===op.JSON){let c=new Uint8Array(e,va+a,o);this.content=n.decode(c)}else if(l===op.BIN){let c=va+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ch=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=dh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=dh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=es[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let p in d.attributes){let v=d.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}h(d)},o,c,kt,f)})})}},uh=class{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},hh=class{constructor(){this.name=We.KHR_MESH_QUANTIZATION}},Wl=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,v=p-c,g=-2*d+3*f,m=d-f,_=1-g,b=m-f+h;for(let S=0;S!==o;S++){let R=a[v+S+o],w=a[v+S+l]*u,C=a[p+S+o],y=a[p+S]*u;s[S]=_*R+b*w+g*C+m*y}return s}},g_=new At,fh=class extends Wl{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return g_.fromArray(s).normalize().toArray(s),s}},xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},es={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lp={9728:mt,9729:it,9984:qr,9985:Pi,9986:oi,9987:jt},cp={33071:Kt,33648:Si,10497:Un},Hu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},x_={CUBICSPLINE:void 0,LINEAR:Zi,STEP:qi},Gu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function v_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ti({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wn})),i.DefaultMaterial}function lr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function y_(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function __(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function M_(i){let e,t=i.extensions&&i.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wu(t.attributes):e=i.indices+":"+Wu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Wu(i.targets[n]);return e}function Wu(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ph(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function b_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var S_=new Pe,mh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new m_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&r<17||s&&a<98?this.textureLoader=new ea(this.options.manager):this.textureLoader=new sa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return lr(s,o,r),Wn(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())s(u,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(ai.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=Hu[r.type],o=es[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new Pt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Hu[r.type],c=es[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,v,g;if(d&&d!==h){let m=Math.floor(f/d),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,b=t.cache.get(_);b||(v=new c(o,m*d,r.count*d/u),b=new Ur(v,d/u),t.cache.add(_,b)),g=new Fr(b,l,f%d/u,p)}else o===null?v=new c(r.count*l):v=new c(o,f,r.count*l),g=new Pt(v,l,p);if(r.sparse!==void 0){let m=Hu.SCALAR,_=es[r.sparse.indices.componentType],b=r.sparse.indices.byteOffset||0,S=r.sparse.values.byteOffset||0,R=new _(a[1],b,r.sparse.count*m),w=new c(a[2],S,r.sparse.count*l);o!==null&&(g=new Pt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,y=R.length;C<y;C++){let T=R[C];if(g.setX(T,w[C*l]),l>=2&&g.setY(T,w[C*l+1]),l>=3&&g.setZ(T,w[C*l+2]),l>=4&&g.setW(T,w[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return u.magFilter=lp[f.magFilter]||it,u.minFilter=lp[f.minFilter]||jt,u.wrapS=cp[f.wrapS]||Un,u.wrapT=cp[f.wrapT]||Un,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==mt&&u.minFilter!==it,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(v){let g=new wt(v);g.needsUpdate=!0,f(g)}),t.load(ai.resolveURL(h,s.path),p,void 0,d)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Wn(h,a),h.userData.mimeType=a.mimeType||b_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[We.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Vr,Qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new zr,Qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ti}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[We.KHR_MATERIALS_UNLIT]){let h=r[We.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new Ie(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],kt),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,pt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=tn);let u=s.alphaMode||Gu.OPAQUE;if(u===Gu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Gu.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==on&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new he(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==on&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==on){let h=s.emissiveFactor;o.emissive=new Ie().setRGB(h[0],h[1],h[2],kt)}return s.emissiveTexture!==void 0&&a!==on&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,pt)),Promise.all(c).then(function(){let h=new a(o);return s.name&&(h.name=s.name),Wn(h,s),t.associations.set(h,{materials:e}),s.extensions&&lr(r,h,s),h})}createUniqueName(e){let t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return up(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=M_(c),h=r[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[We.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=up(new zt,c,t),r[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?v_(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let v=u[d],g=a[d],m,_=c[d];if(g.mode===xn.TRIANGLES||g.mode===xn.TRIANGLE_STRIP||g.mode===xn.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new Ds(v,_):new _t(v,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===xn.TRIANGLE_STRIP?m.geometry=ku(m.geometry,pa):g.mode===xn.TRIANGLE_FAN&&(m.geometry=ku(m.geometry,jr));else if(g.mode===xn.LINES)m=new Us(v,_);else if(g.mode===xn.LINE_STRIP)m=new Ji(v,_);else if(g.mode===xn.LINE_LOOP)m=new Fs(v,_);else if(g.mode===xn.POINTS)m=new Os(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&__(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Wn(m,s),g.extensions&&lr(r,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&lr(r,h[0],s),h[0];let f=new It;s.extensions&&lr(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xt(_u.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ri(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Pe;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ns(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],p=r.samplers[d.sampler],v=d.target,g=v.node,m=r.parameters!==void 0?r.parameters[p.input]:p.input,_=r.parameters!==void 0?r.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],v=h[3],g=h[4],m=[];for(let b=0,S=f.length;b<S;b++){let R=f[b],w=d[b],C=p[b],y=v[b],T=g[b];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let H=n._createAnimationTracks(R,w,C,y,T);if(H)for(let E=0;E<H.length;E++)m.push(H[E])}let _=new ri(s,void 0,m);return Wn(_,r),_})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,S_)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new P().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new Or:c.length>1?u=new It:c.length===1?u=c[0]:u=new gt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=a),Wn(u,s),s.extensions&&lr(n,u,s),s.matrix!==void 0){let h=new Pe;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new It;n.name&&(s.name=r.createUniqueName(n.name)),Wn(s,n),n.extensions&&lr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?s.add(kl(f)):s.add(f)}let c=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof Qt||f instanceof wt)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];Di[s.path]===Di.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Di[s.path]){case Di.weights:c=zn;break;case Di.rotation:c=pn;break;case Di.translation:case Di.scale:c=mn;break;default:n.itemSize===1?c=zn:c=mn;break}let u=r.interpolation!==void 0?x_[r.interpolation]:Zi,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+Di[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ph(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof pn?fh:Wl;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function T_(i,e,t){let n=e.attributes,r=new Lt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=ph(es[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new P,l=new P;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let v=ph(es[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new Jt;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function up(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=dh[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return Xe.workingColorSpace!==kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Wn(i,e),T_(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?y_(i,e.targets,t):i})}Se();Se();var ts=Object.freeze({ambientColor:"#ffffff",ambientIntensity:1.2,directionalColor:"#ffffff",directionalIntensity:2,azimuth:45,elevation:Math.atan2(8,Math.hypot(5,5))*180/Math.PI,environment:"studio",environmentIntensity:1,environmentRotation:0});function gh(i){if(!i||typeof i!="object"||Array.isArray(i))return["lighting"];let e=Object.keys(i).filter(t=>!Object.prototype.hasOwnProperty.call(ts,t));for(let t of["ambientColor","directionalColor"])(typeof i[t]!="string"||!/^#[0-9a-f]{6}$/i.test(i[t]))&&e.push(t);for(let[t,n,r]of[["ambientIntensity",0,10],["directionalIntensity",0,10],["azimuth",-180,180],["elevation",-90,90],["environmentIntensity",0,5],["environmentRotation",-180,180]])(typeof i[t]!="number"||!Number.isFinite(i[t])||i[t]<n||i[t]>r)&&e.push(t);return["none","studio"].includes(i.environment)||e.push("environment"),e}Se();Se();var vn=Uint8Array,ns=Uint16Array,A_=Int32Array,fp=new vn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),dp=new vn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),w_=new vn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),pp=function(i,e){for(var t=new ns(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new A_(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},mp=pp(fp,2),gp=mp.b,E_=mp.r;gp[28]=258,E_[258]=28;var xp=pp(dp,0),R_=xp.b,XS=xp.r,yh=new ns(32768);for(Je=0;Je<32768;++Je)ci=(Je&43690)>>1|(Je&21845)<<1,ci=(ci&52428)>>2|(ci&13107)<<2,ci=(ci&61680)>>4|(ci&3855)<<4,yh[Je]=((ci&65280)>>8|(ci&255)<<8)>>1;var ci,Je,ya=(function(i,e,t){for(var n=i.length,r=0,s=new ns(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new ns(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new ns(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],u=e-i[r],h=a[i[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)o[yh[h]>>l]=c}else for(o=new ns(n),r=0;r<n;++r)i[r]&&(o[r]=yh[a[i[r]-1]++]>>15-i[r]);return o}),_a=new vn(288);for(Je=0;Je<144;++Je)_a[Je]=8;var Je;for(Je=144;Je<256;++Je)_a[Je]=9;var Je;for(Je=256;Je<280;++Je)_a[Je]=7;var Je;for(Je=280;Je<288;++Je)_a[Je]=8;var Je,vp=new vn(32);for(Je=0;Je<32;++Je)vp[Je]=5;var Je;var C_=ya(_a,9,1);var P_=ya(vp,5,1),xh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Pn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},vh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},I_=function(i){return(i+7)/8|0},L_=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new vn(i.subarray(e,t))};var D_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ui=function(i,e,t){var n=new Error(e||D_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ui),!t)throw n;return n},N_=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new vn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new vn(r*3));var c=function(Le){var bt=t.length;if(Le>bt){var qe=new vn(Math.max(bt*2,Le));qe.set(t),t=qe}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,p=e.d,v=e.m,g=e.n,m=r*8;do{if(!d){u=Pn(i,h,1);var _=Pn(i,h+1,3);if(h+=3,_)if(_==1)d=C_,p=P_,v=9,g=5;else if(_==2){var w=Pn(i,h,31)+257,C=Pn(i,h+10,15)+4,y=w+Pn(i,h+5,31)+1;h+=14;for(var T=new vn(y),H=new vn(19),E=0;E<C;++E)H[w_[E]]=Pn(i,h+E*3,7);h+=C*3;for(var z=xh(H),V=(1<<z)-1,W=ya(H,z,1),E=0;E<y;){var k=W[Pn(i,h,V)];h+=k&15;var b=k>>4;if(b<16)T[E++]=b;else{var F=0,O=0;for(b==16?(O=3+Pn(i,h,3),h+=2,F=T[E-1]):b==17?(O=3+Pn(i,h,7),h+=3):b==18&&(O=11+Pn(i,h,127),h+=7);O--;)T[E++]=F}}var $=T.subarray(0,w),K=T.subarray(w);v=xh($),g=xh(K),d=ya($,v,1),p=ya(K,g,1)}else ui(1);else{var b=I_(h)+4,S=i[b-4]|i[b-3]<<8,R=b+S;if(R>r){l&&ui(0);break}o&&c(f+S),t.set(i.subarray(b,R),f),e.b=f+=S,e.p=h=R*8,e.f=u;continue}if(h>m){l&&ui(0);break}}o&&c(f+131072);for(var ue=(1<<v)-1,me=(1<<g)-1,ce=h;;ce=h){var F=d[vh(i,h)&ue],Ne=F>>4;if(h+=F&15,h>m){l&&ui(0);break}if(F||ui(2),Ne<256)t[f++]=Ne;else if(Ne==256){ce=h,d=null;break}else{var ot=Ne-254;if(Ne>264){var E=Ne-257,Ke=fp[E];ot=Pn(i,h,(1<<Ke)-1)+gp[E],h+=Ke}var Z=p[vh(i,h)&me],ee=Z>>4;Z||ui(3),h+=Z&15;var K=R_[ee];if(ee>3){var Ke=dp[ee];K+=vh(i,h)&(1<<Ke)-1,h+=Ke}if(h>m){l&&ui(0);break}o&&c(f+131072);var ie=f+ot;if(f<K){var Ue=s-K,Re=Math.min(K,ie);for(Ue+f<0&&ui(3);f<Re;++f)t[f]=n[Ue+f]}for(;f<ie;++f)t[f]=t[f-K]}}e.l=d,e.p=ce,e.b=f,e.f=u,d&&(u=1,e.m=v,e.d=p,e.n=g)}while(!u);return f!=t.length&&a?L_(t,0,f):t.subarray(0,f)};var U_=new vn(0);function yp(i,e){return N_(i,{i:2},e&&e.out,e&&e.dictionary)}var F_=typeof Ze!="undefined"&&new Ze,O_=0;try{F_.decode(U_,{stream:!0}),O_=1}catch(i){}Se();var _p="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";Se();function B_(i,e,t){let n=t*384+e,r=e?i[n-1]:0,s=t?i[n-384]:0,a=e&&t?i[n-384-1]:0,o=Math.min(r,s),l=Math.max(r,s);return a>=l?o:a<=o?l:r+s-a}function Mp(i){let e=new Int32Array(i.length),t=new Float32Array(i.length);for(let n=0;n<512;n++)for(let r=0;r<384;r++){let s=n*384+r,a=i[s],o=e[s]=B_(e,r,n)+(a&1?-(a+1)/2:a/2);t[s]=o?2**((o-1)/32-8):0}return t}var k_="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";function H_(i){let e=i.endsWith("==")?i.length-2:i.endsWith("=")?i.length-1:i.length,t=new Uint8Array(e*3>>2);for(let n=0,r=0,s=0,a=0;n<e;n++)r=r<<6|k_.indexOf(i[n]),s+=6,s>=8&&(s-=8,t[a++]=r>>s&255);return t}var is;function G_(){if(is)return is;let i=yp(H_(_p)),e=Uint16Array.from({length:i.length/2},(r,s)=>i[s*2]|i[s*2+1]<<8),t=Mp(e),n=Nr.toHalfFloat(1);is=new Uint16Array(t.length*4);for(let r=0;r<t.length;r++)is.fill(Nr.toHalfFloat(t[r]),r*4,r*4+3),is[r*4+3]=n;return is}function bp(){let i=new dn(G_(),384,512,Nt,gn,nr);return i.name="studio-environment",i.minFilter=i.magFilter=it,i.generateMipmaps=!1,i.needsUpdate=!0,i}Se();var Xl=96,Ma=24,Sp=4096;function _h(i,e){let t=i.getContext("2d",{willReadFrequently:!0});if(!t)throw new Error("Canvas text rendering is unavailable");let n=`500 ${Xl}px system-ui, sans-serif`,r=Math.max(Xl,e.width/e.fontSize*Xl);t.font=n;let s=[];for(let m of e.content.split(`
`)){let _="";for(let b of m)_&&t.measureText(_+b).width>r-Ma*2&&(s.push(_),_=""),_+=b;s.push(_)}let a=Xl*1.35,o=s.length*a+Ma*2,l=Math.min(1,Sp/r,Sp/o);i.width=Math.max(1,Math.ceil(r*l)),i.height=Math.max(1,Math.ceil(o*l)),t.scale(l,l),t.font=n,t.textBaseline="middle",t.textAlign=e.align,e.backgroundColor&&(t.fillStyle=e.backgroundColor,t.fillRect(0,0,r,o)),t.fillStyle=e.color;let c=e.align==="left"?Ma:e.align==="right"?r-Ma:r/2;s.forEach((m,_)=>t.fillText(m,c,Ma+a*(_+.5)));let{width:u,height:h}=i,f=new Uint8Array(t.getImageData(0,0,u,h).data),[d,p,v]=[1,3,5].map(m=>parseInt(e.color.slice(m,m+2),16));for(let m=0;m<f.length;m+=4)f[m+3]||(f[m]=d,f[m+1]=p,f[m+2]=v);let g=new dn(f,u,h,Nt);return g.colorSpace=pt,g.flipY=!0,g.magFilter=it,g.minFilter=jt,g.generateMipmaps=!0,g.needsUpdate=!0,i.width=i.height=1,{texture:g,height:o/r*e.width}}function W_(i){let e=new he,t=new Dt({uniforms:{map:{value:null}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`uniform sampler2D map; varying vec2 vUv;
      void main() { gl_FragColor = vec4(sRGBTransferEOTF(texture2D(map, vUv)).rgb, 1.);
      #include <colorspace_fragment>
      }`}),n=new _t(new Rn(2,2),t);n.name="scene-backdrop",n.frustumCulled=!1,n.renderOrder=-1/0,n.raycast=()=>{},n.onBeforeRender=()=>{t.colorWrite=i.getRenderTarget()!==null};let r;return{mesh:n,capture(){i.getDrawingBufferSize(e),((r==null?void 0:r.image.width)!==e.x||(r==null?void 0:r.image.height)!==e.y)&&(r==null||r.dispose(),r=new Bs(e.x,e.y),r.format=ca,r.internalFormat="RGB8",r.minFilter=r.magFilter=it,t.uniforms.map.value=r),i.copyFramebufferToTexture(r)},dispose(){n.removeFromParent(),n.geometry.dispose(),t.dispose(),r==null||r.dispose()}}}var Mh=new WeakMap;function X_(i){if(!Mh.has(i)){let e=!1;i.traverse(({material:t})=>{for(let n of[].concat(t!=null?t:[]))e||(e=n.transmission>0)}),Mh.set(i,e)}return Mh.get(i)}function ql(i,e){i.outputColorSpace=pt,i.toneMapping=cn,i.toneMappingExposure=1,i.shadowMap.enabled=!1;let t=new It;t.name="scene-lighting";let n=new er,r=new si;t.add(n,r,r.target),e.add(t);let s=new At,a=new At,o=new P(0,1,0),l=new P,c=new P,u,h,f=!1;function d(v=ts,g){if(f)return;n.color.set(v.ambientColor),n.intensity=v.ambientIntensity,r.color.set(v.directionalColor),r.intensity=v.directionalIntensity;let m=v.azimuth*Math.PI/180,_=v.elevation*Math.PI/180;l.set(Math.sin(m)*Math.cos(_),Math.sin(_),Math.cos(m)*Math.cos(_)),s.identity(),c.set(0,0,0),g&&(g.getWorldQuaternion(s),g.getWorldPosition(c)),r.position.copy(l.applyQuaternion(s).multiplyScalar(10).add(c)),r.target.position.copy(c),v.environment==="studio"&&(u!=null||(u=bp())),e.environment=v.environment==="studio"?u:null,e.environmentIntensity=v.environmentIntensity,a.setFromAxisAngle(o,v.environmentRotation*Math.PI/180).premultiply(s).invert(),e.environmentRotation.setFromQuaternion(a),e.environmentRotation.x*=-1,e.environmentRotation.y*=-1,e.environmentRotation.z*=-1,t.updateMatrixWorld(!0)}function p(v){h!=null||(h=W_(i)),h.capture(),e.add(h.mesh);try{i.render(e,v)}finally{h.mesh.removeFromParent()}}return{root:t,ambient:n,sun:r,apply:d,renderGlass:p,dispose(){f||(f=!0,e.environment===u&&(e.environment=null),t.removeFromParent(),u==null||u.dispose(),h==null||h.dispose(),r.dispose(),n.dispose())}}}function rs(i,e,t,n,r){let s=n.children.map(c=>({root:c,visible:c.visible})),a=s.filter(({root:c,visible:u})=>u&&c.userData.sceneLighting),o=c=>{c.some(({root:u})=>X_(u))?r.renderGlass(t):i.render(e,t)};if(!a.length){r.apply(),o(s.filter(({visible:c})=>c));return}let l=i.autoClear;i.autoClear=!1;try{for(let{root:f}of a)f.visible=!1;let c=s.filter(({root:f,visible:d})=>d&&!f.userData.sceneLighting);c.length&&(r.apply(),o(c));for(let{root:f}of s)f.visible=!1;e.updateMatrixWorld(!0);let u=t.getWorldPosition(new P),h=new P;a.sort((f,d)=>d.root.getWorldPosition(h).distanceToSquared(u)-f.root.getWorldPosition(h).distanceToSquared(u));for(let f of a){let{root:d}=f;d.visible=!0,r.apply(d.userData.sceneLighting,d),o([f]),d.visible=!1}}finally{for(let{root:c,visible:u}of s)c.visible=u;i.autoClear=l,r.apply()}}var Yl={};rc(Yl,{ModelCache:()=>Zl,applyOpacity:()=>Ep,disposeTree:()=>Ni,groundOffset:()=>bh,groundPivot:()=>Tp,isolateMaterials:()=>wp,materialRecord:()=>Sh,sceneFarPlane:()=>ba,selectClip:()=>Rp,startClip:()=>Cp,updateCameraClipping:()=>Ap});Se();Se();function bh(i,e){let t=new Lt().setFromObject(i);return t.isEmpty()?e.set(0,0,0):e.set(-(t.min.x+t.max.x)/2,-t.min.y,-(t.min.z+t.max.z)/2)}function Tp(i){let e=new It;return e.name="pivot",bh(i,e.position),e.add(i),e}Se();function ba(i,e,t=100,n){let r=new Lt().setFromObject(e);if(n&&r.expandByObject(n),r.isEmpty())return t;let s=r.getCenter(new P),a=r.getSize(new P).length()/2,o=i.position.distanceTo(s)+a*1.05;return Number.isFinite(o)?Math.max(t,o,i.near*2):Math.max(t,i.far)}function Ap(i,e,t,n=100){let r=ba(i,e,n,t);r!==i.far&&(i.far=r,i.updateProjectionMatrix())}Se();function Sh(i){return{material:i,opacity:i.opacity,transparent:i.transparent,depthWrite:i.depthWrite}}function wp(i){let e=new Map,t=[],n=r=>{let s=e.get(r);return s||(s=r.clone(),e.set(r,s),t.push(Sh(s))),s};return i.traverse(r=>{r.material&&(r.material=Array.isArray(r.material)?r.material.map(n):n(r.material))}),t}function Ep(i,e){for(let t of i){let n=t.transparent||e<1;t.material.transparent!==n&&(t.material.transparent=n,t.material.needsUpdate=!0),t.material.opacity=t.opacity*e,t.material.depthWrite=t.depthWrite&&e===1}}Se();function Rp(i,e){if(!e||typeof e!="object")return null;if(Number.isInteger(e.clipIndex))return i[e.clipIndex]||null;if(typeof e.clipName=="string"){let t=null;for(let n of i)if(n.name===e.clipName){if(t)return null;t=n}return t}return null}function Cp(i,e){let t=i.clipAction(e);return t.setLoop(Il,1),t.clampWhenFinished=!0,t.enabled=!0,t.play(),t}Se();function Ni(i,{shared:e=!1}={}){var a;let t=new Set,n=new Set,r=new Set;function s(o){var l,c,u;if(!e&&((l=o.userData)!=null&&l.sharedModel)){o.traverse(h=>{var f;return(f=h.skeleton)==null?void 0:f.dispose()});return}e&&((c=o.skeleton)==null||c.dispose()),o.geometry&&t.add(o.geometry);for(let h of[].concat(o.material||[])){n.add(h);for(let f of Object.values(h))f!=null&&f.isTexture&&r.add(f);for(let f of Object.values(h.uniforms||{}))(u=f==null?void 0:f.value)!=null&&u.isTexture&&r.add(f.value)}for(let h of o.children||[])s(h)}i&&s(i);for(let o of r){o.dispose();let l=e?(a=o.source)==null?void 0:a.data:null;l&&typeof l.close=="function"&&l.close()}n.forEach(o=>o.dispose()),t.forEach(o=>o.dispose())}var Zl=class{constructor({load:e,capacity:t=0,closedMessage:n="Model cache is closed"}){this.load=e,this.capacity=t,this.closedMessage=n,this.items=new Map,this.closed=!1}acquire(e){if(this.closed)throw new Error(this.closedMessage);let t=this.items.get(e);if(!t){let s=t={refs:0,usedAt:Date.now(),gltf:null,promise:null};s.promise=Promise.resolve().then(()=>this.load(e)).then(a=>{if(s.gltf=a,this.closed)throw Ni(a.scene,{shared:!0}),new Error(this.closedMessage);return this.trim(),a},a=>{throw this.items.get(e)===s&&this.items.delete(e),a}),this.items.set(e,s)}t.refs++,t.usedAt=Date.now();let n=t,r=!1;return{ready:n.promise,release:()=>{r||(r=!0,n.refs--,this.trim())}}}trim(){let e=[...this.items].filter(([,t])=>t.refs===0&&t.gltf).sort((t,n)=>t[1].usedAt-n[1].usedAt);for(let[t,n]of e){if(this.items.size<=this.capacity)break;this.items.delete(t),Ni(n.gltf.scene,{shared:!0})}}dispose(){this.closed=!0;for(let e of this.items.values())e.gltf&&Ni(e.gltf.scene,{shared:!0});this.items.clear()}};var tc={};rc(tc,{ARRuntime:()=>$l,CameraSessionController:()=>as,RenderLayers:()=>os,SimulatedCameraSession:()=>ls,ViewportFrameReader:()=>ec,applyHitMatrix:()=>Pp,createCameraBackground:()=>jl,createCanvasFacade:()=>Ql,disposeRenderer:()=>Ta,probeWebGL2:()=>Jl,syncCamera:()=>Sa,validMatrix:()=>ss,withSimulatedBackdrop:()=>Kl});Se();Se();Se();function ss(i,e=16){if(!i||i.length!==e)return!1;for(let t=0;t<e;t++)if(!Number.isFinite(i[t]))return!1;return!0}function Sa(i,e,t=.01,n=100){if(!e||!ss(e.viewMatrix))return!1;let r=e.getProjectionMatrix(t,n);return!ss(r)||(i.matrixWorldInverse.fromArray(e.viewMatrix),i.projectionMatrix.fromArray(r),Math.abs(i.matrixWorldInverse.determinant())<1e-12||Math.abs(i.projectionMatrix.determinant())<1e-12)?!1:(i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,i.matrixWorld.copy(i.matrixWorldInverse).invert(),i.matrix.copy(i.matrixWorld),i.matrixWorld.decompose(i.position,i.quaternion,i.scale),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.near=t,i.far=n,!0)}function Pp(i,e){if(!ss(e))return!1;let t=new Pe().fromArray(e);return Math.abs(t.determinant())<1e-12?!1:(i.matrixAutoUpdate=!1,i.matrix.copy(t),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,!0)}function jl(i){let e=`#version 300 es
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
    }`,n,r,s,a=[],o=()=>{s&&i.deleteBuffer(s),r&&i.deleteVertexArray(r),n&&i.deleteProgram(n),a.forEach(l=>i.deleteShader(l)),n=r=s=null,a.length=0};try{n=i.createProgram();for(let[c,u]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,t]]){let h=i.createShader(c);if(a.push(h),i.shaderSource(h,u),i.compileShader(h),!i.getShaderParameter(h,i.COMPILE_STATUS))throw new Error(`\u76F8\u673A\u80CC\u666F shader \u7F16\u8BD1\u5931\u8D25: ${i.getShaderInfoLog(h)}`);i.attachShader(n,h)}if(i.linkProgram(n),!i.getProgramParameter(n,i.LINK_STATUS))throw new Error(`\u76F8\u673A\u80CC\u666F shader \u94FE\u63A5\u5931\u8D25: ${i.getProgramInfoLog(n)}`);r=i.createVertexArray(),s=i.createBuffer(),i.bindVertexArray(r),i.bindBuffer(i.ARRAY_BUFFER,s),i.bufferData(i.ARRAY_BUFFER,new Float32Array([1,1,1,1,-1,1,0,1,1,-1,1,0,-1,-1,0,0]),i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,16,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,2,i.FLOAT,!1,16,8),i.bindVertexArray(null),i.bindBuffer(i.ARRAY_BUFFER,null);let l=Object.fromEntries(["displayTransform","yTexture","uvTexture","uvUsesRG"].map(c=>[c,i.getUniformLocation(n,c)]));return{draw(c,u,h,f,d="ra"){let p=c.getCameraTexture(i,"yuv"),v=c.getDisplayTransform();if(!(p!=null&&p.yTexture)||!(p!=null&&p.uvTexture)||!ss(v,9))return!1;u.resetState();try{i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,h,f),i.disable(i.SCISSOR_TEST),i.disable(i.DEPTH_TEST),i.disable(i.CULL_FACE),i.disable(i.BLEND),i.disable(i.STENCIL_TEST),i.colorMask(!0,!0,!0,!0),i.depthMask(!0),i.clearColor(0,0,0,1),i.clearDepth(1),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.depthMask(!1),i.useProgram(n),i.bindVertexArray(r),i.uniformMatrix3fv(l.displayTransform,!1,v),i.uniform1i(l.yTexture,0),i.uniform1i(l.uvTexture,1),i.uniform1i(l.uvUsesRG,d==="rg"?1:0),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,p.yTexture),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,p.uvTexture),i.drawArrays(i.TRIANGLE_STRIP,0,4)}finally{i.bindVertexArray(null),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,null),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,null),u.resetState()}return!0},dispose:o}}catch(l){throw o(),l}}Se();var as=class{constructor({api:e,gl:t,size:n,onFrame:r,onState:s,onAnchors:a,now:o=Date.now,maxFps:l=30,mode:c="plane",planeHitTest:u=!1,name:h="AR",metricName:f=h,describeStartError:d=p=>`${(p==null?void 0:p.errMsg)||(p==null?void 0:p.message)||`${h} \u542F\u52A8\u5931\u8D25`}`}){Object.assign(this,{api:e,gl:t,size:n,onFrame:r,onState:s,onAnchors:a,now:o,mode:c,planeHitTest:u,name:h,metricName:f,describeStartError:d}),this.frameIntervalMs=l>0?1e3/l:0,this.generation=0,this.running=!1}start(){var n;this.stop(),this.anchorEvents={};let e=this.generation,t=()=>e===this.generation;try{if(typeof((n=this.api)==null?void 0:n.createVKSession)!="function")throw new Error(`\u5F53\u524D\u73AF\u5883\u6CA1\u6709 ${this.name}\uFF0C\u8BF7\u7528\u652F\u6301 AR \u7684\u771F\u673A`);if(this.api.isVKSupport&&!this.api.isVKSupport("v2"))throw new Error(`\u5F53\u524D\u8BBE\u5907\u4E0D\u652F\u6301 ${this.metricName}\uFF0C\u4E0D\u80FD\u8FDB\u884C\u7C73\u5236\u7A7A\u95F4\u8FFD\u8E2A`);let r=this.session=this.api.createVKSession({version:"v2",track:{plane:{mode:1,...this.mode==="slam"?{force:!0}:{}}},gl:this.gl});if(!r)throw new Error(`${this.name} \u672A\u8FD4\u56DE\u4F1A\u8BDD`);this.listeners=(this.mode==="slam"?[]:["addAnchors","updateAnchors","removeAnchors"]).map(s=>{let a=o=>{var l;t()&&(this.anchorEvents[s]=(this.anchorEvents[s]||0)+1,(l=this.onAnchors)==null||l.call(this,s,o))};return r.on(s,a),[s,a]}),this.onState("starting"),this.timer=setTimeout(()=>{t()&&this.fail(new Error(`${this.name} \u542F\u52A8\u8D85\u8FC7 15 \u79D2\uFF0C\u8BF7\u68C0\u67E5\u76F8\u673A\u6743\u9650\u5E76\u91CD\u8BD5`))},15e3),r.start(s=>{if(!t())return;if(clearTimeout(this.timer),s){this.fail(new Error(this.describeStartError(s)));return}if(this.mode==="slam"&&r.version!=="v2"){this.fail(new Error(`\u5F53\u524D\u8BBE\u5907\u672A\u542F\u7528 ${this.metricName}\uFF0C\u65E0\u6CD5\u5C06\u5185\u5BB9\u56FA\u5B9A\u5728\u771F\u5B9E\u7A7A\u95F4\u4E2D`));return}if(this.planeHitTest&&typeof r.hitTest!="function"){this.fail(new Error(`\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u68C0\u6D4B AR \u5E73\u9762\uFF0C\u8BF7\u4F7F\u7528\u652F\u6301 ${this.metricName} \u7684\u771F\u673A`));return}this.running=!0,this.lastFrameAt=null,this.onState("running");let a=()=>{if(!(!t()||!this.running)){this.raf=null;try{let o=this.now(),l=this.frameIntervalMs;if(l===0||this.lastFrameAt==null||o-this.lastFrameAt>=l){let c=this.lastFrameAt==null?l:o-this.lastFrameAt;this.lastFrameAt=l===0?o:o-c%l;let{width:u,height:h}=this.size(),f=this.now(),d=r.getVKFrame(u,h);this.onFrame(d,{now:o,acquireMs:this.now()-f})}}catch(o){this.fail(o);return}t()&&this.running&&(this.raf=r.requestAnimationFrame(a))}};this.raf=r.requestAnimationFrame(a)})}catch(r){this.fail(r)}}fail(e){this.stop(),this.onState("error",e.message||String(e))}isTracking(){var e;return this.running&&((e=this.session)==null?void 0:e.state)===1}getDiagnostics(){var e,t,n,r;return{running:this.running,mode:this.mode,sessionGeneration:this.generation,actualVersion:(t=(e=this.session)==null?void 0:e.version)!=null?t:null,state:(r=(n=this.session)==null?void 0:n.state)!=null?r:null,anchorEvents:{...this.anchorEvents}}}hitTest(e=.5,t=.5){return!this.running||this.mode!=="plane"&&!(this.planeHitTest&&this.isTracking())?[]:this.session.hitTest(e,t)||[]}stop(){this.generation++,this.running=!1,clearTimeout(this.timer);let e=this.session;if(this.session=null,e){if(this.raf!=null)try{e.cancelAnimationFrame(this.raf)}catch(t){}for(let[t,n]of this.listeners||[])try{e.off(t,n)}catch(r){}try{e.stop()}catch(t){}try{e.destroy()}catch(t){}}this.raf=null,this.listeners=[]}};Se();var Th=300,os=class{constructor({renderer:e,camera:t,onError:n=console.error,onChange:r=()=>{},createLighting:s=ql,drawContent:a=rs,getRenderError:o=()=>null}){Object.assign(this,{renderer:e,camera:t,onError:n,onChange:r,createLighting:s,drawContent:a,getRenderError:o}),this.entries=new Map,this.nodeOwners=new WeakMap,this.sequence=0,this.running=!1,this.disposed=!1,this.size={width:1,height:1}}report(e,t,n){e.error=n.message||String(n);try{this.onError({moduleId:e.id,phase:t,error:n})}catch(r){}}call(e,t,...n){var r,s;try{return(s=(r=e.definition)[t])==null?void 0:s.call(r,...n)}catch(a){return this.report(e,t,a),!1}}notify(){this.pendingNotify||(this.pendingNotify=!0,Promise.resolve().then(()=>{this.pendingNotify=!1;try{this.onChange(this.snapshot())}catch(e){console.warn("[render-layers] diagnostics",e)}}))}snapshot(){return this.sorted().map(e=>({id:e.id,label:e.definition.label||e.id,enabled:e.enabled,state:e.disposed?"disposed":e.enabled?this.running?"running":"paused":"disabled",nodes:e.root.children.length,error:e.error||""}))}sorted(){return[...this.entries.values()].sort((e,t)=>+(e.depth==="isolated")-+(t.depth==="isolated")||e.order-t.order||e.sequence-t.sequence)}register(e){let{id:t,order:n=0,space:r="world",depth:s="shared"}=e;if(this.disposed)throw new Error("Render layer registry is disposed");if(typeof t!="string"||!t||this.entries.has(t))throw new Error(`Duplicate/invalid render module: ${t}`);if(!Number.isFinite(n)||!["world","view"].includes(r)||!["shared","isolated"].includes(s)||r==="view"&&s!=="isolated")throw new Error(`Invalid render policy: ${t}`);let a=new ji,o=new It;o.name=`layer:${t}`,a.add(o);let l={id:t,definition:e,order:n,space:r,depth:s,scene:a,root:o,owned:new Map,enabled:e.enabled!==!1,generation:0,disposed:!1,clearing:!1,sequence:this.sequence++,camera:r==="world"?this.camera:new xt(60,this.size.width/this.size.height,.01,Th),lastNow:null},c=(f,d)=>{f.removeFromParent();try{d?d():Ni(f)}catch(p){this.report(l,"release",p)}},u=()=>this.running,h={root:o,get active(){return!l.disposed&&!l.clearing&&l.enabled&&u()},get enabled(){return l.enabled&&!l.disposed},capture:()=>{let f=l.generation;return()=>h.active&&f===l.generation},mount:(f,{current:d=h.capture(),dispose:p}={})=>{if(this.nodeOwners.has(f))throw new Error(`Node already owned by ${this.nodeOwners.get(f)}`);if(!h.active||!d())return c(f,p),!1;if(l.owned.has(f))throw new Error(`Node already owned by ${t}`);return this.nodeOwners.set(f,t),l.owned.set(f,p),o.add(f),this.notify(),!0},remove:f=>{if(!l.owned.has(f))return!1;let d=l.owned.get(f);return l.owned.delete(f),this.nodeOwners.delete(f),c(f,d),this.notify(),!0},clear:(f="clear")=>{if(!(l.disposed||l.clearing)){l.clearing=!0,l.generation++,l.lastNow=null,this.call(l,"onReset",f);for(let d of[...l.owned.keys()])h.remove(d);for(let d of[...o.children])c(d);l.clearing=!1,this.notify()}},setEnabled:f=>{l.disposed||l.enabled===!!f||(f?(l.enabled=!0,l.error="",this.running&&this.call(l,"onResume")):(l.enabled=!1,l.generation++,l.lastNow=null,this.running&&this.call(l,"onPause"),h.clear("disabled")),this.notify())},dispose:()=>{var f;l.disposed||(l.enabled=!1,this.running&&this.call(l,"onPause"),h.clear("dispose"),l.disposed=!0,this.call(l,"onDispose"),(f=l.lighting)==null||f.dispose(),Ni(a),this.entries.delete(t),this.notify())}};return l.handle=h,this.entries.set(t,l),this.call(l,"onResize",this.size),this.running&&l.enabled&&this.call(l,"onResume"),this.notify(),h}dispatch(e,t,n){let r=this.entries.get(e),s=r==null?void 0:r.definition.actions;if(!(r!=null&&r.handle.active)||!s||!Object.prototype.hasOwnProperty.call(s,t))return!1;try{return s[t](n),!0}catch(a){return this.report(r,`action:${t}`,a),this.notify(),!1}}start(){if(!(this.running||this.disposed)){this.running=!0;for(let e of this.entries.values())e.lastNow=null,e.enabled&&this.call(e,"onResume");this.notify()}}pause(){if(this.running){this.running=!1;for(let e of this.entries.values())e.generation++,e.lastNow=null,e.enabled&&this.call(e,"onPause");this.notify()}}clear(e="session"){for(let t of[...this.entries.values()])t.handle.clear(e)}resize(e,t){this.size={width:e,height:t};for(let n of this.entries.values())n.space==="view"&&(n.camera.aspect=e/t,n.camera.updateProjectionMatrix()),this.call(n,"onResize",this.size)}layerCamera(e){if(e.space==="view"){let t=this.camera.projectionMatrix;t.elements.every(Number.isFinite)&&Math.abs(t.determinant())>1e-12&&(e.camera.projectionMatrix.copy(t),e.camera.projectionMatrixInverse.copy(t).invert()),e.camera.near=this.camera.near,e.camera.far=this.camera.far,e.camera.updateMatrixWorld(!0)}return e.camera}update(e,t){if(this.running)for(let n of this.sorted()){if(!n.handle.active||n.space==="world"&&!t)continue;let r=n.lastNow==null?0:Math.max(0,(e-n.lastNow)/1e3);n.lastNow=e,this.call(n,"onFrame",{dt:r,now:e,camera:this.layerCamera(n),tracking:t})===!1&&n.handle.setEnabled(!1)}}farPlane(){let e=Th;for(let t of this.entries.values())t.enabled&&t.space==="world"&&(e=Math.max(e,ba(this.camera,t.root,Th)));return e}render(e){if(!this.running)return;let t=this.renderer.autoClear;this.renderer.autoClear=!1;try{for(let n of this.sorted())if(!(!n.handle.active||!n.root.children.length||n.space==="world"&&!e))try{n.depth==="isolated"&&this.renderer.clearDepth();let r=this.layerCamera(n);n.definition.lit===!1?this.renderer.render(n.scene,r):(n.lighting||(n.lighting=this.createLighting(this.renderer,n.scene)),this.drawContent(this.renderer,n.scene,r,n.root,n.lighting));let s=this.getRenderError();if(s)throw s}catch(r){this.getRenderError(),this.report(n,"render",r),n.handle.setEnabled(!1)}}finally{this.renderer.autoClear=t}}dispose(){if(!this.disposed){this.pause();for(let e of[...this.entries.values()])e.handle.dispose();this.disposed=!0}}};Se();var ls=class{constructor(e,t,n){this.canvas=e,this.onFrame=t,this.onState=n,this.mode="simulated"}start(){this.stop();let e=null,t=()=>{if(this.tick!==t)return;this.raf=null;let n=Date.now();try{(e===null||n-e>=1e3/30)&&(e=n,this.onFrame(n)),this.tick===t&&(this.raf=this.canvas.requestAnimationFrame(t))}catch(r){this.stop(),this.onState("error",r.message||String(r))}};this.tick=t,this.onState("running"),t()}stop(){this.tick=null,this.raf!=null&&this.canvas.cancelAnimationFrame(this.raf),this.raf=null}};function Kl(i,e=1.5){let t;function n(r){let s=new Dt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{toWorld:{value:new Pe},eye:{value:new P},eyeHeight:{value:e}},vertexShader:"varying vec2 ndc; void main() { ndc = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`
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
        }`}),a=new _t(new Rn(2,2),s);return a.name="simulated-backdrop",a.frustumCulled=!1,a.renderOrder=-1e9,a.raycast=()=>{},a.onBeforeRender=(o,l,c)=>{s.colorWrite=r.getRenderTarget()!==null,s.uniforms.toWorld.value.multiplyMatrices(c.matrixWorld,c.projectionMatrixInverse),s.uniforms.eye.value.setFromMatrixPosition(c.matrixWorld)},a}return{draw(r,s,...a){t!=null||(t=n(r)),s.add(t);try{i(r,s,...a)}finally{t.removeFromParent()}},dispose(){t==null||t.geometry.dispose(),t==null||t.material.dispose(),t=null}}}Se();function Jl(i){if(!i)throw new Error('Canvas.getContext("webgl2") \u8FD4\u56DE\u7A7A\u503C\uFF1B\u672C\u8BBE\u5907\u4E0D\u80FD\u8FD0\u884C\u672C\u5B9E\u9A8C\u7684\u65B0\u7248\u6E32\u67D3\u5668');let t=["createVertexArray","bindVertexArray","texStorage2D","drawBuffers","bindBufferBase","fenceSync"].filter(r=>typeof i[r]!="function"),n=String(i.getParameter(i.VERSION));if(!/WebGL\s*2/i.test(n)||t.length)throw new Error(`\u4E0D\u662F\u5B8C\u6574 WebGL 2\uFF1A${n}\uFF1B\u7F3A\u5C11 ${t.join(", ")||"\u7248\u672C\u6807\u8BC6"}`);return{version:n,shadingLanguage:String(i.getParameter(i.SHADING_LANGUAGE_VERSION)),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE)}}function Ql(i,e,t,n){let r=new Map;return{get width(){return i.width},set width(s){i.width=s},get height(){return i.height},set height(s){i.height=s},clientWidth:t,clientHeight:n,style:{},getContext:s=>s==="webgl2"?e:null,addEventListener(s,a){r.has(s)||r.set(s,new Set),r.get(s).add(a)},removeEventListener(s,a){var o;(o=r.get(s))==null||o.delete(a)},dispatch(s,a){let o={type:s,detail:a,preventDefault(){}};for(let l of r.get(s)||[])l(o)}}}function Ta(i){if(i)try{i.dispose()}catch(e){if(!(e instanceof TypeError&&/cancelAnimationFrame/.test(e.message)))throw e}}var $l=class{constructor(e,{width:t,height:n,onReady:r,onTick:s,onState:a,onCameraFrame:o,requireTracking:l,onLayersChange:c,onLayerError:u,debugTimings:h=!1,simulatedCamera:f=!1,planeHitTest:d=!1,camera:p={},platform:v={}}){var b,S,R,w;let{probe:g=Jl,createRenderer:m=C=>new Qr(C),createBackground:_=jl}=v;this.canvas=e,this.cameraName=p.name||"AR",this.onReady=r,this.onTick=s,this.onState=a,this.onCameraFrame=o,this.requireTracking=l,this.debugTimings=h,this.simulatedCamera=f;try{let C=this.gl=e.getContext("webgl2",{alpha:f,antialias:!1}),y=g(C);h&&console.log("[ThreeAR][webgl2]",y),this.facade=Ql(e,C,t,n),this.renderer=m({canvas:this.facade,context:C,alpha:f,antialias:!1}),this.renderer.autoClear=!1,this.renderer.setClearColor(1318955,f?0:1),this.renderer.debug.onShaderError=(H,E)=>{this.shaderError=H.getProgramInfoLog(E)||"Three shader \u7F16\u8BD1\u5931\u8D25"},this.camera=new xt(60,1,.01,300),f&&(this.backdrop=Kl(rs)),this.layers=new os({renderer:this.renderer,camera:this.camera,drawContent:(b=this.backdrop)==null?void 0:b.draw,onChange:c,onError:u,getRenderError:()=>{let H=this.shaderError;return this.shaderError=null,H?new Error(H):null}}),this.renderer.info.autoReset=!1,f||(this.background=_(C)),this.renderer.resetState(),this.resize(t,n);let T=(H,E)=>{H==="error"&&(this.ready=!1,this.layers.pause()),this.onState(H,E)};this.session=f?new ls(e,H=>{this.renderer.info.reset(),this.renderer.clear(),this.updateTracking(!0),this.renderTrackedContent(H)},T):new as({...p,gl:C,maxFps:30,mode:"slam",planeHitTest:d,size:()=>({width:e.width,height:e.height}),onFrame:(H,E)=>this.frame(H,E),onState:T})}catch(C){throw(S=this.layers)==null||S.dispose(),(R=this.background)==null||R.dispose(),(w=this.backdrop)==null||w.dispose(),Ta(this.renderer),C}}resize(e,t){var n;e=Math.max(16,e),t=Math.max(16,t),this.renderer.setSize(e,t,!1),(n=this.layers)==null||n.resize(e,t),(!this.session||this.simulatedCamera)&&(this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}start(){this.stop(),this.layers.clear("session"),this.layers.start(),this.ready=!1,this.tracking=null,this.shaderError=null,this.frames=0,this.reportAt=null,this.startedAt=Date.now(),this.lastFrameAt=null,this.validFrameAt=null,this.cameraFrameAt=null,this.trackingWaitAt=null,this.session.start()}stop(){var e;this.ready=!1,(e=this.layers)==null||e.pause(),this.session.stop()}updateTracking(e){this.tracking!==e&&(this.tracking=e,this.onState(e?this.ready?"trackingrestored":"trackingready":"tracking",e?"\u7A7A\u95F4\u8FFD\u8E2A\u5DF2\u5C31\u7EEA":"\u8BF7\u7F13\u6162\u5DE6\u53F3\u79FB\u52A8\u624B\u673A\uFF0C\u5EFA\u7ACB\u7A7A\u95F4\u5B9A\u4F4D\u2026"))}frame(e,{now:t,acquireMs:n}){var c,u,h,f;let r=Date.now();if(!e){if(this.updateTracking(!1),r-(this.cameraFrameAt||this.startedAt)>1e4)throw new Error("\u672A\u53D6\u5F97\u76F8\u673A\u5E27\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u517C\u5BB9\u6027\u548C\u6743\u9650");return}(u=(c=this.renderer.info)==null?void 0:c.reset)==null||u.call(c);let s=this.session.isTracking()&&Sa(this.camera,e.camera,.01,this.camera.far),a=Date.now()-r,o=Date.now();if(!this.background.draw(e,this.renderer,this.canvas.width,this.canvas.height)){if(this.updateTracking(!1),r-(this.cameraFrameAt||this.startedAt)>1e4)throw new Error(`\u65E0\u6CD5\u83B7\u53D6\u76F8\u673A\u7EB9\u7406\uFF0C\u8BF7\u68C0\u67E5 ${this.cameraName}/WebGL2 \u517C\u5BB9\u6027`);return}this.cameraFrameAt=r;let l=Date.now()-o;if((h=this.onCameraFrame)==null||h.call(this,e),this.updateTracking(s),!s){if(this.layers.update(t,!1),this.layers.render(!1),((f=this.requireTracking)==null?void 0:f.call(this))===!1?this.trackingWaitAt=null:this.trackingWaitAt==null&&(this.trackingWaitAt=r),this.trackingWaitAt!=null&&r-this.trackingWaitAt>3e4)throw new Error("\u7A7A\u95F4\u5B9A\u4F4D\u8D85\u8FC7 30 \u79D2\uFF0C\u8BF7\u5728\u5149\u7EBF\u5145\u8DB3\u3001\u6709\u7EB9\u7406\u7684\u73AF\u5883\u4E2D\u91CD\u8BD5");return}this.renderTrackedContent(t,e.camera,this.debugTimings&&{start:r,acquireMs:n,matrixMs:a,backgroundMs:l})}renderTrackedContent(e,t,n){this.validFrameAt=Date.now(),this.trackingWaitAt=null,this.ready||(this.ready=!0,this.onReady());let r=this.lastFrameAt==null?0:Math.max(0,(e-this.lastFrameAt)/1e3);this.lastFrameAt=e;let s=Date.now();this.onTick(r),this.layers.update(e,!0);let a=this.layers.farPlane();a!==this.camera.far&&(t?Sa(this.camera,t,.01,a):(this.camera.far=a,this.camera.updateProjectionMatrix()));let o=Date.now()-s,l=Date.now();if(this.layers.render(!0),this.shaderError)throw new Error(this.shaderError);if(this.frames=(this.frames||0)+1,this.reportAt||(this.reportAt=e),n&&e-this.reportAt>=2e3){let{start:c,acquireMs:u,matrixMs:h,backgroundMs:f}=n;console.log("[ThreeAR][timings]",JSON.stringify({fps:+(this.frames*1e3/(e-this.reportAt)).toFixed(1),acquireMs:u,matrixMs:h,backgroundSubmitMs:f,businessMs:o,threeSubmitMs:Date.now()-l,frameWorkMs:Date.now()-c+u,drawCalls:this.renderer.info.render.calls,geometries:this.renderer.info.memory.geometries,textures:this.renderer.info.memory.textures,note:"JS/API submission time; GPU completion not measured"})),this.frames=0,this.reportAt=e}}dispose(){var e,t;this.disposed=!0,this.stop(),this.layers.dispose(),(e=this.background)==null||e.dispose(),(t=this.backdrop)==null||t.dispose(),Ta(this.renderer)}};Se();var ec=class{constructor(e,{cameraName:t="AR"}={}){this.gl=e,this.cameraName=t,this.asyncRead=typeof e.getBufferSubData=="function"&&typeof e.clientWaitSync=="function"}allocate(e,t){if(this.width===e&&this.height===t)return;this.dispose();let n=this.gl;if(this.width=e,this.height=t,this.target=n.createFramebuffer(),this.color=n.createRenderbuffer(),!this.target||!this.color)throw new Error("\u65E0\u6CD5\u5206\u914D VPS \u91C7\u6837\u753B\u5E03");if(n.bindRenderbuffer(n.RENDERBUFFER,this.color),n.renderbufferStorage(n.RENDERBUFFER,n.RGBA8,e,t),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,this.target),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,this.color),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw new Error("VPS \u76F8\u673A\u91C7\u6837\u753B\u5E03\u4E0D\u5B8C\u6574")}begin(e,t){let n=this.gl,r=Math.min(1,640/Math.max(e,t)),s=Math.round(e*r),a=Math.round(t*r);try{if(this.allocate(s,a),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,this.target),n.blitFramebuffer(0,0,e,t,0,a,s,0,n.COLOR_BUFFER_BIT,n.LINEAR),n.bindFramebuffer(n.READ_FRAMEBUFFER,this.target),this.asyncRead)try{if(this.pack)n.bindBuffer(n.PIXEL_PACK_BUFFER,this.pack);else{if(this.pack=n.createBuffer(),!this.pack)throw new Error("GPU readback buffer unavailable");n.bindBuffer(n.PIXEL_PACK_BUFFER,this.pack),n.bufferData(n.PIXEL_PACK_BUFFER,s*a*4,n.STREAM_READ)}if(n.readPixels(0,0,s,a,n.RGBA,n.UNSIGNED_BYTE,0),this.fence=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),!this.fence)throw new Error("GPU fence unavailable");return n.flush(),this.submittedAt=Date.now(),null}catch(o){this.asyncRead=!1,this.cancel(),n.bindBuffer(n.PIXEL_PACK_BUFFER,null)}return this.readNow()}finally{n.bindBuffer(n.PIXEL_PACK_BUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null)}}readNow(){let e=this.gl,t=new Uint8Array(this.width*this.height*4);e.bindFramebuffer(e.READ_FRAMEBUFFER,this.target);try{if(e.readPixels(0,0,this.width,this.height,e.RGBA,e.UNSIGNED_BYTE,t),!t[3])throw new Error(`\u8BBE\u5907\u65E0\u6CD5\u8BFB\u53D6 ${this.cameraName} \u76F8\u673A\u753B\u9762`);return t.buffer}finally{e.bindFramebuffer(e.READ_FRAMEBUFFER,null)}}poll(){let e=this.gl;try{let t=e.clientWaitSync(this.fence,0,0);if(t===e.TIMEOUT_EXPIRED&&Date.now()-this.submittedAt<500)return null;if(t!==e.CONDITION_SATISFIED&&t!==e.ALREADY_SIGNALED)throw new Error("GPU readback unavailable");let n=new Uint8Array(this.width*this.height*4);if(e.bindBuffer(e.PIXEL_PACK_BUFFER,this.pack),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,n),!n[3])throw new Error("GPU readback returned no pixels");return this.cancel(),n.buffer}catch(t){return this.asyncRead=!1,this.cancel(),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),this.readNow()}finally{e.bindBuffer(e.PIXEL_PACK_BUFFER,null)}}cancel(){this.fence&&this.gl.deleteSync(this.fence),this.fence=null}dispose(){this.cancel();let e=this.gl;this.pack&&e.deleteBuffer(this.pack),this.color&&e.deleteRenderbuffer(this.color),this.target&&e.deleteFramebuffer(this.target),this.pack=this.color=this.target=null,this.width=this.height=0}};function q_(i){return new Ze().decode(i)}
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
