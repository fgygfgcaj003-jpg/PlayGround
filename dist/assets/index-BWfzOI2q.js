(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();const Vo="187",bu=0,Rl=1,wu=2,Cs=1,Ya=2,Ts=3,Sn=0,ai=1,ri=2,Qn=0,jn=1,ts=2,Cl=3,Pl=4,Eu=5,Kn=100,Tu=101,Au=102,Ru=103,Cu=104,Pu=200,Lu=201,Iu=202,Du=203,oh=204,lh=205,Nu=206,Uu=207,Ou=208,Fu=209,zu=210,ku=211,Bu=212,Gu=213,Vu=214,$a=0,Ka=1,Za=2,Us=3,Ja=4,Qa=5,ja=6,to=7,ch=0,Hu=1,Wu=2,Wi=0,hh=1,uh=2,dh=3,Ho=4,fh=5,ph=6,mh=7,gh=300,is=301,Os=302,ca=303,ha=304,ns=1e3,Ci=1001,eo=1002,$e=1003,Xu=1004,Ys=1005,je=1006,ua=1007,an=1008,ui=1009,xh=1010,vh=1011,Fs=1012,Wo=1013,Ii=1014,bi=1015,Di=1016,Xo=1017,qo=1018,ss=1020,_h=35902,yh=35899,Mh=1021,Sh=1022,Pi=1023,ln=1026,on=1027,Yo=1028,$o=1029,bn=1030,Ko=1031,Zo=1033,Lr=33776,Ir=33777,Dr=33778,Nr=33779,io=35840,no=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,co=37488,ho=37489,Fr=37490,uo=37491,fo=37808,po=37809,mo=37810,go=37811,xo=37812,vo=37813,_o=37814,yo=37815,Mo=37816,So=37817,bo=37818,wo=37819,Eo=37820,To=37821,Ao=36492,Ro=36494,Co=36495,Po=36283,Lo=36284,zr=36285,Io=36286,qu=3200,Do=0,Yu=1,rn="",We="srgb",kr="srgb-linear",Br="linear",ve="srgb",da=7680,$u=519,Ku=512,Zu=513,Ju=514,bh=515,Qu=516,ju=517,wh=518,Eh=519,Th=35044,Zn=35048,Ll="300 es",wi=2e3,zs=2001;function td(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ed(){const s=Gr("canvas");return s.style.display="block",s}const Il={};function Vr(...s){const t="THREE."+s.shift();console.log(t,...s)}function Ah(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ht(...s){s=Ah(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function fe(...s){s=Ah(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ur(...s){const t=s.join(" ");t in Il||(Il[t]=!0,Ht(...s))}function id(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const nd={[$a]:$a,[Za]:ja,[Ja]:Ja,[Us]:Qa,[Ka]:Ka,[ja]:Za,[to]:to,[Qa]:Us};class En{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Dl=1234567;const Ps=Math.PI/180,ks=180/Math.PI;function $i(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[s&255]+Je[s>>8&255]+Je[s>>16&255]+Je[s>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function Jo(s,t){return(s%t+t)%t}function sd(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function rd(s,t,e){return s!==t?(e-s)/(t-s):0}function Ls(s,t,e){return(1-e)*s+e*t}function ad(s,t,e,i){return Ls(s,t,1-Math.exp(-e*i))}function od(s,t=1){return t-Math.abs(Jo(s,t*2)-t)}function ld(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function cd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function hd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ud(s,t){return s+Math.random()*(t-s)}function dd(s){return s*(.5-Math.random())}function fd(s){s!==void 0&&(Dl=s);let t=Dl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pd(s){return s*Ps}function md(s){return s*ks}function gd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function xd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Rh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vd(s,t,e,i,n){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":s.set(o*u,l*h,l*f,o*c);break;case"YZY":s.set(l*f,o*u,l*h,o*c);break;case"ZXZ":s.set(l*h,l*f,o*u,o*c);break;case"XZX":s.set(o*u,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*u,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*u,o*c);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Qr(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qo(s,t){if(t.constructor===Float32Array)return s;const e=Qr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function jo(s,t){if(t.constructor===Float32Array)return s;const e=Qr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const _d={DEG2RAD:Ps,RAD2DEG:ks,generateUUID:$i,clamp:ne,euclideanModulo:Jo,mapLinear:sd,inverseLerp:rd,lerp:Ls,damp:ad,pingpong:od,smoothstep:ld,smootherstep:cd,randInt:hd,randFloat:ud,randFloatSpread:dd,seededRandom:fd,degToRad:pd,radToDeg:md,isPowerOfTwo:gd,ceilPowerOfTwo:xd,floorPowerOfTwo:Rh,setQuaternionFromProperEuler:vd,normalize:jo,denormalize:Qo},fl=class fl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fl.prototype.isVector2=!0;let ot=fl;class Ei{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],h=i[n+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){const v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+x*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+x*o;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-o*d,t[e+2]=c*p+u*d+o*f-l*h,t[e+3]=u*p-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),h=o(r/2),f=l(i/2),d=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>h){const d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+n*c-r*l,this._y=n*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const pl=class pl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),u=2*(o*e-r*n),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=n+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pl.prototype.isVector3=!0;let C=pl;const fa=new C,Nl=new Ei,ml=class ml{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],x=n[0],g=n[3],m=n[6],v=n[1],M=n[4],y=n[7],T=n[2],E=n[5],_=n[8];return r[0]=a*x+o*v+l*T,r[3]=a*g+o*M+l*E,r[6]=a*m+o*y+l*_,r[1]=c*x+u*v+h*T,r[4]=c*g+u*M+h*E,r[7]=c*m+u*y+h*_,r[2]=f*x+d*v+p*T,r[5]=f*g+d*M+p*E,r[8]=f*m+d*y+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+n*r*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=e*h+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=h*x,t[1]=(n*c-u*i)*x,t[2]=(o*i-n*a)*x,t[3]=f*x,t[4]=(u*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pa.makeScale(t,e)),this}rotate(t){return Ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pa.makeRotation(-t)),this}translate(t,e){return Ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ml.prototype.isMatrix3=!0;let qt=ml;const pa=new qt,Ul=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ol=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){const s={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(n.r=Xi(n.r),n.g=Xi(n.g),n.b=Xi(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(n.r=es(n.r),n.g=es(n.g),n.b=es(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===rn?Br:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[kr]:{primaries:t,whitePoint:i,transfer:Br,toXYZ:Ul,fromXYZ:Ol,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:Ul,fromXYZ:Ol,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),s}const he=yd();function Xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Cn;class Md{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Cn===void 0&&(Cn=Gr("canvas")),Cn.width=t.width,Cn.height=t.height;const n=Cn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Cn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xi(e[i]/255)*255):e[i]=Xi(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Sd=0;class tl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(ma(n[a].image)):r.push(ma(n[a]))}else r=ma(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function ma(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Md.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}let bd=0;const ga=new C;class ti extends En{constructor(t=ti.DEFAULT_IMAGE,e=ti.DEFAULT_MAPPING,i=Ci,n=Ci,r=je,a=an,o=Pi,l=ui,c=ti.DEFAULT_ANISOTROPY,u=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=$i(),this.name="",this.source=new tl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ga).x}get height(){return this.source.getSize(ga).y}get depth(){return this.source.getSize(ga).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=gh;ti.DEFAULT_ANISOTROPY=1;const gl=class gl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(d+1)/2,T=(m+1)/2,E=(u+f)/4,_=(h+x)/4,b=(p+g)/4;return M>y&&M>T?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=E/i,r=_/i):y>T?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=E/n,r=b/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=_/r,n=b/r),this.set(i,n,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gl.prototype.isVector4=!0;let Te=gl;class wd extends En{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];const n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ti({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new tl(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends wd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ch extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ed extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Jr=class Jr{constructor(t,e,i,n,r,a,o,l,c,u,h,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,u,h,f,d,p,x,g)}set(t,e,i,n,r,a,o,l,c,u,h,f,d,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/Pn.setFromMatrixColumn(t,0).length(),r=1/Pn.setFromMatrixColumn(t,1).length(),a=1/Pn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=a*u,d=a*h,p=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,p=c*u,x=c*h;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,p=c*u,x=c*h;e[0]=f-x*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*u,d=a*h,p=o*u,x=o*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-f*h,e[8]=p*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-x*h}else if(t.order==="XZY"){const f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=a*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Td,t,Ad)}lookAt(t,e,i){const n=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Ji.crossVectors(i,ci),Ji.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Ji.crossVectors(i,ci)),Ji.normalize(),$s.crossVectors(ci,Ji),n[0]=Ji.x,n[4]=$s.x,n[8]=ci.x,n[1]=Ji.y,n[5]=$s.y,n[9]=ci.y,n[2]=Ji.z,n[6]=$s.z,n[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],M=i[7],y=i[11],T=i[15],E=n[0],_=n[4],b=n[8],P=n[12],R=n[1],I=n[5],F=n[9],U=n[13],L=n[2],z=n[6],X=n[10],k=n[14],it=n[3],W=n[7],J=n[11],et=n[15];return r[0]=a*E+o*R+l*L+c*it,r[4]=a*_+o*I+l*z+c*W,r[8]=a*b+o*F+l*X+c*J,r[12]=a*P+o*U+l*k+c*et,r[1]=u*E+h*R+f*L+d*it,r[5]=u*_+h*I+f*z+d*W,r[9]=u*b+h*F+f*X+d*J,r[13]=u*P+h*U+f*k+d*et,r[2]=p*E+x*R+g*L+m*it,r[6]=p*_+x*I+g*z+m*W,r[10]=p*b+x*F+g*X+m*J,r[14]=p*P+x*U+g*k+m*et,r[3]=v*E+M*R+y*L+T*it,r[7]=v*_+M*I+y*z+T*W,r[11]=v*b+M*F+y*X+T*J,r[15]=v*P+M*U+y*k+T*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*d-c*f,M=o*d-c*h,y=o*f-l*h,T=a*d-c*u,E=a*f-l*u,_=a*h-o*u;return e*(x*v-g*M+m*y)-i*(p*v-g*T+m*E)+n*(p*M-x*T+m*_)-r*(p*y-x*E+g*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+n*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,M=e*l-n*a,y=e*c-r*a,T=i*l-n*o,E=i*c-r*o,_=n*c-r*l,b=u*x-h*p,P=u*g-f*p,R=u*m-d*p,I=h*g-f*x,F=h*m-d*x,U=f*m-d*g,L=v*U-M*F+y*I+T*R-E*P+_*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/L;return t[0]=(o*U-l*F+c*I)*z,t[1]=(n*F-i*U-r*I)*z,t[2]=(x*_-g*E+m*T)*z,t[3]=(f*E-h*_-d*T)*z,t[4]=(l*R-a*U-c*P)*z,t[5]=(e*U-n*R+r*P)*z,t[6]=(g*y-p*_-m*M)*z,t[7]=(u*_-f*y+d*M)*z,t[8]=(a*F-o*R+c*b)*z,t[9]=(i*R-e*F-r*b)*z,t[10]=(p*E-x*y+m*v)*z,t[11]=(h*y-u*E-d*v)*z,t[12]=(o*P-a*I-l*b)*z,t[13]=(e*I-i*P+n*b)*z,t[14]=(x*M-p*T-g*v)*z,t[15]=(u*T-h*M+f*v)*z,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,x=a*u,g=a*h,m=o*h,v=l*c,M=l*u,y=l*h,T=i.x,E=i.y,_=i.z;return n[0]=(1-(x+m))*T,n[1]=(d+y)*T,n[2]=(p-M)*T,n[3]=0,n[4]=(d-y)*E,n[5]=(1-(f+m))*E,n[6]=(g+v)*E,n[7]=0,n[8]=(p+M)*_,n[9]=(g-v)*_,n[10]=(1-(f+x))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Pn.set(n[0],n[1],n[2]).length();const o=Pn.set(n[4],n[5],n[6]).length(),l=Pn.set(n[8],n[9],n[10]).length();r<0&&(a=-a),xi.copy(this);const c=1/a,u=1/o,h=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,e.setFromRotationMatrix(xi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=wi,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n);let p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===wi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===zs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=wi,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n);let p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===wi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===zs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Jr.prototype.isMatrix4=!0;let ue=Jr;const Pn=new C,xi=new ue,Td=new C(0,0,0),Ad=new C(1,1,1),Ji=new C,$s=new C,ci=new C,Fl=new ue,zl=new Ei;class mi{constructor(t=0,e=0,i=0,n=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],h=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zl.setFromEuler(this),this.setFromQuaternion(zl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class Ph{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rd=0;const kl=new C,Ln=new Ei,Fi=new ue,Ks=new C,hs=new C,Cd=new C,Pd=new Ei,Bl=new C(1,0,0),Gl=new C(0,1,0),Vl=new C(0,0,1),Hl={type:"added"},Ld={type:"removed"},In={type:"childadded",child:null},xa={type:"childremoved",child:null};class Ue extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new C,e=new mi,i=new Ei,n=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ue},normalMatrix:{value:new qt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.multiply(Ln),this}rotateOnWorldAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.premultiply(Ln),this}rotateX(t){return this.rotateOnAxis(Bl,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return kl.copy(t).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bl,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ks.copy(t):Ks.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(hs,Ks,this.up):Fi.lookAt(Ks,hs,this.up),this.quaternion.setFromRotationMatrix(Fi),n&&(Fi.extractRotation(n.matrixWorld),Ln.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ln.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),In.child=t,this.dispatchEvent(In),In.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ld),xa.child=t,this.dispatchEvent(xa),xa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),In.child=t,this.dispatchEvent(In),In.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,Cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ue.DEFAULT_UP=new C(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xt extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Id={type:"move"};class va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function _a(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Lt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=he.workingColorSpace){if(t=Jo(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=_a(a,r,t+1/3),this.g=_a(a,r,t),this.b=_a(a,r,t-1/3)}return he.colorSpaceToWorking(this,n),this}setStyle(t,e=We){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){const i=Lh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return he.workingToColorSpace(Qe.copy(this),t),Math.round(ne(Qe.r*255,0,255))*65536+Math.round(ne(Qe.g*255,0,255))*256+Math.round(ne(Qe.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Qe.copy(this),e);const i=Qe.r,n=Qe.g,r=Qe.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(n-r)/h+(n<r?6:0);break;case n:l=(r-i)/h+2;break;case r:l=(i-n)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=We){he.workingToColorSpace(Qe.copy(this),t);const e=Qe.r,i=Qe.g,n=Qe.b;return t!==We?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(Zs);const i=Ls(Qi.h,Zs.h,e),n=Ls(Qi.s,Zs.s,e),r=Ls(Qi.l,Zs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new Lt;Lt.NAMES=Lh;class el{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new el(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dd extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const vi=new C,zi=new C,ya=new C,ki=new C,Dn=new C,Nn=new C,Wl=new C,Ma=new C,Sa=new C,ba=new C,wa=new Te,Ea=new Te,Ta=new Te;class pi{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),vi.subVectors(t,e),n.cross(vi);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){vi.subVectors(n,e),zi.subVectors(i,e),ya.subVectors(t,e);const a=vi.dot(vi),o=vi.dot(zi),l=vi.dot(ya),c=zi.dot(zi),u=zi.dot(ya),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return wa.setScalar(0),Ea.setScalar(0),Ta.setScalar(0),wa.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,i),Ta.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(wa,r.x),a.addScaledVector(Ea,r.y),a.addScaledVector(Ta,r.z),a}static isFrontFacing(t,e,i,n){return vi.subVectors(i,e),zi.subVectors(t,e),vi.cross(zi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),vi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return pi.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return pi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;Dn.subVectors(n,i),Nn.subVectors(r,i),Ma.subVectors(t,i);const l=Dn.dot(Ma),c=Nn.dot(Ma);if(l<=0&&c<=0)return e.copy(i);Sa.subVectors(t,n);const u=Dn.dot(Sa),h=Nn.dot(Sa);if(u>=0&&h<=u)return e.copy(n);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Dn,a);ba.subVectors(t,r);const d=Dn.dot(ba),p=Nn.dot(ba);if(p>=0&&d<=p)return e.copy(r);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Nn,o);const g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Wl.subVectors(r,n),o=(h-u)/(h-u+(d-p)),e.copy(n).addScaledVector(Wl,o);const m=1/(g+x+f);return a=x*m,o=f*m,e.copy(i).addScaledVector(Dn,a).addScaledVector(Nn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Tn{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Js.copy(i.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Qs.subVectors(this.max,us),Un.subVectors(t.a,us),On.subVectors(t.b,us),Fn.subVectors(t.c,us),ji.subVectors(On,Un),tn.subVectors(Fn,On),fn.subVectors(Un,Fn);let e=[0,-ji.z,ji.y,0,-tn.z,tn.y,0,-fn.z,fn.y,ji.z,0,-ji.x,tn.z,0,-tn.x,fn.z,0,-fn.x,-ji.y,ji.x,0,-tn.y,tn.x,0,-fn.y,fn.x,0];return!Aa(e,Un,On,Fn,Qs)||(e=[1,0,0,0,1,0,0,0,1],!Aa(e,Un,On,Fn,Qs))?!1:(js.crossVectors(ji,tn),e=[js.x,js.y,js.z],Aa(e,Un,On,Fn,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Bi=[new C,new C,new C,new C,new C,new C,new C,new C],_i=new C,Js=new Tn,Un=new C,On=new C,Fn=new C,ji=new C,tn=new C,fn=new C,us=new C,Qs=new C,js=new C,pn=new C;function Aa(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){pn.fromArray(s,r);const o=n.x*Math.abs(pn.x)+n.y*Math.abs(pn.y)+n.z*Math.abs(pn.z),l=t.dot(pn),c=e.dot(pn),u=i.dot(pn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const De=new C,tr=new ot;let Nd=0;class Ne extends En{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Th,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=t!==void 0?Qr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qo(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):jo(t,this.array)}}class Ih extends Ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Dh extends Ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ge extends Ne{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Ud=new Tn,ds=new C,Ra=new C;class An{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ud.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ds,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(Ra)),this.expandByPoint(ds.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Od=0;const di=new ue,Ca=new Ue,zn=new C,hi=new Tn,fs=new Tn,Ve=new C;class Ce extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?Dh:Ih)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,i){return di.makeTranslation(t,e,i),this.applyMatrix4(di),this}scale(t,e,i){return di.makeScale(t,e,i),this.applyMatrix4(di),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zn).negate(),this.translate(zn.x,zn.y,zn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(hi.min,fs.min),hi.expandByPoint(Ve),Ve.addVectors(hi.max,fs.max),hi.expandByPoint(Ve)):(hi.expandByPoint(fs.min),hi.expandByPoint(fs.max))}hi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ve.fromBufferAttribute(o,c),l&&(zn.fromBufferAttribute(t,c),Ve.add(zn)),n=Math.max(n,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new C,l[P]=new C;const u=new C,h=new C,f=new C,d=new ot,p=new ot,x=new ot,g=new C,m=new C;function v(P,R,I){c[P]=c[R]=c[I]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,I),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),h.sub(u),f.sub(u),p.sub(d),x.sub(d);const F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(F),o[P].add(g),o[R].add(g),o[I].add(g),l[P].add(m),l[R].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,R=M.length;P<R;++P){const I=M[P],F=I.start,U=I.count;for(let L=F,z=F+U;L<z;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new C,T=new C,E=new C,_=new C;function b(P){E.fromBufferAttribute(n,P),_.copy(E);const R=o[P];y.copy(R),y.sub(E.multiplyScalar(E.dot(R))).normalize(),T.crossVectors(_,R);const F=T.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,F)}for(let P=0,R=i.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const n=new C,r=new C,a=new C,o=new C,l=new C,c=new C,u=new C,h=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(n,r),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(n,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new Ne(f,u,h)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(n[l]=u,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const u=n[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Th,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Xl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Xl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Xl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=$i()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const ni=new C;class Hr{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Qr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qo(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):jo(t,this.data.array)}}const Pa=new C,zd=new C,kd=new qt;class sn{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Pa.subVectors(i,e).cross(zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(Pa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||kd.getNormalMatrix(t),n=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Bd=0;class cn extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=jn,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=lh,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new sn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class jr extends cn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let kn;const ps=new C,Bn=new C,Gn=new C,Vn=new ot,ms=new ot,Nh=new ue,er=new C,gs=new C,ir=new C,ql=new ot,La=new ot,Yl=new ot;class il extends Ue{constructor(t=new jr){if(super(),this.isSprite=!0,this.type="Sprite",kn===void 0){kn=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fd(e,5);kn.setIndex([0,1,2,0,2,3]),kn.setAttribute("position",new Hr(i,3,0,!1)),kn.setAttribute("uv",new Hr(i,2,3,!1))}this.geometry=kn,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bn.setFromMatrixScale(this.matrixWorld),Nh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bn.multiplyScalar(-Gn.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const a=this.center;nr(er.set(-.5,-.5,0),Gn,a,Bn,n,r),nr(gs.set(.5,-.5,0),Gn,a,Bn,n,r),nr(ir.set(.5,.5,0),Gn,a,Bn,n,r),ql.set(0,0),La.set(1,0),Yl.set(1,1);let o=t.ray.intersectTriangle(er,gs,ir,!1,ps);if(o===null&&(nr(gs.set(-.5,.5,0),Gn,a,Bn,n,r),La.set(0,1),o=t.ray.intersectTriangle(er,ir,gs,!1,ps),o===null))return;const l=t.ray.origin.distanceTo(ps);l<t.near||l>t.far||e.push({distance:l,point:ps.clone(),uv:pi.getInterpolation(ps,er,gs,ir,ql,La,Yl,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function nr(s,t,e,i,n,r){Vn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(ms.x=r*Vn.x-n*Vn.y,ms.y=n*Vn.x+r*Vn.y):ms.copy(Vn),s.copy(t),s.x+=ms.x,s.y+=ms.y,s.applyMatrix4(Nh)}const Gi=new C,Ia=new C,sr=new C,rr=new C;class nl{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ia.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),rr.copy(this.origin).sub(Ia);const r=t.distanceTo(e)*.5,a=-this.direction.dot(sr),o=rr.dot(this.direction),l=-rr.dot(sr),c=rr.lengthSq(),u=Math.abs(1-a*a);let h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){const x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Ia).addScaledVector(sr,f),d}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);const i=Gi.dot(this.direction),n=Gi.dot(Gi)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,i,n,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,M=i.z-a.z,y=Math.abs(l),T=Math.abs(c),E=Math.abs(u);let _,b,P,R,I,F,U,L,z,X,k,it;if(y>=T&&y>=E?(P=l,F=h,z=p,it=m,l>=0?(_=c,b=u,R=f,I=d,U=x,L=g,X=v,k=M):(_=u,b=c,R=d,I=f,U=g,L=x,X=M,k=v)):T>=E?(P=c,F=f,z=x,it=v,c>=0?(_=u,b=l,R=d,I=h,U=g,L=p,X=M,k=m):(_=l,b=u,R=h,I=d,U=p,L=g,X=m,k=M)):(P=u,F=d,z=g,it=M,u>=0?(_=l,b=c,R=h,I=f,U=p,L=x,X=m,k=v):(_=c,b=l,R=f,I=h,U=x,L=p,X=v,k=m)),P===0)return null;const W=_/P,J=b/P,et=1/P,Tt=R-W*F,Gt=I-J*F,Y=U-W*z,yt=L-J*z,At=X-W*it,zt=k-J*it,Mt=At*yt-zt*Y,kt=Tt*zt-Gt*At,Se=Y*Gt-yt*Tt;if(n){if(Mt<0||kt<0||Se<0)return null}else if((Mt<0||kt<0||Se<0)&&(Mt>0||kt>0||Se>0))return null;const Vt=Mt+kt+Se;if(Vt===0)return null;const te=et*(Mt*F+kt*z+Se*it);return(Vt>0?te<0:te>0)?null:this.at(te/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ei extends cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const $l=new ue,mn=new nl,ar=new An,Kl=new C,or=new C,lr=new C,cr=new C,Da=new C,hr=new C,Zl=new C,ur=new C;class se extends Ue{constructor(t=new Ce,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(r&&o){hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Da.fromBufferAttribute(h,t),a?hr.addScaledVector(Da,u):hr.addScaledVector(Da.sub(e),u))}e.add(hr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ar.copy(i.boundingSphere),ar.applyMatrix4(r),mn.copy(t.ray).recast(t.near),!(ar.containsPoint(mn.origin)===!1&&(mn.intersectSphere(ar,Kl)===null||mn.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&($l.copy(r).invert(),mn.copy(t.ray).applyMatrix4($l),!(i.boundingBox!==null&&mn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,mn)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,T=M;y<T;y+=3){const E=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);n=dr(this,m,t,i,c,u,h,E,_,b),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const v=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);n=dr(this,a,t,i,c,u,h,v,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,T=M;y<T;y+=3){const E=y,_=y+1,b=y+2;n=dr(this,m,t,i,c,u,h,E,_,b),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const v=g,M=g+1,y=g+2;n=dr(this,a,t,i,c,u,h,v,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Gd(s,t,e,i,n,r,a,o){let l;if(t.side===ai?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Sn,o),l===null)return null;ur.copy(o),ur.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ur);return c<e.near||c>e.far?null:{distance:c,point:ur.clone(),object:s}}function dr(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,or),s.getVertexPosition(l,lr),s.getVertexPosition(c,cr);const u=Gd(s,t,e,i,or,lr,cr,Zl);if(u){const h=new C;pi.getBarycoord(Zl,or,lr,cr,h),n&&(u.uv=pi.getInterpolatedAttribute(n,o,l,c,h,new ot)),r&&(u.uv1=pi.getInterpolatedAttribute(r,o,l,c,h,new ot)),a&&(u.normal=pi.getInterpolatedAttribute(a,o,l,c,h,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new C,materialIndex:0};pi.getNormal(or,lr,cr,f.normal),u.face=f,u.barycoord=h}return u}class Uh extends ti{constructor(t=null,e=1,i=1,n,r,a,o,l,c=$e,u=$e,h,f){super(null,a,o,l,c,u,n,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jl extends Ne{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hn=new ue,Ql=new ue,fr=[],jl=new Tn,Vd=new ue,xs=new se,vs=new An;class _n extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Vd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hn),jl.copy(t.boundingBox).applyMatrix4(Hn),this.boundingBox.union(jl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hn),vs.copy(t.boundingSphere).applyMatrix4(Hn),this.boundingSphere.union(vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(i),t.ray.intersectsSphere(vs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Hn),Ql.multiplyMatrices(i,Hn),xs.matrixWorld=Ql,xs.raycast(t,fr);for(let a=0,o=fr.length;a<o;a++){const l=fr[a];l.instanceId=r,l.object=this,e.push(l)}fr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Jl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uh(new Float32Array(n*this.count),n,this.count,Yo,bi));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gn=new An,Hd=new ot(.5,.5),pr=new C;class Bs{constructor(t=new sn,e=new sn,i=new sn,n=new sn,r=new sn,a=new sn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=wi,i=!1){const n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],M=r[13],y=r[14],T=r[15];if(n[0].setComponents(c-a,d-u,m-p,T-v).normalize(),n[1].setComponents(c+a,d+u,m+p,T+v).normalize(),n[2].setComponents(c+o,d+h,m+x,T+M).normalize(),n[3].setComponents(c-o,d-h,m-x,T-M).normalize(),i)n[4].setComponents(l,f,g,y).normalize(),n[5].setComponents(c-l,d-f,m-g,T-y).normalize();else if(n[4].setComponents(c-l,d-f,m-g,T-y).normalize(),e===wi)n[5].setComponents(c+l,d+f,m+g,T+y).normalize();else if(e===zs)n[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gn)}intersectsSprite(t){gn.center.set(0,0,0);const e=Hd.distanceTo(t.center);return gn.radius=.7071067811865476+e,gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(gn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(pr.x=n.normal.x>0?t.max.x:t.min.x,pr.y=n.normal.y>0?t.max.y:t.min.y,pr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tc=new ue;class sl{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const r=e[n];tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Bs),i[n].setFromProjectionMatrix(tc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Bs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new sl().copy(this)}}class Oh extends cn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wr=new C,Xr=new C,ec=new ue,_s=new nl,mr=new An,Na=new C,ic=new C;class Wd extends Ue{constructor(t=new Ce,e=new Oh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Wr.fromBufferAttribute(e,n-1),Xr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Wr.distanceTo(Xr);t.setAttribute("lineDistance",new ge(i,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mr.copy(i.boundingSphere),mr.applyMatrix4(n),mr.radius+=r,t.ray.intersectsSphere(mr)===!1)return;ec.copy(n).invert(),_s.copy(t.ray).applyMatrix4(ec);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){const m=u.getX(x),v=u.getX(x+1),M=gr(this,t,_s,l,m,v,x);M&&e.push(M)}if(this.isLineLoop){const x=u.getX(p-1),g=u.getX(d),m=gr(this,t,_s,l,x,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){const m=gr(this,t,_s,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=gr(this,t,_s,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function gr(s,t,e,i,n,r,a){const o=s.geometry.attributes.position;if(Wr.fromBufferAttribute(o,n),Xr.fromBufferAttribute(o,r),e.distanceSqToSegment(Wr,Xr,Na,ic)>i)return;Na.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Na);if(!(c<t.near||c>t.far))return{distance:c,point:ic.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const nc=new C,sc=new C;class Xd extends Wd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)nc.fromBufferAttribute(e,n),sc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+nc.distanceTo(sc);t.setAttribute("lineDistance",new ge(i,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fh extends cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const rc=new ue,No=new nl,xr=new An,vr=new C;class zh extends Ue{constructor(t=new Ce,e=new Fh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xr.copy(i.boundingSphere),xr.applyMatrix4(n),xr.radius+=r,t.ray.intersectsSphere(xr)===!1)return;rc.copy(n).invert(),No.copy(t.ray).applyMatrix4(rc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){const g=c.getX(p);vr.fromBufferAttribute(h,g),ac(vr,g,l,n,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,x=d;p<x;p++)vr.fromBufferAttribute(h,p),ac(vr,p,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ac(s,t,e,i,n,r,a){const o=No.distanceSqToPoint(s);if(o<e){const l=new C;No.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class kh extends ti{constructor(t=[],e=is,i,n,r,a,o,l,c,u){super(t,e,i,n,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yi extends ti{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rs extends ti{constructor(t,e,i=Ii,n,r,a,o=$e,l=$e,c,u=ln,h=1){if(u!==ln&&u!==on)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,n,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Bh extends rs{constructor(t,e=Ii,i=is,n,r,a=$e,o=$e,l,c=ln){const u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,n,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Gh extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Oe extends Ce{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(h,2));function p(x,g,m,v,M,y,T,E,_,b,P){const R=y/_,I=T/b,F=y/2,U=T/2,L=E/2,z=_+1,X=b+1;let k=0,it=0;const W=new C;for(let J=0;J<X;J++){const et=J*I-U;for(let Tt=0;Tt<z;Tt++){const Gt=Tt*R-F;W[x]=Gt*v,W[g]=et*M,W[m]=L,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=E>0?1:-1,u.push(W.x,W.y,W.z),h.push(Tt/_),h.push(1-J/b),k+=1}}for(let J=0;J<b;J++)for(let et=0;et<_;et++){const Tt=f+et+z*J,Gt=f+et+z*(J+1),Y=f+(et+1)+z*(J+1),yt=f+(et+1)+z*J;l.push(Tt,Gt,yt),l.push(Gt,Y,yt),it+=6}o.addGroup(d,it,P),d+=it,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ta extends Ce{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const u=[],h=[],f=[],d=[];let p=0;const x=[],g=i/2;let m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function v(){const y=new C,T=new C;let E=0;const _=(e-t)/i;for(let b=0;b<=r;b++){const P=[],R=b/r,I=R*(e-t)+t;for(let F=0;F<=n;F++){const U=F/n,L=U*l+o,z=Math.sin(L),X=Math.cos(L);T.x=I*z,T.y=-R*i+g,T.z=I*X,h.push(T.x,T.y,T.z),y.set(z,_,X).normalize(),f.push(y.x,y.y,y.z),d.push(U,1-R),P.push(p++)}x.push(P)}for(let b=0;b<n;b++)for(let P=0;P<r;P++){const R=x[P][b],I=x[P+1][b],F=x[P+1][b+1],U=x[P][b+1];(t>0||P!==0)&&(u.push(R,I,U),E+=3),(e>0||P!==r-1)&&(u.push(I,F,U),E+=3)}c.addGroup(m,E,0),m+=E}function M(y){const T=p,E=new ot,_=new C;let b=0;const P=y===!0?t:e,R=y===!0?1:-1;for(let F=1;F<=n;F++)h.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),p++;const I=p;for(let F=0;F<=n;F++){const L=F/n*l+o,z=Math.cos(L),X=Math.sin(L);_.x=P*X,_.y=g*R,_.z=P*z,h.push(_.x,_.y,_.z),f.push(0,R,0),E.x=z*.5+.5,E.y=X*.5*R+.5,d.push(E.x,E.y),p++}for(let F=0;F<n;F++){const U=T+F,L=I+F;y===!0?u.push(L,L+1,U):u.push(L+1,L,U),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ea extends ta{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ea(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ia extends Ce{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],a=[];o(n),c(i),u(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new C,y=new C,T=new C;for(let E=0;E<e.length;E+=3)d(e[E+0],M),d(e[E+1],y),d(e[E+2],T),l(M,y,T,v)}function l(v,M,y,T){const E=T+1,_=[];for(let b=0;b<=E;b++){_[b]=[];const P=v.clone().lerp(y,b/E),R=M.clone().lerp(y,b/E),I=E-b;for(let F=0;F<=I;F++)F===0&&b===E?_[b][F]=P:_[b][F]=P.clone().lerp(R,F/I)}for(let b=0;b<E;b++)for(let P=0;P<2*(E-b)-1;P++){const R=Math.floor(P/2);P%2===0?(f(_[b][R+1]),f(_[b+1][R]),f(_[b][R])):(f(_[b][R+1]),f(_[b+1][R+1]),f(_[b+1][R]))}}function c(v){const M=new C;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){const v=new C;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const y=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(y,1-T)}p(),h()}function h(){for(let v=0;v<a.length;v+=6){const M=a[v+0],y=a[v+2],T=a[v+4],E=Math.max(M,y,T),_=Math.min(M,y,T);E>.9&&_<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){const y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){const v=new C,M=new C,y=new C,T=new C,E=new ot,_=new ot,b=new ot;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),E.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),T.copy(v).add(M).add(y).divideScalar(3);const I=g(T);x(E,R+0,v,I),x(_,R+2,M,I),x(b,R+4,y,I)}}function x(v,M,y,T){T<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.vertices,t.indices,t.radius,t.detail)}}class rl extends ia{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new rl(t.radius,t.detail)}}class Ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);const u=i[n],f=i[n+1]-u,d=(a-u)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new ot:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new C,n=[],r=[],a=[],o=new C,l=new ue;for(let d=0;d<=t;d++){const p=d/t;n[d]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE;const u=Math.abs(n[0].x),h=Math.abs(n[0].y),f=Math.abs(n[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ne(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(ne(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class al extends Ui{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class qd extends al{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ol(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,n(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+i*o}}}const oc=new C,lc=new C,Ua=new ol,Oa=new ol,Fa=new ol;class Vh extends Ui{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){const i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=n[(o-1)%r]:(lc.subVectors(n[0],n[1]).add(n[0]),c=lc);const h=n[o%r],f=n[(o+1)%r];if(this.closed||o+2<r?u=n[(o+2)%r]:(oc.subVectors(n[r-1],n[r-2]).add(n[r-1]),u=oc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ua.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,x,g),Oa.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,x,g),Fa.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Ua.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Oa.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Fa.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Ua.calc(l),Oa.calc(l),Fa.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cc(s,t,e,i,n){const r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Yd(s,t){const e=1-s;return e*e*t}function $d(s,t){return 2*(1-s)*s*t}function Kd(s,t){return s*s*t}function Is(s,t,e,i){return Yd(s,t)+$d(s,e)+Kd(s,i)}function Zd(s,t){const e=1-s;return e*e*e*t}function Jd(s,t){const e=1-s;return 3*e*e*s*t}function Qd(s,t){return 3*(1-s)*s*s*t}function jd(s,t){return s*s*s*t}function Ds(s,t,e,i,n){return Zd(s,t)+Jd(s,e)+Qd(s,i)+jd(s,n)}class Hh extends Ui{constructor(t=new ot,e=new ot,i=new ot,n=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ot){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ds(t,n.x,r.x,a.x,o.x),Ds(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tf extends Ui{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){const i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ds(t,n.x,r.x,a.x,o.x),Ds(t,n.y,r.y,a.y,o.y),Ds(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wh extends Ui{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ef extends Ui{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xh extends Ui{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Is(t,n.x,r.x,a.x),Is(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nf extends Ui{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){const i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Is(t,n.x,r.x,a.x),Is(t,n.y,r.y,a.y),Is(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qh extends Ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],u=n[a>n.length-2?n.length-1:a+1],h=n[a>n.length-3?n.length-1:a+2];return i.set(cc(o,l.x,c.x,u.x,h.x),cc(o,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new ot().fromArray(n))}return this}}var Uo=Object.freeze({__proto__:null,ArcCurve:qd,CatmullRomCurve3:Vh,CubicBezierCurve:Hh,CubicBezierCurve3:tf,EllipseCurve:al,LineCurve:Wh,LineCurve3:ef,QuadraticBezierCurve:Xh,QuadraticBezierCurve3:nf,SplineCurve:qh});class sf extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=i){const a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,r=this.curves;n<r.length;n++){const a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new Uo[n.type]().fromJSON(n))}return this.cacheLengths=null,this}}class hc extends sf{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Wh(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const r=new Xh(this.currentPoint.clone(),new ot(t,e),new ot(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){const o=new Hh(this.currentPoint.clone(),new ot(t,e),new ot(i,n),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new qh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){const c=new al(t,e,i,n,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Yh extends hc{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new hc().fromJSON(n))}return this}}function rf(s,t,e=2){const i=t&&t.length,n=i?t[0]*e:s.length;let r=$h(s,0,n,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=hf(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let u=o,h=l;for(let f=e;f<n;f+=e){const d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Gs(r,a,e,o,l,c,0),a}function $h(s,t,e,i,n){let r;if(n===Mf(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=uc(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=uc(a/i|0,s[a],s[a+1],r);return r&&as(r,r.next)&&(Hs(r),r=r.next),r}function wn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(as(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Hs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Gs(s,t,e,i,n,r,a){if(!s)return;!a&&r&&mf(s,i,n,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?of(s,i,n,r):af(s)){t.push(l.i,s.i,c.i),Hs(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=lf(wn(s),t),Gs(s,t,e,i,n,r,2)):a===2&&cf(s,t,e,i,n,r):Gs(wn(s),t,e,i,n,r,1);break}}}function af(s){const t=s.prev,e=s,i=s.next;if(Ae(t,e,i)>=0)return!1;const n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(n,r,a),h=Math.min(o,l,c),f=Math.max(n,r,a),d=Math.max(o,l,c);let p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&As(n,o,r,l,a,c,p.x,p.y)&&Ae(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function of(s,t,e,i){const n=s.prev,r=s,a=s.next;if(Ae(n,r,a)>=0)return!1;const o=n.x,l=r.x,c=a.x,u=n.y,h=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),x=Math.max(o,l,c),g=Math.max(u,h,f),m=Oo(d,p,t,e,i),v=Oo(x,g,t,e,i);let M=s.prevZ,y=s.nextZ;for(;M&&M.z>=m&&y&&y.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==n&&M!==a&&As(o,u,l,h,c,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==n&&y!==a&&As(o,u,l,h,c,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==n&&M!==a&&As(o,u,l,h,c,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==n&&y!==a&&As(o,u,l,h,c,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lf(s,t){let e=s;do{const i=e.prev,n=e.next.next;!as(i,n)&&Zh(i,e,e.next,n)&&Vs(i,n)&&Vs(n,i)&&(t.push(i.i,e.i,n.i),Hs(e),Hs(e.next),e=s=n),e=e.next}while(e!==s);return wn(e)}function cf(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vf(a,o)){let l=Jh(a,o);a=wn(a,a.next),l=wn(l,l.next),Gs(a,t,e,i,n,r,0),Gs(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function hf(s,t,e,i){const n=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=$h(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(xf(c))}n.sort(uf);for(let r=0;r<n.length;r++)e=df(n[r],e);return e}function uf(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function df(s,t){const e=ff(s,t);if(!e)return t;const i=Jh(e,s);return wn(i,i.next),wn(e,e.next)}function ff(s,t){let e=t;const i=s.x,n=s.y;let r=-1/0,a;if(as(s,e))return e;do{if(as(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){const h=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Kh(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){const h=Math.abs(n-e.y)/(i-e.x);Vs(e,s)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&pf(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function pf(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function mf(s,t,e,i){let n=s;do n.z===0&&(n.z=Oo(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,gf(n)}function gf(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Oo(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function xf(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Kh(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function As(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Kh(s,t,e,i,n,r,a,o)}function vf(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!_f(s,t)&&(Vs(s,t)&&Vs(t,s)&&yf(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||as(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function as(s,t){return s.x===t.x&&s.y===t.y}function Zh(s,t,e,i){const n=yr(Ae(s,t,e)),r=yr(Ae(s,t,i)),a=yr(Ae(e,i,s)),o=yr(Ae(e,i,t));return!!(n!==r&&a!==o||n===0&&_r(s,e,t)||r===0&&_r(s,i,t)||a===0&&_r(e,s,i)||o===0&&_r(e,t,i))}function _r(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function yr(s){return s>0?1:s<0?-1:0}function _f(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Zh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Vs(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function yf(s,t){let e=s,i=!1;const n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Jh(s,t){const e=Fo(s.i,s.x,s.y),i=Fo(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function uc(s,t,e,i){const n=Fo(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Hs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Fo(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mf(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}class Sf{static triangulate(t,e,i=2){return rf(t,e,i)}}class Jn{static area(t){const e=t.length;let i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return Jn.area(t)<0}static triangulateShape(t,e){const i=[],n=[],r=[];dc(t),fc(i,t);let a=t.length;e.forEach(dc);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,fc(i,e[l]);const o=Sf.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function dc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function fc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ll extends Ce{constructor(t=new Yh([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ge(n,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:bf;let M,y=!1,T,E,_,b;if(m){M=m.getSpacedPoints(u),y=!0,f=!1;const j=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,j),E=new C,_=new C,b=new C}f||(g=0,d=0,p=0,x=0);const P=o.extractPoints(c);let R=P.shape;const I=P.holes;if(!Jn.isClockWise(R)){R=R.reverse();for(let j=0,dt=I.length;j<dt;j++){const lt=I[j];Jn.isClockWise(lt)&&(I[j]=lt.reverse())}}function U(j){const lt=10000000000000001e-36;let Et=j[0];for(let _t=1;_t<=j.length;_t++){const Kt=_t%j.length,Nt=j[Kt],ae=Nt.x-Et.x,oe=Nt.y-Et.y,pe=ae*ae+oe*oe,O=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Et.x),Math.abs(Et.y)),Le=lt*O*O;if(pe<=Le){j.splice(Kt,1),_t--;continue}Et=Nt}}U(R),I.forEach(U);const L=I.length,z=R;for(let j=0;j<L;j++){const dt=I[j];R=R.concat(dt)}function X(j,dt,lt){return dt||fe("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(dt,lt)}const k=R.length;function it(j,dt,lt){let Et,_t,Kt;const Nt=j.x-dt.x,ae=j.y-dt.y,oe=lt.x-j.x,pe=lt.y-j.y,O=Nt*Nt+ae*ae,Le=Nt*pe-ae*oe;if(Math.abs(Le)>Number.EPSILON){const ie=Math.sqrt(O),_e=Math.sqrt(oe*oe+pe*pe),gt=dt.x-ae/ie,Re=dt.y+Nt/ie,Bt=lt.x-pe/_e,Wt=lt.y+oe/_e,A=((Bt-gt)*pe-(Wt-Re)*oe)/(Nt*pe-ae*oe);Et=gt+Nt*A-j.x,_t=Re+ae*A-j.y;const S=Et*Et+_t*_t;if(S<=2)return new ot(Et,_t);Kt=Math.sqrt(S/2)}else{let ie=!1;Nt>Number.EPSILON?oe>Number.EPSILON&&(ie=!0):Nt<-Number.EPSILON?oe<-Number.EPSILON&&(ie=!0):Math.sign(ae)===Math.sign(pe)&&(ie=!0),ie?(Et=-ae,_t=Nt,Kt=Math.sqrt(O)):(Et=Nt,_t=ae,Kt=Math.sqrt(O/2))}return new ot(Et/Kt,_t/Kt)}const W=[];for(let j=0,dt=z.length,lt=dt-1,Et=j+1;j<dt;j++,lt++,Et++)lt===dt&&(lt=0),Et===dt&&(Et=0),W[j]=it(z[j],z[lt],z[Et]);const J=[];let et,Tt=W.concat();for(let j=0,dt=L;j<dt;j++){const lt=I[j];et=[];for(let Et=0,_t=lt.length,Kt=_t-1,Nt=Et+1;Et<_t;Et++,Kt++,Nt++)Kt===_t&&(Kt=0),Nt===_t&&(Nt=0),et[Et]=it(lt[Et],lt[Kt],lt[Nt]);J.push(et),Tt=Tt.concat(et)}let Gt;if(g===0)Gt=Jn.triangulateShape(z,I);else{const j=[],dt=[];for(let lt=0;lt<g;lt++){const Et=lt/g,_t=d*Math.cos(Et*Math.PI/2),Kt=p*Math.sin(Et*Math.PI/2)+x;for(let Nt=0,ae=z.length;Nt<ae;Nt++){const oe=X(z[Nt],W[Nt],Kt);kt(oe.x,oe.y,-_t),Et===0&&j.push(oe)}for(let Nt=0,ae=L;Nt<ae;Nt++){const oe=I[Nt];et=J[Nt];const pe=[];for(let O=0,Le=oe.length;O<Le;O++){const ie=X(oe[O],et[O],Kt);kt(ie.x,ie.y,-_t),Et===0&&pe.push(ie)}Et===0&&dt.push(pe)}}Gt=Jn.triangulateShape(j,dt)}const Y=Gt.length,yt=p+x;for(let j=0;j<k;j++){const dt=f?X(R[j],Tt[j],yt):R[j];y?(_.copy(T.normals[0]).multiplyScalar(dt.x),E.copy(T.binormals[0]).multiplyScalar(dt.y),b.copy(M[0]).add(_).add(E),kt(b.x,b.y,b.z)):kt(dt.x,dt.y,0)}for(let j=1;j<=u;j++)for(let dt=0;dt<k;dt++){const lt=f?X(R[dt],Tt[dt],yt):R[dt];y?(_.copy(T.normals[j]).multiplyScalar(lt.x),E.copy(T.binormals[j]).multiplyScalar(lt.y),b.copy(M[j]).add(_).add(E),kt(b.x,b.y,b.z)):kt(lt.x,lt.y,h/u*j)}for(let j=g-1;j>=0;j--){const dt=j/g,lt=d*Math.cos(dt*Math.PI/2),Et=p*Math.sin(dt*Math.PI/2)+x;for(let _t=0,Kt=z.length;_t<Kt;_t++){const Nt=X(z[_t],W[_t],Et);kt(Nt.x,Nt.y,h+lt)}for(let _t=0,Kt=I.length;_t<Kt;_t++){const Nt=I[_t];et=J[_t];for(let ae=0,oe=Nt.length;ae<oe;ae++){const pe=X(Nt[ae],et[ae],Et);y?kt(pe.x,pe.y+M[u-1].y,M[u-1].x+lt):kt(pe.x,pe.y,h+lt)}}}At(),zt();function At(){const j=n.length/3;if(f){let dt=0,lt=k*dt;for(let Et=0;Et<Y;Et++){const _t=Gt[Et];Se(_t[2]+lt,_t[1]+lt,_t[0]+lt)}dt=u+g*2,lt=k*dt;for(let Et=0;Et<Y;Et++){const _t=Gt[Et];Se(_t[0]+lt,_t[1]+lt,_t[2]+lt)}}else{for(let dt=0;dt<Y;dt++){const lt=Gt[dt];Se(lt[2],lt[1],lt[0])}for(let dt=0;dt<Y;dt++){const lt=Gt[dt];Se(lt[0]+k*u,lt[1]+k*u,lt[2]+k*u)}}i.addGroup(j,n.length/3-j,0)}function zt(){const j=n.length/3;let dt=0;Mt(z,dt),dt+=z.length;for(let lt=0,Et=I.length;lt<Et;lt++){const _t=I[lt];Mt(_t,dt),dt+=_t.length}i.addGroup(j,n.length/3-j,1)}function Mt(j,dt){let lt=j.length;for(;--lt>=0;){const Et=lt;let _t=lt-1;_t<0&&(_t=j.length-1);for(let Kt=0,Nt=u+g*2;Kt<Nt;Kt++){const ae=k*Kt,oe=k*(Kt+1),pe=dt+Et+ae,O=dt+_t+ae,Le=dt+_t+oe,ie=dt+Et+oe;Vt(pe,O,Le,ie)}}}function kt(j,dt,lt){l.push(j),l.push(dt),l.push(lt)}function Se(j,dt,lt){te(j),te(dt),te(lt);const Et=n.length/3,_t=v.generateTopUV(i,n,Et-3,Et-2,Et-1);re(_t[0]),re(_t[1]),re(_t[2])}function Vt(j,dt,lt,Et){te(j),te(dt),te(Et),te(dt),te(lt),te(Et);const _t=n.length/3,Kt=v.generateSideWallUV(i,n,_t-6,_t-3,_t-2,_t-1);re(Kt[0]),re(Kt[1]),re(Kt[3]),re(Kt[1]),re(Kt[2]),re(Kt[3])}function te(j){n.push(l[j*3+0]),n.push(l[j*3+1]),n.push(l[j*3+2])}function re(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return wf(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Uo[n.type]().fromJSON(n)),new ll(i,t.options)}}const bf={generateTopUV:function(s,t,e,i,n){const r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],u=t[n*3+1];return[new ot(r,a),new ot(o,l),new ot(c,u)]},generateSideWallUV:function(s,t,e,i,n,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[n*3],d=t[n*3+1],p=t[n*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-h),new ot(f,1-p),new ot(x,1-m)]:[new ot(o,1-l),new ot(u,1-h),new ot(d,1-p),new ot(g,1-m)]}};function wf(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){const r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class cl extends ia{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cl(t.radius,t.detail)}}class oi extends Ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,h=t/o,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){const v=m*f-a;for(let M=0;M<c;M++){const y=M*h-r;p.push(y,-v,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const M=v+c*m,y=v+c*(m+1),T=v+1+c*(m+1),E=v+1+c*m;d.push(M,y,E),d.push(y,T,E)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.widthSegments,t.heightSegments)}}class hl extends Ce{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],u=[];let h=t;const f=(e-t)/n,d=new C,p=new ot;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){const m=r+g/i*a;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<n;x++){const g=x*(i+1);for(let m=0;m<i;m++){const v=m+g,M=v,y=v+i+1,T=v+i+2,E=v+1;o.push(M,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Fe extends Ce{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new C,f=new C,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){const v=[],M=m/i,y=a+M*o,T=t*Math.cos(y),E=Math.sqrt(t*t-T*T);let _=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const P=b/e,R=n+P*r;h.x=-E*Math.cos(R),h.y=T,h.z=E*Math.sin(R),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(P+_,1-M),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){const M=u[m][v+1],y=u[m][v],T=u[m+1][v],E=u[m+1][v+1];(m!==0||a>0)&&d.push(M,y,E),(m!==i-1||l<Math.PI)&&d.push(y,T,E)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ul extends Ce{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],u=[],h=[],f=new C,d=new C,p=new C;for(let x=0;x<=i;x++){const g=a+x/i*o;for(let m=0;m<=n;m++){const v=m/n*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/n),h.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){const m=(n+1)*x+g-1,v=(n+1)*(x-1)+g-1,M=(n+1)*(x-1)+g,y=(n+1)*x+g;l.push(m,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function os(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(pc(n))n.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(pc(n[0])){const r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function si(s){const t={};for(let e=0;e<s.length;e++){const i=os(s[e]);for(const n in i)t[n]=i[n]}return t}function pc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ef(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Qh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Tf={clone:os,merge:si};var Af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ni extends cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Af,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Ef(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Lt().setHex(n.value);break;case"v2":this.uniforms[i].value=new ot().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(n.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ue().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Cf extends Ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ye extends cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pf extends cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lf extends cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class na extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class If extends na{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const za=new ue,mc=new C,gc=new C;class jh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(mc),gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){za.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(za,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Mr=new C,Sr=new Ei,Ti=new C;class tu extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mr,Sr,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,Sr,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Mr,Sr,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mr,Sr,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const en=new C,xc=new ot,vc=new ot;class fi extends tu{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){en.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(en.x,en.y).multiplyScalar(-t/en.z),en.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(en.x,en.y).multiplyScalar(-t/en.z)}getViewSize(t,e){return this.getViewBounds(t,xc,vc),e.subVectors(vc,xc)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ps*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Df extends jh{constructor(){super(new fi(90,1,.5,500)),this.isPointLightShadow=!0}}class eu extends na{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Df}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class iu extends tu{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Nf extends jh{constructor(){super(new iu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Uf extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Nf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Of extends na{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Wn=-90,Xn=1;class zo extends Ue{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new fi(Wn,Xn,t,e);n.layers=this.layers,this.add(n);const r=new fi(Wn,Xn,t,e);r.layers=this.layers,this.add(r);const a=new fi(Wn,Xn,t,e);a.layers=this.layers,this.add(a);const o=new fi(Wn,Xn,t,e);o.layers=this.layers,this.add(o);const l=new fi(Wn,Xn,t,e);l.layers=this.layers,this.add(l);const c=new fi(Wn,Xn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===wi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Ff extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function _c(s,t,e,i){const n=zf(i);switch(e){case Mh:return s*t;case Yo:return s*t/n.components*n.byteLength;case $o:return s*t/n.components*n.byteLength;case bn:return s*t*2/n.components*n.byteLength;case Ko:return s*t*2/n.components*n.byteLength;case Sh:return s*t*3/n.components*n.byteLength;case Pi:return s*t*4/n.components*n.byteLength;case Zo:return s*t*4/n.components*n.byteLength;case Lr:case Ir:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Dr:case Nr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case no:case ro:return Math.max(s,16)*Math.max(t,8)/4;case io:case so:return Math.max(s,8)*Math.max(t,8)/2;case ao:case oo:case co:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case lo:case Fr:case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case go:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case So:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case To:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ao:case Ro:case Co:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Po:case Lo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zr:case Io:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zf(s){switch(s){case ui:case xh:return{byteLength:1,components:1};case Fs:case vh:case Di:return{byteLength:2,components:1};case Xo:case qo:return{byteLength:2,components:4};case Ii:case Wo:case bi:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vo}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vo);function nu(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function kf(s){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){const p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){const x=h[d];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Bf=`#ifdef USE_ALPHAHASH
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
}`,i0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,Qt={alphahash_fragment:Bf,alphahash_pars_fragment:Gf,alphamap_fragment:Vf,alphamap_pars_fragment:Hf,alphatest_fragment:Wf,alphatest_pars_fragment:Xf,aomap_fragment:qf,aomap_pars_fragment:Yf,batching_pars_vertex:$f,batching_vertex:Kf,begin_vertex:Zf,beginnormal_vertex:Jf,bsdfs:Qf,iridescence_fragment:jf,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:np,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:ap,color_pars_vertex:op,color_vertex:lp,common:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:xp,envmap_common_pars_fragment:vp,envmap_pars_fragment:_p,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Lp,envmap_vertex:Mp,fog_vertex:Sp,fog_pars_vertex:bp,fog_fragment:wp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Tp,lightmap_pars_fragment:Ap,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Cp,lights_pars_begin:Pp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Dp,lights_phong_fragment:Np,lights_phong_pars_fragment:Up,lights_physical_fragment:Op,lights_physical_pars_fragment:Fp,lights_fragment_begin:zp,lights_fragment_maps:kp,lights_fragment_end:Bp,lightprobes_pars_fragment:Gp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:$p,map_particle_pars_fragment:Kp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:Jp,morphinstance_vertex:Qp,morphcolor_vertex:jp,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:im,normal_fragment_begin:nm,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:am,normal_vertex:om,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:dm,opaque_fragment:fm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:xm,dithering_pars_fragment:vm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:Sm,shadowmap_vertex:bm,shadowmask_pars_fragment:wm,skinbase_vertex:Em,skinning_pars_vertex:Tm,skinning_vertex:Am,skinnormal_vertex:Rm,specularmap_fragment:Cm,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Im,transmission_fragment:Dm,transmission_pars_fragment:Nm,uv_pars_fragment:Um,uv_pars_vertex:Om,uv_vertex:Fm,worldpos_vertex:zm,background_vert:km,background_frag:Bm,backgroundCube_vert:Gm,backgroundCube_frag:Vm,cube_vert:Hm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distance_vert:Ym,distance_frag:$m,equirect_vert:Km,equirect_frag:Zm,linedashed_vert:Jm,linedashed_frag:Qm,meshbasic_vert:jm,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:i0,meshmatcap_vert:n0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:a0,meshphong_vert:o0,meshphong_frag:l0,meshphysical_vert:c0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:d0,points_vert:f0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:x0,sprite_frag:v0},bt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Ri={basic:{uniforms:si([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:si([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:si([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:si([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:si([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:si([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:si([bt.points,bt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:si([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:si([bt.common,bt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:si([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:si([bt.sprite,bt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:si([bt.common,bt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:si([bt.lights,bt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ri.physical={uniforms:si([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const br={r:0,b:0,g:0},_0=new ue,su=new qt;su.set(-1,0,0,0,1,0,0,0,1);function y0(s,t,e,i,n,r){const a=new Lt(0);let o=n===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const y=v.backgroundBlurriness>0;M=t.get(M,y)}return M}function p(v){let M=!1;const y=d(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),M=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,M){const y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new se(new Oe(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:os(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(su),c.material.toneMapped=he.getTransfer(y.colorSpace)!==ve,(u!==y||h!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new se(new oi(2,2),new Ni({name:"BackgroundMaterial",uniforms:os(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=he.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,M){v.getRGB(br,Qh(s)),e.buffers.color.setClear(br.r,br.g,br.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:p,addToRenderList:x,dispose:m}}function M0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null);let r=n,a=!1;function o(I,F,U,L,z){let X=!1;const k=h(I,L,U,F);r!==k&&(r=k,c(r.object)),X=d(I,L,U,z),X&&p(I,L,U,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(I,F,U,L),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function u(I){return s.deleteVertexArray(I)}function h(I,F,U,L){const z=L.wireframe===!0;let X=i[F.id];X===void 0&&(X={},i[F.id]=X);const k=I.isInstancedMesh===!0?I.id:0;let it=X[k];it===void 0&&(it={},X[k]=it);let W=it[U.id];W===void 0&&(W={},it[U.id]=W);let J=W[z];return J===void 0&&(J=f(l()),W[z]=J),J}function f(I){const F=[],U=[],L=[];for(let z=0;z<e;z++)F[z]=0,U[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:L,object:I,attributes:{},index:null}}function d(I,F,U,L){const z=r.attributes,X=F.attributes;let k=0;const it=U.getAttributes();for(const W in it)if(it[W].location>=0){const et=z[W];let Tt=X[W];if(Tt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Tt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Tt=I.instanceColor)),et===void 0||et.attribute!==Tt||Tt&&et.data!==Tt.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function p(I,F,U,L){const z={},X=F.attributes;let k=0;const it=U.getAttributes();for(const W in it)if(it[W].location>=0){let et=X[W];et===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));const Tt={};Tt.attribute=et,et&&et.data&&(Tt.data=et.data),z[W]=Tt,k++}r.attributes=z,r.attributesNum=k,r.index=L}function x(){const I=r.newAttributes;for(let F=0,U=I.length;F<U;F++)I[F]=0}function g(I){m(I,0)}function m(I,F){const U=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;U[I]=1,L[I]===0&&(s.enableVertexAttribArray(I),L[I]=1),z[I]!==F&&(s.vertexAttribDivisor(I,F),z[I]=F)}function v(){const I=r.newAttributes,F=r.enabledAttributes;for(let U=0,L=F.length;U<L;U++)F[U]!==I[U]&&(s.disableVertexAttribArray(U),F[U]=0)}function M(I,F,U,L,z,X,k){k===!0?s.vertexAttribIPointer(I,F,U,z,X):s.vertexAttribPointer(I,F,U,L,z,X)}function y(I,F,U,L){x();const z=L.attributes,X=U.getAttributes(),k=F.defaultAttributeValues;for(const it in X){const W=X[it];if(W.location>=0){let J=z[it];if(J===void 0&&(it==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),it==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){const et=J.normalized,Tt=J.itemSize,Gt=t.get(J);if(Gt===void 0)continue;const Y=Gt.buffer,yt=Gt.type,At=Gt.bytesPerElement,zt=yt===s.INT||yt===s.UNSIGNED_INT||J.gpuType===Wo;if(J.isInterleavedBufferAttribute){const Mt=J.data,kt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Se=J.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Vt=0;Vt<W.locationSize;Vt++)m(W.location+Vt,Mt.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Vt=0;Vt<W.locationSize;Vt++)g(W.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Vt=0;Vt<W.locationSize;Vt++)M(W.location+Vt,Tt/W.locationSize,yt,et,kt*At,(Se+Tt/W.locationSize*Vt)*At,zt)}else{if(J.isInstancedBufferAttribute){for(let Mt=0;Mt<W.locationSize;Mt++)m(W.location+Mt,J.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Mt=0;Mt<W.locationSize;Mt++)g(W.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Mt=0;Mt<W.locationSize;Mt++)M(W.location+Mt,Tt/W.locationSize,yt,et,Tt*At,Tt/W.locationSize*Mt*At,zt)}}else if(k!==void 0){const et=k[it];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(W.location,et);break;case 3:s.vertexAttrib3fv(W.location,et);break;case 4:s.vertexAttrib4fv(W.location,et);break;default:s.vertexAttrib1fv(W.location,et)}}}}v()}function T(){P();for(const I in i){const F=i[I];for(const U in F){const L=F[U];for(const z in L){const X=L[z];for(const k in X)u(X[k].object),delete X[k];delete L[z]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;const F=i[I.id];for(const U in F){const L=F[U];for(const z in L){const X=L[z];for(const k in X)u(X[k].object),delete X[k];delete L[z]}}delete i[I.id]}function _(I){for(const F in i){const U=i[F];for(const L in U){const z=U[L];if(z[I.id]===void 0)continue;const X=z[I.id];for(const k in X)u(X[k].object),delete X[k];delete z[I.id]}}}function b(I){for(const F in i){const U=i[F],L=I.isInstancedMesh===!0?I.id:0,z=U[L];if(z!==void 0){for(const X in z){const k=z[X];for(const it in k)u(k[it].object),delete k[it];delete z[X]}delete U[L],Object.keys(U).length===0&&delete i[F]}}}function P(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function S0(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function b0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==Pi&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ui&&_!==bi&&!b&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(Ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:E}}function w0(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new sn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||n;return n=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!n||p===null||p.length===0||r&&!g)r?u(null):c();else{const v=r?0:i,M=v*4;let y=m.clippingState||null;l.value=y,y=u(p,f,M,d);for(let T=0;T!==M;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,p){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=d;M!==x;++M,y+=4)a.copy(h[M]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}class dl extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new kh(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Oe(5,5,5),r=new Ni({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:Qn});r.uniforms.tEquirect.value=e;const a=new se(n,r),o=e.minFilter;return e.minFilter===an&&(e.minFilter=je),new zo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}const yc=256,E0=3,T0=20,ru=256,au=16,A0=3,R0=new C,C0=new Lt;class qr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zo(1,10,null),this._boxMesh=new se(new Oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){const{size:a=256,position:o=R0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(C0));const g=new zo(i,n,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yc,Rh(t))}_fromTexture(t,e){t.mapping===is||t.mapping===Os?this._setSize(t.image.length===0?yc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Mc(t,!1,!1),i=Math.log2(t)-E0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===is||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=P0(),this._integrationMaterial=L0());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/au);for(let a=0;a<=i;a++){const o=qr.lodToRoughness(a,i);if(a>i-A0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(ru*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=I0());const i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}}function Mc(s,t,e){return new dl(s,{minFilter:an,generateMipmaps:t,type:Di,colorSpace:kr,depthBuffer:e})}function Ws(s,t,e){return new Ni({name:s,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:ai,blending:Qn,depthTest:!1,depthWrite:!1})}function P0(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function D0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===ca||d===ha)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new dl(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===ca||d===ha,x=d===is||d===Os;if(p||x){let g=e.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new qr(s)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new qr(s)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===ca?f.mapping=is:d===ha&&(f.mapping=Os),f}function l(f){let d=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function N0(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Ur("WebGLRenderer: "+i+" extension not supported."),n}}}function U0(s,t,e,i){const n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);const x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){const x=p.attributes;for(const g in x)t.update(x[g],s.ARRAY_BUFFER)}function h(p){const x=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const v=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?Dh:Ih,y=new M(Math.ceil(v/3)*6,1),T=y.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,P=0;b<v;b+=3){const R=_[b+0],I=_[b+1],F=_[b+2];T[P++]=R,T[P++]=I,T[P++]=I,T[P++]=F,T[P++]=F,T[P++]=R}}else{m=g.version;for(let _=0,b=0;_<v;_+=3){const P=_+0,R=_+1,I=_+2;T[b++]=P,T[b++]=R,T[b++]=R,T[b++]=I,T[b++]=I,T[b++]=P}}y.version=m;const E=r.get(p);E&&t.remove(E),r.set(p,y)}function f(p){const x=r.get(p);if(x){const g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function d(){for(const p in n){const x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function O0(s,t,e){let i;function n(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){s.drawElements(i,f,r,h*a),e.update(f,i,1)}function c(h,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,h*a,d),e.update(f,i,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function F0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function z0(s,t,e){const i=new WeakMap,n=new Te;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let R=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var d=R;f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let T=o.attributes.position.count*y,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const _=new Float32Array(T*E*4*h),b=new Ch(_,T,E,h);b.type=bi,b.needsUpdate=!0;const P=y*4;for(let I=0;I<h;I++){const F=m[I],U=v[I],L=M[I],z=T*E*4*I;for(let X=0;X<F.count;X++){const k=X*P;p===!0&&(n.fromBufferAttribute(F,X),_[z+k+0]=n.x,_[z+k+1]=n.y,_[z+k+2]=n.z,_[z+k+3]=0),x===!0&&(n.fromBufferAttribute(U,X),_[z+k+4]=n.x,_[z+k+5]=n.y,_[z+k+6]=n.z,_[z+k+7]=0),g===!0&&(n.fromBufferAttribute(L,X),_[z+k+8]=n.x,_[z+k+9]=n.y,_[z+k+10]=n.z,_[z+k+11]=L.itemSize===4?n.w:1)}}f={count:h,texture:b,size:new ot(T,E)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function k0(s,t,e,i,n){let r=new WeakMap;function a(c){const u=n.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const B0={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[Ho]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function G0(s,t,e,i,n,r){const a=new Li(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ce;u.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ge([0,2,0,0,2,0],2));const h=new Cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new se(u,h),d=new iu(-1,1,1,-1,0,1);let p=null,x=null,g=!1,m,v=null,M=[],y=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let _=0;_<M.length;_++){const b=M[_];b.setSize&&b.setSize(T,E)}},this.setEffects=function(T){M=T,y=M.length>0&&M[0].isRenderPass===!0;const E=a.width,_=a.height;M.length>0&&o===null&&(o=new Li(E,_,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new Li(E,_,{type:Di,depthBuffer:!1,stencilBuffer:!1}));const b=n===!0&&M.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new rs(E,_),r===!0&&(c.format=on,c.type=ss)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<M.length;P++){const R=M[P];R.setSize&&R.setSize(E,_),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,E){if(g||T.toneMapping===Wi&&M.length===0)return!1;if(v=E,E!==null){const _=E.width,b=E.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return y===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Wi,!0},this.hasRenderPass=function(){return y},this.end=function(T,E){T.toneMapping=m,g=!0;let _=a,b=o;for(let P=0;P<M.length;P++){const R=M[P];R.enabled!==!1&&(R.render(T,b,_,E),R.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,h.defines={},he.getTransfer(p)===ve&&(h.defines.SRGB_TRANSFER="");const P=B0[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const ou=new ti,lu=new rs(1,1),cu=new Bh(1),hu=new Ch,uu=new Ed,du=new kh,wc=[],Ec=[],Tc=new Float32Array(16),Ac=new Float32Array(9),Rc=new Float32Array(4);function ls(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=wc[n];if(r===void 0&&(r=new Float32Array(n),wc[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function sa(s,t){let e=Ec[t];e===void 0&&(e=new Int32Array(t),Ec[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function V0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function H0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function W0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function X0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function q0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;Rc.set(i),s.uniformMatrix2fv(this.addr,!1,Rc),ke(e,i)}}function Y0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;Ac.set(i),s.uniformMatrix3fv(this.addr,!1,Ac),ke(e,i)}}function $0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;Tc.set(i),s.uniformMatrix4fv(this.addr,!1,Tc),ke(e,i)}}function K0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function J0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function Q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function j0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function tg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function eg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function ig(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function ra(s){return s.version===0&&(s.compareFunction=Eh,s.needsUpdate=!0),s}function ng(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=ra(lu):r=ou,e.setTexture2D(t||r,n)}function sg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||uu,n)}function rg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ra(cu):r=du,e.setTextureCube(t||r,n)}function ag(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||hu,n)}function og(s){switch(s){case 5126:return V0;case 35664:return H0;case 35665:return W0;case 35666:return X0;case 35674:return q0;case 35675:return Y0;case 35676:return $0;case 5124:case 35670:return K0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return Q0;case 5125:return j0;case 36294:return tg;case 36295:return eg;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function lg(s,t){s.uniform1fv(this.addr,t)}function cg(s,t){const e=ls(t,this.size,2);s.uniform2fv(this.addr,e)}function hg(s,t){const e=ls(t,this.size,3);s.uniform3fv(this.addr,e)}function ug(s,t){const e=ls(t,this.size,4);s.uniform4fv(this.addr,e)}function dg(s,t){const e=ls(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function fg(s,t){const e=ls(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function pg(s,t){const e=ls(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function mg(s,t){s.uniform1iv(this.addr,t)}function gg(s,t){s.uniform2iv(this.addr,t)}function xg(s,t){s.uniform3iv(this.addr,t)}function vg(s,t){s.uniform4iv(this.addr,t)}function _g(s,t){s.uniform1uiv(this.addr,t)}function yg(s,t){s.uniform2uiv(this.addr,t)}function Mg(s,t){s.uniform3uiv(this.addr,t)}function Sg(s,t){s.uniform4uiv(this.addr,t)}function bg(s,t,e){const i=this.cache,n=t.length,r=sa(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ra(lu):a=ou;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function wg(s,t,e){const i=this.cache,n=t.length,r=sa(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||uu,r[a])}function Eg(s,t,e){const i=this.cache,n=t.length,r=sa(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ra(cu):a=du;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Tg(s,t,e){const i=this.cache,n=t.length,r=sa(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||hu,r[a])}function Ag(s){switch(s){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return xg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}class Rg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=og(e.type)}}class Cg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ag(e.type)}}class Pg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const ka=/(\w+)(\])?(\[|\.)?/g;function Cc(s,t){s.seq.push(t),s.map[t.id]=t}function Lg(s,t,e){const i=s.name,n=i.length;for(ka.lastIndex=0;;){const r=ka.exec(i),a=ka.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Cc(e,c===void 0?new Rg(o,s,t):new Cg(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new Pg(o),Cc(e,h)),e=h}}}class Or{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Lg(o,l,this)}const n=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function Pc(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Ig=37297;let Dg=0;function Ng(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Lc=new qt;function Ug(s){he._getMatrix(Lc,he.workingColorSpace,s);const t=`mat3( ${Lc.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case Br:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ic(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ng(s.getShaderSource(t),o)}else return r}function Og(s,t){const e=Ug(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Fg={[hh]:"Linear",[uh]:"Reinhard",[dh]:"Cineon",[Ho]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[fh]:"Custom"};function zg(s,t){const e=Fg[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wr=new C;function kg(){he.getLuminanceCoefficients(wr);const s=wr.x.toFixed(4),t=wr.y.toFixed(4),e=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Gg(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vg(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Rs(s){return s!==""}function Dc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ko(s){return s.replace(Hg,Wg)}function Wg(s,t){const e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ko(e)}const Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(s){return s.replace(Xg,qg)}function qg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Oc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const Yg={[Cs]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function $g(s){return Yg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kg={[Os]:"ENVMAP_MODE_REFRACTION"};function Zg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Kg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Jg={[ch]:"ENVMAP_BLENDING_MULTIPLY",[Hu]:"ENVMAP_BLENDING_MIX",[Wu]:"ENVMAP_BLENDING_ADD"};function Qg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Jg[s.combine]||"ENVMAP_BLENDING_NONE"}function jg(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=$g(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Zg(e),h=Qg(e),f=Bg(e),d=Gg(r),p=n.createProgram();let x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rs).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rs).join(`
`),g.length>0&&(g+=`
`)):(x=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),g=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Wi?zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=ko(a),a=Dc(a,e),a=Nc(a,e),o=ko(o),o=Dc(o,e),o=Nc(o,e),a=Uc(a),o=Uc(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=m+x+a,M=m+g+o,y=Pc(n,n.VERTEX_SHADER,v),T=Pc(n,n.FRAGMENT_SHADER,M);n.attachShader(p,y),n.attachShader(p,T),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function E(R){if(s.debug.checkShaderErrors){const I=n.getProgramInfoLog(p)||"",F=n.getShaderInfoLog(y)||"",U=n.getShaderInfoLog(T)||"",L=I.trim(),z=F.trim(),X=U.trim();let k=!0,it=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,y,T);else{const W=Ic(n,y,"vertex"),J=Ic(n,T,"fragment");fe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+W+`
`+J)}else L!==""?Ht("WebGLProgram: Program Info Log:",L):(z===""||X==="")&&(it=!1);it&&(R.diagnostics={runnable:k,programLog:L,vertexShader:{log:z,prefix:x},fragmentShader:{log:X,prefix:g}})}n.deleteShader(y),n.deleteShader(T),_=new Or(n,p),b=Vg(n,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(p,Ig)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}let tx=0;class ex{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ix(t),e.set(t,i)),i}}class ix{constructor(t){this.id=tx++,this.code=t,this.usedTimes=0}}function nx(s){return s===bn||s===Fr||s===zr}function sx(s,t,e,i,n,r){const a=new Ph,o=new ex,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,P,R,I,F){const U=R.fog,L=I.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||z,X),it=f[_.type];let W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,et=J!==void 0?J.length:0;let Tt=0;L.morphAttributes.position!==void 0&&(Tt=1),L.morphAttributes.normal!==void 0&&(Tt=2),L.morphAttributes.color!==void 0&&(Tt=3);let Gt,Y,yt,At;if(it){const St=Ri[it];Gt=St.vertexShader,Y=St.fragmentShader}else{Gt=_.vertexShader,Y=_.fragmentShader;const St=o.getVertexShaderStage(_),xe=o.getFragmentShaderStage(_);o.update(_,St,xe),yt=St.id,At=xe.id}const zt=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),kt=I.isInstancedMesh===!0,Se=I.isBatchedMesh===!0,Vt=!!_.map,te=!!_.matcap,re=!!k,j=re&&k.isPMREMTexture===!0,dt=!!_.aoMap,lt=!!_.lightMap,Et=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,Kt=!!_.displacementMap,Nt=!!_.emissiveMap,ae=!!_.metalnessMap,oe=!!_.roughnessMap,pe=_.anisotropy>0,O=_.clearcoat>0,Le=_.diffuseRoughness>0,ie=_.dispersion>0,_e=_.retroreflectivity>0,gt=_.iridescence>0,Re=_.sheen>0,Bt=_.transmission>0,Wt=pe&&!!_.anisotropyMap,A=O&&!!_.clearcoatMap,S=O&&!!_.clearcoatNormalMap,G=O&&!!_.clearcoatRoughnessMap,st=Le&&!!_.diffuseRoughnessMap,Q=gt&&!!_.iridescenceMap,ct=gt&&!!_.iridescenceThicknessMap,xt=Re&&!!_.sheenColorMap,$=Re&&!!_.sheenRoughnessMap,K=!!_.specularMap,ft=!!_.specularColorMap,D=!!_.specularIntensityMap,Z=Bt&&!!_.transmissionMap,q=Bt&&!!_.thicknessMap,pt=!!_.gradientMap,at=!!_.alphaMap,ht=_.alphaTest>0,Ut=!!_.alphaHash,Jt=!!_.extensions;let rt=Wi;_.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(rt=s.toneMapping);const Ft=j?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Zt={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:Gt,fragmentShader:Y,defines:_.defines,customVertexShaderID:yt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Se,batchingColor:Se&&I._colorsTexture!==null,instancing:kt,instancingColor:kt&&I.instanceColor!==null,instancingMorph:kt&&I.morphTexture!==null,outputColorSpace:zt===null?s.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Vt,matcap:te,envMap:re,envMapMode:re&&k.mapping,envMapPMREM:j,envMapMaxLod:j?Ft.length-1:null,envMapSize:j?Ft[0].width:null,aoMap:dt,lightMap:lt,bumpMap:Et,normalMap:_t,displacementMap:Kt,emissiveMap:Nt,normalMapObjectSpace:_t&&_.normalMapType===Yu,normalMapTangentSpace:_t&&_.normalMapType===Do,packedNormalMap:_t&&_.normalMapType===Do&&nx(_.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:pe,anisotropyMap:Wt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:Le,diffuseRoughnessMap:st,dispersion:ie,retroreflection:_e,iridescence:gt,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:Re,sheenColorMap:xt,sheenRoughnessMap:$,specularMap:K,specularColorMap:ft,specularIntensityMap:D,transmission:Bt,transmissionMap:Z,thicknessMap:q,gradientMap:pt,opaque:_.transparent===!1&&_.blending===jn&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:ht,alphaHash:Ut,combine:_.combine,mapUv:Vt&&d(_.map.channel),aoMapUv:dt&&d(_.aoMap.channel),lightMapUv:lt&&d(_.lightMap.channel),bumpMapUv:Et&&d(_.bumpMap.channel),normalMapUv:_t&&d(_.normalMap.channel),displacementMapUv:Kt&&d(_.displacementMap.channel),emissiveMapUv:Nt&&d(_.emissiveMap.channel),metalnessMapUv:ae&&d(_.metalnessMap.channel),roughnessMapUv:oe&&d(_.roughnessMap.channel),anisotropyMapUv:Wt&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:K&&d(_.specularMap.channel),specularColorMapUv:ft&&d(_.specularColorMap.channel),specularIntensityMapUv:D&&d(_.specularIntensityMap.channel),transmissionMapUv:Z&&d(_.transmissionMap.channel),thicknessMapUv:q&&d(_.thicknessMap.channel),alphaMapUv:at&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_t||pe),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Vt||at),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Mt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Tt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Vt&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ri,flipSided:_.side===ai,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&_.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(s.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const b=f[_.type];let P;if(b){const R=Ri[b];P=Tf.clone(R.uniforms)}else P=_.uniforms;return P}function M(_,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new jg(s,b,_,n),c.push(P),u.set(b,P)),P}function y(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:E}}function rx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function ax(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Fc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zc(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,g,m){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},s[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);const M=o(f,d,p,x,g,m);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function c(f,d,p,x,g,m){const v=o(f,d,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function u(f,d){e.length>1&&e.sort(f||ax),i.length>1&&i.sort(d||Fc),n.length>1&&n.sort(d||Fc)}function h(){for(let f=t,d=s.length;f<d;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:h,sort:u}}function ox(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new zc,s.set(i,[a])):n>=r.length?(a=new zc,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function lx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Lt};break;case"SpotLight":e={position:new C,direction:new C,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function cx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let hx=0;function ux(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function dx(s){const t=new lx,e=cx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);const n=new C,r=new ue,a=new ue;function o(c){let u=0,h=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,M=0,y=0,T=0,E=0,_=0,b=0,P=0,R=0;c.sort(ux);for(let F=0,U=c.length;F<U;F++){const L=c[F],z=L.color,X=L.intensity,k=L.distance;let it=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===bn?it=L.shadow.map.texture:it=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*X,h+=z.g*X,f+=z.b*X;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],X);R++}else if(L.isSunLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,et=e.get(L);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[p]=et,i.sunShadowMap[p]=it;const Tt=J.getViewportCount();for(let Gt=0;Gt<Tt;Gt++)i.sunShadowMatrix[x+Gt]=J.getMatrix(Gt),i.sunShadowCascade[x+Gt]=J._cascadeData[Gt];x+=Tt,p++}i.sun[d]=W,d++}else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,et=e.get(L);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,i.directionalShadow[g]=et,i.directionalShadowMap[g]=it,i.directionalShadowMatrix[g]=L.shadow.matrix,T++}i.directional[g]=W,g++}else if(L.isSpotLight){const W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(z).multiplyScalar(X),W.distance=k,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[v]=W;const J=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,J.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[v]=J.matrix,L.castShadow){const et=e.get(L);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,i.spotShadow[v]=et,i.spotShadowMap[v]=it,_++}v++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(z).multiplyScalar(X),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=W,M++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const J=L.shadow,et=e.get(L);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,et.shadowCameraNear=J.camera.near,et.shadowCameraFar=J.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=it,i.pointShadowMatrix[m]=L.shadow.matrix,E++}i.point[m]=W,m++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(X),W.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[y]=W,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const I=i.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==b||I.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=M,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,I.sunLength=d,I.directionalLength=g,I.pointLength=m,I.spotLength=v,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=b,I.numLightProbes=R,i.version=hx++)}function l(c,u){let h=0,f=0,d=0,p=0,x=0,g=0;const m=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){const y=c[v];if(y.isSunLight){const T=i.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),h++}else if(y.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),f++}else if(y.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function kc(s){const t=new dx(s),e=[],i=[],n=[];function r(h){u.camera=h,e.length=0,i.length=0,n.length=0}function a(h){h.isLightProbeGrid?n.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),n.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}const u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fx(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new kc(s),t.set(n,[o])):r>=a.length?(o=new kc(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const px=`void main() {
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
}`,gx=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],xx=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Bc=new ue,ys=new C,Ba=new C;function vx(s,t,e){let i=new Bs;const n=new ot,r=new ot,a=new Te,o=new Pf,l=new Lf,c={},u=e.maxTextureSize,h={[Sn]:ai,[ai]:Sn,[ri]:ri},f=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:px,fragmentShader:mx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ce;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new se(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let m=this.type;this.render=function(E,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Ya&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);const P=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Qn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=m!==this.type;U&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=E.length;L<z;L++){const X=E[L],k=X.shadow;if(k===void 0){Ht("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);const it=k.getFrameExtents();n.multiply(it),r.copy(k.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/it.x),n.x=r.x*it.x,k.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/it.y),n.y=r.y*it.y,k.mapSize.y=r.y));const W=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ts){if(X.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Li(n.x,n.y,{format:bn,type:Di,minFilter:je,magFilter:je,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new rs(n.x,n.y,bi),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=ln,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e}else X.isPointLight?(k.map=new dl(n.x),k.map.depthTexture=new Bh(n.x,Ii)):(k.map=new Li(n.x,n.y),k.map.depthTexture=new rs(n.x,n.y,Ii)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=ln,this.type===Cs?(k.map.depthTexture.compareFunction=W?wh:bh,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);const J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,b);const et=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let Tt=0;Tt<J;Tt++){const Gt=k.getCamera(Tt);if(X.isPointLight){const Y=k.camera,yt=k.matrix,At=X.distance||Y.far;At!==Y.far&&(Y.far=At,Y.updateProjectionMatrix()),ys.setFromMatrixPosition(X.matrixWorld),Y.position.copy(ys),Ba.copy(Y.position),Ba.add(gx[Tt]),Y.up.copy(xx[Tt]),Y.lookAt(Ba),Y.updateMatrixWorld(),yt.makeTranslation(-ys.x,-ys.y,-ys.z),Bc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Bc,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,Tt),s.clear();else{Tt===0&&(s.setRenderTarget(k.map),s.clear());const Y=k.getViewport(Tt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}i=k.getFrustum(Tt),y(_,b,Gt,X,et,this.type)}k.isPointLightShadow!==!0&&this.type===Ts&&v(k,b),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(P,R,I)};function v(E,_){const b=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Li(n.x,n.y,{format:bn,type:Di}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,b,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,b,d,x,null)}function M(E,_,b,P){let R=null;const I=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)R=I;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const F=R.uuid,U=_.uuid;let L=c[F];L===void 0&&(L={},c[F]=L);let z=L[U];z===void 0&&(z=R.clone(),L[U]=z,_.addEventListener("dispose",T)),R=z}if(R.visible=_.visible,R.wireframe=_.wireframe,P===Ts?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=s.properties.get(R);F.light=b}return R}function y(E,_,b,P,R,I){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Ts)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);const L=t.update(E),z=E.material;if(Array.isArray(z)){const X=L.groups;for(let k=0,it=X.length;k<it;k++){const W=X[k],J=z[W.materialIndex];if(J&&J.visible){const et=M(E,J,P,I);E.onBeforeShadow(s,E,_,b,L,et,W),s.renderBufferDirect(b,null,L,et,E,W),E.onAfterShadow(s,E,_,b,L,et,W)}}}else if(z.visible){const X=M(E,z,P,I);E.onBeforeShadow(s,E,_,b,L,X,null),s.renderBufferDirect(b,null,L,X,E,null),E.onAfterShadow(s,E,_,b,L,X,null)}}const U=E.children;for(let L=0,z=U.length;L<z;L++)y(U[L],_,b,P,R,I)}function T(E){E.target.removeEventListener("dispose",T);for(const b in c){const P=c[b],R=E.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function _x(s,t){function e(){let D=!1;const Z=new Te;let q=null;const pt=new Te(0,0,0,0);return{setMask:function(at){q!==at&&!D&&(s.colorMask(at,at,at,at),q=at)},setLocked:function(at){D=at},setClear:function(at,ht,Ut,Jt,rt){rt===!0&&(at*=Jt,ht*=Jt,Ut*=Jt),Z.set(at,ht,Ut,Jt),pt.equals(Z)===!1&&(s.clearColor(at,ht,Ut,Jt),pt.copy(Z))},reset:function(){D=!1,q=null,pt.set(-1,0,0,0)}}}function i(){let D=!1,Z=!1,q=null,pt=null,at=null;return{setReversed:function(ht){if(Z!==ht){const Ut=t.get("EXT_clip_control");ht?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Z=ht;const Jt=at;at=null,this.setClear(Jt)}},getReversed:function(){return Z},setTest:function(ht){ht?Mt(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(ht){q!==ht&&!D&&(s.depthMask(ht),q=ht)},setFunc:function(ht){if(Z&&(ht=nd[ht]),pt!==ht){switch(ht){case $a:s.depthFunc(s.NEVER);break;case Ka:s.depthFunc(s.ALWAYS);break;case Za:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case Ja:s.depthFunc(s.EQUAL);break;case Qa:s.depthFunc(s.GEQUAL);break;case ja:s.depthFunc(s.GREATER);break;case to:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=ht}},setLocked:function(ht){D=ht},setClear:function(ht){at!==ht&&(at=ht,Z&&(ht=1-ht),s.clearDepth(ht))},reset:function(){D=!1,q=null,pt=null,at=null,Z=!1}}}function n(){let D=!1,Z=null,q=null,pt=null,at=null,ht=null,Ut=null,Jt=null,rt=null;return{setTest:function(Ft){D||(Ft?Mt(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Ft){Z!==Ft&&!D&&(s.stencilMask(Ft),Z=Ft)},setFunc:function(Ft,Zt,St){(q!==Ft||pt!==Zt||at!==St)&&(s.stencilFunc(Ft,Zt,St),q=Ft,pt=Zt,at=St)},setOp:function(Ft,Zt,St){(ht!==Ft||Ut!==Zt||Jt!==St)&&(s.stencilOp(Ft,Zt,St),ht=Ft,Ut=Zt,Jt=St)},setLocked:function(Ft){D=Ft},setClear:function(Ft){rt!==Ft&&(s.clearStencil(Ft),rt=Ft)},reset:function(){D=!1,Z=null,q=null,pt=null,at=null,ht=null,Ut=null,Jt=null,rt=null}}}const r=new e,a=new i,o=new n;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,y=null,T=null,E=null,_=null,b=new Lt(0,0,0),P=0,R=!1,I=null,F=null,U=null,L=null,z=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,it=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=it>=2);let J=null,et={};const Tt=s.getParameter(s.SCISSOR_BOX),Gt=s.getParameter(s.VIEWPORT),Y=new Te().fromArray(Tt),yt=new Te().fromArray(Gt);function At(D,Z,q,pt){const at=new Uint8Array(4),ht=s.createTexture();s.bindTexture(D,ht),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<q;Ut++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(Z+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return ht}const zt={};zt[s.TEXTURE_2D]=At(s.TEXTURE_2D,s.TEXTURE_2D,1),zt[s.TEXTURE_CUBE_MAP]=At(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[s.TEXTURE_2D_ARRAY]=At(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),zt[s.TEXTURE_3D]=At(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(s.DEPTH_TEST),a.setFunc(Us),Et(!1),_t(Rl),Mt(s.CULL_FACE),dt(Qn);function Mt(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function kt(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function Se(D,Z){return f[D]!==Z?(s.bindFramebuffer(D,Z),f[D]=Z,D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Z),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Z),!0):!1}function Vt(D,Z){let q=p,pt=!1;if(D){q=d.get(Z),q===void 0&&(q=[],d.set(Z,q));const at=D.textures;if(q.length!==at.length||q[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Ut=at.length;ht<Ut;ht++)q[ht]=s.COLOR_ATTACHMENT0+ht;q.length=at.length,pt=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,pt=!0);pt&&s.drawBuffers(q)}function te(D){return x!==D?(s.useProgram(D),x=D,!0):!1}const re={[Kn]:s.FUNC_ADD,[Tu]:s.FUNC_SUBTRACT,[Au]:s.FUNC_REVERSE_SUBTRACT};re[Ru]=s.MIN,re[Cu]=s.MAX;const j={[Pu]:s.ZERO,[Lu]:s.ONE,[Iu]:s.SRC_COLOR,[oh]:s.SRC_ALPHA,[zu]:s.SRC_ALPHA_SATURATE,[Ou]:s.DST_COLOR,[Nu]:s.DST_ALPHA,[Du]:s.ONE_MINUS_SRC_COLOR,[lh]:s.ONE_MINUS_SRC_ALPHA,[Fu]:s.ONE_MINUS_DST_COLOR,[Uu]:s.ONE_MINUS_DST_ALPHA,[ku]:s.CONSTANT_COLOR,[Bu]:s.ONE_MINUS_CONSTANT_COLOR,[Gu]:s.CONSTANT_ALPHA,[Vu]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(D,Z,q,pt,at,ht,Ut,Jt,rt,Ft){if(D===Qn){g===!0&&(kt(s.BLEND),g=!1);return}if(g===!1&&(Mt(s.BLEND),g=!0),D!==Eu){if(D!==m||Ft!==R){if((v!==Kn||T!==Kn)&&(s.blendEquation(s.FUNC_ADD),v=Kn,T=Kn),Ft)switch(D){case jn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ts:s.blendFunc(s.ONE,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:fe("WebGLState: Invalid blending: ",D);break}else switch(D){case jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Cl:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",D);break}M=null,y=null,E=null,_=null,b.set(0,0,0),P=0,m=D,R=Ft}return}at=at||Z,ht=ht||q,Ut=Ut||pt,(Z!==v||at!==T)&&(s.blendEquationSeparate(re[Z],re[at]),v=Z,T=at),(q!==M||pt!==y||ht!==E||Ut!==_)&&(s.blendFuncSeparate(j[q],j[pt],j[ht],j[Ut]),M=q,y=pt,E=ht,_=Ut),(Jt.equals(b)===!1||rt!==P)&&(s.blendColor(Jt.r,Jt.g,Jt.b,rt),b.copy(Jt),P=rt),m=D,R=!1}function lt(D,Z){D.side===ri?kt(s.CULL_FACE):Mt(s.CULL_FACE);let q=D.side===ai;Z&&(q=!q),Et(q),D.blending===jn&&D.transparent===!1?dt(Qn):dt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const pt=D.stencilWrite;o.setTest(pt),pt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Nt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Mt(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Et(D){I!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),I=D)}function _t(D){D!==bu?(Mt(s.CULL_FACE),D!==F&&(D===Rl?s.cullFace(s.BACK):D===wu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),F=D}function Kt(D){D!==U&&(k&&s.lineWidth(D),U=D)}function Nt(D,Z,q){D?(Mt(s.POLYGON_OFFSET_FILL),(L!==Z||z!==q)&&(L=Z,z=q,a.getReversed()&&(Z=-Z,q=-q),s.polygonOffset(Z,q))):kt(s.POLYGON_OFFSET_FILL)}function ae(D){D?Mt(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function oe(D){D===void 0&&(D=s.TEXTURE0+X-1),J!==D&&(s.activeTexture(D),J=D)}function pe(D,Z,q){q===void 0&&(J===null?q=s.TEXTURE0+X-1:q=J);let pt=et[q];pt===void 0&&(pt={type:void 0,texture:void 0},et[q]=pt),(pt.type!==D||pt.texture!==Z)&&(J!==q&&(s.activeTexture(q),J=q),s.bindTexture(D,Z||zt[D]),pt.type=D,pt.texture=Z)}function O(){const D=et[J];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Le(){try{s.compressedTexImage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function ie(){try{s.compressedTexImage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function _e(){try{s.texSubImage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function gt(){try{s.texSubImage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function Re(){try{s.compressedTexSubImage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function Wt(){try{s.texStorage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function A(){try{s.texStorage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function S(){try{s.texImage2D(...arguments)}catch(D){fe("WebGLState:",D)}}function G(){try{s.texImage3D(...arguments)}catch(D){fe("WebGLState:",D)}}function st(D){return h[D]!==void 0?h[D]:s.getParameter(D)}function Q(D,Z){h[D]!==Z&&(s.pixelStorei(D,Z),h[D]=Z)}function ct(D){Y.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function xt(D){yt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),yt.copy(D))}function $(D,Z){let q=c.get(Z);q===void 0&&(q=new WeakMap,c.set(Z,q));let pt=q.get(D);pt===void 0&&(pt=s.getUniformBlockIndex(Z,D.name),s.uniformBlockBinding(Z,pt,pt),q.set(D,pt))}function K(D,Z,q){const at=c.get(Z).get(D);l[at]!==q&&(s.bindBufferBase(s.UNIFORM_BUFFER,at,q),l[at]=q)}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,et={},f={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,y=null,T=null,E=null,_=null,b=new Lt(0,0,0),P=0,R=!1,I=null,F=null,U=null,L=null,z=null,Y.set(0,0,s.canvas.width,s.canvas.height),yt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:kt,bindFramebuffer:Se,drawBuffers:Vt,useProgram:te,setBlending:dt,setMaterial:lt,setFlipSided:Et,setCullFace:_t,setLineWidth:Kt,setPolygonOffset:Nt,setScissorTest:ae,activeTexture:oe,bindTexture:pe,unbindTexture:O,compressedTexImage2D:Le,compressedTexImage3D:ie,texImage2D:S,texImage3D:G,pixelStorei:Q,getParameter:st,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:Wt,texStorage3D:A,texSubImage2D:_e,texSubImage3D:gt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Bt,scissor:ct,viewport:xt,reset:ft}}function yx(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,h=new Set;let f;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return g?new OffscreenCanvas(A,S):Gr("canvas")}function v(A,S,G){let st=1;const Q=Wt(A);if((Q.width>G||Q.height>G)&&(st=G/Math.max(Q.width,Q.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ct=Math.floor(st*Q.width),xt=Math.floor(st*Q.height);f===void 0&&(f=m(ct,xt));const $=S?m(ct,xt):f;return $.width=ct,$.height=xt,$.getContext("2d").drawImage(A,0,0,ct,xt),Ht("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+xt+")."),$}else return"data"in A&&Ht("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function M(A){return A.generateMipmaps}function y(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(A,S,G,st,Q,ct=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xt;st&&(xt=t.get("EXT_texture_norm16"),xt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8),G===s.UNSIGNED_SHORT&&xt&&($=xt.R16_EXT),G===s.SHORT&&xt&&($=xt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),S===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8),G===s.UNSIGNED_SHORT&&xt&&($=xt.RG16_EXT),G===s.SHORT&&xt&&($=xt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),S===s.RGB&&(G===s.UNSIGNED_SHORT&&xt&&($=xt.RGB16_EXT),G===s.SHORT&&xt&&($=xt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),S===s.RGBA){const K=ct?Br:he.getTransfer(Q);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=K===ve?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&xt&&($=xt.RGBA16_EXT),G===s.SHORT&&xt&&($=xt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(A,S){let G;return A?S===null||S===Ii||S===ss?G=s.DEPTH24_STENCIL8:S===bi?G=s.DEPTH32F_STENCIL8:S===Fs&&(G=s.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ii||S===ss?G=s.DEPTH_COMPONENT24:S===bi?G=s.DEPTH_COMPONENT32F:S===Fs&&(G=s.DEPTH_COMPONENT16),G}function b(A,S){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==$e&&A.minFilter!==je?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function P(A){const S=new WeakRef(A);i.get(A).__ref=S,p.add(S),x.register(A,S,S)}function R(A){const S=i.get(A).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function I(A){U(A.target)}function F(A){L(A.target)}function U(A){A.removeEventListener("dispose",I),R(A),X(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function L(A){A.removeEventListener("dispose",F),R(A),it(A)}function z(){for(const A of p){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):U(S))}p.clear(),h.clear()}function X(A){const S=i.get(A);if(S.__webglInit===void 0)return;const G=A.source,st=d.get(G);if(st){const Q=st[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(A),Object.keys(st).length===0&&d.delete(G)}i.remove(A)}function k(A){const S=i.get(A);s.deleteTexture(S.__webglTexture);const G=A.source,st=d.get(G);delete st[S.__cacheKey],a.memory.textures--}function it(A){const S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const G=A.depthTexture;if(G&&G.renderTarget===A&&U(G),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ct=0;ct<S.__webglFramebuffer[Q].length;ct++)s.deleteFramebuffer(S.__webglFramebuffer[Q][ct]);else s.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)s.deleteFramebuffer(S.__webglFramebuffer[Q]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const st=A.textures;for(let Q=0,ct=st.length;Q<ct;Q++){const xt=i.get(st[Q]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(st[Q])}i.remove(A)}let W=0;function J(){W=0}function et(){return W}function Tt(A){W=A}function Gt(){const A=W;return A>=n.maxTextures&&Ht("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function Y(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function yt(A,S){const G=i.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){const st=A.image;if(st===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(G,A,S);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+S)}function At(A,S){const G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){lt(G,A,S);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+S)}function zt(A,S){const G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){lt(G,A,S);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+S)}function Mt(A,S){const G=i.get(A);if(A.version>0&&G.__version!==A.version){Et(G,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+S)}const kt={[ns]:s.REPEAT,[Ci]:s.CLAMP_TO_EDGE,[eo]:s.MIRRORED_REPEAT},Se={[$e]:s.NEAREST,[Xu]:s.NEAREST_MIPMAP_NEAREST,[Ys]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[ua]:s.LINEAR_MIPMAP_NEAREST,[an]:s.LINEAR_MIPMAP_LINEAR},Vt={[Ku]:s.NEVER,[Eh]:s.ALWAYS,[Zu]:s.LESS,[bh]:s.LEQUAL,[Ju]:s.EQUAL,[wh]:s.GEQUAL,[Qu]:s.GREATER,[ju]:s.NOTEQUAL};function te(A,S){if(S.type===bi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===je||S.magFilter===ua||S.magFilter===Ys||S.magFilter===an||S.minFilter===je||S.minFilter===ua||S.minFilter===Ys||S.minFilter===an)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,kt[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,kt[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,kt[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Se[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Se[S.minFilter]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Vt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$e||S.minFilter!==Ys&&S.minFilter!==an||S.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function re(A,S){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",I),P(S));const st=S.source;let Q=d.get(st);Q===void 0&&(Q={},d.set(st,Q));const ct=Y(S);if(ct!==A.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[ct].usedTimes++;const xt=Q[A.__cacheKey];xt!==void 0&&(Q[A.__cacheKey].usedTimes--,xt.usedTimes===0&&k(S)),A.__cacheKey=ct,A.__webglTexture=Q[ct].texture}return G}function j(A,S,G){return Math.floor(Math.floor(A/G)/S)}function dt(A,S,G,st){const ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,G,st,S.data);else{ct.sort((D,Z)=>D.start-Z.start);let xt=0;for(let D=1;D<ct.length;D++){const Z=ct[xt],q=ct[D],pt=Z.start+Z.count,at=j(q.start,S.width,4),ht=j(Z.start,S.width,4);q.start<=pt+1&&at===ht&&j(q.start+q.count-1,S.width,4)===at?Z.count=Math.max(Z.count,q.start+q.count-Z.start):(++xt,ct[xt]=q)}ct.length=xt+1;const $=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let D=0,Z=ct.length;D<Z;D++){const q=ct[D],pt=Math.floor(q.start/4),at=Math.ceil(q.count/4),ht=pt%S.width,Ut=Math.floor(pt/S.width),Jt=at,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(s.TEXTURE_2D,0,ht,Ut,Jt,rt,G,st,S.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function lt(A,S,G){let st=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=s.TEXTURE_3D);const Q=re(A,S),ct=S.source;e.bindTexture(st,A.__webglTexture,s.TEXTURE0+G);const xt=i.get(ct);if(ct.version!==xt.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const rt=he.getPrimaries(he.workingColorSpace),Ft=S.colorSpace===rn?null:he.getPrimaries(S.colorSpace),Zt=S.colorSpace===rn||rt===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let K=v(S.image,!1,n.maxTextureSize);K=Bt(S,K);const ft=r.convert(S.format,S.colorSpace),D=r.convert(S.type);let Z=E(S.internalFormat,ft,D,S.normalized,S.colorSpace,S.isVideoTexture);te(st,S);let q;const pt=S.mipmaps,at=S.isVideoTexture!==!0,ht=xt.__version===void 0||Q===!0,Ut=ct.dataReady,Jt=b(S,K);if(S.isDepthTexture)Z=_(S.format===on,S.type),ht&&(at?e.texStorage2D(s.TEXTURE_2D,1,Z,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,Z,K.width,K.height,0,ft,D,null));else if(S.isDataTexture)if(pt.length>0){at&&ht&&e.texStorage2D(s.TEXTURE_2D,Jt,Z,pt[0].width,pt[0].height);for(let rt=0,Ft=pt.length;rt<Ft;rt++)q=pt[rt],at?Ut&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,q.width,q.height,ft,D,q.data):e.texImage2D(s.TEXTURE_2D,rt,Z,q.width,q.height,0,ft,D,q.data);S.generateMipmaps=!1}else at?(ht&&e.texStorage2D(s.TEXTURE_2D,Jt,Z,K.width,K.height),Ut&&dt(S,K,ft,D)):e.texImage2D(s.TEXTURE_2D,0,Z,K.width,K.height,0,ft,D,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){at&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,Z,pt[0].width,pt[0].height,K.depth);for(let rt=0,Ft=pt.length;rt<Ft;rt++)if(q=pt[rt],S.format!==Pi)if(ft!==null)if(at){if(Ut)if(S.layerUpdates.size>0){const Zt=_c(q.width,q.height,S.format,S.type);for(const St of S.layerUpdates){const xe=q.data.subarray(St*Zt/q.data.BYTES_PER_ELEMENT,(St+1)*Zt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,St,q.width,q.height,1,ft,xe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,q.width,q.height,K.depth,ft,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,Z,q.width,q.height,K.depth,0,q.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,q.width,q.height,K.depth,ft,D,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,Z,q.width,q.height,K.depth,0,ft,D,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{at&&ht&&e.texStorage2D(s.TEXTURE_2D,Jt,Z,pt[0].width,pt[0].height);for(let rt=0,Ft=pt.length;rt<Ft;rt++)q=pt[rt],S.format!==Pi?ft!==null?at?Ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,q.width,q.height,ft,q.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,Z,q.width,q.height,0,q.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Ut&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,q.width,q.height,ft,D,q.data):e.texImage2D(s.TEXTURE_2D,rt,Z,q.width,q.height,0,ft,D,q.data)}else if(S.isDataArrayTexture)if(at){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,Z,K.width,K.height,K.depth),Ut)if(S.layerUpdates.size>0){const rt=_c(K.width,K.height,S.format,S.type);for(const Ft of S.layerUpdates){const Zt=K.data.subarray(Ft*rt/K.data.BYTES_PER_ELEMENT,(Ft+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ft,K.width,K.height,1,ft,D,Zt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,D,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Z,K.width,K.height,K.depth,0,ft,D,K.data);else if(S.isData3DTexture)at?(ht&&e.texStorage3D(s.TEXTURE_3D,Jt,Z,K.width,K.height,K.depth),Ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,D,K.data)):e.texImage3D(s.TEXTURE_3D,0,Z,K.width,K.height,K.depth,0,ft,D,K.data);else if(S.isFramebufferTexture){if(ht)if(at)e.texStorage2D(s.TEXTURE_2D,Jt,Z,K.width,K.height);else{let rt=K.width,Ft=K.height;for(let Zt=0;Zt<Jt;Zt++)e.texImage2D(s.TEXTURE_2D,Zt,Z,rt,Ft,0,ft,D,null),rt>>=1,Ft>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){const rt=s.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),K.parentNode!==rt){rt.appendChild(K),h.add(S),rt.onpaint=Ft=>{const Zt=Ft.changedElements;for(const St of h)Zt.includes(St.image)&&(St.needsUpdate=!0)},rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{const Zt=s.RGBA,St=s.RGBA,xe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Zt,St,xe,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(at&&ht){const rt=Wt(pt[0]);e.texStorage2D(s.TEXTURE_2D,Jt,Z,rt.width,rt.height)}for(let rt=0,Ft=pt.length;rt<Ft;rt++)q=pt[rt],at?Ut&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,ft,D,q):e.texImage2D(s.TEXTURE_2D,rt,Z,ft,D,q);S.generateMipmaps=!1}else if(at){if(ht){const rt=Wt(K);e.texStorage2D(s.TEXTURE_2D,Jt,Z,rt.width,rt.height)}Ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,D,K)}else e.texImage2D(s.TEXTURE_2D,0,Z,ft,D,K);M(S)&&S.mipmapsAutoUpdate===!0&&y(st),xt.__version=ct.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Et(A,S,G){if(S.image.length!==6)return;const st=re(A,S),Q=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+G);const ct=i.get(Q);if(Q.version!==ct.__version||st===!0){e.activeTexture(s.TEXTURE0+G);const xt=he.getPrimaries(he.workingColorSpace),$=S.colorSpace===rn?null:he.getPrimaries(S.colorSpace),K=S.colorSpace===rn||xt===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ft=S.isCompressedTexture||S.image[0].isCompressedTexture,D=S.image[0]&&S.image[0].isDataTexture,Z=[];for(let St=0;St<6;St++)!ft&&!D?Z[St]=v(S.image[St],!0,n.maxCubemapSize):Z[St]=D?S.image[St].image:S.image[St],Z[St]=Bt(S,Z[St]);const q=Z[0],pt=r.convert(S.format,S.colorSpace),at=r.convert(S.type);let ht=E(S.internalFormat,pt,at,S.normalized,S.colorSpace);const Ut=S.isVideoTexture!==!0,Jt=ct.__version===void 0||st===!0,rt=Q.dataReady;let Ft=b(S,q);te(s.TEXTURE_CUBE_MAP,S);let Zt;if(S.isDepthTexture){if(ht=_(S.format===on,S.type),Jt)if(Ut)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,q.width,q.height,0,pt,at,null)}else if(ft){Ut&&Jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,ht,q.width,q.height);for(let St=0;St<6;St++){Zt=Z[St].mipmaps;for(let xe=0;xe<Zt.length;xe++){const Be=Zt[xe];S.format!==Pi?pt!==null?Ut?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,Be.width,Be.height,pt,Be.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,ht,Be.width,Be.height,0,Be.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,Be.width,Be.height,pt,at,Be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,ht,Be.width,Be.height,0,pt,at,Be.data)}}}else{if(Zt=S.mipmaps,Ut&&Jt){Zt.length>0&&Ft++;const St=Wt(Z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,ht,St.width,St.height)}for(let St=0;St<6;St++)if(D){Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Z[St].width,Z[St].height,pt,at,Z[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,Z[St].width,Z[St].height,0,pt,at,Z[St].data);for(let xe=0;xe<Zt.length;xe++){const Ki=Zt[xe].image[St].image;Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,Ki.width,Ki.height,pt,at,Ki.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,ht,Ki.width,Ki.height,0,pt,at,Ki.data)}}else{Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,pt,at,Z[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ht,pt,at,Z[St]);for(let xe=0;xe<Zt.length;xe++){const Be=Zt[xe];Ut?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,pt,at,Be.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,ht,pt,at,Be.image[St])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ct.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function _t(A,S,G,st,Q,ct){const xt=r.convert(G.format,G.colorSpace),$=r.convert(G.type),K=E(G.internalFormat,xt,$,G.normalized,G.colorSpace),ft=i.get(S),D=i.get(G);if(D.__renderTarget=S,!ft.__hasExternalTextures){const Z=Math.max(1,S.width>>ct),q=Math.max(1,S.height>>ct);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,K,Z,q,S.depth,0,xt,$,null):e.texImage2D(Q,ct,K,Z,q,0,xt,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),gt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Q,D.__webglTexture,0,_e(S)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,Q,D.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Kt(A,S,G){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){const st=S.depthTexture,Q=st&&st.isDepthTexture?st.type:null,ct=_(S.stencilBuffer,Q),xt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(S),ct,S.width,S.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(S),ct,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ct,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,A)}else{const st=S.textures;for(let Q=0;Q<st.length;Q++){const ct=st[Q],xt=r.convert(ct.format,ct.colorSpace),$=r.convert(ct.type),K=E(ct.internalFormat,xt,$,ct.normalized,ct.colorSpace);gt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(S),K,S.width,S.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(S),K,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,K,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(A,S,G){const st=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(S.depthTexture);Q.__renderTarget=S;const ct=st?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ct.width!==S.width||ct.height!==S.height)&&(ct.width=S.width,ct.height=S.height,S.depthTexture.needsUpdate=!0),st?Mt(S.depthTexture,0):yt(S.depthTexture,0);const xt=Q.__webglTexture,$=_e(S),K=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ft=S.depthTexture.format===on?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===ln)gt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,K,xt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ft,K,xt,0);else if(S.depthTexture.format===on)gt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,K,xt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ft,K,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(A){const S=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const st=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",Q)};st.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=st}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)Nt(S.__webglFramebuffer[st],A,st);else A.texture.mipmaps.length>0?Nt(S.__webglFramebuffer[0],A,0):Nt(S.__webglFramebuffer,A,0);else if(G){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=s.createRenderbuffer(),Kt(S.__webglDepthbuffer[st],A,!1);else{const Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Kt(S.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(A,S,G){const st=i.get(A);S!==void 0&&_t(st.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&ae(A)}function pe(A){const S=A.texture,G=i.get(A),st=i.get(S);A.addEventListener("dispose",F),P(A);const Q=A.textures,ct=A.isWebGLCubeRenderTarget===!0,xt=Q.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=S.version,a.memory.textures++),ct){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let K=0;K<S.mipmaps.length;K++)G.__webglFramebuffer[$][K]=s.createFramebuffer()}else G.__webglFramebuffer[$]=s.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)G.__webglFramebuffer[$]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(xt)for(let $=0,K=Q.length;$<K;$++){const ft=i.get(Q[$]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&gt(A)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){const K=Q[$];G.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[$]);const ft=r.convert(K.format,K.colorSpace),D=r.convert(K.type),Z=E(K.internalFormat,ft,D,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=_e(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,Z,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,G.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Kt(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),te(s.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)_t(G.__webglFramebuffer[$][K],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else _t(G.__webglFramebuffer[$],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(S)?y(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let $=0,K=Q.length;$<K;$++){const ft=Q[$],D=i.get(ft);let Z=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,D.__webglTexture),te(Z,ft),_t(G.__webglFramebuffer,A,ft,s.COLOR_ATTACHMENT0+$,Z,0),M(ft)&&y(Z)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,st.__webglTexture),te($,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)_t(G.__webglFramebuffer[K],A,S,s.COLOR_ATTACHMENT0,$,K);else _t(G.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,$,0);M(S)?y($):S.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ae(A)}function O(A){const S=A.textures;for(let G=0,st=S.length;G<st;G++){const Q=S[G];if(M(Q)&&Q.mipmapsAutoUpdate===!0){const ct=T(A),xt=i.get(Q).__webglTexture;e.bindTexture(ct,xt),y(ct),e.unbindTexture()}}}const Le=[];function ie(A){if(A.samples>0){if(gt(A)===!1){const S=A.textures,G=A.width,st=A.height;let Q=s.COLOR_BUFFER_BIT;const ct=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=i.get(A),$=S.length>1;if($)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);const D=i.get(S[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,G,st,0,0,G,st,Q,s.NEAREST),l===!0&&(Le.length=0,Le.push(s.COLOR_ATTACHMENT0+ft),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Le.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);const D=i.get(S[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,D,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function _e(A){return Math.min(n.maxSamples,A.samples)}function gt(A){const S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Re(A){const S=a.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function Bt(A,S){const G=A.colorSpace,st=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==kr&&G!==rn&&(he.getTransfer(G)===ve?(st!==Pi||Q!==ui)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",G)),S}function Wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=J,this.getTextureUnits=et,this.setTextureUnits=Tt,this.setTexture2D=yt,this.setTexture2DArray=At,this.setTexture3D=zt,this.setTextureCube=Mt,this.rebindTextures=oe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=gt,this.dispose=z}function Mx(s,t){function e(i,n=rn){let r;const a=he.getTransfer(n);if(i===ui)return s.UNSIGNED_BYTE;if(i===Xo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===qo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===_h)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===xh)return s.BYTE;if(i===vh)return s.SHORT;if(i===Fs)return s.UNSIGNED_SHORT;if(i===Wo)return s.INT;if(i===Ii)return s.UNSIGNED_INT;if(i===bi)return s.FLOAT;if(i===Di)return s.HALF_FLOAT;if(i===Mh)return s.ALPHA;if(i===Sh)return s.RGB;if(i===Pi)return s.RGBA;if(i===ln)return s.DEPTH_COMPONENT;if(i===on)return s.DEPTH_STENCIL;if(i===Yo)return s.RED;if(i===$o)return s.RED_INTEGER;if(i===bn)return s.RG;if(i===Ko)return s.RG_INTEGER;if(i===Zo)return s.RGBA_INTEGER;if(i===Lr||i===Ir||i===Dr||i===Nr)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===io||i===no||i===so||i===ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ao||i===oo||i===lo||i===co||i===ho||i===Fr||i===uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ao||i===oo)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===co)return r.COMPRESSED_R11_EAC;if(i===ho)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fr)return r.COMPRESSED_RG11_EAC;if(i===uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fo||i===po||i===mo||i===go||i===xo||i===vo||i===_o||i===yo||i===Mo||i===So||i===bo||i===wo||i===Eo||i===To)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===po)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===go)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_o)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===So)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===To)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ao||i===Ro||i===Co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ao)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Po||i===Lo||i===zr||i===Io)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ss?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const Sx=`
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

}`;class wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Gh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ni({vertexShader:Sx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ex extends En{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",g=new wx,m={},v=e.getContextAttributes();let M=null,y=null;const T=[],E=[],_=new ot;let b=null,P=null;const R=new fi;R.viewport=new Te;const I=new fi;I.viewport=new Te;const F=[R,I],U=new Ff;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let yt=T[Y];return yt===void 0&&(yt=new va,T[Y]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Y){let yt=T[Y];return yt===void 0&&(yt=new va,T[Y]=yt),yt.getGripSpace()},this.getHand=function(Y){let yt=T[Y];return yt===void 0&&(yt=new va,T[Y]=yt),yt.getHandSpace()};function X(Y){const yt=E.indexOf(Y.inputSource);if(yt===-1)return;const At=T[yt];At!==void 0&&(At.update(Y.inputSource,Y.frame,c||a),At.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",it);for(let Y=0;Y<T.length;Y++){const yt=E[Y];yt!==null&&(E[Y]=null,T[Y].disconnect(yt))}L=null,z=null,g.reset();for(const Y in m)delete m[Y];if(t.setRenderTarget(M),d=null,f=null,h=null,n=null,y=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),P!==null){const Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(n,e)),h},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",k),n.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,zt=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=v.stencil?on:ln,zt=v.stencil?ss:Ii);const kt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(kt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Li(f.textureWidth,f.textureHeight,{format:Pi,type:ui,depthTexture:new rs(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const At={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,At),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Li(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Gt.setContext(n),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(Y){for(let yt=0;yt<Y.removed.length;yt++){const At=Y.removed[yt],zt=E.indexOf(At);zt>=0&&(E[zt]=null,T[zt].disconnect(At))}for(let yt=0;yt<Y.added.length;yt++){const At=Y.added[yt];let zt=E.indexOf(At);if(zt===-1){for(let kt=0;kt<T.length;kt++)if(kt>=E.length){E.push(At),zt=kt;break}else if(E[kt]===null){E[kt]=At,zt=kt;break}if(zt===-1)break}const Mt=T[zt];Mt&&Mt.connect(At)}}function W(Y,yt){yt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(yt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let yt=Y.near,At=Y.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),U.near=I.near=R.near=yt,U.far=I.far=R.far=At,(L!==U.near||z!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,z=U.far),U.layers.mask=Y.layers.mask|6,R.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;const zt=Y.parent,Mt=U.cameras;W(U,zt);for(let kt=0;kt<Mt.length;kt++)W(Mt[kt],zt);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,U,zt)};function J(Y,yt,At){At===null?Y.matrix.copy(yt.matrixWorld):(Y.matrix.copy(At.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(yt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(yt.projectionMatrix),Y.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ks*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Y){return m[Y]};let et=null;function Tt(Y,yt){if(u=yt.getViewerPose(c||a),p=yt,u!==null){const At=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let zt=!1;At.length!==U.cameras.length&&(U.cameras.length=0,zt=!0);for(let Vt=0;Vt<At.length;Vt++){const te=At[Vt];let re=null;if(d!==null)re=d.getViewport(te);else{const dt=h.getViewSubImage(f,te);re=dt.viewport,Vt===0&&(t.setRenderTargetTextures(y,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(y))}let j=F[Vt];j===void 0&&(j=new fi,j.layers.enable(Vt),j.viewport=new Te,F[Vt]=j),j.matrix.fromArray(te.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(te.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(re.x,re.y,re.width,re.height),Vt===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),zt===!0&&U.cameras.push(j)}const Mt=n.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const Vt=h.getDepthInformation(At[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,n.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let Vt=0;Vt<At.length;Vt++){const te=At[Vt].camera;if(te){let re=m[te];re||(re=new Gh,m[te]=re);const j=h.getCameraImage(te);re.sourceTexture=j}}}}for(let At=0;At<T.length;At++){const zt=E[At],Mt=T[At];zt!==null&&Mt!==void 0&&Mt.update(zt,yt,c||a)}et&&et(Y,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),p=null}const Gt=new nu;Gt.setAnimationLoop(Tt),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}}const Tx=new ue,fu=new qt;fu.set(-1,0,0,0,1,0,0,0,1);function Ax(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Qh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,v,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ai&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ai&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=t.get(m),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(fu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ai&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Rx(s,t,e,i){let n={},r={};function a(v,M){const y=M.program;i.uniformBlockBinding(v,y,n[v.id])}function o(v,M){let y=n[v.id];y===void 0&&(p(v),y=l(v),n[v.id]=y,v.addEventListener("dispose",g));const T=M.program;i.updateUBOMapping(v,T);const E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){const M=s.createBuffer(),y=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){const M=n[v.id],y=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,_=y.length;E<_;E++){const b=y[E];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)u(b[P],E,P,T);else u(b,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,M,y,T){if(f(v,M,y,T)===!0){const E=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let P=0;P<_.length;P++){const R=_[P],I=x(R,!0);h(R,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,v.__data)}}function h(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,T){const E=v.value,_=M+"_"+y;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);const b=T[_];let P=!1;for(let R=0;R<E.length;R++)d(E[R],b,R)===!0&&(P=!0);return P}return d(E,T,_)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{const T=M[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){const M=v.uniforms;let y=0;const T=16;for(let _=0,b=M.length;_<b;_++){const P=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,I=P.length;R<I;R++){const F=P[R],U=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(M[_])||Array.isArray(F.value);let z=y;for(let k=0,it=U.length;k<it;k++){const W=U[k],J=x(W,L),et=y%T,Tt=et%J.boundary,Gt=et+Tt;y+=Tt,Gt!==0&&T-Gt<J.storage&&(y+=T-Gt),k===0&&(z=y),y+=J.storage}const X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((y-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}const E=y%T;return E>0&&(y+=T-E),v.__size=y,v.__cache={},this}function x(v,M){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){const M=v.target;M.removeEventListener("dispose",g),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function m(){for(const v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:m}}const Cx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ai=null;function Px(){return Ai===null&&(Ai=new Uh(Cx,16,16,bn,Di),Ai.name="DFG_LUT",Ai.minFilter=je,Ai.magFilter=je,Ai.wrapS=Ci,Ai.wrapT=Ci,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}class Lx{constructor(t={}){const{canvas:e=ed(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ui}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const x=d,g=new Set([Zo,Ko,$o]),m=new Set([ui,Ii,Fs,ss,Xo,qo]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const _=[],b=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,F=null,U=null,L=null,z=null;this._outputColorSpace=We;let X=0,k=0,it=null,W=-1,J=null;const et=new Te,Tt=new Te;let Gt=null;const Y=new Lt(0);let yt=0,At=e.width,zt=e.height,Mt=1,kt=null,Se=null;const Vt=new Te(0,0,At,zt),te=new Te(0,0,At,zt);let re=!1;const j=new Bs,dt=new sl;let lt=!1,Et=!1;const _t=new ue,Kt=new C,Nt=new Te,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function pe(){return it===null?Mt:1}let O=i;function Le(w,N){return e.getContext(w,N)}let ie,_e,gt,Re,Bt,Wt,A,S,G,st,Q,ct,xt,$,K,ft,D,Z,q,pt,at,ht,Ut;try{const w={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vo}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",St,!1),O===null){const N="webgl2";if(O=Le(N,w),O===null)throw Le(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(w){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),fe("WebGLRenderer: "+w.message),w}function Jt(){ie=new N0(O),ie.init(),at=new Mx(O,ie),_e=new b0(O,ie,t,at),gt=new _x(O,ie),_e.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),U=O.createFramebuffer(),L=O.createFramebuffer(),z=O.createFramebuffer(),Re=new F0(O),Bt=new rx,Wt=new yx(O,ie,gt,Bt,_e,at,Re),A=new D0(R),S=new kf(O),ht=new M0(O,S),G=new U0(O,S,Re,ht),st=new k0(O,G,S,ht,Re),Z=new z0(O,_e,Wt),K=new w0(Bt),Q=new sx(R,A,ie,_e,ht,K),ct=new Ax(R,Bt),xt=new ox,$=new fx(ie),D=new y0(R,A,gt,st,p,l),ft=new vx(R,st,_e),Ut=new Rx(O,Re,_e,gt),q=new S0(O,ie,Re),pt=new O0(O,ie,Re),Re.programs=Q.programs,R.capabilities=_e,R.extensions=ie,R.properties=Bt,R.renderLists=xt,R.shadowMap=ft,R.state=gt,R.info=Re}x!==ui&&(P=new G0(x,e.width,e.height,o,n,r));const rt=new Ex(R,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=ie.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ie.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(w){w!==void 0&&(Mt=w,this.setSize(At,zt,!1))},this.getSize=function(w){return w.set(At,zt)},this.setSize=function(w,N,H=!0){if(rt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}At=w,zt=N,e.width=Math.floor(w*Mt),e.height=Math.floor(N*Mt),H===!0&&(e.style.width=w+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(At*Mt,zt*Mt).floor()},this.setDrawingBufferSize=function(w,N,H){At=w,zt=N,Mt=H,e.width=Math.floor(w*H),e.height=Math.floor(N*H),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(x===ui){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(et)},this.getViewport=function(w){return w.copy(Vt)},this.setViewport=function(w,N,H,B){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,N,H,B),gt.viewport(et.copy(Vt).multiplyScalar(pe()).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,N,H,B){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,N,H,B),gt.scissor(Tt.copy(te).multiplyScalar(pe()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(w){gt.setScissorTest(re=w)},this.setOpaqueSort=function(w){kt=w},this.setTransparentSort=function(w){Se=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,H=!0){let B=0;if(w){let V=!1;if(it!==null){const vt=it.texture.format;V=g.has(vt)}if(V){const vt=it.texture.type,Rt=m.has(vt),mt=D.getClearColor(),wt=D.getClearAlpha(),Dt=mt.r,$t=mt.g,le=mt.b;Rt?(v[0]=Dt,v[1]=$t,v[2]=le,v[3]=wt,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=Dt,M[1]=$t,M[2]=le,M[3]=wt,O.clearBufferiv(O.COLOR,0,M))}else B|=O.COLOR_BUFFER_BIT}N&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),D.dispose(),xt.dispose(),$.dispose(),Wt.dispose(),Bt.dispose(),A.dispose(),st.dispose(),G.dispose(),ht.dispose(),Ut.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",vl),rt.removeEventListener("sessionend",_l),hn.stop()};function Ft(w){w.preventDefault(),Vr("WebGLRenderer: Context Lost."),I=!0}function Zt(){Vr("WebGLRenderer: Context Restored."),I=!1;const w=Re.autoReset,N=ft.enabled,H=ft.autoUpdate,B=ft.needsUpdate,V=ft.type;Jt(),Re.autoReset=w,ft.enabled=N,ft.autoUpdate=H,ft.needsUpdate=B,ft.type=V}function St(w){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xe(w){const N=w.target;N.removeEventListener("dispose",xe),Be(N)}function Be(w){Ki(w),Bt.remove(w)}function Ki(w){const N=Bt.get(w).programs;N!==void 0&&(N.forEach(function(H){Q.releaseProgram(H)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,B,V,vt){N===null&&(N=ae);const Rt=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=yu(w,N,H,B,V);gt.setMaterial(B,Rt);let wt=H.index,Dt=1;if(B.wireframe===!0){if(wt=G.getWireframeAttribute(H),wt===void 0)return;Dt=2}const $t=H.drawRange,le=H.attributes.position;let Ct=$t.start*Dt,ce=($t.start+$t.count)*Dt;vt!==null&&(Ct=Math.max(Ct,vt.start*Dt),ce=Math.min(ce,(vt.start+vt.count)*Dt)),wt!==null?(Ct=Math.max(Ct,0),ce=Math.min(ce,wt.count)):le!=null&&(Ct=Math.max(Ct,0),ce=Math.min(ce,le.count));const Ie=ce-Ct;if(Ie<0||Ie===1/0)return;ht.setup(V,B,mt,H,wt);let Me,ye=q;if(wt!==null&&(Me=S.get(wt),ye=pt,ye.setIndex(Me)),V.isMesh)B.wireframe===!0?(gt.setLineWidth(B.wireframeLinewidth*pe()),ye.setMode(O.LINES)):ye.setMode(O.TRIANGLES);else if(V.isLine){let Ke=B.linewidth;Ke===void 0&&(Ke=1),gt.setLineWidth(Ke*pe()),V.isLineSegments?ye.setMode(O.LINES):V.isLineLoop?ye.setMode(O.LINE_LOOP):ye.setMode(O.LINE_STRIP)}else V.isPoints?ye.setMode(O.POINTS):V.isSprite&&ye.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))ye.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ke=V._multiDrawStarts,Pt=V._multiDrawCounts,ii=V._multiDrawCount,me=wt?S.get(wt).bytesPerElement:1,un=Bt.get(B).currentProgram.getUniforms();for(let Ze=0;Ze<ii;Ze++)un.setValue(O,"_gl_DrawID",Ze),ye.render(Ke[Ze]/me,Pt[Ze])}else if(V.isInstancedMesh)ye.renderInstances(Ct,Ie,V.count);else if(H.isInstancedBufferGeometry){const Ke=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Pt=Math.min(H.instanceCount,Ke);ye.renderInstances(Ct,Ie,Pt)}else ye.render(Ct,Ie)};function xl(w,N,H,B){F!==null&&w.isNodeMaterial&&F.setObject(B,w),lt===!0&&K.setState(w,H,!1),w.transparent===!0&&w.side===ri&&w.forceSinglePass===!1?(w.side=ai,w.needsUpdate=!0,cs(w,N,B),w.side=Sn,w.needsUpdate=!0,cs(w,N,B),w.side=ri):cs(w,N,B)}this.compile=function(w,N,H=null){H===null&&(H=w),F!==null&&F.renderStart(w,N,H),E=$.get(H),E.init(N),b.push(E),H.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),w!==H&&w.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Et=this.localClippingEnabled,lt=K.init(this.clippingPlanes,Et),lt===!0&&K.setGlobalState(this.clippingPlanes,N),F!==null&&ft.render(E.state.shadowsArray,H,N);const B=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const vt=V.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){const mt=vt[Rt];xl(mt,H,N,V),B.add(mt)}else xl(vt,H,N,V),B.add(vt)}),E=b.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(w,N,H=null){const B=this.compile(w,N,H);return new Promise(V=>{function vt(){if(B.forEach(function(Rt){const wt=Bt.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&B.delete(Rt)}),B.size===0){V(w);return}setTimeout(vt,10)}ie.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let oa=null;function vu(w){oa&&oa(w)}function vl(){hn.stop()}function _l(){hn.start()}const hn=new nu;hn.setAnimationLoop(vu),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(w){oa=w,rt.setAnimationLoop(w),w===null?hn.stop():hn.start()},rt.addEventListener("sessionstart",vl),rt.addEventListener("sessionend",_l),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(w,N);const H=rt.enabled===!0&&rt.isPresenting===!0,B=P!==null&&(it===null||H)&&P.begin(R,it);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,N,it),E=$.get(w,b.length),E.init(N),E.state.textureUnits=Wt.getTextureUnits(),b.push(E),_t.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?dt.setFromArrayCamera(N):j.setFromProjectionMatrix(_t,wi,N.reversedDepth),Et=this.localClippingEnabled,lt=K.init(this.clippingPlanes,Et),T=xt.get(w,_.length),T.init(),_.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){const Rt=R.xr.getDepthSensingMesh();Rt!==null&&la(Rt,N,-1/0,R.sortObjects)}la(w,N,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(kt,Se),oe=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,oe&&D.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),lt===!0&&K.beginShadows();const V=E.state.shadowsArray;if(ft.render(V,w,N),lt===!0&&K.endShadows(),(B&&P.hasRenderPass())===!1){const Rt=T.opaque,mt=T.transmissive;if(E.setupLights(),N.isArrayCamera){const wt=N.cameras;if(mt.length>0)for(let Dt=0,$t=wt.length;Dt<$t;Dt++){const le=wt[Dt];Ml(Rt,mt,w,le)}oe&&D.render(w);for(let Dt=0,$t=wt.length;Dt<$t;Dt++){const le=wt[Dt];yl(T,w,le,le.viewport)}}else mt.length>0&&Ml(Rt,mt,w,N),oe&&D.render(w),yl(T,w,N)}it!==null&&k===0&&(Wt.updateMultisampleRenderTarget(it),Wt.updateRenderTargetMipmap(it)),B&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,N),ht.resetDefaultState(),W=-1,J=null,b.pop(),b.length>0?(E=b[b.length-1],Wt.setTextureUnits(E.state.textureUnits),lt===!0&&K.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,F!==null&&F.renderEnd()};function la(w,N,H,B){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){const Rt=N.isArrayCamera?dt:j;if(!w.frustumCulled||w.intersectsFrustum(Rt)){B&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(_t);const mt=st.update(w),wt=w.material;wt.visible&&T.push(w,mt,wt,H,Nt.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){const Rt=N.isArrayCamera?dt:j;if(!w.frustumCulled||w.intersectsFrustum(Rt)){const mt=st.update(w),wt=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Nt.copy(mt.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(_t)),Array.isArray(wt)){const Dt=mt.groups;for(let $t=0,le=Dt.length;$t<le;$t++){const Ct=Dt[$t],ce=wt[Ct.materialIndex];ce&&ce.visible&&T.push(w,mt,ce,H,Nt.z,Ct,N)}}else wt.visible&&T.push(w,mt,wt,H,Nt.z,null,N)}}}const vt=w.children;for(let Rt=0,mt=vt.length;Rt<mt;Rt++)la(vt[Rt],N,H,B)}function yl(w,N,H,B){const{opaque:V,transmissive:vt,transparent:Rt}=w;E.setupLightsView(H),lt===!0&&K.setGlobalState(R.clippingPlanes,H),B&&gt.viewport(et.copy(B)),V.length>0&&Xs(V,N,H),vt.length>0&&Xs(vt,N,H),Rt.length>0&&Xs(Rt,N,H),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Ml(w,N,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){const Ct=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new Li(1,1,{generateMipmaps:!0,type:Ct?Di:ui,minFilter:an,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}const vt=E.state.transmissionRenderTarget[B.id],Rt=B.viewport||et;vt.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);const mt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(vt),R.getClearColor(Y),yt=R.getClearAlpha(),yt<1&&R.setClearColor(16777215,.5),R.clear(),oe&&D.render(H);const $t=R.toneMapping;R.toneMapping=Wi;const le=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),lt===!0&&K.setGlobalState(R.clippingPlanes,B),Xs(w,H,B),Wt.updateMultisampleRenderTarget(vt),Wt.updateRenderTargetMipmap(vt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ce=0,Ie=N.length;ce<Ie;ce++){const Me=N[ce],{object:ye,geometry:Ke,material:Pt,group:ii}=Me;if(Pt.side===ri&&ye.layers.test(B.layers)){const me=Pt.side;Pt.side=ai,Pt.needsUpdate=!0,Sl(ye,H,B,Ke,Pt,ii),Pt.side=me,Pt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Wt.updateMultisampleRenderTarget(vt),Wt.updateRenderTargetMipmap(vt))}R.setRenderTarget(mt,wt,Dt),R.setClearColor(Y,yt),le!==void 0&&(B.viewport=le),R.toneMapping=$t}function Xs(w,N,H){const B=N.isScene===!0?N.overrideMaterial:null;for(let V=0,vt=w.length;V<vt;V++){const Rt=w[V],{object:mt,geometry:wt,group:Dt}=Rt;let $t=Rt.material;$t.allowOverride===!0&&B!==null&&($t=B),mt.layers.test(H.layers)&&Sl(mt,N,H,wt,$t,Dt)}}function Sl(w,N,H,B,V,vt){F!==null&&V.isNodeMaterial&&F.setObject(w,V),w.onBeforeRender(R,N,H,B,V,vt),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(R,N,H,B,w,vt),V.transparent===!0&&V.side===ri&&V.forceSinglePass===!1?(V.side=ai,V.needsUpdate=!0,R.renderBufferDirect(H,N,B,V,w,vt),V.side=Sn,V.needsUpdate=!0,R.renderBufferDirect(H,N,B,V,w,vt),V.side=ri):R.renderBufferDirect(H,N,B,V,w,vt),w.onAfterRender(R,N,H,B,V,vt)}function bl(w){let N=0;for(const H of w)H.texture!==null&&N++;return N}function cs(w,N,H){N.isScene!==!0&&(N=ae);const B=Bt.get(w),V=E.state.lights,vt=E.state.shadowsArray,Rt=V.state.version,mt=Q.getParameters(w,V.state,vt,N,H,E.state.lightProbeGridArray),wt=Q.getProgramCacheKey(mt);let Dt=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;const $t=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=A.get(w.envMap||B.environment,$t),B.envMapRotation=B.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Dt===void 0&&(w.addEventListener("dispose",xe),Dt=new Map,B.programs=Dt,B.programVariants=new Map);let le=Dt.get(wt);if(le!==void 0){if(B.currentProgram===le&&B.lightsStateVersion===Rt)return El(w,mt),le}else mt.uniforms=Q.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,H,mt),w.onBeforeCompile(mt,R),le=Q.acquireProgram(mt,wt),Dt.set(wt,le),B.uniforms=mt.uniforms;const Ct=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=K.uniform),El(w,mt),B.needsLights=Su(w),B.lightsStateVersion=Rt,B.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.lightProbe.value=V.state.probe,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),B.numLightProbeGrids=bl(E.state.lightProbeGridArray),B.currentProgram=le,B.uniformsList=null,le}function _u(w,N,H,B,V){const vt=Bt.get(w),Rt=vt.currentProgram.id+","+B+","+V;let mt=vt.programVariants.get(Rt);return mt===void 0?(mt=cs(w,N,H),vt.programVariants.set(Rt,mt)):(vt.currentProgram=mt,vt.uniformsList=null,vt.outputColorSpace=B,vt.toneMapping=V),mt}function wl(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Or.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function El(w,N){const H=Bt.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function yu(w,N,H,B,V){N.isScene!==!0&&(N=ae),Wt.resetTextureUnits();const vt=N.fog,Rt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,mt=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:he.workingColorSpace,wt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Dt=A.get(B.envMap||Rt,wt),$t=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,le=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ct=!!H.morphAttributes.position,ce=!!H.morphAttributes.normal,Ie=!!H.morphAttributes.color;let Me=Wi;B.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Me=R.toneMapping);const ye=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ke=ye!==void 0?ye.length:0,Pt=Bt.get(B),ii=E.state.lights;if(lt===!0&&(Et===!0||w!==J)){const Ee=w===J&&B.id===W;K.setState(B,w,Ee)}let me=!1,un=!1;B.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==ii.state.version||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==Dt||B.fog===!0&&Pt.fog!==vt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==K.numPlanes||Pt.numIntersection!==K.numIntersection)||Pt.vertexAlphas!==$t||Pt.vertexTangents!==le||Pt.morphTargets!==Ct||Pt.morphNormals!==ce||Pt.morphColors!==Ie||Pt.morphTargetsCount!==Ke||Pt.numLightProbeGrids!==bl(E.state.lightProbeGridArray)?me=!0:(Pt.outputColorSpace!==mt||Pt.toneMapping!==Me)&&(un=!0):(me=!0,Pt.__version=B.version);let Ze=Pt.currentProgram;(me===!0||un===!0)&&(Ze=un===!0?_u(B,N,V,mt,Me):cs(B,N,V),F&&B.isNodeMaterial&&F.onUpdateProgram(B,Ze,Pt));let qs=!1,Zi=!1,dn=!1;const de=Ze.getUniforms(),Xe=Pt.uniforms;if(gt.useProgram(Ze.program)&&(qs=!0,Zi=!0,dn=!0),B.id!==W&&(W=B.id,Zi=!0),qs||J!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),de.setValue(O,"projectionMatrix",w.projectionMatrix),de.setValue(O,"viewMatrix",w.matrixWorldInverse);const Ge=de.map.cameraPosition;Ge!==void 0&&Ge.setValue(O,Kt.setFromMatrixPosition(w.matrixWorld)),_e.logarithmicDepthBuffer&&de.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&de.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,Zi=!0,dn=!0)}if(Pt.needsLights&&(ii.state.sunShadowMap.length>0&&de.setValue(O,"sunShadowMap",ii.state.sunShadowMap,Wt),ii.state.directionalShadowMap.length>0&&de.setValue(O,"directionalShadowMap",ii.state.directionalShadowMap,Wt),ii.state.spotShadowMap.length>0&&de.setValue(O,"spotShadowMap",ii.state.spotShadowMap,Wt),ii.state.pointShadowMap.length>0&&de.setValue(O,"pointShadowMap",ii.state.pointShadowMap,Wt)),V.isSkinnedMesh){de.setOptional(O,V,"bindMatrix"),de.setOptional(O,V,"bindMatrixInverse");const Ee=V.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),de.setValue(O,"boneTexture",Ee.boneTexture,Wt))}V.isBatchedMesh&&(de.setOptional(O,V,"batchingTexture"),de.setValue(O,"batchingTexture",V._matricesTexture,Wt),de.setOptional(O,V,"batchingIdTexture"),de.setValue(O,"batchingIdTexture",V._indirectTexture,Wt),de.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&de.setValue(O,"batchingColorTexture",V._colorsTexture,Wt));const gi=H.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&Z.update(V,H,Ze),(Zi||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,de.setValue(O,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(Xe.envMapIntensity.value=N.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=Px()),Zi){if(de.setValue(O,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&Mu(Xe,dn),vt&&B.fog===!0&&ct.refreshFogUniforms(Xe,vt),ct.refreshMaterialUniforms(Xe,B,Mt,zt,E.state.transmissionRenderTarget[w.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){const Ee=y;let Ge=0;for(const Oi of E.state.lightProbeGridArray)Oi.texture!==null&&(Ee.textures[Ge]=Oi.texture,Ee.min[Ge]=Oi.boundingBox.min,Ee.max[Ge]=Oi.boundingBox.max,Ee.resolution[Ge]=Oi.resolution,Ge++);for(const Oi in Ee)Ee[Oi].length=Ge;Xe.probesSH.value=Ee.textures,Xe.probesMin.value=Ee.min,Xe.probesMax.value=Ee.max,Xe.probesResolution.value=Ee.resolution}Or.upload(O,wl(Pt),Xe,Wt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Or.upload(O,wl(Pt),Xe,Wt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&de.setValue(O,"center",V.center),de.setValue(O,"modelViewMatrix",V.modelViewMatrix),de.setValue(O,"normalMatrix",V.normalMatrix),de.setValue(O,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){const Ee=B.uniformsGroups;for(let Ge=0,Oi=Ee.length;Ge<Oi;Ge++){const Al=Ee[Ge];Ut.update(Al,Ze),Ut.bind(Al,Ze)}}return Ze}function Mu(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Su(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(w,N,H){const B=Bt.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Bt.get(w.texture).__webglTexture=N,Bt.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const H=Bt.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,H=0){it=w,X=N,k=H;let B=null,V=!1,vt=!1;if(w){const mt=Bt.get(w);if(mt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(O.FRAMEBUFFER,mt.__webglFramebuffer),et.copy(w.viewport),Tt.copy(w.scissor),Gt=w.scissorTest,gt.viewport(et),gt.scissor(Tt),gt.setScissorTest(Gt),W=-1;return}else if(mt.__webglFramebuffer===void 0)Wt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Wt.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const $t=w.depthTexture;if(mt.__boundDepthTexture!==$t){if($t!==null&&Bt.has($t)&&(w.width!==$t.image.width||w.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(w)}}const wt=w.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(vt=!0);const Dt=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?B=Dt[N][H]:B=Dt[N],V=!0):w.samples>0&&Wt.useMultisampledRTT(w)===!1?B=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Dt)?B=Dt[H]:B=Dt,et.copy(w.viewport),Tt.copy(w.scissor),Gt=w.scissorTest}else et.copy(Vt).multiplyScalar(Mt).floor(),Tt.copy(te).multiplyScalar(Mt).floor(),Gt=re;if(H!==0&&(B=U),gt.bindFramebuffer(O.FRAMEBUFFER,B)&&gt.drawBuffers(w,B),gt.viewport(et),gt.scissor(Tt),gt.setScissorTest(Gt),V){const mt=Bt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,H)}else if(vt){const mt=N;for(let wt=0;wt<w.textures.length;wt++){const Dt=Bt.get(w.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,Dt.__webglTexture,H,mt)}}else if(w!==null&&H!==0){const mt=Bt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,H)}W=-1};function Tl(w){const N=Bt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=_e.textureFormatReadable(w.format),N.__typeReadable=_e.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,H,B,V,vt,Rt,mt=0){if(!(w&&w.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt){gt.bindFramebuffer(O.FRAMEBUFFER,wt);try{const Dt=w.textures[mt],$t=Dt.format,le=Dt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);const Ct=Tl(Dt);if(Ct.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-B&&H>=0&&H<=w.height-V&&O.readPixels(N,H,B,V,at.convert($t),at.convert(le),vt)}finally{const Dt=it!==null?Bt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(O.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,B,V,vt,Rt,mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt)if(N>=0&&N<=w.width-B&&H>=0&&H<=w.height-V){gt.bindFramebuffer(O.FRAMEBUFFER,wt);const Dt=w.textures[mt],$t=Dt.format,le=Dt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);const Ct=Tl(Dt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),O.readPixels(N,H,B,V,at.convert($t),at.convert(le),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Ie=it!==null?Bt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(O.FRAMEBUFFER,Ie);const Me=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await id(O,Me,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ce),O.deleteSync(Me),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,H=0){const B=Math.pow(2,-H),V=Math.floor(w.image.width*B),vt=Math.floor(w.image.height*B),Rt=N!==null?N.x:0,mt=N!==null?N.y:0;Wt.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,H,0,0,Rt,mt,V,vt),gt.unbindTexture()},this.copyTextureToTexture=function(w,N,H=null,B=null,V=0,vt=0){let Rt,mt,wt,Dt,$t,le,Ct,ce,Ie;const Me=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(H!==null)Rt=H.max.x-H.min.x,mt=H.max.y-H.min.y,wt=H.isBox3?H.max.z-H.min.z:1,Dt=H.min.x,$t=H.min.y,le=H.isBox3?H.min.z:0;else{const de=Math.pow(2,-V);Rt=Math.floor(Me.width*de),mt=Math.floor(Me.height*de),w.isDataArrayTexture?wt=Me.depth:w.isData3DTexture?wt=Math.floor(Me.depth*de):wt=1,Dt=0,$t=0,le=0}B!==null?(Ct=B.x,ce=B.y,Ie=B.z):(Ct=0,ce=0,Ie=0);const ye=at.convert(N.format),Ke=at.convert(N.type);let Pt;N.isData3DTexture?(Wt.setTexture3D(N,0),Pt=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Wt.setTexture2DArray(N,0),Pt=O.TEXTURE_2D_ARRAY):(Wt.setTexture2D(N,0),Pt=O.TEXTURE_2D),gt.activeTexture(O.TEXTURE0),gt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),gt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),gt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const ii=gt.getParameter(O.UNPACK_ROW_LENGTH),me=gt.getParameter(O.UNPACK_IMAGE_HEIGHT),un=gt.getParameter(O.UNPACK_SKIP_PIXELS),Ze=gt.getParameter(O.UNPACK_SKIP_ROWS),qs=gt.getParameter(O.UNPACK_SKIP_IMAGES);gt.pixelStorei(O.UNPACK_ROW_LENGTH,Me.width),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me.height),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,Dt),gt.pixelStorei(O.UNPACK_SKIP_ROWS,$t),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,le);const Zi=w.isDataArrayTexture||w.isData3DTexture,dn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const de=Bt.get(w),Xe=Bt.get(N),gi=Bt.get(de.__renderTarget),Ee=Bt.get(Xe.__renderTarget);gt.bindFramebuffer(O.READ_FRAMEBUFFER,gi.__webglFramebuffer),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ge=0;Ge<wt;Ge++)Zi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(w).__webglTexture,V,le+Ge),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(N).__webglTexture,vt,Ie+Ge)),O.blitFramebuffer(Dt,$t,Dt+Rt,$t+mt,Ct,ce,Ct+Rt,ce+mt,O.DEPTH_BUFFER_BIT,O.NEAREST);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Bt.has(w)){const de=Bt.get(w),Xe=Bt.get(N);gt.bindFramebuffer(O.READ_FRAMEBUFFER,L),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let gi=0;gi<wt;gi++)Zi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,de.__webglTexture,V,le+gi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,V),dn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.__webglTexture,vt,Ie+gi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xe.__webglTexture,vt),V!==0?O.blitFramebuffer(Dt,$t,Dt+Rt,$t+mt,Ct,ce,Ct+Rt,ce+mt,O.COLOR_BUFFER_BIT,O.NEAREST):dn?O.copyTexSubImage3D(Pt,vt,Ct,ce,Ie+gi,Dt,$t,Rt,mt):O.copyTexSubImage2D(Pt,vt,Ct,ce,Dt,$t,Rt,mt);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else dn?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Pt,vt,Ct,ce,Ie,Rt,mt,wt,ye,Ke,Me.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Pt,vt,Ct,ce,Ie,Rt,mt,wt,ye,Me.data):O.texSubImage3D(Pt,vt,Ct,ce,Ie,Rt,mt,wt,ye,Ke,Me):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,vt,Ct,ce,Rt,mt,ye,Ke,Me.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,vt,Ct,ce,Me.width,Me.height,ye,Me.data):O.texSubImage2D(O.TEXTURE_2D,vt,Ct,ce,Rt,mt,ye,Ke,Me);gt.pixelStorei(O.UNPACK_ROW_LENGTH,ii),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,un),gt.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,qs),vt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Pt),gt.unbindTexture()},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&Wt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Wt.setTextureCube(w,0):w.isData3DTexture?Wt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Wt.setTexture2DArray(w,0):Wt.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){X=0,k=0,it=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}function Ix(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ce;l.morphTargetsRelative=o;let c=0;for(let u=0;u<s.length;++u){const h=s[u];let f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0;const h=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=s[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Gc(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let x=0;x<a[u].length;++x)d.push(a[u][x][f]);const p=Gc(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Gc(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){const u=s[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=u.gpuType),n!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new Ne(a,e,i);let l=0;for(let c=0;c<s.length;++c){const u=s[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){const x=u.getComponent(f,p);o.setComponent(f+h,p,x)}}else a.set(u.array,l);l+=u.count*e}return n!==void 0&&(o.gpuType=n),o}const ee=3400,It=(s,t,e)=>s<t?t:s>e?e:s,Ot=(s,t,e)=>s+(t-s)*e,yn=(s,t,e)=>{const i=It((e-s)/(t-s),0,1);return i*i*(3-2*i)},ut=(s=0,t=1)=>s+Math.random()*(t-s),Dx=(s,t)=>Math.floor(ut(s,t+1)),Vi=s=>s[Math.floor(Math.random()*s.length)],Pe=(s,t,e,i)=>Math.hypot(s-e,t-i);function Er(s,t,e=0){let i=Math.imul(s|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function Nx(s,t,e=0){const i=Math.floor(s),n=Math.floor(t),r=s-i,a=t-n,o=r*r*(3-2*r),l=a*a*(3-2*a),c=Er(i,n,e),u=Er(i+1,n,e),h=Er(i,n+1,e),f=Er(i+1,n+1,e);return Ot(Ot(c,u,o),Ot(h,f,o),l)}function Yr(s,t,e=4,i=0){let n=0,r=.5,a=1;for(let o=0;o<e;o++)n+=Nx(s*a,t*a,i+o*17)*r,a*=2.03,r*=.5;return n}const Ux=[{x:0,z:20,rx:720,rz:620,peak:84,seed:11,ridge:1},{x:30,z:-350,rx:430,rz:330,peak:44,seed:12,ridge:.5},{x:-880,z:140,rx:265,rz:215,peak:34,seed:21},{x:-60,z:-1080,rx:340,rz:285,peak:58,seed:31},{x:430,z:820,rx:195,rz:165,peak:17,seed:41},{x:590,z:760,rx:105,rz:90,peak:10,seed:42},{x:290,z:930,rx:85,rz:75,peak:8,seed:43},{x:790,z:210,rx:120,rz:95,peak:15,seed:51},{x:-440,z:-760,rx:85,rz:70,peak:9,seed:61}],Vc=[{id:"A",key:"airstrip",name:"AIRSTRIP",x:0,z:-430,r:62,start:"red",alt:22,type:"air"},{id:"B",key:"landing",name:"LANDING",x:-880,z:150,r:55,start:"blue",alt:12,type:"beach"},{id:"C",key:"harbor",name:"HARBOR",x:250,z:430,r:60,start:"neutral",alt:7,type:"port"},{id:"D",key:"outpost",name:"OUTPOST",x:450,z:70,r:56,start:"red",alt:26,type:"fort"},{id:"E",key:"reef",name:"REEF",x:430,z:820,r:58,start:"neutral",alt:6,type:"reef"},{id:"F",key:"carrier",name:"CARRIER",x:-1120,z:-220,r:70,start:"blue",alt:13,type:"carrier"}],Ox=[{x:0,z:-430,rx:245,rz:105,y:24,feather:.2},{x:250,z:400,rx:120,rz:95,y:7,feather:.25},{x:450,z:70,rx:105,rz:92,y:26,feather:.3},{x:-880,z:150,rx:115,rz:88,y:11,feather:.3},{x:430,z:820,rx:74,rz:60,y:5,feather:.35}];function Fx(s,t,e){const i=Math.abs(s-e.x)/e.rx,n=Math.abs(t-e.z)/e.rz,r=Math.max(i,n);return 1-yn(1-e.feather,1+e.feather,r)}const Hc=new Map;function we(s,t){const e=(s|0)+":"+(t|0),i=Hc.get(e);if(i!==void 0)return i;let n=-20;for(const r of Ux){let a=(s-r.x)/r.rx,o=(t-r.z)/r.rz,l=Math.sqrt(a*a+o*o);const c=Math.atan2(o,a);l+=.075*Math.sin(c*3+r.seed)+.05*Math.sin(c*7+r.seed*2);const u=It(1-l,0,1);u>0&&(n+=r.peak*Math.pow(u,1.35))}if(n>-8){const r=yn(-4,14,n),a=(Yr(s*.0075,t*.0075,4,7)-.48)*22+(Yr(s*.024,t*.024,3,3)-.5)*5;n+=a*r;const o=Math.exp(-Math.pow((s-40+Math.sin(t*.008)*120)/95,2))*yn(120,420,Math.abs(t))*0;n+=o}for(const r of Ox){const a=Fx(s,t,r);a>0&&(n=Ot(n,r.y,a))}return Hc.set(e,n),n}function zx(s,t,e=new C){const n=we(s-2.5,t),r=we(s+2.5,t),a=we(s,t-2.5),o=we(s,t+2.5);return e.set(n-r,2*2.5,a-o).normalize()}function kx(s,t,e,i){const n=new Lt,r=Yr(e*.045,i*.045,2,5);return s<-2?n.setHex(3885636):s<1.4?n.setHex(12562051):s<2.6?n.setHex(14075802):s>58?n.setHex(6052427):s>42?n.setHex(5660482):n.setHex(5662783),s>3&&s<45&&t>.42&&n.setHex(7039574),s>20&&t>.55&&n.setHex(6118480),n.offsetHSL((r-.5)*.035,(r-.5)*.1,(r-.5)*.09),n}const Wc=new ue,Xc=new Ei,qc=new mi,Yc=new C,$c=new C;class Yt{constructor(){this.geos=[],this.c=new Lt}add(t,e,i=[0,0,0],n=[0,0,0],r=[1,1,1]){let a=t.clone();if(qc.set(n[0],n[1],n[2]),Xc.setFromEuler(qc),Yc.set(i[0],i[1],i[2]),$c.set(r[0],r[1],r[2]),Wc.compose(Yc,Xc,$c),a.applyMatrix4(Wc),a.index){const c=a.toNonIndexed();a.dispose(),a=c}const o=a.attributes.position.count;this.c.set(e);const l=new Float32Array(o*3);for(let c=0;c<o;c++)l[c*3]=this.c.r,l[c*3+1]=this.c.g,l[c*3+2]=this.c.b;if(a.setAttribute("color",new Ne(l,3)),!a.attributes.uv){const c=new Float32Array(o*2);a.setAttribute("uv",new Ne(c,2))}return this.geos.push(a),this}box(t,e,i,n,r,a,o=[1,1,1]){return this.add(new Oe(t,e,i),n,r,a,o)}cyl(t,e,i,n,r,a,o){return this.add(new ta(t,e,i,n),r,a,o)}sphere(t,e,i,n=8,r=[1,1,1]){return this.add(new Fe(t,n,Math.max(4,n>>1)),e,i,[0,0,0],r)}cone(t,e,i,n,r,a){return this.add(new ea(t,e,i),n,r,a)}torus(t,e,i,n,r){return this.add(new ul(t,e,5,10),i,n,r)}merge(){if(!this.geos.length)return null;const t=Ix(this.geos,!1);return this.geos.forEach(e=>e.dispose()),this.geos=[],t.computeBoundingSphere(),t}mesh(t,e=!0,i=!0){const n=this.merge();if(!n)return null;const r=new se(n,t);return r.castShadow=e,r.receiveShadow=i,r}}function jt(s={}){return new Ye({vertexColors:!0,roughness:.72,metalness:.18,...s})}function $r(s={}){return new Ye({color:1386547,roughness:.12,metalness:.85,transparent:!0,opacity:.62,...s})}function be(s,t,e,i=1,n=1,r=0,a=0){const o=new Oe(s,t,e,2,2,2),l=o.attributes.position;for(let c=0;c<l.count;c++){let u=l.getX(c),h=l.getY(c),f=l.getZ(c);const d=(h+t/2)/t;if(u*=Ot(1,i,d),f*=Ot(1,n,d),f<0&&(u+=r*d),a>0){const p=It(1-Math.abs(u)/(s/2),0,1),x=It(1-Math.abs(f)/(e/2),0,1);h+=p*x*a}l.setXYZ(c,u,h,f)}return o.computeVertexNormals(),o}function Kc(s,t,e,i=1){const n=document.createElement("canvas");n.width=s,n.height=t;const r=n.getContext("2d");e(r,s,t);const a=new Yi(n);return a.wrapS=a.wrapT=ns,a.repeat.set(i,i),a.anisotropy=4,a}function Bx(s){const t=navigator.userAgent,e=/iPhone|iPad|iPod/i.test(t)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,i=/Android/i.test(t),n=window.matchMedia("(pointer: coarse)").matches,r="ontouchstart"in window||navigator.maxTouchPoints>0,a=i||e||n&&r||/Mobile|Tablet/i.test(t);let o="Unknown GPU";try{const h=s.getContext(),f=h.getExtension("WEBGL_debug_renderer_info");f&&(o=h.getParameter(f.UNMASKED_RENDERER_WEBGL)||o)}catch{}const l=/Mali-4|Mali-T|Adreno 3|Adreno 4|PowerVR|SwiftShader|llvmpipe|Software/i.test(o);let c=a?l?"low":"medium":l?"low":"high";navigator.hardwareConcurrency>=8&&!a&&!l&&(c="high"),navigator.hardwareConcurrency<=4&&a&&(c="low"),s.capabilities&&s.capabilities.maxTextureSize<=4096&&a&&(c="low");let u="DESKTOP / PC";return i?u="ANDROID MOBILE":e?u="APPLE MOBILE":a&&(u="MOBILE BROWSER"),{mobile:a,touch:r,isAndroid:i,isIOS:e,coarse:n,gpu:o,preset:c,platform:u,cores:navigator.hardwareConcurrency||4,ram:navigator.deviceMemory||"—",dpr:window.devicePixelRatio,ua:t}}function Ns(s){return s=Math.max(0,s|0),String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}const Rn=s=>s==="blue"?{base:4347234,base2:3490637,dark:2239280,accent:4956136,camo:3095874,metal:4869969}:{base:6833213,base2:5453103,dark:2892320,accent:15229263,camo:4272429,metal:4999751},Bo=1776666,li=3817281,qi=1452596;function aa(s,t,e,i,n,r,a=Bo){s.cyl(n,n,r,12,a,[t,e,i],[0,0,Math.PI/2]),s.cyl(n*.52,n*.52,r+.06,8,6974824,[t,e,i],[0,0,Math.PI/2]);for(let o=0;o<4;o++){const l=o*Math.PI/2;s.box(n*.5,.06,r+.04,2895146,[t,e+Math.sin(l)*n*.5,i+Math.cos(l)*n*.5])}}function Gx(){const s=document.createElement("canvas");s.width=32,s.height=64;const t=s.getContext("2d");t.fillStyle="#242522",t.fillRect(0,0,32,64),t.fillStyle="#3a3b36";for(let i=0;i<64;i+=16)t.fillRect(2,i,28,9);t.fillStyle="#151614";for(let i=8;i<64;i+=16)t.fillRect(5,i,5,3),t.fillRect(22,i,5,3);const e=new Yi(s);return e.wrapS=e.wrapT=ns,e.repeat.set(1,2),e}const Vx=Gx();function Hx(s){const t=Rn(s),e=new Xt,i=new Yt;i.add(be(3.3,.85,6.5,.96,.92,0),t.base,[0,1,0]),i.box(2.2,.42,5.2,t.dark,[0,.58,0]),i.add(be(3.05,.6,3.1,.82,.7,0,.06),t.base2,[0,1.55,-1.55],[-.13,0,0]),i.box(3.15,.55,2.4,t.base,[0,1.58,1.35]),i.box(2.7,.18,2.1,t.base2,[0,1.9,1.3]);for(let d=0;d<5;d++)i.box(2.2,.035,.08,t.dark,[0,2,.55+d*.32]);i.box(3.95,.16,6.6,t.base2,[0,1.42,0]),i.box(3.95,.5,.28,t.base2,[0,1.18,-3.2]);for(const d of[-1,1])i.box(.12,.55,4.6,t.base2,[d*1.85,1.15,.4]),i.box(.2,.9,1.5,t.dark,[d*1.62,1.85,1.95]),i.box(.5,.25,.8,t.camo,[d*1.6,2.15,1.2]);for(const d of[-1,1]){i.box(.68,.92,6.8,t.dark,[d*1.65,.7,0]);for(let p=0;p<6;p++)aa(i,d*1.65,.62,-2.4+p*.96,.38,.78);i.cyl(.42,.42,.5,10,t.dark,[d*1.65,1.15,-2.9],[0,0,Math.PI/2]),i.cyl(.42,.42,.5,10,t.dark,[d*1.65,1.15,2.9],[0,0,Math.PI/2])}for(const d of[-1,1])i.box(.28,.18,.1,16774354,[d*.95,1.28,-3.24]),i.box(.2,.2,.3,t.dark,[d*1.1,1.02,-3.28]),i.box(.1,.5,.1,t.metal,[d*1.35,1.15,3.3]);i.box(.16,.9,.16,2435625,[.9,2.4,2.2]);const n=i.mesh(jt());e.add(n);const r=[];for(const d of[-1,1]){const p=new se(new Oe(.62,.78,6.55),new Ye({map:Vx,color:10132114,roughness:.95,metalness:.05}));p.position.set(d*1.65,.55,0),p.castShadow=!0,e.add(p),r.push(p)}const a=new Xt;a.position.set(0,1.92,.1);const o=new Yt;o.add(be(2.55,.72,2.9,.78,.74,.05,.05),t.base,[0,.42,0]),o.box(2.3,.45,1.6,t.base2,[0,.28,-1.42]),o.box(2,.3,.9,t.base,[0,.3,1.5]),o.box(1.9,.28,.55,t.base2,[0,.45,1.85]),o.add(be(2.2,.5,1,.75,.25,0),t.base2,[0,.4,-1.8],[.08,0,0]),o.cyl(.5,.55,.28,10,t.base2,[-.45,.88,.35]),o.cyl(.46,.46,.08,10,t.dark,[-.45,1.03,.35]),o.box(.5,.06,.3,t.dark,[-.45,1.09,.35]),o.cyl(.34,.34,.06,8,t.dark,[.55,.79,.2]),o.box(.07,.07,.95,li,[-.45,1.2,-.3]),o.box(.16,.16,.3,t.dark,[-.45,1.22,.1]),o.cyl(.05,.05,.5,6,li,[-.45,1.26,-.9],[Math.PI/2,0,0]);for(const d of[-1,1])for(let p=0;p<3;p++)o.cyl(.075,.075,.34,6,t.dark,[d*.9,.62,-.9-p*.16],[.6,0,0]);o.box(.035,1.1,.035,2040866,[.95,1.15,.9]),o.box(.035,.8,.035,2040866,[-.9,1.1,1]),o.box(1.25,.1,.06,t.accent,[0,.68,-1.85]),o.box(.55,.38,.05,t.dark,[.62,.34,1.76]),o.box(.35,.08,.06,14276292,[.62,.42,1.79]),o.box(.35,.08,.06,14276292,[.62,.3,1.79]);const l=o.mesh(jt());a.add(l);const c=new Xt;c.position.set(0,.42,-1.9);const u=new Yt;u.cyl(.105,.13,3.7,10,t.metal,[0,0,-1.8],[Math.PI/2,0,0]),u.cyl(.16,.16,.55,10,t.dark,[0,0,-3.55],[Math.PI/2,0,0]),u.box(.22,.22,.5,t.base2,[0,0,-.4]),u.box(.12,.12,.4,1975074,[0,.16,-2.3]);const h=u.mesh(jt());c.add(h),a.add(c),e.add(a);const f=new eu(16756832,0,30,2);return f.position.set(0,2.3,-5.2),e.add(f),e.userData.dims={w:3.9,h:2.9,l:7.2},{group:e,turret:a,barrel:c,tracks:r,muzzle:f,name:"M1A3 ABRAMS",type:"tank",role:"MBT",hp:900,speed:13,reverse:6,accel:5,seats:2,markerY:3.4,camOffset:[0,3.4,10],cockpit:[0,2.62,.5],exit:[0,1.2,3.8],weapon:{name:"120MM SMOOTHBORE",dmg:260,splash:8,cooldown:3.2,ammo:20,cal:"cannon"}}}function Wx(s){const t=Rn(s),e=new Xt,i=new Yt;i.add(be(2.6,1.35,6.2,.9,.82,0,.05),t.base,[0,1.5,0]),i.add(be(2.4,.5,1.7,.85,.5,0),t.base2,[0,2.1,-2.35],[-.1,0,0]),i.box(2.65,.5,4.4,t.base2,[0,.9,0]),i.box(2.5,.16,5.9,t.dark,[0,2.18,0]),i.box(1.55,.42,.05,qi,[0,1.85,-3],[-.13,0,0]);for(const o of[-1,1])i.box(.05,.36,1.2,qi,[o*1.3,1.8,-1.75]),i.box(.06,.5,2.2,qi,[o*1.32,1.62,.7]),i.box(.4,.3,.1,16773312,[o*.8,1.45,-3.12]),i.box(.07,.05,1.4,t.metal,[o*1.32,1.98,.7]),i.box(.4,.1,.7,t.camo,[o*1.05,2.3,1.6]);i.box(1.7,1.15,.12,t.base2,[0,1.5,3.15]),i.box(.05,1,.05,t.dark,[0,1.5,3.22]),i.box(2.1,.12,1.3,t.dark,[0,.55,3.55],[.35,0,0]),i.cyl(.38,.38,.06,8,t.dark,[0,2.3,-1.3]),i.cyl(.32,.32,.06,8,t.dark,[.7,2.3,.5]),i.box(.06,.5,.06,2106661,[-.8,2.7,-.8]);for(const o of[-1,1])for(let l=0;l<3;l++)aa(i,o*1.32,.62,-1.9+l*1.9,.58,.4);i.box(.12,.6,3.9,t.camo,[1.33,1.2,.2]),i.box(.12,.6,3.9,t.camo,[-1.33,1.2,.2]);const n=i.mesh(jt());e.add(n);const r=new Xt;r.position.set(0,2.3,-.8);const a=new Yt;return a.cyl(.42,.46,.24,8,t.base2,[0,.05,0]),a.box(.42,.34,.55,t.dark,[0,.3,-.1]),a.cyl(.055,.07,1.35,7,li,[0,.3,-1],[Math.PI/2,0,0]),a.box(.15,.12,.4,t.dark,[0,.3,.2]),a.sphere(.06,7128575,[.12,.38,-.55],5),r.add(a.mesh(jt())),e.add(r),e.userData.dims={w:2.9,h:2.6,l:6.7},{group:e,turret:r,name:"M1126 STRYKER",type:"apc",role:"APC",hp:460,speed:19,reverse:9,accel:8,seats:8,markerY:3.2,camOffset:[0,3,9],cockpit:[0,2.35,-1.6],exit:[0,1.2,3.8],wheels:[],weapon:{name:"M2 .50 CAL",dmg:26,splash:0,cooldown:.11,ammo:400,cal:"mg"}}}function Xx(s){const t=Rn(s),e=new Xt,i=new Yt;i.box(1.05,.35,5.6,t.dark,[0,.62,0]),i.box(2.35,1.25,2.1,t.base,[0,1.5,-1.85]),i.add(be(2.2,.35,.8,.9,.7,0),t.base2,[0,2.16,-2.55],[-.1,0,0]),i.box(1.95,.52,.05,qi,[0,1.92,-2.92],[-.1,0,0]);for(const r of[-1,1])i.box(.05,.48,.95,qi,[r*1.18,1.85,-1.9]),i.box(.18,.22,.1,16773312,[r*.78,1.2,-2.93]),i.box(.08,.9,.08,li,[r*1.18,1.35,-2.55]),i.box(.26,.14,.1,t.dark,[r*1.18,1.85,-2.55]),i.box(.5,.5,.5,t.camo,[r*1.22,.98,-1.2]);i.box(2.05,.12,2,t.dark,[0,2.12,-1.75]),i.box(2.4,.5,3.7,t.base2,[0,1.22,1.35]),i.box(2.3,.12,3.6,t.dark,[0,.95,1.35]),i.add(be(2.35,1.35,3.55,.92,.92,0),5068102,[0,2,1.35]);for(let r=0;r<4;r++)i.box(2.38,.04,.06,3751983,[0,1.5+r*.25,1.35]);for(const r of[-1,1])i.box(.1,.9,.1,t.metal,[r*1.13,1.45,-.2]),i.box(.1,.9,.1,t.metal,[r*1.13,1.45,2.9]),i.box(.06,1.2,.06,2435624,[r*1.16,2.7,2.9]);i.box(2.42,.08,.1,t.accent,[0,1.45,1.35]),i.box(.5,.3,.06,14210501,[.7,1.3,2.98]);for(const r of[-1,1])for(let a=0;a<3;a++)aa(i,r*1.12,.6,-2.2+a*1.85,.6,.38);i.cyl(.36,.36,.8,8,t.dark,[0,1.05,3.1]);const n=i.mesh(jt());return e.add(n),e.userData.dims={w:2.6,h:3,l:6.3},{group:e,turret:null,name:"M1083 MTV",type:"truck",role:"TRANSPORT",hp:260,speed:23,reverse:10,accel:9,seats:8,markerY:3.4,camOffset:[0,3.4,10],cockpit:[0,2,-1.8],exit:[1.8,1.2,0],weapon:{name:"M240B LMG",dmg:18,splash:0,cooldown:.1,ammo:300,cal:"mg"}}}function qx(s){const t=Rn(s),e=new Xt,i=new Yt;i.box(2,.35,3.4,t.base,[0,.88,0]),i.add(be(1.9,.35,1.2,.85,.9,0),t.base2,[0,1.15,-1.3]),i.box(1.4,.55,1.2,t.dark,[0,1.3,.2]),i.box(1.25,.5,.05,qi,[0,1.42,-1.75],[-.18,0,0]),i.box(.55,.1,.55,t.dark,[0,1.05,-.1]);for(const a of[-1,1])i.box(.1,.5,.1,t.metal,[a*.9,1.35,-.6]),i.box(.08,1.2,.08,li,[a*.92,1.9,-.05]),i.box(.4,.15,.1,16773312,[a*.72,1,-1.9]);i.box(1.5,.08,.1,t.accent,[0,.98,1.65]);const n=new Xt;n.position.set(-.2,1.4,.55);const r=new Yt;r.cyl(.08,.09,.05,6,t.dark,[0,0,0]),r.cyl(.04,.05,1.15,6,li,[0,.12,-.55],[Math.PI/2,0,0]),r.box(.16,.14,.3,t.dark,[0,.12,-.05]),n.add(r.mesh(jt())),e.add(n);for(const a of[-1,1])for(const o of[-1.25,1.25])aa(i,a*1.02,.62,o,.5,.36);return e.add(i.mesh(jt())),e.userData.dims={w:2.4,h:2.1,l:4.4},{group:e,turret:n,name:"M-GATOR RECON",type:"buggy",role:"RECON",hp:170,speed:26,reverse:12,accel:12,seats:3,markerY:2.5,camOffset:[0,2.6,7],cockpit:[0,1.7,-.4],exit:[1.4,.8,0],weapon:{name:"M2 .50 CAL",dmg:24,splash:0,cooldown:.12,ammo:250,cal:"mg"}}}function Kr(s,t="fighter"){const e=Rn(s),i=new Xt,n=new Yt,r=t==="attack";n.add(be(1.55,1.25,7.4,.7,.68,0,.12),e.base,[0,0,.4]),n.add(be(1.2,.9,3,.5,.35,0),e.base2,[0,-.02,-4.4]),n.add(be(.75,.55,1.6,.3,.2,0),e.base2,[0,-.02,-6]),n.cone(.28,1.1,8,e.dark,[0,-.02,-7.2],[-Math.PI/2,0,0]);const a=new se(new Fe(.62,12,8,0,Math.PI*2,0,Math.PI/2),$r({color:2835280,opacity:.55}));a.scale.set(.8,.85,1.9),a.position.set(0,.62,-2.1),i.add(a),n.box(.95,.12,1.2,e.dark,[0,.52,-1.2]),n.sphere(.18,11108960,[0,.45,-2.3],6,[1,1.1,1]),n.sphere(.21,3159600,[0,.52,-2.28],6,[1,.9,1.05]);const o=new Yh;o.moveTo(0,2.6),o.lineTo(r?5.6:4.9,.4),o.lineTo(r?5.6:4.9,-.6),o.lineTo(0,-1.9),o.closePath();const l=new ll(o,{depth:.16,bevelEnabled:!1});l.rotateX(-Math.PI/2),l.translate(0,.05,0);const c=l,u=l.clone();u.scale(-1,1,1),n.add(c,e.base,[0,0,.8]),n.add(u,e.base,[0,0,.8]),n.box(4,.02,.12,e.accent,[2.4,.09,-.45],[0,-.18,0]),n.box(4,.02,.12,e.accent,[-2.4,.09,-.45],[0,.18,0]),n.box(.8,.16,2.4,e.base2,[.65,.1,-2],[0,0,.1]),n.box(.8,.16,2.4,e.base2,[-.65,.1,-2],[0,0,-.1]);for(const x of[-1,1])n.add(be(.12,1.5,1.7,.3,.4,0),e.base2,[x*.62,.9,2.4],[-.25,0,x*.35]),n.add(be(.1,.55,1.35,.6,.5,0),e.base2,[x*1.5,.1,2.9],[0,0,x*.1]);n.box(1.3,.1,1.6,e.base2,[0,.68,2.2]);for(const x of[-1,1])n.add(be(.55,.65,2.2,.8,.7,0),e.base2,[x*.9,-.1,-1]),n.box(.5,.45,.15,1119766,[x*.9,-.1,-2.1]);for(const x of[-1,1])n.cyl(.42,.48,1.1,10,e.metal,[x*.48,-.05,4.4],[Math.PI/2,0,0]),n.cyl(.34,.34,.2,10,1185044,[x*.48,-.05,4.98],[Math.PI/2,0,0]);for(const x of[-1,1])for(let g=0;g<2;g++){const m=.2+g*1.2;n.box(.12,.25,1,e.dark,[x*2.3,-.18,m]),n.cyl(.11,.11,1.9,7,14211279,[x*2.3,-.34,m-.2],[Math.PI/2,0,0]),n.cone(.11,.4,7,11814202,[x*2.3,-.34,m-1.35],[-Math.PI/2,0,0]),n.box(.4,.04,.4,10132882,[x*2.3,-.34,m+.4])}if(r)for(const x of[-1,1])n.cyl(.24,.24,2.2,8,e.base2,[x*1.5,-.4,.2],[Math.PI/2,0,0]);const h=new se(new Fe(.09,6,4),new ei({color:16724770}));h.position.set(-4.85,.12,.2),i.add(h);const f=new se(new Fe(.09,6,4),new ei({color:3407718}));f.position.set(4.85,.12,.2),i.add(f);const d=new Xt,p=new Yt;p.box(.09,.75,.09,li,[0,-.75,-4.2]),p.cyl(.26,.26,.18,8,Bo,[0,-1.15,-4.2],[0,0,Math.PI/2]);for(const x of[-1,1])p.box(.08,.65,.08,li,[x*.8,-.7,1.2]),p.cyl(.3,.3,.2,8,Bo,[x*.8,-1.05,1.2],[0,0,Math.PI/2]);return d.add(p.mesh(jt())),i.add(d),n.box(1.15,.08,.35,14276812,[0,.3,1.25]),n.box(.55,.22,.05,e.dark,[0,-.35,-1]),i.add(n.mesh(jt())),i.userData.dims={w:r?11.4:10,h:2.6,l:15},{group:i,gear:d,canopy:a,navL:h,navR:f,name:r?"A-9 WARDEN":"F/A-27 VECTOR",type:"jet",role:r?"ATTACK":"FIGHTER",hp:320,speed:95,maxSpeed:r?82:115,stall:34,accel:16,seats:1,markerY:3,camOffset:[0,5,15],cockpit:[0,.75,-2.15],exit:[0,1.3,0],weapon:{name:"20MM CANNON",dmg:32,splash:1.4,cooldown:.085,ammo:500,cal:"cannon"}}}function pu(s,t="transport"){const e=Rn(s),i=new Xt,n=new Yt;n.add(be(2.15,1.7,4.1,.82,.72,0,.08),e.base,[0,.35,-.4]),n.add(be(1.85,.8,1.9,.7,.4,0),e.base2,[0,.55,-2.5],[-.12,0,0]),n.sphere(.85,e.base2,[0,.5,-2.55],10,[.95,.8,.8]);const r=new se(new Fe(.92,12,8,0,Math.PI*2,0,Math.PI/2.2),$r({opacity:.5}));r.scale.set(1.02,1,1.15),r.position.set(0,.58,-2.7),i.add(r),n.box(1.75,.1,.8,e.dark,[0,1.18,-1.8]),n.cyl(.22,.34,4.8,8,e.base,[0,.55,3.9],[Math.PI/2,0,0]),n.add(be(.28,1.45,.9,.5,.8,0),e.base2,[0,.95,6.3],[-.2,0,0]),n.box(1.5,.12,.7,e.base2,[0,.45,6.2]),n.cyl(.05,.05,1.2,6,1842974,[0,2.05,6.4],[Math.PI/2,0,0]);for(const d of[-1,1])n.box(.1,.1,3.7,li,[d*.95,-1,-.2]),n.box(.09,.55,.09,li,[d*.72,-.72,-1.3]),n.box(.09,.55,.09,li,[d*.72,-.72,.9]),n.box(.14,.14,1,e.dark,[d*.95,-.98,-.9]);n.box(1.5,.62,2.1,e.base2,[0,1.35,.6]),n.cyl(.24,.28,.9,8,e.dark,[-.5,1.6,1.5],[Math.PI/2,0,0]),n.cyl(.24,.28,.9,8,e.dark,[.5,1.6,1.5],[Math.PI/2,0,0]);for(const d of[-1,1])n.box(.05,.8,1.5,2503482,[d*1.06,.55,.1]),n.box(.06,.75,1.1,$r({opacity:.5}).name||1714739,[d*1.08,.62,-1.2]),n.box(.12,.8,1.1,e.metal,[d*1.08,.18,-1.9]);for(const d of[-1,1]){n.box(.12,.18,1,e.dark,[d*1.15,-.1,.2]),n.cyl(.22,.22,1.2,8,e.dark,[d*1.35,-.3,.2],[Math.PI/2,0,0]);for(let p=0;p<4;p++)n.cyl(.045,.045,.15,5,1842202,[d*1.35+Math.cos(p)*.1,-.3+Math.sin(p)*.1,-.42],[Math.PI/2,0,0])}const a=new Xt;a.position.set(0,1.9,.4);const o=new Yt;o.cyl(.16,.2,.35,8,e.dark,[0,0,0]);for(let d=0;d<4;d++){const p=d*Math.PI/2;o.box(.16,.045,6.4,2501161,[Math.sin(p)*3.2,0,Math.cos(p)*3.2],[0,p,0]),o.box(.2,.06,.5,e.accent,[Math.sin(p)*5.7,.02,Math.cos(p)*5.7],[0,p,0])}a.add(o.mesh(jt())),i.add(a);const l=new Xt;l.position.set(.22,.95,6.55);const c=new Yt;for(let d=0;d<3;d++)c.box(.05,1.5,.16,2435368,[0,0,0],[d*Math.PI/3,0,0]);l.add(c.mesh(jt())),i.add(l);const u=new se(new Fe(.09,6,4),new ei({color:16724770}));u.position.set(1.1,.25,-1),i.add(u);const h=new se(new Fe(.09,6,4),new ei({color:3407718}));h.position.set(-1.1,.25,-1),i.add(h);const f=new se(new Fe(.07,6,4),new ei({color:16733491}));return f.position.set(0,1.72,1),i.add(f),i.add(n.mesh(jt())),i.userData.dims={w:3,h:3.4,l:12},{group:i,rotor:a,tailRotor:l,glass:r,beacon:f,name:"UH-60 BLACKHAWK",type:"heli",role:"TRANSPORT",hp:380,speed:48,accel:9,seats:6,markerY:3.8,camOffset:[0,4.2,15],cockpit:[0,1,-2.4],exit:[2,1,0],weapon:{name:"M134 MINIGUN",dmg:20,splash:0,cooldown:.07,ammo:600,cal:"mg"}}}function mu(s,t="patrol"){const e=Rn(s),i=new Xt,n=new Yt,r=t==="landing";if(r){n.add(be(3.1,1.3,8.8,.95,.95,0),e.base,[0,.4,0]),n.box(3.2,.8,3.4,e.base2,[0,1.1,2.2]),n.box(2.4,1.2,1.6,e.base,[0,1.8,3.4]),n.box(2.1,.45,.05,qi,[0,1.95,4.2]),n.box(2.8,.12,2,e.dark,[0,1.55,-.8]),n.box(3,.08,.1,e.accent,[0,1,-4.2]);for(const a of[-1,1])n.box(.1,.5,3.2,e.metal,[a*1.6,1.05,1])}else{n.add(be(2.6,.9,8.2,.78,.5,0),e.base,[0,.45,.6]),n.add(be(1.8,.8,3,.7,.55,0),e.base2,[0,.78,-3.3]),n.box(2.2,.5,2.8,e.base,[0,1.2,.3]),n.box(1.65,.68,1.55,e.base2,[0,1.72,.2]),n.box(1.35,.42,.06,qi,[0,1.85,-.58],[-.1,0,0]);for(const l of[-1,1])n.box(.06,.4,.9,qi,[l*.85,1.8,.25]);n.box(1.9,.1,1.9,e.base2,[0,2.12,.3]),n.cyl(.05,.05,2.2,5,li,[.5,2.7,.4]),n.cyl(.14,.14,.16,8,e.dark,[.5,3.6,.4]),n.box(2.4,.12,.3,e.accent,[0,.75,3.5]),n.box(.9,.55,.9,e.dark,[0,1.02,3.3]),n.box(.25,.5,.6,2239020,[0,1.45,3.3]);for(const l of[-1,1])n.box(.12,1,.12,li,[l*1.05,1.15,3]);n.cyl(.38,.42,.28,8,e.base2,[0,1.35,-1.9]),n.cyl(.05,.06,1.5,6,li,[0,1.5,-2.7],[Math.PI/2,0,0]),n.box(.18,.18,.3,e.dark,[0,1.45,-2.05]);for(let l=0;l<5;l++)n.box(1.2,.04,.6,15000018,[0,.95+l*.01,-1-l*.15]);n.box(2.3,.05,.8,2767418,[0,1.05,-2.25]);const a=new se(new Fe(.07,6,4),new ei({color:16724770}));a.position.set(1.2,1.1,-.4),i.add(a);const o=new se(new Fe(.07,6,4),new ei({color:3407718}));o.position.set(-1.2,1.1,-.4),i.add(o)}return i.add(n.mesh(jt())),i.userData.dims={w:r?3.4:2.8,h:2.6,l:r?9.2:8.8},{group:i,name:r?"LCU-9 LANDING CRAFT":"CB-90 PATROL BOAT",type:"boat",role:r?"LANDING":"NAVAL",hp:r?520:300,speed:r?15:28,accel:4,seats:r?10:4,markerY:3,camOffset:[0,4.5,13],cockpit:[0,2.2,.5],exit:[0,1.3,1.5],weapon:{name:"12.7MM NAVAL MG",dmg:24,splash:0,cooldown:.11,ammo:400,cal:"mg"}}}function Yx(s){s.traverse(t=>{t.isMesh&&t.material&&t.material.color&&!t.material.transparent&&(t.material=t.material.clone(),t.material.color.multiplyScalar(.22),t.material.roughness=.95,t.material.metalness=.05)})}function $x(){const s=new Yt;s.cyl(.15,.26,6.6,7,6967863,[0,3.3,0]);for(let i=0;i<5;i++)s.cyl(.24-i*.03,.27-i*.03,.42,7,6113586,[0,.4+i*1.25,0]);const t=s.merge(),e=new Yt;for(let i=0;i<8;i++){const n=i*Math.PI/4,r=2.8+i%3*.4;e.box(.5,.06,r,i%2?4156210:5012027,[Math.sin(n)*r*.42,-.18-i%2*.18,Math.cos(n)*r*.42],[.28*Math.cos(n),n,-.28*Math.sin(n)]),e.box(.18,.04,r*.7,5999167,[Math.sin(n)*r*.3,.1,Math.cos(n)*r*.3],[.5*Math.cos(n),n,-.5*Math.sin(n)])}for(let i=0;i<3;i++)e.sphere(.16,9071410,[Math.sin(i*2)*.25,-.2,Math.cos(i*2)*.25],5);return{trunk:t,leaves:e.merge()}}function Kx(){const s=new rl(1,0),t=s.attributes.position;for(let e=0;e<t.count;e++){const i=.72+Math.random()*.6;t.setXYZ(e,t.getX(e)*i,t.getY(e)*i*.7,t.getZ(e)*i)}return s.computeVertexNormals(),s}function Ga(s){const t=new Yt,e=[9067068,4152680,7040850,9202495],i=e[Math.floor(Math.random()*e.length)];t.box(2.4,2.5,6,i,[0,1.25,0]);for(let n=0;n<12;n++)t.box(.06,2.3,.08,3092266,[-1.18,1.25,-2.7+n*.48]);return t.box(2.42,.12,6.02,3815987,[0,2.46,0]),t.box(.5,.4,.08,14341826,[0,1.4,-3.02]),t.mesh(jt())}const nt={concrete:10197644,concrete2:8355700,darkCon:6250843,metal:5858154,metal2:4344657,green:4938313,green2:3753530,sand:10325606,rust:8014646,white:14144708,red:11946555,yellow:12032837,black:2106146,wood:7164725};function Mn(s,t,e,i,n=[0,0,0]){const r=new se(new Oe(s,t,e),$r({opacity:.55}));return r.position.set(i[0],i[1],i[2]),r.rotation.set(n[0],n[1],n[2]),r.castShadow=!1,r.receiveShadow=!0,r}function Va(s,t,e,i=0,n="blue"){const r=new Xt;r.position.set(t,0,e),r.rotation.y=i;const a=24,o=30,l=8,c=new Yt;c.box(a+3,.35,o+3,nt.concrete2,[0,.18,0]),c.box(a,.22,o,nt.darkCon,[0,.36,0]),c.box(.7,l,o,nt.green2,[-a/2,l/2,0]),c.box(.7,l,o,nt.green2,[a/2,l/2,0]),c.box(a,l,.7,nt.green,[0,l/2,-o/2]),c.box(a,l,.7,nt.green,[0,l/2,o/2]);const u=a/2+.5;for(let f=0;f<9;f++){const d=-Math.PI/2+f/9*Math.PI,p=-Math.PI/2+(f+1)/9*Math.PI,x=(d+p)/2,g=u*(p-d)*1.05;c.box(g,.34,o+1.6,f%2?4674122:5200464,[Math.sin(x)*u,l+Math.cos(x)*u,0],[0,0,-x])}for(const f of[-o/2+2,0,o/2-2])for(let d=0;d<8;d++){const p=-Math.PI/2+d/8*Math.PI;c.box(.25,1,.35,nt.metal2,[Math.sin(p)*u,l+Math.cos(p)*u,f],[0,0,-p])}c.box(a+1,.6,.8,nt.metal2,[0,l+.2,o/2]),c.box(.8,l,.8,nt.yellow,[-a/2+1,l/2,o/2+.1]),c.box(.8,l,.8,nt.yellow,[a/2-1,l/2,o/2+.1]),c.box(a-3,l-1,.1,1382936,[0,l/2,o/2-.2]),c.box(2.2,l-1.4,.2,2304549,[a/2-6,(l-1.4)/2+.3,o/2+.2]);for(let f=0;f<8;f++)c.box(1.1,.35,.12,f%2?nt.black:nt.yellow,[-a/2+2+f*2.2,l+.2,o/2+.35]);c.box(3,.15,8,15786928,[0,l-.6,-2]);const h=c.mesh(jt());return r.add(h),r.add(Mn(6,1.6,.2,[-a/2+6.5,l-1.4,o/2-.3])),s.addBuilding(r,{x:t,z:e,rot:i,hw:a/2+1,hd:o/2+1,hp:850,radius:20,name:"AIRCRAFT HANGAR"}),r}function Zx(s,t,e,i=0){const n=new Xt;n.position.set(t,0,e),n.rotation.y=i;const r=new Yt;r.box(9,.5,9,nt.concrete2,[0,.25,0]),r.box(7,12,7,nt.concrete,[0,6.2,0]),r.box(7.4,.4,7.4,nt.concrete2,[0,12.3,0]),r.box(5.5,4,5.5,nt.concrete,[0,14.4,0]),r.box(9.5,4,9.5,nt.metal2,[0,18.5,0]),r.box(9.9,.4,9.9,nt.concrete2,[0,20.6,0]);for(const l of[-1,1])r.box(.12,1,9.5,nt.metal,[l*4.8,21.1,0]),r.box(9.5,1,.12,nt.metal,[0,21.1,l*4.8]);r.cyl(.22,.3,13,6,nt.metal,[0,27,0]),r.cyl(.1,.12,8,5,nt.metal2,[0,36,0]),r.box(3.2,.25,.25,nt.metal,[0,33,0]),r.box(.15,.15,3.2,nt.metal,[0,30.5,0]),r.box(2.4,1.4,2.4,nt.metal2,[0,22.2,-2.2]),r.box(.55,.4,2.4,nt.metal,[0,23.4,-2.2]);for(let l=0;l<12;l++)r.box(2.6,.18,1.1,nt.metal,[3.9,.8+l*.9,3.2-l*.12]);const a=r.mesh(jt());n.add(a);for(const[l,c,u]of[[1,0,0],[-1,0,0],[0,1,Math.PI/2],[0,-1,Math.PI/2]]){const h=Mn(9,2.4,.25,[l*4.5,18.6,c*4.5],[0,u,0]);n.add(h)}const o=new se(new Fe(1.6,14,7,0,Math.PI*2,0,Math.PI/2.7),new Ye({color:13224120,side:ri,roughness:.6}));return o.rotation.x=-1.1,o.position.set(2.4,21.8,0),n.add(o),s.addBuilding(n,{x:t,z:e,rot:i,hw:5,hd:5,hp:700,radius:12,name:"CONTROL TOWER"}),n}function Zc(s,t,e,i=0,n=1){const r=new Xt;r.position.set(t,0,e),r.rotation.y=i,r.scale.setScalar(n);const a=new Yt,o=22,l=14,c=7;a.box(o+2,.5,l+2,nt.concrete2,[0,.25,0]),a.box(o,c,l,6975076,[0,c/2,0]),a.box(o+1,.4,l*.62,nt.metal2,[0,c+1.45,-l*.25],[.28,0,0]),a.box(o+1,.4,l*.62,nt.metal2,[0,c+1.45,l*.25],[-.28,0,0]),a.box(o+1.2,.2,.5,nt.metal,[0,c+2.8,0]);for(let h=0;h<10;h++)a.box(.2,c-.5,.15,5922645,[-o/2+1+h*2.2,c/2,l/2+.05]);for(let h=0;h<2;h++){a.box(4.4,4.4,.18,4080965,[-5.5+h*11,2.4,l/2+.1]);for(let f=0;f<7;f++)a.box(4.2,.1,.22,5857376,[-5.5+h*11,.7+f*.55,l/2+.2]);a.box(4.8,.5,.3,nt.yellow,[-5.5+h*11,4.9,l/2+.12])}a.box(o-2,.8,.2,nt.metal2,[0,5.8,l/2+.1]);for(let h=0;h<4;h++)a.box(1.2,.7,.1,2896693,[-6+h*4,6.2,l/2+.2]);a.box(2.8,3.1,.2,4015172,[o/2-4,1.8,l/2+.15]),a.cyl(.3,.3,5,6,nt.metal,[o/2+.2,4,-3]),a.box(1.4,1.2,1,nt.concrete,[-o/2+3,c-.5,2]),a.box(5.2,1.4,.12,3029562,[0,c+.2,l/2+.1]),a.box(4.6,.12,.14,nt.white,[0,c+.5,l/2+.18]),a.box(3.4,.12,.14,nt.white,[0,c+.2,l/2+.18]);const u=a.mesh(jt());return r.add(u),r.add(Mn(3,1.1,.2,[-o/2-.05,4.2,0],[0,Math.PI/2,0])),s.addBuilding(r,{x:t,z:e,rot:i,hw:(o/2+1)*n,hd:(l/2+1)*n,hp:600,radius:18,name:"HARBOR WAREHOUSE"}),r}function Tr(s,t,e,i=0){const n=new Xt;n.position.set(t,0,e),n.rotation.y=i;const r=new Yt,a=17,o=9,l=4.4;r.box(a+2,.45,o+2,nt.concrete2,[0,.22,0]),r.box(a,l,o,8026216,[0,l/2,0]),r.box(a+1,.4,o*.65,5986896,[0,l+1.1,-1.9],[.32,0,0]),r.box(a+1,.4,o*.65,5986896,[0,l+1.1,1.9],[-.32,0,0]),r.box(a,.2,o,4144694,[0,l+.05,0]);for(let u=0;u<5;u++)r.box(1.5,1.2,.18,2306612,[-6+u*3,2.4,o/2+.05]),r.box(1.7,.12,.3,nt.white,[-6+u*3,1.7,o/2+.12]),r.box(.12,1.35,.25,2896693,[-6+u*3,2.4,o/2+.13]);r.box(1.5,3,.18,3817534,[0,1.5,o/2+.07]),r.box(2,.2,.8,nt.concrete,[0,.3,o/2+.5]),r.box(1.2,.7,.7,9079676,[a/2-2,l+.8,0]),r.cyl(.16,.16,4,5,nt.metal,[a/2-.6,l+1.6,-3]),r.box(2.2,.5,.7,4869959,[-a/2+2,l+.8,1.5]),r.box(2.2,.16,.6,nt.concrete2,[0,.1,o/2+.8]);const c=r.mesh(jt());return n.add(c),s.addBuilding(n,{x:t,z:e,rot:i,hw:a/2+1,hd:o/2+1,hp:450,radius:13,name:"BARRACKS"}),n}function xn(s,t,e,i=0,n=1){const r=new Xt;r.position.set(t,0,e),r.rotation.y=i,r.scale.setScalar(n);const a=new Yt;a.box(4.8,.12,7.8,nt.darkCon,[0,.06,0]),a.box(4.2,1.2,7.2,7039569,[0,.6,0]),a.box(4.8,.18,4.1,5593669,[0,2,-1.9],[0,0,0]),a.box(4.8,.18,4.1,5593669,[0,2,1.9],[0,0,0]),a.box(4.9,.14,4.5,6975572,[0,2.55,-1.75],[.55,0,0]),a.box(4.9,.14,4.5,6975572,[0,2.55,1.75],[-.55,0,0]),a.box(4.9,.14,.16,4869948,[0,3.55,0]),a.box(1.4,1.9,.15,2830119,[0,1.05,3.58]),a.box(2.2,.13,.15,nt.white,[0,1.65,3.66]),a.box(.12,.55,.15,nt.red,[-.35,1.75,3.67]),a.box(.45,.13,.15,nt.red,[-.35,1.75,3.67]),a.box(.35,.55,.2,nt.metal,[2.1,1.4,3.4]);const o=a.mesh(jt());return r.add(o),s.addBuilding(r,{x:t,z:e,rot:i,hw:2.6*n,hd:4.1*n,hp:120,radius:7,name:"FIELD TENT"}),r}function vn(s,t,e,i=0){const n=new Xt;n.position.set(t,0,e),n.rotation.y=i;const r=new Yt;r.box(5,.4,5,nt.concrete2,[0,.2,0]);for(const o of[-1,1])for(const l of[-1,1])r.box(.32,8,.32,nt.wood,[o*1.7,4,l*1.7]),r.box(.12,.12,4.2,nt.wood,[o*1.7,5.2,0],[0,0,.5]);r.box(4.2,.3,4.2,nt.wood,[0,8,0]),r.box(4,.14,4,nt.metal2,[0,8.2,0]),r.box(3.5,2.5,3.5,6053967,[0,9.6,0]),r.box(4,.25,4,4146236,[0,10.95,0]),r.box(4.2,.12,4.2,5001543,[0,11.4,0],[.12,0,0]),r.box(.2,.5,3.6,nt.sand,[0,8.5,1.7]),r.box(3.6,.5,.2,nt.sand,[1.7,8.5,0]),r.box(.15,8,.15,nt.metal,[2.6,4,1.5]);for(let o=0;o<10;o++)r.box(1.3,.12,.25,nt.metal,[2.6,1+o*.72,1.5]);r.box(.1,2.4,.1,nt.metal,[1.8,11,1.8]);const a=r.mesh(jt());return n.add(a),n.add(Mn(2.8,.8,.15,[0,9.9,1.78])),n.add(Mn(.15,.8,2.8,[1.78,9.9,0])),n.add(Mn(2.8,.8,.15,[0,9.9,-1.78])),s.addBuilding(n,{x:t,z:e,rot:i,hw:2.8,hd:2.8,hp:240,radius:6,name:"WATCHTOWER"}),n}function Ar(s,t,e,i=0,n=1){const r=new Xt;r.position.set(t,0,e),r.rotation.y=i,r.scale.setScalar(n);const a=new Yt;a.box(5,.6,5,nt.concrete2,[0,.3,0]),a.box(2.2,2.8,2.2,nt.metal2,[0,1.9,0]),a.box(1,1.6,1,6055016,[0,3.9,0]),a.cyl(.16,.22,6.5,7,nt.metal,[0,7.5,0]),a.box(2.2,2.6,.5,4936792,[0,4.1,1.1]),a.box(.6,.5,.7,nt.darkCon,[0,9.2,0]),a.box(5.5,.12,.18,nt.metal,[0,10.2,0]),a.box(.18,.12,3.2,nt.metal,[0,10.2,0]);const o=a.mesh(jt());r.add(o);const l=new Xt,c=new Yt;return c.add(new Fe(2.5,18,9,0,Math.PI*2,0,Math.PI/2.8),12172722,[0,0,0]),c.cyl(.08,.12,2.3,6,nt.metal,[0,-.6,0]),l.add(c.mesh(jt())),l.position.set(0,10.5,0),l.rotation.x=-1.05,r.add(l),s.radars=s.radars||[],s.radars.push(l),a.box(2.4,.5,.1,nt.yellow,[0,1.5,1.2]),a.box(2.4,.5,.1,nt.red,[0,1.5,-1.2]),s.addBuilding(r,{x:t,z:e,rot:i,hw:3,hd:3,hp:300,radius:8,name:"RADAR STATION"}),r}function Ms(s,t,e,i=1){const n=new Xt;n.position.set(t,0,e),n.scale.setScalar(i);const r=new Yt,a=4.2,o=7;r.cyl(a+.6,a+.6,.4,18,nt.concrete2,[0,.2,0]),r.cyl(a,a,o,20,10723988,[0,o/2+.4,0]),r.sphere(a,11052952,[0,o+.3,0],20,[1,.32,1]),r.cyl(a+.12,a+.12,.18,20,6974562,[0,o*.28,0]),r.cyl(a+.12,a+.12,.18,20,6974562,[0,o*.72,0]);for(let c=0;c<18;c++)r.box(1,.6,.1,c%2?nt.yellow:nt.black,[Math.cos(c/18*6.28)*a,5.5,Math.sin(c/18*6.28)*a],[0,-c/18*6.28,0]);for(let c=0;c<12;c++)r.box(.7,.1,.12,6974562,[-a-.02,.8+c*.58,0],[0,0,0]);r.box(.1,7.2,.12,6974562,[-a-.28,4,0]),r.box(.1,7.2,.12,6974562,[-a+.28,4,0]),r.cyl(.28,.28,10,8,8027248,[0,.8,-a-2.5],[Math.PI/2,0,0]),r.cyl(.28,.28,5,8,8027248,[0,.8,-a-7.4]),r.box(1.2,1.2,1.2,nt.metal,[0,.9,-a-7.6]),r.box(2.4,.5,.1,nt.white,[0,6.4,-a-.15]);const l=r.mesh(jt());return n.add(l),s.addBuilding(n,{x:t,z:e,hw:a+1,hd:a+1,hp:380,radius:10,name:"FUEL DEPOT"}),n}function Jc(s,t,e,i=0){const n=new Xt;n.position.set(t,0,e),n.rotation.y=i;const r=new Yt;r.box(6,1,6,nt.concrete2,[0,.5,0]);const a=20;for(const l of[-1,1])for(const c of[-1,1])r.box(.28,a,.28,nt.yellow,[l*1.2,a/2+.5,c*1.2]);for(let l=0;l<8;l++)r.box(2.4,.16,.16,nt.yellow,[0,2+l*2.4,1.2],[0,0,.5]),r.box(2.4,.16,.16,nt.yellow,[0,2+l*2.4,-1.2],[0,0,-.5]),r.box(.16,.16,2.4,nt.yellow,[1.2,2+l*2.4,0],[.5,0,0]),r.box(.16,.16,2.4,nt.yellow,[-1.2,2+l*2.4,0],[-.5,0,0]);r.box(4.2,3,3.4,5200478,[0,a+1.8,0]),r.box(3,1.3,2.4,2897980,[0,a+2.2,1.5]),r.box(1.4,.8,24,nt.yellow,[0,a+4.2,9],[-.13,0,0]),r.box(1,.5,22,3817275,[0,a+4.55,9],[-.13,0,0]),r.box(4,2.2,3,4935497,[0,a+3.5,-3.5]),r.cyl(.06,.06,12,4,2238502,[0,a+1,15],[0,0,0]),r.box(1,.8,1,2896693,[0,a-4.2,18]),r.box(1.6,.2,.2,nt.yellow,[0,a+4,21]),r.box(.2,2,.2,nt.metal,[0,a+5.2,0]);const o=r.mesh(jt());return n.add(o),s.addBuilding(n,{x:t,z:e,rot:i,hw:4,hd:4,hp:550,radius:12,name:"HARBOR CRANE"}),n}function Si(s,t,e,i,n,r=3,a=!0){const o=new Xt,l=new Yt,c=i-t,u=n-e,h=Math.hypot(c,u),f=Math.atan2(c,u),d=Math.max(2,Math.round(h/.8));for(let x=0;x<r;x++)for(let g=0;g<d;g++){const m=(g+.5)/d,v=t+c*m,M=e+u*m,y=s.groundAt(v,M)+.25+x*.38,T=x%2*.3;l.box(.8,.4,.42,x%2?9602143:8878680,[v+Math.sin(f)*T,y,M+Math.cos(f)*T],[.05,f+(g%3-1)*.08,.04])}const p=l.mesh(jt());return p.receiveShadow=!0,o.add(p),s.scene.add(o),a&&s.addCollider((t+i)/2,(e+n)/2,.55,h/2,f),o}function Jx(s,t,e,i,n=14,r=2.4){for(let a=0;a<n;a++){if(a<r||a>n-r)continue;const o=a/n*Math.PI*2,l=(a+1)/n*Math.PI*2;Si(s,t+Math.cos(o)*i,e+Math.sin(o)*i,t+Math.cos(l)*i,e+Math.sin(l)*i,2,!1)}}function Qc(s,t,e,i,n=20,r=0,a=5.5){const o=new Xt;o.position.set(t,0,e),o.rotation.y=r;const l=new Yt;l.box(n,.5,i,nt.concrete,[0,a,0]),l.box(n+.6,.6,.5,nt.concrete2,[0,a-.1,-i/2]),l.box(n+.6,.6,.5,nt.concrete2,[0,a-.1,i/2]);for(let u=0;u<Math.ceil(i/10);u++)for(const h of[-1,1])l.cyl(.55,.65,a+4,8,7039840,[h*n/2-h*1.5,(a-3)/2,-i/2+5+u*10]);for(let u=0;u<Math.ceil(i/5);u++)l.box(n,.08,.1,8223855,[0,a+.3,-i/2+2.5+u*5]);for(let u=0;u<4;u++)l.cyl(.35,.4,.9,8,nt.black,[-n/2+2,a+.7,-i/2+10+u*(i-20)/3]),l.cyl(.35,.4,.9,8,nt.black,[n/2-2,a+.7,-i/2+10+u*(i-20)/3]);for(let u=0;u<3;u++)l.box(2.2,1.6,1.4,u%2?nt.rust:nt.green2,[-n/2+3,a+1.1,2+u*3],[0,.2*u,0]);const c=l.mesh(jt());return o.add(c),s.scene.add(o),s.addSurface(t,e,n/2,i/2,a+.28,r),o}function Qx(s,t,e,i,n,r=5.2){const a=(t+i)/2,o=(e+n)/2,l=Math.hypot(i-t,n-e),c=Math.atan2(i-t,n-e),u=new Xt;u.position.set(a,0,o),u.rotation.y=c;const h=new Yt;h.box(10,.7,l,nt.concrete2,[0,r,0]),h.box(8,.2,l,4934981,[0,r+.45,0]);for(let d=0;d<Math.floor(l/6);d++)h.box(.16,1.1,5.8,nt.metal,[-4.7,r+.95,-l/2+3+d*6]),h.box(.16,1.1,5.8,nt.metal,[4.7,r+.95,-l/2+3+d*6]);for(const d of[-1,1])h.box(.12,.12,l,nt.metal,[d*4.7,r+1.55,0]),h.box(.12,.12,l,nt.metal,[d*4.7,r+.4,0]);for(let d=0;d<Math.floor(l/22)+1;d++){const p=-l/2+8+d*22;for(const x of[-1,1])h.cyl(.7,.9,r+5,8,6974046,[x*3.2,(r-3)/2,p]);h.box(9,.8,1,nt.concrete,[0,r-.2,p])}h.box(10.4,.3,l,5527374,[0,r-.42,0]);const f=h.mesh(jt());return u.add(f),s.scene.add(u),s.addSurface(a,o,4.7,l/2+1,r+.55,c),s.addCollider(a,o,5.4,l/2,c),u}function Ss(s,t,e){const i=new Xt;i.position.set(t,s.groundAt(t,e),e);const n=new Yt;n.cyl(8,8.2,.25,24,nt.concrete2,[0,.16,0]),n.cyl(7.2,7.2,.06,24,7303269,[0,.31,0]),n.box(.6,.06,3.6,nt.white,[-1.6,.35,0]),n.box(.6,.06,3.6,nt.white,[1.6,.35,0]),n.box(3.8,.06,.6,nt.white,[0,.35,0]);for(let a=0;a<8;a++){const o=a/8*Math.PI*2;n.cyl(.16,.16,.2,5,nt.yellow,[Math.cos(o)*7.4,.3,Math.sin(o)*7.4])}const r=n.mesh(jt());return i.add(r),s.scene.add(i),i}function jx(s,t){const e=new Xt;e.position.set(t.x,0,t.z);const i=s.groundAt(t.x,t.z),n=new Yt;n.cyl(.14,.18,11,8,9080194,[0,i+5.5,0]),n.sphere(.24,13223862,[0,i+11.1,0],6),n.box(.9,.5,.9,nt.concrete2,[0,i+.25,0]),n.box(.1,.1,2.2,2370088,[0,i+8.6,0]);const r=n.mesh(jt());e.add(r);const a=new Ye({color:4956136,side:ri,roughness:.8}),o=new oi(3.2,1.9,8,4),l=new se(o,a);return l.position.set(1.65,i+9.6,0),e.add(l),s.scene.add(e),s.flags=s.flags||{},s.flags[t.id]={group:e,cloth:l,clothMat:a,y:i},e}function nn(s,t,e,i=0){const n=new Xt;n.position.set(t,s.groundAt(t,e),e),n.rotation.y=i;const r=new Yt;let a=0;for(let l=0;l<3;l++){const c=1+l%2*.2;r.box(1.3*c,1,1.3*c,l%2?7232058:5595199,[0,a+.5,0]),r.box(1.34*c,.08,1.34*c,3944994,[0,a+.55,0]),r.box(1.36*c,.1,.1,2761753,[0,a+.7,.62*c]);for(let u=0;u<2;u++)r.box(.1,.5,.05,12169370,[-.35+u*.7,a+.8,.66*c]);a+=1.02}r.box(1.2,1,1.2,5595199,[1.7,.5,.2]),r.box(1.2,1,1.2,7232058,[-1.7,.5,-.1],[0,.3,0]);const o=r.mesh(jt());return o.castShadow=!0,n.add(o),s.scene.add(n),n}function Ha(s,t,e,i=0){const n=new Xt,r=new Yt,a=s.groundAt(t,e);for(let l=0;l<3;l++)r.box(.18,2.4,.18,4868932,[t,a+.85,e],[Math.PI/4,i+l*Math.PI/3,0]);const o=r.mesh(jt());return n.add(o),s.scene.add(n),n}function Wa(s,t,e,i=0){const n=new Yt,r=s.groundAt(t,e);n.box(2.6,.5,.5,5921618,[t,r+.35,e]),n.box(.35,1.5,.35,5921618,[t-.8,r+.8,e],[0,0,.7]),n.box(.35,1.5,.35,5921618,[t+.8,r+.8,e],[0,0,-.7]),n.box(.35,1.6,.35,6579546,[t,r+.75,e+.2]);const a=n.mesh(jt());return s.scene.add(a),a}function tv(s,t,e,i=0,n=1){const r=new Xt;r.position.set(t,s.groundAt(t,e),e),r.rotation.y=i,r.scale.setScalar(n);const a=new Yt,o=s.groundAt(t,e);a.cyl(3.2,3.4,3.4,10,10852988,[0,o+1.8,0]),a.cyl(3.6,3.7,.4,10,9208426,[0,o+3.6,0]),a.cone(4.3,3,10,9073732,[0,o+5.2,0]),a.cone(4.4,1.2,10,8087356,[0,o+6.2,0]),a.box(1.4,2.2,.2,4010531,[0,o+1.3,3.35]),a.box(.9,.8,.2,1909792,[1.8,o+2.3,2.8]),a.cyl(.12,.16,4,5,5917234,[-2.3,o+4.8,0]),a.box(2.8,.4,2.8,6971466,[0,o+.2,0]);const l=a.mesh(jt());return r.add(l),s.scene.add(r),s.addCollider(t,e,3.2*n,3.2*n,i),r}function ev(s,t,e,i=0){const n=new Xt;n.position.set(t,0,e),n.rotation.y=i;const r=s.groundAt(t,e),a=new Yt;for(const l of[-1,1])for(const c of[-1,1])a.cyl(.2,.25,4.5,6,5920069,[l*1.8,r+2.2,c*1.8]);a.box(4.4,.3,4.4,7038031,[0,r+4.5,0]),a.box(3.6,2.2,3.6,8024151,[0,r+5.8,0]),a.box(4.2,.2,4.2,4936004,[0,r+7.1,0]),a.box(4.4,.12,4.4,5396554,[0,r+7.5,0],[.1,0,0]),a.box(.12,.2,3.2,nt.metal,[0,r+4.9,1.9]),a.cyl(.08,.1,4,5,nt.metal,[1.4,r+9,1.4]),a.box(1.8,.3,1.8,3817528,[0,r+8.2,0]),a.box(.2,.1,.2,nt.red,[1.4,r+11,1.4]);const o=a.mesh(jt());return n.add(o),n.add(Mn(3,.8,.12,[0,r+6.1,1.83])),s.addBuilding(n,{x:t,z:e,rot:i,hw:3,hd:3,hp:280,radius:8,name:"OBSERVATION POST",collide:!1,ground:!1}),s.addCollider(t,e,2,2,i),n}function iv(s,t,e,i=0){const n=new Xt;n.position.set(t,0,e),n.rotation.set(.12,i,.16);const r=new Yt;r.add(be(5.5,2.4,22,.7,.4,0),6113850,[0,1.2,0]),r.box(4.4,1.8,8,5588023,[0,2.6,3]),r.box(4,1.4,4,4865074,[0,3.2,3.6]),r.box(.3,3.2,.3,4141866,[0,4.9,3.6]),r.box(3.2,2.2,.3,3813417,[0,2.3,-1]);for(let o=0;o<6;o++)r.box(.14,1.4,.14,6962988,[Math.sin(o)*2,2.6,-4+o*2],[0,0,.4]);r.box(4,.2,2,7158054,[1,1.4,-5],[.4,.2,0]);const a=r.mesh(jt());return n.add(a),s.scene.add(n),s.addCollider(t,e,3,9,i),n}function nv(s,t,e,i=350,n=44,r=0){const a=document.createElement("canvas");a.width=1024,a.height=128;const o=a.getContext("2d");o.fillStyle="#31332f",o.fillRect(0,0,1024,128);for(let M=0;M<2e3;M++){const y=40+Math.random()*18;o.fillStyle=`rgb(${y},${y},${y-2})`,o.fillRect(Math.random()*1024,Math.random()*128,2,2)}o.strokeStyle="rgba(226,222,198,.85)",o.lineWidth=3,o.setLineDash([34,30]),o.beginPath(),o.moveTo(30,64),o.lineTo(994,64),o.stroke(),o.setLineDash([]),o.strokeStyle="rgba(226,222,198,.75)",o.lineWidth=2;for(let M=0;M<8;M++)o.beginPath(),o.moveTo(34+M*10,16),o.lineTo(34+M*10,52),o.stroke(),o.beginPath(),o.moveTo(34+M*10,112),o.lineTo(34+M*10,76),o.stroke(),o.beginPath(),o.moveTo(990-M*10,16),o.lineTo(990-M*10,52),o.stroke(),o.beginPath(),o.moveTo(990-M*10,112),o.lineTo(990-M*10,76),o.stroke();o.font="bold 58px Arial",o.fillStyle="rgba(230,226,204,.9)",o.textAlign="center",o.fillText("09",110,84),o.save(),o.translate(914,64),o.rotate(Math.PI),o.fillText("27",0,20),o.restore(),o.strokeStyle="rgba(226,222,198,.8)",o.lineWidth=5,o.strokeRect(5,5,1014,118);const l=new Yi(a);l.colorSpace=We,l.anisotropy=8;const c=new oi(i,n),u=new Ye({map:l,roughness:.85,metalness:.05}),h=new se(c,u);h.rotation.x=-Math.PI/2,h.rotation.z=r,h.position.set(t,24.32,e),h.receiveShadow=!0,s.scene.add(h);const f=new se(new oi(i*.75,16),new Ye({color:3619121,roughness:.9}));f.rotation.x=-Math.PI/2,f.rotation.z=r,f.position.set(t+22,24.28,e-52),f.receiveShadow=!0,s.scene.add(f);const d=new se(new oi(120,34),new Ye({color:3816500,roughness:.9}));d.rotation.x=-Math.PI/2,d.position.set(t+40,24.27,e-62),d.receiveShadow=!0,s.scene.add(d);const p=new Fe(.18,5,4),x=new ei({color:16769696}),g=new _n(p,x,80),m=new ue;let v=0;for(let M=0;M<18;M++)for(const y of[-1,1])m.makeTranslation(t-i/2+10+M*(i-20)/17,24.55,e+y*(n/2+1)),g.setMatrixAt(v++,m);return g.count=v,g.instanceMatrix.needsUpdate=!0,g.visible=!1,s.scene.add(g),s.runwayLights=g,h}function sv(s,t,e){const i=[[-14,-8,.3],[16,-2,-.5],[4,18,-.1],[-20,14,.8],[26,20,.2]];for(const[n,r,a]of i)tv(s,t+n,e+r,a,.85+Math.random()*.3);Si(s,t-4,e+30,t+12,e+30,1,!1)}const Zr={blue:{uniform:3887976,uniform2:3031892,helmet:3361114,vest:1910573,accent:4956136,patch:2841733},red:{uniform:7225657,uniform2:5714733,helmet:5910827,vest:2760733,accent:15229263,patch:8205098}},jc=[12159592,10120270,8212792,13081206],th={rifleman:{pack:2764841,band:null,bulk:1},medic:{pack:12567736,band:14211535,bulk:1.05},engineer:{pack:4933172,band:13939798,bulk:1.08},support:{pack:3160109,band:null,bulk:1.2},scout:{pack:3291694,band:9080682,bulk:.92},crew:{pack:2304037,band:null,bulk:.95},pilot:{pack:3095094,band:null,bulk:.95,flight:!0},naval:{pack:2503226,band:null,bulk:1}};function rv(s,t,e,i=1){let n=i;const r=()=>(n=n*16807%2147483647,n/2147483647);for(const a of e)for(let o=0;o<4;o++){const l=.1+r()*.16,c=.08+r()*.14;s.box(l,c,.012,t,[a[0]+(r()-.5)*a[3],a[1]+(r()-.5)*a[4],a[2]],[0,0,(r()-.5)*.5])}}function gu(s,t="rifleman"){const e=Zr[s]||Zr.blue,i=th[t]||th.rifleman,n=jc[Math.floor(Math.random()*jc.length)],r=i.flight,a=r?4016706:e.uniform,o=r?3160884:e.uniform2,l=new Xt,c=jt({roughness:.82,metalness:.05}),u={rifleman:"RIFLEMAN",medic:"MEDIC",engineer:"ENGINEER",support:"SUPPORT",scout:"SCOUT",crew:"CREW",pilot:"PILOT",naval:"NAVAL"},h=new Yt;h.box(.52,.24,.32,o,[0,.04,0]),h.box(.55,.06,.34,2501158,[0,.16,0]),h.add(new Oe(.55,.52,.32,2,2,2),a,[0,.42,0]),h.box(.46,.16,.06,o,[0,.55,-.16]),h.box(.48,.2,.02,e.patch,[0,.36,-.166]),h.box(.5,.34,.07,i.pack===12567736?3818042:i.pack,[0,.44,.19]),h.box(.5,.36,.09,1712160,[0,.42,.21]);for(let y=0;y<3;y++)h.box(.12,.1,.045,3027756,[-.15+y*.15,.3,.265]);h.cyl(.1,.115,.1,7,n,[0,.72,0]),h.sphere(.155,n,[0,.82,-.01],8,[.92,1.04,.96]),h.box(.12,.05,.1,7031608,[0,.75,-.13]),h.box(.07,.028,.02,1643794,[0,.84,-.162]),r?(h.sphere(.185,3819584,[0,.885,.01],8,[1,.85,1.05]),h.box(.24,.08,.12,1581091,[0,.86,-.15]),h.box(.22,.055,.015,6261398,[0,.87,-.215])):(h.sphere(.178,e.helmet,[0,.885,.01],8,[1,.72,1.03]),h.box(.32,.07,.3,e.helmet,[0,.83,.02]),h.box(.2,.06,.12,2304556,[0,.84,-.15]),h.box(.08,.04,.05,3095871,[.06,.84,-.19]),h.box(.04,.2,.04,2237988,[.14,.74,-.05]));const f=i.bulk>1.1?.46:.38;if(h.box(f,.44*i.bulk,.22,i.pack,[0,.45,.29]),h.box(f*.8,.16,.12,2764843,[0,.3,.36]),t==="medic"&&(h.box(.16,.1,.02,12728882,[0,.48,.295]),h.box(.06,.16,.02,12728882,[0,.48,.296]),h.box(.08,.22,.02,15000278,[.22,.42,0])),t==="support"){h.box(.2,.24,.14,4868925,[.22,.36,.2]);for(let y=0;y<3;y++)h.box(.05,.16,.05,10128210,[-.08+y*.08,.36,-.21])}t==="engineer"&&(h.box(.18,.12,.1,6969915,[-.18,.3,.28]),h.box(.12,.18,.02,i.band,[.18,.5,.24])),t==="scout"&&h.box(.3,.1,.03,i.band,[0,.61,.19]),(t==="naval"||t==="crew")&&h.box(.3,.08,.02,e.accent,[0,.58,-.18]),h.box(.1,.12,.02,e.accent,[-.18,.53,-.17]),h.box(.1,.05,.02,15328725,[-.18,.56,-.182]),rv(h,o,[[0,.42,.166,.35,.3],[.18,.3,.165,.15,.2]],9+(s==="red"?3:0));const d=h.mesh(c);d.position.y=.95,l.add(d);function p(y,T){const E=new Yt;E.sphere(.105,a,[0,-.02,0],7),E.add(new Oe(.15,.34,.17,2,2,2),a,[y*.012,-.19,0]),E.sphere(.095,o,[y*.015,-.37,0],6),E.add(new Oe(.13,.3,.15,2,2,2),a,[y*.015,-.52,-.01]),E.box(.13,.13,.17,2435880,[y*.015,-.69,-.02]),t==="medic"&&E.box(.08,.1,.02,14211535,[y*.08,-.22,-.085]),t==="engineer"&&E.box(.09,.06,.02,13939798,[y*.08,-.24,-.085]),T&&(E.box(.075,.11,.62,2237988,[0,-.7,-.23]),E.box(.055,.07,.3,3225136,[0,-.7+.02,-.62]),E.cyl(.022,.022,.52,6,1645852,[0,-.7+.025,-.95],[Math.PI/2,0,0]),E.cyl(.033,.033,.12,6,2237988,[0,-.7+.025,-1.23],[Math.PI/2,0,0]),E.box(.055,.2,.11,2501416,[0,-.7-.14,-.19],[.35,0,0]),E.box(.06,.12,.25,2896429,[0,-.7+.02,.22]),E.box(.05,.03,.3,1909280,[0,-.7+.075,-.28]),E.box(.045,.09,.05,988179,[0,-.7+.14,-.25]),E.box(.03,.04,.04,7031864,[0,-.7-.01,-.55]),E.box(.1,.06,.04,4869960,[0,-.7+.035,-1.1]));const _=E.mesh(c),b=new Xt;return b.position.set(y*.3,1.47,0),b.add(_),l.add(b),b}const x=p(-1,!1),g=p(1,!0);function m(y){const T=new Yt;T.add(new Oe(.19,.4,.2,2,2,2),o,[0,-.2,0]),T.sphere(.11,o,[0,-.42,0],6),T.add(new Oe(.17,.38,.18,2,2,2),o,[0,-.6,.01]),T.box(.19,.14,.27,2106399,[0,-.83,-.045]),T.box(.2,.05,.3,1382421,[0,-.9,-.05]),T.box(.17,.08,.14,2764328,[0,-.76,-.1]),t==="support"&&T.box(.13,.12,.03,10128210,[0,-.3,-.11]);const E=T.mesh(c),_=new Xt;return _.position.set(y*.135,.95,0),_.add(E),l.add(_),_}const v=m(-1),M=m(1);return l.userData={team:s,role:t,roleName:u[t]||"RIFLEMAN",torso:d,armL:x,armR:g,legL:v,legR:M,mat:c},l.scale.setScalar(.98),{group:l,torso:d,armL:x,armR:g,legL:v,legR:M,mat:c,team:s,role:t}}function av(s,t,e,i,n,r=null){const a=Zr[s]||Zr.blue,o=jt({roughness:.85,metalness:.03}),l=new Xt,c=[],u=(d,p,x,g,m,v=1,M=1,y=1,T=.3)=>{const E=new Yt;E.add(d,p,[0,0,0],[0,0,0],[v,M,y]);const _=E.mesh(o);return _.position.set(e+x,i+g,n+m),_.userData.radius=T,_.userData.vel=new C((r?r.x:0)+(Math.random()-.5)*3,2+Math.random()*4,(r?r.z:0)+(Math.random()-.5)*3),_.userData.rotVel=new C((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),_.userData.settled=!1,l.add(_),c.push(_),_},h=new Yt;h.add(new Oe(.55,.62,.32),a.uniform,[0,.28,0]),h.box(.5,.34,.1,1844258,[0,.3,.16]),h.sphere(.16,11106904,[0,.66,0],7),h.sphere(.18,a.helmet,[0,.71,0],7,[1,.8,1.05]),h.box(.36,.2,.22,2370344,[0,.32,.27]);const f=h.mesh(o);return f.position.set(e,i+.95,n),f.userData.radius=.34,f.userData.vel=new C((r?r.x:0)+(Math.random()-.5)*2,2.4,(r?r.z:0)+(Math.random()-.5)*2),f.userData.rotVel=new C((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5),l.add(f),c.push(f),u(new Oe(.16,.68,.17),a.uniform,-.34,1.1,0,1,1,1,.3),u(new Oe(.16,.68,.17),a.uniform,.34,1.1,0,1,1,1,.3),u(new Oe(.19,.9,.2),a.uniform2,-.14,.45,0,1,1,1,.35),u(new Oe(.19,.9,.2),a.uniform2,.14,.45,0,1,1,1,.35),l.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),{group:l,parts:c}}function ov(s){const i=new Xt;i.position.set(-1120,0,-220);const n=new Yt,r=4871002,a=3949643,o=3159610,l=2567216,c=5529187,u=2238250;n.add(be(58,13,245,.95,.78,0),r,[0,6.5,12]),n.add(be(30,12,62,.72,.18,0),r,[0,6.2,-145],[0,0,0]),n.add(be(26,9,34,.58,.15,0),r,[0,5.2,-180]),n.box(58,2.2,280,a,[0,12.4,0]),n.box(8,8,4,r,[0,8.5,192]),n.box(4,4,10,u,[0,9,195]),n.box(58.2,1,250,2764852,[0,1.2,10]),n.box(58.2,1.3,246,5923430,[0,3.4,10]),n.box(58.2,.5,246,9124658,[0,.85,10]),n.box(64,1.7,292,o,[0,13.7,-2]),n.box(58,.5,60,o,[0,14.3,-150]),n.box(30,1.4,130,o,[-13,13.9,-55],[0,.13,0]);for(const U of[-1,1]){n.box(2.4,1.2,280,a,[U*32.5,13.2,0]),n.box(.22,1,280,6055016,[U*33.6,14.6,0]);for(let L=0;L<24;L++)n.box(.12,1.4,.12,6055016,[U*33.4,15.2,-133+L*11.5]);n.box(2.6,.3,280,6384238,[U*33.4,15.9,0])}for(const U of[-110,-20,70])n.box(17,.4,20,l,[-10,14.75,U]),n.box(17,.1,.2,9079416,[-10,14.98,U-9.8]),n.box(17,.1,.2,9079416,[-10,14.98,U+9.8]);n.box(17,9,44,c,[23,18.7,-18]),n.box(15,4.5,34,c,[22,25.5,-12]),n.box(10,4,16,c,[20,29.5,-6]),n.box(8,9,8,c,[20,36.5,-4]),n.box(12,.5,20,6976376,[22,30.3,-22]),n.box(10,.5,14,6976376,[21,24.5,2]);for(let U=0;U<7;U++)n.box(.3,.9,2,1715254,[14.55,21.5,-34+U*4.2]);for(let U=0;U<5;U++)n.box(.3,.8,1.8,1715254,[14.55,25.8,-24+U*4.2]);n.box(.4,1.6,12,1386031,[15.05,29.7,4]),n.box(.4,1.4,6,1386031,[15.05,33.5,-4]),n.cyl(.25,.35,17,8,7173239,[20,42,-4]),n.cyl(.15,.2,8,6,5923429,[20,50,-4]),n.box(3.4,.2,.2,9080978,[20,46,-4]),n.box(.2,.2,4,9080978,[20,44,-4]),n.cyl(.9,1.1,1,10,7107446,[-24,15.4,-78]),n.cyl(.16,.2,2.4,6,2764335,[-24,16.6,-79.2],[Math.PI/2,0,0]),n.box(2.4,2,4,5199964,[24,15.6,82]);for(let U=0;U<6;U++)n.cyl(.24,.24,.1,6,2040869,[23.2+U%3*.8,16.4,80.6+Math.floor(U/3)*1.4],[Math.PI/2,0,0]);for(const U of[-1,1]){for(let L=0;L<30;L++)n.box(.08,1,.08,6647153,[U*31.6,15.2,-140+L*9.6]);n.box(.1,.1,286,6647153,[U*31.6,15.7,-2])}n.box(2,5,18,3949643,[-33,10.5,40]),n.box(26,1.2,12,l,[0,13.8,145],[-.12,0,0]),n.box(10,4,.2,4147020,[0,9.5,-196]);for(const U of[-6,6])n.box(1.2,.12,52,2304043,[U,14.65,-120]);for(let U=0;U<3;U++)n.box(42,.08,.08,1382682,[0,14.7,80+U*12]);n.box(13,2.6,.5,5199964,[16,16,-65],[-.38,0,0]);const h=n.mesh(jt());i.add(h);const f=document.createElement("canvas");f.width=256,f.height=1024;const d=f.getContext("2d");d.fillStyle="rgba(0,0,0,0)",d.fillRect(0,0,256,1024),d.strokeStyle="rgba(220,218,200,.85)",d.lineWidth=3,d.setLineDash([26,22]),d.beginPath(),d.moveTo(128,40),d.lineTo(128,930),d.stroke(),d.setLineDash([]),d.strokeStyle="rgba(220,218,200,.7)",d.lineWidth=2;for(let U=0;U<10;U++)d.beginPath(),d.moveTo(62+U*14,20),d.lineTo(62+U*14,80),d.stroke();d.font="bold 74px Arial",d.fillStyle="rgba(225,223,205,.85)",d.textAlign="center",d.fillText("27",128,120),d.lineWidth=4,d.strokeStyle="rgba(225,223,205,.75)",d.strokeRect(84,700,88,240),d.beginPath(),d.moveTo(44,430),d.lineTo(212,430),d.stroke();const p=new Yi(f);p.colorSpace=We;const x=new se(new oi(52,270),new ei({map:p,transparent:!0,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.set(0,14.58,-12),i.add(x);const g=new Fe(.18,5,4),m=new ei({color:16765562}),v=new _n(g,m,90),M=new ue;let y=0;for(const U of[-1,1])for(let L=0;L<34;L++)M.makeTranslation(U*26,14.9,-140+L*8.3),v.setMatrixAt(y++,M);for(let U=0;U<22;U++)M.makeTranslation(-24+U%2*48,14.9,120-U*3.4),v.setMatrixAt(y++,M);v.count=y,v.instanceMatrix.needsUpdate=!0,v.visible=!1,i.add(v),s.carrierLights=v;const T=new Xt,E=new Yt;E.box(3.6,.18,.18,10528424,[0,0,0]),E.box(.18,.18,3.2,10528424,[0,0,0]),E.box(1,.5,1,7041911,[0,-.3,0]),T.add(E.mesh(jt())),T.position.set(20,43.5,-4),i.add(T);const _=new se(new Fe(2.1,16,8,0,Math.PI*2,0,Math.PI/3),new Ye({color:12568e3,side:ri,roughness:.6}));_.rotation.x=-1.2,_.position.set(18,30.6,-26),i.add(_);try{const U=Kr("blue");U.group.position.set(18,14.2,52),U.group.rotation.y=.35,U.group.scale.setScalar(1),i.add(U.group);const L=Kr("blue","attack");L.group.position.set(-8,14.2,28),L.group.rotation.y=.35,i.add(L.group);const z=pu("blue");z.group.position.set(18,14.4,-40),z.group.rotation.y=1.2,z.group.scale.setScalar(.9),i.add(z.group),s.carrierRotors=[z.rotor]}catch(U){console.warn("carrier aircraft",U)}const b=[[10,14.3,6],[-6,14.3,90],[24,15.2,4],[-20,14.3,110]],P=[];b.forEach((U,L)=>{const z=gu("blue",L===0?"naval":"crew");z.group.position.set(U[0],U[1],U[2]),z.group.rotation.y=L*1.7,z.group.scale.setScalar(1.08),i.add(z.group),P.push(z)});const R=document.createElement("canvas");R.width=256,R.height=64;const I=R.getContext("2d");I.fillStyle="rgba(30,36,40,1)",I.fillRect(0,0,256,64),I.font="bold 46px Arial",I.fillStyle="#d8d8c8",I.textAlign="center",I.textBaseline="middle",I.fillText("CVN-71",128,34);const F=new Yi(R);F.colorSpace=We;for(const U of[-1,1]){const L=new se(new oi(7,1.75),new ei({map:F}));L.position.set(23+U*8.52,19.2,-18),L.rotation.y=U*Math.PI/2,i.add(L)}return s.scene.add(i),s.addSurface(-1120,-220,31,140,14.35),s.addSurface(-1133,-275,14,65,14.35,.13),s.addCollider(-1097,-238,8.5,22,0),s.addCollider(-1098,-232,8,17,0),s.addCollider(-1100,-224,5,4,0),{group:i,radar:T,dish:_,crewModels:P,center:{x:-1120,z:-220},deckY:14.35,spawns:{jets:[{x:-1108,z:-110,yaw:0,y:14.35},{x:-1132,z:-125,yaw:0,y:14.35}],helis:[{x:-1104,z:-90,yaw:1.57,y:14.35}],infantry:[{x:-1098,z:-120},{x:-1094,z:-128},{x:-1102,z:-132},{x:-1140,z:-110},{x:-1146,z:-120},{x:-1116,z:-100},{x:-1112,z:-140},{x:-1128,z:-102}]}}}function qn(s,t,e,i=3,n=600){for(let r=20;r<n;r+=6){const a=s+Math.cos(e)*r,o=t+Math.sin(e)*r;if(we(a,o)<-i){const l=Math.atan2(s-a,t-o);return{x:a,z:o,yaw:l}}}return{x:s+Math.cos(e)*120,z:t+Math.sin(e)*120,yaw:e}}function lv(s){return s.filter((t,e)=>s.findIndex(i=>Math.hypot(t.x-i.x,t.z-i.z)<3)===e)}function cv(s){const t={};nv(s,0,-430,350,44,0),Va(s,-150,-512,0),Va(s,-88,-512,0),Va(s,-26,-512,0),Zx(s,60,-510,0),Ms(s,120,-506,1),Ms(s,158,-508,.8),Ar(s,208,-460,0,.9),Tr(s,185,-514,Math.PI),Ss(s,205,-372),Si(s,-210,-455,-180,-455,2,!1),Si(s,130,-392,170,-392,2,!1);const e=Kr("red");e.group.position.set(75,24,-497),e.group.rotation.y=1.65,e.group.scale.setScalar(.92),s.scene.add(e.group),s.scene.add(nn(s,-205,-450,.4).clone?new Xt:new Xt),t.A={infantry:[{x:-185,z:-476},{x:-125,z:-478},{x:-55,z:-478},{x:15,z:-477},{x:95,z:-470},{x:165,z:-452},{x:-200,z:-438},{x:120,z:-402},{x:30,z:-402},{x:-150,z:-455}],jets:[{x:-145,z:-430,yaw:-Math.PI/2},{x:-105,z:-430,yaw:-Math.PI/2}],helis:[{x:205,z:-372,yaw:0}],tanks:[{x:-205,z:-366,yaw:-Math.PI/2},{x:-160,z:-366,yaw:-Math.PI/2}],apcs:[{x:-105,z:-366,yaw:-Math.PI/2}],trucks:[{x:-45,z:-366,yaw:-Math.PI/2},{x:10,z:-366,yaw:-Math.PI/2}],buggies:[{x:65,z:-366,yaw:-Math.PI/2}],boats:[]},xn(s,-930,108,.1),xn(s,-898,104,-.05),xn(s,-862,108,.08),xn(s,-828,112,-.1),xn(s,-906,172,.2),xn(s,-862,176,-.2),vn(s,-956,188,.2),vn(s,-798,188,-.2),Ar(s,-802,94,.4,.75),Ms(s,-952,138,.65),Ss(s,-812,200),nn(s,-936,138,.5),nn(s,-860,142,-.3),Si(s,-960,222,-820,222,2,!1),Si(s,-944,70,-912,70,2,!1),Wa(s,-948,240,.3),Wa(s,-820,240,-.4),Ha(s,-900,246,.2),Ha(s,-860,250,.6);const i=qn(-880,220,Math.PI/2,3,300),n=qn(-930,230,Math.PI/2,3,300);t.B={infantry:[{x:-900,z:145},{x:-870,z:150},{x:-840,z:140},{x:-920,z:130},{x:-880,z:190},{x:-940,z:165},{x:-820,z:160},{x:-900,z:60},{x:-850,z:62}],jets:[],helis:[{x:-812,z:200,yaw:.4}],tanks:[{x:-900,z:68,yaw:0}],apcs:[{x:-940,z:80,yaw:0}],trucks:[{x:-870,z:200,yaw:Math.PI},{x:-915,z:196,yaw:Math.PI}],buggies:[{x:-840,z:196,yaw:Math.PI}],boats:[i,{x:n.x-22,z:n.z+12,yaw:n.yaw}]},Zc(s,318,356,0),Zc(s,326,425,0),Tr(s,182,350,Math.PI),Jc(s,208,476,.5),Jc(s,296,480,-.4),Qc(s,250,560,170,20,0,5.5),Qc(s,320,566,100,12,.35,5.5),Ms(s,160,450,.8),nn(s,300,318,.3),nn(s,340,470,-.2),Si(s,214,470,214,500,2,!1),vn(s,160,410,.2),Ss(s,180,470);const r=Ga();r.position.set(336,7,320),r.rotation.y=.1,s.scene.add(r);const a=Ga();a.position.set(336,7,314),a.rotation.y=.1,s.scene.add(a);const o=Ga();o.position.set(330,9.5,317),o.rotation.y=.1,s.scene.add(o),s.addCollider(333,317,4,6,.1);const l=qn(250,620,Math.PI/2,3.5,500),c=qn(320,640,Math.PI/2,3.5,500);t.C={infantry:[{x:245,z:452},{x:280,z:440},{x:306,z:420},{x:220,z:400},{x:250,z:360},{x:275,z:500},{x:190,z:380},{x:340,z:440},{x:230,z:380}],jets:[],helis:[{x:180,z:470,yaw:0}],tanks:[{x:150,z:330,yaw:Math.PI/2}],apcs:[{x:190,z:318,yaw:Math.PI/2}],trucks:[{x:228,z:330,yaw:Math.PI/2},{x:260,z:322,yaw:Math.PI/2}],buggies:[{x:290,z:325,yaw:Math.PI/2}],boats:[l,{x:c.x+18,z:c.z+8,yaw:c.yaw}]},Tr(s,418,118,0),Tr(s,502,120,0),vn(s,372,4,0),vn(s,532,4,0),vn(s,372,154,Math.PI),vn(s,532,154,Math.PI),Ar(s,468,20,0,.9),Ms(s,512,68,.75),Ss(s,380,148),Si(s,400,4,400,40,2,!1),Si(s,400,40,380,58,2,!1),Si(s,510,150,510,120,2,!1),nn(s,450,40,.2),nn(s,482,44,-.4),Jx(s,452,80,40,16,2.2),t.D={infantry:[{x:430,z:86},{x:462,z:96},{x:476,z:62},{x:408,z:92},{x:505,z:84},{x:440,z:46},{x:490,z:142},{x:420,z:140},{x:460,z:120}],jets:[],helis:[{x:380,z:148,yaw:.3}],tanks:[{x:482,z:138,yaw:Math.PI},{x:518,z:96,yaw:Math.PI}],apcs:[{x:446,z:140,yaw:Math.PI}],trucks:[{x:424,z:150,yaw:Math.PI},{x:398,z:120,yaw:Math.PI}],buggies:[{x:392,z:98,yaw:Math.PI}],boats:[]},ev(s,430,812,.3),Ar(s,466,786,.8,.55),xn(s,394,852,.1,.8),nn(s,452,844,.6),Si(s,404,838,404,820,2,!1),Ss(s,382,806),iv(s,490,872,.5);const u=qn(430,880,Math.PI/2,3,400),h=qn(370,900,Math.PI/2,3,400);t.E={infantry:[{x:420,z:838},{x:446,z:830},{x:400,z:822},{x:454,z:812},{x:410,z:860},{x:438,z:865},{x:470,z:820},{x:390,z:838}],jets:[],helis:[{x:382,z:806,yaw:.2}],tanks:[],apcs:[],trucks:[],buggies:[],boats:[u,{x:h.x-10,z:h.z+6,yaw:h.yaw}]};const f=ov(s);t.F={infantry:f.spawns.infantry.map(x=>({x:x.x,z:x.z})),jets:f.spawns.jets.map(x=>({...x})),helis:f.spawns.helis.map(x=>({...x})),tanks:[],apcs:[],trucks:[],buggies:[],boats:[]},s.carrier=f,Qx(s,300,560,402,752,4.8);const d=[{x:250,z:440},{x:282,z:510},{x:300,z:560},{x:350,z:660},{x:402,z:752},{x:428,z:806}];s.roadPaths.push({name:"reef-bridge",points:d,bridge:!0}),sv(s,-290,220),Wa(s,-150,330,.4),Ha(s,-170,340,.2);for(const x of s.capturePoints)jx(s,x);const p=mu("blue");p.group.position.set(355,0,620),p.group.rotation.y=-2.2,p.group.scale.setScalar(.9),s.scene.add(p.group);for(const x of Object.keys(t)){const g=t[x];for(const m of["infantry","jets","helis","tanks","apcs","trucks","buggies","boats"])g[m]||(g[m]=[]),g[m]=lv(g[m])}s.spawns=t,s.carrierDeck=f.deckY}const Hi=ee/2;function hv(s=512){const t=document.createElement("canvas");t.width=t.height=s;const e=t.getContext("2d"),i=e.createImageData(s,s),n=i.data;for(let a=0;a<s;a++)for(let o=0;o<s;o++){const l=o/s*ee-Hi,c=a/s*ee-Hi,u=It((we(l,c)+24)/64,0,1)*255,h=(a*s+o)*4;n[h]=u,n[h+1]=u,n[h+2]=u,n[h+3]=255}e.putImageData(i,0,0);const r=new Yi(t);return r.wrapS=r.wrapT=Ci,r.minFilter=je,r.magFilter=je,{texture:r,canvas:t}}function uv(s,t){const e=document.createElement("canvas");e.width=e.height=s;const i=e.getContext("2d"),n=i.createImageData(s,s),r=n.data;for(let o=0;o<s;o++)for(let l=0;l<s;l++){const c=l/s*ee-Hi,u=o/s*ee-Hi,h=we(c,u);let f,d,p;if(h<-.8){const g=It(-h/24,0,1);f=Ot(48,8,g),d=Ot(136,36,g),p=Ot(142,55,g);const m=1-yn(.3,5,-h);f=Ot(f,86,m*.22),d=Ot(d,196,m*.3),p=Ot(p,194,m*.3)}else{const g=Yr(c*.012,u*.012,2,9),m=1-It((we(c+5,u+5)-h)*.028,-.18,.18);h<2.4?(f=208,d=192,p=148):h<40?(f=Ot(76,62,g),d=Ot(104,86,g),p=Ot(58,49,g)):h<62?(f=91,d=93,p=70):(f=112,d=107,p=90),f*=m,d*=m,p*=m,h>3&&h<9&&(f=Ot(f,190,.25),d=Ot(d,178,.25),p=Ot(p,140,.25))}const x=(o*s+l)*4;r[x]=f,r[x+1]=d,r[x+2]=p,r[x+3]=255}i.putImageData(n,0,0);const a=(o,l)=>[(o+Hi)/ee*s,(l+Hi)/ee*s];for(const o of t)i.beginPath(),o.points.forEach((l,c)=>{const u=a(l.x,l.z);c?i.lineTo(u[0],u[1]):i.moveTo(u[0],u[1])}),i.strokeStyle=o.bridge?"rgba(200,190,160,.6)":"rgba(206,196,160,.5)",i.lineWidth=o.bridge?2:1.4,i.stroke();try{const l=i.getImageData(0,0,s,s).data,c=i.createImageData(s,s),u=c.data;for(let h=1;h<s-1;h++)for(let f=1;f<s-1;f++){const d=(h*s+f)*4;if(l[d]+l[d+1]+l[d+2]<250){const x=l[d+4]+l[d+5]+l[d+6],g=l[d+s*4]+l[d+s*4+1]+l[d+s*4+2];x>300||g>300?(u[d]=150,u[d+1]=210,u[d+2]=205,u[d+3]=255):(u[d]=30,u[d+1]=70,u[d+2]=80,u[d+3]=255)}else u[d]=l[d],u[d+1]=l[d+1],u[d+2]=l[d+2],u[d+3]=255}i.putImageData(c,0,0)}catch{}return e}const dv=`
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
  vec2 uv = (vec2(vWorld.x, vWorld.z) + ${Hi.toFixed(1)}) / ${ee.toFixed(1)};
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
}`;class gv{constructor(t,e,i="high",n=()=>{}){this.scene=t,this.renderer=e,this.quality=i,this.colliders=[],this.surfaces=[],this.buildings=[],this.capturePoints=Vc.map(r=>({...r,owner:r.start,progress:r.start==="neutral"?0:100,contested:!1})),this.spawns={},this.roadPaths=[],this.timeOfDay=8.2,this.weather="clear",this.rain=null,this.waterUniforms=null,this.sunDir=new C(.5,.7,.3).normalize(),this.tmp=new C,this.extraLights=[],this.onProgress=n,this.flakCooldown=0,this.ready=this.build(t)}async build(t){const e=this.onProgress;e(.08,"SHAPING TERRAIN"),this.buildSky(),await Yn(),e(.16,"FLOODING OCEAN"),this.buildTerrain(),this.buildWater(),await Yn(),e(.3,"CONNECTING ROADS"),this.buildRoads(),await Yn(),e(.42,"PLANTING VEGETATION"),this.buildVegetation(),await Yn(),e(.52,"CONSTRUCTING BASES"),cv(this),await Yn(),e(.72,"PREPARING TACTICAL MAP"),this.buildMap(),await Yn(),e(.86,"CALIBRATING WEATHER"),this.buildWeather(),this.setTime(8.2),this.setWeather("clear"),e(.95,"SYSTEMS READY")}buildSky(){const t=this.scene;this.skyUniforms={uTop:{value:new Lt(1789299)},uHorizon:{value:new Lt(12176850)},uSun:{value:new C(.5,.6,.3)},uSunColor:{value:new Lt(16773327)},uNight:{value:0},uStorm:{value:0}};const e=new Ni({uniforms:this.skyUniforms,vertexShader:pv,fragmentShader:mv,side:ai,depthWrite:!1});this.sky=new se(new Fe(2600,32,16),e),this.sky.renderOrder=-10,t.add(this.sky);const i=Kc(256,256,(a,o,l)=>{a.clearRect(0,0,o,l);for(let c=0;c<90;c++){const u=Math.random()*o,h=Math.random()*l,f=10+Math.random()*34,d=a.createRadialGradient(u,h,0,u,h,f);d.addColorStop(0,"rgba(255,255,255,0.16)"),d.addColorStop(.6,"rgba(255,255,255,0.06)"),d.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=d,a.beginPath(),a.arc(u,h,f,0,7),a.fill()}});i.wrapS=i.wrapT=ns,this.cloudMat=new ei({map:i,transparent:!0,depthWrite:!1,opacity:.85,side:ri,color:16777215});const n=new oi(5600,5600);this.clouds=new se(n,this.cloudMat),this.clouds.rotation.x=-Math.PI/2,this.clouds.position.y=520,this.clouds.renderOrder=-8,this.cloudTex=i,t.add(this.clouds),this.hemi=new If(12375782,6971461,.85),t.add(this.hemi),this.sun=new Uf(16770751,2.3),this.sun.castShadow=!0;const r=this.quality;this.sun.shadow.mapSize.set(r==="low"?1024:2048,r==="low"?1024:2048),this.sun.shadow.camera.left=-95,this.sun.shadow.camera.right=95,this.sun.shadow.camera.top=95,this.sun.shadow.camera.bottom=-95,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=460,this.sun.shadow.bias=-45e-5,this.sun.shadow.normalBias=.05,t.add(this.sun),t.add(this.sun.target),this.ambient=new Of(6058886,.22),t.add(this.ambient),t.fog=new el(11059400,85e-5),this.fogColor=new Lt(11059400)}setTime(t){this.timeOfDay=(t%24+24)%24;const e=(this.timeOfDay-6)/12*Math.PI,i=Math.sin(e)*1.05,n=new C(Math.cos(e)*.92,Math.max(i,-.15),.32+Math.sin(e)*.15).normalize();this.sunDir.copy(n),this.sun.position.copy(n).multiplyScalar(260),this.sun.target.position.set(0,0,0);const r=yn(-.12,.18,n.y),a=1-r;yn(0,.45,1-Math.abs(n.y-.1)*4);const o=new Lt().setHSL(Ot(.09,.13,yn(.05,.5,n.y)),Ot(.75,.42,r),Ot(.58,.92,r));this.sun.color.copy(o),this.sun.intensity=2.5*r+.05,this.hemi.intensity=.85*r+.12,this.hemi.color.setHSL(.57,.25,Ot(.18,.72,r)),this.ambient.intensity=.1+.16*r;const l=new Lt().setHSL(.58,.48,Ot(.03,.3,r)),c=new Lt().setHSL(Ot(.08,.52,r),Ot(.55,.22,r),Ot(.11,.73,r));this.skyUniforms.uTop.value.copy(l),this.skyUniforms.uHorizon.value.copy(c),this.skyUniforms.uSun.value.copy(n),this.skyUniforms.uSunColor.value.copy(o),this.skyUniforms.uNight.value=a,this.fogColor.copy(c).lerp(new Lt(10467522),.5),this.scene.fog.color.copy(this.fogColor),this.cloudMat&&(this.cloudMat.color.copy(new Lt(16777215)).multiplyScalar(.3+.7*r),this.cloudMat.opacity=.2+.6*r),this.waterUniforms&&(this.waterUniforms.uSunDir.value.copy(n),this.waterUniforms.uSunColor.value.copy(o),this.waterUniforms.uNight.value=a,this.waterUniforms.uSky.value.copy(c).lerp(l,.5),this.waterUniforms.uFogColor.value.copy(this.fogColor)),this.hemi&&(this.scene.background=null),this.night=a,this.runwayLights&&(this.runwayLights.visible=a>.25),this.carrierLights&&(this.carrierLights.visible=a>.2)}buildTerrain(){const t=this.quality,e=t==="low"?150:t==="medium"?200:t==="ultra"?300:250,i=new oi(ee,ee,e,e);i.rotateX(-Math.PI/2);const n=i.attributes.position,r=new Float32Array(n.count*3),a=new Lt,o=3;for(let u=0;u<n.count;u++){const h=n.getX(u),f=n.getZ(u),d=we(h,f);n.setY(u,d);const p=we(h-o,f),x=we(h+o,f),g=we(h,f-o),m=we(h,f+o),v=Math.min(1,Math.hypot(x-p,m-g)/(2*o)*1.2);a.copy(kx(d,v,h,f)),r[u*3]=a.r,r[u*3+1]=a.g,r[u*3+2]=a.b}i.setAttribute("color",new Ne(r,3)),i.computeVertexNormals();const l=Kc(128,128,(u,h,f)=>{for(let d=0;d<f;d++)for(let p=0;p<h;p++){const x=205+Math.random()*50;u.fillStyle=`rgb(${x},${x},${x})`,u.fillRect(p,d,1,1)}},150),c=new Ye({vertexColors:!0,map:l,roughness:.95,metalness:.02});this.terrain=new se(i,c),this.terrain.receiveShadow=!0,this.terrain.name="terrain",this.scene.add(this.terrain)}buildWater(){const t=hv(512);this.depthMap=t;const e=new oi(7200,7200,this.quality==="low"?60:110,this.quality==="low"?60:110);e.rotateX(-Math.PI/2);const i={uTime:{value:0},uSunDir:{value:this.sunDir.clone()},uSunColor:{value:new Lt(16770751)},uDeep:{value:new Lt(403252)},uShallow:{value:new Lt(1802112)},uSky:{value:new Lt(12176850)},uFogColor:{value:this.fogColor.clone()},uDepth:{value:t.texture},uNight:{value:0},uStorm:{value:0}};this.waterUniforms=i;const n=new Ni({uniforms:i,vertexShader:dv,fragmentShader:fv});this.water=new se(e,n),this.water.position.y=.15,this.water.renderOrder=1,this.scene.add(this.water)}buildRoads(){const t=[{name:"north-east",pts:[[0,-370],[60,-310],[120,-250],[180,-190],[280,-110],[370,-25],[450,70]]},{name:"east-south",pts:[[450,70],[438,150],[400,240],[340,330],[275,405]]},{name:"central",pts:[[0,-360],[-25,-270],[-5,-160],[15,-40],[55,90],[115,220],[180,330],[245,415]]},{name:"landing",pts:[[-880,130],[-820,170],[-800,230]]}];this.roadPaths=[];const e=new Ye({color:4145208,roughness:.94,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-2}),i=new ei({color:11052170,transparent:!0,opacity:.55});for(const n of t){const r=new Vh(n.pts.map(x=>new C(x[0],0,x[1]))),a=100,o=3.8,l=[],c=[],u=[],h=[];for(let x=0;x<=a;x++){const g=x/a,m=r.getPoint(g),v=r.getTangent(g),M=-v.z,y=v.x,T=we(m.x+M*o,m.z+y*o)+.16,E=we(m.x-M*o,m.z-y*o)+.16,_=(T+E)/2;if(l.push(m.x+M*o,T,m.z+y*o,m.x-M*o,E,m.z-y*o),c.push(0,g*24,1,g*24),h.push({x:m.x,z:m.z,y:_}),x<a){const b=x*2;u.push(b,b+1,b+2,b+1,b+3,b+2)}}const f=new Ce;f.setAttribute("position",new ge(l,3)),f.setAttribute("uv",new ge(c,2)),f.setIndex(u),f.computeVertexNormals();const d=new se(f,e);d.receiveShadow=!0,this.scene.add(d);const p=[];for(let x=0;x<h.length-2;x+=3){const g=h[x],m=h[x+1],v=m.x-g.x,M=m.z-g.z,y=Math.hypot(v,M)||1;if(y<.5)continue;const T=-M/y*.12,E=v/y*.12;p.push(g.x-T,g.y+.04,g.z-E,g.x+T,g.y+.04,g.z+E,m.x+T,m.y+.04,m.z+E,m.x-T,m.y+.04,m.z-E)}if(p.length){const x=new Ce;x.setAttribute("position",new ge(p,3)),x.setIndex(p.length/3>65535?[]:Array.from({length:p.length/12},(g,m)=>[m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3]).flat()),x.computeVertexNormals(),this.scene.add(new se(x,i))}this.roadPaths.push({name:n.name,points:r.getPoints(150).map(x=>({x:x.x,z:x.z}))})}}buildVegetation(){const t=(()=>{let b=4242;return()=>(b=b*16807%2147483647,b/2147483647)})(),e=$x(),i=this.quality==="low"?300:520,n=new Ye({color:6967863,roughness:1,vertexColors:!1}),r=new Ye({color:4747063,roughness:.9,side:ri}),a=new _n(e.trunk,n,i),o=new _n(e.leaves,r,i),l=new ue,c=new Ei,u=new C,h=new C,f=new C(0,1,0);let d=0,p=0;for(;d<i&&p++<8e3;){const b=(t()-.5)*2250,P=(t()-.5)*2250,R=we(b,P);if(R<2.5||R>52||this.nearRoad(b,P,7)||this.nearBase(b,P,46))continue;const I=.68+t()*.85;h.set(b,R-.1,P),c.setFromAxisAngle(f,t()*6.28),u.set(I,I*(.9+t()*.25),I),l.compose(h,c,u),a.setMatrixAt(d,l),o.setMatrixAt(d,l),d++}a.count=d,o.count=d,a.instanceMatrix.needsUpdate=!0,o.instanceMatrix.needsUpdate=!0,a.castShadow=this.quality!=="low",o.castShadow=this.quality==="ultra",this.scene.add(a),this.scene.add(o),this.palms={trunks:a,leaves:o};const x=Kx(),g=new Ye({color:7171168,roughness:1,vertexColors:!1}),m=new _n(x,g,260);for(d=0,p=0;d<260&&p++<5e3;){const b=(t()-.5)*2350,P=(t()-.5)*2350,R=we(b,P);if(R<.5||R>66)continue;const I=.7+t()*2.8;h.set(b,R,P),c.setFromAxisAngle(f,t()*6.28),u.set(I,I*(.5+t()*.6),I*(.8+t()*.5)),l.compose(h,c,u),m.setMatrixAt(d++,l)}m.count=d,m.instanceMatrix.needsUpdate=!0,m.castShadow=!1,m.receiveShadow=!0,this.scene.add(m);const v=new cl(.6,0),M=new Ye({color:4875830,roughness:1,flatShading:!0}),y=new _n(v,M,800);for(d=0,p=0;d<800&&p++<1e4;){const b=(t()-.5)*2250,P=(t()-.5)*2250,R=we(b,P);if(R<2||R>45||this.nearRoad(b,P,3))continue;const I=.5+t()*1.2;h.set(b,R+.2,P),c.setFromAxisAngle(f,t()*6.28),u.set(I,I*(.6+t()*.8),I),l.compose(h,c,u),y.setMatrixAt(d++,l)}y.count=d,y.instanceMatrix.needsUpdate=!0,this.scene.add(y);const T=new Ye({color:11889247,roughness:.9,flatShading:!0}),E=new ea(.6,1.8,5),_=new _n(E,T,200);for(d=0,p=0;d<200&&p++<6e3;){const b=430+(t()-.5)*420,P=820+(t()-.5)*330,R=we(b,P);if(R>-.8||R<-8)continue;const I=.6+t()*2;h.set(b,R+.6,P),c.setFromAxisAngle(f,t()*6.28),u.set(I,I,I),l.compose(h,c,u),_.setMatrixAt(d++,l)}_.count=d,_.instanceMatrix.needsUpdate=!0,this.scene.add(_)}buildMap(){this.mapCanvas=uv(420,this.roadPaths),this.mapTexture=new Yi(this.mapCanvas),this.mapTexture.colorSpace=We}buildWeather(){const e=new Ce,i=new Float32Array(2200*3);for(let r=0;r<2200;r++)i[r*3]=(Math.random()-.5)*90,i[r*3+1]=Math.random()*50,i[r*3+2]=(Math.random()-.5)*90;e.setAttribute("position",new Ne(i,3));const n=new Fh({color:10468810,size:.32,transparent:!0,opacity:.5,depthWrite:!1,sizeAttenuation:!0});this.rain=new zh(e,n),this.rain.frustumCulled=!1,this.rain.visible=!1,this.scene.add(this.rain),this.wind=0}setWeather(t){this.weather=t;const e=this.scene.fog,o=t==="rain"?{fog:.0016,sun:.55,hemi:.75,rain:1,storm:0,wind:3}:t==="fog"?{fog:.0045,sun:.5,hemi:.85,rain:0,storm:.2,wind:1}:t==="storm"?{fog:.003,sun:.26,hemi:.55,rain:2,storm:1,wind:8}:{fog:85e-5,sun:1,hemi:1,rain:0,storm:0,wind:0};e.density=o.fog,this.weatherSun=o.sun,this.weatherHemi=o.hemi,this.rain&&(this.rain.visible=o.rain>0,this.rain.material.opacity=o.rain===2?.7:.42,this.rain.material.size=o.rain===2?.24:.3),this.skyUniforms&&(this.skyUniforms.uStorm.value=o.storm),this.waterUniforms&&(this.waterUniforms.uStorm.value=o.storm),this.cloudMat&&(this.cloudMat.opacity=(this.cloudMat.opacity||.5)*(t==="clear"?1:1.25)),this.stormLevel=o.storm,this.wind=o.wind,this.applyWeatherLight()}applyWeatherLight(){this.sun&&(this.sun.intensity*=this.weatherSun||1),this.hemi&&(this.hemi.intensity*=this.weatherHemi||1)}addCollider(t,e,i,n,r=0){this.colliders.push({x:t,z:e,hw:i,hd:n,rot:r,cos:Math.cos(-r),sin:Math.sin(-r)})}addSurface(t,e,i,n,r,a=0){this.surfaces.push({x:t,z:e,hw:i,hd:n,y:r,rot:a,cos:Math.cos(-a),sin:Math.sin(-a)})}surfaceAt(t,e){for(const i of this.surfaces){const n=t-i.x,r=e-i.z,a=n*i.cos-r*i.sin,o=n*i.sin+r*i.cos;if(Math.abs(a)<i.hw&&Math.abs(o)<i.hd)return i.y}return null}groundAt(t,e){const i=we(t,e),n=this.surfaceAt(t,e);return n!==null?Math.max(i,n):i}resolveCollision(t,e){for(const i of this.colliders){const n=t.x-i.x,r=t.z-i.z,a=n*i.cos-r*i.sin,o=n*i.sin+r*i.cos,l=It(a,-i.hw,i.hw),c=It(o,-i.hd,i.hd);let u=a-l,h=o-c,f=Math.hypot(u,h);if(f<e){f<.001&&(u=1,h=0,f=1);const d=(e-f)/f,p=u*i.cos+h*i.sin,x=-u*i.sin+h*i.cos;t.x+=p*d,t.z+=x*d}}return t}nearBase(t,e,i){for(const n of Vc)if(Math.hypot(t-n.x,e-n.z)<n.r+i)return!0;return!1}nearRoad(t,e,i){for(const n of this.roadPaths)for(let r=0;r<n.points.length;r+=2){const a=n.points[r];if(Math.abs(t-a.x)<i+2&&Math.abs(e-a.z)<i+2&&Math.hypot(t-a.x,e-a.z)<i)return!0}return!1}addBuilding(t,e={}){if(t.position.y===0&&e.ground!==!1){const n=e.x??t.position.x,r=e.z??t.position.z;t.position.y=this.groundAt(n,r)}const i={group:t,hp:e.hp||500,maxHp:e.hp||500,destroyed:!1,x:e.x||0,z:e.z||0,radius:e.radius||14,name:e.name||"STRUCTURE",materials:[],fire:null};return t.traverse(n=>{n.isMesh&&n.material&&i.materials.push(n.material)}),this.buildings.push(i),e.collide!==!1&&this.addCollider(e.x,e.z,e.hw||6,e.hd||6,e.rot||0),this.scene.add(t),i}damageBuilding(t,e){if(t.destroyed)return!1;t.hp-=e;const i=It(t.hp/t.maxHp,0,1);for(const n of t.materials)n.color&&n.color.setScalar(.35+.65*i);if(t.hp<=0){t.destroyed=!0,t.hp=0,t.group.rotation.z+=(Math.random()-.5)*.06,t.group.position.y-=.4;for(const n of t.materials)n.color&&n.color.setHex(2302752);return!0}return!1}nearestBuilding(t,e,i=30){let n=null,r=i*i;for(const a of this.buildings){if(a.destroyed)continue;const o=(a.x-t)**2+(a.z-e)**2;o<r&&(r=o,n=a)}return n}update(t,e,i,n){if(this.sky&&n&&this.sky.position.copy(n.position),this.clouds&&n&&(this.clouds.position.x=n.position.x,this.clouds.position.z=n.position.z),this.waterUniforms&&(this.waterUniforms.uTime.value=e),this.cloudTex&&(this.cloudTex.offset.x=e*9e-4%1,this.cloudTex.offset.y=e*4e-4%1),i&&this.sun&&(this.sun.position.copy(i).addScaledVector(this.sunDir,210),this.sun.target.position.copy(i),this.sun.target.updateMatrixWorld()),this.rain&&this.rain.visible&&n){const r=this.rain.geometry.attributes.position.array,a=r.length/3,o=this.weather==="storm"?65:40;for(let l=0;l<a;l++)r[l*3+1]-=t*o,r[l*3]+=t*(this.wind||0)*.4,r[l*3+1]<-4&&(r[l*3]=(Math.random()-.5)*90,r[l*3+1]=42+Math.random()*20,r[l*3+2]=(Math.random()-.5)*90);this.rain.geometry.attributes.position.needsUpdate=!0,this.rain.position.set(n.position.x,0,n.position.z)}if(this.dynamicLights)for(const r of this.dynamicLights)r.userData.blink&&(r.material.opacity=Math.sin(e*3+r.userData.phase)>.4?1:.15)}setQuality(t){if(this.quality=t,this.sun){const e=t==="low"?1024:2048;this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.sun.castShadow=t!=="low"}}mapPoint(t,e,i){return[(t+Hi)/ee*i,(e+Hi)/ee*i]}}function Yn(){return new Promise(s=>setTimeout(s,0))}function xu(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Yi(s)}const xv=`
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
}`;class eh{constructor(t,e,i=!1){this.max=e,this.items=[],this.geo=new Ce,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.siz=new Float32Array(e),this.alp=new Float32Array(e),this.geo.setAttribute("position",new Ne(this.pos,3).setUsage(Zn)),this.geo.setAttribute("pcolor",new Ne(this.col,3).setUsage(Zn)),this.geo.setAttribute("size",new Ne(this.siz,1).setUsage(Zn)),this.geo.setAttribute("alpha",new Ne(this.alp,1).setUsage(Zn));const n=new Ni({uniforms:{map:{value:xu()}},vertexShader:xv,fragmentShader:vv,transparent:!0,depthWrite:!1,blending:i?ts:jn});this.points=new zh(this.geo,n),this.points.frustumCulled=!1,this.points.renderOrder=6,t.add(this.points)}spawn(t,e,i,n,r,a,o,l,c,u=0,h=.98){this.items.length>=this.max&&this.items.shift(),this.items.push({x:t,y:e,z:i,vx:n,vy:r,vz:a,size:o,color:l,life:c,maxLife:c,grow:u,drag:h})}update(t){const e=this.items;for(let n=e.length-1;n>=0;n--){const r=e[n];if(r.life-=t,r.life<=0){e.splice(n,1);continue}r.vy+=r.grow*.35*t,r.vx*=r.drag,r.vy*=r.drag,r.vz*=r.drag,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.size+=r.grow*t}const i=e.length;for(let n=0;n<i;n++){const r=e[n];this.pos[n*3]=r.x,this.pos[n*3+1]=r.y,this.pos[n*3+2]=r.z,this.col[n*3]=r.color.r,this.col[n*3+1]=r.color.g,this.col[n*3+2]=r.color.b,this.siz[n]=Math.max(.05,r.size),this.alp[n]=Math.max(0,Math.min(1,r.life/r.maxLife*.85))}this.geo.setDrawRange(0,i),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.pcolor.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0,this.geo.attributes.alpha.needsUpdate=!0}}class _v{constructor(t){this.scene=t,this.smokePool=new eh(t,420,!1),this.firePool=new eh(t,320,!0),this.tracers=[];const e=new Ce;this.tracerPos=new Float32Array(320*3),this.tracerCol=new Float32Array(320*3),e.setAttribute("position",new Ne(this.tracerPos,3).setUsage(Zn)),e.setAttribute("color",new Ne(this.tracerCol,3).setUsage(Zn)),this.tracerGeo=e,this.tracerLines=new Xd(e,new Oh({vertexColors:!0,transparent:!0,opacity:.9,blending:ts,depthWrite:!1})),this.tracerLines.frustumCulled=!1,t.add(this.tracerLines),this.flashes=[];const i=xu();for(let n=0;n<10;n++){const r=new jr({map:i,color:16761962,transparent:!0,blending:ts,depthWrite:!1,opacity:0}),a=new il(r);a.scale.setScalar(1),a.visible=!1,t.add(a),this.flashes.push({sp:a,life:0})}this.waves=[];for(let n=0;n<6;n++){const r=new se(new hl(.6,1,28),new ei({color:16764565,transparent:!0,opacity:0,side:ri,depthWrite:!1,blending:ts}));r.rotation.x=-Math.PI/2,r.visible=!1,t.add(r),this.waves.push({mesh:r,life:0,max:1,scale:1})}this.lights=[];for(let n=0;n<4;n++){const r=new eu(16751178,0,60,2);t.add(r),this.lights.push({light:r,life:0,max:1})}this.decals=[];for(let n=0;n<40;n++){const r=new se(new oi(.45,.45),new ei({color:1118481,transparent:!0,opacity:0,depthWrite:!1}));r.visible=!1,t.add(r),this.decals.push({mesh:r,life:0})}this.decalIndex=0}tracer(t,e,i=16764040){this.tracers.push({a:t.clone(),b:e.clone(),life:.09,color:new Lt(i)}),this.tracers.length>150&&this.tracers.shift()}muzzle(t,e,i=1){const n=this.flashes.find(r=>r.life<=0)||this.flashes[0];n.life=.06,n.max=.06,n.sp.position.copy(t),n.sp.visible=!0,n.sp.scale.setScalar(.9*i),n.sp.material.opacity=1}smoke(t,e=1,i=1.4,n=9145220){const r=new Lt(n);r.offsetHSL(0,0,(Math.random()-.5)*.1),this.smokePool.spawn(t.x+ut(-.3,.3),t.y,t.z+ut(-.3,.3),ut(-.4,.4),ut(.4,1.2),ut(-.4,.4),e*1.4,r,i*ut(.8,1.3),e*1.1,.97)}fire(t,e=1){const i=new Lt().setHSL(ut(.03,.1),1,ut(.5,.66));this.firePool.spawn(t.x,t.y,t.z,ut(-.6,.6),ut(1.4,3),ut(-.6,.6),e*.8,i,ut(.25,.55),e*1.4,.96)}dust(t,e=1,i=11114354){const n=new Lt(i);this.smokePool.spawn(t.x,t.y+.1,t.z,ut(-1.4,1.4),ut(.6,2.4),ut(-1.4,1.4),e*.7,n,ut(.5,1.1),e*1.4,.94)}sparks(t,e=8,i=16759654){for(let n=0;n<e;n++){const r=new Lt(i);this.firePool.spawn(t.x,t.y,t.z,ut(-5,5),ut(1,6),ut(-5,5),ut(.08,.2),r,ut(.2,.5),-.2,.96)}}blood(t){this.smokePool.spawn(t.x,t.y,t.z,ut(-.4,.4),ut(.3,1),ut(-.4,.4),.35,new Lt(7557192),.5,.7,.96)}explosion(t,e=1,i=!1){const n=Math.floor(14*e);for(let o=0;o<n;o++){const l=new Lt().setHSL(ut(.02,.12),1,ut(.5,.7));this.firePool.spawn(t.x+ut(-1,1)*e,t.y+ut(0,1.4)*e,t.z+ut(-1,1)*e,ut(-4,4)*e,ut(2,9)*e,ut(-4,4)*e,ut(.6,1.6)*e,l,ut(.3,.8),e*1.5,.93)}for(let o=0;o<n;o++)this.smokePool.spawn(t.x+ut(-1.5,1.5)*e,t.y+ut(.2,2)*e,t.z+ut(-1.5,1.5)*e,ut(-1.5,1.5),ut(1.6,4),ut(-1.5,1.5),ut(1.2,2.4)*e,new Lt(i?14148834:4012854),ut(1.4,3),e*1.2,.96);this.sparks(t,Math.floor(10*e));const r=this.waves.find(o=>o.life<=0)||this.waves[0];r.life=.55,r.max=.55,r.scale=e*10,r.mesh.position.copy(t),r.mesh.position.y+=.2,r.mesh.visible=!0;const a=this.lights.find(o=>o.life<=0)||this.lights[0];a.life=.4,a.max=.4,a.light.position.copy(t),a.light.position.y+=2,a.light.intensity=40*e,this.shake=Math.min(1,(this.shake||0)+.25*e)}impact(t,e,i="ground"){i==="ground"?this.dust(t,.6):i==="metal"?this.sparks(t,5,16769184):this.dust(t,.4,10197132)}decal(t,e){const i=this.decals[this.decalIndex++%this.decals.length];i.life=14,i.mesh.visible=!0,i.mesh.material.opacity=.75,i.mesh.position.copy(t).addScaledVector(e,.05),i.mesh.lookAt(t.clone().add(e))}update(t){this.smokePool.update(t),this.firePool.update(t);for(let i=this.tracers.length-1;i>=0;i--)this.tracers[i].life-=t,this.tracers[i].life<=0&&this.tracers.splice(i,1);const e=Math.min(this.tracers.length,160);for(let i=0;i<e;i++){const n=this.tracers[i],r=i*6;this.tracerPos[r]=n.a.x,this.tracerPos[r+1]=n.a.y,this.tracerPos[r+2]=n.a.z,this.tracerPos[r+3]=n.b.x,this.tracerPos[r+4]=n.b.y,this.tracerPos[r+5]=n.b.z,this.tracerCol[r]=n.color.r,this.tracerCol[r+1]=n.color.g,this.tracerCol[r+2]=n.color.b,this.tracerCol[r+3]=n.color.r,this.tracerCol[r+4]=n.color.g,this.tracerCol[r+5]=n.color.b}this.tracerGeo.setDrawRange(0,e*2),this.tracerGeo.attributes.position.needsUpdate=!0,this.tracerGeo.attributes.color.needsUpdate=!0;for(const i of this.flashes)i.life>0&&(i.life-=t,i.sp.material.opacity=Math.max(0,i.life/i.max),i.sp.scale.setScalar(.8+(1-i.life/i.max)*1.2),i.life<=0&&(i.sp.visible=!1));for(const i of this.waves)if(i.life>0){i.life-=t;const n=1-i.life/i.max;i.mesh.scale.setScalar(.4+n*i.scale),i.mesh.material.opacity=(1-n)*.55,i.life<=0&&(i.mesh.visible=!1)}for(const i of this.lights)i.life>0&&(i.life-=t,i.light.intensity=Math.max(0,i.life/i.max)*45,i.life<=0&&(i.light.intensity=0));for(const i of this.decals)i.life>0&&(i.life-=t,i.life<2&&(i.mesh.material.opacity=i.life/2*.75),i.life<=0&&(i.mesh.visible=!1));this.shake=Math.max(0,(this.shake||0)-t*2.2)}}class yv{constructor(){this.ctx=null,this.ready=!1,this.master=null,this.musicGain=null,this.sfx=null,this.vol=.8,this.musicVol=.35,this.radioOn=!0,this.engine=null,this.rotor=null,this.ambience=null,this.lastFoot=0,this.lastRadio=0,this.phrases=["Вижу противника, квадрат два-семь.","Цель захвачена. Держим позицию.","Нужна поддержка у гавани.","Танк противника на восточном направлении.","Вертушка заходит с юга.","Перезарядка, прикройте меня!","Авианосец на связи, курс прежний.","Раненый боец, нужен медик.","Противник на точке Чарли.","Огонь по готовности.","Отходим к побережью."],this.phraseIdx=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.vol,this.master.connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=1,this.sfx.connect(this.master),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicVol*.55,this.musicGain.connect(this.master),this.ready=!0,this.makeNoise(),this.startAmbience(),this.startMusic(),this.setVolumes(this.vol,this.musicVol)}catch(t){console.warn("audio init failed",t)}}setVolumes(t,e){this.vol=t,this.musicVol=e,this.master&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05),this.musicGain&&this.musicGain.gain.setTargetAtTime(e*.5,this.ctx.currentTime,.1)}makeNoise(){const t=this.ctx.sampleRate*2,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=e.getChannelData(0);for(let n=0;n<t;n++)i[n]=Math.random()*2-1;this.noise=e}noiseSource(t=!0){const e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=t,e}startAmbience(){if(!this.ctx)return;const t=this.noiseSource(),e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=380;const i=this.ctx.createGain();i.gain.value=.06;const n=this.ctx.createOscillator();n.frequency.value=.11;const r=this.ctx.createGain();r.gain.value=.035,n.connect(r),r.connect(i.gain),t.connect(e),e.connect(i),i.connect(this.master),t.start(),n.start();const a=this.noiseSource(),o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=520,o.Q.value=.4;const l=this.ctx.createGain();l.gain.value=.018,a.connect(o),o.connect(l),l.connect(this.master),a.start(),this.ambience={ocean:i,wind:l}}startMusic(){if(!this.ctx)return;const t=this.ctx.createOscillator();t.type="sine",t.frequency.value=55;const e=this.ctx.createOscillator();e.type="sine",e.frequency.value=82.5;const i=this.ctx.createOscillator();i.type="triangle",i.frequency.value=110,i.detune.value=7;const n=this.ctx.createGain();n.gain.value=.045;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=420,t.connect(r),e.connect(r),i.connect(r),r.connect(n),n.connect(this.musicGain),t.start(),e.start(),i.start();const a=this.ctx.createOscillator();a.frequency.value=.07;const o=this.ctx.createGain();o.gain.value=.02,a.connect(o),o.connect(n.gain),a.start(),this.musicNodes={o1:t,o2:e,o3:i,g:n}}setMusicDuck(t){this.musicGain&&this.musicGain.gain.setTargetAtTime(this.musicVol*.5*t,this.ctx.currentTime,.5)}gun(t,e=1,i=!1){if(!this.ready)return;const n=this.ctx.currentTime,r=this.noiseSource(!1),a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=i?500:1200,a.Q.value=i?1.5:.7;const o=this.ctx.createGain();if(o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(.22*e,n+.004),o.gain.exponentialRampToValueAtTime(.001,n+(i?.35:.12)),r.connect(a),a.connect(o),o.connect(this.sfx),r.start(n),r.stop(n+.4),!i){const l=this.ctx.createOscillator();l.type="square",l.frequency.setValueAtTime(140,n),l.frequency.exponentialRampToValueAtTime(50,n+.07);const c=this.ctx.createGain();c.gain.setValueAtTime(.08*e,n),c.gain.exponentialRampToValueAtTime(.001,n+.08),l.connect(c),c.connect(this.sfx),l.start(n),l.stop(n+.09)}}boom(t,e=1){if(!this.ready)return;const i=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(90,i),n.frequency.exponentialRampToValueAtTime(24,i+.8);const r=this.ctx.createGain();r.gain.setValueAtTime(.5*e,i),r.gain.exponentialRampToValueAtTime(.001,i+1.2),n.connect(r),r.connect(this.sfx),n.start(i),n.stop(i+1.2);const a=this.noiseSource(!1),o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=900;const l=this.ctx.createGain();l.gain.setValueAtTime(.5*e,i),l.gain.exponentialRampToValueAtTime(.001,i+1.4),a.connect(o),o.connect(l),l.connect(this.sfx),a.start(i),a.stop(i+1.5)}explosion(t=0){const e=Math.max(.05,Math.min(1,1-t/500));this.boom(null,e)}footstep(){if(!this.ready)return;const t=this.ctx.currentTime;if(t-this.lastFoot<.25)return;this.lastFoot=t;const e=this.noiseSource(!1),i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=260+Math.random()*140;const n=this.ctx.createGain();n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(i),i.connect(n),n.connect(this.sfx),e.start(t),e.stop(t+.12)}click(){if(!this.ready)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="square",e.frequency.value=780;const i=this.ctx.createGain();i.gain.setValueAtTime(.03,t),i.gain.exponentialRampToValueAtTime(.001,t+.04),e.connect(i),i.connect(this.sfx),e.start(t),e.stop(t+.05)}reload(){if(!this.ready)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const i=this.ctx.createOscillator();i.type="square",i.frequency.value=220+e*90;const n=this.ctx.createGain();n.gain.setValueAtTime(.04,t+e*.16),n.gain.exponentialRampToValueAtTime(.001,t+e*.16+.07),i.connect(n),n.connect(this.sfx),i.start(t+e*.16),i.stop(t+e*.16+.08)}}hit(t=!1){if(!this.ready)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="sine",i.frequency.value=t?880:520;const n=this.ctx.createGain();n.gain.setValueAtTime(.07,e),n.gain.exponentialRampToValueAtTime(.001,e+.12),i.connect(n),n.connect(this.sfx),i.start(e),i.stop(e+.13)}alarm(){if(!this.ready)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=620;const n=this.ctx.createGain();n.gain.setValueAtTime(.05,t+e*.18),n.gain.exponentialRampToValueAtTime(.001,t+e*.18+.14),i.connect(n),n.connect(this.sfx),i.start(t+e*.18),i.stop(t+e*.18+.15)}}setEngine(t,e,i){if(!this.ready)return;if(!this.engine){const a=this.ctx.createOscillator();a.type="sawtooth",a.frequency.value=40;const o=this.ctx.createOscillator();o.type="square",o.frequency.value=20;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=240;const c=this.ctx.createGain();c.gain.value=0,a.connect(l),o.connect(l),l.connect(c),c.connect(this.sfx),a.start(),o.start(),this.engine={o:a,o2:o,lp:l,g:c,kind:null}}if(!t){this.engine.g.gain.setTargetAtTime(0,this.ctx.currentTime,.15),this.engine.kind=null;return}if(this.engine.kind!==t){this.engine.kind=t;const a=t==="tank"?34:t==="truck"?52:t==="jet"?180:t==="heli"?70:60;this.engine.o.frequency.setTargetAtTime(a,this.ctx.currentTime,.2),this.engine.o2.frequency.setTargetAtTime(a/2,this.ctx.currentTime,.2)}const n=this.ctx.currentTime,r=.045+Math.abs(e)*.07+i*.03;this.engine.g.gain.setTargetAtTime(r,n,.12),this.engine.o.frequency.setTargetAtTime((this.engine.kind==="jet"?160:45)+i*(this.engine.kind==="jet"?260:70),n,.2),this.engine.lp.frequency.setTargetAtTime(220+i*500,n,.2)}stopEngine(){this.engine&&(this.engine.g.gain.setTargetAtTime(0,this.ctx.currentTime,.2),this.engine.kind=null)}setRotor(t,e=1){if(this.ready){if(t&&!this.rotor){const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=11;const n=this.ctx.createOscillator();n.type="sine",n.frequency.value=22;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=300;const a=this.ctx.createGain();a.gain.value=0,i.connect(r),n.connect(r),r.connect(a),a.connect(this.sfx),i.start(),n.start(),this.rotor={o:i,o2:n,g:a}}this.rotor&&(this.rotor.g.gain.setTargetAtTime(t?.06*e:0,this.ctx.currentTime,.2),this.rotor.o.frequency.setTargetAtTime(9+e*5,this.ctx.currentTime,.3))}}radio(t=!1){if(!this.ready||!this.radioOn)return;const e=this.ctx.currentTime;if(!t&&e-this.lastRadio<9)return;this.lastRadio=e;const i=this.noiseSource(!1),n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1800,n.Q.value=2;const r=this.ctx.createGain();if(r.gain.setValueAtTime(.03,e),r.gain.exponentialRampToValueAtTime(.001,e+.25),i.connect(n),n.connect(r),r.connect(this.sfx),i.start(e),i.stop(e+.3),"speechSynthesis"in window)try{const a=new SpeechSynthesisUtterance(this.phrases[this.phraseIdx++%this.phrases.length]);a.lang="ru-RU",a.volume=Math.min(.4,this.vol*.45),a.rate=1.15,a.pitch=.75,speechSynthesis.speak(a)}catch{}}radioText(){return this.phrases[this.phraseIdx%this.phrases.length]}}const Xa=s=>document.getElementById(s),bs={blue:"#4b9fe8",red:"#e8614f",neutral:"#9aa6a6"};class Mv{constructor(t){this.game=t,this.el={};for(const e of["blue-tickets","red-tickets","blue-flags","red-flags","blue-fill","red-fill","match-timer","match-mode","capture-hud","cap-name","cap-fill","cap-status","cap-blue","cap-red","killfeed","objective-text","objective-sub","radio-feed","hp-fill","hp-val","stam-fill","weapon-block","w-name","w-mag","w-reserve","w-mode","vehicle-block","v-name","v-speed","v-hp","v-alt","v-alt-wrap","v-hint","interact","interact-text","notify","capture-toast","toast-title","toast-sub","spectate","replay-banner","replay-time","perf-fps","perf-ms","perf-dev","crosshair","vehicle-reticle","hud-team","hud-name","hud-role","squad-size","role-tag","mini-grid","minimap","tac-map","tac-objectives","tac-blue","tac-red","tac-vehicle-count","tac-selected","perf"])this.el[e]=Xa(e);this.mini=this.el.minimap.getContext("2d"),this.tac=this.el["tac-map"].getContext("2d"),this.tacZoom=1,this.hudT=0,this.miniT=0,this.tacT=0,this.kills=[],this.radios=[],this.toastT=0,this.notifyT=0,this.hitT=0,this.objectiveRows=""}setPerf(t,e,i){this.el["perf-fps"].textContent=t,this.el["perf-fps"].style.color=t>=50?"#65c88a":t>=30?"#e9b95a":"#e8614f",this.el["perf-ms"].textContent=e,this.el["perf-dev"].textContent=i||"AUTO"}kill(t,e,i,n,r,a){const o=`<b class="${e}">${t}</b>`,l=`<b class="${n}">${i}</b>`,c=`<div class="kf" ${a?'style="border-left-color:#e9b95a"':""}>${o} <span style="color:#5d7078">▸ ${r}</span> ${l}</div>`;this.kills.unshift({html:c,t:this.game.time}),this.kills.length>6&&this.kills.pop(),this.el.killfeed.innerHTML=this.kills.map(u=>u.html).join("")}radio(t){this.radios.unshift({text:t,t:this.game.time}),this.radios.length>4&&this.radios.pop(),this.el["radio-feed"].innerHTML=this.radios.map(e=>`<div class="radio-msg">${e.text}</div>`).join("")}notify(t,e=2.2){this.el.notify.textContent=t,this.el.notify.classList.add("show"),this.notifyT=e}toast(t,e){this.el["toast-title"].textContent=`${t} ${e==="neutral"?"NEUTRALIZED":"CAPTURED"}`,this.el["toast-sub"].textContent=e==="neutral"?"CAPTURE POINT CONTESTED":e==="blue"?"BLUE FEDERATION":"RED COALITION",this.el["toast-sub"].style.color=bs[e]||"#e9b95a",this.el["capture-toast"].classList.remove("hidden"),this.toastT=3}hit(t=!1){const e=Xa("hitmarker");if(!e)return;e.classList.add(t?"kill":"hit");const i=Xa("crosshair-hit");i&&(i.style.opacity="1",setTimeout(()=>i.style.opacity="0",90)),setTimeout(()=>e.classList.remove("hit","kill"),130)}update(t){const e=this.game,i=e.player,n=e.match;if(this.hudT-=t,this.miniT-=t,this.tacT-=t,this.toastT>0&&(this.toastT-=t,this.toastT<=0&&this.el["capture-toast"].classList.add("hidden")),this.notifyT>0&&(this.notifyT-=t,this.notifyT<=0&&this.el.notify.classList.remove("show")),this.hudT>0){this.drawMinimap(t);return}if(this.hudT=.1,n){this.el["blue-tickets"].textContent=Math.max(0,Math.ceil(n.blueTickets)),this.el["red-tickets"].textContent=Math.max(0,Math.ceil(n.redTickets));const a=e.capturePoints.filter(l=>e.captureState[l.id].owner==="blue").length,o=e.capturePoints.filter(l=>e.captureState[l.id].owner==="red").length;this.el["blue-flags"].textContent=a,this.el["red-flags"].textContent=o,this.el["blue-fill"].style.width=It(n.blueTickets/n.startTickets*100,0,100)+"%",this.el["red-fill"].style.width=It(n.redTickets/n.startTickets*100,0,100)+"%",this.el["match-timer"].textContent=Ns(e.matchTime),this.el["match-mode"].textContent=n.mode==="sandbox"?"SANDBOX":n.mode==="testing"?"TEST RANGE":"CONQUEST"}if(i){const a=i.health<35;this.el["hp-fill"].style.width=It(i.health,0,100)+"%",this.el["hp-fill"].parentElement.classList.toggle("low",a),this.el["hp-val"].textContent=Math.max(0,Math.ceil(i.health)),this.el["stam-fill"].style.width=It(i.stamina,0,100)+"%",this.el["hud-team"].className="dot-mini "+(i.team==="red"?"red":""),this.el["hud-name"].textContent=i.name,this.el["hud-role"].textContent=(i.role||"rifleman").toUpperCase(),this.el["squad-size"].textContent="SQUAD "+(i.squadSize||1),this.el["role-tag"].textContent=(i.role||"rifleman").toUpperCase();const o=(h=>h.charAt(0).toUpperCase()+h.slice(1))(i.role||"rifleman");this.el["hud-role"].textContent=o,this.el["role-tag"].textContent=o;const l=i.inVehicle;if(this.el["weapon-block"].classList.toggle("hidden",!!l),this.el["vehicle-block"].classList.toggle("hidden",!l),this.el.crosshair.style.opacity=l?"0":"1",this.el["vehicle-reticle"].classList.toggle("hidden",!l||i.inVehicle.type==="jet"||i.inVehicle.type==="heli"||i.inVehicle.type==="boat"),!l)this.el["w-name"].textContent=i.weaponName||"AR-14 CARBINE",this.el["w-mag"].textContent=i.ammo??0,this.el["w-reserve"].textContent=i.reserve??0,this.el["w-mode"].textContent=i.reloading?"RELOADING":i.aiming?"SEMI · ADS":"AUTO",this.el["weapon-block"].classList.toggle("reloading",!!i.reloading),this.el.crosshair.classList.toggle("ads",!!i.aiming);else{const h=l;this.el["v-name"].textContent=h.name,this.el["v-speed"].textContent=Math.round(Math.abs(h.speed)*3.6),this.el["v-hp"].textContent=Math.max(0,Math.ceil(h.hp/h.maxHp*100));const f=Math.max(0,Math.round(h.pos.y));this.el["v-alt"].textContent=f,this.el["v-alt-wrap"].style.display=h.type==="jet"||h.type==="heli"?"flex":"none",this.el["v-hint"].textContent=e.touchEnabled?h.type==="jet"?"STICK PITCH/ROLL · THR UP/DOWN · GEAR":h.type==="heli"?"THR UP/DOWN · STICK STEER · CAM":h.type==="boat"?"STICK THROTTLE · FIRE BUTTON":"STICK THROTTLE · FIRE BUTTON · CAM":h.type==="jet"?"W/S PITCH · A/D ROLL · SHIFT THROTTLE · L GEAR":h.type==="heli"?"SPACE/CTRL COLLECTIVE · W/S FORWARD · A/D TURN":h.type==="boat"?"W/S THROTTLE · A/D STEER · LMB FIRE":"W/S THROTTLE · A/D STEER · MOUSE AIM · LMB FIRE"}this.el.spectate.classList.toggle("hidden",!i.dead&&!e.spectating),e.replay?(this.el["replay-banner"].classList.remove("hidden"),this.el["replay-time"].textContent=e.replay.t.toFixed(1)+"s",this.el["replay-banner"].querySelector("span:last-child").textContent="CRASH REPLAY · "+Math.max(0,5-e.replay.t).toFixed(1)+"s"):this.el["replay-banner"].classList.add("hidden");const c=this.el.interact.querySelector("kbd");if(c){const h=e.touchEnabled?"USE":"E";c.textContent!==h&&(c.textContent=h)}e.interactVehicle&&!l?(this.el.interact.classList.remove("hidden"),this.el["interact-text"].textContent=`ENTER ${e.interactVehicle.name}`):l?(this.el.interact.classList.remove("hidden"),this.el["interact-text"].textContent="EXIT VEHICLE"):this.el.interact.classList.add("hidden");const u=e.currentObjective();u&&(this.el["objective-text"].textContent=u.title,this.el["objective-sub"].textContent=u.sub)}const r=e.zoneNearPlayer();if(r){this.el["capture-hud"].classList.remove("hidden"),this.el["cap-name"].textContent=r.name;const a=e.captureState[r.id],o=e.zoneCounts[r.id]||{blue:0,red:0};let l=a.progress,c=bs[a.captureTeam||a.owner];a.contested&&(c="#e9b95a"),this.el["cap-fill"].style.width=It(l,0,100)+"%",this.el["cap-fill"].style.background=`linear-gradient(90deg,rgba(255,255,255,.15),${c})`,this.el["cap-status"].textContent=a.contested?"CONTESTED":a.owner==="neutral"?"NEUTRAL":`${a.owner.toUpperCase()} HELD`,this.el["cap-blue"].textContent=`${o.blue} BLUE`,this.el["cap-red"].textContent=`${o.red} RED`}else this.el["capture-hud"].classList.add("hidden");this.drawMinimap(t),e.mapOpen&&this.drawTactical()}drawMinimap(){if(this.miniT>0)return;this.miniT=.12;const t=this.game;if(!t.player||!t.world.mapCanvas)return;const e=this.mini,i=240,n=i/2,r=720,a=t.world.mapCanvas,o=a.width/ee,l=r*o,c=t.player,u=((c.inVehicle?c.inVehicle.pos.x:c.pos.x)+ee/2)/ee*a.width,h=((c.inVehicle?c.inVehicle.pos.z:c.pos.z)+ee/2)/ee*a.height;e.clearRect(0,0,i,i),e.save(),e.beginPath(),e.arc(n,n,n-2,0,7),e.clip(),e.fillStyle="#061014",e.fillRect(0,0,i,i),e.drawImage(a,u-l/2,h-l/2,l,l,0,0,i,i);const f=i/r,d=(v,M)=>[n+(v-(c.inVehicle?c.inVehicle.pos.x:c.pos.x))*f,n+(M-(c.inVehicle?c.inVehicle.pos.z:c.pos.z))*f];for(const v of t.capturePoints){const[M,y]=d(v.x,v.z);if(M<-40||M>i+40||y<-40||y>i+40)continue;const T=bs[t.captureState[v.id].owner];e.beginPath(),e.arc(M,y,v.r*f,0,7),e.fillStyle=T+"26",e.fill(),e.strokeStyle=T,e.lineWidth=1.5,e.stroke(),e.beginPath(),e.arc(M,y,4,0,7),e.fillStyle=T,e.fill(),e.font='bold 8px "Courier New"',e.fillStyle="#eaf2f4",e.textAlign="center",e.fillText(v.id,M,y-v.r*f-3)}for(const v of t.vehicles){if(v.destroyed||v.team!==t.player.team&&Math.hypot(v.pos.x-(c.inVehicle?c.inVehicle.pos.x:c.pos.x),v.pos.z-(c.inVehicle?c.inVehicle.pos.z:c.pos.z))>420)continue;const[M,y]=d(v.pos.x,v.pos.z);M<0||M>i||y<0||y>i||(e.save(),e.translate(M,y),e.rotate(-v.yaw),e.fillStyle=v.team==="blue"?"#6fc0ff":"#ff7a63",e.fillRect(-2.5,-2.5,5,5),e.restore())}for(const v of t.soldiers){if(v.dead||v.hidden||v.team!==t.player.team&&Math.hypot(v.pos.x-c.pos.x,v.pos.z-c.pos.z)>150)continue;const[M,y]=d(v.pos.x,v.pos.z);M<0||M>i||y<0||y>i||(e.beginPath(),e.arc(M,y,v.isPlayer?3.5:1.6,0,7),e.fillStyle=v.team==="blue"?"#9fd8ff":"#ff9a86",e.fill())}const[p,x]=d(c.inVehicle?c.inVehicle.pos.x:c.pos.x,c.inVehicle?c.inVehicle.pos.z:c.pos.z);e.save(),e.translate(p,x),e.rotate(-(c.inVehicle?c.inVehicle.yaw:c.yaw)),e.beginPath(),e.moveTo(0,-7),e.lineTo(5,5),e.lineTo(0,2),e.lineTo(-5,5),e.closePath(),e.fillStyle="#ffffff",e.fill(),e.strokeStyle="#0a1418",e.lineWidth=1,e.stroke(),e.restore(),e.restore(),c.inVehicle&&d(c.inVehicle.pos.x,c.inVehicle.pos.z),e.strokeStyle="rgba(160,200,215,.25)",e.lineWidth=1;for(let v=0;v<24;v++){const M=v/24*6.283;e.beginPath(),e.moveTo(n+Math.cos(M)*(n-6),n+Math.sin(M)*(n-6)),e.lineTo(n+Math.cos(M)*(n-2),n+Math.sin(M)*(n-2)),e.stroke()}const g=Math.floor((c.pos.x+ee/2)/170),m=Math.floor((c.pos.z+ee/2)/170);this.el["mini-grid"].textContent=`GRID ${g}.${String.fromCharCode(65+m%26)}`}drawTactical(){if(this.tacT>0)return;this.tacT=.1;const t=this.game,e=this.tac,i=this.el["tac-map"],n=i.width,r=i.height;e.clearRect(0,0,n,r),e.fillStyle="#04090c",e.fillRect(0,0,n,r);const a=t.world.mapCanvas,o=Math.min(n,r)*.92*this.tacZoom,l=(n-o)/2,c=(r-o)/2;e.imageSmoothingEnabled=!0,e.drawImage(a,l,c,o,o),e.strokeStyle="rgba(120,180,200,.1)",e.lineWidth=1;for(let v=1;v<10;v++)e.beginPath(),e.moveTo(l+o*v/10,c),e.lineTo(l+o*v/10,c+o),e.stroke(),e.beginPath(),e.moveTo(l,c+o*v/10),e.lineTo(l+o,c+o*v/10),e.stroke();const u=(v,M)=>[l+(v+ee/2)/ee*o,c+(M+ee/2)/ee*o];for(const v of t.capturePoints){const M=t.captureState[v.id],[y,T]=u(v.x,v.z),E=bs[M.owner],_=v.r/ee*o;e.beginPath(),e.arc(y,T,Math.max(10,_),0,7),e.fillStyle=E+"20",e.fill(),e.strokeStyle=E,e.lineWidth=2,e.stroke(),e.beginPath(),e.arc(y,T,Math.max(10,_),-Math.PI/2,-Math.PI/2+Math.PI*2*M.progress/100),e.strokeStyle=E,e.lineWidth=3,e.stroke(),e.fillStyle=E,e.fillRect(y-4,T-15,8,8),e.strokeStyle="#071014",e.strokeRect(y-4,T-15,8,8),e.font='bold 9px "Courier New"',e.fillStyle="#dce8ec",e.textAlign="center",e.fillText(v.id,y,T-18),e.font='8px "Courier New"',e.fillStyle="rgba(210,228,235,.85)",e.fillText(v.name,y,T+Math.max(10,_)+12),M.contested&&(e.fillStyle="#e9b95a",e.font='bold 7px "Courier New"',e.fillText("CONTESTED",y,T+Math.max(10,_)+21))}for(const v of t.vehicles){if(v.destroyed)continue;const[M,y]=u(v.pos.x,v.pos.z);e.fillStyle=v.team==="blue"?"#72c5ff":"#ff8a70",e.save(),e.translate(M,y),e.rotate(-v.yaw),e.fillRect(-3,-3,6,6),e.restore()}for(const v of t.soldiers){if(v.dead||v.hidden)continue;const[M,y]=u(v.pos.x,v.pos.z);v.isPlayer||(e.beginPath(),e.arc(M,y,v.team===t.player.team?2:2.4,0,7),e.fillStyle=v.team==="blue"?"#9fd8ff":"#ff9a86",e.fill())}const h=t.world.carrier;if(h){const[v,M]=u(h.center.x,h.center.z);e.save(),e.translate(v,M),e.fillStyle="#e9b95a",e.fillRect(-9,-22,18,44),e.strokeStyle="#071014",e.lineWidth=2,e.strokeRect(-9,-22,18,44),e.fillStyle="#071014",e.fillRect(-2,-18,4,20),e.restore()}if(t.player&&!t.player.inVehicle){const[v,M]=u(t.player.pos.x,t.player.pos.z);e.save(),e.translate(v,M),e.rotate(-t.player.yaw),e.beginPath(),e.moveTo(0,-9),e.lineTo(6,6),e.lineTo(0,3),e.lineTo(-6,6),e.closePath(),e.fillStyle="#fff",e.fill(),e.strokeStyle="#071014",e.lineWidth=1.5,e.stroke(),e.restore()}else if(t.player?.inVehicle){const v=t.player.inVehicle,[M,y]=u(v.pos.x,v.pos.z);e.save(),e.translate(M,y),e.rotate(-v.yaw),e.beginPath(),e.moveTo(0,-10),e.lineTo(7,7),e.lineTo(0,3),e.lineTo(-7,7),e.closePath(),e.fillStyle="#fff",e.fill(),e.strokeStyle="#071014",e.lineWidth=1.5,e.stroke(),e.restore()}e.font='9px "Courier New"',e.fillStyle="rgba(150,180,190,.6)",e.textAlign="left",e.fillText("N ↑   RAVEN ARCHIPELAGO   //   SCALE 1:"+Math.round(9e3/this.tacZoom),16,r-14);const f=t.soldiers.filter(v=>v.team==="blue"&&!v.dead).length,d=t.soldiers.filter(v=>v.team==="red"&&!v.dead).length;this.el["tac-blue"].textContent=f,this.el["tac-red"].textContent=d;const p=t.vehicles.filter(v=>v.team==="blue"&&!v.destroyed).length,x=t.vehicles.filter(v=>v.team==="red"&&!v.destroyed).length;this.el["tac-vehicle-count"].textContent=`VEHICLES ${p} / ${x}`;const g=t.selectedSpawnId||"NONE";this.el["tac-selected"].textContent="NEXT DEPLOY: "+(g==="NONE"?"AUTO":g);const m=t.capturePoints.map(v=>{const M=t.captureState[v.id];return`<div class="tac-obj ${t.selectedSpawnId===v.id?"active":""}" data-tacspawn="${v.id}"><i class="sdot" style="background:${bs[M.owner]}"></i>${v.name}<b>${M.owner==="neutral"?"NEUTRAL":M.owner.toUpperCase()} ${Math.round(M.progress)}%</b></div>`}).join("");m!==this.objectiveRows&&(this.objectiveRows=m,this.el["tac-objectives"].innerHTML=m)}tacWorldFromPixel(t,e){const i=this.el["tac-map"],n=Math.min(i.width,i.height)*.92*this.tacZoom,r=(i.width-n)/2,a=(i.height-n)/2;return{x:(t-r)/n*ee-ee/2,z:(e-a)/n*ee-ee/2,bx:r,by:a,base:n}}}const Sv=["KANE","VOSS","MERCER","HALE","ROURKE","DRAKE","FINCH","SLOAN","BRIGGS","TALBOT","WARD","KOVAC","REYES","MORROW","STONE","BLAKE","PRIOR","MASON","COLE","HART","NASH","PARKER","DUNN","FROST","GRAY","HOLT","IVES","KELSO","LOWE","MACK"],bv=["PVT.","CPL.","SGT.","SSGT.","LT.","SPC."];class wv{constructor(t,e,i,n,r,a={}){if(this.game=t,this.team=e,this.role=i,this.isPlayer=!!a.isPlayer,this.name=a.name||`${Vi(bv)} ${Vi(Sv)}`,this.model=gu(e,i),this.group=this.model.group,this.pos=new C(n,0,r),this.pos.y=t.world.groundAt(n,r),this.group.position.copy(this.pos),this.yaw=a.yaw||ut(0,6.28),this.group.rotation.y=this.yaw,this.health=100,this.maxHealth=100,this.dead=!1,this.crouch=!1,this.aiming=!1,this.running=!1,this.phase=ut(0,20),this.speedVis=0,this.thinkT=ut(0,.5),this.target=null,this.fireT=0,this.targetPoint=a.targetPoint||null,this.squad=a.squad||0,this.squadLeader=a.squadLeader||!1,this.inVehicle=null,this.hidden=!!a.hidden,this.vehicleTime=0,this.lastShot=0,this.stamina=100,this.deployedAt=t.time,this.marker=null,a.marker!==!1&&t.markerTex){const o=new jr({map:t.markerTex,color:e==="blue"?7521791:16743268,transparent:!0,opacity:.72,depthWrite:!1,depthTest:!0,sizeAttenuation:!0}),l=new il(o);l.scale.set(.55,.55,1),l.position.y=2.32,this.group.add(l),this.marker=l}t.scene.add(this.group),this.isPlayer&&(this.group.visible=t.camPref!=="first",this.name="SGT. RAVEN")}get headPos(){return new C(this.pos.x,this.pos.y+(this.crouch?1.1:1.55),this.pos.z)}get aimPos(){return new C(this.pos.x,this.pos.y+(this.crouch?1.05:1.45),this.pos.z)}setVisible(t){this.group.visible=t}animate(t){const e=this.model,i=this.speedVis>.4;this.phase+=t*(this.running?10.5:7)*(i?1:.35);const n=this.running?.72:.45,r=i?Math.sin(this.phase):0,a=this.aiming?1.48:i?-.25*Math.sin(this.phase):.12,o=this.crouch?.3:0;e.torso.position.y=Ot(e.torso.position.y,.95-o,Math.min(1,t*10)),e.armL.position.y=e.armR.position.y=Ot(e.armL.position.y,1.47-o,Math.min(1,t*10)),e.legL.position.y=e.legR.position.y=Ot(e.legL.position.y,.95-o*.55,Math.min(1,t*10)),this.aiming?(e.armR.rotation.x=Ot(e.armR.rotation.x,1.52,Math.min(1,t*12)),e.armL.rotation.x=Ot(e.armL.rotation.x,1.38,Math.min(1,t*12)),e.armL.rotation.z=Ot(e.armL.rotation.z,-.48,Math.min(1,t*12)),e.armR.rotation.z=Ot(e.armR.rotation.z,.05,Math.min(1,t*12))):(e.armL.rotation.z=Ot(e.armL.rotation.z,0,Math.min(1,t*10)),e.armR.rotation.z=Ot(e.armR.rotation.z,0,Math.min(1,t*10)),e.armR.rotation.x=Ot(e.armR.rotation.x,a+r*.14,Math.min(1,t*10)),e.armL.rotation.x=Ot(e.armL.rotation.x,-r*.5+.05,Math.min(1,t*10))),i?(e.legL.rotation.x=r*n,e.legR.rotation.x=-r*n,e.torso.rotation.z=Math.sin(this.phase)*.03,e.torso.rotation.x=this.running?.08:.02):(e.legL.rotation.x=Ot(e.legL.rotation.x,this.crouch?.65:0,Math.min(1,t*8)),e.legR.rotation.x=Ot(e.legR.rotation.x,this.crouch?-.2:0,Math.min(1,t*8)),e.torso.rotation.z=0,e.torso.rotation.x=0),this.crouch&&(e.torso.rotation.x=.14),e.group.position.y=this.pos.y+(i?Math.abs(Math.sin(this.phase))*.035:0),e.group.rotation.y=Ot(e.group.rotation.y,this.yaw,Math.min(1,t*12)),e.group.visible=!this.hidden&&this.group.visible!==!1}takeDamage(t,e,i=!1){this.dead||(this.health-=t,i||this.game.fx.blood(this.headPos),this.isPlayer&&this.game.onPlayerHit(t,e),this.health<=0?this.die(e):!this.isPlayer&&this.game.time-this.lastShot<1.2&&(this.aiming=!0))}die(t){this.dead||(this.dead=!0,this.health=0,this.group.visible=!1,this.hidden&&(this.hidden=!1),this.game.spawnRagdoll(this.pos.clone(),this.team,this.role,this.pos.clone().sub(t?.pos||this.pos).normalize().multiplyScalar(2)),this.game.onSoldierDeath(this,t),this.marker&&(this.marker.visible=!1))}dispose(){this.game.scene.remove(this.group)}}class Ev{constructor(t,e,i,n,r,a,o){const l=av(r,a,e,i,n,o);this.game=t,this.group=l.group,this.parts=l.parts,this.time=0,this.life=13,t.scene.add(this.group)}update(t){this.time+=t;const e=this.game.world;for(const i of this.parts){if(i.userData.settled)continue;const n=i.userData.vel;n.y-=13*t,i.position.addScaledVector(n,t);const r=e.groundAt(i.position.x,i.position.z)+i.userData.radius*.45;i.position.y<r&&(i.position.y=r,n.y<-1.5?(n.y*=-.22,n.x*=.55,n.z*=.55):(n.set(0,0,0),i.userData.settled=!0)),e.surfaceAt(i.position.x,i.position.z)===null&&i.position.y<.1&&(i.userData.settled=!0,this.splash=!0);const a=i.userData.rotVel;i.rotation.x+=a.x*t,i.rotation.y+=a.y*t,i.rotation.z+=a.z*t,i.userData.settled&&(i.rotation.x=Ot(i.rotation.x,Math.round(i.rotation.x/(Math.PI/2))*Math.PI/2,t*3),i.rotation.z=Ot(i.rotation.z,Math.round(i.rotation.z/(Math.PI/2))*Math.PI/2,t*3))}this.time>this.life&&(this.dead=!0,this.game.scene.remove(this.group))}}const Tv=new C(0,1,0),Av=new C,Rv=new C;new ue;const Cv={tank:Hx,apc:Wx,truck:Xx,buggy:qx,jet:Kr,heli:pu,boat:mu};class Rr{constructor(t,e,i,n={}){this.game=t,this.type=e,this.team=i;const r=e==="jet"?n.variant||(Math.random()<.4?"attack":"fighter"):e==="boat"?n.variant||"patrol":"default",a=Cv[e](i,r);this.def=a,this.group=a.group,this.group.position.set(n.x||0,0,n.z||0),this.yaw=n.yaw||0,this.group.rotation.y=this.yaw,this.pos=new C(n.x||0,0,n.z||0),this.basePos=this.pos.clone(),this.hp=a.hp,this.maxHp=a.hp,this.name=a.name,this.role=a.role,this.seats=a.seats,this.markerY=a.markerY||3,this.speed=0,this.vertVel=0,this.onGround=!0,this.pitch=0,this.roll=0,this.engineOn=!0,this.turretYaw=0,this.barrelPitch=0,this.cooldown=0,this.ammo=a.weapon?a.weapon.ammo:0,this.controlled=!1,this.ai=!!n.ai,this.destroyed=!1,this.occupants=[],this.passengers=[],this.lastDamage=0,this.smokeT=0,this.fireT=0,this.aiScan=0,this.aiTarget=null,this.aiEnemy=null,this.gearDown=!0,this.rotorAngle=0,this.rotorSpeed=0,this.wheelSpin=0,this.trackOffset=0,this.transport=n.transport||null,this.landedForDrop=!1,this.y=0,this.state="idle",this.warp=0,this.isPlayerVehicle=!1,this.tracerColor=i==="blue"?9425151:16751226,this.targetPoint=n.targetPoint||null,this.patrol=0,this.marker=null,this.wheelMeshes=a.wheels||[];const o=this.groundY(n.x||0,n.z||0);e==="jet"?this.y=o+1.45:e==="heli"?this.y=o+1.4:e==="boat"?this.y=0:this.y=o,this.pos.y=this.y,this.group.position.y=this.y,this.group.rotation.order="YXZ",t.scene.add(this.group),n.hidden&&(this.group.visible=!1)}groundY(t,e){return this.game.world.groundAt(t,e)}addMarker(t){if(!t)return;const e=new jr({map:t,color:this.team==="blue"?7323903:16743011,transparent:!0,opacity:.75,depthWrite:!1}),i=new il(e);i.scale.set(1.6,1.6,1),i.position.y=this.markerY+1.2,this.group.add(i),this.marker=i}get forward(){return Av.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}update(t,e=0,i=0){if(this.destroyed){this.updateWreck(t);return}this.cooldown-=t;const n=this.controlled?this.game.input:null,r=this.type;if(r==="jet"?this.updateJet(t,n):r==="heli"?this.updateHeli(t,n):r==="boat"?this.updateBoat(t,n):this.updateGround(t,n),this.def.turret){let o=this.turretYaw,l=0;if(this.controlled)o=e-this.yaw,l=i;else if(this.aiEnemy&&this.aiEnemy.pos){const u=this.aiEnemy.pos.x-this.pos.x,h=this.aiEnemy.pos.z-this.pos.z,f=(this.aiEnemy.pos.y||this.y+1)-(this.y+2);o=Math.atan2(-u,-h)-this.yaw,l=Math.atan2(f,Math.hypot(u,h)),this.cooldown<=0&&this.fire()}let c=(o-this.turretYaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.turretYaw+=It(c,-t*1.8,t*1.8),this.def.turret&&(this.def.turret.rotation.y=this.turretYaw),this.barrelPitch=Ot(this.barrelPitch,It(l,-.18,.32),t*4),this.def.barrel&&(this.def.barrel.rotation.x=this.barrelPitch),this.controlled&&this.game.input.fire&&this.cooldown<=0&&this.fire(),this.controlled&&this.type==="tank"&&this.game.input.firePrimary&&this.cooldown<=0&&this.fire()}const a=this.hp/this.maxHp;a<.45&&(this.smokeT-=t,this.smokeT<=0&&(this.smokeT=a<.2?.06:.17,this.game.fx.smoke(this.getSmokePos(),a<.2?.9:.55,a<.2?2.2:1.4))),a<.22&&(this.fireT-=t,this.fireT<=0&&(this.fireT=.07,this.game.fx.fire(this.pos.clone().add(new C(ut(-.8,.8),2,ut(-.8,.8))),.8))),this.marker&&(this.marker.visible=this.game.showMarkers&&!this.controlled)}updateGround(t,e){const i=this.type==="tank",n=this.def.speed;let r=0,a=0,o=!1;if(e)r=e.forward||0,a=e.strafe||0,o=!!e.brake,!e.forward&&!e.back&&(r=0),e.back&&(r=-1);else if(this.ai){const E=this.aiDrive(t);r=E.throttle,a=E.steer}const l=this.def.accel*(i?.55:.8);r>0?this.speed+=l*r*t:r<0?this.speed-=l*.7*t:this.speed*=1-t*(o?2.2:.55),o&&(this.speed*=1-t*2.5),this.speed=It(this.speed,-this.def.reverse,n);const c=i?.42:.78;this.yaw+=a*c*t*It(Math.abs(this.speed)/6,.18,1)*(this.speed<0?-1:1);const u=this.forward,h=this.pos.x+u.x*this.speed*t,f=this.pos.z+u.z*this.speed*t,d=this.groundY(h,f),p=this.groundY(this.pos.x,this.pos.z);d<.35&&p>.2&&this.type!=="boat"?this.speed*=.4:d-p>2.4?this.speed*=.5:(this.pos.x=h,this.pos.z=f);const x=this.pos.clone();this.game.world.resolveCollision(this.pos,i?2.6:1.9),this.pos.distanceToSquared(x)>.01&&(this.speed*=.35);const g=this.groundY(this.pos.x,this.pos.z);this.y=Ot(this.y,g+(this.type==="truck"?.1:.05),Math.min(1,t*12)),this.pos.y=this.y;const m=zx(this.pos.x,this.pos.z),v=new C(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),M=new C(Math.cos(this.yaw),0,-Math.sin(this.yaw)),y=-Math.asin(It(m.dot(v),-1,1)),T=Math.asin(It(m.dot(M),-1,1));if(this.group.position.copy(this.pos),this.group.rotation.set(y,this.yaw,T,"YXZ"),this.def.tracks){this.trackOffset+=this.speed*t*.55;for(const E of this.def.tracks)E.material.map.offset.y=this.trackOffset%1}if(this.def.wheels)for(const E of this.def.wheels)E.rotation.x+=this.speed*t*1.2;this.ai&&this.def.weapon&&this.aiEnemy&&this.cooldown<=0&&this.pos.distanceTo(this.aiEnemy.pos)<180&&this.fire()}updateJet(t,e){const i=this.def.maxSpeed||110,n=this.def.stall||34;let r=0,a=0,o=0,l=0;if(e)r=e.pitch||0,a=e.roll||0,o=Math.max(e.throttle||0,e.forward>0?1:0,this.onGround?0:.3),l=e.yaw||0,this.onGround&&(o=e.forward||0,a=0,l=e.strafe||0,this.speed>42&&e.forward>.5&&(this.onGround=!1,this.pitch=.16,this.vertVel=4.5)),e.gearToggle&&(this.gearDown=!this.gearDown,e.gearToggle=!1,this.def.gear&&(this.def.gear.visible=this.gearDown));else if(this.ai)if(this.onGround)o=1,this.speed>50&&(this.onGround=!1,this.pitch=.14,this.vertVel=3);else{const c=this.aiFly(t);r=c.pitch,a=c.roll,o=c.throttle,l=c.yaw}if(this.onGround){this.speed+=(o>0?22:o<0?-10:0)*t,this.speed*=1-t*.2,this.speed=It(this.speed,0,i),this.yaw+=l*t*.6*It(this.speed/20,0,1),this.pos.x+=-Math.sin(this.yaw)*this.speed*t,this.pos.z+=-Math.cos(this.yaw)*this.speed*t;const c=this.groundY(this.pos.x,this.pos.z);c<.3&&(this.pos.x-=-Math.sin(this.yaw)*this.speed*t,this.pos.z-=-Math.cos(this.yaw)*this.speed*t,this.speed=0),this.y=c+1.45,this.pos.y=this.y,this.group.position.copy(this.pos),this.group.rotation.set(0,this.yaw,0,"YXZ"),this.vertVel=0}else{It(this.speed/60,0,1.2),this.speed+=(o>0?this.def.accel:o<0?-this.def.accel*.8:0)*t,this.speed*=1-t*.08,this.speed=It(this.speed,12,i);const c=It(this.speed/n,.18,1.3);this.ai&&!this.controlled?(this.roll=Ot(this.roll,It(a,-1.1,1.1),t*2.4),this.pitch=Ot(this.pitch,It(r,-.45,.55),t*2.2)):(this.roll+=a*t*1.7*c,this.roll=It(this.roll,-1.55,1.55),!e&&!this.ai&&(this.roll*=1-t*.5),this.pitch+=r*t*1.15*c,this.pitch=It(this.pitch,-1.25,1.25));const u=-Math.sin(this.roll)*1.15*c;this.yaw+=(u+l*.55)*t;const h=this.speed<n;h&&(this.pitch-=t*.55*(1-this.speed/n),this.vertVel-=t*11*(1-this.speed/n));const f=new C(0,0,-1).applyEuler(new mi(this.pitch,this.yaw,0,"YXZ"));this.pos.x+=f.x*this.speed*t,this.pos.z+=f.z*this.speed*t,this.pos.y+=(f.y*this.speed+this.vertVel)*t,this.vertVel=Ot(this.vertVel,0,t*(h?.4:1.4)),this.roll=Ot(this.roll,It(this.roll,-.6,.6),t*.25),this.group.position.copy(this.pos),this.group.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");const d=this.groundY(this.pos.x,this.pos.z);this.pos.y<d+1&&(this.vertVel<-8||this.speed>70||this.hp<this.maxHp*.3?this.crash():(this.onGround=!0,this.y=d+1.45,this.pos.y=this.y,this.pitch=0,this.roll=0,this.speed*=.6)),this.pos.y<.35&&d<.2&&this.crash(),this.pos.y>600&&(this.pos.y=600)}if(this.def.rotor,this.def.gear&&(this.def.gear.visible=this.gearDown),this.def.navL&&this.def.navL.material.color.setHex(Math.sin(this.game.time*3)>0?16724770:5574928),this.ai&&this.def.weapon&&this.cooldown<=0&&this.aiEnemy){const c=Rv.copy(this.aiEnemy.pos).sub(this.pos).normalize(),u=new C(0,0,-1).applyEuler(new mi(this.pitch,this.yaw,0,"YXZ"));c.dot(u)>.93&&this.fire()}e&&e.fire&&this.cooldown<=0&&this.fire()}updateHeli(t,e){this.rotorSpeed=Ot(this.rotorSpeed,1,t*1.4),this.rotorAngle+=this.rotorSpeed*t*34,this.def.rotor&&(this.def.rotor.rotation.y=this.rotorAngle),this.def.tailRotor&&(this.def.tailRotor.rotation.x+=this.rotorSpeed*t*48);let n=0,r=0,a=0,o=0,l=0;if(e)n=(e.up?1:0)-(e.down?1:0),r=e.pitch||0,a=e.roll||0,o=e.strafe||0,l=(e.forward||0)-(e.back||0);else if(this.ai){const c=this.aiFly(t,!0);n=c.lift,r=c.pitch,a=c.roll,o=c.yaw,l=c.forward}if(this.onGround&&(n>.05?(this.vertVel+=n*9*t,this.onGround=!1):this.vertVel=0),this.onGround){const c=this.groundY(this.pos.x,this.pos.z);this.pos.y=c+1.4,this.yaw+=o*t*.4,this.group.position.copy(this.pos),this.group.rotation.set(0,this.yaw,0,"YXZ")}else{this.vertVel+=n*8*t,this.vertVel-=2*t,this.vertVel*=1-t*1.3,this.controlled&&!e.up&&!e.down&&(this.vertVel=Ot(this.vertVel,0,t*2.2)),this.pitch=Ot(this.pitch,r*.42,t*2.4),this.roll=Ot(this.roll,a*.35,t*2.4),this.yaw+=o*t*.9,this.speed=Ot(this.speed,l*34+Math.abs(r)*12,t*1.4);const c=new C(0,0,-1).applyEuler(new mi(this.pitch,this.yaw,this.roll,"YXZ"));this.pos.x+=c.x*this.speed*t,this.pos.z+=c.z*this.speed*t,this.pos.y+=this.vertVel*t,this.group.position.copy(this.pos),this.group.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");const u=this.groundY(this.pos.x,this.pos.z);this.pos.y<u+1.4&&(this.vertVel<-9||this.hp<this.maxHp*.25?this.crash():(this.pos.y=u+1.4,this.vertVel=0,this.onGround=!0,this.pitch=0,this.roll=0,this.speed=0)),this.pos.y<.3&&this.crash()}this.y=this.pos.y,this.def.beacon&&(this.def.beacon.visible=Math.sin(this.game.time*4)>0),this.ai&&this.def.weapon&&this.cooldown<=0&&this.aiEnemy&&this.fire(),e&&e.fire&&this.cooldown<=0&&this.fire()}updateBoat(t,e){let i=0,n=0;if(e)i=(e.forward||0)-(e.back||0),n=e.strafe||0;else if(this.ai){const c=this.aiBoat(t);i=c.throttle,n=c.steer}i>0?this.speed+=this.def.accel*i*t:i<0?this.speed-=this.def.accel*.8*t:this.speed*=1-t*.5,this.speed=It(this.speed,-8,this.def.speed),this.yaw+=n*t*.55*It(Math.abs(this.speed)/8,.2,1);const r=this.forward,a=this.pos.x+r.x*this.speed*t,o=this.pos.z+r.z*this.speed*t;we(a,o)<-.6?(this.pos.x=a,this.pos.z=o):this.speed*=-.2;const l=this.game.time;this.pos.y=Math.sin(l*1.4+this.pos.x*.01)*.35+Math.sin(l*.8+this.pos.z*.02)*.2,this.group.position.copy(this.pos),this.group.rotation.set(Math.sin(l*1.1)*.025,this.yaw,Math.sin(l*1.5)*.03,"YXZ"),this.ai&&this.def.weapon&&this.cooldown<=0&&this.aiEnemy&&this.pos.distanceTo(this.aiEnemy.pos)<170&&this.fire(),e&&e.fire&&this.cooldown<=0&&this.fire()}aiDrive(t){const e=this.aiTarget;let i=0,n=0;if(e){const r=e.x-this.pos.x,a=e.z-this.pos.z;if(Math.hypot(r,a)>18){let c=(Math.atan2(-r,-a)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;n=It(c*2.2,-1,1),i=Math.abs(c)>.9?.25:1;const u=this.pos.x-Math.sin(this.yaw)*14,h=this.pos.z-Math.cos(this.yaw)*14;this.groundY(u,h)<.4&&(i=-.5,n=1)}else i=0,n=.3}return Math.abs(this.speed)<.2?this.stuckT=(this.stuckT||0)+t:this.stuckT=0,this.stuckT>3&&(i=-1,n=1,this.stuckT=0),{throttle:i,steer:n}}aiFly(t,e=!1){const i=this.aiTarget||this.aiEnemy?.pos;if(!i)return e?{lift:.15,pitch:0,roll:0,yaw:0,forward:0}:{pitch:0,roll:0,throttle:.5,yaw:0};const n=i.x-this.pos.x,r=i.z-this.pos.z,a=Math.hypot(n,r);let l=(Math.atan2(-n,-r)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(e){const m=38+(this.aiEnemy?0:8)-this.pos.y;let v=It(m*.07,-.7,1);const M=It(l,-.6,.6),y=a>25?1:0;return this.transport&&this.transport.length&&a<30&&(v=It((this.groundY(this.pos.x,this.pos.z)+1.5-this.pos.y)*.1,-1,.4)),{lift:v,pitch:y*.55-m*.002,roll:0,yaw:M,forward:y}}const c=this.groundY(this.pos.x,this.pos.z),h=Math.max(c+70,90+Math.sin(this.game.time*.7+this.warp)*18)-this.pos.y;let f=It(h*.02,-.35,.45),d=It(l*-.9,-1,1),p=0;if(a<140&&(d=It(l,-.8,.8),f=It(h*.015,-.2,.3)),this.aiEnemy){const g=this.aiEnemy.pos;this.pos.distanceTo(g)<350&&g.y>this.pos.y-30&&(l=(Math.atan2(-(g.x-this.pos.x),-(g.z-this.pos.z))-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI,d=It(l*-1.2,-1,1),f=It((g.y-this.pos.y)*.01,-.2,.35))}const x=c+40;return this.pos.y<x?f=Math.max(f,.3):this.pos.y<x+20&&(f=Math.max(f,.12)),{pitch:f,roll:d,throttle:1,yaw:p}}aiBoat(t){const e=this.aiTarget;if(!e)return{throttle:0,steer:0};const i=e.x-this.pos.x,n=e.z-this.pos.z,r=Math.hypot(i,n);let o=(Math.atan2(-i,-n)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;const l=-Math.sin(this.yaw),c=-Math.cos(this.yaw);if(this.groundY(this.pos.x+l*24,this.pos.z+c*24)>-1.2){const u=this.yaw+1.1,h=this.yaw-1.1,f=this.groundY(this.pos.x-Math.sin(u)*28,this.pos.z-Math.cos(u)*28),d=this.groundY(this.pos.x-Math.sin(h)*28,this.pos.z-Math.cos(h)*28);return{throttle:.55,steer:f>d?-1:1}}return{throttle:r>30?1:0,steer:It(o*1.6,-1,1)}}fire(){if(this.destroyed||!this.def.weapon)return;const t=this.def.weapon;if(this.cooldown>0)return;if(this.ammo<=0){this.cooldown=1;return}this.cooldown=t.cooldown,t.cal!=="cannon"&&this.ammo--;const e=this.getMuzzleWorld();let i;this.def.barrel?(this.def.barrel.updateMatrixWorld(!0),i=new C(0,0,-1).applyQuaternion(this.def.barrel.getWorldQuaternion(new Ei))):this.def.turret?(this.def.turret.updateMatrixWorld(!0),i=new C(0,0,-1).applyQuaternion(this.def.turret.getWorldQuaternion(new Ei))):i=new C(0,0,-1).applyQuaternion(this.group.getWorldQuaternion(new Ei)),(this.type==="jet"||this.type==="heli")&&(i.y+=this.ai?this.aiEnemy?.004:-.01:0);const n=t.cal==="cannon"?.002:.013;i.x+=(Math.random()-.5)*n,i.y+=(Math.random()-.5)*n,i.z+=(Math.random()-.5)*n,i.normalize(),this.game.hitscan(e,i,{dmg:t.dmg,team:this.team,range:t.cal==="cannon"?900:700,tracer:t.cal!=="cannon",color:this.tracerColor,splash:t.splash||0,source:this,caliber:t.cal}),this.game.fx.muzzle(e,i,t.cal==="cannon"?2.2:.9),t.cal==="cannon"?(this.game.shakeAt(this.pos,.4),this.def.muzzle,this.def.barrel&&(this.barrelPitch-=.06),this.game.audio.boom(this.pos,.35)):this.game.audio.gun(this.pos,.18),this.ammo<=0&&t.cal!=="cannon"&&(this.ammo=t.ammo)}getMuzzleWorld(){let t=new C(0,1.4,-4);return this.def.barrel?(this.def.barrel.updateMatrixWorld(!0),t.set(0,0,-3.8),this.def.barrel.localToWorld(t)):this.def.turret?(this.def.turret.updateMatrixWorld(!0),t.set(0,.4,-1.4),this.def.turret.localToWorld(t)):(t.set(0,1.2,-2.5),this.group.localToWorld(t)),t}getSmokePos(){return this.pos.clone().add(new C(ut(-1,1),2.2,ut(-1,1)))}takeDamage(t,e){this.destroyed||(this.hp-=t,this.lastDamage=this.game.time,this.controlled&&this.game.damageFlash(Math.min(.7,t/160)),this.hp<=0&&this.destroy(e))}crash(){this.destroyed||(this.hp=0,this.game.explode(this.pos.clone(),9,140,this.team,this),this.destroy(null,!0),this.controlled&&this.game.playerVehicleCrash(this))}destroy(t,e=!1){this.destroyed||(this.destroyed=!0,this.speed=0,this.vertVel=-3,this.engineOn=!1,Yx(this.group),this.group.rotation.z+=ut(-.3,.3),this.marker&&(this.marker.visible=!1),this.game.explode(this.pos.clone(),e?12:8,120,this.team==="blue"?"red":"blue",this,!0),this.game.onVehicleDestroyed(this),this.controlled&&this.game.playerVehicleCrash(this))}updateWreck(t){if(this.type==="jet"||this.type==="heli"){const e=this.groundY(this.pos.x,this.pos.z);this.pos.y>e+.7&&(this.vertVel-=t*15,this.pos.y+=this.vertVel*t,this.pos.x+=-Math.sin(this.yaw)*4*t,this.pos.z+=-Math.cos(this.yaw)*4*t,this.group.rotation.z+=t*.4,this.pos.y<e+.7&&(this.pos.y=e+.7,this.game.explode(this.pos.clone(),8,60,"none",null,!0))),this.group.position.copy(this.pos),this.smokeT-=t,this.smokeT<=0&&(this.smokeT=.18,this.game.fx.smoke(this.pos.clone().add(new C(ut(-2,2),1.5,ut(-2,2))),.8,2.2)),this.fireT<=0&&this.game.time-this.lastDamage<12&&(this.fireT=.12,this.game.fx.fire(this.pos.clone().add(new C(ut(-1.5,1.5),.8,ut(-1.5,1.5))),.7))}else this.smokeT-=t,this.smokeT<=0&&(this.smokeT=.3,this.game.fx.smoke(this.pos.clone().add(new C(ut(-1,1),2,ut(-1,1))),.6,1.8))}cameraLocal(t="third"){if(t==="cockpit")return new C(...this.def.cockpit||[0,2,0]);const e=this.def.camOffset||[0,4,10];return this.type==="jet"?new C(e[0],e[1],e[2]+4):new C(e[0],e[1],e[2])}getExitPosition(){const t=this.def.exit||[2,1,0],e=new C(t[0],0,t[2]);return e.applyAxisAngle(Tv,this.yaw),new C(this.pos.x+e.x,0,this.pos.z+e.z)}dispose(){this.game.scene.remove(this.group),this.group.traverse(t=>{t.geometry&&t.geometry.dispose()})}}const Pv=new C(0,1,0),He=new C,yi=new C,Mi=new C,ws={rifleman:{name:"AR-14 CARBINE",mag:30,reserve:210,dmg:28,rpm:640,spread:.012},medic:{name:"AR-14 CARBINE",mag:30,reserve:210,dmg:28,rpm:640,spread:.012},engineer:{name:"SG-9 BREACHER",mag:8,reserve:72,dmg:62,rpm:180,spread:.026},support:{name:"LMG-240 SAW",mag:80,reserve:320,dmg:24,rpm:750,spread:.019},scout:{name:"DMR-7 SCOUT",mag:12,reserve:96,dmg:52,rpm:240,spread:.006}};class Lv{constructor(t){this.game=t,this.s=null,this.lookYaw=0,this.lookPitch=0,this.vy=0,this.onGround=!0,this.stamina=100,this.sprinting=!1,this.aiming=!1,this.fireCd=0,this.reloading=!1,this.reloadT=0,this.grenades=[],this.nades=3,this.touchMove={x:0,y:0},this.touchThrottle=0,this.touchFire=!1,this.touchUp=!1,this.touchDown=!1,this.touchBrake=!1,this.aimHeld=!1,this.jumpQueued=!1,this.kills=0,this.deaths=0,this.captures=0,this.vehicleTime=0,this.lastDamage=-20,this.respawnT=0,this.dead=!1,this.hoverAssist=!0,this.stepClock=0,this.recoil=0,this._grenadeGeo=new Fe(.09,6,5),this._grenadeMat=new Ye({color:2896679,roughness:.8}),this._muzzleLight=null}get inVehicle(){return this.s?this.s.inVehicle:null}get team(){return this.s?this.s.team:"blue"}spawn(t,e,i,n="rifleman"){const r=this.game;return this.s&&r.scene.remove(this.s.group),this.s=r.spawnSoldier(t,n,e,i,{isPlayer:!0,yaw:this.lookYaw+Math.PI,marker:!1}),this.s.weaponName=ws[n]?.name||"AR-14 CARBINE",this.s.ammo=ws[n]?.mag||30,this.s.reserve=ws[n]?.reserve||210,this.s.reloading=!1,this.s.squadSize=4,this.s.hidden=r.camPref==="first",this.s.group.visible=!this.s.hidden,this.weapon=ws[n]||ws.rifleman,this.magSize=this.weapon.mag,this.dead=!1,this.respawnT=0,this.vy=0,this.onGround=!0,this.stamina=100,this.aiming=!1,this.reloading=!1,this.reloadT=0,this.fireCd=0,this.nades=3,this.grenades.forEach(a=>r.scene.remove(a.mesh)),this.grenades.length=0,this.vehicleTime=0,this.placeCameraBehind(),this.s}placeCameraBehind(){const t=this.s;if(!t)return;let e=null,i=1e9;for(const n of this.game.capturePoints){if(this.game.captureState[n.id].owner!==t.team)continue;const r=(n.x-t.pos.x)**2+(n.z-t.pos.z)**2;r<i&&(i=r,e=n)}e||(e=this.game.capturePoints[0]),this.lookYaw=Math.atan2(-(e.x-t.pos.x),-(e.z-t.pos.z)),this.lookPitch=-.04,this.updateCamera(1,!0)}look(t,e){if(this.dead)return;const i=(this.game.settings.sensitivity||1)*(this.inVehicle?.9:1);this.lookYaw-=t*.0024*i;const n=this.game.settings.invertY?-1:1;this.lookPitch-=e*.002*i*n,this.lookPitch=It(this.lookPitch,-1.2,1.15),this.lookYaw>Math.PI&&(this.lookYaw-=Math.PI*2),this.lookYaw<-Math.PI&&(this.lookYaw+=Math.PI*2)}key(...t){const e=this.game.keys;for(const i of t)if(e[i])return!0;return!1}handleInput(t){const e=this.game,i=this.s;if(!i)return;this.fireCd-=t;const n=!i.dead,r=n?(this.key("KeyW","ArrowUp")?1:0)-(this.key("KeyS","ArrowDown")?1:0)+-this.touchMove.y:0,a=n?(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+this.touchMove.x:0;if(e.input.forward=It(r,-1,1),e.input.back=Math.max(0,-e.input.forward),e.input.back>0&&(e.input.forward=0),e.input.strafe=It(a,-1,1),e.input.brake=(this.key("Space")||this.touchBrake)&&!this.inVehicle,e.input.fire=!!e.mouseDown||!!this.touchFire||!!this.inVehicle&&this.key("KeyF"),e.input.firePrimary=e.input.fire,e.input.aim=!!this.aimHeld,e.input.up=this.key("Space")||this.touchUp,e.input.down=this.key("ControlLeft","ControlRight")||this.touchDown,e.input.throttle=this.key("ShiftLeft","ShiftRight")?1:0,this.inVehicle){const o=this.inVehicle;o.type==="jet"?(e.input.pitch=(this.key("KeyW","ArrowUp")?1:0)-(this.key("KeyS","ArrowDown")?1:0)+(this.touchUp?1:0)-(this.touchDown?1:0),e.input.roll=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.yaw=0):o.type==="heli"?(e.input.strafe=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.pitch=0,e.input.roll=0,e.input.forward=(this.key("KeyW","ArrowUp")?1:0)+Math.max(0,-this.touchMove.y),e.input.back=(this.key("KeyS","ArrowDown")?1:0)+Math.max(0,this.touchMove.y),e.input.up=this.key("Space")||this.touchUp,e.input.down=this.key("ControlLeft","ControlRight")||this.touchDown):(e.input.forward=(this.key("KeyW","ArrowUp")?1:0)+this.touchUp,e.input.back=(this.key("KeyS","ArrowDown")?1:0)+this.touchDown,e.input.strafe=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.brake=this.key("Space")||this.touchBrake),this.vehicleTime+=t}}updateMovement(t){const e=this.game,i=this.s;if(!i||i.dead)return;const n=e.input.forward,r=e.input.strafe;let a=Math.min(1,Math.hypot(n,r));this.sprinting=this.key("ShiftLeft","ShiftRight")&&n>.45&&!this.aiming&&this.stamina>3,this.aiming=!!e.input.aim&&!this.sprinting;const o=e.world.groundAt(i.pos.x,i.pos.z);let l=6.3;i.crouch&&(l=2.9),this.aiming&&(l=Math.min(l,4.1)),this.sprinting&&(l=10.4),o<.55&&(l*=.45),this.sprinting?this.stamina=Math.max(0,this.stamina-t*17):this.stamina=Math.min(100,this.stamina+t*(a>.1?7:15));const c=Math.sin(this.lookYaw),u=Math.cos(this.lookYaw);let h=(-c*n+u*r)*l*a,f=(-u*n-c*r)*l*a;if(this.aiming&&(h*=.75,f*=.75),a>.05){const p=i.pos.x+h*t,x=i.pos.z+f*t;e.world.groundAt(p,x)>-.9?(i.pos.x=p,i.pos.z=x):e.world.groundAt(i.pos.x+h*t,i.pos.z)>-.9?i.pos.x+=h*t:e.world.groundAt(i.pos.x,i.pos.z+f*t)>-.9&&(i.pos.z+=f*t),e.world.resolveCollision(i.pos,.55),e.world.resolveCollision(i.pos,0)}const d=e.world.groundAt(i.pos.x,i.pos.z);(this.key("Space")||this.jumpQueued)&&this.onGround&&!this.inVehicle&&(this.vy=5.9,this.onGround=!1),this.jumpQueued=!1,this.onGround?(i.pos.y=Ot(i.pos.y,d,Math.min(1,t*22)),Math.abs(i.pos.y-d)>1.2&&(this.onGround=!1,this.vy=0)):(this.vy-=19*t,i.pos.y+=this.vy*t,i.pos.y<=d&&(i.pos.y=d,this.vy=0,this.onGround=!0)),i.group.position.copy(i.pos),i.yaw=this.lookYaw,i.running=this.sprinting,i.aiming=this.aiming,i.crouch=!!e.crouch,i.speedVis=a*l,i.animate(t),this.sprinting&&this.onGround&&(this.stepClock+=t*9,this.stepClock>1&&(this.stepClock=0,e.audio.footstep())),e.time-this.lastDamage>6.5&&i.health<100&&(i.health=Math.min(100,i.health+t*7)),i.pos.y<-8&&(i.pos.y=e.world.groundAt(i.pos.x,i.pos.z))}updateWeapons(t){const e=this.game,i=this.s;if(!(!i||i.dead||this.inVehicle)){if(this.reloading&&(this.reloadT-=t,i.reloading=!0,this.reloadT<=0)){const n=this.magSize-i.ammo,r=Math.min(n,i.reserve);i.ammo+=r,i.reserve-=r,this.reloading=!1,i.reloading=!1}i.aiming=this.aiming,this.recoil=Math.max(0,this.recoil-t*4.5),e.input.fire&&!this.reloading&&this.fireCd<=0&&i.ammo>0&&this.fire(),this.updateGrenades(t)}}fire(){const t=this.game,e=this.s,i=t.camera;i.getWorldDirection(yi);const n=this.aiming?this.weapon.spread*.35:this.weapon.spread*(1.5+Math.abs(t.input.strafe)*.8+Math.abs(t.input.forward)*.8);yi.x+=ut(-n,n),yi.y+=ut(-n,n),yi.z+=ut(-n,n),yi.normalize();const r=new C(i.position.x,i.position.y,i.position.z);e.ammo--,this.fireCd=60/this.weapon.rpm,this.recoil=Math.min(.09,this.recoil+.012),this.lookPitch=It(this.lookPitch+ut(.003,.008)*(this.aiming?.45:1),-1.2,1.15),this.lookYaw+=ut(-.0025,.0025);const a=e.aimPos.addScaledVector(yi,.55);t.fx.muzzle(a,yi,this.aiming?.55:.7),t.audio.gun(null,.7),t.hitscan(r,yi,{dmg:this.weapon.dmg,team:e.team,range:420,tracer:!0,color:e.team==="blue"?10475775:16756890,source:e,fromPlayer:!0,weapon:this.weapon.name}),e.ammo<=0&&this.startReload()}startReload(){const t=this.s;!t||t.dead||this.reloading||t.reserve<=0||t.ammo>=this.magSize||(this.reloading=!0,this.reloadT=1.85,this.game.audio.reload())}throwGrenade(){const t=this.game,e=this.s;if(!e||e.dead||this.inVehicle||this.nades<=0)return;this.nades--,t.camera.getWorldDirection(yi);const i=new se(this._grenadeGeo,this._grenadeMat);i.position.copy(t.camera.position).addScaledVector(yi,.8),i.castShadow=!0,t.scene.add(i),this.grenades.push({mesh:i,vel:yi.clone().multiplyScalar(19).add(new C(0,4,0)),fuse:2.4,team:e.team}),t.audio.click()}updateGrenades(t){const e=this.game;for(let i=this.grenades.length-1;i>=0;i--){const n=this.grenades[i];n.fuse-=t,n.vel.y-=17*t,n.mesh.position.addScaledVector(n.vel,t);const r=e.world.groundAt(n.mesh.position.x,n.mesh.position.z);n.mesh.position.y<r+.12&&(n.mesh.position.y=r+.12,n.vel.y<-2?(n.vel.y*=-.32,n.vel.x*=.6,n.vel.z*=.6):n.vel.set(n.vel.x*.82,0,n.vel.z*.82)),n.fuse<=0&&(e.explode(n.mesh.position.clone(),9.5,120,n.team,this.s),e.scene.remove(n.mesh),this.grenades.splice(i,1))}}toggleVehicle(){const t=this.game;if(!this.s||this.s.dead)return;if(this.s.inVehicle){this.exitVehicle();return}const e=t.interactVehicle;e&&this.enterVehicle(e)}enterVehicle(t){const e=this.game,i=this.s;!t||t.destroyed||(i.inVehicle=t,t.controlled=!0,t.isPlayerVehicle=!0,i.hidden=!0,i.group.visible=!1,this.aiming=!1,e.interactVehicle=null,e.audio.click(),e.hud.notify(t.name+" — "+(t.type==="jet"?"FLIGHT CONTROL ACTIVE":"SYSTEMS ONLINE")))}exitVehicle(){const t=this.game,e=this.s,i=e.inVehicle;if(!i)return;const n=i.getExitPosition();e.pos.set(n.x,Math.max(t.world.groundAt(n.x,n.z),i.pos.y-.4),n.z),e.inVehicle=null,i.controlled=!1,i.isPlayerVehicle=!1,e.hidden=t.camPref==="first",e.group.visible=!e.hidden,e.group.position.copy(e.pos),this.onGround=!0,this.vy=0,!i.onGround&&(i.type==="jet"||i.type==="heli")&&(e.pos.y=i.pos.y,this.vy=-2,this.onGround=!1),t.audio.click()}updateCamera(t,e=!1){const i=this.game,n=this.s;if(!n)return;const r=i.camera,a=e?1:Math.min(1,t*16);let o=72;const l=n.inVehicle;if(i.replay){const u=i.replay.t,h=i.replay.pos,f=i.replay.yaw+1.2+u*.4;r.position.set(h.x+Math.sin(f)*26,h.y+9+u*1.5,h.z+Math.cos(f)*26),r.lookAt(h.x,h.y+1.8,h.z)}else if(l){const u=l;if(o=u.type==="jet"?78:72,i.camPref==="first"){const h=u.cameraLocal("cockpit");u.group.updateMatrixWorld(!0),He.copy(h),u.group.localToWorld(He),r.position.lerp(He,a);const f=u.forward;Mi.copy(r.position).addScaledVector(f,45),Mi.y+=Math.tan(this.lookPitch)*40,r.lookAt(Mi),r.rotateZ(0)}else{const h=u.cameraLocal("third");He.copy(h).applyAxisAngle(Pv,u.yaw),Mi.copy(u.pos),Mi.y+=u.type==="jet"?4:2.2,He.add(u.pos),He.y<i.world.groundAt(He.x,He.z)+1.2&&(He.y=i.world.groundAt(He.x,He.z)+1.2),r.position.lerp(He,a),Mi.addScaledVector(u.forward,10),r.lookAt(Mi),(u.type==="jet"||u.type==="heli")&&r.rotateZ(-u.roll*.25)}r.up.set(0,1,0)}else{const u=n.crouch,h=n.pos.y+(u?1.12:1.62);if(i.camPref==="first")r.position.set(n.pos.x,h,n.pos.z),r.rotation.order="YXZ",r.rotation.set(this.lookPitch,this.lookYaw,0),o=this.aiming?55:72;else{const f=this.aiming?2.4:5.6,d=this.lookPitch,p=n.pos.x,x=n.pos.y+(u?1.05:1.5),g=n.pos.z;He.set(p+Math.sin(this.lookYaw)*Math.cos(d)*f,x-Math.sin(d)*f+.55,g+Math.cos(this.lookYaw)*Math.cos(d)*f);const m=i.world.groundAt(He.x,He.z)+.7;He.y<m&&(He.y=m),r.position.lerp(He,e?1:Math.min(1,t*20)),Mi.set(p,x,g),Mi.x-=Math.sin(this.lookYaw)*3.2,Mi.z-=Math.cos(this.lookYaw)*3.2,r.lookAt(Mi),o=this.aiming?50:70}}const c=i.fx.shake||0;if(c>.01&&(r.position.x+=(Math.random()-.5)*c*.5,r.position.y+=(Math.random()-.5)*c*.35,r.position.z+=(Math.random()-.5)*c*.5,r.rotation.z+=(Math.random()-.5)*c*.03),!e){const u=Ot(r.fov,o,Math.min(1,t*10));Math.abs(u-r.fov)>.05&&(r.fov=u,r.updateProjectionMatrix())}}toggleCamera(){const t=this.game;t.camPref=t.camPref==="first"?"third":"first",t.settings.camera=t.camPref,t.saveSettings(),this.s&&!this.s.inVehicle&&(this.s.hidden=t.camPref==="first",this.s.group.visible=!this.s.hidden),t.hud.notify(t.camPref==="first"?"FIRST PERSON":"THIRD PERSON")}toggleCrouch(){this.game.crouch=!this.game.crouch,this.s&&(this.s.crouch=this.game.crouch)}tryJump(){this.jumpQueued=!0}onDamaged(t,e){this.lastDamage=this.game.time;const i=this.s;i&&i.health<30&&this.game.audio.alarm()}die(t){this.deaths++,this.dead=!0,this.aiming=!1,this.reloading=!1,this.s.reloading=!1,this.respawnT=this.game.replay?5:5.5,this.game.spectating=!0,this.game.interactVehicle=null,this.game.exitPointerLock()}respawn(t,e){const i=this.game,n=this.s;this.dead=!1,this.respawnT=0,this.reloading=!1,this.reloadT=0,this.fireCd=0,this.vy=0,this.onGround=!0,this.stamina=100,this.grenades.forEach(r=>i.scene.remove(r.mesh)),this.grenades.length=0,this.nades=3,n.inVehicle&&(n.inVehicle.controlled=!1,n.inVehicle=null),n.dead=!1,n.health=100,n.pos.set(t,i.world.groundAt(t,e),e),n.group.position.copy(n.pos),n.hidden=i.camPref==="first",n.group.visible=!n.hidden,n.marker&&(n.marker.visible=!1),n.ammo=this.magSize,n.reserve=this.weapon.reserve,n.weaponName=this.weapon.name,this.lastDamage=i.time-20,i.spectating=!1,i.replay=null,this.placeCameraBehind(),i.hud.notify("REDEPLOYED")}dispose(){this.grenades.forEach(t=>this.game.scene.remove(t.mesh)),this.grenades.length=0,this.s&&(this.game.scene.remove(this.s.group),this.s=null)}}const Iv={recruit:.65,regular:1,veteran:1.4},$n=new C,Cr=new C;class Dv{constructor(t){this.game=t,this.respawnT=2,this.objectiveT=0,this.squadTarget={blue:[],red:[]},this.cleanupT=0,this.vehicleScanT=0}pickSquadTargets(){const t=this.game;for(const e of["blue","red"]){const i=t.capturePoints.filter(o=>t.captureState[o.id].owner!==e).sort((o,l)=>{const c=Math.min(...t.capturePoints.filter(h=>t.captureState[h.id].owner===e).map(h=>Pe(o.x,o.z,h.x,h.z))),u=Math.min(...t.capturePoints.filter(h=>t.captureState[h.id].owner===e).map(h=>Pe(l.x,l.z,h.x,h.z)));return c-u}),r=t.capturePoints.filter(o=>t.captureState[o.id].owner===e)[0]||t.capturePoints[0],a=[];for(let o=0;o<8;o++){let l=i.length?i[o%i.length]:r;a.push(l)}this.squadTarget[e]=a}}objectiveFor(t){const e=this.squadTarget[t.team]||[],i=t.aiSquad??0;return e[i%Math.max(1,e.length)]||this.game.capturePoints[0]}los(t,e){const i=e.x-t.x,n=e.z-t.z,r=e.y-t.y,a=Math.hypot(i,n),o=Math.min(20,Math.ceil(a/8));for(let l=1;l<o;l++){const c=l/o,u=t.x+i*c,h=t.z+n*c,f=t.y+r*c;if(we(u,h)>f+.35)return!1}return!0}findTarget(t){const e=this.game;let i=null,n=190;const r=t.pos.x,a=t.pos.z;for(const o of e.soldiers){if(o.dead||o===t||o.team===t.team)continue;const l=o.inVehicle?o.inVehicle.pos.x:o.pos.x,c=o.inVehicle?o.inVehicle.pos.z:o.pos.z,u=Pe(r,a,l,c);if(u<n){const h=o.inVehicle?Cr.set(l,o.inVehicle.pos.y+2,c):o.headPos;this.los(t.aimPos,h)&&(n=u,i=o)}}if(!i)for(const o of e.vehicles){if(o.destroyed||o.team===t.team)continue;const l=Pe(r,a,o.pos.x,o.pos.z);if(l<150&&l<n&&this.los(t.aimPos,Cr.set(o.pos.x,o.pos.y+2,o.pos.z)))return n=l,i=o,{target:o,isVehicle:!0,dist:l}}return i?{target:i,isVehicle:!1,dist:n}:null}updateSoldiers(t){const e=this.game,i=Iv[e.settings.difficulty]||1;this.objectiveT-=t,this.objectiveT<=0&&(this.objectiveT=9,this.pickSquadTargets());for(const n of e.soldiers){if(n.isPlayer||n.dead||n.inVehicle)continue;n.aiState||(n.aiSquad=Math.floor(Math.random()*8),n.aiState={scanT:ut(0,.5),target:null,targetVehicle:!1,move:null,stuckT:0,lastX:n.pos.x,lastZ:n.pos.z,strafe:Math.random()<.5?1:-1,hold:ut(0,1.5),speed:ut(4.4,5.4)});const r=n.aiState;if(r.scanT-=t,r.hold-=t,r.scanT<=0){r.scanT=ut(.3,.55);const h=this.findTarget(n);r.target=h?h.target:null,r.targetVehicle=h?h.isVehicle:!1,r.dist=h?h.dist:0}r.target&&(r.target.dead||r.target.destroyed)&&(r.target=null);let a=0,o=0;const l=r.target;if(l){const h=l.pos||l.pos===0?l.pos:null,f=l.inVehicle?l.inVehicle.pos.x:h?h.x:l.pos.x,d=l.inVehicle?l.inVehicle.pos.z:h?h.z:l.pos.z,p=Pe(n.pos.x,n.pos.z,f,d);p>55?(a=f-n.pos.x,o=d-n.pos.z):p<14?(a=n.pos.x-f,o=n.pos.z-d):(a=-(d-n.pos.z)*r.strafe,o=(f-n.pos.x)*r.strafe),n.aiming=!0,n.yaw=Math.atan2(-(f-n.pos.x),-(d-n.pos.z))}else{const h=this.objectiveFor(n);if(!r.move||!r.targetObj||r.targetObj.id!==h.id||Pe(n.pos.x,n.pos.z,r.move.x,r.move.z)<6){r.targetObj=h;const d=Math.random()*6.283,p=h.r*.7*Math.sqrt(Math.random());r.move={x:h.x+Math.cos(d)*p,z:h.z+Math.sin(d)*p}}Pe(n.pos.x,n.pos.z,r.move.x,r.move.z)>4?(a=r.move.x-n.pos.x,o=r.move.z-n.pos.z):r.hold=1,n.aiming=!1}let c=!1;const u=Math.hypot(a,o);if(u>.6&&r.hold<=0){let h=a/u,f=o/u;const d=n.pos.x+h*5.5,p=n.pos.z+f*5.5;if(e.world.groundAt(d,p)<.45){const v=r.strafe,M=-f*v,y=h*v;e.world.groundAt(n.pos.x+M*6,n.pos.z+y*6)>.45?(h=M,f=y):(h=-h,f=-f)}const x=l?r.dist>55?r.speed*1.25:r.speed*.8:r.speed*(u>40?1.3:1),g=n.pos.x+h*x*t,m=n.pos.z+f*x*t;if(e.world.groundAt(g,m)>-.6){n.pos.x=g,n.pos.z=m,e.world.resolveCollision(n.pos,.5);const v=e.world.groundAt(n.pos.x,n.pos.z);n.pos.y=_d.lerp(n.pos.y,v,Math.min(1,t*18)),n.yaw=Math.atan2(-h,-f),c=!0}}if(n.animate(t),n.speedVis=c?5:0,n.running=c&&(l?r.dist>55:u>50),n.crouch=!1,n.fireT=(n.fireT||0)-t,l&&n.fireT<=0){const h=l.inVehicle?l.inVehicle.pos:l.pos,f=l.inVehicle?Cr.set(h.x,h.y+1.6,h.z):r.targetVehicle?Cr.set(l.pos.x,l.pos.y+1.8,l.pos.z):l.aimPos,d=Pe(n.pos.x,n.pos.z,h.x,h.z);if(d<175&&this.los(n.aimPos,f)){n.fireT=ut(.32,.62)*(n.role==="support"?.7:1),$n.copy(f),$n.x+=ut(-1.4,1.4),$n.y+=ut(-1.2,1.2),$n.z+=ut(-1.4,1.4);const p=n.aimPos.clone();e.fx.muzzle(p,$n.clone().sub(p).normalize(),.55),e.fx.tracer(p,$n,n.team==="blue"?10475775:16756890),Pe(e.camera.position.x,e.camera.position.z,n.pos.x,n.pos.z)<120&&e.audio.gun(null,.3);const x=It(.46-d*.0024,.08,.4)*i;if(Math.random()<x){const g=(n.role==="support"?ut(11,17):n.role==="scout"?ut(16,24):ut(9,15))*(.75+i*.25);l.takeDamage(g,n)}}}r.stuckT+=t,r.stuckT>2.4&&(Pe(r.lastX,r.lastZ,n.pos.x,n.pos.z)<.5&&!l&&(r.move=null,r.strafe*=-1,r.hold=0),r.lastX=n.pos.x,r.lastZ=n.pos.z,r.stuckT=0)}}updateVehicleTargets(t){const e=this.game;if(this.vehicleScanT-=t,!(this.vehicleScanT>0)){this.vehicleScanT=1.4;for(const i of e.vehicles){if(!i.ai||i.controlled||i.destroyed)continue;let n=null,r=340;for(const o of e.soldiers){if(o.dead||o.team===i.team)continue;const l=Pe(i.pos.x,i.pos.z,o.pos.x,o.pos.z);l<r&&(r=l,n=o)}i.aiEnemy=n;const a=i.aiTarget&&Pe(i.pos.x,i.pos.z,i.aiTarget.x,i.aiTarget.z)<(i.type==="boat"?55:30);if(!i.aiTarget||a||Math.random()<.06)if(i.type==="boat"){let o=null;for(let l=0;l<12;l++){const c=Math.random()*6.283,u=60+Math.random()*160,h=i.basePos.x+Math.cos(c)*u,f=i.basePos.z+Math.sin(c)*u;if(we(h,f)<-2.5){o={x:h,z:f};break}}i.aiTarget=o||{x:i.basePos.x,z:i.basePos.z}}else{const o=e.capturePoints.filter(l=>e.captureState[l.id].owner!==i.team);i.aiTarget=o.length?Vi(o):Vi(e.capturePoints)}}}}maintain(t){const e=this.game,i=e.match;if(!(!i||!i.active||i.over)){if(this.cleanupT-=t,this.respawnT-=t,this.cleanupT<=0){this.cleanupT=1.5;for(let n=e.soldiers.length-1;n>=0;n--){const r=e.soldiers[n];!r.isPlayer&&r.dead&&e.time-(r.deathTime||0)>12&&(r.dispose(),e.soldiers.splice(n,1))}}if(!(this.respawnT>0)){this.respawnT=2.4;for(const n of["blue","red"]){const r=e.botTarget?.[n]||0,a=e.soldiers.filter(c=>c.team===n&&!c.dead&&!c.isPlayer).length;if(a>=r||i[n+"Tickets"]<=0)continue;const o=e.capturePoints.filter(c=>e.captureState[c.id].owner===n);if(!o.length)continue;const l=Math.min(3,r-a);for(let c=0;c<l;c++){const u=Vi(o),h=e.pickSpawn(u,"infantry");h&&e.spawnBot(n,h.x+ut(-4,4),h.z+ut(-4,4))}}}}}}const ih={blue:4956136,red:15229263,neutral:10135206};class Nv{constructor(t){this.game=t,this.match=null,this.rallyT=0}reset(t,e,i={}){const n=this.game,r=i.tickets||350;this.match={mode:e,playerTeam:t,startTickets:r,blueTickets:r,redTickets:r,active:!0,over:!1,noEnd:e==="sandbox"||e==="testing",startedAt:n.time,endAt:n.time+900,blueDeaths:0,redDeaths:0},n.match=this.match,n.matchTime=0,n.captureTime={};for(const a of n.capturePoints){n.captureTime[a.id]=0;const o=n.captureState[a.id];o.owner=a.start,o.progress=a.start==="neutral"?0:100,o.captureTeam=null,o.contested=!1,this.paintFlag(a.id,o.owner)}return n.zoneCounts={},this.match}paintFlag(t,e){const i=this.game.world.flags&&this.game.world.flags[t];i&&i.clothMat&&i.clothMat.color.setHex(ih[e]||ih.neutral)}onDeath(t){const e=this.match;!e||e.over||(t==="blue"?(e.blueTickets=Math.max(0,e.blueTickets-.45),e.blueDeaths++):t==="red"&&(e.redTickets=Math.max(0,e.redTickets-.45),e.redDeaths++))}capturePointNear(t,e,i=0){for(const n of this.game.capturePoints)if(Pe(t,e,n.x,n.z)<n.r+i)return n;return null}update(t){const e=this.game,i=this.match;if(!i||!i.active||i.over)return;e.matchTime+=t;let n=0,r=0;const a={};for(const l of e.capturePoints){let c=0,u=0;for(const d of e.soldiers){if(d.dead)continue;const p=d.inVehicle?d.inVehicle.pos.x:d.pos.x,x=d.inVehicle?d.inVehicle.pos.z:d.pos.z;Pe(p,x,l.x,l.z)>l.r||(d.team==="blue"?c++:u++)}a[l.id]={blue:c,red:u};const h=e.captureState[l.id],f=h.owner;if(c>0&&u>0)h.contested=!0,h.captureTeam=null;else if(c>0||u>0){h.contested=!1;const d=c>0?"blue":"red",p=c>0?c:u;if(h.owner===d)h.progress=100,h.captureTeam=null;else{h.captureTeam!==d&&(h.captureTeam=d,h.progress=0);const x=100/7.5*It(.55+p*.32,.55,2.4);h.progress=Math.min(100,h.progress+t*x),h.progress>=100&&(h.owner=d,h.progress=100,h.captureTeam=null,e.captureTime[l.id]=e.matchTime,this.onCaptured(l,d,c,u))}}else h.contested=!1,h.captureTeam&&h.owner!==h.captureTeam?(h.progress=Math.max(0,h.progress-t*8),h.progress<=0&&(h.captureTeam=null)):h.owner!=="neutral"&&(h.progress=100);h.owner==="blue"?n++:h.owner==="red"&&r++,f!==h.owner&&this.paintFlag(l.id,h.owner)}if(e.zoneCounts=a,e.blueFlags=n,e.redFlags=r,!i.noEnd){const l=n-r;if(l>0?i.redTickets=Math.max(0,i.redTickets-t*(.16+.11*(l-1))):l<0&&(i.blueTickets=Math.max(0,i.blueTickets-t*(.16+.11*(-l-1)))),i.redTickets<=0||i.blueTickets<=0){this.finish(i.blueTickets<=0?"red":"blue");return}if(e.time>i.endAt){const c=i.blueTickets===i.redTickets?n===r?"draw":n>r?"blue":"red":i.blueTickets>i.redTickets?"blue":"red";this.finish(c);return}}const o=e.playerCtrl;o&&o.dead&&o.respawnT>0&&(o.respawnT-=t,o.respawnT<=0&&e.respawnPlayer()),this.rallyT-=t,this.rallyT<=0&&(this.rallyT=15+Math.random()*12,e.audio.radio(),e.hud.radio(e.audio.radioText()))}onCaptured(t,e,i,n){const r=this.game;this.match,r.hud.toast(t.name,e),r.audio.alarm(),this.paintFlag(t.id,e);const a=t.start==="neutral"?"SECURED":"CAPTURED";r.hud.radio(`<b class="${e}">${t.name}</b> ${a} — ${i} BLUE / ${n} RED`);const o=r.playerCtrl,l=r.captureState[t.id];o&&o.s&&!o.s.dead&&l.owner===o.team&&Pe(o.s.inVehicle?o.s.inVehicle.pos.x:o.s.pos.x,o.s.inVehicle?o.s.inVehicle.pos.z:o.s.pos.z,t.x,t.z)<t.r&&e===o.team&&(o.captures++,r.hud.notify(`CAPTURE CREDIT +1 — ${t.name}`,2.6),r.audio.hit(!0)),e===r.playerCtrl?.team&&l.owner===e&&r.hud.notify(`OBJECTIVE ${t.name} SECURED`,2.2)}finish(t){const e=this.game,i=this.match;!i||i.over||(i.over=!0,i.active=!1,i.winner=t,e.onMatchEnd(t))}}const tt=s=>document.getElementById(s),Es={blue:"#4b9fe8",red:"#e8614f",neutral:"#9aa6a6"},Uv=["loading","menu","deploy","settings","controlsScreen","about","results","mapScreen"],nh=["TIP // Capture points bleed enemy tickets. Hold more flags than the enemy to win.","TIP // Vehicles spawn at friendly capture points. Lose the flag, lose the armour.","TIP // Helicopters need collective input. SPACE lifts, CTRL settles.","TIP // A tank round carries splash damage. Aim for clustered infantry.","TIP // First person is tighter; third person shows more of the battlefield.","TIP // Enter any vehicle with E. Touch players use the USE button.","TIP // The carrier is a mobile airbase. Jets launch from its deck."];function qa(s){const t=Math.min(s.width,s.height)*.94;return{size:t,x:(s.width-t)/2,y:(s.height-t)/2}}function Pr(s,t,e){return[e.x+(s+ee/2)/ee*e.size,e.y+(t+ee/2)/ee*e.size]}function sh(s,t,e){return{x:(s-e.x)/e.size*ee-ee/2,z:(t-e.y)/e.size*ee-ee/2}}class Ov{constructor(t){this.game=t,this.team="blue",this.selectedSpawn=null,this.pendingMode="play",this.returnTo="menu",this.tipIdx=0,this.loadT=0,this._bind(),this._buildSpawnPanel(),this._applyDeviceLabels(),this.renderSpawnList(),this.drawMenuMap(),this.drawLoadMap(),this._setTips(),setInterval(()=>this._setTips(),5200),window.addEventListener("resize",()=>{this.drawMenuMap(),this.drawDeployMap(),this.updateRotateWarn()}),this.updateRotateWarn()}$(t){return tt(t)}qsa(t){return Array.from(document.querySelectorAll(t))}showScreen(t){for(const e of Uv){const i=tt(e);i&&i.classList.toggle("hidden",e!==t)}this.game.mapOpen=t==="mapScreen"}hideScreens(){this.showScreen(null)}showMenu(){this.showScreen("menu"),this.game.paused=!0,this.selectedSpawn=this._firstOwned(this.team),this.drawMenuMap()}_firstOwned(t){const e=this.game,i=e.capturePoints.filter(r=>e.captureState[r.id].owner===t);return(i.find(r=>r.key==="landing"||r.key==="airstrip")||i[0]||e.capturePoints[0]).id}openDeploy(t="play"){this.pendingMode=t,this.team=this.game.playerTeamPref||"blue",this.selectedSpawn=this._firstOwned(this.team),this.showScreen("deploy"),this.syncDeploy(),this.game.paused=!0,tt("condition-readout").textContent=t==="play"?"CONQUEST":t==="sandbox"?"SANDBOX":"CONQUEST"}syncDeploy(){const t=this.game;this.qsa(".team-btn").forEach(e=>e.classList.toggle("active",e.dataset.team===this.team)),tt("spawn-owner").textContent=this.team.toUpperCase()+" HELD",tt("spawn-owner").className="owner "+this.team,tt("bots-val").textContent=t.settings.botCount,tt("bots-range").value=t.settings.botCount,this.qsa("#difficulty button").forEach(e=>e.classList.toggle("active",e.dataset.diff===t.settings.difficulty)),this.qsa("#tickets button").forEach(e=>e.classList.toggle("active",+e.dataset.tick===t.settings.tickets)),this.renderSpawnList(),this.drawDeployMap()}renderSpawnList(){const t=this.game,e=tt("spawn-list");if(e){e.innerHTML="";for(const i of t.capturePoints){const n=t.captureState[i.id],r=n.owner===this.team,a=document.createElement("button");a.className="spawn-item"+(this.selectedSpawn===i.id?" active":"")+(r?"":" unavailable"),a.innerHTML=`<i class="sdot" style="background:${Es[n.owner]}"></i><span>${i.name}</span><small>${i.id}</small>`,a.addEventListener("click",()=>{if(!r){tt("spawn-note").textContent="That point is not under your control. Choose another insertion point.";return}this.selectedSpawn=i.id,this.game.selectedSpawnId=i.id,this.renderSpawnList(),this.drawDeployMap(),tt("spawn-note").textContent=`${i.name} — safe infantry insertion. Vehicles available at this point: ${this._vehicleSummary(i.id)}.`}),e.appendChild(a)}if(this.selectedSpawn){const i=t.capturePoints.find(n=>n.id===this.selectedSpawn);tt("spawn-note").textContent=`${i.name} — safe infantry insertion. Vehicles available at this point: ${this._vehicleSummary(i.id)}.`}}}_vehicleSummary(t){const e=this.game.world.spawns[t];if(!e)return"none";const i=[];for(const n of["tanks","apcs","trucks","buggies","helis","jets","boats"])e[n]&&e[n].length&&i.push(`${e[n].length} ${n}`);return i.length?i.join(", "):"infantry only"}drawMenuMap(){const t=tt("menu-map");if(!t)return;const e=t.getContext("2d"),i=t.width,n=t.height;e.clearRect(0,0,i,n);const r=this.game.world?.mapCanvas;if(r){e.drawImage(r,0,0,i,n),e.fillStyle="rgba(3,9,12,.42)",e.fillRect(0,0,i,n),e.strokeStyle="rgba(120,180,200,.16)",e.lineWidth=1;for(let l=1;l<8;l++)e.beginPath(),e.moveTo(i*l/8,0),e.lineTo(i*l/8,n),e.stroke(),e.beginPath(),e.moveTo(0,n*l/8),e.lineTo(i,n*l/8),e.stroke();for(const l of this.game.capturePoints){const c=this.game.captureState[l.id],[u,h]=Pr(l.x,l.z,{size:i,x:0,y:0});e.beginPath(),e.arc(u,h,8,0,7),e.fillStyle=Es[c.owner],e.fill(),e.strokeStyle="rgba(0,0,0,.5)",e.stroke(),e.font='bold 9px "Courier New"',e.fillStyle="#eaf2f4",e.textAlign="center",e.fillText(l.id,u,h-12)}const o=this.game.world.carrier;if(o){const[l,c]=Pr(o.center.x,o.center.z,{size:i,x:0,y:0});e.save(),e.translate(l,c),e.fillStyle="#e9b95a",e.fillRect(-5,-12,10,24),e.strokeStyle="#071014",e.strokeRect(-5,-12,10,24),e.restore()}}else{e.fillStyle="#071014",e.fillRect(0,0,i,n),e.strokeStyle="rgba(120,180,200,.15)";for(let o=1;o<12;o++)e.beginPath(),e.moveTo(i*o/12,0),e.lineTo(i*o/12,n),e.stroke(),e.beginPath(),e.moveTo(0,n*o/12),e.lineTo(i,n*o/12),e.stroke()}e.save(),e.globalCompositeOperation="lighter";const a=e.createLinearGradient(0,0,i,0);a.addColorStop(0,"rgba(80,180,220,0)"),a.addColorStop(1,"rgba(80,180,220,.12)"),e.fillStyle=a,e.fillRect(0,0,i,n),e.restore(),this.menuTime=performance.now()}drawDeployMap(){const t=tt("deploy-map");if(!t)return;const e=this.game,i=t.getContext("2d"),n=t.width,r=t.height;i.clearRect(0,0,n,r),i.fillStyle="#04090c",i.fillRect(0,0,n,r);const a=qa(t),o=e.world?.mapCanvas;o&&(i.imageSmoothingEnabled=!0,i.drawImage(o,a.x,a.y,a.size,a.size),i.fillStyle="rgba(2,8,11,.36)",i.fillRect(a.x,a.y,a.size,a.size)),i.strokeStyle="rgba(120,180,200,.14)",i.lineWidth=1;for(let c=1;c<12;c++)i.beginPath(),i.moveTo(a.x+a.size*c/12,a.y),i.lineTo(a.x+a.size*c/12,a.y+a.size),i.stroke(),i.beginPath(),i.moveTo(a.x,a.y+a.size*c/12),i.lineTo(a.x+a.size,a.y+a.size*c/12),i.stroke();for(const c of e.capturePoints){const u=e.captureState[c.id],[h,f]=Pr(c.x,c.z,a),d=c.r/ee*a.size,p=u.owner===this.team;if(i.beginPath(),i.arc(h,f,Math.max(16,d),0,7),i.fillStyle=Es[u.owner]+"22",i.fill(),i.strokeStyle=Es[u.owner],i.lineWidth=p?2.4:1.4,i.stroke(),i.beginPath(),i.arc(h,f,5,0,7),i.fillStyle=Es[u.owner],i.fill(),i.font='bold 16px "Courier New"',i.fillStyle="#eef5f7",i.textAlign="center",i.fillText(c.id,h,f-Math.max(16,d)-8),i.font='10px "Courier New"',i.fillStyle="rgba(215,232,238,.82)",i.fillText(c.name,h,f+Math.max(16,d)+15),i.font='bold 8px "Courier New"',i.fillStyle=p?"#e9b95a":"rgba(160,180,190,.7)",i.fillText(p?"DEPLOYABLE":u.owner.toUpperCase(),h,f+Math.max(16,d)+27),this.selectedSpawn===c.id){const x=performance.now()/400;i.beginPath(),i.arc(h,f,Math.max(16,d)+7+Math.sin(x)*3,0,7),i.strokeStyle="#e9b95a",i.lineWidth=2,i.setLineDash([7,7]),i.stroke(),i.setLineDash([]),i.beginPath(),i.moveTo(h,f-Math.max(16,d)-24),i.lineTo(h-5,f-Math.max(16,d)-33),i.lineTo(h+5,f-Math.max(16,d)-33),i.closePath(),i.fillStyle="#e9b95a",i.fill()}}const l=e.world?.carrier;if(l){const[c,u]=Pr(l.center.x,l.center.z,a);i.save(),i.translate(c,u),i.fillStyle="#e9b95a",i.fillRect(-8,-26,16,52),i.strokeStyle="#071014",i.lineWidth=2,i.strokeRect(-8,-26,16,52),i.fillStyle="#071014",i.fillRect(-2,-22,4,24),i.restore()}i.font='9px "Courier New"',i.fillStyle="rgba(150,180,190,.55)",i.textAlign="left",i.fillText("RAVEN ARCHIPELAGO // TACTICAL OVERVIEW",a.x+10,a.y+18),i.textAlign="right",i.fillText("CLICK A FRIENDLY FLAG TO SELECT",a.x+a.size-10,a.y+a.size-10)}drawLoadMap(){const t=tt("load-map");if(!t)return;const e=t.getContext("2d"),i=t.width,n=t.height;e.fillStyle="#05090c",e.fillRect(0,0,i,n),e.strokeStyle="rgba(90,150,170,.22)",e.lineWidth=1;for(let r=1;r<8;r++)e.beginPath(),e.moveTo(i*r/8,0),e.lineTo(i*r/8,n),e.stroke(),e.beginPath(),e.moveTo(0,n*r/8),e.lineTo(i,n*r/8),e.stroke();e.fillStyle="rgba(75,159,232,.24)";for(let r=0;r<14;r++){const a=Math.random()*i,o=Math.random()*n,l=1+Math.random()*3;e.beginPath(),e.arc(a,o,l,0,7),e.fill()}e.strokeStyle="rgba(75,159,232,.5)",e.beginPath(),e.arc(i/2,n/2,i*.34,0,7),e.stroke(),e.font='9px "Courier New"',e.fillStyle="rgba(160,200,215,.65)",e.textAlign="center",e.fillText("SCANNING THEATRE",i/2,n-18)}setLoading(t,e){const i=tt("load-bar"),n=tt("load-pct"),r=tt("load-status");i&&(i.style.width=Math.round(t*100)+"%"),n&&(n.textContent=Math.round(t*100)+"%"),r&&e&&(r.textContent=e),this.game.world&&t>.6&&this.drawLoadMap()}_setTips(){const t=tt("load-tip");t&&(t.textContent=nh[this.tipIdx++%nh.length])}_applyDeviceLabels(){const t=this.game,e=t.device,i=e.mobile?e.isAndroid?"ANDROID":e.isIOS?"APPLE":"MOBILE":"DESKTOP";tt("btn-device").textContent="DEVICE: "+i,tt("device-foot").textContent=`${e.platform} · ${e.cores} CORES · ${(e.gpu||"").slice(0,40)}`,tt("settings-device").textContent=e.platform,tt("controls-device").textContent=(e.touch?"TOUCH + ":"")+"KEYBOARD/MOUSE",tt("dev-platform").textContent=e.platform,tt("dev-class").textContent=e.mobile?e.coarse?"TOUCH MOBILE":"MOBILE BROWSER":"DESKTOP CLASS",tt("dev-gpu").textContent=e.gpu||"—",tt("dev-input").textContent=e.touch?"TOUCH / GESTURE":"MOUSE + KEYBOARD",tt("dev-preset").textContent=(t.settings.quality||e.preset).toUpperCase()}updateRotateWarn(){const t=tt("rotate-warn");if(!t)return;const e=this.game.device.mobile&&window.innerHeight>window.innerWidth&&this.game.inMatch;t.classList.toggle("hidden",!e)}_setTimeWeather(){const t=this.game.world;if(!t)return;const e=Math.floor(t.timeOfDay),i=Math.floor(t.timeOfDay%1*60);tt("menu-time").textContent=String(e).padStart(2,"0")+":"+String(i).padStart(2,"0"),tt("menu-weather").textContent=(t.weather||"clear").toUpperCase(),tt("settings-device").textContent=this.game.device.platform}_bind(){this.qsa("[data-menu]").forEach(e=>e.addEventListener("click",()=>{const i=e.dataset.menu;this.game.audioInit(),i==="play"?this.openDeploy("play"):i==="instant"?this.game.startQuick("instant"):i==="sandbox"?this.game.startQuick("sandbox"):i==="testing"?this.game.startQuick("testing"):i==="settings"?(this.returnTo="menu",this.showScreen("settings"),this.syncSettings()):i==="controls"?this.showScreen("controlsScreen"):i==="about"&&this.showScreen("about")})),tt("btn-device").addEventListener("click",()=>{this.returnTo="menu",this.showScreen("settings"),this.syncSettings()}),tt("btn-sound").addEventListener("click",()=>this.toggleSound()),this.qsa("[data-back]").forEach(e=>e.addEventListener("click",()=>{this.game.audio.click(),this.returnTo==="pause"?(this.returnTo="menu",this.showScreen(null),this.showPause(!0)):this.showMenu()})),this.qsa(".team-btn").forEach(e=>e.addEventListener("click",()=>{this.team=e.dataset.team,this.game.playerTeamPref=this.team,this.game.capturePoints.some(i=>i.id===this.selectedSpawn&&this.game.captureState[i.id].owner===this.team)||(this.selectedSpawn=this._firstOwned(this.team)),this.game.selectedSpawnId=this.selectedSpawn,this.game.audio.click(),this.syncDeploy()})),tt("bots-range").addEventListener("input",e=>{this.game.settings.botCount=+e.target.value,tt("bots-val").textContent=e.target.value,this.game.saveSettings()}),this.qsa("#difficulty button").forEach(e=>e.addEventListener("click",()=>{this.game.settings.difficulty=e.dataset.diff,this.qsa("#difficulty button").forEach(i=>i.classList.toggle("active",i===e)),this.game.saveSettings(),this.game.audio.click()})),this.qsa("#tickets button").forEach(e=>e.addEventListener("click",()=>{this.game.settings.tickets=+e.dataset.tick,this.qsa("#tickets button").forEach(i=>i.classList.toggle("active",i===e)),this.game.saveSettings(),this.game.audio.click()})),tt("deploy-go").addEventListener("click",()=>{this.game.deploy({mode:this.pendingMode,team:this.team,spawnId:this.selectedSpawn,bots:this.game.settings.botCount,tickets:this.game.settings.tickets,difficulty:this.game.settings.difficulty})}),tt("deploy-map").addEventListener("mousemove",e=>{const i=e.currentTarget,n=i.getBoundingClientRect(),r=(e.clientX-n.left)/n.width*i.width,a=(e.clientY-n.top)/n.height*i.height,o=sh(r,a,qa(i));tt("deploy-coords").textContent=`GRID ${Math.round((o.x+ee/2)/10)} / ${Math.round((o.z+ee/2)/10)}`}),tt("deploy-map").addEventListener("click",e=>{const i=e.currentTarget,n=i.getBoundingClientRect(),r=(e.clientX-n.left)/n.width*i.width,a=(e.clientY-n.top)/n.height*i.height,o=sh(r,a,qa(i));let l=null,c=1e9;for(const u of this.game.capturePoints){const h=Math.hypot(u.x-o.x,u.z-o.z);h<c&&(c=h,l=u)}l&&c<120&&this.game.captureState[l.id].owner===this.team&&(this.selectedSpawn=l.id,this.game.selectedSpawnId=l.id,this.renderSpawnList(),this.drawDeployMap(),this.game.audio.click())});const t=(e,i,n)=>{this.qsa(`#${e} button`).forEach(r=>r.addEventListener("click",()=>{this.qsa(`#${e} button`).forEach(a=>a.classList.toggle("active",a===r)),n(r.dataset[i]),this.game.saveSettings(),this.game.audio.click()}))};t("quality","q",e=>this.game.applyQuality(e)),t("shadows","sh",e=>{this.game.settings.shadows=e,this.game.applyRendererSettings()}),t("fpslimit","fps",e=>{this.game.settings.fpsLimit=+e}),t("weather","w",e=>{this.game.settings.weather=e,this.game.world.setWeather(e),this._setTimeWeather()}),t("cameraPref","cam",e=>{this.game.camPref=e,this.game.settings.camera=e,this.game.refreshPlayerVisibility()}),t("layout","lay",e=>{this.game.settings.layout=e,this.game.updateInputMode()}),tt("adaptive").addEventListener("change",e=>{this.game.settings.adaptive=e.target.checked,this.game.applyRendererSettings()}),tt("scale").addEventListener("input",e=>{this.game.settings.resolutionScale=+e.target.value/100,tt("scale-val").textContent=e.target.value+"%",this.game.applyRendererSettings()}),tt("draw").addEventListener("input",e=>{this.game.settings.drawScale=+e.target.value/100,tt("draw-val").textContent=e.target.value+"%",this.game.applyRendererSettings()}),tt("perfToggle").addEventListener("change",e=>{this.game.settings.perf=e.target.checked,tt("perf").classList.toggle("hidden",!e.target.checked)}),tt("replayToggle").addEventListener("change",e=>{this.game.settings.replayCamera=e.target.checked}),tt("markersToggle").addEventListener("change",e=>{this.game.settings.markers=e.target.checked,this.game.showMarkers=e.target.checked}),tt("volume").addEventListener("input",e=>{this.game.settings.volume=+e.target.value/100,tt("vol-val").textContent=e.target.value+"%",this.game.audio.setVolumes(this.game.settings.volume,this.game.settings.music)}),tt("music").addEventListener("input",e=>{this.game.settings.music=+e.target.value/100,tt("mus-val").textContent=e.target.value+"%",this.game.audio.setVolumes(this.game.settings.volume,this.game.settings.music)}),tt("radioToggle").addEventListener("change",e=>{this.game.settings.radio=e.target.checked,this.game.audio.radioOn=e.target.checked}),tt("sensitivity").addEventListener("input",e=>{this.game.settings.sensitivity=+e.target.value/100,tt("sens-val").textContent=this.game.settings.sensitivity.toFixed(1)+"x"}),tt("stickSize").addEventListener("input",e=>{this.game.settings.stickScale=+e.target.value/100,tt("stick-val").textContent=e.target.value+"%",this.game.applyInputLayout()}),tt("invertY").addEventListener("change",e=>{this.game.settings.invertY=e.target.checked}),tt("reset-settings").addEventListener("click",()=>{this.game.resetSettings(),this.syncSettings()}),tt("map-close").addEventListener("click",()=>this.game.closeMap()),tt("map-zoom-in").addEventListener("click",()=>{this.game.hud.tacZoom=It(this.game.hud.tacZoom+.2,.7,2.2)}),tt("map-zoom-out").addEventListener("click",()=>{this.game.hud.tacZoom=It(this.game.hud.tacZoom-.2,.7,2.2)}),tt("tac-objectives").addEventListener("click",e=>{const i=e.target.closest("[data-tacspawn]");if(!i)return;const n=i.dataset.tacspawn;this.game.captureState[n].owner===this.game.player.team&&this.game.setSelectedSpawn(n)}),tt("pause-resume").addEventListener("click",()=>this.game.resume()),tt("pause-settings").addEventListener("click",()=>{this.returnTo="pause",this.showPause(!1),this.showScreen("settings"),this.syncSettings()}),tt("pause-map").addEventListener("click",()=>{this.showPause(!1),this.game.openMap()}),tt("pause-camera").addEventListener("click",()=>{this.game.playerCtrl?.toggleCamera(),this.showPause(!1),this.game.resume()}),tt("pause-restart").addEventListener("click",()=>{this.showPause(!1),this.game.restartMatch()}),tt("pause-quit").addEventListener("click",()=>{this.showPause(!1),this.game.quitToMenu()}),tt("res-menu").addEventListener("click",()=>this.game.quitToMenu()),tt("res-again").addEventListener("click",()=>this.game.restartMatch()),tt("sp-close").addEventListener("click",()=>tt("spawnPanel").classList.add("hidden")),tt("spawnPanelBtn").addEventListener("click",()=>tt("spawnPanel").classList.toggle("hidden")),this.syncSettings()}_buildSpawnPanel(){const t=tt("sp-grid");if(!t)return;const e=[["tank","MBT"],["apc","APC"],["truck","TRANSPORT"],["buggy","RECON"],["heli","HELICOPTER"],["jet","FIGHTER"],["boat","PATROL BOAT"]];for(const[n,r]of e){const a=document.createElement("button");a.textContent="+ "+r,a.addEventListener("click",()=>this.game.spawnSandboxVehicle(n)),t.appendChild(a)}for(const[n,r]of[["blue","BLUE SQUAD"],["red","RED SQUAD"]]){const a=document.createElement("button");a.textContent="+ "+r,a.addEventListener("click",()=>this.game.spawnSandboxSquad(n)),t.appendChild(a)}const i=document.createElement("button");i.textContent="+ AMMO / HEALTH",i.addEventListener("click",()=>this.game.sandboxResupply()),t.appendChild(i)}toggleSound(){const t=this.game;t.soundOn=!t.soundOn,t.settings.sound=t.soundOn,t.saveSettings(),tt("btn-sound").textContent=t.soundOn?"AUDIO ON":"AUDIO OFF",t.soundOn&&t.audioInit(),t.audio.setVolumes(t.soundOn?t.settings.volume:0,t.soundOn?t.settings.music:0)}syncSettings(){const t=this.game.settings,e=(i,n,r)=>this.qsa(`#${i} button`).forEach(a=>a.classList.toggle("active",a.dataset[n]===String(r)));e("quality","q",t.quality),e("shadows","sh",t.shadows),e("fpslimit","fps",t.fpsLimit),e("weather","w",t.weather),e("cameraPref","cam",t.camera),e("layout","lay",t.layout),tt("adaptive").checked=!!t.adaptive,tt("scale").value=Math.round(t.resolutionScale*100),tt("scale-val").textContent=Math.round(t.resolutionScale*100)+"%",tt("draw").value=Math.round(t.drawScale*100),tt("draw-val").textContent=Math.round(t.drawScale*100)+"%",tt("perfToggle").checked=!!t.perf,tt("replayToggle").checked=!!t.replayCamera,tt("markersToggle").checked=!!t.markers,tt("volume").value=Math.round(t.volume*100),tt("vol-val").textContent=Math.round(t.volume*100)+"%",tt("music").value=Math.round(t.music*100),tt("mus-val").textContent=Math.round(t.music*100)+"%",tt("radioToggle").checked=!!t.radio,tt("sensitivity").value=Math.round(t.sensitivity*100),tt("sens-val").textContent=t.sensitivity.toFixed(1)+"x",tt("stickSize").value=Math.round(t.stickScale*100),tt("stick-val").textContent=Math.round(t.stickScale*100)+"%",tt("invertY").checked=!!t.invertY,tt("perf").classList.toggle("hidden",!t.perf),this._applyDeviceLabels(),this._setTimeWeather()}showPause(t){const e=tt("pause");if(e&&(e.classList.toggle("hidden",!t),t)){const i=this.game,n=i.capturePoints.filter(a=>i.captureState[a.id].owner==="blue").length,r=i.capturePoints.filter(a=>i.captureState[a.id].owner==="red").length;tt("pause-stats").textContent=`BLUE ${n} — ${r} RED · ${Ns(i.matchTime)} · ${Math.ceil(i.match?.blueTickets||0)} / ${Math.ceil(i.match?.redTickets||0)} TICKETS`}}showResults(t){const e=this.game;this.showPause(!1),this.showScreen("results");const i=t===e.playerCtrl.team,n=t==="draw";tt("results").classList.toggle("defeat",!i&&!n),tt("res-title").textContent=n?"STALEMATE":i?"VICTORY":"DEFEAT",tt("res-sub").textContent=n?"OPERATION ENDS IN A DRAW — NO SIDE CONTROLS THE ARCHIPELAGO":i?`${e.playerCtrl.team.toUpperCase()} FEDERATION HOLDS THE ARCHIPELAGO`:"THE ISLAND CHAIN HAS FALLEN";const r=e.match;tt("res-time").textContent=Ns(e.matchTime),tt("res-tickets").textContent=`${Math.ceil(r.blueTickets)} — ${Math.ceil(r.redTickets)}`,tt("res-flags").textContent=`${e.blueFlags} — ${e.redFlags}`,tt("res-bots").textContent=e.soldiers.filter(o=>!o.isPlayer&&!o.dead).length;const a=e.playerCtrl;tt("res-kills").textContent=a.kills,tt("res-deaths").textContent=a.deaths,tt("res-caps").textContent=a.captures,tt("res-vehicle").textContent=Ns(a.vehicleTime),tt("res-report").textContent=n?"Both fleets exhausted their reserves. The archipelago remains contested; a new operation will decide its fate.":i?`Blue forces broke the Red Coalition's hold on the island chain. ${e.blueFlags} of ${e.capturePoints.length} flags were held at the close of the operation.`:`Red Coastal Defence outlasted the naval expeditionary force. Blue held ${e.blueFlags} flags when tickets ran dry.`,tt("hud").classList.add("hidden"),tt("touch-controls").classList.add("hidden"),tt("spawnPanelBtn").classList.add("hidden"),tt("spawnPanel").classList.add("hidden"),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),e.exitPointerLock()}}const Go=s=>document.getElementById(s);function Fv(s){const t=s.canvas;window.addEventListener("keydown",e=>{if(e.repeat){s.keys[e.code]=!0;return}if(s.keys[e.code]=!0,["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),s.audioInit(),!s.inMatch)return;if(e.code==="Escape"){s.mapOpen?s.closeMap():s.resultsShown||s.togglePause();return}if(s.resultsShown||s.match?.over)return;if(e.code==="Tab"||e.code==="KeyM"){e.preventDefault(),(!s.paused||s.mapOpen)&&s.toggleMap();return}if(s.paused)return;const i=s.playerCtrl;switch(e.code){case"KeyV":i?.toggleCamera();break;case"KeyR":i?.startReload();break;case"KeyG":i?.throwGrenade();break;case"KeyE":i?.toggleVehicle();break;case"KeyC":i?.toggleCrouch();break;case"KeyF":i?.inVehicle||i?.startReload();break;case"KeyL":i?.inVehicle&&i.inVehicle.type==="jet"&&(s.input.gearToggle=!0);break;case"KeyH":i?.inVehicle&&i.inVehicle.type==="heli"&&(i.hoverAssist=!i.hoverAssist,s.hud.notify("HOVER ASSIST "+(i.hoverAssist?"ON":"OFF")));break;case"KeyP":s.settings.perf=!s.settings.perf,Go("perf")?.classList.toggle("hidden",!s.settings.perf),s.saveSettings();break;case"KeyI":i?.toggleCamera();break}}),window.addEventListener("keyup",e=>{s.keys[e.code]=!1}),window.addEventListener("blur",()=>{s.keys={},s.mouseDown=!1}),t.addEventListener("mousedown",e=>{if(s.audioInit(),!(!s.inMatch||s.paused||s.resultsShown)){if(e.button===0&&(s.mouseDown=!0,!s.touchEnabled&&document.pointerLockElement!==t)){s.requestPointerLock();return}e.button===2&&s.playerCtrl&&(s.playerCtrl.aimHeld=!0)}}),window.addEventListener("mouseup",e=>{e.button===0&&(s.mouseDown=!1),e.button===2&&s.playerCtrl&&(s.playerCtrl.aimHeld=!1)}),t.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("mousemove",e=>{document.pointerLockElement===t&&s.inMatch&&!s.paused&&s.playerCtrl&&s.playerCtrl.look(e.movementX||0,e.movementY||0)}),document.addEventListener("wheel",e=>{!s.inMatch||s.paused||!s.playerCtrl?.s?.inVehicle||(s.camera.fov=Math.max(35,Math.min(85,s.camera.fov+Math.sign(e.deltaY)*3)),s.camera.updateProjectionMatrix())},{passive:!0}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===t){s.pointerLocked=!0;return}s.pointerLocked=!1,s.inMatch&&!s.paused&&!s.resultsShown&&!s.mapOpen&&!s.touchEnabled&&!s.playerCtrl?.dead&&!s.spectating&&s.openPause()}),document.addEventListener("pointerdown",()=>s.audioInit(),{once:!0}),zv(s)}function zv(s){const t=Go("stick-zone"),e=t?.querySelector(".stick-knob"),i=Go("look-zone");let n=null,r=null,a=60,o=null,l=0,c=0;if(t){t.addEventListener("pointerdown",f=>{if(n!==null)return;n=f.pointerId;const d=t.getBoundingClientRect();a=Math.max(1,d.width*.36),r={x:d.left+d.width/2,y:d.top+d.height/2};try{t.setPointerCapture(f.pointerId)}catch{}u(f)});const u=f=>{if(f.pointerId!==n||!r)return;let d=(f.clientX-r.x)/a,p=(f.clientY-r.y)/a;const x=Math.hypot(d,p);x>1&&(d/=x,p/=x),s.playerCtrl.touchMove.x=d,s.playerCtrl.touchMove.y=p,e&&(e.style.transform=`translate(calc(-50% + ${d*a*.7}px), calc(-50% + ${p*a*.7}px))`)};t.addEventListener("pointermove",u);const h=f=>{f.pointerId===n&&(n=null,s.playerCtrl.touchMove.x=0,s.playerCtrl.touchMove.y=0,e&&(e.style.transform="translate(-50%,-50%)"))};t.addEventListener("pointerup",h),t.addEventListener("pointercancel",h)}if(i){i.addEventListener("pointerdown",h=>{if(o===null){o=h.pointerId,l=h.clientX,c=h.clientY;try{i.setPointerCapture(h.pointerId)}catch{}}}),i.addEventListener("pointermove",h=>{if(h.pointerId!==o)return;const f=h.clientX-l,d=h.clientY-c;l=h.clientX,c=h.clientY,s.playerCtrl.look(f*1.6,d*1.6)});const u=h=>{h.pointerId===o&&(o=null)};i.addEventListener("pointerup",u),i.addEventListener("pointercancel",u)}document.querySelectorAll(".tbtn").forEach(u=>{const h=u.dataset.touch,f=()=>s.playerCtrl,d=x=>{if(x.preventDefault(),x.stopPropagation(),s.audioInit(),!(!s.inMatch||s.paused))switch(u.classList.add("on"),h){case"fire":f().touchFire=!0;break;case"aim":f().aimHeld=!f().aimHeld,u.classList.toggle("on",f().aimHeld);break;case"reload":f().startReload();break;case"jump":f().tryJump();break;case"crouch":f().toggleCrouch();break;case"use":f().toggleVehicle();break;case"grenade":f().throwGrenade();break;case"thrUp":f().touchUp=!0;break;case"thrDown":f().touchDown=!0;break;case"brake":f().touchBrake=!0;break;case"gear":f().inVehicle&&(s.input.gearToggle=!0);break;case"camera":f().toggleCamera();break;case"hover":f().hoverAssist=!f().hoverAssist,s.hud.notify("HOVER ASSIST "+(f().hoverAssist?"ON":"OFF"));break}},p=x=>{switch(u.classList.remove("on"),h){case"fire":f().touchFire=!1;break;case"thrUp":f().touchUp=!1;break;case"thrDown":f().touchDown=!1;break;case"brake":f().touchBrake=!1;break}h==="aim"&&u.classList.toggle("on",f().aimHeld)};u.addEventListener("pointerdown",d),u.addEventListener("pointerup",p),u.addEventListener("pointercancel",p),u.addEventListener("pointerleave",p)})}const qe=s=>document.getElementById(s),rh={quality:"high",adaptive:!0,resolutionScale:1,drawScale:1,shadows:"high",fpsLimit:60,weather:"clear",camera:"third",layout:"auto",perf:!0,replayCamera:!0,markers:!0,volume:.8,music:.35,radio:!0,sensitivity:1,stickScale:1,invertY:!1,botCount:80,difficulty:"regular",tickets:350,sound:!0},kv=[["tanks","tank"],["apcs","apc"],["trucks","truck"],["buggies","buggy"],["helis","heli"],["jets","jet"],["boats","boat"]];function Bv(){const s=document.createElement("canvas");s.width=s.height=48;const t=s.getContext("2d"),e=t.createRadialGradient(24,24,2,24,24,22);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.arc(24,24,22,0,7),t.fill();const i=new Yi(s);return i.colorSpace=We,i}class Gv{constructor(t){this.canvas=t,this.settings=this.loadSettings(),this.soundOn=this.settings.sound!==!1,this.playerTeamPref="blue",this.selectedSpawnId="B",this.camPref=this.settings.camera||"third",this.showMarkers=this.settings.markers!==!1,this.keys={},this.mouseDown=!1,this.pointerLocked=!1,this.input={forward:0,back:0,strafe:0,brake:!1,fire:!1,firePrimary:!1,aim:!1,up:!1,down:!1,pitch:0,roll:0,yaw:0,throttle:0,gearToggle:!1},this.soldiers=[],this.vehicles=[],this.ragdolls=[],this.captureState={},this.captureTime={},this.zoneCounts={},this.blueFlags=0,this.redFlags=0,this.match=null,this.matchTime=0,this.inMatch=!1,this.resultsShown=!1,this.paused=!0,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.crouch=!1,this.interactVehicle=null,this.botTarget={blue:0,red:0},this.time=0,this.menuAngle=.7,this.dynScale=1,this.fps=60,this.lastRender=0,this.lastTime=0,this.frameCount=0,this.fpsClock=0,this.adaptClock=0,this.respawnT=0,this.lastConfig=null;try{this.renderer=new Lx({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(e){throw qe("fatal").classList.remove("hidden"),qe("fatal-msg").textContent="WebGL2 is required to run this simulation. "+(e?.message||""),e}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=We,this.renderer.toneMapping=Ho,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ya,this.scene=new Dd,this.camera=new fi(70,window.innerWidth/window.innerHeight,.08,5200),this.camera.position.set(900,260,1050),this.camera.lookAt(0,20,0),this.device=Bx(this.renderer),this._hadSaved||(this.settings.quality=this.device.preset,this.settings.adaptive=!!this.device.mobile,this.settings.resolutionScale=this.device.mobile?.88:1,this.settings.shadows=this.device.preset==="low"?"off":"high",this.settings.fpsLimit=(this.device.mobile,60),this.settings.botCount=this.device.mobile?50:80),this.quality=this.settings.quality,this.fx=new _v(this.scene),this.audio=new yv,this.audio.radioOn=this.settings.radio!==!1,this.markerTex=Bv(),this.capturePoints=[],this.playerCtrl=null,this.player=null,this.ai=null,this.matchMgr=null,this.hud=null,this.ui=null,this._resize=()=>this.onResize(),window.addEventListener("resize",this._resize)}loadSettings(){let t=null;try{t=JSON.parse(localStorage.getItem("ravenfield.settings")||"null")}catch{}return this._hadSaved=!!t,{...rh,...t||{}}}saveSettings(){try{localStorage.setItem("ravenfield.settings",JSON.stringify(this.settings))}catch{}}resetSettings(){this.settings={...rh},this.device&&(this.settings.quality=this.device.preset,this.settings.adaptive=!!this.device.mobile,this.settings.resolutionScale=this.device.mobile?.88:1,this.settings.shadows=this.device.preset==="low"?"off":"high"),this.camPref=this.settings.camera,this.showMarkers=this.settings.markers,this.applyRendererSettings(!0),this.applyInputLayout(),this.world?.setQuality(this.settings.quality),this.world?.setWeather(this.settings.weather),this.saveSettings(),this.hud?.notify("SETTINGS RESET TO HARDWARE DEFAULT")}applyRendererSettings(t=!1){if(!this.renderer)return;const e=this.settings.quality,i=window.devicePixelRatio||1,n=e==="low"?1:e==="medium"?1.4:2,r=(this.settings.adaptive?this.dynScale:1)*this.settings.resolutionScale;this.renderer.setPixelRatio(It(Math.min(i,n)*r,.5,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1);const a=this.settings.shadows;this.renderer.shadowMap.enabled=a!=="off",this.renderer.shadowMap.type=a==="high"?Ya:Cs,this.world?.setQuality(e),this.world?.sun&&(this.world.sun.castShadow=a!=="off"),this.camera.far=It(4300*(this.settings.drawScale||1),3e3,5600),this.camera.updateProjectionMatrix(),qe("perf")?.classList.toggle("hidden",!this.settings.perf),t&&this.saveSettings()}applyQuality(t){this.settings.quality=t;const e={low:"off",medium:"low",high:"high",ultra:"high"}[t];e&&(this.settings.shadows=e),this.world?.setQuality(t),this.applyRendererSettings(!0),this.ui?._applyDeviceLabels(),this.ui?.syncSettings(),this.inMatch&&this.hud?.notify("GRAPHICS PRESET — "+t.toUpperCase())}applyInputLayout(){const t=this.settings.layout,e=t==="desktop"?!1:t==="touch"?!0:!!this.device?.touch;this.touchEnabled=e,document.body.classList.toggle("touch-device",e),document.body.classList.toggle("no-touch",!e);const i=qe("stick-zone"),n=document.querySelector(".touch-buttons");i&&(i.style.transform=`scale(${this.settings.stickScale||1})`),n&&(n.style.transform=`scale(${this.settings.stickScale||1})`),this.updateTouchVisibility(),this.saveSettings()}updateInputMode(){this.applyInputLayout()}updateTouchVisibility(){const t=this.inMatch&&this.touchEnabled&&!this.resultsShown;if(qe("touch-controls")?.classList.toggle("hidden",!t),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),!this.inMatch)return;const e=this.playerCtrl;!e||!e.s||e.dead||e.dead&&this.spectating?document.body.classList.add("mode-spectator"):e.s.inVehicle?document.body.classList.add("mode-vehicle"):document.body.classList.add("mode-infantry")}audioInit(){if(this.audio.ready){this.soundOn&&this.audio.setVolumes(this.settings.volume,this.settings.music);return}if(this.settings.sound===!1){this.soundOn=!1;return}this.audio.init(),this.audio.setVolumes(this.settings.volume,this.settings.music),this.audio.radioOn=this.settings.radio!==!1}async init(){this.updateLoading(.03,"INITIALIZING SYSTEMS"),this.world=new gv(this.scene,this.renderer,this.settings.quality,(t,e)=>this.updateLoading(t,e)),await this.world.ready,this.capturePoints=this.world.capturePoints;for(const t of this.capturePoints)this.captureState[t.id]={owner:t.start,progress:t.start==="neutral"?0:100,captureTeam:null,contested:!1},this.captureTime[t.id]=0;this.blueFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="blue").length,this.redFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="red").length,this.hud=new Mv(this),this.matchMgr=new Nv(this),this.playerCtrl=new Lv(this),this.ai=new Dv(this),this.applyRendererSettings(),this.applyInputLayout(),this.world.setWeather(this.settings.weather),this.settings.weather,this.ui=new Ov(this),Fv(this),this.updateLoading(1,"SYSTEMS READY"),this.audio.setVolumes(this.soundOn?this.settings.volume:0,this.soundOn?this.settings.music:0),await new Promise(t=>setTimeout(t,260)),qe("loading").classList.add("hidden"),this.inMatch=!1,this.paused=!0,this.ui.showMenu(),this.camera.position.set(930,265,1080),this.camera.lookAt(0,24,0),this.camera.fov=58,this.camera.updateProjectionMatrix(),this.lastTime=performance.now(),this.lastRender=this.lastTime,requestAnimationFrame(t=>this.loop(t))}updateLoading(t,e){const i=qe("load-bar"),n=qe("load-pct"),r=qe("load-status");i&&(i.style.width=Math.round(t*100)+"%"),n&&(n.textContent=Math.round(t*100)+"%"),r&&e&&(r.textContent=e)}onResize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.applyRendererSettings(),this.ui?.updateRotateWarn()}loop(t){requestAnimationFrame(n=>this.loop(n)),this.lastTime||(this.lastTime=t),Math.min(.06,Math.max(0,(t-this.lastTime)/1e3)),this.lastTime=t;const e=this.settings.fpsLimit||60;if(e<120){const n=1e3/e-1.5;if(t-this.lastRender<n)return}const i=Math.min(.06,Math.max(1e-4,(t-this.lastRender)/1e3));this.lastRender=t,this.time+=i,this.inMatch?(!this.paused&&this.match&&!this.match.over?this.updateGame(i):this.idleMatch(i),(this.mapOpen||this.paused)&&this.hud?.update(i)):this.updateMenu(i),this.renderer.render(this.scene,this.camera),this.trackPerf(t,i)}updateMenu(t){this.menuAngle+=t*.035;const e=this.menuAngle;this.camera.position.set(Math.cos(e)*1080,250+Math.sin(e*.7)*26,Math.sin(e)*880+120),this.camera.lookAt(0,22,-40),this.camera.fov=56,this.camera.updateProjectionMatrix(),this.world?.update(t,this.time,null,this.camera),this.fx.update(t)}idleMatch(t){const e=this.playerCtrl?.s?this.playerCtrl.s.pos:this.camera.position;this.world?.update(t,this.time,e,this.camera),this.replay&&(this.replay.t+=t,this.replay.t>5&&(this.replay=null)),this.paused||this.fx.update(t)}updateGame(t){const e=this.playerCtrl;if(!e||!e.s)return;e.handleInput(t),e.s.inVehicle||e.updateMovement(t),this.ai.updateVehicleTargets(t);for(const n of this.vehicles)n.update(t,e.lookYaw,e.lookPitch);e.updateCamera(t),e.updateWeapons(t),this.replay&&(this.replay.t+=t,this.replay.t>5&&(this.replay=null)),this.ai.updateSoldiers(t),this.ai.maintain(t),this.matchMgr.update(t),this.updateInteract(),this.cleanup(t);const i=e.s.pos;if(this.world.update(t,this.time,i,this.camera),this.fx.update(t),this.hud.update(t),this.updateTouchVisibility(),e.s.inVehicle&&e.inVehicle?.type==="heli")this.audio.setRotor(!0,.8);else if(e.s.inVehicle){this.audio.setRotor(!1);const n=e.inVehicle;this.audio.setEngine(n.type,this.input.forward-this.input.back,It(Math.abs(n.speed)/40,0,1))}else this.audio.stopEngine(),this.audio.setRotor(!1)}cleanup(t){for(let e=this.ragdolls.length-1;e>=0;e--){const i=this.ragdolls[e];i.update(t),i.dead&&this.ragdolls.splice(e,1)}if(this.ragdolls.length>40){const e=this.ragdolls.shift();this.scene.remove(e.group)}}trackPerf(t,e){if(this.frameCount++,this.fpsClock+=e,this.adaptClock+=e,this.fpsClock>=.5&&(this.fps=Math.round(this.frameCount/this.fpsClock),this.frameCount=0,this.fpsClock=0,this.hud?.setPerf(this.fps,Math.round(1e3/Math.max(1,this.fps)),`${this.settings.quality.toUpperCase()} ${Math.round(this.renderer.getPixelRatio()*100)}%`)),this.adaptClock>2&&this.settings.adaptive&&this.inMatch&&!this.paused){this.adaptClock=0;let i=!1;this.fps<42&&this.dynScale>.6?(this.dynScale=Math.max(.6,this.dynScale-.06),i=!0):this.fps>57&&this.dynScale<1&&(this.dynScale=Math.min(1,this.dynScale+.04),i=!0),i&&this.applyRendererSettings()}}startQuick(t){const e="blue";let n=this.capturePoints.filter(o=>this.captureState[o.id].owner===e)[0]?.id||"B";const r=t==="instant"?this.device.mobile?50:64:t==="sandbox"?12:0,a=t==="instant"?220:999;t==="testing"&&(n="A"),this.deploy({mode:t,team:e,spawnId:n,bots:r,tickets:a,difficulty:this.settings.difficulty})}deploy(t){const e={...t};if(e.mode=e.mode||"play",e.team=e.team||"blue",e.bots=Number.isFinite(e.bots)?e.bots:this.settings.botCount,e.tickets=Number.isFinite(e.tickets)?e.tickets:this.settings.tickets,e.difficulty=e.difficulty||this.settings.difficulty,this.settings.difficulty=e.difficulty,this.audioInit(),this.clearBattlefield(),this.lastConfig=e,this.inMatch=!0,this.resultsShown=!1,this.paused=!1,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.matchTime=0,this.crouch=!1,this.playerTeamPref=e.team,this.selectedSpawnId=e.spawnId,this.matchMgr.reset(e.team,e.mode,{tickets:e.tickets}),this.match.difficulty=e.difficulty,e.mode==="testing"){const n=this.captureState.A;n&&(n.owner=e.team,n.progress=100,this.matchMgr.paintFlag("A",e.team))}const i=e.team==="blue"?"red":"blue";if(e.mode==="play"||e.mode==="instant"){const n=Math.floor(e.bots/2),r=e.bots-n;e.team==="blue"?this.botTarget={blue:r,red:n}:this.botTarget={blue:n,red:r}}else e.mode==="sandbox"?this.botTarget={[e.team]:e.bots,[i]:0}:this.botTarget={blue:0,red:0};this.spawnInitialBots(),e.mode==="testing"?this.spawnVehiclesForTeam(e.team,{only:"A",all:!0}):e.mode==="sandbox"?this.spawnVehiclesForTeam(e.team,{ai:!1}):(this.spawnVehiclesForTeam("blue"),this.spawnVehiclesForTeam("red")),this.spawnPlayer(e.team,e.spawnId,e.mode),this.ui.showScreen(null),this.ui.showPause(!1),qe("hud").classList.remove("hidden"),qe("spawnPanelBtn").classList.toggle("hidden",e.mode!=="sandbox"&&e.mode!=="testing"),qe("spawnPanel").classList.add("hidden"),this.updateTouchVisibility(),this.updateInputMode(),this.hud.tacZoom=1,this.hud.radio(`<b class="${e.team}">${e.mode==="sandbox"?"SANDBOX":e.mode==="testing"?"TEST RANGE":"OPERATION LIVE"}</b> — ${e.bots} AI UNITS DEPLOYED`),this.hud.notify(e.mode==="testing"?"VEHICLE TEST RANGE — ARMORY AVAILABLE":e.mode==="sandbox"?"SANDBOX — ARMORY AVAILABLE":"DEPLOYED — CAPTURE THE FLAGS",3),this.audio.radio(!0),setTimeout(()=>this.requestPointerLock(),60)}clearBattlefield(){for(const t of this.soldiers)t.dispose();this.soldiers.length=0;for(const t of this.vehicles)t.dispose();this.vehicles.length=0;for(const t of this.ragdolls)this.scene.remove(t.group);this.ragdolls.length=0,this.playerCtrl?.dispose(),this.player=null,this.interactVehicle=null,this.replay=null,this.spectating=!1,this.crouch=!1,this.mouseDown=!1,this.keys={},this.audio.stopEngine(),this.audio.setRotor(!1)}spawnPlayer(t,e,i){let n=this.capturePoints.find(a=>a.id===e&&this.captureState[a.id].owner===t);n||(n=this.capturePoints.find(a=>a.id===e)),n||(n=this.capturePoints.find(a=>this.captureState[a.id].owner===t)),n||(n=this.capturePoints.find(a=>a.id===(t==="blue"?"B":"A")));const r=this.pickSpawn(n,"infantry")||{x:n.x,z:n.z};this.playerCtrl.spawn(t,r.x+ut(-2,2),r.z+ut(-2,2),"rifleman"),this.player=this.playerCtrl.s,this.player.squadSize=4,this.player.hidden=this.camPref==="first",this.player.group.visible=!this.player.hidden,this.selectedSpawnId=n.id,this.lastSpawnBase=n.id}spawnInitialBots(){for(const t of["blue","red"]){const e=this.botTarget[t]||0,i=this.capturePoints.filter(r=>this.captureState[r.id].owner===t),n=i.length?i:[this.capturePoints.find(r=>r.id===(t==="blue"?"B":"A"))].filter(Boolean);for(let r=0;r<e;r++){const a=Vi(n),o=this.pickSpawn(a,"infantry");o&&this.spawnBot(t,o.x+ut(-5,5),o.z+ut(-5,5))}}}pickSpawn(t,e="infantry"){const i=this.world.spawns?.[t.id]?.[e]||[];return i.length?Vi(i):{x:t.x+ut(-8,8),z:t.z+ut(-8,8)}}spawnBot(t,e,i,n){if(this.world.groundAt(e,i)<.35){const o=this.capturePoints.find(c=>this.captureState[c.id].owner===t)||this.capturePoints.find(c=>c.id===(t==="blue"?"B":"A")),l=this.pickSpawn(o,"infantry");e=l.x,i=l.z}const r=n||Vi(["rifleman","rifleman","rifleman","medic","support","scout","engineer"]),a=this.spawnSoldier(t,r,e,i,{yaw:ut(0,6.283)});return a.aiSquad=Dx(0,7),a.squad=a.aiSquad,a}spawnSoldier(t,e,i,n,r={}){const a=new wv(this,t,e,i,n,r);return this.soldiers.push(a),a}spawnVehiclesForTeam(t,e={}){const i=e.only?this.capturePoints.filter(r=>r.id===e.only):this.capturePoints.filter(r=>this.captureState[r.id].owner===t),n=e.ai!==!1;for(const r of i){const a=this.world.spawns?.[r.id];if(a)for(const[o,l]of kv){const c=a[o]||[];for(const u of c){const h=new Rr(this,l,t,{x:u.x,z:u.z,yaw:u.yaw||0,ai:n});h.addMarker(this.markerTex),h.basePos.set(u.x,this.world.groundAt(u.x,u.z),u.z),this.vehicles.push(h)}}}if(e.all){const r=this.capturePoints.find(a=>a.id==="A");if(!this.vehicles.some(a=>a.team===t&&a.type==="boat")){const a=new Rr(this,"boat",t,{x:352,z:622,yaw:-2.2,ai:!1});a.addMarker(this.markerTex),this.vehicles.push(a)}if(r&&!this.vehicles.some(a=>a.type==="tank"&&a.team===t)){const a=new Rr(this,"tank",t,{x:r.x-70,z:r.z+45,yaw:0,ai:!1});a.addMarker(this.markerTex),this.vehicles.push(a)}}}requestPointerLock(){if(!this.touchEnabled)try{this.canvas.requestPointerLock()}catch{}}exitPointerLock(){if(document.pointerLockElement)try{document.exitPointerLock()}catch{}this.pointerLocked=!1}togglePause(){if(!(!this.inMatch||this.resultsShown)){if(this.mapOpen){this.closeMap();return}this.paused?this.resume():this.openPause()}}openPause(){!this.inMatch||this.resultsShown||(this.paused=!0,this.ui?.showPause(!0),this.exitPointerLock())}resume(){!this.inMatch||this.resultsShown||(this.paused=!1,this.ui?.showPause(!1),this.ui?.showScreen(null),this.requestPointerLock(),this.updateTouchVisibility())}openMap(){!this.inMatch||this.resultsShown||(this.mapOpen=!0,this.paused=!0,this.ui?.showPause(!1),this.ui?.showScreen("mapScreen"),this.hud.tacZoom=1,this.exitPointerLock())}closeMap(){this.mapOpen&&(this.mapOpen=!1,this.ui?.showScreen(null),this.inMatch&&!this.resultsShown&&(this.paused=!1,this.requestPointerLock()),this.updateTouchVisibility())}toggleMap(){this.mapOpen?this.closeMap():this.openMap()}setSelectedSpawn(t){this.selectedSpawnId=t,this.hud.notify("NEXT DEPLOY — "+t)}respawnPlayer(){const t=this.playerCtrl;if(!t||!t.s)return;const e=t.team;let i=this.capturePoints.filter(a=>this.captureState[a.id].owner===e);i.length||(i=[this.capturePoints.find(a=>a.id===(e==="blue"?"B":"A"))]);let n=this.capturePoints.find(a=>a.id===this.selectedSpawnId&&this.captureState[a.id].owner===e);n||(n=Vi(i.filter(Boolean))),n||(n=this.capturePoints[0]);const r=this.pickSpawn(n,"infantry")||{x:n.x,z:n.z};t.respawn(r.x+ut(-3,3),r.z+ut(-3,3)),this.crouch=!1,this.player=t.s,this.updateTouchVisibility(),this.updateInputMode(),this.requestPointerLock()}refreshPlayerVisibility(){const t=this.playerCtrl;!t||!t.s||t.s.inVehicle||(t.s.hidden=this.camPref==="first",t.s.group.visible=!t.s.hidden)}onPlayerHit(t,e){this.playerCtrl?.onDamaged(t,e);const i=this.playerCtrl?.s,n=i?It(t/Math.max(20,i.health+t),.12,.7):.2;this.damageFlash(n),this.playerCtrl?.s&&this.playerCtrl.s.health>0&&this.playerCtrl.s.health<30&&this.audio.alarm()}damageFlash(t){const e=qe("damage-vignette");e&&(e.style.opacity=String(It(t,.12,.8)),clearTimeout(this._flashTo),this._flashTo=setTimeout(()=>{e.style.opacity="0"},190))}shakeAt(t,e){const i=this.playerCtrl?.s?.pos;if(!i||!t){this.fx.shake=Math.min(1,(this.fx.shake||0)+e);return}const n=Math.hypot(t.x-i.x,t.z-i.z);n<140&&(this.fx.shake=Math.min(1,(this.fx.shake||0)+e*(1-n/140)))}explode(t,e=8,i=100,n="none",r=null,a=!1){this.fx.explosion(t,e/7,t.y<.4),this.audio.explosion(Math.hypot(t.x-this.camera.position.x,t.z-this.camera.position.z)),this.shakeAt(t,It(e/16,.15,.9));for(const o of this.soldiers){if(o.dead||n!=="none"&&o.team===n&&o!==r)continue;const l=o.inVehicle?o.inVehicle.pos.x:o.pos.x,c=o.inVehicle?o.inVehicle.pos.z:o.pos.z,u=Pe(t.x,t.z,l,c);if(u<e){const h=It(1-Math.abs(o.pos.y+1-t.y)/(e*2),.25,1);o.takeDamage(i*(1-u/e)*h,r)}}for(const o of this.vehicles){if(o.destroyed||o===r||n!=="none"&&o.team===n)continue;const l=o.pos.distanceTo(t);l<e*1.3&&o.takeDamage(i*(1-l/(e*1.3))*.9,r)}for(const o of this.world.buildings)o.destroyed||Pe(t.x,t.z,o.x,o.z)<e+(o.radius||8)*.4&&this.world.damageBuilding(o,i*.55)&&this.fx.dust(new C(o.x,this.world.groundAt(o.x,o.z)+4,o.z),2)}hitscan(t,e,i={}){const n=i.range||600,r=i.dmg||20,a=i.team||"none",o=i.source||null,l=t.x,c=t.y,u=t.z,h=e.x,f=e.y,d=e.z;let p=n,x=null,g=null,m=null,v=null,M=!1;const y=3.5;for(let P=2;P<n;P+=y){const R=l+h*P,I=c+f*P,F=u+d*P,U=this.world.groundAt(R,F);if(I<=U+.05){p=P,x="ground";break}if(I<=.2&&U<=.05){p=P,x="water",M=!0;break}}for(const P of this.soldiers){if(P.dead||P===o||a!=="none"&&P.team===a)continue;const R=P.aimPos,I=R.x-l,F=R.y-c,U=R.z-u,L=I*h+F*f+U*d;if(L<=0||L>=p)continue;const z=l+h*L,X=c+f*L,k=u+d*L;(R.x-z)**2+(R.y-X)**2+(R.z-k)**2<.55&&(p=L,x="soldier",g=P,m=null,v=null)}for(const P of this.vehicles){if(P.destroyed||P===o||a!=="none"&&P.team===a)continue;const R=P.type==="tank"?3.2:P.type==="jet"?3.8:P.type==="heli"?3:P.type==="boat"?4.2:2.5,I=P.pos.x,F=P.pos.y+1.4,U=P.pos.z,L=I-l,z=F-c,X=U-u,k=L*h+z*f+X*d;if(k<=0||k>=p)continue;const it=l+h*k,W=c+f*k,J=u+d*k;(I-it)**2+(F-W)**2+(U-J)**2<R*R&&(p=k,x="vehicle",m=P,g=null,v=null)}for(const P of this.world.buildings){if(P.destroyed)continue;const R=this.world.groundAt(P.x,P.z),I=P.x,F=R+4,U=P.z,L=Math.max(4,P.radius||8)*.75,z=I-l,X=F-c,k=U-u,it=z*h+X*f+k*d;if(it<=0||it>=p)continue;const W=l+h*it,J=c+f*it,et=u+d*it;(I-W)**2+(F-J)**2+(U-et)**2<L*L&&(p=it,x="building",v=P,g=null,m=null)}const T=new C(l+h*p,c+f*p,u+d*p),E=new C(l+h*1.1,c+f*1.1,u+d*1.1),_=i.color||16764040;i.tracer!==!1&&this.fx.tracer(E,T,_);let b=!1;if(x==="soldier"&&g){const P=It(1-p/(n*1.6),.65,1),R=g.dead;g.takeDamage(r*P,o),b=!R&&g.dead,this.fx.blood(T),i.fromPlayer&&(this.hud.hit(b),this.audio.hit(b))}else if(x==="vehicle"&&m){const P=m.destroyed;m.takeDamage(r*It(1-p/(n*2),.5,1),o),b=!P&&m.destroyed,this.fx.sparks(T,6,16765578),i.fromPlayer&&(this.hud.hit(b),this.audio.hit(b))}else x==="building"&&v?(this.world.damageBuilding(v,r*.7),this.fx.impact(T,new C(0,1,0),"metal")):x==="water"||M?this.fx.dust(T,.7,13624547):x==="ground"&&this.fx.impact(T,new C(0,1,0),"ground");return i.splash&&x&&x!=="water"&&this.explode(T.clone(),i.splash,r*.4,a,o),{hit:!!x,point:T,type:x,soldier:g,vehicle:m,building:v,killed:b}}spawnRagdoll(t,e,i,n){const r=new Ev(this,t.x,t.y,t.z,e,i,n);return this.ragdolls.push(r),r}onSoldierDeath(t,e){t.deathTime=this.time,this.matchMgr.onDeath(t.team);const i=e?e.name||"UNKNOWN":"EXPLOSION",n=e?.team||"neutral",r=e?.type||e?.weapon?.name||"EXPLOSION",a=!!t.isPlayer||!!e?.isPlayer||!!e?.controlled;if(this.hud.kill(i,n,t.name,t.team,r,a),t.isPlayer)this.playerCtrl.die(e),this.hud.notify("KILLED IN ACTION — REDEPLOYING",3),this.audio.alarm();else if((e?.isPlayer||e?.controlled)&&!t.isPlayer){this.playerCtrl.kills++;const o=this.playerCtrl.s;o&&!o.inVehicle&&(o.reserve=Math.min(300,o.reserve+20))}}onVehicleDestroyed(t){t.team===this.playerCtrl?.team&&this.hud.notify(t.name+" DESTROYED",2)}playerVehicleCrash(t){if(this.resultsShown)return;this.settings.replayCamera&&(this.replay={t:0,pos:t.pos.clone(),yaw:t.yaw});const e=this.playerCtrl.s;e&&(e.inVehicle=null),e&&!e.dead?e.die(t):(this.playerCtrl.dead=!0,this.playerCtrl.deaths++,this.playerCtrl.respawnT=5,this.spectating=!0,this.exitPointerLock()),this.hud.notify("AIRFRAME LOST — CRASH REPLAY",3),this.hud.toast(t.name,t.team==="blue"?"red":"blue")}onMatchEnd(t){this.resultsShown||(this.resultsShown=!0,this.paused=!0,this.exitPointerLock(),this.ui?.showResults(t),this.hud?.radio(`<b class="${t==="draw"?"neutral":t}">OPERATION COMPLETE</b> — ${Ns(this.matchTime)}`))}quitToMenu(){this.inMatch=!1,this.paused=!0,this.resultsShown=!1,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.clearBattlefield(),this.match=null,this.matchTime=0,this.hud?.el&&qe("hud").classList.add("hidden"),qe("touch-controls").classList.add("hidden"),qe("spawnPanelBtn").classList.add("hidden"),qe("spawnPanel").classList.add("hidden"),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),this.exitPointerLock();for(const t of this.capturePoints){const e=this.captureState[t.id];e.owner=t.start,e.progress=t.start==="neutral"?0:100,e.captureTeam=null,e.contested=!1,this.matchMgr?.paintFlag(t.id,t.start)}this.blueFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="blue").length,this.redFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="red").length,this.ui?.showMenu(),this.camera.position.set(930,265,1080),this.camera.lookAt(0,24,0),this.camera.fov=58,this.camera.updateProjectionMatrix()}restartMatch(){this.lastConfig?this.deploy(this.lastConfig):this.startQuick("instant")}spawnSandboxVehicle(t){if(!this.inMatch||!this.playerCtrl?.s)return;const e=this.playerCtrl.s,i=e.team;this.camera.getWorldDirection(new C);const n=this.camera.getWorldDirection(new C);let r=e.pos.x+n.x*16,a=e.pos.z+n.z*16;if(t==="boat"){let l=null;for(let c=20;c<220&&!l;c+=10)for(let u=0;u<14;u++){const h=u/14*6.283,f=e.pos.x+Math.cos(h)*c,d=e.pos.z+Math.sin(h)*c;if(we(f,d)<-2.2){l={x:f,z:d};break}}l&&(r=l.x,a=l.z)}this.world.groundAt(r,a)<.2&&t!=="boat"&&(r=e.pos.x-n.x*8,a=e.pos.z-n.z*8);const o=new Rr(this,t,i,{x:r,z:a,yaw:this.playerCtrl.lookYaw,ai:!1});o.addMarker(this.markerTex),this.vehicles.push(o),this.hud.notify(o.name+" DEPLOYED"),this.audio.click()}spawnSandboxSquad(t){if(!this.inMatch||!this.playerCtrl?.s)return;const e=this.playerCtrl.s.pos;for(let i=0;i<7;i++){const n=i/7*6.283,r=e.x+Math.cos(n)*(10+Math.random()*6),a=e.z+Math.sin(n)*(10+Math.random()*6);this.world.groundAt(r,a)<.4||this.spawnBot(t,r,a)}this.hud.notify((t==="blue"?"BLUE":"RED")+" SQUAD DEPLOYED")}sandboxResupply(){const t=this.playerCtrl;t?.s&&(t.s.health=100,t.s.ammo=t.magSize,t.s.reserve=t.weapon.reserve,t.nades=3,this.hud.notify("RESUPPLIED — AMMO AND HEALTH RESTORED"),this.audio.reload())}updateInteract(){const t=this.playerCtrl;if(!t||!t.s||t.s.dead||t.s.inVehicle){this.interactVehicle=null;return}const e=t.s;let i=null,n=8;for(const r of this.vehicles){if(r.destroyed||r.controlled)continue;const a=Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z);a<n&&(n=a,i=r)}this.interactVehicle=i}zoneNearPlayer(){const t=this.playerCtrl;if(!t?.s)return null;const e=t.s.inVehicle?t.s.inVehicle.pos:t.s.pos;for(const i of this.capturePoints)if(Pe(e.x,e.z,i.x,i.z)<i.r+12)return i;return null}currentObjective(){const t=this.playerCtrl;if(!t?.s)return{title:"Deploy to the battlefield",sub:"Select an insertion point"};const e=t.s.inVehicle?t.s.inVehicle.pos:t.s.pos,i=t.team,n=this.capturePoints.filter(l=>this.captureState[l.id].owner!==i);if(!n.length)return{title:"Hold the archipelago",sub:"All capture points secured — defend the flags"};n.sort((l,c)=>Pe(e.x,e.z,l.x,l.z)-Pe(e.x,e.z,c.x,c.z));const r=n[0],a=this.captureState[r.id],o=Math.round(Pe(e.x,e.z,r.x,r.z));return{title:`Capture the ${r.name}`,sub:`${o}m — ${r.id} // ${a.owner==="neutral"?"NEUTRAL":a.owner.toUpperCase()} HELD`}}}const ah=document.getElementById("game");function Vv(s){const t=document.getElementById("fatal"),e=document.getElementById("fatal-msg");t&&t.classList.remove("hidden"),e&&(e.textContent="The simulation failed to start. "+(s?.message||s||"Unknown error")),console.error("[RAVENFIELD] boot failure",s)}async function Hv(){if(!ah)throw new Error("Game canvas not found.");const s=new Gv(ah);window.game=s,await s.init()}Hv().catch(Vv);
