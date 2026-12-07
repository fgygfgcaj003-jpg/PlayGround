(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Vo="187",bu=0,Rl=1,wu=2,Cs=1,Ya=2,Ts=3,Si=0,on=1,an=2,Qi=0,ji=1,ts=2,Cl=3,Pl=4,Eu=5,Ki=100,Tu=101,Au=102,Ru=103,Cu=104,Pu=200,Lu=201,Iu=202,Du=203,oh=204,lh=205,Nu=206,Uu=207,Ou=208,Fu=209,zu=210,ku=211,Bu=212,Gu=213,Vu=214,$a=0,Ka=1,Za=2,Us=3,Ja=4,Qa=5,ja=6,to=7,ch=0,Hu=1,Wu=2,Xn=0,hh=1,uh=2,dh=3,Ho=4,fh=5,ph=6,mh=7,gh=300,ns=301,Os=302,la=303,ca=304,is=1e3,Pn=1001,eo=1002,$e=1003,Xu=1004,Ys=1005,je=1006,ha=1007,ai=1008,dn=1009,xh=1010,vh=1011,Fs=1012,Wo=1013,Dn=1014,wn=1015,Nn=1016,Xo=1017,qo=1018,ss=1020,_h=35902,yh=35899,Mh=1021,Sh=1022,Ln=1023,li=1026,oi=1027,Yo=1028,$o=1029,bi=1030,Ko=1031,Zo=1033,Pr=33776,Lr=33777,Ir=33778,Dr=33779,no=35840,io=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,co=37488,ho=37489,Or=37490,uo=37491,fo=37808,po=37809,mo=37810,go=37811,xo=37812,vo=37813,_o=37814,yo=37815,Mo=37816,So=37817,bo=37818,wo=37819,Eo=37820,To=37821,Ao=36492,Ro=36494,Co=36495,Po=36283,Lo=36284,Fr=36285,Io=36286,qu=3200,Do=0,Yu=1,ri="",We="srgb",zr="srgb-linear",kr="linear",ve="srgb",ua=7680,$u=519,Ku=512,Zu=513,Ju=514,bh=515,Qu=516,ju=517,wh=518,Eh=519,Th=35044,Zi=35048,Ll="300 es",En=2e3,zs=2001;function td(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ed(){const s=Br("canvas");return s.style.display="block",s}const Il={};function Gr(...s){const t="THREE."+s.shift();console.log(t,...s)}function Ah(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ht(...s){s=Ah(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function fe(...s){s=Ah(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Nr(...s){const t=s.join(" ");t in Il||(Il[t]=!0,Ht(...s))}function nd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const id={[$a]:$a,[Za]:ja,[Ja]:Ja,[Us]:Qa,[Ka]:Ka,[ja]:Za,[to]:to,[Qa]:Us};class Ei{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Dl=1234567;const Ps=Math.PI/180,ks=180/Math.PI;function Kn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[s&255]+Je[s>>8&255]+Je[s>>16&255]+Je[s>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function Jo(s,t){return(s%t+t)%t}function sd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function rd(s,t,e){return s!==t?(e-s)/(t-s):0}function Ls(s,t,e){return(1-e)*s+e*t}function ad(s,t,e,n){return Ls(s,t,1-Math.exp(-e*n))}function od(s,t=1){return t-Math.abs(Jo(s,t*2)-t)}function ld(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function cd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function hd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ud(s,t){return s+Math.random()*(t-s)}function dd(s){return s*(.5-Math.random())}function fd(s){s!==void 0&&(Dl=s);let t=Dl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pd(s){return s*Ps}function md(s){return s*ks}function gd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function xd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Rh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vd(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jr(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qo(s,t){if(t.constructor===Float32Array)return s;const e=Jr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function jo(s,t){if(t.constructor===Float32Array)return s;const e=Jr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const _d={DEG2RAD:Ps,RAD2DEG:ks,generateUUID:Kn,clamp:ie,euclideanModulo:Jo,mapLinear:sd,inverseLerp:rd,lerp:Ls,damp:ad,pingpong:od,smoothstep:ld,smootherstep:cd,randInt:hd,randFloat:ud,randFloatSpread:dd,seededRandom:fd,degToRad:pd,radToDeg:md,isPowerOfTwo:gd,ceilPowerOfTwo:xd,floorPowerOfTwo:Rh,setQuaternionFromProperEuler:vd,normalize:jo,denormalize:Qo},fl=class fl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fl.prototype.isVector2=!0;let ot=fl;class Tn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){const v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+x*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const pl=class pl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pl.prototype.isVector3=!0;let C=pl;const da=new C,Nl=new Tn,ml=class ml{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],M=i[4],y=i[7],T=i[2],E=i[5],_=i[8];return r[0]=a*x+o*v+l*T,r[3]=a*g+o*M+l*E,r[6]=a*m+o*y+l*_,r[1]=c*x+h*v+u*T,r[4]=c*g+h*M+u*E,r[7]=c*m+h*y+u*_,r[2]=f*x+d*v+p*T,r[5]=f*g+d*M+p*E,r[8]=f*m+d*y+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fa.makeScale(t,e)),this}rotate(t){return Nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return Nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ml.prototype.isMatrix3=!0;let qt=ml;const fa=new qt,Ul=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ol=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){const s={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?kr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[zr]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:Ul,fromXYZ:Ol,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Ul,fromXYZ:Ol,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),s}const he=yd();function qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ci;class Md{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ci===void 0&&(Ci=Br("canvas")),Ci.width=t.width,Ci.height=t.height;const i=Ci.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ci}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Br("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Sd=0;class tl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(pa(i[a].image)):r.push(pa(i[a]))}else r=pa(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function pa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Md.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}let bd=0;const ma=new C;class tn extends Ei{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=Pn,i=Pn,r=je,a=ai,o=Ln,l=dn,c=tn.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Kn(),this.name="",this.source=new tl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ma).x}get height(){return this.source.getSize(ma).y}get depth(){return this.source.getSize(ma).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=gh;tn.DEFAULT_ANISOTROPY=1;const gl=class gl{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(d+1)/2,T=(m+1)/2,E=(h+f)/4,_=(u+x)/4,b=(p+g)/4;return M>y&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=E/n,r=_/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=b/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=_/r,i=b/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gl.prototype.isVector4=!0;let Te=gl;class wd extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new tl(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends wd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ch extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ed extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Zr=class Zr{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,p,x,g)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),a=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Td,t,Ad)}lookAt(t,e,n){const i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Qn.crossVectors(n,hn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Qn.crossVectors(n,hn)),Qn.normalize(),$s.crossVectors(hn,Qn),i[0]=Qn.x,i[4]=$s.x,i[8]=hn.x,i[1]=Qn.y,i[5]=$s.y,i[9]=hn.y,i[2]=Qn.z,i[6]=$s.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],M=n[7],y=n[11],T=n[15],E=i[0],_=i[4],b=i[8],P=i[12],R=i[1],I=i[5],F=i[9],U=i[13],L=i[2],z=i[6],X=i[10],k=i[14],nt=i[3],W=i[7],J=i[11],et=i[15];return r[0]=a*E+o*R+l*L+c*nt,r[4]=a*_+o*I+l*z+c*W,r[8]=a*b+o*F+l*X+c*J,r[12]=a*P+o*U+l*k+c*et,r[1]=h*E+u*R+f*L+d*nt,r[5]=h*_+u*I+f*z+d*W,r[9]=h*b+u*F+f*X+d*J,r[13]=h*P+u*U+f*k+d*et,r[2]=p*E+x*R+g*L+m*nt,r[6]=p*_+x*I+g*z+m*W,r[10]=p*b+x*F+g*X+m*J,r[14]=p*P+x*U+g*k+m*et,r[3]=v*E+M*R+y*L+T*nt,r[7]=v*_+M*I+y*z+T*W,r[11]=v*b+M*F+y*X+T*J,r[15]=v*P+M*U+y*k+T*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*d-c*f,M=o*d-c*u,y=o*f-l*u,T=a*d-c*h,E=a*f-l*h,_=a*u-o*h;return e*(x*v-g*M+m*y)-n*(p*v-g*T+m*E)+i*(p*M-x*T+m*_)-r*(p*y-x*E+g*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-n*a,M=e*l-i*a,y=e*c-r*a,T=n*l-i*o,E=n*c-r*o,_=i*c-r*l,b=h*x-u*p,P=h*g-f*p,R=h*m-d*p,I=u*g-f*x,F=u*m-d*x,U=f*m-d*g,L=v*U-M*F+y*I+T*R-E*P+_*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/L;return t[0]=(o*U-l*F+c*I)*z,t[1]=(i*F-n*U-r*I)*z,t[2]=(x*_-g*E+m*T)*z,t[3]=(f*E-u*_-d*T)*z,t[4]=(l*R-a*U-c*P)*z,t[5]=(e*U-i*R+r*P)*z,t[6]=(g*y-p*_-m*M)*z,t[7]=(h*_-f*y+d*M)*z,t[8]=(a*F-o*R+c*b)*z,t[9]=(n*R-e*F-r*b)*z,t[10]=(p*E-x*y+m*v)*z,t[11]=(u*y-h*E-d*v)*z,t[12]=(o*P-a*I-l*b)*z,t[13]=(e*I-n*P+i*b)*z,t[14]=(x*M-p*T-g*v)*z,t[15]=(h*T-u*M+f*v)*z,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,g=a*u,m=o*u,v=l*c,M=l*h,y=l*u,T=n.x,E=n.y,_=n.z;return i[0]=(1-(x+m))*T,i[1]=(d+y)*T,i[2]=(p-M)*T,i[3]=0,i[4]=(d-y)*E,i[5]=(1-(f+m))*E,i[6]=(g+v)*E,i[7]=0,i[8]=(p+M)*_,i[9]=(g-v)*_,i[10]=(1-(f+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Pi.set(i[0],i[1],i[2]).length();const o=Pi.set(i[4],i[5],i[6]).length(),l=Pi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),vn.copy(this);const c=1/a,h=1/o,u=1/l;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=En,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===En)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===zs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=En,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===En)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===zs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zr.prototype.isMatrix4=!0;let ue=Zr;const Pi=new C,vn=new ue,Td=new C(0,0,0),Ad=new C(1,1,1),Qn=new C,$s=new C,hn=new C,Fl=new ue,zl=new Tn;class gn{constructor(t=0,e=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zl.setFromEuler(this),this.setFromQuaternion(zl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Ph{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rd=0;const kl=new C,Li=new Tn,zn=new ue,Ks=new C,hs=new C,Cd=new C,Pd=new Tn,Bl=new C(1,0,0),Gl=new C(0,1,0),Vl=new C(0,0,1),Hl={type:"added"},Ld={type:"removed"},Ii={type:"childadded",child:null},ga={type:"childremoved",child:null};class Ue extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new C,e=new gn,n=new Tn,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new qt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(Bl,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return kl.copy(t).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bl,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(hs,Ks,this.up):zn.lookAt(Ks,hs,this.up),this.quaternion.setFromRotationMatrix(zn),i&&(zn.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(zn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ld),ga.child=t,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,Cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ue.DEFAULT_UP=new C(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xt extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Id={type:"move"};class xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function va(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=Jo(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=va(a,r,t+1/3),this.g=va(a,r,t),this.b=va(a,r,t-1/3)}return he.colorSpaceToWorking(this,i),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){const n=Lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return he.workingToColorSpace(Qe.copy(this),t),Math.round(ie(Qe.r*255,0,255))*65536+Math.round(ie(Qe.g*255,0,255))*256+Math.round(ie(Qe.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Qe.copy(this),e);const n=Qe.r,i=Qe.g,r=Qe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=We){he.workingToColorSpace(Qe.copy(this),t);const e=Qe.r,n=Qe.g,i=Qe.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Zs);const n=Ls(jn.h,Zs.h,e),i=Ls(jn.s,Zs.s,e),r=Ls(jn.l,Zs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new Lt;Lt.NAMES=Lh;class el{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new el(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dd extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const _n=new C,kn=new C,_a=new C,Bn=new C,Di=new C,Ni=new C,Wl=new C,ya=new C,Ma=new C,Sa=new C,ba=new Te,wa=new Te,Ea=new Te;class mn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_n.subVectors(t,e),i.cross(_n);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){_n.subVectors(i,e),kn.subVectors(n,e),_a.subVectors(t,e);const a=_n.dot(_n),o=_n.dot(kn),l=_n.dot(_a),c=kn.dot(kn),h=kn.dot(_a),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return ba.setScalar(0),wa.setScalar(0),Ea.setScalar(0),ba.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Ea.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ba,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(Ea,r.z),a}static isFrontFacing(t,e,n,i){return _n.subVectors(n,e),kn.subVectors(t,e),_n.cross(kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),_n.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Di.subVectors(i,n),Ni.subVectors(r,n),ya.subVectors(t,n);const l=Di.dot(ya),c=Ni.dot(ya);if(l<=0&&c<=0)return e.copy(n);Ma.subVectors(t,i);const h=Di.dot(Ma),u=Ni.dot(Ma);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Di,a);Sa.subVectors(t,r);const d=Di.dot(Sa),p=Ni.dot(Sa);if(p>=0&&d<=p)return e.copy(r);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ni,o);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Wl.subVectors(r,i),o=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Wl,o);const m=1/(g+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Di,a).addScaledVector(Ni,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ti{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Qs.subVectors(this.max,us),Ui.subVectors(t.a,us),Oi.subVectors(t.b,us),Fi.subVectors(t.c,us),ti.subVectors(Oi,Ui),ei.subVectors(Fi,Oi),fi.subVectors(Ui,Fi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-fi.z,fi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,fi.z,0,-fi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-fi.y,fi.x,0];return!Ta(e,Ui,Oi,Fi,Qs)||(e=[1,0,0,0,1,0,0,0,1],!Ta(e,Ui,Oi,Fi,Qs))?!1:(js.crossVectors(ti,ei),e=[js.x,js.y,js.z],Ta(e,Ui,Oi,Fi,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Gn=[new C,new C,new C,new C,new C,new C,new C,new C],yn=new C,Js=new Ti,Ui=new C,Oi=new C,Fi=new C,ti=new C,ei=new C,fi=new C,us=new C,Qs=new C,js=new C,pi=new C;function Ta(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){pi.fromArray(s,r);const o=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const De=new C,tr=new ot;let Nd=0;class Ne extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?Jr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qo(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):jo(t,this.array)}}class Ih extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Dh extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Ud=new Ti,ds=new C,Aa=new C;class Ai{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ud.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ds,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(Aa)),this.expandByPoint(ds.copy(t.center).sub(Aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Od=0;const fn=new ue,Ra=new Ue,zi=new C,un=new Ti,fs=new Ti,Ve=new C;class Ce extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?Dh:Ih)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(un.min,fs.min),un.expandByPoint(Ve),Ve.addVectors(un.max,fs.max),un.expandByPoint(Ve)):(un.expandByPoint(fs.min),un.expandByPoint(fs.max))}un.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ve.fromBufferAttribute(o,c),l&&(zi.fromBufferAttribute(t,c),Ve.add(zi)),i=Math.max(i,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new C,l[P]=new C;const h=new C,u=new C,f=new C,d=new ot,p=new ot,x=new ot,g=new C,m=new C;function v(P,R,I){c[P]=c[R]=c[I]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),u.sub(h),f.sub(h),p.sub(d),x.sub(d);const F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),o[P].add(g),o[R].add(g),o[I].add(g),l[P].add(m),l[R].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,R=M.length;P<R;++P){const I=M[P],F=I.start,U=I.count;for(let L=F,z=F+U;L<z;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new C,T=new C,E=new C,_=new C;function b(P){E.fromBufferAttribute(i,P),_.copy(E);const R=o[P];y.copy(R),y.sub(E.multiplyScalar(E.dot(R))).normalize(),T.crossVectors(_,R);const F=T.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Ne(f,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Th,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Xl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Xl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Xl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Kn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const sn=new C;class Vr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Jr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qo(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):jo(t,this.data.array)}}const Ca=new C,zd=new C,kd=new qt;class si{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ca.subVectors(n,e).cross(zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Ca),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kd.getNormalMatrix(t),i=this.coplanarPoint(Ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Bd=0;class ci extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=ji,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=lh,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Qr extends ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ki;const ps=new C,Bi=new C,Gi=new C,Vi=new ot,ms=new ot,Nh=new ue,er=new C,gs=new C,nr=new C,ql=new ot,Pa=new ot,Yl=new ot;class nl extends Ue{constructor(t=new Qr){if(super(),this.isSprite=!0,this.type="Sprite",ki===void 0){ki=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fd(e,5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute("position",new Vr(n,3,0,!1)),ki.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=ki,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bi.setFromMatrixScale(this.matrixWorld),Nh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bi.multiplyScalar(-Gi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;ir(er.set(-.5,-.5,0),Gi,a,Bi,i,r),ir(gs.set(.5,-.5,0),Gi,a,Bi,i,r),ir(nr.set(.5,.5,0),Gi,a,Bi,i,r),ql.set(0,0),Pa.set(1,0),Yl.set(1,1);let o=t.ray.intersectTriangle(er,gs,nr,!1,ps);if(o===null&&(ir(gs.set(-.5,.5,0),Gi,a,Bi,i,r),Pa.set(0,1),o=t.ray.intersectTriangle(er,nr,gs,!1,ps),o===null))return;const l=t.ray.origin.distanceTo(ps);l<t.near||l>t.far||e.push({distance:l,point:ps.clone(),uv:mn.getInterpolation(ps,er,gs,nr,ql,Pa,Yl,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function ir(s,t,e,n,i,r){Vi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ms.x=r*Vi.x-i*Vi.y,ms.y=i*Vi.x+r*Vi.y):ms.copy(Vi),s.copy(t),s.x+=ms.x,s.y+=ms.y,s.applyMatrix4(Nh)}const Vn=new C,La=new C,sr=new C,rr=new C;class il{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){La.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),rr.copy(this.origin).sub(La);const r=t.distanceTo(e)*.5,a=-this.direction.dot(sr),o=rr.dot(this.direction),l=-rr.dot(sr),c=rr.lengthSq(),h=Math.abs(1-a*a);let u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(La).addScaledVector(sr,f),d}intersectSphere(t,e){if(t.radius<0)return null;Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),T=Math.abs(c),E=Math.abs(h);let _,b,P,R,I,F,U,L,z,X,k,nt;if(y>=T&&y>=E?(P=l,F=u,z=p,nt=m,l>=0?(_=c,b=h,R=f,I=d,U=x,L=g,X=v,k=M):(_=h,b=c,R=d,I=f,U=g,L=x,X=M,k=v)):T>=E?(P=c,F=f,z=x,nt=v,c>=0?(_=h,b=l,R=d,I=u,U=g,L=p,X=M,k=m):(_=l,b=h,R=u,I=d,U=p,L=g,X=m,k=M)):(P=h,F=d,z=g,nt=M,h>=0?(_=l,b=c,R=u,I=f,U=p,L=x,X=m,k=v):(_=c,b=l,R=f,I=u,U=x,L=p,X=v,k=m)),P===0)return null;const W=_/P,J=b/P,et=1/P,Tt=R-W*F,Gt=I-J*F,Y=U-W*z,yt=L-J*z,At=X-W*nt,Ft=k-J*nt,Mt=At*yt-Ft*Y,zt=Tt*Ft-Gt*At,Se=Y*Gt-yt*Tt;if(i){if(Mt<0||zt<0||Se<0)return null}else if((Mt<0||zt<0||Se<0)&&(Mt>0||zt>0||Se>0))return null;const Vt=Mt+zt+Se;if(Vt===0)return null;const te=et*(Mt*F+zt*z+Se*nt);return(Vt>0?te<0:te>0)?null:this.at(te/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const $l=new ue,mi=new il,ar=new Ai,Kl=new C,or=new C,lr=new C,cr=new C,Ia=new C,hr=new C,Zl=new C,ur=new C;class se extends Ue{constructor(t=new Ce,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ia.fromBufferAttribute(u,t),a?hr.addScaledVector(Ia,h):hr.addScaledVector(Ia.sub(e),h))}e.add(hr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(ar.containsPoint(mi.origin)===!1&&(mi.intersectSphere(ar,Kl)===null||mi.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&($l.copy(r).invert(),mi.copy(t.ray).applyMatrix4($l),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,T=M;y<T;y+=3){const E=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);i=dr(this,m,t,n,c,h,u,E,_,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const v=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);i=dr(this,a,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,T=M;y<T;y+=3){const E=y,_=y+1,b=y+2;i=dr(this,m,t,n,c,h,u,E,_,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const v=g,M=g+1,y=g+2;i=dr(this,a,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Gd(s,t,e,n,i,r,a,o){let l;if(t.side===on?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Si,o),l===null)return null;ur.copy(o),ur.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ur);return c<e.near||c>e.far?null:{distance:c,point:ur.clone(),object:s}}function dr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,or),s.getVertexPosition(l,lr),s.getVertexPosition(c,cr);const h=Gd(s,t,e,n,or,lr,cr,Zl);if(h){const u=new C;mn.getBarycoord(Zl,or,lr,cr,u),i&&(h.uv=mn.getInterpolatedAttribute(i,o,l,c,u,new ot)),r&&(h.uv1=mn.getInterpolatedAttribute(r,o,l,c,u,new ot)),a&&(h.normal=mn.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new C,materialIndex:0};mn.getNormal(or,lr,cr,f.normal),h.face=f,h.barycoord=u}return h}class Uh extends tn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=$e,h=$e,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jl extends Ne{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hi=new ue,Ql=new ue,fr=[],jl=new Ti,Vd=new ue,xs=new se,vs=new Ai;class _i extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),jl.copy(t.boundingBox).applyMatrix4(Hi),this.boundingBox.union(jl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),vs.copy(t.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),t.ray.intersectsSphere(vs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Hi),Ql.multiplyMatrices(n,Hi),xs.matrixWorld=Ql,xs.raycast(t,fr);for(let a=0,o=fr.length;a<o;a++){const l=fr[a];l.instanceId=r,l.object=this,e.push(l)}fr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Jl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uh(new Float32Array(i*this.count),i,this.count,Yo,wn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gi=new Ai,Hd=new ot(.5,.5),pr=new C;class Bs{constructor(t=new si,e=new si,n=new si,i=new si,r=new si,a=new si){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],M=r[13],y=r[14],T=r[15];if(i[0].setComponents(c-a,d-h,m-p,T-v).normalize(),i[1].setComponents(c+a,d+h,m+p,T+v).normalize(),i[2].setComponents(c+o,d+u,m+x,T+M).normalize(),i[3].setComponents(c-o,d-u,m-x,T-M).normalize(),n)i[4].setComponents(l,f,g,y).normalize(),i[5].setComponents(c-l,d-f,m-g,T-y).normalize();else if(i[4].setComponents(c-l,d-f,m-g,T-y).normalize(),e===En)i[5].setComponents(c+l,d+f,m+g,T+y).normalize();else if(e===zs)i[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);const e=Hd.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(pr.x=i.normal.x>0?t.max.x:t.min.x,pr.y=i.normal.y>0?t.max.y:t.min.y,pr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tc=new ue;class sl{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Bs),n[i].setFromProjectionMatrix(tc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Bs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new sl().copy(this)}}class Oh extends ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Hr=new C,Wr=new C,ec=new ue,_s=new il,mr=new Ai,Da=new C,nc=new C;class Wd extends Ue{constructor(t=new Ce,e=new Oh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Hr.fromBufferAttribute(e,i-1),Wr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Hr.distanceTo(Wr);t.setAttribute("lineDistance",new ge(n,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(i),mr.radius+=r,t.ray.intersectsSphere(mr)===!1)return;ec.copy(i).invert(),_s.copy(t.ray).applyMatrix4(ec);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){const m=h.getX(x),v=h.getX(x+1),M=gr(this,t,_s,l,m,v,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(d),m=gr(this,t,_s,l,x,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){const m=gr(this,t,_s,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=gr(this,t,_s,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function gr(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(Hr.fromBufferAttribute(o,i),Wr.fromBufferAttribute(o,r),e.distanceSqToSegment(Hr,Wr,Da,nc)>n)return;Da.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Da);if(!(c<t.near||c>t.far))return{distance:c,point:nc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const ic=new C,sc=new C;class Xd extends Wd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ic.fromBufferAttribute(e,i),sc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ic.distanceTo(sc);t.setAttribute("lineDistance",new ge(n,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fh extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const rc=new ue,No=new il,xr=new Ai,vr=new C;class zh extends Ue{constructor(t=new Ce,e=new Fh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(i),xr.radius+=r,t.ray.intersectsSphere(xr)===!1)return;rc.copy(i).invert(),No.copy(t.ray).applyMatrix4(rc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){const g=c.getX(p);vr.fromBufferAttribute(u,g),ac(vr,g,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)vr.fromBufferAttribute(u,p),ac(vr,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ac(s,t,e,n,i,r,a){const o=No.distanceSqToPoint(s);if(o<e){const l=new C;No.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class kh extends tn{constructor(t=[],e=ns,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $n extends tn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rs extends tn{constructor(t,e,n=Dn,i,r,a,o=$e,l=$e,c,h=li,u=1){if(h!==li&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Bh extends rs{constructor(t,e=Dn,n=ns,i,r,a=$e,o=$e,l,c=li){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Gh extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Oe extends Ce{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function p(x,g,m,v,M,y,T,E,_,b,P){const R=y/_,I=T/b,F=y/2,U=T/2,L=E/2,z=_+1,X=b+1;let k=0,nt=0;const W=new C;for(let J=0;J<X;J++){const et=J*I-U;for(let Tt=0;Tt<z;Tt++){const Gt=Tt*R-F;W[x]=Gt*v,W[g]=et*M,W[m]=L,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=E>0?1:-1,h.push(W.x,W.y,W.z),u.push(Tt/_),u.push(1-J/b),k+=1}}for(let J=0;J<b;J++)for(let et=0;et<_;et++){const Tt=f+et+z*J,Gt=f+et+z*(J+1),Y=f+(et+1)+z*(J+1),yt=f+(et+1)+z*J;l.push(Tt,Gt,yt),l.push(Gt,Y,yt),nt+=6}o.addGroup(d,nt,P),d+=nt,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class jr extends Ce{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const x=[],g=n/2;let m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function v(){const y=new C,T=new C;let E=0;const _=(e-t)/n;for(let b=0;b<=r;b++){const P=[],R=b/r,I=R*(e-t)+t;for(let F=0;F<=i;F++){const U=F/i,L=U*l+o,z=Math.sin(L),X=Math.cos(L);T.x=I*z,T.y=-R*n+g,T.z=I*X,u.push(T.x,T.y,T.z),y.set(z,_,X).normalize(),f.push(y.x,y.y,y.z),d.push(U,1-R),P.push(p++)}x.push(P)}for(let b=0;b<i;b++)for(let P=0;P<r;P++){const R=x[P][b],I=x[P+1][b],F=x[P+1][b+1],U=x[P][b+1];(t>0||P!==0)&&(h.push(R,I,U),E+=3),(e>0||P!==r-1)&&(h.push(I,F,U),E+=3)}c.addGroup(m,E,0),m+=E}function M(y){const T=p,E=new ot,_=new C;let b=0;const P=y===!0?t:e,R=y===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),p++;const I=p;for(let F=0;F<=i;F++){const L=F/i*l+o,z=Math.cos(L),X=Math.sin(L);_.x=P*X,_.y=g*R,_.z=P*z,u.push(_.x,_.y,_.z),f.push(0,R,0),E.x=z*.5+.5,E.y=X*.5*R+.5,d.push(E.x,E.y),p++}for(let F=0;F<i;F++){const U=T+F,L=I+F;y===!0?h.push(L,L+1,U):h.push(L+1,L,U),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ta extends jr{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ta(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ea extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new C,y=new C,T=new C;for(let E=0;E<e.length;E+=3)d(e[E+0],M),d(e[E+1],y),d(e[E+2],T),l(M,y,T,v)}function l(v,M,y,T){const E=T+1,_=[];for(let b=0;b<=E;b++){_[b]=[];const P=v.clone().lerp(y,b/E),R=M.clone().lerp(y,b/E),I=E-b;for(let F=0;F<=I;F++)F===0&&b===E?_[b][F]=P:_[b][F]=P.clone().lerp(R,F/I)}for(let b=0;b<E;b++)for(let P=0;P<2*(E-b)-1;P++){const R=Math.floor(P/2);P%2===0?(f(_[b][R+1]),f(_[b+1][R]),f(_[b][R])):(f(_[b][R+1]),f(_[b+1][R+1]),f(_[b+1][R]))}}function c(v){const M=new C;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){const v=new C;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const y=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(y,1-T)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){const M=a[v+0],y=a[v+2],T=a[v+4],E=Math.max(M,y,T),_=Math.min(M,y,T);E>.9&&_<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){const y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){const v=new C,M=new C,y=new C,T=new C,E=new ot,_=new ot,b=new ot;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),E.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),T.copy(v).add(M).add(y).divideScalar(3);const I=g(T);x(E,R+0,v,I),x(_,R+2,M,I),x(b,R+4,y,I)}}function x(v,M,y,T){T<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.vertices,t.indices,t.radius,t.detail)}}class rl extends ea{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new rl(t.radius,t.detail)}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ot:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,i=[],r=[],a=[],o=new C,l=new ue;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ie(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class al extends On{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class qd extends al{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ol(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const oc=new C,lc=new C,Na=new ol,Ua=new ol,Oa=new ol;class Vh extends On{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(lc.subVectors(i[0],i[1]).add(i[0]),c=lc);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(oc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=oc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Na.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),Ua.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),Oa.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Na.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ua.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Oa.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Na.calc(l),Ua.calc(l),Oa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Yd(s,t){const e=1-s;return e*e*t}function $d(s,t){return 2*(1-s)*s*t}function Kd(s,t){return s*s*t}function Is(s,t,e,n){return Yd(s,t)+$d(s,e)+Kd(s,n)}function Zd(s,t){const e=1-s;return e*e*e*t}function Jd(s,t){const e=1-s;return 3*e*e*s*t}function Qd(s,t){return 3*(1-s)*s*s*t}function jd(s,t){return s*s*s*t}function Ds(s,t,e,n,i){return Zd(s,t)+Jd(s,e)+Qd(s,n)+jd(s,i)}class Hh extends On{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ds(t,i.x,r.x,a.x,o.x),Ds(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tf extends On{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ds(t,i.x,r.x,a.x,o.x),Ds(t,i.y,r.y,a.y,o.y),Ds(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wh extends On{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ef extends On{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xh extends On{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Is(t,i.x,r.x,a.x),Is(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nf extends On{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Is(t,i.x,r.x,a.x),Is(t,i.y,r.y,a.y),Is(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qh extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(cc(o,l.x,c.x,h.x,u.x),cc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ot().fromArray(i))}return this}}var Uo=Object.freeze({__proto__:null,ArcCurve:qd,CatmullRomCurve3:Vh,CubicBezierCurve:Hh,CubicBezierCurve3:tf,EllipseCurve:al,LineCurve:Wh,LineCurve3:ef,QuadraticBezierCurve:Xh,QuadraticBezierCurve3:nf,SplineCurve:qh});class sf extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Uo[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class hc extends sf{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Wh(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Xh(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Hh(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new qh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new al(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Yh extends hc{constructor(t){super(t),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new hc().fromJSON(i))}return this}}function rf(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=$h(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=hf(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<i;f+=e){const d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Gs(r,a,e,o,l,c,0),a}function $h(s,t,e,n,i){let r;if(i===Mf(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=uc(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=uc(a/n|0,s[a],s[a+1],r);return r&&as(r,r.next)&&(Hs(r),r=r.next),r}function wi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(as(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Hs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gs(s,t,e,n,i,r,a){if(!s)return;!a&&r&&mf(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?of(s,n,i,r):af(s)){t.push(l.i,s.i,c.i),Hs(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=lf(wi(s),t),Gs(s,t,e,n,i,r,2)):a===2&&cf(s,t,e,n,i,r):Gs(wi(s),t,e,n,i,r,1);break}}}function af(s){const t=s.prev,e=s,n=s.next;if(Ae(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&As(i,o,r,l,a,c,p.x,p.y)&&Ae(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function of(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Ae(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),g=Math.max(h,u,f),m=Oo(d,p,t,e,n),v=Oo(x,g,t,e,n);let M=s.prevZ,y=s.nextZ;for(;M&&M.z>=m&&y&&y.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&As(o,h,l,u,c,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&As(o,h,l,u,c,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&As(o,h,l,u,c,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&As(o,h,l,u,c,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lf(s,t){let e=s;do{const n=e.prev,i=e.next.next;!as(n,i)&&Zh(n,e,e.next,i)&&Vs(n,i)&&Vs(i,n)&&(t.push(n.i,e.i,i.i),Hs(e),Hs(e.next),e=s=i),e=e.next}while(e!==s);return wi(e)}function cf(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vf(a,o)){let l=Jh(a,o);a=wi(a,a.next),l=wi(l,l.next),Gs(a,t,e,n,i,r,0),Gs(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function hf(s,t,e,n){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=$h(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(xf(c))}i.sort(uf);for(let r=0;r<i.length;r++)e=df(i[r],e);return e}function uf(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function df(s,t){const e=ff(s,t);if(!e)return t;const n=Jh(e,s);return wi(n,n.next),wi(e,e.next)}function ff(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,a;if(as(s,e))return e;do{if(as(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Kh(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Vs(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&pf(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function pf(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function mf(s,t,e,n){let i=s;do i.z===0&&(i.z=Oo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,gf(i)}function gf(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Oo(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function xf(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Kh(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function As(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Kh(s,t,e,n,i,r,a,o)}function vf(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!_f(s,t)&&(Vs(s,t)&&Vs(t,s)&&yf(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||as(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function as(s,t){return s.x===t.x&&s.y===t.y}function Zh(s,t,e,n){const i=yr(Ae(s,t,e)),r=yr(Ae(s,t,n)),a=yr(Ae(e,n,s)),o=yr(Ae(e,n,t));return!!(i!==r&&a!==o||i===0&&_r(s,e,t)||r===0&&_r(s,n,t)||a===0&&_r(e,s,n)||o===0&&_r(e,t,n))}function _r(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function yr(s){return s>0?1:s<0?-1:0}function _f(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Zh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Vs(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function yf(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Jh(s,t){const e=Fo(s.i,s.x,s.y),n=Fo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function uc(s,t,e,n){const i=Fo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Hs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Fo(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mf(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Sf{static triangulate(t,e,n=2){return rf(t,e,n)}}class Ji{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ji.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];dc(t),fc(n,t);let a=t.length;e.forEach(dc);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,fc(n,e[l]);const o=Sf.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function dc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function fc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ll extends Ce{constructor(t=new Yh([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ge(i,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:bf;let M,y=!1,T,E,_,b;if(m){M=m.getSpacedPoints(h),y=!0,f=!1;const j=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,j),E=new C,_=new C,b=new C}f||(g=0,d=0,p=0,x=0);const P=o.extractPoints(c);let R=P.shape;const I=P.holes;if(!Ji.isClockWise(R)){R=R.reverse();for(let j=0,dt=I.length;j<dt;j++){const lt=I[j];Ji.isClockWise(lt)&&(I[j]=lt.reverse())}}function U(j){const lt=10000000000000001e-36;let Et=j[0];for(let _t=1;_t<=j.length;_t++){const Kt=_t%j.length,Nt=j[Kt],ae=Nt.x-Et.x,oe=Nt.y-Et.y,pe=ae*ae+oe*oe,O=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Et.x),Math.abs(Et.y)),Le=lt*O*O;if(pe<=Le){j.splice(Kt,1),_t--;continue}Et=Nt}}U(R),I.forEach(U);const L=I.length,z=R;for(let j=0;j<L;j++){const dt=I[j];R=R.concat(dt)}function X(j,dt,lt){return dt||fe("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(dt,lt)}const k=R.length;function nt(j,dt,lt){let Et,_t,Kt;const Nt=j.x-dt.x,ae=j.y-dt.y,oe=lt.x-j.x,pe=lt.y-j.y,O=Nt*Nt+ae*ae,Le=Nt*pe-ae*oe;if(Math.abs(Le)>Number.EPSILON){const ne=Math.sqrt(O),_e=Math.sqrt(oe*oe+pe*pe),gt=dt.x-ae/ne,Re=dt.y+Nt/ne,kt=lt.x-pe/_e,Wt=lt.y+oe/_e,A=((kt-gt)*pe-(Wt-Re)*oe)/(Nt*pe-ae*oe);Et=gt+Nt*A-j.x,_t=Re+ae*A-j.y;const S=Et*Et+_t*_t;if(S<=2)return new ot(Et,_t);Kt=Math.sqrt(S/2)}else{let ne=!1;Nt>Number.EPSILON?oe>Number.EPSILON&&(ne=!0):Nt<-Number.EPSILON?oe<-Number.EPSILON&&(ne=!0):Math.sign(ae)===Math.sign(pe)&&(ne=!0),ne?(Et=-ae,_t=Nt,Kt=Math.sqrt(O)):(Et=Nt,_t=ae,Kt=Math.sqrt(O/2))}return new ot(Et/Kt,_t/Kt)}const W=[];for(let j=0,dt=z.length,lt=dt-1,Et=j+1;j<dt;j++,lt++,Et++)lt===dt&&(lt=0),Et===dt&&(Et=0),W[j]=nt(z[j],z[lt],z[Et]);const J=[];let et,Tt=W.concat();for(let j=0,dt=L;j<dt;j++){const lt=I[j];et=[];for(let Et=0,_t=lt.length,Kt=_t-1,Nt=Et+1;Et<_t;Et++,Kt++,Nt++)Kt===_t&&(Kt=0),Nt===_t&&(Nt=0),et[Et]=nt(lt[Et],lt[Kt],lt[Nt]);J.push(et),Tt=Tt.concat(et)}let Gt;if(g===0)Gt=Ji.triangulateShape(z,I);else{const j=[],dt=[];for(let lt=0;lt<g;lt++){const Et=lt/g,_t=d*Math.cos(Et*Math.PI/2),Kt=p*Math.sin(Et*Math.PI/2)+x;for(let Nt=0,ae=z.length;Nt<ae;Nt++){const oe=X(z[Nt],W[Nt],Kt);zt(oe.x,oe.y,-_t),Et===0&&j.push(oe)}for(let Nt=0,ae=L;Nt<ae;Nt++){const oe=I[Nt];et=J[Nt];const pe=[];for(let O=0,Le=oe.length;O<Le;O++){const ne=X(oe[O],et[O],Kt);zt(ne.x,ne.y,-_t),Et===0&&pe.push(ne)}Et===0&&dt.push(pe)}}Gt=Ji.triangulateShape(j,dt)}const Y=Gt.length,yt=p+x;for(let j=0;j<k;j++){const dt=f?X(R[j],Tt[j],yt):R[j];y?(_.copy(T.normals[0]).multiplyScalar(dt.x),E.copy(T.binormals[0]).multiplyScalar(dt.y),b.copy(M[0]).add(_).add(E),zt(b.x,b.y,b.z)):zt(dt.x,dt.y,0)}for(let j=1;j<=h;j++)for(let dt=0;dt<k;dt++){const lt=f?X(R[dt],Tt[dt],yt):R[dt];y?(_.copy(T.normals[j]).multiplyScalar(lt.x),E.copy(T.binormals[j]).multiplyScalar(lt.y),b.copy(M[j]).add(_).add(E),zt(b.x,b.y,b.z)):zt(lt.x,lt.y,u/h*j)}for(let j=g-1;j>=0;j--){const dt=j/g,lt=d*Math.cos(dt*Math.PI/2),Et=p*Math.sin(dt*Math.PI/2)+x;for(let _t=0,Kt=z.length;_t<Kt;_t++){const Nt=X(z[_t],W[_t],Et);zt(Nt.x,Nt.y,u+lt)}for(let _t=0,Kt=I.length;_t<Kt;_t++){const Nt=I[_t];et=J[_t];for(let ae=0,oe=Nt.length;ae<oe;ae++){const pe=X(Nt[ae],et[ae],Et);y?zt(pe.x,pe.y+M[h-1].y,M[h-1].x+lt):zt(pe.x,pe.y,u+lt)}}}At(),Ft();function At(){const j=i.length/3;if(f){let dt=0,lt=k*dt;for(let Et=0;Et<Y;Et++){const _t=Gt[Et];Se(_t[2]+lt,_t[1]+lt,_t[0]+lt)}dt=h+g*2,lt=k*dt;for(let Et=0;Et<Y;Et++){const _t=Gt[Et];Se(_t[0]+lt,_t[1]+lt,_t[2]+lt)}}else{for(let dt=0;dt<Y;dt++){const lt=Gt[dt];Se(lt[2],lt[1],lt[0])}for(let dt=0;dt<Y;dt++){const lt=Gt[dt];Se(lt[0]+k*h,lt[1]+k*h,lt[2]+k*h)}}n.addGroup(j,i.length/3-j,0)}function Ft(){const j=i.length/3;let dt=0;Mt(z,dt),dt+=z.length;for(let lt=0,Et=I.length;lt<Et;lt++){const _t=I[lt];Mt(_t,dt),dt+=_t.length}n.addGroup(j,i.length/3-j,1)}function Mt(j,dt){let lt=j.length;for(;--lt>=0;){const Et=lt;let _t=lt-1;_t<0&&(_t=j.length-1);for(let Kt=0,Nt=h+g*2;Kt<Nt;Kt++){const ae=k*Kt,oe=k*(Kt+1),pe=dt+Et+ae,O=dt+_t+ae,Le=dt+_t+oe,ne=dt+Et+oe;Vt(pe,O,Le,ne)}}}function zt(j,dt,lt){l.push(j),l.push(dt),l.push(lt)}function Se(j,dt,lt){te(j),te(dt),te(lt);const Et=i.length/3,_t=v.generateTopUV(n,i,Et-3,Et-2,Et-1);re(_t[0]),re(_t[1]),re(_t[2])}function Vt(j,dt,lt,Et){te(j),te(dt),te(Et),te(dt),te(lt),te(Et);const _t=i.length/3,Kt=v.generateSideWallUV(n,i,_t-6,_t-3,_t-2,_t-1);re(Kt[0]),re(Kt[1]),re(Kt[3]),re(Kt[1]),re(Kt[2]),re(Kt[3])}function te(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function re(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Uo[i.type]().fromJSON(i)),new ll(n,t.options)}}const bf={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-u),new ot(f,1-p),new ot(x,1-m)]:[new ot(o,1-l),new ot(h,1-u),new ot(d,1-p),new ot(g,1-m)]}};function wf(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class cl extends ea{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cl(t.radius,t.detail)}}class ln extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const v=m*f-a;for(let M=0;M<c;M++){const y=M*u-r;p.push(y,-v,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const M=v+c*m,y=v+c*(m+1),T=v+1+c*(m+1),E=v+1+c*m;d.push(M,y,E),d.push(y,T,E)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class hl extends Ce{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new C,p=new ot;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const m=r+g/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){const g=x*(n+1);for(let m=0;m<n;m++){const v=m+g,M=v,y=v+n+1,T=v+n+2,E=v+1;o.push(M,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Fe extends Ce{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new C,f=new C,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const v=[],M=m/n,y=a+M*o,T=t*Math.cos(y),E=Math.sqrt(t*t-T*T);let _=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const P=b/e,R=i+P*r;u.x=-E*Math.cos(R),u.y=T,u.z=E*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(P+_,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const M=h[m][v+1],y=h[m][v],T=h[m+1][v],E=h[m+1][v+1];(m!==0||a>0)&&d.push(M,y,E),(m!==n-1||l<Math.PI)&&d.push(y,T,E)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ul extends Ce{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],f=new C,d=new C,p=new C;for(let x=0;x<=n;x++){const g=a+x/n*o;for(let m=0;m<=i;m++){const v=m/i*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){const m=(i+1)*x+g-1,v=(i+1)*(x-1)+g-1,M=(i+1)*(x-1)+g,y=(i+1)*x+g;l.push(m,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function os(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(pc(i))i.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(pc(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function rn(s){const t={};for(let e=0;e<s.length;e++){const n=os(s[e]);for(const i in n)t[i]=n[i]}return t}function pc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ef(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Qh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Tf={clone:os,merge:rn};var Af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Af,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Ef(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(i.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Cf extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ye extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pf extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lf extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class na extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class If extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Fa=new ue,mc=new C,gc=new C;class jh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(mc),gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Fa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fa,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Mr=new C,Sr=new Tn,An=new C;class tu extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mr,Sr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,Sr,An.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Mr,Sr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,Sr,An.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ni=new C,xc=new ot,vc=new ot;class pn extends tu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,xc,vc),e.subVectors(vc,xc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Df extends jh{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}}class eu extends na{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Df}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class nu extends tu{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Nf extends jh{constructor(){super(new nu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Uf extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Nf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Of extends na{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Wi=-90,Xi=1;class zo extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new pn(Wi,Xi,t,e);i.layers=this.layers,this.add(i);const r=new pn(Wi,Xi,t,e);r.layers=this.layers,this.add(r);const a=new pn(Wi,Xi,t,e);a.layers=this.layers,this.add(a);const o=new pn(Wi,Xi,t,e);o.layers=this.layers,this.add(o);const l=new pn(Wi,Xi,t,e);l.layers=this.layers,this.add(l);const c=new pn(Wi,Xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ff extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function _c(s,t,e,n){const i=zf(n);switch(e){case Mh:return s*t;case Yo:return s*t/i.components*i.byteLength;case $o:return s*t/i.components*i.byteLength;case bi:return s*t*2/i.components*i.byteLength;case Ko:return s*t*2/i.components*i.byteLength;case Sh:return s*t*3/i.components*i.byteLength;case Ln:return s*t*4/i.components*i.byteLength;case Zo:return s*t*4/i.components*i.byteLength;case Pr:case Lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case io:case ro:return Math.max(s,16)*Math.max(t,8)/4;case no:case so:return Math.max(s,8)*Math.max(t,8)/2;case ao:case oo:case co:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case lo:case Or:case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case go:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case So:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case To:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ao:case Ro:case Co:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Po:case Lo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Fr:case Io:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zf(s){switch(s){case dn:case xh:return{byteLength:1,components:1};case Fs:case vh:case Nn:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case Dn:case Wo:case wn:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vo}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vo);function iu(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function kf(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,Yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tp=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Lp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,zp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kp=`#if defined( USE_POINTS_UV )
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,wm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,Em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
void main() {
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,l0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,u0=`#define TOON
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
}`,d0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Bf,alphahash_pars_fragment:Gf,alphamap_fragment:Vf,alphamap_pars_fragment:Hf,alphatest_fragment:Wf,alphatest_pars_fragment:Xf,aomap_fragment:qf,aomap_pars_fragment:Yf,batching_pars_vertex:$f,batching_vertex:Kf,begin_vertex:Zf,beginnormal_vertex:Jf,bsdfs:Qf,iridescence_fragment:jf,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:ap,color_pars_vertex:op,color_vertex:lp,common:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:xp,envmap_common_pars_fragment:vp,envmap_pars_fragment:_p,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Lp,envmap_vertex:Mp,fog_vertex:Sp,fog_pars_vertex:bp,fog_fragment:wp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Tp,lightmap_pars_fragment:Ap,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Cp,lights_pars_begin:Pp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Dp,lights_phong_fragment:Np,lights_phong_pars_fragment:Up,lights_physical_fragment:Op,lights_physical_pars_fragment:Fp,lights_fragment_begin:zp,lights_fragment_maps:kp,lights_fragment_end:Bp,lightprobes_pars_fragment:Gp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:$p,map_particle_pars_fragment:Kp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:Jp,morphinstance_vertex:Qp,morphcolor_vertex:jp,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:am,normal_vertex:om,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:dm,opaque_fragment:fm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:xm,dithering_pars_fragment:vm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:Sm,shadowmap_vertex:bm,shadowmask_pars_fragment:wm,skinbase_vertex:Em,skinning_pars_vertex:Tm,skinning_vertex:Am,skinnormal_vertex:Rm,specularmap_fragment:Cm,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Im,transmission_fragment:Dm,transmission_pars_fragment:Nm,uv_pars_fragment:Um,uv_pars_vertex:Om,uv_vertex:Fm,worldpos_vertex:zm,background_vert:km,background_frag:Bm,backgroundCube_vert:Gm,backgroundCube_frag:Vm,cube_vert:Hm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distance_vert:Ym,distance_frag:$m,equirect_vert:Km,equirect_frag:Zm,linedashed_vert:Jm,linedashed_frag:Qm,meshbasic_vert:jm,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:a0,meshphong_vert:o0,meshphong_frag:l0,meshphysical_vert:c0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:d0,points_vert:f0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:x0,sprite_frag:v0},bt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Cn={basic:{uniforms:rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:rn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:rn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:rn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:rn([bt.points,bt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:rn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:rn([bt.common,bt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:rn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:rn([bt.sprite,bt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:rn([bt.common,bt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:rn([bt.lights,bt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Cn.physical={uniforms:rn([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const br={r:0,b:0,g:0},_0=new ue,su=new qt;su.set(-1,0,0,0,1,0,0,0,1);function y0(s,t,e,n,i,r){const a=new Lt(0);let o=i===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const y=v.backgroundBlurriness>0;M=t.get(M,y)}return M}function p(v){let M=!1;const y=d(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),M=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,M){const y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new se(new Oe(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:os(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(su),c.material.toneMapped=he.getTransfer(y.colorSpace)!==ve,(h!==y||u!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new se(new ln(2,2),new Un({name:"BackgroundMaterial",uniforms:os(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=he.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,M){v.getRGB(br,Qh(s)),e.buffers.color.setClear(br.r,br.g,br.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:x,dispose:m}}function M0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(I,F,U,L,z){let X=!1;const k=u(I,L,U,F);r!==k&&(r=k,c(r.object)),X=d(I,L,U,z),X&&p(I,L,U,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(I,F,U,L),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,F,U,L){const z=L.wireframe===!0;let X=n[F.id];X===void 0&&(X={},n[F.id]=X);const k=I.isInstancedMesh===!0?I.id:0;let nt=X[k];nt===void 0&&(nt={},X[k]=nt);let W=nt[U.id];W===void 0&&(W={},nt[U.id]=W);let J=W[z];return J===void 0&&(J=f(l()),W[z]=J),J}function f(I){const F=[],U=[],L=[];for(let z=0;z<e;z++)F[z]=0,U[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:L,object:I,attributes:{},index:null}}function d(I,F,U,L){const z=r.attributes,X=F.attributes;let k=0;const nt=U.getAttributes();for(const W in nt)if(nt[W].location>=0){const et=z[W];let Tt=X[W];if(Tt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Tt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Tt=I.instanceColor)),et===void 0||et.attribute!==Tt||Tt&&et.data!==Tt.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function p(I,F,U,L){const z={},X=F.attributes;let k=0;const nt=U.getAttributes();for(const W in nt)if(nt[W].location>=0){let et=X[W];et===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));const Tt={};Tt.attribute=et,et&&et.data&&(Tt.data=et.data),z[W]=Tt,k++}r.attributes=z,r.attributesNum=k,r.index=L}function x(){const I=r.newAttributes;for(let F=0,U=I.length;F<U;F++)I[F]=0}function g(I){m(I,0)}function m(I,F){const U=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;U[I]=1,L[I]===0&&(s.enableVertexAttribArray(I),L[I]=1),z[I]!==F&&(s.vertexAttribDivisor(I,F),z[I]=F)}function v(){const I=r.newAttributes,F=r.enabledAttributes;for(let U=0,L=F.length;U<L;U++)F[U]!==I[U]&&(s.disableVertexAttribArray(U),F[U]=0)}function M(I,F,U,L,z,X,k){k===!0?s.vertexAttribIPointer(I,F,U,z,X):s.vertexAttribPointer(I,F,U,L,z,X)}function y(I,F,U,L){x();const z=L.attributes,X=U.getAttributes(),k=F.defaultAttributeValues;for(const nt in X){const W=X[nt];if(W.location>=0){let J=z[nt];if(J===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){const et=J.normalized,Tt=J.itemSize,Gt=t.get(J);if(Gt===void 0)continue;const Y=Gt.buffer,yt=Gt.type,At=Gt.bytesPerElement,Ft=yt===s.INT||yt===s.UNSIGNED_INT||J.gpuType===Wo;if(J.isInterleavedBufferAttribute){const Mt=J.data,zt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Se=J.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Vt=0;Vt<W.locationSize;Vt++)m(W.location+Vt,Mt.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Vt=0;Vt<W.locationSize;Vt++)g(W.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Vt=0;Vt<W.locationSize;Vt++)M(W.location+Vt,Tt/W.locationSize,yt,et,zt*At,(Se+Tt/W.locationSize*Vt)*At,Ft)}else{if(J.isInstancedBufferAttribute){for(let Mt=0;Mt<W.locationSize;Mt++)m(W.location+Mt,J.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Mt=0;Mt<W.locationSize;Mt++)g(W.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Mt=0;Mt<W.locationSize;Mt++)M(W.location+Mt,Tt/W.locationSize,yt,et,Tt*At,Tt/W.locationSize*Mt*At,Ft)}}else if(k!==void 0){const et=k[nt];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(W.location,et);break;case 3:s.vertexAttrib3fv(W.location,et);break;case 4:s.vertexAttrib4fv(W.location,et);break;default:s.vertexAttrib1fv(W.location,et)}}}}v()}function T(){P();for(const I in n){const F=n[I];for(const U in F){const L=F[U];for(const z in L){const X=L[z];for(const k in X)h(X[k].object),delete X[k];delete L[z]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;const F=n[I.id];for(const U in F){const L=F[U];for(const z in L){const X=L[z];for(const k in X)h(X[k].object),delete X[k];delete L[z]}}delete n[I.id]}function _(I){for(const F in n){const U=n[F];for(const L in U){const z=U[L];if(z[I.id]===void 0)continue;const X=z[I.id];for(const k in X)h(X[k].object),delete X[k];delete z[I.id]}}}function b(I){for(const F in n){const U=n[F],L=I.isInstancedMesh===!0?I.id:0,z=U[L];if(z!==void 0){for(const X in z){const k=z[X];for(const nt in k)h(k[nt].object),delete k[nt];delete z[X]}delete U[L],Object.keys(U).length===0&&delete n[F]}}}function P(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function S0(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function b0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Ln&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==dn&&_!==wn&&!b&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:E}}function w0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new si,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{const v=r?0:n,M=v*4;let y=m.clippingState||null;l.value=y,y=h(p,f,M,d);for(let T=0;T!==M;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=d;M!==x;++M,y+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}class dl extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new kh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Oe(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Qi});r.uniforms.tEquirect.value=e;const a=new se(i,r),o=e.minFilter;return e.minFilter===ai&&(e.minFilter=je),new zo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const yc=256,E0=3,T0=20,ru=256,au=16,A0=3,R0=new C,C0=new Lt;class Xr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zo(1,10,null),this._boxMesh=new se(new Oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=R0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(C0));const g=new zo(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yc,Rh(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===Os?this._setSize(t.image.length===0?yc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Mc(t,!1,!1),n=Math.log2(t)-E0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ns||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=P0(),this._integrationMaterial=L0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/au);for(let a=0;a<=n;a++){const o=Xr.lodToRoughness(a,n);if(a>n-A0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(ru*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=I0());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}}function Mc(s,t,e){return new dl(s,{minFilter:ai,generateMipmaps:t,type:Nn,colorSpace:zr,depthBuffer:e})}function Ws(s,t,e){return new Un({name:s,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:on,blending:Qi,depthTest:!1,depthWrite:!1})}function P0(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ru}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function L0(){return Ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:au}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function I0(){return Ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sc(){return Ws("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bc(){return Ws("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function D0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===la||d===ca)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new dl(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===la||d===ca,x=d===ns||d===Os;if(p||x){let g=e.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Xr(s)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Xr(s)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===la?f.mapping=ns:d===ca&&(f.mapping=Os),f}function l(f){let d=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function N0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Nr("WebGLRenderer: "+n+" extension not supported."),i}}}function U0(s,t,e,n){const i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);const x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const g in x)t.update(x[g],s.ARRAY_BUFFER)}function u(p){const x=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const v=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?Dh:Ih,y=new M(Math.ceil(v/3)*6,1),T=y.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,P=0;b<v;b+=3){const R=_[b+0],I=_[b+1],F=_[b+2];T[P++]=R,T[P++]=I,T[P++]=I,T[P++]=F,T[P++]=F,T[P++]=R}}else{m=g.version;for(let _=0,b=0;_<v;_+=3){const P=_+0,R=_+1,I=_+2;T[b++]=P,T[b++]=R,T[b++]=R,T[b++]=I,T[b++]=I,T[b++]=P}}y.version=m;const E=r.get(p);E&&t.remove(E),r.set(p,y)}function f(p){const x=r.get(p);if(x){const g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in i){const x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function O0(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function F0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function z0(s,t,e){const n=new WeakMap,i=new Te;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let R=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var d=R;f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let T=o.attributes.position.count*y,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const _=new Float32Array(T*E*4*u),b=new Ch(_,T,E,u);b.type=wn,b.needsUpdate=!0;const P=y*4;for(let I=0;I<u;I++){const F=m[I],U=v[I],L=M[I],z=T*E*4*I;for(let X=0;X<F.count;X++){const k=X*P;p===!0&&(i.fromBufferAttribute(F,X),_[z+k+0]=i.x,_[z+k+1]=i.y,_[z+k+2]=i.z,_[z+k+3]=0),x===!0&&(i.fromBufferAttribute(U,X),_[z+k+4]=i.x,_[z+k+5]=i.y,_[z+k+6]=i.z,_[z+k+7]=0),g===!0&&(i.fromBufferAttribute(L,X),_[z+k+8]=i.x,_[z+k+9]=i.y,_[z+k+10]=i.z,_[z+k+11]=L.itemSize===4?i.w:1)}}f={count:u,texture:b,size:new ot(T,E)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function k0(s,t,e,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const B0={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[Ho]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function G0(s,t,e,n,i,r){const a=new In(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ce;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));const u=new Cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new se(h,u),d=new nu(-1,1,1,-1,0,1);let p=null,x=null,g=!1,m,v=null,M=[],y=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let _=0;_<M.length;_++){const b=M[_];b.setSize&&b.setSize(T,E)}},this.setEffects=function(T){M=T,y=M.length>0&&M[0].isRenderPass===!0;const E=a.width,_=a.height;M.length>0&&o===null&&(o=new In(E,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new In(E,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));const b=i===!0&&M.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new rs(E,_),r===!0&&(c.format=oi,c.type=ss)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<M.length;P++){const R=M[P];R.setSize&&R.setSize(E,_),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,E){if(g||T.toneMapping===Xn&&M.length===0)return!1;if(v=E,E!==null){const _=E.width,b=E.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return y===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Xn,!0},this.hasRenderPass=function(){return y},this.end=function(T,E){T.toneMapping=m,g=!0;let _=a,b=o;for(let P=0;P<M.length;P++){const R=M[P];R.enabled!==!1&&(R.render(T,b,_,E),R.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},he.getTransfer(p)===ve&&(u.defines.SRGB_TRANSFER="");const P=B0[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const ou=new tn,lu=new rs(1,1),cu=new Bh(1),hu=new Ch,uu=new Ed,du=new kh,wc=[],Ec=[],Tc=new Float32Array(16),Ac=new Float32Array(9),Rc=new Float32Array(4);function ls(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=wc[i];if(r===void 0&&(r=new Float32Array(i),wc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ia(s,t){let e=Ec[t];e===void 0&&(e=new Int32Array(t),Ec[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function V0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function H0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function W0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function X0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function q0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Rc.set(n),s.uniformMatrix2fv(this.addr,!1,Rc),ke(e,n)}}function Y0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Ac.set(n),s.uniformMatrix3fv(this.addr,!1,Ac),ke(e,n)}}function $0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Tc.set(n),s.uniformMatrix4fv(this.addr,!1,Tc),ke(e,n)}}function K0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function J0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function Q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function j0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function tg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function eg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function ng(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function sa(s){return s.version===0&&(s.compareFunction=Eh,s.needsUpdate=!0),s}function ig(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=sa(lu):r=ou,e.setTexture2D(t||r,i)}function sg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||uu,i)}function rg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=sa(cu):r=du,e.setTextureCube(t||r,i)}function ag(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||hu,i)}function og(s){switch(s){case 5126:return V0;case 35664:return H0;case 35665:return W0;case 35666:return X0;case 35674:return q0;case 35675:return Y0;case 35676:return $0;case 5124:case 35670:return K0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return Q0;case 5125:return j0;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function lg(s,t){s.uniform1fv(this.addr,t)}function cg(s,t){const e=ls(t,this.size,2);s.uniform2fv(this.addr,e)}function hg(s,t){const e=ls(t,this.size,3);s.uniform3fv(this.addr,e)}function ug(s,t){const e=ls(t,this.size,4);s.uniform4fv(this.addr,e)}function dg(s,t){const e=ls(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function fg(s,t){const e=ls(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function pg(s,t){const e=ls(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function mg(s,t){s.uniform1iv(this.addr,t)}function gg(s,t){s.uniform2iv(this.addr,t)}function xg(s,t){s.uniform3iv(this.addr,t)}function vg(s,t){s.uniform4iv(this.addr,t)}function _g(s,t){s.uniform1uiv(this.addr,t)}function yg(s,t){s.uniform2uiv(this.addr,t)}function Mg(s,t){s.uniform3uiv(this.addr,t)}function Sg(s,t){s.uniform4uiv(this.addr,t)}function bg(s,t,e){const n=this.cache,i=t.length,r=ia(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=sa(lu):a=ou;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function wg(s,t,e){const n=this.cache,i=t.length,r=ia(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||uu,r[a])}function Eg(s,t,e){const n=this.cache,i=t.length,r=ia(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=sa(cu):a=du;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Tg(s,t,e){const n=this.cache,i=t.length,r=ia(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||hu,r[a])}function Ag(s){switch(s){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return xg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}class Rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=og(e.type)}}class Cg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ag(e.type)}}class Pg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const za=/(\w+)(\])?(\[|\.)?/g;function Cc(s,t){s.seq.push(t),s.map[t.id]=t}function Lg(s,t,e){const n=s.name,i=n.length;for(za.lastIndex=0;;){const r=za.exec(n),a=za.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Cc(e,c===void 0?new Rg(o,s,t):new Cg(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Pg(o),Cc(e,u)),e=u}}}class Ur{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Lg(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Pc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Ig=37297;let Dg=0;function Ng(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Lc=new qt;function Ug(s){he._getMatrix(Lc,he.workingColorSpace,s);const t=`mat3( ${Lc.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case kr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ic(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ng(s.getShaderSource(t),o)}else return r}function Og(s,t){const e=Ug(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Fg={[hh]:"Linear",[uh]:"Reinhard",[dh]:"Cineon",[Ho]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[fh]:"Custom"};function zg(s,t){const e=Fg[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wr=new C;function kg(){he.getLuminanceCoefficients(wr);const s=wr.x.toFixed(4),t=wr.y.toFixed(4),e=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Gg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Rs(s){return s!==""}function Dc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ko(s){return s.replace(Hg,Wg)}function Wg(s,t){const e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ko(e)}const Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(s){return s.replace(Xg,qg)}function qg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Oc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Yg={[Cs]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function $g(s){return Yg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kg={[Os]:"ENVMAP_MODE_REFRACTION"};function Zg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Kg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Jg={[ch]:"ENVMAP_BLENDING_MULTIPLY",[Hu]:"ENVMAP_BLENDING_MIX",[Wu]:"ENVMAP_BLENDING_ADD"};function Qg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Jg[s.combine]||"ENVMAP_BLENDING_NONE"}function jg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=$g(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zg(e),u=Qg(e),f=Bg(e),d=Gg(r),p=i.createProgram();let x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rs).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rs).join(`
`),g.length>0&&(g+=`
`)):(x=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),g=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=ko(a),a=Dc(a,e),a=Nc(a,e),o=ko(o),o=Dc(o,e),o=Nc(o,e),a=Uc(a),o=Uc(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=m+x+a,M=m+g+o,y=Pc(i,i.VERTEX_SHADER,v),T=Pc(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(R){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(y)||"",U=i.getShaderInfoLog(T)||"",L=I.trim(),z=F.trim(),X=U.trim();let k=!0,nt=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,T);else{const W=Ic(i,y,"vertex"),J=Ic(i,T,"fragment");fe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+W+`
`+J)}else L!==""?Ht("WebGLProgram: Program Info Log:",L):(z===""||X==="")&&(nt=!1);nt&&(R.diagnostics={runnable:k,programLog:L,vertexShader:{log:z,prefix:x},fragmentShader:{log:X,prefix:g}})}i.deleteShader(y),i.deleteShader(T),_=new Ur(i,p),b=Vg(i,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,Ig)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}let tx=0;class ex{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new nx(t),e.set(t,n)),n}}class nx{constructor(t){this.id=tx++,this.code=t,this.usedTimes=0}}function ix(s){return s===bi||s===Or||s===Fr}function sx(s,t,e,n,i,r){const a=new Ph,o=new ex,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,P,R,I,F){const U=R.fog,L=I.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||z,X),nt=f[_.type];let W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,et=J!==void 0?J.length:0;let Tt=0;L.morphAttributes.position!==void 0&&(Tt=1),L.morphAttributes.normal!==void 0&&(Tt=2),L.morphAttributes.color!==void 0&&(Tt=3);let Gt,Y,yt,At;if(nt){const St=Cn[nt];Gt=St.vertexShader,Y=St.fragmentShader}else{Gt=_.vertexShader,Y=_.fragmentShader;const St=o.getVertexShaderStage(_),xe=o.getFragmentShaderStage(_);o.update(_,St,xe),yt=St.id,At=xe.id}const Ft=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),zt=I.isInstancedMesh===!0,Se=I.isBatchedMesh===!0,Vt=!!_.map,te=!!_.matcap,re=!!k,j=re&&k.isPMREMTexture===!0,dt=!!_.aoMap,lt=!!_.lightMap,Et=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,Kt=!!_.displacementMap,Nt=!!_.emissiveMap,ae=!!_.metalnessMap,oe=!!_.roughnessMap,pe=_.anisotropy>0,O=_.clearcoat>0,Le=_.diffuseRoughness>0,ne=_.dispersion>0,_e=_.retroreflectivity>0,gt=_.iridescence>0,Re=_.sheen>0,kt=_.transmission>0,Wt=pe&&!!_.anisotropyMap,A=O&&!!_.clearcoatMap,S=O&&!!_.clearcoatNormalMap,G=O&&!!_.clearcoatRoughnessMap,st=Le&&!!_.diffuseRoughnessMap,Q=gt&&!!_.iridescenceMap,ct=gt&&!!_.iridescenceThicknessMap,xt=Re&&!!_.sheenColorMap,$=Re&&!!_.sheenRoughnessMap,K=!!_.specularMap,ft=!!_.specularColorMap,D=!!_.specularIntensityMap,Z=kt&&!!_.transmissionMap,q=kt&&!!_.thicknessMap,pt=!!_.gradientMap,at=!!_.alphaMap,ht=_.alphaTest>0,Ut=!!_.alphaHash,Jt=!!_.extensions;let rt=Xn;_.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(rt=s.toneMapping);const Ot=j?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Zt={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:Gt,fragmentShader:Y,defines:_.defines,customVertexShaderID:yt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Se,batchingColor:Se&&I._colorsTexture!==null,instancing:zt,instancingColor:zt&&I.instanceColor!==null,instancingMorph:zt&&I.morphTexture!==null,outputColorSpace:Ft===null?s.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Vt,matcap:te,envMap:re,envMapMode:re&&k.mapping,envMapPMREM:j,envMapMaxLod:j?Ot.length-1:null,envMapSize:j?Ot[0].width:null,aoMap:dt,lightMap:lt,bumpMap:Et,normalMap:_t,displacementMap:Kt,emissiveMap:Nt,normalMapObjectSpace:_t&&_.normalMapType===Yu,normalMapTangentSpace:_t&&_.normalMapType===Do,packedNormalMap:_t&&_.normalMapType===Do&&ix(_.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:pe,anisotropyMap:Wt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:Le,diffuseRoughnessMap:st,dispersion:ne,retroreflection:_e,iridescence:gt,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:Re,sheenColorMap:xt,sheenRoughnessMap:$,specularMap:K,specularColorMap:ft,specularIntensityMap:D,transmission:kt,transmissionMap:Z,thicknessMap:q,gradientMap:pt,opaque:_.transparent===!1&&_.blending===ji&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:ht,alphaHash:Ut,combine:_.combine,mapUv:Vt&&d(_.map.channel),aoMapUv:dt&&d(_.aoMap.channel),lightMapUv:lt&&d(_.lightMap.channel),bumpMapUv:Et&&d(_.bumpMap.channel),normalMapUv:_t&&d(_.normalMap.channel),displacementMapUv:Kt&&d(_.displacementMap.channel),emissiveMapUv:Nt&&d(_.emissiveMap.channel),metalnessMapUv:ae&&d(_.metalnessMap.channel),roughnessMapUv:oe&&d(_.roughnessMap.channel),anisotropyMapUv:Wt&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:K&&d(_.specularMap.channel),specularColorMapUv:ft&&d(_.specularColorMap.channel),specularIntensityMapUv:D&&d(_.specularIntensityMap.channel),transmissionMapUv:Z&&d(_.transmissionMap.channel),thicknessMapUv:q&&d(_.thicknessMap.channel),alphaMapUv:at&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_t||pe),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Vt||at),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Tt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Vt&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===an,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&_.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(s.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const b=f[_.type];let P;if(b){const R=Cn[b];P=Tf.clone(R.uniforms)}else P=_.uniforms;return P}function M(_,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new jg(s,b,_,i),c.push(P),h.set(b,P)),P}function y(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:E}}function rx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function ax(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Fc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,g,m){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},s[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);const M=o(f,d,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(f,d,p,x,g,m){const v=o(f,d,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||ax),n.length>1&&n.sort(d||Fc),i.length>1&&i.sort(d||Fc)}function u(){for(let f=t,d=s.length;f<d;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function ox(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new zc,s.set(n,[a])):i>=r.length?(a=new zc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function lx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Lt};break;case"SpotLight":e={position:new C,direction:new C,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function cx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let hx=0;function ux(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function dx(s){const t=new lx,e=cx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,r=new ue,a=new ue;function o(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,M=0,y=0,T=0,E=0,_=0,b=0,P=0,R=0;c.sort(ux);for(let F=0,U=c.length;F<U;F++){const L=c[F],z=L.color,X=L.intensity,k=L.distance;let nt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===bi?nt=L.shadow.map.texture:nt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*X,u+=z.g*X,f+=z.b*X;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],X);R++}else if(L.isSunLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,et=e.get(L);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=et,n.sunShadowMap[p]=nt;const Tt=J.getViewportCount();for(let Gt=0;Gt<Tt;Gt++)n.sunShadowMatrix[x+Gt]=J.getMatrix(Gt),n.sunShadowCascade[x+Gt]=J._cascadeData[Gt];x+=Tt,p++}n.sun[d]=W,d++}else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,et=e.get(L);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=nt,n.directionalShadowMatrix[g]=L.shadow.matrix,T++}n.directional[g]=W,g++}else if(L.isSpotLight){const W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(z).multiplyScalar(X),W.distance=k,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[v]=W;const J=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,J.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[v]=J.matrix,L.castShadow){const et=e.get(L);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=nt,_++}v++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(z).multiplyScalar(X),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=W,M++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const J=L.shadow,et=e.get(L);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,et.shadowCameraNear=J.camera.near,et.shadowCameraFar=J.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=nt,n.pointShadowMatrix[m]=L.shadow.matrix,E++}n.point[m]=W,m++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(X),W.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[y]=W,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==b||I.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,I.sunLength=d,I.directionalLength=g,I.pointLength=m,I.spotLength=v,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=b,I.numLightProbes=R,n.version=hx++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=0;const m=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){const y=c[v];if(y.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),u++}else if(y.isDirectionalLight){const T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),f++}else if(y.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const T=n.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function kc(s){const t=new dx(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fx(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new kc(s),t.set(i,[o])):r>=a.length?(o=new kc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`,gx=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],xx=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Bc=new ue,ys=new C,ka=new C;function vx(s,t,e){let n=new Bs;const i=new ot,r=new ot,a=new Te,o=new Pf,l=new Lf,c={},h=e.maxTextureSize,u={[Si]:on,[on]:Si,[an]:an},f=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:px,fragmentShader:mx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ce;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new se(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let m=this.type;this.render=function(E,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Ya&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);const P=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Qi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=m!==this.type;U&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=E.length;L<z;L++){const X=E[L],k=X.shadow;if(k===void 0){Ht("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const nt=k.getFrameExtents();i.multiply(nt),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/nt.x),i.x=r.x*nt.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/nt.y),i.y=r.y*nt.y,k.mapSize.y=r.y));const W=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ts){if(X.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new In(i.x,i.y,{format:bi,type:Nn,minFilter:je,magFilter:je,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new rs(i.x,i.y,wn),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=li,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e}else X.isPointLight?(k.map=new dl(i.x),k.map.depthTexture=new Bh(i.x,Dn)):(k.map=new In(i.x,i.y),k.map.depthTexture=new rs(i.x,i.y,Dn)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=li,this.type===Cs?(k.map.depthTexture.compareFunction=W?wh:bh,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);const J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,b);const et=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let Tt=0;Tt<J;Tt++){const Gt=k.getCamera(Tt);if(X.isPointLight){const Y=k.camera,yt=k.matrix,At=X.distance||Y.far;At!==Y.far&&(Y.far=At,Y.updateProjectionMatrix()),ys.setFromMatrixPosition(X.matrixWorld),Y.position.copy(ys),ka.copy(Y.position),ka.add(gx[Tt]),Y.up.copy(xx[Tt]),Y.lookAt(ka),Y.updateMatrixWorld(),yt.makeTranslation(-ys.x,-ys.y,-ys.z),Bc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Bc,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,Tt),s.clear();else{Tt===0&&(s.setRenderTarget(k.map),s.clear());const Y=k.getViewport(Tt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}n=k.getFrustum(Tt),y(_,b,Gt,X,et,this.type)}k.isPointLightShadow!==!0&&this.type===Ts&&v(k,b),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(P,R,I)};function v(E,_){const b=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new In(i.x,i.y,{format:bi,type:Nn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,b,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,b,d,x,null)}function M(E,_,b,P){let R=null;const I=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)R=I;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const F=R.uuid,U=_.uuid;let L=c[F];L===void 0&&(L={},c[F]=L);let z=L[U];z===void 0&&(z=R.clone(),L[U]=z,_.addEventListener("dispose",T)),R=z}if(R.visible=_.visible,R.wireframe=_.wireframe,P===Ts?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=s.properties.get(R);F.light=b}return R}function y(E,_,b,P,R,I){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Ts)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);const L=t.update(E),z=E.material;if(Array.isArray(z)){const X=L.groups;for(let k=0,nt=X.length;k<nt;k++){const W=X[k],J=z[W.materialIndex];if(J&&J.visible){const et=M(E,J,P,I);E.onBeforeShadow(s,E,_,b,L,et,W),s.renderBufferDirect(b,null,L,et,E,W),E.onAfterShadow(s,E,_,b,L,et,W)}}}else if(z.visible){const X=M(E,z,P,I);E.onBeforeShadow(s,E,_,b,L,X,null),s.renderBufferDirect(b,null,L,X,E,null),E.onAfterShadow(s,E,_,b,L,X,null)}}const U=E.children;for(let L=0,z=U.length;L<z;L++)y(U[L],_,b,P,R,I)}function T(E){E.target.removeEventListener("dispose",T);for(const b in c){const P=c[b],R=E.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function _x(s,t){function e(){let D=!1;const Z=new Te;let q=null;const pt=new Te(0,0,0,0);return{setMask:function(at){q!==at&&!D&&(s.colorMask(at,at,at,at),q=at)},setLocked:function(at){D=at},setClear:function(at,ht,Ut,Jt,rt){rt===!0&&(at*=Jt,ht*=Jt,Ut*=Jt),Z.set(at,ht,Ut,Jt),pt.equals(Z)===!1&&(s.clearColor(at,ht,Ut,Jt),pt.copy(Z))},reset:function(){D=!1,q=null,pt.set(-1,0,0,0)}}}function n(){let D=!1,Z=!1,q=null,pt=null,at=null;return{setReversed:function(ht){if(Z!==ht){const Ut=t.get("EXT_clip_control");ht?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Z=ht;const Jt=at;at=null,this.setClear(Jt)}},getReversed:function(){return Z},setTest:function(ht){ht?Mt(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(ht){q!==ht&&!D&&(s.depthMask(ht),q=ht)},setFunc:function(ht){if(Z&&(ht=id[ht]),pt!==ht){switch(ht){case $a:s.depthFunc(s.NEVER);break;case Ka:s.depthFunc(s.ALWAYS);break;case Za:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case Ja:s.depthFunc(s.EQUAL);break;case Qa:s.depthFunc(s.GEQUAL);break;case ja:s.depthFunc(s.GREATER);break;case to:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=ht}},setLocked:function(ht){D=ht},setClear:function(ht){at!==ht&&(at=ht,Z&&(ht=1-ht),s.clearDepth(ht))},reset:function(){D=!1,q=null,pt=null,at=null,Z=!1}}}function i(){let D=!1,Z=null,q=null,pt=null,at=null,ht=null,Ut=null,Jt=null,rt=null;return{setTest:function(Ot){D||(Ot?Mt(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function(Ot){Z!==Ot&&!D&&(s.stencilMask(Ot),Z=Ot)},setFunc:function(Ot,Zt,St){(q!==Ot||pt!==Zt||at!==St)&&(s.stencilFunc(Ot,Zt,St),q=Ot,pt=Zt,at=St)},setOp:function(Ot,Zt,St){(ht!==Ot||Ut!==Zt||Jt!==St)&&(s.stencilOp(Ot,Zt,St),ht=Ot,Ut=Zt,Jt=St)},setLocked:function(Ot){D=Ot},setClear:function(Ot){rt!==Ot&&(s.clearStencil(Ot),rt=Ot)},reset:function(){D=!1,Z=null,q=null,pt=null,at=null,ht=null,Ut=null,Jt=null,rt=null}}}const r=new e,a=new n,o=new i;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,y=null,T=null,E=null,_=null,b=new Lt(0,0,0),P=0,R=!1,I=null,F=null,U=null,L=null,z=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,nt=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=nt>=1):W.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=nt>=2);let J=null,et={};const Tt=s.getParameter(s.SCISSOR_BOX),Gt=s.getParameter(s.VIEWPORT),Y=new Te().fromArray(Tt),yt=new Te().fromArray(Gt);function At(D,Z,q,pt){const at=new Uint8Array(4),ht=s.createTexture();s.bindTexture(D,ht),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<q;Ut++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(Z+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return ht}const Ft={};Ft[s.TEXTURE_2D]=At(s.TEXTURE_2D,s.TEXTURE_2D,1),Ft[s.TEXTURE_CUBE_MAP]=At(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[s.TEXTURE_2D_ARRAY]=At(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ft[s.TEXTURE_3D]=At(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(s.DEPTH_TEST),a.setFunc(Us),Et(!1),_t(Rl),Mt(s.CULL_FACE),dt(Qi);function Mt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function zt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Se(D,Z){return f[D]!==Z?(s.bindFramebuffer(D,Z),f[D]=Z,D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Z),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Z),!0):!1}function Vt(D,Z){let q=p,pt=!1;if(D){q=d.get(Z),q===void 0&&(q=[],d.set(Z,q));const at=D.textures;if(q.length!==at.length||q[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Ut=at.length;ht<Ut;ht++)q[ht]=s.COLOR_ATTACHMENT0+ht;q.length=at.length,pt=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,pt=!0);pt&&s.drawBuffers(q)}function te(D){return x!==D?(s.useProgram(D),x=D,!0):!1}const re={[Ki]:s.FUNC_ADD,[Tu]:s.FUNC_SUBTRACT,[Au]:s.FUNC_REVERSE_SUBTRACT};re[Ru]=s.MIN,re[Cu]=s.MAX;const j={[Pu]:s.ZERO,[Lu]:s.ONE,[Iu]:s.SRC_COLOR,[oh]:s.SRC_ALPHA,[zu]:s.SRC_ALPHA_SATURATE,[Ou]:s.DST_COLOR,[Nu]:s.DST_ALPHA,[Du]:s.ONE_MINUS_SRC_COLOR,[lh]:s.ONE_MINUS_SRC_ALPHA,[Fu]:s.ONE_MINUS_DST_COLOR,[Uu]:s.ONE_MINUS_DST_ALPHA,[ku]:s.CONSTANT_COLOR,[Bu]:s.ONE_MINUS_CONSTANT_COLOR,[Gu]:s.CONSTANT_ALPHA,[Vu]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(D,Z,q,pt,at,ht,Ut,Jt,rt,Ot){if(D===Qi){g===!0&&(zt(s.BLEND),g=!1);return}if(g===!1&&(Mt(s.BLEND),g=!0),D!==Eu){if(D!==m||Ot!==R){if((v!==Ki||T!==Ki)&&(s.blendEquation(s.FUNC_ADD),v=Ki,T=Ki),Ot)switch(D){case ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ts:s.blendFunc(s.ONE,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:fe("WebGLState: Invalid blending: ",D);break}else switch(D){case ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Cl:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",D);break}M=null,y=null,E=null,_=null,b.set(0,0,0),P=0,m=D,R=Ot}return}at=at||Z,ht=ht||q,Ut=Ut||pt,(Z!==v||at!==T)&&(s.blendEquationSeparate(re[Z],re[at]),v=Z,T=at),(q!==M||pt!==y||ht!==E||Ut!==_)&&(s.blendFuncSeparate(j[q],j[pt],j[ht],j[Ut]),M=q,y=pt,E=ht,_=Ut),(Jt.equals(b)===!1||rt!==P)&&(s.blendColor(Jt.r,Jt.g,Jt.b,rt),b.copy(Jt),P=rt),m=D,R=!1}function lt(D,Z){D.side===an?zt(s.CULL_FACE):Mt(s.CULL_FACE);let q=D.side===on;Z&&(q=!q),Et(q),D.blending===ji&&D.transparent===!1?dt(Qi):dt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const pt=D.stencilWrite;o.setTest(pt),pt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Nt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Mt(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Et(D){I!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),I=D)}function _t(D){D!==bu?(Mt(s.CULL_FACE),D!==F&&(D===Rl?s.cullFace(s.BACK):D===wu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),F=D}function Kt(D){D!==U&&(k&&s.lineWidth(D),U=D)}function Nt(D,Z,q){D?(Mt(s.POLYGON_OFFSET_FILL),(L!==Z||z!==q)&&(L=Z,z=q,a.getReversed()&&(Z=-Z,q=-q),s.polygonOffset(Z,q))):zt(s.POLYGON_OFFSET_FILL)}function ae(D){D?Mt(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function oe(D){D===void 0&&(D=s.TEXTURE0+X-1),J!==D&&(s.activeTexture(D),J=D)}function pe(D,Z,q){q===void 0&&(J===null?q=s.TEXTURE0+X-1:q=J);let pt=et[q];pt===void 0&&(pt={type:void 0,texture:void 0},et[q]=pt),(pt.type!==D||pt.texture!==Z)&&(J!==q&&(s.activeTexture(q),J=q),s.bindTexture(D,Z||Ft[D]),pt.type=D,pt.texture=Z)}function O(){const D=et[J];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Le(){try{s.compressedTexImage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function ne(){try{s.compressedTexImage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function _e(){try{s.texSubImage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function gt(){try{s.texSubImage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function Re(){try{s.compressedTexSubImage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function kt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function Wt(){try{s.texStorage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function A(){try{s.texStorage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function S(){try{s.texImage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function G(){try{s.texImage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function st(D){return u[D]!==void 0?u[D]:s.getParameter(D)}function Q(D,Z){u[D]!==Z&&(s.pixelStorei(D,Z),u[D]=Z)}function ct(D){Y.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function xt(D){yt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),yt.copy(D))}function $(D,Z){let q=c.get(Z);q===void 0&&(q=new WeakMap,c.set(Z,q));let pt=q.get(D);pt===void 0&&(pt=s.getUniformBlockIndex(Z,D.name),s.uniformBlockBinding(Z,pt,pt),q.set(D,pt))}function K(D,Z,q){const at=c.get(Z).get(D);l[at]!==q&&(s.bindBufferBase(s.UNIFORM_BUFFER,at,q),l[at]=q)}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,et={},f={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,y=null,T=null,E=null,_=null,b=new Lt(0,0,0),P=0,R=!1,I=null,F=null,U=null,L=null,z=null,Y.set(0,0,s.canvas.width,s.canvas.height),yt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:zt,bindFramebuffer:Se,drawBuffers:Vt,useProgram:te,setBlending:dt,setMaterial:lt,setFlipSided:Et,setCullFace:_t,setLineWidth:Kt,setPolygonOffset:Nt,setScissorTest:ae,activeTexture:oe,bindTexture:pe,unbindTexture:O,compressedTexImage2D:Le,compressedTexImage3D:ne,texImage2D:S,texImage3D:G,pixelStorei:Q,getParameter:st,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:Wt,texStorage3D:A,texSubImage2D:_e,texSubImage3D:gt,compressedTexSubImage2D:Re,compressedTexSubImage3D:kt,scissor:ct,viewport:xt,reset:ft}}function yx(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return g?new OffscreenCanvas(A,S):Br("canvas")}function v(A,S,G){let st=1;const Q=Wt(A);if((Q.width>G||Q.height>G)&&(st=G/Math.max(Q.width,Q.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ct=Math.floor(st*Q.width),xt=Math.floor(st*Q.height);f===void 0&&(f=m(ct,xt));const $=S?m(ct,xt):f;return $.width=ct,$.height=xt,$.getContext("2d").drawImage(A,0,0,ct,xt),Ht("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+xt+")."),$}else return"data"in A&&Ht("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function M(A){return A.generateMipmaps}function y(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(A,S,G,st,Q,ct=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xt;st&&(xt=t.get("EXT_texture_norm16"),xt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8),G===s.UNSIGNED_SHORT&&xt&&($=xt.R16_EXT),G===s.SHORT&&xt&&($=xt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),S===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8),G===s.UNSIGNED_SHORT&&xt&&($=xt.RG16_EXT),G===s.SHORT&&xt&&($=xt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),S===s.RGB&&(G===s.UNSIGNED_SHORT&&xt&&($=xt.RGB16_EXT),G===s.SHORT&&xt&&($=xt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),S===s.RGBA){const K=ct?kr:he.getTransfer(Q);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=K===ve?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&xt&&($=xt.RGBA16_EXT),G===s.SHORT&&xt&&($=xt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(A,S){let G;return A?S===null||S===Dn||S===ss?G=s.DEPTH24_STENCIL8:S===wn?G=s.DEPTH32F_STENCIL8:S===Fs&&(G=s.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Dn||S===ss?G=s.DEPTH_COMPONENT24:S===wn?G=s.DEPTH_COMPONENT32F:S===Fs&&(G=s.DEPTH_COMPONENT16),G}function b(A,S){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==$e&&A.minFilter!==je?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function P(A){const S=new WeakRef(A);n.get(A).__ref=S,p.add(S),x.register(A,S,S)}function R(A){const S=n.get(A).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function I(A){U(A.target)}function F(A){L(A.target)}function U(A){A.removeEventListener("dispose",I),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function L(A){A.removeEventListener("dispose",F),R(A),nt(A)}function z(){for(const A of p){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):U(S))}p.clear(),u.clear()}function X(A){const S=n.get(A);if(S.__webglInit===void 0)return;const G=A.source,st=d.get(G);if(st){const Q=st[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(A),Object.keys(st).length===0&&d.delete(G)}n.remove(A)}function k(A){const S=n.get(A);s.deleteTexture(S.__webglTexture);const G=A.source,st=d.get(G);delete st[S.__cacheKey],a.memory.textures--}function nt(A){const S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const G=A.depthTexture;if(G&&G.renderTarget===A&&U(G),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ct=0;ct<S.__webglFramebuffer[Q].length;ct++)s.deleteFramebuffer(S.__webglFramebuffer[Q][ct]);else s.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)s.deleteFramebuffer(S.__webglFramebuffer[Q]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const st=A.textures;for(let Q=0,ct=st.length;Q<ct;Q++){const xt=n.get(st[Q]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(st[Q])}n.remove(A)}let W=0;function J(){W=0}function et(){return W}function Tt(A){W=A}function Gt(){const A=W;return A>=i.maxTextures&&Ht("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,A}function Y(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function yt(A,S){const G=n.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){const st=A.image;if(st===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(G,A,S);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+S)}function At(A,S){const G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){lt(G,A,S);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+S)}function Ft(A,S){const G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){lt(G,A,S);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+S)}function Mt(A,S){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Et(G,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+S)}const zt={[is]:s.REPEAT,[Pn]:s.CLAMP_TO_EDGE,[eo]:s.MIRRORED_REPEAT},Se={[$e]:s.NEAREST,[Xu]:s.NEAREST_MIPMAP_NEAREST,[Ys]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[ha]:s.LINEAR_MIPMAP_NEAREST,[ai]:s.LINEAR_MIPMAP_LINEAR},Vt={[Ku]:s.NEVER,[Eh]:s.ALWAYS,[Zu]:s.LESS,[bh]:s.LEQUAL,[Ju]:s.EQUAL,[wh]:s.GEQUAL,[Qu]:s.GREATER,[ju]:s.NOTEQUAL};function te(A,S){if(S.type===wn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===je||S.magFilter===ha||S.magFilter===Ys||S.magFilter===ai||S.minFilter===je||S.minFilter===ha||S.minFilter===Ys||S.minFilter===ai)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,zt[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,zt[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,zt[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Se[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Se[S.minFilter]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Vt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$e||S.minFilter!==Ys&&S.minFilter!==ai||S.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function re(A,S){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",I),P(S));const st=S.source;let Q=d.get(st);Q===void 0&&(Q={},d.set(st,Q));const ct=Y(S);if(ct!==A.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[ct].usedTimes++;const xt=Q[A.__cacheKey];xt!==void 0&&(Q[A.__cacheKey].usedTimes--,xt.usedTimes===0&&k(S)),A.__cacheKey=ct,A.__webglTexture=Q[ct].texture}return G}function j(A,S,G){return Math.floor(Math.floor(A/G)/S)}function dt(A,S,G,st){const ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,G,st,S.data);else{ct.sort((D,Z)=>D.start-Z.start);let xt=0;for(let D=1;D<ct.length;D++){const Z=ct[xt],q=ct[D],pt=Z.start+Z.count,at=j(q.start,S.width,4),ht=j(Z.start,S.width,4);q.start<=pt+1&&at===ht&&j(q.start+q.count-1,S.width,4)===at?Z.count=Math.max(Z.count,q.start+q.count-Z.start):(++xt,ct[xt]=q)}ct.length=xt+1;const $=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let D=0,Z=ct.length;D<Z;D++){const q=ct[D],pt=Math.floor(q.start/4),at=Math.ceil(q.count/4),ht=pt%S.width,Ut=Math.floor(pt/S.width),Jt=at,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(s.TEXTURE_2D,0,ht,Ut,Jt,rt,G,st,S.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function lt(A,S,G){let st=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=s.TEXTURE_3D);const Q=re(A,S),ct=S.source;e.bindTexture(st,A.__webglTexture,s.TEXTURE0+G);const xt=n.get(ct);if(ct.version!==xt.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const rt=he.getPrimaries(he.workingColorSpace),Ot=S.colorSpace===ri?null:he.getPrimaries(S.colorSpace),Zt=S.colorSpace===ri||rt===Ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let K=v(S.image,!1,i.maxTextureSize);K=kt(S,K);const ft=r.convert(S.format,S.colorSpace),D=r.convert(S.type);let Z=E(S.internalFormat,ft,D,S.normalized,S.colorSpace,S.isVideoTexture);te(st,S);let q;const pt=S.mipmaps,at=S.isVideoTexture!==!0,ht=xt.__version===void 0||Q===!0,Ut=ct.dataReady,Jt=b(S,K);if(S.isDepthTexture)Z=_(S.format===oi,S.type),ht&&(at?e.texStorage2D(s.TEXTURE_2D,1,Z,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,Z,K.width,K.height,0,ft,D,null));else if(S.isDataTexture)if(pt.length>0){at&&ht&&e.texStorage2D(s.TEXTURE_2D,Jt,Z,pt[0].width,pt[0].height);for(let rt=0,Ot=pt.length;rt<Ot;rt++)q=pt[rt],at?Ut&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,q.width,q.height,ft,D,q.data):e.texImage2D(s.TEXTURE_2D,rt,Z,q.width,q.height,0,ft,D,q.data);S.generateMipmaps=!1}else at?(ht&&e.texStorage2D(s.TEXTURE_2D,Jt,Z,K.width,K.height),Ut&&dt(S,K,ft,D)):e.texImage2D(s.TEXTURE_2D,0,Z,K.width,K.height,0,ft,D,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){at&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,Z,pt[0].width,pt[0].height,K.depth);for(let rt=0,Ot=pt.length;rt<Ot;rt++)if(q=pt[rt],S.format!==Ln)if(ft!==null)if(at){if(Ut)if(S.layerUpdates.size>0){const Zt=_c(q.width,q.height,S.format,S.type);for(const St of S.layerUpdates){const xe=q.data.subarray(St*Zt/q.data.BYTES_PER_ELEMENT,(St+1)*Zt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,St,q.width,q.height,1,ft,xe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,q.width,q.height,K.depth,ft,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,Z,q.width,q.height,K.depth,0,q.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,q.width,q.height,K.depth,ft,D,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,Z,q.width,q.height,K.depth,0,ft,D,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{at&&ht&&e.texStorage2D(s.TEXTURE_2D,Jt,Z,pt[0].width,pt[0].height);for(let rt=0,Ot=pt.length;rt<Ot;rt++)q=pt[rt],S.format!==Ln?ft!==null?at?Ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,q.width,q.height,ft,q.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,Z,q.width,q.height,0,q.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Ut&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,q.width,q.height,ft,D,q.data):e.texImage2D(s.TEXTURE_2D,rt,Z,q.width,q.height,0,ft,D,q.data)}else if(S.isDataArrayTexture)if(at){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,Z,K.width,K.height,K.depth),Ut)if(S.layerUpdates.size>0){const rt=_c(K.width,K.height,S.format,S.type);for(const Ot of S.layerUpdates){const Zt=K.data.subarray(Ot*rt/K.data.BYTES_PER_ELEMENT,(Ot+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ot,K.width,K.height,1,ft,D,Zt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,D,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Z,K.width,K.height,K.depth,0,ft,D,K.data);else if(S.isData3DTexture)at?(ht&&e.texStorage3D(s.TEXTURE_3D,Jt,Z,K.width,K.height,K.depth),Ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,D,K.data)):e.texImage3D(s.TEXTURE_3D,0,Z,K.width,K.height,K.depth,0,ft,D,K.data);else if(S.isFramebufferTexture){if(ht)if(at)e.texStorage2D(s.TEXTURE_2D,Jt,Z,K.width,K.height);else{let rt=K.width,Ot=K.height;for(let Zt=0;Zt<Jt;Zt++)e.texImage2D(s.TEXTURE_2D,Zt,Z,rt,Ot,0,ft,D,null),rt>>=1,Ot>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){const rt=s.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),K.parentNode!==rt){rt.appendChild(K),u.add(S),rt.onpaint=Ot=>{const Zt=Ot.changedElements;for(const St of u)Zt.includes(St.image)&&(St.needsUpdate=!0)},rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{const Zt=s.RGBA,St=s.RGBA,xe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Zt,St,xe,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(at&&ht){const rt=Wt(pt[0]);e.texStorage2D(s.TEXTURE_2D,Jt,Z,rt.width,rt.height)}for(let rt=0,Ot=pt.length;rt<Ot;rt++)q=pt[rt],at?Ut&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,ft,D,q):e.texImage2D(s.TEXTURE_2D,rt,Z,ft,D,q);S.generateMipmaps=!1}else if(at){if(ht){const rt=Wt(K);e.texStorage2D(s.TEXTURE_2D,Jt,Z,rt.width,rt.height)}Ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,D,K)}else e.texImage2D(s.TEXTURE_2D,0,Z,ft,D,K);M(S)&&S.mipmapsAutoUpdate===!0&&y(st),xt.__version=ct.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Et(A,S,G){if(S.image.length!==6)return;const st=re(A,S),Q=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+G);const ct=n.get(Q);if(Q.version!==ct.__version||st===!0){e.activeTexture(s.TEXTURE0+G);const xt=he.getPrimaries(he.workingColorSpace),$=S.colorSpace===ri?null:he.getPrimaries(S.colorSpace),K=S.colorSpace===ri||xt===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ft=S.isCompressedTexture||S.image[0].isCompressedTexture,D=S.image[0]&&S.image[0].isDataTexture,Z=[];for(let St=0;St<6;St++)!ft&&!D?Z[St]=v(S.image[St],!0,i.maxCubemapSize):Z[St]=D?S.image[St].image:S.image[St],Z[St]=kt(S,Z[St]);const q=Z[0],pt=r.convert(S.format,S.colorSpace),at=r.convert(S.type);let ht=E(S.internalFormat,pt,at,S.normalized,S.colorSpace);const Ut=S.isVideoTexture!==!0,Jt=ct.__version===void 0||st===!0,rt=Q.dataReady;let Ot=b(S,q);te(s.TEXTURE_CUBE_MAP,S);let Zt;if(S.isDepthTexture){if(ht=_(S.format===oi,S.type),Jt)if(Ut)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,q.width,q.height,0,pt,at,null)}else if(ft){Ut&&Jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,ht,q.width,q.height);for(let St=0;St<6;St++){Zt=Z[St].mipmaps;for(let xe=0;xe<Zt.length;xe++){const Be=Zt[xe];S.format!==Ln?pt!==null?Ut?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,Be.width,Be.height,pt,Be.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,ht,Be.width,Be.height,0,Be.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,Be.width,Be.height,pt,at,Be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,ht,Be.width,Be.height,0,pt,at,Be.data)}}}else{if(Zt=S.mipmaps,Ut&&Jt){Zt.length>0&&Ot++;const St=Wt(Z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ot,ht,St.width,St.height)}for(let St=0;St<6;St++)if(D){Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Z[St].width,Z[St].height,pt,at,Z[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,Z[St].width,Z[St].height,0,pt,at,Z[St].data);for(let xe=0;xe<Zt.length;xe++){const Zn=Zt[xe].image[St].image;Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,Zn.width,Zn.height,pt,at,Zn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,ht,Zn.width,Zn.height,0,pt,at,Zn.data)}}else{Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,pt,at,Z[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,pt,at,Z[St]);for(let xe=0;xe<Zt.length;xe++){const Be=Zt[xe];Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,pt,at,Be.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,ht,pt,at,Be.image[St])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ct.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function _t(A,S,G,st,Q,ct){const xt=r.convert(G.format,G.colorSpace),$=r.convert(G.type),K=E(G.internalFormat,xt,$,G.normalized,G.colorSpace),ft=n.get(S),D=n.get(G);if(D.__renderTarget=S,!ft.__hasExternalTextures){const Z=Math.max(1,S.width>>ct),q=Math.max(1,S.height>>ct);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,K,Z,q,S.depth,0,xt,$,null):e.texImage2D(Q,ct,K,Z,q,0,xt,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),gt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Q,D.__webglTexture,0,_e(S)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,Q,D.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Kt(A,S,G){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){const st=S.depthTexture,Q=st&&st.isDepthTexture?st.type:null,ct=_(S.stencilBuffer,Q),xt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(S),ct,S.width,S.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(S),ct,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ct,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,A)}else{const st=S.textures;for(let Q=0;Q<st.length;Q++){const ct=st[Q],xt=r.convert(ct.format,ct.colorSpace),$=r.convert(ct.type),K=E(ct.internalFormat,xt,$,ct.normalized,ct.colorSpace);gt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(S),K,S.width,S.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(S),K,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,K,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(A,S,G){const st=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(S.depthTexture);Q.__renderTarget=S;const ct=st?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ct.width!==S.width||ct.height!==S.height)&&(ct.width=S.width,ct.height=S.height,S.depthTexture.needsUpdate=!0),st?Mt(S.depthTexture,0):yt(S.depthTexture,0);const xt=Q.__webglTexture,$=_e(S),K=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ft=S.depthTexture.format===oi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===li)gt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,K,xt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ft,K,xt,0);else if(S.depthTexture.format===oi)gt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,K,xt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ft,K,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(A){const S=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const st=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",Q)};st.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=st}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)Nt(S.__webglFramebuffer[st],A,st);else A.texture.mipmaps.length>0?Nt(S.__webglFramebuffer[0],A,0):Nt(S.__webglFramebuffer,A,0);else if(G){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=s.createRenderbuffer(),Kt(S.__webglDepthbuffer[st],A,!1);else{const Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Kt(S.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(A,S,G){const st=n.get(A);S!==void 0&&_t(st.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&ae(A)}function pe(A){const S=A.texture,G=n.get(A),st=n.get(S);A.addEventListener("dispose",F),P(A);const Q=A.textures,ct=A.isWebGLCubeRenderTarget===!0,xt=Q.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=S.version,a.memory.textures++),ct){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let K=0;K<S.mipmaps.length;K++)G.__webglFramebuffer[$][K]=s.createFramebuffer()}else G.__webglFramebuffer[$]=s.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)G.__webglFramebuffer[$]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(xt)for(let $=0,K=Q.length;$<K;$++){const ft=n.get(Q[$]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&gt(A)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){const K=Q[$];G.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[$]);const ft=r.convert(K.format,K.colorSpace),D=r.convert(K.type),Z=E(K.internalFormat,ft,D,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=_e(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,Z,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,G.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Kt(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),te(s.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)_t(G.__webglFramebuffer[$][K],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else _t(G.__webglFramebuffer[$],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(S)?y(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let $=0,K=Q.length;$<K;$++){const ft=Q[$],D=n.get(ft);let Z=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,D.__webglTexture),te(Z,ft),_t(G.__webglFramebuffer,A,ft,s.COLOR_ATTACHMENT0+$,Z,0),M(ft)&&y(Z)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,st.__webglTexture),te($,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)_t(G.__webglFramebuffer[K],A,S,s.COLOR_ATTACHMENT0,$,K);else _t(G.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,$,0);M(S)?y($):S.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ae(A)}function O(A){const S=A.textures;for(let G=0,st=S.length;G<st;G++){const Q=S[G];if(M(Q)&&Q.mipmapsAutoUpdate===!0){const ct=T(A),xt=n.get(Q).__webglTexture;e.bindTexture(ct,xt),y(ct),e.unbindTexture()}}}const Le=[];function ne(A){if(A.samples>0){if(gt(A)===!1){const S=A.textures,G=A.width,st=A.height;let Q=s.COLOR_BUFFER_BIT;const ct=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(A),$=S.length>1;if($)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);const D=n.get(S[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,G,st,0,0,G,st,Q,s.NEAREST),l===!0&&(Le.length=0,Le.push(s.COLOR_ATTACHMENT0+ft),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Le.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);const D=n.get(S[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,D,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function _e(A){return Math.min(i.maxSamples,A.samples)}function gt(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Re(A){const S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function kt(A,S){const G=A.colorSpace,st=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==zr&&G!==ri&&(he.getTransfer(G)===ve?(st!==Ln||Q!==dn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",G)),S}function Wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=J,this.getTextureUnits=et,this.setTextureUnits=Tt,this.setTexture2D=yt,this.setTexture2DArray=At,this.setTexture3D=Ft,this.setTextureCube=Mt,this.rebindTextures=oe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=gt,this.dispose=z}function Mx(s,t){function e(n,i=ri){let r;const a=he.getTransfer(i);if(n===dn)return s.UNSIGNED_BYTE;if(n===Xo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return s.BYTE;if(n===vh)return s.SHORT;if(n===Fs)return s.UNSIGNED_SHORT;if(n===Wo)return s.INT;if(n===Dn)return s.UNSIGNED_INT;if(n===wn)return s.FLOAT;if(n===Nn)return s.HALF_FLOAT;if(n===Mh)return s.ALPHA;if(n===Sh)return s.RGB;if(n===Ln)return s.RGBA;if(n===li)return s.DEPTH_COMPONENT;if(n===oi)return s.DEPTH_STENCIL;if(n===Yo)return s.RED;if(n===$o)return s.RED_INTEGER;if(n===bi)return s.RG;if(n===Ko)return s.RG_INTEGER;if(n===Zo)return s.RGBA_INTEGER;if(n===Pr||n===Lr||n===Ir||n===Dr)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===io||n===so||n===ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ao||n===oo||n===lo||n===co||n===ho||n===Or||n===uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ao||n===oo)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===co)return r.COMPRESSED_R11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Or)return r.COMPRESSED_RG11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===yo||n===Mo||n===So||n===bo||n===wo||n===Eo||n===To)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===po)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===go)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===Ro||n===Co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Po||n===Lo||n===Fr||n===Io)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`;class wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Gh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Un({vertexShader:Sx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ex extends Ei{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",g=new wx,m={},v=e.getContextAttributes();let M=null,y=null;const T=[],E=[],_=new ot;let b=null,P=null;const R=new pn;R.viewport=new Te;const I=new pn;I.viewport=new Te;const F=[R,I],U=new Ff;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let yt=T[Y];return yt===void 0&&(yt=new xa,T[Y]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Y){let yt=T[Y];return yt===void 0&&(yt=new xa,T[Y]=yt),yt.getGripSpace()},this.getHand=function(Y){let yt=T[Y];return yt===void 0&&(yt=new xa,T[Y]=yt),yt.getHandSpace()};function X(Y){const yt=E.indexOf(Y.inputSource);if(yt===-1)return;const At=T[yt];At!==void 0&&(At.update(Y.inputSource,Y.frame,c||a),At.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",nt);for(let Y=0;Y<T.length;Y++){const yt=E[Y];yt!==null&&(E[Y]=null,T[Y].disconnect(yt))}L=null,z=null,g.reset();for(const Y in m)delete m[Y];if(t.setRenderTarget(M),d=null,f=null,u=null,i=null,y=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),P!==null){const Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",k),i.addEventListener("inputsourceschange",nt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ft=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=v.stencil?oi:li,Ft=v.stencil?ss:Dn);const zt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(zt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new In(f.textureWidth,f.textureHeight,{format:Ln,type:dn,depthTexture:new rs(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const At={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,At),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new In(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Gt.setContext(i),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(Y){for(let yt=0;yt<Y.removed.length;yt++){const At=Y.removed[yt],Ft=E.indexOf(At);Ft>=0&&(E[Ft]=null,T[Ft].disconnect(At))}for(let yt=0;yt<Y.added.length;yt++){const At=Y.added[yt];let Ft=E.indexOf(At);if(Ft===-1){for(let zt=0;zt<T.length;zt++)if(zt>=E.length){E.push(At),Ft=zt;break}else if(E[zt]===null){E[zt]=At,Ft=zt;break}if(Ft===-1)break}const Mt=T[Ft];Mt&&Mt.connect(At)}}function W(Y,yt){yt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(yt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let yt=Y.near,At=Y.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),U.near=I.near=R.near=yt,U.far=I.far=R.far=At,(L!==U.near||z!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,z=U.far),U.layers.mask=Y.layers.mask|6,R.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;const Ft=Y.parent,Mt=U.cameras;W(U,Ft);for(let zt=0;zt<Mt.length;zt++)W(Mt[zt],Ft);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,U,Ft)};function J(Y,yt,At){At===null?Y.matrix.copy(yt.matrixWorld):(Y.matrix.copy(At.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(yt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(yt.projectionMatrix),Y.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ks*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Y){return m[Y]};let et=null;function Tt(Y,yt){if(h=yt.getViewerPose(c||a),p=yt,h!==null){const At=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ft=!1;At.length!==U.cameras.length&&(U.cameras.length=0,Ft=!0);for(let Vt=0;Vt<At.length;Vt++){const te=At[Vt];let re=null;if(d!==null)re=d.getViewport(te);else{const dt=u.getViewSubImage(f,te);re=dt.viewport,Vt===0&&(t.setRenderTargetTextures(y,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(y))}let j=F[Vt];j===void 0&&(j=new pn,j.layers.enable(Vt),j.viewport=new Te,F[Vt]=j),j.matrix.fromArray(te.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(te.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(re.x,re.y,re.width,re.height),Vt===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ft===!0&&U.cameras.push(j)}const Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Vt=u.getDepthInformation(At[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,i.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Vt=0;Vt<At.length;Vt++){const te=At[Vt].camera;if(te){let re=m[te];re||(re=new Gh,m[te]=re);const j=u.getCameraImage(te);re.sourceTexture=j}}}}for(let At=0;At<T.length;At++){const Ft=E[At],Mt=T[At];Ft!==null&&Mt!==void 0&&Mt.update(Ft,yt,c||a)}et&&et(Y,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}const Gt=new iu;Gt.setAnimationLoop(Tt),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}}const Tx=new ue,fu=new qt;fu.set(-1,0,0,0,1,0,0,0,1);function Ax(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Qh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=t.get(m),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(fu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Rx(s,t,e,n){let i={},r={};function a(v,M){const y=M.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,M){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",g));const T=M.program;n.updateUBOMapping(v,T);const E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){const M=s.createBuffer(),y=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){const M=i[v.id],y=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,_=y.length;E<_;E++){const b=y[E];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)h(b[P],E,P,T);else h(b,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,y,T){if(f(v,M,y,T)===!0){const E=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let P=0;P<_.length;P++){const R=_[P],I=x(R,!0);u(R,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,T){const E=v.value,_=M+"_"+y;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);const b=T[_];let P=!1;for(let R=0;R<E.length;R++)d(E[R],b,R)===!0&&(P=!0);return P}return d(E,T,_)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{const T=M[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){const M=v.uniforms;let y=0;const T=16;for(let _=0,b=M.length;_<b;_++){const P=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,I=P.length;R<I;R++){const F=P[R],U=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(M[_])||Array.isArray(F.value);let z=y;for(let k=0,nt=U.length;k<nt;k++){const W=U[k],J=x(W,L),et=y%T,Tt=et%J.boundary,Gt=et+Tt;y+=Tt,Gt!==0&&T-Gt<J.storage&&(y+=T-Gt),k===0&&(z=y),y+=J.storage}const X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((y-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}const E=y%T;return E>0&&(y+=T-E),v.__size=y,v.__cache={},this}function x(v,M){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){const M=v.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:m}}const Cx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Rn=null;function Px(){return Rn===null&&(Rn=new Uh(Cx,16,16,bi,Nn),Rn.name="DFG_LUT",Rn.minFilter=je,Rn.magFilter=je,Rn.wrapS=Pn,Rn.wrapT=Pn,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}class Lx{constructor(t={}){const{canvas:e=ed(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=dn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=d,g=new Set([Zo,Ko,$o]),m=new Set([dn,Dn,Fs,ss,Xo,qo]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const _=[],b=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,F=null,U=null,L=null,z=null;this._outputColorSpace=We;let X=0,k=0,nt=null,W=-1,J=null;const et=new Te,Tt=new Te;let Gt=null;const Y=new Lt(0);let yt=0,At=e.width,Ft=e.height,Mt=1,zt=null,Se=null;const Vt=new Te(0,0,At,Ft),te=new Te(0,0,At,Ft);let re=!1;const j=new Bs,dt=new sl;let lt=!1,Et=!1;const _t=new ue,Kt=new C,Nt=new Te,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function pe(){return nt===null?Mt:1}let O=n;function Le(w,N){return e.getContext(w,N)}let ne,_e,gt,Re,kt,Wt,A,S,G,st,Q,ct,xt,$,K,ft,D,Z,q,pt,at,ht,Ut;try{const w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vo}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",St,!1),O===null){const N="webgl2";if(O=Le(N,w),O===null)throw Le(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(w){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),fe("WebGLRenderer: "+w.message),w}function Jt(){ne=new N0(O),ne.init(),at=new Mx(O,ne),_e=new b0(O,ne,t,at),gt=new _x(O,ne),_e.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),U=O.createFramebuffer(),L=O.createFramebuffer(),z=O.createFramebuffer(),Re=new F0(O),kt=new rx,Wt=new yx(O,ne,gt,kt,_e,at,Re),A=new D0(R),S=new kf(O),ht=new M0(O,S),G=new U0(O,S,Re,ht),st=new k0(O,G,S,ht,Re),Z=new z0(O,_e,Wt),K=new w0(kt),Q=new sx(R,A,ne,_e,ht,K),ct=new Ax(R,kt),xt=new ox,$=new fx(ne),D=new y0(R,A,gt,st,p,l),ft=new vx(R,st,_e),Ut=new Rx(O,Re,_e,gt),q=new S0(O,ne,Re),pt=new O0(O,ne,Re),Re.programs=Q.programs,R.capabilities=_e,R.extensions=ne,R.properties=kt,R.renderLists=xt,R.shadowMap=ft,R.state=gt,R.info=Re}x!==dn&&(P=new G0(x,e.width,e.height,o,i,r));const rt=new Ex(R,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(w){w!==void 0&&(Mt=w,this.setSize(At,Ft,!1))},this.getSize=function(w){return w.set(At,Ft)},this.setSize=function(w,N,H=!0){if(rt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}At=w,Ft=N,e.width=Math.floor(w*Mt),e.height=Math.floor(N*Mt),H===!0&&(e.style.width=w+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(At*Mt,Ft*Mt).floor()},this.setDrawingBufferSize=function(w,N,H){At=w,Ft=N,Mt=H,e.width=Math.floor(w*H),e.height=Math.floor(N*H),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(x===dn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(et)},this.getViewport=function(w){return w.copy(Vt)},this.setViewport=function(w,N,H,B){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,N,H,B),gt.viewport(et.copy(Vt).multiplyScalar(pe()).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,N,H,B){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,N,H,B),gt.scissor(Tt.copy(te).multiplyScalar(pe()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(w){gt.setScissorTest(re=w)},this.setOpaqueSort=function(w){zt=w},this.setTransparentSort=function(w){Se=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,H=!0){let B=0;if(w){let V=!1;if(nt!==null){const vt=nt.texture.format;V=g.has(vt)}if(V){const vt=nt.texture.type,Rt=m.has(vt),mt=D.getClearColor(),wt=D.getClearAlpha(),It=mt.r,$t=mt.g,le=mt.b;Rt?(v[0]=It,v[1]=$t,v[2]=le,v[3]=wt,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=It,M[1]=$t,M[2]=le,M[3]=wt,O.clearBufferiv(O.COLOR,0,M))}else B|=O.COLOR_BUFFER_BIT}N&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),D.dispose(),xt.dispose(),$.dispose(),Wt.dispose(),kt.dispose(),A.dispose(),st.dispose(),G.dispose(),ht.dispose(),Ut.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",vl),rt.removeEventListener("sessionend",_l),hi.stop()};function Ot(w){w.preventDefault(),Gr("WebGLRenderer: Context Lost."),I=!0}function Zt(){Gr("WebGLRenderer: Context Restored."),I=!1;const w=Re.autoReset,N=ft.enabled,H=ft.autoUpdate,B=ft.needsUpdate,V=ft.type;Jt(),Re.autoReset=w,ft.enabled=N,ft.autoUpdate=H,ft.needsUpdate=B,ft.type=V}function St(w){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xe(w){const N=w.target;N.removeEventListener("dispose",xe),Be(N)}function Be(w){Zn(w),kt.remove(w)}function Zn(w){const N=kt.get(w).programs;N!==void 0&&(N.forEach(function(H){Q.releaseProgram(H)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,B,V,vt){N===null&&(N=ae);const Rt=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=yu(w,N,H,B,V);gt.setMaterial(B,Rt);let wt=H.index,It=1;if(B.wireframe===!0){if(wt=G.getWireframeAttribute(H),wt===void 0)return;It=2}const $t=H.drawRange,le=H.attributes.position;let Ct=$t.start*It,ce=($t.start+$t.count)*It;vt!==null&&(Ct=Math.max(Ct,vt.start*It),ce=Math.min(ce,(vt.start+vt.count)*It)),wt!==null?(Ct=Math.max(Ct,0),ce=Math.min(ce,wt.count)):le!=null&&(Ct=Math.max(Ct,0),ce=Math.min(ce,le.count));const Ie=ce-Ct;if(Ie<0||Ie===1/0)return;ht.setup(V,B,mt,H,wt);let Me,ye=q;if(wt!==null&&(Me=S.get(wt),ye=pt,ye.setIndex(Me)),V.isMesh)B.wireframe===!0?(gt.setLineWidth(B.wireframeLinewidth*pe()),ye.setMode(O.LINES)):ye.setMode(O.TRIANGLES);else if(V.isLine){let Ke=B.linewidth;Ke===void 0&&(Ke=1),gt.setLineWidth(Ke*pe()),V.isLineSegments?ye.setMode(O.LINES):V.isLineLoop?ye.setMode(O.LINE_LOOP):ye.setMode(O.LINE_STRIP)}else V.isPoints?ye.setMode(O.POINTS):V.isSprite&&ye.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))ye.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ke=V._multiDrawStarts,Pt=V._multiDrawCounts,nn=V._multiDrawCount,me=wt?S.get(wt).bytesPerElement:1,ui=kt.get(B).currentProgram.getUniforms();for(let Ze=0;Ze<nn;Ze++)ui.setValue(O,"_gl_DrawID",Ze),ye.render(Ke[Ze]/me,Pt[Ze])}else if(V.isInstancedMesh)ye.renderInstances(Ct,Ie,V.count);else if(H.isInstancedBufferGeometry){const Ke=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Pt=Math.min(H.instanceCount,Ke);ye.renderInstances(Ct,Ie,Pt)}else ye.render(Ct,Ie)};function xl(w,N,H,B){F!==null&&w.isNodeMaterial&&F.setObject(B,w),lt===!0&&K.setState(w,H,!1),w.transparent===!0&&w.side===an&&w.forceSinglePass===!1?(w.side=on,w.needsUpdate=!0,cs(w,N,B),w.side=Si,w.needsUpdate=!0,cs(w,N,B),w.side=an):cs(w,N,B)}this.compile=function(w,N,H=null){H===null&&(H=w),F!==null&&F.renderStart(w,N,H),E=$.get(H),E.init(N),b.push(E),H.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),w!==H&&w.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Et=this.localClippingEnabled,lt=K.init(this.clippingPlanes,Et),lt===!0&&K.setGlobalState(this.clippingPlanes,N),F!==null&&ft.render(E.state.shadowsArray,H,N);const B=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const vt=V.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){const mt=vt[Rt];xl(mt,H,N,V),B.add(mt)}else xl(vt,H,N,V),B.add(vt)}),E=b.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(w,N,H=null){const B=this.compile(w,N,H);return new Promise(V=>{function vt(){if(B.forEach(function(Rt){const wt=kt.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&B.delete(Rt)}),B.size===0){V(w);return}setTimeout(vt,10)}ne.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let aa=null;function vu(w){aa&&aa(w)}function vl(){hi.stop()}function _l(){hi.start()}const hi=new iu;hi.setAnimationLoop(vu),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(w){aa=w,rt.setAnimationLoop(w),w===null?hi.stop():hi.start()},rt.addEventListener("sessionstart",vl),rt.addEventListener("sessionend",_l),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(w,N);const H=rt.enabled===!0&&rt.isPresenting===!0,B=P!==null&&(nt===null||H)&&P.begin(R,nt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,N,nt),E=$.get(w,b.length),E.init(N),E.state.textureUnits=Wt.getTextureUnits(),b.push(E),_t.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?dt.setFromArrayCamera(N):j.setFromProjectionMatrix(_t,En,N.reversedDepth),Et=this.localClippingEnabled,lt=K.init(this.clippingPlanes,Et),T=xt.get(w,_.length),T.init(),_.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){const Rt=R.xr.getDepthSensingMesh();Rt!==null&&oa(Rt,N,-1/0,R.sortObjects)}oa(w,N,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(zt,Se),oe=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,oe&&D.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),lt===!0&&K.beginShadows();const V=E.state.shadowsArray;if(ft.render(V,w,N),lt===!0&&K.endShadows(),(B&&P.hasRenderPass())===!1){const Rt=T.opaque,mt=T.transmissive;if(E.setupLights(),N.isArrayCamera){const wt=N.cameras;if(mt.length>0)for(let It=0,$t=wt.length;It<$t;It++){const le=wt[It];Ml(Rt,mt,w,le)}oe&&D.render(w);for(let It=0,$t=wt.length;It<$t;It++){const le=wt[It];yl(T,w,le,le.viewport)}}else mt.length>0&&Ml(Rt,mt,w,N),oe&&D.render(w),yl(T,w,N)}nt!==null&&k===0&&(Wt.updateMultisampleRenderTarget(nt),Wt.updateRenderTargetMipmap(nt)),B&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,N),ht.resetDefaultState(),W=-1,J=null,b.pop(),b.length>0?(E=b[b.length-1],Wt.setTextureUnits(E.state.textureUnits),lt===!0&&K.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,F!==null&&F.renderEnd()};function oa(w,N,H,B){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){const Rt=N.isArrayCamera?dt:j;if(!w.frustumCulled||w.intersectsFrustum(Rt)){B&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(_t);const mt=st.update(w),wt=w.material;wt.visible&&T.push(w,mt,wt,H,Nt.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){const Rt=N.isArrayCamera?dt:j;if(!w.frustumCulled||w.intersectsFrustum(Rt)){const mt=st.update(w),wt=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Nt.copy(mt.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(_t)),Array.isArray(wt)){const It=mt.groups;for(let $t=0,le=It.length;$t<le;$t++){const Ct=It[$t],ce=wt[Ct.materialIndex];ce&&ce.visible&&T.push(w,mt,ce,H,Nt.z,Ct,N)}}else wt.visible&&T.push(w,mt,wt,H,Nt.z,null,N)}}}const vt=w.children;for(let Rt=0,mt=vt.length;Rt<mt;Rt++)oa(vt[Rt],N,H,B)}function yl(w,N,H,B){const{opaque:V,transmissive:vt,transparent:Rt}=w;E.setupLightsView(H),lt===!0&&K.setGlobalState(R.clippingPlanes,H),B&&gt.viewport(et.copy(B)),V.length>0&&Xs(V,N,H),vt.length>0&&Xs(vt,N,H),Rt.length>0&&Xs(Rt,N,H),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Ml(w,N,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){const Ct=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new In(1,1,{generateMipmaps:!0,type:Ct?Nn:dn,minFilter:ai,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}const vt=E.state.transmissionRenderTarget[B.id],Rt=B.viewport||et;vt.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);const mt=R.getRenderTarget(),wt=R.getActiveCubeFace(),It=R.getActiveMipmapLevel();R.setRenderTarget(vt),R.getClearColor(Y),yt=R.getClearAlpha(),yt<1&&R.setClearColor(16777215,.5),R.clear(),oe&&D.render(H);const $t=R.toneMapping;R.toneMapping=Xn;const le=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),lt===!0&&K.setGlobalState(R.clippingPlanes,B),Xs(w,H,B),Wt.updateMultisampleRenderTarget(vt),Wt.updateRenderTargetMipmap(vt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ce=0,Ie=N.length;ce<Ie;ce++){const Me=N[ce],{object:ye,geometry:Ke,material:Pt,group:nn}=Me;if(Pt.side===an&&ye.layers.test(B.layers)){const me=Pt.side;Pt.side=on,Pt.needsUpdate=!0,Sl(ye,H,B,Ke,Pt,nn),Pt.side=me,Pt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Wt.updateMultisampleRenderTarget(vt),Wt.updateRenderTargetMipmap(vt))}R.setRenderTarget(mt,wt,It),R.setClearColor(Y,yt),le!==void 0&&(B.viewport=le),R.toneMapping=$t}function Xs(w,N,H){const B=N.isScene===!0?N.overrideMaterial:null;for(let V=0,vt=w.length;V<vt;V++){const Rt=w[V],{object:mt,geometry:wt,group:It}=Rt;let $t=Rt.material;$t.allowOverride===!0&&B!==null&&($t=B),mt.layers.test(H.layers)&&Sl(mt,N,H,wt,$t,It)}}function Sl(w,N,H,B,V,vt){F!==null&&V.isNodeMaterial&&F.setObject(w,V),w.onBeforeRender(R,N,H,B,V,vt),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(R,N,H,B,w,vt),V.transparent===!0&&V.side===an&&V.forceSinglePass===!1?(V.side=on,V.needsUpdate=!0,R.renderBufferDirect(H,N,B,V,w,vt),V.side=Si,V.needsUpdate=!0,R.renderBufferDirect(H,N,B,V,w,vt),V.side=an):R.renderBufferDirect(H,N,B,V,w,vt),w.onAfterRender(R,N,H,B,V,vt)}function bl(w){let N=0;for(const H of w)H.texture!==null&&N++;return N}function cs(w,N,H){N.isScene!==!0&&(N=ae);const B=kt.get(w),V=E.state.lights,vt=E.state.shadowsArray,Rt=V.state.version,mt=Q.getParameters(w,V.state,vt,N,H,E.state.lightProbeGridArray),wt=Q.getProgramCacheKey(mt);let It=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;const $t=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=A.get(w.envMap||B.environment,$t),B.envMapRotation=B.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",xe),It=new Map,B.programs=It,B.programVariants=new Map);let le=It.get(wt);if(le!==void 0){if(B.currentProgram===le&&B.lightsStateVersion===Rt)return El(w,mt),le}else mt.uniforms=Q.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,H,mt),w.onBeforeCompile(mt,R),le=Q.acquireProgram(mt,wt),It.set(wt,le),B.uniforms=mt.uniforms;const Ct=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=K.uniform),El(w,mt),B.needsLights=Su(w),B.lightsStateVersion=Rt,B.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.lightProbe.value=V.state.probe,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),B.numLightProbeGrids=bl(E.state.lightProbeGridArray),B.currentProgram=le,B.uniformsList=null,le}function _u(w,N,H,B,V){const vt=kt.get(w),Rt=vt.currentProgram.id+","+B+","+V;let mt=vt.programVariants.get(Rt);return mt===void 0?(mt=cs(w,N,H),vt.programVariants.set(Rt,mt)):(vt.currentProgram=mt,vt.uniformsList=null,vt.outputColorSpace=B,vt.toneMapping=V),mt}function wl(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Ur.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function El(w,N){const H=kt.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function yu(w,N,H,B,V){N.isScene!==!0&&(N=ae),Wt.resetTextureUnits();const vt=N.fog,Rt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,mt=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:he.workingColorSpace,wt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,It=A.get(B.envMap||Rt,wt),$t=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,le=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ct=!!H.morphAttributes.position,ce=!!H.morphAttributes.normal,Ie=!!H.morphAttributes.color;let Me=Xn;B.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Me=R.toneMapping);const ye=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ke=ye!==void 0?ye.length:0,Pt=kt.get(B),nn=E.state.lights;if(lt===!0&&(Et===!0||w!==J)){const Ee=w===J&&B.id===W;K.setState(B,w,Ee)}let me=!1,ui=!1;B.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==nn.state.version||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==It||B.fog===!0&&Pt.fog!==vt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==K.numPlanes||Pt.numIntersection!==K.numIntersection)||Pt.vertexAlphas!==$t||Pt.vertexTangents!==le||Pt.morphTargets!==Ct||Pt.morphNormals!==ce||Pt.morphColors!==Ie||Pt.morphTargetsCount!==Ke||Pt.numLightProbeGrids!==bl(E.state.lightProbeGridArray)?me=!0:(Pt.outputColorSpace!==mt||Pt.toneMapping!==Me)&&(ui=!0):(me=!0,Pt.__version=B.version);let Ze=Pt.currentProgram;(me===!0||ui===!0)&&(Ze=ui===!0?_u(B,N,V,mt,Me):cs(B,N,V),F&&B.isNodeMaterial&&F.onUpdateProgram(B,Ze,Pt));let qs=!1,Jn=!1,di=!1;const de=Ze.getUniforms(),Xe=Pt.uniforms;if(gt.useProgram(Ze.program)&&(qs=!0,Jn=!0,di=!0),B.id!==W&&(W=B.id,Jn=!0),qs||J!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),de.setValue(O,"projectionMatrix",w.projectionMatrix),de.setValue(O,"viewMatrix",w.matrixWorldInverse);const Ge=de.map.cameraPosition;Ge!==void 0&&Ge.setValue(O,Kt.setFromMatrixPosition(w.matrixWorld)),_e.logarithmicDepthBuffer&&de.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&de.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,Jn=!0,di=!0)}if(Pt.needsLights&&(nn.state.sunShadowMap.length>0&&de.setValue(O,"sunShadowMap",nn.state.sunShadowMap,Wt),nn.state.directionalShadowMap.length>0&&de.setValue(O,"directionalShadowMap",nn.state.directionalShadowMap,Wt),nn.state.spotShadowMap.length>0&&de.setValue(O,"spotShadowMap",nn.state.spotShadowMap,Wt),nn.state.pointShadowMap.length>0&&de.setValue(O,"pointShadowMap",nn.state.pointShadowMap,Wt)),V.isSkinnedMesh){de.setOptional(O,V,"bindMatrix"),de.setOptional(O,V,"bindMatrixInverse");const Ee=V.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),de.setValue(O,"boneTexture",Ee.boneTexture,Wt))}V.isBatchedMesh&&(de.setOptional(O,V,"batchingTexture"),de.setValue(O,"batchingTexture",V._matricesTexture,Wt),de.setOptional(O,V,"batchingIdTexture"),de.setValue(O,"batchingIdTexture",V._indirectTexture,Wt),de.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&de.setValue(O,"batchingColorTexture",V._colorsTexture,Wt));const xn=H.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&Z.update(V,H,Ze),(Jn||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,de.setValue(O,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(Xe.envMapIntensity.value=N.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=Px()),Jn){if(de.setValue(O,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&Mu(Xe,di),vt&&B.fog===!0&&ct.refreshFogUniforms(Xe,vt),ct.refreshMaterialUniforms(Xe,B,Mt,Ft,E.state.transmissionRenderTarget[w.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){const Ee=y;let Ge=0;for(const Fn of E.state.lightProbeGridArray)Fn.texture!==null&&(Ee.textures[Ge]=Fn.texture,Ee.min[Ge]=Fn.boundingBox.min,Ee.max[Ge]=Fn.boundingBox.max,Ee.resolution[Ge]=Fn.resolution,Ge++);for(const Fn in Ee)Ee[Fn].length=Ge;Xe.probesSH.value=Ee.textures,Xe.probesMin.value=Ee.min,Xe.probesMax.value=Ee.max,Xe.probesResolution.value=Ee.resolution}Ur.upload(O,wl(Pt),Xe,Wt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ur.upload(O,wl(Pt),Xe,Wt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&de.setValue(O,"center",V.center),de.setValue(O,"modelViewMatrix",V.modelViewMatrix),de.setValue(O,"normalMatrix",V.normalMatrix),de.setValue(O,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){const Ee=B.uniformsGroups;for(let Ge=0,Fn=Ee.length;Ge<Fn;Ge++){const Al=Ee[Ge];Ut.update(Al,Ze),Ut.bind(Al,Ze)}}return Ze}function Mu(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Su(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(w,N,H){const B=kt.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),kt.get(w.texture).__webglTexture=N,kt.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const H=kt.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,H=0){nt=w,X=N,k=H;let B=null,V=!1,vt=!1;if(w){const mt=kt.get(w);if(mt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(O.FRAMEBUFFER,mt.__webglFramebuffer),et.copy(w.viewport),Tt.copy(w.scissor),Gt=w.scissorTest,gt.viewport(et),gt.scissor(Tt),gt.setScissorTest(Gt),W=-1;return}else if(mt.__webglFramebuffer===void 0)Wt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Wt.rebindTextures(w,kt.get(w.texture).__webglTexture,kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const $t=w.depthTexture;if(mt.__boundDepthTexture!==$t){if($t!==null&&kt.has($t)&&(w.width!==$t.image.width||w.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(w)}}const wt=w.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(vt=!0);const It=kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[N])?B=It[N][H]:B=It[N],V=!0):w.samples>0&&Wt.useMultisampledRTT(w)===!1?B=kt.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?B=It[H]:B=It,et.copy(w.viewport),Tt.copy(w.scissor),Gt=w.scissorTest}else et.copy(Vt).multiplyScalar(Mt).floor(),Tt.copy(te).multiplyScalar(Mt).floor(),Gt=re;if(H!==0&&(B=U),gt.bindFramebuffer(O.FRAMEBUFFER,B)&&gt.drawBuffers(w,B),gt.viewport(et),gt.scissor(Tt),gt.setScissorTest(Gt),V){const mt=kt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,H)}else if(vt){const mt=N;for(let wt=0;wt<w.textures.length;wt++){const It=kt.get(w.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,It.__webglTexture,H,mt)}}else if(w!==null&&H!==0){const mt=kt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,H)}W=-1};function Tl(w){const N=kt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=_e.textureFormatReadable(w.format),N.__typeReadable=_e.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,H,B,V,vt,Rt,mt=0){if(!(w&&w.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt){gt.bindFramebuffer(O.FRAMEBUFFER,wt);try{const It=w.textures[mt],$t=It.format,le=It.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);const Ct=Tl(It);if(Ct.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-B&&H>=0&&H<=w.height-V&&O.readPixels(N,H,B,V,at.convert($t),at.convert(le),vt)}finally{const It=nt!==null?kt.get(nt).__webglFramebuffer:null;gt.bindFramebuffer(O.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,B,V,vt,Rt,mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt)if(N>=0&&N<=w.width-B&&H>=0&&H<=w.height-V){gt.bindFramebuffer(O.FRAMEBUFFER,wt);const It=w.textures[mt],$t=It.format,le=It.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);const Ct=Tl(It);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),O.readPixels(N,H,B,V,at.convert($t),at.convert(le),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Ie=nt!==null?kt.get(nt).__webglFramebuffer:null;gt.bindFramebuffer(O.FRAMEBUFFER,Ie);const Me=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await nd(O,Me,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ce),O.deleteSync(Me),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,H=0){const B=Math.pow(2,-H),V=Math.floor(w.image.width*B),vt=Math.floor(w.image.height*B),Rt=N!==null?N.x:0,mt=N!==null?N.y:0;Wt.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,H,0,0,Rt,mt,V,vt),gt.unbindTexture()},this.copyTextureToTexture=function(w,N,H=null,B=null,V=0,vt=0){let Rt,mt,wt,It,$t,le,Ct,ce,Ie;const Me=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(H!==null)Rt=H.max.x-H.min.x,mt=H.max.y-H.min.y,wt=H.isBox3?H.max.z-H.min.z:1,It=H.min.x,$t=H.min.y,le=H.isBox3?H.min.z:0;else{const de=Math.pow(2,-V);Rt=Math.floor(Me.width*de),mt=Math.floor(Me.height*de),w.isDataArrayTexture?wt=Me.depth:w.isData3DTexture?wt=Math.floor(Me.depth*de):wt=1,It=0,$t=0,le=0}B!==null?(Ct=B.x,ce=B.y,Ie=B.z):(Ct=0,ce=0,Ie=0);const ye=at.convert(N.format),Ke=at.convert(N.type);let Pt;N.isData3DTexture?(Wt.setTexture3D(N,0),Pt=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Wt.setTexture2DArray(N,0),Pt=O.TEXTURE_2D_ARRAY):(Wt.setTexture2D(N,0),Pt=O.TEXTURE_2D),gt.activeTexture(O.TEXTURE0),gt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),gt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),gt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const nn=gt.getParameter(O.UNPACK_ROW_LENGTH),me=gt.getParameter(O.UNPACK_IMAGE_HEIGHT),ui=gt.getParameter(O.UNPACK_SKIP_PIXELS),Ze=gt.getParameter(O.UNPACK_SKIP_ROWS),qs=gt.getParameter(O.UNPACK_SKIP_IMAGES);gt.pixelStorei(O.UNPACK_ROW_LENGTH,Me.width),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me.height),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,It),gt.pixelStorei(O.UNPACK_SKIP_ROWS,$t),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,le);const Jn=w.isDataArrayTexture||w.isData3DTexture,di=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const de=kt.get(w),Xe=kt.get(N),xn=kt.get(de.__renderTarget),Ee=kt.get(Xe.__renderTarget);gt.bindFramebuffer(O.READ_FRAMEBUFFER,xn.__webglFramebuffer),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ge=0;Ge<wt;Ge++)Jn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(w).__webglTexture,V,le+Ge),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(N).__webglTexture,vt,Ie+Ge)),O.blitFramebuffer(It,$t,It+Rt,$t+mt,Ct,ce,Ct+Rt,ce+mt,O.DEPTH_BUFFER_BIT,O.NEAREST);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||kt.has(w)){const de=kt.get(w),Xe=kt.get(N);gt.bindFramebuffer(O.READ_FRAMEBUFFER,L),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let xn=0;xn<wt;xn++)Jn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,de.__webglTexture,V,le+xn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,V),di?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.__webglTexture,vt,Ie+xn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xe.__webglTexture,vt),V!==0?O.blitFramebuffer(It,$t,It+Rt,$t+mt,Ct,ce,Ct+Rt,ce+mt,O.COLOR_BUFFER_BIT,O.NEAREST):di?O.copyTexSubImage3D(Pt,vt,Ct,ce,Ie+xn,It,$t,Rt,mt):O.copyTexSubImage2D(Pt,vt,Ct,ce,It,$t,Rt,mt);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else di?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Pt,vt,Ct,ce,Ie,Rt,mt,wt,ye,Ke,Me.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Pt,vt,Ct,ce,Ie,Rt,mt,wt,ye,Me.data):O.texSubImage3D(Pt,vt,Ct,ce,Ie,Rt,mt,wt,ye,Ke,Me):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,vt,Ct,ce,Rt,mt,ye,Ke,Me.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,vt,Ct,ce,Me.width,Me.height,ye,Me.data):O.texSubImage2D(O.TEXTURE_2D,vt,Ct,ce,Rt,mt,ye,Ke,Me);gt.pixelStorei(O.UNPACK_ROW_LENGTH,nn),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,ui),gt.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,qs),vt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Pt),gt.unbindTexture()},this.initRenderTarget=function(w){kt.get(w).__webglFramebuffer===void 0&&Wt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Wt.setTextureCube(w,0):w.isData3DTexture?Wt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Wt.setTexture2DArray(w,0):Wt.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){X=0,k=0,nt=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}function Ix(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ce;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Gc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);const p=Gc(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Gc(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ne(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const ee=3400,Dt=(s,t,e)=>s<t?t:s>e?e:s,Bt=(s,t,e)=>s+(t-s)*e,yi=(s,t,e)=>{const n=Dt((e-s)/(t-s),0,1);return n*n*(3-2*n)},ut=(s=0,t=1)=>s+Math.random()*(t-s),Dx=(s,t)=>Math.floor(ut(s,t+1)),Hn=s=>s[Math.floor(Math.random()*s.length)],Pe=(s,t,e,n)=>Math.hypot(s-e,t-n);function Er(s,t,e=0){let n=Math.imul(s|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Nx(s,t,e=0){const n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*(3-2*r),l=a*a*(3-2*a),c=Er(n,i,e),h=Er(n+1,i,e),u=Er(n,i+1,e),f=Er(n+1,i+1,e);return Bt(Bt(c,h,o),Bt(u,f,o),l)}function qr(s,t,e=4,n=0){let i=0,r=.5,a=1;for(let o=0;o<e;o++)i+=Nx(s*a,t*a,n+o*17)*r,a*=2.03,r*=.5;return i}const Ux=[{x:0,z:20,rx:720,rz:620,peak:84,seed:11,ridge:1},{x:30,z:-350,rx:430,rz:330,peak:44,seed:12,ridge:.5},{x:-880,z:140,rx:265,rz:215,peak:34,seed:21},{x:-60,z:-1080,rx:340,rz:285,peak:58,seed:31},{x:430,z:820,rx:195,rz:165,peak:17,seed:41},{x:590,z:760,rx:105,rz:90,peak:10,seed:42},{x:290,z:930,rx:85,rz:75,peak:8,seed:43},{x:790,z:210,rx:120,rz:95,peak:15,seed:51},{x:-440,z:-760,rx:85,rz:70,peak:9,seed:61}],Vc=[{id:"A",key:"airstrip",name:"AIRSTRIP",x:0,z:-430,r:62,start:"red",alt:22,type:"air"},{id:"B",key:"landing",name:"LANDING",x:-880,z:150,r:55,start:"blue",alt:12,type:"beach"},{id:"C",key:"harbor",name:"HARBOR",x:250,z:430,r:60,start:"neutral",alt:7,type:"port"},{id:"D",key:"outpost",name:"OUTPOST",x:450,z:70,r:56,start:"red",alt:26,type:"fort"},{id:"E",key:"reef",name:"REEF",x:430,z:820,r:58,start:"neutral",alt:6,type:"reef"},{id:"F",key:"carrier",name:"CARRIER",x:-1120,z:-220,r:70,start:"blue",alt:13,type:"carrier"}],Ox=[{x:0,z:-430,rx:245,rz:105,y:24,feather:.2},{x:250,z:400,rx:120,rz:95,y:7,feather:.25},{x:450,z:70,rx:105,rz:92,y:26,feather:.3},{x:-880,z:150,rx:115,rz:88,y:11,feather:.3},{x:430,z:820,rx:74,rz:60,y:5,feather:.35}];function Fx(s,t,e){const n=Math.abs(s-e.x)/e.rx,i=Math.abs(t-e.z)/e.rz,r=Math.max(n,i);return 1-yi(1-e.feather,1+e.feather,r)}const Hc=new Map;function we(s,t){const e=(s|0)+":"+(t|0),n=Hc.get(e);if(n!==void 0)return n;let i=-20;for(const r of Ux){let a=(s-r.x)/r.rx,o=(t-r.z)/r.rz,l=Math.sqrt(a*a+o*o);const c=Math.atan2(o,a);l+=.075*Math.sin(c*3+r.seed)+.05*Math.sin(c*7+r.seed*2);const h=Dt(1-l,0,1);h>0&&(i+=r.peak*Math.pow(h,1.35))}if(i>-8){const r=yi(-4,14,i),a=(qr(s*.0075,t*.0075,4,7)-.48)*22+(qr(s*.024,t*.024,3,3)-.5)*5;i+=a*r;const o=Math.exp(-Math.pow((s-40+Math.sin(t*.008)*120)/95,2))*yi(120,420,Math.abs(t))*0;i+=o}for(const r of Ox){const a=Fx(s,t,r);a>0&&(i=Bt(i,r.y,a))}return Hc.set(e,i),i}function zx(s,t,e=new C){const i=we(s-2.5,t),r=we(s+2.5,t),a=we(s,t-2.5),o=we(s,t+2.5);return e.set(i-r,2*2.5,a-o).normalize()}function kx(s,t,e,n){const i=new Lt,r=qr(e*.045,n*.045,2,5);return s<-2?i.setHex(3885636):s<1.4?i.setHex(12562051):s<2.6?i.setHex(14075802):s>58?i.setHex(6052427):s>42?i.setHex(5660482):i.setHex(5662783),s>3&&s<45&&t>.42&&i.setHex(7039574),s>20&&t>.55&&i.setHex(6118480),i.offsetHSL((r-.5)*.035,(r-.5)*.1,(r-.5)*.09),i}const Wc=new ue,Xc=new Tn,qc=new gn,Yc=new C,$c=new C;class Yt{constructor(){this.geos=[],this.c=new Lt}add(t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){let a=t.clone();if(qc.set(i[0],i[1],i[2]),Xc.setFromEuler(qc),Yc.set(n[0],n[1],n[2]),$c.set(r[0],r[1],r[2]),Wc.compose(Yc,Xc,$c),a.applyMatrix4(Wc),a.index){const c=a.toNonIndexed();a.dispose(),a=c}const o=a.attributes.position.count;this.c.set(e);const l=new Float32Array(o*3);for(let c=0;c<o;c++)l[c*3]=this.c.r,l[c*3+1]=this.c.g,l[c*3+2]=this.c.b;if(a.setAttribute("color",new Ne(l,3)),!a.attributes.uv){const c=new Float32Array(o*2);a.setAttribute("uv",new Ne(c,2))}return this.geos.push(a),this}box(t,e,n,i,r,a,o=[1,1,1]){return this.add(new Oe(t,e,n),i,r,a,o)}cyl(t,e,n,i,r,a,o){return this.add(new jr(t,e,n,i),r,a,o)}sphere(t,e,n,i=8,r=[1,1,1]){return this.add(new Fe(t,i,Math.max(4,i>>1)),e,n,[0,0,0],r)}cone(t,e,n,i,r,a){return this.add(new ta(t,e,n),i,r,a)}torus(t,e,n,i,r){return this.add(new ul(t,e,5,10),n,i,r)}merge(){if(!this.geos.length)return null;const t=Ix(this.geos,!1);return this.geos.forEach(e=>e.dispose()),this.geos=[],t.computeBoundingSphere(),t}mesh(t,e=!0,n=!0){const i=this.merge();if(!i)return null;const r=new se(i,t);return r.castShadow=e,r.receiveShadow=n,r}}function jt(s={}){return new Ye({vertexColors:!0,roughness:.72,metalness:.18,...s})}function Yr(s={}){return new Ye({color:1386547,roughness:.12,metalness:.85,transparent:!0,opacity:.62,...s})}function be(s,t,e,n=1,i=1,r=0,a=0){const o=new Oe(s,t,e,2,2,2),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c),u=l.getY(c),f=l.getZ(c);const d=(u+t/2)/t;if(h*=Bt(1,n,d),f*=Bt(1,i,d),f<0&&(h+=r*d),a>0){const p=Dt(1-Math.abs(h)/(s/2),0,1),x=Dt(1-Math.abs(f)/(e/2),0,1);u+=p*x*a}l.setXYZ(c,h,u,f)}return o.computeVertexNormals(),o}function Kc(s,t,e,n=1){const i=document.createElement("canvas");i.width=s,i.height=t;const r=i.getContext("2d");e(r,s,t);const a=new $n(i);return a.wrapS=a.wrapT=is,a.repeat.set(n,n),a.anisotropy=4,a}function Bx(s){const t=navigator.userAgent,e=/iPhone|iPad|iPod/i.test(t)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,n=/Android/i.test(t),i=window.matchMedia("(pointer: coarse)").matches,r="ontouchstart"in window||navigator.maxTouchPoints>0,a=n||e||i&&r||/Mobile|Tablet/i.test(t);let o="Unknown GPU";try{const u=s.getContext(),f=u.getExtension("WEBGL_debug_renderer_info");f&&(o=u.getParameter(f.UNMASKED_RENDERER_WEBGL)||o)}catch{}const l=/Mali-4|Mali-T|Adreno 3|Adreno 4|PowerVR|SwiftShader|llvmpipe|Software/i.test(o);let c=a?l?"low":"medium":l?"low":"high";navigator.hardwareConcurrency>=8&&!a&&!l&&(c="high"),navigator.hardwareConcurrency<=4&&a&&(c="low"),s.capabilities&&s.capabilities.maxTextureSize<=4096&&a&&(c="low");let h="DESKTOP / PC";return n?h="ANDROID MOBILE":e?h="APPLE MOBILE":a&&(h="MOBILE BROWSER"),{mobile:a,touch:r,isAndroid:n,isIOS:e,coarse:i,gpu:o,preset:c,platform:h,cores:navigator.hardwareConcurrency||4,ram:navigator.deviceMemory||"—",dpr:window.devicePixelRatio,ua:t}}function Ns(s){return s=Math.max(0,s|0),String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}const Ri=s=>s==="blue"?{base:4347234,base2:3490637,dark:2239280,accent:4956136,camo:3095874,metal:4869969}:{base:6833213,base2:5453103,dark:2892320,accent:15229263,camo:4272429,metal:4999751},Bo=1776666,cn=3817281,Yn=1452596;function ra(s,t,e,n,i,r,a=Bo){s.cyl(i,i,r,12,a,[t,e,n],[0,0,Math.PI/2]),s.cyl(i*.52,i*.52,r+.06,8,6974824,[t,e,n],[0,0,Math.PI/2]);for(let o=0;o<4;o++){const l=o*Math.PI/2;s.box(i*.5,.06,r+.04,2895146,[t,e+Math.sin(l)*i*.5,n+Math.cos(l)*i*.5])}}function Gx(){const s=document.createElement("canvas");s.width=32,s.height=64;const t=s.getContext("2d");t.fillStyle="#242522",t.fillRect(0,0,32,64),t.fillStyle="#3a3b36";for(let n=0;n<64;n+=16)t.fillRect(2,n,28,9);t.fillStyle="#151614";for(let n=8;n<64;n+=16)t.fillRect(5,n,5,3),t.fillRect(22,n,5,3);const e=new $n(s);return e.wrapS=e.wrapT=is,e.repeat.set(1,2),e}const Vx=Gx();function Hx(s){const t=Ri(s),e=new Xt,n=new Yt;n.add(be(3.3,.85,6.5,.96,.92,0),t.base,[0,1,0]),n.box(2.2,.42,5.2,t.dark,[0,.58,0]),n.add(be(3.05,.6,3.1,.82,.7,0,.06),t.base2,[0,1.55,-1.55],[-.13,0,0]),n.box(3.15,.55,2.4,t.base,[0,1.58,1.35]),n.box(2.7,.18,2.1,t.base2,[0,1.9,1.3]);for(let d=0;d<5;d++)n.box(2.2,.035,.08,t.dark,[0,2,.55+d*.32]);n.box(3.95,.16,6.6,t.base2,[0,1.42,0]),n.box(3.95,.5,.28,t.base2,[0,1.18,-3.2]);for(const d of[-1,1])n.box(.12,.55,4.6,t.base2,[d*1.85,1.15,.4]),n.box(.2,.9,1.5,t.dark,[d*1.62,1.85,1.95]),n.box(.5,.25,.8,t.camo,[d*1.6,2.15,1.2]);for(const d of[-1,1]){n.box(.68,.92,6.8,t.dark,[d*1.65,.7,0]);for(let p=0;p<6;p++)ra(n,d*1.65,.62,-2.4+p*.96,.38,.78);n.cyl(.42,.42,.5,10,t.dark,[d*1.65,1.15,-2.9],[0,0,Math.PI/2]),n.cyl(.42,.42,.5,10,t.dark,[d*1.65,1.15,2.9],[0,0,Math.PI/2])}for(const d of[-1,1])n.box(.28,.18,.1,16774354,[d*.95,1.28,-3.24]),n.box(.2,.2,.3,t.dark,[d*1.1,1.02,-3.28]),n.box(.1,.5,.1,t.metal,[d*1.35,1.15,3.3]);n.box(.16,.9,.16,2435625,[.9,2.4,2.2]);const i=n.mesh(jt());e.add(i);const r=[];for(const d of[-1,1]){const p=new se(new Oe(.62,.78,6.55),new Ye({map:Vx,color:10132114,roughness:.95,metalness:.05}));p.position.set(d*1.65,.55,0),p.castShadow=!0,e.add(p),r.push(p)}const a=new Xt;a.position.set(0,1.92,.1);const o=new Yt;o.add(be(2.55,.72,2.9,.78,.74,.05,.05),t.base,[0,.42,0]),o.box(2.3,.45,1.6,t.base2,[0,.28,-1.42]),o.box(2,.3,.9,t.base,[0,.3,1.5]),o.box(1.9,.28,.55,t.base2,[0,.45,1.85]),o.add(be(2.2,.5,1,.75,.25,0),t.base2,[0,.4,-1.8],[.08,0,0]),o.cyl(.5,.55,.28,10,t.base2,[-.45,.88,.35]),o.cyl(.46,.46,.08,10,t.dark,[-.45,1.03,.35]),o.box(.5,.06,.3,t.dark,[-.45,1.09,.35]),o.cyl(.34,.34,.06,8,t.dark,[.55,.79,.2]),o.box(.07,.07,.95,cn,[-.45,1.2,-.3]),o.box(.16,.16,.3,t.dark,[-.45,1.22,.1]),o.cyl(.05,.05,.5,6,cn,[-.45,1.26,-.9],[Math.PI/2,0,0]);for(const d of[-1,1])for(let p=0;p<3;p++)o.cyl(.075,.075,.34,6,t.dark,[d*.9,.62,-.9-p*.16],[.6,0,0]);o.box(.035,1.1,.035,2040866,[.95,1.15,.9]),o.box(.035,.8,.035,2040866,[-.9,1.1,1]),o.box(1.25,.1,.06,t.accent,[0,.68,-1.85]),o.box(.55,.38,.05,t.dark,[.62,.34,1.76]),o.box(.35,.08,.06,14276292,[.62,.42,1.79]),o.box(.35,.08,.06,14276292,[.62,.3,1.79]);const l=o.mesh(jt());a.add(l);const c=new Xt;c.position.set(0,.42,-1.9);const h=new Yt;h.cyl(.105,.13,3.7,10,t.metal,[0,0,-1.8],[Math.PI/2,0,0]),h.cyl(.16,.16,.55,10,t.dark,[0,0,-3.55],[Math.PI/2,0,0]),h.box(.22,.22,.5,t.base2,[0,0,-.4]),h.box(.12,.12,.4,1975074,[0,.16,-2.3]);const u=h.mesh(jt());c.add(u),a.add(c),e.add(a);const f=new eu(16756832,0,30,2);return f.position.set(0,2.3,-5.2),e.add(f),e.userData.dims={w:3.9,h:2.9,l:7.2},{group:e,turret:a,barrel:c,tracks:r,muzzle:f,name:"M1A3 ABRAMS",type:"tank",role:"MBT",hp:900,speed:13,reverse:6,accel:5,seats:2,markerY:3.4,camOffset:[0,3.4,10],cockpit:[0,2.62,.5],exit:[0,1.2,3.8],weapon:{name:"120MM SMOOTHBORE",dmg:260,splash:8,cooldown:3.2,ammo:20,cal:"cannon"}}}function Wx(s){const t=Ri(s),e=new Xt,n=new Yt;n.add(be(2.6,1.35,6.2,.9,.82,0,.05),t.base,[0,1.5,0]),n.add(be(2.4,.5,1.7,.85,.5,0),t.base2,[0,2.1,-2.35],[-.1,0,0]),n.box(2.65,.5,4.4,t.base2,[0,.9,0]),n.box(2.5,.16,5.9,t.dark,[0,2.18,0]),n.box(1.55,.42,.05,Yn,[0,1.85,-3],[-.13,0,0]);for(const o of[-1,1])n.box(.05,.36,1.2,Yn,[o*1.3,1.8,-1.75]),n.box(.06,.5,2.2,Yn,[o*1.32,1.62,.7]),n.box(.4,.3,.1,16773312,[o*.8,1.45,-3.12]),n.box(.07,.05,1.4,t.metal,[o*1.32,1.98,.7]),n.box(.4,.1,.7,t.camo,[o*1.05,2.3,1.6]);n.box(1.7,1.15,.12,t.base2,[0,1.5,3.15]),n.box(.05,1,.05,t.dark,[0,1.5,3.22]),n.box(2.1,.12,1.3,t.dark,[0,.55,3.55],[.35,0,0]),n.cyl(.38,.38,.06,8,t.dark,[0,2.3,-1.3]),n.cyl(.32,.32,.06,8,t.dark,[.7,2.3,.5]),n.box(.06,.5,.06,2106661,[-.8,2.7,-.8]);for(const o of[-1,1])for(let l=0;l<3;l++)ra(n,o*1.32,.62,-1.9+l*1.9,.58,.4);n.box(.12,.6,3.9,t.camo,[1.33,1.2,.2]),n.box(.12,.6,3.9,t.camo,[-1.33,1.2,.2]);const i=n.mesh(jt());e.add(i);const r=new Xt;r.position.set(0,2.3,-.8);const a=new Yt;return a.cyl(.42,.46,.24,8,t.base2,[0,.05,0]),a.box(.42,.34,.55,t.dark,[0,.3,-.1]),a.cyl(.055,.07,1.35,7,cn,[0,.3,-1],[Math.PI/2,0,0]),a.box(.15,.12,.4,t.dark,[0,.3,.2]),a.sphere(.06,7128575,[.12,.38,-.55],5),r.add(a.mesh(jt())),e.add(r),e.userData.dims={w:2.9,h:2.6,l:6.7},{group:e,turret:r,name:"M1126 STRYKER",type:"apc",role:"APC",hp:460,speed:19,reverse:9,accel:8,seats:8,markerY:3.2,camOffset:[0,3,9],cockpit:[0,2.35,-1.6],exit:[0,1.2,3.8],wheels:[],weapon:{name:"M2 .50 CAL",dmg:26,splash:0,cooldown:.11,ammo:400,cal:"mg"}}}function Xx(s){const t=Ri(s),e=new Xt,n=new Yt;n.box(1.05,.35,5.6,t.dark,[0,.62,0]),n.box(2.35,1.25,2.1,t.base,[0,1.5,-1.85]),n.add(be(2.2,.35,.8,.9,.7,0),t.base2,[0,2.16,-2.55],[-.1,0,0]),n.box(1.95,.52,.05,Yn,[0,1.92,-2.92],[-.1,0,0]);for(const r of[-1,1])n.box(.05,.48,.95,Yn,[r*1.18,1.85,-1.9]),n.box(.18,.22,.1,16773312,[r*.78,1.2,-2.93]),n.box(.08,.9,.08,cn,[r*1.18,1.35,-2.55]),n.box(.26,.14,.1,t.dark,[r*1.18,1.85,-2.55]),n.box(.5,.5,.5,t.camo,[r*1.22,.98,-1.2]);n.box(2.05,.12,2,t.dark,[0,2.12,-1.75]),n.box(2.4,.5,3.7,t.base2,[0,1.22,1.35]),n.box(2.3,.12,3.6,t.dark,[0,.95,1.35]),n.add(be(2.35,1.35,3.55,.92,.92,0),5068102,[0,2,1.35]);for(let r=0;r<4;r++)n.box(2.38,.04,.06,3751983,[0,1.5+r*.25,1.35]);for(const r of[-1,1])n.box(.1,.9,.1,t.metal,[r*1.13,1.45,-.2]),n.box(.1,.9,.1,t.metal,[r*1.13,1.45,2.9]),n.box(.06,1.2,.06,2435624,[r*1.16,2.7,2.9]);n.box(2.42,.08,.1,t.accent,[0,1.45,1.35]),n.box(.5,.3,.06,14210501,[.7,1.3,2.98]);for(const r of[-1,1])for(let a=0;a<3;a++)ra(n,r*1.12,.6,-2.2+a*1.85,.6,.38);n.cyl(.36,.36,.8,8,t.dark,[0,1.05,3.1]);const i=n.mesh(jt());return e.add(i),e.userData.dims={w:2.6,h:3,l:6.3},{group:e,turret:null,name:"M1083 MTV",type:"truck",role:"TRANSPORT",hp:260,speed:23,reverse:10,accel:9,seats:8,markerY:3.4,camOffset:[0,3.4,10],cockpit:[0,2,-1.8],exit:[1.8,1.2,0],weapon:{name:"M240B LMG",dmg:18,splash:0,cooldown:.1,ammo:300,cal:"mg"}}}function qx(s){const t=Ri(s),e=new Xt,n=new Yt;n.box(2,.35,3.4,t.base,[0,.88,0]),n.add(be(1.9,.35,1.2,.85,.9,0),t.base2,[0,1.15,-1.3]),n.box(1.4,.55,1.2,t.dark,[0,1.3,.2]),n.box(1.25,.5,.05,Yn,[0,1.42,-1.75],[-.18,0,0]),n.box(.55,.1,.55,t.dark,[0,1.05,-.1]);for(const a of[-1,1])n.box(.1,.5,.1,t.metal,[a*.9,1.35,-.6]),n.box(.08,1.2,.08,cn,[a*.92,1.9,-.05]),n.box(.4,.15,.1,16773312,[a*.72,1,-1.9]);n.box(1.5,.08,.1,t.accent,[0,.98,1.65]);const i=new Xt;i.position.set(-.2,1.4,.55);const r=new Yt;r.cyl(.08,.09,.05,6,t.dark,[0,0,0]),r.cyl(.04,.05,1.15,6,cn,[0,.12,-.55],[Math.PI/2,0,0]),r.box(.16,.14,.3,t.dark,[0,.12,-.05]),i.add(r.mesh(jt())),e.add(i);for(const a of[-1,1])for(const o of[-1.25,1.25])ra(n,a*1.02,.62,o,.5,.36);return e.add(n.mesh(jt())),e.userData.dims={w:2.4,h:2.1,l:4.4},{group:e,turret:i,name:"M-GATOR RECON",type:"buggy",role:"RECON",hp:170,speed:26,reverse:12,accel:12,seats:3,markerY:2.5,camOffset:[0,2.6,7],cockpit:[0,1.7,-.4],exit:[1.4,.8,0],weapon:{name:"M2 .50 CAL",dmg:24,splash:0,cooldown:.12,ammo:250,cal:"mg"}}}function $r(s,t="fighter"){const e=Ri(s),n=new Xt,i=new Yt,r=t==="attack";i.add(be(1.55,1.25,7.4,.7,.68,0,.12),e.base,[0,0,.4]),i.add(be(1.2,.9,3,.5,.35,0),e.base2,[0,-.02,-4.4]),i.add(be(.75,.55,1.6,.3,.2,0),e.base2,[0,-.02,-6]),i.cone(.28,1.1,8,e.dark,[0,-.02,-7.2],[-Math.PI/2,0,0]);const a=new se(new Fe(.62,12,8,0,Math.PI*2,0,Math.PI/2),Yr({color:2835280,opacity:.55}));a.scale.set(.8,.85,1.9),a.position.set(0,.62,-2.1),n.add(a),i.box(.95,.12,1.2,e.dark,[0,.52,-1.2]),i.sphere(.18,11108960,[0,.45,-2.3],6,[1,1.1,1]),i.sphere(.21,3159600,[0,.52,-2.28],6,[1,.9,1.05]);const o=new Yh;o.moveTo(0,2.6),o.lineTo(r?5.6:4.9,.4),o.lineTo(r?5.6:4.9,-.6),o.lineTo(0,-1.9),o.closePath();const l=new ll(o,{depth:.16,bevelEnabled:!1});l.rotateX(-Math.PI/2),l.translate(0,.05,0);const c=l,h=l.clone();h.scale(-1,1,1),i.add(c,e.base,[0,0,.8]),i.add(h,e.base,[0,0,.8]),i.box(4,.02,.12,e.accent,[2.4,.09,-.45],[0,-.18,0]),i.box(4,.02,.12,e.accent,[-2.4,.09,-.45],[0,.18,0]),i.box(.8,.16,2.4,e.base2,[.65,.1,-2],[0,0,.1]),i.box(.8,.16,2.4,e.base2,[-.65,.1,-2],[0,0,-.1]);for(const x of[-1,1])i.add(be(.12,1.5,1.7,.3,.4,0),e.base2,[x*.62,.9,2.4],[-.25,0,x*.35]),i.add(be(.1,.55,1.35,.6,.5,0),e.base2,[x*1.5,.1,2.9],[0,0,x*.1]);i.box(1.3,.1,1.6,e.base2,[0,.68,2.2]);for(const x of[-1,1])i.add(be(.55,.65,2.2,.8,.7,0),e.base2,[x*.9,-.1,-1]),i.box(.5,.45,.15,1119766,[x*.9,-.1,-2.1]);for(const x of[-1,1])i.cyl(.42,.48,1.1,10,e.metal,[x*.48,-.05,4.4],[Math.PI/2,0,0]),i.cyl(.34,.34,.2,10,1185044,[x*.48,-.05,4.98],[Math.PI/2,0,0]);for(const x of[-1,1])for(let g=0;g<2;g++){const m=.2+g*1.2;i.box(.12,.25,1,e.dark,[x*2.3,-.18,m]),i.cyl(.11,.11,1.9,7,14211279,[x*2.3,-.34,m-.2],[Math.PI/2,0,0]),i.cone(.11,.4,7,11814202,[x*2.3,-.34,m-1.35],[-Math.PI/2,0,0]),i.box(.4,.04,.4,10132882,[x*2.3,-.34,m+.4])}if(r)for(const x of[-1,1])i.cyl(.24,.24,2.2,8,e.base2,[x*1.5,-.4,.2],[Math.PI/2,0,0]);const u=new se(new Fe(.09,6,4),new en({color:16724770}));u.position.set(-4.85,.12,.2),n.add(u);const f=new se(new Fe(.09,6,4),new en({color:3407718}));f.position.set(4.85,.12,.2),n.add(f);const d=new Xt,p=new Yt;p.box(.09,.75,.09,cn,[0,-.75,-4.2]),p.cyl(.26,.26,.18,8,Bo,[0,-1.15,-4.2],[0,0,Math.PI/2]);for(const x of[-1,1])p.box(.08,.65,.08,cn,[x*.8,-.7,1.2]),p.cyl(.3,.3,.2,8,Bo,[x*.8,-1.05,1.2],[0,0,Math.PI/2]);return d.add(p.mesh(jt())),n.add(d),i.box(1.15,.08,.35,14276812,[0,.3,1.25]),i.box(.55,.22,.05,e.dark,[0,-.35,-1]),n.add(i.mesh(jt())),n.userData.dims={w:r?11.4:10,h:2.6,l:15},{group:n,gear:d,canopy:a,navL:u,navR:f,name:r?"A-9 WARDEN":"F/A-27 VECTOR",type:"jet",role:r?"ATTACK":"FIGHTER",hp:320,speed:95,maxSpeed:r?82:115,stall:34,accel:16,seats:1,markerY:3,camOffset:[0,5,15],cockpit:[0,.75,-2.15],exit:[0,1.3,0],weapon:{name:"20MM CANNON",dmg:32,splash:1.4,cooldown:.085,ammo:500,cal:"cannon"}}}function pu(s,t="transport"){const e=Ri(s),n=new Xt,i=new Yt;i.add(be(2.15,1.7,4.1,.82,.72,0,.08),e.base,[0,.35,-.4]),i.add(be(1.85,.8,1.9,.7,.4,0),e.base2,[0,.55,-2.5],[-.12,0,0]),i.sphere(.85,e.base2,[0,.5,-2.55],10,[.95,.8,.8]);const r=new se(new Fe(.92,12,8,0,Math.PI*2,0,Math.PI/2.2),Yr({opacity:.5}));r.scale.set(1.02,1,1.15),r.position.set(0,.58,-2.7),n.add(r),i.box(1.75,.1,.8,e.dark,[0,1.18,-1.8]),i.cyl(.22,.34,4.8,8,e.base,[0,.55,3.9],[Math.PI/2,0,0]),i.add(be(.28,1.45,.9,.5,.8,0),e.base2,[0,.95,6.3],[-.2,0,0]),i.box(1.5,.12,.7,e.base2,[0,.45,6.2]),i.cyl(.05,.05,1.2,6,1842974,[0,2.05,6.4],[Math.PI/2,0,0]);for(const d of[-1,1])i.box(.1,.1,3.7,cn,[d*.95,-1,-.2]),i.box(.09,.55,.09,cn,[d*.72,-.72,-1.3]),i.box(.09,.55,.09,cn,[d*.72,-.72,.9]),i.box(.14,.14,1,e.dark,[d*.95,-.98,-.9]);i.box(1.5,.62,2.1,e.base2,[0,1.35,.6]),i.cyl(.24,.28,.9,8,e.dark,[-.5,1.6,1.5],[Math.PI/2,0,0]),i.cyl(.24,.28,.9,8,e.dark,[.5,1.6,1.5],[Math.PI/2,0,0]);for(const d of[-1,1])i.box(.05,.8,1.5,2503482,[d*1.06,.55,.1]),i.box(.06,.75,1.1,Yr({opacity:.5}).name||1714739,[d*1.08,.62,-1.2]),i.box(.12,.8,1.1,e.metal,[d*1.08,.18,-1.9]);for(const d of[-1,1]){i.box(.12,.18,1,e.dark,[d*1.15,-.1,.2]),i.cyl(.22,.22,1.2,8,e.dark,[d*1.35,-.3,.2],[Math.PI/2,0,0]);for(let p=0;p<4;p++)i.cyl(.045,.045,.15,5,1842202,[d*1.35+Math.cos(p)*.1,-.3+Math.sin(p)*.1,-.42],[Math.PI/2,0,0])}const a=new Xt;a.position.set(0,1.9,.4);const o=new Yt;o.cyl(.16,.2,.35,8,e.dark,[0,0,0]);for(let d=0;d<4;d++){const p=d*Math.PI/2;o.box(.16,.045,6.4,2501161,[Math.sin(p)*3.2,0,Math.cos(p)*3.2],[0,p,0]),o.box(.2,.06,.5,e.accent,[Math.sin(p)*5.7,.02,Math.cos(p)*5.7],[0,p,0])}a.add(o.mesh(jt())),n.add(a);const l=new Xt;l.position.set(.22,.95,6.55);const c=new Yt;for(let d=0;d<3;d++)c.box(.05,1.5,.16,2435368,[0,0,0],[d*Math.PI/3,0,0]);l.add(c.mesh(jt())),n.add(l);const h=new se(new Fe(.09,6,4),new en({color:16724770}));h.position.set(1.1,.25,-1),n.add(h);const u=new se(new Fe(.09,6,4),new en({color:3407718}));u.position.set(-1.1,.25,-1),n.add(u);const f=new se(new Fe(.07,6,4),new en({color:16733491}));return f.position.set(0,1.72,1),n.add(f),n.add(i.mesh(jt())),n.userData.dims={w:3,h:3.4,l:12},{group:n,rotor:a,tailRotor:l,glass:r,beacon:f,name:"UH-60 BLACKHAWK",type:"heli",role:"TRANSPORT",hp:380,speed:48,accel:9,seats:6,markerY:3.8,camOffset:[0,4.2,15],cockpit:[0,1,-2.4],exit:[2,1,0],weapon:{name:"M134 MINIGUN",dmg:20,splash:0,cooldown:.07,ammo:600,cal:"mg"}}}function mu(s,t="patrol"){const e=Ri(s),n=new Xt,i=new Yt,r=t==="landing";if(r){i.add(be(3.1,1.3,8.8,.95,.95,0),e.base,[0,.4,0]),i.box(3.2,.8,3.4,e.base2,[0,1.1,2.2]),i.box(2.4,1.2,1.6,e.base,[0,1.8,3.4]),i.box(2.1,.45,.05,Yn,[0,1.95,4.2]),i.box(2.8,.12,2,e.dark,[0,1.55,-.8]),i.box(3,.08,.1,e.accent,[0,1,-4.2]);for(const a of[-1,1])i.box(.1,.5,3.2,e.metal,[a*1.6,1.05,1])}else{i.add(be(2.6,.9,8.2,.78,.5,0),e.base,[0,.45,.6]),i.add(be(1.8,.8,3,.7,.55,0),e.base2,[0,.78,-3.3]),i.box(2.2,.5,2.8,e.base,[0,1.2,.3]),i.box(1.65,.68,1.55,e.base2,[0,1.72,.2]),i.box(1.35,.42,.06,Yn,[0,1.85,-.58],[-.1,0,0]);for(const l of[-1,1])i.box(.06,.4,.9,Yn,[l*.85,1.8,.25]);i.box(1.9,.1,1.9,e.base2,[0,2.12,.3]),i.cyl(.05,.05,2.2,5,cn,[.5,2.7,.4]),i.cyl(.14,.14,.16,8,e.dark,[.5,3.6,.4]),i.box(2.4,.12,.3,e.accent,[0,.75,3.5]),i.box(.9,.55,.9,e.dark,[0,1.02,3.3]),i.box(.25,.5,.6,2239020,[0,1.45,3.3]);for(const l of[-1,1])i.box(.12,1,.12,cn,[l*1.05,1.15,3]);i.cyl(.38,.42,.28,8,e.base2,[0,1.35,-1.9]),i.cyl(.05,.06,1.5,6,cn,[0,1.5,-2.7],[Math.PI/2,0,0]),i.box(.18,.18,.3,e.dark,[0,1.45,-2.05]);for(let l=0;l<5;l++)i.box(1.2,.04,.6,15000018,[0,.95+l*.01,-1-l*.15]);i.box(2.3,.05,.8,2767418,[0,1.05,-2.25]);const a=new se(new Fe(.07,6,4),new en({color:16724770}));a.position.set(1.2,1.1,-.4),n.add(a);const o=new se(new Fe(.07,6,4),new en({color:3407718}));o.position.set(-1.2,1.1,-.4),n.add(o)}return n.add(i.mesh(jt())),n.userData.dims={w:r?3.4:2.8,h:2.6,l:r?9.2:8.8},{group:n,name:r?"LCU-9 LANDING CRAFT":"CB-90 PATROL BOAT",type:"boat",role:r?"LANDING":"NAVAL",hp:r?520:300,speed:r?15:28,accel:4,seats:r?10:4,markerY:3,camOffset:[0,4.5,13],cockpit:[0,2.2,.5],exit:[0,1.3,1.5],weapon:{name:"12.7MM NAVAL MG",dmg:24,splash:0,cooldown:.11,ammo:400,cal:"mg"}}}function Yx(s){s.traverse(t=>{t.isMesh&&t.material&&t.material.color&&!t.material.transparent&&(t.material=t.material.clone(),t.material.color.multiplyScalar(.22),t.material.roughness=.95,t.material.metalness=.05)})}function $x(){const s=new Yt;s.cyl(.15,.26,6.6,7,6967863,[0,3.3,0]);for(let n=0;n<5;n++)s.cyl(.24-n*.03,.27-n*.03,.42,7,6113586,[0,.4+n*1.25,0]);const t=s.merge(),e=new Yt;for(let n=0;n<8;n++){const i=n*Math.PI/4,r=2.8+n%3*.4;e.box(.5,.06,r,n%2?4156210:5012027,[Math.sin(i)*r*.42,-.18-n%2*.18,Math.cos(i)*r*.42],[.28*Math.cos(i),i,-.28*Math.sin(i)]),e.box(.18,.04,r*.7,5999167,[Math.sin(i)*r*.3,.1,Math.cos(i)*r*.3],[.5*Math.cos(i),i,-.5*Math.sin(i)])}for(let n=0;n<3;n++)e.sphere(.16,9071410,[Math.sin(n*2)*.25,-.2,Math.cos(n*2)*.25],5);return{trunk:t,leaves:e.merge()}}function Kx(){const s=new rl(1,0),t=s.attributes.position;for(let e=0;e<t.count;e++){const n=.72+Math.random()*.6;t.setXYZ(e,t.getX(e)*n,t.getY(e)*n*.7,t.getZ(e)*n)}return s.computeVertexNormals(),s}function Ba(s){const t=new Yt,e=[9067068,4152680,7040850,9202495],n=e[Math.floor(Math.random()*e.length)];t.box(2.4,2.5,6,n,[0,1.25,0]);for(let i=0;i<12;i++)t.box(.06,2.3,.08,3092266,[-1.18,1.25,-2.7+i*.48]);return t.box(2.42,.12,6.02,3815987,[0,2.46,0]),t.box(.5,.4,.08,14341826,[0,1.4,-3.02]),t.mesh(jt())}const it={concrete:10197644,concrete2:8355700,darkCon:6250843,metal:5858154,metal2:4344657,green:4938313,green2:3753530,sand:10325606,rust:8014646,white:14144708,red:11946555,yellow:12032837,black:2106146,wood:7164725};function Mi(s,t,e,n,i=[0,0,0]){const r=new se(new Oe(s,t,e),Yr({opacity:.55}));return r.position.set(n[0],n[1],n[2]),r.rotation.set(i[0],i[1],i[2]),r.castShadow=!1,r.receiveShadow=!0,r}function Ga(s,t,e,n=0,i="blue"){const r=new Xt;r.position.set(t,0,e),r.rotation.y=n;const a=24,o=30,l=8,c=new Yt;c.box(a+3,.35,o+3,it.concrete2,[0,.18,0]),c.box(a,.22,o,it.darkCon,[0,.36,0]),c.box(.7,l,o,it.green2,[-a/2,l/2,0]),c.box(.7,l,o,it.green2,[a/2,l/2,0]),c.box(a,l,.7,it.green,[0,l/2,-o/2]),c.box(a,l,.7,it.green,[0,l/2,o/2]);const h=a/2+.5;for(let f=0;f<9;f++){const d=-Math.PI/2+f/9*Math.PI,p=-Math.PI/2+(f+1)/9*Math.PI,x=(d+p)/2,g=h*(p-d)*1.05;c.box(g,.34,o+1.6,f%2?4674122:5200464,[Math.sin(x)*h,l+Math.cos(x)*h,0],[0,0,-x])}for(const f of[-o/2+2,0,o/2-2])for(let d=0;d<8;d++){const p=-Math.PI/2+d/8*Math.PI;c.box(.25,1,.35,it.metal2,[Math.sin(p)*h,l+Math.cos(p)*h,f],[0,0,-p])}c.box(a+1,.6,.8,it.metal2,[0,l+.2,o/2]),c.box(.8,l,.8,it.yellow,[-a/2+1,l/2,o/2+.1]),c.box(.8,l,.8,it.yellow,[a/2-1,l/2,o/2+.1]),c.box(a-3,l-1,.1,1382936,[0,l/2,o/2-.2]),c.box(2.2,l-1.4,.2,2304549,[a/2-6,(l-1.4)/2+.3,o/2+.2]);for(let f=0;f<8;f++)c.box(1.1,.35,.12,f%2?it.black:it.yellow,[-a/2+2+f*2.2,l+.2,o/2+.35]);c.box(3,.15,8,15786928,[0,l-.6,-2]);const u=c.mesh(jt());return r.add(u),r.add(Mi(6,1.6,.2,[-a/2+6.5,l-1.4,o/2-.3])),s.addBuilding(r,{x:t,z:e,rot:n,hw:a/2+1,hd:o/2+1,hp:850,radius:20,name:"AIRCRAFT HANGAR"}),r}function Zx(s,t,e,n=0){const i=new Xt;i.position.set(t,0,e),i.rotation.y=n;const r=new Yt;r.box(9,.5,9,it.concrete2,[0,.25,0]),r.box(7,12,7,it.concrete,[0,6.2,0]),r.box(7.4,.4,7.4,it.concrete2,[0,12.3,0]),r.box(5.5,4,5.5,it.concrete,[0,14.4,0]),r.box(9.5,4,9.5,it.metal2,[0,18.5,0]),r.box(9.9,.4,9.9,it.concrete2,[0,20.6,0]);for(const l of[-1,1])r.box(.12,1,9.5,it.metal,[l*4.8,21.1,0]),r.box(9.5,1,.12,it.metal,[0,21.1,l*4.8]);r.cyl(.22,.3,13,6,it.metal,[0,27,0]),r.cyl(.1,.12,8,5,it.metal2,[0,36,0]),r.box(3.2,.25,.25,it.metal,[0,33,0]),r.box(.15,.15,3.2,it.metal,[0,30.5,0]),r.box(2.4,1.4,2.4,it.metal2,[0,22.2,-2.2]),r.box(.55,.4,2.4,it.metal,[0,23.4,-2.2]);for(let l=0;l<12;l++)r.box(2.6,.18,1.1,it.metal,[3.9,.8+l*.9,3.2-l*.12]);const a=r.mesh(jt());i.add(a);for(const[l,c,h]of[[1,0,0],[-1,0,0],[0,1,Math.PI/2],[0,-1,Math.PI/2]]){const u=Mi(9,2.4,.25,[l*4.5,18.6,c*4.5],[0,h,0]);i.add(u)}const o=new se(new Fe(1.6,14,7,0,Math.PI*2,0,Math.PI/2.7),new Ye({color:13224120,side:an,roughness:.6}));return o.rotation.x=-1.1,o.position.set(2.4,21.8,0),i.add(o),s.addBuilding(i,{x:t,z:e,rot:n,hw:5,hd:5,hp:700,radius:12,name:"CONTROL TOWER"}),i}function Zc(s,t,e,n=0,i=1){const r=new Xt;r.position.set(t,0,e),r.rotation.y=n,r.scale.setScalar(i);const a=new Yt,o=22,l=14,c=7;a.box(o+2,.5,l+2,it.concrete2,[0,.25,0]),a.box(o,c,l,6975076,[0,c/2,0]),a.box(o+1,.4,l*.62,it.metal2,[0,c+1.45,-l*.25],[.28,0,0]),a.box(o+1,.4,l*.62,it.metal2,[0,c+1.45,l*.25],[-.28,0,0]),a.box(o+1.2,.2,.5,it.metal,[0,c+2.8,0]);for(let u=0;u<10;u++)a.box(.2,c-.5,.15,5922645,[-o/2+1+u*2.2,c/2,l/2+.05]);for(let u=0;u<2;u++){a.box(4.4,4.4,.18,4080965,[-5.5+u*11,2.4,l/2+.1]);for(let f=0;f<7;f++)a.box(4.2,.1,.22,5857376,[-5.5+u*11,.7+f*.55,l/2+.2]);a.box(4.8,.5,.3,it.yellow,[-5.5+u*11,4.9,l/2+.12])}a.box(o-2,.8,.2,it.metal2,[0,5.8,l/2+.1]);for(let u=0;u<4;u++)a.box(1.2,.7,.1,2896693,[-6+u*4,6.2,l/2+.2]);a.box(2.8,3.1,.2,4015172,[o/2-4,1.8,l/2+.15]),a.cyl(.3,.3,5,6,it.metal,[o/2+.2,4,-3]),a.box(1.4,1.2,1,it.concrete,[-o/2+3,c-.5,2]),a.box(5.2,1.4,.12,3029562,[0,c+.2,l/2+.1]),a.box(4.6,.12,.14,it.white,[0,c+.5,l/2+.18]),a.box(3.4,.12,.14,it.white,[0,c+.2,l/2+.18]);const h=a.mesh(jt());return r.add(h),r.add(Mi(3,1.1,.2,[-o/2-.05,4.2,0],[0,Math.PI/2,0])),s.addBuilding(r,{x:t,z:e,rot:n,hw:(o/2+1)*i,hd:(l/2+1)*i,hp:600,radius:18,name:"HARBOR WAREHOUSE"}),r}function Tr(s,t,e,n=0){const i=new Xt;i.position.set(t,0,e),i.rotation.y=n;const r=new Yt,a=17,o=9,l=4.4;r.box(a+2,.45,o+2,it.concrete2,[0,.22,0]),r.box(a,l,o,8026216,[0,l/2,0]),r.box(a+1,.4,o*.65,5986896,[0,l+1.1,-1.9],[.32,0,0]),r.box(a+1,.4,o*.65,5986896,[0,l+1.1,1.9],[-.32,0,0]),r.box(a,.2,o,4144694,[0,l+.05,0]);for(let h=0;h<5;h++)r.box(1.5,1.2,.18,2306612,[-6+h*3,2.4,o/2+.05]),r.box(1.7,.12,.3,it.white,[-6+h*3,1.7,o/2+.12]),r.box(.12,1.35,.25,2896693,[-6+h*3,2.4,o/2+.13]);r.box(1.5,3,.18,3817534,[0,1.5,o/2+.07]),r.box(2,.2,.8,it.concrete,[0,.3,o/2+.5]),r.box(1.2,.7,.7,9079676,[a/2-2,l+.8,0]),r.cyl(.16,.16,4,5,it.metal,[a/2-.6,l+1.6,-3]),r.box(2.2,.5,.7,4869959,[-a/2+2,l+.8,1.5]),r.box(2.2,.16,.6,it.concrete2,[0,.1,o/2+.8]);const c=r.mesh(jt());return i.add(c),s.addBuilding(i,{x:t,z:e,rot:n,hw:a/2+1,hd:o/2+1,hp:450,radius:13,name:"BARRACKS"}),i}function xi(s,t,e,n=0,i=1){const r=new Xt;r.position.set(t,0,e),r.rotation.y=n,r.scale.setScalar(i);const a=new Yt;a.box(4.8,.12,7.8,it.darkCon,[0,.06,0]),a.box(4.2,1.2,7.2,7039569,[0,.6,0]),a.box(4.8,.18,4.1,5593669,[0,2,-1.9],[0,0,0]),a.box(4.8,.18,4.1,5593669,[0,2,1.9],[0,0,0]),a.box(4.9,.14,4.5,6975572,[0,2.55,-1.75],[.55,0,0]),a.box(4.9,.14,4.5,6975572,[0,2.55,1.75],[-.55,0,0]),a.box(4.9,.14,.16,4869948,[0,3.55,0]),a.box(1.4,1.9,.15,2830119,[0,1.05,3.58]),a.box(2.2,.13,.15,it.white,[0,1.65,3.66]),a.box(.12,.55,.15,it.red,[-.35,1.75,3.67]),a.box(.45,.13,.15,it.red,[-.35,1.75,3.67]),a.box(.35,.55,.2,it.metal,[2.1,1.4,3.4]);const o=a.mesh(jt());return r.add(o),s.addBuilding(r,{x:t,z:e,rot:n,hw:2.6*i,hd:4.1*i,hp:120,radius:7,name:"FIELD TENT"}),r}function vi(s,t,e,n=0){const i=new Xt;i.position.set(t,0,e),i.rotation.y=n;const r=new Yt;r.box(5,.4,5,it.concrete2,[0,.2,0]);for(const o of[-1,1])for(const l of[-1,1])r.box(.32,8,.32,it.wood,[o*1.7,4,l*1.7]),r.box(.12,.12,4.2,it.wood,[o*1.7,5.2,0],[0,0,.5]);r.box(4.2,.3,4.2,it.wood,[0,8,0]),r.box(4,.14,4,it.metal2,[0,8.2,0]),r.box(3.5,2.5,3.5,6053967,[0,9.6,0]),r.box(4,.25,4,4146236,[0,10.95,0]),r.box(4.2,.12,4.2,5001543,[0,11.4,0],[.12,0,0]),r.box(.2,.5,3.6,it.sand,[0,8.5,1.7]),r.box(3.6,.5,.2,it.sand,[1.7,8.5,0]),r.box(.15,8,.15,it.metal,[2.6,4,1.5]);for(let o=0;o<10;o++)r.box(1.3,.12,.25,it.metal,[2.6,1+o*.72,1.5]);r.box(.1,2.4,.1,it.metal,[1.8,11,1.8]);const a=r.mesh(jt());return i.add(a),i.add(Mi(2.8,.8,.15,[0,9.9,1.78])),i.add(Mi(.15,.8,2.8,[1.78,9.9,0])),i.add(Mi(2.8,.8,.15,[0,9.9,-1.78])),s.addBuilding(i,{x:t,z:e,rot:n,hw:2.8,hd:2.8,hp:240,radius:6,name:"WATCHTOWER"}),i}function Ar(s,t,e,n=0,i=1){const r=new Xt;r.position.set(t,0,e),r.rotation.y=n,r.scale.setScalar(i);const a=new Yt;a.box(5,.6,5,it.concrete2,[0,.3,0]),a.box(2.2,2.8,2.2,it.metal2,[0,1.9,0]),a.box(1,1.6,1,6055016,[0,3.9,0]),a.cyl(.16,.22,6.5,7,it.metal,[0,7.5,0]),a.box(2.2,2.6,.5,4936792,[0,4.1,1.1]),a.box(.6,.5,.7,it.darkCon,[0,9.2,0]),a.box(5.5,.12,.18,it.metal,[0,10.2,0]),a.box(.18,.12,3.2,it.metal,[0,10.2,0]);const o=a.mesh(jt());r.add(o);const l=new Xt,c=new Yt;return c.add(new Fe(2.5,18,9,0,Math.PI*2,0,Math.PI/2.8),12172722,[0,0,0]),c.cyl(.08,.12,2.3,6,it.metal,[0,-.6,0]),l.add(c.mesh(jt())),l.position.set(0,10.5,0),l.rotation.x=-1.05,r.add(l),s.radars=s.radars||[],s.radars.push(l),a.box(2.4,.5,.1,it.yellow,[0,1.5,1.2]),a.box(2.4,.5,.1,it.red,[0,1.5,-1.2]),s.addBuilding(r,{x:t,z:e,rot:n,hw:3,hd:3,hp:300,radius:8,name:"RADAR STATION"}),r}function Ms(s,t,e,n=1){const i=new Xt;i.position.set(t,0,e),i.scale.setScalar(n);const r=new Yt,a=4.2,o=7;r.cyl(a+.6,a+.6,.4,18,it.concrete2,[0,.2,0]),r.cyl(a,a,o,20,10723988,[0,o/2+.4,0]),r.sphere(a,11052952,[0,o+.3,0],20,[1,.32,1]),r.cyl(a+.12,a+.12,.18,20,6974562,[0,o*.28,0]),r.cyl(a+.12,a+.12,.18,20,6974562,[0,o*.72,0]);for(let c=0;c<18;c++)r.box(1,.6,.1,c%2?it.yellow:it.black,[Math.cos(c/18*6.28)*a,5.5,Math.sin(c/18*6.28)*a],[0,-c/18*6.28,0]);for(let c=0;c<12;c++)r.box(.7,.1,.12,6974562,[-a-.02,.8+c*.58,0],[0,0,0]);r.box(.1,7.2,.12,6974562,[-a-.28,4,0]),r.box(.1,7.2,.12,6974562,[-a+.28,4,0]),r.cyl(.28,.28,10,8,8027248,[0,.8,-a-2.5],[Math.PI/2,0,0]),r.cyl(.28,.28,5,8,8027248,[0,.8,-a-7.4]),r.box(1.2,1.2,1.2,it.metal,[0,.9,-a-7.6]),r.box(2.4,.5,.1,it.white,[0,6.4,-a-.15]);const l=r.mesh(jt());return i.add(l),s.addBuilding(i,{x:t,z:e,hw:a+1,hd:a+1,hp:380,radius:10,name:"FUEL DEPOT"}),i}function Jc(s,t,e,n=0){const i=new Xt;i.position.set(t,0,e),i.rotation.y=n;const r=new Yt;r.box(6,1,6,it.concrete2,[0,.5,0]);const a=20;for(const l of[-1,1])for(const c of[-1,1])r.box(.28,a,.28,it.yellow,[l*1.2,a/2+.5,c*1.2]);for(let l=0;l<8;l++)r.box(2.4,.16,.16,it.yellow,[0,2+l*2.4,1.2],[0,0,.5]),r.box(2.4,.16,.16,it.yellow,[0,2+l*2.4,-1.2],[0,0,-.5]),r.box(.16,.16,2.4,it.yellow,[1.2,2+l*2.4,0],[.5,0,0]),r.box(.16,.16,2.4,it.yellow,[-1.2,2+l*2.4,0],[-.5,0,0]);r.box(4.2,3,3.4,5200478,[0,a+1.8,0]),r.box(3,1.3,2.4,2897980,[0,a+2.2,1.5]),r.box(1.4,.8,24,it.yellow,[0,a+4.2,9],[-.13,0,0]),r.box(1,.5,22,3817275,[0,a+4.55,9],[-.13,0,0]),r.box(4,2.2,3,4935497,[0,a+3.5,-3.5]),r.cyl(.06,.06,12,4,2238502,[0,a+1,15],[0,0,0]),r.box(1,.8,1,2896693,[0,a-4.2,18]),r.box(1.6,.2,.2,it.yellow,[0,a+4,21]),r.box(.2,2,.2,it.metal,[0,a+5.2,0]);const o=r.mesh(jt());return i.add(o),s.addBuilding(i,{x:t,z:e,rot:n,hw:4,hd:4,hp:550,radius:12,name:"HARBOR CRANE"}),i}function bn(s,t,e,n,i,r=3,a=!0){const o=new Xt,l=new Yt,c=n-t,h=i-e,u=Math.hypot(c,h),f=Math.atan2(c,h),d=Math.max(2,Math.round(u/.8));for(let x=0;x<r;x++)for(let g=0;g<d;g++){const m=(g+.5)/d,v=t+c*m,M=e+h*m,y=s.groundAt(v,M)+.25+x*.38,T=x%2*.3;l.box(.8,.4,.42,x%2?9602143:8878680,[v+Math.sin(f)*T,y,M+Math.cos(f)*T],[.05,f+(g%3-1)*.08,.04])}const p=l.mesh(jt());return p.receiveShadow=!0,o.add(p),s.scene.add(o),a&&s.addCollider((t+n)/2,(e+i)/2,.55,u/2,f),o}function Jx(s,t,e,n,i=14,r=2.4){for(let a=0;a<i;a++){if(a<r||a>i-r)continue;const o=a/i*Math.PI*2,l=(a+1)/i*Math.PI*2;bn(s,t+Math.cos(o)*n,e+Math.sin(o)*n,t+Math.cos(l)*n,e+Math.sin(l)*n,2,!1)}}function Qc(s,t,e,n,i=20,r=0,a=5.5){const o=new Xt;o.position.set(t,0,e),o.rotation.y=r;const l=new Yt;l.box(i,.5,n,it.concrete,[0,a,0]),l.box(i+.6,.6,.5,it.concrete2,[0,a-.1,-n/2]),l.box(i+.6,.6,.5,it.concrete2,[0,a-.1,n/2]);for(let h=0;h<Math.ceil(n/10);h++)for(const u of[-1,1])l.cyl(.55,.65,a+4,8,7039840,[u*i/2-u*1.5,(a-3)/2,-n/2+5+h*10]);for(let h=0;h<Math.ceil(n/5);h++)l.box(i,.08,.1,8223855,[0,a+.3,-n/2+2.5+h*5]);for(let h=0;h<4;h++)l.cyl(.35,.4,.9,8,it.black,[-i/2+2,a+.7,-n/2+10+h*(n-20)/3]),l.cyl(.35,.4,.9,8,it.black,[i/2-2,a+.7,-n/2+10+h*(n-20)/3]);for(let h=0;h<3;h++)l.box(2.2,1.6,1.4,h%2?it.rust:it.green2,[-i/2+3,a+1.1,2+h*3],[0,.2*h,0]);const c=l.mesh(jt());return o.add(c),s.scene.add(o),s.addSurface(t,e,i/2,n/2,a+.28,r),o}function Qx(s,t,e,n,i,r=5.2){const a=(t+n)/2,o=(e+i)/2,l=Math.hypot(n-t,i-e),c=Math.atan2(n-t,i-e),h=new Xt;h.position.set(a,0,o),h.rotation.y=c;const u=new Yt;u.box(10,.7,l,it.concrete2,[0,r,0]),u.box(8,.2,l,4934981,[0,r+.45,0]);for(let d=0;d<Math.floor(l/6);d++)u.box(.16,1.1,5.8,it.metal,[-4.7,r+.95,-l/2+3+d*6]),u.box(.16,1.1,5.8,it.metal,[4.7,r+.95,-l/2+3+d*6]);for(const d of[-1,1])u.box(.12,.12,l,it.metal,[d*4.7,r+1.55,0]),u.box(.12,.12,l,it.metal,[d*4.7,r+.4,0]);for(let d=0;d<Math.floor(l/22)+1;d++){const p=-l/2+8+d*22;for(const x of[-1,1])u.cyl(.7,.9,r+5,8,6974046,[x*3.2,(r-3)/2,p]);u.box(9,.8,1,it.concrete,[0,r-.2,p])}u.box(10.4,.3,l,5527374,[0,r-.42,0]);const f=u.mesh(jt());return h.add(f),s.scene.add(h),s.addSurface(a,o,4.7,l/2+1,r+.55,c),s.addCollider(a,o,5.4,l/2,c),h}function Ss(s,t,e){const n=new Xt;n.position.set(t,s.groundAt(t,e),e);const i=new Yt;i.cyl(8,8.2,.25,24,it.concrete2,[0,.16,0]),i.cyl(7.2,7.2,.06,24,7303269,[0,.31,0]),i.box(.6,.06,3.6,it.white,[-1.6,.35,0]),i.box(.6,.06,3.6,it.white,[1.6,.35,0]),i.box(3.8,.06,.6,it.white,[0,.35,0]);for(let a=0;a<8;a++){const o=a/8*Math.PI*2;i.cyl(.16,.16,.2,5,it.yellow,[Math.cos(o)*7.4,.3,Math.sin(o)*7.4])}const r=i.mesh(jt());return n.add(r),s.scene.add(n),n}function jx(s,t){const e=new Xt;e.position.set(t.x,0,t.z);const n=s.groundAt(t.x,t.z),i=new Yt;i.cyl(.14,.18,11,8,9080194,[0,n+5.5,0]),i.sphere(.24,13223862,[0,n+11.1,0],6),i.box(.9,.5,.9,it.concrete2,[0,n+.25,0]),i.box(.1,.1,2.2,2370088,[0,n+8.6,0]);const r=i.mesh(jt());e.add(r);const a=new Ye({color:4956136,side:an,roughness:.8}),o=new ln(3.2,1.9,8,4),l=new se(o,a);return l.position.set(1.65,n+9.6,0),e.add(l),s.scene.add(e),s.flags=s.flags||{},s.flags[t.id]={group:e,cloth:l,clothMat:a,y:n},e}function ii(s,t,e,n=0){const i=new Xt;i.position.set(t,s.groundAt(t,e),e),i.rotation.y=n;const r=new Yt;let a=0;for(let l=0;l<3;l++){const c=1+l%2*.2;r.box(1.3*c,1,1.3*c,l%2?7232058:5595199,[0,a+.5,0]),r.box(1.34*c,.08,1.34*c,3944994,[0,a+.55,0]),r.box(1.36*c,.1,.1,2761753,[0,a+.7,.62*c]);for(let h=0;h<2;h++)r.box(.1,.5,.05,12169370,[-.35+h*.7,a+.8,.66*c]);a+=1.02}r.box(1.2,1,1.2,5595199,[1.7,.5,.2]),r.box(1.2,1,1.2,7232058,[-1.7,.5,-.1],[0,.3,0]);const o=r.mesh(jt());return o.castShadow=!0,i.add(o),s.scene.add(i),i}function Va(s,t,e,n=0){const i=new Xt,r=new Yt,a=s.groundAt(t,e);for(let l=0;l<3;l++)r.box(.18,2.4,.18,4868932,[t,a+.85,e],[Math.PI/4,n+l*Math.PI/3,0]);const o=r.mesh(jt());return i.add(o),s.scene.add(i),i}function Ha(s,t,e,n=0){const i=new Yt,r=s.groundAt(t,e);i.box(2.6,.5,.5,5921618,[t,r+.35,e]),i.box(.35,1.5,.35,5921618,[t-.8,r+.8,e],[0,0,.7]),i.box(.35,1.5,.35,5921618,[t+.8,r+.8,e],[0,0,-.7]),i.box(.35,1.6,.35,6579546,[t,r+.75,e+.2]);const a=i.mesh(jt());return s.scene.add(a),a}function tv(s,t,e,n=0,i=1){const r=new Xt;r.position.set(t,s.groundAt(t,e),e),r.rotation.y=n,r.scale.setScalar(i);const a=new Yt,o=s.groundAt(t,e);a.cyl(3.2,3.4,3.4,10,10852988,[0,o+1.8,0]),a.cyl(3.6,3.7,.4,10,9208426,[0,o+3.6,0]),a.cone(4.3,3,10,9073732,[0,o+5.2,0]),a.cone(4.4,1.2,10,8087356,[0,o+6.2,0]),a.box(1.4,2.2,.2,4010531,[0,o+1.3,3.35]),a.box(.9,.8,.2,1909792,[1.8,o+2.3,2.8]),a.cyl(.12,.16,4,5,5917234,[-2.3,o+4.8,0]),a.box(2.8,.4,2.8,6971466,[0,o+.2,0]);const l=a.mesh(jt());return r.add(l),s.scene.add(r),s.addCollider(t,e,3.2*i,3.2*i,n),r}function ev(s,t,e,n=0){const i=new Xt;i.position.set(t,0,e),i.rotation.y=n;const r=s.groundAt(t,e),a=new Yt;for(const l of[-1,1])for(const c of[-1,1])a.cyl(.2,.25,4.5,6,5920069,[l*1.8,r+2.2,c*1.8]);a.box(4.4,.3,4.4,7038031,[0,r+4.5,0]),a.box(3.6,2.2,3.6,8024151,[0,r+5.8,0]),a.box(4.2,.2,4.2,4936004,[0,r+7.1,0]),a.box(4.4,.12,4.4,5396554,[0,r+7.5,0],[.1,0,0]),a.box(.12,.2,3.2,it.metal,[0,r+4.9,1.9]),a.cyl(.08,.1,4,5,it.metal,[1.4,r+9,1.4]),a.box(1.8,.3,1.8,3817528,[0,r+8.2,0]),a.box(.2,.1,.2,it.red,[1.4,r+11,1.4]);const o=a.mesh(jt());return i.add(o),i.add(Mi(3,.8,.12,[0,r+6.1,1.83])),s.addBuilding(i,{x:t,z:e,rot:n,hw:3,hd:3,hp:280,radius:8,name:"OBSERVATION POST",collide:!1,ground:!1}),s.addCollider(t,e,2,2,n),i}function nv(s,t,e,n=0){const i=new Xt;i.position.set(t,0,e),i.rotation.set(.12,n,.16);const r=new Yt;r.add(be(5.5,2.4,22,.7,.4,0),6113850,[0,1.2,0]),r.box(4.4,1.8,8,5588023,[0,2.6,3]),r.box(4,1.4,4,4865074,[0,3.2,3.6]),r.box(.3,3.2,.3,4141866,[0,4.9,3.6]),r.box(3.2,2.2,.3,3813417,[0,2.3,-1]);for(let o=0;o<6;o++)r.box(.14,1.4,.14,6962988,[Math.sin(o)*2,2.6,-4+o*2],[0,0,.4]);r.box(4,.2,2,7158054,[1,1.4,-5],[.4,.2,0]);const a=r.mesh(jt());return i.add(a),s.scene.add(i),s.addCollider(t,e,3,9,n),i}function iv(s,t,e,n=350,i=44,r=0){const a=document.createElement("canvas");a.width=1024,a.height=128;const o=a.getContext("2d");o.fillStyle="#31332f",o.fillRect(0,0,1024,128);for(let M=0;M<2e3;M++){const y=40+Math.random()*18;o.fillStyle=`rgb(${y},${y},${y-2})`,o.fillRect(Math.random()*1024,Math.random()*128,2,2)}o.strokeStyle="rgba(226,222,198,.85)",o.lineWidth=3,o.setLineDash([34,30]),o.beginPath(),o.moveTo(30,64),o.lineTo(994,64),o.stroke(),o.setLineDash([]),o.strokeStyle="rgba(226,222,198,.75)",o.lineWidth=2;for(let M=0;M<8;M++)o.beginPath(),o.moveTo(34+M*10,16),o.lineTo(34+M*10,52),o.stroke(),o.beginPath(),o.moveTo(34+M*10,112),o.lineTo(34+M*10,76),o.stroke(),o.beginPath(),o.moveTo(990-M*10,16),o.lineTo(990-M*10,52),o.stroke(),o.beginPath(),o.moveTo(990-M*10,112),o.lineTo(990-M*10,76),o.stroke();o.font="bold 58px Arial",o.fillStyle="rgba(230,226,204,.9)",o.textAlign="center",o.fillText("09",110,84),o.save(),o.translate(914,64),o.rotate(Math.PI),o.fillText("27",0,20),o.restore(),o.strokeStyle="rgba(226,222,198,.8)",o.lineWidth=5,o.strokeRect(5,5,1014,118);const l=new $n(a);l.colorSpace=We,l.anisotropy=8;const c=new ln(n,i),h=new Ye({map:l,roughness:.85,metalness:.05}),u=new se(c,h);u.rotation.x=-Math.PI/2,u.rotation.z=r,u.position.set(t,24.32,e),u.receiveShadow=!0,s.scene.add(u);const f=new se(new ln(n*.75,16),new Ye({color:3619121,roughness:.9}));f.rotation.x=-Math.PI/2,f.rotation.z=r,f.position.set(t+22,24.28,e-52),f.receiveShadow=!0,s.scene.add(f);const d=new se(new ln(120,34),new Ye({color:3816500,roughness:.9}));d.rotation.x=-Math.PI/2,d.position.set(t+40,24.27,e-62),d.receiveShadow=!0,s.scene.add(d);const p=new Fe(.18,5,4),x=new en({color:16769696}),g=new _i(p,x,80),m=new ue;let v=0;for(let M=0;M<18;M++)for(const y of[-1,1])m.makeTranslation(t-n/2+10+M*(n-20)/17,24.55,e+y*(i/2+1)),g.setMatrixAt(v++,m);return g.count=v,g.instanceMatrix.needsUpdate=!0,g.visible=!1,s.scene.add(g),s.runwayLights=g,u}function sv(s,t,e){const n=[[-14,-8,.3],[16,-2,-.5],[4,18,-.1],[-20,14,.8],[26,20,.2]];for(const[i,r,a]of n)tv(s,t+i,e+r,a,.85+Math.random()*.3);bn(s,t-4,e+30,t+12,e+30,1,!1)}const Kr={blue:{uniform:3887976,uniform2:3031892,helmet:3361114,vest:1910573,accent:4956136,patch:2841733},red:{uniform:7225657,uniform2:5714733,helmet:5910827,vest:2760733,accent:15229263,patch:8205098}},jc=[12159592,10120270,8212792,13081206],th={rifleman:{pack:2764841,band:null,bulk:1},medic:{pack:12567736,band:14211535,bulk:1.05},engineer:{pack:4933172,band:13939798,bulk:1.08},support:{pack:3160109,band:null,bulk:1.2},scout:{pack:3291694,band:9080682,bulk:.92},crew:{pack:2304037,band:null,bulk:.95},pilot:{pack:3095094,band:null,bulk:.95,flight:!0},naval:{pack:2503226,band:null,bulk:1}};function rv(s,t,e,n=1){let i=n;const r=()=>(i=i*16807%2147483647,i/2147483647);for(const a of e)for(let o=0;o<4;o++){const l=.1+r()*.16,c=.08+r()*.14;s.box(l,c,.012,t,[a[0]+(r()-.5)*a[3],a[1]+(r()-.5)*a[4],a[2]],[0,0,(r()-.5)*.5])}}function gu(s,t="rifleman"){const e=Kr[s]||Kr.blue,n=th[t]||th.rifleman,i=jc[Math.floor(Math.random()*jc.length)],r=n.flight,a=r?4016706:e.uniform,o=r?3160884:e.uniform2,l=new Xt,c=jt({roughness:.82,metalness:.05}),h={rifleman:"RIFLEMAN",medic:"MEDIC",engineer:"ENGINEER",support:"SUPPORT",scout:"SCOUT",crew:"CREW",pilot:"PILOT",naval:"NAVAL"},u=new Yt;u.box(.52,.24,.32,o,[0,.04,0]),u.box(.55,.06,.34,2501158,[0,.16,0]),u.add(new Oe(.55,.52,.32,2,2,2),a,[0,.42,0]),u.box(.46,.16,.06,o,[0,.55,-.16]),u.box(.48,.2,.02,e.patch,[0,.36,-.166]),u.box(.5,.34,.07,n.pack===12567736?3818042:n.pack,[0,.44,.19]),u.box(.5,.36,.09,1712160,[0,.42,.21]);for(let y=0;y<3;y++)u.box(.12,.1,.045,3027756,[-.15+y*.15,.3,.265]);u.cyl(.1,.115,.1,7,i,[0,.72,0]),u.sphere(.155,i,[0,.82,-.01],8,[.92,1.04,.96]),u.box(.12,.05,.1,7031608,[0,.75,-.13]),u.box(.07,.028,.02,1643794,[0,.84,-.162]),r?(u.sphere(.185,3819584,[0,.885,.01],8,[1,.85,1.05]),u.box(.24,.08,.12,1581091,[0,.86,-.15]),u.box(.22,.055,.015,6261398,[0,.87,-.215])):(u.sphere(.178,e.helmet,[0,.885,.01],8,[1,.72,1.03]),u.box(.32,.07,.3,e.helmet,[0,.83,.02]),u.box(.2,.06,.12,2304556,[0,.84,-.15]),u.box(.08,.04,.05,3095871,[.06,.84,-.19]),u.box(.04,.2,.04,2237988,[.14,.74,-.05]));const f=n.bulk>1.1?.46:.38;if(u.box(f,.44*n.bulk,.22,n.pack,[0,.45,.29]),u.box(f*.8,.16,.12,2764843,[0,.3,.36]),t==="medic"&&(u.box(.16,.1,.02,12728882,[0,.48,.295]),u.box(.06,.16,.02,12728882,[0,.48,.296]),u.box(.08,.22,.02,15000278,[.22,.42,0])),t==="support"){u.box(.2,.24,.14,4868925,[.22,.36,.2]);for(let y=0;y<3;y++)u.box(.05,.16,.05,10128210,[-.08+y*.08,.36,-.21])}t==="engineer"&&(u.box(.18,.12,.1,6969915,[-.18,.3,.28]),u.box(.12,.18,.02,n.band,[.18,.5,.24])),t==="scout"&&u.box(.3,.1,.03,n.band,[0,.61,.19]),(t==="naval"||t==="crew")&&u.box(.3,.08,.02,e.accent,[0,.58,-.18]),u.box(.1,.12,.02,e.accent,[-.18,.53,-.17]),u.box(.1,.05,.02,15328725,[-.18,.56,-.182]),rv(u,o,[[0,.42,.166,.35,.3],[.18,.3,.165,.15,.2]],9+(s==="red"?3:0));const d=u.mesh(c);d.position.y=.95,l.add(d);function p(y,T){const E=new Yt;E.sphere(.105,a,[0,-.02,0],7),E.add(new Oe(.15,.34,.17,2,2,2),a,[y*.012,-.19,0]),E.sphere(.095,o,[y*.015,-.37,0],6),E.add(new Oe(.13,.3,.15,2,2,2),a,[y*.015,-.52,-.01]),E.box(.13,.13,.17,2435880,[y*.015,-.69,-.02]),t==="medic"&&E.box(.08,.1,.02,14211535,[y*.08,-.22,-.085]),t==="engineer"&&E.box(.09,.06,.02,13939798,[y*.08,-.24,-.085]),T&&(E.box(.075,.11,.62,2237988,[0,-.7,-.23]),E.box(.055,.07,.3,3225136,[0,-.7+.02,-.62]),E.cyl(.022,.022,.52,6,1645852,[0,-.7+.025,-.95],[Math.PI/2,0,0]),E.cyl(.033,.033,.12,6,2237988,[0,-.7+.025,-1.23],[Math.PI/2,0,0]),E.box(.055,.2,.11,2501416,[0,-.7-.14,-.19],[.35,0,0]),E.box(.06,.12,.25,2896429,[0,-.7+.02,.22]),E.box(.05,.03,.3,1909280,[0,-.7+.075,-.28]),E.box(.045,.09,.05,988179,[0,-.7+.14,-.25]),E.box(.03,.04,.04,7031864,[0,-.7-.01,-.55]),E.box(.1,.06,.04,4869960,[0,-.7+.035,-1.1]));const _=E.mesh(c),b=new Xt;return b.position.set(y*.3,1.47,0),b.add(_),l.add(b),b}const x=p(-1,!1),g=p(1,!0);function m(y){const T=new Yt;T.add(new Oe(.19,.4,.2,2,2,2),o,[0,-.2,0]),T.sphere(.11,o,[0,-.42,0],6),T.add(new Oe(.17,.38,.18,2,2,2),o,[0,-.6,.01]),T.box(.19,.14,.27,2106399,[0,-.83,-.045]),T.box(.2,.05,.3,1382421,[0,-.9,-.05]),T.box(.17,.08,.14,2764328,[0,-.76,-.1]),t==="support"&&T.box(.13,.12,.03,10128210,[0,-.3,-.11]);const E=T.mesh(c),_=new Xt;return _.position.set(y*.135,.95,0),_.add(E),l.add(_),_}const v=m(-1),M=m(1);return l.userData={team:s,role:t,roleName:h[t]||"RIFLEMAN",torso:d,armL:x,armR:g,legL:v,legR:M,mat:c},l.scale.setScalar(.98),{group:l,torso:d,armL:x,armR:g,legL:v,legR:M,mat:c,team:s,role:t}}function av(s,t,e,n,i,r=null){const a=Kr[s]||Kr.blue,o=jt({roughness:.85,metalness:.03}),l=new Xt,c=[],h=(d,p,x,g,m,v=1,M=1,y=1,T=.3)=>{const E=new Yt;E.add(d,p,[0,0,0],[0,0,0],[v,M,y]);const _=E.mesh(o);return _.position.set(e+x,n+g,i+m),_.userData.radius=T,_.userData.vel=new C((r?r.x:0)+(Math.random()-.5)*3,2+Math.random()*4,(r?r.z:0)+(Math.random()-.5)*3),_.userData.rotVel=new C((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),_.userData.settled=!1,l.add(_),c.push(_),_},u=new Yt;u.add(new Oe(.55,.62,.32),a.uniform,[0,.28,0]),u.box(.5,.34,.1,1844258,[0,.3,.16]),u.sphere(.16,11106904,[0,.66,0],7),u.sphere(.18,a.helmet,[0,.71,0],7,[1,.8,1.05]),u.box(.36,.2,.22,2370344,[0,.32,.27]);const f=u.mesh(o);return f.position.set(e,n+.95,i),f.userData.radius=.34,f.userData.vel=new C((r?r.x:0)+(Math.random()-.5)*2,2.4,(r?r.z:0)+(Math.random()-.5)*2),f.userData.rotVel=new C((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5),l.add(f),c.push(f),h(new Oe(.16,.68,.17),a.uniform,-.34,1.1,0,1,1,1,.3),h(new Oe(.16,.68,.17),a.uniform,.34,1.1,0,1,1,1,.3),h(new Oe(.19,.9,.2),a.uniform2,-.14,.45,0,1,1,1,.35),h(new Oe(.19,.9,.2),a.uniform2,.14,.45,0,1,1,1,.35),l.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),{group:l,parts:c}}function ov(s){const n=new Xt;n.position.set(-1120,0,-220);const i=new Yt,r=4871002,a=3949643,o=3159610,l=2567216,c=5529187,h=2238250;i.add(be(58,13,245,.95,.78,0),r,[0,6.5,12]),i.add(be(30,12,62,.72,.18,0),r,[0,6.2,-145],[0,0,0]),i.add(be(26,9,34,.58,.15,0),r,[0,5.2,-180]),i.box(58,2.2,280,a,[0,12.4,0]),i.box(8,8,4,r,[0,8.5,192]),i.box(4,4,10,h,[0,9,195]),i.box(58.2,1,250,2764852,[0,1.2,10]),i.box(58.2,1.3,246,5923430,[0,3.4,10]),i.box(58.2,.5,246,9124658,[0,.85,10]),i.box(64,1.7,292,o,[0,13.7,-2]),i.box(58,.5,60,o,[0,14.3,-150]),i.box(30,1.4,130,o,[-13,13.9,-55],[0,.13,0]);for(const U of[-1,1]){i.box(2.4,1.2,280,a,[U*32.5,13.2,0]),i.box(.22,1,280,6055016,[U*33.6,14.6,0]);for(let L=0;L<24;L++)i.box(.12,1.4,.12,6055016,[U*33.4,15.2,-133+L*11.5]);i.box(2.6,.3,280,6384238,[U*33.4,15.9,0])}for(const U of[-110,-20,70])i.box(17,.4,20,l,[-10,14.75,U]),i.box(17,.1,.2,9079416,[-10,14.98,U-9.8]),i.box(17,.1,.2,9079416,[-10,14.98,U+9.8]);i.box(17,9,44,c,[23,18.7,-18]),i.box(15,4.5,34,c,[22,25.5,-12]),i.box(10,4,16,c,[20,29.5,-6]),i.box(8,9,8,c,[20,36.5,-4]),i.box(12,.5,20,6976376,[22,30.3,-22]),i.box(10,.5,14,6976376,[21,24.5,2]);for(let U=0;U<7;U++)i.box(.3,.9,2,1715254,[14.55,21.5,-34+U*4.2]);for(let U=0;U<5;U++)i.box(.3,.8,1.8,1715254,[14.55,25.8,-24+U*4.2]);i.box(.4,1.6,12,1386031,[15.05,29.7,4]),i.box(.4,1.4,6,1386031,[15.05,33.5,-4]),i.cyl(.25,.35,17,8,7173239,[20,42,-4]),i.cyl(.15,.2,8,6,5923429,[20,50,-4]),i.box(3.4,.2,.2,9080978,[20,46,-4]),i.box(.2,.2,4,9080978,[20,44,-4]),i.cyl(.9,1.1,1,10,7107446,[-24,15.4,-78]),i.cyl(.16,.2,2.4,6,2764335,[-24,16.6,-79.2],[Math.PI/2,0,0]),i.box(2.4,2,4,5199964,[24,15.6,82]);for(let U=0;U<6;U++)i.cyl(.24,.24,.1,6,2040869,[23.2+U%3*.8,16.4,80.6+Math.floor(U/3)*1.4],[Math.PI/2,0,0]);for(const U of[-1,1]){for(let L=0;L<30;L++)i.box(.08,1,.08,6647153,[U*31.6,15.2,-140+L*9.6]);i.box(.1,.1,286,6647153,[U*31.6,15.7,-2])}i.box(2,5,18,3949643,[-33,10.5,40]),i.box(26,1.2,12,l,[0,13.8,145],[-.12,0,0]),i.box(10,4,.2,4147020,[0,9.5,-196]);for(const U of[-6,6])i.box(1.2,.12,52,2304043,[U,14.65,-120]);for(let U=0;U<3;U++)i.box(42,.08,.08,1382682,[0,14.7,80+U*12]);i.box(13,2.6,.5,5199964,[16,16,-65],[-.38,0,0]);const u=i.mesh(jt());n.add(u);const f=document.createElement("canvas");f.width=256,f.height=1024;const d=f.getContext("2d");d.fillStyle="rgba(0,0,0,0)",d.fillRect(0,0,256,1024),d.strokeStyle="rgba(220,218,200,.85)",d.lineWidth=3,d.setLineDash([26,22]),d.beginPath(),d.moveTo(128,40),d.lineTo(128,930),d.stroke(),d.setLineDash([]),d.strokeStyle="rgba(220,218,200,.7)",d.lineWidth=2;for(let U=0;U<10;U++)d.beginPath(),d.moveTo(62+U*14,20),d.lineTo(62+U*14,80),d.stroke();d.font="bold 74px Arial",d.fillStyle="rgba(225,223,205,.85)",d.textAlign="center",d.fillText("27",128,120),d.lineWidth=4,d.strokeStyle="rgba(225,223,205,.75)",d.strokeRect(84,700,88,240),d.beginPath(),d.moveTo(44,430),d.lineTo(212,430),d.stroke();const p=new $n(f);p.colorSpace=We;const x=new se(new ln(52,270),new en({map:p,transparent:!0,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.set(0,14.58,-12),n.add(x);const g=new Fe(.18,5,4),m=new en({color:16765562}),v=new _i(g,m,90),M=new ue;let y=0;for(const U of[-1,1])for(let L=0;L<34;L++)M.makeTranslation(U*26,14.9,-140+L*8.3),v.setMatrixAt(y++,M);for(let U=0;U<22;U++)M.makeTranslation(-24+U%2*48,14.9,120-U*3.4),v.setMatrixAt(y++,M);v.count=y,v.instanceMatrix.needsUpdate=!0,v.visible=!1,n.add(v),s.carrierLights=v;const T=new Xt,E=new Yt;E.box(3.6,.18,.18,10528424,[0,0,0]),E.box(.18,.18,3.2,10528424,[0,0,0]),E.box(1,.5,1,7041911,[0,-.3,0]),T.add(E.mesh(jt())),T.position.set(20,43.5,-4),n.add(T);const _=new se(new Fe(2.1,16,8,0,Math.PI*2,0,Math.PI/3),new Ye({color:12568e3,side:an,roughness:.6}));_.rotation.x=-1.2,_.position.set(18,30.6,-26),n.add(_);try{const U=$r("blue");U.group.position.set(18,14.2,52),U.group.rotation.y=.35,U.group.scale.setScalar(1),n.add(U.group);const L=$r("blue","attack");L.group.position.set(-8,14.2,28),L.group.rotation.y=.35,n.add(L.group);const z=pu("blue");z.group.position.set(18,14.4,-40),z.group.rotation.y=1.2,z.group.scale.setScalar(.9),n.add(z.group),s.carrierRotors=[z.rotor]}catch(U){console.warn("carrier aircraft",U)}const b=[[10,14.3,6],[-6,14.3,90],[24,15.2,4],[-20,14.3,110]],P=[];b.forEach((U,L)=>{const z=gu("blue",L===0?"naval":"crew");z.group.position.set(U[0],U[1],U[2]),z.group.rotation.y=L*1.7,z.group.scale.setScalar(1.08),n.add(z.group),P.push(z)});const R=document.createElement("canvas");R.width=256,R.height=64;const I=R.getContext("2d");I.fillStyle="rgba(30,36,40,1)",I.fillRect(0,0,256,64),I.font="bold 46px Arial",I.fillStyle="#d8d8c8",I.textAlign="center",I.textBaseline="middle",I.fillText("CVN-71",128,34);const F=new $n(R);F.colorSpace=We;for(const U of[-1,1]){const L=new se(new ln(7,1.75),new en({map:F}));L.position.set(23+U*8.52,19.2,-18),L.rotation.y=U*Math.PI/2,n.add(L)}return s.scene.add(n),s.addSurface(-1120,-220,31,140,14.35),s.addSurface(-1133,-275,14,65,14.35,.13),s.addCollider(-1097,-238,8.5,22,0),s.addCollider(-1098,-232,8,17,0),s.addCollider(-1100,-224,5,4,0),{group:n,radar:T,dish:_,crewModels:P,center:{x:-1120,z:-220},deckY:14.35,spawns:{jets:[{x:-1108,z:-110,yaw:0,y:14.35},{x:-1132,z:-125,yaw:0,y:14.35}],helis:[{x:-1104,z:-90,yaw:1.57,y:14.35}],infantry:[{x:-1098,z:-120},{x:-1094,z:-128},{x:-1102,z:-132},{x:-1140,z:-110},{x:-1146,z:-120},{x:-1116,z:-100},{x:-1112,z:-140},{x:-1128,z:-102}]}}}function qi(s,t,e,n=3,i=600){for(let r=20;r<i;r+=6){const a=s+Math.cos(e)*r,o=t+Math.sin(e)*r;if(we(a,o)<-n){const l=Math.atan2(-(s-a),-(t-o));return{x:a,z:o,yaw:l}}}return{x:s+Math.cos(e)*120,z:t+Math.sin(e)*120,yaw:e}}function lv(s){return s.filter((t,e)=>s.findIndex(n=>Math.hypot(t.x-n.x,t.z-n.z)<3)===e)}function cv(s){const t={};iv(s,0,-430,350,44,0),Ga(s,-150,-512,0),Ga(s,-88,-512,0),Ga(s,-26,-512,0),Zx(s,60,-510,0),Ms(s,120,-506,1),Ms(s,158,-508,.8),Ar(s,208,-460,0,.9),Tr(s,185,-514,Math.PI),Ss(s,205,-372),bn(s,-210,-455,-180,-455,2,!1),bn(s,130,-392,170,-392,2,!1);const e=$r("red");e.group.position.set(75,24,-497),e.group.rotation.y=1.65,e.group.scale.setScalar(.92),s.scene.add(e.group),s.scene.add(ii(s,-205,-450,.4).clone?new Xt:new Xt),t.A={infantry:[{x:-185,z:-476},{x:-125,z:-478},{x:-55,z:-478},{x:15,z:-477},{x:95,z:-470},{x:165,z:-452},{x:-200,z:-438},{x:120,z:-402},{x:30,z:-402},{x:-150,z:-455}],jets:[{x:-145,z:-430,yaw:-Math.PI/2},{x:-105,z:-430,yaw:-Math.PI/2}],helis:[{x:205,z:-372,yaw:0}],tanks:[{x:-205,z:-366,yaw:-Math.PI/2},{x:-160,z:-366,yaw:-Math.PI/2}],apcs:[{x:-105,z:-366,yaw:-Math.PI/2}],trucks:[{x:-45,z:-366,yaw:-Math.PI/2},{x:10,z:-366,yaw:-Math.PI/2}],buggies:[{x:65,z:-366,yaw:-Math.PI/2}],boats:[]},xi(s,-930,108,.1),xi(s,-898,104,-.05),xi(s,-862,108,.08),xi(s,-828,112,-.1),xi(s,-906,172,.2),xi(s,-862,176,-.2),vi(s,-956,188,.2),vi(s,-798,188,-.2),Ar(s,-802,94,.4,.75),Ms(s,-952,138,.65),Ss(s,-812,200),ii(s,-936,138,.5),ii(s,-860,142,-.3),bn(s,-960,222,-820,222,2,!1),bn(s,-944,70,-912,70,2,!1),Ha(s,-948,240,.3),Ha(s,-820,240,-.4),Va(s,-900,246,.2),Va(s,-860,250,.6);const n=qi(-880,220,Math.PI/2,3,300),i=qi(-930,230,Math.PI/2,3,300);t.B={infantry:[{x:-900,z:145},{x:-870,z:150},{x:-840,z:140},{x:-920,z:130},{x:-880,z:190},{x:-940,z:165},{x:-820,z:160},{x:-900,z:60},{x:-850,z:62}],jets:[],helis:[{x:-812,z:200,yaw:.4}],tanks:[{x:-900,z:68,yaw:0}],apcs:[{x:-940,z:80,yaw:0}],trucks:[{x:-870,z:200,yaw:Math.PI},{x:-915,z:196,yaw:Math.PI}],buggies:[{x:-840,z:196,yaw:Math.PI}],boats:[n,{x:i.x-22,z:i.z+12,yaw:i.yaw}]},Zc(s,318,356,0),Zc(s,326,425,0),Tr(s,182,350,Math.PI),Jc(s,208,476,.5),Jc(s,296,480,-.4),Qc(s,250,560,170,20,0,5.5),Qc(s,320,566,100,12,.35,5.5),Ms(s,160,450,.8),ii(s,300,318,.3),ii(s,340,470,-.2),bn(s,214,470,214,500,2,!1),vi(s,160,410,.2),Ss(s,180,470);const r=Ba();r.position.set(336,7,320),r.rotation.y=.1,s.scene.add(r);const a=Ba();a.position.set(336,7,314),a.rotation.y=.1,s.scene.add(a);const o=Ba();o.position.set(330,9.5,317),o.rotation.y=.1,s.scene.add(o),s.addCollider(333,317,4,6,.1);const l=qi(250,620,Math.PI/2,3.5,500),c=qi(320,640,Math.PI/2,3.5,500);t.C={infantry:[{x:245,z:452},{x:280,z:440},{x:306,z:420},{x:220,z:400},{x:250,z:360},{x:275,z:500},{x:190,z:380},{x:340,z:440},{x:230,z:380}],jets:[],helis:[{x:180,z:470,yaw:0}],tanks:[{x:150,z:330,yaw:Math.PI/2}],apcs:[{x:190,z:318,yaw:Math.PI/2}],trucks:[{x:228,z:330,yaw:Math.PI/2},{x:260,z:322,yaw:Math.PI/2}],buggies:[{x:290,z:325,yaw:Math.PI/2}],boats:[l,{x:c.x+18,z:c.z+8,yaw:c.yaw}]},Tr(s,418,118,0),Tr(s,502,120,0),vi(s,372,4,0),vi(s,532,4,0),vi(s,372,154,Math.PI),vi(s,532,154,Math.PI),Ar(s,468,20,0,.9),Ms(s,512,68,.75),Ss(s,380,148),bn(s,400,4,400,40,2,!1),bn(s,400,40,380,58,2,!1),bn(s,510,150,510,120,2,!1),ii(s,450,40,.2),ii(s,482,44,-.4),Jx(s,452,80,40,16,2.2),t.D={infantry:[{x:430,z:86},{x:462,z:96},{x:476,z:62},{x:408,z:92},{x:505,z:84},{x:440,z:46},{x:490,z:142},{x:420,z:140},{x:460,z:120}],jets:[],helis:[{x:380,z:148,yaw:.3}],tanks:[{x:482,z:138,yaw:Math.PI},{x:518,z:96,yaw:Math.PI}],apcs:[{x:446,z:140,yaw:Math.PI}],trucks:[{x:424,z:150,yaw:Math.PI},{x:398,z:120,yaw:Math.PI}],buggies:[{x:392,z:98,yaw:Math.PI}],boats:[]},ev(s,430,812,.3),Ar(s,466,786,.8,.55),xi(s,394,852,.1,.8),ii(s,452,844,.6),bn(s,404,838,404,820,2,!1),Ss(s,382,806),nv(s,490,872,.5);const h=qi(430,880,Math.PI/2,3,400),u=qi(370,900,Math.PI/2,3,400);t.E={infantry:[{x:420,z:838},{x:446,z:830},{x:400,z:822},{x:454,z:812},{x:410,z:860},{x:438,z:865},{x:470,z:820},{x:390,z:838}],jets:[],helis:[{x:382,z:806,yaw:.2}],tanks:[],apcs:[],trucks:[],buggies:[],boats:[h,{x:u.x-10,z:u.z+6,yaw:u.yaw}]};const f=ov(s);t.F={infantry:f.spawns.infantry.map(x=>({x:x.x,z:x.z})),jets:f.spawns.jets.map(x=>({...x})),helis:f.spawns.helis.map(x=>({...x})),tanks:[],apcs:[],trucks:[],buggies:[],boats:[]},s.carrier=f,Qx(s,300,560,402,752,4.8);const d=[{x:250,z:440},{x:282,z:510},{x:300,z:560},{x:350,z:660},{x:402,z:752},{x:428,z:806}];s.roadPaths.push({name:"reef-bridge",points:d,bridge:!0}),sv(s,-290,220),Ha(s,-150,330,.4),Va(s,-170,340,.2);for(const x of s.capturePoints)jx(s,x);const p=mu("blue");p.group.position.set(355,0,620),p.group.rotation.y=-2.2,p.group.scale.setScalar(.9),s.scene.add(p.group);for(const x of Object.keys(t)){const g=t[x];for(const m of["infantry","jets","helis","tanks","apcs","trucks","buggies","boats"])g[m]||(g[m]=[]),g[m]=lv(g[m])}s.spawns=t,s.carrierDeck=f.deckY}const Wn=ee/2;function hv(s=512){const t=document.createElement("canvas");t.width=t.height=s;const e=t.getContext("2d"),n=e.createImageData(s,s),i=n.data;for(let a=0;a<s;a++)for(let o=0;o<s;o++){const l=o/s*ee-Wn,c=a/s*ee-Wn,h=Dt((we(l,c)+24)/64,0,1)*255,u=(a*s+o)*4;i[u]=h,i[u+1]=h,i[u+2]=h,i[u+3]=255}e.putImageData(n,0,0);const r=new $n(t);return r.wrapS=r.wrapT=Pn,r.minFilter=je,r.magFilter=je,{texture:r,canvas:t}}function uv(s,t){const e=document.createElement("canvas");e.width=e.height=s;const n=e.getContext("2d"),i=n.createImageData(s,s),r=i.data;for(let o=0;o<s;o++)for(let l=0;l<s;l++){const c=l/s*ee-Wn,h=o/s*ee-Wn,u=we(c,h);let f,d,p;if(u<-.8){const g=Dt(-u/24,0,1);f=Bt(48,8,g),d=Bt(136,36,g),p=Bt(142,55,g);const m=1-yi(.3,5,-u);f=Bt(f,86,m*.22),d=Bt(d,196,m*.3),p=Bt(p,194,m*.3)}else{const g=qr(c*.012,h*.012,2,9),m=1-Dt((we(c+5,h+5)-u)*.028,-.18,.18);u<2.4?(f=208,d=192,p=148):u<40?(f=Bt(76,62,g),d=Bt(104,86,g),p=Bt(58,49,g)):u<62?(f=91,d=93,p=70):(f=112,d=107,p=90),f*=m,d*=m,p*=m,u>3&&u<9&&(f=Bt(f,190,.25),d=Bt(d,178,.25),p=Bt(p,140,.25))}const x=(o*s+l)*4;r[x]=f,r[x+1]=d,r[x+2]=p,r[x+3]=255}n.putImageData(i,0,0);const a=(o,l)=>[(o+Wn)/ee*s,(l+Wn)/ee*s];for(const o of t)n.beginPath(),o.points.forEach((l,c)=>{const h=a(l.x,l.z);c?n.lineTo(h[0],h[1]):n.moveTo(h[0],h[1])}),n.strokeStyle=o.bridge?"rgba(200,190,160,.6)":"rgba(206,196,160,.5)",n.lineWidth=o.bridge?2:1.4,n.stroke();try{const l=n.getImageData(0,0,s,s).data,c=n.createImageData(s,s),h=c.data;for(let u=1;u<s-1;u++)for(let f=1;f<s-1;f++){const d=(u*s+f)*4;if(l[d]+l[d+1]+l[d+2]<250){const x=l[d+4]+l[d+5]+l[d+6],g=l[d+s*4]+l[d+s*4+1]+l[d+s*4+2];x>300||g>300?(h[d]=150,h[d+1]=210,h[d+2]=205,h[d+3]=255):(h[d]=30,h[d+1]=70,h[d+2]=80,h[d+3]=255)}else h[d]=l[d],h[d+1]=l[d+1],h[d+2]=l[d+2],h[d+3]=255}n.putImageData(c,0,0)}catch{}return e}const dv=`
uniform float uTime;
varying vec3 vWorld;
varying float vWave;
void main(){
  vec3 p = position;
  vec4 wp = modelMatrix * vec4(p,1.0);
  float w1 = sin(wp.x*0.031 + uTime*0.9)*0.30;
  float w2 = sin(wp.z*0.043 - uTime*1.15)*0.24;
  float w3 = sin((wp.x+wp.z)*0.018 + uTime*0.65)*0.42;
  float w4 = sin((wp.x*0.7-wp.z)*0.095 + uTime*1.8)*0.08;
  wp.y += w1+w2+w3+w4;
  vWorld = wp.xyz;
  vWave = w1+w2+w3;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,fv=`
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uSky;
uniform vec3 uFogColor;
uniform sampler2D uDepth;
uniform float uNight;
uniform float uStorm;
varying vec3 vWorld;
varying float vWave;

float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }

void main(){
  vec2 uv = (vec2(vWorld.x, vWorld.z) + ${Wn.toFixed(1)}) / ${ee.toFixed(1)};
  float h = texture2D(uDepth, uv).r * 64.0 - 24.0;
  vec3 view = normalize(cameraPosition - vWorld);
  float t = uTime;
  float dx = cos(vWorld.x*0.031+t*0.9)*0.031*0.30 + cos((vWorld.x+vWorld.z)*0.018+t*0.65)*0.018*0.42;
  float dz = cos(vWorld.z*0.043-t*1.15)*0.043*0.24 + cos((vWorld.x+vWorld.z)*0.018+t*0.65)*0.018*0.42;
  float n1 = noise(vec2(vWorld.x, vWorld.z)*0.22 + vec2(t*0.12, -t*0.09));
  float n2 = noise(vec2(vWorld.x, vWorld.z)*0.7 - vec2(t*0.25, t*0.18));
  dx += (n1-0.5)*0.16 + (n2-0.5)*0.08;
  dz += (n2-0.5)*0.16 + (n1-0.5)*0.08;
  vec3 N = normalize(vec3(-dx, 1.0, -dz));
  float shallow = smoothstep(-9.0, -0.5, h);
  vec3 base = mix(uDeep, uShallow, shallow*0.9);
  base = mix(base, vec3(0.28,0.66,0.62), smoothstep(-2.5,-0.1,h)*0.55);
  float fres = pow(1.0 - max(dot(view,N),0.0), 3.0);
  vec3 col = mix(base, uSky, fres*0.55);
  vec3 H = normalize(uSunDir + view);
  float spec = pow(max(dot(N,H),0.0), 220.0) * 1.6;
  col += uSunColor * spec;
  float band = smoothstep(1.8, -0.2, h) * smoothstep(-3.8, -0.3, h);
  float foam = band * (0.35 + 0.65*smoothstep(0.42,0.75, noise(vec2(vWorld.x, vWorld.z)*0.32 + vec2(t*0.35, t*0.22))) + 0.25*smoothstep(0.5,0.85,n2));
  foam += smoothstep(1.2,-0.6,h)*0.25*(0.5+0.5*sin(h*9.0+t*2.4));
  col = mix(col, vec3(0.87,0.94,0.93), clamp(foam,0.0,1.0)*0.85);
  col *= (1.0 - uNight*0.62);
  col = mix(col, uFogColor, smoothstep(900.0, 2600.0, length(cameraPosition - vWorld))*0.85);
  gl_FragColor = vec4(col, 1.0);
}`,pv="varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",mv=`
uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunColor; uniform float uNight; uniform float uStorm;
varying vec3 vDir;
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){
  float h = clamp(vDir.y*1.1+0.06, 0.0, 1.0);
  vec3 col = mix(uHorizon, uTop, pow(h,0.72));
  float sd = max(dot(normalize(vDir), normalize(uSun)), 0.0);
  col += uSunColor * pow(sd, 380.0) * 2.2;
  col += uSunColor * pow(sd, 12.0) * 0.10;
  vec2 sp = vDir.xz/(abs(vDir.y)+0.25);
  float stars = step(0.9965, hash(floor(sp*280.0))) * smoothstep(0.02,0.25,vDir.y);
  col += vec3(0.7,0.8,1.0) * stars * uNight * 0.9;
  col = mix(col, vec3(0.25,0.27,0.29), uStorm*0.55*smoothstep(0.0,0.5,h));
  gl_FragColor = vec4(col,1.0);
}`;class gv{constructor(t,e,n="high",i=()=>{}){this.scene=t,this.renderer=e,this.quality=n,this.colliders=[],this.surfaces=[],this.buildings=[],this.capturePoints=Vc.map(r=>({...r,owner:r.start,progress:r.start==="neutral"?0:100,contested:!1})),this.spawns={},this.roadPaths=[],this.timeOfDay=8.2,this.weather="clear",this.rain=null,this.waterUniforms=null,this.sunDir=new C(.5,.7,.3).normalize(),this.tmp=new C,this.extraLights=[],this.onProgress=i,this.flakCooldown=0,this.ready=this.build(t)}async build(t){const e=this.onProgress;e(.08,"SHAPING TERRAIN"),this.buildSky(),await Yi(),e(.16,"FLOODING OCEAN"),this.buildTerrain(),this.buildWater(),await Yi(),e(.3,"CONNECTING ROADS"),this.buildRoads(),await Yi(),e(.42,"PLANTING VEGETATION"),this.buildVegetation(),await Yi(),e(.52,"CONSTRUCTING BASES"),cv(this),await Yi(),e(.72,"PREPARING TACTICAL MAP"),this.buildMap(),await Yi(),e(.86,"CALIBRATING WEATHER"),this.buildWeather(),this.setTime(8.2),this.setWeather("clear"),e(.95,"SYSTEMS READY")}buildSky(){const t=this.scene;this.skyUniforms={uTop:{value:new Lt(1789299)},uHorizon:{value:new Lt(12176850)},uSun:{value:new C(.5,.6,.3)},uSunColor:{value:new Lt(16773327)},uNight:{value:0},uStorm:{value:0}};const e=new Un({uniforms:this.skyUniforms,vertexShader:pv,fragmentShader:mv,side:on,depthWrite:!1});this.sky=new se(new Fe(2600,32,16),e),this.sky.renderOrder=-10,t.add(this.sky);const n=Kc(256,256,(a,o,l)=>{a.clearRect(0,0,o,l);for(let c=0;c<90;c++){const h=Math.random()*o,u=Math.random()*l,f=10+Math.random()*34,d=a.createRadialGradient(h,u,0,h,u,f);d.addColorStop(0,"rgba(255,255,255,0.16)"),d.addColorStop(.6,"rgba(255,255,255,0.06)"),d.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=d,a.beginPath(),a.arc(h,u,f,0,7),a.fill()}});n.wrapS=n.wrapT=is,this.cloudMat=new en({map:n,transparent:!0,depthWrite:!1,opacity:.85,side:an,color:16777215});const i=new ln(5600,5600);this.clouds=new se(i,this.cloudMat),this.clouds.rotation.x=-Math.PI/2,this.clouds.position.y=520,this.clouds.renderOrder=-8,this.cloudTex=n,t.add(this.clouds),this.hemi=new If(12375782,6971461,.85),t.add(this.hemi),this.sun=new Uf(16770751,2.3),this.sun.castShadow=!0;const r=this.quality;this.sun.shadow.mapSize.set(r==="low"?1024:2048,r==="low"?1024:2048),this.sun.shadow.camera.left=-95,this.sun.shadow.camera.right=95,this.sun.shadow.camera.top=95,this.sun.shadow.camera.bottom=-95,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=460,this.sun.shadow.bias=-45e-5,this.sun.shadow.normalBias=.05,t.add(this.sun),t.add(this.sun.target),this.ambient=new Of(6058886,.22),t.add(this.ambient),t.fog=new el(11059400,85e-5),this.fogColor=new Lt(11059400)}setTime(t){this.timeOfDay=(t%24+24)%24;const e=(this.timeOfDay-6)/12*Math.PI,n=Math.sin(e)*1.05,i=new C(Math.cos(e)*.92,Math.max(n,-.15),.32+Math.sin(e)*.15).normalize();this.sunDir.copy(i),this.sun.position.copy(i).multiplyScalar(260),this.sun.target.position.set(0,0,0);const r=yi(-.12,.18,i.y),a=1-r;yi(0,.45,1-Math.abs(i.y-.1)*4);const o=new Lt().setHSL(Bt(.09,.13,yi(.05,.5,i.y)),Bt(.75,.42,r),Bt(.58,.92,r));this.sun.color.copy(o),this.sun.intensity=2.5*r+.05,this.hemi.intensity=.85*r+.12,this.hemi.color.setHSL(.57,.25,Bt(.18,.72,r)),this.ambient.intensity=.1+.16*r;const l=new Lt().setHSL(.58,.48,Bt(.03,.3,r)),c=new Lt().setHSL(Bt(.08,.52,r),Bt(.55,.22,r),Bt(.11,.73,r));this.skyUniforms.uTop.value.copy(l),this.skyUniforms.uHorizon.value.copy(c),this.skyUniforms.uSun.value.copy(i),this.skyUniforms.uSunColor.value.copy(o),this.skyUniforms.uNight.value=a,this.fogColor.copy(c).lerp(new Lt(10467522),.5),this.scene.fog.color.copy(this.fogColor),this.cloudMat&&(this.cloudMat.color.copy(new Lt(16777215)).multiplyScalar(.3+.7*r),this.cloudMat.opacity=.2+.6*r),this.waterUniforms&&(this.waterUniforms.uSunDir.value.copy(i),this.waterUniforms.uSunColor.value.copy(o),this.waterUniforms.uNight.value=a,this.waterUniforms.uSky.value.copy(c).lerp(l,.5),this.waterUniforms.uFogColor.value.copy(this.fogColor)),this.hemi&&(this.scene.background=null),this.night=a,this.runwayLights&&(this.runwayLights.visible=a>.25),this.carrierLights&&(this.carrierLights.visible=a>.2)}buildTerrain(){const t=this.quality,e=t==="low"?150:t==="medium"?200:t==="ultra"?300:250,n=new ln(ee,ee,e,e);n.rotateX(-Math.PI/2);const i=n.attributes.position,r=new Float32Array(i.count*3),a=new Lt,o=3;for(let h=0;h<i.count;h++){const u=i.getX(h),f=i.getZ(h),d=we(u,f);i.setY(h,d);const p=we(u-o,f),x=we(u+o,f),g=we(u,f-o),m=we(u,f+o),v=Math.min(1,Math.hypot(x-p,m-g)/(2*o)*1.2);a.copy(kx(d,v,u,f)),r[h*3]=a.r,r[h*3+1]=a.g,r[h*3+2]=a.b}n.setAttribute("color",new Ne(r,3)),n.computeVertexNormals();const l=Kc(128,128,(h,u,f)=>{for(let d=0;d<f;d++)for(let p=0;p<u;p++){const x=205+Math.random()*50;h.fillStyle=`rgb(${x},${x},${x})`,h.fillRect(p,d,1,1)}},150),c=new Ye({vertexColors:!0,map:l,roughness:.95,metalness:.02});this.terrain=new se(n,c),this.terrain.receiveShadow=!0,this.terrain.name="terrain",this.scene.add(this.terrain)}buildWater(){const t=hv(512);this.depthMap=t;const e=new ln(7200,7200,this.quality==="low"?60:110,this.quality==="low"?60:110);e.rotateX(-Math.PI/2);const n={uTime:{value:0},uSunDir:{value:this.sunDir.clone()},uSunColor:{value:new Lt(16770751)},uDeep:{value:new Lt(403252)},uShallow:{value:new Lt(1802112)},uSky:{value:new Lt(12176850)},uFogColor:{value:this.fogColor.clone()},uDepth:{value:t.texture},uNight:{value:0},uStorm:{value:0}};this.waterUniforms=n;const i=new Un({uniforms:n,vertexShader:dv,fragmentShader:fv});this.water=new se(e,i),this.water.position.y=.15,this.water.renderOrder=1,this.scene.add(this.water)}buildRoads(){const t=[{name:"north-east",pts:[[0,-370],[60,-310],[120,-250],[180,-190],[280,-110],[370,-25],[450,70]]},{name:"east-south",pts:[[450,70],[438,150],[400,240],[340,330],[275,405]]},{name:"central",pts:[[0,-360],[-25,-270],[-5,-160],[15,-40],[55,90],[115,220],[180,330],[245,415]]},{name:"landing",pts:[[-880,130],[-820,170],[-800,230]]}];this.roadPaths=[];const e=new Ye({color:4145208,roughness:.94,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-2}),n=new en({color:11052170,transparent:!0,opacity:.55});for(const i of t){const r=new Vh(i.pts.map(x=>new C(x[0],0,x[1]))),a=100,o=3.8,l=[],c=[],h=[],u=[];for(let x=0;x<=a;x++){const g=x/a,m=r.getPoint(g),v=r.getTangent(g),M=-v.z,y=v.x,T=we(m.x+M*o,m.z+y*o)+.16,E=we(m.x-M*o,m.z-y*o)+.16,_=(T+E)/2;if(l.push(m.x+M*o,T,m.z+y*o,m.x-M*o,E,m.z-y*o),c.push(0,g*24,1,g*24),u.push({x:m.x,z:m.z,y:_}),x<a){const b=x*2;h.push(b,b+1,b+2,b+1,b+3,b+2)}}const f=new Ce;f.setAttribute("position",new ge(l,3)),f.setAttribute("uv",new ge(c,2)),f.setIndex(h),f.computeVertexNormals();const d=new se(f,e);d.receiveShadow=!0,this.scene.add(d);const p=[];for(let x=0;x<u.length-2;x+=3){const g=u[x],m=u[x+1],v=m.x-g.x,M=m.z-g.z,y=Math.hypot(v,M)||1;if(y<.5)continue;const T=-M/y*.12,E=v/y*.12;p.push(g.x-T,g.y+.04,g.z-E,g.x+T,g.y+.04,g.z+E,m.x+T,m.y+.04,m.z+E,m.x-T,m.y+.04,m.z-E)}if(p.length){const x=new Ce;x.setAttribute("position",new ge(p,3)),x.setIndex(p.length/3>65535?[]:Array.from({length:p.length/12},(g,m)=>[m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3]).flat()),x.computeVertexNormals(),this.scene.add(new se(x,n))}this.roadPaths.push({name:i.name,points:r.getPoints(150).map(x=>({x:x.x,z:x.z}))})}}buildVegetation(){const t=(()=>{let b=4242;return()=>(b=b*16807%2147483647,b/2147483647)})(),e=$x(),n=this.quality==="low"?300:520,i=new Ye({color:6967863,roughness:1,vertexColors:!1}),r=new Ye({color:4747063,roughness:.9,side:an}),a=new _i(e.trunk,i,n),o=new _i(e.leaves,r,n),l=new ue,c=new Tn,h=new C,u=new C,f=new C(0,1,0);let d=0,p=0;for(;d<n&&p++<8e3;){const b=(t()-.5)*2250,P=(t()-.5)*2250,R=we(b,P);if(R<2.5||R>52||this.nearRoad(b,P,7)||this.nearBase(b,P,46))continue;const I=.68+t()*.85;u.set(b,R-.1,P),c.setFromAxisAngle(f,t()*6.28),h.set(I,I*(.9+t()*.25),I),l.compose(u,c,h),a.setMatrixAt(d,l),o.setMatrixAt(d,l),d++}a.count=d,o.count=d,a.instanceMatrix.needsUpdate=!0,o.instanceMatrix.needsUpdate=!0,a.castShadow=this.quality!=="low",o.castShadow=this.quality==="ultra",this.scene.add(a),this.scene.add(o),this.palms={trunks:a,leaves:o};const x=Kx(),g=new Ye({color:7171168,roughness:1,vertexColors:!1}),m=new _i(x,g,260);for(d=0,p=0;d<260&&p++<5e3;){const b=(t()-.5)*2350,P=(t()-.5)*2350,R=we(b,P);if(R<.5||R>66)continue;const I=.7+t()*2.8;u.set(b,R,P),c.setFromAxisAngle(f,t()*6.28),h.set(I,I*(.5+t()*.6),I*(.8+t()*.5)),l.compose(u,c,h),m.setMatrixAt(d++,l)}m.count=d,m.instanceMatrix.needsUpdate=!0,m.castShadow=!1,m.receiveShadow=!0,this.scene.add(m);const v=new cl(.6,0),M=new Ye({color:4875830,roughness:1,flatShading:!0}),y=new _i(v,M,800);for(d=0,p=0;d<800&&p++<1e4;){const b=(t()-.5)*2250,P=(t()-.5)*2250,R=we(b,P);if(R<2||R>45||this.nearRoad(b,P,3))continue;const I=.5+t()*1.2;u.set(b,R+.2,P),c.setFromAxisAngle(f,t()*6.28),h.set(I,I*(.6+t()*.8),I),l.compose(u,c,h),y.setMatrixAt(d++,l)}y.count=d,y.instanceMatrix.needsUpdate=!0,this.scene.add(y);const T=new Ye({color:11889247,roughness:.9,flatShading:!0}),E=new ta(.6,1.8,5),_=new _i(E,T,200);for(d=0,p=0;d<200&&p++<6e3;){const b=430+(t()-.5)*420,P=820+(t()-.5)*330,R=we(b,P);if(R>-.8||R<-8)continue;const I=.6+t()*2;u.set(b,R+.6,P),c.setFromAxisAngle(f,t()*6.28),h.set(I,I,I),l.compose(u,c,h),_.setMatrixAt(d++,l)}_.count=d,_.instanceMatrix.needsUpdate=!0,this.scene.add(_)}buildMap(){this.mapCanvas=uv(420,this.roadPaths),this.mapTexture=new $n(this.mapCanvas),this.mapTexture.colorSpace=We}buildWeather(){const e=new Ce,n=new Float32Array(2200*3);for(let r=0;r<2200;r++)n[r*3]=(Math.random()-.5)*90,n[r*3+1]=Math.random()*50,n[r*3+2]=(Math.random()-.5)*90;e.setAttribute("position",new Ne(n,3));const i=new Fh({color:10468810,size:.32,transparent:!0,opacity:.5,depthWrite:!1,sizeAttenuation:!0});this.rain=new zh(e,i),this.rain.frustumCulled=!1,this.rain.visible=!1,this.scene.add(this.rain),this.wind=0}setWeather(t){this.weather=t;const e=this.scene.fog,o=t==="rain"?{fog:.0016,sun:.55,hemi:.75,rain:1,storm:0,wind:3}:t==="fog"?{fog:.0045,sun:.5,hemi:.85,rain:0,storm:.2,wind:1}:t==="storm"?{fog:.003,sun:.26,hemi:.55,rain:2,storm:1,wind:8}:{fog:85e-5,sun:1,hemi:1,rain:0,storm:0,wind:0};e.density=o.fog,this.weatherSun=o.sun,this.weatherHemi=o.hemi,this.rain&&(this.rain.visible=o.rain>0,this.rain.material.opacity=o.rain===2?.7:.42,this.rain.material.size=o.rain===2?.24:.3),this.skyUniforms&&(this.skyUniforms.uStorm.value=o.storm),this.waterUniforms&&(this.waterUniforms.uStorm.value=o.storm),this.cloudMat&&(this.cloudMat.opacity=(this.cloudMat.opacity||.5)*(t==="clear"?1:1.25)),this.stormLevel=o.storm,this.wind=o.wind,this.applyWeatherLight()}applyWeatherLight(){this.sun&&(this.sun.intensity*=this.weatherSun||1),this.hemi&&(this.hemi.intensity*=this.weatherHemi||1)}addCollider(t,e,n,i,r=0){this.colliders.push({x:t,z:e,hw:n,hd:i,rot:r,cos:Math.cos(-r),sin:Math.sin(-r)})}addSurface(t,e,n,i,r,a=0){this.surfaces.push({x:t,z:e,hw:n,hd:i,y:r,rot:a,cos:Math.cos(-a),sin:Math.sin(-a)})}surfaceAt(t,e){for(const n of this.surfaces){const i=t-n.x,r=e-n.z,a=i*n.cos-r*n.sin,o=i*n.sin+r*n.cos;if(Math.abs(a)<n.hw&&Math.abs(o)<n.hd)return n.y}return null}groundAt(t,e){const n=we(t,e),i=this.surfaceAt(t,e);return i!==null?Math.max(n,i):n}resolveCollision(t,e){for(const n of this.colliders){const i=t.x-n.x,r=t.z-n.z,a=i*n.cos-r*n.sin,o=i*n.sin+r*n.cos,l=Dt(a,-n.hw,n.hw),c=Dt(o,-n.hd,n.hd);let h=a-l,u=o-c,f=Math.hypot(h,u);if(f<e){f<.001&&(h=1,u=0,f=1);const d=(e-f)/f,p=h*n.cos+u*n.sin,x=-h*n.sin+u*n.cos;t.x+=p*d,t.z+=x*d}}return t}nearBase(t,e,n){for(const i of Vc)if(Math.hypot(t-i.x,e-i.z)<i.r+n)return!0;return!1}nearRoad(t,e,n){for(const i of this.roadPaths)for(let r=0;r<i.points.length;r+=2){const a=i.points[r];if(Math.abs(t-a.x)<n+2&&Math.abs(e-a.z)<n+2&&Math.hypot(t-a.x,e-a.z)<n)return!0}return!1}addBuilding(t,e={}){if(t.position.y===0&&e.ground!==!1){const i=e.x??t.position.x,r=e.z??t.position.z;t.position.y=this.groundAt(i,r)}const n={group:t,hp:e.hp||500,maxHp:e.hp||500,destroyed:!1,x:e.x||0,z:e.z||0,radius:e.radius||14,name:e.name||"STRUCTURE",materials:[],fire:null};return t.traverse(i=>{i.isMesh&&i.material&&n.materials.push(i.material)}),this.buildings.push(n),e.collide!==!1&&this.addCollider(e.x,e.z,e.hw||6,e.hd||6,e.rot||0),this.scene.add(t),n}damageBuilding(t,e){if(t.destroyed)return!1;t.hp-=e;const n=Dt(t.hp/t.maxHp,0,1);for(const i of t.materials)i.color&&i.color.setScalar(.35+.65*n);if(t.hp<=0){t.destroyed=!0,t.hp=0,t.group.rotation.z+=(Math.random()-.5)*.06,t.group.position.y-=.4;for(const i of t.materials)i.color&&i.color.setHex(2302752);return!0}return!1}nearestBuilding(t,e,n=30){let i=null,r=n*n;for(const a of this.buildings){if(a.destroyed)continue;const o=(a.x-t)**2+(a.z-e)**2;o<r&&(r=o,i=a)}return i}update(t,e,n,i){if(this.sky&&i&&this.sky.position.copy(i.position),this.clouds&&i&&(this.clouds.position.x=i.position.x,this.clouds.position.z=i.position.z),this.waterUniforms&&(this.waterUniforms.uTime.value=e),this.cloudTex&&(this.cloudTex.offset.x=e*9e-4%1,this.cloudTex.offset.y=e*4e-4%1),n&&this.sun&&(this.sun.position.copy(n).addScaledVector(this.sunDir,210),this.sun.target.position.copy(n),this.sun.target.updateMatrixWorld()),this.rain&&this.rain.visible&&i){const r=this.rain.geometry.attributes.position.array,a=r.length/3,o=this.weather==="storm"?65:40;for(let l=0;l<a;l++)r[l*3+1]-=t*o,r[l*3]+=t*(this.wind||0)*.4,r[l*3+1]<-4&&(r[l*3]=(Math.random()-.5)*90,r[l*3+1]=42+Math.random()*20,r[l*3+2]=(Math.random()-.5)*90);this.rain.geometry.attributes.position.needsUpdate=!0,this.rain.position.set(i.position.x,0,i.position.z)}if(this.dynamicLights)for(const r of this.dynamicLights)r.userData.blink&&(r.material.opacity=Math.sin(e*3+r.userData.phase)>.4?1:.15)}setQuality(t){if(this.quality=t,this.sun){const e=t==="low"?1024:2048;this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.sun.castShadow=t!=="low"}}mapPoint(t,e,n){return[(t+Wn)/ee*n,(e+Wn)/ee*n]}}function Yi(){return new Promise(s=>setTimeout(s,0))}function xu(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new $n(s)}const xv=`
attribute float size; attribute vec3 pcolor; attribute float alpha;
varying vec3 vColor; varying float vAlpha;
void main(){
  vColor = pcolor; vAlpha = alpha;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = size * (420.0 / max(1.0, -mv.z));
  gl_Position = projectionMatrix * mv;
}`,vv=`
uniform sampler2D map;
varying vec3 vColor; varying float vAlpha;
void main(){
  vec4 t = texture2D(map, gl_PointCoord);
  if(t.a < .01) discard;
  gl_FragColor = vec4(vColor, t.a * vAlpha);
}`;class eh{constructor(t,e,n=!1){this.max=e,this.items=[],this.geo=new Ce,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.siz=new Float32Array(e),this.alp=new Float32Array(e),this.geo.setAttribute("position",new Ne(this.pos,3).setUsage(Zi)),this.geo.setAttribute("pcolor",new Ne(this.col,3).setUsage(Zi)),this.geo.setAttribute("size",new Ne(this.siz,1).setUsage(Zi)),this.geo.setAttribute("alpha",new Ne(this.alp,1).setUsage(Zi));const i=new Un({uniforms:{map:{value:xu()}},vertexShader:xv,fragmentShader:vv,transparent:!0,depthWrite:!1,blending:n?ts:ji});this.points=new zh(this.geo,i),this.points.frustumCulled=!1,this.points.renderOrder=6,t.add(this.points)}spawn(t,e,n,i,r,a,o,l,c,h=0,u=.98){this.items.length>=this.max&&this.items.shift(),this.items.push({x:t,y:e,z:n,vx:i,vy:r,vz:a,size:o,color:l,life:c,maxLife:c,grow:h,drag:u})}update(t){const e=this.items;for(let i=e.length-1;i>=0;i--){const r=e[i];if(r.life-=t,r.life<=0){e.splice(i,1);continue}r.vy+=r.grow*.35*t,r.vx*=r.drag,r.vy*=r.drag,r.vz*=r.drag,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.size+=r.grow*t}const n=e.length;for(let i=0;i<n;i++){const r=e[i];this.pos[i*3]=r.x,this.pos[i*3+1]=r.y,this.pos[i*3+2]=r.z,this.col[i*3]=r.color.r,this.col[i*3+1]=r.color.g,this.col[i*3+2]=r.color.b,this.siz[i]=Math.max(.05,r.size),this.alp[i]=Math.max(0,Math.min(1,r.life/r.maxLife*.85))}this.geo.setDrawRange(0,n),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.pcolor.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0,this.geo.attributes.alpha.needsUpdate=!0}}class _v{constructor(t){this.scene=t,this.smokePool=new eh(t,420,!1),this.firePool=new eh(t,320,!0),this.tracers=[];const e=new Ce;this.tracerPos=new Float32Array(320*3),this.tracerCol=new Float32Array(320*3),e.setAttribute("position",new Ne(this.tracerPos,3).setUsage(Zi)),e.setAttribute("color",new Ne(this.tracerCol,3).setUsage(Zi)),this.tracerGeo=e,this.tracerLines=new Xd(e,new Oh({vertexColors:!0,transparent:!0,opacity:.9,blending:ts,depthWrite:!1})),this.tracerLines.frustumCulled=!1,t.add(this.tracerLines),this.flashes=[];const n=xu();for(let i=0;i<10;i++){const r=new Qr({map:n,color:16761962,transparent:!0,blending:ts,depthWrite:!1,opacity:0}),a=new nl(r);a.scale.setScalar(1),a.visible=!1,t.add(a),this.flashes.push({sp:a,life:0})}this.waves=[];for(let i=0;i<6;i++){const r=new se(new hl(.6,1,28),new en({color:16764565,transparent:!0,opacity:0,side:an,depthWrite:!1,blending:ts}));r.rotation.x=-Math.PI/2,r.visible=!1,t.add(r),this.waves.push({mesh:r,life:0,max:1,scale:1})}this.lights=[];for(let i=0;i<4;i++){const r=new eu(16751178,0,60,2);t.add(r),this.lights.push({light:r,life:0,max:1})}this.decals=[];for(let i=0;i<40;i++){const r=new se(new ln(.45,.45),new en({color:1118481,transparent:!0,opacity:0,depthWrite:!1}));r.visible=!1,t.add(r),this.decals.push({mesh:r,life:0})}this.decalIndex=0}tracer(t,e,n=16764040){this.tracers.push({a:t.clone(),b:e.clone(),life:.09,color:new Lt(n)}),this.tracers.length>150&&this.tracers.shift()}muzzle(t,e,n=1){const i=this.flashes.find(r=>r.life<=0)||this.flashes[0];i.life=.06,i.max=.06,i.sp.position.copy(t),i.sp.visible=!0,i.sp.scale.setScalar(.9*n),i.sp.material.opacity=1}smoke(t,e=1,n=1.4,i=9145220){const r=new Lt(i);r.offsetHSL(0,0,(Math.random()-.5)*.1),this.smokePool.spawn(t.x+ut(-.3,.3),t.y,t.z+ut(-.3,.3),ut(-.4,.4),ut(.4,1.2),ut(-.4,.4),e*1.4,r,n*ut(.8,1.3),e*1.1,.97)}fire(t,e=1){const n=new Lt().setHSL(ut(.03,.1),1,ut(.5,.66));this.firePool.spawn(t.x,t.y,t.z,ut(-.6,.6),ut(1.4,3),ut(-.6,.6),e*.8,n,ut(.25,.55),e*1.4,.96)}dust(t,e=1,n=11114354){const i=new Lt(n);this.smokePool.spawn(t.x,t.y+.1,t.z,ut(-1.4,1.4),ut(.6,2.4),ut(-1.4,1.4),e*.7,i,ut(.5,1.1),e*1.4,.94)}sparks(t,e=8,n=16759654){for(let i=0;i<e;i++){const r=new Lt(n);this.firePool.spawn(t.x,t.y,t.z,ut(-5,5),ut(1,6),ut(-5,5),ut(.08,.2),r,ut(.2,.5),-.2,.96)}}blood(t){this.smokePool.spawn(t.x,t.y,t.z,ut(-.4,.4),ut(.3,1),ut(-.4,.4),.35,new Lt(7557192),.5,.7,.96)}explosion(t,e=1,n=!1){const i=Math.floor(14*e);for(let o=0;o<i;o++){const l=new Lt().setHSL(ut(.02,.12),1,ut(.5,.7));this.firePool.spawn(t.x+ut(-1,1)*e,t.y+ut(0,1.4)*e,t.z+ut(-1,1)*e,ut(-4,4)*e,ut(2,9)*e,ut(-4,4)*e,ut(.6,1.6)*e,l,ut(.3,.8),e*1.5,.93)}for(let o=0;o<i;o++)this.smokePool.spawn(t.x+ut(-1.5,1.5)*e,t.y+ut(.2,2)*e,t.z+ut(-1.5,1.5)*e,ut(-1.5,1.5),ut(1.6,4),ut(-1.5,1.5),ut(1.2,2.4)*e,new Lt(n?14148834:4012854),ut(1.4,3),e*1.2,.96);this.sparks(t,Math.floor(10*e));const r=this.waves.find(o=>o.life<=0)||this.waves[0];r.life=.55,r.max=.55,r.scale=e*10,r.mesh.position.copy(t),r.mesh.position.y+=.2,r.mesh.visible=!0;const a=this.lights.find(o=>o.life<=0)||this.lights[0];a.life=.4,a.max=.4,a.light.position.copy(t),a.light.position.y+=2,a.light.intensity=40*e,this.shake=Math.min(1,(this.shake||0)+.25*e)}impact(t,e,n="ground"){n==="ground"?this.dust(t,.6):n==="metal"?this.sparks(t,5,16769184):this.dust(t,.4,10197132)}decal(t,e){const n=this.decals[this.decalIndex++%this.decals.length];n.life=14,n.mesh.visible=!0,n.mesh.material.opacity=.75,n.mesh.position.copy(t).addScaledVector(e,.05),n.mesh.lookAt(t.clone().add(e))}update(t){this.smokePool.update(t),this.firePool.update(t);for(let n=this.tracers.length-1;n>=0;n--)this.tracers[n].life-=t,this.tracers[n].life<=0&&this.tracers.splice(n,1);const e=Math.min(this.tracers.length,160);for(let n=0;n<e;n++){const i=this.tracers[n],r=n*6;this.tracerPos[r]=i.a.x,this.tracerPos[r+1]=i.a.y,this.tracerPos[r+2]=i.a.z,this.tracerPos[r+3]=i.b.x,this.tracerPos[r+4]=i.b.y,this.tracerPos[r+5]=i.b.z,this.tracerCol[r]=i.color.r,this.tracerCol[r+1]=i.color.g,this.tracerCol[r+2]=i.color.b,this.tracerCol[r+3]=i.color.r,this.tracerCol[r+4]=i.color.g,this.tracerCol[r+5]=i.color.b}this.tracerGeo.setDrawRange(0,e*2),this.tracerGeo.attributes.position.needsUpdate=!0,this.tracerGeo.attributes.color.needsUpdate=!0;for(const n of this.flashes)n.life>0&&(n.life-=t,n.sp.material.opacity=Math.max(0,n.life/n.max),n.sp.scale.setScalar(.8+(1-n.life/n.max)*1.2),n.life<=0&&(n.sp.visible=!1));for(const n of this.waves)if(n.life>0){n.life-=t;const i=1-n.life/n.max;n.mesh.scale.setScalar(.4+i*n.scale),n.mesh.material.opacity=(1-i)*.55,n.life<=0&&(n.mesh.visible=!1)}for(const n of this.lights)n.life>0&&(n.life-=t,n.light.intensity=Math.max(0,n.life/n.max)*45,n.life<=0&&(n.light.intensity=0));for(const n of this.decals)n.life>0&&(n.life-=t,n.life<2&&(n.mesh.material.opacity=n.life/2*.75),n.life<=0&&(n.mesh.visible=!1));this.shake=Math.max(0,(this.shake||0)-t*2.2)}}class yv{constructor(){this.ctx=null,this.ready=!1,this.master=null,this.musicGain=null,this.sfx=null,this.vol=.8,this.musicVol=.35,this.radioOn=!0,this.engine=null,this.rotor=null,this.ambience=null,this.lastFoot=0,this.lastRadio=0,this.phrases=["Вижу противника, квадрат два-семь.","Цель захвачена. Держим позицию.","Нужна поддержка у гавани.","Танк противника на восточном направлении.","Вертушка заходит с юга.","Перезарядка, прикройте меня!","Авианосец на связи, курс прежний.","Раненый боец, нужен медик.","Противник на точке Чарли.","Огонь по готовности.","Отходим к побережью."],this.phraseIdx=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.vol,this.master.connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=1,this.sfx.connect(this.master),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicVol*.55,this.musicGain.connect(this.master),this.ready=!0,this.makeNoise(),this.startAmbience(),this.startMusic(),this.setVolumes(this.vol,this.musicVol)}catch(t){console.warn("audio init failed",t)}}setVolumes(t,e){this.vol=t,this.musicVol=e,this.master&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05),this.musicGain&&this.musicGain.gain.setTargetAtTime(e*.5,this.ctx.currentTime,.1)}makeNoise(){const t=this.ctx.sampleRate*2,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let i=0;i<t;i++)n[i]=Math.random()*2-1;this.noise=e}noiseSource(t=!0){const e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=t,e}startAmbience(){if(!this.ctx)return;const t=this.noiseSource(),e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=380;const n=this.ctx.createGain();n.gain.value=.06;const i=this.ctx.createOscillator();i.frequency.value=.11;const r=this.ctx.createGain();r.gain.value=.035,i.connect(r),r.connect(n.gain),t.connect(e),e.connect(n),n.connect(this.master),t.start(),i.start();const a=this.noiseSource(),o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=520,o.Q.value=.4;const l=this.ctx.createGain();l.gain.value=.018,a.connect(o),o.connect(l),l.connect(this.master),a.start(),this.ambience={ocean:n,wind:l}}startMusic(){if(!this.ctx)return;const t=this.ctx.createOscillator();t.type="sine",t.frequency.value=55;const e=this.ctx.createOscillator();e.type="sine",e.frequency.value=82.5;const n=this.ctx.createOscillator();n.type="triangle",n.frequency.value=110,n.detune.value=7;const i=this.ctx.createGain();i.gain.value=.045;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=420,t.connect(r),e.connect(r),n.connect(r),r.connect(i),i.connect(this.musicGain),t.start(),e.start(),n.start();const a=this.ctx.createOscillator();a.frequency.value=.07;const o=this.ctx.createGain();o.gain.value=.02,a.connect(o),o.connect(i.gain),a.start(),this.musicNodes={o1:t,o2:e,o3:n,g:i}}setMusicDuck(t){this.musicGain&&this.musicGain.gain.setTargetAtTime(this.musicVol*.5*t,this.ctx.currentTime,.5)}gun(t,e=1,n=!1){if(!this.ready)return;const i=this.ctx.currentTime,r=this.noiseSource(!1),a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=n?500:1200,a.Q.value=n?1.5:.7;const o=this.ctx.createGain();if(o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(.22*e,i+.004),o.gain.exponentialRampToValueAtTime(.001,i+(n?.35:.12)),r.connect(a),a.connect(o),o.connect(this.sfx),r.start(i),r.stop(i+.4),!n){const l=this.ctx.createOscillator();l.type="square",l.frequency.setValueAtTime(140,i),l.frequency.exponentialRampToValueAtTime(50,i+.07);const c=this.ctx.createGain();c.gain.setValueAtTime(.08*e,i),c.gain.exponentialRampToValueAtTime(.001,i+.08),l.connect(c),c.connect(this.sfx),l.start(i),l.stop(i+.09)}}boom(t,e=1){if(!this.ready)return;const n=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="sine",i.frequency.setValueAtTime(90,n),i.frequency.exponentialRampToValueAtTime(24,n+.8);const r=this.ctx.createGain();r.gain.setValueAtTime(.5*e,n),r.gain.exponentialRampToValueAtTime(.001,n+1.2),i.connect(r),r.connect(this.sfx),i.start(n),i.stop(n+1.2);const a=this.noiseSource(!1),o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=900;const l=this.ctx.createGain();l.gain.setValueAtTime(.5*e,n),l.gain.exponentialRampToValueAtTime(.001,n+1.4),a.connect(o),o.connect(l),l.connect(this.sfx),a.start(n),a.stop(n+1.5)}explosion(t=0){const e=Math.max(.05,Math.min(1,1-t/500));this.boom(null,e)}footstep(){if(!this.ready)return;const t=this.ctx.currentTime;if(t-this.lastFoot<.25)return;this.lastFoot=t;const e=this.noiseSource(!1),n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=260+Math.random()*140;const i=this.ctx.createGain();i.gain.setValueAtTime(.12,t),i.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(n),n.connect(i),i.connect(this.sfx),e.start(t),e.stop(t+.12)}click(){if(!this.ready)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="square",e.frequency.value=780;const n=this.ctx.createGain();n.gain.setValueAtTime(.03,t),n.gain.exponentialRampToValueAtTime(.001,t+.04),e.connect(n),n.connect(this.sfx),e.start(t),e.stop(t+.05)}reload(){if(!this.ready)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=this.ctx.createOscillator();n.type="square",n.frequency.value=220+e*90;const i=this.ctx.createGain();i.gain.setValueAtTime(.04,t+e*.16),i.gain.exponentialRampToValueAtTime(.001,t+e*.16+.07),n.connect(i),i.connect(this.sfx),n.start(t+e*.16),n.stop(t+e*.16+.08)}}hit(t=!1){if(!this.ready)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.value=t?880:520;const i=this.ctx.createGain();i.gain.setValueAtTime(.07,e),i.gain.exponentialRampToValueAtTime(.001,e+.12),n.connect(i),i.connect(this.sfx),n.start(e),n.stop(e+.13)}alarm(){if(!this.ready)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.value=620;const i=this.ctx.createGain();i.gain.setValueAtTime(.05,t+e*.18),i.gain.exponentialRampToValueAtTime(.001,t+e*.18+.14),n.connect(i),i.connect(this.sfx),n.start(t+e*.18),n.stop(t+e*.18+.15)}}setEngine(t,e,n){if(!this.ready)return;if(!this.engine){const a=this.ctx.createOscillator();a.type="sawtooth",a.frequency.value=40;const o=this.ctx.createOscillator();o.type="square",o.frequency.value=20;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=240;const c=this.ctx.createGain();c.gain.value=0,a.connect(l),o.connect(l),l.connect(c),c.connect(this.sfx),a.start(),o.start(),this.engine={o:a,o2:o,lp:l,g:c,kind:null}}if(!t){this.engine.g.gain.setTargetAtTime(0,this.ctx.currentTime,.15),this.engine.kind=null;return}if(this.engine.kind!==t){this.engine.kind=t;const a=t==="tank"?34:t==="truck"?52:t==="jet"?180:t==="heli"?70:60;this.engine.o.frequency.setTargetAtTime(a,this.ctx.currentTime,.2),this.engine.o2.frequency.setTargetAtTime(a/2,this.ctx.currentTime,.2)}const i=this.ctx.currentTime,r=.045+Math.abs(e)*.07+n*.03;this.engine.g.gain.setTargetAtTime(r,i,.12),this.engine.o.frequency.setTargetAtTime((this.engine.kind==="jet"?160:45)+n*(this.engine.kind==="jet"?260:70),i,.2),this.engine.lp.frequency.setTargetAtTime(220+n*500,i,.2)}stopEngine(){this.engine&&(this.engine.g.gain.setTargetAtTime(0,this.ctx.currentTime,.2),this.engine.kind=null)}setRotor(t,e=1){if(this.ready){if(t&&!this.rotor){const n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.value=11;const i=this.ctx.createOscillator();i.type="sine",i.frequency.value=22;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=300;const a=this.ctx.createGain();a.gain.value=0,n.connect(r),i.connect(r),r.connect(a),a.connect(this.sfx),n.start(),i.start(),this.rotor={o:n,o2:i,g:a}}this.rotor&&(this.rotor.g.gain.setTargetAtTime(t?.06*e:0,this.ctx.currentTime,.2),this.rotor.o.frequency.setTargetAtTime(9+e*5,this.ctx.currentTime,.3))}}radio(t=!1){if(!this.ready||!this.radioOn)return;const e=this.ctx.currentTime;if(!t&&e-this.lastRadio<9)return;this.lastRadio=e;const n=this.noiseSource(!1),i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=1800,i.Q.value=2;const r=this.ctx.createGain();if(r.gain.setValueAtTime(.03,e),r.gain.exponentialRampToValueAtTime(.001,e+.25),n.connect(i),i.connect(r),r.connect(this.sfx),n.start(e),n.stop(e+.3),"speechSynthesis"in window)try{const a=new SpeechSynthesisUtterance(this.phrases[this.phraseIdx++%this.phrases.length]);a.lang="ru-RU",a.volume=Math.min(.4,this.vol*.45),a.rate=1.15,a.pitch=.75,speechSynthesis.speak(a)}catch{}}radioText(){return this.phrases[this.phraseIdx%this.phrases.length]}}const Wa=s=>document.getElementById(s),bs={blue:"#4b9fe8",red:"#e8614f",neutral:"#9aa6a6"};class Mv{constructor(t){this.game=t,this.el={};for(const e of["blue-tickets","red-tickets","blue-flags","red-flags","blue-fill","red-fill","match-timer","match-mode","capture-hud","cap-name","cap-fill","cap-status","cap-blue","cap-red","killfeed","objective-text","objective-sub","radio-feed","hp-fill","hp-val","stam-fill","weapon-block","w-name","w-mag","w-reserve","w-mode","vehicle-block","v-name","v-speed","v-hp","v-alt","v-alt-wrap","v-hint","interact","interact-text","notify","capture-toast","toast-title","toast-sub","spectate","replay-banner","replay-time","perf-fps","perf-ms","perf-dev","crosshair","vehicle-reticle","hud-team","hud-name","hud-role","squad-size","role-tag","mini-grid","minimap","tac-map","tac-objectives","tac-blue","tac-red","tac-vehicle-count","tac-selected","perf"])this.el[e]=Wa(e);this.mini=this.el.minimap.getContext("2d"),this.tac=this.el["tac-map"].getContext("2d"),this.tacZoom=1,this.hudT=0,this.miniT=0,this.tacT=0,this.kills=[],this.radios=[],this.toastT=0,this.notifyT=0,this.hitT=0,this.objectiveRows=""}setPerf(t,e,n){this.el["perf-fps"].textContent=t,this.el["perf-fps"].style.color=t>=50?"#65c88a":t>=30?"#e9b95a":"#e8614f",this.el["perf-ms"].textContent=e,this.el["perf-dev"].textContent=n||"AUTO"}kill(t,e,n,i,r,a){const o=`<b class="${e}">${t}</b>`,l=`<b class="${i}">${n}</b>`,c=`<div class="kf" ${a?'style="border-left-color:#e9b95a"':""}>${o} <span style="color:#5d7078">▸ ${r}</span> ${l}</div>`;this.kills.unshift({html:c,t:this.game.time}),this.kills.length>6&&this.kills.pop(),this.el.killfeed.innerHTML=this.kills.map(h=>h.html).join("")}radio(t){this.radios.unshift({text:t,t:this.game.time}),this.radios.length>4&&this.radios.pop(),this.el["radio-feed"].innerHTML=this.radios.map(e=>`<div class="radio-msg">${e.text}</div>`).join("")}notify(t,e=2.2){this.el.notify.textContent=t,this.el.notify.classList.add("show"),this.notifyT=e}toast(t,e){this.el["toast-title"].textContent=`${t} ${e==="neutral"?"NEUTRALIZED":"CAPTURED"}`,this.el["toast-sub"].textContent=e==="neutral"?"CAPTURE POINT CONTESTED":e==="blue"?"BLUE FEDERATION":"RED COALITION",this.el["toast-sub"].style.color=bs[e]||"#e9b95a",this.el["capture-toast"].classList.remove("hidden"),this.toastT=3}hit(t=!1){const e=Wa("hitmarker");if(!e)return;e.classList.add(t?"kill":"hit");const n=Wa("crosshair-hit");n&&(n.style.opacity="1",setTimeout(()=>n.style.opacity="0",90)),setTimeout(()=>e.classList.remove("hit","kill"),130)}update(t){const e=this.game,n=e.player,i=e.match;if(this.hudT-=t,this.miniT-=t,this.tacT-=t,this.toastT>0&&(this.toastT-=t,this.toastT<=0&&this.el["capture-toast"].classList.add("hidden")),this.notifyT>0&&(this.notifyT-=t,this.notifyT<=0&&this.el.notify.classList.remove("show")),this.hudT>0){this.drawMinimap(t);return}if(this.hudT=.1,i){this.el["blue-tickets"].textContent=Math.max(0,Math.ceil(i.blueTickets)),this.el["red-tickets"].textContent=Math.max(0,Math.ceil(i.redTickets));const a=e.capturePoints.filter(l=>e.captureState[l.id].owner==="blue").length,o=e.capturePoints.filter(l=>e.captureState[l.id].owner==="red").length;this.el["blue-flags"].textContent=a,this.el["red-flags"].textContent=o,this.el["blue-fill"].style.width=Dt(i.blueTickets/i.startTickets*100,0,100)+"%",this.el["red-fill"].style.width=Dt(i.redTickets/i.startTickets*100,0,100)+"%",this.el["match-timer"].textContent=Ns(e.matchTime),this.el["match-mode"].textContent=i.mode==="sandbox"?"SANDBOX":i.mode==="testing"?"TEST RANGE":"CONQUEST"}if(n){const a=n.health<35;this.el["hp-fill"].style.width=Dt(n.health,0,100)+"%",this.el["hp-fill"].parentElement.classList.toggle("low",a),this.el["hp-val"].textContent=Math.max(0,Math.ceil(n.health)),this.el["stam-fill"].style.width=Dt(n.stamina,0,100)+"%",this.el["hud-team"].className="dot-mini "+(n.team==="red"?"red":""),this.el["hud-name"].textContent=n.name,this.el["hud-role"].textContent=(n.role||"rifleman").toUpperCase(),this.el["squad-size"].textContent="SQUAD "+(n.squadSize||1),this.el["role-tag"].textContent=(n.role||"rifleman").toUpperCase();const o=(h=>h.charAt(0).toUpperCase()+h.slice(1))(n.role||"rifleman");this.el["hud-role"].textContent=o,this.el["role-tag"].textContent=o;const l=n.inVehicle;if(this.el["weapon-block"].classList.toggle("hidden",!!l),this.el["vehicle-block"].classList.toggle("hidden",!l),this.el.crosshair.style.opacity=l?"0":"1",this.el["vehicle-reticle"].classList.toggle("hidden",!l||n.inVehicle.type==="jet"||n.inVehicle.type==="heli"||n.inVehicle.type==="boat"),!l)this.el["w-name"].textContent=n.weaponName||"AR-14 CARBINE",this.el["w-mag"].textContent=n.ammo??0,this.el["w-reserve"].textContent=n.reserve??0,this.el["w-mode"].textContent=n.reloading?"RELOADING":n.aiming?"SEMI · ADS":"AUTO",this.el["weapon-block"].classList.toggle("reloading",!!n.reloading),this.el.crosshair.classList.toggle("ads",!!n.aiming);else{const h=l;this.el["v-name"].textContent=h.name,this.el["v-speed"].textContent=Math.round(Math.abs(h.speed)*3.6),this.el["v-hp"].textContent=Math.max(0,Math.ceil(h.hp/h.maxHp*100));const u=Math.max(0,Math.round(h.pos.y));this.el["v-alt"].textContent=u,this.el["v-alt-wrap"].style.display=h.type==="jet"||h.type==="heli"?"flex":"none",this.el["v-hint"].textContent=h.type==="jet"?"W/S PITCH · A/D ROLL · SHIFT THROTTLE · L GEAR":h.type==="heli"?"SPACE/CTRL COLLECTIVE · W/S FORWARD · A/D TURN":h.type==="boat"?"W/S THROTTLE · A/D STEER · LMB FIRE":"W/S THROTTLE · A/D STEER · MOUSE AIM · LMB FIRE"}this.el.spectate.classList.toggle("hidden",!n.dead&&!e.spectating),e.replay?(this.el["replay-banner"].classList.remove("hidden"),this.el["replay-time"].textContent=e.replay.t.toFixed(1)+"s",this.el["replay-banner"].querySelector("span:last-child").textContent="CRASH REPLAY · "+Math.max(0,5-e.replay.t).toFixed(1)+"s"):this.el["replay-banner"].classList.add("hidden"),e.interactVehicle&&!l?(this.el.interact.classList.remove("hidden"),this.el["interact-text"].textContent=`ENTER ${e.interactVehicle.name}`):l?(this.el.interact.classList.remove("hidden"),this.el["interact-text"].textContent="EXIT VEHICLE"):this.el.interact.classList.add("hidden");const c=e.currentObjective();c&&(this.el["objective-text"].textContent=c.title,this.el["objective-sub"].textContent=c.sub)}const r=e.zoneNearPlayer();if(r){this.el["capture-hud"].classList.remove("hidden"),this.el["cap-name"].textContent=r.name;const a=e.captureState[r.id],o=e.zoneCounts[r.id]||{blue:0,red:0};let l=a.progress,c=bs[a.captureTeam||a.owner];a.contested&&(c="#e9b95a"),this.el["cap-fill"].style.width=Dt(l,0,100)+"%",this.el["cap-fill"].style.background=`linear-gradient(90deg,rgba(255,255,255,.15),${c})`,this.el["cap-status"].textContent=a.contested?"CONTESTED":a.owner==="neutral"?"NEUTRAL":`${a.owner.toUpperCase()} HELD`,this.el["cap-blue"].textContent=`${o.blue} BLUE`,this.el["cap-red"].textContent=`${o.red} RED`}else this.el["capture-hud"].classList.add("hidden");this.drawMinimap(t),e.mapOpen&&this.drawTactical()}drawMinimap(){if(this.miniT>0)return;this.miniT=.12;const t=this.game;if(!t.player||!t.world.mapCanvas)return;const e=this.mini,n=240,i=n/2,r=720,a=t.world.mapCanvas,o=a.width/ee,l=r*o,c=t.player,h=((c.inVehicle?c.inVehicle.pos.x:c.pos.x)+ee/2)/ee*a.width,u=((c.inVehicle?c.inVehicle.pos.z:c.pos.z)+ee/2)/ee*a.height;e.clearRect(0,0,n,n),e.save(),e.beginPath(),e.arc(i,i,i-2,0,7),e.clip(),e.fillStyle="#061014",e.fillRect(0,0,n,n),e.drawImage(a,h-l/2,u-l/2,l,l,0,0,n,n);const f=n/r,d=(v,M)=>[i+(v-(c.inVehicle?c.inVehicle.pos.x:c.pos.x))*f,i+(M-(c.inVehicle?c.inVehicle.pos.z:c.pos.z))*f];for(const v of t.capturePoints){const[M,y]=d(v.x,v.z);if(M<-40||M>n+40||y<-40||y>n+40)continue;const T=bs[t.captureState[v.id].owner];e.beginPath(),e.arc(M,y,v.r*f,0,7),e.fillStyle=T+"26",e.fill(),e.strokeStyle=T,e.lineWidth=1.5,e.stroke(),e.beginPath(),e.arc(M,y,4,0,7),e.fillStyle=T,e.fill(),e.font='bold 8px "Courier New"',e.fillStyle="#eaf2f4",e.textAlign="center",e.fillText(v.id,M,y-v.r*f-3)}for(const v of t.vehicles){if(v.destroyed||v.team!==t.player.team&&Math.hypot(v.pos.x-(c.inVehicle?c.inVehicle.pos.x:c.pos.x),v.pos.z-(c.inVehicle?c.inVehicle.pos.z:c.pos.z))>420)continue;const[M,y]=d(v.pos.x,v.pos.z);M<0||M>n||y<0||y>n||(e.save(),e.translate(M,y),e.rotate(-v.yaw),e.fillStyle=v.team==="blue"?"#6fc0ff":"#ff7a63",e.fillRect(-2.5,-2.5,5,5),e.restore())}for(const v of t.soldiers){if(v.dead||v.hidden||v.team!==t.player.team&&Math.hypot(v.pos.x-c.pos.x,v.pos.z-c.pos.z)>150)continue;const[M,y]=d(v.pos.x,v.pos.z);M<0||M>n||y<0||y>n||(e.beginPath(),e.arc(M,y,v.isPlayer?3.5:1.6,0,7),e.fillStyle=v.team==="blue"?"#9fd8ff":"#ff9a86",e.fill())}const[p,x]=d(c.inVehicle?c.inVehicle.pos.x:c.pos.x,c.inVehicle?c.inVehicle.pos.z:c.pos.z);e.save(),e.translate(p,x),e.rotate(-(c.inVehicle?c.inVehicle.yaw:c.yaw)),e.beginPath(),e.moveTo(0,-7),e.lineTo(5,5),e.lineTo(0,2),e.lineTo(-5,5),e.closePath(),e.fillStyle="#ffffff",e.fill(),e.strokeStyle="#0a1418",e.lineWidth=1,e.stroke(),e.restore(),e.restore(),c.inVehicle&&d(c.inVehicle.pos.x,c.inVehicle.pos.z),e.strokeStyle="rgba(160,200,215,.25)",e.lineWidth=1;for(let v=0;v<24;v++){const M=v/24*6.283;e.beginPath(),e.moveTo(i+Math.cos(M)*(i-6),i+Math.sin(M)*(i-6)),e.lineTo(i+Math.cos(M)*(i-2),i+Math.sin(M)*(i-2)),e.stroke()}const g=Math.floor((c.pos.x+ee/2)/170),m=Math.floor((c.pos.z+ee/2)/170);this.el["mini-grid"].textContent=`GRID ${g}.${String.fromCharCode(65+m%26)}`}drawTactical(){if(this.tacT>0)return;this.tacT=.1;const t=this.game,e=this.tac,n=this.el["tac-map"],i=n.width,r=n.height;e.clearRect(0,0,i,r),e.fillStyle="#04090c",e.fillRect(0,0,i,r);const a=t.world.mapCanvas,o=Math.min(i,r)*.92*this.tacZoom,l=(i-o)/2,c=(r-o)/2;e.imageSmoothingEnabled=!0,e.drawImage(a,l,c,o,o),e.strokeStyle="rgba(120,180,200,.1)",e.lineWidth=1;for(let v=1;v<10;v++)e.beginPath(),e.moveTo(l+o*v/10,c),e.lineTo(l+o*v/10,c+o),e.stroke(),e.beginPath(),e.moveTo(l,c+o*v/10),e.lineTo(l+o,c+o*v/10),e.stroke();const h=(v,M)=>[l+(v+ee/2)/ee*o,c+(M+ee/2)/ee*o];for(const v of t.capturePoints){const M=t.captureState[v.id],[y,T]=h(v.x,v.z),E=bs[M.owner],_=v.r/ee*o;e.beginPath(),e.arc(y,T,Math.max(10,_),0,7),e.fillStyle=E+"20",e.fill(),e.strokeStyle=E,e.lineWidth=2,e.stroke(),e.beginPath(),e.arc(y,T,Math.max(10,_),-Math.PI/2,-Math.PI/2+Math.PI*2*M.progress/100),e.strokeStyle=E,e.lineWidth=3,e.stroke(),e.fillStyle=E,e.fillRect(y-4,T-15,8,8),e.strokeStyle="#071014",e.strokeRect(y-4,T-15,8,8),e.font='bold 9px "Courier New"',e.fillStyle="#dce8ec",e.textAlign="center",e.fillText(v.id,y,T-18),e.font='8px "Courier New"',e.fillStyle="rgba(210,228,235,.85)",e.fillText(v.name,y,T+Math.max(10,_)+12),M.contested&&(e.fillStyle="#e9b95a",e.font='bold 7px "Courier New"',e.fillText("CONTESTED",y,T+Math.max(10,_)+21))}for(const v of t.vehicles){if(v.destroyed)continue;const[M,y]=h(v.pos.x,v.pos.z);e.fillStyle=v.team==="blue"?"#72c5ff":"#ff8a70",e.save(),e.translate(M,y),e.rotate(-v.yaw),e.fillRect(-3,-3,6,6),e.restore()}for(const v of t.soldiers){if(v.dead||v.hidden)continue;const[M,y]=h(v.pos.x,v.pos.z);v.isPlayer||(e.beginPath(),e.arc(M,y,v.team===t.player.team?2:2.4,0,7),e.fillStyle=v.team==="blue"?"#9fd8ff":"#ff9a86",e.fill())}const u=t.world.carrier;if(u){const[v,M]=h(u.center.x,u.center.z);e.save(),e.translate(v,M),e.fillStyle="#e9b95a",e.fillRect(-9,-22,18,44),e.strokeStyle="#071014",e.lineWidth=2,e.strokeRect(-9,-22,18,44),e.fillStyle="#071014",e.fillRect(-2,-18,4,20),e.restore()}if(t.player&&!t.player.inVehicle){const[v,M]=h(t.player.pos.x,t.player.pos.z);e.save(),e.translate(v,M),e.rotate(-t.player.yaw),e.beginPath(),e.moveTo(0,-9),e.lineTo(6,6),e.lineTo(0,3),e.lineTo(-6,6),e.closePath(),e.fillStyle="#fff",e.fill(),e.strokeStyle="#071014",e.lineWidth=1.5,e.stroke(),e.restore()}else if(t.player?.inVehicle){const v=t.player.inVehicle,[M,y]=h(v.pos.x,v.pos.z);e.save(),e.translate(M,y),e.rotate(-v.yaw),e.beginPath(),e.moveTo(0,-10),e.lineTo(7,7),e.lineTo(0,3),e.lineTo(-7,7),e.closePath(),e.fillStyle="#fff",e.fill(),e.strokeStyle="#071014",e.lineWidth=1.5,e.stroke(),e.restore()}e.font='9px "Courier New"',e.fillStyle="rgba(150,180,190,.6)",e.textAlign="left",e.fillText("N ↑   RAVEN ARCHIPELAGO   //   SCALE 1:"+Math.round(9e3/this.tacZoom),16,r-14);const f=t.soldiers.filter(v=>v.team==="blue"&&!v.dead).length,d=t.soldiers.filter(v=>v.team==="red"&&!v.dead).length;this.el["tac-blue"].textContent=f,this.el["tac-red"].textContent=d;const p=t.vehicles.filter(v=>v.team==="blue"&&!v.destroyed).length,x=t.vehicles.filter(v=>v.team==="red"&&!v.destroyed).length;this.el["tac-vehicle-count"].textContent=`VEHICLES ${p} / ${x}`;const g=t.selectedSpawnId||"NONE";this.el["tac-selected"].textContent="NEXT DEPLOY: "+(g==="NONE"?"AUTO":g);const m=t.capturePoints.map(v=>{const M=t.captureState[v.id];return`<div class="tac-obj ${t.selectedSpawnId===v.id?"active":""}" data-tacspawn="${v.id}"><i class="sdot" style="background:${bs[M.owner]}"></i>${v.name}<b>${M.owner==="neutral"?"NEUTRAL":M.owner.toUpperCase()} ${Math.round(M.progress)}%</b></div>`}).join("");m!==this.objectiveRows&&(this.objectiveRows=m,this.el["tac-objectives"].innerHTML=m)}tacWorldFromPixel(t,e){const n=this.el["tac-map"],i=Math.min(n.width,n.height)*.92*this.tacZoom,r=(n.width-i)/2,a=(n.height-i)/2;return{x:(t-r)/i*ee-ee/2,z:(e-a)/i*ee-ee/2,bx:r,by:a,base:i}}}const Sv=["KANE","VOSS","MERCER","HALE","ROURKE","DRAKE","FINCH","SLOAN","BRIGGS","TALBOT","WARD","KOVAC","REYES","MORROW","STONE","BLAKE","PRIOR","MASON","COLE","HART","NASH","PARKER","DUNN","FROST","GRAY","HOLT","IVES","KELSO","LOWE","MACK"],bv=["PVT.","CPL.","SGT.","SSGT.","LT.","SPC."];class wv{constructor(t,e,n,i,r,a={}){if(this.game=t,this.team=e,this.role=n,this.isPlayer=!!a.isPlayer,this.name=a.name||`${Hn(bv)} ${Hn(Sv)}`,this.model=gu(e,n),this.group=this.model.group,this.pos=new C(i,0,r),this.pos.y=t.world.groundAt(i,r),this.group.position.copy(this.pos),this.yaw=a.yaw||ut(0,6.28),this.group.rotation.y=this.yaw,this.health=100,this.maxHealth=100,this.dead=!1,this.crouch=!1,this.aiming=!1,this.running=!1,this.phase=ut(0,20),this.speedVis=0,this.thinkT=ut(0,.5),this.target=null,this.fireT=0,this.targetPoint=a.targetPoint||null,this.squad=a.squad||0,this.squadLeader=a.squadLeader||!1,this.inVehicle=null,this.hidden=!!a.hidden,this.vehicleTime=0,this.lastShot=0,this.stamina=100,this.deployedAt=t.time,this.marker=null,a.marker!==!1&&t.markerTex){const o=new Qr({map:t.markerTex,color:e==="blue"?7521791:16743268,transparent:!0,opacity:.72,depthWrite:!1,depthTest:!0,sizeAttenuation:!0}),l=new nl(o);l.scale.set(.55,.55,1),l.position.y=2.32,this.group.add(l),this.marker=l}t.scene.add(this.group),this.isPlayer&&(this.group.visible=t.camPref!=="first",this.name="SGT. RAVEN")}get headPos(){return new C(this.pos.x,this.pos.y+(this.crouch?1.1:1.55),this.pos.z)}get aimPos(){return new C(this.pos.x,this.pos.y+(this.crouch?1.05:1.45),this.pos.z)}setVisible(t){this.group.visible=t}animate(t){const e=this.model,n=this.speedVis>.4;this.phase+=t*(this.running?10.5:7)*(n?1:.35);const i=this.running?.72:.45,r=n?Math.sin(this.phase):0,a=this.aiming?1.48:n?-.25*Math.sin(this.phase):.12,o=this.crouch?.3:0;e.torso.position.y=Bt(e.torso.position.y,.95-o,Math.min(1,t*10)),e.armL.position.y=e.armR.position.y=Bt(e.armL.position.y,1.47-o,Math.min(1,t*10)),e.legL.position.y=e.legR.position.y=Bt(e.legL.position.y,.95-o*.55,Math.min(1,t*10)),this.aiming?(e.armR.rotation.x=Bt(e.armR.rotation.x,1.52,Math.min(1,t*12)),e.armL.rotation.x=Bt(e.armL.rotation.x,1.38,Math.min(1,t*12)),e.armL.rotation.z=Bt(e.armL.rotation.z,-.48,Math.min(1,t*12)),e.armR.rotation.z=Bt(e.armR.rotation.z,.05,Math.min(1,t*12))):(e.armL.rotation.z=Bt(e.armL.rotation.z,0,Math.min(1,t*10)),e.armR.rotation.z=Bt(e.armR.rotation.z,0,Math.min(1,t*10)),e.armR.rotation.x=Bt(e.armR.rotation.x,a+r*.14,Math.min(1,t*10)),e.armL.rotation.x=Bt(e.armL.rotation.x,-r*.5+.05,Math.min(1,t*10))),n?(e.legL.rotation.x=r*i,e.legR.rotation.x=-r*i,e.torso.rotation.z=Math.sin(this.phase)*.03,e.torso.rotation.x=this.running?.08:.02):(e.legL.rotation.x=Bt(e.legL.rotation.x,this.crouch?.65:0,Math.min(1,t*8)),e.legR.rotation.x=Bt(e.legR.rotation.x,this.crouch?-.2:0,Math.min(1,t*8)),e.torso.rotation.z=0,e.torso.rotation.x=0),this.crouch&&(e.torso.rotation.x=.14),e.group.position.y=this.pos.y+(n?Math.abs(Math.sin(this.phase))*.035:0),e.group.rotation.y=Bt(e.group.rotation.y,this.yaw,Math.min(1,t*12)),e.group.visible=!this.hidden&&this.group.visible!==!1}takeDamage(t,e,n=!1){this.dead||(this.health-=t,n||this.game.fx.blood(this.headPos()),this.isPlayer&&this.game.onPlayerHit(t,e),this.health<=0?this.die(e):!this.isPlayer&&this.game.time-this.lastShot<1.2&&(this.aiming=!0))}die(t){this.dead||(this.dead=!0,this.health=0,this.group.visible=!1,this.hidden&&(this.hidden=!1),this.game.spawnRagdoll(this.pos.clone(),this.team,this.role,this.pos.clone().sub(t?.pos||this.pos).normalize().multiplyScalar(2)),this.game.onSoldierDeath(this,t),this.marker&&(this.marker.visible=!1))}dispose(){this.game.scene.remove(this.group)}}class Ev{constructor(t,e,n,i,r,a,o){const l=av(r,a,e,n,i,o);this.game=t,this.group=l.group,this.parts=l.parts,this.time=0,this.life=13,t.scene.add(this.group)}update(t){this.time+=t;const e=this.game.world;for(const n of this.parts){if(n.userData.settled)continue;const i=n.userData.vel;i.y-=13*t,n.position.addScaledVector(i,t);const r=e.groundAt(n.position.x,n.position.z)+n.userData.radius*.45;n.position.y<r&&(n.position.y=r,i.y<-1.5?(i.y*=-.22,i.x*=.55,i.z*=.55):(i.set(0,0,0),n.userData.settled=!0)),e.surfaceAt(n.position.x,n.position.z)===null&&n.position.y<.1&&(n.userData.settled=!0,this.splash=!0);const a=n.userData.rotVel;n.rotation.x+=a.x*t,n.rotation.y+=a.y*t,n.rotation.z+=a.z*t,n.userData.settled&&(n.rotation.x=Bt(n.rotation.x,Math.round(n.rotation.x/(Math.PI/2))*Math.PI/2,t*3),n.rotation.z=Bt(n.rotation.z,Math.round(n.rotation.z/(Math.PI/2))*Math.PI/2,t*3))}this.time>this.life&&(this.dead=!0,this.game.scene.remove(this.group))}}const Tv=new C(0,1,0),Av=new C,Rv=new C;new ue;const Cv={tank:Hx,apc:Wx,truck:Xx,buggy:qx,jet:$r,heli:pu,boat:mu};class Rr{constructor(t,e,n,i={}){this.game=t,this.type=e,this.team=n;const r=e==="jet"?i.variant||(Math.random()<.4?"attack":"fighter"):e==="boat"?i.variant||"patrol":"default",a=Cv[e](n,r);this.def=a,this.group=a.group,this.group.position.set(i.x||0,0,i.z||0),this.yaw=i.yaw||0,this.group.rotation.y=this.yaw,this.pos=new C(i.x||0,0,i.z||0),this.basePos=this.pos.clone(),this.hp=a.hp,this.maxHp=a.hp,this.name=a.name,this.role=a.role,this.seats=a.seats,this.markerY=a.markerY||3,this.speed=0,this.vertVel=0,this.onGround=!0,this.pitch=0,this.roll=0,this.engineOn=!0,this.turretYaw=0,this.barrelPitch=0,this.cooldown=0,this.ammo=a.weapon?a.weapon.ammo:0,this.controlled=!1,this.ai=!!i.ai,this.destroyed=!1,this.occupants=[],this.passengers=[],this.lastDamage=0,this.smokeT=0,this.fireT=0,this.aiScan=0,this.aiTarget=null,this.aiEnemy=null,this.gearDown=!0,this.rotorAngle=0,this.rotorSpeed=0,this.wheelSpin=0,this.trackOffset=0,this.transport=i.transport||null,this.landedForDrop=!1,this.y=0,this.state="idle",this.warp=0,this.isPlayerVehicle=!1,this.tracerColor=n==="blue"?9425151:16751226,this.targetPoint=i.targetPoint||null,this.patrol=0,this.marker=null,this.wheelMeshes=a.wheels||[];const o=this.groundY(i.x||0,i.z||0);e==="jet"?this.y=o+1.45:e==="heli"?this.y=o+1.4:e==="boat"?this.y=0:this.y=o,this.pos.y=this.y,this.group.position.y=this.y,this.group.rotation.order="YXZ",t.scene.add(this.group),i.hidden&&(this.group.visible=!1)}groundY(t,e){return this.game.world.groundAt(t,e)}addMarker(t){if(!t)return;const e=new Qr({map:t,color:this.team==="blue"?7323903:16743011,transparent:!0,opacity:.75,depthWrite:!1}),n=new nl(e);n.scale.set(1.6,1.6,1),n.position.y=this.markerY+1.2,this.group.add(n),this.marker=n}get forward(){return Av.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}update(t,e=0,n=0){if(this.destroyed){this.updateWreck(t);return}this.cooldown-=t;const i=this.controlled?this.game.input:null,r=this.type;if(r==="jet"?this.updateJet(t,i):r==="heli"?this.updateHeli(t,i):r==="boat"?this.updateBoat(t,i):this.updateGround(t,i),this.def.turret){let o=this.turretYaw,l=0;if(this.controlled)o=e-this.yaw,l=n;else if(this.aiEnemy&&this.aiEnemy.pos){const h=this.aiEnemy.pos.x-this.pos.x,u=this.aiEnemy.pos.z-this.pos.z,f=(this.aiEnemy.pos.y||this.y+1)-(this.y+2);o=Math.atan2(-h,-u)-this.yaw,l=Math.atan2(f,Math.hypot(h,u)),this.cooldown<=0&&this.fire()}let c=(o-this.turretYaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.turretYaw+=Dt(c,-t*1.8,t*1.8),this.def.turret&&(this.def.turret.rotation.y=this.turretYaw),this.barrelPitch=Bt(this.barrelPitch,Dt(l,-.18,.32),t*4),this.def.barrel&&(this.def.barrel.rotation.x=this.barrelPitch),this.controlled&&this.game.input.fire&&this.cooldown<=0&&this.fire(),this.controlled&&this.type==="tank"&&this.game.input.firePrimary&&this.cooldown<=0&&this.fire()}const a=this.hp/this.maxHp;a<.45&&(this.smokeT-=t,this.smokeT<=0&&(this.smokeT=a<.2?.06:.17,this.game.fx.smoke(this.getSmokePos(),a<.2?.9:.55,a<.2?2.2:1.4))),a<.22&&(this.fireT-=t,this.fireT<=0&&(this.fireT=.07,this.game.fx.fire(this.pos.clone().add(new C(ut(-.8,.8),2,ut(-.8,.8))),.8))),this.marker&&(this.marker.visible=this.game.showMarkers&&!this.controlled)}updateGround(t,e){const n=this.type==="tank",i=this.def.speed;let r=0,a=0,o=!1;if(e)r=e.forward||0,a=e.strafe||0,o=!!e.brake,!e.forward&&!e.back&&(r=0),e.back&&(r=-1);else if(this.ai){const E=this.aiDrive(t);r=E.throttle,a=E.steer}const l=this.def.accel*(n?.55:.8);r>0?this.speed+=l*r*t:r<0?this.speed-=l*.7*t:this.speed*=1-t*(o?2.2:.55),o&&(this.speed*=1-t*2.5),this.speed=Dt(this.speed,-this.def.reverse,i);const c=n?.42:.78;this.yaw+=a*c*t*Dt(Math.abs(this.speed)/6,.18,1)*(this.speed<0?-1:1);const h=this.forward,u=this.pos.x+h.x*this.speed*t,f=this.pos.z+h.z*this.speed*t,d=this.groundY(u,f),p=this.groundY(this.pos.x,this.pos.z);d<.35&&p>.2&&this.type!=="boat"?this.speed*=.4:d-p>2.4?this.speed*=.5:(this.pos.x=u,this.pos.z=f);const x=this.pos.clone();this.game.world.resolveCollision(this.pos,n?2.6:1.9),this.pos.distanceToSquared(x)>.01&&(this.speed*=.35);const g=this.groundY(this.pos.x,this.pos.z);this.y=Bt(this.y,g+(this.type==="truck"?.1:.05),Math.min(1,t*12)),this.pos.y=this.y;const m=zx(this.pos.x,this.pos.z),v=new C(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),M=new C(Math.cos(this.yaw),0,-Math.sin(this.yaw)),y=-Math.asin(Dt(m.dot(v),-1,1)),T=Math.asin(Dt(m.dot(M),-1,1));if(this.group.position.copy(this.pos),this.group.rotation.set(y,this.yaw,T,"YXZ"),this.def.tracks){this.trackOffset+=this.speed*t*.55;for(const E of this.def.tracks)E.material.map.offset.y=this.trackOffset%1}if(this.def.wheels)for(const E of this.def.wheels)E.rotation.x+=this.speed*t*1.2;this.ai&&this.def.weapon&&this.aiEnemy&&this.cooldown<=0&&this.pos.distanceTo(this.aiEnemy.pos)<180&&this.fire()}updateJet(t,e){const n=this.def.maxSpeed||110,i=this.def.stall||34;let r=0,a=0,o=0,l=0;if(e)r=e.pitch||0,a=e.roll||0,o=e.throttle||0,l=e.yaw||0,this.onGround&&(o=e.forward||0,a=0,l=e.strafe||0,this.speed>0&&(e.pitch<-.25||e.forward>.5)&&this.speed>52&&(this.onGround=!1,this.pitch=.05)),e.gearToggle&&(this.gearDown=!this.gearDown,e.gearToggle=!1,this.def.gear&&(this.def.gear.visible=this.gearDown));else if(this.ai)if(this.onGround)o=1,this.speed>58&&(this.onGround=!1,this.pitch=.12);else{const c=this.aiFly(t);r=c.pitch,a=c.roll,o=c.throttle,l=c.yaw}if(this.onGround){this.speed+=(o>0?14:o<0?-8:0)*t,this.speed*=1-t*.25,this.speed=Dt(this.speed,0,n),this.yaw+=l*t*.6*Dt(this.speed/20,0,1),this.pos.x+=-Math.sin(this.yaw)*this.speed*t,this.pos.z+=-Math.cos(this.yaw)*this.speed*t;const c=this.groundY(this.pos.x,this.pos.z);c<.3&&(this.pos.x-=-Math.sin(this.yaw)*this.speed*t,this.pos.z-=-Math.cos(this.yaw)*this.speed*t,this.speed=0),this.y=c+1.45,this.pos.y=this.y,this.group.position.copy(this.pos),this.group.rotation.set(0,this.yaw,0,"YXZ"),this.vertVel=0}else{Dt(this.speed/60,0,1.2),this.speed+=(o>0?this.def.accel:o<0?-this.def.accel*.8:0)*t,this.speed*=1-t*.08,this.speed=Dt(this.speed,12,n);const c=Dt(this.speed/i,.18,1.3);this.roll+=a*t*1.7*c,this.roll=Dt(this.roll,-1.55,1.55),!e&&!this.ai&&(this.roll*=1-t*.5),this.pitch+=r*t*1.15*c,this.pitch=Dt(this.pitch,-1.25,1.25);const h=-Math.sin(this.roll)*1.15*c;this.yaw+=(h+l*.55)*t;const u=this.speed<i;u&&(this.pitch-=t*.55*(1-this.speed/i),this.vertVel-=t*11*(1-this.speed/i));const f=new C(0,0,-1).applyEuler(new gn(this.pitch,this.yaw,0,"YXZ"));this.pos.x+=f.x*this.speed*t,this.pos.z+=f.z*this.speed*t,this.pos.y+=(f.y*this.speed+this.vertVel)*t,this.vertVel=Bt(this.vertVel,0,t*(u?.4:1.4)),this.roll=Bt(this.roll,Dt(this.roll,-.6,.6),t*.25),this.group.position.copy(this.pos),this.group.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");const d=this.groundY(this.pos.x,this.pos.z);this.pos.y<d+1&&(this.vertVel<-8||this.speed>70||this.hp<this.maxHp*.3?this.crash():(this.onGround=!0,this.y=d+1.45,this.pos.y=this.y,this.pitch=0,this.roll=0,this.speed*=.6)),this.pos.y<.35&&d<.2&&this.crash(),this.pos.y>600&&(this.pos.y=600)}if(this.def.rotor,this.def.gear&&(this.def.gear.visible=this.gearDown),this.def.navL&&this.def.navL.material.color.setHex(Math.sin(this.game.time*3)>0?16724770:5574928),this.ai&&this.def.weapon&&this.cooldown<=0&&this.aiEnemy){const c=Rv.copy(this.aiEnemy.pos).sub(this.pos).normalize(),h=new C(0,0,-1).applyEuler(new gn(this.pitch,this.yaw,0,"YXZ"));c.dot(h)>.93&&this.fire()}e&&e.fire&&this.cooldown<=0&&this.fire()}updateHeli(t,e){this.rotorSpeed=Bt(this.rotorSpeed,1,t*1.4),this.rotorAngle+=this.rotorSpeed*t*34,this.def.rotor&&(this.def.rotor.rotation.y=this.rotorAngle),this.def.tailRotor&&(this.def.tailRotor.rotation.x+=this.rotorSpeed*t*48);let i=0,r=0,a=0,o=0,l=0;if(e)i=(e.up?1:0)-(e.down?1:0),r=e.pitch||0,a=e.roll||0,o=e.strafe||0,l=(e.forward||0)-(e.back||0);else if(this.ai){const c=this.aiFly(t,!0);i=c.lift,r=c.pitch,a=c.roll,o=c.yaw,l=c.forward}if(this.onGround&&(i>.05?(this.vertVel+=i*9*t,this.onGround=!1):this.vertVel=0),this.onGround){const c=this.groundY(this.pos.x,this.pos.z);this.pos.y=c+1.4,this.yaw+=o*t*.4,this.group.position.copy(this.pos),this.group.rotation.set(0,this.yaw,0,"YXZ")}else{this.vertVel+=i*8*t,this.vertVel-=2*t,this.vertVel*=1-t*1.3,this.controlled&&!e.up&&!e.down&&(this.vertVel=Bt(this.vertVel,0,t*2.2)),this.pitch=Bt(this.pitch,r*.42,t*2.4),this.roll=Bt(this.roll,a*.35,t*2.4),this.yaw+=o*t*.9,this.speed=Bt(this.speed,l*34+Math.abs(r)*12,t*1.4);const c=new C(0,0,-1).applyEuler(new gn(this.pitch,this.yaw,this.roll,"YXZ"));this.pos.x+=c.x*this.speed*t,this.pos.z+=c.z*this.speed*t,this.pos.y+=this.vertVel*t,this.group.position.copy(this.pos),this.group.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");const h=this.groundY(this.pos.x,this.pos.z);this.pos.y<h+1.4&&(this.vertVel<-9||this.hp<this.maxHp*.25?this.crash():(this.pos.y=h+1.4,this.vertVel=0,this.onGround=!0,this.pitch=0,this.roll=0,this.speed=0)),this.pos.y<.3&&this.crash()}this.y=this.pos.y,this.def.beacon&&(this.def.beacon.visible=Math.sin(this.game.time*4)>0),this.ai&&this.def.weapon&&this.cooldown<=0&&this.aiEnemy&&this.fire(),e&&e.fire&&this.cooldown<=0&&this.fire()}updateBoat(t,e){let n=0,i=0;if(e)n=(e.forward||0)-(e.back||0),i=e.strafe||0;else if(this.ai){const c=this.aiBoat(t);n=c.throttle,i=c.steer}n>0?this.speed+=this.def.accel*n*t:n<0?this.speed-=this.def.accel*.8*t:this.speed*=1-t*.5,this.speed=Dt(this.speed,-8,this.def.speed),this.yaw+=i*t*.55*Dt(Math.abs(this.speed)/8,.2,1);const r=this.forward,a=this.pos.x+r.x*this.speed*t,o=this.pos.z+r.z*this.speed*t;we(a,o)<-.6?(this.pos.x=a,this.pos.z=o):this.speed*=-.2;const l=this.game.time;this.pos.y=Math.sin(l*1.4+this.pos.x*.01)*.35+Math.sin(l*.8+this.pos.z*.02)*.2,this.group.position.copy(this.pos),this.group.rotation.set(Math.sin(l*1.1)*.025,this.yaw,Math.sin(l*1.5)*.03,"YXZ"),this.ai&&this.def.weapon&&this.cooldown<=0&&this.aiEnemy&&this.pos.distanceTo(this.aiEnemy.pos)<170&&this.fire(),e&&e.fire&&this.cooldown<=0&&this.fire()}aiDrive(t){const e=this.aiTarget;let n=0,i=0;if(e){const r=e.x-this.pos.x,a=e.z-this.pos.z;if(Math.hypot(r,a)>18){let c=(Math.atan2(-r,-a)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;i=Dt(c*2.2,-1,1),n=Math.abs(c)>.9?.25:1;const h=this.pos.x-Math.sin(this.yaw)*14,u=this.pos.z-Math.cos(this.yaw)*14;this.groundY(h,u)<.4&&(n=-.5,i=1)}else n=0,i=.3}return Math.abs(this.speed)<.2?this.stuckT=(this.stuckT||0)+t:this.stuckT=0,this.stuckT>3&&(n=-1,i=1,this.stuckT=0),{throttle:n,steer:i}}aiFly(t,e=!1){const n=this.aiTarget||this.aiEnemy?.pos;if(!n)return e?{lift:.15,pitch:0,roll:0,yaw:0,forward:0}:{pitch:0,roll:0,throttle:.5,yaw:0};const i=n.x-this.pos.x,r=n.z-this.pos.z,a=Math.hypot(i,r);let l=(Math.atan2(-i,-r)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(e){const x=38+(this.aiEnemy?0:8)-this.pos.y;let g=Dt(x*.07,-.7,1);const m=Dt(l,-.6,.6),v=a>25?1:0;return this.transport&&this.transport.length&&a<30&&(g=Dt((this.groundY(this.pos.x,this.pos.z)+1.5-this.pos.y)*.1,-1,.4)),{lift:g,pitch:v*.55-x*.002,roll:0,yaw:m,forward:v}}const h=90+Math.sin(this.game.time*.7+this.warp)*18-this.pos.y;let u=Dt(h*.012,-.35,.35),f=Dt(l*-.9,-1,1),d=0;if(a<140&&(f=Dt(l,-.8,.8),u=Dt(h*.006,-.2,.2)),this.aiEnemy){const p=this.aiEnemy.pos;this.pos.distanceTo(p)<350&&(l=(Math.atan2(-(p.x-this.pos.x),-(p.z-this.pos.z))-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI,f=Dt(l*-1.2,-1,1),u=Dt((p.y-this.pos.y)*.01,-.4,.4))}return{pitch:u,roll:f,throttle:1,yaw:d}}aiBoat(t){const e=this.aiTarget;if(!e)return{throttle:0,steer:0};const n=e.x-this.pos.x,i=e.z-this.pos.z,r=Math.hypot(n,i);let o=(Math.atan2(-n,-i)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;return{throttle:r>30?1:0,steer:Dt(o*1.6,-1,1)}}fire(){if(this.destroyed||!this.def.weapon)return;const t=this.def.weapon;if(this.cooldown>0)return;if(this.ammo<=0){this.cooldown=1;return}this.cooldown=t.cooldown,t.cal!=="cannon"&&this.ammo--;const e=this.getMuzzleWorld();let n;this.def.barrel?(this.def.barrel.updateMatrixWorld(!0),n=new C(0,0,-1).applyQuaternion(this.def.barrel.getWorldQuaternion(new Tn))):this.def.turret?(this.def.turret.updateMatrixWorld(!0),n=new C(0,0,-1).applyQuaternion(this.def.turret.getWorldQuaternion(new Tn))):n=new C(0,0,-1).applyQuaternion(this.group.getWorldQuaternion(new Tn)),(this.type==="jet"||this.type==="heli")&&(n.y+=this.ai?this.aiEnemy?.004:-.01:0);const i=t.cal==="cannon"?.002:.013;n.x+=(Math.random()-.5)*i,n.y+=(Math.random()-.5)*i,n.z+=(Math.random()-.5)*i,n.normalize(),this.game.hitscan(e,n,{dmg:t.dmg,team:this.team,range:t.cal==="cannon"?900:700,tracer:t.cal!=="cannon",color:this.tracerColor,splash:t.splash||0,source:this,caliber:t.cal}),this.game.fx.muzzle(e,n,t.cal==="cannon"?2.2:.9),t.cal==="cannon"?(this.game.shakeAt(this.pos,.4),this.def.muzzle,this.def.barrel&&(this.barrelPitch-=.06),this.game.audio.boom(this.pos,.35)):this.game.audio.gun(this.pos,.18),this.ammo<=0&&t.cal!=="cannon"&&(this.ammo=t.ammo)}getMuzzleWorld(){let t=new C(0,1.4,-4);return this.def.barrel?(this.def.barrel.updateMatrixWorld(!0),t.set(0,0,-3.8),this.def.barrel.localToWorld(t)):this.def.turret?(this.def.turret.updateMatrixWorld(!0),t.set(0,.4,-1.4),this.def.turret.localToWorld(t)):(t.set(0,1.2,-2.5),this.group.localToWorld(t)),t}getSmokePos(){return this.pos.clone().add(new C(ut(-1,1),2.2,ut(-1,1)))}takeDamage(t,e){this.destroyed||(this.hp-=t,this.lastDamage=this.game.time,this.controlled&&this.game.damageFlash(Math.min(.7,t/160)),this.hp<=0&&this.destroy(e))}crash(){this.destroyed||(this.hp=0,this.game.explode(this.pos.clone(),9,140,this.team,this),this.destroy(null,!0),this.controlled&&this.game.playerVehicleCrash(this))}destroy(t,e=!1){this.destroyed||(this.destroyed=!0,this.speed=0,this.vertVel=-3,this.engineOn=!1,Yx(this.group),this.group.rotation.z+=ut(-.3,.3),this.marker&&(this.marker.visible=!1),this.game.explode(this.pos.clone(),e?12:8,120,this.team==="blue"?"red":"blue",this,!0),this.game.onVehicleDestroyed(this),this.controlled&&this.game.playerVehicleCrash(this))}updateWreck(t){if(this.type==="jet"||this.type==="heli"){const e=this.groundY(this.pos.x,this.pos.z);this.pos.y>e+.7&&(this.vertVel-=t*15,this.pos.y+=this.vertVel*t,this.pos.x+=-Math.sin(this.yaw)*4*t,this.pos.z+=-Math.cos(this.yaw)*4*t,this.group.rotation.z+=t*.4,this.pos.y<e+.7&&(this.pos.y=e+.7,this.game.explode(this.pos.clone(),8,60,"none",null,!0))),this.group.position.copy(this.pos),this.smokeT-=t,this.smokeT<=0&&(this.smokeT=.18,this.game.fx.smoke(this.pos.clone().add(new C(ut(-2,2),1.5,ut(-2,2))),.8,2.2)),this.fireT<=0&&this.game.time-this.lastDamage<12&&(this.fireT=.12,this.game.fx.fire(this.pos.clone().add(new C(ut(-1.5,1.5),.8,ut(-1.5,1.5))),.7))}else this.smokeT-=t,this.smokeT<=0&&(this.smokeT=.3,this.game.fx.smoke(this.pos.clone().add(new C(ut(-1,1),2,ut(-1,1))),.6,1.8))}cameraLocal(t="third"){if(t==="cockpit")return new C(...this.def.cockpit||[0,2,0]);const e=this.def.camOffset||[0,4,10];return this.type==="jet"?new C(e[0],e[1],e[2]+4):new C(e[0],e[1],e[2])}getExitPosition(){const t=this.def.exit||[2,1,0],e=new C(t[0],0,t[2]);return e.applyAxisAngle(Tv,this.yaw),new C(this.pos.x+e.x,0,this.pos.z+e.z)}dispose(){this.game.scene.remove(this.group),this.group.traverse(t=>{t.geometry&&t.geometry.dispose()})}}const Pv=new C(0,1,0),He=new C,Mn=new C,Sn=new C,ws={rifleman:{name:"AR-14 CARBINE",mag:30,reserve:210,dmg:28,rpm:640,spread:.012},medic:{name:"AR-14 CARBINE",mag:30,reserve:210,dmg:28,rpm:640,spread:.012},engineer:{name:"SG-9 BREACHER",mag:8,reserve:72,dmg:62,rpm:180,spread:.026},support:{name:"LMG-240 SAW",mag:80,reserve:320,dmg:24,rpm:750,spread:.019},scout:{name:"DMR-7 SCOUT",mag:12,reserve:96,dmg:52,rpm:240,spread:.006}};class Lv{constructor(t){this.game=t,this.s=null,this.lookYaw=0,this.lookPitch=0,this.vy=0,this.onGround=!0,this.stamina=100,this.sprinting=!1,this.aiming=!1,this.fireCd=0,this.reloading=!1,this.reloadT=0,this.grenades=[],this.nades=3,this.touchMove={x:0,y:0},this.touchThrottle=0,this.touchFire=!1,this.touchUp=!1,this.touchDown=!1,this.touchBrake=!1,this.aimHeld=!1,this.jumpQueued=!1,this.kills=0,this.deaths=0,this.captures=0,this.vehicleTime=0,this.lastDamage=-20,this.respawnT=0,this.dead=!1,this.hoverAssist=!0,this.stepClock=0,this.recoil=0,this._grenadeGeo=new Fe(.09,6,5),this._grenadeMat=new Ye({color:2896679,roughness:.8}),this._muzzleLight=null}get inVehicle(){return this.s?this.s.inVehicle:null}get team(){return this.s?this.s.team:"blue"}spawn(t,e,n,i="rifleman"){const r=this.game;return this.s&&r.scene.remove(this.s.group),this.s=r.spawnSoldier(t,i,e,n,{isPlayer:!0,yaw:this.lookYaw+Math.PI,marker:!1}),this.s.weaponName=ws[i]?.name||"AR-14 CARBINE",this.s.ammo=ws[i]?.mag||30,this.s.reserve=ws[i]?.reserve||210,this.s.reloading=!1,this.s.squadSize=4,this.s.hidden=r.camPref==="first",this.s.group.visible=!this.s.hidden,this.weapon=ws[i]||ws.rifleman,this.magSize=this.weapon.mag,this.dead=!1,this.respawnT=0,this.vy=0,this.onGround=!0,this.stamina=100,this.aiming=!1,this.reloading=!1,this.reloadT=0,this.fireCd=0,this.nades=3,this.grenades.forEach(a=>r.scene.remove(a.mesh)),this.grenades.length=0,this.vehicleTime=0,this.placeCameraBehind(),this.s}placeCameraBehind(){const t=this.s;if(!t)return;let e=null,n=1e9;for(const i of this.game.capturePoints){if(this.game.captureState[i.id].owner!==t.team)continue;const r=(i.x-t.pos.x)**2+(i.z-t.pos.z)**2;r<n&&(n=r,e=i)}e||(e=this.game.capturePoints[0]),this.lookYaw=Math.atan2(-(e.x-t.pos.x),-(e.z-t.pos.z)),this.lookPitch=-.04,this.updateCamera(1,!0)}look(t,e){if(this.dead)return;const n=(this.game.settings.sensitivity||1)*(this.inVehicle?.9:1);this.lookYaw-=t*.0024*n;const i=this.game.settings.invertY?-1:1;this.lookPitch-=e*.002*n*i,this.lookPitch=Dt(this.lookPitch,-1.2,1.15),this.lookYaw>Math.PI&&(this.lookYaw-=Math.PI*2),this.lookYaw<-Math.PI&&(this.lookYaw+=Math.PI*2)}key(...t){const e=this.game.keys;for(const n of t)if(e[n])return!0;return!1}handleInput(t){const e=this.game,n=this.s;if(!n)return;this.fireCd-=t;const i=!n.dead,r=i?(this.key("KeyW","ArrowUp")?1:0)-(this.key("KeyS","ArrowDown")?1:0)+-this.touchMove.y:0,a=i?(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+this.touchMove.x:0;if(e.input.forward=Dt(r,-1,1),e.input.back=Math.max(0,-e.input.forward),e.input.back>0&&(e.input.forward=0),e.input.strafe=Dt(a,-1,1),e.input.brake=(this.key("Space")||this.touchBrake)&&!this.inVehicle,e.input.fire=!!e.mouseDown||!!this.touchFire||!!this.inVehicle&&this.key("KeyF"),e.input.firePrimary=e.input.fire,e.input.aim=!!this.aimHeld,e.input.up=this.key("Space")||this.touchUp,e.input.down=this.key("ControlLeft","ControlRight")||this.touchDown,e.input.throttle=this.key("ShiftLeft","ShiftRight")?1:0,this.inVehicle){const o=this.inVehicle;o.type==="jet"?(e.input.pitch=(this.key("KeyS","ArrowDown")?1:0)-(this.key("KeyW","ArrowUp")?1:0)+(this.touchUp?1:0)-(this.touchDown?1:0),e.input.roll=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.yaw=0):o.type==="heli"?(e.input.strafe=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.pitch=0,e.input.roll=0,e.input.forward=(this.key("KeyW","ArrowUp")?1:0)+Math.max(0,-this.touchMove.y),e.input.back=(this.key("KeyS","ArrowDown")?1:0)+Math.max(0,this.touchMove.y),e.input.up=this.key("Space")||this.touchUp,e.input.down=this.key("ControlLeft","ControlRight")||this.touchDown):(e.input.forward=(this.key("KeyW","ArrowUp")?1:0)+this.touchUp,e.input.back=(this.key("KeyS","ArrowDown")?1:0)+this.touchDown,e.input.strafe=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.brake=this.key("Space")||this.touchBrake),this.vehicleTime+=t}}updateMovement(t){const e=this.game,n=this.s;if(!n||n.dead)return;const i=e.input.forward,r=e.input.strafe;let a=Math.min(1,Math.hypot(i,r));this.sprinting=this.key("ShiftLeft","ShiftRight")&&i>.45&&!this.aiming&&this.stamina>3,this.aiming=!!e.input.aim&&!this.sprinting;const o=e.world.groundAt(n.pos.x,n.pos.z);let l=6.3;n.crouch&&(l=2.9),this.aiming&&(l=Math.min(l,4.1)),this.sprinting&&(l=10.4),o<.55&&(l*=.45),this.sprinting?this.stamina=Math.max(0,this.stamina-t*17):this.stamina=Math.min(100,this.stamina+t*(a>.1?7:15));const c=Math.sin(this.lookYaw),h=Math.cos(this.lookYaw);let u=(-c*i+h*r)*l*a,f=(-h*i-c*r)*l*a;if(this.aiming&&(u*=.75,f*=.75),a>.05){const p=n.pos.x+u*t,x=n.pos.z+f*t;e.world.groundAt(p,x)>-.9?(n.pos.x=p,n.pos.z=x):e.world.groundAt(n.pos.x+u*t,n.pos.z)>-.9?n.pos.x+=u*t:e.world.groundAt(n.pos.x,n.pos.z+f*t)>-.9&&(n.pos.z+=f*t),e.world.resolveCollision(n.pos,.55),e.world.resolveCollision(n.pos,0)}const d=e.world.groundAt(n.pos.x,n.pos.z);(this.key("Space")||this.jumpQueued)&&this.onGround&&!this.inVehicle&&(this.vy=5.9,this.onGround=!1),this.jumpQueued=!1,this.onGround?(n.pos.y=Bt(n.pos.y,d,Math.min(1,t*22)),Math.abs(n.pos.y-d)>1.2&&(this.onGround=!1,this.vy=0)):(this.vy-=19*t,n.pos.y+=this.vy*t,n.pos.y<=d&&(n.pos.y=d,this.vy=0,this.onGround=!0)),n.group.position.copy(n.pos),n.yaw=this.lookYaw,n.running=this.sprinting,n.aiming=this.aiming,n.crouch=!!e.crouch,n.speedVis=a*l,n.animate(t),this.sprinting&&this.onGround&&(this.stepClock+=t*9,this.stepClock>1&&(this.stepClock=0,e.audio.footstep())),e.time-this.lastDamage>6.5&&n.health<100&&(n.health=Math.min(100,n.health+t*7)),n.pos.y<-8&&(n.pos.y=e.world.groundAt(n.pos.x,n.pos.z))}updateWeapons(t){const e=this.game,n=this.s;if(!(!n||n.dead||this.inVehicle)){if(this.reloading&&(this.reloadT-=t,n.reloading=!0,this.reloadT<=0)){const i=this.magSize-n.ammo,r=Math.min(i,n.reserve);n.ammo+=r,n.reserve-=r,this.reloading=!1,n.reloading=!1}n.aiming=this.aiming,this.recoil=Math.max(0,this.recoil-t*4.5),e.input.fire&&!this.reloading&&this.fireCd<=0&&n.ammo>0&&this.fire(),this.updateGrenades(t)}}fire(){const t=this.game,e=this.s,n=t.camera;n.getWorldDirection(Mn);const i=this.aiming?this.weapon.spread*.35:this.weapon.spread*(1.5+Math.abs(t.input.strafe)*.8+Math.abs(t.input.forward)*.8);Mn.x+=ut(-i,i),Mn.y+=ut(-i,i),Mn.z+=ut(-i,i),Mn.normalize();const r=new C(n.position.x,n.position.y,n.position.z);e.ammo--,this.fireCd=60/this.weapon.rpm,this.recoil=Math.min(.09,this.recoil+.012),this.lookPitch=Dt(this.lookPitch+ut(.003,.008)*(this.aiming?.45:1),-1.2,1.15),this.lookYaw+=ut(-.0025,.0025);const a=e.aimPos.addScaledVector(Mn,.55);t.fx.muzzle(a,Mn,this.aiming?.55:.7),t.audio.gun(null,.7),t.hitscan(r,Mn,{dmg:this.weapon.dmg,team:e.team,range:420,tracer:!0,color:e.team==="blue"?10475775:16756890,source:e,fromPlayer:!0,weapon:this.weapon.name}),e.ammo<=0&&this.startReload()}startReload(){const t=this.s;!t||t.dead||this.reloading||t.reserve<=0||t.ammo>=this.magSize||(this.reloading=!0,this.reloadT=1.85,this.game.audio.reload())}throwGrenade(){const t=this.game,e=this.s;if(!e||e.dead||this.inVehicle||this.nades<=0)return;this.nades--,t.camera.getWorldDirection(Mn);const n=new se(this._grenadeGeo,this._grenadeMat);n.position.copy(t.camera.position).addScaledVector(Mn,.8),n.castShadow=!0,t.scene.add(n),this.grenades.push({mesh:n,vel:Mn.clone().multiplyScalar(19).add(new C(0,4,0)),fuse:2.4,team:e.team}),t.audio.click()}updateGrenades(t){const e=this.game;for(let n=this.grenades.length-1;n>=0;n--){const i=this.grenades[n];i.fuse-=t,i.vel.y-=17*t,i.mesh.position.addScaledVector(i.vel,t);const r=e.world.groundAt(i.mesh.position.x,i.mesh.position.z);i.mesh.position.y<r+.12&&(i.mesh.position.y=r+.12,i.vel.y<-2?(i.vel.y*=-.32,i.vel.x*=.6,i.vel.z*=.6):i.vel.set(i.vel.x*.82,0,i.vel.z*.82)),i.fuse<=0&&(e.explode(i.mesh.position.clone(),9.5,120,i.team,this.s),e.scene.remove(i.mesh),this.grenades.splice(n,1))}}toggleVehicle(){const t=this.game;if(!this.s||this.s.dead)return;if(this.s.inVehicle){this.exitVehicle();return}const e=t.interactVehicle;e&&this.enterVehicle(e)}enterVehicle(t){const e=this.game,n=this.s;!t||t.destroyed||(n.inVehicle=t,t.controlled=!0,t.isPlayerVehicle=!0,n.hidden=!0,n.group.visible=!1,this.aiming=!1,e.interactVehicle=null,e.audio.click(),e.hud.notify(t.name+" — "+(t.type==="jet"?"FLIGHT CONTROL ACTIVE":"SYSTEMS ONLINE")))}exitVehicle(){const t=this.game,e=this.s,n=e.inVehicle;if(!n)return;const i=n.getExitPosition();e.pos.set(i.x,Math.max(t.world.groundAt(i.x,i.z),n.pos.y-.4),i.z),e.inVehicle=null,n.controlled=!1,n.isPlayerVehicle=!1,e.hidden=t.camPref==="first",e.group.visible=!e.hidden,e.group.position.copy(e.pos),this.onGround=!0,this.vy=0,!n.onGround&&(n.type==="jet"||n.type==="heli")&&(e.pos.y=n.pos.y,this.vy=-2,this.onGround=!1),t.audio.click()}updateCamera(t,e=!1){const n=this.game,i=this.s;if(!i)return;const r=n.camera,a=e?1:Math.min(1,t*16);let o=72;const l=i.inVehicle;if(n.replay){const h=n.replay.t,u=n.replay.pos,f=n.replay.yaw+1.2+h*.4;r.position.set(u.x+Math.sin(f)*26,u.y+9+h*1.5,u.z+Math.cos(f)*26),r.lookAt(u.x,u.y+1.8,u.z)}else if(l){const h=l;if(o=h.type==="jet"?78:72,n.camPref==="first"){const u=h.cameraLocal("cockpit");h.group.updateMatrixWorld(!0),He.copy(u),h.group.localToWorld(He),r.position.lerp(He,a);const f=h.forward;Sn.copy(r.position).addScaledVector(f,45),Sn.y+=Math.tan(this.lookPitch)*40,r.lookAt(Sn),r.rotateZ(0)}else{const u=h.cameraLocal("third");He.copy(u).applyAxisAngle(Pv,h.yaw),Sn.copy(h.pos),Sn.y+=h.type==="jet"?4:2.2,He.add(h.pos),He.y<n.world.groundAt(He.x,He.z)+1.2&&(He.y=n.world.groundAt(He.x,He.z)+1.2),r.position.lerp(He,a),Sn.addScaledVector(h.forward,10),r.lookAt(Sn),(h.type==="jet"||h.type==="heli")&&r.rotateZ(-h.roll*.25)}r.up.set(0,1,0)}else{const h=i.crouch,u=i.pos.y+(h?1.12:1.62);if(n.camPref==="first")r.position.set(i.pos.x,u,i.pos.z),r.rotation.order="YXZ",r.rotation.set(this.lookPitch,this.lookYaw,0),o=this.aiming?55:72;else{const f=this.aiming?2.4:5.6,d=this.lookPitch,p=i.pos.x,x=i.pos.y+(h?1.05:1.5),g=i.pos.z;He.set(p+Math.sin(this.lookYaw)*Math.cos(d)*f,x-Math.sin(d)*f+.55,g+Math.cos(this.lookYaw)*Math.cos(d)*f);const m=n.world.groundAt(He.x,He.z)+.7;He.y<m&&(He.y=m),r.position.lerp(He,e?1:Math.min(1,t*20)),Sn.set(p,x,g),Sn.x-=Math.sin(this.lookYaw)*3.2,Sn.z-=Math.cos(this.lookYaw)*3.2,r.lookAt(Sn),o=this.aiming?50:70}}const c=n.fx.shake||0;if(c>.01&&(r.position.x+=(Math.random()-.5)*c*.5,r.position.y+=(Math.random()-.5)*c*.35,r.position.z+=(Math.random()-.5)*c*.5,r.rotation.z+=(Math.random()-.5)*c*.03),!e){const h=Bt(r.fov,o,Math.min(1,t*10));Math.abs(h-r.fov)>.05&&(r.fov=h,r.updateProjectionMatrix())}}toggleCamera(){const t=this.game;t.camPref=t.camPref==="first"?"third":"first",t.settings.camera=t.camPref,t.saveSettings(),this.s&&!this.s.inVehicle&&(this.s.hidden=t.camPref==="first",this.s.group.visible=!this.s.hidden),t.hud.notify(t.camPref==="first"?"FIRST PERSON":"THIRD PERSON")}toggleCrouch(){this.game.crouch=!this.game.crouch,this.s&&(this.s.crouch=this.game.crouch)}tryJump(){this.jumpQueued=!0}onDamaged(t,e){this.lastDamage=this.game.time;const n=this.s;n&&n.health<30&&this.game.audio.alarm()}die(t){this.deaths++,this.dead=!0,this.aiming=!1,this.reloading=!1,this.s.reloading=!1,this.respawnT=this.game.replay?5:5.5,this.game.spectating=!0,this.game.interactVehicle=null,this.game.exitPointerLock()}respawn(t,e){const n=this.game,i=this.s;this.dead=!1,this.respawnT=0,this.reloading=!1,this.reloadT=0,this.fireCd=0,this.vy=0,this.onGround=!0,this.stamina=100,this.grenades.forEach(r=>n.scene.remove(r.mesh)),this.grenades.length=0,this.nades=3,i.inVehicle&&(i.inVehicle.controlled=!1,i.inVehicle=null),i.dead=!1,i.health=100,i.pos.set(t,n.world.groundAt(t,e),e),i.group.position.copy(i.pos),i.hidden=n.camPref==="first",i.group.visible=!i.hidden,i.marker&&(i.marker.visible=!1),i.ammo=this.magSize,i.reserve=this.weapon.reserve,i.weaponName=this.weapon.name,this.lastDamage=n.time-20,n.spectating=!1,n.replay=null,this.placeCameraBehind(),n.hud.notify("REDEPLOYED")}dispose(){this.grenades.forEach(t=>this.game.scene.remove(t.mesh)),this.grenades.length=0,this.s&&(this.game.scene.remove(this.s.group),this.s=null)}}const Iv={recruit:.65,regular:1,veteran:1.4},$i=new C,Xa=new C;class Dv{constructor(t){this.game=t,this.respawnT=2,this.objectiveT=0,this.squadTarget={blue:[],red:[]},this.cleanupT=0,this.vehicleScanT=0}pickSquadTargets(){const t=this.game;for(const e of["blue","red"]){const n=t.capturePoints.filter(o=>t.captureState[o.id].owner!==e).sort((o,l)=>{const c=Math.min(...t.capturePoints.filter(u=>t.captureState[u.id].owner===e).map(u=>Pe(o.x,o.z,u.x,u.z))),h=Math.min(...t.capturePoints.filter(u=>t.captureState[u.id].owner===e).map(u=>Pe(l.x,l.z,u.x,u.z)));return c-h}),r=t.capturePoints.filter(o=>t.captureState[o.id].owner===e)[0]||t.capturePoints[0],a=[];for(let o=0;o<8;o++){let l=n.length?n[o%n.length]:r;a.push(l)}this.squadTarget[e]=a}}objectiveFor(t){const e=this.squadTarget[t.team]||[],n=t.aiSquad??0;return e[n%Math.max(1,e.length)]||this.game.capturePoints[0]}los(t,e){const n=e.x-t.x,i=e.z-t.z,r=e.y-t.y,a=Math.hypot(n,i),o=Math.min(20,Math.ceil(a/8));for(let l=1;l<o;l++){const c=l/o,h=t.x+n*c,u=t.z+i*c,f=t.y+r*c;if(we(h,u)>f+.35)return!1}return!0}findTarget(t){const e=this.game;let n=null,i=190;const r=t.pos.x,a=t.pos.z;for(const o of e.soldiers){if(o.dead||o===t||o.team===t.team)continue;const l=o.inVehicle?o.inVehicle.pos.x:o.pos.x,c=o.inVehicle?o.inVehicle.pos.z:o.pos.z,h=Pe(r,a,l,c);if(h<i){const u=o.inVehicle?Xa.set(l,o.inVehicle.pos.y+2,c):o.headPos;this.los(t.aimPos,u)&&(i=h,n=o)}}if(!n)for(const o of e.vehicles){if(o.destroyed||o.team===t.team)continue;const l=Pe(r,a,o.pos.x,o.pos.z);if(l<150&&l<i&&this.los(t.aimPos,Xa.set(o.pos.x,o.pos.y+2,o.pos.z)))return i=l,n=o,{target:o,isVehicle:!0,dist:l}}return n?{target:n,isVehicle:!1,dist:i}:null}updateSoldiers(t){const e=this.game,n=Iv[e.settings.difficulty]||1;this.objectiveT-=t,this.objectiveT<=0&&(this.objectiveT=9,this.pickSquadTargets());for(const i of e.soldiers){if(i.isPlayer||i.dead||i.inVehicle)continue;i.aiState||(i.aiSquad=Math.floor(Math.random()*8),i.aiState={scanT:ut(0,.5),target:null,targetVehicle:!1,move:null,stuckT:0,lastX:i.pos.x,lastZ:i.pos.z,strafe:Math.random()<.5?1:-1,hold:ut(0,1.5),speed:ut(4.4,5.4)});const r=i.aiState;if(r.scanT-=t,r.hold-=t,r.scanT<=0){r.scanT=ut(.3,.55);const u=this.findTarget(i);r.target=u?u.target:null,r.targetVehicle=u?u.isVehicle:!1,r.dist=u?u.dist:0}r.target&&(r.target.dead||r.target.destroyed)&&(r.target=null);let a=0,o=0;const l=r.target;if(l){const u=l.pos||l.pos===0?l.pos:null,f=l.inVehicle?l.inVehicle.pos.x:u?u.x:l.pos.x,d=l.inVehicle?l.inVehicle.pos.z:u?u.z:l.pos.z,p=Pe(i.pos.x,i.pos.z,f,d);p>55?(a=f-i.pos.x,o=d-i.pos.z):p<14?(a=i.pos.x-f,o=i.pos.z-d):(a=-(d-i.pos.z)*r.strafe,o=(f-i.pos.x)*r.strafe),i.aiming=!0,i.yaw=Math.atan2(-(f-i.pos.x),-(d-i.pos.z))}else{const u=this.objectiveFor(i);if(!r.move||!r.targetObj||r.targetObj.id!==u.id||Pe(i.pos.x,i.pos.z,r.move.x,r.move.z)<6){r.targetObj=u;const d=Math.random()*6.283,p=u.r*.7*Math.sqrt(Math.random());r.move={x:u.x+Math.cos(d)*p,z:u.z+Math.sin(d)*p}}Pe(i.pos.x,i.pos.z,r.move.x,r.move.z)>4?(a=r.move.x-i.pos.x,o=r.move.z-i.pos.z):r.hold=1,i.aiming=!1}let c=!1;const h=Math.hypot(a,o);if(h>.6&&r.hold<=0){let u=a/h,f=o/h;const d=i.pos.x+u*5.5,p=i.pos.z+f*5.5;if(e.world.groundAt(d,p)<.45){const v=r.strafe,M=-f*v,y=u*v;e.world.groundAt(i.pos.x+M*6,i.pos.z+y*6)>.45?(u=M,f=y):(u=-u,f=-f)}const x=l?r.dist>55?r.speed*1.25:r.speed*.8:r.speed*(h>40?1.3:1),g=i.pos.x+u*x*t,m=i.pos.z+f*x*t;if(e.world.groundAt(g,m)>-.6){i.pos.x=g,i.pos.z=m,e.world.resolveCollision(i.pos,.5);const v=e.world.groundAt(i.pos.x,i.pos.z);i.pos.y=_d.lerp(i.pos.y,v,Math.min(1,t*18)),i.yaw=Math.atan2(-u,-f),c=!0}}if(i.animate(t),i.speedVis=c?5:0,i.running=c&&(l?r.dist>55:h>50),i.crouch=!1,i.fireT=(i.fireT||0)-t,l&&i.fireT<=0){const u=l.inVehicle?l.inVehicle.pos:l.pos,f=l.inVehicle?Xa.set(u.x,u.y+1.6,u.z):l.aimPos,d=Pe(i.pos.x,i.pos.z,u.x,u.z);if(d<175&&this.los(i.aimPos,f)){i.fireT=ut(.32,.62)*(i.role==="support"?.7:1),$i.copy(f),$i.x+=ut(-1.4,1.4),$i.y+=ut(-1.2,1.2),$i.z+=ut(-1.4,1.4);const p=i.aimPos.clone();e.fx.muzzle(p,$i.clone().sub(p).normalize(),.55),e.fx.tracer(p,$i,i.team==="blue"?10475775:16756890),Pe(e.camera.position.x,e.camera.position.z,i.pos.x,i.pos.z)<120&&e.audio.gun(null,.3);const x=Dt(.46-d*.0024,.08,.4)*n;if(Math.random()<x){const g=(i.role==="support"?ut(11,17):i.role==="scout"?ut(16,24):ut(9,15))*(.75+n*.25);l.takeDamage(g,i)}}}r.stuckT+=t,r.stuckT>2.4&&(Pe(r.lastX,r.lastZ,i.pos.x,i.pos.z)<.5&&!l&&(r.move=null,r.strafe*=-1,r.hold=0),r.lastX=i.pos.x,r.lastZ=i.pos.z,r.stuckT=0)}}updateVehicleTargets(t){const e=this.game;if(this.vehicleScanT-=t,!(this.vehicleScanT>0)){this.vehicleScanT=1.4;for(const n of e.vehicles){if(!n.ai||n.controlled||n.destroyed)continue;let i=null,r=340;for(const o of e.soldiers){if(o.dead||o.team===n.team)continue;const l=Pe(n.pos.x,n.pos.z,o.pos.x,o.pos.z);l<r&&(r=l,i=o)}n.aiEnemy=i;const a=n.aiTarget&&Pe(n.pos.x,n.pos.z,n.aiTarget.x,n.aiTarget.z)<(n.type==="boat"?55:30);if(!n.aiTarget||a||Math.random()<.06)if(n.type==="boat"){let o=null;for(let l=0;l<12;l++){const c=Math.random()*6.283,h=60+Math.random()*160,u=n.basePos.x+Math.cos(c)*h,f=n.basePos.z+Math.sin(c)*h;if(we(u,f)<-2.5){o={x:u,z:f};break}}n.aiTarget=o||{x:n.basePos.x,z:n.basePos.z}}else{const o=e.capturePoints.filter(l=>e.captureState[l.id].owner!==n.team);n.aiTarget=o.length?Hn(o):Hn(e.capturePoints)}}}}maintain(t){const e=this.game,n=e.match;if(!(!n||!n.active||n.over)){if(this.cleanupT-=t,this.respawnT-=t,this.cleanupT<=0){this.cleanupT=1.5;for(let i=e.soldiers.length-1;i>=0;i--){const r=e.soldiers[i];!r.isPlayer&&r.dead&&e.time-(r.deathTime||0)>12&&(r.dispose(),e.soldiers.splice(i,1))}}if(!(this.respawnT>0)){this.respawnT=2.4;for(const i of["blue","red"]){const r=e.botTarget?.[i]||0,a=e.soldiers.filter(c=>c.team===i&&!c.dead&&!c.isPlayer).length;if(a>=r||n[i+"Tickets"]<=0)continue;const o=e.capturePoints.filter(c=>e.captureState[c.id].owner===i);if(!o.length)continue;const l=Math.min(3,r-a);for(let c=0;c<l;c++){const h=Hn(o),u=e.pickSpawn(h,"infantry");u&&e.spawnBot(i,u.x+ut(-4,4),u.z+ut(-4,4))}}}}}}const nh={blue:4956136,red:15229263,neutral:10135206};class Nv{constructor(t){this.game=t,this.match=null,this.rallyT=0}reset(t,e,n={}){const i=this.game,r=n.tickets||350;this.match={mode:e,playerTeam:t,startTickets:r,blueTickets:r,redTickets:r,active:!0,over:!1,noEnd:e==="sandbox"||e==="testing",startedAt:i.time,endAt:i.time+900,blueDeaths:0,redDeaths:0},i.match=this.match,i.matchTime=0,i.captureTime={};for(const a of i.capturePoints){i.captureTime[a.id]=0;const o=i.captureState[a.id];o.owner=a.start,o.progress=a.start==="neutral"?0:100,o.captureTeam=null,o.contested=!1,this.paintFlag(a.id,o.owner)}return i.zoneCounts={},this.match}paintFlag(t,e){const n=this.game.world.flags&&this.game.world.flags[t];n&&n.clothMat&&n.clothMat.color.setHex(nh[e]||nh.neutral)}onDeath(t){const e=this.match;!e||e.over||(t==="blue"?(e.blueTickets=Math.max(0,e.blueTickets-.45),e.blueDeaths++):t==="red"&&(e.redTickets=Math.max(0,e.redTickets-.45),e.redDeaths++))}capturePointNear(t,e,n=0){for(const i of this.game.capturePoints)if(Pe(t,e,i.x,i.z)<i.r+n)return i;return null}update(t){const e=this.game,n=this.match;if(!n||!n.active||n.over)return;e.matchTime+=t;let i=0,r=0;const a={};for(const l of e.capturePoints){let c=0,h=0;for(const d of e.soldiers){if(d.dead)continue;const p=d.inVehicle?d.inVehicle.pos.x:d.pos.x,x=d.inVehicle?d.inVehicle.pos.z:d.pos.z;Pe(p,x,l.x,l.z)>l.r||(d.team==="blue"?c++:h++)}a[l.id]={blue:c,red:h};const u=e.captureState[l.id],f=u.owner;if(c>0&&h>0)u.contested=!0,u.captureTeam=null;else if(c>0||h>0){u.contested=!1;const d=c>0?"blue":"red",p=c>0?c:h;if(u.owner===d)u.progress=100,u.captureTeam=null;else{u.captureTeam!==d&&(u.captureTeam=d,u.progress=0);const x=100/7.5*Dt(.55+p*.32,.55,2.4);u.progress=Math.min(100,u.progress+t*x),u.progress>=100&&(u.owner=d,u.progress=100,u.captureTeam=null,e.captureTime[l.id]=e.matchTime,this.onCaptured(l,d,c,h))}}else u.contested=!1,u.captureTeam&&u.owner!==u.captureTeam?(u.progress=Math.max(0,u.progress-t*8),u.progress<=0&&(u.captureTeam=null)):u.owner!=="neutral"&&(u.progress=100);u.owner==="blue"?i++:u.owner==="red"&&r++,f!==u.owner&&this.paintFlag(l.id,u.owner)}if(e.zoneCounts=a,e.blueFlags=i,e.redFlags=r,!n.noEnd){const l=i-r;if(l>0?n.redTickets=Math.max(0,n.redTickets-t*(.16+.11*(l-1))):l<0&&(n.blueTickets=Math.max(0,n.blueTickets-t*(.16+.11*(-l-1)))),n.redTickets<=0||n.blueTickets<=0){this.finish(n.blueTickets<=0?"red":"blue");return}if(e.time>n.endAt){const c=n.blueTickets===n.redTickets?i===r?"draw":i>r?"blue":"red":n.blueTickets>n.redTickets?"blue":"red";this.finish(c);return}}const o=e.playerCtrl;o&&o.dead&&o.respawnT>0&&(o.respawnT-=t,o.respawnT<=0&&e.respawnPlayer()),this.rallyT-=t,this.rallyT<=0&&(this.rallyT=15+Math.random()*12,e.audio.radio(),e.hud.radio(e.audio.radioText()))}onCaptured(t,e,n,i){const r=this.game;this.match,r.hud.toast(t.name,e),r.audio.alarm(),this.paintFlag(t.id,e);const a=t.start==="neutral"?"SECURED":"CAPTURED";r.hud.radio(`<b class="${e}">${t.name}</b> ${a} — ${n} BLUE / ${i} RED`);const o=r.playerCtrl,l=r.captureState[t.id];o&&o.s&&!o.s.dead&&l.owner===o.team&&Pe(o.s.inVehicle?o.s.inVehicle.pos.x:o.s.pos.x,o.s.inVehicle?o.s.inVehicle.pos.z:o.s.pos.z,t.x,t.z)<t.r&&e===o.team&&(o.captures++,r.hud.notify(`CAPTURE CREDIT +1 — ${t.name}`,2.6),r.audio.hit(!0)),e===r.playerCtrl?.team&&l.owner===e&&r.hud.notify(`OBJECTIVE ${t.name} SECURED`,2.2)}finish(t){const e=this.game,n=this.match;!n||n.over||(n.over=!0,n.active=!1,n.winner=t,e.onMatchEnd(t))}}const tt=s=>document.getElementById(s),Es={blue:"#4b9fe8",red:"#e8614f",neutral:"#9aa6a6"},Uv=["loading","menu","deploy","settings","controlsScreen","about","results","mapScreen"],ih=["TIP // Capture points bleed enemy tickets. Hold more flags than the enemy to win.","TIP // Vehicles spawn at friendly capture points. Lose the flag, lose the armour.","TIP // Helicopters need collective input. SPACE lifts, CTRL settles.","TIP // A tank round carries splash damage. Aim for clustered infantry.","TIP // First person is tighter; third person shows more of the battlefield.","TIP // Enter any vehicle with E. Touch players use the USE button.","TIP // The carrier is a mobile airbase. Jets launch from its deck."];function qa(s){const t=Math.min(s.width,s.height)*.94;return{size:t,x:(s.width-t)/2,y:(s.height-t)/2}}function Cr(s,t,e){return[e.x+(s+ee/2)/ee*e.size,e.y+(t+ee/2)/ee*e.size]}function sh(s,t,e){return{x:(s-e.x)/e.size*ee-ee/2,z:(t-e.y)/e.size*ee-ee/2}}class Ov{constructor(t){this.game=t,this.team="blue",this.selectedSpawn=null,this.pendingMode="play",this.returnTo="menu",this.tipIdx=0,this.loadT=0,this._bind(),this._buildSpawnPanel(),this._applyDeviceLabels(),this.renderSpawnList(),this.drawMenuMap(),this.drawLoadMap(),this._setTips(),setInterval(()=>this._setTips(),5200),window.addEventListener("resize",()=>{this.drawMenuMap(),this.drawDeployMap(),this.updateRotateWarn()}),this.updateRotateWarn()}$(t){return tt(t)}qsa(t){return Array.from(document.querySelectorAll(t))}showScreen(t){for(const e of Uv){const n=tt(e);n&&n.classList.toggle("hidden",e!==t)}this.game.mapOpen=t==="mapScreen"}hideScreens(){this.showScreen(null)}showMenu(){this.showScreen("menu"),this.game.paused=!0,this.selectedSpawn=this._firstOwned(this.team),this.drawMenuMap()}_firstOwned(t){const e=this.game,n=e.capturePoints.filter(r=>e.captureState[r.id].owner===t);return(n.find(r=>r.key==="landing"||r.key==="airstrip")||n[0]||e.capturePoints[0]).id}openDeploy(t="play"){this.pendingMode=t,this.team=this.game.playerTeamPref||"blue",this.selectedSpawn=this._firstOwned(this.team),this.showScreen("deploy"),this.syncDeploy(),this.game.paused=!0,tt("condition-readout").textContent=t==="play"?"CONQUEST":t==="sandbox"?"SANDBOX":"CONQUEST"}syncDeploy(){const t=this.game;this.qsa(".team-btn").forEach(e=>e.classList.toggle("active",e.dataset.team===this.team)),tt("spawn-owner").textContent=this.team.toUpperCase()+" HELD",tt("spawn-owner").className="owner "+this.team,tt("bots-val").textContent=t.settings.botCount,tt("bots-range").value=t.settings.botCount,this.qsa("#difficulty button").forEach(e=>e.classList.toggle("active",e.dataset.diff===t.settings.difficulty)),this.qsa("#tickets button").forEach(e=>e.classList.toggle("active",+e.dataset.tick===t.settings.tickets)),this.renderSpawnList(),this.drawDeployMap()}renderSpawnList(){const t=this.game,e=tt("spawn-list");if(e){e.innerHTML="";for(const n of t.capturePoints){const i=t.captureState[n.id],r=i.owner===this.team,a=document.createElement("button");a.className="spawn-item"+(this.selectedSpawn===n.id?" active":"")+(r?"":" unavailable"),a.innerHTML=`<i class="sdot" style="background:${Es[i.owner]}"></i><span>${n.name}</span><small>${n.id}</small>`,a.addEventListener("click",()=>{if(!r){tt("spawn-note").textContent="That point is not under your control. Choose another insertion point.";return}this.selectedSpawn=n.id,this.game.selectedSpawnId=n.id,this.renderSpawnList(),this.drawDeployMap(),tt("spawn-note").textContent=`${n.name} — safe infantry insertion. Vehicles available at this point: ${this._vehicleSummary(n.id)}.`}),e.appendChild(a)}if(this.selectedSpawn){const n=t.capturePoints.find(i=>i.id===this.selectedSpawn);tt("spawn-note").textContent=`${n.name} — safe infantry insertion. Vehicles available at this point: ${this._vehicleSummary(n.id)}.`}}}_vehicleSummary(t){const e=this.game.world.spawns[t];if(!e)return"none";const n=[];for(const i of["tanks","apcs","trucks","buggies","helis","jets","boats"])e[i]&&e[i].length&&n.push(`${e[i].length} ${i}`);return n.length?n.join(", "):"infantry only"}drawMenuMap(){const t=tt("menu-map");if(!t)return;const e=t.getContext("2d"),n=t.width,i=t.height;e.clearRect(0,0,n,i);const r=this.game.world?.mapCanvas;if(r){e.drawImage(r,0,0,n,i),e.fillStyle="rgba(3,9,12,.42)",e.fillRect(0,0,n,i),e.strokeStyle="rgba(120,180,200,.16)",e.lineWidth=1;for(let l=1;l<8;l++)e.beginPath(),e.moveTo(n*l/8,0),e.lineTo(n*l/8,i),e.stroke(),e.beginPath(),e.moveTo(0,i*l/8),e.lineTo(n,i*l/8),e.stroke();for(const l of this.game.capturePoints){const c=this.game.captureState[l.id],[h,u]=Cr(l.x,l.z,{size:n,x:0,y:0});e.beginPath(),e.arc(h,u,8,0,7),e.fillStyle=Es[c.owner],e.fill(),e.strokeStyle="rgba(0,0,0,.5)",e.stroke(),e.font='bold 9px "Courier New"',e.fillStyle="#eaf2f4",e.textAlign="center",e.fillText(l.id,h,u-12)}const o=this.game.world.carrier;if(o){const[l,c]=Cr(o.center.x,o.center.z,{size:n,x:0,y:0});e.save(),e.translate(l,c),e.fillStyle="#e9b95a",e.fillRect(-5,-12,10,24),e.strokeStyle="#071014",e.strokeRect(-5,-12,10,24),e.restore()}}else{e.fillStyle="#071014",e.fillRect(0,0,n,i),e.strokeStyle="rgba(120,180,200,.15)";for(let o=1;o<12;o++)e.beginPath(),e.moveTo(n*o/12,0),e.lineTo(n*o/12,i),e.stroke(),e.beginPath(),e.moveTo(0,i*o/12),e.lineTo(n,i*o/12),e.stroke()}e.save(),e.globalCompositeOperation="lighter";const a=e.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(80,180,220,0)"),a.addColorStop(1,"rgba(80,180,220,.12)"),e.fillStyle=a,e.fillRect(0,0,n,i),e.restore(),this.menuTime=performance.now()}drawDeployMap(){const t=tt("deploy-map");if(!t)return;const e=this.game,n=t.getContext("2d"),i=t.width,r=t.height;n.clearRect(0,0,i,r),n.fillStyle="#04090c",n.fillRect(0,0,i,r);const a=qa(t),o=e.world?.mapCanvas;o&&(n.imageSmoothingEnabled=!0,n.drawImage(o,a.x,a.y,a.size,a.size),n.fillStyle="rgba(2,8,11,.36)",n.fillRect(a.x,a.y,a.size,a.size)),n.strokeStyle="rgba(120,180,200,.14)",n.lineWidth=1;for(let c=1;c<12;c++)n.beginPath(),n.moveTo(a.x+a.size*c/12,a.y),n.lineTo(a.x+a.size*c/12,a.y+a.size),n.stroke(),n.beginPath(),n.moveTo(a.x,a.y+a.size*c/12),n.lineTo(a.x+a.size,a.y+a.size*c/12),n.stroke();for(const c of e.capturePoints){const h=e.captureState[c.id],[u,f]=Cr(c.x,c.z,a),d=c.r/ee*a.size,p=h.owner===this.team;if(n.beginPath(),n.arc(u,f,Math.max(16,d),0,7),n.fillStyle=Es[h.owner]+"22",n.fill(),n.strokeStyle=Es[h.owner],n.lineWidth=p?2.4:1.4,n.stroke(),n.beginPath(),n.arc(u,f,5,0,7),n.fillStyle=Es[h.owner],n.fill(),n.font='bold 16px "Courier New"',n.fillStyle="#eef5f7",n.textAlign="center",n.fillText(c.id,u,f-Math.max(16,d)-8),n.font='10px "Courier New"',n.fillStyle="rgba(215,232,238,.82)",n.fillText(c.name,u,f+Math.max(16,d)+15),n.font='bold 8px "Courier New"',n.fillStyle=p?"#e9b95a":"rgba(160,180,190,.7)",n.fillText(p?"DEPLOYABLE":h.owner.toUpperCase(),u,f+Math.max(16,d)+27),this.selectedSpawn===c.id){const x=performance.now()/400;n.beginPath(),n.arc(u,f,Math.max(16,d)+7+Math.sin(x)*3,0,7),n.strokeStyle="#e9b95a",n.lineWidth=2,n.setLineDash([7,7]),n.stroke(),n.setLineDash([]),n.beginPath(),n.moveTo(u,f-Math.max(16,d)-24),n.lineTo(u-5,f-Math.max(16,d)-33),n.lineTo(u+5,f-Math.max(16,d)-33),n.closePath(),n.fillStyle="#e9b95a",n.fill()}}const l=e.world?.carrier;if(l){const[c,h]=Cr(l.center.x,l.center.z,a);n.save(),n.translate(c,h),n.fillStyle="#e9b95a",n.fillRect(-8,-26,16,52),n.strokeStyle="#071014",n.lineWidth=2,n.strokeRect(-8,-26,16,52),n.fillStyle="#071014",n.fillRect(-2,-22,4,24),n.restore()}n.font='9px "Courier New"',n.fillStyle="rgba(150,180,190,.55)",n.textAlign="left",n.fillText("RAVEN ARCHIPELAGO // TACTICAL OVERVIEW",a.x+10,a.y+18),n.textAlign="right",n.fillText("CLICK A FRIENDLY FLAG TO SELECT",a.x+a.size-10,a.y+a.size-10)}drawLoadMap(){const t=tt("load-map");if(!t)return;const e=t.getContext("2d"),n=t.width,i=t.height;e.fillStyle="#05090c",e.fillRect(0,0,n,i),e.strokeStyle="rgba(90,150,170,.22)",e.lineWidth=1;for(let r=1;r<8;r++)e.beginPath(),e.moveTo(n*r/8,0),e.lineTo(n*r/8,i),e.stroke(),e.beginPath(),e.moveTo(0,i*r/8),e.lineTo(n,i*r/8),e.stroke();e.fillStyle="rgba(75,159,232,.24)";for(let r=0;r<14;r++){const a=Math.random()*n,o=Math.random()*i,l=1+Math.random()*3;e.beginPath(),e.arc(a,o,l,0,7),e.fill()}e.strokeStyle="rgba(75,159,232,.5)",e.beginPath(),e.arc(n/2,i/2,n*.34,0,7),e.stroke(),e.font='9px "Courier New"',e.fillStyle="rgba(160,200,215,.65)",e.textAlign="center",e.fillText("SCANNING THEATRE",n/2,i-18)}setLoading(t,e){const n=tt("load-bar"),i=tt("load-pct"),r=tt("load-status");n&&(n.style.width=Math.round(t*100)+"%"),i&&(i.textContent=Math.round(t*100)+"%"),r&&e&&(r.textContent=e),this.game.world&&t>.6&&this.drawLoadMap()}_setTips(){const t=tt("load-tip");t&&(t.textContent=ih[this.tipIdx++%ih.length])}_applyDeviceLabels(){const t=this.game,e=t.device,n=e.mobile?e.isAndroid?"ANDROID":e.isIOS?"APPLE":"MOBILE":"DESKTOP";tt("btn-device").textContent="DEVICE: "+n,tt("device-foot").textContent=`${e.platform} · ${e.cores} CORES · ${(e.gpu||"").slice(0,40)}`,tt("settings-device").textContent=e.platform,tt("controls-device").textContent=(e.touch?"TOUCH + ":"")+"KEYBOARD/MOUSE",tt("dev-platform").textContent=e.platform,tt("dev-class").textContent=e.mobile?e.coarse?"TOUCH MOBILE":"MOBILE BROWSER":"DESKTOP CLASS",tt("dev-gpu").textContent=e.gpu||"—",tt("dev-input").textContent=e.touch?"TOUCH / GESTURE":"MOUSE + KEYBOARD",tt("dev-preset").textContent=(t.settings.quality||e.preset).toUpperCase()}updateRotateWarn(){const t=tt("rotate-warn");if(!t)return;const e=this.game.device.mobile&&window.innerHeight>window.innerWidth&&this.game.inMatch;t.classList.toggle("hidden",!e)}_setTimeWeather(){const t=this.game.world;if(!t)return;const e=Math.floor(t.timeOfDay),n=Math.floor(t.timeOfDay%1*60);tt("menu-time").textContent=String(e).padStart(2,"0")+":"+String(n).padStart(2,"0"),tt("menu-weather").textContent=(t.weather||"clear").toUpperCase(),tt("settings-device").textContent=this.game.device.platform}_bind(){this.qsa("[data-menu]").forEach(e=>e.addEventListener("click",()=>{const n=e.dataset.menu;this.game.audioInit(),n==="play"?this.openDeploy("play"):n==="instant"?this.game.startQuick("instant"):n==="sandbox"?this.game.startQuick("sandbox"):n==="testing"?this.game.startQuick("testing"):n==="settings"?(this.returnTo="menu",this.showScreen("settings"),this.syncSettings()):n==="controls"?this.showScreen("controlsScreen"):n==="about"&&this.showScreen("about")})),tt("btn-device").addEventListener("click",()=>{this.returnTo="menu",this.showScreen("settings"),this.syncSettings()}),tt("btn-sound").addEventListener("click",()=>this.toggleSound()),this.qsa("[data-back]").forEach(e=>e.addEventListener("click",()=>{this.game.audio.click(),this.returnTo==="pause"?(this.returnTo="menu",this.showScreen(null),this.showPause(!0)):this.showMenu()})),this.qsa(".team-btn").forEach(e=>e.addEventListener("click",()=>{this.team=e.dataset.team,this.game.playerTeamPref=this.team,this.game.capturePoints.some(n=>n.id===this.selectedSpawn&&this.game.captureState[n.id].owner===this.team)||(this.selectedSpawn=this._firstOwned(this.team)),this.game.selectedSpawnId=this.selectedSpawn,this.game.audio.click(),this.syncDeploy()})),tt("bots-range").addEventListener("input",e=>{this.game.settings.botCount=+e.target.value,tt("bots-val").textContent=e.target.value,this.game.saveSettings()}),this.qsa("#difficulty button").forEach(e=>e.addEventListener("click",()=>{this.game.settings.difficulty=e.dataset.diff,this.qsa("#difficulty button").forEach(n=>n.classList.toggle("active",n===e)),this.game.saveSettings(),this.game.audio.click()})),this.qsa("#tickets button").forEach(e=>e.addEventListener("click",()=>{this.game.settings.tickets=+e.dataset.tick,this.qsa("#tickets button").forEach(n=>n.classList.toggle("active",n===e)),this.game.saveSettings(),this.game.audio.click()})),tt("deploy-go").addEventListener("click",()=>{this.game.deploy({mode:this.pendingMode,team:this.team,spawnId:this.selectedSpawn,bots:this.game.settings.botCount,tickets:this.game.settings.tickets,difficulty:this.game.settings.difficulty})}),tt("deploy-map").addEventListener("mousemove",e=>{const n=e.currentTarget,i=n.getBoundingClientRect(),r=(e.clientX-i.left)/i.width*n.width,a=(e.clientY-i.top)/i.height*n.height,o=sh(r,a,qa(n));tt("deploy-coords").textContent=`GRID ${Math.round((o.x+ee/2)/10)} / ${Math.round((o.z+ee/2)/10)}`}),tt("deploy-map").addEventListener("click",e=>{const n=e.currentTarget,i=n.getBoundingClientRect(),r=(e.clientX-i.left)/i.width*n.width,a=(e.clientY-i.top)/i.height*n.height,o=sh(r,a,qa(n));let l=null,c=1e9;for(const h of this.game.capturePoints){const u=Math.hypot(h.x-o.x,h.z-o.z);u<c&&(c=u,l=h)}l&&c<120&&this.game.captureState[l.id].owner===this.team&&(this.selectedSpawn=l.id,this.game.selectedSpawnId=l.id,this.renderSpawnList(),this.drawDeployMap(),this.game.audio.click())});const t=(e,n,i)=>{this.qsa(`#${e} button`).forEach(r=>r.addEventListener("click",()=>{this.qsa(`#${e} button`).forEach(a=>a.classList.toggle("active",a===r)),i(r.dataset[n]),this.game.saveSettings(),this.game.audio.click()}))};t("quality","q",e=>this.game.applyQuality(e)),t("shadows","sh",e=>{this.game.settings.shadows=e,this.game.applyRendererSettings()}),t("fpslimit","fps",e=>{this.game.settings.fpsLimit=+e}),t("weather","w",e=>{this.game.settings.weather=e,this.game.world.setWeather(e),this._setTimeWeather()}),t("cameraPref","cam",e=>{this.game.camPref=e,this.game.settings.camera=e,this.game.refreshPlayerVisibility()}),t("layout","lay",e=>{this.game.settings.layout=e,this.game.updateInputMode()}),t("quality","q",e=>{this.game.settings.quality=e}),tt("adaptive").addEventListener("change",e=>{this.game.settings.adaptive=e.target.checked,this.game.applyRendererSettings()}),tt("scale").addEventListener("input",e=>{this.game.settings.resolutionScale=+e.target.value/100,tt("scale-val").textContent=e.target.value+"%",this.game.applyRendererSettings()}),tt("draw").addEventListener("input",e=>{this.game.settings.drawScale=+e.target.value/100,tt("draw-val").textContent=e.target.value+"%",this.game.applyRendererSettings()}),tt("perfToggle").addEventListener("change",e=>{this.game.settings.perf=e.target.checked,tt("perf").classList.toggle("hidden",!e.target.checked)}),tt("replayToggle").addEventListener("change",e=>{this.game.settings.replayCamera=e.target.checked}),tt("markersToggle").addEventListener("change",e=>{this.game.settings.markers=e.target.checked,this.game.showMarkers=e.target.checked}),tt("volume").addEventListener("input",e=>{this.game.settings.volume=+e.target.value/100,tt("vol-val").textContent=e.target.value+"%",this.game.audio.setVolumes(this.game.settings.volume,this.game.settings.music)}),tt("music").addEventListener("input",e=>{this.game.settings.music=+e.target.value/100,tt("mus-val").textContent=e.target.value+"%",this.game.audio.setVolumes(this.game.settings.volume,this.game.settings.music)}),tt("radioToggle").addEventListener("change",e=>{this.game.settings.radio=e.target.checked,this.game.audio.radioOn=e.target.checked}),tt("sensitivity").addEventListener("input",e=>{this.game.settings.sensitivity=+e.target.value/100,tt("sens-val").textContent=this.game.settings.sensitivity.toFixed(1)+"x"}),tt("stickSize").addEventListener("input",e=>{this.game.settings.stickScale=+e.target.value/100,tt("stick-val").textContent=e.target.value+"%",this.game.applyInputLayout()}),tt("invertY").addEventListener("change",e=>{this.game.settings.invertY=e.target.checked}),tt("reset-settings").addEventListener("click",()=>{this.game.resetSettings(),this.syncSettings()}),tt("map-close").addEventListener("click",()=>this.game.closeMap()),tt("map-zoom-in").addEventListener("click",()=>{this.game.hud.tacZoom=Dt(this.game.hud.tacZoom+.2,.7,2.2)}),tt("map-zoom-out").addEventListener("click",()=>{this.game.hud.tacZoom=Dt(this.game.hud.tacZoom-.2,.7,2.2)}),tt("tac-objectives").addEventListener("click",e=>{const n=e.target.closest("[data-tacspawn]");if(!n)return;const i=n.dataset.tacspawn;this.game.captureState[i].owner===this.game.player.team&&this.game.setSelectedSpawn(i)}),tt("pause-resume").addEventListener("click",()=>this.game.resume()),tt("pause-settings").addEventListener("click",()=>{this.returnTo="pause",this.showPause(!1),this.showScreen("settings"),this.syncSettings()}),tt("pause-map").addEventListener("click",()=>{this.showPause(!1),this.game.openMap()}),tt("pause-camera").addEventListener("click",()=>{this.game.playerCtrl?.toggleCamera(),this.showPause(!1),this.game.resume()}),tt("pause-restart").addEventListener("click",()=>{this.showPause(!1),this.game.restartMatch()}),tt("pause-quit").addEventListener("click",()=>{this.showPause(!1),this.game.quitToMenu()}),tt("res-menu").addEventListener("click",()=>this.game.quitToMenu()),tt("res-again").addEventListener("click",()=>this.game.restartMatch()),tt("sp-close").addEventListener("click",()=>tt("spawnPanel").classList.add("hidden")),tt("spawnPanelBtn").addEventListener("click",()=>tt("spawnPanel").classList.toggle("hidden")),this.syncSettings()}_buildSpawnPanel(){const t=tt("sp-grid");if(!t)return;const e=[["tank","MBT"],["apc","APC"],["truck","TRANSPORT"],["buggy","RECON"],["heli","HELICOPTER"],["jet","FIGHTER"],["boat","PATROL BOAT"]];for(const[i,r]of e){const a=document.createElement("button");a.textContent="+ "+r,a.addEventListener("click",()=>this.game.spawnSandboxVehicle(i)),t.appendChild(a)}for(const[i,r]of[["blue","BLUE SQUAD"],["red","RED SQUAD"]]){const a=document.createElement("button");a.textContent="+ "+r,a.addEventListener("click",()=>this.game.spawnSandboxSquad(i)),t.appendChild(a)}const n=document.createElement("button");n.textContent="+ AMMO / HEALTH",n.addEventListener("click",()=>this.game.sandboxResupply()),t.appendChild(n)}toggleSound(){const t=this.game;t.soundOn=!t.soundOn,t.settings.sound=t.soundOn,t.saveSettings(),tt("btn-sound").textContent=t.soundOn?"AUDIO ON":"AUDIO OFF",t.soundOn&&t.audioInit(),t.audio.setVolumes(t.soundOn?t.settings.volume:0,t.soundOn?t.settings.music:0)}syncSettings(){const t=this.game.settings,e=(n,i,r)=>this.qsa(`#${n} button`).forEach(a=>a.classList.toggle("active",a.dataset[i]===String(r)));e("quality","q",t.quality),e("shadows","sh",t.shadows),e("fpslimit","fps",t.fpsLimit),e("weather","w",t.weather),e("cameraPref","cam",t.camera),e("layout","lay",t.layout),tt("adaptive").checked=!!t.adaptive,tt("scale").value=Math.round(t.resolutionScale*100),tt("scale-val").textContent=Math.round(t.resolutionScale*100)+"%",tt("draw").value=Math.round(t.drawScale*100),tt("draw-val").textContent=Math.round(t.drawScale*100)+"%",tt("perfToggle").checked=!!t.perf,tt("replayToggle").checked=!!t.replayCamera,tt("markersToggle").checked=!!t.markers,tt("volume").value=Math.round(t.volume*100),tt("vol-val").textContent=Math.round(t.volume*100)+"%",tt("music").value=Math.round(t.music*100),tt("mus-val").textContent=Math.round(t.music*100)+"%",tt("radioToggle").checked=!!t.radio,tt("sensitivity").value=Math.round(t.sensitivity*100),tt("sens-val").textContent=t.sensitivity.toFixed(1)+"x",tt("stickSize").value=Math.round(t.stickScale*100),tt("stick-val").textContent=Math.round(t.stickScale*100)+"%",tt("invertY").checked=!!t.invertY,tt("perf").classList.toggle("hidden",!t.perf),this._applyDeviceLabels(),this._setTimeWeather()}showPause(t){const e=tt("pause");if(e&&(e.classList.toggle("hidden",!t),t)){const n=this.game,i=n.capturePoints.filter(a=>n.captureState[a.id].owner==="blue").length,r=n.capturePoints.filter(a=>n.captureState[a.id].owner==="red").length;tt("pause-stats").textContent=`BLUE ${i} — ${r} RED · ${Ns(n.matchTime)} · ${Math.ceil(n.match?.blueTickets||0)} / ${Math.ceil(n.match?.redTickets||0)} TICKETS`}}showResults(t){const e=this.game;this.showPause(!1),this.showScreen("results");const n=t===e.playerCtrl.team,i=t==="draw";tt("results").classList.toggle("defeat",!n&&!i),tt("res-title").textContent=i?"STALEMATE":n?"VICTORY":"DEFEAT",tt("res-sub").textContent=i?"OPERATION ENDS IN A DRAW — NO SIDE CONTROLS THE ARCHIPELAGO":n?`${e.playerCtrl.team.toUpperCase()} FEDERATION HOLDS THE ARCHIPELAGO`:"THE ISLAND CHAIN HAS FALLEN";const r=e.match;tt("res-time").textContent=Ns(e.matchTime),tt("res-tickets").textContent=`${Math.ceil(r.blueTickets)} — ${Math.ceil(r.redTickets)}`,tt("res-flags").textContent=`${e.blueFlags} — ${e.redFlags}`,tt("res-bots").textContent=e.soldiers.filter(o=>!o.isPlayer&&!o.dead).length;const a=e.playerCtrl;tt("res-kills").textContent=a.kills,tt("res-deaths").textContent=a.deaths,tt("res-caps").textContent=a.captures,tt("res-vehicle").textContent=Ns(a.vehicleTime),tt("res-report").textContent=i?"Both fleets exhausted their reserves. The archipelago remains contested; a new operation will decide its fate.":n?`Blue forces broke the Red Coalition's hold on the island chain. ${e.blueFlags} of ${e.capturePoints.length} flags were held at the close of the operation.`:`Red Coastal Defence outlasted the naval expeditionary force. Blue held ${e.blueFlags} flags when tickets ran dry.`,tt("hud").classList.add("hidden"),tt("touch-controls").classList.add("hidden"),tt("spawnPanelBtn").classList.add("hidden"),tt("spawnPanel").classList.add("hidden"),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),e.exitPointerLock()}}const Go=s=>document.getElementById(s);function Fv(s){const t=s.canvas;window.addEventListener("keydown",e=>{if(e.repeat){s.keys[e.code]=!0;return}if(s.keys[e.code]=!0,["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),s.audioInit(),!s.inMatch)return;if(e.code==="Escape"){s.mapOpen?s.closeMap():s.resultsShown||s.togglePause();return}if(s.resultsShown||s.match?.over)return;if(e.code==="Tab"||e.code==="KeyM"){e.preventDefault(),s.paused||s.toggleMap();return}if(s.paused)return;const n=s.playerCtrl;switch(e.code){case"KeyV":n?.toggleCamera();break;case"KeyR":n?.startReload();break;case"KeyG":n?.throwGrenade();break;case"KeyE":n?.toggleVehicle();break;case"KeyC":n?.toggleCrouch();break;case"KeyF":n?.inVehicle||n?.startReload();break;case"KeyL":n?.inVehicle&&n.inVehicle.type==="jet"&&(s.input.gearToggle=!0);break;case"KeyH":n?.inVehicle&&n.inVehicle.type==="heli"&&(n.hoverAssist=!n.hoverAssist,s.hud.notify("HOVER ASSIST "+(n.hoverAssist?"ON":"OFF")));break;case"KeyP":s.settings.perf=!s.settings.perf,Go("perf")?.classList.toggle("hidden",!s.settings.perf),s.saveSettings();break;case"KeyI":n?.toggleCamera();break}}),window.addEventListener("keyup",e=>{s.keys[e.code]=!1}),window.addEventListener("blur",()=>{s.keys={},s.mouseDown=!1}),t.addEventListener("mousedown",e=>{if(s.audioInit(),!(!s.inMatch||s.paused||s.resultsShown)){if(e.button===0&&(s.mouseDown=!0,!s.touchEnabled&&document.pointerLockElement!==t)){s.requestPointerLock();return}e.button===2&&s.playerCtrl&&(s.playerCtrl.aimHeld=!0)}}),window.addEventListener("mouseup",e=>{e.button===0&&(s.mouseDown=!1),e.button===2&&s.playerCtrl&&(s.playerCtrl.aimHeld=!1)}),t.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("mousemove",e=>{document.pointerLockElement===t&&s.inMatch&&!s.paused&&s.playerCtrl&&s.playerCtrl.look(e.movementX||0,e.movementY||0)}),document.addEventListener("wheel",e=>{!s.inMatch||s.paused||!s.playerCtrl?.s?.inVehicle||(s.camera.fov=Math.max(35,Math.min(85,s.camera.fov+Math.sign(e.deltaY)*3)),s.camera.updateProjectionMatrix())},{passive:!0}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===t){s.pointerLocked=!0;return}s.pointerLocked=!1,s.inMatch&&!s.paused&&!s.resultsShown&&!s.mapOpen&&!s.touchEnabled&&s.openPause()}),document.addEventListener("pointerdown",()=>s.audioInit(),{once:!0}),zv(s)}function zv(s){const t=Go("stick-zone"),e=t?.querySelector(".stick-knob"),n=Go("look-zone");let i=null,r=null,a=60,o=null,l=0,c=0;if(t){t.addEventListener("pointerdown",f=>{if(i!==null)return;i=f.pointerId;const d=t.getBoundingClientRect();a=d.width*.36,r={x:d.left+d.width/2,y:d.top+d.height/2},t.setPointerCapture(f.pointerId),h(f)});const h=f=>{if(f.pointerId!==i||!r)return;let d=(f.clientX-r.x)/a,p=(f.clientY-r.y)/a;const x=Math.hypot(d,p);x>1&&(d/=x,p/=x),s.playerCtrl.touchMove.x=d,s.playerCtrl.touchMove.y=p,e&&(e.style.transform=`translate(calc(-50% + ${d*a*.7}px), calc(-50% + ${p*a*.7}px))`)};t.addEventListener("pointermove",h);const u=f=>{f.pointerId===i&&(i=null,s.playerCtrl.touchMove.x=0,s.playerCtrl.touchMove.y=0,e&&(e.style.transform="translate(-50%,-50%)"))};t.addEventListener("pointerup",u),t.addEventListener("pointercancel",u)}if(n){n.addEventListener("pointerdown",u=>{o===null&&(o=u.pointerId,l=u.clientX,c=u.clientY,n.setPointerCapture(u.pointerId))}),n.addEventListener("pointermove",u=>{if(u.pointerId!==o)return;const f=u.clientX-l,d=u.clientY-c;l=u.clientX,c=u.clientY,s.playerCtrl.look(f*1.6,d*1.6)});const h=u=>{u.pointerId===o&&(o=null)};n.addEventListener("pointerup",h),n.addEventListener("pointercancel",h)}document.querySelectorAll(".tbtn").forEach(h=>{const u=h.dataset.touch,f=()=>s.playerCtrl,d=x=>{if(x.preventDefault(),x.stopPropagation(),s.audioInit(),!(!s.inMatch||s.paused))switch(h.classList.add("on"),u){case"fire":f().touchFire=!0;break;case"aim":f().aimHeld=!f().aimHeld,h.classList.toggle("on",f().aimHeld);break;case"reload":f().startReload();break;case"jump":f().tryJump();break;case"crouch":f().toggleCrouch();break;case"use":f().toggleVehicle();break;case"grenade":f().throwGrenade();break;case"thrUp":f().touchUp=!0;break;case"thrDown":f().touchDown=!0;break;case"brake":f().touchBrake=!0;break;case"gear":f().inVehicle&&(s.input.gearToggle=!0);break;case"camera":f().toggleCamera();break;case"hover":f().hoverAssist=!f().hoverAssist,s.hud.notify("HOVER ASSIST "+(f().hoverAssist?"ON":"OFF"));break}},p=x=>{switch(h.classList.remove("on"),u){case"fire":f().touchFire=!1;break;case"thrUp":f().touchUp=!1;break;case"thrDown":f().touchDown=!1;break;case"brake":f().touchBrake=!1;break}u==="aim"&&h.classList.toggle("on",f().aimHeld)};h.addEventListener("pointerdown",d),h.addEventListener("pointerup",p),h.addEventListener("pointercancel",p),h.addEventListener("pointerleave",p)})}const qe=s=>document.getElementById(s),rh={quality:"high",adaptive:!0,resolutionScale:1,drawScale:1,shadows:"high",fpsLimit:60,weather:"clear",camera:"third",layout:"auto",perf:!0,replayCamera:!0,markers:!0,volume:.8,music:.35,radio:!0,sensitivity:1,stickScale:1,invertY:!1,botCount:80,difficulty:"regular",tickets:350,sound:!0},kv=[["tanks","tank"],["apcs","apc"],["trucks","truck"],["buggies","buggy"],["helis","heli"],["jets","jet"],["boats","boat"]];function Bv(){const s=document.createElement("canvas");s.width=s.height=48;const t=s.getContext("2d"),e=t.createRadialGradient(24,24,2,24,24,22);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.arc(24,24,22,0,7),t.fill();const n=new $n(s);return n.colorSpace=We,n}class Gv{constructor(t){this.canvas=t,this.settings=this.loadSettings(),this.soundOn=this.settings.sound!==!1,this.playerTeamPref="blue",this.selectedSpawnId="B",this.camPref=this.settings.camera||"third",this.showMarkers=this.settings.markers!==!1,this.keys={},this.mouseDown=!1,this.pointerLocked=!1,this.input={forward:0,back:0,strafe:0,brake:!1,fire:!1,firePrimary:!1,aim:!1,up:!1,down:!1,pitch:0,roll:0,yaw:0,throttle:0,gearToggle:!1},this.soldiers=[],this.vehicles=[],this.ragdolls=[],this.captureState={},this.captureTime={},this.zoneCounts={},this.blueFlags=0,this.redFlags=0,this.match=null,this.matchTime=0,this.inMatch=!1,this.resultsShown=!1,this.paused=!0,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.crouch=!1,this.interactVehicle=null,this.botTarget={blue:0,red:0},this.time=0,this.menuAngle=.7,this.dynScale=1,this.fps=60,this.lastRender=0,this.lastTime=0,this.frameCount=0,this.fpsClock=0,this.adaptClock=0,this.respawnT=0,this.lastConfig=null;try{this.renderer=new Lx({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(e){throw qe("fatal").classList.remove("hidden"),qe("fatal-msg").textContent="WebGL2 is required to run this simulation. "+(e?.message||""),e}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=We,this.renderer.toneMapping=Ho,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ya,this.scene=new Dd,this.camera=new pn(70,window.innerWidth/window.innerHeight,.08,5200),this.camera.position.set(900,260,1050),this.camera.lookAt(0,20,0),this.device=Bx(this.renderer),this._hadSaved||(this.settings.quality=this.device.preset,this.settings.adaptive=!!this.device.mobile,this.settings.resolutionScale=this.device.mobile?.88:1,this.settings.shadows=this.device.preset==="low"?"off":"high",this.settings.fpsLimit=(this.device.mobile,60),this.settings.botCount=this.device.mobile?46:80),this.quality=this.settings.quality,this.fx=new _v(this.scene),this.audio=new yv,this.audio.radioOn=this.settings.radio!==!1,this.markerTex=Bv(),this.capturePoints=[],this.playerCtrl=null,this.player=null,this.ai=null,this.matchMgr=null,this.hud=null,this.ui=null,this._resize=()=>this.onResize(),window.addEventListener("resize",this._resize)}loadSettings(){let t=null;try{t=JSON.parse(localStorage.getItem("ravenfield.settings")||"null")}catch{}return this._hadSaved=!!t,{...rh,...t||{}}}saveSettings(){try{localStorage.setItem("ravenfield.settings",JSON.stringify(this.settings))}catch{}}resetSettings(){this.settings={...rh},this.device&&(this.settings.quality=this.device.preset,this.settings.adaptive=!!this.device.mobile,this.settings.resolutionScale=this.device.mobile?.88:1,this.settings.shadows=this.device.preset==="low"?"off":"high"),this.camPref=this.settings.camera,this.showMarkers=this.settings.markers,this.applyRendererSettings(!0),this.applyInputLayout(),this.world?.setQuality(this.settings.quality),this.world?.setWeather(this.settings.weather),this.saveSettings(),this.hud?.notify("SETTINGS RESET TO HARDWARE DEFAULT")}applyRendererSettings(t=!1){if(!this.renderer)return;const e=this.settings.quality,n=window.devicePixelRatio||1,i=e==="low"?1:e==="medium"?1.4:2,r=(this.settings.adaptive?this.dynScale:1)*this.settings.resolutionScale;this.renderer.setPixelRatio(Dt(Math.min(n,i)*r,.5,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1);const a=this.settings.shadows;this.renderer.shadowMap.enabled=a!=="off",this.renderer.shadowMap.type=a==="high"?Ya:Cs,this.world?.setQuality(e),this.world?.sun&&(this.world.sun.castShadow=a!=="off"),this.camera.far=Dt(4300*(this.settings.drawScale||1),3e3,5600),this.camera.updateProjectionMatrix(),qe("perf")?.classList.toggle("hidden",!this.settings.perf),t&&this.saveSettings()}applyQuality(t){this.settings.quality=t,this.world?.setQuality(t),this.applyRendererSettings(!0),this.ui?._applyDeviceLabels(),this.inMatch&&this.hud?.notify("GRAPHICS PRESET — "+t.toUpperCase())}applyInputLayout(){const t=this.settings.layout,e=t==="desktop"?!1:t==="touch"?!0:!!this.device?.touch;this.touchEnabled=e,document.body.classList.toggle("touch-device",e),document.body.classList.toggle("no-touch",!e);const n=qe("stick-zone"),i=document.querySelector(".touch-buttons");n&&(n.style.transform=`scale(${this.settings.stickScale||1})`),i&&(i.style.transform=`scale(${this.settings.stickScale||1})`),this.updateTouchVisibility(),this.saveSettings()}updateInputMode(){this.applyInputLayout()}updateTouchVisibility(){const t=this.inMatch&&this.touchEnabled&&!this.resultsShown;if(qe("touch-controls")?.classList.toggle("hidden",!t),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),!this.inMatch)return;const e=this.playerCtrl;!e||!e.s||e.dead||e.dead&&this.spectating?document.body.classList.add("mode-spectator"):e.s.inVehicle?document.body.classList.add("mode-vehicle"):document.body.classList.add("mode-infantry")}audioInit(){if(this.audio.ready){this.soundOn&&this.audio.setVolumes(this.settings.volume,this.settings.music);return}if(this.settings.sound===!1){this.soundOn=!1;return}this.audio.init(),this.audio.setVolumes(this.settings.volume,this.settings.music),this.audio.radioOn=this.settings.radio!==!1}async init(){this.updateLoading(.03,"INITIALIZING SYSTEMS"),this.world=new gv(this.scene,this.renderer,this.settings.quality,(t,e)=>this.updateLoading(t,e)),await this.world.ready,this.capturePoints=this.world.capturePoints;for(const t of this.capturePoints)this.captureState[t.id]={owner:t.start,progress:t.start==="neutral"?0:100,captureTeam:null,contested:!1},this.captureTime[t.id]=0;this.blueFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="blue").length,this.redFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="red").length,this.hud=new Mv(this),this.matchMgr=new Nv(this),this.playerCtrl=new Lv(this),this.ai=new Dv(this),this.applyRendererSettings(),this.applyInputLayout(),this.world.setWeather(this.settings.weather),this.settings.weather,this.ui=new Ov(this),Fv(this),this.updateLoading(1,"SYSTEMS READY"),this.audio.setVolumes(this.soundOn?this.settings.volume:0,this.soundOn?this.settings.music:0),await new Promise(t=>setTimeout(t,260)),qe("loading").classList.add("hidden"),this.inMatch=!1,this.paused=!0,this.ui.showMenu(),this.camera.position.set(930,265,1080),this.camera.lookAt(0,24,0),this.camera.fov=58,this.camera.updateProjectionMatrix(),this.lastTime=performance.now(),this.lastRender=this.lastTime,requestAnimationFrame(t=>this.loop(t))}updateLoading(t,e){const n=qe("load-bar"),i=qe("load-pct"),r=qe("load-status");n&&(n.style.width=Math.round(t*100)+"%"),i&&(i.textContent=Math.round(t*100)+"%"),r&&e&&(r.textContent=e)}onResize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.applyRendererSettings(),this.ui?.updateRotateWarn()}loop(t){requestAnimationFrame(i=>this.loop(i)),this.lastTime||(this.lastTime=t),Math.min(.06,Math.max(0,(t-this.lastTime)/1e3)),this.lastTime=t;const e=this.settings.fpsLimit||60;if(e<120){const i=1e3/e-1.5;if(t-this.lastRender<i)return}const n=Math.min(.06,Math.max(1e-4,(t-this.lastRender)/1e3));this.lastRender=t,this.time+=n,this.inMatch?(!this.paused&&this.match&&!this.match.over?this.updateGame(n):this.idleMatch(n),(this.mapOpen||this.paused)&&this.hud?.update(n)):this.updateMenu(n),this.renderer.render(this.scene,this.camera),this.trackPerf(t,n)}updateMenu(t){this.menuAngle+=t*.035;const e=this.menuAngle;this.camera.position.set(Math.cos(e)*1080,250+Math.sin(e*.7)*26,Math.sin(e)*880+120),this.camera.lookAt(0,22,-40),this.camera.fov=56,this.camera.updateProjectionMatrix(),this.world?.update(t,this.time,null,this.camera),this.fx.update(t)}idleMatch(t){const e=this.playerCtrl?.s?this.playerCtrl.s.pos:this.camera.position;this.world?.update(t,this.time,e,this.camera),this.replay&&(this.replay.t+=t,this.replay.t>5&&(this.replay=null)),this.paused||this.fx.update(t)}updateGame(t){const e=this.playerCtrl;if(!e||!e.s)return;e.handleInput(t),e.s.inVehicle||e.updateMovement(t),this.ai.updateVehicleTargets(t);for(const i of this.vehicles)i.update(t,e.lookYaw,e.lookPitch);e.updateCamera(t),e.updateWeapons(t),this.replay&&(this.replay.t+=t,this.replay.t>5&&(this.replay=null)),this.ai.updateSoldiers(t),this.ai.maintain(t),this.matchMgr.update(t),this.updateInteract(),this.cleanup(t);const n=e.s.pos;if(this.world.update(t,this.time,n,this.camera),this.fx.update(t),this.hud.update(t),this.updateTouchVisibility(),e.s.inVehicle&&e.inVehicle?.type==="heli")this.audio.setRotor(!0,.8);else if(e.s.inVehicle){this.audio.setRotor(!1);const i=e.inVehicle;this.audio.setEngine(i.type,this.input.forward-this.input.back,Dt(Math.abs(i.speed)/40,0,1))}else this.audio.stopEngine(),this.audio.setRotor(!1)}cleanup(t){for(let e=this.ragdolls.length-1;e>=0;e--){const n=this.ragdolls[e];n.update(t),n.dead&&this.ragdolls.splice(e,1)}if(this.ragdolls.length>40){const e=this.ragdolls.shift();this.scene.remove(e.group)}}trackPerf(t,e){if(this.frameCount++,this.fpsClock+=e,this.adaptClock+=e,this.fpsClock>=.5&&(this.fps=Math.round(this.frameCount/this.fpsClock),this.frameCount=0,this.fpsClock=0,this.hud?.setPerf(this.fps,Math.round(1e3/Math.max(1,this.fps)),`${this.settings.quality.toUpperCase()} ${Math.round(this.renderer.getPixelRatio()*100)}%`)),this.adaptClock>2&&this.settings.adaptive&&this.inMatch&&!this.paused){this.adaptClock=0;let n=!1;this.fps<42&&this.dynScale>.6?(this.dynScale=Math.max(.6,this.dynScale-.06),n=!0):this.fps>57&&this.dynScale<1&&(this.dynScale=Math.min(1,this.dynScale+.04),n=!0),n&&this.applyRendererSettings()}}startQuick(t){const e="blue";let i=this.capturePoints.filter(o=>this.captureState[o.id].owner===e)[0]?.id||"B";const r=t==="instant"?this.device.mobile?40:64:t==="sandbox"?12:0,a=t==="instant"?220:999;t==="testing"&&(i="A"),this.deploy({mode:t,team:e,spawnId:i,bots:r,tickets:a,difficulty:this.settings.difficulty})}deploy(t){const e={...t};if(e.mode=e.mode||"play",e.team=e.team||"blue",e.bots=Number.isFinite(e.bots)?e.bots:this.settings.botCount,e.tickets=Number.isFinite(e.tickets)?e.tickets:this.settings.tickets,e.difficulty=e.difficulty||this.settings.difficulty,this.settings.difficulty=e.difficulty,this.audioInit(),this.clearBattlefield(),this.lastConfig=e,this.inMatch=!0,this.resultsShown=!1,this.paused=!1,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.matchTime=0,this.crouch=!1,this.playerTeamPref=e.team,this.selectedSpawnId=e.spawnId,this.matchMgr.reset(e.team,e.mode,{tickets:e.tickets}),this.match.difficulty=e.difficulty,e.mode==="testing"){const i=this.captureState.A;i&&(i.owner=e.team,i.progress=100,this.matchMgr.paintFlag("A",e.team))}const n=e.team==="blue"?"red":"blue";if(e.mode==="play"||e.mode==="instant"){const i=Math.floor(e.bots/2),r=e.bots-i;e.team==="blue"?this.botTarget={blue:r,red:i}:this.botTarget={blue:i,red:r}}else e.mode==="sandbox"?this.botTarget={[e.team]:e.bots,[n]:0}:this.botTarget={blue:0,red:0};this.spawnInitialBots(),e.mode==="testing"?this.spawnVehiclesForTeam(e.team,{only:"A",all:!0}):e.mode==="sandbox"?this.spawnVehiclesForTeam(e.team,{ai:!1}):(this.spawnVehiclesForTeam("blue"),this.spawnVehiclesForTeam("red")),this.spawnPlayer(e.team,e.spawnId,e.mode),this.ui.showScreen(null),this.ui.showPause(!1),qe("hud").classList.remove("hidden"),qe("spawnPanelBtn").classList.toggle("hidden",e.mode!=="sandbox"&&e.mode!=="testing"),qe("spawnPanel").classList.add("hidden"),this.updateTouchVisibility(),this.updateInputMode(),this.hud.tacZoom=1,this.hud.radio(`<b class="${e.team}">${e.mode==="sandbox"?"SANDBOX":e.mode==="testing"?"TEST RANGE":"OPERATION LIVE"}</b> — ${e.bots} AI UNITS DEPLOYED`),this.hud.notify(e.mode==="testing"?"VEHICLE TEST RANGE — ARMORY AVAILABLE":e.mode==="sandbox"?"SANDBOX — ARMORY AVAILABLE":"DEPLOYED — CAPTURE THE FLAGS",3),this.audio.radio(!0),setTimeout(()=>this.requestPointerLock(),60)}clearBattlefield(){for(const t of this.soldiers)t.dispose();this.soldiers.length=0;for(const t of this.vehicles)t.dispose();this.vehicles.length=0;for(const t of this.ragdolls)this.scene.remove(t.group);this.ragdolls.length=0,this.playerCtrl?.dispose(),this.player=null,this.interactVehicle=null,this.replay=null,this.spectating=!1,this.crouch=!1,this.mouseDown=!1,this.keys={},this.audio.stopEngine(),this.audio.setRotor(!1)}spawnPlayer(t,e,n){let i=this.capturePoints.find(a=>a.id===e&&this.captureState[a.id].owner===t);i||(i=this.capturePoints.find(a=>a.id===e)),i||(i=this.capturePoints.find(a=>this.captureState[a.id].owner===t)),i||(i=this.capturePoints.find(a=>a.id===(t==="blue"?"B":"A")));const r=this.pickSpawn(i,"infantry")||{x:i.x,z:i.z};this.playerCtrl.spawn(t,r.x+ut(-2,2),r.z+ut(-2,2),"rifleman"),this.player=this.playerCtrl.s,this.player.squadSize=4,this.player.hidden=this.camPref==="first",this.player.group.visible=!this.player.hidden,this.selectedSpawnId=i.id,this.lastSpawnBase=i.id}spawnInitialBots(){for(const t of["blue","red"]){const e=this.botTarget[t]||0,n=this.capturePoints.filter(r=>this.captureState[r.id].owner===t),i=n.length?n:[this.capturePoints.find(r=>r.id===(t==="blue"?"B":"A"))].filter(Boolean);for(let r=0;r<e;r++){const a=Hn(i),o=this.pickSpawn(a,"infantry");o&&this.spawnBot(t,o.x+ut(-5,5),o.z+ut(-5,5))}}}pickSpawn(t,e="infantry"){const n=this.world.spawns?.[t.id]?.[e]||[];return n.length?Hn(n):{x:t.x+ut(-8,8),z:t.z+ut(-8,8)}}spawnBot(t,e,n,i){if(this.world.groundAt(e,n)<.35){const o=this.capturePoints.find(c=>this.captureState[c.id].owner===t)||this.capturePoints.find(c=>c.id===(t==="blue"?"B":"A")),l=this.pickSpawn(o,"infantry");e=l.x,n=l.z}const r=i||Hn(["rifleman","rifleman","rifleman","medic","support","scout","engineer"]),a=this.spawnSoldier(t,r,e,n,{yaw:ut(0,6.283)});return a.aiSquad=Dx(0,7),a.squad=a.aiSquad,a}spawnSoldier(t,e,n,i,r={}){const a=new wv(this,t,e,n,i,r);return this.soldiers.push(a),a}spawnVehiclesForTeam(t,e={}){const n=e.only?this.capturePoints.filter(r=>r.id===e.only):this.capturePoints.filter(r=>this.captureState[r.id].owner===t),i=e.ai!==!1;for(const r of n){const a=this.world.spawns?.[r.id];if(a)for(const[o,l]of kv){const c=a[o]||[];for(const h of c){const u=new Rr(this,l,t,{x:h.x,z:h.z,yaw:h.yaw||0,ai:i});u.addMarker(this.markerTex),u.basePos.set(h.x,this.world.groundAt(h.x,h.z),h.z),this.vehicles.push(u)}}}if(e.all){const r=this.capturePoints.find(a=>a.id==="A");if(!this.vehicles.some(a=>a.team===t&&a.type==="boat")){const a=new Rr(this,"boat",t,{x:352,z:622,yaw:-2.2,ai:!1});a.addMarker(this.markerTex),this.vehicles.push(a)}if(r&&!this.vehicles.some(a=>a.type==="tank"&&a.team===t)){const a=new Rr(this,"tank",t,{x:r.x-70,z:r.z+45,yaw:0,ai:!1});a.addMarker(this.markerTex),this.vehicles.push(a)}}}requestPointerLock(){if(!this.touchEnabled)try{this.canvas.requestPointerLock()}catch{}}exitPointerLock(){if(document.pointerLockElement)try{document.exitPointerLock()}catch{}this.pointerLocked=!1}togglePause(){if(!(!this.inMatch||this.resultsShown)){if(this.mapOpen){this.closeMap();return}this.paused?this.resume():this.openPause()}}openPause(){!this.inMatch||this.resultsShown||(this.paused=!0,this.ui?.showPause(!0),this.exitPointerLock())}resume(){!this.inMatch||this.resultsShown||(this.paused=!1,this.ui?.showPause(!1),this.ui?.showScreen(null),this.requestPointerLock(),this.updateTouchVisibility())}openMap(){!this.inMatch||this.resultsShown||(this.mapOpen=!0,this.paused=!0,this.ui?.showPause(!1),this.ui?.showScreen("mapScreen"),this.hud.tacZoom=1,this.exitPointerLock())}closeMap(){this.mapOpen&&(this.mapOpen=!1,this.ui?.showScreen(null),this.inMatch&&!this.resultsShown&&(this.paused=!1,this.requestPointerLock()),this.updateTouchVisibility())}toggleMap(){this.mapOpen?this.closeMap():this.openMap()}setSelectedSpawn(t){this.selectedSpawnId=t,this.hud.notify("NEXT DEPLOY — "+t)}respawnPlayer(){const t=this.playerCtrl;if(!t||!t.s)return;const e=t.team;let n=this.capturePoints.filter(a=>this.captureState[a.id].owner===e);n.length||(n=[this.capturePoints.find(a=>a.id===(e==="blue"?"B":"A"))]);let i=this.capturePoints.find(a=>a.id===this.selectedSpawnId&&this.captureState[a.id].owner===e);i||(i=Hn(n.filter(Boolean))),i||(i=this.capturePoints[0]);const r=this.pickSpawn(i,"infantry")||{x:i.x,z:i.z};t.respawn(r.x+ut(-3,3),r.z+ut(-3,3)),this.crouch=!1,this.player=t.s,this.updateTouchVisibility(),this.updateInputMode(),this.requestPointerLock()}refreshPlayerVisibility(){const t=this.playerCtrl;!t||!t.s||t.s.inVehicle||(t.s.hidden=this.camPref==="first",t.s.group.visible=!t.s.hidden)}onPlayerHit(t,e){this.playerCtrl?.onDamaged(t,e);const n=this.playerCtrl?.s,i=n?Dt(t/Math.max(20,n.health+t),.12,.7):.2;this.damageFlash(i),this.playerCtrl?.s&&this.playerCtrl.s.health>0&&this.playerCtrl.s.health<30&&this.audio.alarm()}damageFlash(t){const e=qe("damage-vignette");e&&(e.style.opacity=String(Dt(t,.12,.8)),clearTimeout(this._flashTo),this._flashTo=setTimeout(()=>{e.style.opacity="0"},190))}shakeAt(t,e){const n=this.playerCtrl?.s?.pos;if(!n||!t){this.fx.shake=Math.min(1,(this.fx.shake||0)+e);return}const i=Math.hypot(t.x-n.x,t.z-n.z);i<140&&(this.fx.shake=Math.min(1,(this.fx.shake||0)+e*(1-i/140)))}explode(t,e=8,n=100,i="none",r=null,a=!1){this.fx.explosion(t,e/7,t.y<.4),this.audio.explosion(Math.hypot(t.x-this.camera.position.x,t.z-this.camera.position.z)),this.shakeAt(t,Dt(e/16,.15,.9));for(const o of this.soldiers){if(o.dead||i!=="none"&&o.team===i&&o!==r)continue;const l=o.inVehicle?o.inVehicle.pos.x:o.pos.x,c=o.inVehicle?o.inVehicle.pos.z:o.pos.z,h=Pe(t.x,t.z,l,c);if(h<e){const u=Dt(1-Math.abs(o.pos.y+1-t.y)/(e*2),.25,1);o.takeDamage(n*(1-h/e)*u,r)}}for(const o of this.vehicles){if(o.destroyed||o===r||i!=="none"&&o.team===i)continue;const l=o.pos.distanceTo(t);l<e*1.3&&o.takeDamage(n*(1-l/(e*1.3))*.9,r)}for(const o of this.world.buildings)o.destroyed||Pe(t.x,t.z,o.x,o.z)<e+(o.radius||8)*.4&&this.world.damageBuilding(o,n*.55)&&this.fx.dust(new C(o.x,this.world.groundAt(o.x,o.z)+4,o.z),2)}hitscan(t,e,n={}){const i=n.range||600,r=n.dmg||20,a=n.team||"none",o=n.source||null,l=t.x,c=t.y,h=t.z,u=e.x,f=e.y,d=e.z;let p=i,x=null,g=null,m=null,v=null,M=!1;const y=3.5;for(let P=2;P<i;P+=y){const R=l+u*P,I=c+f*P,F=h+d*P,U=this.world.groundAt(R,F);if(I<=U+.05){p=P,x="ground";break}if(I<=.2&&U<=.05){p=P,x="water",M=!0;break}}for(const P of this.soldiers){if(P.dead||P===o||a!=="none"&&P.team===a)continue;const R=P.aimPos,I=R.x-l,F=R.y-c,U=R.z-h,L=I*u+F*f+U*d;if(L<=0||L>=p)continue;const z=l+u*L,X=c+f*L,k=h+d*L;(R.x-z)**2+(R.y-X)**2+(R.z-k)**2<.55&&(p=L,x="soldier",g=P,m=null,v=null)}for(const P of this.vehicles){if(P.destroyed||P===o||a!=="none"&&P.team===a)continue;const R=P.type==="tank"?3.2:P.type==="jet"?3.8:P.type==="heli"?3:P.type==="boat"?4.2:2.5,I=P.pos.x,F=P.pos.y+1.4,U=P.pos.z,L=I-l,z=F-c,X=U-h,k=L*u+z*f+X*d;if(k<=0||k>=p)continue;const nt=l+u*k,W=c+f*k,J=h+d*k;(I-nt)**2+(F-W)**2+(U-J)**2<R*R&&(p=k,x="vehicle",m=P,g=null,v=null)}for(const P of this.world.buildings){if(P.destroyed)continue;const R=this.world.groundAt(P.x,P.z),I=P.x,F=R+4,U=P.z,L=Math.max(4,P.radius||8)*.75,z=I-l,X=F-c,k=U-h,nt=z*u+X*f+k*d;if(nt<=0||nt>=p)continue;const W=l+u*nt,J=c+f*nt,et=h+d*nt;(I-W)**2+(F-J)**2+(U-et)**2<L*L&&(p=nt,x="building",v=P,g=null,m=null)}const T=new C(l+u*p,c+f*p,h+d*p),E=new C(l+u*1.1,c+f*1.1,h+d*1.1),_=n.color||16764040;n.tracer!==!1&&this.fx.tracer(E,T,_);let b=!1;if(x==="soldier"&&g){const P=Dt(1-p/(i*1.6),.65,1),R=g.dead;g.takeDamage(r*P,o),b=!R&&g.dead,this.fx.blood(T),n.fromPlayer&&(this.hud.hit(b),this.audio.hit(b))}else if(x==="vehicle"&&m){const P=m.destroyed;m.takeDamage(r*Dt(1-p/(i*2),.5,1),o),b=!P&&m.destroyed,this.fx.sparks(T,6,16765578),n.fromPlayer&&(this.hud.hit(b),this.audio.hit(b))}else x==="building"&&v?(this.world.damageBuilding(v,r*.7),this.fx.impact(T,new C(0,1,0),"metal")):x==="water"||M?this.fx.dust(T,.7,13624547):x==="ground"&&this.fx.impact(T,new C(0,1,0),"ground");return n.splash&&x&&x!=="water"&&this.explode(T.clone(),n.splash,r*.4,a,o),{hit:!!x,point:T,type:x,soldier:g,vehicle:m,building:v,killed:b}}spawnRagdoll(t,e,n,i){const r=new Ev(this,t.x,t.y,t.z,e,n,i);return this.ragdolls.push(r),r}onSoldierDeath(t,e){t.deathTime=this.time,this.matchMgr.onDeath(t.team);const n=e?e.name||"UNKNOWN":"EXPLOSION",i=e?.team||"neutral",r=e?.type||e?.weapon?.name||"EXPLOSION",a=!!t.isPlayer||!!e?.isPlayer||!!e?.controlled;if(this.hud.kill(n,i,t.name,t.team,r,a),t.isPlayer)this.playerCtrl.die(e),this.hud.notify("KILLED IN ACTION — REDEPLOYING",3),this.audio.alarm();else if((e?.isPlayer||e?.controlled)&&!t.isPlayer){this.playerCtrl.kills++;const o=this.playerCtrl.s;o&&!o.inVehicle&&(o.reserve=Math.min(300,o.reserve+20))}}onVehicleDestroyed(t){t.team===this.playerCtrl?.team&&this.hud.notify(t.name+" DESTROYED",2)}playerVehicleCrash(t){if(this.resultsShown)return;this.settings.replayCamera&&(this.replay={t:0,pos:t.pos.clone(),yaw:t.yaw});const e=this.playerCtrl.s;e&&(e.inVehicle=null),e&&!e.dead?e.die(t):(this.playerCtrl.dead=!0,this.playerCtrl.deaths++,this.playerCtrl.respawnT=5,this.spectating=!0,this.exitPointerLock()),this.hud.notify("AIRFRAME LOST — CRASH REPLAY",3),this.hud.toast(t.name,t.team==="blue"?"red":"blue")}onMatchEnd(t){this.resultsShown||(this.resultsShown=!0,this.paused=!0,this.exitPointerLock(),this.ui?.showResults(t),this.hud?.radio(`<b class="${t==="draw"?"neutral":t}">OPERATION COMPLETE</b> — ${Ns(this.matchTime)}`))}quitToMenu(){this.inMatch=!1,this.paused=!0,this.resultsShown=!1,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.clearBattlefield(),this.match=null,this.matchTime=0,this.hud?.el&&qe("hud").classList.add("hidden"),qe("touch-controls").classList.add("hidden"),qe("spawnPanelBtn").classList.add("hidden"),qe("spawnPanel").classList.add("hidden"),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),this.exitPointerLock();for(const t of this.capturePoints){const e=this.captureState[t.id];e.owner=t.start,e.progress=t.start==="neutral"?0:100,e.captureTeam=null,e.contested=!1,this.matchMgr?.paintFlag(t.id,t.start)}this.blueFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="blue").length,this.redFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="red").length,this.ui?.showMenu(),this.camera.position.set(930,265,1080),this.camera.lookAt(0,24,0),this.camera.fov=58,this.camera.updateProjectionMatrix()}restartMatch(){this.lastConfig?this.deploy(this.lastConfig):this.startQuick("instant")}spawnSandboxVehicle(t){if(!this.inMatch||!this.playerCtrl?.s)return;const e=this.playerCtrl.s,n=e.team;this.camera.getWorldDirection(new C);const i=this.camera.getWorldDirection(new C);let r=e.pos.x+i.x*16,a=e.pos.z+i.z*16;if(t==="boat"){let l=null;for(let c=20;c<220&&!l;c+=10)for(let h=0;h<14;h++){const u=h/14*6.283,f=e.pos.x+Math.cos(u)*c,d=e.pos.z+Math.sin(u)*c;if(we(f,d)<-2.2){l={x:f,z:d};break}}l&&(r=l.x,a=l.z)}this.world.groundAt(r,a)<.2&&t!=="boat"&&(r=e.pos.x-i.x*8,a=e.pos.z-i.z*8);const o=new Rr(this,t,n,{x:r,z:a,yaw:this.playerCtrl.lookYaw,ai:!1});o.addMarker(this.markerTex),this.vehicles.push(o),this.hud.notify(o.name+" DEPLOYED"),this.audio.click()}spawnSandboxSquad(t){if(!this.inMatch||!this.playerCtrl?.s)return;const e=this.playerCtrl.s.pos;for(let n=0;n<7;n++){const i=n/7*6.283,r=e.x+Math.cos(i)*(10+Math.random()*6),a=e.z+Math.sin(i)*(10+Math.random()*6);this.world.groundAt(r,a)<.4||this.spawnBot(t,r,a)}this.hud.notify((t==="blue"?"BLUE":"RED")+" SQUAD DEPLOYED")}sandboxResupply(){const t=this.playerCtrl;t?.s&&(t.s.health=100,t.s.ammo=t.magSize,t.s.reserve=t.weapon.reserve,t.nades=3,this.hud.notify("RESUPPLIED — AMMO AND HEALTH RESTORED"),this.audio.reload())}updateInteract(){const t=this.playerCtrl;if(!t||!t.s||t.s.dead||t.s.inVehicle){this.interactVehicle=null;return}const e=t.s;let n=null,i=8;for(const r of this.vehicles){if(r.destroyed||r.controlled)continue;const a=Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z);a<i&&(i=a,n=r)}this.interactVehicle=n}zoneNearPlayer(){const t=this.playerCtrl;if(!t?.s)return null;const e=t.s.inVehicle?t.s.inVehicle.pos:t.s.pos;for(const n of this.capturePoints)if(Pe(e.x,e.z,n.x,n.z)<n.r+12)return n;return null}currentObjective(){const t=this.playerCtrl;if(!t?.s)return{title:"Deploy to the battlefield",sub:"Select an insertion point"};const e=t.s.inVehicle?t.s.inVehicle.pos:t.s.pos,n=t.team,i=this.capturePoints.filter(l=>this.captureState[l.id].owner!==n);if(!i.length)return{title:"Hold the archipelago",sub:"All capture points secured — defend the flags"};i.sort((l,c)=>Pe(e.x,e.z,l.x,l.z)-Pe(e.x,e.z,c.x,c.z));const r=i[0],a=this.captureState[r.id],o=Math.round(Pe(e.x,e.z,r.x,r.z));return{title:`Capture the ${r.name}`,sub:`${o}m — ${r.id} // ${a.owner==="neutral"?"NEUTRAL":a.owner.toUpperCase()} HELD`}}}const ah=document.getElementById("game");function Vv(s){const t=document.getElementById("fatal"),e=document.getElementById("fatal-msg");t&&t.classList.remove("hidden"),e&&(e.textContent="The simulation failed to start. "+(s?.message||s||"Unknown error")),console.error("[RAVENFIELD] boot failure",s)}async function Hv(){if(!ah)throw new Error("Game canvas not found.");const s=new Gv(ah);window.game=s,await s.init()}Hv().catch(Vv);
