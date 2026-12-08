(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const Jo="187",Du=0,Ul=1,Nu=2,Is=1,eo=2,Cs=3,Tn=0,li=1,ii=2,es=0,is=1,rn=2,Ol=3,Fl=4,Uu=5,Qn=100,Ou=101,Fu=102,zu=103,ku=104,Bu=200,Vu=201,Gu=202,Hu=203,vh=204,yh=205,Wu=206,Xu=207,qu=208,Yu=209,$u=210,Ku=211,Zu=212,Ju=213,Qu=214,io=0,no=1,so=2,ks=3,ao=4,ro=5,oo=6,lo=7,_h=0,ju=1,td=2,Xi=0,Mh=1,Sh=2,bh=3,Qo=4,wh=5,Th=6,Eh=7,Ah=300,ss=301,Bs=302,xr=303,vr=304,as=1e3,Pi=1001,co=1002,Je=1003,ed=1004,ea=1005,ni=1006,yr=1007,on=1008,di=1009,Rh=1010,Ch=1011,Vs=1012,jo=1013,Ni=1014,Ti=1015,Ui=1016,tl=1017,el=1018,rs=1020,Ph=35902,Lh=35899,Ih=1021,Dh=1022,Li=1023,hn=1026,ln=1027,il=1028,nl=1029,En=1030,sl=1031,al=1033,Ba=33776,Va=33777,Ga=33778,Ha=33779,ho=35840,uo=35841,fo=35842,po=35843,mo=36196,go=37492,xo=37496,vo=37488,yo=37489,qa=37490,_o=37491,Mo=37808,So=37809,bo=37810,wo=37811,To=37812,Eo=37813,Ao=37814,Ro=37815,Co=37816,Po=37817,Lo=37818,Io=37819,Do=37820,No=37821,Uo=36492,Oo=36494,Fo=36495,zo=36283,ko=36284,Ya=36285,Bo=36286,id=3200,Vo=0,nd=1,an="",qe="srgb",$a="srgb-linear",Ka="linear",ye="srgb",_r=7680,sd=519,ad=512,rd=513,od=514,Nh=515,ld=516,cd=517,Uh=518,Oh=519,Fh=35044,jn=35048,zl="300 es",Ei=2e3,Gs=2001;function hd(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Za(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function ud(){const a=Za("canvas");return a.style.display="block",a}const kl={};function Ja(...a){const t="THREE."+a.shift();console.log(t,...a)}function zh(a){const t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=a[1];e&&e.isStackTrace?a[0]+=" "+e.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function Xt(...a){a=zh(a);const t="THREE."+a.shift();{const e=a[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...a)}}function pe(...a){a=zh(a);const t="THREE."+a.shift();{const e=a[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...a)}}function Wa(...a){const t=a.join(" ");t in kl||(kl[t]=!0,Xt(...a))}function dd(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const fd={[io]:io,[so]:oo,[ao]:ao,[ks]:ro,[no]:no,[oo]:so,[lo]:lo,[ro]:ks};class Rn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}}const ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bl=1234567;const Ds=Math.PI/180,Hs=180/Math.PI;function $i(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[a&255]+ti[a>>8&255]+ti[a>>16&255]+ti[a>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[e&63|128]+ti[e>>8&255]+"-"+ti[e>>16&255]+ti[e>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function se(a,t,e){return Math.max(t,Math.min(e,a))}function rl(a,t){return(a%t+t)%t}function pd(a,t,e,i,n){return i+(a-t)*(n-i)/(e-t)}function md(a,t,e){return a!==t?(e-a)/(t-a):0}function Ns(a,t,e){return(1-e)*a+e*t}function gd(a,t,e,i){return Ns(a,t,1-Math.exp(-e*i))}function xd(a,t=1){return t-Math.abs(rl(a,t*2)-t)}function vd(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*(3-2*a))}function yd(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*a*(a*(a*6-15)+10))}function _d(a,t){return a+Math.floor(Math.random()*(t-a+1))}function Md(a,t){return a+Math.random()*(t-a)}function Sd(a){return a*(.5-Math.random())}function bd(a){a!==void 0&&(Bl=a);let t=Bl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wd(a){return a*Ds}function Td(a){return a*Hs}function Ed(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function Ad(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function kh(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Rd(a,t,e,i,n){const s=Math.cos,r=Math.sin,o=s(e/2),l=r(e/2),c=s((t+i)/2),h=r((t+i)/2),u=s((t-i)/2),d=r((t-i)/2),f=s((i-t)/2),p=r((i-t)/2);switch(n){case"XYX":a.set(o*h,l*u,l*d,o*c);break;case"YZY":a.set(l*d,o*h,l*u,o*c);break;case"ZXZ":a.set(l*u,l*d,o*h,o*c);break;case"XZX":a.set(o*h,l*p,l*f,o*c);break;case"YXY":a.set(l*f,o*h,l*p,o*c);break;case"ZYZ":a.set(l*p,l*f,o*h,o*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function or(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ol(a,t){if(t.constructor===Float32Array)return a;const e=or(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/e,-1)}function ll(a,t){if(t.constructor===Float32Array)return a;const e=or(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*e)}const Vl={DEG2RAD:Ds,RAD2DEG:Hs,generateUUID:$i,clamp:se,euclideanModulo:rl,mapLinear:pd,inverseLerp:md,lerp:Ns,damp:gd,pingpong:xd,smoothstep:vd,smootherstep:yd,randInt:_d,randFloat:Md,randFloatSpread:Sd,seededRandom:bd,degToRad:wd,radToDeg:Td,isPowerOfTwo:Ed,ceilPowerOfTwo:Ad,floorPowerOfTwo:kh,setQuaternionFromProperEuler:Rd,normalize:ll,denormalize:ol},_l=class _l{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_l.prototype.isVector2=!0;let ct=_l;class vi{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[r+0],f=s[r+1],p=s[r+2],x=s[r+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){const y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,r){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[r],d=s[r+1],f=s[r+2],p=s[r+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),f=l(n/2),p=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-n)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(r-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+n*c-s*l,this._y=n*h+r*l+s*o-i*c,this._z=s*h+r*c+i*l-n*o,this._w=r*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ml=class Ml{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*n-o*i),h=2*(o*e-s*n),u=2*(s*i-r*e);return this.x=e+l*c+r*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mr.copy(this).projectOnVector(t),this.sub(Mr)}reflect(t){return this.sub(Mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ml.prototype.isVector3=!0;let A=Ml;const Mr=new A,Gl=new vi,Sl=class Sl{constructor(t,e,i,n,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,c)}set(t,e,i,n,s,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],g=n[3],m=n[6],y=n[1],M=n[4],_=n[7],w=n[2],E=n[5],v=n[8];return s[0]=r*x+o*y+l*w,s[3]=r*g+o*M+l*E,s[6]=r*m+o*_+l*v,s[1]=c*x+h*y+u*w,s[4]=c*g+h*M+u*E,s[7]=c*m+h*_+u*v,s[2]=d*x+f*y+p*w,s[5]=d*g+f*M+p*E,s[8]=d*m+f*_+p*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*s*h+i*o*l+n*s*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,d=o*l-h*s,f=c*s-r*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*r)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(r*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-n*c,n*l,-n*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Wa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sr.makeScale(t,e)),this}rotate(t){return Wa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sr.makeRotation(-t)),this}translate(t,e){return Wa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sl.prototype.isMatrix3=!0;let Kt=Sl;const Sr=new Kt,Hl=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wl=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){const a={enabled:!0,workingColorSpace:$a,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ye&&(n.r=qi(n.r),n.g=qi(n.g),n.b=qi(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ye&&(n.r=ns(n.r),n.g=ns(n.g),n.b=ns(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===an?Ka:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[$a]:{primaries:t,whitePoint:i,transfer:Ka,toXYZ:Hl,fromXYZ:Wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:Hl,fromXYZ:Wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),a}const ue=Cd();function qi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function ns(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let In;class Pd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{In===void 0&&(In=Za("canvas")),In.width=t.width,In.height=t.height;const n=In.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=In}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Za("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=qi(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qi(e[i]/255)*255):e[i]=qi(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ld=0;class cl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(br(n[r].image)):s.push(br(n[r]))}else s=br(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function br(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Pd.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}let Id=0;const wr=new A;class si extends Rn{constructor(t=si.DEFAULT_IMAGE,e=si.DEFAULT_MAPPING,i=Pi,n=Pi,s=ni,r=on,o=Li,l=di,c=si.DEFAULT_ANISOTROPY,h=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=$i(),this.name="",this.source=new cl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wr).x}get height(){return this.source.getSize(wr).y}get depth(){return this.source.getSize(wr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=Ah;si.DEFAULT_ANISOTROPY=1;const bl=class bl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(f+1)/2,w=(m+1)/2,E=(h+d)/4,v=(u+x)/4,S=(p+g)/4;return M>_&&M>w?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=E/i,s=v/i):_>w?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=E/n,s=S/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=v/s,n=S/s),this.set(i,n,s,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bl.prototype.isVector4=!0;let Re=bl;class Dd extends Rn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];const n=i.count;for(let s=0;s<n;s++)this.textures[s]=new si({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new cl(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends Dd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Bh extends si{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Je,this.minFilter=Je,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nd extends si{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Je,this.minFilter=Je,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const rr=class rr{constructor(t,e,i,n,s,r,o,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,c,h,u,d,f,p,x,g)}set(t,e,i,n,s,r,o,l,c,h,u,d,f,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/Dn.setFromMatrixColumn(t,0).length(),s=1/Dn.setFromMatrixColumn(t,1).length(),r=1/Dn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=r*h,f=r*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-r*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=r*h,e[9]=x-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){const d=r*l,f=r*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=r*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ud,t,Od)}lookAt(t,e,i){const n=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ji.crossVectors(i,hi),Ji.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ji.crossVectors(i,hi)),Ji.normalize(),ia.crossVectors(hi,Ji),n[0]=Ji.x,n[4]=ia.x,n[8]=hi.x,n[1]=Ji.y,n[5]=ia.y,n[9]=hi.y,n[2]=Ji.z,n[6]=ia.z,n[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],M=i[7],_=i[11],w=i[15],E=n[0],v=n[4],S=n[8],P=n[12],R=n[1],L=n[5],F=n[9],D=n[13],I=n[2],k=n[6],X=n[10],z=n[14],st=n[3],W=n[7],j=n[11],nt=n[15];return s[0]=r*E+o*R+l*I+c*st,s[4]=r*v+o*L+l*k+c*W,s[8]=r*S+o*F+l*X+c*j,s[12]=r*P+o*D+l*z+c*nt,s[1]=h*E+u*R+d*I+f*st,s[5]=h*v+u*L+d*k+f*W,s[9]=h*S+u*F+d*X+f*j,s[13]=h*P+u*D+d*z+f*nt,s[2]=p*E+x*R+g*I+m*st,s[6]=p*v+x*L+g*k+m*W,s[10]=p*S+x*F+g*X+m*j,s[14]=p*P+x*D+g*z+m*nt,s[3]=y*E+M*R+_*I+w*st,s[7]=y*v+M*L+_*k+w*W,s[11]=y*S+M*F+_*X+w*j,s[15]=y*P+M*D+_*z+w*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=l*f-c*d,M=o*f-c*u,_=o*d-l*u,w=r*f-c*h,E=r*d-l*h,v=r*u-o*h;return e*(x*y-g*M+m*_)-i*(p*y-g*w+m*E)+n*(p*M-x*w+m*v)-s*(p*_-x*E+g*v)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-i*(s*h-o*l)+n*(s*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*o-i*r,M=e*l-n*r,_=e*c-s*r,w=i*l-n*o,E=i*c-s*o,v=n*c-s*l,S=h*x-u*p,P=h*g-d*p,R=h*m-f*p,L=u*g-d*x,F=u*m-f*x,D=d*m-f*g,I=y*D-M*F+_*L+w*R-E*P+v*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/I;return t[0]=(o*D-l*F+c*L)*k,t[1]=(n*F-i*D-s*L)*k,t[2]=(x*v-g*E+m*w)*k,t[3]=(d*E-u*v-f*w)*k,t[4]=(l*R-r*D-c*P)*k,t[5]=(e*D-n*R+s*P)*k,t[6]=(g*_-p*v-m*M)*k,t[7]=(h*v-d*_+f*M)*k,t[8]=(r*F-o*R+c*S)*k,t[9]=(i*R-e*F-s*S)*k,t[10]=(p*E-x*_+m*y)*k,t[11]=(u*_-h*E-f*y)*k,t[12]=(o*P-r*L-l*S)*k,t[13]=(e*L-i*P+n*S)*k,t[14]=(x*M-p*w-g*y)*k,t[15]=(h*w-u*M+d*y)*k,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*r,0,c*l-n*o,h*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,h=r+r,u=o+o,d=s*c,f=s*h,p=s*u,x=r*h,g=r*u,m=o*u,y=l*c,M=l*h,_=l*u,w=i.x,E=i.y,v=i.z;return n[0]=(1-(x+m))*w,n[1]=(f+_)*w,n[2]=(p-M)*w,n[3]=0,n[4]=(f-_)*E,n[5]=(1-(d+m))*E,n[6]=(g+y)*E,n[7]=0,n[8]=(p+M)*v,n[9]=(g-y)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let r=Dn.set(n[0],n[1],n[2]).length();const o=Dn.set(n[4],n[5],n[6]).length(),l=Dn.set(n[8],n[9],n[10]).length();s<0&&(r=-r),_i.copy(this);const c=1/r,h=1/o,u=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,e.setFromRotationMatrix(_i),i.x=r,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,r,o=Ei,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n);let p,x;if(l)p=s/(r-s),x=r*s/(r-s);else if(o===Ei)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===Gs)p=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=Ei,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n);let p,x;if(l)p=1/(r-s),x=r/(r-s);else if(o===Ei)p=-2/(r-s),x=-(r+s)/(r-s);else if(o===Gs)p=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};rr.prototype.isMatrix4=!0;let de=rr;const Dn=new A,_i=new de,Ud=new A(0,0,0),Od=new A(1,1,1),Ji=new A,ia=new A,hi=new A,Xl=new de,ql=new vi;class Ke{constructor(t=0,e=0,i=0,n=Ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],r=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ql.setFromEuler(this),this.setFromQuaternion(ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ke.DEFAULT_ORDER="XYZ";class Vh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fd=0;const Yl=new A,Nn=new vi,ki=new de,na=new A,ds=new A,zd=new A,kd=new vi,$l=new A(1,0,0),Kl=new A(0,1,0),Zl=new A(0,0,1),Jl={type:"added"},Bd={type:"removed"},Un={type:"childadded",child:null},Tr={type:"childremoved",child:null};class ke extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new A,e=new Ke,i=new vi,n=new A(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new Kt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.premultiply(Nn),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(Kl,t)}rotateZ(t){return this.rotateOnAxis(Zl,t)}translateOnAxis(t,e){return Yl.copy(t).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(Kl,t)}translateZ(t){return this.translateOnAxis(Zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?na.copy(t):na.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ds,na,this.up):ki.lookAt(na,ds,this.up),this.quaternion.setFromRotationMatrix(ki),n&&(ki.extractRotation(n.matrixWorld),Nn.setFromRotationMatrix(ki),this.quaternion.premultiply(Nn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jl),Un.child=t,this.dispatchEvent(Un),Un.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jl),Un.child=t,this.dispatchEvent(Un),Un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ke.DEFAULT_UP=new A(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ht extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vd={type:"move"};class Er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vd)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},sa={h:0,s:0,l:0};function Ar(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class Lt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ue.workingColorSpace){if(t=rl(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=Ar(r,s,t+1/3),this.g=Ar(r,s,t),this.b=Ar(r,s,t-1/3)}return ue.colorSpaceToWorking(this,n),this}setStyle(t,e=qe){function i(s){s!==void 0&&parseFloat(s)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const i=Gh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ue.workingToColorSpace(ei.copy(this),t),Math.round(se(ei.r*255,0,255))*65536+Math.round(se(ei.g*255,0,255))*256+Math.round(se(ei.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(ei.copy(this),e);const i=ei.r,n=ei.g,s=ei.b,r=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(ei.copy(this),e),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=qe){ue.workingToColorSpace(ei.copy(this),t);const e=ei.r,i=ei.g,n=ei.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(sa);const i=Ns(Qi.h,sa.h,e),n=Ns(Qi.s,sa.s,e),s=Ns(Qi.l,sa.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ei=new Lt;Lt.NAMES=Gh;class hl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new hl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Gd extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Mi=new A,Bi=new A,Rr=new A,Vi=new A,On=new A,Fn=new A,Ql=new A,Cr=new A,Pr=new A,Lr=new A,Ir=new Re,Dr=new Re,Nr=new Re;class xi{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Mi.subVectors(t,e),n.cross(Mi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Mi.subVectors(n,e),Bi.subVectors(i,e),Rr.subVectors(t,e);const r=Mi.dot(Mi),o=Mi.dot(Bi),l=Mi.dot(Rr),c=Bi.dot(Bi),h=Bi.dot(Rr),u=r*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,p=(r*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,i,n,s,r,o,l){return this.getBarycoord(t,e,i,n,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vi.x),l.addScaledVector(r,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,r){return Ir.setScalar(0),Dr.setScalar(0),Nr.setScalar(0),Ir.fromBufferAttribute(t,e),Dr.fromBufferAttribute(t,i),Nr.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Ir,s.x),r.addScaledVector(Dr,s.y),r.addScaledVector(Nr,s.z),r}static isFrontFacing(t,e,i,n){return Mi.subVectors(i,e),Bi.subVectors(t,e),Mi.cross(Bi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),Mi.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return xi.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return xi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let r,o;On.subVectors(n,i),Fn.subVectors(s,i),Cr.subVectors(t,i);const l=On.dot(Cr),c=Fn.dot(Cr);if(l<=0&&c<=0)return e.copy(i);Pr.subVectors(t,n);const h=On.dot(Pr),u=Fn.dot(Pr);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(i).addScaledVector(On,r);Lr.subVectors(t,s);const f=On.dot(Lr),p=Fn.dot(Lr);if(p>=0&&f<=p)return e.copy(s);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Fn,o);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Ql.subVectors(s,n),o=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(Ql,o);const m=1/(g+x+d);return r=x*m,o=d*m,e.copy(i).addScaledVector(On,r).addScaledVector(Fn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Cn{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Si):Si.fromBufferAttribute(s,r),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),ra.subVectors(this.max,fs),zn.subVectors(t.a,fs),kn.subVectors(t.b,fs),Bn.subVectors(t.c,fs),ji.subVectors(kn,zn),tn.subVectors(Bn,kn),mn.subVectors(zn,Bn);let e=[0,-ji.z,ji.y,0,-tn.z,tn.y,0,-mn.z,mn.y,ji.z,0,-ji.x,tn.z,0,-tn.x,mn.z,0,-mn.x,-ji.y,ji.x,0,-tn.y,tn.x,0,-mn.y,mn.x,0];return!Ur(e,zn,kn,Bn,ra)||(e=[1,0,0,0,1,0,0,0,1],!Ur(e,zn,kn,Bn,ra))?!1:(oa.crossVectors(ji,tn),e=[oa.x,oa.y,oa.z],Ur(e,zn,kn,Bn,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Gi=[new A,new A,new A,new A,new A,new A,new A,new A],Si=new A,aa=new Cn,zn=new A,kn=new A,Bn=new A,ji=new A,tn=new A,mn=new A,fs=new A,ra=new A,oa=new A,gn=new A;function Ur(a,t,e,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){gn.fromArray(a,s);const o=n.x*Math.abs(gn.x)+n.y*Math.abs(gn.y)+n.z*Math.abs(gn.z),l=t.dot(gn),c=e.dot(gn),h=i.dot(gn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Oe=new A,la=new ct;let Hd=0;class Fe extends Rn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fh,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?or(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ol(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):ll(t,this.array)}}class Hh extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Wh extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class xe extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Wd=new Cn,ps=new A,Or=new A;class Pn{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Wd.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ps,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(Or)),this.expandByPoint(ps.copy(t.center).sub(Or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Xd=0;const pi=new de,Fr=new ke,Vn=new A,ui=new Cn,ms=new Cn,Xe=new A;class Le extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hd(t)?Wh:Hh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Kt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,i){return pi.makeTranslation(t,e,i),this.applyMatrix4(pi),this}scale(t,e,i){return pi.makeScale(t,e,i),this.applyMatrix4(pi),this}lookAt(t){return Fr.lookAt(t),Fr.updateMatrix(),this.applyMatrix4(Fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vn).negate(),this.translate(Vn.x,Vn.y,Vn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xe(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(ui.min,ms.min),ui.expandByPoint(Xe),Xe.addVectors(ui.max,ms.max),ui.expandByPoint(Xe)):(ui.expandByPoint(ms.min),ui.expandByPoint(ms.max))}ui.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)Xe.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Xe));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(Vn.fromBufferAttribute(t,c),Xe.add(Vn)),n=Math.max(n,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Fe(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new A,l[P]=new A;const h=new A,u=new A,d=new A,f=new ct,p=new ct,x=new ct,g=new A,m=new A;function y(P,R,L){c[P]=c[R]=c[L]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,R),x.fromBufferAttribute(s,L),u.sub(h),d.sub(h),p.sub(f),x.sub(f);const F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(F),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),o[P].add(g),o[R].add(g),o[L].add(g),l[P].add(m),l[R].add(m),l[L].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,R=M.length;P<R;++P){const L=M[P],F=L.start,D=L.count;for(let I=F,k=F+D;I<k;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const _=new A,w=new A,E=new A,v=new A;function S(P){E.fromBufferAttribute(n,P),v.copy(E);const R=o[P];_.copy(R),_.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(v,R);const F=w.dot(l[P])<0?-1:1;r.setXYZW(P,_.x,_.y,_.z,F)}for(let P=0,R=i.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new A,s=new A,r=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),h.subVectors(r,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Fe(d,h,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fh,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=jl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=jl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function jl(a){return a.buffer._uuid===void 0&&(a.buffer._uuid=$i()),a.byteOffset===0&&a.byteLength===a.buffer.byteLength?a.buffer._uuid:a.buffer._uuid+":"+a.byteOffset+":"+a.byteLength}const ri=new A;class Qa{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?or(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ol(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):ll(t,this.data.array)}}const zr=new A,Yd=new A,$d=new Kt;class sn{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=zr.subVectors(i,e).cross(Yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(zr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||$d.getNormalMatrix(t),n=this.coplanarPoint(zr).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Kd=0;class un extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=is,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=yh,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new sn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ws extends un{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Gn;const gs=new A,Hn=new A,Wn=new A,Xn=new ct,xs=new ct,Xh=new de,ca=new A,vs=new A,ha=new A,tc=new ct,kr=new ct,ec=new ct;class ja extends ke{constructor(t=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",Gn===void 0){Gn=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qd(e,5);Gn.setIndex([0,1,2,0,2,3]),Gn.setAttribute("position",new Qa(i,3,0,!1)),Gn.setAttribute("uv",new Qa(i,2,3,!1))}this.geometry=Gn,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&pe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hn.setFromMatrixScale(this.matrixWorld),Xh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hn.multiplyScalar(-Wn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const r=this.center;ua(ca.set(-.5,-.5,0),Wn,r,Hn,n,s),ua(vs.set(.5,-.5,0),Wn,r,Hn,n,s),ua(ha.set(.5,.5,0),Wn,r,Hn,n,s),tc.set(0,0),kr.set(1,0),ec.set(1,1);let o=t.ray.intersectTriangle(ca,vs,ha,!1,gs);if(o===null&&(ua(vs.set(-.5,.5,0),Wn,r,Hn,n,s),kr.set(0,1),o=t.ray.intersectTriangle(ca,ha,vs,!1,gs),o===null))return;const l=t.ray.origin.distanceTo(gs);l<t.near||l>t.far||e.push({distance:l,point:gs.clone(),uv:xi.getInterpolation(gs,ca,vs,ha,tc,kr,ec,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function ua(a,t,e,i,n,s){Xn.subVectors(a,e).addScalar(.5).multiply(i),n!==void 0?(xs.x=s*Xn.x-n*Xn.y,xs.y=n*Xn.x+s*Xn.y):xs.copy(Xn),a.copy(t),a.x+=xs.x,a.y+=xs.y,a.applyMatrix4(Xh)}const Hi=new A,Br=new A,da=new A,fa=new A;class ul{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Br.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),fa.copy(this.origin).sub(Br);const s=t.distanceTo(e)*.5,r=-this.direction.dot(da),o=fa.dot(this.direction),l=-fa.dot(da),c=fa.lengthSq(),h=Math.abs(1-r*r);let u,d,f,p;if(h>0)if(u=r*l-o,d=r*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Br).addScaledVector(da,d),f}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);const i=Hi.dot(this.direction),n=Hi.dot(Hi)-i*i,s=t.radius*t.radius;if(n>s)return null;const r=Math.sqrt(s-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,n,s){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-r.x,d=t.y-r.y,f=t.z-r.z,p=e.x-r.x,x=e.y-r.y,g=e.z-r.z,m=i.x-r.x,y=i.y-r.y,M=i.z-r.z,_=Math.abs(l),w=Math.abs(c),E=Math.abs(h);let v,S,P,R,L,F,D,I,k,X,z,st;if(_>=w&&_>=E?(P=l,F=u,k=p,st=m,l>=0?(v=c,S=h,R=d,L=f,D=x,I=g,X=y,z=M):(v=h,S=c,R=f,L=d,D=g,I=x,X=M,z=y)):w>=E?(P=c,F=d,k=x,st=y,c>=0?(v=h,S=l,R=f,L=u,D=g,I=p,X=M,z=m):(v=l,S=h,R=u,L=f,D=p,I=g,X=m,z=M)):(P=h,F=f,k=g,st=M,h>=0?(v=l,S=c,R=u,L=d,D=p,I=x,X=m,z=y):(v=c,S=l,R=d,L=u,D=x,I=p,X=y,z=m)),P===0)return null;const W=v/P,j=S/P,nt=1/P,Rt=R-W*F,Gt=L-j*F,Y=D-W*k,Mt=I-j*k,Ct=X-W*st,kt=z-j*st,bt=Ct*Mt-kt*Y,Bt=Rt*kt-Gt*Ct,Te=Y*Gt-Mt*Rt;if(n){if(bt<0||Bt<0||Te<0)return null}else if((bt<0||Bt<0||Te<0)&&(bt>0||Bt>0||Te>0))return null;const Wt=bt+Bt+Te;if(Wt===0)return null;const ie=nt*(bt*F+Bt*k+Te*st);return(Wt>0?ie<0:ie>0)?null:this.at(ie/Wt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Be extends un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ic=new de,xn=new ul,pa=new Pn,nc=new A,ma=new A,ga=new A,xa=new A,Vr=new A,va=new A,sc=new A,ya=new A;class $t extends ke{constructor(t=new Le,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(s&&o){va.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Vr.fromBufferAttribute(u,t),r?va.addScaledVector(Vr,h):va.addScaledVector(Vr.sub(e),h))}e.add(va)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(s),xn.copy(t.ray).recast(t.near),!(pa.containsPoint(xn.origin)===!1&&(xn.intersectSphere(pa,nc)===null||xn.origin.distanceToSquared(nc)>(t.far-t.near)**2))&&(ic.copy(s).invert(),xn.copy(t.ray).applyMatrix4(ic),!(i.boundingBox!==null&&xn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=r[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,w=M;_<w;_+=3){const E=o.getX(_),v=o.getX(_+1),S=o.getX(_+2);n=_a(this,m,t,i,c,h,u,E,v,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const y=o.getX(g),M=o.getX(g+1),_=o.getX(g+2);n=_a(this,r,t,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=r[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,w=M;_<w;_+=3){const E=_,v=_+1,S=_+2;n=_a(this,m,t,i,c,h,u,E,v,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const y=g,M=g+1,_=g+2;n=_a(this,r,t,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Zd(a,t,e,i,n,s,r,o){let l;if(t.side===li?l=i.intersectTriangle(r,s,n,!0,o):l=i.intersectTriangle(n,s,r,t.side===Tn,o),l===null)return null;ya.copy(o),ya.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:a}}function _a(a,t,e,i,n,s,r,o,l,c){a.getVertexPosition(o,ma),a.getVertexPosition(l,ga),a.getVertexPosition(c,xa);const h=Zd(a,t,e,i,ma,ga,xa,sc);if(h){const u=new A;xi.getBarycoord(sc,ma,ga,xa,u),n&&(h.uv=xi.getInterpolatedAttribute(n,o,l,c,u,new ct)),s&&(h.uv1=xi.getInterpolatedAttribute(s,o,l,c,u,new ct)),r&&(h.normal=xi.getInterpolatedAttribute(r,o,l,c,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new A,materialIndex:0};xi.getNormal(ma,ga,xa,d.normal),h.face=d,h.barycoord=u}return h}class qh extends si{constructor(t=null,e=1,i=1,n,s,r,o,l,c=Je,h=Je,u,d){super(null,r,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ac extends Fe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const qn=new de,rc=new de,Ma=[],oc=new Cn,Jd=new de,ys=new $t,_s=new Pn;class bn extends $t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ac(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Jd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qn),oc.copy(t.boundingBox).applyMatrix4(qn),this.boundingBox.union(oc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qn),_s.copy(t.boundingSphere).applyMatrix4(qn),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(i),t.ray.intersectsSphere(_s)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,qn),rc.multiplyMatrices(i,qn),ys.matrixWorld=rc,ys.raycast(t,Ma);for(let r=0,o=Ma.length;r<o;r++){const l=Ma[r];l.instanceId=s,l.object=this,e.push(l)}Ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new qh(new Float32Array(n*this.count),n,this.count,il,Ti));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vn=new Pn,Qd=new ct(.5,.5),Sa=new A;class Xs{constructor(t=new sn,e=new sn,i=new sn,n=new sn,s=new sn,r=new sn){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){const n=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],y=s[12],M=s[13],_=s[14],w=s[15];if(n[0].setComponents(c-r,f-h,m-p,w-y).normalize(),n[1].setComponents(c+r,f+h,m+p,w+y).normalize(),n[2].setComponents(c+o,f+u,m+x,w+M).normalize(),n[3].setComponents(c-o,f-u,m-x,w-M).normalize(),i)n[4].setComponents(l,d,g,_).normalize(),n[5].setComponents(c-l,f-d,m-g,w-_).normalize();else if(n[4].setComponents(c-l,f-d,m-g,w-_).normalize(),e===Ei)n[5].setComponents(c+l,f+d,m+g,w+_).normalize();else if(e===Gs)n[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vn)}intersectsSprite(t){vn.center.set(0,0,0);const e=Qd.distanceTo(t.center);return vn.radius=.7071067811865476+e,vn.applyMatrix4(t.matrixWorld),this.intersectsSphere(vn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Sa.x=n.normal.x>0?t.max.x:t.min.x,Sa.y=n.normal.y>0?t.max.y:t.min.y,Sa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const lc=new de;class dl{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const s=e[n];lc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Xs),i[n].setFromProjectionMatrix(lc,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Xs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new dl().copy(this)}}class Yh extends un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const tr=new A,er=new A,cc=new de,Ms=new ul,ba=new Pn,Gr=new A,hc=new A;class jd extends ke{constructor(t=new Le,e=new Yh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)tr.fromBufferAttribute(e,n-1),er.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=tr.distanceTo(er);t.setAttribute("lineDistance",new xe(i,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(n),ba.radius+=s,t.ray.intersectsSphere(ba)===!1)return;cc.copy(n).invert(),Ms.copy(t.ray).applyMatrix4(cc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let x=f,g=p-1;x<g;x+=c){const m=h.getX(x),y=h.getX(x+1),M=wa(this,t,Ms,l,m,y,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(f),m=wa(this,t,Ms,l,x,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let x=f,g=p-1;x<g;x+=c){const m=wa(this,t,Ms,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=wa(this,t,Ms,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function wa(a,t,e,i,n,s,r){const o=a.geometry.attributes.position;if(tr.fromBufferAttribute(o,n),er.fromBufferAttribute(o,s),e.distanceSqToSegment(tr,er,Gr,hc)>i)return;Gr.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(Gr);if(!(c<t.near||c>t.far))return{distance:c,point:hc.clone().applyMatrix4(a.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:a}}const uc=new A,dc=new A;class tf extends jd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)uc.fromBufferAttribute(e,n),dc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+uc.distanceTo(dc);t.setAttribute("lineDistance",new xe(i,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $h extends un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const fc=new de,Go=new ul,Ta=new Pn,Ea=new A;class Kh extends ke{constructor(t=new Le,e=new $h){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(n),Ta.radius+=s,t.ray.intersectsSphere(Ta)===!1)return;fc.copy(n).invert(),Go.copy(t.ray).applyMatrix4(fc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,x=f;p<x;p++){const g=c.getX(p);Ea.fromBufferAttribute(u,g),pc(Ea,g,l,n,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,x=f;p<x;p++)Ea.fromBufferAttribute(u,p),pc(Ea,p,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function pc(a,t,e,i,n,s,r){const o=Go.distanceSqToPoint(a);if(o<e){const l=new A;Go.closestPointToPoint(a,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Zh extends si{constructor(t=[],e=ss,i,n,s,r,o,l,c,h){super(t,e,i,n,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yi extends si{constructor(t,e,i,n,s,r,o,l,c){super(t,e,i,n,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class os extends si{constructor(t,e,i=Ni,n,s,r,o=Je,l=Je,c,h=hn,u=1){if(h!==hn&&h!==ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,n,s,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Jh extends os{constructor(t,e=Ni,i=ss,n,s,r=Je,o=Je,l,c=hn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Qh extends si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class De extends Le{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,i,e,t,r,s,0),p("z","y","x",1,-1,i,e,-t,r,s,1),p("x","z","y",1,1,t,i,e,n,r,2),p("x","z","y",1,-1,t,i,-e,n,r,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function p(x,g,m,y,M,_,w,E,v,S,P){const R=_/v,L=w/S,F=_/2,D=w/2,I=E/2,k=v+1,X=S+1;let z=0,st=0;const W=new A;for(let j=0;j<X;j++){const nt=j*L-D;for(let Rt=0;Rt<k;Rt++){const Gt=Rt*R-F;W[x]=Gt*y,W[g]=nt*M,W[m]=I,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=E>0?1:-1,h.push(W.x,W.y,W.z),u.push(Rt/v),u.push(1-j/S),z+=1}}for(let j=0;j<S;j++)for(let nt=0;nt<v;nt++){const Rt=d+nt+k*j,Gt=d+nt+k*(j+1),Y=d+(nt+1)+k*(j+1),Mt=d+(nt+1)+k*j;l.push(Rt,Gt,Mt),l.push(Gt,Y,Mt),st+=6}o.addGroup(f,st,P),f+=st,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class lr extends Le{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],f=[];let p=0;const x=[],g=i/2;let m=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function y(){const _=new A,w=new A;let E=0;const v=(e-t)/i;for(let S=0;S<=s;S++){const P=[],R=S/s,L=R*(e-t)+t;for(let F=0;F<=n;F++){const D=F/n,I=D*l+o,k=Math.sin(I),X=Math.cos(I);w.x=L*k,w.y=-R*i+g,w.z=L*X,u.push(w.x,w.y,w.z),_.set(k,v,X).normalize(),d.push(_.x,_.y,_.z),f.push(D,1-R),P.push(p++)}x.push(P)}for(let S=0;S<n;S++)for(let P=0;P<s;P++){const R=x[P][S],L=x[P+1][S],F=x[P+1][S+1],D=x[P][S+1];(t>0||P!==0)&&(h.push(R,L,D),E+=3),(e>0||P!==s-1)&&(h.push(L,F,D),E+=3)}c.addGroup(m,E,0),m+=E}function M(_){const w=p,E=new ct,v=new A;let S=0;const P=_===!0?t:e,R=_===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;const L=p;for(let F=0;F<=n;F++){const I=F/n*l+o,k=Math.cos(I),X=Math.sin(I);v.x=P*X,v.y=g*R,v.z=P*k,u.push(v.x,v.y,v.z),d.push(0,R,0),E.x=k*.5+.5,E.y=X*.5*R+.5,f.push(E.x,E.y),p++}for(let F=0;F<n;F++){const D=w+F,I=L+F;_===!0?h.push(I,I+1,D):h.push(I+1,I,D),S+=3}c.addGroup(m,S,_===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cr extends lr{constructor(t=1,e=1,i=32,n=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new cr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hr extends Le{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],r=[];o(n),c(i),h(),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(s.slice(),3)),this.setAttribute("uv",new xe(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new A,_=new A,w=new A;for(let E=0;E<e.length;E+=3)f(e[E+0],M),f(e[E+1],_),f(e[E+2],w),l(M,_,w,y)}function l(y,M,_,w){const E=w+1,v=[];for(let S=0;S<=E;S++){v[S]=[];const P=y.clone().lerp(_,S/E),R=M.clone().lerp(_,S/E),L=E-S;for(let F=0;F<=L;F++)F===0&&S===E?v[S][F]=P:v[S][F]=P.clone().lerp(R,F/L)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){const R=Math.floor(P/2);P%2===0?(d(v[S][R+1]),d(v[S+1][R]),d(v[S][R])):(d(v[S][R+1]),d(v[S+1][R+1]),d(v[S+1][R]))}}function c(y){const M=new A;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(y),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function h(){const y=new A;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const _=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;r.push(_,1-w)}p(),u()}function u(){for(let y=0;y<r.length;y+=6){const M=r[y+0],_=r[y+2],w=r[y+4],E=Math.max(M,_,w),v=Math.min(M,_,w);E>.9&&v<.1&&(M<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),w<.2&&(r[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,M){const _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){const y=new A,M=new A,_=new A,w=new A,E=new ct,v=new ct,S=new ct;for(let P=0,R=0;P<s.length;P+=9,R+=6){y.set(s[P+0],s[P+1],s[P+2]),M.set(s[P+3],s[P+4],s[P+5]),_.set(s[P+6],s[P+7],s[P+8]),E.set(r[R+0],r[R+1]),v.set(r[R+2],r[R+3]),S.set(r[R+4],r[R+5]),w.copy(y).add(M).add(_).divideScalar(3);const L=g(w);x(E,R+0,y,L),x(v,R+2,M,L),x(S,R+4,_,L)}}function x(y,M,_,w){w<0&&y.x===1&&(r[M]=y.x-1),_.x===0&&_.z===0&&(r[M]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.vertices,t.indices,t.radius,t.detail)}}class fl extends hr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fl(t.radius,t.detail)}}class Fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-r,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===r)return n/(s-1);const h=i[n],d=i[n+1]-h,f=(r-h)/d;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const r=this.getPoint(n),o=this.getPoint(s),l=e||(r.isVector2?new ct:new A);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new A,n=[],s=[],r=[],o=new A,l=new de;for(let f=0;f<=t;f++){const p=f/t;n[f]=this.getTangentAt(p,new A)}s[0]=new A,r[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),r[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(se(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}r[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(se(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),r[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class pl extends Fi{constructor(t=0,e=0,i=1,n=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(r?s=0:s=n),this.aClockwise===!0&&!r&&(s===n?s=-n:s=s-n);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ef extends pl{constructor(t,e,i,n,s,r){super(t,e,i,i,n,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ml(){let a=0,t=0,e=0,i=0;function n(s,r,o,l){a=s,t=o,e=-3*s+3*r-2*o-l,i=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){n(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,h,u){let d=(r-s)/c-(o-s)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,n(r,o,d,f)},calc:function(s){const r=s*s,o=r*s;return a+t*s+e*r+i*o}}}const mc=new A,gc=new A,Hr=new ml,Wr=new ml,Xr=new ml;class jh extends Fi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){const i=e,n=this.points,s=n.length,r=(s-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(gc.subVectors(n[0],n[1]).add(n[0]),c=gc);const u=n[o%s],d=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(mc.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=mc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Hr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),Wr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),Xr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Hr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Wr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Hr.calc(l),Wr.calc(l),Xr.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function xc(a,t,e,i,n){const s=(i-t)*.5,r=(n-e)*.5,o=a*a,l=a*o;return(2*e-2*i+s+r)*l+(-3*e+3*i-2*s-r)*o+s*a+e}function nf(a,t){const e=1-a;return e*e*t}function sf(a,t){return 2*(1-a)*a*t}function af(a,t){return a*a*t}function Us(a,t,e,i){return nf(a,t)+sf(a,e)+af(a,i)}function rf(a,t){const e=1-a;return e*e*e*t}function of(a,t){const e=1-a;return 3*e*e*a*t}function lf(a,t){return 3*(1-a)*a*a*t}function cf(a,t){return a*a*a*t}function Os(a,t,e,i,n){return rf(a,t)+of(a,e)+lf(a,i)+cf(a,n)}class tu extends Fi{constructor(t=new ct,e=new ct,i=new ct,n=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ct){const i=e,n=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(Os(t,n.x,s.x,r.x,o.x),Os(t,n.y,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hf extends Fi{constructor(t=new A,e=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new A){const i=e,n=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(Os(t,n.x,s.x,r.x,o.x),Os(t,n.y,s.y,r.y,o.y),Os(t,n.z,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eu extends Fi{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uf extends Fi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class iu extends Fi{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){const i=e,n=this.v0,s=this.v1,r=this.v2;return i.set(Us(t,n.x,s.x,r.x),Us(t,n.y,s.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class df extends Fi{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){const i=e,n=this.v0,s=this.v1,r=this.v2;return i.set(Us(t,n.x,s.x,r.x),Us(t,n.y,s.y,r.y),Us(t,n.z,s.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nu extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const i=e,n=this.points,s=(n.length-1)*t,r=Math.floor(s),o=s-r,l=n[r===0?r:r-1],c=n[r],h=n[r>n.length-2?n.length-1:r+1],u=n[r>n.length-3?n.length-1:r+2];return i.set(xc(o,l.x,c.x,h.x,u.x),xc(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new ct().fromArray(n))}return this}}var Ho=Object.freeze({__proto__:null,ArcCurve:ef,CatmullRomCurve3:jh,CubicBezierCurve:tu,CubicBezierCurve3:hf,EllipseCurve:pl,LineCurve:eu,LineCurve3:uf,QuadraticBezierCurve:iu,QuadraticBezierCurve3:df,SplineCurve:nu});class ff extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const r=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const r=s[n],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new Ho[n.type]().fromJSON(n))}return this.cacheLengths=null,this}}class vc extends ff{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new eu(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const s=new iu(this.currentPoint.clone(),new ct(t,e),new ct(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,r){const o=new tu(this.currentPoint.clone(),new ct(t,e),new ct(i,n),new ct(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new nu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,s,r),this}absarc(t,e,i,n,s,r){return this.absellipse(t,e,i,i,n,s,r),this}ellipse(t,e,i,n,s,r,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,r,o,l),this}absellipse(t,e,i,n,s,r,o,l){const c=new pl(t,e,i,n,s,r,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ir extends vc{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new vc().fromJSON(n))}return this}}function pf(a,t,e=2){const i=t&&t.length,n=i?t[0]*e:a.length;let s=su(a,0,n,e,!0);const r=[];if(!s||s.next===s.prev)return r;let o,l,c;if(i&&(s=yf(a,t,s,e)),a.length>80*e){o=a[0],l=a[1];let h=o,u=l;for(let d=e;d<n;d+=e){const f=a[d],p=a[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return qs(s,r,e,o,l,c,0),r}function su(a,t,e,i,n){let s;if(n===Pf(a,t,e,i)>0)for(let r=t;r<e;r+=i)s=yc(r/i|0,a[r],a[r+1],s);else for(let r=e-i;r>=t;r-=i)s=yc(r/i|0,a[r],a[r+1],s);return s&&ls(s,s.next)&&($s(s),s=s.next),s}function An(a,t){if(!a)return a;t||(t=a);let e=a,i;do if(i=!1,!e.steiner&&(ls(e,e.next)||Ce(e.prev,e,e.next)===0)){if($s(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function qs(a,t,e,i,n,s,r){if(!a)return;!r&&s&&wf(a,i,n,s);let o=a;for(;a.prev!==a.next;){const l=a.prev,c=a.next;if(s?gf(a,i,n,s):mf(a)){t.push(l.i,a.i,c.i),$s(a),a=c.next,o=c.next;continue}if(a=c,a===o){r?r===1?(a=xf(An(a),t),qs(a,t,e,i,n,s,2)):r===2&&vf(a,t,e,i,n,s):qs(An(a),t,e,i,n,s,1);break}}}function mf(a){const t=a.prev,e=a,i=a.next;if(Ce(t,e,i)>=0)return!1;const n=t.x,s=e.x,r=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,s,r),u=Math.min(o,l,c),d=Math.max(n,s,r),f=Math.max(o,l,c);let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ps(n,o,s,l,r,c,p.x,p.y)&&Ce(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gf(a,t,e,i){const n=a.prev,s=a,r=a.next;if(Ce(n,s,r)>=0)return!1;const o=n.x,l=s.x,c=r.x,h=n.y,u=s.y,d=r.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),m=Wo(f,p,t,e,i),y=Wo(x,g,t,e,i);let M=a.prevZ,_=a.nextZ;for(;M&&M.z>=m&&_&&_.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==n&&M!==r&&Ps(o,h,l,u,c,d,M.x,M.y)&&Ce(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==n&&_!==r&&Ps(o,h,l,u,c,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=g&&M!==n&&M!==r&&Ps(o,h,l,u,c,d,M.x,M.y)&&Ce(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==n&&_!==r&&Ps(o,h,l,u,c,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function xf(a,t){let e=a;do{const i=e.prev,n=e.next.next;!ls(i,n)&&ru(i,e,e.next,n)&&Ys(i,n)&&Ys(n,i)&&(t.push(i.i,e.i,n.i),$s(e),$s(e.next),e=a=n),e=e.next}while(e!==a);return An(e)}function vf(a,t,e,i,n,s){let r=a;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Af(r,o)){let l=ou(r,o);r=An(r,r.next),l=An(l,l.next),qs(r,t,e,i,n,s,0),qs(l,t,e,i,n,s,0);return}o=o.next}r=r.next}while(r!==a)}function yf(a,t,e,i){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s]*i,l=s<r-1?t[s+1]*i:a.length,c=su(a,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Ef(c))}n.sort(_f);for(let s=0;s<n.length;s++)e=Mf(n[s],e);return e}function _f(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){const i=(a.next.y-a.y)/(a.next.x-a.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Mf(a,t){const e=Sf(a,t);if(!e)return t;const i=ou(e,a);return An(i,i.next),An(e,e.next)}function Sf(a,t){let e=t;const i=a.x,n=a.y;let s=-1/0,r;if(ls(a,e))return e;do{if(ls(a,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){const u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,r=e.x<e.next.x?e:e.next,u===i))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let h=1/0;e=r;do{if(i>=e.x&&e.x>=l&&i!==e.x&&au(n<c?i:s,n,l,c,n<c?s:i,n,e.x,e.y)){const u=Math.abs(n-e.y)/(i-e.x);Ys(e,a)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&bf(r,e)))&&(r=e,h=u)}e=e.next}while(e!==o);return r}function bf(a,t){return Ce(a.prev,a,t.prev)<0&&Ce(t.next,a,a.next)<0}function wf(a,t,e,i){let n=a;do n.z===0&&(n.z=Wo(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==a);n.prevZ.nextZ=null,n.prevZ=null,Tf(n)}function Tf(a){let t,e=1;do{let i=a,n;a=null;let s=null;for(t=0;i;){t++;let r=i,o=0;for(let c=0;c<e&&(o++,r=r.nextZ,!!r);c++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(n=i,i=i.nextZ,o--):(n=r,r=r.nextZ,l--),s?s.nextZ=n:a=n,n.prevZ=s,s=n;i=r}s.nextZ=null,e*=2}while(t>1);return a}function Wo(a,t,e,i,n){return a=(a-e)*n|0,t=(t-i)*n|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function Ef(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function au(a,t,e,i,n,s,r,o){return(n-r)*(t-o)>=(a-r)*(s-o)&&(a-r)*(i-o)>=(e-r)*(t-o)&&(e-r)*(s-o)>=(n-r)*(i-o)}function Ps(a,t,e,i,n,s,r,o){return!(a===r&&t===o)&&au(a,t,e,i,n,s,r,o)}function Af(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!Rf(a,t)&&(Ys(a,t)&&Ys(t,a)&&Cf(a,t)&&(Ce(a.prev,a,t.prev)||Ce(a,t.prev,t))||ls(a,t)&&Ce(a.prev,a,a.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function ls(a,t){return a.x===t.x&&a.y===t.y}function ru(a,t,e,i){const n=Ra(Ce(a,t,e)),s=Ra(Ce(a,t,i)),r=Ra(Ce(e,i,a)),o=Ra(Ce(e,i,t));return!!(n!==s&&r!==o||n===0&&Aa(a,e,t)||s===0&&Aa(a,i,t)||r===0&&Aa(e,a,i)||o===0&&Aa(e,t,i))}function Aa(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function Ra(a){return a>0?1:a<0?-1:0}function Rf(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&ru(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function Ys(a,t){return Ce(a.prev,a,a.next)<0?Ce(a,t,a.next)>=0&&Ce(a,a.prev,t)>=0:Ce(a,t,a.prev)<0||Ce(a,a.next,t)<0}function Cf(a,t){let e=a,i=!1;const n=(a.x+t.x)/2,s=(a.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==a);return i}function ou(a,t){const e=Xo(a.i,a.x,a.y),i=Xo(t.i,t.x,t.y),n=a.next,s=t.prev;return a.next=t,t.prev=a,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function yc(a,t,e,i){const n=Xo(a,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function $s(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function Xo(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pf(a,t,e,i){let n=0;for(let s=t,r=e-i;s<e;s+=i)n+=(a[r]-a[s])*(a[s+1]+a[r+1]),r=s;return n}class Lf{static triangulate(t,e,i=2){return pf(t,e,i)}}class ts{static area(t){const e=t.length;let i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return ts.area(t)<0}static triangulateShape(t,e){const i=[],n=[],s=[];_c(t),Mc(i,t);let r=t.length;e.forEach(_c);for(let l=0;l<e.length;l++)n.push(r),r+=e[l].length,Mc(i,e[l]);const o=Lf.triangulate(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function _c(a){const t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function Mc(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}class Ks extends Le{constructor(t=new ir([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];r(c)}this.setAttribute("position",new xe(n,3)),this.setAttribute("uv",new xe(s,2)),this.computeVertexNormals();function r(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:If;let M,_=!1,w,E,v,S;if(m){M=m.getSpacedPoints(h),_=!0,d=!1;const it=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,it),E=new A,v=new A,S=new A}d||(g=0,f=0,p=0,x=0);const P=o.extractPoints(c);let R=P.shape;const L=P.holes;if(!ts.isClockWise(R)){R=R.reverse();for(let it=0,ft=L.length;it<ft;it++){const ht=L[it];ts.isClockWise(ht)&&(L[it]=ht.reverse())}}function D(it){const ht=10000000000000001e-36;let At=it[0];for(let _t=1;_t<=it.length;_t++){const Jt=_t%it.length,Ut=it[Jt],re=Ut.x-At.x,oe=Ut.y-At.y,me=re*re+oe*oe,O=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(At.x),Math.abs(At.y)),Ne=ht*O*O;if(me<=Ne){it.splice(Jt,1),_t--;continue}At=Ut}}D(R),L.forEach(D);const I=L.length,k=R;for(let it=0;it<I;it++){const ft=L[it];R=R.concat(ft)}function X(it,ft,ht){return ft||pe("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ft,ht)}const z=R.length;function st(it,ft,ht){let At,_t,Jt;const Ut=it.x-ft.x,re=it.y-ft.y,oe=ht.x-it.x,me=ht.y-it.y,O=Ut*Ut+re*re,Ne=Ut*me-re*oe;if(Math.abs(Ne)>Number.EPSILON){const ne=Math.sqrt(O),Me=Math.sqrt(oe*oe+me*me),xt=ft.x-re/ne,Pe=ft.y+Ut/ne,Vt=ht.x-me/Me,Yt=ht.y+oe/Me,C=((Vt-xt)*me-(Yt-Pe)*oe)/(Ut*me-re*oe);At=xt+Ut*C-it.x,_t=Pe+re*C-it.y;const b=At*At+_t*_t;if(b<=2)return new ct(At,_t);Jt=Math.sqrt(b/2)}else{let ne=!1;Ut>Number.EPSILON?oe>Number.EPSILON&&(ne=!0):Ut<-Number.EPSILON?oe<-Number.EPSILON&&(ne=!0):Math.sign(re)===Math.sign(me)&&(ne=!0),ne?(At=-re,_t=Ut,Jt=Math.sqrt(O)):(At=Ut,_t=re,Jt=Math.sqrt(O/2))}return new ct(At/Jt,_t/Jt)}const W=[];for(let it=0,ft=k.length,ht=ft-1,At=it+1;it<ft;it++,ht++,At++)ht===ft&&(ht=0),At===ft&&(At=0),W[it]=st(k[it],k[ht],k[At]);const j=[];let nt,Rt=W.concat();for(let it=0,ft=I;it<ft;it++){const ht=L[it];nt=[];for(let At=0,_t=ht.length,Jt=_t-1,Ut=At+1;At<_t;At++,Jt++,Ut++)Jt===_t&&(Jt=0),Ut===_t&&(Ut=0),nt[At]=st(ht[At],ht[Jt],ht[Ut]);j.push(nt),Rt=Rt.concat(nt)}let Gt;if(g===0)Gt=ts.triangulateShape(k,L);else{const it=[],ft=[];for(let ht=0;ht<g;ht++){const At=ht/g,_t=f*Math.cos(At*Math.PI/2),Jt=p*Math.sin(At*Math.PI/2)+x;for(let Ut=0,re=k.length;Ut<re;Ut++){const oe=X(k[Ut],W[Ut],Jt);Bt(oe.x,oe.y,-_t),At===0&&it.push(oe)}for(let Ut=0,re=I;Ut<re;Ut++){const oe=L[Ut];nt=j[Ut];const me=[];for(let O=0,Ne=oe.length;O<Ne;O++){const ne=X(oe[O],nt[O],Jt);Bt(ne.x,ne.y,-_t),At===0&&me.push(ne)}At===0&&ft.push(me)}}Gt=ts.triangulateShape(it,ft)}const Y=Gt.length,Mt=p+x;for(let it=0;it<z;it++){const ft=d?X(R[it],Rt[it],Mt):R[it];_?(v.copy(w.normals[0]).multiplyScalar(ft.x),E.copy(w.binormals[0]).multiplyScalar(ft.y),S.copy(M[0]).add(v).add(E),Bt(S.x,S.y,S.z)):Bt(ft.x,ft.y,0)}for(let it=1;it<=h;it++)for(let ft=0;ft<z;ft++){const ht=d?X(R[ft],Rt[ft],Mt):R[ft];_?(v.copy(w.normals[it]).multiplyScalar(ht.x),E.copy(w.binormals[it]).multiplyScalar(ht.y),S.copy(M[it]).add(v).add(E),Bt(S.x,S.y,S.z)):Bt(ht.x,ht.y,u/h*it)}for(let it=g-1;it>=0;it--){const ft=it/g,ht=f*Math.cos(ft*Math.PI/2),At=p*Math.sin(ft*Math.PI/2)+x;for(let _t=0,Jt=k.length;_t<Jt;_t++){const Ut=X(k[_t],W[_t],At);Bt(Ut.x,Ut.y,u+ht)}for(let _t=0,Jt=L.length;_t<Jt;_t++){const Ut=L[_t];nt=j[_t];for(let re=0,oe=Ut.length;re<oe;re++){const me=X(Ut[re],nt[re],At);_?Bt(me.x,me.y+M[h-1].y,M[h-1].x+ht):Bt(me.x,me.y,u+ht)}}}Ct(),kt();function Ct(){const it=n.length/3;if(d){let ft=0,ht=z*ft;for(let At=0;At<Y;At++){const _t=Gt[At];Te(_t[2]+ht,_t[1]+ht,_t[0]+ht)}ft=h+g*2,ht=z*ft;for(let At=0;At<Y;At++){const _t=Gt[At];Te(_t[0]+ht,_t[1]+ht,_t[2]+ht)}}else{for(let ft=0;ft<Y;ft++){const ht=Gt[ft];Te(ht[2],ht[1],ht[0])}for(let ft=0;ft<Y;ft++){const ht=Gt[ft];Te(ht[0]+z*h,ht[1]+z*h,ht[2]+z*h)}}i.addGroup(it,n.length/3-it,0)}function kt(){const it=n.length/3;let ft=0;bt(k,ft),ft+=k.length;for(let ht=0,At=L.length;ht<At;ht++){const _t=L[ht];bt(_t,ft),ft+=_t.length}i.addGroup(it,n.length/3-it,1)}function bt(it,ft){let ht=it.length;for(;--ht>=0;){const At=ht;let _t=ht-1;_t<0&&(_t=it.length-1);for(let Jt=0,Ut=h+g*2;Jt<Ut;Jt++){const re=z*Jt,oe=z*(Jt+1),me=ft+At+re,O=ft+_t+re,Ne=ft+_t+oe,ne=ft+At+oe;Wt(me,O,Ne,ne)}}}function Bt(it,ft,ht){l.push(it),l.push(ft),l.push(ht)}function Te(it,ft,ht){ie(it),ie(ft),ie(ht);const At=n.length/3,_t=y.generateTopUV(i,n,At-3,At-2,At-1);ae(_t[0]),ae(_t[1]),ae(_t[2])}function Wt(it,ft,ht,At){ie(it),ie(ft),ie(At),ie(ft),ie(ht),ie(At);const _t=n.length/3,Jt=y.generateSideWallUV(i,n,_t-6,_t-3,_t-2,_t-1);ae(Jt[0]),ae(Jt[1]),ae(Jt[3]),ae(Jt[1]),ae(Jt[2]),ae(Jt[3])}function ie(it){n.push(l[it*3+0]),n.push(l[it*3+1]),n.push(l[it*3+2])}function ae(it){s.push(it.x),s.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Df(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Ho[n.type]().fromJSON(n)),new Ks(i,t.options)}}const If={generateTopUV:function(a,t,e,i,n){const s=t[e*3],r=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new ct(s,r),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(a,t,e,i,n,s){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],p=t[n*3+2],x=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new ct(r,1-l),new ct(c,1-u),new ct(d,1-p),new ct(x,1-m)]:[new ct(o,1-l),new ct(h,1-u),new ct(f,1-p),new ct(g,1-m)]}};function Df(a,t,e){if(e.shapes=[],Array.isArray(a))for(let i=0,n=a.length;i<n;i++){const s=a[i];e.shapes.push(s.uuid)}else e.shapes.push(a.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class gl extends hr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gl(t.radius,t.detail)}}class ci extends Le{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const y=m*d-r;for(let M=0;M<c;M++){const _=M*u-s;p.push(_,-y,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const M=y+c*m,_=y+c*(m+1),w=y+1+c*(m+1),E=y+1+c*m;f.push(M,_,E),f.push(_,w,E)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.width,t.height,t.widthSegments,t.heightSegments)}}class xl extends Le{constructor(t=.5,e=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/n,f=new A,p=new ct;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){const m=s+g/i*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<n;x++){const g=x*(i+1);for(let m=0;m<i;m++){const y=m+g,M=y,_=y+i+1,w=y+i+2,E=y+1;o.push(M,_,E),o.push(_,w,E)}}this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ze extends Le{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new A,d=new A,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){const y=[],M=m/i,_=r+M*o,w=t*Math.cos(_),E=Math.sqrt(t*t-w*w);let v=0;m===0&&r===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const P=S/e,R=n+P*s;u.x=-E*Math.cos(R),u.y=w,u.z=E*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(P+v,1-M),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){const M=h[m][y+1],_=h[m][y],w=h[m+1][y],E=h[m+1][y+1];(m!==0||r>0)&&f.push(M,_,E),(m!==i-1||l<Math.PI)&&f.push(_,w,E)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vl extends Le{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:r,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],h=[],u=[],d=new A,f=new A,p=new A;for(let x=0;x<=i;x++){const g=r+x/i*o;for(let m=0;m<=n;m++){const y=m/n*s;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){const m=(n+1)*x+g-1,y=(n+1)*(x-1)+g-1,M=(n+1)*(x-1)+g,_=(n+1)*x+g;l.push(m,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function cs(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];if(Sc(n))n.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Sc(n[0])){const s=[];for(let r=0,o=n.length;r<o;r++)s[r]=n[r].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function oi(a){const t={};for(let e=0;e<a.length;e++){const i=cs(a[e]);for(const n in i)t[n]=i[n]}return t}function Sc(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function Nf(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function lu(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Uf={clone:cs,merge:oi};var Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oi extends un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Lt().setHex(n.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(n.value);break;case"v3":this.uniforms[i].value=new A().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Re().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new de().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class zf extends Oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ie extends un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kf extends un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Bf extends un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ur extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Vf extends ur{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const qr=new de,bc=new A,wc=new A;class cu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(bc),wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){qr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(qr,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,r=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(qr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ca=new A,Pa=new vi,Ai=new A;class hu extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ca,Pa,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ca,Pa,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const en=new A,Tc=new ct,Ec=new ct;class gi extends hu{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){en.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(en.x,en.y).multiplyScalar(-t/en.z),en.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(en.x,en.y).multiplyScalar(-t/en.z)}getViewSize(t,e){return this.getViewBounds(t,Tc,Ec),e.subVectors(Ec,Tc)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ds*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Gf extends cu{constructor(){super(new gi(90,1,.5,500)),this.isPointLightShadow=!0}}class uu extends ur{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Gf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class du extends hu{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Hf extends cu{constructor(){super(new du(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wf extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Hf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Xf extends ur{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Yn=-90,$n=1;class qo extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new gi(Yn,$n,t,e);n.layers=this.layers,this.add(n);const s=new gi(Yn,$n,t,e);s.layers=this.layers,this.add(s);const r=new gi(Yn,$n,t,e);r.layers=this.layers,this.add(r);const o=new gi(Yn,$n,t,e);o.layers=this.layers,this.add(o);const l=new gi(Yn,$n,t,e);l.layers=this.layers,this.add(l);const c=new gi(Yn,$n,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class qf extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Ac(a,t,e,i){const n=Yf(i);switch(e){case Ih:return a*t;case il:return a*t/n.components*n.byteLength;case nl:return a*t/n.components*n.byteLength;case En:return a*t*2/n.components*n.byteLength;case sl:return a*t*2/n.components*n.byteLength;case Dh:return a*t*3/n.components*n.byteLength;case Li:return a*t*4/n.components*n.byteLength;case al:return a*t*4/n.components*n.byteLength;case Ba:case Va:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Ha:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case uo:case po:return Math.max(a,16)*Math.max(t,8)/4;case ho:case fo:return Math.max(a,8)*Math.max(t,8)/2;case mo:case go:case vo:case yo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case xo:case qa:case _o:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case bo:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case wo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case To:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Co:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Po:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Io:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Do:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case No:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Uo:case Oo:case Fo:return Math.ceil(a/4)*Math.ceil(t/4)*16;case zo:case ko:return Math.ceil(a/4)*Math.ceil(t/4)*8;case Ya:case Bo:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yf(a){switch(a){case di:case Rh:return{byteLength:1,components:1};case Vs:case Ch:case Ui:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Ni:case jo:case Ti:return{byteLength:4,components:1};case Ph:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jo}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jo);function fu(){let a=null,t=!1,e=null,i=null;function n(s,r){i=a.requestAnimationFrame(n),e(s,r)}return{start:function(){t!==!0&&e!==null&&a!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function $f(a){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=a.createBuffer();a.bindBuffer(l,d),a.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=a.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(a.bindBuffer(c,o),u.length===0)a.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const x=u[f];a.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:r}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ep=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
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
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,cp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vp=`#define PI 3.141592653589793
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
} // validated`,yp=`vec3 transformedNormal = objectNormal;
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
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,Op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xp=`PhysicalMaterial material;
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
#endif`,qp=`uniform sampler2D dfgLUT;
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
}`,Yp=`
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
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
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,v0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`uniform float backgroundBlurriness;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`#include <common>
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
}`,em=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,nm=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,fm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,ym=`#define STANDARD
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
}`,_m=`#define TOON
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
}`,Mm=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Tm=`uniform vec3 color;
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
}`,Em=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Kf,alphahash_pars_fragment:Zf,alphamap_fragment:Jf,alphamap_pars_fragment:Qf,alphatest_fragment:jf,alphatest_pars_fragment:tp,aomap_fragment:ep,aomap_pars_fragment:ip,batching_pars_vertex:np,batching_vertex:sp,begin_vertex:ap,beginnormal_vertex:rp,bsdfs:op,iridescence_fragment:lp,bumpmap_pars_fragment:cp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:dp,clipping_planes_vertex:fp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:xp,common:vp,defaultnormal_vertex:yp,displacementmap_pars_vertex:_p,displacementmap_vertex:Mp,emissivemap_fragment:Sp,emissivemap_pars_fragment:bp,colorspace_fragment:wp,colorspace_pars_fragment:Tp,envmap_fragment:Ep,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Rp,envmap_pars_vertex:Cp,envmap_physical_pars_fragment:Bp,envmap_vertex:Pp,fog_vertex:Lp,fog_pars_vertex:Ip,fog_fragment:Dp,fog_pars_fragment:Np,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Op,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:zp,lights_pars_begin:kp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Hp,lights_phong_pars_fragment:Wp,lights_physical_fragment:Xp,lights_physical_pars_fragment:qp,lights_fragment_begin:Yp,lights_fragment_maps:$p,lights_fragment_end:Kp,lightprobes_pars_fragment:Zp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:t0,map_fragment:e0,map_pars_fragment:i0,map_particle_fragment:n0,map_particle_pars_fragment:s0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:r0,morphinstance_vertex:o0,morphcolor_vertex:l0,morphnormal_vertex:c0,morphtarget_pars_vertex:h0,morphtarget_vertex:u0,normal_fragment_begin:d0,normal_fragment_maps:f0,normal_pars_fragment:p0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:v0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:_0,iridescence_pars_fragment:M0,opaque_fragment:S0,packing:b0,premultiplied_alpha_fragment:w0,project_vertex:T0,dithering_fragment:E0,dithering_pars_fragment:A0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:L0,shadowmap_vertex:I0,shadowmask_pars_fragment:D0,skinbase_vertex:N0,skinning_pars_vertex:U0,skinning_vertex:O0,skinnormal_vertex:F0,specularmap_fragment:z0,specularmap_pars_fragment:k0,tonemapping_fragment:B0,tonemapping_pars_fragment:V0,transmission_fragment:G0,transmission_pars_fragment:H0,uv_pars_fragment:W0,uv_pars_vertex:X0,uv_vertex:q0,worldpos_vertex:Y0,background_vert:$0,background_frag:K0,backgroundCube_vert:Z0,backgroundCube_frag:J0,cube_vert:Q0,cube_frag:j0,depth_vert:tm,depth_frag:em,distance_vert:im,distance_frag:nm,equirect_vert:sm,equirect_frag:am,linedashed_vert:rm,linedashed_frag:om,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:dm,meshmatcap_frag:fm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:xm,meshphysical_vert:vm,meshphysical_frag:ym,meshtoon_vert:_m,meshtoon_frag:Mm,points_vert:Sm,points_frag:bm,shadow_vert:wm,shadow_frag:Tm,sprite_vert:Em,sprite_frag:Am},Tt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Ci={basic:{uniforms:oi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:oi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:oi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:oi([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:oi([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:oi([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:oi([Tt.points,Tt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:oi([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:oi([Tt.common,Tt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:oi([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:oi([Tt.sprite,Tt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:oi([Tt.common,Tt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:oi([Tt.lights,Tt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ci.physical={uniforms:oi([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const La={r:0,b:0,g:0},Rm=new de,pu=new Kt;pu.set(-1,0,0,0,1,0,0,0,1);function Cm(a,t,e,i,n,s){const r=new Lt(0);let o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){const _=y.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(y){let M=!1;const _=f(y);_===null?g(r,o):_&&_.isColor&&(g(_,1),M=!0);const w=a.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(a.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function x(y,M){const _=f(M);_&&_.isCubeTexture?(c===void 0&&(c=new $t(new De(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:cs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pu),c.material.toneMapped=ue.getTransfer(_.colorSpace)!==ye,(h!==_||u!==_.version||d!==a.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=a.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $t(new ci(2,2),new Oi({name:"BackgroundMaterial",uniforms:cs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(_.colorSpace)!==ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==a.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=a.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,M){y.getRGB(La,lu(a)),e.buffers.color.setClear(La.r,La.g,La.b,M,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,M=1){r.set(y),o=M,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(r,o)},render:p,addToRenderList:x,dispose:m}}function Pm(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,r=!1;function o(L,F,D,I,k){let X=!1;const z=u(L,I,D,F);s!==z&&(s=z,c(s.object)),X=f(L,I,D,k),X&&p(L,I,D,k),k!==null&&t.update(k,a.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,_(L,F,D,I),k!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return a.createVertexArray()}function c(L){return a.bindVertexArray(L)}function h(L){return a.deleteVertexArray(L)}function u(L,F,D,I){const k=I.wireframe===!0;let X=i[F.id];X===void 0&&(X={},i[F.id]=X);const z=L.isInstancedMesh===!0?L.id:0;let st=X[z];st===void 0&&(st={},X[z]=st);let W=st[D.id];W===void 0&&(W={},st[D.id]=W);let j=W[k];return j===void 0&&(j=d(l()),W[k]=j),j}function d(L){const F=[],D=[],I=[];for(let k=0;k<e;k++)F[k]=0,D[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,F,D,I){const k=s.attributes,X=F.attributes;let z=0;const st=D.getAttributes();for(const W in st)if(st[W].location>=0){const nt=k[W];let Rt=X[W];if(Rt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Rt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Rt=L.instanceColor)),nt===void 0||nt.attribute!==Rt||Rt&&nt.data!==Rt.data)return!0;z++}return s.attributesNum!==z||s.index!==I}function p(L,F,D,I){const k={},X=F.attributes;let z=0;const st=D.getAttributes();for(const W in st)if(st[W].location>=0){let nt=X[W];nt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor));const Rt={};Rt.attribute=nt,nt&&nt.data&&(Rt.data=nt.data),k[W]=Rt,z++}s.attributes=k,s.attributesNum=z,s.index=I}function x(){const L=s.newAttributes;for(let F=0,D=L.length;F<D;F++)L[F]=0}function g(L){m(L,0)}function m(L,F){const D=s.newAttributes,I=s.enabledAttributes,k=s.attributeDivisors;D[L]=1,I[L]===0&&(a.enableVertexAttribArray(L),I[L]=1),k[L]!==F&&(a.vertexAttribDivisor(L,F),k[L]=F)}function y(){const L=s.newAttributes,F=s.enabledAttributes;for(let D=0,I=F.length;D<I;D++)F[D]!==L[D]&&(a.disableVertexAttribArray(D),F[D]=0)}function M(L,F,D,I,k,X,z){z===!0?a.vertexAttribIPointer(L,F,D,k,X):a.vertexAttribPointer(L,F,D,I,k,X)}function _(L,F,D,I){x();const k=I.attributes,X=D.getAttributes(),z=F.defaultAttributeValues;for(const st in X){const W=X[st];if(W.location>=0){let j=k[st];if(j===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){const nt=j.normalized,Rt=j.itemSize,Gt=t.get(j);if(Gt===void 0)continue;const Y=Gt.buffer,Mt=Gt.type,Ct=Gt.bytesPerElement,kt=Mt===a.INT||Mt===a.UNSIGNED_INT||j.gpuType===jo;if(j.isInterleavedBufferAttribute){const bt=j.data,Bt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Te=j.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Wt=0;Wt<W.locationSize;Wt++)m(W.location+Wt,bt.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Wt=0;Wt<W.locationSize;Wt++)g(W.location+Wt);a.bindBuffer(a.ARRAY_BUFFER,Y);for(let Wt=0;Wt<W.locationSize;Wt++)M(W.location+Wt,Rt/W.locationSize,Mt,nt,Bt*Ct,(Te+Rt/W.locationSize*Wt)*Ct,kt)}else{if(j.isInstancedBufferAttribute){for(let bt=0;bt<W.locationSize;bt++)m(W.location+bt,j.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let bt=0;bt<W.locationSize;bt++)g(W.location+bt);a.bindBuffer(a.ARRAY_BUFFER,Y);for(let bt=0;bt<W.locationSize;bt++)M(W.location+bt,Rt/W.locationSize,Mt,nt,Rt*Ct,Rt/W.locationSize*bt*Ct,kt)}}else if(z!==void 0){const nt=z[st];if(nt!==void 0)switch(nt.length){case 2:a.vertexAttrib2fv(W.location,nt);break;case 3:a.vertexAttrib3fv(W.location,nt);break;case 4:a.vertexAttrib4fv(W.location,nt);break;default:a.vertexAttrib1fv(W.location,nt)}}}}y()}function w(){P();for(const L in i){const F=i[L];for(const D in F){const I=F[D];for(const k in I){const X=I[k];for(const z in X)h(X[z].object),delete X[z];delete I[k]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;const F=i[L.id];for(const D in F){const I=F[D];for(const k in I){const X=I[k];for(const z in X)h(X[z].object),delete X[z];delete I[k]}}delete i[L.id]}function v(L){for(const F in i){const D=i[F];for(const I in D){const k=D[I];if(k[L.id]===void 0)continue;const X=k[L.id];for(const z in X)h(X[z].object),delete X[z];delete k[L.id]}}}function S(L){for(const F in i){const D=i[F],I=L.isInstancedMesh===!0?L.id:0,k=D[I];if(k!==void 0){for(const X in k){const z=k[X];for(const st in z)h(z[st].object),delete z[st];delete k[X]}delete D[I],Object.keys(D).length===0&&delete i[F]}}}function P(){R(),r=!0,s!==n&&(s=n,c(s.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Lm(a,t,e){let i;function n(l){i=l}function s(l,c){a.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,h){h!==0&&(a.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Im(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(v){return!(v!==Li&&i.convert(v)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==di&&v!==Ti&&!S&&i.convert(v)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),p=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_TEXTURE_SIZE),g=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),m=a.getParameter(a.MAX_VERTEX_ATTRIBS),y=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),_=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),w=a.getParameter(a.MAX_SAMPLES),E=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:E}}function Dm(a){const t=this;let e=null,i=0,n=!1,s=!1;const r=new sn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=a.get(u);if(!n||p===null||p.length===0||s&&!g)s?h(null):c();else{const y=s?0:i,M=y*4;let _=m.clippingState||null;l.value=_,_=h(p,d,M,f);for(let w=0;w!==M;++w)_[w]=e[w];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=f;M!==x;++M,_+=4)r.copy(u[M]).applyMatrix4(y,o),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}class yl extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Zh(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new De(5,5,5),s=new Oi({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:es});s.uniforms.tEquirect.value=e;const r=new $t(n,s),o=e.minFilter;return e.minFilter===on&&(e.minFilter=ni),new qo(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}}const Rc=256,Nm=3,Um=20,mu=256,gu=16,Om=3,Fm=new A,zm=new Lt;class nr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qo(1,10,null),this._boxMesh=new $t(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){const{size:r=256,position:o=Fm}=s,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(zm));const g=new qo(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rc,kh(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===Bs?this._setSize(t.image.length===0?Rc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Cc(t,!1,!1),i=Math.log2(t)-Nm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ss||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=km(),this._integrationMaterial=Bm());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/gu);for(let r=0;r<=i;r++){const o=nr.lodToRoughness(r,i);if(r>i-Om)s.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(mu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vm());const i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(s,0,i)}}function Cc(a,t,e){return new yl(a,{minFilter:on,generateMipmaps:t,type:Ui,colorSpace:$a,depthBuffer:e})}function Js(a,t,e){return new Oi({name:a,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:li,blending:es,depthTest:!1,depthWrite:!1})}function km(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mu}u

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
	`)}function Bm(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gu}},`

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
	`)}function Vm(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Um}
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
	`)}function Pc(){return Js("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lc(){return Js("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gm(a){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?r(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===xr||f===vr)if(t.has(d)){const p=t.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const x=new yl(p.height);return x.fromEquirectangularTexture(a,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===xr||f===vr,x=f===ss||f===Bs;if(p||x){let g=e.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new nr(a)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new nr(a)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===xr?d.mapping=ss:f===vr&&(d.mapping=Bs),d}function l(d){let f=0;const p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Hm(a){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=a.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Wa("WebGLRenderer: "+i+" extension not supported."),n}}}function Wm(a,t,e,i){const n={},s=new WeakMap,r=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],r.unregister(p);const x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const g in x)t.update(x[g],a.ARRAY_BUFFER)}function u(p){const x=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const y=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?Wh:Hh,_=new M(Math.ceil(y/3)*6,1),w=_.array;if(x!==null){const v=x.array;m=x.version;for(let S=0,P=0;S<y;S+=3){const R=v[S+0],L=v[S+1],F=v[S+2];w[P++]=R,w[P++]=L,w[P++]=L,w[P++]=F,w[P++]=F,w[P++]=R}}else{m=g.version;for(let v=0,S=0;v<y;v+=3){const P=v+0,R=v+1,L=v+2;w[S++]=P,w[S++]=R,w[S++]=R,w[S++]=L,w[S++]=L,w[S++]=P}}_.version=m;const E=s.get(p);E&&t.remove(E),s.set(p,_)}function d(p){const x=s.get(p);if(x){const g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return s.get(p)}function f(){for(const p in n){const x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Xm(a,t,e){let i;function n(u){i=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,d){a.drawElements(i,d,s,u*r),e.update(d,i,1)}function c(u,d,f){f!==0&&(a.drawElementsInstanced(i,d,s,u*r,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qm(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:pe("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Ym(a,t,e){const i=new WeakMap,n=new Re;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let R=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var f=R;d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;p===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let w=o.attributes.position.count*_,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const v=new Float32Array(w*E*4*u),S=new Bh(v,w,E,u);S.type=Ti,S.needsUpdate=!0;const P=_*4;for(let L=0;L<u;L++){const F=m[L],D=y[L],I=M[L],k=w*E*4*L;for(let X=0;X<F.count;X++){const z=X*P;p===!0&&(n.fromBufferAttribute(F,X),v[k+z+0]=n.x,v[k+z+1]=n.y,v[k+z+2]=n.z,v[k+z+3]=0),x===!0&&(n.fromBufferAttribute(D,X),v[k+z+4]=n.x,v[k+z+5]=n.y,v[k+z+6]=n.z,v[k+z+7]=0),g===!0&&(n.fromBufferAttribute(I,X),v[k+z+8]=n.x,v[k+z+9]=n.y,v[k+z+10]=n.z,v[k+z+11]=I.itemSize===4?n.w:1)}}d={count:u,texture:S,size:new ct(w,E)},i.set(o,d),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(a,"morphTargetBaseInfluence",x),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function $m(a,t,e,i,n){let s=new WeakMap;function r(c){const h=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,a.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,a.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Km={[Mh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[Qo]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Eh]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function Zm(a,t,e,i,n,s){const r=new Di(t,e,{type:a,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Le;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));const u=new zf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $t(h,u),f=new du(-1,1,1,-1,0,1);let p=null,x=null,g=!1,m,y=null,M=[],_=!1;this.setSize=function(w,E){r.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let v=0;v<M.length;v++){const S=M[v];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){M=w,_=M.length>0&&M[0].isRenderPass===!0;const E=r.width,v=r.height;M.length>0&&o===null&&(o=new Di(E,v,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),l=new Di(E,v,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));const S=n===!0&&M.some(P=>P.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&c===null&&(c=new os(E,v),s===!0&&(c.format=ln,c.type=rs)),r.dispose(),r.depthTexture=S?c:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let P=0;P<M.length;P++){const R=M[P];R.setSize&&R.setSize(E,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,E){if(g||w.toneMapping===Xi&&M.length===0)return!1;if(y=E,E!==null){const v=E.width,S=E.height;(r.width!==v||r.height!==S)&&this.setSize(v,S)}return _===!1&&w.setRenderTarget(r),m=w.toneMapping,w.toneMapping=Xi,!0},this.hasRenderPass=function(){return _},this.end=function(w,E){w.toneMapping=m,g=!0;let v=r,S=o;for(let P=0;P<M.length;P++){const R=M[P];R.enabled!==!1&&(R.render(w,S,v,E),R.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},ue.getTransfer(p)===ye&&(u.defines.SRGB_TRANSFER="");const P=Km[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(y),w.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const xu=new si,vu=new os(1,1),yu=new Jh(1),_u=new Bh,Mu=new Nd,Su=new Zh,Ic=[],Dc=[],Nc=new Float32Array(16),Uc=new Float32Array(9),Oc=new Float32Array(4);function hs(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=Ic[n];if(s===void 0&&(s=new Float32Array(n),Ic[n]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function Ve(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function Ge(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function dr(a,t){let e=Dc[t];e===void 0&&(e=new Int32Array(t),Dc[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function Jm(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function Qm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;a.uniform2fv(this.addr,t),Ge(e,t)}}function jm(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;a.uniform3fv(this.addr,t),Ge(e,t)}}function tg(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;a.uniform4fv(this.addr,t),Ge(e,t)}}function eg(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Oc.set(i),a.uniformMatrix2fv(this.addr,!1,Oc),Ge(e,i)}}function ig(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Uc.set(i),a.uniformMatrix3fv(this.addr,!1,Uc),Ge(e,i)}}function ng(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Nc.set(i),a.uniformMatrix4fv(this.addr,!1,Nc),Ge(e,i)}}function sg(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function ag(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;a.uniform2iv(this.addr,t),Ge(e,t)}}function rg(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;a.uniform3iv(this.addr,t),Ge(e,t)}}function og(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;a.uniform4iv(this.addr,t),Ge(e,t)}}function lg(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function cg(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;a.uniform2uiv(this.addr,t),Ge(e,t)}}function hg(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;a.uniform3uiv(this.addr,t),Ge(e,t)}}function ug(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;a.uniform4uiv(this.addr,t),Ge(e,t)}}function fr(a){return a.version===0&&(a.compareFunction=Oh,a.needsUpdate=!0),a}function dg(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?s=fr(vu):s=xu,e.setTexture2D(t||s,n)}function fg(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Mu,n)}function pg(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_CUBE_SHADOW?s=fr(yu):s=Su,e.setTextureCube(t||s,n)}function mg(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||_u,n)}function gg(a){switch(a){case 5126:return Jm;case 35664:return Qm;case 35665:return jm;case 35666:return tg;case 35674:return eg;case 35675:return ig;case 35676:return ng;case 5124:case 35670:return sg;case 35667:case 35671:return ag;case 35668:case 35672:return rg;case 35669:case 35673:return og;case 5125:return lg;case 36294:return cg;case 36295:return hg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function xg(a,t){a.uniform1fv(this.addr,t)}function vg(a,t){const e=hs(t,this.size,2);a.uniform2fv(this.addr,e)}function yg(a,t){const e=hs(t,this.size,3);a.uniform3fv(this.addr,e)}function _g(a,t){const e=hs(t,this.size,4);a.uniform4fv(this.addr,e)}function Mg(a,t){const e=hs(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Sg(a,t){const e=hs(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function bg(a,t){const e=hs(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function wg(a,t){a.uniform1iv(this.addr,t)}function Tg(a,t){a.uniform2iv(this.addr,t)}function Eg(a,t){a.uniform3iv(this.addr,t)}function Ag(a,t){a.uniform4iv(this.addr,t)}function Rg(a,t){a.uniform1uiv(this.addr,t)}function Cg(a,t){a.uniform2uiv(this.addr,t)}function Pg(a,t){a.uniform3uiv(this.addr,t)}function Lg(a,t){a.uniform4uiv(this.addr,t)}function Ig(a,t,e){const i=this.cache,n=t.length,s=dr(e,n);Ve(i,s)||(a.uniform1iv(this.addr,s),Ge(i,s));let r;this.type===a.SAMPLER_2D_SHADOW?r=fr(vu):r=xu;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||r,s[o])}function Dg(a,t,e){const i=this.cache,n=t.length,s=dr(e,n);Ve(i,s)||(a.uniform1iv(this.addr,s),Ge(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Mu,s[r])}function Ng(a,t,e){const i=this.cache,n=t.length,s=dr(e,n);Ve(i,s)||(a.uniform1iv(this.addr,s),Ge(i,s));let r;this.type===a.SAMPLER_CUBE_SHADOW?r=fr(yu):r=Su;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||r,s[o])}function Ug(a,t,e){const i=this.cache,n=t.length,s=dr(e,n);Ve(i,s)||(a.uniform1iv(this.addr,s),Ge(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||_u,s[r])}function Og(a){switch(a){case 5126:return xg;case 35664:return vg;case 35665:return yg;case 35666:return _g;case 35674:return Mg;case 35675:return Sg;case 35676:return bg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return Ag;case 5125:return Rg;case 36294:return Cg;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Ug}}class Fg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gg(e.type)}}class zg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Og(e.type)}}class kg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const Yr=/(\w+)(\])?(\[|\.)?/g;function Fc(a,t){a.seq.push(t),a.map[t.id]=t}function Bg(a,t,e){const i=a.name,n=i.length;for(Yr.lastIndex=0;;){const s=Yr.exec(i),r=Yr.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){Fc(e,c===void 0?new Fg(o,a,t):new zg(o,a,t));break}else{let u=e.map[o];u===void 0&&(u=new kg(o),Fc(e,u)),e=u}}}class Xa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);Bg(o,l,this)}const n=[],s=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):s.push(r);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function zc(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const Vg=37297;let Gg=0;function Hg(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const kc=new Kt;function Wg(a){ue._getMatrix(kc,ue.workingColorSpace,a);const t=`mat3( ${kc.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(a)){case Ka:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Bc(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hg(a.getShaderSource(t),o)}else return s}function Xg(a,t){const e=Wg(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qg={[Mh]:"Linear",[Sh]:"Reinhard",[bh]:"Cineon",[Qo]:"ACESFilmic",[Th]:"AgX",[Eh]:"Neutral",[wh]:"Custom"};function Yg(a,t){const e=qg[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ia=new A;function $g(){ue.getLuminanceCoefficients(Ia);const a=Ia.x.toFixed(4),t=Ia.y.toFixed(4),e=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function Zg(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jg(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Ls(a){return a!==""}function Vc(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gc(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(a){return a.replace(Qg,jg)}function jg(a,t){const e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yo(e)}const tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hc(a){return a.replace(tx,ex)}function ex(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Wc(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const ix={[Is]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function nx(a){return ix[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sx={[Bs]:"ENVMAP_MODE_REFRACTION"};function ax(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":sx[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const rx={[_h]:"ENVMAP_BLENDING_MULTIPLY",[ju]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};function ox(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":rx[a.combine]||"ENVMAP_BLENDING_NONE"}function lx(a,t,e,i){const n=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=nx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ax(e),u=ox(e),d=Kg(e),f=Zg(s),p=n.createProgram();let x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ls).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ls).join(`
`),g.length>0&&(g+=`
`)):(x=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),g=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?ee.tonemapping_pars_fragment:"",e.toneMapping!==Xi?Yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),$g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),r=Yo(r),r=Vc(r,e),r=Gc(r,e),o=Yo(o),o=Vc(o,e),o=Gc(o,e),r=Hc(r),o=Hc(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=m+x+r,M=m+g+o,_=zc(n,n.VERTEX_SHADER,y),w=zc(n,n.FRAGMENT_SHADER,M);n.attachShader(p,_),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function E(R){if(a.debug.checkShaderErrors){const L=n.getProgramInfoLog(p)||"",F=n.getShaderInfoLog(_)||"",D=n.getShaderInfoLog(w)||"",I=L.trim(),k=F.trim(),X=D.trim();let z=!0,st=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(z=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,p,_,w);else{const W=Bc(n,_,"vertex"),j=Bc(n,w,"fragment");pe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+W+`
`+j)}else I!==""?Xt("WebGLProgram: Program Info Log:",I):(k===""||X==="")&&(st=!1);st&&(R.diagnostics={runnable:z,programLog:I,vertexShader:{log:k,prefix:x},fragmentShader:{log:X,prefix:g}})}n.deleteShader(_),n.deleteShader(w),v=new Xa(n,p),S=Jg(n,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(p,Vg)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}let cx=0;class hx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ux(t),e.set(t,i)),i}}class ux{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}}function dx(a){return a===En||a===qa||a===Ya}function fx(a,t,e,i,n,s){const r=new Vh,o=new hx,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,P,R,L,F){const D=R.fog,I=L.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||k,X),st=d[v.type];let W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&Xt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));const j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,nt=j!==void 0?j.length:0;let Rt=0;I.morphAttributes.position!==void 0&&(Rt=1),I.morphAttributes.normal!==void 0&&(Rt=2),I.morphAttributes.color!==void 0&&(Rt=3);let Gt,Y,Mt,Ct;if(st){const wt=Ci[st];Gt=wt.vertexShader,Y=wt.fragmentShader}else{Gt=v.vertexShader,Y=v.fragmentShader;const wt=o.getVertexShaderStage(v),ve=o.getFragmentShaderStage(v);o.update(v,wt,ve),Mt=wt.id,Ct=ve.id}const kt=a.getRenderTarget(),bt=a.state.buffers.depth.getReversed(),Bt=L.isInstancedMesh===!0,Te=L.isBatchedMesh===!0,Wt=!!v.map,ie=!!v.matcap,ae=!!z,it=ae&&z.isPMREMTexture===!0,ft=!!v.aoMap,ht=!!v.lightMap,At=!!v.bumpMap&&v.wireframe===!1,_t=!!v.normalMap,Jt=!!v.displacementMap,Ut=!!v.emissiveMap,re=!!v.metalnessMap,oe=!!v.roughnessMap,me=v.anisotropy>0,O=v.clearcoat>0,Ne=v.diffuseRoughness>0,ne=v.dispersion>0,Me=v.retroreflectivity>0,xt=v.iridescence>0,Pe=v.sheen>0,Vt=v.transmission>0,Yt=me&&!!v.anisotropyMap,C=O&&!!v.clearcoatMap,b=O&&!!v.clearcoatNormalMap,V=O&&!!v.clearcoatRoughnessMap,at=Ne&&!!v.diffuseRoughnessMap,tt=xt&&!!v.iridescenceMap,ut=xt&&!!v.iridescenceThicknessMap,vt=Pe&&!!v.sheenColorMap,$=Pe&&!!v.sheenRoughnessMap,K=!!v.specularMap,pt=!!v.specularColorMap,N=!!v.specularIntensityMap,J=Vt&&!!v.transmissionMap,q=Vt&&!!v.thicknessMap,mt=!!v.gradientMap,lt=!!v.alphaMap,dt=v.alphaTest>0,Ot=!!v.alphaHash,te=!!v.extensions;let rt=Xi;v.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(rt=a.toneMapping);const zt=it?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,jt={shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:Gt,fragmentShader:Y,defines:v.defines,customVertexShaderID:Mt,customFragmentShaderID:Ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Te,batchingColor:Te&&L._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&L.instanceColor!==null,instancingMorph:Bt&&L.morphTexture!==null,outputColorSpace:kt===null?a.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Wt,matcap:ie,envMap:ae,envMapMode:ae&&z.mapping,envMapPMREM:it,envMapMaxLod:it?zt.length-1:null,envMapSize:it?zt[0].width:null,aoMap:ft,lightMap:ht,bumpMap:At,normalMap:_t,displacementMap:Jt,emissiveMap:Ut,normalMapObjectSpace:_t&&v.normalMapType===nd,normalMapTangentSpace:_t&&v.normalMapType===Vo,packedNormalMap:_t&&v.normalMapType===Vo&&dx(v.normalMap.format),metalnessMap:re,roughnessMap:oe,anisotropy:me,anisotropyMap:Yt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:Ne,diffuseRoughnessMap:at,dispersion:ne,retroreflection:Me,iridescence:xt,iridescenceMap:tt,iridescenceThicknessMap:ut,sheen:Pe,sheenColorMap:vt,sheenRoughnessMap:$,specularMap:K,specularColorMap:pt,specularIntensityMap:N,transmission:Vt,transmissionMap:J,thicknessMap:q,gradientMap:mt,opaque:v.transparent===!1&&v.blending===is&&v.alphaToCoverage===!1,alphaMap:lt,alphaTest:dt,alphaHash:Ot,combine:v.combine,mapUv:Wt&&f(v.map.channel),aoMapUv:ft&&f(v.aoMap.channel),lightMapUv:ht&&f(v.lightMap.channel),bumpMapUv:At&&f(v.bumpMap.channel),normalMapUv:_t&&f(v.normalMap.channel),displacementMapUv:Jt&&f(v.displacementMap.channel),emissiveMapUv:Ut&&f(v.emissiveMap.channel),metalnessMapUv:re&&f(v.metalnessMap.channel),roughnessMapUv:oe&&f(v.roughnessMap.channel),anisotropyMapUv:Yt&&f(v.anisotropyMap.channel),clearcoatMapUv:C&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(v.sheenRoughnessMap.channel),specularMapUv:K&&f(v.specularMap.channel),specularColorMapUv:pt&&f(v.specularColorMap.channel),specularIntensityMapUv:N&&f(v.specularIntensityMap.channel),transmissionMapUv:J&&f(v.transmissionMap.channel),thicknessMapUv:q&&f(v.thicknessMap.channel),alphaMapUv:lt&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(_t||me),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Wt||lt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&_t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(wt=>wt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:a.shadowMap.enabled&&P.length>0,shadowMapType:a.shadowMap.type,toneMapping:rt,decodeVideoTexture:Wt&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===ye,decodeVideoTextureEmissive:Ut&&v.emissiveMap.isVideoTexture===!0&&ue.getTransfer(v.emissiveMap.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ii,flipSided:v.side===li,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function x(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v),S.push(a.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function y(v){const S=d[v.type];let P;if(S){const R=Ci[S];P=Uf.clone(R.uniforms)}else P=v.uniforms;return P}function M(v,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new lx(a,S,v,n),c.push(P),h.set(S,P)),P}function _(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:E}}function px(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function mx(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.materialVariant!==t.materialVariant?a.materialVariant-t.materialVariant:a.z!==t.z?a.z-t.z:a.id-t.id}function Xc(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function qc(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let y=a[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},a[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=r(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}function l(d,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);const M=o(d,f,p,x,g,m);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function c(d,f,p,x,g,m){const y=o(d,f,p,x,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||mx),i.length>1&&i.sort(f||Xc),n.length>1&&n.sort(f||Xc)}function u(){for(let d=t,f=a.length;d<f;d++){const p=a[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function gx(){let a=new WeakMap;function t(i,n){const s=a.get(i);let r;return s===void 0?(r=new qc,a.set(i,[r])):n>=s.length?(r=new qc,s.push(r)):r=s[n],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function xx(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new Lt};break;case"SpotLight":e={position:new A,direction:new A,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new A,halfWidth:new A,halfHeight:new A};break}return a[t.id]=e,e}}}function vx(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let yx=0;function _x(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Mx(a){const t=new xx,e=vx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);const n=new A,s=new de,r=new de;function o(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,M=0,_=0,w=0,E=0,v=0,S=0,P=0,R=0;c.sort(_x);for(let F=0,D=c.length;F<D;F++){const I=c[F],k=I.color,X=I.intensity,z=I.distance;let st=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===En?st=I.shadow.map.texture:st=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*X,u+=k.g*X,d+=k.b*X;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],X);R++}else if(I.isSunLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,nt=e.get(I);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[p]=nt,i.sunShadowMap[p]=st;const Rt=j.getViewportCount();for(let Gt=0;Gt<Rt;Gt++)i.sunShadowMatrix[x+Gt]=j.getMatrix(Gt),i.sunShadowCascade[x+Gt]=j._cascadeData[Gt];x+=Rt,p++}i.sun[f]=W,f++}else if(I.isDirectionalLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,nt=e.get(I);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,i.directionalShadow[g]=nt,i.directionalShadowMap[g]=st,i.directionalShadowMatrix[g]=I.shadow.matrix,w++}i.directional[g]=W,g++}else if(I.isSpotLight){const W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(k).multiplyScalar(X),W.distance=z,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[y]=W;const j=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,j.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[y]=j.matrix,I.castShadow){const nt=e.get(I);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,i.spotShadow[y]=nt,i.spotShadowMap[y]=st,v++}y++}else if(I.isRectAreaLight){const W=t.get(I);W.color.copy(k).multiplyScalar(X),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=W,M++}else if(I.isPointLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const j=I.shadow,nt=e.get(I);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,nt.shadowCameraNear=j.camera.near,nt.shadowCameraFar=j.camera.far,i.pointShadow[m]=nt,i.pointShadowMap[m]=st,i.pointShadowMatrix[m]=I.shadow.matrix,E++}i.point[m]=W,m++}else if(I.isHemisphereLight){const W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(X),W.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[_]=W,_++}}M>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const L=i.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==M||L.hemiLength!==_||L.numSunShadows!==p||L.numDirectionalShadows!==w||L.numPointShadows!==E||L.numSpotShadows!==v||L.numSpotMaps!==S||L.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=y,i.rectArea.length=M,i.point.length=m,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=y,L.rectAreaLength=M,L.hemiLength=_,L.numSunShadows=p,L.numDirectionalShadows=w,L.numPointShadows=E,L.numSpotShadows=v,L.numSpotMaps=S,L.numLightProbes=R,i.version=yx++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0;const m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){const _=c[y];if(_.isSunLight){const w=i.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),u++}else if(_.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),d++}else if(_.isSpotLight){const w=i.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const w=i.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),r.identity(),s.copy(_.matrixWorld),s.premultiply(m),r.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),x++}else if(_.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Yc(a){const t=new Mx(a),e=[],i=[],n=[];function s(u){h.camera=u,e.length=0,i.length=0,n.length=0}function r(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Sx(a){let t=new WeakMap;function e(n,s=0){const r=t.get(n);let o;return r===void 0?(o=new Yc(a),t.set(n,[o])):s>=r.length?(o=new Yc(a),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`,Tx=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],Ex=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],$c=new de,Ss=new A,$r=new A;function Ax(a,t,e){let i=new Xs;const n=new ct,s=new ct,r=new Re,o=new kf,l=new Bf,c={},h=e.maxTextureSize,u={[Tn]:li,[li]:Tn,[ii]:ii},d=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:bx,fragmentShader:wx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Le;p.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new $t(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let m=this.type;this.render=function(E,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===eo&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);const P=a.getRenderTarget(),R=a.getActiveCubeFace(),L=a.getActiveMipmapLevel(),F=a.state;F.setBlending(es),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=m!==this.type;D&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=E.length;I<k;I++){const X=E[I],z=X.shadow;if(z===void 0){Xt("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);const st=z.getFrameExtents();n.multiply(st),s.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/st.x),n.x=s.x*st.x,z.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/st.y),n.y=s.y*st.y,z.mapSize.y=s.y));const W=a.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Cs){if(X.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Di(n.x,n.y,{format:En,type:Ui,minFilter:ni,magFilter:ni,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new os(n.x,n.y,Ti),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=hn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Je,z.map.depthTexture.magFilter=Je}else X.isPointLight?(z.map=new yl(n.x),z.map.depthTexture=new Jh(n.x,Ni)):(z.map=new Di(n.x,n.y),z.map.depthTexture=new os(n.x,n.y,Ni)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=hn,this.type===Is?(z.map.depthTexture.compareFunction=W?Uh:Nh,z.map.depthTexture.minFilter=ni,z.map.depthTexture.magFilter=ni):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Je,z.map.depthTexture.magFilter=Je);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);const j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,S);const nt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Rt=0;Rt<j;Rt++){const Gt=z.getCamera(Rt);if(X.isPointLight){const Y=z.camera,Mt=z.matrix,Ct=X.distance||Y.far;Ct!==Y.far&&(Y.far=Ct,Y.updateProjectionMatrix()),Ss.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Ss),$r.copy(Y.position),$r.add(Tx[Rt]),Y.up.copy(Ex[Rt]),Y.lookAt($r),Y.updateMatrixWorld(),Mt.makeTranslation(-Ss.x,-Ss.y,-Ss.z),$c.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix($c,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)a.setRenderTarget(z.map,Rt),a.clear();else{Rt===0&&(a.setRenderTarget(z.map),a.clear());const Y=z.getViewport(Rt);r.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),F.viewport(r)}i=z.getFrustum(Rt),_(v,S,Gt,X,nt,this.type)}z.isPointLightShadow!==!0&&this.type===Cs&&y(z,S),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,a.setRenderTarget(P,R,L)};function y(E,v){const S=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Di(n.x,n.y,{format:En,type:Ui}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,a.setRenderTarget(E.mapPass),a.clear(),a.renderBufferDirect(v,null,S,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,a.setRenderTarget(E.map),a.clear(),a.renderBufferDirect(v,null,S,f,x,null)}function M(E,v,S,P){let R=null;const L=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?l:o,a.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const F=R.uuid,D=v.uuid;let I=c[F];I===void 0&&(I={},c[F]=I);let k=I[D];k===void 0&&(k=R.clone(),I[D]=k,v.addEventListener("dispose",w)),R=k}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Cs?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=a.properties.get(R);F.light=S}return R}function _(E,v,S,P,R,L){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Cs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const I=t.update(E),k=E.material;if(Array.isArray(k)){const X=I.groups;for(let z=0,st=X.length;z<st;z++){const W=X[z],j=k[W.materialIndex];if(j&&j.visible){const nt=M(E,j,P,L);E.onBeforeShadow(a,E,v,S,I,nt,W),a.renderBufferDirect(S,null,I,nt,E,W),E.onAfterShadow(a,E,v,S,I,nt,W)}}}else if(k.visible){const X=M(E,k,P,L);E.onBeforeShadow(a,E,v,S,I,X,null),a.renderBufferDirect(S,null,I,X,E,null),E.onAfterShadow(a,E,v,S,I,X,null)}}const D=E.children;for(let I=0,k=D.length;I<k;I++)_(D[I],v,S,P,R,L)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const P=c[S],R=E.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Rx(a,t){function e(){let N=!1;const J=new Re;let q=null;const mt=new Re(0,0,0,0);return{setMask:function(lt){q!==lt&&!N&&(a.colorMask(lt,lt,lt,lt),q=lt)},setLocked:function(lt){N=lt},setClear:function(lt,dt,Ot,te,rt){rt===!0&&(lt*=te,dt*=te,Ot*=te),J.set(lt,dt,Ot,te),mt.equals(J)===!1&&(a.clearColor(lt,dt,Ot,te),mt.copy(J))},reset:function(){N=!1,q=null,mt.set(-1,0,0,0)}}}function i(){let N=!1,J=!1,q=null,mt=null,lt=null;return{setReversed:function(dt){if(J!==dt){const Ot=t.get("EXT_clip_control");dt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),J=dt;const te=lt;lt=null,this.setClear(te)}},getReversed:function(){return J},setTest:function(dt){dt?bt(a.DEPTH_TEST):Bt(a.DEPTH_TEST)},setMask:function(dt){q!==dt&&!N&&(a.depthMask(dt),q=dt)},setFunc:function(dt){if(J&&(dt=fd[dt]),mt!==dt){switch(dt){case io:a.depthFunc(a.NEVER);break;case no:a.depthFunc(a.ALWAYS);break;case so:a.depthFunc(a.LESS);break;case ks:a.depthFunc(a.LEQUAL);break;case ao:a.depthFunc(a.EQUAL);break;case ro:a.depthFunc(a.GEQUAL);break;case oo:a.depthFunc(a.GREATER);break;case lo:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}mt=dt}},setLocked:function(dt){N=dt},setClear:function(dt){lt!==dt&&(lt=dt,J&&(dt=1-dt),a.clearDepth(dt))},reset:function(){N=!1,q=null,mt=null,lt=null,J=!1}}}function n(){let N=!1,J=null,q=null,mt=null,lt=null,dt=null,Ot=null,te=null,rt=null;return{setTest:function(zt){N||(zt?bt(a.STENCIL_TEST):Bt(a.STENCIL_TEST))},setMask:function(zt){J!==zt&&!N&&(a.stencilMask(zt),J=zt)},setFunc:function(zt,jt,wt){(q!==zt||mt!==jt||lt!==wt)&&(a.stencilFunc(zt,jt,wt),q=zt,mt=jt,lt=wt)},setOp:function(zt,jt,wt){(dt!==zt||Ot!==jt||te!==wt)&&(a.stencilOp(zt,jt,wt),dt=zt,Ot=jt,te=wt)},setLocked:function(zt){N=zt},setClear:function(zt){rt!==zt&&(a.clearStencil(zt),rt=zt)},reset:function(){N=!1,J=null,q=null,mt=null,lt=null,dt=null,Ot=null,te=null,rt=null}}}const s=new e,r=new i,o=new n;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,_=null,w=null,E=null,v=null,S=new Lt(0,0,0),P=0,R=!1,L=null,F=null,D=null,I=null,k=null;const X=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,st=0;const W=a.getParameter(a.VERSION);W.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=st>=1):W.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=st>=2);let j=null,nt={};const Rt=a.getParameter(a.SCISSOR_BOX),Gt=a.getParameter(a.VIEWPORT),Y=new Re().fromArray(Rt),Mt=new Re().fromArray(Gt);function Ct(N,J,q,mt){const lt=new Uint8Array(4),dt=a.createTexture();a.bindTexture(N,dt),a.texParameteri(N,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(N,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ot=0;Ot<q;Ot++)N===a.TEXTURE_3D||N===a.TEXTURE_2D_ARRAY?a.texImage3D(J,0,a.RGBA,1,1,mt,0,a.RGBA,a.UNSIGNED_BYTE,lt):a.texImage2D(J+Ot,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,lt);return dt}const kt={};kt[a.TEXTURE_2D]=Ct(a.TEXTURE_2D,a.TEXTURE_2D,1),kt[a.TEXTURE_CUBE_MAP]=Ct(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[a.TEXTURE_2D_ARRAY]=Ct(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),kt[a.TEXTURE_3D]=Ct(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),bt(a.DEPTH_TEST),r.setFunc(ks),At(!1),_t(Ul),bt(a.CULL_FACE),ft(es);function bt(N){h[N]!==!0&&(a.enable(N),h[N]=!0)}function Bt(N){h[N]!==!1&&(a.disable(N),h[N]=!1)}function Te(N,J){return d[N]!==J?(a.bindFramebuffer(N,J),d[N]=J,N===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=J),N===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=J),!0):!1}function Wt(N,J){let q=p,mt=!1;if(N){q=f.get(J),q===void 0&&(q=[],f.set(J,q));const lt=N.textures;if(q.length!==lt.length||q[0]!==a.COLOR_ATTACHMENT0){for(let dt=0,Ot=lt.length;dt<Ot;dt++)q[dt]=a.COLOR_ATTACHMENT0+dt;q.length=lt.length,mt=!0}}else q[0]!==a.BACK&&(q[0]=a.BACK,mt=!0);mt&&a.drawBuffers(q)}function ie(N){return x!==N?(a.useProgram(N),x=N,!0):!1}const ae={[Qn]:a.FUNC_ADD,[Ou]:a.FUNC_SUBTRACT,[Fu]:a.FUNC_REVERSE_SUBTRACT};ae[zu]=a.MIN,ae[ku]=a.MAX;const it={[Bu]:a.ZERO,[Vu]:a.ONE,[Gu]:a.SRC_COLOR,[vh]:a.SRC_ALPHA,[$u]:a.SRC_ALPHA_SATURATE,[qu]:a.DST_COLOR,[Wu]:a.DST_ALPHA,[Hu]:a.ONE_MINUS_SRC_COLOR,[yh]:a.ONE_MINUS_SRC_ALPHA,[Yu]:a.ONE_MINUS_DST_COLOR,[Xu]:a.ONE_MINUS_DST_ALPHA,[Ku]:a.CONSTANT_COLOR,[Zu]:a.ONE_MINUS_CONSTANT_COLOR,[Ju]:a.CONSTANT_ALPHA,[Qu]:a.ONE_MINUS_CONSTANT_ALPHA};function ft(N,J,q,mt,lt,dt,Ot,te,rt,zt){if(N===es){g===!0&&(Bt(a.BLEND),g=!1);return}if(g===!1&&(bt(a.BLEND),g=!0),N!==Uu){if(N!==m||zt!==R){if((y!==Qn||w!==Qn)&&(a.blendEquation(a.FUNC_ADD),y=Qn,w=Qn),zt)switch(N){case is:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case rn:a.blendFunc(a.ONE,a.ONE);break;case Ol:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Fl:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:pe("WebGLState: Invalid blending: ",N);break}else switch(N){case is:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case rn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Ol:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",N);break}M=null,_=null,E=null,v=null,S.set(0,0,0),P=0,m=N,R=zt}return}lt=lt||J,dt=dt||q,Ot=Ot||mt,(J!==y||lt!==w)&&(a.blendEquationSeparate(ae[J],ae[lt]),y=J,w=lt),(q!==M||mt!==_||dt!==E||Ot!==v)&&(a.blendFuncSeparate(it[q],it[mt],it[dt],it[Ot]),M=q,_=mt,E=dt,v=Ot),(te.equals(S)===!1||rt!==P)&&(a.blendColor(te.r,te.g,te.b,rt),S.copy(te),P=rt),m=N,R=!1}function ht(N,J){N.side===ii?Bt(a.CULL_FACE):bt(a.CULL_FACE);let q=N.side===li;J&&(q=!q),At(q),N.blending===is&&N.transparent===!1?ft(es):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const mt=N.stencilWrite;o.setTest(mt),mt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ut(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?bt(a.SAMPLE_ALPHA_TO_COVERAGE):Bt(a.SAMPLE_ALPHA_TO_COVERAGE)}function At(N){L!==N&&(N?a.frontFace(a.CW):a.frontFace(a.CCW),L=N)}function _t(N){N!==Du?(bt(a.CULL_FACE),N!==F&&(N===Ul?a.cullFace(a.BACK):N===Nu?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Bt(a.CULL_FACE),F=N}function Jt(N){N!==D&&(z&&a.lineWidth(N),D=N)}function Ut(N,J,q){N?(bt(a.POLYGON_OFFSET_FILL),(I!==J||k!==q)&&(I=J,k=q,r.getReversed()&&(J=-J,q=-q),a.polygonOffset(J,q))):Bt(a.POLYGON_OFFSET_FILL)}function re(N){N?bt(a.SCISSOR_TEST):Bt(a.SCISSOR_TEST)}function oe(N){N===void 0&&(N=a.TEXTURE0+X-1),j!==N&&(a.activeTexture(N),j=N)}function me(N,J,q){q===void 0&&(j===null?q=a.TEXTURE0+X-1:q=j);let mt=nt[q];mt===void 0&&(mt={type:void 0,texture:void 0},nt[q]=mt),(mt.type!==N||mt.texture!==J)&&(j!==q&&(a.activeTexture(q),j=q),a.bindTexture(N,J||kt[N]),mt.type=N,mt.texture=J)}function O(){const N=nt[j];N!==void 0&&N.type!==void 0&&(a.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ne(){try{a.compressedTexImage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function ne(){try{a.compressedTexImage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function Me(){try{a.texSubImage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function xt(){try{a.texSubImage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function Pe(){try{a.compressedTexSubImage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function Vt(){try{a.compressedTexSubImage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function Yt(){try{a.texStorage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function C(){try{a.texStorage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function b(){try{a.texImage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function V(){try{a.texImage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function at(N){return u[N]!==void 0?u[N]:a.getParameter(N)}function tt(N,J){u[N]!==J&&(a.pixelStorei(N,J),u[N]=J)}function ut(N){Y.equals(N)===!1&&(a.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function vt(N){Mt.equals(N)===!1&&(a.viewport(N.x,N.y,N.z,N.w),Mt.copy(N))}function $(N,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let mt=q.get(N);mt===void 0&&(mt=a.getUniformBlockIndex(J,N.name),a.uniformBlockBinding(J,mt,mt),q.set(N,mt))}function K(N,J,q){const lt=c.get(J).get(N);l[lt]!==q&&(a.bindBufferBase(a.UNIFORM_BUFFER,lt,q),l[lt]=q)}function pt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,nt={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,_=null,w=null,E=null,v=null,S=new Lt(0,0,0),P=0,R=!1,L=null,F=null,D=null,I=null,k=null,Y.set(0,0,a.canvas.width,a.canvas.height),Mt.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:bt,disable:Bt,bindFramebuffer:Te,drawBuffers:Wt,useProgram:ie,setBlending:ft,setMaterial:ht,setFlipSided:At,setCullFace:_t,setLineWidth:Jt,setPolygonOffset:Ut,setScissorTest:re,activeTexture:oe,bindTexture:me,unbindTexture:O,compressedTexImage2D:Ne,compressedTexImage3D:ne,texImage2D:b,texImage3D:V,pixelStorei:tt,getParameter:at,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:Yt,texStorage3D:C,texSubImage2D:Me,texSubImage3D:xt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Vt,scissor:ut,viewport:vt,reset:pt}}function Cx(a,t,e,i,n,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return g?new OffscreenCanvas(C,b):Za("canvas")}function y(C,b,V){let at=1;const tt=Yt(C);if((tt.width>V||tt.height>V)&&(at=V/Math.max(tt.width,tt.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ut=Math.floor(at*tt.width),vt=Math.floor(at*tt.height);d===void 0&&(d=m(ut,vt));const $=b?m(ut,vt):d;return $.width=ut,$.height=vt,$.getContext("2d").drawImage(C,0,0,ut,vt),Xt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ut+"x"+vt+")."),$}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function M(C){return C.generateMipmaps}function _(C){a.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?a.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function E(C,b,V,at,tt,ut=!1){if(C!==null){if(a[C]!==void 0)return a[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let vt;at&&(vt=t.get("EXT_texture_norm16"),vt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===a.RED&&(V===a.FLOAT&&($=a.R32F),V===a.HALF_FLOAT&&($=a.R16F),V===a.UNSIGNED_BYTE&&($=a.R8),V===a.UNSIGNED_SHORT&&vt&&($=vt.R16_EXT),V===a.SHORT&&vt&&($=vt.R16_SNORM_EXT)),b===a.RED_INTEGER&&(V===a.UNSIGNED_BYTE&&($=a.R8UI),V===a.UNSIGNED_SHORT&&($=a.R16UI),V===a.UNSIGNED_INT&&($=a.R32UI),V===a.BYTE&&($=a.R8I),V===a.SHORT&&($=a.R16I),V===a.INT&&($=a.R32I)),b===a.RG&&(V===a.FLOAT&&($=a.RG32F),V===a.HALF_FLOAT&&($=a.RG16F),V===a.UNSIGNED_BYTE&&($=a.RG8),V===a.UNSIGNED_SHORT&&vt&&($=vt.RG16_EXT),V===a.SHORT&&vt&&($=vt.RG16_SNORM_EXT)),b===a.RG_INTEGER&&(V===a.UNSIGNED_BYTE&&($=a.RG8UI),V===a.UNSIGNED_SHORT&&($=a.RG16UI),V===a.UNSIGNED_INT&&($=a.RG32UI),V===a.BYTE&&($=a.RG8I),V===a.SHORT&&($=a.RG16I),V===a.INT&&($=a.RG32I)),b===a.RGB_INTEGER&&(V===a.UNSIGNED_BYTE&&($=a.RGB8UI),V===a.UNSIGNED_SHORT&&($=a.RGB16UI),V===a.UNSIGNED_INT&&($=a.RGB32UI),V===a.BYTE&&($=a.RGB8I),V===a.SHORT&&($=a.RGB16I),V===a.INT&&($=a.RGB32I)),b===a.RGBA_INTEGER&&(V===a.UNSIGNED_BYTE&&($=a.RGBA8UI),V===a.UNSIGNED_SHORT&&($=a.RGBA16UI),V===a.UNSIGNED_INT&&($=a.RGBA32UI),V===a.BYTE&&($=a.RGBA8I),V===a.SHORT&&($=a.RGBA16I),V===a.INT&&($=a.RGBA32I)),b===a.RGB&&(V===a.UNSIGNED_SHORT&&vt&&($=vt.RGB16_EXT),V===a.SHORT&&vt&&($=vt.RGB16_SNORM_EXT),V===a.UNSIGNED_INT_5_9_9_9_REV&&($=a.RGB9_E5),V===a.UNSIGNED_INT_10F_11F_11F_REV&&($=a.R11F_G11F_B10F)),b===a.RGBA){const K=ut?Ka:ue.getTransfer(tt);V===a.FLOAT&&($=a.RGBA32F),V===a.HALF_FLOAT&&($=a.RGBA16F),V===a.UNSIGNED_BYTE&&($=K===ye?a.SRGB8_ALPHA8:a.RGBA8),V===a.UNSIGNED_SHORT&&vt&&($=vt.RGBA16_EXT),V===a.SHORT&&vt&&($=vt.RGBA16_SNORM_EXT),V===a.UNSIGNED_SHORT_4_4_4_4&&($=a.RGBA4),V===a.UNSIGNED_SHORT_5_5_5_1&&($=a.RGB5_A1)}return($===a.R16F||$===a.R32F||$===a.RG16F||$===a.RG32F||$===a.RGBA16F||$===a.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(C,b){let V;return C?b===null||b===Ni||b===rs?V=a.DEPTH24_STENCIL8:b===Ti?V=a.DEPTH32F_STENCIL8:b===Vs&&(V=a.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ni||b===rs?V=a.DEPTH_COMPONENT24:b===Ti?V=a.DEPTH_COMPONENT32F:b===Vs&&(V=a.DEPTH_COMPONENT16),V}function S(C,b){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Je&&C.minFilter!==ni?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function P(C){const b=new WeakRef(C);i.get(C).__ref=b,p.add(b),x.register(C,b,b)}function R(C){const b=i.get(C).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function L(C){D(C.target)}function F(C){I(C.target)}function D(C){C.removeEventListener("dispose",L),R(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function I(C){C.removeEventListener("dispose",F),R(C),st(C)}function k(){for(const C of p){const b=C.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):D(b))}p.clear(),u.clear()}function X(C){const b=i.get(C);if(b.__webglInit===void 0)return;const V=C.source,at=f.get(V);if(at){const tt=at[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&z(C),Object.keys(at).length===0&&f.delete(V)}i.remove(C)}function z(C){const b=i.get(C);a.deleteTexture(b.__webglTexture);const V=C.source,at=f.get(V);delete at[b.__cacheKey],r.memory.textures--}function st(C){const b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();const V=C.depthTexture;if(V&&V.renderTarget===C&&D(V),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let ut=0;ut<b.__webglFramebuffer[tt].length;ut++)a.deleteFramebuffer(b.__webglFramebuffer[tt][ut]);else a.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)a.deleteFramebuffer(b.__webglFramebuffer[tt]);else a.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&a.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&a.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&a.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const at=C.textures;for(let tt=0,ut=at.length;tt<ut;tt++){const vt=i.get(at[tt]);vt.__webglTexture&&(a.deleteTexture(vt.__webglTexture),r.memory.textures--),i.remove(at[tt])}i.remove(C)}let W=0;function j(){W=0}function nt(){return W}function Rt(C){W=C}function Gt(){const C=W;return C>=n.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,C}function Y(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Mt(C,b){const V=i.get(C);if(C.isVideoTexture&&Pe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const at=C.image;if(at===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(V,C,b);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,V.__webglTexture,a.TEXTURE0+b)}function Ct(C,b){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ht(V,C,b);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(a.TEXTURE_2D_ARRAY,V.__webglTexture,a.TEXTURE0+b)}function kt(C,b){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ht(V,C,b);return}e.bindTexture(a.TEXTURE_3D,V.__webglTexture,a.TEXTURE0+b)}function bt(C,b){const V=i.get(C);if(C.version>0&&V.__version!==C.version){At(V,C,b);return}e.bindTexture(a.TEXTURE_CUBE_MAP,V.__webglTexture,a.TEXTURE0+b)}const Bt={[as]:a.REPEAT,[Pi]:a.CLAMP_TO_EDGE,[co]:a.MIRRORED_REPEAT},Te={[Je]:a.NEAREST,[ed]:a.NEAREST_MIPMAP_NEAREST,[ea]:a.NEAREST_MIPMAP_LINEAR,[ni]:a.LINEAR,[yr]:a.LINEAR_MIPMAP_NEAREST,[on]:a.LINEAR_MIPMAP_LINEAR},Wt={[ad]:a.NEVER,[Oh]:a.ALWAYS,[rd]:a.LESS,[Nh]:a.LEQUAL,[od]:a.EQUAL,[Uh]:a.GEQUAL,[ld]:a.GREATER,[cd]:a.NOTEQUAL};function ie(C,b){if(b.type===Ti&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ni||b.magFilter===yr||b.magFilter===ea||b.magFilter===on||b.minFilter===ni||b.minFilter===yr||b.minFilter===ea||b.minFilter===on)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(C,a.TEXTURE_WRAP_S,Bt[b.wrapS]),a.texParameteri(C,a.TEXTURE_WRAP_T,Bt[b.wrapT]),(C===a.TEXTURE_3D||C===a.TEXTURE_2D_ARRAY)&&a.texParameteri(C,a.TEXTURE_WRAP_R,Bt[b.wrapR]),a.texParameteri(C,a.TEXTURE_MAG_FILTER,Te[b.magFilter]),a.texParameteri(C,a.TEXTURE_MIN_FILTER,Te[b.minFilter]),b.compareFunction&&(a.texParameteri(C,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(C,a.TEXTURE_COMPARE_FUNC,Wt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Je||b.minFilter!==ea&&b.minFilter!==on||b.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");a.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ae(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",L),P(b));const at=b.source;let tt=f.get(at);tt===void 0&&(tt={},f.set(at,tt));const ut=Y(b);if(ut!==C.__cacheKey){tt[ut]===void 0&&(tt[ut]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,V=!0),tt[ut].usedTimes++;const vt=tt[C.__cacheKey];vt!==void 0&&(tt[C.__cacheKey].usedTimes--,vt.usedTimes===0&&z(b)),C.__cacheKey=ut,C.__webglTexture=tt[ut].texture}return V}function it(C,b,V){return Math.floor(Math.floor(C/V)/b)}function ft(C,b,V,at){const ut=C.updateRanges;if(ut.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,b.width,b.height,V,at,b.data);else{ut.sort((N,J)=>N.start-J.start);let vt=0;for(let N=1;N<ut.length;N++){const J=ut[vt],q=ut[N],mt=J.start+J.count,lt=it(q.start,b.width,4),dt=it(J.start,b.width,4);q.start<=mt+1&&lt===dt&&it(q.start+q.count-1,b.width,4)===lt?J.count=Math.max(J.count,q.start+q.count-J.start):(++vt,ut[vt]=q)}ut.length=vt+1;const $=e.getParameter(a.UNPACK_ROW_LENGTH),K=e.getParameter(a.UNPACK_SKIP_PIXELS),pt=e.getParameter(a.UNPACK_SKIP_ROWS);e.pixelStorei(a.UNPACK_ROW_LENGTH,b.width);for(let N=0,J=ut.length;N<J;N++){const q=ut[N],mt=Math.floor(q.start/4),lt=Math.ceil(q.count/4),dt=mt%b.width,Ot=Math.floor(mt/b.width),te=lt,rt=1;e.pixelStorei(a.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(a.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(a.TEXTURE_2D,0,dt,Ot,te,rt,V,at,b.data)}C.clearUpdateRanges(),e.pixelStorei(a.UNPACK_ROW_LENGTH,$),e.pixelStorei(a.UNPACK_SKIP_PIXELS,K),e.pixelStorei(a.UNPACK_SKIP_ROWS,pt)}}function ht(C,b,V){let at=a.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(at=a.TEXTURE_2D_ARRAY),b.isData3DTexture&&(at=a.TEXTURE_3D);const tt=ae(C,b),ut=b.source;e.bindTexture(at,C.__webglTexture,a.TEXTURE0+V);const vt=i.get(ut);if(ut.version!==vt.__version||tt===!0){if(e.activeTexture(a.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const rt=ue.getPrimaries(ue.workingColorSpace),zt=b.colorSpace===an?null:ue.getPrimaries(b.colorSpace),jt=b.colorSpace===an||rt===zt?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment);let K=y(b.image,!1,n.maxTextureSize);K=Vt(b,K);const pt=s.convert(b.format,b.colorSpace),N=s.convert(b.type);let J=E(b.internalFormat,pt,N,b.normalized,b.colorSpace,b.isVideoTexture);ie(at,b);let q;const mt=b.mipmaps,lt=b.isVideoTexture!==!0,dt=vt.__version===void 0||tt===!0,Ot=ut.dataReady,te=S(b,K);if(b.isDepthTexture)J=v(b.format===ln,b.type),dt&&(lt?e.texStorage2D(a.TEXTURE_2D,1,J,K.width,K.height):e.texImage2D(a.TEXTURE_2D,0,J,K.width,K.height,0,pt,N,null));else if(b.isDataTexture)if(mt.length>0){lt&&dt&&e.texStorage2D(a.TEXTURE_2D,te,J,mt[0].width,mt[0].height);for(let rt=0,zt=mt.length;rt<zt;rt++)q=mt[rt],lt?Ot&&e.texSubImage2D(a.TEXTURE_2D,rt,0,0,q.width,q.height,pt,N,q.data):e.texImage2D(a.TEXTURE_2D,rt,J,q.width,q.height,0,pt,N,q.data);b.generateMipmaps=!1}else lt?(dt&&e.texStorage2D(a.TEXTURE_2D,te,J,K.width,K.height),Ot&&ft(b,K,pt,N)):e.texImage2D(a.TEXTURE_2D,0,J,K.width,K.height,0,pt,N,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){lt&&dt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,te,J,mt[0].width,mt[0].height,K.depth);for(let rt=0,zt=mt.length;rt<zt;rt++)if(q=mt[rt],b.format!==Li)if(pt!==null)if(lt){if(Ot)if(b.layerUpdates.size>0){const jt=Ac(q.width,q.height,b.format,b.type);for(const wt of b.layerUpdates){const ve=q.data.subarray(wt*jt/q.data.BYTES_PER_ELEMENT,(wt+1)*jt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,rt,0,0,wt,q.width,q.height,1,pt,ve)}}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,rt,0,0,0,q.width,q.height,K.depth,pt,q.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,rt,J,q.width,q.height,K.depth,0,q.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Ot&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,rt,0,0,0,q.width,q.height,K.depth,pt,N,q.data):e.texImage3D(a.TEXTURE_2D_ARRAY,rt,J,q.width,q.height,K.depth,0,pt,N,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{lt&&dt&&e.texStorage2D(a.TEXTURE_2D,te,J,mt[0].width,mt[0].height);for(let rt=0,zt=mt.length;rt<zt;rt++)q=mt[rt],b.format!==Li?pt!==null?lt?Ot&&e.compressedTexSubImage2D(a.TEXTURE_2D,rt,0,0,q.width,q.height,pt,q.data):e.compressedTexImage2D(a.TEXTURE_2D,rt,J,q.width,q.height,0,q.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Ot&&e.texSubImage2D(a.TEXTURE_2D,rt,0,0,q.width,q.height,pt,N,q.data):e.texImage2D(a.TEXTURE_2D,rt,J,q.width,q.height,0,pt,N,q.data)}else if(b.isDataArrayTexture)if(lt){if(dt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,te,J,K.width,K.height,K.depth),Ot)if(b.layerUpdates.size>0){const rt=Ac(K.width,K.height,b.format,b.type);for(const zt of b.layerUpdates){const jt=K.data.subarray(zt*rt/K.data.BYTES_PER_ELEMENT,(zt+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,zt,K.width,K.height,1,pt,N,jt)}b.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pt,N,K.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,J,K.width,K.height,K.depth,0,pt,N,K.data);else if(b.isData3DTexture)lt?(dt&&e.texStorage3D(a.TEXTURE_3D,te,J,K.width,K.height,K.depth),Ot&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pt,N,K.data)):e.texImage3D(a.TEXTURE_3D,0,J,K.width,K.height,K.depth,0,pt,N,K.data);else if(b.isFramebufferTexture){if(dt)if(lt)e.texStorage2D(a.TEXTURE_2D,te,J,K.width,K.height);else{let rt=K.width,zt=K.height;for(let jt=0;jt<te;jt++)e.texImage2D(a.TEXTURE_2D,jt,J,rt,zt,0,pt,N,null),rt>>=1,zt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in a){const rt=a.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),K.parentNode!==rt){rt.appendChild(K),u.add(b),rt.onpaint=zt=>{const jt=zt.changedElements;for(const wt of u)jt.includes(wt.image)&&(wt.needsUpdate=!0)},rt.requestPaint();return}if(a.texElementImage2D.length===3)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,K);else{const jt=a.RGBA,wt=a.RGBA,ve=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,jt,wt,ve,K)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(mt.length>0){if(lt&&dt){const rt=Yt(mt[0]);e.texStorage2D(a.TEXTURE_2D,te,J,rt.width,rt.height)}for(let rt=0,zt=mt.length;rt<zt;rt++)q=mt[rt],lt?Ot&&e.texSubImage2D(a.TEXTURE_2D,rt,0,0,pt,N,q):e.texImage2D(a.TEXTURE_2D,rt,J,pt,N,q);b.generateMipmaps=!1}else if(lt){if(dt){const rt=Yt(K);e.texStorage2D(a.TEXTURE_2D,te,J,rt.width,rt.height)}Ot&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,pt,N,K)}else e.texImage2D(a.TEXTURE_2D,0,J,pt,N,K);M(b)&&b.mipmapsAutoUpdate===!0&&_(at),vt.__version=ut.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function At(C,b,V){if(b.image.length!==6)return;const at=ae(C,b),tt=b.source;e.bindTexture(a.TEXTURE_CUBE_MAP,C.__webglTexture,a.TEXTURE0+V);const ut=i.get(tt);if(tt.version!==ut.__version||at===!0){e.activeTexture(a.TEXTURE0+V);const vt=ue.getPrimaries(ue.workingColorSpace),$=b.colorSpace===an?null:ue.getPrimaries(b.colorSpace),K=b.colorSpace===an||vt===$?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const pt=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,J=[];for(let wt=0;wt<6;wt++)!pt&&!N?J[wt]=y(b.image[wt],!0,n.maxCubemapSize):J[wt]=N?b.image[wt].image:b.image[wt],J[wt]=Vt(b,J[wt]);const q=J[0],mt=s.convert(b.format,b.colorSpace),lt=s.convert(b.type);let dt=E(b.internalFormat,mt,lt,b.normalized,b.colorSpace);const Ot=b.isVideoTexture!==!0,te=ut.__version===void 0||at===!0,rt=tt.dataReady;let zt=S(b,q);ie(a.TEXTURE_CUBE_MAP,b);let jt;if(b.isDepthTexture){if(dt=v(b.format===ln,b.type),te)if(Ot)e.texStorage2D(a.TEXTURE_CUBE_MAP,1,dt,q.width,q.height);else for(let wt=0;wt<6;wt++)e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,q.width,q.height,0,mt,lt,null)}else if(pt){Ot&&te&&e.texStorage2D(a.TEXTURE_CUBE_MAP,zt,dt,q.width,q.height);for(let wt=0;wt<6;wt++){jt=J[wt].mipmaps;for(let ve=0;ve<jt.length;ve++){const He=jt[ve];b.format!==Li?mt!==null?Ot?rt&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve,0,0,He.width,He.height,mt,He.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve,dt,He.width,He.height,0,He.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve,0,0,He.width,He.height,mt,lt,He.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve,dt,He.width,He.height,0,mt,lt,He.data)}}}else{if(jt=b.mipmaps,Ot&&te){jt.length>0&&zt++;const wt=Yt(J[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,zt,dt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(N){Ot?rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,J[wt].width,J[wt].height,mt,lt,J[wt].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,J[wt].width,J[wt].height,0,mt,lt,J[wt].data);for(let ve=0;ve<jt.length;ve++){const Ki=jt[ve].image[wt].image;Ot?rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve+1,0,0,Ki.width,Ki.height,mt,lt,Ki.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve+1,dt,Ki.width,Ki.height,0,mt,lt,Ki.data)}}else{Ot?rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,mt,lt,J[wt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,mt,lt,J[wt]);for(let ve=0;ve<jt.length;ve++){const He=jt[ve];Ot?rt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve+1,0,0,mt,lt,He.image[wt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve+1,dt,mt,lt,He.image[wt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&_(a.TEXTURE_CUBE_MAP),ut.__version=tt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function _t(C,b,V,at,tt,ut){const vt=s.convert(V.format,V.colorSpace),$=s.convert(V.type),K=E(V.internalFormat,vt,$,V.normalized,V.colorSpace),pt=i.get(b),N=i.get(V);if(N.__renderTarget=b,!pt.__hasExternalTextures){const J=Math.max(1,b.width>>ut),q=Math.max(1,b.height>>ut);tt===a.TEXTURE_3D||tt===a.TEXTURE_2D_ARRAY?e.texImage3D(tt,ut,K,J,q,b.depth,0,vt,$,null):e.texImage2D(tt,ut,K,J,q,0,vt,$,null)}e.bindFramebuffer(a.FRAMEBUFFER,C),xt(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,at,tt,N.__webglTexture,0,Me(b)):(tt===a.TEXTURE_2D||tt>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,at,tt,N.__webglTexture,ut),e.bindFramebuffer(a.FRAMEBUFFER,null)}function Jt(C,b,V){if(a.bindRenderbuffer(a.RENDERBUFFER,C),b.depthBuffer){const at=b.depthTexture,tt=at&&at.isDepthTexture?at.type:null,ut=v(b.stencilBuffer,tt),vt=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;xt(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Me(b),ut,b.width,b.height):V?a.renderbufferStorageMultisample(a.RENDERBUFFER,Me(b),ut,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,ut,b.width,b.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,vt,a.RENDERBUFFER,C)}else{const at=b.textures;for(let tt=0;tt<at.length;tt++){const ut=at[tt],vt=s.convert(ut.format,ut.colorSpace),$=s.convert(ut.type),K=E(ut.internalFormat,vt,$,ut.normalized,ut.colorSpace);xt(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Me(b),K,b.width,b.height):V?a.renderbufferStorageMultisample(a.RENDERBUFFER,Me(b),K,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,K,b.width,b.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ut(C,b,V){const at=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(a.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=i.get(b.depthTexture);tt.__renderTarget=b;const ut=at?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||ut.width!==b.width||ut.height!==b.height)&&(ut.width=b.width,ut.height=b.height,b.depthTexture.needsUpdate=!0),at?bt(b.depthTexture,0):Mt(b.depthTexture,0);const vt=tt.__webglTexture,$=Me(b),K=at?a.TEXTURE_CUBE_MAP_POSITIVE_X+V:a.TEXTURE_2D,pt=b.depthTexture.format===ln?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(b.depthTexture.format===hn)xt(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,pt,K,vt,0,$):a.framebufferTexture2D(a.FRAMEBUFFER,pt,K,vt,0);else if(b.depthTexture.format===ln)xt(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,pt,K,vt,0,$):a.framebufferTexture2D(a.FRAMEBUFFER,pt,K,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(C){const b=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const at=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),at){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,at.removeEventListener("dispose",tt)};at.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=at}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let at=0;at<6;at++)Ut(b.__webglFramebuffer[at],C,at);else C.texture.mipmaps.length>0?Ut(b.__webglFramebuffer[0],C,0):Ut(b.__webglFramebuffer,C,0);else if(V){b.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[at]),b.__webglDepthbuffer[at]===void 0)b.__webglDepthbuffer[at]=a.createRenderbuffer(),Jt(b.__webglDepthbuffer[at],C,!1);else{const tt=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer[at];a.bindRenderbuffer(a.RENDERBUFFER,ut),a.framebufferRenderbuffer(a.FRAMEBUFFER,tt,a.RENDERBUFFER,ut)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=a.createRenderbuffer(),Jt(b.__webglDepthbuffer,C,!1);else{const tt=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,ut),a.framebufferRenderbuffer(a.FRAMEBUFFER,tt,a.RENDERBUFFER,ut)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function oe(C,b,V){const at=i.get(C);b!==void 0&&_t(at.__webglFramebuffer,C,C.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),V!==void 0&&re(C)}function me(C){const b=C.texture,V=i.get(C),at=i.get(b);C.addEventListener("dispose",F),P(C);const tt=C.textures,ut=C.isWebGLCubeRenderTarget===!0,vt=tt.length>1;if(vt||(at.__webglTexture===void 0&&(at.__webglTexture=a.createTexture()),at.__version=b.version,r.memory.textures++),ut){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let K=0;K<b.mipmaps.length;K++)V.__webglFramebuffer[$][K]=a.createFramebuffer()}else V.__webglFramebuffer[$]=a.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)V.__webglFramebuffer[$]=a.createFramebuffer()}else V.__webglFramebuffer=a.createFramebuffer();if(vt)for(let $=0,K=tt.length;$<K;$++){const pt=i.get(tt[$]);pt.__webglTexture===void 0&&(pt.__webglTexture=a.createTexture(),r.memory.textures++)}if(C.samples>0&&xt(C)===!1){V.__webglMultisampledFramebuffer=a.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<tt.length;$++){const K=tt[$];V.__webglColorRenderbuffer[$]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,V.__webglColorRenderbuffer[$]);const pt=s.convert(K.format,K.colorSpace),N=s.convert(K.type),J=E(K.internalFormat,pt,N,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),q=Me(C);a.renderbufferStorageMultisample(a.RENDERBUFFER,q,J,C.width,C.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+$,a.RENDERBUFFER,V.__webglColorRenderbuffer[$])}a.bindRenderbuffer(a.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=a.createRenderbuffer(),Jt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(ut){e.bindTexture(a.TEXTURE_CUBE_MAP,at.__webglTexture),ie(a.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)_t(V.__webglFramebuffer[$][K],C,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else _t(V.__webglFramebuffer[$],C,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(b)?_(a.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let $=0,K=tt.length;$<K;$++){const pt=tt[$],N=i.get(pt);let J=a.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(J,N.__webglTexture),ie(J,pt),_t(V.__webglFramebuffer,C,pt,a.COLOR_ATTACHMENT0+$,J,0),M(pt)&&_(J)}e.unbindTexture()}else{let $=a.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture($,at.__webglTexture),ie($,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)_t(V.__webglFramebuffer[K],C,b,a.COLOR_ATTACHMENT0,$,K);else _t(V.__webglFramebuffer,C,b,a.COLOR_ATTACHMENT0,$,0);M(b)?_($):b.mipmaps.length>0&&a.texParameteri($,a.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&re(C)}function O(C){const b=C.textures;for(let V=0,at=b.length;V<at;V++){const tt=b[V];if(M(tt)&&tt.mipmapsAutoUpdate===!0){const ut=w(C),vt=i.get(tt).__webglTexture;e.bindTexture(ut,vt),_(ut),e.unbindTexture()}}}const Ne=[];function ne(C){if(C.samples>0){if(xt(C)===!1){const b=C.textures,V=C.width,at=C.height;let tt=a.COLOR_BUFFER_BIT;const ut=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,vt=i.get(C),$=b.length>1;if($)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(a.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+pt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,vt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+pt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=a.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=a.STENCIL_BUFFER_BIT)),$){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,vt.__webglColorRenderbuffer[pt]);const N=i.get(b[pt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,N,0)}a.blitFramebuffer(0,0,V,at,0,0,V,at,tt,a.NEAREST),l===!0&&(Ne.length=0,Ne.push(a.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ne.push(ut),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),$)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(a.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+pt,a.RENDERBUFFER,vt.__webglColorRenderbuffer[pt]);const N=i.get(b[pt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,vt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+pt,a.TEXTURE_2D,N,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const b=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[b])}}}function Me(C){return Math.min(n.maxSamples,C.samples)}function xt(C){const b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pe(C){const b=r.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Vt(C,b){const V=C.colorSpace,at=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==$a&&V!==an&&(ue.getTransfer(V)===ye?(at!==Li||tt!==di)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",V)),b}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=j,this.getTextureUnits=nt,this.setTextureUnits=Rt,this.setTexture2D=Mt,this.setTexture2DArray=Ct,this.setTexture3D=kt,this.setTextureCube=bt,this.rebindTextures=oe,this.setupRenderTarget=me,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=xt,this.dispose=k}function Px(a,t){function e(i,n=an){let s;const r=ue.getTransfer(n);if(i===di)return a.UNSIGNED_BYTE;if(i===tl)return a.UNSIGNED_SHORT_4_4_4_4;if(i===el)return a.UNSIGNED_SHORT_5_5_5_1;if(i===Ph)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===Lh)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rh)return a.BYTE;if(i===Ch)return a.SHORT;if(i===Vs)return a.UNSIGNED_SHORT;if(i===jo)return a.INT;if(i===Ni)return a.UNSIGNED_INT;if(i===Ti)return a.FLOAT;if(i===Ui)return a.HALF_FLOAT;if(i===Ih)return a.ALPHA;if(i===Dh)return a.RGB;if(i===Li)return a.RGBA;if(i===hn)return a.DEPTH_COMPONENT;if(i===ln)return a.DEPTH_STENCIL;if(i===il)return a.RED;if(i===nl)return a.RED_INTEGER;if(i===En)return a.RG;if(i===sl)return a.RG_INTEGER;if(i===al)return a.RGBA_INTEGER;if(i===Ba||i===Va||i===Ga||i===Ha)if(r===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ho||i===uo||i===fo||i===po)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===po)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mo||i===go||i===xo||i===vo||i===yo||i===qa||i===_o)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===mo||i===go)return r===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===vo)return s.COMPRESSED_R11_EAC;if(i===yo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===qa)return s.COMPRESSED_RG11_EAC;if(i===_o)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mo||i===So||i===bo||i===wo||i===To||i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===Lo||i===Io||i===Do||i===No)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Mo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===So)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===To)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ao)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ro)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Co)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Po)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lo)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Io)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Do)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===No)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uo||i===Oo||i===Fo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Uo)return r===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zo||i===ko||i===Ya||i===Bo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===zo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ko)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}const Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`;class Dx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Qh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Oi({vertexShader:Lx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nx extends Rn{constructor(t,e){super();const i=this;let n=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",g=new Dx,m={},y=e.getContextAttributes();let M=null,_=null;const w=[],E=[],v=new ct;let S=null,P=null;const R=new gi;R.viewport=new Re;const L=new gi;L.viewport=new Re;const F=[R,L],D=new qf;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Mt=w[Y];return Mt===void 0&&(Mt=new Er,w[Y]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(Y){let Mt=w[Y];return Mt===void 0&&(Mt=new Er,w[Y]=Mt),Mt.getGripSpace()},this.getHand=function(Y){let Mt=w[Y];return Mt===void 0&&(Mt=new Er,w[Y]=Mt),Mt.getHandSpace()};function X(Y){const Mt=E.indexOf(Y.inputSource);if(Mt===-1)return;const Ct=w[Mt];Ct!==void 0&&(Ct.update(Y.inputSource,Y.frame,c||r),Ct.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",st);for(let Y=0;Y<w.length;Y++){const Mt=E[Y];Mt!==null&&(E[Y]=null,w[Y].disconnect(Mt))}I=null,k=null,g.reset();for(const Y in m)delete m[Y];if(t.setRenderTarget(M),f=null,d=null,u=null,n=null,_=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),P!==null){const Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",z),n.addEventListener("inputsourceschange",st),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,kt=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=y.stencil?ln:hn,kt=y.stencil?rs:Ni);const Bt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Bt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Di(d.textureWidth,d.textureHeight,{format:Li,type:di,depthTexture:new os(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,Ct),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Di(f.framebufferWidth,f.framebufferHeight,{format:Li,type:di,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),Gt.setContext(n),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st(Y){for(let Mt=0;Mt<Y.removed.length;Mt++){const Ct=Y.removed[Mt],kt=E.indexOf(Ct);kt>=0&&(E[kt]=null,w[kt].disconnect(Ct))}for(let Mt=0;Mt<Y.added.length;Mt++){const Ct=Y.added[Mt];let kt=E.indexOf(Ct);if(kt===-1){for(let Bt=0;Bt<w.length;Bt++)if(Bt>=E.length){E.push(Ct),kt=Bt;break}else if(E[Bt]===null){E[Bt]=Ct,kt=Bt;break}if(kt===-1)break}const bt=w[kt];bt&&bt.connect(Ct)}}function W(Y,Mt){Mt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Mt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let Mt=Y.near,Ct=Y.far;g.texture!==null&&(g.depthNear>0&&(Mt=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),D.near=L.near=R.near=Mt,D.far=L.far=R.far=Ct,(I!==D.near||k!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,k=D.far),D.layers.mask=Y.layers.mask|6,R.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;const kt=Y.parent,bt=D.cameras;W(D,kt);for(let Bt=0;Bt<bt.length;Bt++)W(bt[Bt],kt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,D,kt)};function j(Y,Mt,Ct){Ct===null?Y.matrix.copy(Mt.matrixWorld):(Y.matrix.copy(Ct.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Mt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Mt.projectionMatrix),Y.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Hs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return m[Y]};let nt=null;function Rt(Y,Mt){if(h=Mt.getViewerPose(c||r),p=Mt,h!==null){const Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let kt=!1;Ct.length!==D.cameras.length&&(D.cameras.length=0,kt=!0);for(let Wt=0;Wt<Ct.length;Wt++){const ie=Ct[Wt];let ae=null;if(f!==null)ae=f.getViewport(ie);else{const ft=u.getViewSubImage(d,ie);ae=ft.viewport,Wt===0&&(t.setRenderTargetTextures(_,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(_))}let it=F[Wt];it===void 0&&(it=new gi,it.layers.enable(Wt),it.viewport=new Re,F[Wt]=it),it.matrix.fromArray(ie.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ie.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ae.x,ae.y,ae.width,ae.height),Wt===0&&(D.matrix.copy(it.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),kt===!0&&D.cameras.push(it)}const bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const Wt=u.getDepthInformation(Ct[0]);Wt&&Wt.isValid&&Wt.texture&&g.init(Wt,n.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Wt=0;Wt<Ct.length;Wt++){const ie=Ct[Wt].camera;if(ie){let ae=m[ie];ae||(ae=new Qh,m[ie]=ae);const it=u.getCameraImage(ie);ae.sourceTexture=it}}}}for(let Ct=0;Ct<w.length;Ct++){const kt=E[Ct],bt=w[Ct];kt!==null&&bt!==void 0&&bt.update(kt,Mt,c||r)}nt&&nt(Y,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),p=null}const Gt=new fu;Gt.setAnimationLoop(Rt),this.setAnimationLoop=function(Y){nt=Y},this.dispose=function(){}}}const Ux=new de,bu=new Kt;bu.set(-1,0,0,0,1,0,0,0,1);function Ox(a,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,lu(a)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,y,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===li&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===li&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),M=y.envMap,_=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===li&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Fx(a,t,e,i){let n={},s={};function r(y,M){const _=M.program;i.uniformBlockBinding(y,_,n[y.id])}function o(y,M){let _=n[y.id];_===void 0&&(p(y),_=l(y),n[y.id]=_,y.addEventListener("dispose",g));const w=M.program;i.updateUBOMapping(y,w);const E=t.render.frame;s[y.id]!==E&&(c(y),s[y.id]=E)}function l(y){const M=a.createBuffer(),_=y.__size,w=y.usage;return a.bindBuffer(a.UNIFORM_BUFFER,M),a.bufferData(a.UNIFORM_BUFFER,_,w),a.bindBuffer(a.UNIFORM_BUFFER,null),M}function c(y){const M=n[y.id],_=y.uniforms,w=y.__cache;a.bindBuffer(a.UNIFORM_BUFFER,M);for(let E=0,v=_.length;E<v;E++){const S=_[E];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],E,P,w);else h(S,E,0,w)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function h(y,M,_,w){if(d(y,M,_,w)===!0){const E=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){const R=v[P],L=x(R,!0);u(R,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,E,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function d(y,M,_,w){const E=y.value,v=M+"_"+_;if(Array.isArray(E)){w[v]===void 0&&(w[v]=[]);const S=w[v];let P=!1;for(let R=0;R<E.length;R++)f(E[R],S,R)===!0&&(P=!0);return P}return f(E,w,v)}function f(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{const w=M[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){const M=y.uniforms;let _=0;const w=16;for(let v=0,S=M.length;v<S;v++){const P=Array.isArray(M[v])?M[v]:[M[v]];for(let R=0,L=P.length;R<L;R++){const F=P[R],D=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(M[v])||Array.isArray(F.value);let k=_;for(let z=0,st=D.length;z<st;z++){const W=D[z],j=x(W,I),nt=_%w,Rt=nt%j.boundary,Gt=nt+Rt;_+=Rt,Gt!==0&&w-Gt<j.storage&&(_+=w-Gt),z===0&&(k=_),_+=j.storage}const X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((_-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}const E=_%w;return E>0&&(_+=w-E),y.__size=_,y.__cache={},this}function x(y,M){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(y){const M=y.target;M.removeEventListener("dispose",g),a.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function m(){for(const y in n)a.deleteBuffer(n[y]);n={},s={}}return{bind:r,update:o,dispose:m}}const zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ri=null;function kx(){return Ri===null&&(Ri=new qh(zx,16,16,En,Ui),Ri.name="DFG_LUT",Ri.minFilter=ni,Ri.magFilter=ni,Ri.wrapS=Pi,Ri.wrapT=Pi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}class Bx{constructor(t={}){const{canvas:e=ud(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=di}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const x=f,g=new Set([al,sl,nl]),m=new Set([di,Ni,Vs,rs,tl,el]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const v=[],S=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,F=null,D=null,I=null,k=null;this._outputColorSpace=qe;let X=0,z=0,st=null,W=-1,j=null;const nt=new Re,Rt=new Re;let Gt=null;const Y=new Lt(0);let Mt=0,Ct=e.width,kt=e.height,bt=1,Bt=null,Te=null;const Wt=new Re(0,0,Ct,kt),ie=new Re(0,0,Ct,kt);let ae=!1;const it=new Xs,ft=new dl;let ht=!1,At=!1;const _t=new de,Jt=new A,Ut=new Re,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function me(){return st===null?bt:1}let O=i;function Ne(T,U){return e.getContext(T,U)}let ne,Me,xt,Pe,Vt,Yt,C,b,V,at,tt,ut,vt,$,K,pt,N,J,q,mt,lt,dt,Ot;try{const T={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jo}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),O===null){const U="webgl2";if(O=Ne(U,T),O===null)throw Ne(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(T){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),pe("WebGLRenderer: "+T.message),T}function te(){ne=new Hm(O),ne.init(),lt=new Px(O,ne),Me=new Im(O,ne,t,lt),xt=new Rx(O,ne),Me.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),D=O.createFramebuffer(),I=O.createFramebuffer(),k=O.createFramebuffer(),Pe=new qm(O),Vt=new px,Yt=new Cx(O,ne,xt,Vt,Me,lt,Pe),C=new Gm(R),b=new $f(O),dt=new Pm(O,b),V=new Wm(O,b,Pe,dt),at=new $m(O,V,b,dt,Pe),J=new Ym(O,Me,Yt),K=new Dm(Vt),tt=new fx(R,C,ne,Me,dt,K),ut=new Ox(R,Vt),vt=new gx,$=new Sx(ne),N=new Cm(R,C,xt,at,p,l),pt=new Ax(R,at,Me),Ot=new Fx(O,Pe,Me,xt),q=new Lm(O,ne,Pe),mt=new Xm(O,ne,Pe),Pe.programs=tt.programs,R.capabilities=Me,R.extensions=ne,R.properties=Vt,R.renderLists=vt,R.shadowMap=pt,R.state=xt,R.info=Pe}x!==di&&(P=new Zm(x,e.width,e.height,o,n,s));const rt=new Nx(R,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(T){T!==void 0&&(bt=T,this.setSize(Ct,kt,!1))},this.getSize=function(T){return T.set(Ct,kt)},this.setSize=function(T,U,H=!0){if(rt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=T,kt=U,e.width=Math.floor(T*bt),e.height=Math.floor(U*bt),H===!0&&(e.style.width=T+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Ct*bt,kt*bt).floor()},this.setDrawingBufferSize=function(T,U,H){Ct=T,kt=U,bt=H,e.width=Math.floor(T*H),e.height=Math.floor(U*H),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===di){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(nt)},this.getViewport=function(T){return T.copy(Wt)},this.setViewport=function(T,U,H,B){T.isVector4?Wt.set(T.x,T.y,T.z,T.w):Wt.set(T,U,H,B),xt.viewport(nt.copy(Wt).multiplyScalar(me()).round())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,U,H,B){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,U,H,B),xt.scissor(Rt.copy(ie).multiplyScalar(me()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(T){xt.setScissorTest(ae=T)},this.setOpaqueSort=function(T){Bt=T},this.setTransparentSort=function(T){Te=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,H=!0){let B=0;if(T){let G=!1;if(st!==null){const yt=st.texture.format;G=g.has(yt)}if(G){const yt=st.texture.type,Pt=m.has(yt),gt=N.getClearColor(),Et=N.getClearAlpha(),Nt=gt.r,Zt=gt.g,le=gt.b;Pt?(y[0]=Nt,y[1]=Zt,y[2]=le,y[3]=Et,O.clearBufferuiv(O.COLOR,0,y)):(M[0]=Nt,M[1]=Zt,M[2]=le,M[3]=Et,O.clearBufferiv(O.COLOR,0,M))}else B|=O.COLOR_BUFFER_BIT}U&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),N.dispose(),vt.dispose(),$.dispose(),Yt.dispose(),Vt.dispose(),C.dispose(),at.dispose(),V.dispose(),dt.dispose(),Ot.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Tl),rt.removeEventListener("sessionend",El),dn.stop()};function zt(T){T.preventDefault(),Ja("WebGLRenderer: Context Lost."),L=!0}function jt(){Ja("WebGLRenderer: Context Restored."),L=!1;const T=Pe.autoReset,U=pt.enabled,H=pt.autoUpdate,B=pt.needsUpdate,G=pt.type;te(),Pe.autoReset=T,pt.enabled=U,pt.autoUpdate=H,pt.needsUpdate=B,pt.type=G}function wt(T){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ve(T){const U=T.target;U.removeEventListener("dispose",ve),He(U)}function He(T){Ki(T),Vt.remove(T)}function Ki(T){const U=Vt.get(T).programs;U!==void 0&&(U.forEach(function(H){tt.releaseProgram(H)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,H,B,G,yt){U===null&&(U=re);const Pt=G.isMesh&&G.matrixWorld.determinantAffine()<0,gt=Pu(T,U,H,B,G);xt.setMaterial(B,Pt);let Et=H.index,Nt=1;if(B.wireframe===!0){if(Et=V.getWireframeAttribute(H),Et===void 0)return;Nt=2}const Zt=H.drawRange,le=H.attributes.position;let It=Zt.start*Nt,ce=(Zt.start+Zt.count)*Nt;yt!==null&&(It=Math.max(It,yt.start*Nt),ce=Math.min(ce,(yt.start+yt.count)*Nt)),Et!==null?(It=Math.max(It,0),ce=Math.min(ce,Et.count)):le!=null&&(It=Math.max(It,0),ce=Math.min(ce,le.count));const Ue=ce-It;if(Ue<0||Ue===1/0)return;dt.setup(G,B,gt,H,Et);let we,Se=q;if(Et!==null&&(we=b.get(Et),Se=mt,Se.setIndex(we)),G.isMesh)B.wireframe===!0?(xt.setLineWidth(B.wireframeLinewidth*me()),Se.setMode(O.LINES)):Se.setMode(O.TRIANGLES);else if(G.isLine){let Qe=B.linewidth;Qe===void 0&&(Qe=1),xt.setLineWidth(Qe*me()),G.isLineSegments?Se.setMode(O.LINES):G.isLineLoop?Se.setMode(O.LINE_LOOP):Se.setMode(O.LINE_STRIP)}else G.isPoints?Se.setMode(O.POINTS):G.isSprite&&Se.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Se.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Qe=G._multiDrawStarts,Dt=G._multiDrawCounts,ai=G._multiDrawCount,ge=Et?b.get(Et).bytesPerElement:1,fn=Vt.get(B).currentProgram.getUniforms();for(let je=0;je<ai;je++)fn.setValue(O,"_gl_DrawID",je),Se.render(Qe[je]/ge,Dt[je])}else if(G.isInstancedMesh)Se.renderInstances(It,Ue,G.count);else if(H.isInstancedBufferGeometry){const Qe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Dt=Math.min(H.instanceCount,Qe);Se.renderInstances(It,Ue,Dt)}else Se.render(It,Ue)};function wl(T,U,H,B){F!==null&&T.isNodeMaterial&&F.setObject(B,T),ht===!0&&K.setState(T,H,!1),T.transparent===!0&&T.side===ii&&T.forceSinglePass===!1?(T.side=li,T.needsUpdate=!0,us(T,U,B),T.side=Tn,T.needsUpdate=!0,us(T,U,B),T.side=ii):us(T,U,B)}this.compile=function(T,U,H=null){H===null&&(H=T),F!==null&&F.renderStart(T,U,H),E=$.get(H),E.init(U),S.push(E),H.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),T!==H&&T.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),At=this.localClippingEnabled,ht=K.init(this.clippingPlanes,At),ht===!0&&K.setGlobalState(this.clippingPlanes,U),F!==null&&pt.render(E.state.shadowsArray,H,U);const B=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const yt=G.material;if(yt)if(Array.isArray(yt))for(let Pt=0;Pt<yt.length;Pt++){const gt=yt[Pt];wl(gt,H,U,G),B.add(gt)}else wl(yt,H,U,G),B.add(yt)}),E=S.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(T,U,H=null){const B=this.compile(T,U,H);return new Promise(G=>{function yt(){if(B.forEach(function(Pt){const Et=Vt.get(Pt).currentProgram;(Et===void 0||Et.isReady())&&B.delete(Pt)}),B.size===0){G(T);return}setTimeout(yt,10)}ne.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let mr=null;function Ru(T){mr&&mr(T)}function Tl(){dn.stop()}function El(){dn.start()}const dn=new fu;dn.setAnimationLoop(Ru),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(T){mr=T,rt.setAnimationLoop(T),T===null?dn.stop():dn.start()},rt.addEventListener("sessionstart",Tl),rt.addEventListener("sessionend",El),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(T,U);const H=rt.enabled===!0&&rt.isPresenting===!0,B=P!==null&&(st===null||H)&&P.begin(R,st);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,st),E=$.get(T,S.length),E.init(U),E.state.textureUnits=Yt.getTextureUnits(),S.push(E),_t.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ft.setFromArrayCamera(U):it.setFromProjectionMatrix(_t,Ei,U.reversedDepth),At=this.localClippingEnabled,ht=K.init(this.clippingPlanes,At),w=vt.get(T,v.length),w.init(),v.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){const Pt=R.xr.getDepthSensingMesh();Pt!==null&&gr(Pt,U,-1/0,R.sortObjects)}gr(T,U,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Bt,Te),oe=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,oe&&N.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),ht===!0&&K.beginShadows();const G=E.state.shadowsArray;if(pt.render(G,T,U),ht===!0&&K.endShadows(),(B&&P.hasRenderPass())===!1){const Pt=w.opaque,gt=w.transmissive;if(E.setupLights(),U.isArrayCamera){const Et=U.cameras;if(gt.length>0)for(let Nt=0,Zt=Et.length;Nt<Zt;Nt++){const le=Et[Nt];Rl(Pt,gt,T,le)}oe&&N.render(T);for(let Nt=0,Zt=Et.length;Nt<Zt;Nt++){const le=Et[Nt];Al(w,T,le,le.viewport)}}else gt.length>0&&Rl(Pt,gt,T,U),oe&&N.render(T),Al(w,T,U)}st!==null&&z===0&&(Yt.updateMultisampleRenderTarget(st),Yt.updateRenderTargetMipmap(st)),B&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),dt.resetDefaultState(),W=-1,j=null,S.pop(),S.length>0?(E=S[S.length-1],Yt.setTextureUnits(E.state.textureUnits),ht===!0&&K.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,F!==null&&F.renderEnd()};function gr(T,U,H,B){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){const Pt=U.isArrayCamera?ft:it;if(!T.frustumCulled||T.intersectsFrustum(Pt)){B&&Ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);const gt=at.update(T),Et=T.material;Et.visible&&w.push(T,gt,Et,H,Ut.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){const Pt=U.isArrayCamera?ft:it;if(!T.frustumCulled||T.intersectsFrustum(Pt)){const gt=at.update(T),Et=T.material;if(B&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ut.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ut.copy(gt.boundingSphere.center)),Ut.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(Et)){const Nt=gt.groups;for(let Zt=0,le=Nt.length;Zt<le;Zt++){const It=Nt[Zt],ce=Et[It.materialIndex];ce&&ce.visible&&w.push(T,gt,ce,H,Ut.z,It,U)}}else Et.visible&&w.push(T,gt,Et,H,Ut.z,null,U)}}}const yt=T.children;for(let Pt=0,gt=yt.length;Pt<gt;Pt++)gr(yt[Pt],U,H,B)}function Al(T,U,H,B){const{opaque:G,transmissive:yt,transparent:Pt}=T;E.setupLightsView(H),ht===!0&&K.setGlobalState(R.clippingPlanes,H),B&&xt.viewport(nt.copy(B)),G.length>0&&js(G,U,H),yt.length>0&&js(yt,U,H),Pt.length>0&&js(Pt,U,H),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Rl(T,U,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){const It=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new Di(1,1,{generateMipmaps:!0,type:It?Ui:di,minFilter:on,samples:Math.max(4,Me.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}const yt=E.state.transmissionRenderTarget[B.id],Pt=B.viewport||nt;yt.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);const gt=R.getRenderTarget(),Et=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(Y),Mt=R.getClearAlpha(),Mt<1&&R.setClearColor(16777215,.5),R.clear(),oe&&N.render(H);const Zt=R.toneMapping;R.toneMapping=Xi;const le=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),ht===!0&&K.setGlobalState(R.clippingPlanes,B),js(T,H,B),Yt.updateMultisampleRenderTarget(yt),Yt.updateRenderTargetMipmap(yt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ce=0,Ue=U.length;ce<Ue;ce++){const we=U[ce],{object:Se,geometry:Qe,material:Dt,group:ai}=we;if(Dt.side===ii&&Se.layers.test(B.layers)){const ge=Dt.side;Dt.side=li,Dt.needsUpdate=!0,Cl(Se,H,B,Qe,Dt,ai),Dt.side=ge,Dt.needsUpdate=!0,It=!0}}It===!0&&(Yt.updateMultisampleRenderTarget(yt),Yt.updateRenderTargetMipmap(yt))}R.setRenderTarget(gt,Et,Nt),R.setClearColor(Y,Mt),le!==void 0&&(B.viewport=le),R.toneMapping=Zt}function js(T,U,H){const B=U.isScene===!0?U.overrideMaterial:null;for(let G=0,yt=T.length;G<yt;G++){const Pt=T[G],{object:gt,geometry:Et,group:Nt}=Pt;let Zt=Pt.material;Zt.allowOverride===!0&&B!==null&&(Zt=B),gt.layers.test(H.layers)&&Cl(gt,U,H,Et,Zt,Nt)}}function Cl(T,U,H,B,G,yt){F!==null&&G.isNodeMaterial&&F.setObject(T,G),T.onBeforeRender(R,U,H,B,G,yt),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(R,U,H,B,T,yt),G.transparent===!0&&G.side===ii&&G.forceSinglePass===!1?(G.side=li,G.needsUpdate=!0,R.renderBufferDirect(H,U,B,G,T,yt),G.side=Tn,G.needsUpdate=!0,R.renderBufferDirect(H,U,B,G,T,yt),G.side=ii):R.renderBufferDirect(H,U,B,G,T,yt),T.onAfterRender(R,U,H,B,G,yt)}function Pl(T){let U=0;for(const H of T)H.texture!==null&&U++;return U}function us(T,U,H){U.isScene!==!0&&(U=re);const B=Vt.get(T),G=E.state.lights,yt=E.state.shadowsArray,Pt=G.state.version,gt=tt.getParameters(T,G.state,yt,U,H,E.state.lightProbeGridArray),Et=tt.getProgramCacheKey(gt);let Nt=B.programs;B.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;const Zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;B.envMap=C.get(T.envMap||B.environment,Zt),B.envMapRotation=B.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",ve),Nt=new Map,B.programs=Nt,B.programVariants=new Map);let le=Nt.get(Et);if(le!==void 0){if(B.currentProgram===le&&B.lightsStateVersion===Pt)return Il(T,gt),le}else gt.uniforms=tt.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,H,gt),T.onBeforeCompile(gt,R),le=tt.acquireProgram(gt,Et),Nt.set(Et,le),B.uniforms=gt.uniforms;const It=B.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(It.clippingPlanes=K.uniform),Il(T,gt),B.needsLights=Iu(T),B.lightsStateVersion=Pt,B.needsLights&&(It.ambientLightColor.value=G.state.ambient,It.lightProbe.value=G.state.probe,It.sunLights.value=G.state.sun,It.sunLightShadows.value=G.state.sunShadow,It.directionalLights.value=G.state.directional,It.directionalLightShadows.value=G.state.directionalShadow,It.spotLights.value=G.state.spot,It.spotLightShadows.value=G.state.spotShadow,It.rectAreaLights.value=G.state.rectArea,It.ltc_1.value=G.state.rectAreaLTC1,It.ltc_2.value=G.state.rectAreaLTC2,It.pointLights.value=G.state.point,It.pointLightShadows.value=G.state.pointShadow,It.hemisphereLights.value=G.state.hemi,It.sunShadowMatrix.value=G.state.sunShadowMatrix,It.sunShadowCascade.value=G.state.sunShadowCascade,It.directionalShadowMatrix.value=G.state.directionalShadowMatrix,It.spotLightMatrix.value=G.state.spotLightMatrix,It.spotLightMap.value=G.state.spotLightMap,It.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Pl(E.state.lightProbeGridArray),B.currentProgram=le,B.uniformsList=null,le}function Cu(T,U,H,B,G){const yt=Vt.get(T),Pt=yt.currentProgram.id+","+B+","+G;let gt=yt.programVariants.get(Pt);return gt===void 0?(gt=us(T,U,H),yt.programVariants.set(Pt,gt)):(yt.currentProgram=gt,yt.uniformsList=null,yt.outputColorSpace=B,yt.toneMapping=G),gt}function Ll(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=Xa.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Il(T,U){const H=Vt.get(T);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Pu(T,U,H,B,G){U.isScene!==!0&&(U=re),Yt.resetTextureUnits();const yt=U.fog,Pt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,gt=st===null?R.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ue.workingColorSpace,Et=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Nt=C.get(B.envMap||Pt,Et),Zt=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,le=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),It=!!H.morphAttributes.position,ce=!!H.morphAttributes.normal,Ue=!!H.morphAttributes.color;let we=Xi;B.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(we=R.toneMapping);const Se=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Qe=Se!==void 0?Se.length:0,Dt=Vt.get(B),ai=E.state.lights;if(ht===!0&&(At===!0||T!==j)){const Ae=T===j&&B.id===W;K.setState(B,T,Ae)}let ge=!1,fn=!1;B.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==ai.state.version||G.isBatchedMesh&&Dt.batching===!1||!G.isBatchedMesh&&Dt.batching===!0||G.isBatchedMesh&&Dt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Dt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Dt.instancing===!1||!G.isInstancedMesh&&Dt.instancing===!0||G.isSkinnedMesh&&Dt.skinning===!1||!G.isSkinnedMesh&&Dt.skinning===!0||G.isInstancedMesh&&Dt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Dt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Dt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Dt.instancingMorph===!1&&G.morphTexture!==null||Dt.envMap!==Nt||B.fog===!0&&Dt.fog!==yt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==K.numPlanes||Dt.numIntersection!==K.numIntersection)||Dt.vertexAlphas!==Zt||Dt.vertexTangents!==le||Dt.morphTargets!==It||Dt.morphNormals!==ce||Dt.morphColors!==Ue||Dt.morphTargetsCount!==Qe||Dt.numLightProbeGrids!==Pl(E.state.lightProbeGridArray)?ge=!0:(Dt.outputColorSpace!==gt||Dt.toneMapping!==we)&&(fn=!0):(ge=!0,Dt.__version=B.version);let je=Dt.currentProgram;(ge===!0||fn===!0)&&(je=fn===!0?Cu(B,U,G,gt,we):us(B,U,G),F&&B.isNodeMaterial&&F.onUpdateProgram(B,je,Dt));let ta=!1,Zi=!1,pn=!1;const fe=je.getUniforms(),Ye=Dt.uniforms;if(xt.useProgram(je.program)&&(ta=!0,Zi=!0,pn=!0),B.id!==W&&(W=B.id,Zi=!0),ta||j!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),fe.setValue(O,"projectionMatrix",T.projectionMatrix),fe.setValue(O,"viewMatrix",T.matrixWorldInverse);const We=fe.map.cameraPosition;We!==void 0&&We.setValue(O,Jt.setFromMatrixPosition(T.matrixWorld)),Me.logarithmicDepthBuffer&&fe.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&fe.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,Zi=!0,pn=!0)}if(Dt.needsLights&&(ai.state.sunShadowMap.length>0&&fe.setValue(O,"sunShadowMap",ai.state.sunShadowMap,Yt),ai.state.directionalShadowMap.length>0&&fe.setValue(O,"directionalShadowMap",ai.state.directionalShadowMap,Yt),ai.state.spotShadowMap.length>0&&fe.setValue(O,"spotShadowMap",ai.state.spotShadowMap,Yt),ai.state.pointShadowMap.length>0&&fe.setValue(O,"pointShadowMap",ai.state.pointShadowMap,Yt)),G.isSkinnedMesh){fe.setOptional(O,G,"bindMatrix"),fe.setOptional(O,G,"bindMatrixInverse");const Ae=G.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),fe.setValue(O,"boneTexture",Ae.boneTexture,Yt))}G.isBatchedMesh&&(fe.setOptional(O,G,"batchingTexture"),fe.setValue(O,"batchingTexture",G._matricesTexture,Yt),fe.setOptional(O,G,"batchingIdTexture"),fe.setValue(O,"batchingIdTexture",G._indirectTexture,Yt),fe.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&fe.setValue(O,"batchingColorTexture",G._colorsTexture,Yt));const yi=H.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&J.update(G,H,je),(Zi||Dt.receiveShadow!==G.receiveShadow)&&(Dt.receiveShadow=G.receiveShadow,fe.setValue(O,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(Ye.envMapIntensity.value=U.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=kx()),Zi){if(fe.setValue(O,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&Lu(Ye,pn),yt&&B.fog===!0&&ut.refreshFogUniforms(Ye,yt),ut.refreshMaterialUniforms(Ye,B,bt,kt,E.state.transmissionRenderTarget[T.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){const Ae=_;let We=0;for(const zi of E.state.lightProbeGridArray)zi.texture!==null&&(Ae.textures[We]=zi.texture,Ae.min[We]=zi.boundingBox.min,Ae.max[We]=zi.boundingBox.max,Ae.resolution[We]=zi.resolution,We++);for(const zi in Ae)Ae[zi].length=We;Ye.probesSH.value=Ae.textures,Ye.probesMin.value=Ae.min,Ye.probesMax.value=Ae.max,Ye.probesResolution.value=Ae.resolution}Xa.upload(O,Ll(Dt),Ye,Yt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Xa.upload(O,Ll(Dt),Ye,Yt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&fe.setValue(O,"center",G.center),fe.setValue(O,"modelViewMatrix",G.modelViewMatrix),fe.setValue(O,"normalMatrix",G.normalMatrix),fe.setValue(O,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){const Ae=B.uniformsGroups;for(let We=0,zi=Ae.length;We<zi;We++){const Nl=Ae[We];Ot.update(Nl,je),Ot.bind(Nl,je)}}return je}function Lu(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Iu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(T,U,H){const B=Vt.get(T);B.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Vt.get(T.texture).__webglTexture=U,Vt.get(T.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){const H=Vt.get(T);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,H=0){st=T,X=U,z=H;let B=null,G=!1,yt=!1;if(T){const gt=Vt.get(T);if(gt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,gt.__webglFramebuffer),nt.copy(T.viewport),Rt.copy(T.scissor),Gt=T.scissorTest,xt.viewport(nt),xt.scissor(Rt),xt.setScissorTest(Gt),W=-1;return}else if(gt.__webglFramebuffer===void 0)Yt.setupRenderTarget(T);else if(gt.__hasExternalTextures)Yt.rebindTextures(T,Vt.get(T.texture).__webglTexture,Vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Zt=T.depthTexture;if(gt.__boundDepthTexture!==Zt){if(Zt!==null&&Vt.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(T)}}const Et=T.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(yt=!0);const Nt=Vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?B=Nt[U][H]:B=Nt[U],G=!0):T.samples>0&&Yt.useMultisampledRTT(T)===!1?B=Vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[H]:B=Nt,nt.copy(T.viewport),Rt.copy(T.scissor),Gt=T.scissorTest}else nt.copy(Wt).multiplyScalar(bt).floor(),Rt.copy(ie).multiplyScalar(bt).floor(),Gt=ae;if(H!==0&&(B=D),xt.bindFramebuffer(O.FRAMEBUFFER,B)&&xt.drawBuffers(T,B),xt.viewport(nt),xt.scissor(Rt),xt.setScissorTest(Gt),G){const gt=Vt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,gt.__webglTexture,H)}else if(yt){const gt=U;for(let Et=0;Et<T.textures.length;Et++){const Nt=Vt.get(T.textures[Et]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Et,Nt.__webglTexture,H,gt)}}else if(T!==null&&H!==0){const gt=Vt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gt.__webglTexture,H)}W=-1};function Dl(T){const U=Vt.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Me.textureFormatReadable(T.format),U.__typeReadable=Me.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,H,B,G,yt,Pt,gt=0){if(!(T&&T.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt],Array.isArray(Et)&&(Et=Et[0])),Et){xt.bindFramebuffer(O.FRAMEBUFFER,Et);try{const Nt=T.textures[gt],Zt=Nt.format,le=Nt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+gt);const It=Dl(Nt);if(It.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-B&&H>=0&&H<=T.height-G&&O.readPixels(U,H,B,G,lt.convert(Zt),lt.convert(le),yt)}finally{const Nt=st!==null?Vt.get(st).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,U,H,B,G,yt,Pt,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt],Array.isArray(Et)&&(Et=Et[0])),Et)if(U>=0&&U<=T.width-B&&H>=0&&H<=T.height-G){xt.bindFramebuffer(O.FRAMEBUFFER,Et);const Nt=T.textures[gt],Zt=Nt.format,le=Nt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+gt);const It=Dl(Nt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.bufferData(O.PIXEL_PACK_BUFFER,yt.byteLength,O.STREAM_READ),O.readPixels(U,H,B,G,lt.convert(Zt),lt.convert(le),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Ue=st!==null?Vt.get(st).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,Ue);const we=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await dd(O,we,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,yt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ce),O.deleteSync(we),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,H=0){const B=Math.pow(2,-H),G=Math.floor(T.image.width*B),yt=Math.floor(T.image.height*B),Pt=U!==null?U.x:0,gt=U!==null?U.y:0;Yt.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,H,0,0,Pt,gt,G,yt),xt.unbindTexture()},this.copyTextureToTexture=function(T,U,H=null,B=null,G=0,yt=0){let Pt,gt,Et,Nt,Zt,le,It,ce,Ue;const we=T.isCompressedTexture?T.mipmaps[yt]:T.image;if(H!==null)Pt=H.max.x-H.min.x,gt=H.max.y-H.min.y,Et=H.isBox3?H.max.z-H.min.z:1,Nt=H.min.x,Zt=H.min.y,le=H.isBox3?H.min.z:0;else{const fe=Math.pow(2,-G);Pt=Math.floor(we.width*fe),gt=Math.floor(we.height*fe),T.isDataArrayTexture?Et=we.depth:T.isData3DTexture?Et=Math.floor(we.depth*fe):Et=1,Nt=0,Zt=0,le=0}B!==null?(It=B.x,ce=B.y,Ue=B.z):(It=0,ce=0,Ue=0);const Se=lt.convert(U.format),Qe=lt.convert(U.type);let Dt;U.isData3DTexture?(Yt.setTexture3D(U,0),Dt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Yt.setTexture2DArray(U,0),Dt=O.TEXTURE_2D_ARRAY):(Yt.setTexture2D(U,0),Dt=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const ai=xt.getParameter(O.UNPACK_ROW_LENGTH),ge=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),fn=xt.getParameter(O.UNPACK_SKIP_PIXELS),je=xt.getParameter(O.UNPACK_SKIP_ROWS),ta=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,we.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Nt),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Zt),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,le);const Zi=T.isDataArrayTexture||T.isData3DTexture,pn=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const fe=Vt.get(T),Ye=Vt.get(U),yi=Vt.get(fe.__renderTarget),Ae=Vt.get(Ye.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,yi.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let We=0;We<Et;We++)Zi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.get(T).__webglTexture,G,le+We),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.get(U).__webglTexture,yt,Ue+We)),O.blitFramebuffer(Nt,Zt,Nt+Pt,Zt+gt,It,ce,It+Pt,ce+gt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Vt.has(T)){const fe=Vt.get(T),Ye=Vt.get(U);xt.bindFramebuffer(O.READ_FRAMEBUFFER,I),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let yi=0;yi<Et;yi++)Zi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fe.__webglTexture,G,le+yi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fe.__webglTexture,G),pn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ye.__webglTexture,yt,Ue+yi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ye.__webglTexture,yt),G!==0?O.blitFramebuffer(Nt,Zt,Nt+Pt,Zt+gt,It,ce,It+Pt,ce+gt,O.COLOR_BUFFER_BIT,O.NEAREST):pn?O.copyTexSubImage3D(Dt,yt,It,ce,Ue+yi,Nt,Zt,Pt,gt):O.copyTexSubImage2D(Dt,yt,It,ce,Nt,Zt,Pt,gt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else pn?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Dt,yt,It,ce,Ue,Pt,gt,Et,Se,Qe,we.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Dt,yt,It,ce,Ue,Pt,gt,Et,Se,we.data):O.texSubImage3D(Dt,yt,It,ce,Ue,Pt,gt,Et,Se,Qe,we):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,yt,It,ce,Pt,gt,Se,Qe,we.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,yt,It,ce,we.width,we.height,Se,we.data):O.texSubImage2D(O.TEXTURE_2D,yt,It,ce,Pt,gt,Se,Qe,we);xt.pixelStorei(O.UNPACK_ROW_LENGTH,ai),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,fn),xt.pixelStorei(O.UNPACK_SKIP_ROWS,je),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,ta),yt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Dt),xt.unbindTexture()},this.initRenderTarget=function(T){Vt.get(T).__webglFramebuffer===void 0&&Yt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Yt.setTextureCube(T,0):T.isData3DTexture?Yt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Yt.setTexture2DArray(T,0):Yt.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){X=0,z=0,st=null,xt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}function Vx(a,t=!1){const e=a[0].index!==null,i=new Set(Object.keys(a[0].attributes)),n=new Set(Object.keys(a[0].morphAttributes)),s={},r={},o=a[0].morphTargetsRelative,l=new Le;l.morphTargetsRelative=o;let c=0;for(let h=0;h<a.length;++h){const u=a[h];let d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==a[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let d=0;d<a.length;++d){const f=a[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=a[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Kc(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][d]);const p=Kc(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Kc(a){let t,e,i,n=-1,s=0;for(let c=0;c<a.length;++c){const h=a[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const r=new t(s),o=new Fe(r,e,i);let l=0;for(let c=0;c<a.length;++c){const h=a[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){const x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else r.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}const Qt=3400,_e=0,ot=(a,t,e)=>a<t?t:a>e?e:a,St=(a,t,e)=>a+(t-a)*e,wn=(a,t,e)=>{const i=ot((e-a)/(t-a),0,1);return i*i*(3-2*i)},Z=(a=0,t=1)=>a+Math.random()*(t-a),Gx=(a,t)=>Math.floor(Z(a,t+1)),fi=a=>a[Math.floor(Math.random()*a.length)],he=(a,t,e,i)=>Math.hypot(a-e,t-i);function Da(a,t,e=0){let i=Math.imul(a|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function Hx(a,t,e=0){const i=Math.floor(a),n=Math.floor(t),s=a-i,r=t-n,o=s*s*(3-2*s),l=r*r*(3-2*r),c=Da(i,n,e),h=Da(i+1,n,e),u=Da(i,n+1,e),d=Da(i+1,n+1,e);return St(St(c,h,o),St(u,d,o),l)}function Zs(a,t,e=4,i=0){let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=Hx(a*r,t*r,i+o*17)*s,r*=2.03,s*=.5;return n}const Wx=[{x:0,z:20,rx:720,rz:620,peak:84,seed:11,ridge:1},{x:30,z:-350,rx:430,rz:330,peak:44,seed:12,ridge:.5},{x:-880,z:140,rx:265,rz:215,peak:34,seed:21},{x:-60,z:-1080,rx:340,rz:285,peak:58,seed:31},{x:430,z:820,rx:195,rz:165,peak:17,seed:41},{x:590,z:760,rx:105,rz:90,peak:10,seed:42},{x:290,z:930,rx:85,rz:75,peak:8,seed:43},{x:790,z:210,rx:120,rz:95,peak:15,seed:51},{x:-440,z:-760,rx:85,rz:70,peak:9,seed:61}],Zc=[{id:"A",key:"airstrip",name:"AIRSTRIP",x:0,z:-430,r:62,start:"red",alt:22,type:"air"},{id:"B",key:"landing",name:"LANDING",x:-880,z:150,r:55,start:"blue",alt:12,type:"beach"},{id:"C",key:"harbor",name:"HARBOR",x:250,z:430,r:60,start:"neutral",alt:7,type:"port"},{id:"D",key:"outpost",name:"OUTPOST",x:450,z:70,r:56,start:"red",alt:26,type:"fort"},{id:"E",key:"reef",name:"REEF",x:430,z:820,r:58,start:"neutral",alt:6,type:"reef"},{id:"F",key:"carrier",name:"CARRIER",x:-1120,z:-220,r:70,start:"blue",alt:13,type:"carrier"}],Xx=[{x:0,z:-430,rx:245,rz:105,y:24,feather:.2},{x:250,z:400,rx:120,rz:95,y:7,feather:.25},{x:450,z:70,rx:105,rz:92,y:26,feather:.3},{x:-880,z:150,rx:115,rz:88,y:11,feather:.3},{x:430,z:820,rx:74,rz:60,y:5,feather:.35}];function qx(a,t,e){const i=Math.abs(a-e.x)/e.rx,n=Math.abs(t-e.z)/e.rz,s=Math.max(i,n);return 1-wn(1-e.feather,1+e.feather,s)}const Jc=new Map;function be(a,t){const e=(a|0)+":"+(t|0),i=Jc.get(e);if(i!==void 0)return i;let n=-20;for(const s of Wx){let r=(a-s.x)/s.rx,o=(t-s.z)/s.rz,l=Math.sqrt(r*r+o*o);const c=Math.atan2(o,r);l+=.075*Math.sin(c*3+s.seed)+.05*Math.sin(c*7+s.seed*2);const h=ot(1-l,0,1);h>0&&(n+=s.peak*Math.pow(h,1.35))}if(n>-8){const s=wn(-4,14,n),r=(Zs(a*.0075,t*.0075,4,7)-.48)*22+(Zs(a*.024,t*.024,3,3)-.5)*5;n+=r*s;const o=Math.exp(-Math.pow((a-40+Math.sin(t*.008)*120)/95,2))*wn(120,420,Math.abs(t))*0;n+=o}for(const s of Xx){const r=qx(a,t,s);r>0&&(n=St(n,s.y,r))}return Jc.set(e,n),n}function Yx(a,t,e=new A){const n=be(a-2.5,t),s=be(a+2.5,t),r=be(a,t-2.5),o=be(a,t+2.5);return e.set(n-s,2*2.5,r-o).normalize()}function $x(a,t,e,i){const n=new Lt,s=Zs(e*.045,i*.045,2,5);return a<-2?n.setHex(3885636):a<1.4?n.setHex(12562051):a<2.6?n.setHex(14075802):a>58?n.setHex(6052427):a>42?n.setHex(5660482):n.setHex(5662783),a>3&&a<45&&t>.42&&n.setHex(7039574),a>20&&t>.55&&n.setHex(6118480),n.offsetHSL((s-.5)*.035,(s-.5)*.1,(s-.5)*.09),n}const Qc=new de,jc=new vi,th=new Ke,eh=new A,ih=new A;class Ft{constructor(){this.geos=[],this.c=new Lt}add(t,e,i=[0,0,0],n=[0,0,0],s=[1,1,1]){let r=t.clone();if(th.set(n[0],n[1],n[2]),jc.setFromEuler(th),eh.set(i[0],i[1],i[2]),ih.set(s[0],s[1],s[2]),Qc.compose(eh,jc,ih),r.applyMatrix4(Qc),r.index){const c=r.toNonIndexed();r.dispose(),r=c}const o=r.attributes.position.count;this.c.set(e);const l=new Float32Array(o*3);for(let c=0;c<o;c++)l[c*3]=this.c.r,l[c*3+1]=this.c.g,l[c*3+2]=this.c.b;if(r.setAttribute("color",new Fe(l,3)),!r.attributes.uv){const c=new Float32Array(o*2);r.setAttribute("uv",new Fe(c,2))}return this.geos.push(r),this}box(t,e,i,n,s,r,o=[1,1,1]){return this.add(new De(t,e,i),n,s,r,o)}cyl(t,e,i,n,s,r,o){return this.add(new lr(t,e,i,n),s,r,o)}sphere(t,e,i,n=8,s=[1,1,1]){return this.add(new ze(t,n,Math.max(4,n>>1)),e,i,[0,0,0],s)}cone(t,e,i,n,s,r){return this.add(new cr(t,e,i),n,s,r)}torus(t,e,i,n,s){return this.add(new vl(t,e,5,10),i,n,s)}merge(){if(!this.geos.length)return null;const t=Vx(this.geos,!1);return this.geos.forEach(e=>e.dispose()),this.geos=[],t.computeBoundingSphere(),t}mesh(t,e=!0,i=!0){const n=this.merge();if(!n)return null;const s=new $t(n,t);return s.castShadow=e,s.receiveShadow=i,s}}function qt(a={}){return new Ie({vertexColors:!0,roughness:.72,metalness:.18,...a})}function sr(a={}){return new Ie({color:1386547,roughness:.12,metalness:.85,transparent:!0,opacity:.62,...a})}function Ee(a,t,e,i=1,n=1,s=0,r=0){const o=new De(a,t,e,2,2,2),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c),u=l.getY(c),d=l.getZ(c);const f=(u+t/2)/t;if(h*=St(1,i,f),d*=St(1,n,f),d<0&&(h+=s*f),r>0){const p=ot(1-Math.abs(h)/(a/2),0,1),x=ot(1-Math.abs(d)/(e/2),0,1);u+=p*x*r}l.setXYZ(c,h,u,d)}return o.computeVertexNormals(),o}function nh(a,t,e,i=1){const n=document.createElement("canvas");n.width=a,n.height=t;const s=n.getContext("2d");e(s,a,t);const r=new Yi(n);return r.wrapS=r.wrapT=as,r.repeat.set(i,i),r.anisotropy=4,r}function Kx(a){const t=navigator.userAgent,e=/iPhone|iPad|iPod/i.test(t)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,i=/Android/i.test(t),n=window.matchMedia("(pointer: coarse)").matches,s="ontouchstart"in window||navigator.maxTouchPoints>0,r=i||e||n&&s||/Mobile|Tablet/i.test(t);let o="Unknown GPU";try{const u=a.getContext(),d=u.getExtension("WEBGL_debug_renderer_info");d&&(o=u.getParameter(d.UNMASKED_RENDERER_WEBGL)||o)}catch{}const l=/Mali-4|Mali-T|Adreno 3|Adreno 4|PowerVR|SwiftShader|llvmpipe|Software/i.test(o);let c=r?l?"low":"medium":l?"low":"high";navigator.hardwareConcurrency>=8&&!r&&!l&&(c="high"),navigator.hardwareConcurrency<=4&&r&&(c="low"),a.capabilities&&a.capabilities.maxTextureSize<=4096&&r&&(c="low");let h="DESKTOP / PC";return i?h="ANDROID MOBILE":e?h="APPLE MOBILE":r&&(h="MOBILE BROWSER"),{mobile:r,touch:s,isAndroid:i,isIOS:e,coarse:n,gpu:o,preset:c,platform:h,cores:navigator.hardwareConcurrency||4,ram:navigator.deviceMemory||"—",dpr:window.devicePixelRatio,ua:t}}function Fs(a){return a=Math.max(0,a|0),String(Math.floor(a/60)).padStart(2,"0")+":"+String(a%60).padStart(2,"0")}const Ln=a=>a==="blue"?{base:4347234,base2:3490637,dark:2239280,accent:4956136,camo:3095874,metal:4869969}:{base:6833213,base2:5453103,dark:2892320,accent:15229263,camo:4272429,metal:4999751},$o=1776666,Ze=3817281,Ii=1452596;function pr(a,t,e,i,n,s,r=$o){a.cyl(n,n,s,12,r,[t,e,i],[0,0,Math.PI/2]),a.cyl(n*.52,n*.52,s+.06,8,6974824,[t,e,i],[0,0,Math.PI/2]);for(let o=0;o<4;o++){const l=o*Math.PI/2;a.box(n*.5,.06,s+.04,2895146,[t,e+Math.sin(l)*n*.5,i+Math.cos(l)*n*.5])}}function Zx(){const a=document.createElement("canvas");a.width=32,a.height=64;const t=a.getContext("2d");t.fillStyle="#242522",t.fillRect(0,0,32,64),t.fillStyle="#3a3b36";for(let i=0;i<64;i+=16)t.fillRect(2,i,28,9);t.fillStyle="#151614";for(let i=8;i<64;i+=16)t.fillRect(5,i,5,3),t.fillRect(22,i,5,3);const e=new Yi(a);return e.wrapS=e.wrapT=as,e.repeat.set(1,2),e}const Jx=Zx();function Qx(a){const t=Ln(a),e=new Ht,i=new Ft;i.add(Ee(3.3,.85,6.5,.96,.92,0),t.base,[0,1,0]),i.box(2.2,.42,5.2,t.dark,[0,.58,0]),i.add(Ee(3.05,.6,3.1,.82,.7,0,.06),t.base2,[0,1.55,-1.55],[-.13,0,0]),i.box(3.15,.55,2.4,t.base,[0,1.58,1.35]),i.box(2.7,.18,2.1,t.base2,[0,1.9,1.3]);for(let f=0;f<5;f++)i.box(2.2,.035,.08,t.dark,[0,2,.55+f*.32]);i.box(3.95,.16,6.6,t.base2,[0,1.42,0]),i.box(3.95,.5,.28,t.base2,[0,1.18,-3.2]);for(const f of[-1,1])i.box(.12,.55,4.6,t.base2,[f*1.85,1.15,.4]),i.box(.2,.9,1.5,t.dark,[f*1.62,1.85,1.95]),i.box(.5,.25,.8,t.camo,[f*1.6,2.15,1.2]);for(const f of[-1,1]){i.box(.68,.92,6.8,t.dark,[f*1.65,.7,0]);for(let p=0;p<6;p++)pr(i,f*1.65,.62,-2.4+p*.96,.38,.78);i.cyl(.42,.42,.5,10,t.dark,[f*1.65,1.15,-2.9],[0,0,Math.PI/2]),i.cyl(.42,.42,.5,10,t.dark,[f*1.65,1.15,2.9],[0,0,Math.PI/2])}for(const f of[-1,1])i.box(.28,.18,.1,16774354,[f*.95,1.28,-3.24]),i.box(.2,.2,.3,t.dark,[f*1.1,1.02,-3.28]),i.box(.1,.5,.1,t.metal,[f*1.35,1.15,3.3]);i.box(.16,.9,.16,2435625,[.9,2.4,2.2]);const n=i.mesh(qt());e.add(n);const s=[];for(const f of[-1,1]){const p=new $t(new De(.62,.78,6.55),new Ie({map:Jx,color:10132114,roughness:.95,metalness:.05}));p.position.set(f*1.65,.55,0),p.castShadow=!0,e.add(p),s.push(p)}const r=new Ht;r.position.set(0,1.92,.1);const o=new Ft;o.add(Ee(2.55,.72,2.9,.78,.74,.05,.05),t.base,[0,.42,0]),o.box(2.3,.45,1.6,t.base2,[0,.28,-1.42]),o.box(2,.3,.9,t.base,[0,.3,1.5]),o.box(1.9,.28,.55,t.base2,[0,.45,1.85]),o.add(Ee(2.2,.5,1,.75,.25,0),t.base2,[0,.4,-1.8],[.08,0,0]),o.cyl(.5,.55,.28,10,t.base2,[-.45,.88,.35]),o.cyl(.46,.46,.08,10,t.dark,[-.45,1.03,.35]),o.box(.5,.06,.3,t.dark,[-.45,1.09,.35]),o.cyl(.34,.34,.06,8,t.dark,[.55,.79,.2]),o.box(.07,.07,.95,Ze,[-.45,1.2,-.3]),o.box(.16,.16,.3,t.dark,[-.45,1.22,.1]),o.cyl(.05,.05,.5,6,Ze,[-.45,1.26,-.9],[Math.PI/2,0,0]);for(const f of[-1,1])for(let p=0;p<3;p++)o.cyl(.075,.075,.34,6,t.dark,[f*.9,.62,-.9-p*.16],[.6,0,0]);o.box(.035,1.1,.035,2040866,[.95,1.15,.9]),o.box(.035,.8,.035,2040866,[-.9,1.1,1]),o.box(1.25,.1,.06,t.accent,[0,.68,-1.85]),o.box(.55,.38,.05,t.dark,[.62,.34,1.76]),o.box(.35,.08,.06,14276292,[.62,.42,1.79]),o.box(.35,.08,.06,14276292,[.62,.3,1.79]);const l=o.mesh(qt());r.add(l);const c=new Ht;c.position.set(0,.42,-1.9);const h=new Ft;h.cyl(.105,.13,3.7,10,t.metal,[0,0,-1.8],[Math.PI/2,0,0]),h.cyl(.16,.16,.55,10,t.dark,[0,0,-3.55],[Math.PI/2,0,0]),h.box(.22,.22,.5,t.base2,[0,0,-.4]),h.box(.12,.12,.4,1975074,[0,.16,-2.3]);const u=h.mesh(qt());c.add(u),r.add(c),e.add(r);const d=new uu(16756832,0,30,2);return d.position.set(0,2.3,-5.2),e.add(d),e.userData.dims={w:3.9,h:2.9,l:7.2},{group:e,turret:r,barrel:c,tracks:s,muzzle:d,name:"M1A3 ABRAMS",type:"tank",role:"MBT",hp:900,speed:13,reverse:6,accel:5,seats:2,markerY:3.4,camOffset:[0,3.4,10],cockpit:[0,2.62,.5],exit:[0,1.2,3.8],weapon:{name:"120MM SMOOTHBORE",dmg:260,splash:8,cooldown:3.2,ammo:20,cal:"cannon"}}}function jx(a){const t=Ln(a),e=new Ht,i=new Ft;i.add(Ee(2.6,1.35,6.2,.9,.82,0,.05),t.base,[0,1.5,0]),i.add(Ee(2.4,.5,1.7,.85,.5,0),t.base2,[0,2.1,-2.35],[-.1,0,0]),i.box(2.65,.5,4.4,t.base2,[0,.9,0]),i.box(2.5,.16,5.9,t.dark,[0,2.18,0]),i.box(1.55,.42,.05,Ii,[0,1.85,-3],[-.13,0,0]);for(const o of[-1,1])i.box(.05,.36,1.2,Ii,[o*1.3,1.8,-1.75]),i.box(.06,.5,2.2,Ii,[o*1.32,1.62,.7]),i.box(.4,.3,.1,16773312,[o*.8,1.45,-3.12]),i.box(.07,.05,1.4,t.metal,[o*1.32,1.98,.7]),i.box(.4,.1,.7,t.camo,[o*1.05,2.3,1.6]);i.box(1.7,1.15,.12,t.base2,[0,1.5,3.15]),i.box(.05,1,.05,t.dark,[0,1.5,3.22]),i.box(2.1,.12,1.3,t.dark,[0,.55,3.55],[.35,0,0]),i.cyl(.38,.38,.06,8,t.dark,[0,2.3,-1.3]),i.cyl(.32,.32,.06,8,t.dark,[.7,2.3,.5]),i.box(.06,.5,.06,2106661,[-.8,2.7,-.8]);for(const o of[-1,1])for(let l=0;l<3;l++)pr(i,o*1.32,.62,-1.9+l*1.9,.58,.4);i.box(.12,.6,3.9,t.camo,[1.33,1.2,.2]),i.box(.12,.6,3.9,t.camo,[-1.33,1.2,.2]);const n=i.mesh(qt());e.add(n);const s=new Ht;s.position.set(0,2.3,-.8);const r=new Ft;return r.cyl(.42,.46,.24,8,t.base2,[0,.05,0]),r.box(.42,.34,.55,t.dark,[0,.3,-.1]),r.cyl(.055,.07,1.35,7,Ze,[0,.3,-1],[Math.PI/2,0,0]),r.box(.15,.12,.4,t.dark,[0,.3,.2]),r.sphere(.06,7128575,[.12,.38,-.55],5),s.add(r.mesh(qt())),e.add(s),e.userData.dims={w:2.9,h:2.6,l:6.7},{group:e,turret:s,name:"M1126 STRYKER",type:"apc",role:"APC",hp:460,speed:19,reverse:9,accel:8,seats:8,amphibious:!0,waterSpeed:1.7,markerY:3.2,camOffset:[0,3,9],cockpit:[0,2.35,-1.6],exit:[0,1.2,3.8],wheels:[],weapon:{name:"M2 .50 CAL",dmg:26,splash:0,cooldown:.11,ammo:400,cal:"mg"}}}function t1(a){const t=Ln(a),e=new Ht,i=new Ft;i.box(1.05,.35,5.6,t.dark,[0,.62,0]),i.box(2.35,1.25,2.1,t.base,[0,1.5,-1.85]),i.add(Ee(2.2,.35,.8,.9,.7,0),t.base2,[0,2.16,-2.55],[-.1,0,0]),i.box(1.95,.52,.05,Ii,[0,1.92,-2.92],[-.1,0,0]);for(const s of[-1,1])i.box(.05,.48,.95,Ii,[s*1.18,1.85,-1.9]),i.box(.18,.22,.1,16773312,[s*.78,1.2,-2.93]),i.box(.08,.9,.08,Ze,[s*1.18,1.35,-2.55]),i.box(.26,.14,.1,t.dark,[s*1.18,1.85,-2.55]),i.box(.5,.5,.5,t.camo,[s*1.22,.98,-1.2]);i.box(2.05,.12,2,t.dark,[0,2.12,-1.75]),i.box(2.4,.5,3.7,t.base2,[0,1.22,1.35]),i.box(2.3,.12,3.6,t.dark,[0,.95,1.35]),i.add(Ee(2.35,1.35,3.55,.92,.92,0),5068102,[0,2,1.35]);for(let s=0;s<4;s++)i.box(2.38,.04,.06,3751983,[0,1.5+s*.25,1.35]);for(const s of[-1,1])i.box(.1,.9,.1,t.metal,[s*1.13,1.45,-.2]),i.box(.1,.9,.1,t.metal,[s*1.13,1.45,2.9]),i.box(.06,1.2,.06,2435624,[s*1.16,2.7,2.9]);i.box(2.42,.08,.1,t.accent,[0,1.45,1.35]),i.box(.5,.3,.06,14210501,[.7,1.3,2.98]);for(const s of[-1,1])for(let r=0;r<3;r++)pr(i,s*1.12,.6,-2.2+r*1.85,.6,.38);i.cyl(.36,.36,.8,8,t.dark,[0,1.05,3.1]);const n=i.mesh(qt());return e.add(n),e.userData.dims={w:2.6,h:3,l:6.3},{group:e,turret:null,name:"M1083 MTV",type:"truck",role:"TRANSPORT",hp:260,speed:23,reverse:10,accel:9,seats:8,markerY:3.4,camOffset:[0,3.4,10],cockpit:[0,2,-1.8],exit:[1.8,1.2,0],weapon:{name:"M240B LMG",dmg:18,splash:0,cooldown:.1,ammo:300,cal:"mg"}}}function e1(a){const t=Ln(a),e=new Ht,i=new Ft;i.box(2,.35,3.4,t.base,[0,.88,0]),i.add(Ee(1.9,.35,1.2,.85,.9,0),t.base2,[0,1.15,-1.3]),i.box(1.4,.55,1.2,t.dark,[0,1.3,.2]),i.box(1.25,.5,.05,Ii,[0,1.42,-1.75],[-.18,0,0]),i.box(.55,.1,.55,t.dark,[0,1.05,-.1]);for(const r of[-1,1])i.box(.1,.5,.1,t.metal,[r*.9,1.35,-.6]),i.box(.08,1.2,.08,Ze,[r*.92,1.9,-.05]),i.box(.4,.15,.1,16773312,[r*.72,1,-1.9]);i.box(1.5,.08,.1,t.accent,[0,.98,1.65]);const n=new Ht;n.position.set(-.2,1.4,.55);const s=new Ft;s.cyl(.08,.09,.05,6,t.dark,[0,0,0]),s.cyl(.04,.05,1.15,6,Ze,[0,.12,-.55],[Math.PI/2,0,0]),s.box(.16,.14,.3,t.dark,[0,.12,-.05]),n.add(s.mesh(qt())),e.add(n);for(const r of[-1,1])for(const o of[-1.25,1.25])pr(i,r*1.02,.62,o,.5,.36);return e.add(i.mesh(qt())),e.userData.dims={w:2.4,h:2.1,l:4.4},{group:e,turret:n,name:"M-GATOR RECON",type:"buggy",role:"RECON",hp:170,speed:26,reverse:12,accel:12,seats:3,markerY:2.5,camOffset:[0,2.6,7],cockpit:[0,1.7,-.4],exit:[1.4,.8,0],weapon:{name:"M2 .50 CAL",dmg:24,splash:0,cooldown:.12,ammo:250,cal:"mg"}}}function zs(a,t="fighter"){const e=Ln(a),i=new Ht,n=new Ft,s=t==="bomber",r=t==="attack"||s;n.add(Ee(1.55,1.25,7.4,.7,.68,0,.12),e.base,[0,0,.4]),n.add(Ee(1.2,.9,3,.5,.35,0),e.base2,[0,-.02,-4.4]),n.add(Ee(.75,.55,1.6,.3,.2,0),e.base2,[0,-.02,-6]),n.cone(.28,1.1,8,e.dark,[0,-.02,-7.2],[-Math.PI/2,0,0]);const o=new $t(new ze(.62,12,8,0,Math.PI*2,0,Math.PI/2),sr({color:2835280,opacity:.55}));o.scale.set(.8,.85,1.9),o.position.set(0,.62,-2.1),i.add(o),n.box(.95,.12,1.2,e.dark,[0,.52,-1.2]),n.sphere(.18,11108960,[0,.45,-2.3],6,[1,1.1,1]),n.sphere(.21,3159600,[0,.52,-2.28],6,[1,.9,1.05]);const l=new ir;l.moveTo(0,2.6),l.lineTo(s?7.2:r?5.6:4.9,.4),l.lineTo(s?7.2:r?5.6:4.9,-.6),l.lineTo(0,-1.9),l.closePath();const c=new Ks(l,{depth:.16,bevelEnabled:!1});c.rotateX(-Math.PI/2),c.translate(0,.05,0);const h=new Ft;h.add(c,e.base,[0,0,.8]),h.box(4,.02,.12,e.accent,[2.4,.09,-.45],[0,-.18,0]);const u=h.mesh(qt());u.name="wingR",u.userData.detach="wingR";const d=new Ft,f=c.clone();f.scale(-1,1,1),d.add(f,e.base,[0,0,.8]),d.box(4,.02,.12,e.accent,[-2.4,.09,-.45],[0,.18,0]);const p=d.mesh(qt());p.name="wingL",p.userData.detach="wingL",i.add(u,p),n.box(.8,.16,2.4,e.base2,[.65,.1,-2],[0,0,.1]),n.box(.8,.16,2.4,e.base2,[-.65,.1,-2],[0,0,-.1]);const x=new Ft;for(const w of[-1,1])x.add(Ee(.12,1.5,1.7,.3,.4,0),e.base2,[w*.62,.9,2.4],[-.25,0,w*.35]),x.add(Ee(.1,.55,1.35,.6,.5,0),e.base2,[w*1.5,.1,2.9],[0,0,w*.1]);x.box(1.3,.1,1.6,e.base2,[0,.68,2.2]);const g=x.mesh(qt());g.name="tail",g.userData.detach="tail",i.add(g);for(const w of[-1,1])n.add(Ee(.55,.65,2.2,.8,.7,0),e.base2,[w*.9,-.1,-1]),n.box(.5,.45,.15,1119766,[w*.9,-.1,-2.1]);for(const w of[-1,1])n.cyl(.42,.48,1.1,10,e.metal,[w*.48,-.05,4.4],[Math.PI/2,0,0]),n.cyl(.34,.34,.2,10,1185044,[w*.48,-.05,4.98],[Math.PI/2,0,0]);if(s)for(const w of[-1,1])n.cyl(.5,.56,2.4,10,e.metal,[w*2.1,-.12,2.2],[Math.PI/2,0,0]),n.cyl(.4,.4,.25,10,1185044,[w*2.1,-.12,3.5],[Math.PI/2,0,0]),n.box(.2,.5,1.2,e.dark,[w*2.1,.15,2.2]);if(s){n.box(1.5,.45,3.2,1777694,[0,-.62,.7]);for(let w=0;w<4;w++)n.cyl(.14,.14,.85,6,10263180,[-.5+w*.33,-.78,.4],[Math.PI/2,0,0]),n.cone(.14,.3,6,9058864,[-.5+w*.33,-.78,-.05],[-Math.PI/2,0,0])}for(const w of[-1,1])for(let E=0;E<2;E++){const v=.2+E*1.2;n.box(.12,.25,1,e.dark,[w*2.3,-.18,v]),n.cyl(.11,.11,1.9,7,14211279,[w*2.3,-.34,v-.2],[Math.PI/2,0,0]),n.cone(.11,.4,7,11814202,[w*2.3,-.34,v-1.35],[-Math.PI/2,0,0]),n.box(.4,.04,.4,10132882,[w*2.3,-.34,v+.4])}if(r)for(const w of[-1,1])n.cyl(.24,.24,2.2,8,e.base2,[w*1.5,-.4,.2],[Math.PI/2,0,0]);const m=new $t(new ze(.09,6,4),new Be({color:16724770}));m.position.set(-4.85,.12,.2),p.add(m);const y=new $t(new ze(.09,6,4),new Be({color:3407718}));y.position.set(4.85,.12,.2),u.add(y);const M=new Ht,_=new Ft;_.box(.09,.75,.09,Ze,[0,-.75,-4.2]),_.cyl(.26,.26,.18,8,$o,[0,-1.15,-4.2],[0,0,Math.PI/2]);for(const w of[-1,1])_.box(.08,.65,.08,Ze,[w*.8,-.7,1.2]),_.cyl(.3,.3,.2,8,$o,[w*.8,-1.05,1.2],[0,0,Math.PI/2]);return M.add(_.mesh(qt())),i.add(M),n.box(1.15,.08,.35,14276812,[0,.3,1.25]),n.box(.55,.22,.05,e.dark,[0,-.35,-1]),i.add(n.mesh(qt())),s&&i.scale.setScalar(1.35),i.userData.dims={w:s?19.4:r?11.4:10,h:s?3.5:2.6,l:s?20:15},{group:i,gear:M,canopy:o,navL:m,navR:y,parts:{wingL:p,wingR:u,tail:g},name:s?"B-52 STRATOFORTRESS":r?"A-9 WARDEN":"F/A-27 VECTOR",type:"jet",role:s?"BOMBER":r?"ATTACK":"FIGHTER",hp:s?620:320,speed:s?82:95,maxSpeed:s?74:r?82:115,stall:s?30:34,accel:s?10:16,seats:1,markerY:s?4.2:3,camOffset:s?[0,9,24]:[0,5,15],cockpit:[0,.75,-2.15],exit:[0,1.3,0],detachables:[{name:"wingL",obj:p,threshold:.56},{name:"wingR",obj:u,threshold:.56},{name:"tail",obj:g,threshold:.3}],weapon:{name:s?"TAIL 20MM":"20MM CANNON",dmg:s?22:32,splash:1.4,cooldown:.085,ammo:500,cal:"cannon"},bombs:s?{name:"MK-82",count:8,dmg:150,splash:17,cooldown:6}:null}}function wu(a,t="transport"){const e=Ln(a),i=new Ht,n=new Ft;n.add(Ee(2.15,1.7,4.1,.82,.72,0,.08),e.base,[0,.35,-.4]),n.add(Ee(1.85,.8,1.9,.7,.4,0),e.base2,[0,.55,-2.5],[-.12,0,0]),n.sphere(.85,e.base2,[0,.5,-2.55],10,[.95,.8,.8]);const s=new $t(new ze(.92,12,8,0,Math.PI*2,0,Math.PI/2.2),sr({opacity:.5}));s.scale.set(1.02,1,1.15),s.position.set(0,.58,-2.7),i.add(s),n.box(1.75,.1,.8,e.dark,[0,1.18,-1.8]),n.cyl(.22,.34,4.8,8,e.base,[0,.55,3.9],[Math.PI/2,0,0]),n.add(Ee(.28,1.45,.9,.5,.8,0),e.base2,[0,.95,6.3],[-.2,0,0]),n.box(1.5,.12,.7,e.base2,[0,.45,6.2]),n.cyl(.05,.05,1.2,6,1842974,[0,2.05,6.4],[Math.PI/2,0,0]);for(const m of[-1,1])n.box(.1,.1,3.7,Ze,[m*.95,-1,-.2]),n.box(.09,.55,.09,Ze,[m*.72,-.72,-1.3]),n.box(.09,.55,.09,Ze,[m*.72,-.72,.9]),n.box(.14,.14,1,e.dark,[m*.95,-.98,-.9]);n.box(1.5,.62,2.1,e.base2,[0,1.35,.6]),n.cyl(.24,.28,.9,8,e.dark,[-.5,1.6,1.5],[Math.PI/2,0,0]),n.cyl(.24,.28,.9,8,e.dark,[.5,1.6,1.5],[Math.PI/2,0,0]);for(const m of[-1,1])n.box(.05,.8,1.5,2503482,[m*1.06,.55,.1]),n.box(.06,.75,1.1,sr({opacity:.5}).name||1714739,[m*1.08,.62,-1.2]),n.box(.12,.8,1.1,e.metal,[m*1.08,.18,-1.9]);for(const m of[-1,1]){n.box(.12,.18,1,e.dark,[m*1.15,-.1,.2]),n.cyl(.22,.22,1.2,8,e.dark,[m*1.35,-.3,.2],[Math.PI/2,0,0]);for(let y=0;y<4;y++)n.cyl(.045,.045,.15,5,1842202,[m*1.35+Math.cos(y)*.1,-.3+Math.sin(y)*.1,-.42],[Math.PI/2,0,0])}const r=new Ht;r.position.set(0,-.6,-2.45);const o=new Ft;o.cyl(.19,.21,.2,8,e.dark,[0,0,0]),o.box(.28,.24,.34,e.base2,[0,-.03,.04]),r.add(o.mesh(qt()));const l=new Ht;l.position.set(0,-.02,-.12);const c=new Ft;c.cyl(.045,.055,1.05,6,1777438,[0,0,-.55],[Math.PI/2,0,0]),c.cyl(.075,.075,.16,6,2764589,[0,0,-1.08],[Math.PI/2,0,0]),c.box(.1,.08,.18,2106660,[0,.08,-.2]),l.add(c.mesh(qt())),r.add(l),i.add(r);const h=new Ht;h.position.set(0,1.9,.4);const u=new Ft;u.cyl(.16,.2,.35,8,e.dark,[0,0,0]);for(let m=0;m<4;m++){const y=m*Math.PI/2;u.box(.16,.045,6.4,2501161,[Math.sin(y)*3.2,0,Math.cos(y)*3.2],[0,y,0]),u.box(.2,.06,.5,e.accent,[Math.sin(y)*5.7,.02,Math.cos(y)*5.7],[0,y,0])}h.add(u.mesh(qt())),i.add(h);const d=new Ht;d.position.set(.22,.95,6.55);const f=new Ft;for(let m=0;m<3;m++)f.box(.05,1.5,.16,2435368,[0,0,0],[m*Math.PI/3,0,0]);d.add(f.mesh(qt())),i.add(d);const p=new $t(new ze(.09,6,4),new Be({color:16724770}));p.position.set(1.1,.25,-1),i.add(p);const x=new $t(new ze(.09,6,4),new Be({color:3407718}));x.position.set(-1.1,.25,-1),i.add(x);const g=new $t(new ze(.07,6,4),new Be({color:16733491}));return g.position.set(0,1.72,1),i.add(g),i.add(n.mesh(qt())),i.userData.dims={w:3,h:3.4,l:12},{group:i,rotor:h,tailRotor:d,glass:s,beacon:g,turret:r,barrel:l,parts:{rotor:h,tailRotor:d,glass:s},name:"UH-60 BLACKHAWK",type:"heli",role:"TRANSPORT",hp:380,speed:48,accel:9,seats:6,markerY:3.8,camOffset:[0,4.2,15],cockpit:[0,1,-2.4],exit:[2,1,0],detachables:[{name:"tailRotor",obj:d,threshold:.42},{name:"rotor",obj:h,threshold:.16}],weapon:{name:"M134 MINIGUN",dmg:20,splash:0,cooldown:.07,ammo:600,cal:"mg"},rockets:{name:"HYDRA 70",count:12,dmg:62,splash:7,cooldown:1.1}}}function Tu(a,t="patrol"){const e=Ln(a),i=new Ht,n=new Ft,s=t==="landing";let r=null;if(s){n.add(Ee(7.2,2,19.6,.92,.72,0,.2),e.base,[0,1,0]),n.box(6.8,.55,17.8,e.base2,[0,1.62,.2]),n.box(6.1,.22,13.2,e.dark,[0,1.95,1.6]),n.box(6.3,.55,.8,e.base2,[0,2,-5.4]),r=new Ht,r.position.set(0,1.45,-9.5);const o=new Ft;o.box(5.9,.26,4.8,e.dark,[0,-.22,-2.15],[-.34,0,0]),o.box(6,.07,.32,e.accent,[0,-.62,-4.28],[-.34,0,0]);for(const l of[-1,1])o.box(.16,.55,.16,e.metal,[l*2.75,.25,-.4]),o.box(.1,.1,4.1,e.metal,[l*2.75,.5,-2.2],[-.34,0,0]);r.add(o.mesh(qt())),i.add(r),n.box(5.6,2.5,4.4,e.base,[0,3.15,7]),n.box(5,1.05,.18,Ii,[0,3.65,4.75]);for(const l of[-1,1])n.box(.16,.9,1.6,Ii,[l*2.72,3.55,6.2]);n.box(5.9,.2,4.8,e.base2,[0,4.48,7]),n.cyl(.06,.07,3.4,5,Ze,[1.8,6.1,7.4]),n.box(.22,.18,.22,e.dark,[1.8,7.9,7.4]);for(const l of[-1,1]){n.box(.34,1,15.4,e.base2,[l*3.45,2.22,.6]),n.box(.12,.12,15.4,e.metal,[l*3.45,2.85,.6]);for(let c=0;c<8;c++)n.box(.1,.75,.1,e.metal,[l*3.45,2.5,-6.8+c*2.1]);n.box(.6,.35,2,e.base2,[l*2.9,2.45,-4.9])}for(let l=0;l<7;l++)n.box(5.9,.05,.09,7041128,[0,2.08,-4.6+l*2]);n.box(5,.3,1,e.base2,[0,2,11.2],[.12,0,0]);for(const l of[-1,1])n.cyl(.45,.45,1,8,Ze,[l*2.2,.45,10.4],[Math.PI/2,0,0]),n.box(.7,.7,.5,e.dark,[l*2.2,.45,11.1]);n.cyl(.3,.35,.24,8,e.base2,[0,4.7,5.7]),n.cyl(.05,.06,1.2,6,Ze,[0,4.95,4.9],[Math.PI/2,0,0])}else{n.add(Ee(2.6,.9,8.2,.78,.5,0),e.base,[0,.45,.6]),n.add(Ee(1.8,.8,3,.7,.55,0),e.base2,[0,.78,-3.3]),n.box(2.2,.5,2.8,e.base,[0,1.2,.3]),n.box(1.65,.68,1.55,e.base2,[0,1.72,.2]),n.box(1.35,.42,.06,Ii,[0,1.85,-.58],[-.1,0,0]);for(const c of[-1,1])n.box(.06,.4,.9,Ii,[c*.85,1.8,.25]);n.box(1.9,.1,1.9,e.base2,[0,2.12,.3]),n.cyl(.05,.05,2.2,5,Ze,[.5,2.7,.4]),n.cyl(.14,.14,.16,8,e.dark,[.5,3.6,.4]),n.box(2.4,.12,.3,e.accent,[0,.75,3.5]),n.box(.9,.55,.9,e.dark,[0,1.02,3.3]),n.box(.25,.5,.6,2239020,[0,1.45,3.3]);for(const c of[-1,1])n.box(.12,1,.12,Ze,[c*1.05,1.15,3]);n.cyl(.38,.42,.28,8,e.base2,[0,1.35,-1.9]),n.cyl(.05,.06,1.5,6,Ze,[0,1.5,-2.7],[Math.PI/2,0,0]),n.box(.18,.18,.3,e.dark,[0,1.45,-2.05]);for(let c=0;c<5;c++)n.box(1.2,.04,.6,15000018,[0,.95+c*.01,-1-c*.15]);n.box(2.3,.05,.8,2767418,[0,1.05,-2.25]);const o=new $t(new ze(.07,6,4),new Be({color:16724770}));o.position.set(1.2,1.1,-.4),i.add(o);const l=new $t(new ze(.07,6,4),new Be({color:3407718}));l.position.set(-1.2,1.1,-.4),i.add(l)}return i.add(n.mesh(qt())),i.userData.dims={w:s?7.4:2.8,h:s?5:2.6,l:s?21:8.8},{group:i,ramp:r,landing:s,variant:s?"landing":"patrol",name:s?"LCU-9 LANDING CRAFT":"CB-90 PATROL BOAT",type:"boat",role:s?"LANDING":"NAVAL",hp:s?650:300,speed:s?16:28,accel:s?3.5:4,seats:s?14:4,cargoMax:s?3:0,markerY:s?4.6:3,camOffset:s?[0,8,22]:[0,4.5,13],cockpit:s?[0,4.2,6.4]:[0,2.2,.5],exit:s?[0,2.2,4.2]:[0,1.3,1.5],weapon:{name:s?"12.7MM DECK MG":"12.7MM NAVAL MG",dmg:24,splash:0,cooldown:.11,ammo:400,cal:"mg"}}}function i1(a){a.traverse(t=>{t.isMesh&&t.material&&t.material.color&&!t.material.transparent&&(t.material=t.material.clone(),t.material.color.multiplyScalar(.22),t.material.roughness=.95,t.material.metalness=.05)})}function n1(){const a=new Ft;a.cyl(.15,.26,6.6,7,6967863,[0,3.3,0]);for(let i=0;i<5;i++)a.cyl(.24-i*.03,.27-i*.03,.42,7,6113586,[0,.4+i*1.25,0]);const t=a.merge(),e=new Ft;for(let i=0;i<8;i++){const n=i*Math.PI/4,s=2.8+i%3*.4;e.box(.5,.06,s,i%2?4156210:5012027,[Math.sin(n)*s*.42,-.18-i%2*.18,Math.cos(n)*s*.42],[.28*Math.cos(n),n,-.28*Math.sin(n)]),e.box(.18,.04,s*.7,5999167,[Math.sin(n)*s*.3,.1,Math.cos(n)*s*.3],[.5*Math.cos(n),n,-.5*Math.sin(n)])}for(let i=0;i<3;i++)e.sphere(.16,9071410,[Math.sin(i*2)*.25,-.2,Math.cos(i*2)*.25],5);return{trunk:t,leaves:e.merge()}}function s1(){const a=new fl(1,0),t=a.attributes.position;for(let e=0;e<t.count;e++){const i=.72+Math.random()*.6;t.setXYZ(e,t.getX(e)*i,t.getY(e)*i*.7,t.getZ(e)*i)}return a.computeVertexNormals(),a}function Kr(a){const t=new Ft,e=[9067068,4152680,7040850,9202495],i=e[Math.floor(Math.random()*e.length)];t.box(2.4,2.5,6,i,[0,1.25,0]);for(let n=0;n<12;n++)t.box(.06,2.3,.08,3092266,[-1.18,1.25,-2.7+n*.48]);return t.box(2.42,.12,6.02,3815987,[0,2.46,0]),t.box(.5,.4,.08,14341826,[0,1.4,-3.02]),t.mesh(qt())}const Q={concrete:10197644,concrete2:8355700,darkCon:6250843,metal:5858154,metal2:4344657,green:4938313,green2:3753530,sand:10325606,rust:8014646,white:14144708,red:11946555,yellow:12032837,black:2106146,wood:7164725};function cn(a,t,e,i,n=[0,0,0]){const s=new $t(new De(a,t,e),sr({opacity:.55}));return s.position.set(i[0],i[1],i[2]),s.rotation.set(n[0],n[1],n[2]),s.castShadow=!1,s.receiveShadow=!0,s}function Qs(a,t,e,i,n,s,r={}){const o=r.thickness??.32,l=r.overhang??.7,c=r.gableOverhang??Math.min(l,.22),h=!!r.ridgeAlongZ,u=h?t:e,d=h?e:t,f=u/2,p=Math.atan2(i,f),x=Math.hypot(f,i)+l,g=n,m=r.gableColor??s;if(h){const y=Math.cos(p)*x/2+Math.sin(p)*o/2,M=i-Math.sin(p)*x/2+Math.cos(p)*o/2;if(a.box(x,o,d+c*2,s,[y,g+M,0],[0,0,-p]),a.box(x,o,d+c*2,s,[-y,g+M,0],[0,0,p]),a.box(.8,o*.9,d+c*2,r.ridgeColor??s,[0,g+i+o*.35,0]),r.fascia!==!1){const E=f+Math.cos(p)*l,v=g-Math.sin(p)*l+o*.25;a.box(.18,o*1.5,d+c*2,r.fasciaColor??s,[E,v,0]),a.box(.18,o*1.5,d+c*2,r.fasciaColor??s,[-E,v,0])}const _=new ir;_.moveTo(-f,0),_.lineTo(f,0),_.lineTo(0,i),_.closePath();const w=new Ks(_,{depth:.34,bevelEnabled:!1});if(w.translate(0,0,-.17),a.add(w,m,[0,g,e/2-.17],[0,0,0]),a.add(w,m,[0,g,-e/2+.17],[0,0,0]),r.bargeboard!==!1){const E=x-.1,v=i-Math.sin(p)*x/2,S=Math.cos(p)*x/2,P=r.bargeColor??r.fasciaColor??s;for(const R of[-1,1])a.box(E,.24,.14,P,[S,g+v,R*(e/2+c)],[0,0,-p]),a.box(E,.24,.14,P,[-S,g+v,R*(e/2+c)],[0,0,p])}}else{const y=i-Math.sin(p)*x/2+Math.cos(p)*o/2,M=Math.cos(p)*x/2+Math.sin(p)*o/2;if(a.box(d+c*2,o,x,s,[0,g+y,M],[p,0,0]),a.box(d+c*2,o,x,s,[0,g+y,-M],[-p,0,0]),a.box(d+c*2,o*.9,.8,r.ridgeColor??s,[0,g+i+o*.35,0]),r.fascia!==!1){const E=f+Math.cos(p)*l,v=g-Math.sin(p)*l+o*.25;a.box(d+c*2,o*1.5,.18,r.fasciaColor??s,[0,v,E]),a.box(d+c*2,o*1.5,.18,r.fasciaColor??s,[0,v,-E])}const _=new ir;_.moveTo(-f,0),_.lineTo(f,0),_.lineTo(0,i),_.closePath();const w=new Ks(_,{depth:.34,bevelEnabled:!1});if(w.translate(0,0,-.17),a.add(w,m,[t/2-.17,g,0],[0,Math.PI/2,0]),a.add(w,m,[-t/2+.17,g,0],[0,Math.PI/2,0]),r.bargeboard!==!1){const E=x-.1,v=i-Math.sin(p)*x/2,S=Math.cos(p)*x/2,P=r.bargeColor??r.fasciaColor??s;for(const R of[-1,1])a.box(.14,.24,E,P,[R*(t/2+c),g+v,S],[p,0,0]),a.box(.14,.24,E,P,[R*(t/2+c),g+v,-S],[-p,0,0])}}}function Zr(a,t,e,i=0,n="blue"){const s=new Ht;s.position.set(t,0,e),s.rotation.y=i;const r=24,o=30,l=8,c=new Ft;c.box(r+3,.35,o+3,Q.concrete2,[0,.18,0]),c.box(r,.22,o,Q.darkCon,[0,.36,0]),c.box(r-3,.1,o-2,4870219,[0,.5,0]),c.box(.7,l,o,Q.green2,[-r/2,l/2,0]),c.box(.7,l,o,Q.green2,[r/2,l/2,0]),c.box(r,l,.7,Q.green,[0,l/2,-o/2]),c.box(4.2,l,.7,Q.green,[-r/2+2.1,l/2,o/2]),c.box(4.2,l,.7,Q.green,[r/2-2.1,l/2,o/2]),c.box(r-8.4,1.1,.7,Q.green,[0,l-.55,o/2]);const h=r/2+.5;for(let d=0;d<9;d++){const f=-Math.PI/2+d/9*Math.PI,p=-Math.PI/2+(d+1)/9*Math.PI,x=(f+p)/2,g=h*(p-f)*1.05;c.box(g,.34,o+1.6,d%2?4674122:5200464,[Math.sin(x)*h,l+Math.cos(x)*h,0],[0,0,-x])}for(const d of[-o/2+2,0,o/2-2])for(let f=0;f<8;f++){const p=-Math.PI/2+f/8*Math.PI;c.box(.25,1,.35,Q.metal2,[Math.sin(p)*h,l+Math.cos(p)*h,d],[0,0,-p])}c.box(r+1,.6,.8,Q.metal2,[0,l+.2,o/2]),c.box(.8,l,.8,Q.yellow,[-r/2+1,l/2,o/2+.1]),c.box(.8,l,.8,Q.yellow,[r/2-1,l/2,o/2+.1]),c.box(2.2,l-1.4,.2,2304549,[r/2-6,(l-1.4)/2+.3,o/2+.2]);for(let d=0;d<8;d++)c.box(1.1,.35,.12,d%2?Q.black:Q.yellow,[-r/2+2+d*2.2,l+.2,o/2+.35]);c.box(3,.15,8,15786928,[0,l-.6,-2]);const u=c.mesh(qt({side:ii}));return s.add(u),s.add(cn(6,1.6,.2,[-r/2+6.5,l-1.4,o/2-.3])),a.addBuilding(s,{x:t,z:e,rot:i,hw:r/2+1,hd:o/2+1,hp:850,radius:20,name:"AIRCRAFT HANGAR"}),s}function a1(a,t,e,i=0){const n=new Ht;n.position.set(t,0,e),n.rotation.y=i;const s=new Ft;s.box(9,.5,9,Q.concrete2,[0,.25,0]),s.box(7,12,7,Q.concrete,[0,6.2,0]),s.box(7.4,.4,7.4,Q.concrete2,[0,12.3,0]),s.box(5.5,4,5.5,Q.concrete,[0,14.4,0]);for(const d of[-1,1])for(const f of[-1,1])s.box(.24,12,.24,Q.concrete2,[d*3.42,6.2,f*3.42]);for(const d of[3.4,7,9.6])s.box(7.1,.16,7.1,Q.concrete2,[0,d,0]);for(const d of[8.4,10.6])s.box(2.6,.9,.12,2832956,[0,d,3.52]),s.box(2.76,.1,.18,9408644,[0,d+.52,3.54]),s.box(2.76,.1,.18,9408644,[0,d-.52,3.54]),s.box(.12,.9,.12,2832956,[1.4,d,3.52]),s.box(.12,.9,.12,2832956,[-1.4,d,3.52]),s.box(.12,.12,.12,2832956,[3.52,d,0]),s.box(.12,.12,.12,2832956,[-3.52,d,0]);s.box(1.8,2.8,.16,3817534,[0,1.4,3.54]),s.box(2.2,.16,.5,Q.concrete2,[0,2.9,3.62]),s.box(2.4,.55,.12,3029562,[0,3.9,3.6]),s.box(2,.1,.14,Q.white,[0,3.98,3.66]),s.box(9.6,.4,9.6,Q.metal2,[0,16.7,0]),s.box(9.4,.7,9.4,Q.concrete,[0,17.25,0]),s.box(9.4,.7,9.4,Q.metal2,[0,20.15,0]),s.box(9.2,.1,9.2,2830896,[0,17,0]);for(const d of[-1,1])for(const f of[-1,1])s.box(.55,3.6,.55,Q.metal2,[d*4.42,18.7,f*4.42]);for(let d=-2;d<=2;d++){const f=d*1.72;s.box(.14,2.2,.2,Q.metal,[f,18.7,4.5]),s.box(.14,2.2,.2,Q.metal,[f,18.7,-4.5]),s.box(.2,2.2,.14,Q.metal,[4.5,18.7,f]),s.box(.2,2.2,.14,Q.metal,[-4.5,18.7,f])}s.box(2.4,.75,.8,4147271,[0,17.6,2.9]),s.box(1.2,.08,.5,8376575,[0,17.98,2.9]),s.box(1.5,.08,1.5,15786928,[0,20,0]),s.box(9.9,.4,9.9,Q.concrete2,[0,20.6,0]);for(const d of[-1,1])s.box(.12,1,9.5,Q.metal,[d*4.8,21.1,0]),s.box(9.5,1,.12,Q.metal,[0,21.1,d*4.8]);s.cyl(.22,.3,13,6,Q.metal,[0,27,0]),s.cyl(.1,.12,8,5,Q.metal2,[0,36,0]),s.box(3.2,.25,.25,Q.metal,[0,33,0]),s.box(.15,.15,3.2,Q.metal,[0,30.5,0]),s.box(2.4,1.4,2.4,Q.metal2,[0,22.2,-2.2]),s.box(.55,.4,2.4,Q.metal,[0,23.4,-2.2]);const r=14,o=11.6/r,l=.78,c=Math.atan2(11.6,l*r);for(let d=0;d<r;d++){const f=.4+o*(d+.5),p=12.4-d*l;s.box(2.2,.16,.84,Q.metal,[4.7,f,p]),s.box(.07,.95,.07,Q.metal,[5.72,f+.5,p])}s.box(.22,.38,16.1,Q.metal2,[3.66,6.2,7.1],[c,0,0]),s.box(.22,.38,16.1,Q.metal2,[5.74,6.2,7.1],[c,0,0]),s.box(.08,.08,16.1,Q.metal,[5.74,7.2,7.1],[c,0,0]);const h=s.mesh(qt());n.add(h);for(const[d,f,p]of[[1,0,0],[-1,0,0],[0,1,Math.PI/2],[0,-1,Math.PI/2]]){const x=cn(8.8,2.2,.18,[d*4.5,18.7,f*4.5],[0,p,0]);n.add(x)}const u=new $t(new ze(1.6,14,7,0,Math.PI*2,0,Math.PI/2.7),new Ie({color:13224120,side:ii,roughness:.6}));return u.rotation.x=-1.1,u.position.set(2.6,22.4,0),n.add(u),a.addBuilding(n,{x:t,z:e,rot:i,hw:5,hd:5,hp:700,radius:12,name:"CONTROL TOWER"}),n}function sh(a,t,e,i=0,n=1){const s=new Ht;s.position.set(t,0,e),s.rotation.y=i,s.scale.setScalar(n);const r=new Ft,o=22,l=14,c=7;r.box(o+2,.5,l+2,Q.concrete2,[0,.25,0]),r.box(o,c,l,6975076,[0,c/2,0]),Qs(r,o,l,2.7,c,6581088,{thickness:.3,overhang:.7,gableColor:6975076,ridgeColor:5331023,fasciaColor:10132108,bargeColor:9409416});for(let u=0;u<8;u++){const d=-o/2+1.6+u*2.7;r.box(.1,.05,Math.hypot(l/2,2.7)+.5,4673094,[d,c+1.62,l*.27],[Math.atan2(2.7,l/2),0,0]),r.box(.1,.05,Math.hypot(l/2,2.7)+.5,4673094,[d,c+1.62,-l*.27],[-Math.atan2(2.7,l/2),0,0])}for(let u=0;u<10;u++)r.box(.2,c-.5,.15,5922645,[-o/2+1+u*2.2,c/2,l/2+.05]);for(let u=0;u<2;u++){r.box(4.4,4.4,.18,4080965,[-5.5+u*11,2.4,l/2+.1]);for(let d=0;d<7;d++)r.box(4.2,.1,.22,5857376,[-5.5+u*11,.7+d*.55,l/2+.2]);r.box(4.8,.5,.3,Q.yellow,[-5.5+u*11,4.9,l/2+.12])}r.box(o-2,.8,.2,Q.metal2,[0,5.8,l/2+.1]);for(let u=0;u<4;u++)r.box(1.2,.7,.1,2896693,[-6+u*4,6.2,l/2+.2]);r.box(2.8,3.1,.2,4015172,[o/2-4,1.8,l/2+.15]),r.cyl(.3,.3,5,6,Q.metal,[o/2+.2,4,-3]),r.box(1.4,1.2,1,Q.concrete,[-o/2+3,c-.5,2]),r.box(.14,1.3,5.2,3029562,[o/2+.06,c+1.15,0]),r.box(.16,.14,4.4,Q.white,[o/2+.15,c+1.45,0]),r.box(.16,.14,3.2,Q.white,[o/2+.15,c+1.1,0]);const h=r.mesh(qt());return s.add(h),s.add(cn(3,1.1,.2,[-o/2-.05,4.2,0],[0,Math.PI/2,0])),a.addBuilding(s,{x:t,z:e,rot:i,hw:(o/2+1)*n,hd:(l/2+1)*n,hp:600,radius:18,name:"HARBOR WAREHOUSE"}),s}function Na(a,t,e,i=0){const n=new Ht;n.position.set(t,0,e),n.rotation.y=i;const s=new Ft,r=17,o=9,l=4.4;s.box(r+2,.45,o+2,Q.concrete2,[0,.22,0]),s.box(r,l,o,8026216,[0,l/2,0]),Qs(s,r,o,3,l,7170904,{thickness:.32,overhang:.5,gableColor:8026216,ridgeColor:5593163,fasciaColor:10131333,bargeColor:10131333});for(let h=0;h<6;h++){const u=-r/2+2+h*2.9;s.box(.09,.05,Math.hypot(o/2,3)+.3,4868930,[u,l+1.65,o*.25],[Math.atan2(3,o/2),0,0]),s.box(.09,.05,Math.hypot(o/2,3)+.3,4868930,[u,l+1.65,-o*.25],[-Math.atan2(3,o/2),0,0])}for(let h=0;h<5;h++)s.box(1.5,1.2,.18,2306612,[-6+h*3,2.4,o/2+.05]),s.box(1.7,.12,.3,Q.white,[-6+h*3,1.7,o/2+.12]),s.box(.12,1.35,.25,2896693,[-6+h*3,2.4,o/2+.13]);s.box(1.5,3,.18,3817534,[0,1.5,o/2+.07]),s.box(2,.2,.8,Q.concrete,[0,.3,o/2+.5]),s.box(1.2,.7,.7,9079676,[r/2-2,l+.8,0]),s.cyl(.16,.16,4,5,Q.metal,[r/2-.6,l+1.6,-3]),s.box(2.2,.5,.7,4869959,[-r/2+2,l+.8,1.5]),s.box(2.2,.16,.6,Q.concrete2,[0,.1,o/2+.8]);for(const h of[-1,1])for(const u of[-2.2,2.2])s.box(.14,1.1,1.3,2306612,[h*(r/2+.02),2.55,u]),s.box(.2,.1,1.55,10329485,[h*(r/2+.03),2.05,u]),s.box(.2,.1,1.55,10329485,[h*(r/2+.03),3.05,u]),s.box(.2,1.2,.1,10329485,[h*(r/2+.03),2.55,u-.7]),s.box(.2,1.2,.1,10329485,[h*(r/2+.03),2.55,u+.7]);s.box(.16,2.7,1.3,3817534,[r/2+.03,1.35,0]),s.box(.9,.12,1.8,4934980,[r/2+.45,3,0]);for(const h of[-1,1])for(const u of[-1,1])s.cyl(.11,.11,4.2,6,5067080,[h*(r/2-.35),2.1,u*(o/2-.2)]);const c=s.mesh(qt());return n.add(c),a.addBuilding(n,{x:t,z:e,rot:i,hw:r/2+1,hd:o/2+1,hp:450,radius:13,name:"BARRACKS"}),n}function yn(a,t,e,i=0,n=1){const s=new Ht;s.position.set(t,0,e),s.rotation.y=i,s.scale.setScalar(n);const r=new Ft;r.box(4.9,.14,7.9,Q.darkCon,[0,.07,0]),r.box(4.2,2.15,7.2,7039569,[0,1.08,0]);for(let l=0;l<6;l++)r.box(.07,2.05,.07,5659458,[0,1.1,-3.3+l*1.32]);for(const l of[-1,1])for(const c of[-1,1])r.box(.12,2.2,.12,5199166,[l*2.05,1.1,c*3.55]);r.box(4.35,.2,7.35,5593669,[0,2.15,0]),Qs(r,4.2,7.2,1.35,2.24,6844495,{ridgeAlongZ:!0,thickness:.16,overhang:.55,gableColor:7039569,ridgeColor:4869948,fascia:!1}),r.box(1.5,1.9,.16,2830119,[0,1,3.62]),r.box(1.66,.12,.22,5659458,[0,2,3.64]),r.box(.12,2,.22,5659458,[-.83,1,3.64]),r.box(.12,2,.22,5659458,[.83,1,3.64]),r.box(2.2,.13,.15,Q.white,[0,1.55,3.73]),r.box(.12,.55,.15,Q.red,[-.35,1.65,3.74]),r.box(.45,.13,.15,Q.red,[-.35,1.65,3.74]),r.box(.35,.55,.2,Q.metal,[2.1,1.4,3.4]);const o=r.mesh(qt());return s.add(o),a.addBuilding(s,{x:t,z:e,rot:i,hw:2.6*n,hd:4.1*n,hp:120,radius:7,name:"FIELD TENT"}),s}function _n(a,t,e,i=0){const n=new Ht;n.position.set(t,0,e),n.rotation.y=i;const s=new Ft;s.box(5,.4,5,Q.concrete2,[0,.2,0]);for(const o of[-1,1])for(const l of[-1,1])s.box(.32,8,.32,Q.wood,[o*1.7,4,l*1.7]),s.box(.12,.12,4.2,Q.wood,[o*1.7,5.2,0],[0,0,.5]);s.box(4.2,.3,4.2,Q.wood,[0,8,0]),s.box(4,.14,4,Q.metal2,[0,8.2,0]),s.box(4,.2,4,Q.wood,[0,8.25,0]),s.box(3.6,.5,3.6,6053967,[0,8.6,0]),s.box(3.6,.5,3.6,6053967,[0,10.6,0]);for(const o of[-1,1])for(const l of[-1,1])s.box(.22,2.5,.22,5067331,[o*1.68,9.6,l*1.68]);Qs(s,4.2,4.2,.95,10.85,5922642,{thickness:.18,overhang:.28,gableOverhang:.12,gableColor:6053967,ridgeColor:4146236,fasciaColor:7040865,bargeColor:7040865});for(let o=0;o<5;o++)for(const l of[-1,1])s.box(.62,.3,.4,Q.sand,[-1.55+o*.78,8.4,l*1.95]),s.box(.4,.3,.62,Q.sand,[l*1.95,8.4,-1.55+o*.78]),s.box(.62,.28,.4,Q.sand,[-1.55+o*.78,8.68,l*1.95]),s.box(.4,.28,.62,Q.sand,[l*1.95,8.68,-1.55+o*.78]);s.box(.15,8,.15,Q.metal,[2.6,4,1.5]);for(let o=0;o<10;o++)s.box(1.3,.12,.25,Q.metal,[2.6,1+o*.72,1.5]);s.box(.1,2.4,.1,Q.metal,[1.8,11,1.8]);const r=s.mesh(qt());return n.add(r),n.add(cn(2.9,1.3,.15,[0,9.6,1.78])),n.add(cn(.15,1.3,2.9,[1.78,9.6,0])),n.add(cn(2.9,1.3,.15,[0,9.6,-1.78])),n.add(cn(.15,1.3,2.9,[-1.78,9.6,0])),a.addBuilding(n,{x:t,z:e,rot:i,hw:2.8,hd:2.8,hp:240,radius:6,name:"WATCHTOWER"}),n}function Ua(a,t,e,i=0,n=1){const s=new Ht;s.position.set(t,0,e),s.rotation.y=i,s.scale.setScalar(n);const r=new Ft;r.box(5,.6,5,Q.concrete2,[0,.3,0]),r.box(2.2,2.8,2.2,Q.metal2,[0,1.9,0]),r.box(1,1.6,1,6055016,[0,3.9,0]),r.cyl(.16,.22,6.5,7,Q.metal,[0,7.5,0]),r.box(2.2,2.6,.5,4936792,[0,4.1,1.1]),r.box(.6,.5,.7,Q.darkCon,[0,9.2,0]),r.box(5.5,.12,.18,Q.metal,[0,10.2,0]),r.box(.18,.12,3.2,Q.metal,[0,10.2,0]);const o=r.mesh(qt());s.add(o);const l=new Ht,c=new Ft;return c.add(new ze(2.5,18,9,0,Math.PI*2,0,Math.PI/2.8),12172722,[0,0,0]),c.cyl(.08,.12,2.3,6,Q.metal,[0,-.6,0]),l.add(c.mesh(qt())),l.position.set(0,10.5,0),l.rotation.x=-1.05,s.add(l),a.radars=a.radars||[],a.radars.push(l),r.box(2.4,.5,.1,Q.yellow,[0,1.5,1.2]),r.box(2.4,.5,.1,Q.red,[0,1.5,-1.2]),a.addBuilding(s,{x:t,z:e,rot:i,hw:3,hd:3,hp:300,radius:8,name:"RADAR STATION"}),s}function bs(a,t,e,i=1){const n=new Ht;n.position.set(t,0,e),n.scale.setScalar(i);const s=new Ft,r=4.2,o=7;s.cyl(r+.6,r+.6,.4,18,Q.concrete2,[0,.2,0]),s.cyl(r,r,o,20,10723988,[0,o/2+.4,0]),s.sphere(r,11052952,[0,o+.3,0],20,[1,.32,1]),s.cyl(r+.12,r+.12,.18,20,6974562,[0,o*.28,0]),s.cyl(r+.12,r+.12,.18,20,6974562,[0,o*.72,0]);for(let c=0;c<18;c++)s.box(1,.6,.1,c%2?Q.yellow:Q.black,[Math.cos(c/18*6.28)*r,5.5,Math.sin(c/18*6.28)*r],[0,-c/18*6.28,0]);for(let c=0;c<12;c++)s.box(.7,.1,.12,6974562,[-r-.02,.8+c*.58,0],[0,0,0]);s.box(.1,7.2,.12,6974562,[-r-.28,4,0]),s.box(.1,7.2,.12,6974562,[-r+.28,4,0]),s.cyl(.28,.28,10,8,8027248,[0,.8,-r-2.5],[Math.PI/2,0,0]),s.cyl(.28,.28,5,8,8027248,[0,.8,-r-7.4]),s.box(1.2,1.2,1.2,Q.metal,[0,.9,-r-7.6]),s.box(2.4,.5,.1,Q.white,[0,6.4,-r-.15]);const l=s.mesh(qt());return n.add(l),a.addBuilding(n,{x:t,z:e,hw:r+1,hd:r+1,hp:380,radius:10,name:"FUEL DEPOT"}),n}function ah(a,t,e,i=0){const n=new Ht;n.position.set(t,0,e),n.rotation.y=i;const s=new Ft;s.box(6,1,6,Q.concrete2,[0,.5,0]);const r=20;for(const l of[-1,1])for(const c of[-1,1])s.box(.28,r,.28,Q.yellow,[l*1.2,r/2+.5,c*1.2]);for(let l=0;l<8;l++)s.box(2.4,.16,.16,Q.yellow,[0,2+l*2.4,1.2],[0,0,.5]),s.box(2.4,.16,.16,Q.yellow,[0,2+l*2.4,-1.2],[0,0,-.5]),s.box(.16,.16,2.4,Q.yellow,[1.2,2+l*2.4,0],[.5,0,0]),s.box(.16,.16,2.4,Q.yellow,[-1.2,2+l*2.4,0],[-.5,0,0]);s.box(4.2,3,3.4,5200478,[0,r+1.8,0]),s.box(3,1.3,2.4,2897980,[0,r+2.2,1.5]),s.box(1.4,.8,24,Q.yellow,[0,r+4.2,9],[-.13,0,0]),s.box(1,.5,22,3817275,[0,r+4.55,9],[-.13,0,0]),s.box(4,2.2,3,4935497,[0,r+3.5,-3.5]),s.cyl(.06,.06,12,4,2238502,[0,r+1,15],[0,0,0]),s.box(1,.8,1,2896693,[0,r-4.2,18]),s.box(1.6,.2,.2,Q.yellow,[0,r+4,21]),s.box(.2,2,.2,Q.metal,[0,r+5.2,0]);const o=s.mesh(qt());return n.add(o),a.addBuilding(n,{x:t,z:e,rot:i,hw:4,hd:4,hp:550,radius:12,name:"HARBOR CRANE"}),n}function wi(a,t,e,i,n,s=3,r=!0){const o=new Ht,l=new Ft,c=i-t,h=n-e,u=Math.hypot(c,h),d=Math.atan2(c,h),f=Math.max(2,Math.round(u/.8));for(let x=0;x<s;x++)for(let g=0;g<f;g++){const m=(g+.5)/f,y=t+c*m,M=e+h*m,_=a.groundAt(y,M)+.25+x*.38,w=x%2*.3;l.box(.8,.4,.42,x%2?9602143:8878680,[y+Math.sin(d)*w,_,M+Math.cos(d)*w],[.05,d+(g%3-1)*.08,.04])}const p=l.mesh(qt());return p.receiveShadow=!0,o.add(p),a.scene.add(o),r&&a.addCollider((t+i)/2,(e+n)/2,.55,u/2,d),o}function r1(a,t,e,i,n=14,s=2.4){for(let r=0;r<n;r++){if(r<s||r>n-s)continue;const o=r/n*Math.PI*2,l=(r+1)/n*Math.PI*2;wi(a,t+Math.cos(o)*i,e+Math.sin(o)*i,t+Math.cos(l)*i,e+Math.sin(l)*i,2,!1)}}function rh(a,t,e,i,n=20,s=0,r=5.5){const o=new Ht;o.position.set(t,0,e),o.rotation.y=s;const l=new Ft;l.box(n,.5,i,Q.concrete,[0,r,0]),l.box(n+.6,.6,.5,Q.concrete2,[0,r-.1,-i/2]),l.box(n+.6,.6,.5,Q.concrete2,[0,r-.1,i/2]);for(let h=0;h<Math.ceil(i/10);h++)for(const u of[-1,1])l.cyl(.55,.65,r+4,8,7039840,[u*n/2-u*1.5,(r-3)/2,-i/2+5+h*10]);for(let h=0;h<Math.ceil(i/5);h++)l.box(n,.08,.1,8223855,[0,r+.3,-i/2+2.5+h*5]);for(let h=0;h<4;h++)l.cyl(.35,.4,.9,8,Q.black,[-n/2+2,r+.7,-i/2+10+h*(i-20)/3]),l.cyl(.35,.4,.9,8,Q.black,[n/2-2,r+.7,-i/2+10+h*(i-20)/3]);for(let h=0;h<3;h++)l.box(2.2,1.6,1.4,h%2?Q.rust:Q.green2,[-n/2+3,r+1.1,2+h*3],[0,.2*h,0]);const c=l.mesh(qt());return o.add(c),a.scene.add(o),a.addSurface(t,e,n/2,i/2,r+.28,s),o}function o1(a,t,e,i,n,s=5.2){const r=(t+i)/2,o=(e+n)/2,l=Math.hypot(i-t,n-e),c=Math.atan2(i-t,n-e),h=new Ht;h.position.set(r,0,o),h.rotation.y=c;const u=new Ft;u.box(10,.7,l,Q.concrete2,[0,s,0]),u.box(8,.2,l,4934981,[0,s+.45,0]);for(let f=0;f<Math.floor(l/6);f++)u.box(.16,1.1,5.8,Q.metal,[-4.7,s+.95,-l/2+3+f*6]),u.box(.16,1.1,5.8,Q.metal,[4.7,s+.95,-l/2+3+f*6]);for(const f of[-1,1])u.box(.12,.12,l,Q.metal,[f*4.7,s+1.55,0]),u.box(.12,.12,l,Q.metal,[f*4.7,s+.4,0]);for(let f=0;f<Math.floor(l/22)+1;f++){const p=-l/2+8+f*22;for(const x of[-1,1])u.cyl(.7,.9,s+5,8,6974046,[x*3.2,(s-3)/2,p]);u.box(9,.8,1,Q.concrete,[0,s-.2,p])}u.box(10.4,.3,l,5527374,[0,s-.42,0]);const d=u.mesh(qt());return h.add(d),a.scene.add(h),a.addSurface(r,o,4.7,l/2+1,s+.55,c),a.addCollider(r,o,5.4,l/2,c),h}function ws(a,t,e){const i=new Ht;i.position.set(t,a.groundAt(t,e),e);const n=new Ft;n.cyl(8,8.2,.25,24,Q.concrete2,[0,.16,0]),n.cyl(7.2,7.2,.06,24,7303269,[0,.31,0]),n.box(.6,.06,3.6,Q.white,[-1.6,.35,0]),n.box(.6,.06,3.6,Q.white,[1.6,.35,0]),n.box(3.8,.06,.6,Q.white,[0,.35,0]);for(let r=0;r<8;r++){const o=r/8*Math.PI*2;n.cyl(.16,.16,.2,5,Q.yellow,[Math.cos(o)*7.4,.3,Math.sin(o)*7.4])}const s=n.mesh(qt());return i.add(s),a.scene.add(i),i}function l1(a,t){const e=new Ht;e.position.set(t.x,0,t.z);const i=a.groundAt(t.x,t.z),n=new Ft;n.cyl(.14,.18,11,8,9080194,[0,i+5.5,0]),n.sphere(.24,13223862,[0,i+11.1,0],6),n.box(.9,.5,.9,Q.concrete2,[0,i+.25,0]),n.box(.1,.1,2.2,2370088,[0,i+8.6,0]);const s=n.mesh(qt());e.add(s);const r=new Ie({color:4956136,side:ii,roughness:.8}),o=new ci(3.2,1.9,8,4),l=new $t(o,r);return l.position.set(1.65,i+9.6,0),e.add(l),a.scene.add(e),a.flags=a.flags||{},a.flags[t.id]={group:e,cloth:l,clothMat:r,y:i},e}function nn(a,t,e,i=0){const n=new Ht;n.position.set(t,a.groundAt(t,e),e),n.rotation.y=i;const s=new Ft;let r=0;for(let l=0;l<3;l++){const c=1+l%2*.2;s.box(1.3*c,1,1.3*c,l%2?7232058:5595199,[0,r+.5,0]),s.box(1.34*c,.08,1.34*c,3944994,[0,r+.55,0]),s.box(1.36*c,.1,.1,2761753,[0,r+.7,.62*c]);for(let h=0;h<2;h++)s.box(.1,.5,.05,12169370,[-.35+h*.7,r+.8,.66*c]);r+=1.02}s.box(1.2,1,1.2,5595199,[1.7,.5,.2]),s.box(1.2,1,1.2,7232058,[-1.7,.5,-.1],[0,.3,0]);const o=s.mesh(qt());return o.castShadow=!0,n.add(o),a.scene.add(n),n}function Jr(a,t,e,i=0){const n=new Ht,s=new Ft,r=a.groundAt(t,e);for(let l=0;l<3;l++)s.box(.18,2.4,.18,4868932,[t,r+.85,e],[Math.PI/4,i+l*Math.PI/3,0]);const o=s.mesh(qt());return n.add(o),a.scene.add(n),n}function Qr(a,t,e,i=0){const n=new Ft,s=a.groundAt(t,e);n.box(2.6,.5,.5,5921618,[t,s+.35,e]),n.box(.35,1.5,.35,5921618,[t-.8,s+.8,e],[0,0,.7]),n.box(.35,1.5,.35,5921618,[t+.8,s+.8,e],[0,0,-.7]),n.box(.35,1.6,.35,6579546,[t,s+.75,e+.2]);const r=n.mesh(qt());return a.scene.add(r),r}function c1(a,t,e,i=0,n=1){const s=new Ht;s.position.set(t,a.groundAt(t,e),e),s.rotation.y=i,s.scale.setScalar(n);const r=new Ft,o=a.groundAt(t,e);r.cyl(3.2,3.4,3.4,10,10852988,[0,o+1.8,0]),r.cyl(3.6,3.7,.4,10,9208426,[0,o+3.6,0]),r.cone(4.3,3,10,9073732,[0,o+5.2,0]),r.cone(4.4,1.2,10,8087356,[0,o+6.2,0]),r.box(1.4,2.2,.2,4010531,[0,o+1.3,3.35]),r.box(.9,.8,.2,1909792,[1.8,o+2.3,2.8]),r.cyl(.12,.16,4,5,5917234,[-2.3,o+4.8,0]),r.box(2.8,.4,2.8,6971466,[0,o+.2,0]);const l=r.mesh(qt());return s.add(l),a.scene.add(s),a.addCollider(t,e,3.2*n,3.2*n,i),s}function h1(a,t,e,i=0){const n=new Ht;n.position.set(t,0,e),n.rotation.y=i;const s=a.groundAt(t,e),r=new Ft;for(const l of[-1,1])for(const c of[-1,1])r.cyl(.2,.25,4.5,6,5920069,[l*1.8,s+2.2,c*1.8]);r.box(4.4,.3,4.4,7038031,[0,s+4.5,0]),r.box(3.7,.3,3.7,8024151,[0,s+4.75,0]),r.box(3.7,.45,3.7,8024151,[0,s+6.62,0]);for(const l of[-1,1])for(const c of[-1,1])r.box(.24,1.95,.24,6249030,[l*1.72,s+5.72,c*1.72]);r.box(1.4,.08,1.4,15786928,[0,s+6.5,0]),Qs(r,4.3,4.3,.95,s+6.85,5396554,{thickness:.18,overhang:.3,gableOverhang:.12,gableColor:8024151,ridgeColor:4475455,fasciaColor:6711643,bargeColor:6711643}),r.box(.12,.2,3.2,Q.metal,[0,s+4.9,1.9]),r.cyl(.08,.1,5,5,Q.metal,[1.5,s+9.6,1.5]),r.box(.2,.1,.2,Q.red,[1.5,s+12.1,1.5]);const o=r.mesh(qt());n.add(o);for(const[l,c]of[[0,1],[0,-1],[1,0],[-1,0]])n.add(cn(c?3.3:.12,1.25,c?.12:3.3,[l*1.8,s+5.95,c*1.8]));return a.addBuilding(n,{x:t,z:e,rot:i,hw:3,hd:3,hp:280,radius:8,name:"OBSERVATION POST",collide:!1,ground:!1}),a.addCollider(t,e,2,2,i),n}function u1(a,t,e,i=0){const n=new Ht;n.position.set(t,0,e),n.rotation.set(.12,i,.16);const s=new Ft;s.add(Ee(5.5,2.4,22,.7,.4,0),6113850,[0,1.2,0]),s.box(4.4,1.8,8,5588023,[0,2.6,3]),s.box(4,1.4,4,4865074,[0,3.2,3.6]),s.box(.3,3.2,.3,4141866,[0,4.9,3.6]),s.box(3.2,2.2,.3,3813417,[0,2.3,-1]);for(let o=0;o<6;o++)s.box(.14,1.4,.14,6962988,[Math.sin(o)*2,2.6,-4+o*2],[0,0,.4]);s.box(4,.2,2,7158054,[1,1.4,-5],[.4,.2,0]);const r=s.mesh(qt());return n.add(r),a.scene.add(n),a.addCollider(t,e,3,9,i),n}function d1(a,t,e,i=350,n=44,s=0){const r=document.createElement("canvas");r.width=1024,r.height=128;const o=r.getContext("2d");o.fillStyle="#31332f",o.fillRect(0,0,1024,128);for(let M=0;M<2e3;M++){const _=40+Math.random()*18;o.fillStyle=`rgb(${_},${_},${_-2})`,o.fillRect(Math.random()*1024,Math.random()*128,2,2)}o.strokeStyle="rgba(226,222,198,.85)",o.lineWidth=3,o.setLineDash([34,30]),o.beginPath(),o.moveTo(30,64),o.lineTo(994,64),o.stroke(),o.setLineDash([]),o.strokeStyle="rgba(226,222,198,.75)",o.lineWidth=2;for(let M=0;M<8;M++)o.beginPath(),o.moveTo(34+M*10,16),o.lineTo(34+M*10,52),o.stroke(),o.beginPath(),o.moveTo(34+M*10,112),o.lineTo(34+M*10,76),o.stroke(),o.beginPath(),o.moveTo(990-M*10,16),o.lineTo(990-M*10,52),o.stroke(),o.beginPath(),o.moveTo(990-M*10,112),o.lineTo(990-M*10,76),o.stroke();o.font="bold 58px Arial",o.fillStyle="rgba(230,226,204,.9)",o.textAlign="center",o.fillText("09",110,84),o.save(),o.translate(914,64),o.rotate(Math.PI),o.fillText("27",0,20),o.restore(),o.strokeStyle="rgba(226,222,198,.8)",o.lineWidth=5,o.strokeRect(5,5,1014,118);const l=new Yi(r);l.colorSpace=qe,l.anisotropy=8;const c=new ci(i,n),h=new Ie({map:l,roughness:.85,metalness:.05}),u=new $t(c,h);u.rotation.x=-Math.PI/2,u.rotation.z=s,u.position.set(t,24.32,e),u.receiveShadow=!0,a.scene.add(u);const d=new $t(new ci(i*.75,16),new Ie({color:3619121,roughness:.9}));d.rotation.x=-Math.PI/2,d.rotation.z=s,d.position.set(t+22,24.28,e-52),d.receiveShadow=!0,a.scene.add(d);const f=new $t(new ci(120,34),new Ie({color:3816500,roughness:.9}));f.rotation.x=-Math.PI/2,f.position.set(t+40,24.27,e-62),f.receiveShadow=!0,a.scene.add(f);const p=new ze(.18,5,4),x=new Be({color:16769696}),g=new bn(p,x,80),m=new de;let y=0;for(let M=0;M<18;M++)for(const _ of[-1,1])m.makeTranslation(t-i/2+10+M*(i-20)/17,24.55,e+_*(n/2+1)),g.setMatrixAt(y++,m);return g.count=y,g.instanceMatrix.needsUpdate=!0,g.visible=!1,a.scene.add(g),a.runwayLights=g,u}function f1(a,t,e){const i=[[-14,-8,.3],[16,-2,-.5],[4,18,-.1],[-20,14,.8],[26,20,.2]];for(const[n,s,r]of i)c1(a,t+n,e+s,r,.85+Math.random()*.3);wi(a,t-4,e+30,t+12,e+30,1,!1)}const ar={blue:{uniform:3887976,uniform2:3031892,helmet:3361114,vest:1910573,accent:4956136,patch:2841733},red:{uniform:7225657,uniform2:5714733,helmet:5910827,vest:2760733,accent:15229263,patch:8205098}},oh=[12159592,10120270,8212792,13081206],lh={rifleman:{pack:2764841,band:null,bulk:1},medic:{pack:12567736,band:14211535,bulk:1.05},engineer:{pack:4933172,band:13939798,bulk:1.08},support:{pack:3160109,band:null,bulk:1.2},scout:{pack:3291694,band:9080682,bulk:.92},crew:{pack:2304037,band:null,bulk:.95},pilot:{pack:3095094,band:null,bulk:.95,flight:!0},naval:{pack:2503226,band:null,bulk:1}};function p1(a,t,e,i=1){let n=i;const s=()=>(n=n*16807%2147483647,n/2147483647);for(const r of e)for(let o=0;o<4;o++){const l=.1+s()*.16,c=.08+s()*.14;a.box(l,c,.012,t,[r[0]+(s()-.5)*r[3],r[1]+(s()-.5)*r[4],r[2]],[0,0,(s()-.5)*.5])}}function Eu(a,t="rifleman"){const e=ar[a]||ar.blue,i=lh[t]||lh.rifleman,n=oh[Math.floor(Math.random()*oh.length)],s=i.flight,r=s?4016706:e.uniform,o=s?3160884:e.uniform2,l=new Ht,c=qt({roughness:.82,metalness:.05}),h={rifleman:"RIFLEMAN",medic:"MEDIC",engineer:"ENGINEER",support:"SUPPORT",scout:"SCOUT",crew:"CREW",pilot:"PILOT",naval:"NAVAL"},u=new Ft;u.box(.52,.24,.32,o,[0,.04,0]),u.box(.55,.06,.34,2501158,[0,.16,0]),u.add(new De(.55,.52,.32,2,2,2),r,[0,.42,0]),u.box(.46,.16,.06,o,[0,.55,-.16]),u.box(.48,.2,.02,e.patch,[0,.36,-.166]),u.box(.5,.34,.07,i.pack===12567736?3818042:i.pack,[0,.44,.19]),u.box(.5,.36,.09,1712160,[0,.42,.21]);for(let _=0;_<3;_++)u.box(.12,.1,.045,3027756,[-.15+_*.15,.3,.265]);u.cyl(.1,.115,.1,7,n,[0,.72,0]),u.sphere(.155,n,[0,.82,-.01],8,[.92,1.04,.96]),u.box(.12,.05,.1,7031608,[0,.75,-.13]),u.box(.07,.028,.02,1643794,[0,.84,-.162]),s?(u.sphere(.185,3819584,[0,.885,.01],8,[1,.85,1.05]),u.box(.24,.08,.12,1581091,[0,.86,-.15]),u.box(.22,.055,.015,6261398,[0,.87,-.215])):(u.sphere(.178,e.helmet,[0,.885,.01],8,[1,.72,1.03]),u.box(.32,.07,.3,e.helmet,[0,.83,.02]),u.box(.2,.06,.12,2304556,[0,.84,-.15]),u.box(.08,.04,.05,3095871,[.06,.84,-.19]),u.box(.04,.2,.04,2237988,[.14,.74,-.05]));const d=i.bulk>1.1?.46:.38;if(u.box(d,.44*i.bulk,.22,i.pack,[0,.45,.29]),u.box(d*.8,.16,.12,2764843,[0,.3,.36]),t==="medic"&&(u.box(.16,.1,.02,12728882,[0,.48,.295]),u.box(.06,.16,.02,12728882,[0,.48,.296]),u.box(.08,.22,.02,15000278,[.22,.42,0])),t==="support"){u.box(.2,.24,.14,4868925,[.22,.36,.2]);for(let _=0;_<3;_++)u.box(.05,.16,.05,10128210,[-.08+_*.08,.36,-.21])}t==="engineer"&&(u.box(.18,.12,.1,6969915,[-.18,.3,.28]),u.box(.12,.18,.02,i.band,[.18,.5,.24])),t==="scout"&&u.box(.3,.1,.03,i.band,[0,.61,.19]),(t==="naval"||t==="crew")&&u.box(.3,.08,.02,e.accent,[0,.58,-.18]),u.box(.1,.12,.02,e.accent,[-.18,.53,-.17]),u.box(.1,.05,.02,15328725,[-.18,.56,-.182]);for(const _ of[-1,1])u.box(.16,.13,.3,o,[_*.29,.56,0]),u.box(.12,.05,.32,2304036,[_*.3,.61,0]),u.box(.055,.34,.04,1777950,[_*.14,.45,-.17],[0,0,_*.06]);u.box(.1,.06,.03,9080702,[0,.44,-.185]),u.box(.13,.13,.08,3751983,[-.16,.27,-.2]),u.box(.1,.1,.07,3093801,[.17,.26,-.2]),u.box(.07,.12,.07,5922115,[.22,.4,-.16]),u.box(.06,.1,.06,6969914,[-.22,.4,-.16]),u.box(.16,.22,.09,2238495,[.14,.5,.34]),u.cyl(.012,.012,.55,4,1382933,[.2,.78,.34]),u.cyl(.07,.07,.14,6,4870456,[-.2,.3,.3],[0,0,Math.PI/2]),u.box(.05,.07,.05,11106904,[0,.81,-.17]),u.box(.09,.02,.03,5913388,[0,.755,-.165]);for(const _ of[-1,1])u.box(.03,.06,.05,11106904,[_*.155,.81,-.01]);u.box(.34,.035,.32,2765097,[0,.855,.02]),u.box(.22,.05,.05,1317400,[0,.9,-.15]),u.box(.08,.07,.03,11577450,[0,.16,-.17]),u.box(.11,.2,.08,2435618,[.24,.05,.06]),p1(u,o,[[0,.42,.166,.35,.3],[.18,.3,.165,.15,.2]],9+(a==="red"?3:0));const f=u.mesh(c);f.position.y=.95,l.add(f);function p(_,w){const E=new Ft;E.sphere(.105,r,[0,-.02,0],7),E.add(new De(.15,.34,.17,2,2,2),r,[_*.012,-.19,0]),E.sphere(.095,o,[_*.015,-.37,0],6),E.add(new De(.13,.3,.15,2,2,2),r,[_*.015,-.52,-.01]),E.box(.13,.13,.17,2435880,[_*.015,-.69,-.02]),t==="medic"&&E.box(.08,.1,.02,14211535,[_*.08,-.22,-.085]),t==="engineer"&&E.box(.09,.06,.02,13939798,[_*.08,-.24,-.085]),E.box(.12,.1,.15,2764843,[0,-.35,0]),E.box(.1,.1,.1,1975328,[0,-.74,-.02]),w&&(E.box(.075,.11,.62,2237988,[0,-.7,-.23]),E.box(.055,.07,.3,3225136,[0,-.7+.02,-.62]),E.cyl(.022,.022,.52,6,1645852,[0,-.7+.025,-.95],[Math.PI/2,0,0]),E.cyl(.033,.033,.12,6,2237988,[0,-.7+.025,-1.23],[Math.PI/2,0,0]),E.box(.055,.2,.11,2501416,[0,-.7-.14,-.19],[.35,0,0]),E.box(.06,.12,.25,2896429,[0,-.7+.02,.22]),E.box(.05,.03,.3,1909280,[0,-.7+.075,-.28]),E.box(.045,.09,.05,988179,[0,-.7+.14,-.25]),E.box(.03,.04,.04,7031864,[0,-.7-.01,-.55]),E.box(.1,.06,.04,4869960,[0,-.7+.035,-1.1]),E.box(.05,.05,.16,1053715,[0,-.7+.1,-.62]),E.box(.03,.03,.2,1711644,[0,-.7+.15,-.55]),E.box(.015,.13,.015,2435623,[-.035,-.7-.05,-1]),E.box(.015,.13,.015,2435623,[.035,-.7-.05,-1]),E.box(.03,.14,.03,2764843,[0,-.7-.12,-.62]));const v=E.mesh(c),S=new Ht;return S.position.set(_*.3,1.47,0),S.add(v),l.add(S),S}const x=p(-1,!1),g=p(1,!0);function m(_){const w=new Ft;w.add(new De(.19,.4,.2,2,2,2),o,[0,-.2,0]),w.sphere(.11,o,[0,-.42,0],6),w.add(new De(.17,.38,.18,2,2,2),o,[0,-.6,.01]),w.box(.19,.14,.27,2106399,[0,-.83,-.045]),w.box(.2,.05,.3,1382421,[0,-.9,-.05]),w.box(.17,.08,.14,2764328,[0,-.76,-.1]),w.box(.18,.12,.2,2830378,[0,-.38,-.02]),w.box(.2,.03,.29,1053456,[0,-.92,-.05]),w.box(.14,.06,.1,1711642,[0,-.82,-.18]),t==="support"&&w.box(.13,.12,.03,10128210,[0,-.3,-.11]);const E=w.mesh(c),v=new Ht;return v.position.set(_*.135,.95,0),v.add(E),l.add(v),v}const y=m(-1),M=m(1);return l.userData={team:a,role:t,roleName:h[t]||"RIFLEMAN",torso:f,armL:x,armR:g,legL:y,legR:M,mat:c},l.scale.setScalar(.98),{group:l,torso:f,armL:x,armR:g,legL:y,legR:M,mat:c,team:a,role:t}}function m1(a,t,e,i,n,s=null){const r=ar[a]||ar.blue,o=qt({roughness:.85,metalness:.03}),l=new Ht,c=[],h=(f,p,x,g,m,y=1,M=1,_=1,w=.3)=>{const E=new Ft;E.add(f,p,[0,0,0],[0,0,0],[y,M,_]);const v=E.mesh(o);return v.position.set(e+x,i+g,n+m),v.userData.radius=w,v.userData.vel=new A((s?s.x:0)+(Math.random()-.5)*3,2+Math.random()*4,(s?s.z:0)+(Math.random()-.5)*3),v.userData.rotVel=new A((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),v.userData.settled=!1,l.add(v),c.push(v),v},u=new Ft;u.add(new De(.55,.62,.32),r.uniform,[0,.28,0]),u.box(.5,.34,.1,1844258,[0,.3,.16]),u.sphere(.16,11106904,[0,.66,0],7),u.sphere(.18,r.helmet,[0,.71,0],7,[1,.8,1.05]),u.box(.36,.2,.22,2370344,[0,.32,.27]);const d=u.mesh(o);return d.position.set(e,i+.95,n),d.userData.radius=.34,d.userData.vel=new A((s?s.x:0)+(Math.random()-.5)*2,2.4,(s?s.z:0)+(Math.random()-.5)*2),d.userData.rotVel=new A((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5),l.add(d),c.push(d),h(new De(.16,.68,.17),r.uniform,-.34,1.1,0,1,1,1,.3),h(new De(.16,.68,.17),r.uniform,.34,1.1,0,1,1,1,.3),h(new De(.19,.9,.2),r.uniform2,-.14,.45,0,1,1,1,.35),h(new De(.19,.9,.2),r.uniform2,.14,.45,0,1,1,1,.35),l.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),{group:l,parts:c}}function g1(a){const i=new Ht;i.position.set(-1120,0,-220);const n=new Ft,s=4871002,r=3949643,o=3159610,l=2567216,c=5529187,h=2238250;n.add(Ee(58,13,245,.95,.78,0),s,[0,6.5,12]),n.add(Ee(30,12,62,.72,.18,0),s,[0,6.2,-145],[0,0,0]),n.add(Ee(26,9,34,.58,.15,0),s,[0,5.2,-180]),n.box(58,2.2,280,r,[0,12.4,0]),n.box(8,8,4,s,[0,8.5,138]),n.box(4,4,10,h,[0,9,143]),n.box(44,1.2,16,r,[0,12.9,143]),n.box(40,.35,14,l,[0,13.7,143]),n.box(58.2,1,250,2764852,[0,1.2,10]),n.box(58.2,1.3,246,5923430,[0,3.4,10]),n.box(58.2,.5,246,9124658,[0,.85,10]),n.box(64,1.7,292,o,[0,13.7,-2]),n.box(58,.5,60,o,[0,14.3,-150]),n.box(30,1.4,130,o,[-13,13.9,-55],[0,.13,0]);for(const D of[-1,1]){n.box(2.4,1.2,280,r,[D*32.5,13.2,0]),n.box(.22,1,280,6055016,[D*33.6,14.6,0]);for(let I=0;I<24;I++)n.box(.12,1.4,.12,6055016,[D*33.4,15.2,-133+I*11.5]);n.box(2.6,.3,280,6384238,[D*33.4,15.9,0])}for(const D of[-110,-20,70])n.box(17,.4,20,l,[-10,14.75,D]),n.box(17,.1,.2,9079416,[-10,14.98,D-9.8]),n.box(17,.1,.2,9079416,[-10,14.98,D+9.8]);n.box(17,9,44,c,[23,18.7,-18]),n.box(15,4.5,34,c,[22,25.5,-12]),n.box(10,4,16,c,[20,29.5,-6]),n.box(8,9,8,c,[20,36.5,-4]),n.box(12,.5,20,6976376,[22,30.3,-22]),n.box(10,.5,14,6976376,[21,24.5,2]);for(let D=0;D<7;D++)n.box(.3,.9,2,1715254,[14.55,21.5,-34+D*4.2]);for(let D=0;D<5;D++)n.box(.3,.8,1.8,1715254,[14.55,25.8,-24+D*4.2]);n.box(.4,1.6,12,1386031,[15.05,29.7,4]),n.box(.4,1.4,6,1386031,[15.05,33.5,-4]),n.cyl(.25,.35,17,8,7173239,[20,42,-4]),n.cyl(.15,.2,8,6,5923429,[20,50,-4]),n.box(3.4,.2,.2,9080978,[20,46,-4]),n.box(.2,.2,4,9080978,[20,44,-4]),n.cyl(.9,1.1,1,10,7107446,[-24,15.4,-78]),n.cyl(.16,.2,2.4,6,2764335,[-24,16.6,-79.2],[Math.PI/2,0,0]),n.box(2.4,2,4,5199964,[24,15.6,82]);for(let D=0;D<6;D++)n.cyl(.24,.24,.1,6,2040869,[23.2+D%3*.8,16.4,80.6+Math.floor(D/3)*1.4],[Math.PI/2,0,0]);for(const D of[-1,1]){for(let I=0;I<30;I++)n.box(.08,1,.08,6647153,[D*31.6,15.2,-140+I*9.6]);n.box(.1,.1,286,6647153,[D*31.6,15.7,-2])}n.box(2,5,18,3949643,[-33,10.5,40]),n.box(26,1.2,12,l,[0,13.8,145],[-.12,0,0]),n.box(10,4,.2,4147020,[0,9.5,-196]);for(const D of[-6,6])n.box(1.2,.12,52,2304043,[D,14.65,-120]);for(let D=0;D<3;D++)n.box(42,.08,.08,1382682,[0,14.7,80+D*12]);n.box(13,2.6,.5,5199964,[16,16,-65],[-.38,0,0]),n.box(3.2,1.5,2.2,11835970,[-24,15.55,18]),n.box(2.2,.8,1.6,2830386,[-24,16.6,18]),n.box(.7,.7,.7,1909284,[-25.1,15.1,18]),n.box(.7,.7,.7,1909284,[-23.2,15.1,18]),n.box(1.2,5.5,1.2,5989222,[-27,17.1,96]),n.box(.9,.9,11,7173239,[-27,19.6,91],[.18,0,0]),n.cyl(.12,.12,6,6,2830386,[-27,20.4,85.6]),n.box(1.4,2.6,1.4,3423038,[-27,15.8,96]);for(const D of[-1,1])n.cyl(.34,.42,.8,8,2106663,[D*21,5.2,-132],[Math.PI/2,0,0]),n.box(.7,2.2,.7,3028023,[D*21,3.6,-128]),n.cyl(.28,.28,1.4,7,2238506,[D*25,13.4,112],[Math.PI/2,0,0]);for(let D=0;D<6;D++)n.cyl(.38,.38,1.3,8,14210498,[15.6,17.1,8+D*3.1],[0,0,Math.PI/2]);for(let D=0;D<3;D++)n.box(1,4.2,7.5,1317404,[14,16.4,8+D*9]);for(let D=0;D<3;D++)n.box(.4,.5,8.2,5989222,[13.6,18.6,8+D*9]);n.box(7,2.6,.22,4015433,[0,10.5,-178]);for(let D=0;D<4;D++)n.box(.16,3.2,.16,5133913,[D%2?18:-18,16.6,116+D*7]);const u=n.mesh(qt());i.add(u);const d=document.createElement("canvas");d.width=256,d.height=1024;const f=d.getContext("2d");f.fillStyle="rgba(0,0,0,0)",f.fillRect(0,0,256,1024),f.strokeStyle="rgba(220,218,200,.85)",f.lineWidth=3,f.setLineDash([26,22]),f.beginPath(),f.moveTo(128,40),f.lineTo(128,930),f.stroke(),f.setLineDash([]),f.strokeStyle="rgba(220,218,200,.7)",f.lineWidth=2;for(let D=0;D<10;D++)f.beginPath(),f.moveTo(62+D*14,20),f.lineTo(62+D*14,80),f.stroke();f.font="bold 74px Arial",f.fillStyle="rgba(225,223,205,.85)",f.textAlign="center",f.fillText("27",128,120),f.lineWidth=4,f.strokeStyle="rgba(225,223,205,.75)",f.strokeRect(84,700,88,240),f.beginPath(),f.moveTo(44,430),f.lineTo(212,430),f.stroke();const p=new Yi(d);p.colorSpace=qe;const x=new $t(new ci(52,270),new Be({map:p,transparent:!0,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.set(0,14.58,-12),i.add(x);const g=new ze(.18,5,4),m=new Be({color:16765562}),y=new bn(g,m,90),M=new de;let _=0;for(const D of[-1,1])for(let I=0;I<34;I++)M.makeTranslation(D*26,14.9,-140+I*8.3),y.setMatrixAt(_++,M);for(let D=0;D<22;D++)M.makeTranslation(-24+D%2*48,14.9,120-D*3.4),y.setMatrixAt(_++,M);y.count=_,y.instanceMatrix.needsUpdate=!0,y.visible=!1,i.add(y),a.carrierLights=y;const w=new Ht,E=new Ft;E.box(3.6,.18,.18,10528424,[0,0,0]),E.box(.18,.18,3.2,10528424,[0,0,0]),E.box(1,.5,1,7041911,[0,-.3,0]),w.add(E.mesh(qt())),w.position.set(20,43.5,-4),i.add(w);const v=new $t(new ze(2.1,16,8,0,Math.PI*2,0,Math.PI/3),new Ie({color:12568e3,side:ii,roughness:.6}));v.rotation.x=-1.2,v.position.set(18,30.6,-26),i.add(v);try{const D=zs("blue");D.group.position.set(18,15.95,52),D.group.rotation.y=.35,D.group.scale.setScalar(1),i.add(D.group);const I=zs("blue","attack");I.group.position.set(-8,15.95,28),I.group.rotation.y=.35,i.add(I.group);const k=zs("blue","bomber");k.group.position.set(-12,16.2,8),k.group.rotation.y=.16,i.add(k.group);const X=wu("blue");X.group.position.set(18,15.75,-40),X.group.rotation.y=1.2,X.group.scale.setScalar(.9),i.add(X.group),a.carrierRotors=[X.rotor]}catch(D){console.warn("carrier aircraft",D)}const S=[[10,14.56,6],[-6,14.56,90],[24,14.56,4],[-20,14.56,110]],P=[];S.forEach((D,I)=>{const k=Eu("blue",I===0?"naval":"crew");k.group.position.set(D[0],D[1],D[2]),k.group.rotation.y=I*1.7,k.group.scale.setScalar(1.08),i.add(k.group),P.push(k)});const R=document.createElement("canvas");R.width=256,R.height=64;const L=R.getContext("2d");L.fillStyle="rgba(30,36,40,1)",L.fillRect(0,0,256,64),L.font="bold 46px Arial",L.fillStyle="#d8d8c8",L.textAlign="center",L.textBaseline="middle",L.fillText("CVN-71",128,34);const F=new Yi(R);F.colorSpace=qe;for(const D of[-1,1]){const I=new $t(new ci(7,1.75),new Be({map:F}));I.position.set(23+D*8.52,19.2,-18),I.rotation.y=D*Math.PI/2,i.add(I)}return a.scene.add(i),a.addSurface(-1120,-220,31,142,14.56),a.addSurface(-1133,-275,14,65,14.56,.13),a.addSurface(-1120,-77,21,7,13.88),a.addCollider(-1097,-238,8.5,22,0),a.addCollider(-1098,-232,8,17,0),a.addCollider(-1100,-224,5,4,0),{group:i,radar:w,dish:v,crewModels:P,center:{x:-1120,z:-220},deckY:14.56,spawns:{jets:[{x:-1108,z:-110,yaw:0,y:14.56},{x:-1132,z:-125,yaw:0,y:14.56},{x:-1116,z:-148,yaw:0,y:14.56,variant:"bomber"}],helis:[{x:-1104,z:-90,yaw:1.57,y:14.56}],infantry:[{x:-1098,z:-120},{x:-1094,z:-128},{x:-1102,z:-132},{x:-1140,z:-110},{x:-1146,z:-120},{x:-1116,z:-100},{x:-1112,z:-140},{x:-1128,z:-102}]}}}function Kn(a,t,e,i=3,n=600){for(let s=20;s<n;s+=6){const r=a+Math.cos(e)*s,o=t+Math.sin(e)*s;if(be(r,o)<-i){const l=Math.atan2(a-r,t-o);return{x:r,z:o,yaw:l}}}return{x:a+Math.cos(e)*120,z:t+Math.sin(e)*120,yaw:e}}function x1(a){return a.filter((t,e)=>a.findIndex(i=>Math.hypot(t.x-i.x,t.z-i.z)<3)===e)}function v1(a){const t={};d1(a,0,-430,350,44,0),Zr(a,-150,-512,0),Zr(a,-88,-512,0),Zr(a,-26,-512,0),a1(a,60,-510,0),bs(a,120,-506,1),bs(a,158,-508,.8),Ua(a,208,-460,0,.9),Na(a,185,-514,Math.PI),ws(a,205,-372),wi(a,-210,-455,-180,-455,2,!1),wi(a,130,-392,170,-392,2,!1);const e=zs("red");e.group.position.set(75,24,-497),e.group.rotation.y=1.65,e.group.scale.setScalar(.92),a.scene.add(e.group),a.scene.add(nn(a,-205,-450,.4).clone?new Ht:new Ht),t.A={infantry:[{x:-185,z:-476},{x:-125,z:-478},{x:-55,z:-478},{x:15,z:-477},{x:95,z:-470},{x:165,z:-452},{x:-200,z:-438},{x:120,z:-402},{x:30,z:-402},{x:-150,z:-455}],jets:[{x:-145,z:-430,yaw:-Math.PI/2},{x:-105,z:-430,yaw:-Math.PI/2},{x:-45,z:-430,yaw:-Math.PI/2,variant:"bomber"}],helis:[{x:205,z:-372,yaw:0}],tanks:[{x:-205,z:-366,yaw:-Math.PI/2},{x:-160,z:-366,yaw:-Math.PI/2}],apcs:[{x:-105,z:-366,yaw:-Math.PI/2}],trucks:[{x:-45,z:-366,yaw:-Math.PI/2},{x:10,z:-366,yaw:-Math.PI/2}],buggies:[{x:65,z:-366,yaw:-Math.PI/2}],boats:[]},yn(a,-930,108,.1),yn(a,-898,104,-.05),yn(a,-862,108,.08),yn(a,-828,112,-.1),yn(a,-906,172,.2),yn(a,-862,176,-.2),_n(a,-956,188,.2),_n(a,-798,188,-.2),Ua(a,-802,94,.4,.75),bs(a,-952,138,.65),ws(a,-812,200),nn(a,-936,138,.5),nn(a,-860,142,-.3),wi(a,-960,222,-820,222,2,!1),wi(a,-944,70,-912,70,2,!1),Qr(a,-948,240,.3),Qr(a,-820,240,-.4),Jr(a,-900,246,.2),Jr(a,-860,250,.6);const i=Kn(-880,220,Math.PI/2,3,300),n=Kn(-930,230,Math.PI/2,3,300);t.B={infantry:[{x:-900,z:145},{x:-870,z:150},{x:-840,z:140},{x:-920,z:130},{x:-880,z:190},{x:-940,z:165},{x:-820,z:160},{x:-900,z:60},{x:-850,z:62}],jets:[],helis:[{x:-812,z:200,yaw:.4}],tanks:[{x:-900,z:68,yaw:0},{x:-960,z:60,yaw:0},{x:-840,z:58,yaw:0},{x:-880,z:44,yaw:0}],apcs:[{x:-940,z:80,yaw:0},{x:-820,z:82,yaw:0}],trucks:[{x:-870,z:200,yaw:Math.PI},{x:-915,z:196,yaw:Math.PI}],buggies:[{x:-840,z:196,yaw:Math.PI}],boats:[i,{x:n.x-22,z:n.z+12,yaw:n.yaw}]},sh(a,318,356,0),sh(a,326,425,0),Na(a,182,350,Math.PI),ah(a,208,476,.5),ah(a,296,480,-.4),rh(a,250,560,170,20,0,5.5),rh(a,320,566,100,12,.35,5.5),bs(a,160,450,.8),nn(a,300,318,.3),nn(a,340,470,-.2),wi(a,214,470,214,500,2,!1),_n(a,160,410,.2),ws(a,180,470);const s=Kr();s.position.set(336,7,320),s.rotation.y=.1,a.scene.add(s);const r=Kr();r.position.set(336,7,314),r.rotation.y=.1,a.scene.add(r);const o=Kr();o.position.set(330,9.5,317),o.rotation.y=.1,a.scene.add(o),a.addCollider(333,317,4,6,.1);const l=Kn(250,620,Math.PI/2,3.5,500),c=Kn(320,640,Math.PI/2,3.5,500);t.C={infantry:[{x:245,z:452},{x:280,z:440},{x:306,z:420},{x:220,z:400},{x:250,z:360},{x:275,z:500},{x:190,z:380},{x:340,z:440},{x:230,z:380}],jets:[],helis:[{x:180,z:470,yaw:0}],tanks:[{x:150,z:330,yaw:Math.PI/2}],apcs:[{x:190,z:318,yaw:Math.PI/2}],trucks:[{x:228,z:330,yaw:Math.PI/2},{x:260,z:322,yaw:Math.PI/2}],buggies:[{x:290,z:325,yaw:Math.PI/2}],boats:[l,{x:c.x+18,z:c.z+8,yaw:c.yaw}]},Na(a,418,118,0),Na(a,502,120,0),_n(a,372,4,0),_n(a,532,4,0),_n(a,372,154,Math.PI),_n(a,532,154,Math.PI),Ua(a,468,20,0,.9),bs(a,512,68,.75),ws(a,380,148),wi(a,400,4,400,40,2,!1),wi(a,400,40,380,58,2,!1),wi(a,510,150,510,120,2,!1),nn(a,450,40,.2),nn(a,482,44,-.4),r1(a,452,80,40,16,2.2),t.D={infantry:[{x:430,z:86},{x:462,z:96},{x:476,z:62},{x:408,z:92},{x:505,z:84},{x:440,z:46},{x:490,z:142},{x:420,z:140},{x:460,z:120}],jets:[],helis:[{x:380,z:148,yaw:.3}],tanks:[{x:482,z:138,yaw:Math.PI},{x:518,z:96,yaw:Math.PI}],apcs:[{x:446,z:140,yaw:Math.PI}],trucks:[{x:424,z:150,yaw:Math.PI},{x:398,z:120,yaw:Math.PI}],buggies:[{x:392,z:98,yaw:Math.PI}],boats:[]},h1(a,430,812,.3),Ua(a,466,786,.8,.55),yn(a,394,852,.1,.8),nn(a,452,844,.6),wi(a,404,838,404,820,2,!1),ws(a,382,806),u1(a,490,872,.5);const h=Kn(430,880,Math.PI/2,3,400),u=Kn(370,900,Math.PI/2,3,400);t.E={infantry:[{x:420,z:838},{x:446,z:830},{x:400,z:822},{x:454,z:812},{x:410,z:860},{x:438,z:865},{x:470,z:820},{x:390,z:838}],jets:[],helis:[{x:382,z:806,yaw:.2}],tanks:[],apcs:[],trucks:[],buggies:[],boats:[h,{x:u.x-10,z:u.z+6,yaw:u.yaw}]};const d=g1(a);t.F={infantry:d.spawns.infantry.map(x=>({x:x.x,z:x.z})),jets:d.spawns.jets.map(x=>({...x})),helis:d.spawns.helis.map(x=>({...x})),tanks:[],apcs:[],trucks:[],buggies:[],boats:[]},a.carrier=d,o1(a,300,560,402,752,4.8);const f=[{x:250,z:440},{x:282,z:510},{x:300,z:560},{x:350,z:660},{x:402,z:752},{x:428,z:806}];a.roadPaths.push({name:"reef-bridge",points:f,bridge:!0}),f1(a,-290,220),Qr(a,-150,330,.4),Jr(a,-170,340,.2);for(const x of a.capturePoints)l1(a,x);const p=Tu("blue");p.group.position.set(355,0,620),p.group.rotation.y=-2.2,p.group.scale.setScalar(.9),a.scene.add(p.group);for(const x of Object.keys(t)){const g=t[x];for(const m of["infantry","jets","helis","tanks","apcs","trucks","buggies","boats"])g[m]||(g[m]=[]),g[m]=x1(g[m])}a.spawns=t,a.carrierDeck=d.deckY}const Wi=Qt/2;function y1(a=512){const t=document.createElement("canvas");t.width=t.height=a;const e=t.getContext("2d"),i=e.createImageData(a,a),n=i.data;for(let r=0;r<a;r++)for(let o=0;o<a;o++){const l=o/a*Qt-Wi,c=r/a*Qt-Wi,h=ot((be(l,c)+24)/64,0,1)*255,u=(r*a+o)*4;n[u]=h,n[u+1]=h,n[u+2]=h,n[u+3]=255}e.putImageData(i,0,0);const s=new Yi(t);return s.wrapS=s.wrapT=Pi,s.minFilter=ni,s.magFilter=ni,{texture:s,canvas:t}}function _1(a,t){const e=document.createElement("canvas");e.width=e.height=a;const i=e.getContext("2d"),n=i.createImageData(a,a),s=n.data;for(let o=0;o<a;o++)for(let l=0;l<a;l++){const c=l/a*Qt-Wi,h=o/a*Qt-Wi,u=be(c,h);let d,f,p;if(u<-.8){const g=ot(-u/24,0,1);d=St(48,8,g),f=St(136,36,g),p=St(142,55,g);const m=1-wn(.3,5,-u);d=St(d,86,m*.22),f=St(f,196,m*.3),p=St(p,194,m*.3)}else{const g=Zs(c*.012,h*.012,2,9),m=1-ot((be(c+5,h+5)-u)*.028,-.18,.18);u<2.4?(d=208,f=192,p=148):u<40?(d=St(76,62,g),f=St(104,86,g),p=St(58,49,g)):u<62?(d=91,f=93,p=70):(d=112,f=107,p=90),d*=m,f*=m,p*=m,u>3&&u<9&&(d=St(d,190,.25),f=St(f,178,.25),p=St(p,140,.25));const y=Qt/a,M=be(c-y,h),_=be(c,h-y);for(let w=10;w<70;w+=10)if(u>=w&&(M<w||_<w)||u<w&&(M>=w||_>=w)){d=St(d,228,.2),f=St(f,220,.2),p=St(p,188,.2);break}u>2.4&&u<7&&Zs(c*.03+11,h*.03-7,2,5)>.58&&(d=St(d,116,.35),f=St(f,150,.35),p=St(p,112,.35))}const x=(o*a+l)*4;s[x]=d,s[x+1]=f,s[x+2]=p,s[x+3]=255}i.putImageData(n,0,0);const r=(o,l)=>[(o+Wi)/Qt*a,(l+Wi)/Qt*a];for(const o of t)i.beginPath(),o.points.forEach((l,c)=>{const h=r(l.x,l.z);c?i.lineTo(h[0],h[1]):i.moveTo(h[0],h[1])}),i.strokeStyle=o.bridge?"rgba(200,190,160,.6)":"rgba(206,196,160,.5)",i.lineWidth=o.bridge?2:1.4,i.stroke();try{const l=i.getImageData(0,0,a,a).data,c=i.createImageData(a,a),h=c.data;for(let u=1;u<a-1;u++)for(let d=1;d<a-1;d++){const f=(u*a+d)*4;if(l[f]+l[f+1]+l[f+2]<250){const x=l[f+4]+l[f+5]+l[f+6],g=l[f+a*4]+l[f+a*4+1]+l[f+a*4+2];x>300||g>300?(h[f]=150,h[f+1]=210,h[f+2]=205,h[f+3]=255):(h[f]=30,h[f+1]=70,h[f+2]=80,h[f+3]=255)}else h[f]=l[f],h[f+1]=l[f+1],h[f+2]=l[f+2],h[f+3]=255}i.putImageData(c,0,0)}catch{}return e}const M1=`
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
}`,S1=`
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
  vec2 uv = (vec2(vWorld.x, vWorld.z) + ${Wi.toFixed(1)}) / ${Qt.toFixed(1)};
  float h = texture2D(uDepth, uv).r * 64.0 - 24.0;
  vec3 view = normalize(cameraPosition - vWorld);
  float t = uTime;
  float dx = cos(vWorld.x*0.031+t*0.9)*0.031*0.30 + cos((vWorld.x+vWorld.z)*0.018+t*0.65)*0.018*0.42;
  float dz = cos(vWorld.z*0.043-t*1.15)*0.043*0.24 + cos((vWorld.x+vWorld.z)*0.018+t*0.65)*0.018*0.42;
  float n1 = noise(vec2(vWorld.x, vWorld.z)*0.22 + vec2(t*0.12, -t*0.09));
  float n2 = noise(vec2(vWorld.x, vWorld.z)*0.7 - vec2(t*0.25, t*0.18));
  float n3 = noise(vec2(vWorld.x, vWorld.z)*1.65 + vec2(-t*0.42, t*0.33));
  float n4 = noise(vec2(vWorld.x, vWorld.z)*3.4 + vec2(t*0.8, -t*0.6));
  dx += (n1-0.5)*0.16 + (n2-0.5)*0.08 + (n3-0.5)*0.028 + (n4-0.5)*0.012;
  dz += (n2-0.5)*0.16 + (n1-0.5)*0.08 + (n3-0.5)*0.024 + (n4-0.5)*0.012;
  vec3 N = normalize(vec3(-dx, 1.0, -dz));
  float shallow = smoothstep(-9.0, -0.5, h);
  vec3 base = mix(uDeep, uShallow, shallow*0.9);
  base = mix(base, vec3(0.28,0.66,0.62), smoothstep(-2.5,-0.1,h)*0.55);
  // Caustic bands over the reef shelf.
  float reef = smoothstep(-0.4, -2.2, h) * smoothstep(-14.0, -4.0, h);
  base += vec3(0.05, 0.11, 0.09) * reef * (0.55 + 0.45*sin((vWorld.x+vWorld.z)*0.11 + t*0.8));
  float fres = pow(1.0 - max(dot(view,N),0.0), 3.0);
  vec3 col = mix(base, uSky, fres*0.58);
  vec3 H = normalize(uSunDir + view);
  float spec = pow(max(dot(N,H),0.0), 260.0) * 1.7;
  // Fine sun glitter from the high-frequency wavelets.
  spec += pow(max(dot(normalize(N + vec3((n4-0.5)*0.08, 0.0, (n3-0.5)*0.08)), H), 0.0), 900.0) * 2.4;
  col += uSunColor * spec;
  float band = smoothstep(1.8, -0.2, h) * smoothstep(-3.8, -0.3, h);
  float foam = band * (0.35 + 0.65*smoothstep(0.40,0.72, noise(vec2(vWorld.x, vWorld.z)*0.32 + vec2(t*0.35, t*0.22))) + 0.28*smoothstep(0.48,0.82,n2));
  // Patchy surf instead of height-banded rings.
  foam += smoothstep(1.4,-0.4,h) * 0.26 * smoothstep(0.52,0.92, noise(vec2(vWorld.x, vWorld.z)*0.55 + vec2(t*0.5,-t*0.37)));
  // Sparse whitecaps driven by the extra noise octaves.
  foam += smoothstep(0.92, 1.25, n3*0.65 + n4*0.45) * 0.16;
  col = mix(col, vec3(0.87,0.94,0.93), clamp(foam,0.0,1.0)*0.86);
  col *= (1.0 - uNight*0.62);
  col = mix(col, uFogColor, smoothstep(1400.0, 3400.0, length(cameraPosition - vWorld))*0.7);
  gl_FragColor = vec4(col, 1.0);
}`,b1="varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",w1=`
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
}`;class T1{constructor(t,e,i="high",n=()=>{}){this.scene=t,this.renderer=e,this.quality=i,this.colliders=[],this.surfaces=[],this.buildings=[],this.capturePoints=Zc.map(s=>({...s,owner:s.start,progress:s.start==="neutral"?0:100,contested:!1})),this.spawns={},this.roadPaths=[],this.timeOfDay=8.2,this.weather="clear",this.rain=null,this.waterUniforms=null,this.sunDir=new A(.5,.7,.3).normalize(),this.tmp=new A,this.extraLights=[],this.onProgress=n,this.flakCooldown=0,this.ready=this.build(t)}async build(t){const e=this.onProgress;e(.08,"SHAPING TERRAIN"),this.buildSky(),await Zn(),e(.16,"FLOODING OCEAN"),this.buildTerrain(),this.buildWater(),await Zn(),e(.3,"CONNECTING ROADS"),this.buildRoads(),await Zn(),e(.42,"PLANTING VEGETATION"),this.buildVegetation(),await Zn(),e(.52,"CONSTRUCTING BASES"),v1(this),await Zn(),e(.72,"PREPARING TACTICAL MAP"),this.buildMap(),await Zn(),e(.86,"CALIBRATING WEATHER"),this.buildWeather(),this.setTime(8.2),this.setWeather("clear"),e(.95,"SYSTEMS READY")}buildSky(){const t=this.scene;this.skyUniforms={uTop:{value:new Lt(1789299)},uHorizon:{value:new Lt(12176850)},uSun:{value:new A(.5,.6,.3)},uSunColor:{value:new Lt(16773327)},uNight:{value:0},uStorm:{value:0}};const e=new Oi({uniforms:this.skyUniforms,vertexShader:b1,fragmentShader:w1,side:li,depthWrite:!1});this.sky=new $t(new ze(2600,32,16),e),this.sky.renderOrder=-10,t.add(this.sky);const i=nh(256,256,(r,o,l)=>{r.clearRect(0,0,o,l);for(let c=0;c<90;c++){const h=Math.random()*o,u=Math.random()*l,d=10+Math.random()*34,f=r.createRadialGradient(h,u,0,h,u,d);f.addColorStop(0,"rgba(255,255,255,0.16)"),f.addColorStop(.6,"rgba(255,255,255,0.06)"),f.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=f,r.beginPath(),r.arc(h,u,d,0,7),r.fill()}});i.wrapS=i.wrapT=as,this.cloudMat=new Be({map:i,transparent:!0,depthWrite:!1,opacity:.85,side:ii,color:16777215});const n=new ci(5600,5600);this.clouds=new $t(n,this.cloudMat),this.clouds.rotation.x=-Math.PI/2,this.clouds.position.y=520,this.clouds.renderOrder=-8,this.cloudTex=i,t.add(this.clouds),this.hemi=new Vf(12375782,6971461,.85),t.add(this.hemi),this.sun=new Wf(16770751,2.3),this.sun.castShadow=!0;const s=this.quality;this.sun.shadow.mapSize.set(s==="low"?1024:2048,s==="low"?1024:2048),this.sun.shadow.camera.left=-95,this.sun.shadow.camera.right=95,this.sun.shadow.camera.top=95,this.sun.shadow.camera.bottom=-95,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=460,this.sun.shadow.bias=-45e-5,this.sun.shadow.normalBias=.05,t.add(this.sun),t.add(this.sun.target),this.ambient=new Xf(6058886,.22),t.add(this.ambient),t.fog=new hl(11059400,6e-4),this.fogColor=new Lt(11059400)}setTime(t){this.timeOfDay=(t%24+24)%24;const e=(this.timeOfDay-6)/12*Math.PI,i=Math.sin(e)*1.05,n=new A(Math.cos(e)*.92,Math.max(i,-.15),.32+Math.sin(e)*.15).normalize();this.sunDir.copy(n),this.sun.position.copy(n).multiplyScalar(260),this.sun.target.position.set(0,0,0);const s=wn(-.12,.18,n.y),r=1-s;wn(0,.45,1-Math.abs(n.y-.1)*4);const o=new Lt().setHSL(St(.09,.13,wn(.05,.5,n.y)),St(.75,.42,s),St(.58,.92,s));this.sun.color.copy(o),this.sun.intensity=2.5*s+.05,this.hemi.intensity=.85*s+.12,this.hemi.color.setHSL(.57,.25,St(.18,.72,s)),this.ambient.intensity=.1+.16*s;const l=new Lt().setHSL(.58,.48,St(.03,.3,s)),c=new Lt().setHSL(St(.08,.52,s),St(.55,.22,s),St(.11,.73,s));this.skyUniforms.uTop.value.copy(l),this.skyUniforms.uHorizon.value.copy(c),this.skyUniforms.uSun.value.copy(n),this.skyUniforms.uSunColor.value.copy(o),this.skyUniforms.uNight.value=r,this.fogColor.copy(c).lerp(new Lt(10467522),.5),this.scene.fog.color.copy(this.fogColor),this.cloudMat&&(this.cloudMat.color.copy(new Lt(16777215)).multiplyScalar(.3+.7*s),this.cloudMat.opacity=.2+.6*s),this.waterUniforms&&(this.waterUniforms.uSunDir.value.copy(n),this.waterUniforms.uSunColor.value.copy(o),this.waterUniforms.uNight.value=r,this.waterUniforms.uSky.value.copy(c).lerp(l,.5),this.waterUniforms.uFogColor.value.copy(this.fogColor)),this.hemi&&(this.scene.background=null),this.night=r,this.runwayLights&&(this.runwayLights.visible=r>.25),this.carrierLights&&(this.carrierLights.visible=r>.2)}buildTerrain(){const t=this.quality,e=t==="low"?150:t==="medium"?200:t==="ultra"?300:250,i=new ci(Qt,Qt,e,e);i.rotateX(-Math.PI/2);const n=i.attributes.position,s=new Float32Array(n.count*3),r=new Lt,o=3;for(let h=0;h<n.count;h++){const u=n.getX(h),d=n.getZ(h),f=be(u,d);n.setY(h,f);const p=be(u-o,d),x=be(u+o,d),g=be(u,d-o),m=be(u,d+o),y=Math.min(1,Math.hypot(x-p,m-g)/(2*o)*1.2);r.copy($x(f,y,u,d)),s[h*3]=r.r,s[h*3+1]=r.g,s[h*3+2]=r.b}i.setAttribute("color",new Fe(s,3)),i.computeVertexNormals();const l=nh(128,128,(h,u,d)=>{for(let f=0;f<d;f++)for(let p=0;p<u;p++){const x=205+Math.random()*50;h.fillStyle=`rgb(${x},${x},${x})`,h.fillRect(p,f,1,1)}},150),c=new Ie({vertexColors:!0,map:l,roughness:.95,metalness:.02});this.terrain=new $t(i,c),this.terrain.receiveShadow=!0,this.terrain.name="terrain",this.scene.add(this.terrain)}buildWater(){const t=y1(512);this.depthMap=t;const e=new ci(7200,7200,this.quality==="low"?80:180,this.quality==="low"?80:180);e.rotateX(-Math.PI/2);const i={uTime:{value:0},uSunDir:{value:this.sunDir.clone()},uSunColor:{value:new Lt(16770751)},uDeep:{value:new Lt(403252)},uShallow:{value:new Lt(1802112)},uSky:{value:new Lt(12176850)},uFogColor:{value:this.fogColor.clone()},uDepth:{value:t.texture},uNight:{value:0},uStorm:{value:0}};this.waterUniforms=i;const n=new Oi({uniforms:i,vertexShader:M1,fragmentShader:S1});this.water=new $t(e,n),this.water.position.y=.15,this.water.renderOrder=1,this.scene.add(this.water)}buildRoads(){const t=[{name:"north-east",pts:[[0,-370],[60,-310],[120,-250],[180,-190],[280,-110],[370,-25],[450,70]]},{name:"east-south",pts:[[450,70],[438,150],[400,240],[340,330],[275,405]]},{name:"central",pts:[[0,-360],[-25,-270],[-5,-160],[15,-40],[55,90],[115,220],[180,330],[245,415]]},{name:"landing",pts:[[-880,130],[-820,170],[-800,230]]}];this.roadPaths=[];const e=new Ie({color:4145208,roughness:.94,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-2}),i=new Be({color:11052170,transparent:!0,opacity:.55});for(const n of t){const s=new jh(n.pts.map(x=>new A(x[0],0,x[1]))),r=100,o=3.8,l=[],c=[],h=[],u=[];for(let x=0;x<=r;x++){const g=x/r,m=s.getPoint(g),y=s.getTangent(g),M=-y.z,_=y.x,w=be(m.x+M*o,m.z+_*o)+.16,E=be(m.x-M*o,m.z-_*o)+.16,v=(w+E)/2;if(l.push(m.x+M*o,w,m.z+_*o,m.x-M*o,E,m.z-_*o),c.push(0,g*24,1,g*24),u.push({x:m.x,z:m.z,y:v}),x<r){const S=x*2;h.push(S,S+1,S+2,S+1,S+3,S+2)}}const d=new Le;d.setAttribute("position",new xe(l,3)),d.setAttribute("uv",new xe(c,2)),d.setIndex(h),d.computeVertexNormals();const f=new $t(d,e);f.receiveShadow=!0,this.scene.add(f);const p=[];for(let x=0;x<u.length-2;x+=3){const g=u[x],m=u[x+1],y=m.x-g.x,M=m.z-g.z,_=Math.hypot(y,M)||1;if(_<.5)continue;const w=-M/_*.12,E=y/_*.12;p.push(g.x-w,g.y+.04,g.z-E,g.x+w,g.y+.04,g.z+E,m.x+w,m.y+.04,m.z+E,m.x-w,m.y+.04,m.z-E)}if(p.length){const x=new Le;x.setAttribute("position",new xe(p,3)),x.setIndex(p.length/3>65535?[]:Array.from({length:p.length/12},(g,m)=>[m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3]).flat()),x.computeVertexNormals(),this.scene.add(new $t(x,i))}this.roadPaths.push({name:n.name,points:s.getPoints(150).map(x=>({x:x.x,z:x.z}))})}}buildVegetation(){const t=(()=>{let S=4242;return()=>(S=S*16807%2147483647,S/2147483647)})(),e=n1(),i=this.quality==="low"?300:520,n=new Ie({color:6967863,roughness:1,vertexColors:!1}),s=new Ie({color:4747063,roughness:.9,side:ii}),r=new bn(e.trunk,n,i),o=new bn(e.leaves,s,i),l=new de,c=new vi,h=new A,u=new A,d=new A(0,1,0);let f=0,p=0;for(;f<i&&p++<8e3;){const S=(t()-.5)*2250,P=(t()-.5)*2250,R=be(S,P);if(R<2.5||R>52||this.nearRoad(S,P,7)||this.nearBase(S,P,46))continue;const L=.68+t()*.85;u.set(S,R-.1,P),c.setFromAxisAngle(d,t()*6.28),h.set(L,L*(.9+t()*.25),L),l.compose(u,c,h),r.setMatrixAt(f,l),o.setMatrixAt(f,l),f++}r.count=f,o.count=f,r.instanceMatrix.needsUpdate=!0,o.instanceMatrix.needsUpdate=!0,r.castShadow=this.quality!=="low",o.castShadow=this.quality==="ultra",this.scene.add(r),this.scene.add(o),this.palms={trunks:r,leaves:o};const x=s1(),g=new Ie({color:7171168,roughness:1,vertexColors:!1}),m=new bn(x,g,260);for(f=0,p=0;f<260&&p++<5e3;){const S=(t()-.5)*2350,P=(t()-.5)*2350,R=be(S,P);if(R<.5||R>66)continue;const L=.7+t()*2.8;u.set(S,R,P),c.setFromAxisAngle(d,t()*6.28),h.set(L,L*(.5+t()*.6),L*(.8+t()*.5)),l.compose(u,c,h),m.setMatrixAt(f++,l)}m.count=f,m.instanceMatrix.needsUpdate=!0,m.castShadow=!1,m.receiveShadow=!0,this.scene.add(m);const y=new gl(.6,0),M=new Ie({color:4875830,roughness:1,flatShading:!0}),_=new bn(y,M,800);for(f=0,p=0;f<800&&p++<1e4;){const S=(t()-.5)*2250,P=(t()-.5)*2250,R=be(S,P);if(R<2||R>45||this.nearRoad(S,P,3))continue;const L=.5+t()*1.2;u.set(S,R+.2,P),c.setFromAxisAngle(d,t()*6.28),h.set(L,L*(.6+t()*.8),L),l.compose(u,c,h),_.setMatrixAt(f++,l)}_.count=f,_.instanceMatrix.needsUpdate=!0,this.scene.add(_);const w=new Ie({color:11889247,roughness:.9,flatShading:!0}),E=new cr(.6,1.8,5),v=new bn(E,w,200);for(f=0,p=0;f<200&&p++<6e3;){const S=430+(t()-.5)*420,P=820+(t()-.5)*330,R=be(S,P);if(R>-.8||R<-8)continue;const L=.6+t()*2;u.set(S,R+.6,P),c.setFromAxisAngle(d,t()*6.28),h.set(L,L,L),l.compose(u,c,h),v.setMatrixAt(f++,l)}v.count=f,v.instanceMatrix.needsUpdate=!0,this.scene.add(v)}buildMap(){this.mapCanvas=_1(640,this.roadPaths),this.mapTexture=new Yi(this.mapCanvas),this.mapTexture.colorSpace=qe}buildWeather(){const e=new Le,i=new Float32Array(2200*3);for(let s=0;s<2200;s++)i[s*3]=(Math.random()-.5)*90,i[s*3+1]=Math.random()*50,i[s*3+2]=(Math.random()-.5)*90;e.setAttribute("position",new Fe(i,3));const n=new $h({color:10468810,size:.32,transparent:!0,opacity:.5,depthWrite:!1,sizeAttenuation:!0});this.rain=new Kh(e,n),this.rain.frustumCulled=!1,this.rain.visible=!1,this.scene.add(this.rain),this.wind=0}setWeather(t){this.weather=t;const e=this.scene.fog,o=t==="rain"?{fog:.0016,sun:.55,hemi:.75,rain:1,storm:0,wind:3}:t==="fog"?{fog:.0045,sun:.5,hemi:.85,rain:0,storm:.2,wind:1}:t==="storm"?{fog:.003,sun:.26,hemi:.55,rain:2,storm:1,wind:8}:{fog:6e-4,sun:1,hemi:1,rain:0,storm:0,wind:0};e.density=o.fog,this.weatherSun=o.sun,this.weatherHemi=o.hemi,this.rain&&(this.rain.visible=o.rain>0,this.rain.material.opacity=o.rain===2?.7:.42,this.rain.material.size=o.rain===2?.24:.3),this.skyUniforms&&(this.skyUniforms.uStorm.value=o.storm),this.waterUniforms&&(this.waterUniforms.uStorm.value=o.storm),this.cloudMat&&(this.cloudMat.opacity=(this.cloudMat.opacity||.5)*(t==="clear"?1:1.25)),this.stormLevel=o.storm,this.wind=o.wind,this.applyWeatherLight()}applyWeatherLight(){this.sun&&(this.sun.intensity*=this.weatherSun||1),this.hemi&&(this.hemi.intensity*=this.weatherHemi||1)}addCollider(t,e,i,n,s=0){this.colliders.push({x:t,z:e,hw:i,hd:n,rot:s,cos:Math.cos(-s),sin:Math.sin(-s)})}addSurface(t,e,i,n,s,r=0){this.surfaces.push({x:t,z:e,hw:i,hd:n,y:s,rot:r,cos:Math.cos(-r),sin:Math.sin(-r)})}surfaceAt(t,e){for(const i of this.surfaces){const n=t-i.x,s=e-i.z,r=n*i.cos-s*i.sin,o=n*i.sin+s*i.cos;if(Math.abs(r)<i.hw&&Math.abs(o)<i.hd)return i.y}return null}groundAt(t,e){const i=be(t,e),n=this.surfaceAt(t,e);return n!==null?Math.max(i,n):i}resolveCollision(t,e){for(const i of this.colliders){const n=t.x-i.x,s=t.z-i.z,r=n*i.cos-s*i.sin,o=n*i.sin+s*i.cos,l=ot(r,-i.hw,i.hw),c=ot(o,-i.hd,i.hd);let h=r-l,u=o-c,d=Math.hypot(h,u);if(d<e){d<.001&&(h=1,u=0,d=1);const f=(e-d)/d,p=h*i.cos+u*i.sin,x=-h*i.sin+u*i.cos;t.x+=p*f,t.z+=x*f}}return t}nearBase(t,e,i){for(const n of Zc)if(Math.hypot(t-n.x,e-n.z)<n.r+i)return!0;return!1}nearRoad(t,e,i){for(const n of this.roadPaths)for(let s=0;s<n.points.length;s+=2){const r=n.points[s];if(Math.abs(t-r.x)<i+2&&Math.abs(e-r.z)<i+2&&Math.hypot(t-r.x,e-r.z)<i)return!0}return!1}addBuilding(t,e={}){if(t.position.y===0&&e.ground!==!1){const n=e.x??t.position.x,s=e.z??t.position.z;t.position.y=this.groundAt(n,s)}const i={group:t,hp:e.hp||500,maxHp:e.hp||500,destroyed:!1,x:e.x||0,z:e.z||0,radius:e.radius||14,name:e.name||"STRUCTURE",materials:[],fire:null};return t.traverse(n=>{n.isMesh&&n.material&&i.materials.push(n.material)}),this.buildings.push(i),e.collide!==!1&&this.addCollider(e.x,e.z,e.hw||6,e.hd||6,e.rot||0),this.scene.add(t),i}damageBuilding(t,e){if(t.destroyed)return!1;t.hp-=e;const i=ot(t.hp/t.maxHp,0,1);for(const n of t.materials)n.color&&n.color.setScalar(.35+.65*i);if(t.hp<=0){t.destroyed=!0,t.hp=0,t.group.rotation.z+=(Math.random()-.5)*.06,t.group.position.y-=.4;for(const n of t.materials)n.color&&n.color.setHex(2302752);return!0}return!1}nearestBuilding(t,e,i=30){let n=null,s=i*i;for(const r of this.buildings){if(r.destroyed)continue;const o=(r.x-t)**2+(r.z-e)**2;o<s&&(s=o,n=r)}return n}update(t,e,i,n){if(this.sky&&n&&this.sky.position.copy(n.position),this.clouds&&n&&(this.clouds.position.x=n.position.x,this.clouds.position.z=n.position.z),this.waterUniforms&&(this.waterUniforms.uTime.value=e),this.cloudTex&&(this.cloudTex.offset.x=e*9e-4%1,this.cloudTex.offset.y=e*4e-4%1),i&&this.sun&&(this.sun.position.copy(i).addScaledVector(this.sunDir,210),this.sun.target.position.copy(i),this.sun.target.updateMatrixWorld()),this.rain&&this.rain.visible&&n){const s=this.rain.geometry.attributes.position.array,r=s.length/3,o=this.weather==="storm"?65:40;for(let l=0;l<r;l++)s[l*3+1]-=t*o,s[l*3]+=t*(this.wind||0)*.4,s[l*3+1]<-4&&(s[l*3]=(Math.random()-.5)*90,s[l*3+1]=42+Math.random()*20,s[l*3+2]=(Math.random()-.5)*90);this.rain.geometry.attributes.position.needsUpdate=!0,this.rain.position.set(n.position.x,0,n.position.z)}if(this.dynamicLights)for(const s of this.dynamicLights)s.userData.blink&&(s.material.opacity=Math.sin(e*3+s.userData.phase)>.4?1:.15)}setQuality(t){if(this.quality=t,this.sun){const e=t==="low"?1024:2048;this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.sun.castShadow=t!=="low"}}mapPoint(t,e,i){return[(t+Wi)/Qt*i,(e+Wi)/Qt*i]}}function Zn(){return new Promise(a=>setTimeout(a,0))}const E1=new A;function Au(){const a=document.createElement("canvas");a.width=a.height=64;const t=a.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Yi(a)}const A1=`
attribute float size; attribute vec3 pcolor; attribute float alpha;
varying vec3 vColor; varying float vAlpha;
void main(){
  vColor = pcolor; vAlpha = alpha;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = size * (420.0 / max(1.0, -mv.z));
  gl_Position = projectionMatrix * mv;
}`,R1=`
uniform sampler2D map;
varying vec3 vColor; varying float vAlpha;
void main(){
  vec4 t = texture2D(map, gl_PointCoord);
  if(t.a < .01) discard;
  gl_FragColor = vec4(vColor, t.a * vAlpha);
}`;class ch{constructor(t,e,i=!1){this.max=e,this.items=[],this.geo=new Le,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.siz=new Float32Array(e),this.alp=new Float32Array(e),this.geo.setAttribute("position",new Fe(this.pos,3).setUsage(jn)),this.geo.setAttribute("pcolor",new Fe(this.col,3).setUsage(jn)),this.geo.setAttribute("size",new Fe(this.siz,1).setUsage(jn)),this.geo.setAttribute("alpha",new Fe(this.alp,1).setUsage(jn));const n=new Oi({uniforms:{map:{value:Au()}},vertexShader:A1,fragmentShader:R1,transparent:!0,depthWrite:!1,blending:i?rn:is});this.points=new Kh(this.geo,n),this.points.frustumCulled=!1,this.points.renderOrder=6,t.add(this.points)}spawn(t,e,i,n,s,r,o,l,c,h=0,u=.98){this.items.length>=this.max&&this.items.shift(),this.items.push({x:t,y:e,z:i,vx:n,vy:s,vz:r,size:o,color:l,life:c,maxLife:c,grow:h,drag:u})}update(t){const e=this.items;for(let n=e.length-1;n>=0;n--){const s=e[n];if(s.life-=t,s.life<=0){e.splice(n,1);continue}s.vy+=s.grow*.35*t,s.vx*=s.drag,s.vy*=s.drag,s.vz*=s.drag,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.size+=s.grow*t}const i=e.length;for(let n=0;n<i;n++){const s=e[n];this.pos[n*3]=s.x,this.pos[n*3+1]=s.y,this.pos[n*3+2]=s.z,this.col[n*3]=s.color.r,this.col[n*3+1]=s.color.g,this.col[n*3+2]=s.color.b,this.siz[n]=Math.max(.05,s.size),this.alp[n]=Math.max(0,Math.min(1,s.life/s.maxLife*.85))}this.geo.setDrawRange(0,i),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.pcolor.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0,this.geo.attributes.alpha.needsUpdate=!0}}class C1{constructor(t){this.scene=t,this.smokePool=new ch(t,420,!1),this.firePool=new ch(t,320,!0),this.tracers=[];const e=new Le;this.tracerPos=new Float32Array(320*3),this.tracerCol=new Float32Array(320*3),e.setAttribute("position",new Fe(this.tracerPos,3).setUsage(jn)),e.setAttribute("color",new Fe(this.tracerCol,3).setUsage(jn)),this.tracerGeo=e,this.tracerLines=new tf(e,new Yh({vertexColors:!0,transparent:!0,opacity:.9,blending:rn,depthWrite:!1})),this.tracerLines.frustumCulled=!1,t.add(this.tracerLines),this.flashes=[];const i=Au();for(let s=0;s<10;s++){const r=new Ws({map:i,color:16761962,transparent:!0,blending:rn,depthWrite:!1,opacity:0}),o=new ja(r);o.scale.setScalar(1),o.visible=!1,t.add(o),this.flashes.push({sp:o,life:0})}this.bulletPool=[],this.skids=[];const n=new ci(1,1);n.rotateX(-Math.PI/2);for(let s=0;s<64;s++){const r=new Be({color:1907480,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),o=new $t(n,r);o.visible=!1,o.renderOrder=2,t.add(o),this.skids.push({mesh:o,life:0,max:1})}this.skidIdx=0,this.bloodMarks=[];for(let s=0;s<48;s++){const r=new Be({color:7155494,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),o=new $t(n,r);o.visible=!1,o.renderOrder=3,t.add(o),this.bloodMarks.push({mesh:o,life:0,max:1})}this.bloodIdx=0;for(let s=0;s<90;s++){const r=new Ws({map:i,color:16773296,transparent:!0,blending:rn,depthWrite:!1,opacity:0}),o=new ja(r);o.scale.setScalar(.16),o.visible=!1,o.renderOrder=7,t.add(o),this.bulletPool.push({sp:o,busy:!1})}this.bulletCursor=0,this.waves=[];for(let s=0;s<6;s++){const r=new $t(new xl(.6,1,28),new Be({color:16764565,transparent:!0,opacity:0,side:ii,depthWrite:!1,blending:rn}));r.rotation.x=-Math.PI/2,r.visible=!1,t.add(r),this.waves.push({mesh:r,life:0,max:1,scale:1})}this.lights=[];for(let s=0;s<4;s++){const r=new uu(16751178,0,60,2);t.add(r),this.lights.push({light:r,life:0,max:1})}this.decals=[];for(let s=0;s<40;s++){const r=new $t(new ci(.45,.45),new Be({color:1118481,transparent:!0,opacity:0,depthWrite:!1}));r.visible=!1,t.add(r),this.decals.push({mesh:r,life:0})}this.decalIndex=0}tracer(t,e,i=16764040){const n=E1.copy(e).sub(t),s=n.length();if(s<.01)return;n.multiplyScalar(1/s);let r=this.bulletPool.find(l=>!l.busy);if(!r){const l=this.tracers.shift();l?.head&&(l.head.sp.visible=!1,l.head.busy=!1,r=l.head)}if(!r)return;r.busy=!0,r.sp.visible=!0,r.sp.material.color.setHex(i),r.sp.material.opacity=1,r.sp.position.copy(t),r.sp.scale.setScalar(.18);const o=ot(s*16,160,760);this.tracers.push({a:t.clone(),b:e.clone(),dir:n.clone(),dist:s,travelled:0,speed:o,life:Math.min(1.2,s/o+.075),color:new Lt(i),head:r})}muzzle(t,e,i=1){const n=this.flashes.find(s=>s.life<=0)||this.flashes[0];n.life=.06,n.max=.06,n.sp.position.copy(t),n.sp.visible=!0,n.sp.scale.setScalar(.9*i),n.sp.material.opacity=1}smoke(t,e=1,i=1.4,n=9145220){const s=new Lt(n);s.offsetHSL(0,0,(Math.random()-.5)*.1),this.smokePool.spawn(t.x+Z(-.3,.3),t.y,t.z+Z(-.3,.3),Z(-.4,.4),Z(.4,1.2),Z(-.4,.4),e*1.4,s,i*Z(.8,1.3),e*1.1,.97)}fire(t,e=1){const i=new Lt().setHSL(Z(.03,.1),1,Z(.5,.66));this.firePool.spawn(t.x,t.y,t.z,Z(-.6,.6),Z(1.4,3),Z(-.6,.6),e*.8,i,Z(.25,.55),e*1.4,.96)}dust(t,e=1,i=11114354){const n=new Lt(i);this.smokePool.spawn(t.x,t.y+.1,t.z,Z(-1.4,1.4),Z(.6,2.4),Z(-1.4,1.4),e*.7,n,Z(.5,1.1),e*1.4,.94)}sparks(t,e=8,i=16759654){for(let n=0;n<e;n++){const s=new Lt(i);this.firePool.spawn(t.x,t.y,t.z,Z(-5,5),Z(1,6),Z(-5,5),Z(.08,.2),s,Z(.2,.5),-.2,.96)}}blood(t,e=null){const i=e==="blue"?new Lt(4157352):e==="red"?new Lt(10236712):new Lt(7557192);for(let n=0;n<4;n++)this.smokePool.spawn(t.x+Z(-.18,.18),t.y+Z(-.15,.15),t.z+Z(-.18,.18),Z(-.5,.5),Z(.2,1.1),Z(-.5,.5),Z(.16,.3),i,Z(.7,1.4),Z(.3,.6),.985)}skid(t,e=0,i=.55,n=3.2){const s=this.skids[this.skidIdx%this.skids.length];this.skidIdx++,s&&(s.life=26,s.max=26,s.mesh.visible=!0,s.mesh.position.set(t.x,t.y+.03,t.z),s.mesh.rotation.set(0,e,0),s.mesh.scale.set(i,1,n),s.mesh.material.opacity=.62)}bloodMark(t,e=null,i=1){const n=this.bloodMarks[this.bloodIdx%this.bloodMarks.length];this.bloodIdx++,n&&(n.life=34,n.max=34,n.mesh.visible=!0,n.mesh.position.set(t.x,t.y+.04,t.z),n.mesh.rotation.set(0,Z(0,6.28),0),n.mesh.scale.setScalar(Z(.7,1.5)*i),n.mesh.material.color.setHex(e==="blue"?3104140:e==="red"?9054754:7155494),n.mesh.material.opacity=.72)}explosion(t,e=1,i=!1){const n=Math.floor(14*e);for(let o=0;o<n;o++){const l=new Lt().setHSL(Z(.02,.12),1,Z(.5,.7));this.firePool.spawn(t.x+Z(-1,1)*e,t.y+Z(0,1.4)*e,t.z+Z(-1,1)*e,Z(-4,4)*e,Z(2,9)*e,Z(-4,4)*e,Z(.6,1.6)*e,l,Z(.3,.8),e*1.5,.93)}for(let o=0;o<n;o++)this.smokePool.spawn(t.x+Z(-1.5,1.5)*e,t.y+Z(.2,2)*e,t.z+Z(-1.5,1.5)*e,Z(-1.5,1.5),Z(1.6,4),Z(-1.5,1.5),Z(1.2,2.4)*e,new Lt(i?14148834:4012854),Z(1.4,3),e*1.2,.96);this.sparks(t,Math.floor(10*e));const s=this.waves.find(o=>o.life<=0)||this.waves[0];s.life=.55,s.max=.55,s.scale=e*10,s.mesh.position.copy(t),s.mesh.position.y+=.2,s.mesh.visible=!0;const r=this.lights.find(o=>o.life<=0)||this.lights[0];r.life=.4,r.max=.4,r.light.position.copy(t),r.light.position.y+=2,r.light.intensity=40*e,this.shake=Math.min(1,(this.shake||0)+.25*e)}impact(t,e,i="ground"){i==="ground"?this.dust(t,.6):i==="metal"?this.sparks(t,5,16769184):this.dust(t,.4,10197132)}decal(t,e){const i=this.decals[this.decalIndex++%this.decals.length];i.life=14,i.mesh.visible=!0,i.mesh.material.opacity=.75,i.mesh.position.copy(t).addScaledVector(e,.05),i.mesh.lookAt(t.clone().add(e))}update(t){this.smokePool.update(t),this.firePool.update(t);for(const i of this.skids)i.life<=0||(i.life-=t,i.mesh.material.opacity=Math.max(0,i.life/i.max*.62),i.life<=0&&(i.mesh.visible=!1));for(const i of this.bloodMarks)i.life<=0||(i.life-=t,i.mesh.material.opacity=Math.max(0,i.life/i.max*.72),i.life<=0&&(i.mesh.visible=!1));for(let i=this.tracers.length-1;i>=0;i--){const n=this.tracers[i];n.life-=t,n.travelled=Math.min(n.dist,n.travelled+n.speed*t),n.head&&n.travelled<n.dist+1&&(n.head.sp.position.copy(n.a).addScaledVector(n.dir,n.travelled),n.head.sp.scale.setScalar(.14+.1*Math.min(1,n.speed/760))),n.life<=0&&(n.head&&(n.head.busy=!1,n.head.sp.visible=!1),this.tracers.splice(i,1))}const e=Math.min(this.tracers.length,160);for(let i=0;i<e;i++){const n=this.tracers[i],s=i*6,r=n.travelled,o=Math.max(0,r-7);this.tracerPos[s]=n.a.x+n.dir.x*o,this.tracerPos[s+1]=n.a.y+n.dir.y*o,this.tracerPos[s+2]=n.a.z+n.dir.z*o,this.tracerPos[s+3]=n.a.x+n.dir.x*r,this.tracerPos[s+4]=n.a.y+n.dir.y*r,this.tracerPos[s+5]=n.a.z+n.dir.z*r,this.tracerCol[s]=n.color.r,this.tracerCol[s+1]=n.color.g,this.tracerCol[s+2]=n.color.b,this.tracerCol[s+3]=n.color.r*1.5,this.tracerCol[s+4]=n.color.g*1.5,this.tracerCol[s+5]=n.color.b*1.5}this.tracerGeo.setDrawRange(0,e*2),this.tracerGeo.attributes.position.needsUpdate=!0,this.tracerGeo.attributes.color.needsUpdate=!0;for(const i of this.flashes)i.life>0&&(i.life-=t,i.sp.material.opacity=Math.max(0,i.life/i.max),i.sp.scale.setScalar(.8+(1-i.life/i.max)*1.2),i.life<=0&&(i.sp.visible=!1));for(const i of this.waves)if(i.life>0){i.life-=t;const n=1-i.life/i.max;i.mesh.scale.setScalar(.4+n*i.scale),i.mesh.material.opacity=(1-n)*.55,i.life<=0&&(i.mesh.visible=!1)}for(const i of this.lights)i.life>0&&(i.life-=t,i.light.intensity=Math.max(0,i.life/i.max)*45,i.life<=0&&(i.light.intensity=0));for(const i of this.decals)i.life>0&&(i.life-=t,i.life<2&&(i.mesh.material.opacity=i.life/2*.75),i.life<=0&&(i.mesh.visible=!1));this.shake=Math.max(0,(this.shake||0)-t*2.2)}}class P1{constructor(){this.ctx=null,this.ready=!1,this.master=null,this.musicGain=null,this.sfx=null,this.vol=.8,this.musicVol=.35,this.radioOn=!0,this.engine=null,this.rotor=null,this.ambience=null,this.lastFoot=0,this.lastRadio=0,this.phrases=["Вижу противника, квадрат два-семь.","Цель захвачена. Держим позицию.","Нужна поддержка у гавани.","Танк противника на восточном направлении.","Вертушка заходит с юга.","Перезарядка, прикройте меня!","Авианосец на связи, курс прежний.","Раненый боец, нужен медик.","Противник на точке Чарли.","Огонь по готовности.","Отходим к побережью."],this.phraseIdx=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.vol,this.master.connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=1,this.sfx.connect(this.master),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicVol*.55,this.musicGain.connect(this.master),this.ready=!0,this.makeNoise(),this.startAmbience(),this.startMusic(),this.setVolumes(this.vol,this.musicVol)}catch(t){console.warn("audio init failed",t)}}setVolumes(t,e){this.vol=t,this.musicVol=e,this.master&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05),this.musicGain&&this.musicGain.gain.setTargetAtTime(e*.5,this.ctx.currentTime,.1)}makeNoise(){const t=this.ctx.sampleRate*2,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=e.getChannelData(0);for(let n=0;n<t;n++)i[n]=Math.random()*2-1;this.noise=e}noiseSource(t=!0){const e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=t,e}startAmbience(){if(!this.ctx)return;const t=this.noiseSource(),e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=380;const i=this.ctx.createGain();i.gain.value=.06;const n=this.ctx.createOscillator();n.frequency.value=.11;const s=this.ctx.createGain();s.gain.value=.035,n.connect(s),s.connect(i.gain),t.connect(e),e.connect(i),i.connect(this.master),t.start(),n.start();const r=this.noiseSource(),o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=520,o.Q.value=.4;const l=this.ctx.createGain();l.gain.value=.018,r.connect(o),o.connect(l),l.connect(this.master),r.start(),this.ambience={ocean:i,wind:l}}startMusic(){if(!this.ctx)return;const t=this.ctx.createOscillator();t.type="sine",t.frequency.value=55;const e=this.ctx.createOscillator();e.type="sine",e.frequency.value=82.5;const i=this.ctx.createOscillator();i.type="triangle",i.frequency.value=110,i.detune.value=7;const n=this.ctx.createGain();n.gain.value=.045;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=420,t.connect(s),e.connect(s),i.connect(s),s.connect(n),n.connect(this.musicGain),t.start(),e.start(),i.start();const r=this.ctx.createOscillator();r.frequency.value=.07;const o=this.ctx.createGain();o.gain.value=.02,r.connect(o),o.connect(n.gain),r.start(),this.musicNodes={o1:t,o2:e,o3:i,g:n}}setMusicDuck(t){this.musicGain&&this.musicGain.gain.setTargetAtTime(this.musicVol*.5*t,this.ctx.currentTime,.5)}gun(t,e=1,i=!1){if(!this.ready)return;const n=this.ctx.currentTime,s=this.noiseSource(!1),r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=i?500:1200,r.Q.value=i?1.5:.7;const o=this.ctx.createGain();if(o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(.22*e,n+.004),o.gain.exponentialRampToValueAtTime(.001,n+(i?.35:.12)),s.connect(r),r.connect(o),o.connect(this.sfx),s.start(n),s.stop(n+.4),!i){const l=this.ctx.createOscillator();l.type="square",l.frequency.setValueAtTime(140,n),l.frequency.exponentialRampToValueAtTime(50,n+.07);const c=this.ctx.createGain();c.gain.setValueAtTime(.08*e,n),c.gain.exponentialRampToValueAtTime(.001,n+.08),l.connect(c),c.connect(this.sfx),l.start(n),l.stop(n+.09)}}boom(t,e=1){if(!this.ready)return;const i=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(90,i),n.frequency.exponentialRampToValueAtTime(24,i+.8);const s=this.ctx.createGain();s.gain.setValueAtTime(.5*e,i),s.gain.exponentialRampToValueAtTime(.001,i+1.2),n.connect(s),s.connect(this.sfx),n.start(i),n.stop(i+1.2);const r=this.noiseSource(!1),o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=900;const l=this.ctx.createGain();l.gain.setValueAtTime(.5*e,i),l.gain.exponentialRampToValueAtTime(.001,i+1.4),r.connect(o),o.connect(l),l.connect(this.sfx),r.start(i),r.stop(i+1.5)}explosion(t=0){const e=Math.max(.05,Math.min(1,1-t/500));this.boom(null,e)}footstep(){if(!this.ready)return;const t=this.ctx.currentTime;if(t-this.lastFoot<.25)return;this.lastFoot=t;const e=this.noiseSource(!1),i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=260+Math.random()*140;const n=this.ctx.createGain();n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(i),i.connect(n),n.connect(this.sfx),e.start(t),e.stop(t+.12)}click(){if(!this.ready)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="square",e.frequency.value=780;const i=this.ctx.createGain();i.gain.setValueAtTime(.03,t),i.gain.exponentialRampToValueAtTime(.001,t+.04),e.connect(i),i.connect(this.sfx),e.start(t),e.stop(t+.05)}reload(){if(!this.ready)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const i=this.ctx.createOscillator();i.type="square",i.frequency.value=220+e*90;const n=this.ctx.createGain();n.gain.setValueAtTime(.04,t+e*.16),n.gain.exponentialRampToValueAtTime(.001,t+e*.16+.07),i.connect(n),n.connect(this.sfx),i.start(t+e*.16),i.stop(t+e*.16+.08)}}hit(t=!1){if(!this.ready)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="sine",i.frequency.value=t?880:520;const n=this.ctx.createGain();n.gain.setValueAtTime(.07,e),n.gain.exponentialRampToValueAtTime(.001,e+.12),i.connect(n),n.connect(this.sfx),i.start(e),i.stop(e+.13)}alarm(){if(!this.ready)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=620;const n=this.ctx.createGain();n.gain.setValueAtTime(.05,t+e*.18),n.gain.exponentialRampToValueAtTime(.001,t+e*.18+.14),i.connect(n),n.connect(this.sfx),i.start(t+e*.18),i.stop(t+e*.18+.15)}}setEngine(t,e,i){if(!this.ready)return;if(!this.engine){const r=this.ctx.createOscillator();r.type="sawtooth",r.frequency.value=40;const o=this.ctx.createOscillator();o.type="square",o.frequency.value=20;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=240;const c=this.ctx.createGain();c.gain.value=0,r.connect(l),o.connect(l),l.connect(c),c.connect(this.sfx),r.start(),o.start(),this.engine={o:r,o2:o,lp:l,g:c,kind:null}}if(!t){this.engine.g.gain.setTargetAtTime(0,this.ctx.currentTime,.15),this.engine.kind=null;return}if(this.engine.kind!==t){this.engine.kind=t;const r=t==="tank"?34:t==="truck"?52:t==="jet"?180:t==="heli"?70:60;this.engine.o.frequency.setTargetAtTime(r,this.ctx.currentTime,.2),this.engine.o2.frequency.setTargetAtTime(r/2,this.ctx.currentTime,.2)}const n=this.ctx.currentTime,s=.045+Math.abs(e)*.07+i*.03;this.engine.g.gain.setTargetAtTime(s,n,.12),this.engine.o.frequency.setTargetAtTime((this.engine.kind==="jet"?160:45)+i*(this.engine.kind==="jet"?260:70),n,.2),this.engine.lp.frequency.setTargetAtTime(220+i*500,n,.2)}stopEngine(){this.engine&&(this.engine.g.gain.setTargetAtTime(0,this.ctx.currentTime,.2),this.engine.kind=null)}setRotor(t,e=1){if(this.ready){if(t&&!this.rotor){const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=11;const n=this.ctx.createOscillator();n.type="sine",n.frequency.value=22;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=300;const r=this.ctx.createGain();r.gain.value=0,i.connect(s),n.connect(s),s.connect(r),r.connect(this.sfx),i.start(),n.start(),this.rotor={o:i,o2:n,g:r}}this.rotor&&(this.rotor.g.gain.setTargetAtTime(t?.06*e:0,this.ctx.currentTime,.2),this.rotor.o.frequency.setTargetAtTime(9+e*5,this.ctx.currentTime,.3))}}radio(t=!1){if(!this.ready||!this.radioOn)return;const e=this.ctx.currentTime;if(!t&&e-this.lastRadio<9)return;this.lastRadio=e;const i=this.noiseSource(!1),n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1800,n.Q.value=2;const s=this.ctx.createGain();if(s.gain.setValueAtTime(.03,e),s.gain.exponentialRampToValueAtTime(.001,e+.25),i.connect(n),n.connect(s),s.connect(this.sfx),i.start(e),i.stop(e+.3),"speechSynthesis"in window)try{const r=new SpeechSynthesisUtterance(this.phrases[this.phraseIdx++%this.phrases.length]);r.lang="ru-RU",r.volume=Math.min(.4,this.vol*.45),r.rate=1.15,r.pitch=.75,speechSynthesis.speak(r)}catch{}}radioText(){return this.phrases[this.phraseIdx%this.phrases.length]}}const jr=a=>document.getElementById(a),Ts={blue:"#4b9fe8",red:"#e8614f",neutral:"#9aa6a6"};class L1{constructor(t){this.game=t,this.el={};for(const e of["blue-tickets","red-tickets","blue-flags","red-flags","blue-fill","red-fill","match-timer","match-mode","capture-hud","cap-name","cap-fill","cap-status","cap-blue","cap-red","killfeed","objective-text","objective-sub","radio-feed","hp-fill","hp-val","stam-fill","weapon-block","w-name","w-mag","w-reserve","w-mode","vehicle-block","v-name","v-speed","v-hp","v-alt","v-alt-wrap","v-hint","interact","interact-text","notify","capture-toast","toast-title","toast-sub","spectate","replay-banner","replay-time","perf-fps","perf-ms","perf-dev","crosshair","vehicle-reticle","hud-team","hud-name","hud-role","squad-size","role-tag","mini-grid","minimap","tac-map","tac-objectives","tac-blue","tac-red","tac-vehicle-count","tac-selected","perf","lock-target","lock-name","igla-hud","igla-ammo","igla-state","v-cm"])this.el[e]=jr(e);this.mini=this.el.minimap.getContext("2d"),this.tac=this.el["tac-map"].getContext("2d"),this.tacZoom=1,this.hudT=0,this.miniT=0,this.tacT=0,this.kills=[],this.radios=[],this.toastT=0,this.notifyT=0,this.hitT=0,this.objectiveRows=""}setPerf(t,e,i){this.el["perf-fps"].textContent=t,this.el["perf-fps"].style.color=t>=50?"#65c88a":t>=30?"#e9b95a":"#e8614f",this.el["perf-ms"].textContent=e,this.el["perf-dev"].textContent=i||"AUTO"}kill(t,e,i,n,s,r){const o=`<b class="${e}">${t}</b>`,l=`<b class="${n}">${i}</b>`,c=`<div class="kf" ${r?'style="border-left-color:#e9b95a"':""}>${o} <span style="color:#5d7078">▸ ${s}</span> ${l}</div>`;this.kills.unshift({html:c,t:this.game.time}),this.kills.length>6&&this.kills.pop(),this.el.killfeed.innerHTML=this.kills.map(h=>h.html).join("")}radio(t){this.radios.unshift({text:t,t:this.game.time}),this.radios.length>4&&this.radios.pop(),this.el["radio-feed"].innerHTML=this.radios.map(e=>`<div class="radio-msg">${e.text}</div>`).join("")}notify(t,e=2.2){this.el.notify.textContent=t,this.el.notify.classList.add("show"),this.notifyT=e}toast(t,e){this.el["toast-title"].textContent=`${t} ${e==="neutral"?"NEUTRALIZED":"CAPTURED"}`,this.el["toast-sub"].textContent=e==="neutral"?"CAPTURE POINT CONTESTED":e==="blue"?"BLUE FEDERATION":"RED COALITION",this.el["toast-sub"].style.color=Ts[e]||"#e9b95a",this.el["capture-toast"].classList.remove("hidden"),this.toastT=3}hit(t=!1){const e=jr("hitmarker");if(!e)return;e.classList.add(t?"kill":"hit");const i=jr("crosshair-hit");i&&(i.style.opacity="1",setTimeout(()=>i.style.opacity="0",90)),setTimeout(()=>e.classList.remove("hit","kill"),130)}update(t){const e=this.game,i=e.player,n=e.match;if(this.hudT-=t,this.miniT-=t,this.tacT-=t,this.toastT>0&&(this.toastT-=t,this.toastT<=0&&this.el["capture-toast"].classList.add("hidden")),this.notifyT>0&&(this.notifyT-=t,this.notifyT<=0&&this.el.notify.classList.remove("show")),this.hudT>0){this.drawMinimap(t);return}if(this.hudT=.1,n){this.el["blue-tickets"].textContent=Math.max(0,Math.ceil(n.blueTickets)),this.el["red-tickets"].textContent=Math.max(0,Math.ceil(n.redTickets));const r=e.capturePoints.filter(l=>e.captureState[l.id].owner==="blue").length,o=e.capturePoints.filter(l=>e.captureState[l.id].owner==="red").length;this.el["blue-flags"].textContent=r,this.el["red-flags"].textContent=o,this.el["blue-fill"].style.width=ot(n.blueTickets/n.startTickets*100,0,100)+"%",this.el["red-fill"].style.width=ot(n.redTickets/n.startTickets*100,0,100)+"%",this.el["match-timer"].textContent=Fs(e.matchTime),this.el["match-mode"].textContent=n.mode==="sandbox"?"SANDBOX":n.mode==="testing"?"TEST RANGE":"CONQUEST"}if(i){const r=i.health<35;this.el["hp-fill"].style.width=ot(i.health,0,100)+"%",this.el["hp-fill"].parentElement.classList.toggle("low",r),this.el["hp-val"].textContent=Math.max(0,Math.ceil(i.health)),this.el["stam-fill"].style.width=ot(i.stamina,0,100)+"%",this.el["hud-team"].className="dot-mini "+(i.team==="red"?"red":""),this.el["hud-name"].textContent=i.name,this.el["hud-role"].textContent=(i.role||"rifleman").toUpperCase(),this.el["squad-size"].textContent="SQUAD "+(i.squadSize||1),this.el["role-tag"].textContent=(i.role||"rifleman").toUpperCase();const o=(f=>f.charAt(0).toUpperCase()+f.slice(1))(i.role||"rifleman");this.el["hud-role"].textContent=o,this.el["role-tag"].textContent=o;const l=i.inVehicle;if(this.el["weapon-block"].classList.toggle("hidden",!!l),this.el["vehicle-block"].classList.toggle("hidden",!l),this.el.crosshair.style.opacity=l?"0":"1",this.el["vehicle-reticle"].classList.toggle("hidden",!l||i.inVehicle.type==="jet"||i.inVehicle.type==="heli"||i.inVehicle.type==="boat"),!l)this.el["w-name"].textContent=i.weaponName||"AR-14 CARBINE",this.el["w-mag"].textContent=i.ammo??0,this.el["w-reserve"].textContent=i.reserve??0,this.el["w-mode"].textContent=i.reloading?"RELOADING":i.aiming?"SEMI · ADS":"AUTO",this.el["weapon-block"].classList.toggle("reloading",!!i.reloading),this.el.crosshair.classList.toggle("ads",!!i.aiming);else{const f=l;this.el["v-name"].textContent=f.name,this.el["v-speed"].textContent=Math.round(Math.abs(f.speed)*3.6),this.el["v-hp"].textContent=Math.max(0,Math.ceil(f.hp/f.maxHp*100));const p=Math.max(0,Math.round(f.pos.y));this.el["v-alt"].textContent=p,this.el["v-alt-wrap"].style.display=f.type==="jet"||f.type==="heli"?"flex":"none",this.el["v-hint"].textContent=e.touchEnabled?f.type==="jet"?"STICK PITCH/ROLL · THR UP/DOWN · GEAR":f.type==="heli"?"THR UP/DOWN · STICK STEER · CAM":f.type==="boat"?"STICK THROTTLE · FIRE BUTTON":"STICK THROTTLE · FIRE BUTTON · CAM":f.type==="jet"?"W/S PITCH · A/D ROLL · SHIFT THROTTLE · L GEAR":f.type==="heli"?"SPACE/CTRL COLLECTIVE · W/S FORWARD · A/D TURN":f.type==="boat"?"W/S THROTTLE · A/D STEER · LMB FIRE":"W/S THROTTLE · A/D STEER · MOUSE AIM · LMB FIRE";const x=f.type==="jet"||f.type==="heli";if(this.el["v-cm"].classList.toggle("hidden",!x),x){const g=f.flareCd>0;this.el["v-cm"].textContent=g?`FLARES RECHARGING ${f.flareCd.toFixed(1)}s`:`FLARES ×${f.flares} · X`,this.el["v-cm"].classList.toggle("empty",f.flares<=0)}}const c=e.playerCtrl;if(this.el["igla-hud"].classList.toggle("hidden",!!l),!l&&c){this.el["igla-ammo"].textContent="×"+c.iglaAmmo;const f=!!e.lockTarget;this.el["igla-state"].textContent=c.iglaAmmo<=0?"EMPTY":c.iglaCd>0?"RELOADING":f?"LOCK":"NO LOCK",this.el["igla-hud"].classList.toggle("locked",f),this.el["igla-hud"].classList.toggle("empty",c.iglaAmmo<=0)}const h=!l&&!!e.lockTarget;if(this.el["lock-target"].classList.toggle("hidden",!h),h){const f=e.lockTarget;this.el["lock-name"].textContent=(f.name||"AIRCRAFT")+" · "+Math.round(e.camera.position.distanceTo(f.pos))+"m"}this.el.spectate.classList.toggle("hidden",!i.dead&&!e.spectating),e.replay?(this.el["replay-banner"].classList.remove("hidden"),this.el["replay-time"].textContent=e.replay.t.toFixed(1)+"s",this.el["replay-banner"].querySelector("span:last-child").textContent="CRASH REPLAY · "+Math.max(0,5-e.replay.t).toFixed(1)+"s"):this.el["replay-banner"].classList.add("hidden");const u=this.el.interact.querySelector("kbd");if(u){const f=e.touchEnabled?"USE":"E";u.textContent!==f&&(u.textContent=f)}e.interactVehicle&&!l?(this.el.interact.classList.remove("hidden"),this.el["interact-text"].textContent=`ENTER ${e.interactVehicle.name}`):l?(this.el.interact.classList.remove("hidden"),this.el["interact-text"].textContent="EXIT VEHICLE"):this.el.interact.classList.add("hidden");const d=e.currentObjective();d&&(this.el["objective-text"].textContent=d.title,this.el["objective-sub"].textContent=d.sub)}const s=e.zoneNearPlayer();if(s){this.el["capture-hud"].classList.remove("hidden"),this.el["cap-name"].textContent=s.name;const r=e.captureState[s.id],o=e.zoneCounts[s.id]||{blue:0,red:0};let l=r.progress,c=Ts[r.captureTeam||r.owner];r.contested&&(c="#e9b95a"),this.el["cap-fill"].style.width=ot(l,0,100)+"%",this.el["cap-fill"].style.background=`linear-gradient(90deg,rgba(255,255,255,.15),${c})`,this.el["cap-status"].textContent=r.contested?"CONTESTED":r.owner==="neutral"?"NEUTRAL":`${r.owner.toUpperCase()} HELD`,this.el["cap-blue"].textContent=`${o.blue} BLUE`,this.el["cap-red"].textContent=`${o.red} RED`}else this.el["capture-hud"].classList.add("hidden");this.drawMinimap(t),e.mapOpen&&this.drawTactical()}drawMinimap(){if(this.miniT>0)return;this.miniT=.12;const t=this.game;if(!t.player||!t.world.mapCanvas)return;const e=this.mini,i=240,n=i/2,s=720,r=t.world.mapCanvas,o=r.width/Qt,l=s*o,c=t.player,h=((c.inVehicle?c.inVehicle.pos.x:c.pos.x)+Qt/2)/Qt*r.width,u=((c.inVehicle?c.inVehicle.pos.z:c.pos.z)+Qt/2)/Qt*r.height;e.clearRect(0,0,i,i),e.save(),e.beginPath(),e.arc(n,n,n-2,0,7),e.clip(),e.fillStyle="#061014",e.fillRect(0,0,i,i),e.drawImage(r,h-l/2,u-l/2,l,l,0,0,i,i);const d=i/s,f=(y,M)=>[n+(y-(c.inVehicle?c.inVehicle.pos.x:c.pos.x))*d,n+(M-(c.inVehicle?c.inVehicle.pos.z:c.pos.z))*d];for(const y of t.capturePoints){const[M,_]=f(y.x,y.z);if(M<-40||M>i+40||_<-40||_>i+40)continue;const w=Ts[t.captureState[y.id].owner];e.beginPath(),e.arc(M,_,y.r*d,0,7),e.fillStyle=w+"26",e.fill(),e.strokeStyle=w,e.lineWidth=1.5,e.stroke(),e.beginPath(),e.arc(M,_,4,0,7),e.fillStyle=w,e.fill(),e.font='bold 8px "Courier New"',e.fillStyle="#eaf2f4",e.textAlign="center",e.fillText(y.id,M,_-y.r*d-3)}for(const y of t.vehicles){if(y.destroyed||y.team!==t.player.team&&Math.hypot(y.pos.x-(c.inVehicle?c.inVehicle.pos.x:c.pos.x),y.pos.z-(c.inVehicle?c.inVehicle.pos.z:c.pos.z))>420)continue;const[M,_]=f(y.pos.x,y.pos.z);M<0||M>i||_<0||_>i||(e.save(),e.translate(M,_),e.rotate(-y.yaw),e.fillStyle=y.team==="blue"?"#6fc0ff":"#ff7a63",e.fillRect(-2.5,-2.5,5,5),e.restore())}for(const y of t.soldiers){if(y.dead||y.hidden||y.team!==t.player.team&&Math.hypot(y.pos.x-c.pos.x,y.pos.z-c.pos.z)>150)continue;const[M,_]=f(y.pos.x,y.pos.z);M<0||M>i||_<0||_>i||(e.beginPath(),e.arc(M,_,y.isPlayer?3.5:1.6,0,7),e.fillStyle=y.team==="blue"?"#9fd8ff":"#ff9a86",e.fill())}const[p,x]=f(c.inVehicle?c.inVehicle.pos.x:c.pos.x,c.inVehicle?c.inVehicle.pos.z:c.pos.z);e.save(),e.translate(p,x),e.rotate(-(c.inVehicle?c.inVehicle.yaw:c.yaw)),e.beginPath(),e.moveTo(0,-7),e.lineTo(5,5),e.lineTo(0,2),e.lineTo(-5,5),e.closePath(),e.fillStyle="#ffffff",e.fill(),e.strokeStyle="#0a1418",e.lineWidth=1,e.stroke(),e.restore(),e.restore(),c.inVehicle&&f(c.inVehicle.pos.x,c.inVehicle.pos.z),e.strokeStyle="rgba(160,200,215,.25)",e.lineWidth=1;for(let y=0;y<24;y++){const M=y/24*6.283;e.beginPath(),e.moveTo(n+Math.cos(M)*(n-6),n+Math.sin(M)*(n-6)),e.lineTo(n+Math.cos(M)*(n-2),n+Math.sin(M)*(n-2)),e.stroke()}const g=Math.floor((c.pos.x+Qt/2)/170),m=Math.floor((c.pos.z+Qt/2)/170);this.el["mini-grid"].textContent=`GRID ${g}.${String.fromCharCode(65+m%26)}`}drawTactical(){if(this.tacT>0)return;this.tacT=.1;const t=this.game,e=this.tac,i=this.el["tac-map"],n=i.width,s=i.height;e.clearRect(0,0,n,s),e.fillStyle="#04090c",e.fillRect(0,0,n,s);const r=t.world.mapCanvas,o=Math.min(n,s)*.92*this.tacZoom,l=(n-o)/2,c=(s-o)/2;e.imageSmoothingEnabled=!0,e.drawImage(r,l,c,o,o),e.strokeStyle="rgba(120,180,200,.1)",e.lineWidth=1;for(let M=1;M<10;M++)e.beginPath(),e.moveTo(l+o*M/10,c),e.lineTo(l+o*M/10,c+o),e.stroke(),e.beginPath(),e.moveTo(l,c+o*M/10),e.lineTo(l+o,c+o*M/10),e.stroke();const h=(M,_)=>[l+(M+Qt/2)/Qt*o,c+(_+Qt/2)/Qt*o];for(const M of t.capturePoints){const _=t.captureState[M.id],[w,E]=h(M.x,M.z),v=Ts[_.owner],S=M.r/Qt*o;e.beginPath(),e.arc(w,E,Math.max(10,S),0,7),e.fillStyle=v+"20",e.fill(),e.strokeStyle=v,e.lineWidth=2,e.stroke(),e.beginPath(),e.arc(w,E,Math.max(10,S),-Math.PI/2,-Math.PI/2+Math.PI*2*_.progress/100),e.strokeStyle=v,e.lineWidth=3,e.stroke(),e.fillStyle=v,e.fillRect(w-4,E-15,8,8),e.strokeStyle="#071014",e.strokeRect(w-4,E-15,8,8),e.font='bold 9px "Courier New"',e.fillStyle="#dce8ec",e.textAlign="center",e.fillText(M.id,w,E-18),e.font='8px "Courier New"',e.fillStyle="rgba(210,228,235,.85)",e.fillText(M.name,w,E+Math.max(10,S)+12),_.contested&&(e.fillStyle="#e9b95a",e.font='bold 7px "Courier New"',e.fillText("CONTESTED",w,E+Math.max(10,S)+21))}for(const M of t.vehicles){if(M.destroyed)continue;const[_,w]=h(M.pos.x,M.pos.z);e.fillStyle=M.team==="blue"?"#72c5ff":"#ff8a70",e.save(),e.translate(_,w),e.rotate(-M.yaw),e.fillRect(-3,-3,6,6),e.restore()}for(const M of t.soldiers){if(M.dead||M.hidden)continue;const[_,w]=h(M.pos.x,M.pos.z);M.isPlayer||(e.beginPath(),e.arc(_,w,M.team===t.player.team?2:2.4,0,7),e.fillStyle=M.team==="blue"?"#9fd8ff":"#ff9a86",e.fill())}const u=t.world.carrier;if(u){const[M,_]=h(u.center.x,u.center.z);e.save(),e.translate(M,_),e.fillStyle="#e9b95a",e.fillRect(-9,-22,18,44),e.strokeStyle="#071014",e.lineWidth=2,e.strokeRect(-9,-22,18,44),e.fillStyle="#071014",e.fillRect(-2,-18,4,20),e.restore()}if(t.player&&!t.player.inVehicle){const[M,_]=h(t.player.pos.x,t.player.pos.z);e.save(),e.translate(M,_),e.rotate(-t.player.yaw),e.beginPath(),e.moveTo(0,-9),e.lineTo(6,6),e.lineTo(0,3),e.lineTo(-6,6),e.closePath(),e.fillStyle="#fff",e.fill(),e.strokeStyle="#071014",e.lineWidth=1.5,e.stroke(),e.restore()}else if(t.player?.inVehicle){const M=t.player.inVehicle,[_,w]=h(M.pos.x,M.pos.z);e.save(),e.translate(_,w),e.rotate(-M.yaw),e.beginPath(),e.moveTo(0,-10),e.lineTo(7,7),e.lineTo(0,3),e.lineTo(-7,7),e.closePath(),e.fillStyle="#fff",e.fill(),e.strokeStyle="#071014",e.lineWidth=1.5,e.stroke(),e.restore()}e.font='9px "Courier New"',e.fillStyle="rgba(150,180,190,.6)",e.textAlign="left",e.fillText("N ↑   RAVEN ARCHIPELAGO   //   SCALE 1:"+Math.round(9e3/this.tacZoom),16,s-14);const d=t.soldiers.filter(M=>M.team==="blue"&&!M.dead).length,f=t.soldiers.filter(M=>M.team==="red"&&!M.dead).length;this.el["tac-blue"].textContent=d,this.el["tac-red"].textContent=f;const p=t.vehicles.filter(M=>M.team==="blue"&&!M.destroyed).length,x=t.vehicles.filter(M=>M.team==="red"&&!M.destroyed).length;this.el["tac-vehicle-count"].textContent=`VEHICLES ${p} / ${x}`;const g=t.selectedSpawnId||"NONE";this.el["tac-selected"].textContent="NEXT DEPLOY: "+(g==="NONE"?"AUTO":g);const m=t.playerCtrl?.team||"blue",y=t.capturePoints.map(M=>{const _=t.captureState[M.id],w=_.owner===m;return`<div class="tac-obj ${t.selectedSpawnId===M.id?"active":""}" data-tacspawn="${M.id}"><i class="sdot" style="background:${Ts[_.owner]}"></i><span class="tac-obj-name">${M.name}</span><b>${_.owner==="neutral"?"NEUTRAL":_.owner.toUpperCase()} ${Math.round(_.progress)}%</b>`+(w?`<button class="tac-deploy" data-tacdeploy="${M.id}">DEPLOY</button>`:'<small class="tac-locked">LOCKED</small>')+"</div>"}).join("");y!==this.objectiveRows&&(this.objectiveRows=y,this.el["tac-objectives"].innerHTML=y)}tacWorldFromPixel(t,e){const i=this.el["tac-map"],n=Math.min(i.width,i.height)*.92*this.tacZoom,s=(i.width-n)/2,r=(i.height-n)/2;return{x:(t-s)/n*Qt-Qt/2,z:(e-r)/n*Qt-Qt/2,bx:s,by:r,base:n}}}const I1=["KANE","VOSS","MERCER","HALE","ROURKE","DRAKE","FINCH","SLOAN","BRIGGS","TALBOT","WARD","KOVAC","REYES","MORROW","STONE","BLAKE","PRIOR","MASON","COLE","HART","NASH","PARKER","DUNN","FROST","GRAY","HOLT","IVES","KELSO","LOWE","MACK"],D1=["PVT.","CPL.","SGT.","SSGT.","LT.","SPC."];class N1{constructor(t,e,i,n,s,r={}){if(this.game=t,this.team=e,this.role=i,this.isPlayer=!!r.isPlayer,this.name=r.name||`${fi(D1)} ${fi(I1)}`,this.model=Eu(e,i),this.group=this.model.group,this.pos=new A(n,0,s),this.pos.y=t.world.groundAt(n,s),this.group.position.copy(this.pos),this.yaw=r.yaw||Z(0,6.28),this.group.rotation.y=this.yaw,this.health=100,this.maxHealth=100,this.dead=!1,this.crouch=!1,this.aiming=!1,this.running=!1,this.phase=Z(0,20),this.speedVis=0,this.thinkT=Z(0,.5),this.target=null,this.fireT=0,this.targetPoint=r.targetPoint||null,this.squad=r.squad||0,this.squadLeader=r.squadLeader||!1,this.inVehicle=null,this.hidden=!!r.hidden,this.vehicleTime=0,this.lastShot=0,this.swimming=!1,this.stamina=100,this.deployedAt=t.time,this.knocked=!1,this.knockT=0,this.knockRagdoll=null,this.bailing=!1,this.bailVel=0,this.bailChute=!1,this.marker=null,r.marker!==!1&&t.markerTex){const o=new Ws({map:t.markerTex,color:e==="blue"?7521791:16743268,transparent:!0,opacity:.72,depthWrite:!1,depthTest:!0,sizeAttenuation:!0}),l=new ja(o);l.scale.set(.55,.55,1),l.position.y=2.32,this.group.add(l),this.marker=l}t.scene.add(this.group),this.isPlayer&&(this.group.visible=t.camPref!=="first",this.name="SGT. RAVEN")}get headPos(){return new A(this.pos.x,this.pos.y+(this.crouch?1.1:1.55),this.pos.z)}get aimPos(){return new A(this.pos.x,this.pos.y+(this.crouch?1.05:1.45),this.pos.z)}setVisible(t){this.group.visible=t}animate(t){const e=this.model,i=this.speedVis>.4;this.phase+=t*(this.running?10.5:7)*(i?1:.35);const n=this.running?.72:.45,s=i?Math.sin(this.phase):0,r=this.aiming?1.48:i?-.25*Math.sin(this.phase):.12,o=this.crouch?.3:0;e.torso.position.y=St(e.torso.position.y,.95-o,Math.min(1,t*10)),e.armL.position.y=e.armR.position.y=St(e.armL.position.y,1.47-o,Math.min(1,t*10)),e.legL.position.y=e.legR.position.y=St(e.legL.position.y,.95-o*.55,Math.min(1,t*10)),this.aiming?(e.armR.rotation.x=St(e.armR.rotation.x,1.52,Math.min(1,t*12)),e.armL.rotation.x=St(e.armL.rotation.x,1.38,Math.min(1,t*12)),e.armL.rotation.z=St(e.armL.rotation.z,-.48,Math.min(1,t*12)),e.armR.rotation.z=St(e.armR.rotation.z,.05,Math.min(1,t*12))):(e.armL.rotation.z=St(e.armL.rotation.z,0,Math.min(1,t*10)),e.armR.rotation.z=St(e.armR.rotation.z,0,Math.min(1,t*10)),e.armR.rotation.x=St(e.armR.rotation.x,r+s*.14,Math.min(1,t*10)),e.armL.rotation.x=St(e.armL.rotation.x,-s*.5+.05,Math.min(1,t*10))),this.swimming?(e.torso.rotation.x=St(e.torso.rotation.x,.52,Math.min(1,t*8)),e.torso.rotation.z=Math.sin(this.phase*.7)*.08,e.legL.rotation.x=Math.sin(this.phase*1.4)*.55,e.legR.rotation.x=-Math.sin(this.phase*1.4)*.55,e.armL.rotation.x=-1.2+Math.sin(this.phase*1.4)*.5,e.armR.rotation.x=1.2+Math.sin(this.phase*1.4)*.5,e.armL.rotation.z=-.35,e.armR.rotation.z=.35):i?(e.legL.rotation.x=s*n,e.legR.rotation.x=-s*n,e.torso.rotation.z=Math.sin(this.phase)*.03,e.torso.rotation.x=this.running?.08:.02):(e.legL.rotation.x=St(e.legL.rotation.x,this.crouch?.65:0,Math.min(1,t*8)),e.legR.rotation.x=St(e.legR.rotation.x,this.crouch?-.2:0,Math.min(1,t*8)),e.torso.rotation.z=0,e.torso.rotation.x=0),this.crouch&&(e.torso.rotation.x=.14),e.group.position.y=this.pos.y+(i&&!this.swimming?Math.abs(Math.sin(this.phase))*.035:0),e.group.rotation.y=St(e.group.rotation.y,this.yaw,Math.min(1,t*12)),e.group.visible=!this.hidden&&this.group.visible!==!1}takeDamage(t,e,i=!1){if(!this.dead){if(this.knocked){this.health-=t*1.4,this.health<=0&&this.die(e);return}this.health-=t,i||this.game.fx.blood(this.headPos,this.team),this.isPlayer&&this.game.onPlayerHit(t,e),this.health<=0?this.die(e):!this.isPlayer&&t>=26&&Math.random()<ot(t/120,.08,.4)?this.knockDown(e):!this.isPlayer&&this.game.time-this.lastShot<1.2&&(this.aiming=!0)}}knockDown(t){if(this.knocked||this.dead)return;this.knocked=!0,this.knockT=Z(2.2,3.4),this.health=Math.max(this.health,10),this.group.visible=!1,this.marker&&(this.marker.visible=!1);const e=this.pos.clone().sub(t?.pos||this.pos).normalize().multiplyScalar(3);e.y+=2.2,this.knockRagdoll=this.game.spawnRagdoll(this.pos.clone(),this.team,this.role,e),this.game.fx.blood(this.headPos,this.team);const i=this.game.world.groundAt(this.pos.x,this.pos.z);this.game.fx.bloodMark(new A(this.pos.x,i,this.pos.z),this.team,.7),this.game.audio?.hit?.(.5)}updateKnock(t){this.knocked&&(this.knockT-=t,!(this.knockT>0)&&(this.knocked=!1,this.knockRagdoll&&(this.knockRagdoll.dead=!0,this.game.scene.remove(this.knockRagdoll.group),this.knockRagdoll=null),!this.dead&&(this.health=Math.max(18,this.health),this.group.visible=!this.hidden,this.marker&&(this.marker.visible=!0),this.group.position.copy(this.pos),this.aiState=null,this.crouch=!1)))}die(t){if(this.dead)return;this.dead=!0,this.health=0,this.knockRagdoll&&(this.knockRagdoll.dead=!0,this.game.scene.remove(this.knockRagdoll.group),this.knockRagdoll=null),this.knocked=!1,this.group.visible=!1,this.hidden&&(this.hidden=!1);const e=t?.pos?this.pos.clone().sub(t.pos).normalize().multiplyScalar(2.4):new A(0,2,0);this.game.spawnRagdoll(this.pos.clone(),this.team,this.role,e);const i=this.game.world.groundAt(this.pos.x,this.pos.z);this.game.fx.bloodMark(new A(this.pos.x,i,this.pos.z),this.team,1),this.game.onSoldierDeath(this,t),this.marker&&(this.marker.visible=!1)}dispose(){this.game.scene.remove(this.group)}}class U1{constructor(t,e,i,n,s,r,o){const l=m1(s,r,e,i,n,o);this.game=t,this.group=l.group,this.parts=l.parts,this.time=0,this.life=13,t.scene.add(this.group)}update(t){this.time+=t;const e=this.game.world;for(const i of this.parts){if(i.userData.settled)continue;const n=i.userData.vel;n.y-=13*t,i.position.addScaledVector(n,t);const s=e.groundAt(i.position.x,i.position.z)+i.userData.radius*.45;i.position.y<s&&(i.position.y=s,n.y<-1.5?(n.y*=-.22,n.x*=.55,n.z*=.55):(n.set(0,0,0),i.userData.settled=!0)),e.surfaceAt(i.position.x,i.position.z)===null&&i.position.y<.1&&(i.userData.settled=!0,this.splash=!0);const r=i.userData.rotVel;i.rotation.x+=r.x*t,i.rotation.y+=r.y*t,i.rotation.z+=r.z*t,i.userData.settled&&(i.rotation.x=St(i.rotation.x,Math.round(i.rotation.x/(Math.PI/2))*Math.PI/2,t*3),i.rotation.z=St(i.rotation.z,Math.round(i.rotation.z/(Math.PI/2))*Math.PI/2,t*3))}this.time>this.life&&(this.dead=!0,this.game.scene.remove(this.group))}}const O1=new A(0,1,0),hh=new A,uh=new A;new de;const F1={tank:Qx,apc:jx,truck:t1,buggy:e1,jet:zs,heli:wu,boat:Tu};class Oa{constructor(t,e,i,n={}){this.game=t,this.type=e,this.team=i;const s=e==="jet"?n.variant||(Math.random()<.4?"attack":"fighter"):e==="boat"?n.variant||(n.landing?"landing":"patrol"):"default",r=F1[e](i,s);this.def=r,this.group=r.group,this.group.position.set(n.x||0,0,n.z||0),this.yaw=n.yaw||0,this.group.rotation.y=this.yaw,this.pos=new A(n.x||0,0,n.z||0),this.basePos=this.pos.clone(),this.hp=r.hp,this.maxHp=r.hp,this.name=r.name,this.role=r.role,this.seats=r.seats,this.markerY=r.markerY||3,this.speed=0,this.vertVel=0,this.onGround=!0,this.pitch=0,this.roll=0,this.engineOn=!0,this.turretYaw=0,this.barrelPitch=0,this.cooldown=0,this.ammo=r.weapon?r.weapon.ammo:0,this.controlled=!1,this.ai=!!n.ai,this.destroyed=!1,this.occupants=[],this.passengers=[],this.lastDamage=0,this.smokeT=0,this.fireT=0,this.aiScan=0,this.aiTarget=null,this.aiEnemy=null,this.gearDown=!0,this.rotorAngle=0,this.rotorSpeed=0,this.flares=e==="jet"||e==="heli"?4:0,this.flareCd=0,this.wheelSpin=0,this.trackOffset=0,this.transport=n.transport||null,this.landedForDrop=!1,this.y=0,this.state="idle",this.warp=0,this.isPlayerVehicle=!1,this.tracerColor=i==="blue"?9425151:16751226,this.targetPoint=n.targetPoint||null,this.patrol=0,this.marker=null,this.wheelMeshes=r.wheels||[],this.variant=r.variant||s,this.amphibious=!!r.amphibious,this.isLanding=!!r.landing,this.swimming=!1,this.parts=r.parts||{},this.detachables=(r.detachables||[]).map(l=>({...l,detached:!1})),this.maneuver=null,this.maneuverCd=Z(5,12),this.specialEvade=e==="jet"&&s!=="bomber",this.wreckMode=null,this.wreckSpeed=0,this.wreckVert=0,this.wreckPitch=0,this.wreckRoll=0,this.wreckYaw=0,this.wreckGrounded=!1,this.wreckSpin=0,this.detachT=0,this.lastSkid=0,this.wreckT=0,this.missileCd=Z(4,9),this.aiAirTarget=null,this.airScan=0,this.rocketCd=Z(2,5),this.rocketsLeft=r.rockets?r.rockets.count:0,this.bombCd=Z(3,7),this.bombsLeft=r.bombs?r.bombs.count:0,this.cargo=[],this.cargoMax=r.cargoMax||0,this.inTransport=null,this.boarding=!1,this.ejectPending=!1,this.beached=!1,this.transportPhase="load",this.transportT=0;const o=this.groundY(n.x||0,n.z||0);e==="jet"?this.y=o+1.45:e==="heli"?this.y=o+1.4:e==="boat"?this.y=0:this.y=o,this.pos.y=this.y,this.group.position.y=this.y,this.group.rotation.order="YXZ",t.scene.add(this.group),n.hidden&&(this.group.visible=!1)}groundY(t,e){return this.game.world.groundAt(t,e)}addMarker(t){if(!t)return;const e=new Ws({map:t,color:this.team==="blue"?7323903:16743011,transparent:!0,opacity:.75,depthWrite:!1}),i=new ja(e);i.scale.set(1.6,1.6,1),i.position.y=this.markerY+1.2,this.group.add(i),this.marker=i}get forward(){return hh.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}update(t,e=0,i=0){if(this.flareCd=Math.max(0,this.flareCd-t),this.missileCd=Math.max(0,(this.missileCd||0)-t),this.rocketCd=Math.max(0,(this.rocketCd||0)-t),this.bombCd=Math.max(0,(this.bombCd||0)-t),this.maneuverCd=Math.max(0,(this.maneuverCd||0)-t),this.inTransport){this.updateCargo(t);return}if(this.destroyed){this.updateWreck(t);return}this.cooldown-=t;const n=this.controlled?this.game.input:null,s=this.type;if(s==="jet"?this.updateJet(t,n):s==="heli"?this.updateHeli(t,n):s==="boat"?this.updateBoat(t,n):this.updateGround(t,n),this.def.turret){let o=this.turretYaw,l=0,c=null;if(this.controlled){o=e-this.yaw,l=i;const d=new A(0,0,-1).applyEuler(new Ke(i,e,0,"YXZ"));c=this.pos.clone().addScaledVector(d,460)}else{const d=this.aiAirTarget&&!this.aiAirTarget.destroyed?this.aiAirTarget:this.aiEnemy&&!this.aiEnemy.dead?this.aiEnemy:null;if(d&&d.pos){const f=this.type==="heli"||this.type==="jet"?this.leadPoint(d):d.pos,p=f.x-this.pos.x,x=f.z-this.pos.z,g=(f.y||this.y+1)-(this.y+1.8);o=Math.atan2(-p,-x)-this.yaw,l=Math.atan2(g,Math.max(1,Math.hypot(p,x))),c=f;const m=this.pos.distanceTo(d.pos),y=this.type==="heli"?640:240,M=(o-this.turretYaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.cooldown<=0&&m<y&&Math.abs(M)<.45&&this.fire(c)}}let h=(o-this.turretYaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.turretYaw+=ot(h,-t*1.8,t*1.8),this.def.turret&&(this.def.turret.rotation.y=this.turretYaw);const u=this.type==="heli"?[-.75,.95]:[-.18,.32];this.barrelPitch=St(this.barrelPitch,ot(l,u[0],u[1]),t*5),this.def.barrel&&(this.def.barrel.rotation.x=this.barrelPitch),this.controlled&&this.game.input.fire&&this.cooldown<=0&&this.fire(c),this.controlled&&this.type==="tank"&&this.game.input.firePrimary&&this.cooldown<=0&&this.fire(c)}const r=this.hp/this.maxHp;r<.45&&(this.smokeT-=t,this.smokeT<=0&&(this.smokeT=r<.2?.06:.17,this.game.fx.smoke(this.getSmokePos(),r<.2?.9:.55,r<.2?2.2:1.4))),r<.22&&(this.fireT-=t,this.fireT<=0&&(this.fireT=.07,this.game.fx.fire(this.pos.clone().add(new A(Z(-.8,.8),2,Z(-.8,.8))),.8))),this.marker&&(this.marker.visible=this.game.showMarkers&&!this.controlled)}updateGround(t,e){const i=this.type==="tank",n=this.def.speed,s=this.amphibious?this.def.waterSpeed||1.7:n;this.swimming&&this.amphibious&&(this.speed=ot(this.speed,-s,s));let r=0,o=0,l=!1;if(e)r=e.forward||0,o=e.strafe||0,l=!!e.brake,!e.forward&&!e.back&&(r=0),e.back&&(r=-1);else if(this.ai){const P=this.aiDrive(t);r=P.throttle,o=P.steer}const c=this.def.accel*(i?.55:.8);r>0?this.speed+=c*r*t:r<0?this.speed-=c*.7*t:this.speed*=1-t*(l?2.2:.55),l&&(this.speed*=1-t*2.5),this.speed=ot(this.speed,-this.def.reverse,n);const h=i?.42:.78;this.yaw+=o*h*t*ot(Math.abs(this.speed)/6,.18,1)*(this.speed<0?-1:1);const u=this.forward,d=this.pos.x+u.x*this.speed*t,f=this.pos.z+u.z*this.speed*t,p=this.groundY(d,f),x=this.groundY(this.pos.x,this.pos.z);p<_e+.35&&x>_e+.2&&!this.amphibious?this.speed*=.4:p-x>2.4?this.speed*=.5:(this.pos.x=d,this.pos.z=f);const m=this.pos.clone();this.game.world.resolveCollision(this.pos,i?2.6:1.9),this.pos.distanceToSquared(m)>.01&&(this.speed*=.35);const y=this.groundY(this.pos.x,this.pos.z),M=this.amphibious&&y<_e-.3;if(this.swimming=M,M){this.speed=ot(this.speed,-s,s),this.speed*=1-t*.5,this.speed>s*.9&&(this.speed=s);const P=this.game.time,R=_e+.42+Math.sin(P*1.5+this.pos.x*.03)*.16+Math.sin(P*.9+this.pos.z*.025)*.1;this.y=St(this.y,R,Math.min(1,t*4)),this.pos.y=this.y,this.group.position.copy(this.pos);const L=Math.sin(P*1.2+this.pos.z*.02)*.035,F=Math.sin(P*1.7+this.pos.x*.02)*.05;if(this.group.rotation.set(L,this.yaw,F,"YXZ"),P-(this.lastWake||0)>.16){this.lastWake=P;const D=this.forward;this.game.fx?.dust?.(new A(this.pos.x+D.x*2.4,_e+.18,this.pos.z+D.z*2.4),.45,14085354),this.game.fx?.dust?.(new A(this.pos.x-D.x*2,_e+.1,this.pos.z-D.z*2),.35,13624547)}if(this.def.wheels)for(const D of this.def.wheels)D.rotation.x+=this.speed*t*.7;this.ai&&this.def.weapon&&this.aiEnemy&&this.cooldown<=0&&this.pos.distanceTo(this.aiEnemy.pos)<180&&this.fire();return}this.y=St(this.y,y+(this.type==="truck"?.1:.05),Math.min(1,t*12)),this.pos.y=this.y;const _=Yx(this.pos.x,this.pos.z),w=new A(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),E=new A(Math.cos(this.yaw),0,-Math.sin(this.yaw)),v=-Math.asin(ot(_.dot(w),-1,1)),S=Math.asin(ot(_.dot(E),-1,1));if(this.group.position.copy(this.pos),this.group.rotation.set(v,this.yaw,S,"YXZ"),this.def.tracks){this.trackOffset+=this.speed*t*.55;for(const P of this.def.tracks)P.material.map.offset.y=this.trackOffset%1}if(this.def.wheels)for(const P of this.def.wheels)P.rotation.x+=this.speed*t*1.2;this.ai&&this.def.weapon&&this.aiEnemy&&this.cooldown<=0&&this.pos.distanceTo(this.aiEnemy.pos)<180&&this.fire()}updateJet(t,e){const i=this.def.maxSpeed||110,n=this.def.stall||34,s=this.aiAirTarget&&!this.aiAirTarget.destroyed?this.aiAirTarget:null;let r=0,o=0,l=0,c=0,h=!1;if(this.maneuver){const u=this.maneuver;u.t-=t,h=!0,u.type==="cobra"?(this.pitch=St(this.pitch,1.12,t*3.3),this.roll=St(this.roll,-.6,t*2),this.speed=Math.max(16,this.speed*(1-t*.68)),l=0):(this.pitch=St(this.pitch,-.16,t*2.7),this.roll=St(this.roll,0,t*2.5),this.speed=Math.min(i,this.speed+30*t),l=1),u.t<=0&&(u.type==="cobra"?(this.maneuver={type:"recover",t:1},this.speed=Math.max(this.speed,30)):(this.maneuver=null,this.maneuverCd=Z(9,15)))}if(e)r=e.pitch||0,o=e.roll||0,l=Math.max(e.throttle||0,e.forward>0?1:0,this.onGround?0:.3),c=e.yaw||0,this.onGround&&(l=e.forward||0,o=0,c=e.strafe||0,this.speed>42&&e.forward>.5&&(this.onGround=!1,this.pitch=.16,this.vertVel=4.5)),e.gearToggle&&(this.gearDown=!this.gearDown,e.gearToggle=!1,this.def.gear&&(this.def.gear.visible=this.gearDown));else if(this.ai){if(this.onGround)l=1,this.speed>50&&(this.onGround=!1,this.pitch=.14,this.vertVel=3);else if(!h){const u=this.aiFly(t);r=u.pitch,o=u.roll,l=u.throttle,c=u.yaw}}if(this.onGround){this.speed+=(l>0?22:l<0?-10:0)*t,this.speed*=1-t*.2,this.speed=ot(this.speed,0,i),this.yaw+=c*t*.6*ot(this.speed/20,0,1),this.pos.x+=-Math.sin(this.yaw)*this.speed*t,this.pos.z+=-Math.cos(this.yaw)*this.speed*t;const u=this.groundY(this.pos.x,this.pos.z);u<.3&&(this.pos.x-=-Math.sin(this.yaw)*this.speed*t,this.pos.z-=-Math.cos(this.yaw)*this.speed*t,this.speed=0),this.y=u+1.45,this.pos.y=this.y,this.group.position.copy(this.pos),this.group.rotation.set(0,this.yaw,0,"YXZ"),this.vertVel=0}else{this.speed+=(l>0?this.def.accel:l<0?-this.def.accel*.8:0)*t,this.speed*=1-t*.08;const u=h?10:12;this.speed=ot(this.speed,u,i);const d=ot(this.speed/n,.18,1.3);h||(this.ai&&!this.controlled?(this.roll=St(this.roll,ot(o,-1.2,1.2),t*2.7),this.pitch=St(this.pitch,ot(r,-.85,.9),t*2.5)):(this.roll+=o*t*1.7*d,this.roll=ot(this.roll,-1.55,1.55),!e&&!this.ai&&(this.roll*=1-t*.5),this.pitch+=r*t*1.15*d,this.pitch=ot(this.pitch,-1.25,1.25)));const f=-Math.sin(this.roll)*1.15*d;this.yaw+=(f+c*.55)*t;const p=this.speed<n;p&&!h&&(this.pitch-=t*.55*(1-this.speed/n),this.vertVel-=t*11*(1-this.speed/n));const x=new A(0,0,-1).applyEuler(new Ke(this.pitch,this.yaw,0,"YXZ"));this.pos.x+=x.x*this.speed*t,this.pos.z+=x.z*this.speed*t,this.pos.y+=(x.y*this.speed+this.vertVel)*t,this.vertVel=St(this.vertVel,0,t*(p?.4:1.4)),h||(this.roll=St(this.roll,ot(this.roll,-.6,.6),t*.25)),this.group.position.copy(this.pos),this.group.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");const g=this.groundY(this.pos.x,this.pos.z);this.pos.y<g+1&&(Math.max(0,-(x.y*this.speed+this.vertVel))>24||this.speed>82||this.hp<this.maxHp*.22?this.crash():(this.onGround=!0,this.y=g+1.45,this.pos.y=this.y,this.pitch=0,this.roll=0,this.speed*=.62,this.vertVel=0)),this.pos.y<.35&&g<.2&&this.crash(),this.pos.y>600&&(this.pos.y=600)}if(this.def.gear&&(this.def.gear.visible=this.gearDown),this.def.navL&&this.def.navL.material.color.setHex(Math.sin(this.game.time*3)>0?16724770:5574928),this.ai&&this.def.weapon&&this.cooldown<=0){const u=s||this.aiEnemy;if(u){const d=this.leadPoint(u),f=uh.copy(d).sub(this.pos).normalize(),p=new A(0,0,-1).applyEuler(new Ke(this.pitch,this.yaw,0,"YXZ")),x=this.pos.distanceTo(u.pos);f.dot(p)>(s?.955:.985)&&x<950&&this.fire(s?d:null)}}if(this.ai&&s&&this.missileCd<=0&&this.game.aa){const u=this.pos.distanceTo(s.pos),d=uh.copy(s.pos).sub(this.pos).normalize(),f=new A(0,0,-1).applyEuler(new Ke(this.pitch,this.yaw,0,"YXZ"));u>90&&u<950&&d.dot(f)>.6&&(this.game.aa.launch(this.getMuzzleWorld(),s,this.team,this,!1),this.missileCd=Z(10,17))}if(e&&e.fire&&this.cooldown<=0&&this.fire(),this.def.bombs&&this.bombCd<=0){const u=d=>{this.game.aa?.launchRocket?.(this.pos.clone().add(new A(0,-1.6,0)),d,this.team,this,{dmg:this.def.bombs.dmg,splash:this.def.bombs.splash,speed:62,arc:0}),this.bombCd=this.def.bombs.cooldown,this.game.audio?.boom?.(this.pos,.4)};if(this.ai&&!s&&this.aiEnemy&&!this.aiEnemy.dead&&this.pos.distanceTo(this.aiEnemy.pos)<340&&this.pos.y>this.aiEnemy.pos.y+24&&u(this.aiEnemy.pos.clone()),e&&e.fireSecondary){const d=this.game.camera.getWorldDirection(new A);u(this.pos.clone().addScaledVector(d,420))}}}leadPoint(t){const e=t.pos.clone();if(t.type==="jet"||t.type==="heli"){const i=new A(0,0,-1).applyEuler(new Ke(t.pitch||0,t.yaw||0,0,"YXZ")),s=this.pos.distanceTo(e)/Math.max(40,this.speed||80);e.addScaledVector(i,(t.speed||0)*s)}return e}updateHeli(t,e){const i=this.aiAirTarget&&!this.aiAirTarget.destroyed?this.aiAirTarget:null,n=1;this.rotorSpeed=St(this.rotorSpeed,n,t*1.4),this.rotorAngle+=this.rotorSpeed*t*34,this.def.rotor&&(this.def.rotor.rotation.y=this.rotorAngle),this.def.tailRotor&&(this.def.tailRotor.rotation.x+=this.rotorSpeed*t*48);let s=0,r=0,o=0,l=0,c=0;if(e)s=(e.up?1:0)-(e.down?1:0),r=e.pitch||0,o=e.roll||0,l=e.strafe||0,c=(e.forward||0)-(e.back||0);else if(this.ai){const h=this.aiFly(t,!0);s=h.lift,r=h.pitch,o=h.roll,l=h.yaw,c=h.forward}if(this.onGround&&(s>.05?(this.vertVel+=s*9*t,this.onGround=!1):this.vertVel=0),this.onGround){const h=this.groundY(this.pos.x,this.pos.z);this.pos.y=h+1.4,this.yaw+=l*t*.4,this.group.position.copy(this.pos),this.group.rotation.set(0,this.yaw,0,"YXZ")}else{this.vertVel+=s*8*t,this.vertVel-=2*t,this.vertVel*=1-t*1.3,this.controlled&&!e.up&&!e.down&&(this.vertVel=St(this.vertVel,0,t*2.2)),this.pitch=St(this.pitch,ot(r,-.55,.7),t*2.6),this.roll=St(this.roll,ot(o,-.6,.6),t*2.6),this.yaw+=l*t*.9,this.speed=St(this.speed,c*34+Math.abs(r)*14,t*1.4);const h=new A(0,0,-1).applyEuler(new Ke(this.pitch,this.yaw,this.roll,"YXZ"));this.pos.x+=h.x*this.speed*t,this.pos.z+=h.z*this.speed*t,this.pos.y+=this.vertVel*t,this.group.position.copy(this.pos),this.group.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");const u=this.groundY(this.pos.x,this.pos.z);this.pos.y<u+1.4&&(this.vertVel<-10||this.hp<this.maxHp*.22?this.crash():(this.pos.y=u+1.4,this.vertVel=0,this.onGround=!0,this.pitch=0,this.roll=0,this.speed=0)),this.pos.y<.3&&this.crash()}if(this.y=this.pos.y,this.def.beacon&&(this.def.beacon.visible=Math.sin(this.game.time*4)>0),this.def.rockets){if(this.ai&&this.rocketCd<=0&&!i&&this.aiEnemy&&!this.aiEnemy.dead){const h=this.pos.distanceTo(this.aiEnemy.pos);h>70&&h<430&&this.fireRockets(this.aiEnemy.pos,2)}if(e&&e.fireSecondary&&this.rocketCd<=0){const h=this.game.camera.getWorldDirection(new A),u=this.pos.clone().addScaledVector(h,520);this.fireRockets(u,2)}}}fireRockets(t,e=2){if(!this.def.rockets||this.destroyed)return;const i=this.def.rockets,n=new Ke(0,this.yaw,0);let s=this.pos.clone();for(let r=0;r<e;r++){const o=r%2===0?-1:1,l=new A(o*1.35,-.15,.2).applyEuler(n);s=this.pos.clone().add(l),this.game.aa?.launchRocket?.(s,t,this.team,this,{dmg:i.dmg,splash:i.splash})}this.rocketCd=i.cooldown,this.game.audio?.boom?.(this.pos,.3),this.game.fx?.muzzle?.(s,this.forward,1.4)}updateBoat(t,e){let i=0,n=0;if(e)i=(e.forward||0)-(e.back||0),n=e.strafe||0;else if(this.ai){const u=this.aiBoat(t);i=u.throttle,n=u.steer}i>0?this.speed+=this.def.accel*i*t:i<0?this.speed-=this.def.accel*.8*t:this.speed*=1-t*.5,this.speed=ot(this.speed,-8,this.def.speed),this.yaw+=n*t*.55*ot(Math.abs(this.speed)/8,.2,1);const s=this.forward,r=this.pos.x+s.x*this.speed*t,o=this.pos.z+s.z*this.speed*t,l=be(r,o),c=this.isLanding?1.8:-.6;l<c?(this.pos.x=r,this.pos.z=o):this.speed*=-.2,this.beached=this.isLanding&&this.transportPhase!=="return"&&be(this.pos.x,this.pos.z)>-1.4&&Math.abs(this.speed)<9,this.beached&&(this.speed*=1-t*3.4,(!this.isLanding||this.transportPhase==="assault")&&(this.cargo.length||this.passengers.length)&&this.unloadAtShore());const h=this.game.time;if(this.pos.y=Math.sin(h*1.4+this.pos.x*.01)*.35+Math.sin(h*.8+this.pos.z*.02)*.2,this.group.position.copy(this.pos),this.group.rotation.set(Math.sin(h*1.1)*.025,this.yaw,Math.sin(h*1.5)*.03,"YXZ"),this.swimming=!0,Math.abs(this.speed)>5&&Math.random()<t*12){const u=this.pos.clone().addScaledVector(s,this.def.seats>8?-8:-4);this.game.fx.dust(u,.5,14216427)}this.ai&&this.def.weapon&&this.cooldown<=0&&this.aiEnemy&&this.pos.distanceTo(this.aiEnemy.pos)<170&&this.fire(),e&&e.fire&&this.cooldown<=0&&this.fire()}aiDrive(t){const e=this.aiTarget;let i=0,n=0;if(e){const s=e.x-this.pos.x,r=e.z-this.pos.z;if(Math.hypot(s,r)>18){let c=(Math.atan2(-s,-r)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;n=ot(c*2.2,-1,1),i=Math.abs(c)>.9?.25:1;const h=this.pos.x-Math.sin(this.yaw)*14,u=this.pos.z-Math.cos(this.yaw)*14;this.groundY(h,u)<.4&&!this.amphibious&&(i=-.5,n=1)}else i=0,n=.3}return Math.abs(this.speed)<.2?this.stuckT=(this.stuckT||0)+t:this.stuckT=0,this.stuckT>3&&(i=-1,n=1,this.stuckT=0),{throttle:i,steer:n}}aiFly(t,e=!1){const i=this.variant!=="bomber"&&this.aiAirTarget&&!this.aiAirTarget.destroyed?this.aiAirTarget:null,n=this.aiEnemy&&!this.aiEnemy.dead?this.aiEnemy:null,s=i?i.pos:n?n.pos:this.aiTarget;if(!s)return e?{lift:.15,pitch:0,roll:0,yaw:0,forward:0}:{pitch:0,roll:0,throttle:.5,yaw:0};const r=s.x-this.pos.x,o=s.z-this.pos.z,l=Math.hypot(r,o);let h=(Math.atan2(-r,-o)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(e){let g=30+Math.sin(this.game.time*.5+this.warp)*6,m=0;if(i){g=Math.max(i.pos.y+8,this.groundY(this.pos.x,this.pos.z)+22);const E=i.pos.y-this.pos.y;m=ot(Math.atan2(E,Math.max(8,l))*.8,-.5,.7)}else n&&(g=24,m=ot((n.pos.y-this.pos.y)*.01,-.25,.12));(this.cargo.length||this.passengers.length)&&l<32&&(g=this.groundY(this.pos.x,this.pos.z)+4.5);const y=g-this.pos.y;let M=ot(y*.07,-.8,1);const _=ot(h,-.7,.7),w=i||l>34?1:0;return l<30&&!i&&(M=ot((this.groundY(this.pos.x,this.pos.z)+1.5-this.pos.y)*.12,-1,.35)),{lift:M,pitch:w*.42+m,roll:i?ot(h*.8,-.55,.55):0,yaw:_,forward:w}}const u=this.groundY(this.pos.x,this.pos.z);let d,f,p=0;if(i){if(this.specialEvade&&!this.maneuver&&this.maneuverCd<=0&&l<330){const M=new A(-Math.sin(i.yaw),0,-Math.cos(i.yaw)),_=hh.set(this.pos.x-i.pos.x,0,this.pos.z-i.pos.z).normalize();M.dot(_)>.48&&Math.random()<t*6&&(this.maneuver={type:"cobra",t:1.7},this.maneuverCd=15)}const g=this.leadPoint(i);h=(Math.atan2(-(g.x-this.pos.x),-(g.z-this.pos.z))-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;const y=g.y-this.pos.y;d=ot(Math.atan2(y,Math.max(20,l))*1.1,-.65,.8),f=ot(h*-1.3,-1.15,1.15),p=ot(h*.35,-.45,.45)}else if(n)if(this.pos.distanceTo(n.pos)<420&&n.pos.y>this.pos.y-40&&!this.onGround)h=(Math.atan2(-(n.pos.x-this.pos.x),-(n.pos.z-this.pos.z))-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI,f=ot(h*-1.2,-1,1),d=ot((n.pos.y-this.pos.y)*.008-.06,-.32,.28);else{const m=Math.max(u+75,95);d=ot((m-this.pos.y)*.02,-.2,.4),f=ot(h*-.8,-1,1)}else{const g=Math.max(u+70,90+Math.sin(this.game.time*.7+this.warp)*18);d=ot((g-this.pos.y)*.02,-.35,.45),f=ot(h*-.9,-1,1),l<140&&(f=ot(h,-.8,.8),d=ot((g-this.pos.y)*.015,-.2,.3))}const x=u+38;return this.pos.y<x?d=Math.max(d,.38):this.pos.y<x+20&&(d=Math.max(d,.14)),{pitch:d,roll:f,throttle:1,yaw:p}}aiBoat(t){const e=this.aiTarget;if(!e)return{throttle:0,steer:0};const i=e.x-this.pos.x,n=e.z-this.pos.z,s=Math.hypot(i,n);let o=(Math.atan2(-i,-n)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(this.isLanding&&this.beached&&Math.abs(o)>1.5)return{throttle:-.7,steer:ot(-o*1.2,-1,1)};if(this.isLanding&&s<80)return{throttle:s>12?.8:.25,steer:ot(o*1.4,-1,1)};const l=-Math.sin(this.yaw),c=-Math.cos(this.yaw);if(!this.isLanding&&this.groundY(this.pos.x+l*24,this.pos.z+c*24)>-1.2){const h=this.yaw+1.1,u=this.yaw-1.1,d=this.groundY(this.pos.x-Math.sin(h)*28,this.pos.z-Math.cos(h)*28),f=this.groundY(this.pos.x-Math.sin(u)*28,this.pos.z-Math.cos(u)*28);return{throttle:.55,steer:d>f?-1:1}}return{throttle:s>30?1:0,steer:ot(o*1.6,-1,1)}}fire(t=null){if(this.destroyed||!this.def.weapon)return;const e=this.def.weapon;if(this.cooldown>0)return;if(this.ammo<=0){this.cooldown=1;return}this.cooldown=e.cooldown,e.cal!=="cannon"&&this.ammo--;const i=this.getMuzzleWorld();let n;t?n=t.clone().sub(i).normalize():this.def.barrel?(this.def.barrel.updateMatrixWorld(!0),n=new A(0,0,-1).applyQuaternion(this.def.barrel.getWorldQuaternion(new vi))):this.def.turret?(this.def.turret.updateMatrixWorld(!0),n=new A(0,0,-1).applyQuaternion(this.def.turret.getWorldQuaternion(new vi))):n=new A(0,0,-1).applyQuaternion(this.group.getWorldQuaternion(new vi)),!t&&(this.type==="jet"||this.type==="heli")&&(n.y+=this.ai?this.aiEnemy?.004:-.01:0);const s=t?.004:e.cal==="cannon"?.002:.013;n.x+=(Math.random()-.5)*s,n.y+=(Math.random()-.5)*s,n.z+=(Math.random()-.5)*s,n.normalize(),this.game.hitscan(i,n,{dmg:e.dmg,team:this.team,range:e.cal==="cannon"?900:700,tracer:e.cal!=="cannon",color:this.tracerColor,splash:e.splash||0,source:this,caliber:e.cal}),this.game.fx.muzzle(i,n,e.cal==="cannon"?2.2:.9),e.cal==="cannon"?(this.game.shakeAt(this.pos,.4),this.def.muzzle,this.def.barrel&&(this.barrelPitch-=.06),this.game.audio.boom(this.pos,.35)):this.game.audio.gun(this.pos,.18),this.ammo<=0&&e.cal!=="cannon"&&(this.ammo=e.ammo)}getMuzzleWorld(){let t=new A(0,1.4,-4);return this.def.barrel?(this.def.barrel.updateMatrixWorld(!0),t.set(0,0,-3.8),this.def.barrel.localToWorld(t)):this.def.turret?(this.def.turret.updateMatrixWorld(!0),t.set(0,.4,-1.4),this.def.turret.localToWorld(t)):(t.set(0,1.2,-2.5),this.group.localToWorld(t)),t}getSmokePos(){return this.pos.clone().add(new A(Z(-1,1),2.2,Z(-1,1)))}takeDamage(t,e,i=null){if(!this.destroyed){if(this.hp-=t,this.lastDamage=this.game.time,this.controlled&&this.game.damageFlash(Math.min(.7,t/160)),(this.type==="jet"||this.type==="heli")&&this.hp>0){const n=this.hp/this.maxHp;if(this.detachables.filter(r=>!r.detached&&n<r.threshold).length&&Math.random()<ot(t/52,.1,.7)){let r=null;if(i){this.group.updateMatrixWorld(!0);const o=this.group.worldToLocal(i.clone());this.type==="heli"?o.y>1.6?r="rotor":o.z>1.8&&(r="tailRotor"):o.z>1.6?r="tail":o.x>1.4?r="wingR":o.x<-1.4&&(r="wingL")}this.detachPart(r)}else t>30&&Math.random()<.22&&this.detachPart()}this.hp<=0&&this.destroy(e)}}crash(){this.destroyed||(this.destroy(null,!0),this.controlled&&this.game.playerVehicleCrash(this))}destroy(t,e=!1){if(this.destroyed)return;this.destroyed=!0,this.engineOn=!1,i1(this.group),this.wreckT=0,this.wreckSpeed=Math.max(this.speed||0,this.type==="jet"?42:this.type==="heli"?16:0),this.wreckVert=this.vertVel||0,this.wreckPitch=this.pitch||0,this.wreckRoll=this.roll||0,this.wreckYaw=this.yaw,this.wreckGrounded=e||this.type!=="jet"&&this.type!=="heli";const i=this.type==="jet"||this.type==="heli";if(this.type==="heli")this.wreckMode="heli-spin";else if(this.type==="jet")if(e)this.wreckMode="ground";else{const n=Math.random();this.wreckMode=n<.34?"spin":n<.66?"dive":"glide"}else this.wreckMode="ground";this.group.rotation.z+=Z(-.25,.25),this.marker&&(this.marker.visible=!1),this.game.explode(this.pos.clone(),e?13:8.5,e?150:105,"none",this,!0),this.game.onVehicleDestroyed(this),i&&!e&&(this.game.onVehicleDisabled?.(this),!this.controlled&&(this.passengers.length||Math.random()<.6)&&this.game.bailOutCrew?.(this))}detachPart(t=null){const e=this.detachables.filter(o=>!o.detached&&o.obj&&o.obj.parent);if(!e.length)return!1;const i=t&&e.find(o=>o.name===t)||e[Math.floor(Math.random()*e.length)];i.detached=!0;const n=i.obj;n.updateMatrixWorld(!0);const s=new A;n.getWorldPosition(s),this.game.scene.attach(n);const r=new A(Z(-9,9),Z(-3,6),Z(-9,9)).addScaledVector(this.forward,Math.max(4,this.wreckSpeed||this.speed)*.35);return this.game.addDebris(n,r,new A(Z(-7,7),Z(-7,7),Z(-7,7)),16),this.game.fx.sparks(s,16,16765850),this.game.fx.smoke(s,.7,2,3091753),(i.name==="tail"||i.name==="tailRotor")&&(this.wreckSpin+=2.5),!0}updateWreck(t){const e=this.type==="jet"||this.type==="heli";this.wreckT=(this.wreckT||0)+t,this.detachT=(this.detachT||0)-t,this.fireT=(this.fireT||0)-t;const i=this.groundY(this.pos.x,this.pos.z);if(e&&!this.wreckGrounded){this.wreckMode==="glide"?(this.wreckPitch=St(this.wreckPitch,-.13,t*.55),this.wreckSpeed*=1-t*.035,this.wreckVert=St(this.wreckVert,-3.5,t*.4)):this.wreckMode==="dive"?(this.wreckPitch=St(this.wreckPitch,-.92,t*.9),this.wreckSpeed+=t*9,this.wreckVert-=t*14):(this.wreckRoll+=t*(this.wreckMode==="heli-spin"?2.6:3.4),this.wreckYaw+=t*(this.wreckMode==="heli-spin"?4:1.8),this.wreckPitch=St(this.wreckPitch,this.wreckMode==="heli-spin"?-.22:-.55,t*.7),this.wreckVert-=t*(this.wreckMode==="heli-spin"?15:21),this.wreckSpeed*=1-t*.12);const n=new A(0,0,-1).applyEuler(new Ke(this.wreckPitch,this.wreckYaw,this.wreckRoll,"YXZ"));this.pos.x+=n.x*this.wreckSpeed*t,this.pos.z+=n.z*this.wreckSpeed*t,this.pos.y+=(n.y*this.wreckSpeed+this.wreckVert)*t,this.group.position.copy(this.pos),this.group.rotation.set(this.wreckPitch,this.wreckYaw,this.wreckRoll,"YXZ"),this.detachT<=0&&this.wreckT<8&&(this.detachT=Z(1.1,2.6),this.detachPart()),this.pos.y<i+.8&&(this.pos.y=i+.8,this.wreckGrounded=!0,this.wreckSpeed*=.55,this.wreckVert=0,this.game.explode(this.pos.clone(),9,70,"none",this,!0),this.detachPart()),this.pos.y>650&&(this.pos.y=650)}else if(e){this.wreckSpeed*=1-t*1.25,this.wreckYaw+=(this.wreckSpin||0)*t,this.pos.x+=-Math.sin(this.wreckYaw)*this.wreckSpeed*t,this.pos.z+=-Math.cos(this.wreckYaw)*this.wreckSpeed*t;const n=this.groundY(this.pos.x,this.pos.z);if(this.pos.y=St(this.pos.y,n+.35,Math.min(1,t*9)),this.group.position.copy(this.pos),this.group.rotation.set(this.wreckPitch*.25,this.wreckYaw,this.wreckRoll*.25,"YXZ"),this.lastSkid=(this.lastSkid||0)-t,Math.abs(this.wreckSpeed)>3&&this.lastSkid<=0){this.lastSkid=.08;const s=this.pos.clone();s.y=n+.06,this.game.fx.skid?.(s,this.wreckYaw),Math.abs(this.wreckSpeed)>14&&this.game.fx.sparks(s,3,16763274)}Math.abs(this.wreckSpeed)<.8&&(this.wreckSpeed=0)}this.smokeT-=t,this.smokeT<=0&&(this.smokeT=e&&!this.wreckGrounded?.09:.22,this.game.fx.smoke(this.pos.clone().add(new A(Z(-2,2),1.5,Z(-2,2))),e?.9:.6,2.2)),this.fireT<=0&&this.wreckT<20&&(this.fireT=.1,this.game.fx.fire(this.pos.clone().add(new A(Z(-1.5,1.5),.8,Z(-1.5,1.5))),.8)),this.beached&&(this.cargo.length||this.passengers.length)&&(!this.isLanding||this.transportPhase==="assault")&&this.unloadAtShore()}addPassenger(t){return!t||t.inVehicle||this.destroyed||this.passengers.length>=this.seats?!1:(this.passengers.push(t),t.inVehicle=this,t.hidden=!0,t.group.visible=!1,!0)}removePassengers(){const t=[];for(const e of this.passengers)e.inVehicle=null,e.hidden=!1,e.group.visible=!0,t.push(e);return this.passengers.length=0,t}embarkCargo(t){return!t||t===this||this.cargoMax<=0||this.cargo.length>=this.cargoMax||t.inTransport||t.destroyed?!1:(this.cargo.push(t),t.inTransport=this,t.group.visible=!1,!0)}cargoSpace(){return Math.max(0,this.cargoMax-this.cargo.length)}passengerSpace(){return Math.max(0,this.seats-this.passengers.length)}updateCargo(t){this.group.parent,this.group.visible=!1}unloadAtShore(){const t=this.game,e=this.cargo.length,i=this.forward,n=(r,o)=>{for(let l=0;l<14;l++){const c=this.pos.x+i.x*r+Math.cos(this.yaw)*o+Z(-4,4),h=this.pos.z+i.z*r-Math.sin(this.yaw)*o+Z(-4,4);if(t.world.groundAt(c,h)>.45)return{x:c,z:h};r+=2.5}return null};for(let r=0;r<this.cargo.length;r++){const o=this.cargo[r],l=n(9+r*6,(r-(this.cargo.length-1)/2)*6)||{x:this.pos.x+i.x*10,z:this.pos.z+i.z*10};if(o.inTransport=null,o.pos.set(l.x,t.world.groundAt(l.x,l.z),l.z),o.y=o.pos.y,o.group.visible=!0,o.group.position.copy(o.pos),o.ai=!0,o.speed=0,t.ai){const c=t.capturePoints.filter(h=>t.captureState[h.id].owner!==o.team);o.aiTarget=c.length?fi(c):fi(t.capturePoints)}}this.cargo.length=0;const s=this.removePassengers();s.forEach((r,o)=>{const l=n(5+o%4*3,(o%5-2)*3.2)||{x:this.pos.x,z:this.pos.z};r.pos.set(l.x,t.world.groundAt(l.x,l.z),l.z),r.group.position.copy(r.pos),r.aiState=null,r.swimming=!1}),e+s.length!==0&&(t.hud?.notify("LANDING CRAFT — TROOPS AND VEHICLES ASHORE",2.4),this.beached=!1,this.isLanding&&(this.transportPhase="return",this.transportT=0,this.aiTarget=this.basePos))}syncCargoVisuals(){}cameraLocal(t="third"){if(t==="cockpit")return new A(...this.def.cockpit||[0,2,0]);const e=this.def.camOffset||[0,4,10];return this.type==="jet"?new A(e[0],e[1],e[2]+4):new A(e[0],e[1],e[2])}getExitPosition(){const t=this.def.exit||[2,1,0],e=new A(t[0],0,t[2]);return e.applyAxisAngle(O1,this.yaw),new A(this.pos.x+e.x,0,this.pos.z+e.z)}dispose(){this.game.scene.remove(this.group),this.group.traverse(t=>{t.geometry&&t.geometry.dispose()})}}const z1=new A(0,1,0),mi=new A,bi=new A,Mn=new A,Es={rifleman:{name:"AR-14 CARBINE",mag:30,reserve:210,dmg:28,rpm:640,spread:.012},medic:{name:"AR-14 CARBINE",mag:30,reserve:210,dmg:28,rpm:640,spread:.012},engineer:{name:"SG-9 BREACHER",mag:8,reserve:72,dmg:62,rpm:180,spread:.026},support:{name:"LMG-240 SAW",mag:80,reserve:320,dmg:24,rpm:750,spread:.019},scout:{name:"DMR-7 SCOUT",mag:12,reserve:96,dmg:52,rpm:240,spread:.006}};function k1(a,t){const e=a==="blue"?4956136:15229263,i=new Ht,n=new Ft,s=3883332,r=2238506,o=t==="scout"?4864552:2962224,l=t==="support"||t==="scout";n.box(.115,.12,.46,r,[0,0,0]),n.box(.095,.1,.4,s,[0,.01,-.4]);for(let d=0;d<4;d++)n.box(.105,.025,.035,1514268,[0,.05,-.24-d*.08]);n.cyl(.022,.022,l?.62:.5,8,s,[0,.015,l?-.88:-.8],[Math.PI/2,0,0]),n.cyl(.036,.036,.08,8,r,[0,.015,l?-1.19:-1.06],[Math.PI/2,0,0]),n.box(.085,.22,.12,r,[0,-.14,-.03],[.18,0,0]),n.box(.075,.17,.09,1909284,[0,-.12,.2],[-.32,0,0]),n.box(.09,.13,.28,o,[0,-.03,.36]),n.box(.05,.065,.2,1382426,[0,.105,-.1]),n.cyl(.028,.032,.17,8,987667,[0,.13,-.1],[Math.PI/2,0,0]),n.box(.118,.022,.12,e,[0,.005,-.18]);const c=new Ie({color:2764326,roughness:.9}),h=new $t(new De(.1,.09,.14),c);h.position.set(.015,-.075,-.38),h.rotation.x=.12;const u=new $t(new De(.09,.1,.13),c);return u.position.set(.01,-.1,.18),u.rotation.x=-.25,i.add(n.mesh(qt()),h,u),i.position.set(.22,-.27,-.6),i.rotation.set(.02,-.08,0),i.scale.setScalar(.7),i.traverse(d=>{d.isMesh&&(d.castShadow=!1,d.receiveShadow=!1,d.renderOrder=999,d.frustumCulled=!1)}),i}class B1{constructor(t){this.game=t,this.s=null,this.lookYaw=0,this.lookPitch=0,this.vy=0,this.onGround=!0,this.stamina=100,this.sprinting=!1,this.aiming=!1,this.fireCd=0,this.reloading=!1,this.reloadT=0,this.grenades=[],this.nades=3,this.touchMove={x:0,y:0},this.touchThrottle=0,this.touchFire=!1,this.touchUp=!1,this.touchDown=!1,this.touchBrake=!1,this.aimHeld=!1,this.jumpQueued=!1,this.kills=0,this.deaths=0,this.captures=0,this.vehicleTime=0,this.lastDamage=-20,this.respawnT=0,this.dead=!1,this.hoverAssist=!0,this.stepClock=0,this.recoil=0,this.swimming=!1,this.iglaAmmo=2,this.iglaCd=0,this.safePos=new A,this._grenadeGeo=new ze(.09,6,5),this._grenadeMat=new Ie({color:2896679,roughness:.8}),this._muzzleLight=null,this.weaponView=null,this.weaponRole=null,this._bob=0}buildWeaponView(t,e){const i=this.game.camera;return this.weaponView&&(i.remove(this.weaponView),this.weaponView.traverse(n=>{n.isMesh&&n.geometry?.dispose?.()})),this.weaponRole=e,this.weaponView=k1(t,e),i.add(this.weaponView),this.weaponView}get inVehicle(){return this.s?this.s.inVehicle:null}get team(){return this.s?this.s.team:"blue"}spawn(t,e,i,n="rifleman"){const s=this.game;return this.s&&s.scene.remove(this.s.group),this.s=s.spawnSoldier(t,n,e,i,{isPlayer:!0,yaw:this.lookYaw+Math.PI,marker:!1}),this.s.weaponName=Es[n]?.name||"AR-14 CARBINE",this.s.ammo=Es[n]?.mag||30,this.s.reserve=Es[n]?.reserve||210,this.s.reloading=!1,this.s.squadSize=4,this.s.hidden=!0,this.s.group.visible=!1,this.weapon=Es[n]||Es.rifleman,this.magSize=this.weapon.mag,this.dead=!1,this.respawnT=0,this.vy=0,this.onGround=!0,this.stamina=100,this.aiming=!1,this.reloading=!1,this.reloadT=0,this.fireCd=0,this.iglaAmmo=2,this.iglaCd=0,this.swimming=!1,this.s&&(this.s.swimming=!1),this.nades=3,this.grenades.forEach(r=>s.scene.remove(r.mesh)),this.grenades.length=0,this.vehicleTime=0,this.game.scene.add(s.camera),(!this.weaponView||this.weaponRole!==n)&&this.buildWeaponView(t,n),this.weaponView&&(this.weaponView.visible=!0),this.placeCameraBehind(),this.s}placeCameraBehind(){const t=this.s;if(!t)return;let e=null,i=1e9;for(const n of this.game.capturePoints){if(this.game.captureState[n.id].owner!==t.team)continue;const s=(n.x-t.pos.x)**2+(n.z-t.pos.z)**2;s<i&&(i=s,e=n)}e||(e=this.game.capturePoints[0]),this.lookYaw=Math.atan2(-(e.x-t.pos.x),-(e.z-t.pos.z)),this.lookPitch=-.04,this.updateCamera(1,!0)}look(t,e){if(this.dead)return;const i=(this.game.settings.sensitivity||1)*(this.inVehicle?.9:1);this.lookYaw-=t*.0024*i;const n=this.game.settings.invertY?-1:1;this.lookPitch-=e*.002*i*n,this.lookPitch=ot(this.lookPitch,-1.2,1.15),this.lookYaw>Math.PI&&(this.lookYaw-=Math.PI*2),this.lookYaw<-Math.PI&&(this.lookYaw+=Math.PI*2)}key(...t){const e=this.game.keys;for(const i of t)if(e[i])return!0;return!1}handleInput(t){const e=this.game,i=this.s;if(!i)return;this.fireCd-=t,this.iglaCd=Math.max(0,this.iglaCd-t);const n=!i.dead,s=n?(this.key("KeyW","ArrowUp")?1:0)-(this.key("KeyS","ArrowDown")?1:0)+-this.touchMove.y:0,r=n?(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+this.touchMove.x:0;if(e.input.forward=ot(s,-1,1),e.input.back=Math.max(0,-e.input.forward),e.input.back>0&&(e.input.forward=0),e.input.strafe=ot(r,-1,1),e.input.brake=(this.key("Space")||this.touchBrake)&&!this.inVehicle,e.input.fire=!!e.mouseDown||!!this.touchFire||!!this.inVehicle&&this.key("KeyF"),e.input.firePrimary=e.input.fire,e.input.fireSecondary=!!this.aimHeld,e.input.aim=!!this.aimHeld,e.input.up=this.key("Space")||this.touchUp,e.input.down=this.key("ControlLeft","ControlRight")||this.touchDown,e.input.throttle=this.key("ShiftLeft","ShiftRight")?1:0,this.inVehicle){const o=this.inVehicle;o.type==="jet"?(e.input.pitch=(this.key("KeyW","ArrowUp")?1:0)-(this.key("KeyS","ArrowDown")?1:0)+(this.touchUp?1:0)-(this.touchDown?1:0),e.input.roll=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.yaw=0):o.type==="heli"?(e.input.strafe=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.pitch=0,e.input.roll=0,e.input.forward=(this.key("KeyW","ArrowUp")?1:0)+Math.max(0,-this.touchMove.y),e.input.back=(this.key("KeyS","ArrowDown")?1:0)+Math.max(0,this.touchMove.y),e.input.up=this.key("Space")||this.touchUp,e.input.down=this.key("ControlLeft","ControlRight")||this.touchDown):(e.input.forward=(this.key("KeyW","ArrowUp")?1:0)+this.touchUp,e.input.back=(this.key("KeyS","ArrowDown")?1:0)+this.touchDown,e.input.strafe=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.brake=this.key("Space")||this.touchBrake),this.vehicleTime+=t}}updateMovement(t){const e=this.game,i=this.s;if(!i||i.dead)return;const n=e.input.forward,s=e.input.strafe;let r=Math.min(1,Math.hypot(n,s));const o=e.world.groundAt(i.pos.x,i.pos.z),l=o<_e-.75;this.swimming=l,i.swimming=l,this.sprinting=!l&&this.key("ShiftLeft","ShiftRight")&&n>.45&&!this.aiming&&this.stamina>3,this.aiming=!!e.input.aim&&!this.sprinting&&!l;let c=6.3;i.crouch&&(c=2.9),this.aiming&&(c=Math.min(c,4.1)),this.sprinting&&(c=10.4),l?c=3.15:o<.55&&(c*=.55),l?this.stamina=Math.max(0,this.stamina-t*3.5):this.sprinting?this.stamina=Math.max(0,this.stamina-t*17):this.stamina=Math.min(100,this.stamina+t*(r>.1?7:15));const h=Math.sin(this.lookYaw),u=Math.cos(this.lookYaw);let d=(-h*n+u*s)*c*r,f=(-u*n-h*s)*c*r;this.aiming&&(d*=.75,f*=.75);const p=Qt/2-36;r>.05&&(i.pos.x=ot(i.pos.x+d*t,-p,p),i.pos.z=ot(i.pos.z+f*t,-p,p),l||(e.world.resolveCollision(i.pos,.55),e.world.resolveCollision(i.pos,0)));const x=e.world.groundAt(i.pos.x,i.pos.z),g=x<_e-.75;if(this.swimming=g,i.swimming=g,g){const m=_e+.46;this.vy=0,this.onGround=!1,i.pos.y=St(i.pos.y,Math.max(x+.2,m),Math.min(1,t*6))}else(this.key("Space")||this.jumpQueued)&&this.onGround&&!this.inVehicle&&(this.vy=5.9,this.onGround=!1),this.jumpQueued=!1,this.onGround?(i.pos.y=St(i.pos.y,x,Math.min(1,t*22)),Math.abs(i.pos.y-x)>1.2&&(this.onGround=!1,this.vy=0)):(this.vy-=19*t,i.pos.y+=this.vy*t,i.pos.y<=x&&(i.pos.y=x,this.vy=0,this.onGround=!0)),i.pos.y>=_e-.2&&this.safePos.copy(i.pos);if(!Number.isFinite(i.pos.x)||!Number.isFinite(i.pos.z)||!Number.isFinite(i.pos.y)||i.pos.y<Math.min(x,_e)-9){const m=i.team,y=e.capturePoints.find(M=>e.captureState[M.id]?.owner===m)||e.capturePoints[0];i.pos.set(y.x,e.world.groundAt(y.x,y.z),y.z),this.vy=0,this.onGround=!0}i.pos.x=ot(i.pos.x,-p,p),i.pos.z=ot(i.pos.z,-p,p),i.group.position.copy(i.pos),i.yaw=this.lookYaw,i.running=this.sprinting,i.aiming=this.aiming,i.crouch=!!e.crouch&&!this.swimming,i.speedVis=r*c,i.animate(t),this.sprinting&&this.onGround&&(this.stepClock+=t*9,this.stepClock>1&&(this.stepClock=0,e.audio.footstep())),e.time-this.lastDamage>6.5&&i.health<100&&(i.health=Math.min(100,i.health+t*7))}updateWeapons(t){const e=this.game,i=this.s;if(!(!i||i.dead||this.inVehicle)){if(this.reloading&&(this.reloadT-=t,i.reloading=!0,this.reloadT<=0)){const n=this.magSize-i.ammo,s=Math.min(n,i.reserve);i.ammo+=s,i.reserve-=s,this.reloading=!1,i.reloading=!1}i.aiming=this.aiming,this.recoil=Math.max(0,this.recoil-t*4.5),e.input.fire&&!this.reloading&&this.fireCd<=0&&i.ammo>0&&this.fire(),this.updateGrenades(t),this.updateWeaponView(t)}}updateWeaponView(t){const e=this.weaponView;if(!e)return;const i=this.s,n=!!i&&!i.dead&&!i.inVehicle&&!this.swimming;if(e.visible=n,!n)return;const s=Math.hypot(this.game.input.forward,this.game.input.strafe);this._bob+=t*(s>.1?8.5:2.2);const r=Math.sin(this._bob)*(s>.1?.011:.0025),o=Math.abs(Math.cos(this._bob))*(s>.1?.009:.002),l=this.aiming?1:0;e.position.x=St(.22,0,l)+r,e.position.y=St(-.27,-.15,l)+o-this.recoil*.55,e.position.z=St(-.6,-.46,l)+this.recoil*.5,e.rotation.x=.02+this.recoil*2.4,e.rotation.y=-.06*(1-l)+r*1.5,e.rotation.z=o*.8}fire(){const t=this.game,e=this.s,i=t.camera;i.getWorldDirection(bi);const n=this.aiming?this.weapon.spread*.35:this.weapon.spread*(1.5+Math.abs(t.input.strafe)*.8+Math.abs(t.input.forward)*.8);bi.x+=Z(-n,n),bi.y+=Z(-n,n),bi.z+=Z(-n,n),bi.normalize();const s=new A(i.position.x,i.position.y,i.position.z);e.ammo--,this.fireCd=60/this.weapon.rpm,this.recoil=Math.min(.09,this.recoil+.012),this.lookPitch=ot(this.lookPitch+Z(.003,.008)*(this.aiming?.45:1),-1.2,1.15),this.lookYaw+=Z(-.0025,.0025);const r=e.aimPos.addScaledVector(bi,.55);t.fx.muzzle(r,bi,this.aiming?.55:.7),t.audio.gun(null,.7),t.hitscan(s,bi,{dmg:this.weapon.dmg,team:e.team,range:420,tracer:!0,color:e.team==="blue"?10475775:16756890,source:e,fromPlayer:!0,weapon:this.weapon.name}),e.ammo<=0&&this.startReload()}startReload(){const t=this.s;!t||t.dead||this.reloading||t.reserve<=0||t.ammo>=this.magSize||(this.reloading=!0,this.reloadT=1.85,this.game.audio.reload())}throwGrenade(){const t=this.game,e=this.s;if(!e||e.dead||this.inVehicle||this.nades<=0)return;this.nades--,t.camera.getWorldDirection(bi);const i=new $t(this._grenadeGeo,this._grenadeMat);i.position.copy(t.camera.position).addScaledVector(bi,.8),i.castShadow=!0,t.scene.add(i),this.grenades.push({mesh:i,vel:bi.clone().multiplyScalar(19).add(new A(0,4,0)),fuse:2.4,team:e.team}),t.audio.click()}updateGrenades(t){const e=this.game;for(let i=this.grenades.length-1;i>=0;i--){const n=this.grenades[i];n.fuse-=t,n.vel.y-=17*t,n.mesh.position.addScaledVector(n.vel,t);const s=e.world.groundAt(n.mesh.position.x,n.mesh.position.z);n.mesh.position.y<s+.12&&(n.mesh.position.y=s+.12,n.vel.y<-2?(n.vel.y*=-.32,n.vel.x*=.6,n.vel.z*=.6):n.vel.set(n.vel.x*.82,0,n.vel.z*.82)),n.fuse<=0&&(e.explode(n.mesh.position.clone(),9.5,120,n.team,this.s),e.scene.remove(n.mesh),this.grenades.splice(i,1))}}toggleVehicle(){const t=this.game;if(!this.s||this.s.dead)return;if(this.s.inVehicle){this.exitVehicle();return}const e=t.interactVehicle;e&&this.enterVehicle(e)}enterVehicle(t){const e=this.game,i=this.s;!t||t.destroyed||(i.inVehicle=t,t.controlled=!0,t.isPlayerVehicle=!0,i.hidden=!0,i.group.visible=!1,this.aiming=!1,e.interactVehicle=null,e.audio.click(),e.hud.notify(t.name+" — "+(t.type==="jet"?"FLIGHT CONTROL ACTIVE":"SYSTEMS ONLINE")))}exitVehicle(){const t=this.game,e=this.s,i=e.inVehicle;if(!i)return;const n=i.getExitPosition();e.pos.set(n.x,Math.max(t.world.groundAt(n.x,n.z),i.pos.y-.4),n.z),e.inVehicle=null,i.controlled=!1,i.isPlayerVehicle=!1,e.hidden=!0,e.group.visible=!1,e.group.position.copy(e.pos),this.onGround=!0,this.vy=0,!i.onGround&&(i.type==="jet"||i.type==="heli")&&(e.pos.y=i.pos.y,this.vy=-2,this.onGround=!1),t.audio.click()}updateCamera(t,e=!1){const i=this.game,n=this.s;if(!n)return;const s=i.camera,r=e?1:Math.min(1,t*16);let o=72;const l=n.inVehicle;if(i.replay){const h=i.replay.t,u=i.replay.pos,d=i.replay.yaw+1.2+h*.4;s.position.set(u.x+Math.sin(d)*26,u.y+9+h*1.5,u.z+Math.cos(d)*26),s.lookAt(u.x,u.y+1.8,u.z)}else if(l){const h=l;if(o=h.type==="jet"?78:72,i.camPref==="first"){const u=h.cameraLocal("cockpit");h.group.updateMatrixWorld(!0),mi.copy(u),h.group.localToWorld(mi),s.position.lerp(mi,r);const d=h.forward;Mn.copy(s.position).addScaledVector(d,45),Mn.y+=Math.tan(this.lookPitch)*40,s.lookAt(Mn),s.rotateZ(0)}else{const u=h.cameraLocal("third");mi.copy(u).applyAxisAngle(z1,h.yaw),Mn.copy(h.pos),Mn.y+=h.type==="jet"?4:2.2,mi.add(h.pos),mi.y<i.world.groundAt(mi.x,mi.z)+1.2&&(mi.y=i.world.groundAt(mi.x,mi.z)+1.2),s.position.lerp(mi,r),Mn.addScaledVector(h.forward,10),s.lookAt(Mn),(h.type==="jet"||h.type==="heli")&&s.rotateZ(-h.roll*.25)}s.up.set(0,1,0)}else{const h=n.crouch,u=n.pos.y+(this.swimming?.78:h?1.12:1.62),d=_e+.58;s.position.set(n.pos.x,Math.max(u,d),n.pos.z),s.rotation.order="YXZ",s.rotation.set(this.lookPitch,this.lookYaw,0),o=this.swimming?74:this.aiming?55:72}const c=i.fx.shake||0;if(c>.01&&(s.position.x+=(Math.random()-.5)*c*.5,s.position.y+=(Math.random()-.5)*c*.35,s.position.z+=(Math.random()-.5)*c*.5,s.rotation.z+=(Math.random()-.5)*c*.03),!e){const h=St(s.fov,o,Math.min(1,t*10));Math.abs(h-s.fov)>.05&&(s.fov=h,s.updateProjectionMatrix())}}toggleCamera(){const t=this.game;if(!this.s?.inVehicle){t.camPref="first",t.settings.camera="first",t.hud?.notify("ON FOOT — FIRST-PERSON VIEW",1.6);return}t.camPref=t.camPref==="first"?"third":"first",t.settings.camera=t.camPref,t.saveSettings(),t.hud.notify(t.camPref==="first"?"FIRST PERSON":"THIRD PERSON")}fireIgla(){const t=this.game;if(!this.s||this.s.dead||this.inVehicle||this.dead)return;if(this.iglaAmmo<=0){t.hud?.notify("IGLA — NO MISSILES REMAINING",1.6);return}if(this.iglaCd>0)return;t.aa?.playerLaunch(this)||t.hud?.notify("IGLA — LAUNCH FAILED",1.2)}dropFlares(){const t=this.game,e=this.inVehicle;if(e){if(e.type!=="jet"&&e.type!=="heli"){t.hud?.notify("NO COUNTERMEASURES ON THIS VEHICLE",1.6);return}if(e.flares<=0){t.hud?.notify("FLARES DEPLETED",1.4);return}if(e.flareCd>0){t.hud?.notify("COUNTERMEASURES RECHARGING",1.1);return}t.aa?.spawnFlares(e)&&t.audio.click()}}toggleCrouch(){this.game.crouch=!this.game.crouch,this.s&&(this.s.crouch=this.game.crouch)}tryJump(){this.jumpQueued=!0}onDamaged(t,e){this.lastDamage=this.game.time;const i=this.s;i&&i.health<30&&this.game.audio.alarm()}die(t){this.deaths++,this.dead=!0,this.aiming=!1,this.reloading=!1,this.s.reloading=!1,this.respawnT=this.game.replay?5:5.5,this.game.spectating=!0,this.game.interactVehicle=null,this.game.exitPointerLock()}respawn(t,e){const i=this.game,n=this.s;this.dead=!1,this.respawnT=0,this.reloading=!1,this.reloadT=0,this.fireCd=0,this.vy=0,this.onGround=!0,this.stamina=100,this.iglaAmmo=2,this.iglaCd=0,this.swimming=!1,n.swimming=!1,this.grenades.forEach(s=>i.scene.remove(s.mesh)),this.grenades.length=0,this.nades=3,n.inVehicle&&(n.inVehicle.controlled=!1,n.inVehicle=null),n.dead=!1,n.health=100,n.pos.set(t,i.world.groundAt(t,e),e),n.group.position.copy(n.pos),n.hidden=!0,n.group.visible=!1,n.marker&&(n.marker.visible=!1),n.ammo=this.magSize,n.reserve=this.weapon.reserve,n.weaponName=this.weapon.name,this.lastDamage=i.time-20,i.spectating=!1,i.replay=null,this.placeCameraBehind(),i.hud.notify("REDEPLOYED")}dispose(){this.grenades.forEach(t=>this.game.scene.remove(t.mesh)),this.grenades.length=0,this.s&&(this.game.scene.remove(this.s.group),this.s=null)}}const V1={recruit:.65,regular:1,veteran:1.4},Jn=new A,Fa=new A;class G1{constructor(t){this.game=t,this.respawnT=2,this.objectiveT=0,this.squadTarget={blue:[],red:[]},this.cleanupT=0,this.vehicleScanT=0,this.deployT=0,this.boardT=0,this.transportT=0,this.landingPickT=0}beginDeployment(){this.deployT=7,this.boardT=.4,this.transportT=.2,this.pickSquadTargets();const t=this.game;for(const e of t.soldiers)e.isPlayer||e.dead||e.aiState||(e.aiSquad=e.aiSquad??Math.floor(Math.random()*8),e.aiState={scanT:Z(0,.5),target:null,targetVehicle:!1,move:null,stuckT:0,stuckCount:0,lastX:e.pos.x,lastZ:e.pos.z,strafe:Math.random()<.5?1:-1,hold:Z(0,1.2),speed:Z(4.4,5.4),rally:{x:e.pos.x+Z(-6,6),z:e.pos.z+Z(-6,6)}});for(const e of["blue","red"]){const i=t.vehicles.filter(r=>r.isLanding&&r.team===e&&!r.destroyed);if(!i.length)continue;const n=i[0],s=t.soldiers.filter(r=>!r.isPlayer&&!r.dead&&r.team===e).sort((r,o)=>he(r.pos.x,r.pos.z,n.pos.x,n.pos.z)-he(o.pos.x,o.pos.z,n.pos.x,n.pos.z)).slice(0,Math.min(14,n.seats));for(const r of s)r.boardCraft=n,r.aiState&&(r.aiState.rally={x:n.pos.x,z:n.pos.z})}}pickSquadTargets(){const t=this.game;for(const e of["blue","red"]){const i=t.capturePoints.filter(o=>t.captureState[o.id].owner!==e).sort((o,l)=>{const c=Math.min(...t.capturePoints.filter(u=>t.captureState[u.id].owner===e).map(u=>he(o.x,o.z,u.x,u.z))),h=Math.min(...t.capturePoints.filter(u=>t.captureState[u.id].owner===e).map(u=>he(l.x,l.z,u.x,u.z)));return c-h}),s=t.capturePoints.filter(o=>t.captureState[o.id].owner===e)[0]||t.capturePoints[0],r=[];for(let o=0;o<8;o++){let l=i.length?i[o%i.length]:s;r.push(l)}this.squadTarget[e]=r}}objectiveFor(t){const e=this.squadTarget[t.team]||[],i=t.aiSquad??0;return e[i%Math.max(1,e.length)]||this.game.capturePoints[0]}los(t,e){const i=e.x-t.x,n=e.z-t.z,s=e.y-t.y,r=Math.hypot(i,n),o=Math.min(20,Math.ceil(r/8));for(let l=1;l<o;l++){const c=l/o,h=t.x+i*c,u=t.z+n*c,d=t.y+s*c;if(be(h,u)>d+.35)return!1}return!0}findTarget(t){const e=this.game;let i=null,n=190;const s=t.pos.x,r=t.pos.z;for(const o of e.soldiers){if(o.dead||o===t||o.team===t.team)continue;const l=o.inVehicle?o.inVehicle.pos.x:o.pos.x,c=o.inVehicle?o.inVehicle.pos.z:o.pos.z,h=he(s,r,l,c);if(h<n){const u=o.inVehicle?Fa.set(l,o.inVehicle.pos.y+2,c):o.headPos;this.los(t.aimPos,u)&&(n=h,i=o)}}if(!i)for(const o of e.vehicles){if(o.destroyed||o.team===t.team)continue;const l=he(s,r,o.pos.x,o.pos.z);if(l<150&&l<n&&this.los(t.aimPos,Fa.set(o.pos.x,o.pos.y+2,o.pos.z)))return n=l,i=o,{target:o,isVehicle:!0,dist:l}}return i?{target:i,isVehicle:!1,dist:n}:null}updateSoldiers(t){const e=this.game,i=V1[e.settings.difficulty]||1,n=Qt/2-48;this.objectiveT-=t,this.objectiveT<=0&&(this.objectiveT=9,this.pickSquadTargets()),this.deployT=Math.max(0,this.deployT-t),this.boardT-=t,this.boardT<=0&&(this.boardT=.75,this.tryBoarding());for(const s of e.soldiers){if(s.isPlayer||s.dead||s.inVehicle||s.knocked||s.bailing)continue;s.aiState||(s.aiSquad=Math.floor(Math.random()*8),s.aiState={scanT:Z(0,.5),target:null,targetVehicle:!1,move:null,stuckT:0,stuckCount:0,lastX:s.pos.x,lastZ:s.pos.z,strafe:Math.random()<.5?1:-1,hold:Z(0,1.5),speed:Z(4.4,5.4)});const r=s.aiState;if(r.scanT-=t,r.hold-=t,r.scanT<=0){r.scanT=Z(.3,.55);const p=this.findTarget(s);r.target=p?p.target:null,r.targetVehicle=p?p.isVehicle:!1,r.dist=p?p.dist:0}r.target&&(r.target.dead||r.target.destroyed)&&(r.target=null);let o=0,l=0;const c=this.deployT>0?null:r.target,h=s.boardCraft&&!s.boardCraft.destroyed&&!s.boardCraft.inTransport?s.boardCraft:null;if(h)he(s.pos.x,s.pos.z,h.pos.x,h.pos.z)>3&&(o=h.pos.x-s.pos.x,l=h.pos.z-s.pos.z),s.aiming=!1;else if(this.deployT>0){const p=r.rally||s.pos;he(s.pos.x,s.pos.z,p.x,p.z)>4.5&&(o=p.x-s.pos.x,l=p.z-s.pos.z),s.aiming=!1}else if(c){const p=c.pos||c.pos===0?c.pos:null,x=c.inVehicle?c.inVehicle.pos.x:p?p.x:c.pos.x,g=c.inVehicle?c.inVehicle.pos.z:p?p.z:c.pos.z,m=he(s.pos.x,s.pos.z,x,g);m>55?(o=x-s.pos.x,l=g-s.pos.z):m<14?(o=s.pos.x-x,l=s.pos.z-g):(o=-(g-s.pos.z)*r.strafe,l=(x-s.pos.x)*r.strafe),s.aiming=!0,s.yaw=Math.atan2(-(x-s.pos.x),-(g-s.pos.z))}else{const p=this.objectiveFor(s);if(!r.move||!r.targetObj||r.targetObj.id!==p.id||he(s.pos.x,s.pos.z,r.move.x,r.move.z)<6){r.targetObj=p;const g=Math.random()*6.283,m=p.r*.7*Math.sqrt(Math.random());let y=p.x+Math.cos(g)*m,M=p.z+Math.sin(g)*m;for(let _=0;_<5&&e.world.groundAt(y,M)<-.5;_++){const w=Math.random()*6.283,E=p.r*.7*Math.sqrt(Math.random());y=p.x+Math.cos(w)*E,M=p.z+Math.sin(w)*E}r.move={x:y,z:M}}he(s.pos.x,s.pos.z,r.move.x,r.move.z)>4?(o=r.move.x-s.pos.x,l=r.move.z-s.pos.z):r.hold=1,s.aiming=!1}let u=!1;const d=Math.hypot(o,l);if(d>.6&&r.hold<=0){let p=o/d,x=l/d;const g=r.strafe,m=-x*g,y=p*g,M=e.world.groundAt(s.pos.x+p*6,s.pos.z+x*6);M<_e-1.2&&M>-4.5&&e.world.groundAt(s.pos.x+m*7,s.pos.z+y*7)>_e-.5&&(p=m,x=y);const w=e.world.groundAt(s.pos.x,s.pos.z)<_e-.75;let E=c?r.dist>55?r.speed*1.25:r.speed*.8:r.speed*(d>40?1.3:1);w&&(E*=.42);const v=ot(s.pos.x+p*E*t,-n,n),S=ot(s.pos.z+x*E*t,-n,n);s.pos.x=v,s.pos.z=S,w||e.world.resolveCollision(s.pos,.5);const P=e.world.groundAt(s.pos.x,s.pos.z),R=P<_e-.75;if(s.swimming=R,R&&s.pos.y>_e+1.4)s.pos.y=_e+.46,e.fx?.dust?.(new A(s.pos.x,_e+.1,s.pos.z),1.1,13624547);else{const L=R?Math.max(P+.2,_e+.46):P;s.pos.y=Vl.lerp(s.pos.y,L,Math.min(1,t*(R?9:18)))}s.yaw=Math.atan2(-p,-x),u=!0}else{const p=e.world.groundAt(s.pos.x,s.pos.z),x=p<_e-.75;s.swimming=x,x&&s.pos.y>_e+1.4?(s.pos.y=_e+.46,e.fx?.dust?.(new A(s.pos.x,_e+.1,s.pos.z),.9,13624547)):s.pos.y=Vl.lerp(s.pos.y,x?Math.max(p+.2,_e+.46):p,Math.min(1,t*(x?9:14)))}const f=e.world.groundAt(s.pos.x,s.pos.z);if(!Number.isFinite(s.pos.x)||!Number.isFinite(s.pos.z)||!Number.isFinite(s.pos.y)||s.pos.y<Math.min(f,_e)-6){const p=e.capturePoints.find(g=>e.captureState[g.id]?.owner===s.team)||e.capturePoints[0],x=e.pickSpawn(p,"infantry")||{x:p.x,z:p.z};s.pos.set(x.x,e.world.groundAt(x.x,x.z),x.z),s.swimming=!1}if(s.pos.x=ot(s.pos.x,-n,n),s.pos.z=ot(s.pos.z,-n,n),!s.swimming){const p=e.world.groundAt(s.pos.x,s.pos.z);s.pos.y<p-.2&&(s.pos.y=p)}if(s.animate(t),s.speedVis=u?s.swimming?3:5:0,s.running=u&&!s.swimming&&(c?r.dist>55:d>50),s.crouch=!1,s.fireT=(s.fireT||0)-t,c&&!s.swimming&&s.fireT<=0){const p=c.inVehicle?c.inVehicle.pos:c.pos,x=c.inVehicle?Fa.set(p.x,p.y+1.6,p.z):r.targetVehicle?Fa.set(c.pos.x,c.pos.y+1.8,c.pos.z):c.aimPos,g=he(s.pos.x,s.pos.z,p.x,p.z);if(g<175&&this.los(s.aimPos,x)){s.fireT=Z(.32,.62)*(s.role==="support"?.7:1),Jn.copy(x),Jn.x+=Z(-1.4,1.4),Jn.y+=Z(-1.2,1.2),Jn.z+=Z(-1.4,1.4);const m=s.aimPos.clone();e.fx.muzzle(m,Jn.clone().sub(m).normalize(),.55),e.fx.tracer(m,Jn,s.team==="blue"?10475775:16756890),he(e.camera.position.x,e.camera.position.z,s.pos.x,s.pos.z)<120&&e.audio.gun(null,.3);const y=ot(.46-g*.0024,.08,.4)*i;if(Math.random()<y){const M=(s.role==="support"?Z(11,17):s.role==="scout"?Z(16,24):Z(9,15))*(.75+i*.25);c.takeDamage(M,s)}}}if(r.stuckT+=t,r.stuckT>2.2){const p=he(r.lastX,r.lastZ,s.pos.x,s.pos.z);if(p<.55&&!c){if(r.stuckCount=(r.stuckCount||0)+1,r.move=null,r.strafe*=-1,r.hold=0,r.stuckCount>=3){const x=r.targetObj||this.objectiveFor(s),g=Math.random()*6.283;let m=x.x+Math.cos(g)*x.r*.5,y=x.z+Math.sin(g)*x.r*.5;e.world.groundAt(m,y)<-.5&&(m=x.x,y=x.z),s.pos.set(m,e.world.groundAt(m,y),y),r.stuckCount=0,r.lastX=m,r.lastZ=y}}else p>=.55&&(r.stuckCount=0);r.lastX=s.pos.x,r.lastZ=s.pos.z,r.stuckT=0}}}tryBoarding(){const t=this.game;for(const e of t.soldiers){if(e.isPlayer||e.dead||e.inVehicle||e.knocked||e.bailing)continue;const i=this.objectiveFor(e),n=i&&he(e.pos.x,e.pos.z,i.x,i.z)>165,s=t.world.groundAt(e.pos.x,e.pos.z)<1.2;if(!n&&!s)continue;let r=null,o=999;for(const l of t.vehicles){if(l.destroyed||l.controlled||l.inTransport||l.team!==e.team||!(l.isLanding||l.type==="truck"||l.type==="apc"||l.type==="heli"||l.type==="boat")||l.passengerSpace()<=0)continue;const c=he(l.pos.x,l.pos.z,e.pos.x,e.pos.z);c>32||!l.isLanding&&c>12&&Math.abs(l.speed)>5||c<o&&(o=c,r=l)}r&&r.addPassenger(e)&&(e.aiState=null,e.swimming=!1)}}unloadVehicle(t){const e=this.game,i=t.removePassengers();i.forEach((n,s)=>{const r=s/Math.max(1,i.length)*6.283,o=4+s%3*1.6;let l=t.pos.x+Math.cos(r)*o,c=t.pos.z+Math.sin(r)*o;e.world.groundAt(l,c)<.4&&(l=t.pos.x,c=t.pos.z),n.pos.set(l,e.world.groundAt(l,c),c),n.group.position.copy(n.pos),n.hidden=!1,n.group.visible=!0,n.swimming=!1,n.aiState=null}),t.aiTarget=null}manageTransports(){const t=this.game;for(const e of t.vehicles){if(!e.isLanding||e.destroyed||!e.ai||e.inTransport)continue;const i=e.transportPhase==="load",n=e.beached?70:58;if(i&&e.cargoSpace()>0){const s=t.vehicles.filter(r=>r!==e&&!r.destroyed&&!r.controlled&&!r.inTransport&&r.team===e.team&&r.type!=="jet"&&r.type!=="heli"&&r.type!=="boat").sort((r,o)=>he(e.pos.x,e.pos.z,r.pos.x,r.pos.z)-he(e.pos.x,e.pos.z,o.pos.x,o.pos.z)).slice(0,e.cargoSpace());for(const r of s)he(e.pos.x,e.pos.z,r.pos.x,r.pos.z)>190||(r.aiTarget={x:e.pos.x,z:e.pos.z})}if(e.cargoSpace()>0)for(const s of t.vehicles)s===e||s.destroyed||s.controlled||s.inTransport||s.type==="jet"||s.type==="heli"||s.type==="boat"||s.team!==e.team||he(e.pos.x,e.pos.z,s.pos.x,s.pos.z)>n||e.embarkCargo(s)&&(s.speed=0);if(e.passengerSpace()>0)for(const s of t.soldiers)s.isPlayer||s.dead||s.inVehicle||s.knocked||s.bailing||s.team!==e.team||he(e.pos.x,e.pos.z,s.pos.x,s.pos.z)>n||e.addPassenger(s)}for(const e of t.vehicles){if(e.isLanding||e.destroyed||e.inTransport||!e.ai||!e.passengers.length||!e.aiTarget)continue;he(e.pos.x,e.pos.z,e.aiTarget.x,e.aiTarget.z)<(e.type==="heli"?42:34)&&this.unloadVehicle(e)}}updateVehicleTargets(t){const e=this.game;if(this.transportT-=t,this.transportT<=0&&(this.transportT=.55,this.manageTransports()),this.vehicleScanT-=t,!(this.vehicleScanT>0)){this.vehicleScanT=1.2;for(const i of e.vehicles){if(i.controlled||i.destroyed||i.inTransport)continue;let n=null,s=380;for(const o of e.soldiers){if(o.dead||o.team===i.team)continue;const l=he(i.pos.x,i.pos.z,o.pos.x,o.pos.z);l<s&&(s=l,n=o)}if(i.aiEnemy=n,(i.type==="jet"||i.type==="heli")&&i.variant!=="bomber"){let o=null,l=1200;for(const c of e.vehicles){if(c===i||c.team===i.team||c.destroyed||c.type!=="jet"&&c.type!=="heli"||c.onGround&&c.pos.y<22)continue;const h=he(i.pos.x,i.pos.z,c.pos.x,c.pos.z);h<l&&(l=h,o=c)}i.aiAirTarget=o}if(!i.ai)continue;const r=i.aiTarget&&he(i.pos.x,i.pos.z,i.aiTarget.x,i.aiTarget.z)<(i.type==="boat"?55:30);if(i.isLanding){const o=i.cargo.length||i.passengers.length;if(i.transportT=(i.transportT||0)+1.2,i.transportPhase==="load")i.aiTarget=i.basePos,(o>=4||i.cargo.length>=1||i.transportT>42)&&i.transportT>6&&(i.transportPhase="assault",i.transportT=0);else if(i.transportPhase==="assault"){if(!i.aiTarget||r||i.aiTarget.owner===i.team||Math.random()<.05){const l=e.capturePoints.filter(h=>h.type!=="carrier"&&h.id!=="B"&&e.captureState[h.id].owner!==i.team),c=e.capturePoints.filter(h=>h.type!=="carrier"&&h.id!=="B");i.aiTarget=l.length?fi(l):c.length?fi(c):null}}else i.aiTarget=i.basePos,(he(i.pos.x,i.pos.z,i.basePos.x,i.basePos.z)<45||i.transportT>90)&&(i.transportPhase="load",i.transportT=0,i.beached=!1)}else if(!i.aiTarget||r||Math.random()<.06)if(i.type==="boat"){let o=null;for(let l=0;l<12;l++){const c=Math.random()*6.283,h=60+Math.random()*160,u=i.basePos.x+Math.cos(c)*h,d=i.basePos.z+Math.sin(c)*h;if(be(u,d)<-2.5){o={x:u,z:d};break}}i.aiTarget=o||{x:i.basePos.x,z:i.basePos.z}}else{const o=e.capturePoints.filter(l=>e.captureState[l.id].owner!==i.team);i.aiTarget=o.length?fi(o):fi(e.capturePoints)}}}}maintain(t){const e=this.game,i=e.match;if(!(!i||!i.active||i.over)){if(this.cleanupT-=t,this.respawnT-=t,this.cleanupT<=0){this.cleanupT=1.5;for(let n=e.soldiers.length-1;n>=0;n--){const s=e.soldiers[n];!s.isPlayer&&s.dead&&e.time-(s.deathTime||0)>12&&(s.dispose(),e.soldiers.splice(n,1))}}if(!(this.respawnT>0)){this.respawnT=2.4;for(const n of["blue","red"]){const s=e.botTarget?.[n]||0,r=e.soldiers.filter(c=>c.team===n&&!c.dead&&!c.isPlayer).length;if(r>=s||i[n+"Tickets"]<=0)continue;const o=e.capturePoints.filter(c=>e.captureState[c.id].owner===n);if(!o.length)continue;const l=Math.min(3,s-r);for(let c=0;c<l;c++){const h=fi(o),u=e.pickSpawn(h,"infantry");u&&e.spawnBot(n,u.x+Z(-4,4),u.z+Z(-4,4))}}}}}}const dh=new A(0,0,-1),Sn=new A,As=new A,za=new vi;function H1(){const a=new Ft;a.cyl(.075,.11,1.9,7,14276294,[0,0,0],[Math.PI/2,0,0]),a.cone(.11,.38,7,10436403,[0,0,-1.13],[-Math.PI/2,0,0]);for(let t=0;t<4;t++){const e=t*Math.PI/2;a.box(.22,.018,.34,4936532,[Math.sin(e)*.16,Math.cos(e)*.16,.72],[0,0,e])}return a.merge()}const Ko=H1(),W1=new ze(.19,6,4);function X1(){const a=new Ht,t=new Ft;t.cyl(.7,.95,.24,10,5068110,[0,.12,0]),t.cyl(.11,.13,1.55,7,5002066,[0,.95,0]);for(let o=0;o<3;o++){const l=o/3*Math.PI*2;t.box(.09,1.35,.09,5857630,[Math.cos(l)*.56,.7,Math.sin(l)*.56],[Math.sin(l)*.27,0,-Math.cos(l)*.27])}t.box(.34,.25,.42,2963255,[0,1.55,0]),t.box(.5,.16,.5,3950664,[0,1.32,0]),t.box(.3,.18,.16,1910568,[0,1.72,.24]),t.sphere(.06,8312319,[0,1.74,.32],6);const e=t.mesh(qt());a.add(e);const i=new Ht;i.position.set(0,1.55,0);const n=new Ft;n.cyl(.19,.22,1.35,9,4872771,[0,.05,0],[Math.PI/2,0,0]),n.cyl(.25,.25,.11,9,2436393,[0,.05,-.71],[Math.PI/2,0,0]),n.cyl(.24,.24,.1,9,2436393,[0,.05,.7],[Math.PI/2,0,0]),n.box(.22,.2,.35,3555898,[0,-.2,-.2]),n.box(.08,.25,.08,2765358,[.24,-.05,.1]),n.sphere(.055,8312319,[.18,.23,-.58],6);const s=n.mesh(qt());i.add(s);const r=new $t(Ko,new Ie({color:14276294,roughness:.55,metalness:.25}));return r.position.set(0,.05,-.95),i.add(r),a.add(i),{group:a,pivot:i,loaded:r}}class q1{constructor(t){this.game=t,this.sites=[],this.missiles=[],this.rockets=[],this.decoys=[],this.trailT=0,this.buildSites()}buildSites(){const t=this.game.capturePoints||[];for(const e of t){const i=(e.x+e.z)*.0017,n=e.x+Math.cos(i)*15,s=e.z+Math.sin(i)*15,r=X1(),o=e.type==="carrier"?(e.alt||13)+1.2:this.game.world.groundAt(n,s),l=Math.atan2(-(0-n),-(0-s));r.group.position.set(n,o,s),r.group.rotation.y=l,r.group.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),this.game.scene.add(r.group),this.sites.push({base:e.id,x:n,z:s,y:o+1.7,group:r.group,pivot:r.pivot,owner:"neutral",cooldown:Z(1,4),aimYaw:l,target:null})}}clear(){for(const t of this.missiles)this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.();for(const t of this.rockets)this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.();for(const t of this.decoys)this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.();this.missiles.length=0,this.rockets.length=0,this.decoys.length=0;for(const t of this.sites)t.target=null,t.cooldown=Z(1,4),t.owner="neutral";this.game.lockTarget=null}dispose(){this.clear();for(const t of this.sites)this.game.scene.remove(t.group);this.sites.length=0}isAir(t){return!!(t&&!t.destroyed&&(t.type==="jet"||t.type==="heli"))}isFlying(t){return this.isAir(t)&&(!t.onGround||t.pos.y>_e+8)}findAirTarget(t,e,i,n,s=760,r=null,o=-.2){let l=null,c=-1e9;for(const h of this.game.vehicles){if(h.team===t||!this.isFlying(h))continue;const u=Math.hypot(h.pos.x-e,h.pos.z-n);if(u>s||r&&(Sn.set(h.pos.x-e,h.pos.y-i,h.pos.z-n).normalize(),Sn.dot(r)<o))continue;const d=s-u+(h.pos.y>12?110:0);d>c&&(c=d,l=h)}return l}update(t){const e=this.game;this.trailT-=t;for(const n of this.sites){const s=e.captureState[n.base];if(n.owner=s?s.owner:"neutral",n.cooldown-=t,n.owner==="neutral"){n.target=null;continue}if((!n.target||n.target.destroyed)&&(n.target=this.findAirTarget(n.owner,n.x,n.y,n.z,720)),!n.target)continue;const r=n.target.pos.x-n.x,o=n.target.pos.z-n.z,l=n.target.pos.y+1.2-n.y;let h=(Math.atan2(-r,-o)-n.aimYaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(n.aimYaw+=ot(h,-t*1.8,t*1.8),n.pivot.rotation.y=n.aimYaw-n.group.rotation.y,n.pivot.rotation.x=ot(-Math.atan2(l,Math.hypot(r,o))*.7,-.6,.45),n.cooldown<=0&&Math.abs(h)<.55){const u=new A(n.x,n.y+.1,n.z);this.launch(u,n.target,n.owner,null,!0),n.cooldown=Z(7.5,11.5)}}for(const n of e.vehicles){if(!this.isAir(n)||n.controlled||n.flares<=0||n.flareCd>0)continue;let s=!1;for(const r of this.missiles)if(r.team!==n.team&&r.pos.distanceToSquared(n.pos)<340*340){s=!0;break}s&&Math.random()<t*2.4&&this.spawnFlares(n)}for(let n=this.decoys.length-1;n>=0;n--){const s=this.decoys[n];s.life-=t,s.vel.y-=5.5*t,s.pos.addScaledVector(s.vel,t),s.mesh.position.copy(s.pos),Math.random()<t*18&&(e.fx.fire(s.pos,.22),e.fx.smoke(s.pos,.18,.55,11053728)),s.life<=0&&(e.scene.remove(s.mesh),s.mesh.material?.dispose?.(),this.decoys.splice(n,1))}for(let n=this.rockets.length-1;n>=0;n--){const s=this.rockets[n];s.life-=t,s.vel.y-=2.2*t,s.pos.addScaledVector(s.vel,t),s.mesh.position.copy(s.pos),za.setFromUnitVectors(dh,s.vel.clone().normalize()),s.mesh.quaternion.copy(za),this.trailT<=0&&(e.fx.smoke(s.pos.clone(),.12,.55,12105386),e.fx.fire(s.pos.clone(),.1));const r=e.world.groundAt(s.pos.x,s.pos.z);(s.targetPos&&s.pos.distanceToSquared(s.targetPos)<9||s.life<=0||s.pos.y<r+.3||s.pos.y<_e-.5)&&(this.detonateRocket(s),this.rockets.splice(n,1))}this.trailT<=0&&(this.trailT=.035);for(let n=this.missiles.length-1;n>=0;n--){const s=this.missiles[n];s.life-=t;let r=s.target;if(r&&r.destroyed&&(r=null),r&&r.team&&r.team===s.team&&(r=null),!s.onDecoy&&r){let c=null,h=75;for(const u of this.decoys){if(u.team===s.team)continue;const d=u.pos.distanceTo(s.pos);d<h&&(h=d,c=u)}c&&Math.random()<t*3.8&&(s.target=c,s.onDecoy=!0,r=c)}r||(s.onDecoy=!1,r=this.findAirTarget(s.team,s.pos.x,s.pos.y,s.pos.z,850,s.vel.clone().normalize(),-.55),s.target=r);const o=r?r.pos||r.mesh?.position:null;if(o){if(Sn.copy(o),s.onDecoy||(Sn.y+=1.4),As.copy(Sn).sub(s.pos),As.length()<7.5||s.life<=0){this.detonate(s),this.missiles.splice(n,1);continue}As.normalize().multiplyScalar(s.speed),s.vel.lerp(As,ot(t*4.2,0,1)),s.vel.lengthSq()<1&&s.vel.copy(As)}else s.vel.y-=4*t;s.pos.addScaledVector(s.vel,t),s.mesh.position.copy(s.pos),za.setFromUnitVectors(dh,s.vel.clone().normalize()),s.mesh.quaternion.copy(za),this.trailT<=0&&(e.fx.smoke(s.pos.clone(),.16,.8,12171438),e.fx.fire(s.pos.clone(),.12));const l=e.world.groundAt(s.pos.x,s.pos.z);(s.pos.y<l+.3||s.pos.y<_e-.5)&&(this.detonate(s),this.missiles.splice(n,1))}this.trailT<=0&&(this.trailT=.035);const i=e.playerCtrl;if(i&&i.s&&!i.s.inVehicle&&!i.s.dead&&i.iglaAmmo>0){const n=e.camera;n.getWorldDirection(Sn),e.lockTarget=this.findAirTarget(i.team,n.position.x,n.position.y,n.position.z,980,Sn,.55)}else e.lockTarget=null}launch(t,e,i,n=null,s=!1){const r=new $t(Ko,new Ie({color:14276294,roughness:.5,metalness:.3,emissive:3805963,emissiveIntensity:.35}));r.position.copy(t),r.castShadow=!0,this.game.scene.add(r);const o=e?new A().copy(e.pos).sub(t).normalize():new A(0,.2,-1).normalize(),l={mesh:r,pos:t.clone(),vel:o.multiplyScalar(52),speed:58,target:e,team:i,source:n,life:12,onDecoy:!1,fromSite:s};return this.missiles.push(l),this.game.audio.boom(t,.18),l}launchRocket(t,e,i,n=null,s={}){const r=new $t(Ko,new Ie({color:13617330,roughness:.6,metalness:.2,emissive:4856330,emissiveIntensity:.4}));r.scale.setScalar(.8),r.position.copy(t),this.game.scene.add(r);const o=e?new A().copy(e):t.clone().add(new A(0,0,-400)),l=o.clone().sub(t),c=Math.max(1,l.length());l.normalize(),l.y+=s.arc!=null?s.arc:ot(c/900,0,.28),l.normalize();const h=s.speed||105;return this.rockets.push({mesh:r,pos:t.clone(),vel:l.multiplyScalar(h),speed:h,team:i,source:n,life:Math.min(8,c/h+1.2),targetPos:o,dmg:s.dmg||62,splash:s.splash||7}),this.game.audio.boom(t,.16),this.rockets[this.rockets.length-1]}playerLaunch(t,e=null){const i=this.game,n=t.s;if(!n||n.dead||t.iglaAmmo<=0||t.iglaCd>0)return!1;const s=i.camera,r=s.getWorldDirection(new A),o=s.position.clone().addScaledVector(r,1.2);return o.y-=.18,e||(e=this.findAirTarget(n.team,o.x,o.y,o.z,1100,r,.42)),this.launch(o,e,n.team,n,!1),t.iglaAmmo--,t.iglaCd=1.4,i.hud.notify(e?"IGLA LAUNCHED — LOCK ACQUIRED":"IGLA LAUNCHED — SEEKING TARGET",2.1),i.audio.boom(o,.13),!0}spawnFlares(t){if(!t||t.destroyed||t.flareCd>0||t.flares<=0)return!1;t.flares--,t.flareCd=5.5;const e=t.pos.clone(),i=new A(Math.cos(t.yaw),0,-Math.sin(t.yaw)),n=new A(-Math.sin(t.yaw),0,-Math.cos(t.yaw));for(let s=0;s<6;s++){const r=new Be({color:s%2?16773296:16738869,transparent:!0,opacity:1,blending:rn,depthWrite:!1}),o=new $t(W1,r),l=e.clone().addScaledVector(n,3+Z(0,2)).addScaledVector(i,Z(-2.4,2.4));l.y+=Z(-.3,.3),o.position.copy(l),this.game.scene.add(o),this.decoys.push({mesh:o,pos:l,life:Z(3.4,5.2),team:t.team,vel:new A(Z(-7,7),Z(-2,3),Z(-7,7)).addScaledVector(n,8)})}return this.game.audio.launch?.(t.pos),this.game.hud?.notify("FLARES DEPLOYED — "+t.flares+" SALVO LEFT",2),!0}detonateRocket(t){const e=t.pos.clone();this.game.explode(e,t.splash||7,t.dmg||62,t.team,t.source,!1),t.mesh.parent&&this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.()}detonate(t){const e=t.pos.clone();this.game.explode(e,t.onDecoy?3.5:7.5,t.onDecoy?20:95,t.team,t.source,!1),t.mesh.parent&&this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.()}}const fh={blue:4956136,red:15229263,neutral:10135206};class Y1{constructor(t){this.game=t,this.match=null,this.rallyT=0}reset(t,e,i={}){const n=this.game,s=i.tickets||350;this.match={mode:e,playerTeam:t,startTickets:s,blueTickets:s,redTickets:s,active:!0,over:!1,noEnd:e==="sandbox"||e==="testing",startedAt:n.time,endAt:n.time+900,blueDeaths:0,redDeaths:0},n.match=this.match,n.matchTime=0,n.captureTime={};for(const r of n.capturePoints){n.captureTime[r.id]=0;const o=n.captureState[r.id];o.owner=r.start,o.progress=r.start==="neutral"?0:100,o.captureTeam=null,o.contested=!1,this.paintFlag(r.id,o.owner)}return n.zoneCounts={},this.match}paintFlag(t,e){const i=this.game.world.flags&&this.game.world.flags[t];i&&i.clothMat&&i.clothMat.color.setHex(fh[e]||fh.neutral)}onDeath(t){const e=this.match;!e||e.over||(t==="blue"?(e.blueTickets=Math.max(0,e.blueTickets-.45),e.blueDeaths++):t==="red"&&(e.redTickets=Math.max(0,e.redTickets-.45),e.redDeaths++))}capturePointNear(t,e,i=0){for(const n of this.game.capturePoints)if(he(t,e,n.x,n.z)<n.r+i)return n;return null}update(t){const e=this.game,i=this.match;if(!i||!i.active||i.over)return;e.matchTime+=t;let n=0,s=0;const r={};for(const l of e.capturePoints){let c=0,h=0;for(const f of e.soldiers){if(f.dead)continue;const p=f.inVehicle?f.inVehicle.pos.x:f.pos.x,x=f.inVehicle?f.inVehicle.pos.z:f.pos.z;he(p,x,l.x,l.z)>l.r||(f.team==="blue"?c++:h++)}r[l.id]={blue:c,red:h};const u=e.captureState[l.id],d=u.owner;if(c>0&&h>0)u.contested=!0,u.captureTeam=null;else if(c>0||h>0){u.contested=!1;const f=c>0?"blue":"red",p=c>0?c:h;if(u.owner===f)u.progress=100,u.captureTeam=null;else{u.captureTeam!==f&&(u.captureTeam=f,u.progress=0);const x=100/7.5*ot(.55+p*.32,.55,2.4);u.progress=Math.min(100,u.progress+t*x),u.progress>=100&&(u.owner=f,u.progress=100,u.captureTeam=null,e.captureTime[l.id]=e.matchTime,this.onCaptured(l,f,c,h))}}else u.contested=!1,u.captureTeam&&u.owner!==u.captureTeam?(u.progress=Math.max(0,u.progress-t*8),u.progress<=0&&(u.captureTeam=null)):u.owner!=="neutral"&&(u.progress=100);u.owner==="blue"?n++:u.owner==="red"&&s++,d!==u.owner&&this.paintFlag(l.id,u.owner)}if(e.zoneCounts=r,e.blueFlags=n,e.redFlags=s,!i.noEnd){const l=n-s;if(l>0?i.redTickets=Math.max(0,i.redTickets-t*(.16+.11*(l-1))):l<0&&(i.blueTickets=Math.max(0,i.blueTickets-t*(.16+.11*(-l-1)))),i.redTickets<=0||i.blueTickets<=0){this.finish(i.blueTickets<=0?"red":"blue");return}if(e.time>i.endAt){const c=i.blueTickets===i.redTickets?n===s?"draw":n>s?"blue":"red":i.blueTickets>i.redTickets?"blue":"red";this.finish(c);return}}const o=e.playerCtrl;o&&o.dead&&o.respawnT>0&&(o.respawnT-=t,o.respawnT<=0&&e.respawnPlayer()),this.rallyT-=t,this.rallyT<=0&&(this.rallyT=15+Math.random()*12,e.audio.radio(),e.hud.radio(e.audio.radioText()))}onCaptured(t,e,i,n){const s=this.game;this.match,s.hud.toast(t.name,e),s.audio.alarm(),this.paintFlag(t.id,e);const r=t.start==="neutral"?"SECURED":"CAPTURED";s.hud.radio(`<b class="${e}">${t.name}</b> ${r} — ${i} BLUE / ${n} RED`);const o=s.playerCtrl,l=s.captureState[t.id];o&&o.s&&!o.s.dead&&l.owner===o.team&&he(o.s.inVehicle?o.s.inVehicle.pos.x:o.s.pos.x,o.s.inVehicle?o.s.inVehicle.pos.z:o.s.pos.z,t.x,t.z)<t.r&&e===o.team&&(o.captures++,s.hud.notify(`CAPTURE CREDIT +1 — ${t.name}`,2.6),s.audio.hit(!0)),e===s.playerCtrl?.team&&l.owner===e&&s.hud.notify(`OBJECTIVE ${t.name} SECURED`,2.2)}finish(t){const e=this.game,i=this.match;!i||i.over||(i.over=!0,i.active=!1,i.winner=t,e.onMatchEnd(t))}}const et=a=>document.getElementById(a),Rs={blue:"#4b9fe8",red:"#e8614f",neutral:"#9aa6a6"},$1=["loading","menu","deploy","settings","controlsScreen","about","results","mapScreen"],ph=["TIP // Capture points bleed enemy tickets. Hold more flags than the enemy to win.","TIP // Vehicles spawn at friendly capture points. Lose the flag, lose the armour.","TIP // Helicopters need collective input. SPACE lifts, CTRL settles.","TIP // A tank round carries splash damage. Aim for clustered infantry.","TIP // First person is tighter; third person shows more of the battlefield.","TIP // Enter any vehicle with E. Touch players use the USE button.","TIP // The carrier is a mobile airbase. Jets launch from its deck."];function to(a){const t=Math.min(a.width,a.height)*.94;return{size:t,x:(a.width-t)/2,y:(a.height-t)/2}}function ka(a,t,e){return[e.x+(a+Qt/2)/Qt*e.size,e.y+(t+Qt/2)/Qt*e.size]}function mh(a,t,e){return{x:(a-e.x)/e.size*Qt-Qt/2,z:(t-e.y)/e.size*Qt-Qt/2}}class K1{constructor(t){this.game=t,this.team="blue",this.selectedSpawn=null,this.pendingMode="play",this.returnTo="menu",this.tipIdx=0,this.loadT=0,this._bind(),this._buildSpawnPanel(),this._applyDeviceLabels(),this.renderSpawnList(),this.drawMenuMap(),this.drawLoadMap(),this._setTips(),setInterval(()=>this._setTips(),5200),window.addEventListener("resize",()=>{this.drawMenuMap(),this.drawDeployMap(),this.updateRotateWarn()}),this.updateRotateWarn()}$(t){return et(t)}qsa(t){return Array.from(document.querySelectorAll(t))}showScreen(t){for(const e of $1){const i=et(e);i&&i.classList.toggle("hidden",e!==t)}this.game.mapOpen=t==="mapScreen"}hideScreens(){this.showScreen(null)}showMenu(){this.showScreen("menu"),this.game.paused=!0,this.selectedSpawn=this._firstOwned(this.team),this.drawMenuMap()}_firstOwned(t){const e=this.game,i=e.capturePoints.filter(s=>e.captureState[s.id].owner===t);return(i.find(s=>s.key==="landing"||s.key==="airstrip")||i[0]||e.capturePoints[0]).id}openDeploy(t="play"){this.pendingMode=t,this.team=this.game.playerTeamPref||"blue",this.selectedSpawn=this._firstOwned(this.team),this.showScreen("deploy"),this.syncDeploy(),this.game.paused=!0,et("condition-readout").textContent=t==="play"?"CONQUEST":t==="sandbox"?"SANDBOX":"CONQUEST"}syncDeploy(){const t=this.game;this.qsa(".team-btn").forEach(e=>e.classList.toggle("active",e.dataset.team===this.team)),et("spawn-owner").textContent=this.team.toUpperCase()+" HELD",et("spawn-owner").className="owner "+this.team,et("bots-val").textContent=t.settings.botCount,et("bots-range").value=t.settings.botCount,this.qsa("#difficulty button").forEach(e=>e.classList.toggle("active",e.dataset.diff===t.settings.difficulty)),this.qsa("#tickets button").forEach(e=>e.classList.toggle("active",+e.dataset.tick===t.settings.tickets)),this.renderSpawnList(),this.drawDeployMap()}renderSpawnList(){const t=this.game,e=et("spawn-list");if(e){e.innerHTML="";for(const i of t.capturePoints){const n=t.captureState[i.id],s=n.owner===this.team,r=document.createElement("div");r.className="spawn-row"+(this.selectedSpawn===i.id?" active":"")+(s?"":" unavailable"),r.dataset.spawn=i.id,r.innerHTML=`<i class="sdot" style="background:${Rs[n.owner]}"></i><span class="sname">${i.name}</span><small>${i.id}</small><b class="sgo">${s?"DEPLOY":"LOCKED"}</b>`,r.title=s?`Deploy at ${i.name}`:`${i.name} is held by ${n.owner}`,r.addEventListener("click",()=>{if(!s){et("spawn-note").textContent="That point is not under your control. Choose another insertion point.";return}this.selectedSpawn=i.id,this.game.selectedSpawnId=i.id,this.renderSpawnList(),this.drawDeployMap(),et("spawn-note").textContent=`${i.name} — safe infantry insertion. Vehicles available at this point: ${this._vehicleSummary(i.id)}.`}),r.querySelector(".sgo").addEventListener("click",l=>{if(l.stopPropagation(),!s){et("spawn-note").textContent="That point is not under your control. Choose another insertion point.";return}this.selectedSpawn=i.id,this.game.selectedSpawnId=i.id,this._deployNow()}),e.appendChild(r)}if(this.selectedSpawn){const i=t.capturePoints.find(n=>n.id===this.selectedSpawn);i&&(et("spawn-note").textContent=`${i.name} — safe infantry insertion. Vehicles available at this point: ${this._vehicleSummary(i.id)}.`)}}}_deployNow(){this.game.deploy({mode:this.pendingMode,team:this.team,spawnId:this.selectedSpawn,bots:this.game.settings.botCount,tickets:this.game.settings.tickets,difficulty:this.game.settings.difficulty})}_vehicleSummary(t){const e=this.game.world.spawns[t];if(!e)return"none";const i=[];for(const n of["tanks","apcs","trucks","buggies","helis","jets","boats"])e[n]&&e[n].length&&i.push(`${e[n].length} ${n}`);return i.length?i.join(", "):"infantry only"}drawMenuMap(){const t=et("menu-map");if(!t)return;const e=t.getContext("2d"),i=t.width,n=t.height;e.clearRect(0,0,i,n);const s=this.game.world?.mapCanvas;if(s){e.drawImage(s,0,0,i,n),e.fillStyle="rgba(3,9,12,.42)",e.fillRect(0,0,i,n),e.strokeStyle="rgba(120,180,200,.16)",e.lineWidth=1;for(let l=1;l<8;l++)e.beginPath(),e.moveTo(i*l/8,0),e.lineTo(i*l/8,n),e.stroke(),e.beginPath(),e.moveTo(0,n*l/8),e.lineTo(i,n*l/8),e.stroke();for(const l of this.game.capturePoints){const c=this.game.captureState[l.id],[h,u]=ka(l.x,l.z,{size:i,x:0,y:0});e.beginPath(),e.arc(h,u,8,0,7),e.fillStyle=Rs[c.owner],e.fill(),e.strokeStyle="rgba(0,0,0,.5)",e.stroke(),e.font='bold 9px "Courier New"',e.fillStyle="#eaf2f4",e.textAlign="center",e.fillText(l.id,h,u-12)}const o=this.game.world.carrier;if(o){const[l,c]=ka(o.center.x,o.center.z,{size:i,x:0,y:0});e.save(),e.translate(l,c),e.fillStyle="#e9b95a",e.fillRect(-5,-12,10,24),e.strokeStyle="#071014",e.strokeRect(-5,-12,10,24),e.restore()}}else{e.fillStyle="#071014",e.fillRect(0,0,i,n),e.strokeStyle="rgba(120,180,200,.15)";for(let o=1;o<12;o++)e.beginPath(),e.moveTo(i*o/12,0),e.lineTo(i*o/12,n),e.stroke(),e.beginPath(),e.moveTo(0,n*o/12),e.lineTo(i,n*o/12),e.stroke()}e.save(),e.globalCompositeOperation="lighter";const r=e.createLinearGradient(0,0,i,0);r.addColorStop(0,"rgba(80,180,220,0)"),r.addColorStop(1,"rgba(80,180,220,.12)"),e.fillStyle=r,e.fillRect(0,0,i,n),e.restore(),this.menuTime=performance.now()}drawDeployMap(){const t=et("deploy-map");if(!t)return;const e=t.getBoundingClientRect();if(e.width>20&&e.height>20){const h=Math.min(2,window.devicePixelRatio||1),u=Math.round(e.width*h),d=Math.round(e.height*h);(t.width!==u||t.height!==d)&&(t.width=u,t.height=d)}const i=this.game,n=t.getContext("2d"),s=t.width,r=t.height;n.clearRect(0,0,s,r),n.fillStyle="#04090c",n.fillRect(0,0,s,r);const o=to(t),l=i.world?.mapCanvas;l&&(n.imageSmoothingEnabled=!0,n.drawImage(l,o.x,o.y,o.size,o.size),n.fillStyle="rgba(2,8,11,.36)",n.fillRect(o.x,o.y,o.size,o.size)),n.strokeStyle="rgba(120,180,200,.14)",n.lineWidth=1;for(let h=1;h<12;h++)n.beginPath(),n.moveTo(o.x+o.size*h/12,o.y),n.lineTo(o.x+o.size*h/12,o.y+o.size),n.stroke(),n.beginPath(),n.moveTo(o.x,o.y+o.size*h/12),n.lineTo(o.x+o.size,o.y+o.size*h/12),n.stroke();for(const h of i.capturePoints){const u=i.captureState[h.id],[d,f]=ka(h.x,h.z,o),p=h.r/Qt*o.size,x=u.owner===this.team;if(n.beginPath(),n.arc(d,f,Math.max(16,p),0,7),n.fillStyle=Rs[u.owner]+"22",n.fill(),n.strokeStyle=Rs[u.owner],n.lineWidth=x?2.4:1.4,n.stroke(),n.beginPath(),n.arc(d,f,5,0,7),n.fillStyle=Rs[u.owner],n.fill(),n.font='bold 16px "Courier New"',n.fillStyle="#eef5f7",n.textAlign="center",n.fillText(h.id,d,f-Math.max(16,p)-8),n.font='10px "Courier New"',n.fillStyle="rgba(215,232,238,.82)",n.fillText(h.name,d,f+Math.max(16,p)+15),n.font='bold 8px "Courier New"',n.fillStyle=x?"#e9b95a":"rgba(160,180,190,.7)",n.fillText(x?"DEPLOYABLE":u.owner.toUpperCase(),d,f+Math.max(16,p)+27),this.selectedSpawn===h.id){const g=performance.now()/400;n.beginPath(),n.arc(d,f,Math.max(16,p)+7+Math.sin(g)*3,0,7),n.strokeStyle="#e9b95a",n.lineWidth=2,n.setLineDash([7,7]),n.stroke(),n.setLineDash([]),n.beginPath(),n.moveTo(d,f-Math.max(16,p)-24),n.lineTo(d-5,f-Math.max(16,p)-33),n.lineTo(d+5,f-Math.max(16,p)-33),n.closePath(),n.fillStyle="#e9b95a",n.fill()}}const c=i.world?.carrier;if(c){const[h,u]=ka(c.center.x,c.center.z,o);n.save(),n.translate(h,u),n.fillStyle="#e9b95a",n.fillRect(-8,-26,16,52),n.strokeStyle="#071014",n.lineWidth=2,n.strokeRect(-8,-26,16,52),n.fillStyle="#071014",n.fillRect(-2,-22,4,24),n.restore()}n.font='9px "Courier New"',n.fillStyle="rgba(150,180,190,.55)",n.textAlign="left",n.fillText("RAVEN ARCHIPELAGO // TACTICAL OVERVIEW",o.x+10,o.y+18),n.textAlign="right",n.fillText("CLICK A FRIENDLY FLAG TO SELECT",o.x+o.size-10,o.y+o.size-10)}drawLoadMap(){const t=et("load-map");if(!t)return;const e=t.getContext("2d"),i=t.width,n=t.height;e.fillStyle="#05090c",e.fillRect(0,0,i,n),e.strokeStyle="rgba(90,150,170,.22)",e.lineWidth=1;for(let s=1;s<8;s++)e.beginPath(),e.moveTo(i*s/8,0),e.lineTo(i*s/8,n),e.stroke(),e.beginPath(),e.moveTo(0,n*s/8),e.lineTo(i,n*s/8),e.stroke();e.fillStyle="rgba(75,159,232,.24)";for(let s=0;s<14;s++){const r=Math.random()*i,o=Math.random()*n,l=1+Math.random()*3;e.beginPath(),e.arc(r,o,l,0,7),e.fill()}e.strokeStyle="rgba(75,159,232,.5)",e.beginPath(),e.arc(i/2,n/2,i*.34,0,7),e.stroke(),e.font='9px "Courier New"',e.fillStyle="rgba(160,200,215,.65)",e.textAlign="center",e.fillText("SCANNING THEATRE",i/2,n-18)}setLoading(t,e){const i=et("load-bar"),n=et("load-pct"),s=et("load-status");i&&(i.style.width=Math.round(t*100)+"%"),n&&(n.textContent=Math.round(t*100)+"%"),s&&e&&(s.textContent=e),this.game.world&&t>.6&&this.drawLoadMap()}_setTips(){const t=et("load-tip");t&&(t.textContent=ph[this.tipIdx++%ph.length])}_applyDeviceLabels(){const t=this.game,e=t.device,i=e.mobile?e.isAndroid?"ANDROID":e.isIOS?"APPLE":"MOBILE":"DESKTOP";et("btn-device").textContent="DEVICE: "+i,et("device-foot").textContent=`${e.platform} · ${e.cores} CORES · ${(e.gpu||"").slice(0,40)}`,et("settings-device").textContent=e.platform,et("controls-device").textContent=(e.touch?"TOUCH + ":"")+"KEYBOARD/MOUSE",et("dev-platform").textContent=e.platform,et("dev-class").textContent=e.mobile?e.coarse?"TOUCH MOBILE":"MOBILE BROWSER":"DESKTOP CLASS",et("dev-gpu").textContent=e.gpu||"—",et("dev-input").textContent=e.touch?"TOUCH / GESTURE":"MOUSE + KEYBOARD",et("dev-preset").textContent=(t.settings.quality||e.preset).toUpperCase()}updateRotateWarn(){const t=et("rotate-warn");if(!t)return;const e=this.game.device.mobile&&window.innerHeight>window.innerWidth&&this.game.inMatch;t.classList.toggle("hidden",!e)}_setTimeWeather(){const t=this.game.world;if(!t)return;const e=Math.floor(t.timeOfDay),i=Math.floor(t.timeOfDay%1*60);et("menu-time").textContent=String(e).padStart(2,"0")+":"+String(i).padStart(2,"0"),et("menu-weather").textContent=(t.weather||"clear").toUpperCase(),et("settings-device").textContent=this.game.device.platform}_bind(){this.qsa("[data-menu]").forEach(e=>e.addEventListener("click",()=>{const i=e.dataset.menu;this.game.audioInit(),i==="play"?this.openDeploy("play"):i==="instant"?this.game.startQuick("instant"):i==="sandbox"?this.game.startQuick("sandbox"):i==="testing"?this.game.startQuick("testing"):i==="settings"?(this.returnTo="menu",this.showScreen("settings"),this.syncSettings()):i==="controls"?this.showScreen("controlsScreen"):i==="about"&&this.showScreen("about")})),et("btn-device").addEventListener("click",()=>{this.returnTo="menu",this.showScreen("settings"),this.syncSettings()}),et("btn-sound").addEventListener("click",()=>this.toggleSound()),this.qsa("[data-back]").forEach(e=>e.addEventListener("click",()=>{this.game.audio.click(),this.returnTo==="pause"?(this.returnTo="menu",this.showScreen(null),this.showPause(!0)):this.showMenu()})),this.qsa(".team-btn").forEach(e=>e.addEventListener("click",()=>{this.team=e.dataset.team,this.game.playerTeamPref=this.team,this.game.capturePoints.some(i=>i.id===this.selectedSpawn&&this.game.captureState[i.id].owner===this.team)||(this.selectedSpawn=this._firstOwned(this.team)),this.game.selectedSpawnId=this.selectedSpawn,this.game.audio.click(),this.syncDeploy()})),et("bots-range").addEventListener("input",e=>{this.game.settings.botCount=+e.target.value,et("bots-val").textContent=e.target.value,this.game.saveSettings()}),this.qsa("#difficulty button").forEach(e=>e.addEventListener("click",()=>{this.game.settings.difficulty=e.dataset.diff,this.qsa("#difficulty button").forEach(i=>i.classList.toggle("active",i===e)),this.game.saveSettings(),this.game.audio.click()})),this.qsa("#tickets button").forEach(e=>e.addEventListener("click",()=>{this.game.settings.tickets=+e.dataset.tick,this.qsa("#tickets button").forEach(i=>i.classList.toggle("active",i===e)),this.game.saveSettings(),this.game.audio.click()})),et("deploy-go").addEventListener("click",()=>this._deployNow()),et("deploy-map").addEventListener("mousemove",e=>{const i=e.currentTarget,n=i.getBoundingClientRect(),s=(e.clientX-n.left)/n.width*i.width,r=(e.clientY-n.top)/n.height*i.height,o=mh(s,r,to(i));et("deploy-coords").textContent=`GRID ${Math.round((o.x+Qt/2)/10)} / ${Math.round((o.z+Qt/2)/10)}`}),et("deploy-map").addEventListener("click",e=>{const i=e.currentTarget,n=i.getBoundingClientRect(),s=(e.clientX-n.left)/n.width*i.width,r=(e.clientY-n.top)/n.height*i.height,o=mh(s,r,to(i));let l=null,c=1e9;for(const h of this.game.capturePoints){const u=Math.hypot(h.x-o.x,h.z-o.z);u<c&&(c=u,l=h)}l&&c<120&&this.game.captureState[l.id].owner===this.team&&(this.selectedSpawn=l.id,this.game.selectedSpawnId=l.id,this.renderSpawnList(),this.drawDeployMap(),this.game.audio.click())});const t=(e,i,n)=>{this.qsa(`#${e} button`).forEach(s=>s.addEventListener("click",()=>{this.qsa(`#${e} button`).forEach(r=>r.classList.toggle("active",r===s)),n(s.dataset[i]),this.game.saveSettings(),this.game.audio.click()}))};t("quality","q",e=>this.game.applyQuality(e)),t("shadows","sh",e=>{this.game.settings.shadows=e,this.game.applyRendererSettings()}),t("fpslimit","fps",e=>{this.game.settings.fpsLimit=+e}),t("weather","w",e=>{this.game.settings.weather=e,this.game.world.setWeather(e),this._setTimeWeather()}),t("cameraPref","cam",e=>{this.game.camPref=e,this.game.settings.camera=e,this.game.refreshPlayerVisibility()}),t("layout","lay",e=>{this.game.settings.layout=e,this.game.updateInputMode()}),et("adaptive").addEventListener("change",e=>{this.game.settings.adaptive=e.target.checked,this.game.applyRendererSettings()}),et("scale").addEventListener("input",e=>{this.game.settings.resolutionScale=+e.target.value/100,et("scale-val").textContent=e.target.value+"%",this.game.applyRendererSettings()}),et("draw").addEventListener("input",e=>{this.game.settings.drawScale=+e.target.value/100,et("draw-val").textContent=e.target.value+"%",this.game.applyRendererSettings()}),et("perfToggle").addEventListener("change",e=>{this.game.settings.perf=e.target.checked,et("perf").classList.toggle("hidden",!e.target.checked)}),et("replayToggle").addEventListener("change",e=>{this.game.settings.replayCamera=e.target.checked}),et("markersToggle").addEventListener("change",e=>{this.game.settings.markers=e.target.checked,this.game.showMarkers=e.target.checked}),et("volume").addEventListener("input",e=>{this.game.settings.volume=+e.target.value/100,et("vol-val").textContent=e.target.value+"%",this.game.audio.setVolumes(this.game.settings.volume,this.game.settings.music)}),et("music").addEventListener("input",e=>{this.game.settings.music=+e.target.value/100,et("mus-val").textContent=e.target.value+"%",this.game.audio.setVolumes(this.game.settings.volume,this.game.settings.music)}),et("radioToggle").addEventListener("change",e=>{this.game.settings.radio=e.target.checked,this.game.audio.radioOn=e.target.checked}),et("sensitivity").addEventListener("input",e=>{this.game.settings.sensitivity=+e.target.value/100,et("sens-val").textContent=this.game.settings.sensitivity.toFixed(1)+"x"}),et("stickSize").addEventListener("input",e=>{this.game.settings.stickScale=+e.target.value/100,et("stick-val").textContent=e.target.value+"%",this.game.applyInputLayout()}),et("invertY").addEventListener("change",e=>{this.game.settings.invertY=e.target.checked}),et("reset-settings").addEventListener("click",()=>{this.game.resetSettings(),this.syncSettings()}),et("map-close").addEventListener("click",()=>this.game.closeMap()),et("map-zoom-in").addEventListener("click",()=>{this.game.hud.tacZoom=ot(this.game.hud.tacZoom+.2,.7,2.2)}),et("map-zoom-out").addEventListener("click",()=>{this.game.hud.tacZoom=ot(this.game.hud.tacZoom-.2,.7,2.2)}),et("tac-objectives").addEventListener("click",e=>{const i=e.target.closest("[data-tacdeploy]");if(i){e.stopPropagation(),this.game.requestDeploy(i.dataset.tacdeploy);return}const n=e.target.closest("[data-tacspawn]");if(!n)return;const s=n.dataset.tacspawn;this.game.captureState[s].owner===this.game.player.team&&this.game.setSelectedSpawn(s)}),et("pause-resume").addEventListener("click",()=>this.game.resume()),et("pause-settings").addEventListener("click",()=>{this.returnTo="pause",this.showPause(!1),this.showScreen("settings"),this.syncSettings()}),et("pause-map").addEventListener("click",()=>{this.showPause(!1),this.game.openMap()}),et("pause-camera").addEventListener("click",()=>{this.game.playerCtrl?.toggleCamera(),this.showPause(!1),this.game.resume()}),et("pause-restart").addEventListener("click",()=>{this.showPause(!1),this.game.restartMatch()}),et("pause-quit").addEventListener("click",()=>{this.showPause(!1),this.game.quitToMenu()}),et("res-menu").addEventListener("click",()=>this.game.quitToMenu()),et("res-again").addEventListener("click",()=>this.game.restartMatch()),et("sp-close").addEventListener("click",()=>et("spawnPanel").classList.add("hidden")),et("spawnPanelBtn").addEventListener("click",()=>et("spawnPanel").classList.toggle("hidden")),this.syncSettings()}_buildSpawnPanel(){const t=et("sp-grid");if(!t)return;const e=[["tank","MBT"],["apc","APC"],["truck","TRANSPORT"],["buggy","RECON"],["heli","HELICOPTER"],["jet","FIGHTER"],["boat","PATROL BOAT"]];for(const[n,s]of e){const r=document.createElement("button");r.textContent="+ "+s,r.addEventListener("click",()=>this.game.spawnSandboxVehicle(n)),t.appendChild(r)}for(const[n,s]of[["blue","BLUE SQUAD"],["red","RED SQUAD"]]){const r=document.createElement("button");r.textContent="+ "+s,r.addEventListener("click",()=>this.game.spawnSandboxSquad(n)),t.appendChild(r)}const i=document.createElement("button");i.textContent="+ AMMO / HEALTH",i.addEventListener("click",()=>this.game.sandboxResupply()),t.appendChild(i)}toggleSound(){const t=this.game;t.soundOn=!t.soundOn,t.settings.sound=t.soundOn,t.saveSettings(),et("btn-sound").textContent=t.soundOn?"AUDIO ON":"AUDIO OFF",t.soundOn&&t.audioInit(),t.audio.setVolumes(t.soundOn?t.settings.volume:0,t.soundOn?t.settings.music:0)}syncSettings(){const t=this.game.settings,e=(i,n,s)=>this.qsa(`#${i} button`).forEach(r=>r.classList.toggle("active",r.dataset[n]===String(s)));e("quality","q",t.quality),e("shadows","sh",t.shadows),e("fpslimit","fps",t.fpsLimit),e("weather","w",t.weather),e("cameraPref","cam",t.camera),e("layout","lay",t.layout),et("adaptive").checked=!!t.adaptive,et("scale").value=Math.round(t.resolutionScale*100),et("scale-val").textContent=Math.round(t.resolutionScale*100)+"%",et("draw").value=Math.round(t.drawScale*100),et("draw-val").textContent=Math.round(t.drawScale*100)+"%",et("perfToggle").checked=!!t.perf,et("replayToggle").checked=!!t.replayCamera,et("markersToggle").checked=!!t.markers,et("volume").value=Math.round(t.volume*100),et("vol-val").textContent=Math.round(t.volume*100)+"%",et("music").value=Math.round(t.music*100),et("mus-val").textContent=Math.round(t.music*100)+"%",et("radioToggle").checked=!!t.radio,et("sensitivity").value=Math.round(t.sensitivity*100),et("sens-val").textContent=t.sensitivity.toFixed(1)+"x",et("stickSize").value=Math.round(t.stickScale*100),et("stick-val").textContent=Math.round(t.stickScale*100)+"%",et("invertY").checked=!!t.invertY,et("perf").classList.toggle("hidden",!t.perf),this._applyDeviceLabels(),this._setTimeWeather()}showPause(t){const e=et("pause");if(e&&(e.classList.toggle("hidden",!t),t)){const i=this.game,n=i.capturePoints.filter(r=>i.captureState[r.id].owner==="blue").length,s=i.capturePoints.filter(r=>i.captureState[r.id].owner==="red").length;et("pause-stats").textContent=`BLUE ${n} — ${s} RED · ${Fs(i.matchTime)} · ${Math.ceil(i.match?.blueTickets||0)} / ${Math.ceil(i.match?.redTickets||0)} TICKETS`}}showResults(t){const e=this.game;this.showPause(!1),this.showScreen("results");const i=t===e.playerCtrl.team,n=t==="draw";et("results").classList.toggle("defeat",!i&&!n),et("res-title").textContent=n?"STALEMATE":i?"VICTORY":"DEFEAT",et("res-sub").textContent=n?"OPERATION ENDS IN A DRAW — NO SIDE CONTROLS THE ARCHIPELAGO":i?`${e.playerCtrl.team.toUpperCase()} FEDERATION HOLDS THE ARCHIPELAGO`:"THE ISLAND CHAIN HAS FALLEN";const s=e.match;et("res-time").textContent=Fs(e.matchTime),et("res-tickets").textContent=`${Math.ceil(s.blueTickets)} — ${Math.ceil(s.redTickets)}`,et("res-flags").textContent=`${e.blueFlags} — ${e.redFlags}`,et("res-bots").textContent=e.soldiers.filter(o=>!o.isPlayer&&!o.dead).length;const r=e.playerCtrl;et("res-kills").textContent=r.kills,et("res-deaths").textContent=r.deaths,et("res-caps").textContent=r.captures,et("res-vehicle").textContent=Fs(r.vehicleTime),et("res-report").textContent=n?"Both fleets exhausted their reserves. The archipelago remains contested; a new operation will decide its fate.":i?`Blue forces broke the Red Coalition's hold on the island chain. ${e.blueFlags} of ${e.capturePoints.length} flags were held at the close of the operation.`:`Red Coastal Defence outlasted the naval expeditionary force. Blue held ${e.blueFlags} flags when tickets ran dry.`,et("hud").classList.add("hidden"),et("touch-controls").classList.add("hidden"),et("spawnPanelBtn").classList.add("hidden"),et("spawnPanel").classList.add("hidden"),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),e.exitPointerLock()}}const Zo=a=>document.getElementById(a);function Z1(a){const t=a.canvas;window.addEventListener("keydown",e=>{if(e.repeat){a.keys[e.code]=!0;return}if(a.keys[e.code]=!0,["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),a.audioInit(),!a.inMatch)return;if(e.code==="Escape"){a.mapOpen?a.closeMap():a.resultsShown||a.togglePause();return}if(a.resultsShown||a.match?.over)return;if(e.code==="Tab"||e.code==="KeyM"){e.preventDefault(),(!a.paused||a.mapOpen)&&a.toggleMap();return}if(a.paused)return;const i=a.playerCtrl;switch(e.code){case"KeyV":i?.toggleCamera();break;case"KeyR":i?.startReload();break;case"KeyG":i?.throwGrenade();break;case"KeyE":i?.toggleVehicle();break;case"KeyC":i?.toggleCrouch();break;case"KeyX":case"KeyQ":i?.inVehicle?i.dropFlares():i?.fireIgla();break;case"KeyF":i?.inVehicle||i?.startReload();break;case"KeyL":i?.inVehicle&&i.inVehicle.type==="jet"&&(a.input.gearToggle=!0);break;case"KeyH":i?.inVehicle&&i.inVehicle.type==="heli"&&(i.hoverAssist=!i.hoverAssist,a.hud.notify("HOVER ASSIST "+(i.hoverAssist?"ON":"OFF")));break;case"KeyP":a.settings.perf=!a.settings.perf,Zo("perf")?.classList.toggle("hidden",!a.settings.perf),a.saveSettings();break;case"KeyI":i?.toggleCamera();break}}),window.addEventListener("keyup",e=>{a.keys[e.code]=!1}),window.addEventListener("blur",()=>{a.keys={},a.mouseDown=!1}),t.addEventListener("mousedown",e=>{if(a.audioInit(),!(!a.inMatch||a.paused||a.resultsShown)){if(e.button===0&&(a.mouseDown=!0,!a.touchEnabled&&document.pointerLockElement!==t)){a.requestPointerLock();return}e.button===2&&a.playerCtrl&&(a.playerCtrl.aimHeld=!0)}}),window.addEventListener("mouseup",e=>{e.button===0&&(a.mouseDown=!1),e.button===2&&a.playerCtrl&&(a.playerCtrl.aimHeld=!1)}),t.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("mousemove",e=>{document.pointerLockElement===t&&a.inMatch&&!a.paused&&a.playerCtrl&&a.playerCtrl.look(e.movementX||0,e.movementY||0)}),document.addEventListener("wheel",e=>{!a.inMatch||a.paused||!a.playerCtrl?.s?.inVehicle||(a.camera.fov=Math.max(35,Math.min(85,a.camera.fov+Math.sign(e.deltaY)*3)),a.camera.updateProjectionMatrix())},{passive:!0}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===t){a.pointerLocked=!0;return}a.pointerLocked=!1,a.inMatch&&!a.paused&&!a.resultsShown&&!a.mapOpen&&!a.touchEnabled&&!a.playerCtrl?.dead&&!a.spectating&&a.openPause()}),document.addEventListener("pointerdown",()=>a.audioInit(),{once:!0}),J1(a)}function J1(a){const t=Zo("stick-zone"),e=t?.querySelector(".stick-knob"),i=Zo("look-zone");let n=null,s=null,r=60,o=null,l=0,c=0;if(t){t.addEventListener("pointerdown",d=>{if(n!==null)return;n=d.pointerId;const f=t.getBoundingClientRect();r=Math.max(1,f.width*.36),s={x:f.left+f.width/2,y:f.top+f.height/2};try{t.setPointerCapture(d.pointerId)}catch{}h(d)});const h=d=>{if(d.pointerId!==n||!s)return;let f=(d.clientX-s.x)/r,p=(d.clientY-s.y)/r;const x=Math.hypot(f,p);x>1&&(f/=x,p/=x),a.playerCtrl.touchMove.x=f,a.playerCtrl.touchMove.y=p,e&&(e.style.transform=`translate(calc(-50% + ${f*r*.7}px), calc(-50% + ${p*r*.7}px))`)};t.addEventListener("pointermove",h);const u=d=>{d.pointerId===n&&(n=null,a.playerCtrl.touchMove.x=0,a.playerCtrl.touchMove.y=0,e&&(e.style.transform="translate(-50%,-50%)"))};t.addEventListener("pointerup",u),t.addEventListener("pointercancel",u)}if(i){i.addEventListener("pointerdown",u=>{if(o===null){o=u.pointerId,l=u.clientX,c=u.clientY;try{i.setPointerCapture(u.pointerId)}catch{}}}),i.addEventListener("pointermove",u=>{if(u.pointerId!==o)return;const d=u.clientX-l,f=u.clientY-c;l=u.clientX,c=u.clientY,a.playerCtrl.look(d*1.6,f*1.6)});const h=u=>{u.pointerId===o&&(o=null)};i.addEventListener("pointerup",h),i.addEventListener("pointercancel",h)}document.querySelectorAll(".tbtn").forEach(h=>{const u=h.dataset.touch,d=()=>a.playerCtrl,f=x=>{if(x.preventDefault(),x.stopPropagation(),a.audioInit(),!(!a.inMatch||a.paused))switch(h.classList.add("on"),u){case"fire":d().touchFire=!0;break;case"aim":d().aimHeld=!d().aimHeld,h.classList.toggle("on",d().aimHeld);break;case"reload":d().startReload();break;case"jump":d().tryJump();break;case"crouch":d().toggleCrouch();break;case"use":d().toggleVehicle();break;case"grenade":d().throwGrenade();break;case"igla":d().fireIgla();break;case"flare":d().dropFlares();break;case"thrUp":d().touchUp=!0;break;case"thrDown":d().touchDown=!0;break;case"brake":d().touchBrake=!0;break;case"gear":d().inVehicle&&(a.input.gearToggle=!0);break;case"camera":d().toggleCamera();break;case"hover":d().hoverAssist=!d().hoverAssist,a.hud.notify("HOVER ASSIST "+(d().hoverAssist?"ON":"OFF"));break}},p=x=>{switch(h.classList.remove("on"),u){case"fire":d().touchFire=!1;break;case"thrUp":d().touchUp=!1;break;case"thrDown":d().touchDown=!1;break;case"brake":d().touchBrake=!1;break}u==="aim"&&h.classList.toggle("on",d().aimHeld)};h.addEventListener("pointerdown",f),h.addEventListener("pointerup",p),h.addEventListener("pointercancel",p),h.addEventListener("pointerleave",p)})}const $e=a=>document.getElementById(a),gh={quality:"high",adaptive:!1,resolutionScale:1,drawScale:1,shadows:"high",fpsLimit:60,weather:"clear",camera:"third",layout:"auto",perf:!0,replayCamera:!0,markers:!0,volume:.8,music:.35,radio:!0,sensitivity:1,stickScale:1,invertY:!1,botCount:80,difficulty:"regular",tickets:350,sound:!0},Q1=[["tanks","tank"],["apcs","apc"],["trucks","truck"],["buggies","buggy"],["helis","heli"],["jets","jet"],["boats","boat"]];function j1(){const a=document.createElement("canvas");a.width=a.height=48;const t=a.getContext("2d"),e=t.createRadialGradient(24,24,2,24,24,22);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.arc(24,24,22,0,7),t.fill();const i=new Yi(a);return i.colorSpace=qe,i}class tv{constructor(t){this.canvas=t,this.settings=this.loadSettings(),this.soundOn=this.settings.sound!==!1,this.playerTeamPref="blue",this.selectedSpawnId="B",this.camPref=this.settings.camera||"third",this.showMarkers=this.settings.markers!==!1,this.keys={},this.mouseDown=!1,this.pointerLocked=!1,this.input={forward:0,back:0,strafe:0,brake:!1,fire:!1,firePrimary:!1,aim:!1,up:!1,down:!1,pitch:0,roll:0,yaw:0,throttle:0,gearToggle:!1},this.soldiers=[],this.vehicles=[],this.ragdolls=[],this.debris=[],this.captureState={},this.captureTime={},this.zoneCounts={},this.blueFlags=0,this.redFlags=0,this.match=null,this.matchTime=0,this.inMatch=!1,this.resultsShown=!1,this.paused=!0,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.crouch=!1,this.interactVehicle=null,this.botTarget={blue:0,red:0},this.time=0,this.menuAngle=.7,this.dynScale=1,this.fps=60,this.lastRender=0,this.lastTime=0,this.frameCount=0,this.fpsClock=0,this.adaptClock=0,this.respawnT=0,this.lastConfig=null;try{this.renderer=new Bx({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(e){throw $e("fatal").classList.remove("hidden"),$e("fatal-msg").textContent="WebGL2 is required to run this simulation. "+(e?.message||""),e}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=qe,this.renderer.toneMapping=Qo,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=eo,this.scene=new Gd,this.camera=new gi(70,window.innerWidth/window.innerHeight,.08,5200),this.camera.position.set(900,260,1050),this.camera.lookAt(0,20,0),this.scene.add(this.camera),this.device=Kx(this.renderer),this._hadSaved||(this.settings.quality=this.device.preset,this.settings.adaptive=!!this.device.mobile,this.settings.resolutionScale=this.device.mobile?.88:1,this.settings.shadows=this.device.preset==="low"?"off":"high",this.settings.fpsLimit=(this.device.mobile,60),this.settings.botCount=this.device.mobile?50:80),this.quality=this.settings.quality,this.device.mobile||(this.settings.adaptive=!1,this.settings.resolutionScale=Math.max(1,this.settings.resolutionScale||1)),this.fx=new C1(this.scene),this.audio=new P1,this.audio.radioOn=this.settings.radio!==!1,this.markerTex=j1(),this.capturePoints=[],this.playerCtrl=null,this.player=null,this.ai=null,this.aa=null,this.lockTarget=null,this.matchMgr=null,this.hud=null,this.ui=null,this._resize=()=>this.onResize(),window.addEventListener("resize",this._resize)}loadSettings(){let t=null;try{t=JSON.parse(localStorage.getItem("ravenfield.settings")||"null")}catch{}return this._hadSaved=!!t,{...gh,...t||{}}}saveSettings(){try{localStorage.setItem("ravenfield.settings",JSON.stringify(this.settings))}catch{}}resetSettings(){this.settings={...gh},this.device&&(this.settings.quality=this.device.preset,this.settings.adaptive=!!this.device.mobile,this.settings.resolutionScale=this.device.mobile?.88:1,this.settings.shadows=this.device.preset==="low"?"off":"high"),this.camPref=this.settings.camera,this.showMarkers=this.settings.markers,this.applyRendererSettings(!0),this.applyInputLayout(),this.world?.setQuality(this.settings.quality),this.world?.setWeather(this.settings.weather),this.saveSettings(),this.hud?.notify("SETTINGS RESET TO HARDWARE DEFAULT")}applyRendererSettings(t=!1){if(!this.renderer)return;const e=this.settings.quality,i=window.devicePixelRatio||1,n=e==="low"?1.5:e==="medium"?2:2.5,r=(this.settings.adaptive?Math.max(.85,this.dynScale):1)*Math.max(.85,this.settings.resolutionScale||1);this.renderer.setPixelRatio(ot(Math.min(i,n)*r,.85,2.5)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1);const o=this.settings.shadows;this.renderer.shadowMap.enabled=o!=="off",this.renderer.shadowMap.type=o==="high"?eo:Is,this.world?.setQuality(e),this.world?.sun&&(this.world.sun.castShadow=o!=="off"),this.camera.far=ot(4300*(this.settings.drawScale||1),3e3,5600),this.camera.updateProjectionMatrix(),$e("perf")?.classList.toggle("hidden",!this.settings.perf),t&&this.saveSettings()}applyQuality(t){this.settings.quality=t;const e={low:"off",medium:"low",high:"high",ultra:"high"}[t];e&&(this.settings.shadows=e),this.world?.setQuality(t),this.applyRendererSettings(!0),this.ui?._applyDeviceLabels(),this.ui?.syncSettings(),this.inMatch&&this.hud?.notify("GRAPHICS PRESET — "+t.toUpperCase())}applyInputLayout(){const t=this.settings.layout,e=t==="desktop"?!1:t==="touch"?!0:!!this.device?.touch;this.touchEnabled=e,document.body.classList.toggle("touch-device",e),document.body.classList.toggle("no-touch",!e);const i=$e("stick-zone"),n=document.querySelector(".touch-buttons");i&&(i.style.transform=`scale(${this.settings.stickScale||1})`),n&&(n.style.transform=`scale(${this.settings.stickScale||1})`),this.updateTouchVisibility(),this.saveSettings()}updateInputMode(){this.applyInputLayout()}updateTouchVisibility(){const t=this.inMatch&&this.touchEnabled&&!this.resultsShown;if($e("touch-controls")?.classList.toggle("hidden",!t),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),!this.inMatch)return;const e=this.playerCtrl;!e||!e.s||e.dead||e.dead&&this.spectating?document.body.classList.add("mode-spectator"):e.s.inVehicle?document.body.classList.add("mode-vehicle"):document.body.classList.add("mode-infantry")}audioInit(){if(this.audio.ready){this.soundOn&&this.audio.setVolumes(this.settings.volume,this.settings.music);return}if(this.settings.sound===!1){this.soundOn=!1;return}this.audio.init(),this.audio.setVolumes(this.settings.volume,this.settings.music),this.audio.radioOn=this.settings.radio!==!1}async init(){this.updateLoading(.03,"INITIALIZING SYSTEMS"),this.world=new T1(this.scene,this.renderer,this.settings.quality,(t,e)=>this.updateLoading(t,e)),await this.world.ready,this.capturePoints=this.world.capturePoints;for(const t of this.capturePoints)this.captureState[t.id]={owner:t.start,progress:t.start==="neutral"?0:100,captureTeam:null,contested:!1},this.captureTime[t.id]=0;this.blueFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="blue").length,this.redFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="red").length,this.hud=new L1(this),this.matchMgr=new Y1(this),this.playerCtrl=new B1(this),this.ai=new G1(this),this.aa=new q1(this),this.applyRendererSettings(),this.applyInputLayout(),this.world.setWeather(this.settings.weather),this.settings.weather,this.ui=new K1(this),Z1(this),this.updateLoading(1,"SYSTEMS READY"),this.audio.setVolumes(this.soundOn?this.settings.volume:0,this.soundOn?this.settings.music:0),await new Promise(t=>setTimeout(t,260)),$e("loading").classList.add("hidden"),this.inMatch=!1,this.paused=!0,this.ui.showMenu(),this.camera.position.set(930,265,1080),this.camera.lookAt(0,24,0),this.camera.fov=58,this.camera.updateProjectionMatrix(),this.lastTime=performance.now(),this.lastRender=this.lastTime,requestAnimationFrame(t=>this.loop(t))}updateLoading(t,e){const i=$e("load-bar"),n=$e("load-pct"),s=$e("load-status");i&&(i.style.width=Math.round(t*100)+"%"),n&&(n.textContent=Math.round(t*100)+"%"),s&&e&&(s.textContent=e)}onResize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.applyRendererSettings(),this.ui?.updateRotateWarn()}loop(t){requestAnimationFrame(n=>this.loop(n)),this.lastTime||(this.lastTime=t),Math.min(.06,Math.max(0,(t-this.lastTime)/1e3)),this.lastTime=t;const e=this.settings.fpsLimit||60;if(e<120){const n=1e3/e-1.5;if(t-this.lastRender<n)return}const i=Math.min(.06,Math.max(1e-4,(t-this.lastRender)/1e3));this.lastRender=t,this.time+=i,this.inMatch?(!this.paused&&this.match&&!this.match.over?this.updateGame(i):this.idleMatch(i),(this.mapOpen||this.paused)&&this.hud?.update(i)):this.updateMenu(i),this.renderer.render(this.scene,this.camera),this.trackPerf(t,i)}updateMenu(t){this.menuAngle+=t*.035;const e=this.menuAngle;this.camera.position.set(Math.cos(e)*1080,250+Math.sin(e*.7)*26,Math.sin(e)*880+120),this.camera.lookAt(0,22,-40),this.camera.fov=56,this.camera.updateProjectionMatrix(),this.world?.update(t,this.time,null,this.camera),this.fx.update(t)}idleMatch(t){const e=this.playerCtrl?.s?this.playerCtrl.s.pos:this.camera.position;this.world?.update(t,this.time,e,this.camera),this.replay&&(this.replay.t+=t,this.replay.t>5&&(this.replay=null)),this.paused||this.fx.update(t)}updateGame(t){const e=this.playerCtrl;if(!e||!e.s)return;e.handleInput(t),e.s.inVehicle||e.updateMovement(t),this.ai.updateVehicleTargets(t);for(const n of this.vehicles)n.update(t,e.lookYaw,e.lookPitch);this.aa?.update(t),this.constrainUnits(),e.updateCamera(t),e.updateWeapons(t),this.replay&&(this.replay.t+=t,this.replay.t>5&&(this.replay=null)),this.ai.updateSoldiers(t),this.ai.maintain(t),this.matchMgr.update(t),this.updateInteract(),this.cleanup(t);const i=e.s.pos;if(this.world.update(t,this.time,i,this.camera),this.fx.update(t),this.hud.update(t),this.updateTouchVisibility(),e.s.inVehicle&&e.inVehicle?.type==="heli")this.audio.setRotor(!0,.8);else if(e.s.inVehicle){this.audio.setRotor(!1);const n=e.inVehicle;this.audio.setEngine(n.type,this.input.forward-this.input.back,ot(Math.abs(n.speed)/40,0,1))}else this.audio.stopEngine(),this.audio.setRotor(!1)}cleanup(t){for(let e=this.ragdolls.length-1;e>=0;e--){const i=this.ragdolls[e];i.update(t),i.dead&&this.ragdolls.splice(e,1)}if(this.ragdolls.length>40){const e=this.ragdolls.shift();this.scene.remove(e.group)}for(let e=this.debris.length-1;e>=0;e--){const i=this.debris[e];if(i.life-=t,i.life<=0){this.scene.remove(i.obj),i.obj.traverse?.(s=>{s.isMesh&&s.geometry?.dispose?.()}),this.debris.splice(e,1);continue}i.vel.y-=18*t,i.obj.position.addScaledVector(i.vel,t),i.obj.rotation.x+=i.spin.x*t,i.obj.rotation.y+=i.spin.y*t,i.obj.rotation.z+=i.spin.z*t;const n=this.world.groundAt(i.obj.position.x,i.obj.position.z);i.obj.position.y<n+.2&&(i.obj.position.y=n+.2,i.vel.y<-2?(i.vel.y*=-.28,i.vel.x*=.6,i.vel.z*=.6,i.spin.multiplyScalar(.62),i.vel.lengthSq()>9&&this.fx.dust(i.obj.position,.5)):(i.vel.set(0,0,0),i.spin.multiplyScalar(.9)))}for(const e of this.soldiers)e.knocked&&e.updateKnock(t);this.updateBailout(t)}addDebris(t,e,i,n=14){t&&this.debris.push({obj:t,vel:e?e.clone():new A,spin:i?i.clone():new A,life:n})}constrainUnits(){const t=Qt/2-24;for(const e of this.soldiers){if(!e||e.isPlayer)continue;if(!Number.isFinite(e.pos.x)||!Number.isFinite(e.pos.z)||!Number.isFinite(e.pos.y)||Math.abs(e.pos.x)>t||Math.abs(e.pos.z)>t||e.pos.y<-70){const n=this.capturePoints.find(r=>this.captureState[r.id]?.owner===e.team)||this.capturePoints[0],s=this.pickSpawn(n,"infantry")||{x:n.x,z:n.z};e.pos.set(s.x,this.world.groundAt(s.x,s.z),s.z),e.swimming=!1}}for(const e of this.vehicles)!e||e.destroyed||(!Number.isFinite(e.pos.x)||!Number.isFinite(e.pos.z)||!Number.isFinite(e.pos.y))&&(e.pos.copy(e.basePos),e.pos.y=this.world.groundAt(e.basePos.x,e.basePos.z),e.group.position.copy(e.pos))}trackPerf(t,e){if(this.frameCount++,this.fpsClock+=e,this.adaptClock+=e,this.fpsClock>=.5&&(this.fps=Math.round(this.frameCount/this.fpsClock),this.frameCount=0,this.fpsClock=0,this.hud?.setPerf(this.fps,Math.round(1e3/Math.max(1,this.fps)),`${this.settings.quality.toUpperCase()} ${Math.round(this.renderer.getPixelRatio()*100)}%`)),this.adaptClock>2&&this.settings.adaptive&&this.inMatch&&!this.paused){this.adaptClock=0;let i=!1;this.fps<40&&this.dynScale>.85?(this.dynScale=Math.max(.85,this.dynScale-.05),i=!0):this.fps>57&&this.dynScale<1&&(this.dynScale=Math.min(1,this.dynScale+.04),i=!0),i&&this.applyRendererSettings()}}startQuick(t){const e="blue";let n=this.capturePoints.filter(o=>this.captureState[o.id].owner===e)[0]?.id||"B";const s=t==="instant"?this.device.mobile?50:64:t==="sandbox"?12:0,r=t==="instant"?220:999;t==="testing"&&(n="A"),this.deploy({mode:t,team:e,spawnId:n,bots:s,tickets:r,difficulty:this.settings.difficulty})}deploy(t){const e={...t};if(e.mode=e.mode||"play",e.team=e.team||"blue",e.bots=Number.isFinite(e.bots)?e.bots:this.settings.botCount,e.tickets=Number.isFinite(e.tickets)?e.tickets:this.settings.tickets,e.difficulty=e.difficulty||this.settings.difficulty,this.settings.difficulty=e.difficulty,this.audioInit(),this.clearBattlefield(),this.lastConfig=e,this.inMatch=!0,this.resultsShown=!1,this.paused=!1,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.matchTime=0,this.crouch=!1,this.playerTeamPref=e.team,this.selectedSpawnId=e.spawnId,this.matchMgr.reset(e.team,e.mode,{tickets:e.tickets}),this.match.difficulty=e.difficulty,e.mode==="testing"){const n=this.captureState.A;n&&(n.owner=e.team,n.progress=100,this.matchMgr.paintFlag("A",e.team))}const i=e.team==="blue"?"red":"blue";if(e.mode==="play"||e.mode==="instant"){const n=Math.ceil(e.bots/2),s=e.bots-n;this.botTarget={[e.team]:s,[i]:n}}else e.mode==="sandbox"?this.botTarget={[e.team]:e.bots,[i]:0}:this.botTarget={blue:0,red:0};this.spawnInitialBots(),e.mode==="testing"?this.spawnVehiclesForTeam(e.team,{only:"A",all:!0}):e.mode==="sandbox"?this.spawnVehiclesForTeam(e.team,{ai:!1}):(this.spawnVehiclesForTeam("blue"),this.spawnVehiclesForTeam("red")),this.ai?.beginDeployment?.(),this.spawnPlayer(e.team,e.spawnId,e.mode),this.ui.showScreen(null),this.ui.showPause(!1),$e("hud").classList.remove("hidden"),$e("spawnPanelBtn").classList.toggle("hidden",e.mode!=="sandbox"&&e.mode!=="testing"),$e("spawnPanel").classList.add("hidden"),this.updateTouchVisibility(),this.updateInputMode(),this.hud.tacZoom=1,this.hud.radio(`<b class="${e.team}">${e.mode==="sandbox"?"SANDBOX":e.mode==="testing"?"TEST RANGE":"OPERATION LIVE"}</b> — ${e.bots} AI UNITS DEPLOYED`),this.hud.notify(e.mode==="testing"?"VEHICLE TEST RANGE — ARMORY AVAILABLE":e.mode==="sandbox"?"SANDBOX — ARMORY AVAILABLE":"DEPLOYED — CAPTURE THE FLAGS",3),this.audio.radio(!0),setTimeout(()=>this.requestPointerLock(),60)}clearBattlefield(){for(const t of this.soldiers)t.dispose();this.soldiers.length=0;for(const t of this.vehicles)t.dispose();this.vehicles.length=0;for(const t of this.ragdolls)this.scene.remove(t.group);this.ragdolls.length=0;for(const t of this.debris)this.scene.remove(t.obj);this.debris.length=0,this.playerCtrl?.dispose(),this.player=null,this.interactVehicle=null,this.lockTarget=null,this.aa?.clear(),this.replay=null,this.spectating=!1,this.crouch=!1,this.mouseDown=!1,this.keys={},this.audio.stopEngine(),this.audio.setRotor(!1)}spawnPlayer(t,e,i){let n=this.capturePoints.find(r=>r.id===e&&this.captureState[r.id].owner===t);n||(n=this.capturePoints.find(r=>r.id===e)),n||(n=this.capturePoints.find(r=>this.captureState[r.id].owner===t)),n||(n=this.capturePoints.find(r=>r.id===(t==="blue"?"B":"A")));const s=this.pickSpawn(n,"infantry")||{x:n.x,z:n.z};this.playerCtrl.spawn(t,s.x+Z(-2,2),s.z+Z(-2,2),"rifleman"),this.player=this.playerCtrl.s,this.player.squadSize=4,this.player.hidden=!0,this.player.group.visible=!1,this.selectedSpawnId=n.id,this.lastSpawnBase=n.id}spawnInitialBots(){for(const t of["blue","red"]){const e=this.botTarget[t]||0,i=this.capturePoints.filter(o=>this.captureState[o.id].owner===t),n=i.length?i:[this.capturePoints.find(o=>o.id===(t==="blue"?"B":"A"))].filter(Boolean);let s=0,r=0;for(;s<e;){const o=fi(n),l=this.pickSpawn(o,"infantry");if(!l)break;const c=Math.min(4,e-s);for(let h=0;h<c;h++,s++)this.spawnBot(t,l.x+Z(-3.2,3.2),l.z+Z(-3.2,3.2),null,r);r++}}}pickSpawn(t,e="infantry"){const i=this.world.spawns?.[t.id]?.[e]||[];return i.length?fi(i):{x:t.x+Z(-8,8),z:t.z+Z(-8,8)}}spawnBot(t,e,i,n,s=null){if(this.world.groundAt(e,i)<.35){const l=this.capturePoints.find(h=>this.captureState[h.id].owner===t)||this.capturePoints.find(h=>h.id===(t==="blue"?"B":"A")),c=this.pickSpawn(l,"infantry");e=c.x,i=c.z}const r=n||fi(["rifleman","rifleman","rifleman","medic","support","scout","engineer"]),o=this.spawnSoldier(t,r,e,i,{yaw:Z(0,6.283)});return o.aiSquad=s??Gx(0,7),o.squad=o.aiSquad,o}spawnSoldier(t,e,i,n,s={}){const r=new N1(this,t,e,i,n,s);return this.soldiers.push(r),r}spawnVehiclesForTeam(t,e={}){const i=e.only?this.capturePoints.filter(s=>s.id===e.only):this.capturePoints.filter(s=>this.captureState[s.id].owner===t),n=e.ai!==!1;for(const s of i){const r=this.world.spawns?.[s.id];if(r)for(const[o,l]of Q1){const c=r[o]||[];for(const h of c){const u=l==="boat"&&s.type==="beach",d=new Oa(this,l,t,{x:h.x,z:h.z,yaw:h.yaw||0,ai:n,landing:u,variant:h.variant});d.addMarker(this.markerTex),d.basePos.set(h.x,this.world.groundAt(h.x,h.z),h.z),this.vehicles.push(d)}}}if(e.all){const s=this.capturePoints.find(r=>r.id==="A");if(!this.vehicles.some(r=>r.team===t&&r.type==="boat")){const r=new Oa(this,"boat",t,{x:352,z:622,yaw:-2.2,ai:!1});r.addMarker(this.markerTex),this.vehicles.push(r)}if(s&&!this.vehicles.some(r=>r.type==="tank"&&r.team===t)){const r=new Oa(this,"tank",t,{x:s.x-70,z:s.z+45,yaw:0,ai:!1});r.addMarker(this.markerTex),this.vehicles.push(r)}}}requestPointerLock(){if(!this.touchEnabled)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}exitPointerLock(){if(document.pointerLockElement)try{document.exitPointerLock()}catch{}this.pointerLocked=!1}togglePause(){if(!(!this.inMatch||this.resultsShown)){if(this.mapOpen){this.closeMap();return}this.paused?this.resume():this.openPause()}}openPause(){!this.inMatch||this.resultsShown||(this.paused=!0,this.ui?.showPause(!0),this.exitPointerLock())}resume(){!this.inMatch||this.resultsShown||(this.paused=!1,this.ui?.showPause(!1),this.ui?.showScreen(null),this.requestPointerLock(),this.updateTouchVisibility())}openMap(){!this.inMatch||this.resultsShown||(this.mapOpen=!0,this.paused=!0,this.ui?.showPause(!1),this.ui?.showScreen("mapScreen"),this.hud.tacZoom=1,this.exitPointerLock())}closeMap(){this.mapOpen&&(this.mapOpen=!1,this.ui?.showScreen(null),this.inMatch&&!this.resultsShown&&(this.paused=!1,this.requestPointerLock()),this.updateTouchVisibility())}toggleMap(){this.mapOpen?this.closeMap():this.openMap()}setSelectedSpawn(t){this.selectedSpawnId=t,this.hud.notify("NEXT DEPLOY — "+t)}requestDeploy(t){const e=this.playerCtrl;if(!e?.s)return;const i=this.capturePoints.find(n=>n.id===t);if(i){if(this.captureState[t].owner!==e.team){this.hud.notify(`${i.name} IS NOT UNDER ${e.team.toUpperCase()} CONTROL`,2);return}if(this.selectedSpawnId=t,e.dead){this.respawnPlayer(),this.closeMap();return}if(this.lastConfig?.mode==="sandbox"||this.lastConfig?.mode==="testing"){this.respawnPlayer(),this.closeMap();return}this.hud.notify("INSERTION POINT SET — "+i.name,1.8)}}respawnPlayer(){const t=this.playerCtrl;if(!t||!t.s)return;const e=t.team;let i=this.capturePoints.filter(r=>this.captureState[r.id].owner===e);i.length||(i=[this.capturePoints.find(r=>r.id===(e==="blue"?"B":"A"))]);let n=this.capturePoints.find(r=>r.id===this.selectedSpawnId&&this.captureState[r.id].owner===e);n||(n=fi(i.filter(Boolean))),n||(n=this.capturePoints[0]);const s=this.pickSpawn(n,"infantry")||{x:n.x,z:n.z};t.respawn(s.x+Z(-3,3),s.z+Z(-3,3)),this.crouch=!1,this.player=t.s,this.updateTouchVisibility(),this.updateInputMode(),this.requestPointerLock()}refreshPlayerVisibility(){const t=this.playerCtrl;!t||!t.s||t.s.inVehicle||(t.s.hidden=!0,t.s.group.visible=!1)}onPlayerHit(t,e){this.playerCtrl?.onDamaged(t,e);const i=this.playerCtrl?.s,n=i?ot(t/Math.max(20,i.health+t),.12,.7):.2;this.damageFlash(n),this.playerCtrl?.s&&this.playerCtrl.s.health>0&&this.playerCtrl.s.health<30&&this.audio.alarm()}damageFlash(t){const e=$e("damage-vignette");e&&(e.style.opacity=String(ot(t,.12,.8)),clearTimeout(this._flashTo),this._flashTo=setTimeout(()=>{e.style.opacity="0"},190))}shakeAt(t,e){const i=this.playerCtrl?.s?.pos;if(!i||!t){this.fx.shake=Math.min(1,(this.fx.shake||0)+e);return}const n=Math.hypot(t.x-i.x,t.z-i.z);n<140&&(this.fx.shake=Math.min(1,(this.fx.shake||0)+e*(1-n/140)))}explode(t,e=8,i=100,n="none",s=null,r=!1){this.fx.explosion(t,e/7,t.y<.4),this.audio.explosion(Math.hypot(t.x-this.camera.position.x,t.z-this.camera.position.z)),this.shakeAt(t,ot(e/16,.15,.9));for(const o of this.soldiers){if(o.dead||n!=="none"&&o.team===n&&o!==s)continue;const l=o.inVehicle?o.inVehicle.pos.x:o.pos.x,c=o.inVehicle?o.inVehicle.pos.z:o.pos.z,h=he(t.x,t.z,l,c);if(h<e){const u=ot(1-Math.abs(o.pos.y+1-t.y)/(e*2),.25,1);o.takeDamage(i*(1-h/e)*u,s)}}for(const o of this.vehicles){if(o.destroyed||o===s||n!=="none"&&o.team===n)continue;const l=o.pos.distanceTo(t);l<e*1.3&&o.takeDamage(i*(1-l/(e*1.3))*.9,s,t)}for(const o of this.world.buildings)o.destroyed||he(t.x,t.z,o.x,o.z)<e+(o.radius||8)*.4&&this.world.damageBuilding(o,i*.55)&&this.fx.dust(new A(o.x,this.world.groundAt(o.x,o.z)+4,o.z),2)}hitscan(t,e,i={}){const n=i.range||600,s=i.dmg||20,r=i.team||"none",o=i.source||null,l=t.x,c=t.y,h=t.z,u=e.x,d=e.y,f=e.z;let p=n,x=null,g=null,m=null,y=null,M=!1;const _=3.5;for(let P=2;P<n;P+=_){const R=l+u*P,L=c+d*P,F=h+f*P,D=this.world.groundAt(R,F);if(L<=D+.05){p=P,x="ground";break}if(L<=.2&&D<=.05){p=P,x="water",M=!0;break}}for(const P of this.soldiers){if(P.dead||P===o||r!=="none"&&P.team===r)continue;const R=P.aimPos,L=R.x-l,F=R.y-c,D=R.z-h,I=L*u+F*d+D*f;if(I<=0||I>=p)continue;const k=l+u*I,X=c+d*I,z=h+f*I;(R.x-k)**2+(R.y-X)**2+(R.z-z)**2<.55&&(p=I,x="soldier",g=P,m=null,y=null)}for(const P of this.vehicles){if(P.destroyed||P===o||r!=="none"&&P.team===r)continue;const R=P.type==="tank"?3.2:P.type==="jet"?3.8:P.type==="heli"?3:P.type==="boat"?4.2:2.5,L=P.pos.x,F=P.pos.y+1.4,D=P.pos.z,I=L-l,k=F-c,X=D-h,z=I*u+k*d+X*f;if(z<=0||z>=p)continue;const st=l+u*z,W=c+d*z,j=h+f*z;(L-st)**2+(F-W)**2+(D-j)**2<R*R&&(p=z,x="vehicle",m=P,g=null,y=null)}for(const P of this.world.buildings){if(P.destroyed)continue;const R=this.world.groundAt(P.x,P.z),L=P.x,F=R+4,D=P.z,I=Math.max(4,P.radius||8)*.75,k=L-l,X=F-c,z=D-h,st=k*u+X*d+z*f;if(st<=0||st>=p)continue;const W=l+u*st,j=c+d*st,nt=h+f*st;(L-W)**2+(F-j)**2+(D-nt)**2<I*I&&(p=st,x="building",y=P,g=null,m=null)}const w=new A(l+u*p,c+d*p,h+f*p),E=new A(l+u*1.1,c+d*1.1,h+f*1.1),v=i.color||16764040;i.tracer!==!1&&this.fx.tracer(E,w,v);let S=!1;if(x==="soldier"&&g){const P=ot(1-p/(n*1.6),.65,1),R=g.dead;g.takeDamage(s*P,o),S=!R&&g.dead,this.fx.blood(w,g.team),i.fromPlayer&&(this.hud.hit(S),this.audio.hit(S))}else if(x==="vehicle"&&m){const P=m.destroyed;m.takeDamage(s*ot(1-p/(n*2),.5,1),o,w),S=!P&&m.destroyed,this.fx.sparks(w,6,16765578),i.fromPlayer&&(this.hud.hit(S),this.audio.hit(S))}else x==="building"&&y?(this.world.damageBuilding(y,s*.7),this.fx.impact(w,new A(0,1,0),"metal")):x==="water"||M?this.fx.dust(w,.7,13624547):x==="ground"&&this.fx.impact(w,new A(0,1,0),"ground");return i.splash&&x&&x!=="water"&&this.explode(w.clone(),i.splash,s*.4,r,o),{hit:!!x,point:w,type:x,soldier:g,vehicle:m,building:y,killed:S}}spawnRagdoll(t,e,i,n){const s=new U1(this,t.x,t.y,t.z,e,i,n);return this.ragdolls.push(s),s}onSoldierDeath(t,e){t.deathTime=this.time,this.matchMgr.onDeath(t.team);const i=e?e.name||"UNKNOWN":"EXPLOSION",n=e?.team||"neutral",s=e?.type||e?.weapon?.name||"EXPLOSION",r=!!t.isPlayer||!!e?.isPlayer||!!e?.controlled;if(this.hud.kill(i,n,t.name,t.team,s,r),t.isPlayer)this.playerCtrl.die(e),this.hud.notify("KILLED IN ACTION — REDEPLOYING",3),this.audio.alarm();else if((e?.isPlayer||e?.controlled)&&!t.isPlayer){this.playerCtrl.kills++;const o=this.playerCtrl.s;o&&!o.inVehicle&&(o.reserve=Math.min(300,o.reserve+20))}}onVehicleDestroyed(t){t.team===this.playerCtrl?.team&&this.hud.notify(t.name+" DESTROYED",2)}playerVehicleCrash(t){if(this.resultsShown)return;this.settings.replayCamera&&(this.replay={t:0,pos:t.pos.clone(),yaw:t.yaw});const e=this.playerCtrl.s;e&&(e.inVehicle=null),e&&!e.dead?e.die(t):(this.playerCtrl.dead=!0,this.playerCtrl.deaths++,this.playerCtrl.respawnT=5,this.spectating=!0,this.exitPointerLock()),this.hud.notify("AIRFRAME LOST — CRASH REPLAY",3),this.hud.toast(t.name,t.team==="blue"?"red":"blue")}onVehicleDisabled(t){t.team===this.playerCtrl?.team&&this.hud?.notify(t.name+" — AIRFRAME CRITICAL",2)}bailOutCrew(t){if(!t||t.destroyed)return;const e=t.removePassengers();if(e.length){for(const i of e)!i||i.dead||(i.inVehicle=null,i.hidden=!1,i.group.visible=!0,i.pos.copy(t.pos),i.pos.x+=Z(-2.5,2.5),i.pos.z+=Z(-2.5,2.5),i.pos.y=Math.max(t.pos.y+1.5,this.world.groundAt(i.pos.x,i.pos.z)+1.5),i.group.position.copy(i.pos),i.swimming=!1,i.bailing=!0,i.bailVel=-2,i.bailChute=t.pos.y-this.world.groundAt(i.pos.x,i.pos.z)>22,i.aiState=null,i.knocked=!1);this.hud?.notify(t.name+" — CREW BAILED OUT",2.2)}}updateBailout(t){for(const e of this.soldiers){if(!e.bailing||e.dead)continue;const i=this.world.groundAt(e.pos.x,e.pos.z);e.bailChute?e.bailVel=St(e.bailVel,-4.2,t*2):e.bailVel-=16*t,e.pos.y+=e.bailVel*t,e.pos.x+=Math.sin(this.time*1.7+e.phase)*1.6*t,e.pos.z+=Math.cos(this.time*1.3+e.phase)*1.6*t,e.group.position.copy(e.pos),e.group.rotation.y=e.yaw,e.bailChute&&Math.random()<t*14&&this.fx.smoke(e.pos.clone().add(new A(0,2.2,0)),.35,.5,14212576),e.pos.y<=i+.05&&(e.pos.y=i,e.bailing=!1,e.health=Math.max(e.health,55),e.aiState=null)}}onMatchEnd(t){this.resultsShown||(this.resultsShown=!0,this.paused=!0,this.exitPointerLock(),this.ui?.showResults(t),this.hud?.radio(`<b class="${t==="draw"?"neutral":t}">OPERATION COMPLETE</b> — ${Fs(this.matchTime)}`))}quitToMenu(){this.inMatch=!1,this.paused=!0,this.resultsShown=!1,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.clearBattlefield(),this.match=null,this.matchTime=0,this.hud?.el&&$e("hud").classList.add("hidden"),$e("touch-controls").classList.add("hidden"),$e("spawnPanelBtn").classList.add("hidden"),$e("spawnPanel").classList.add("hidden"),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),this.exitPointerLock();for(const t of this.capturePoints){const e=this.captureState[t.id];e.owner=t.start,e.progress=t.start==="neutral"?0:100,e.captureTeam=null,e.contested=!1,this.matchMgr?.paintFlag(t.id,t.start)}this.blueFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="blue").length,this.redFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="red").length,this.ui?.showMenu(),this.camera.position.set(930,265,1080),this.camera.lookAt(0,24,0),this.camera.fov=58,this.camera.updateProjectionMatrix()}restartMatch(){this.lastConfig?this.deploy(this.lastConfig):this.startQuick("instant")}spawnSandboxVehicle(t){if(!this.inMatch||!this.playerCtrl?.s)return;const e=this.playerCtrl.s,i=e.team;this.camera.getWorldDirection(new A);const n=this.camera.getWorldDirection(new A);let s=e.pos.x+n.x*16,r=e.pos.z+n.z*16;if(t==="boat"){let l=null;for(let c=20;c<220&&!l;c+=10)for(let h=0;h<14;h++){const u=h/14*6.283,d=e.pos.x+Math.cos(u)*c,f=e.pos.z+Math.sin(u)*c;if(be(d,f)<-2.2){l={x:d,z:f};break}}l&&(s=l.x,r=l.z)}this.world.groundAt(s,r)<.2&&t!=="boat"&&(s=e.pos.x-n.x*8,r=e.pos.z-n.z*8);const o=new Oa(this,t,i,{x:s,z:r,yaw:this.playerCtrl.lookYaw,ai:!1});o.addMarker(this.markerTex),this.vehicles.push(o),this.hud.notify(o.name+" DEPLOYED"),this.audio.click()}spawnSandboxSquad(t){if(!this.inMatch||!this.playerCtrl?.s)return;const e=this.playerCtrl.s.pos;for(let i=0;i<7;i++){const n=i/7*6.283,s=e.x+Math.cos(n)*(10+Math.random()*6),r=e.z+Math.sin(n)*(10+Math.random()*6);this.world.groundAt(s,r)<.4||this.spawnBot(t,s,r)}this.hud.notify((t==="blue"?"BLUE":"RED")+" SQUAD DEPLOYED")}sandboxResupply(){const t=this.playerCtrl;t?.s&&(t.s.health=100,t.s.ammo=t.magSize,t.s.reserve=t.weapon.reserve,t.nades=3,this.hud.notify("RESUPPLIED — AMMO AND HEALTH RESTORED"),this.audio.reload())}updateInteract(){const t=this.playerCtrl;if(!t||!t.s||t.s.dead||t.s.inVehicle){this.interactVehicle=null;return}const e=t.s;let i=null,n=8;for(const s of this.vehicles){if(s.destroyed||s.controlled)continue;const r=Math.hypot(s.pos.x-e.pos.x,s.pos.z-e.pos.z);r<n&&(n=r,i=s)}this.interactVehicle=i}zoneNearPlayer(){const t=this.playerCtrl;if(!t?.s)return null;const e=t.s.inVehicle?t.s.inVehicle.pos:t.s.pos;for(const i of this.capturePoints)if(he(e.x,e.z,i.x,i.z)<i.r+12)return i;return null}currentObjective(){const t=this.playerCtrl;if(!t?.s)return{title:"Deploy to the battlefield",sub:"Select an insertion point"};const e=t.s.inVehicle?t.s.inVehicle.pos:t.s.pos,i=t.team,n=this.capturePoints.filter(l=>this.captureState[l.id].owner!==i);if(!n.length)return{title:"Hold the archipelago",sub:"All capture points secured — defend the flags"};n.sort((l,c)=>he(e.x,e.z,l.x,l.z)-he(e.x,e.z,c.x,c.z));const s=n[0],r=this.captureState[s.id],o=Math.round(he(e.x,e.z,s.x,s.z));return{title:`Capture the ${s.name}`,sub:`${o}m — ${s.id} // ${r.owner==="neutral"?"NEUTRAL":r.owner.toUpperCase()} HELD`}}}const xh=document.getElementById("game");function ev(a){const t=document.getElementById("fatal"),e=document.getElementById("fatal-msg");t&&t.classList.remove("hidden"),e&&(e.textContent="The simulation failed to start. "+(a?.message||a||"Unknown error")),console.error("[RAVENFIELD] boot failure",a)}async function iv(){if(!xh)throw new Error("Game canvas not found.");const a=new tv(xh);window.game=a,await a.init()}iv().catch(ev);
