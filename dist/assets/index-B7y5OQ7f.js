(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const al="187",Bu=0,Gl=1,Vu=2,Bs=1,lo=2,zs=3,In=0,ui=1,ai=2,ls=0,cs=1,dn=2,Hl=3,Wl=4,Gu=5,as=100,Hu=101,Wu=102,Xu=103,qu=104,Yu=200,$u=201,Ku=202,Zu=203,wh=204,Th=205,Ju=206,Qu=207,ju=208,td=209,ed=210,id=211,nd=212,sd=213,ad=214,co=0,ho=1,uo=2,Ks=3,fo=4,po=5,mo=6,go=7,Eh=0,rd=1,od=2,Ji=0,Ah=1,Rh=2,Ch=3,rl=4,Ph=5,Lh=6,Ih=7,Dh=300,us=301,Zs=302,wr=303,Tr=304,Dn=1e3,Ui=1001,xo=1002,je=1003,ld=1004,ca=1005,ri=1006,Er=1007,fn=1008,gi=1009,Nh=1010,Uh=1011,Js=1012,ol=1013,ki=1014,Pi=1015,Bi=1016,ll=1017,cl=1018,ds=1020,zh=35902,Oh=35899,Fh=1021,kh=1022,zi=1023,gn=1026,pn=1027,hl=1028,ul=1029,Nn=1030,dl=1031,fl=1033,Ya=33776,$a=33777,Ka=33778,Za=33779,vo=35840,yo=35841,_o=35842,Mo=35843,bo=36196,So=37492,wo=37496,To=37488,Eo=37489,ja=37490,Ao=37491,Ro=37808,Co=37809,Po=37810,Lo=37811,Io=37812,Do=37813,No=37814,Uo=37815,zo=37816,Oo=37817,Fo=37818,ko=37819,Bo=37820,Vo=37821,Go=36492,Ho=36494,Wo=36495,Xo=36283,qo=36284,tr=36285,Yo=36286,cd=3200,$o=0,hd=1,hn="",Ye="srgb",er="srgb-linear",ir="linear",_e="srgb",Ar=7680,ud=519,dd=512,fd=513,pd=514,Bh=515,md=516,gd=517,Vh=518,Gh=519,Hh=35044,rs=35048,Xl="300 es",Li=2e3,Qs=2001;function xd(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function nr(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function vd(){const a=nr("canvas");return a.style.display="block",a}const ql={};function sr(...a){const t="THREE."+a.shift();console.log(t,...a)}function Wh(a){const t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=a[1];e&&e.isStackTrace?a[0]+=" "+e.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function qt(...a){a=Wh(a);const t="THREE."+a.shift();{const e=a[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...a)}}function me(...a){a=Wh(a);const t="THREE."+a.shift();{const e=a[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...a)}}function Ja(...a){const t=a.join(" ");t in ql||(ql[t]=!0,qt(...a))}function yd(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const _d={[co]:co,[uo]:mo,[fo]:fo,[Ks]:po,[ho]:ho,[mo]:uo,[go]:go,[po]:Ks};class zn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}}const ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yl=1234567;const Vs=Math.PI/180,js=180/Math.PI;function tn(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[a&255]+ii[a>>8&255]+ii[a>>16&255]+ii[a>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function ae(a,t,e){return Math.max(t,Math.min(e,a))}function pl(a,t){return(a%t+t)%t}function Md(a,t,e,i,n){return i+(a-t)*(n-i)/(e-t)}function bd(a,t,e){return a!==t?(e-a)/(t-a):0}function Gs(a,t,e){return(1-e)*a+e*t}function Sd(a,t,e,i){return Gs(a,t,1-Math.exp(-e*i))}function wd(a,t=1){return t-Math.abs(pl(a,t*2)-t)}function Td(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*(3-2*a))}function Ed(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*a*(a*(a*6-15)+10))}function Ad(a,t){return a+Math.floor(Math.random()*(t-a+1))}function Rd(a,t){return a+Math.random()*(t-a)}function Cd(a){return a*(.5-Math.random())}function Pd(a){a!==void 0&&(Yl=a);let t=Yl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ld(a){return a*Vs}function Id(a){return a*js}function Dd(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function Nd(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function Xh(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Ud(a,t,e,i,n){const s=Math.cos,o=Math.sin,r=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),d=o((t-i)/2),f=s((i-t)/2),p=o((i-t)/2);switch(n){case"XYX":a.set(r*h,l*u,l*d,r*c);break;case"YZY":a.set(l*d,r*h,l*u,r*c);break;case"ZXZ":a.set(l*u,l*d,r*h,r*c);break;case"XZX":a.set(r*h,l*p,l*f,r*c);break;case"YXY":a.set(l*f,r*h,l*p,r*c);break;case"ZYZ":a.set(l*p,l*f,r*h,r*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function pr(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ml(a,t){if(t.constructor===Float32Array)return a;const e=pr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/e,-1)}function gl(a,t){if(t.constructor===Float32Array)return a;const e=pr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*e)}const $l={DEG2RAD:Vs,RAD2DEG:js,generateUUID:tn,clamp:ae,euclideanModulo:pl,mapLinear:Md,inverseLerp:bd,lerp:Gs,damp:Sd,pingpong:wd,smoothstep:Td,smootherstep:Ed,randInt:Ad,randFloat:Rd,randFloatSpread:Cd,seededRandom:Pd,degToRad:Ld,radToDeg:Id,isPowerOfTwo:Dd,ceilPowerOfTwo:Nd,floorPowerOfTwo:Xh,setQuaternionFromProperEuler:Ud,normalize:gl,denormalize:ml},Al=class Al{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Al.prototype.isVector2=!0;let ct=Al;class bi{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,r){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-r;if(m<.9995){const y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,r=Math.sin(r*y)/M,l=l*g+d*r,c=c*g+f*r,h=h*g+p*r,u=u*g+x*r}else{l=l*g+d*r,c=c*g+f*r,h=h*g+p*r,u=u*g+x*r;const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){const r=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[e]=r*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-r*f,t[e+2]=c*p+h*f+r*d-l*u,t[e+3]=h*p-r*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(n/2),u=r(s/2),d=l(i/2),f=l(n/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+r+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>r&&i>u){const f=2*Math.sqrt(1+i-r-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(r>u){const f=2*Math.sqrt(1+r-i-u);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-r);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*r+n*c-s*l,this._y=n*h+o*l+s*r-i*c,this._z=s*h+o*c+i*l-n*r,this._w=o*h-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,r=this.dot(t);r<0&&(i=-i,n=-n,s=-s,o=-o,r=-r);let l=1-e;if(r<.9995){const c=Math.acos(r),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Rl=class Rl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*n-r*i),h=2*(r*e-s*n),u=2*(s*i-o*e);return this.x=e+l*c+o*u-r*h,this.y=i+l*h+r*c-s*u,this.z=n+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,o=e.x,r=e.y,l=e.z;return this.x=n*l-s*r,this.y=s*o-i*l,this.z=i*r-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rr.copy(this).projectOnVector(t),this.sub(Rr)}reflect(t){return this.sub(Rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rl.prototype.isVector3=!0;let A=Rl;const Rr=new A,Kl=new bi,Cl=class Cl{constructor(t,e,i,n,s,o,r,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c)}set(t,e,i,n,s,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=r,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],y=n[1],M=n[4],_=n[7],S=n[2],b=n[5],v=n[8];return s[0]=o*x+r*y+l*S,s[3]=o*m+r*M+l*b,s[6]=o*g+r*_+l*v,s[1]=c*x+h*y+u*S,s[4]=c*m+h*M+u*b,s[7]=c*g+h*_+u*v,s[2]=d*x+f*y+p*S,s[5]=d*m+f*M+p*b,s[8]=d*g+f*_+p*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-i*s*h+i*r*l+n*s*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],u=h*o-r*c,d=r*l-h*s,f=c*s-o*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(r*i-n*o)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-r*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*r)+o+t,-n*c,n*l,-n*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return Ja("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cr.makeScale(t,e)),this}rotate(t){return Ja("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cr.makeRotation(-t)),this}translate(t,e){return Ja("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cl.prototype.isMatrix3=!0;let Jt=Cl;const Cr=new Jt,Zl=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zd(){const a={enabled:!0,workingColorSpace:er,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_e&&(n.r=Qi(n.r),n.g=Qi(n.g),n.b=Qi(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(n.r=hs(n.r),n.g=hs(n.g),n.b=hs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===hn?ir:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[er]:{primaries:t,whitePoint:i,transfer:ir,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),a}const ue=zd();function Qi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function hs(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Bn;class Od{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Bn===void 0&&(Bn=nr("canvas")),Bn.width=t.width,Bn.height=t.height;const n=Bn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Bn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=nr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Qi(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qi(e[i]/255)*255):e[i]=Qi(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fd=0;class xl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=tn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,r=n.length;o<r;o++)n[o].isDataTexture?s.push(Pr(n[o].image)):s.push(Pr(n[o]))}else s=Pr(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function Pr(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Od.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}let kd=0;const Lr=new A;class oi extends zn{constructor(t=oi.DEFAULT_IMAGE,e=oi.DEFAULT_MAPPING,i=Ui,n=Ui,s=ri,o=fn,r=zi,l=gi,c=oi.DEFAULT_ANISOTROPY,h=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=tn(),this.name="",this.source=new xl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lr).x}get height(){return this.source.getSize(Lr).y}get depth(){return this.source.getSize(Lr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Dh;oi.DEFAULT_ANISOTROPY=1;const Pl=class Pl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(f+1)/2,S=(g+1)/2,b=(h+d)/4,v=(u+x)/4,w=(p+m)/4;return M>_&&M>S?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=b/i,s=v/i):_>S?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=b/n,s=w/n):S<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(S),i=v/s,n=w/s),this.set(i,n,s,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pl.prototype.isVector4=!0;let Ce=Pl;class Bd extends zn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];const n=i.count;for(let s=0;s<n;s++)this.textures[s]=new oi({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new xl(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends Bd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class qh extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=je,this.minFilter=je,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vd extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=je,this.minFilter=je,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const fr=class fr{constructor(t,e,i,n,s,o,r,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c,h,u,d,f,p,x,m)}set(t,e,i,n,s,o,r,l,c,h,u,d,f,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=o,g[9]=r,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/Vn.setFromMatrixColumn(t,0).length(),s=1/Vn.setFromMatrixColumn(t,1).length(),o=1/Vn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,p=r*h,x=r*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-r*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*r,e[4]=p*r-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-r,e[2]=f*r-p,e[6]=x+d*r,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*r,e[4]=-o*u,e[8]=p+f*r,e[1]=f+p*r,e[5]=o*h,e[9]=x-d*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,p=r*h,x=r*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,p=r*l,x=r*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,p=r*l,x=r*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=r*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gd,t,Hd)}lookAt(t,e,i){const n=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),sn.crossVectors(i,fi),sn.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),sn.crossVectors(i,fi)),sn.normalize(),ha.crossVectors(fi,sn),n[0]=sn.x,n[4]=ha.x,n[8]=fi.x,n[1]=sn.y,n[5]=ha.y,n[9]=fi.y,n[2]=sn.z,n[6]=ha.z,n[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],M=i[7],_=i[11],S=i[15],b=n[0],v=n[4],w=n[8],P=n[12],C=n[1],L=n[5],F=n[9],B=n[13],I=n[2],k=n[6],D=n[10],O=n[14],tt=n[3],X=n[7],Q=n[11],st=n[15];return s[0]=o*b+r*C+l*I+c*tt,s[4]=o*v+r*L+l*k+c*X,s[8]=o*w+r*F+l*D+c*Q,s[12]=o*P+r*B+l*O+c*st,s[1]=h*b+u*C+d*I+f*tt,s[5]=h*v+u*L+d*k+f*X,s[9]=h*w+u*F+d*D+f*Q,s[13]=h*P+u*B+d*O+f*st,s[2]=p*b+x*C+m*I+g*tt,s[6]=p*v+x*L+m*k+g*X,s[10]=p*w+x*F+m*D+g*Q,s[14]=p*P+x*B+m*O+g*st,s[3]=y*b+M*C+_*I+S*tt,s[7]=y*v+M*L+_*k+S*X,s[11]=y*w+M*F+_*D+S*Q,s[15]=y*P+M*B+_*O+S*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*f-c*d,M=r*f-c*u,_=r*d-l*u,S=o*f-c*h,b=o*d-l*h,v=o*u-r*h;return e*(x*y-m*M+g*_)-i*(p*y-m*S+g*b)+n*(p*M-x*S+g*v)-s*(p*_-x*b+m*v)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],o=t[5],r=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-r*c)-i*(s*h-r*l)+n*(s*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*r-i*o,M=e*l-n*o,_=e*c-s*o,S=i*l-n*r,b=i*c-s*r,v=n*c-s*l,w=h*x-u*p,P=h*m-d*p,C=h*g-f*p,L=u*m-d*x,F=u*g-f*x,B=d*g-f*m,I=y*B-M*F+_*L+S*C-b*P+v*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/I;return t[0]=(r*B-l*F+c*L)*k,t[1]=(n*F-i*B-s*L)*k,t[2]=(x*v-m*b+g*S)*k,t[3]=(d*b-u*v-f*S)*k,t[4]=(l*C-o*B-c*P)*k,t[5]=(e*B-n*C+s*P)*k,t[6]=(m*_-p*v-g*M)*k,t[7]=(h*v-d*_+f*M)*k,t[8]=(o*F-r*C+c*w)*k,t[9]=(i*C-e*F-s*w)*k,t[10]=(p*b-x*_+g*y)*k,t[11]=(u*_-h*b-f*y)*k,t[12]=(r*P-o*L-l*w)*k,t[13]=(e*L-i*P+n*w)*k,t[14]=(x*M-p*S-m*y)*k,t[15]=(h*S-u*M+d*y)*k,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,r=t.y,l=t.z,c=s*o,h=s*r;return this.set(c*o+i,c*r-n*l,c*l+n*r,0,c*r+n*l,h*r+i,h*l-n*o,0,c*l-n*r,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,o=e._y,r=e._z,l=e._w,c=s+s,h=o+o,u=r+r,d=s*c,f=s*h,p=s*u,x=o*h,m=o*u,g=r*u,y=l*c,M=l*h,_=l*u,S=i.x,b=i.y,v=i.z;return n[0]=(1-(x+g))*S,n[1]=(f+_)*S,n[2]=(p-M)*S,n[3]=0,n[4]=(f-_)*b,n[5]=(1-(d+g))*b,n[6]=(m+y)*b,n[7]=0,n[8]=(p+M)*v,n[9]=(m-y)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=Vn.set(n[0],n[1],n[2]).length();const r=Vn.set(n[4],n[5],n[6]).length(),l=Vn.set(n[8],n[9],n[10]).length();s<0&&(o=-o),wi.copy(this);const c=1/o,h=1/r,u=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,e.setFromRotationMatrix(wi),i.x=o,i.y=r,i.z=l,this}makePerspective(t,e,i,n,s,o,r=Li,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n);let p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(r===Li)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(r===Qs)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,o,r=Li,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n);let p,x;if(l)p=1/(o-s),x=o/(o-s);else if(r===Li)p=-2/(o-s),x=-(o+s)/(o-s);else if(r===Qs)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};fr.prototype.isMatrix4=!0;let de=fr;const Vn=new A,wi=new de,Gd=new A(0,0,0),Hd=new A(1,1,1),sn=new A,ha=new A,fi=new A,Ql=new de,jl=new bi;class Je{constructor(t=0,e=0,i=0,n=Je.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],o=n[4],r=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ql.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ql,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jl.setFromEuler(this),this.setFromQuaternion(jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Je.DEFAULT_ORDER="XYZ";class Yh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wd=0;const tc=new A,Gn=new bi,Wi=new de,ua=new A,Ms=new A,Xd=new A,qd=new bi,ec=new A(1,0,0),ic=new A(0,1,0),nc=new A(0,0,1),sc={type:"added"},Yd={type:"removed"},Hn={type:"childadded",child:null},Ir={type:"childremoved",child:null};class Be extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new A,e=new Je,i=new bi,n=new A(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new Jt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gn.setFromAxisAngle(t,e),this.quaternion.multiply(Gn),this}rotateOnWorldAxis(t,e){return Gn.setFromAxisAngle(t,e),this.quaternion.premultiply(Gn),this}rotateX(t){return this.rotateOnAxis(ec,t)}rotateY(t){return this.rotateOnAxis(ic,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,e){return tc.copy(t).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ec,t)}translateY(t){return this.translateOnAxis(ic,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ua.copy(t):ua.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Ms,ua,this.up):Wi.lookAt(ua,Ms,this.up),this.quaternion.setFromRotationMatrix(Wi),n&&(Wi.extractRotation(n.matrixWorld),Gn.setFromRotationMatrix(Wi),this.quaternion.premultiply(Gn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sc),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yd),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sc),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(r=>({...r})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(t.materials,this.material[l]));n.material=r}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Be.DEFAULT_UP=new A(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Bt extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $d={type:"move"};class Dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));r!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent($d)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const $h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},da={h:0,s:0,l:0};function Nr(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class At{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ue.workingColorSpace){if(t=pl(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Nr(o,s,t+1/3),this.g=Nr(o,s,t),this.b=Nr(o,s,t-1/3)}return ue.colorSpaceToWorking(this,n),this}setStyle(t,e=Ye){function i(s){s!==void 0&&parseFloat(s)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=n[1],r=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const i=$h[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ue.workingToColorSpace(ni.copy(this),t),Math.round(ae(ni.r*255,0,255))*65536+Math.round(ae(ni.g*255,0,255))*256+Math.round(ae(ni.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(ni.copy(this),e);const i=ni.r,n=ni.g,s=ni.b,o=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const u=o-r;switch(c=h<=.5?u/(o+r):u/(2-o-r),o){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=Ye){ue.workingToColorSpace(ni.copy(this),t);const e=ni.r,i=ni.g,n=ni.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(an),this.setHSL(an.h+t,an.s+e,an.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(an),t.getHSL(da);const i=Gs(an.h,da.h,e),n=Gs(an.s,da.s,e),s=Gs(an.l,da.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ni=new At;At.NAMES=$h;class vl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new vl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Kd extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ti=new A,Xi=new A,Ur=new A,qi=new A,Wn=new A,Xn=new A,ac=new A,zr=new A,Or=new A,Fr=new A,kr=new Ce,Br=new Ce,Vr=new Ce;class _i{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ti.subVectors(t,e),n.cross(Ti);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ti.subVectors(n,e),Xi.subVectors(i,e),Ur.subVectors(t,e);const o=Ti.dot(Ti),r=Ti.dot(Xi),l=Ti.dot(Ur),c=Xi.dot(Xi),h=Xi.dot(Ur),u=o*c-r*r;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-r*h)*d,p=(o*h-r*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,i,n,s,o,r,l){return this.getBarycoord(t,e,i,n,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(r,qi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return kr.setScalar(0),Br.setScalar(0),Vr.setScalar(0),kr.fromBufferAttribute(t,e),Br.fromBufferAttribute(t,i),Vr.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(kr,s.x),o.addScaledVector(Br,s.y),o.addScaledVector(Vr,s.z),o}static isFrontFacing(t,e,i,n){return Ti.subVectors(i,e),Xi.subVectors(t,e),Ti.cross(Xi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Ti.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return _i.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return _i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let o,r;Wn.subVectors(n,i),Xn.subVectors(s,i),zr.subVectors(t,i);const l=Wn.dot(zr),c=Xn.dot(zr);if(l<=0&&c<=0)return e.copy(i);Or.subVectors(t,n);const h=Wn.dot(Or),u=Xn.dot(Or);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Wn,o);Fr.subVectors(t,s);const f=Wn.dot(Fr),p=Xn.dot(Fr);if(p>=0&&f<=p)return e.copy(s);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return r=c/(c-p),e.copy(i).addScaledVector(Xn,r);const m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return ac.subVectors(s,n),r=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(ac,r);const g=1/(m+x+d);return o=x*g,r=d*g,e.copy(i).addScaledVector(Wn,o).addScaledVector(Xn,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class On{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,r=s.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Ei):Ei.fromBufferAttribute(s,o),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}const n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),pa.subVectors(this.max,bs),qn.subVectors(t.a,bs),Yn.subVectors(t.b,bs),$n.subVectors(t.c,bs),rn.subVectors(Yn,qn),on.subVectors($n,Yn),Mn.subVectors(qn,$n);let e=[0,-rn.z,rn.y,0,-on.z,on.y,0,-Mn.z,Mn.y,rn.z,0,-rn.x,on.z,0,-on.x,Mn.z,0,-Mn.x,-rn.y,rn.x,0,-on.y,on.x,0,-Mn.y,Mn.x,0];return!Gr(e,qn,Yn,$n,pa)||(e=[1,0,0,0,1,0,0,0,1],!Gr(e,qn,Yn,$n,pa))?!1:(ma.crossVectors(rn,on),e=[ma.x,ma.y,ma.z],Gr(e,qn,Yn,$n,pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yi=[new A,new A,new A,new A,new A,new A,new A,new A],Ei=new A,fa=new On,qn=new A,Yn=new A,$n=new A,rn=new A,on=new A,Mn=new A,bs=new A,pa=new A,ma=new A,bn=new A;function Gr(a,t,e,i,n){for(let s=0,o=a.length-3;s<=o;s+=3){bn.fromArray(a,s);const r=n.x*Math.abs(bn.x)+n.y*Math.abs(bn.y)+n.z*Math.abs(bn.z),l=t.dot(bn),c=e.dot(bn),h=i.dot(bn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Oe=new A,ga=new ct;let Zd=0;class Fe extends zn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hh,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=t!==void 0?pr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ml(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):gl(t,this.array)}}class Kh extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Zh extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ve extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Jd=new On,Ss=new A,Hr=new A;class Fn{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Jd.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);const e=Ss.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ss,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(Hr)),this.expandByPoint(Ss.copy(t.center).sub(Hr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Qd=0;const xi=new de,Wr=new Be,Kn=new A,pi=new On,ws=new On,qe=new A;class De extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?Zh:Kh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return Wr.lookAt(t),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kn).negate(),this.translate(Kn.x,Kn.y,Kn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const r=e[s];ws.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(pi.min,ws.min),pi.expandByPoint(qe),qe.addVectors(pi.max,ws.max),pi.expandByPoint(qe)):(pi.expandByPoint(ws.min),pi.expandByPoint(ws.max))}pi.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)qe.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(qe));if(e)for(let s=0,o=e.length;s<o;s++){const r=e[s],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)qe.fromBufferAttribute(r,c),l&&(Kn.fromBufferAttribute(t,c),qe.add(Kn)),n=Math.max(n,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Fe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const r=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)r[P]=new A,l[P]=new A;const h=new A,u=new A,d=new A,f=new ct,p=new ct,x=new ct,m=new A,g=new A;function y(P,C,L){c[P]=c[C]=c[L]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,L),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,C),x.fromBufferAttribute(s,L),u.sub(h),d.sub(h),p.sub(f),x.sub(f);const F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),r[P].add(m),r[C].add(m),r[L].add(m),l[P].add(g),l[C].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,C=M.length;P<C;++P){const L=M[P],F=L.start,B=L.count;for(let I=F,k=F+B;I<k;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const _=new A,S=new A,b=new A,v=new A;function w(P){b.fromBufferAttribute(n,P),v.copy(b);const C=r[P];_.copy(C),_.sub(b.multiplyScalar(b.dot(C))).normalize(),S.crossVectors(v,C);const F=S.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,F)}for(let P=0,C=i.count;P<C;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new A,s=new A,o=new A,r=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),r.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),r.add(h),l.add(h),c.add(h),i.setXYZ(p,r.x,r.y,r.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,u=r.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let x=0,m=l.length;x<m;x++){r.isInterleavedBufferAttribute?f=l[x]*r.data.stride+r.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Fe(d,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=t(l,i);e.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Hh,this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=rc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=rc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function rc(a){return a.buffer._uuid===void 0&&(a.buffer._uuid=tn()),a.byteOffset===0&&a.byteLength===a.buffer.byteLength?a.buffer._uuid:a.buffer._uuid+":"+a.byteOffset+":"+a.byteLength}const ci=new A;class ar{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?pr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix4(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyNormalMatrix(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.transformDirection(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){sr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ar(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){sr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ml(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):gl(t,this.data.array)}}const Xr=new A,tf=new A,ef=new Jt;class cn{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Xr.subVectors(i,e).cross(tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(Xr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||ef.getNormalMatrix(t),n=this.coplanarPoint(Xr).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let nf=0;class xn extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=tn(),this.name="",this.type="Material",this.blending=cs,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=Th,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const r in s){const l=s[r];delete l.metadata,o.push(l)}return o}if(e){const s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new cn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ta extends xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zn;const Ts=new A,Jn=new A,Qn=new A,jn=new ct,Es=new ct,Jh=new de,xa=new A,As=new A,va=new A,oc=new ct,qr=new ct,lc=new ct;class rr extends Be{constructor(t=new ta){if(super(),this.isSprite=!0,this.type="Sprite",Zn===void 0){Zn=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jd(e,5);Zn.setIndex([0,1,2,0,2,3]),Zn.setAttribute("position",new ar(i,3,0,!1)),Zn.setAttribute("uv",new ar(i,2,3,!1))}this.geometry=Zn,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jn.setFromMatrixScale(this.matrixWorld),Jh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jn.multiplyScalar(-Qn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const o=this.center;ya(xa.set(-.5,-.5,0),Qn,o,Jn,n,s),ya(As.set(.5,-.5,0),Qn,o,Jn,n,s),ya(va.set(.5,.5,0),Qn,o,Jn,n,s),oc.set(0,0),qr.set(1,0),lc.set(1,1);let r=t.ray.intersectTriangle(xa,As,va,!1,Ts);if(r===null&&(ya(As.set(-.5,.5,0),Qn,o,Jn,n,s),qr.set(0,1),r=t.ray.intersectTriangle(xa,va,As,!1,Ts),r===null))return;const l=t.ray.origin.distanceTo(Ts);l<t.near||l>t.far||e.push({distance:l,point:Ts.clone(),uv:_i.getInterpolation(Ts,xa,As,va,oc,qr,lc,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function ya(a,t,e,i,n,s){jn.subVectors(a,e).addScalar(.5).multiply(i),n!==void 0?(Es.x=s*jn.x-n*jn.y,Es.y=n*jn.x+s*jn.y):Es.copy(jn),a.copy(t),a.x+=Es.x,a.y+=Es.y,a.applyMatrix4(Jh)}const $i=new A,Yr=new A,_a=new A,Ma=new A;class yl{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Yr.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),Ma.copy(this.origin).sub(Yr);const s=t.distanceTo(e)*.5,o=-this.direction.dot(_a),r=Ma.dot(this.direction),l=-Ma.dot(_a),c=Ma.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-r,d=o*r-l,p=s*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*r)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+r)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+r)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*s+r)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+r)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+r)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Yr).addScaledVector(_a,d),f}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);const i=$i.dot(this.direction),n=$i.dot($i)-i*i,s=t.radius*t.radius;if(n>s)return null;const o=Math.sqrt(s-n),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(r=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(r=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,i,n,s){const o=this.origin,r=this.direction,l=r.x,c=r.y,h=r.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,M=i.z-o.z,_=Math.abs(l),S=Math.abs(c),b=Math.abs(h);let v,w,P,C,L,F,B,I,k,D,O,tt;if(_>=S&&_>=b?(P=l,F=u,k=p,tt=g,l>=0?(v=c,w=h,C=d,L=f,B=x,I=m,D=y,O=M):(v=h,w=c,C=f,L=d,B=m,I=x,D=M,O=y)):S>=b?(P=c,F=d,k=x,tt=y,c>=0?(v=h,w=l,C=f,L=u,B=m,I=p,D=M,O=g):(v=l,w=h,C=u,L=f,B=p,I=m,D=g,O=M)):(P=h,F=f,k=m,tt=M,h>=0?(v=l,w=c,C=u,L=d,B=p,I=x,D=g,O=y):(v=c,w=l,C=d,L=u,B=x,I=p,D=y,O=g)),P===0)return null;const X=v/P,Q=w/P,st=1/P,Ct=C-X*F,Wt=L-Q*F,$=B-X*k,bt=I-Q*k,Pt=D-X*tt,Vt=O-Q*tt,St=Pt*bt-Vt*$,Gt=Ct*Vt-Wt*Pt,Ee=$*Wt-bt*Ct;if(n){if(St<0||Gt<0||Ee<0)return null}else if((St<0||Gt<0||Ee<0)&&(St>0||Gt>0||Ee>0))return null;const Xt=St+Gt+Ee;if(Xt===0)return null;const ne=st*(St*F+Gt*k+Ee*tt);return(Xt>0?ne<0:ne>0)?null:this.at(ne/Xt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ve extends xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const cc=new de,Sn=new yl,ba=new Fn,hc=new A,Sa=new A,wa=new A,Ta=new A,$r=new A,Ea=new A,uc=new A,Aa=new A;class Yt extends Be{constructor(t=new De,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const r=this.morphTargetInfluences;if(s&&r){Ea.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=r[l],u=s[l];h!==0&&($r.fromBufferAttribute(u,t),o?Ea.addScaledVector($r,h):Ea.addScaledVector($r.sub(e),h))}e.add(Ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(s),Sn.copy(t.ray).recast(t.near),!(ba.containsPoint(Sn.origin)===!1&&(Sn.intersectSphere(ba,hc)===null||Sn.origin.distanceToSquared(hc)>(t.far-t.near)**2))&&(cc.copy(s).invert(),Sn.copy(t.ray).applyMatrix4(cc),!(i.boundingBox!==null&&Sn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Sn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,S=M;_<S;_+=3){const b=r.getX(_),v=r.getX(_+1),w=r.getX(_+2);n=Ra(this,g,t,i,c,h,u,b,v,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),x=Math.min(r.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){const y=r.getX(m),M=r.getX(m+1),_=r.getX(m+2);n=Ra(this,o,t,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,S=M;_<S;_+=3){const b=_,v=_+1,w=_+2;n=Ra(this,g,t,i,c,h,u,b,v,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){const y=m,M=m+1,_=m+2;n=Ra(this,o,t,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function sf(a,t,e,i,n,s,o,r){let l;if(t.side===ui?l=i.intersectTriangle(o,s,n,!0,r):l=i.intersectTriangle(n,s,o,t.side===In,r),l===null)return null;Aa.copy(r),Aa.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(Aa);return c<e.near||c>e.far?null:{distance:c,point:Aa.clone(),object:a}}function Ra(a,t,e,i,n,s,o,r,l,c){a.getVertexPosition(r,Sa),a.getVertexPosition(l,wa),a.getVertexPosition(c,Ta);const h=sf(a,t,e,i,Sa,wa,Ta,uc);if(h){const u=new A;_i.getBarycoord(uc,Sa,wa,Ta,u),n&&(h.uv=_i.getInterpolatedAttribute(n,r,l,c,u,new ct)),s&&(h.uv1=_i.getInterpolatedAttribute(s,r,l,c,u,new ct)),o&&(h.normal=_i.getInterpolatedAttribute(o,r,l,c,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new A,materialIndex:0};_i.getNormal(Sa,wa,Ta,d.normal),h.face=d,h.barycoord=u}return h}class Qh extends oi{constructor(t=null,e=1,i=1,n,s,o,r,l,c=je,h=je,u,d){super(null,o,r,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dc extends Fe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ts=new de,fc=new de,Ca=[],pc=new On,af=new de,Rs=new Yt,Cs=new Fn;class Cn extends Yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,af)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ts),pc.copy(t.boundingBox).applyMatrix4(ts),this.boundingBox.union(pc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ts),Cs.copy(t.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let r=0;r<i.length;r++)i[r]=n[o+r]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(i),t.ray.intersectsSphere(Cs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,ts),fc.multiplyMatrices(i,ts),Rs.matrixWorld=fc,Rs.raycast(t,Ca);for(let o=0,r=Ca.length;o<r;o++){const l=Ca[o];l.instanceId=s,l.object=this,e.push(l)}Ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qh(new Float32Array(n*this.count),n,this.count,hl,Pi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return s[l]=r,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wn=new Fn,rf=new ct(.5,.5),Pa=new A;class ea{constructor(t=new cn,e=new cn,i=new cn,n=new cn,s=new cn,o=new cn){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Li,i=!1){const n=this.planes,s=t.elements,o=s[0],r=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],y=s[12],M=s[13],_=s[14],S=s[15];if(n[0].setComponents(c-o,f-h,g-p,S-y).normalize(),n[1].setComponents(c+o,f+h,g+p,S+y).normalize(),n[2].setComponents(c+r,f+u,g+x,S+M).normalize(),n[3].setComponents(c-r,f-u,g-x,S-M).normalize(),i)n[4].setComponents(l,d,m,_).normalize(),n[5].setComponents(c-l,f-d,g-m,S-_).normalize();else if(n[4].setComponents(c-l,f-d,g-m,S-_).normalize(),e===Li)n[5].setComponents(c+l,f+d,g+m,S+_).normalize();else if(e===Qs)n[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wn)}intersectsSprite(t){wn.center.set(0,0,0);const e=rf.distanceTo(t.center);return wn.radius=.7071067811865476+e,wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(wn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Pa.x=n.normal.x>0?t.max.x:t.min.x,Pa.y=n.normal.y>0?t.max.y:t.min.y,Pa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mc=new de;class _l{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const s=e[n];mc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new ea),i[n].setFromProjectionMatrix(mc,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ea),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new _l().copy(this)}}class jh extends xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const or=new A,lr=new A,gc=new de,Ps=new yl,La=new Fn,Kr=new A,xc=new A;class of extends Be{constructor(t=new De,e=new jh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)or.fromBufferAttribute(e,n-1),lr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=or.distanceTo(lr);t.setAttribute("lineDistance",new ve(i,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(n),La.radius+=s,t.ray.intersectsSphere(La)===!1)return;gc.copy(n).invert(),Ps.copy(t.ray).applyMatrix4(gc);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){const g=h.getX(x),y=h.getX(x+1),M=Ia(this,t,Ps,l,g,y,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(p-1),m=h.getX(f),g=Ia(this,t,Ps,l,x,m,p-1);g&&e.push(g)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){const g=Ia(this,t,Ps,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=Ia(this,t,Ps,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Ia(a,t,e,i,n,s,o){const r=a.geometry.attributes.position;if(or.fromBufferAttribute(r,n),lr.fromBufferAttribute(r,s),e.distanceSqToSegment(or,lr,Kr,xc)>i)return;Kr.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(Kr);if(!(c<t.near||c>t.far))return{distance:c,point:xc.clone().applyMatrix4(a.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:a}}const vc=new A,yc=new A;class lf extends of{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)vc.fromBufferAttribute(e,n),yc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+vc.distanceTo(yc);t.setAttribute("lineDistance",new ve(i,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class tu extends xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _c=new de,Ko=new yl,Da=new Fn,Na=new A;class eu extends Be{constructor(t=new De,e=new tu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(n),Da.radius+=s,t.ray.intersectsSphere(Da)===!1)return;_c.copy(n).invert(),Ko.copy(t.ray).applyMatrix4(_c);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){const m=c.getX(p);Na.fromBufferAttribute(u,m),Mc(Na,m,l,n,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Na.fromBufferAttribute(u,p),Mc(Na,p,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Mc(a,t,e,i,n,s,o){const r=Ko.distanceSqToPoint(a);if(r<e){const l=new A;Ko.closestPointToPoint(a,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class iu extends oi{constructor(t=[],e=us,i,n,s,o,r,l,c,h){super(t,e,i,n,s,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ji extends oi{constructor(t,e,i,n,s,o,r,l,c){super(t,e,i,n,s,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fs extends oi{constructor(t,e,i=ki,n,s,o,r=je,l=je,c,h=gn,u=1){if(h!==gn&&h!==pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,n,s,o,r,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class nu extends fs{constructor(t,e=ki,i=us,n,s,o=je,r=je,l,c=gn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,o,r,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class su extends oi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ne extends De{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const r=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function p(x,m,g,y,M,_,S,b,v,w,P){const C=_/v,L=S/w,F=_/2,B=S/2,I=b/2,k=v+1,D=w+1;let O=0,tt=0;const X=new A;for(let Q=0;Q<D;Q++){const st=Q*L-B;for(let Ct=0;Ct<k;Ct++){const Wt=Ct*C-F;X[x]=Wt*y,X[m]=st*M,X[g]=I,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ct/v),u.push(1-Q/w),O+=1}}for(let Q=0;Q<w;Q++)for(let st=0;st<v;st++){const Ct=d+st+k*Q,Wt=d+st+k*(Q+1),$=d+(st+1)+k*(Q+1),bt=d+(st+1)+k*Q;l.push(Ct,Wt,bt),l.push(Wt,$,bt),tt+=6}r.addGroup(f,tt,P),f+=tt,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class xs extends De{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],f=[];let p=0;const x=[],m=i/2;let g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function y(){const _=new A,S=new A;let b=0;const v=(e-t)/i;for(let w=0;w<=s;w++){const P=[],C=w/s,L=C*(e-t)+t;for(let F=0;F<=n;F++){const B=F/n,I=B*l+r,k=Math.sin(I),D=Math.cos(I);S.x=L*k,S.y=-C*i+m,S.z=L*D,u.push(S.x,S.y,S.z),_.set(k,v,D).normalize(),d.push(_.x,_.y,_.z),f.push(B,1-C),P.push(p++)}x.push(P)}for(let w=0;w<n;w++)for(let P=0;P<s;P++){const C=x[P][w],L=x[P+1][w],F=x[P+1][w+1],B=x[P][w+1];(t>0||P!==0)&&(h.push(C,L,B),b+=3),(e>0||P!==s-1)&&(h.push(L,F,B),b+=3)}c.addGroup(g,b,0),g+=b}function M(_){const S=p,b=new ct,v=new A;let w=0;const P=_===!0?t:e,C=_===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;const L=p;for(let F=0;F<=n;F++){const I=F/n*l+r,k=Math.cos(I),D=Math.sin(I);v.x=P*D,v.y=m*C,v.z=P*k,u.push(v.x,v.y,v.z),d.push(0,C,0),b.x=k*.5+.5,b.y=D*.5*C+.5,f.push(b.x,b.y),p++}for(let F=0;F<n;F++){const B=S+F,I=L+F;_===!0?h.push(I,I+1,B):h.push(I+1,I,B),w+=3}c.addGroup(g,w,_===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mr extends xs{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,r=Math.PI*2){super(0,t,e,i,n,s,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:r}}static fromJSON(t){return new mr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gr extends De{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],o=[];r(n),c(i),h(),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(s.slice(),3)),this.setAttribute("uv",new ve(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const M=new A,_=new A,S=new A;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],_),f(e[b+2],S),l(M,_,S,y)}function l(y,M,_,S){const b=S+1,v=[];for(let w=0;w<=b;w++){v[w]=[];const P=y.clone().lerp(_,w/b),C=M.clone().lerp(_,w/b),L=b-w;for(let F=0;F<=L;F++)F===0&&w===b?v[w][F]=P:v[w][F]=P.clone().lerp(C,F/L)}for(let w=0;w<b;w++)for(let P=0;P<2*(b-w)-1;P++){const C=Math.floor(P/2);P%2===0?(d(v[w][C+1]),d(v[w+1][C]),d(v[w][C])):(d(v[w][C+1]),d(v[w+1][C+1]),d(v[w+1][C]))}}function c(y){const M=new A;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(y),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function h(){const y=new A;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const _=m(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;o.push(_,1-S)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){const M=o[y+0],_=o[y+2],S=o[y+4],b=Math.max(M,_,S),v=Math.min(M,_,S);b>.9&&v<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,M){const _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){const y=new A,M=new A,_=new A,S=new A,b=new ct,v=new ct,w=new ct;for(let P=0,C=0;P<s.length;P+=9,C+=6){y.set(s[P+0],s[P+1],s[P+2]),M.set(s[P+3],s[P+4],s[P+5]),_.set(s[P+6],s[P+7],s[P+8]),b.set(o[C+0],o[C+1]),v.set(o[C+2],o[C+3]),w.set(o[C+4],o[C+5]),S.copy(y).add(M).add(_).divideScalar(3);const L=m(S);x(b,C+0,y,L),x(v,C+2,M,L),x(w,C+4,_,L)}}function x(y,M,_,S){S<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gr(t.vertices,t.indices,t.radius,t.detail)}}class xr extends gr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xr(t.radius,t.detail)}}class Gi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let r=0,l=s-1,c;for(;r<=l;)if(n=Math.floor(r+(l-r)/2),c=i[n]-o,c<0)r=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);const h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const o=this.getPoint(n),r=this.getPoint(s),l=e||(o.isVector2?new ct:new A);return l.copy(r).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new A,n=[],s=[],o=[],r=new A,l=new de;for(let f=0;f<=t;f++){const p=f/t;n[f]=this.getTangentAt(p,new A)}s[0]=new A,o[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),r.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],r),o[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),r.crossVectors(n[f-1],n[f]),r.length()>Number.EPSILON){r.normalize();const p=Math.acos(ae(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(r,p))}o[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(ae(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(r.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),o[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ml extends Gi{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new ct){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);const r=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class cf extends Ml{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function bl(){let a=0,t=0,e=0,i=0;function n(s,o,r,l){a=s,t=r,e=-3*s+3*o-2*r-l,i=2*s-2*o+r+l}return{initCatmullRom:function(s,o,r,l,c){n(o,r,c*(r-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,r,l,c,h,u){let d=(o-s)/c-(r-s)/(c+h)+(r-o)/h,f=(r-o)/h-(l-o)/(h+u)+(l-r)/u;d*=h,f*=h,n(o,r,d,f)},calc:function(s){const o=s*s,r=o*s;return a+t*s+e*o+i*r}}}const bc=new A,Sc=new A,Zr=new bl,Jr=new bl,Qr=new bl;class au extends Gi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){const i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:l===0&&r===s-1&&(r=s-2,l=1);let c,h;this.closed||r>0?c=n[(r-1)%s]:(Sc.subVectors(n[0],n[1]).add(n[0]),c=Sc);const u=n[r%s],d=n[(r+1)%s];if(this.closed||r+2<s?h=n[(r+2)%s]:(bc.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=bc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Zr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Jr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Qr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Zr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Jr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Qr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Zr.calc(l),Jr.calc(l),Qr.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wc(a,t,e,i,n){const s=(i-t)*.5,o=(n-e)*.5,r=a*a,l=a*r;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*r+s*a+e}function hf(a,t){const e=1-a;return e*e*t}function uf(a,t){return 2*(1-a)*a*t}function df(a,t){return a*a*t}function Hs(a,t,e,i){return hf(a,t)+uf(a,e)+df(a,i)}function ff(a,t){const e=1-a;return e*e*e*t}function pf(a,t){const e=1-a;return 3*e*e*a*t}function mf(a,t){return 3*(1-a)*a*a*t}function gf(a,t){return a*a*a*t}function Ws(a,t,e,i,n){return ff(a,t)+pf(a,e)+mf(a,i)+gf(a,n)}class ru extends Gi{constructor(t=new ct,e=new ct,i=new ct,n=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ct){const i=e,n=this.v0,s=this.v1,o=this.v2,r=this.v3;return i.set(Ws(t,n.x,s.x,o.x,r.x),Ws(t,n.y,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xf extends Gi{constructor(t=new A,e=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new A){const i=e,n=this.v0,s=this.v1,o=this.v2,r=this.v3;return i.set(Ws(t,n.x,s.x,o.x,r.x),Ws(t,n.y,s.y,o.y,r.y),Ws(t,n.z,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ou extends Gi{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vf extends Gi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lu extends Gi{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){const i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Hs(t,n.x,s.x,o.x),Hs(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yf extends Gi{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){const i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Hs(t,n.x,s.x,o.x),Hs(t,n.y,s.y,o.y),Hs(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cu extends Gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),r=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(wc(r,l.x,c.x,h.x,u.x),wc(r,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new ct().fromArray(n))}return this}}var Zo=Object.freeze({__proto__:null,ArcCurve:cf,CatmullRomCurve3:au,CubicBezierCurve:ru,CubicBezierCurve3:xf,EllipseCurve:Ml,LineCurve:ou,LineCurve3:vf,QuadraticBezierCurve:lu,QuadraticBezierCurve3:yf,SplineCurve:cu});class _f extends Gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const o=n[s]-i,r=this.curves[s],l=r.getLength(),c=l===0?0:1-o/l;return r.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const o=s[n],r=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new Zo[n.type]().fromJSON(n))}return this.cacheLengths=null,this}}class Tc extends _f{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new ou(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const s=new lu(this.currentPoint.clone(),new ct(t,e),new ct(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){const r=new ru(this.currentPoint.clone(),new ct(t,e),new ct(i,n),new ct(s,o));return this.curves.push(r),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new cu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,o,r,l),this}absellipse(t,e,i,n,s,o,r,l){const c=new Ml(t,e,i,n,s,o,r,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class cr extends Tc{constructor(t){super(t),this.uuid=tn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new Tc().fromJSON(n))}return this}}function Mf(a,t,e=2){const i=t&&t.length,n=i?t[0]*e:a.length;let s=hu(a,0,n,e,!0);const o=[];if(!s||s.next===s.prev)return o;let r,l,c;if(i&&(s=Ef(a,t,s,e)),a.length>80*e){r=a[0],l=a[1];let h=r,u=l;for(let d=e;d<n;d+=e){const f=a[d],p=a[d+1];f<r&&(r=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-r,u-l),c=c!==0?32767/c:0}return ia(s,o,e,r,l,c,0),o}function hu(a,t,e,i,n){let s;if(n===Of(a,t,e,i)>0)for(let o=t;o<e;o+=i)s=Ec(o/i|0,a[o],a[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Ec(o/i|0,a[o],a[o+1],s);return s&&ps(s,s.next)&&(sa(s),s=s.next),s}function Un(a,t){if(!a)return a;t||(t=a);let e=a,i;do if(i=!1,!e.steiner&&(ps(e,e.next)||Pe(e.prev,e,e.next)===0)){if(sa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ia(a,t,e,i,n,s,o){if(!a)return;!o&&s&&Lf(a,i,n,s);let r=a;for(;a.prev!==a.next;){const l=a.prev,c=a.next;if(s?Sf(a,i,n,s):bf(a)){t.push(l.i,a.i,c.i),sa(a),a=c.next,r=c.next;continue}if(a=c,a===r){o?o===1?(a=wf(Un(a),t),ia(a,t,e,i,n,s,2)):o===2&&Tf(a,t,e,i,n,s):ia(Un(a),t,e,i,n,s,1);break}}}function bf(a){const t=a.prev,e=a,i=a.next;if(Pe(t,e,i)>=0)return!1;const n=t.x,s=e.x,o=i.x,r=t.y,l=e.y,c=i.y,h=Math.min(n,s,o),u=Math.min(r,l,c),d=Math.max(n,s,o),f=Math.max(r,l,c);let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Os(n,r,s,l,o,c,p.x,p.y)&&Pe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sf(a,t,e,i){const n=a.prev,s=a,o=a.next;if(Pe(n,s,o)>=0)return!1;const r=n.x,l=s.x,c=o.x,h=n.y,u=s.y,d=o.y,f=Math.min(r,l,c),p=Math.min(h,u,d),x=Math.max(r,l,c),m=Math.max(h,u,d),g=Jo(f,p,t,e,i),y=Jo(x,m,t,e,i);let M=a.prevZ,_=a.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&Os(r,h,l,u,c,d,M.x,M.y)&&Pe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==o&&Os(r,h,l,u,c,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&Os(r,h,l,u,c,d,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==o&&Os(r,h,l,u,c,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function wf(a,t){let e=a;do{const i=e.prev,n=e.next.next;!ps(i,n)&&du(i,e,e.next,n)&&na(i,n)&&na(n,i)&&(t.push(i.i,e.i,n.i),sa(e),sa(e.next),e=a=n),e=e.next}while(e!==a);return Un(e)}function Tf(a,t,e,i,n,s){let o=a;do{let r=o.next.next;for(;r!==o.prev;){if(o.i!==r.i&&Nf(o,r)){let l=fu(o,r);o=Un(o,o.next),l=Un(l,l.next),ia(o,t,e,i,n,s,0),ia(l,t,e,i,n,s,0);return}r=r.next}o=o.next}while(o!==a)}function Ef(a,t,e,i){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s]*i,l=s<o-1?t[s+1]*i:a.length,c=hu(a,r,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Df(c))}n.sort(Af);for(let s=0;s<n.length;s++)e=Rf(n[s],e);return e}function Af(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){const i=(a.next.y-a.y)/(a.next.x-a.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Rf(a,t){const e=Cf(a,t);if(!e)return t;const i=fu(e,a);return Un(i,i.next),Un(e,e.next)}function Cf(a,t){let e=t;const i=a.x,n=a.y;let s=-1/0,o;if(ps(a,e))return e;do{if(ps(a,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){const u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const r=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&uu(n<c?i:s,n,l,c,n<c?s:i,n,e.x,e.y)){const u=Math.abs(n-e.y)/(i-e.x);na(e,a)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Pf(o,e)))&&(o=e,h=u)}e=e.next}while(e!==r);return o}function Pf(a,t){return Pe(a.prev,a,t.prev)<0&&Pe(t.next,a,a.next)<0}function Lf(a,t,e,i){let n=a;do n.z===0&&(n.z=Jo(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==a);n.prevZ.nextZ=null,n.prevZ=null,If(n)}function If(a){let t,e=1;do{let i=a,n;a=null;let s=null;for(t=0;i;){t++;let o=i,r=0;for(let c=0;c<e&&(r++,o=o.nextZ,!!o);c++);let l=e;for(;r>0||l>0&&o;)r!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,r--):(n=o,o=o.nextZ,l--),s?s.nextZ=n:a=n,n.prevZ=s,s=n;i=o}s.nextZ=null,e*=2}while(t>1);return a}function Jo(a,t,e,i,n){return a=(a-e)*n|0,t=(t-i)*n|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function Df(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function uu(a,t,e,i,n,s,o,r){return(n-o)*(t-r)>=(a-o)*(s-r)&&(a-o)*(i-r)>=(e-o)*(t-r)&&(e-o)*(s-r)>=(n-o)*(i-r)}function Os(a,t,e,i,n,s,o,r){return!(a===o&&t===r)&&uu(a,t,e,i,n,s,o,r)}function Nf(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!Uf(a,t)&&(na(a,t)&&na(t,a)&&zf(a,t)&&(Pe(a.prev,a,t.prev)||Pe(a,t.prev,t))||ps(a,t)&&Pe(a.prev,a,a.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function ps(a,t){return a.x===t.x&&a.y===t.y}function du(a,t,e,i){const n=za(Pe(a,t,e)),s=za(Pe(a,t,i)),o=za(Pe(e,i,a)),r=za(Pe(e,i,t));return!!(n!==s&&o!==r||n===0&&Ua(a,e,t)||s===0&&Ua(a,i,t)||o===0&&Ua(e,a,i)||r===0&&Ua(e,t,i))}function Ua(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function za(a){return a>0?1:a<0?-1:0}function Uf(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&du(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function na(a,t){return Pe(a.prev,a,a.next)<0?Pe(a,t,a.next)>=0&&Pe(a,a.prev,t)>=0:Pe(a,t,a.prev)<0||Pe(a,a.next,t)<0}function zf(a,t){let e=a,i=!1;const n=(a.x+t.x)/2,s=(a.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==a);return i}function fu(a,t){const e=Qo(a.i,a.x,a.y),i=Qo(t.i,t.x,t.y),n=a.next,s=t.prev;return a.next=t,t.prev=a,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Ec(a,t,e,i){const n=Qo(a,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function sa(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function Qo(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Of(a,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(a[o]-a[s])*(a[s+1]+a[o+1]),o=s;return n}class Ff{static triangulate(t,e,i=2){return Mf(t,e,i)}}class os{static area(t){const e=t.length;let i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return os.area(t)<0}static triangulateShape(t,e){const i=[],n=[],s=[];Ac(t),Rc(i,t);let o=t.length;e.forEach(Ac);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Rc(i,e[l]);const r=Ff.triangulate(i,n);for(let l=0;l<r.length;l+=3)s.push(r.slice(l,l+3));return s}}function Ac(a){const t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function Rc(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}class aa extends De{constructor(t=new cr([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],s=[];for(let r=0,l=t.length;r<l;r++){const c=t[r];o(c)}this.setAttribute("position",new ve(n,3)),this.setAttribute("uv",new ve(s,2)),this.computeVertexNormals();function o(r){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:kf;let M,_=!1,S,b,v,w;if(g){M=g.getSpacedPoints(h),_=!0,d=!1;const it=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,it),b=new A,v=new A,w=new A}d||(m=0,f=0,p=0,x=0);const P=r.extractPoints(c);let C=P.shape;const L=P.holes;if(!os.isClockWise(C)){C=C.reverse();for(let it=0,pt=L.length;it<pt;it++){const ut=L[it];os.isClockWise(ut)&&(L[it]=ut.reverse())}}function B(it){const ut=10000000000000001e-36;let Rt=it[0];for(let Mt=1;Mt<=it.length;Mt++){const jt=Mt%it.length,Ot=it[jt],oe=Ot.x-Rt.x,le=Ot.y-Rt.y,ge=oe*oe+le*le,z=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Rt.x),Math.abs(Rt.y)),Ue=ut*z*z;if(ge<=Ue){it.splice(jt,1),Mt--;continue}Rt=Ot}}B(C),L.forEach(B);const I=L.length,k=C;for(let it=0;it<I;it++){const pt=L[it];C=C.concat(pt)}function D(it,pt,ut){return pt||me("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(pt,ut)}const O=C.length;function tt(it,pt,ut){let Rt,Mt,jt;const Ot=it.x-pt.x,oe=it.y-pt.y,le=ut.x-it.x,ge=ut.y-it.y,z=Ot*Ot+oe*oe,Ue=Ot*ge-oe*le;if(Math.abs(Ue)>Number.EPSILON){const se=Math.sqrt(z),be=Math.sqrt(le*le+ge*ge),vt=pt.x-oe/se,Le=pt.y+Ot/se,Ht=ut.x-ge/be,Kt=ut.y+le/be,R=((Ht-vt)*ge-(Kt-Le)*le)/(Ot*ge-oe*le);Rt=vt+Ot*R-it.x,Mt=Le+oe*R-it.y;const T=Rt*Rt+Mt*Mt;if(T<=2)return new ct(Rt,Mt);jt=Math.sqrt(T/2)}else{let se=!1;Ot>Number.EPSILON?le>Number.EPSILON&&(se=!0):Ot<-Number.EPSILON?le<-Number.EPSILON&&(se=!0):Math.sign(oe)===Math.sign(ge)&&(se=!0),se?(Rt=-oe,Mt=Ot,jt=Math.sqrt(z)):(Rt=Ot,Mt=oe,jt=Math.sqrt(z/2))}return new ct(Rt/jt,Mt/jt)}const X=[];for(let it=0,pt=k.length,ut=pt-1,Rt=it+1;it<pt;it++,ut++,Rt++)ut===pt&&(ut=0),Rt===pt&&(Rt=0),X[it]=tt(k[it],k[ut],k[Rt]);const Q=[];let st,Ct=X.concat();for(let it=0,pt=I;it<pt;it++){const ut=L[it];st=[];for(let Rt=0,Mt=ut.length,jt=Mt-1,Ot=Rt+1;Rt<Mt;Rt++,jt++,Ot++)jt===Mt&&(jt=0),Ot===Mt&&(Ot=0),st[Rt]=tt(ut[Rt],ut[jt],ut[Ot]);Q.push(st),Ct=Ct.concat(st)}let Wt;if(m===0)Wt=os.triangulateShape(k,L);else{const it=[],pt=[];for(let ut=0;ut<m;ut++){const Rt=ut/m,Mt=f*Math.cos(Rt*Math.PI/2),jt=p*Math.sin(Rt*Math.PI/2)+x;for(let Ot=0,oe=k.length;Ot<oe;Ot++){const le=D(k[Ot],X[Ot],jt);Gt(le.x,le.y,-Mt),Rt===0&&it.push(le)}for(let Ot=0,oe=I;Ot<oe;Ot++){const le=L[Ot];st=Q[Ot];const ge=[];for(let z=0,Ue=le.length;z<Ue;z++){const se=D(le[z],st[z],jt);Gt(se.x,se.y,-Mt),Rt===0&&ge.push(se)}Rt===0&&pt.push(ge)}}Wt=os.triangulateShape(it,pt)}const $=Wt.length,bt=p+x;for(let it=0;it<O;it++){const pt=d?D(C[it],Ct[it],bt):C[it];_?(v.copy(S.normals[0]).multiplyScalar(pt.x),b.copy(S.binormals[0]).multiplyScalar(pt.y),w.copy(M[0]).add(v).add(b),Gt(w.x,w.y,w.z)):Gt(pt.x,pt.y,0)}for(let it=1;it<=h;it++)for(let pt=0;pt<O;pt++){const ut=d?D(C[pt],Ct[pt],bt):C[pt];_?(v.copy(S.normals[it]).multiplyScalar(ut.x),b.copy(S.binormals[it]).multiplyScalar(ut.y),w.copy(M[it]).add(v).add(b),Gt(w.x,w.y,w.z)):Gt(ut.x,ut.y,u/h*it)}for(let it=m-1;it>=0;it--){const pt=it/m,ut=f*Math.cos(pt*Math.PI/2),Rt=p*Math.sin(pt*Math.PI/2)+x;for(let Mt=0,jt=k.length;Mt<jt;Mt++){const Ot=D(k[Mt],X[Mt],Rt);Gt(Ot.x,Ot.y,u+ut)}for(let Mt=0,jt=L.length;Mt<jt;Mt++){const Ot=L[Mt];st=Q[Mt];for(let oe=0,le=Ot.length;oe<le;oe++){const ge=D(Ot[oe],st[oe],Rt);_?Gt(ge.x,ge.y+M[h-1].y,M[h-1].x+ut):Gt(ge.x,ge.y,u+ut)}}}Pt(),Vt();function Pt(){const it=n.length/3;if(d){let pt=0,ut=O*pt;for(let Rt=0;Rt<$;Rt++){const Mt=Wt[Rt];Ee(Mt[2]+ut,Mt[1]+ut,Mt[0]+ut)}pt=h+m*2,ut=O*pt;for(let Rt=0;Rt<$;Rt++){const Mt=Wt[Rt];Ee(Mt[0]+ut,Mt[1]+ut,Mt[2]+ut)}}else{for(let pt=0;pt<$;pt++){const ut=Wt[pt];Ee(ut[2],ut[1],ut[0])}for(let pt=0;pt<$;pt++){const ut=Wt[pt];Ee(ut[0]+O*h,ut[1]+O*h,ut[2]+O*h)}}i.addGroup(it,n.length/3-it,0)}function Vt(){const it=n.length/3;let pt=0;St(k,pt),pt+=k.length;for(let ut=0,Rt=L.length;ut<Rt;ut++){const Mt=L[ut];St(Mt,pt),pt+=Mt.length}i.addGroup(it,n.length/3-it,1)}function St(it,pt){let ut=it.length;for(;--ut>=0;){const Rt=ut;let Mt=ut-1;Mt<0&&(Mt=it.length-1);for(let jt=0,Ot=h+m*2;jt<Ot;jt++){const oe=O*jt,le=O*(jt+1),ge=pt+Rt+oe,z=pt+Mt+oe,Ue=pt+Mt+le,se=pt+Rt+le;Xt(ge,z,Ue,se)}}}function Gt(it,pt,ut){l.push(it),l.push(pt),l.push(ut)}function Ee(it,pt,ut){ne(it),ne(pt),ne(ut);const Rt=n.length/3,Mt=y.generateTopUV(i,n,Rt-3,Rt-2,Rt-1);re(Mt[0]),re(Mt[1]),re(Mt[2])}function Xt(it,pt,ut,Rt){ne(it),ne(pt),ne(Rt),ne(pt),ne(ut),ne(Rt);const Mt=n.length/3,jt=y.generateSideWallUV(i,n,Mt-6,Mt-3,Mt-2,Mt-1);re(jt[0]),re(jt[1]),re(jt[3]),re(jt[1]),re(jt[2]),re(jt[3])}function ne(it){n.push(l[it*3+0]),n.push(l[it*3+1]),n.push(l[it*3+2])}function re(it){s.push(it.x),s.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bf(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Zo[n.type]().fromJSON(n)),new aa(i,t.options)}}const kf={generateTopUV:function(a,t,e,i,n){const s=t[e*3],o=t[e*3+1],r=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new ct(s,o),new ct(r,l),new ct(c,h)]},generateSideWallUV:function(a,t,e,i,n,s){const o=t[e*3],r=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],p=t[n*3+2],x=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(r-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-u),new ct(d,1-p),new ct(x,1-g)]:[new ct(r,1-l),new ct(h,1-u),new ct(f,1-p),new ct(m,1-g)]}};function Bf(a,t,e){if(e.shapes=[],Array.isArray(a))for(let i=0,n=a.length;i<n;i++){const s=a[i];e.shapes.push(s.uuid)}else e.shapes.push(a.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Sl extends gr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sl(t.radius,t.detail)}}class di extends De{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,o=e/2,r=Math.floor(i),l=Math.floor(n),c=r+1,h=l+1,u=t/r,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const y=g*d-o;for(let M=0;M<c;M++){const _=M*u-s;p.push(_,-y,0),x.push(0,0,1),m.push(M/r),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<r;y++){const M=y+c*g,_=y+c*(g+1),S=y+1+c*(g+1),b=y+1+c*g;f.push(M,_,b),f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.width,t.height,t.widthSegments,t.heightSegments)}}class wl extends De{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],h=[];let u=t;const d=(e-t)/n,f=new A,p=new ct;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){const g=s+m/i*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<n;x++){const m=x*(i+1);for(let g=0;g<i;g++){const y=g+m,M=y,_=y+i+1,S=y+i+2,b=y+1;r.push(M,_,b),r.push(_,S,b)}}this.setIndex(r),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ke extends De{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const h=[],u=new A,d=new A,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){const y=[],M=g/i,_=o+M*r,S=t*Math.cos(_),b=Math.sqrt(t*t-S*S);let v=0;g===0&&o===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const P=w/e,C=n+P*s;u.x=-b*Math.cos(C),u.y=S,u.z=b*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(P+v,1-M),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){const M=h[g][y+1],_=h[g][y],S=h[g+1][y],b=h[g+1][y+1];(g!==0||o>0)&&f.push(M,_,b),(g!==i-1||l<Math.PI)&&f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tl extends De{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,o=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:o,thetaLength:r},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],h=[],u=[],d=new A,f=new A,p=new A;for(let x=0;x<=i;x++){const m=o+x/i*r;for(let g=0;g<=n;g++){const y=g/n*s;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){const g=(n+1)*x+m-1,y=(n+1)*(x-1)+m-1,M=(n+1)*(x-1)+m,_=(n+1)*x+m;l.push(g,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ms(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];if(Cc(n))n.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Cc(n[0])){const s=[];for(let o=0,r=n.length;o<r;o++)s[o]=n[o].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function hi(a){const t={};for(let e=0;e<a.length;e++){const i=ms(a[e]);for(const n in i)t[n]=i[n]}return t}function Cc(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function Vf(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function pu(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Gf={clone:ms,merge:hi};var Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vi extends xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new At().setHex(n.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(n.value);break;case"v3":this.uniforms[i].value=new A().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Jt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new de().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Xf extends Vi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ae extends xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qf extends xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yf extends xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class vr extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class $f extends vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const jr=new de,Pc=new A,Lc=new A;class mu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){jr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(jr,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,o=n?n.z/s.x:1,r=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*r,0,.5*r+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*r,0,.5*r+c,0,0,.5,.5,0,0,0,1),e.multiply(jr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Oa=new A,Fa=new bi,Ii=new A;class gu extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,Fa,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Fa,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Oa,Fa,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Fa,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ln=new A,Ic=new ct,Dc=new ct;class yi extends gu{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ln.x,ln.y).multiplyScalar(-t/ln.z),ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ln.x,ln.y).multiplyScalar(-t/ln.z)}getViewSize(t,e){return this.getViewBounds(t,Ic,Dc),e.subVectors(Dc,Ic)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Kf extends mu{constructor(){super(new yi(90,1,.5,500)),this.isPointLightShadow=!0}}class Zf extends vr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class xu extends gu{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,o=i+t,r=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Jf extends mu{constructor(){super(new xu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qf extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Jf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class jf extends vr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const es=-90,is=1;class jo extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new yi(es,is,t,e);n.layers=this.layers,this.add(n);const s=new yi(es,is,t,e);s.layers=this.layers,this.add(s);const o=new yi(es,is,t,e);o.layers=this.layers,this.add(o);const r=new yi(es,is,t,e);r.layers=this.layers,this.add(r);const l=new yi(es,is,t,e);l.layers=this.layers,this.add(l);const c=new yi(es,is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,r,l]=e;for(const c of e)this.remove(c);if(t===Li)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class tp extends yi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Nc(a,t,e,i){const n=ep(i);switch(e){case Fh:return a*t;case hl:return a*t/n.components*n.byteLength;case ul:return a*t/n.components*n.byteLength;case Nn:return a*t*2/n.components*n.byteLength;case dl:return a*t*2/n.components*n.byteLength;case kh:return a*t*3/n.components*n.byteLength;case zi:return a*t*4/n.components*n.byteLength;case fl:return a*t*4/n.components*n.byteLength;case Ya:case $a:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Za:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case yo:case Mo:return Math.max(a,16)*Math.max(t,8)/4;case vo:case _o:return Math.max(a,8)*Math.max(t,8)/2;case bo:case So:case To:case Eo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case wo:case ja:case Ao:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Do:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case No:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case zo:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Go:case Ho:case Wo:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Xo:case qo:return Math.ceil(a/4)*Math.ceil(t/4)*8;case tr:case Yo:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ep(a){switch(a){case gi:case Nh:return{byteLength:1,components:1};case Js:case Uh:case Bi:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case ki:case ol:case Pi:return{byteLength:4,components:1};case zh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:al}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=al);function vu(){let a=null,t=!1,e=null,i=null;function n(s,o){i=a.requestAnimationFrame(n),e(s,o)}return{start:function(){t!==!0&&e!==null&&a!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function ip(a){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,u=c.byteLength,d=a.createBuffer();a.bindBuffer(l,d),a.bufferData(l,c,h),r.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=a.HALF_FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,l,c){const h=l.array,u=l.updateRanges;if(a.bindBuffer(c,r),u.length===0)a.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const x=u[f];a.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(a.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:o}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Ap=`vec3 transformedNormal = objectNormal;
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
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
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
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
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
#endif`,t0=`uniform sampler2D dfgLUT;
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
}`,e0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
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
#endif`,x0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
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
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V0=`float getShadowMask() {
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform float backgroundBlurriness;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
}`,hm=`#define DISTANCE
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
}`,um=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,xm=`uniform vec3 diffuse;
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
}`,vm=`#define LAMBERT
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
}`,ym=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,bm=`#define NORMAL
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
}`,Sm=`#define NORMAL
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
}`,wm=`#define PHONG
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
}`,Tm=`#define PHONG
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
}`,Em=`#define STANDARD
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define TOON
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
}`,Cm=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:np,alphahash_pars_fragment:sp,alphamap_fragment:ap,alphamap_pars_fragment:rp,alphatest_fragment:op,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:dp,begin_vertex:fp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:xp,clipping_planes_fragment:vp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:Mp,color_fragment:bp,color_pars_fragment:Sp,color_pars_vertex:wp,color_vertex:Tp,common:Ep,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Rp,displacementmap_vertex:Cp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Lp,colorspace_fragment:Ip,colorspace_pars_fragment:Dp,envmap_fragment:Np,envmap_common_pars_fragment:Up,envmap_pars_fragment:zp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:$p,envmap_vertex:Fp,fog_vertex:kp,fog_pars_vertex:Bp,fog_fragment:Vp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:Kp,lights_toon_pars_fragment:Zp,lights_phong_fragment:Jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:jp,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:i0,lights_fragment_end:n0,lightprobes_pars_fragment:s0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:d0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:x0,morphtarget_pars_vertex:v0,morphtarget_vertex:y0,normal_fragment_begin:_0,normal_fragment_maps:M0,normal_pars_fragment:b0,normal_pars_vertex:S0,normal_vertex:w0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:I0,project_vertex:D0,dithering_fragment:N0,dithering_pars_fragment:U0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:k0,shadowmap_vertex:B0,shadowmask_pars_fragment:V0,skinbase_vertex:G0,skinning_pars_vertex:H0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:$0,tonemapping_pars_fragment:K0,transmission_fragment:Z0,transmission_pars_fragment:J0,uv_pars_fragment:Q0,uv_pars_vertex:j0,uv_vertex:tm,worldpos_vertex:em,background_vert:im,background_frag:nm,backgroundCube_vert:sm,backgroundCube_frag:am,cube_vert:rm,cube_frag:om,depth_vert:lm,depth_frag:cm,distance_vert:hm,distance_frag:um,equirect_vert:dm,equirect_frag:fm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:gm,meshbasic_frag:xm,meshlambert_vert:vm,meshlambert_frag:ym,meshmatcap_vert:_m,meshmatcap_frag:Mm,meshnormal_vert:bm,meshnormal_frag:Sm,meshphong_vert:wm,meshphong_frag:Tm,meshphysical_vert:Em,meshphysical_frag:Am,meshtoon_vert:Rm,meshtoon_frag:Cm,points_vert:Pm,points_frag:Lm,shadow_vert:Im,shadow_frag:Dm,sprite_vert:Nm,sprite_frag:Um},Tt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Ni={basic:{uniforms:hi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:hi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:hi([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:hi([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:hi([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new At(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:hi([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:hi([Tt.points,Tt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:hi([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:hi([Tt.common,Tt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:hi([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:hi([Tt.sprite,Tt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:hi([Tt.common,Tt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:hi([Tt.lights,Tt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Ni.physical={uniforms:hi([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const ka={r:0,b:0,g:0},zm=new de,yu=new Jt;yu.set(-1,0,0,0,1,0,0,0,1);function Om(a,t,e,i,n,s){const o=new At(0);let r=n===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){const _=y.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(y){let M=!1;const _=f(y);_===null?m(o,r):_&&_.isColor&&(m(_,1),M=!0);const S=a.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(a.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function x(y,M){const _=f(M);_&&_.isCubeTexture?(c===void 0&&(c=new Yt(new Ne(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:ms(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yu),c.material.toneMapped=ue.getTransfer(_.colorSpace)!==_e,(h!==_||u!==_.version||d!==a.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=a.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Yt(new di(2,2),new Vi({name:"BackgroundMaterial",uniforms:ms(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==a.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=a.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(ka,pu(a)),e.buffers.color.setClear(ka.r,ka.g,ka.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),r=M,m(o,r)},getClearAlpha:function(){return r},setClearAlpha:function(y){r=y,m(o,r)},render:p,addToRenderList:x,dispose:g}}function Fm(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,o=!1;function r(L,F,B,I,k){let D=!1;const O=u(L,I,B,F);s!==O&&(s=O,c(s.object)),D=f(L,I,B,k),D&&p(L,I,B,k),k!==null&&t.update(k,a.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,_(L,F,B,I),k!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return a.createVertexArray()}function c(L){return a.bindVertexArray(L)}function h(L){return a.deleteVertexArray(L)}function u(L,F,B,I){const k=I.wireframe===!0;let D=i[F.id];D===void 0&&(D={},i[F.id]=D);const O=L.isInstancedMesh===!0?L.id:0;let tt=D[O];tt===void 0&&(tt={},D[O]=tt);let X=tt[B.id];X===void 0&&(X={},tt[B.id]=X);let Q=X[k];return Q===void 0&&(Q=d(l()),X[k]=Q),Q}function d(L){const F=[],B=[],I=[];for(let k=0;k<e;k++)F[k]=0,B[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,F,B,I){const k=s.attributes,D=F.attributes;let O=0;const tt=B.getAttributes();for(const X in tt)if(tt[X].location>=0){const st=k[X];let Ct=D[X];if(Ct===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Ct=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Ct=L.instanceColor)),st===void 0||st.attribute!==Ct||Ct&&st.data!==Ct.data)return!0;O++}return s.attributesNum!==O||s.index!==I}function p(L,F,B,I){const k={},D=F.attributes;let O=0;const tt=B.getAttributes();for(const X in tt)if(tt[X].location>=0){let st=D[X];st===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(st=L.instanceColor));const Ct={};Ct.attribute=st,st&&st.data&&(Ct.data=st.data),k[X]=Ct,O++}s.attributes=k,s.attributesNum=O,s.index=I}function x(){const L=s.newAttributes;for(let F=0,B=L.length;F<B;F++)L[F]=0}function m(L){g(L,0)}function g(L,F){const B=s.newAttributes,I=s.enabledAttributes,k=s.attributeDivisors;B[L]=1,I[L]===0&&(a.enableVertexAttribArray(L),I[L]=1),k[L]!==F&&(a.vertexAttribDivisor(L,F),k[L]=F)}function y(){const L=s.newAttributes,F=s.enabledAttributes;for(let B=0,I=F.length;B<I;B++)F[B]!==L[B]&&(a.disableVertexAttribArray(B),F[B]=0)}function M(L,F,B,I,k,D,O){O===!0?a.vertexAttribIPointer(L,F,B,k,D):a.vertexAttribPointer(L,F,B,I,k,D)}function _(L,F,B,I){x();const k=I.attributes,D=B.getAttributes(),O=F.defaultAttributeValues;for(const tt in D){const X=D[tt];if(X.location>=0){let Q=k[tt];if(Q===void 0&&(tt==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),tt==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){const st=Q.normalized,Ct=Q.itemSize,Wt=t.get(Q);if(Wt===void 0)continue;const $=Wt.buffer,bt=Wt.type,Pt=Wt.bytesPerElement,Vt=bt===a.INT||bt===a.UNSIGNED_INT||Q.gpuType===ol;if(Q.isInterleavedBufferAttribute){const St=Q.data,Gt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Ee=Q.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Xt=0;Xt<X.locationSize;Xt++)g(X.location+Xt,St.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Xt=0;Xt<X.locationSize;Xt++)m(X.location+Xt);a.bindBuffer(a.ARRAY_BUFFER,$);for(let Xt=0;Xt<X.locationSize;Xt++)M(X.location+Xt,Ct/X.locationSize,bt,st,Gt*Pt,(Ee+Ct/X.locationSize*Xt)*Pt,Vt)}else{if(Q.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)g(X.location+St,Q.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let St=0;St<X.locationSize;St++)m(X.location+St);a.bindBuffer(a.ARRAY_BUFFER,$);for(let St=0;St<X.locationSize;St++)M(X.location+St,Ct/X.locationSize,bt,st,Ct*Pt,Ct/X.locationSize*St*Pt,Vt)}}else if(O!==void 0){const st=O[tt];if(st!==void 0)switch(st.length){case 2:a.vertexAttrib2fv(X.location,st);break;case 3:a.vertexAttrib3fv(X.location,st);break;case 4:a.vertexAttrib4fv(X.location,st);break;default:a.vertexAttrib1fv(X.location,st)}}}}y()}function S(){P();for(const L in i){const F=i[L];for(const B in F){const I=F[B];for(const k in I){const D=I[k];for(const O in D)h(D[O].object),delete D[O];delete I[k]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;const F=i[L.id];for(const B in F){const I=F[B];for(const k in I){const D=I[k];for(const O in D)h(D[O].object),delete D[O];delete I[k]}}delete i[L.id]}function v(L){for(const F in i){const B=i[F];for(const I in B){const k=B[I];if(k[L.id]===void 0)continue;const D=k[L.id];for(const O in D)h(D[O].object),delete D[O];delete k[L.id]}}}function w(L){for(const F in i){const B=i[F],I=L.isInstancedMesh===!0?L.id:0,k=B[I];if(k!==void 0){for(const D in k){const O=k[D];for(const tt in O)h(O[tt].object),delete O[tt];delete k[D]}delete B[I],Object.keys(B).length===0&&delete i[F]}}}function P(){C(),o=!0,s!==n&&(s=n,c(s.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:P,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function km(a,t,e){let i;function n(l){i=l}function s(l,c){a.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(a.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function r(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=r}function Bm(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(v){return!(v!==zi&&i.convert(v)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(v){const w=v===Bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==gi&&v!==Pi&&!w&&i.convert(v)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),p=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),g=a.getParameter(a.MAX_VERTEX_ATTRIBS),y=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),_=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),S=a.getParameter(a.MAX_SAMPLES),b=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:S,samples:b}}function Vm(a){const t=this;let e=null,i=0,n=!1,s=!1;const o=new cn,r=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=a.get(u);if(!n||p===null||p.length===0||s&&!m)s?h(null):c();else{const y=s?0:i,M=y*4;let _=g.clippingState||null;l.value=_,_=h(p,d,M,f);for(let S=0;S!==M;++S)_[S]=e[S];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=f+x*4,y=d.matrixWorldInverse;r.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(y,r),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class El extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new iu(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ne(5,5,5),s=new Vi({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:ls});s.uniforms.tEquirect.value=e;const o=new Yt(n,s),r=e.minFilter;return e.minFilter===fn&&(e.minFilter=ri),new jo(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}}const Uc=256,Gm=3,Hm=20,_u=256,Mu=16,Wm=3,Xm=new A,qm=new At;class hr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jo(1,10,null),this._boxMesh=new Yt(new Ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){const{size:o=256,position:r=Xm}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(qm));const m=new jo(i,n,h);return m.position.copy(r),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uc,Xh(t))}_fromTexture(t,e){t.mapping===us||t.mapping===Zs?this._setSize(t.image.length===0?Uc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=zc(t,!1,!1),i=Math.log2(t)-Gm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===us||t.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Oc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ym(),this._integrationMaterial=$m());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Mu);for(let o=0;o<=i;o++){const r=hr.lodToRoughness(o,i);if(o>i-Wm)s.roughness.value=r,this._renderCube(t,o,this._integrationMaterial);else{const l=r>0?Math.log2(e)+.5*Math.log2(6/(_u*Math.pow(r,4)))+.5:0;n.roughness.value=r,n.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Km());const i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(s,0,i)}}function zc(a,t,e){return new El(a,{minFilter:fn,generateMipmaps:t,type:Bi,colorSpace:er,depthBuffer:e})}function ra(a,t,e){return new Vi({name:a,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:ui,blending:ls,depthTest:!1,depthWrite:!1})}function Ym(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_u}u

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
	`)}function $m(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mu}},`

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
	`)}function Km(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hm}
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
	`)}function Oc(){return ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fc(){return ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zm(a){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===wr||f===Tr)if(t.has(d)){const p=t.get(d).texture;return r(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const x=new El(p.height);return x.fromEquirectangularTexture(a,d),t.set(d,x),d.addEventListener("dispose",c),r(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===wr||f===Tr,x=f===us||f===Zs;if(p||x){let m=e.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new hr(a)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new hr(a)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function r(d,f){return f===wr?d.mapping=us:f===Tr&&(d.mapping=Zs),d}function l(d){let f=0;const p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Jm(a){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=a.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Ja("WebGLRenderer: "+i+" extension not supported."),n}}}function Qm(a,t,e,i){const n={},s=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function r(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",r),delete n[p.id],o.unregister(p);const x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",r),n[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)t.update(x[m],a.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Zh:Kh,_=new M(Math.ceil(y/3)*6,1),S=_.array;if(x!==null){const v=x.array;g=x.version;for(let w=0,P=0;w<y;w+=3){const C=v[w+0],L=v[w+1],F=v[w+2];S[P++]=C,S[P++]=L,S[P++]=L,S[P++]=F,S[P++]=F,S[P++]=C}}else{g=m.version;for(let v=0,w=0;v<y;v+=3){const P=v+0,C=v+1,L=v+2;S[w++]=P,S[w++]=C,S[w++]=C,S[w++]=L,S[w++]=L,S[w++]=P}}_.version=g;const b=s.get(p);b&&t.remove(b),s.set(p,_)}function d(p){const x=s.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return s.get(p)}function f(){for(const p in n){const x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function jm(a,t,e){let i;function n(u){i=u}let s,o;function r(u){s=u.type,o=u.bytesPerElement}function l(u,d){a.drawElements(i,d,s,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(a.drawElementsInstanced(i,d,s,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tg(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(e.calls++,o){case a.TRIANGLES:e.triangles+=r*(s/3);break;case a.LINES:e.lines+=r*(s/2);break;case a.LINE_STRIP:e.lines+=r*(s-1);break;case a.LINE_LOOP:e.lines+=r*s;break;case a.POINTS:e.points+=r*s;break;default:me("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function eg(a,t,e){const i=new WeakMap,n=new Ce;function s(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(r);if(d===void 0||d.count!==u){let C=function(){w.dispose(),i.delete(r),r.removeEventListener("dispose",C)};var f=C;d!==void 0&&d.texture.dispose();const p=r.morphAttributes.position!==void 0,x=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],y=r.morphAttributes.normal||[],M=r.morphAttributes.color||[];let _=0;p===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let S=r.attributes.position.count*_,b=1;S>t.maxTextureSize&&(b=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const v=new Float32Array(S*b*4*u),w=new qh(v,S,b,u);w.type=Pi,w.needsUpdate=!0;const P=_*4;for(let L=0;L<u;L++){const F=g[L],B=y[L],I=M[L],k=S*b*4*L;for(let D=0;D<F.count;D++){const O=D*P;p===!0&&(n.fromBufferAttribute(F,D),v[k+O+0]=n.x,v[k+O+1]=n.y,v[k+O+2]=n.z,v[k+O+3]=0),x===!0&&(n.fromBufferAttribute(B,D),v[k+O+4]=n.x,v[k+O+5]=n.y,v[k+O+6]=n.z,v[k+O+7]=0),m===!0&&(n.fromBufferAttribute(I,D),v[k+O+8]=n.x,v[k+O+9]=n.y,v[k+O+10]=n.z,v[k+O+11]=I.itemSize===4?n.w:1)}}d={count:u,texture:w,size:new ct(S,b)},i.set(r,d),r.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",o.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const x=r.morphTargetsRelative?1:1-p;l.getUniforms().setValue(a,"morphTargetBaseInfluence",x),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function ig(a,t,e,i,n){let s=new WeakMap;function o(c){const h=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,a.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,a.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function r(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:r}}const ng={[Ah]:"LINEAR_TONE_MAPPING",[Rh]:"REINHARD_TONE_MAPPING",[Ch]:"CINEON_TONE_MAPPING",[rl]:"ACES_FILMIC_TONE_MAPPING",[Lh]:"AGX_TONE_MAPPING",[Ih]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function sg(a,t,e,i,n,s){const o=new Fi(t,e,{type:a,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let r=null,l=null,c=null;const h=new De;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));const u=new Xf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Yt(h,u),f=new xu(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,y=null,M=[],_=!1;this.setSize=function(S,b){o.setSize(S,b),r!==null&&r.setSize(S,b),l!==null&&l.setSize(S,b);for(let v=0;v<M.length;v++){const w=M[v];w.setSize&&w.setSize(S,b)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;const b=o.width,v=o.height;M.length>0&&r===null&&(r=new Fi(b,v,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),l=new Fi(b,v,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));const w=n===!0&&M.some(P=>P.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new fs(b,v),s===!0&&(c.format=pn,c.type=ds)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let P=0;P<M.length;P++){const C=M[P];C.setSize&&C.setSize(b,v),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===Ji&&M.length===0)return!1;if(y=b,b!==null){const v=b.width,w=b.height;(o.width!==v||o.height!==w)&&this.setSize(v,w)}return _===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Ji,!0},this.hasRenderPass=function(){return _},this.end=function(S,b){S.toneMapping=g,m=!0;let v=o,w=r;for(let P=0;P<M.length;P++){const C=M[P];C.enabled!==!1&&(C.render(S,w,v,b),C.needsSwap!==!1&&(v=w,w=w===r?l:r))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},ue.getTransfer(p)===_e&&(u.defines.SRGB_TRANSFER="");const P=ng[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(y),S.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),r!==null&&r.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const bu=new oi,Su=new fs(1,1),wu=new nu(1),Tu=new qh,Eu=new Vd,Au=new iu,kc=[],Bc=[],Vc=new Float32Array(16),Gc=new Float32Array(9),Hc=new Float32Array(4);function vs(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=kc[n];if(s===void 0&&(s=new Float32Array(n),kc[n]=s),t!==0){i.toArray(s,0);for(let o=1,r=0;o!==t;++o)r+=e,a[o].toArray(s,r)}return s}function Ge(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function He(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function yr(a,t){let e=Bc[t];e===void 0&&(e=new Int32Array(t),Bc[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function ag(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function rg(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;a.uniform2fv(this.addr,t),He(e,t)}}function og(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;a.uniform3fv(this.addr,t),He(e,t)}}function lg(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;a.uniform4fv(this.addr,t),He(e,t)}}function cg(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;Hc.set(i),a.uniformMatrix2fv(this.addr,!1,Hc),He(e,i)}}function hg(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;Gc.set(i),a.uniformMatrix3fv(this.addr,!1,Gc),He(e,i)}}function ug(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;Vc.set(i),a.uniformMatrix4fv(this.addr,!1,Vc),He(e,i)}}function dg(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function fg(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;a.uniform2iv(this.addr,t),He(e,t)}}function pg(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;a.uniform3iv(this.addr,t),He(e,t)}}function mg(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;a.uniform4iv(this.addr,t),He(e,t)}}function gg(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function xg(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;a.uniform2uiv(this.addr,t),He(e,t)}}function vg(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;a.uniform3uiv(this.addr,t),He(e,t)}}function yg(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;a.uniform4uiv(this.addr,t),He(e,t)}}function _r(a){return a.version===0&&(a.compareFunction=Gh,a.needsUpdate=!0),a}function _g(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?s=_r(Su):s=bu,e.setTexture2D(t||s,n)}function Mg(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Eu,n)}function bg(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_CUBE_SHADOW?s=_r(wu):s=Au,e.setTextureCube(t||s,n)}function Sg(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Tu,n)}function wg(a){switch(a){case 5126:return ag;case 35664:return rg;case 35665:return og;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return dg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return xg;case 36295:return vg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Sg}}function Tg(a,t){a.uniform1fv(this.addr,t)}function Eg(a,t){const e=vs(t,this.size,2);a.uniform2fv(this.addr,e)}function Ag(a,t){const e=vs(t,this.size,3);a.uniform3fv(this.addr,e)}function Rg(a,t){const e=vs(t,this.size,4);a.uniform4fv(this.addr,e)}function Cg(a,t){const e=vs(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Pg(a,t){const e=vs(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Lg(a,t){const e=vs(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Ig(a,t){a.uniform1iv(this.addr,t)}function Dg(a,t){a.uniform2iv(this.addr,t)}function Ng(a,t){a.uniform3iv(this.addr,t)}function Ug(a,t){a.uniform4iv(this.addr,t)}function zg(a,t){a.uniform1uiv(this.addr,t)}function Og(a,t){a.uniform2uiv(this.addr,t)}function Fg(a,t){a.uniform3uiv(this.addr,t)}function kg(a,t){a.uniform4uiv(this.addr,t)}function Bg(a,t,e){const i=this.cache,n=t.length,s=yr(e,n);Ge(i,s)||(a.uniform1iv(this.addr,s),He(i,s));let o;this.type===a.SAMPLER_2D_SHADOW?o=_r(Su):o=bu;for(let r=0;r!==n;++r)e.setTexture2D(t[r]||o,s[r])}function Vg(a,t,e){const i=this.cache,n=t.length,s=yr(e,n);Ge(i,s)||(a.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Eu,s[o])}function Gg(a,t,e){const i=this.cache,n=t.length,s=yr(e,n);Ge(i,s)||(a.uniform1iv(this.addr,s),He(i,s));let o;this.type===a.SAMPLER_CUBE_SHADOW?o=_r(wu):o=Au;for(let r=0;r!==n;++r)e.setTextureCube(t[r]||o,s[r])}function Hg(a,t,e){const i=this.cache,n=t.length,s=yr(e,n);Ge(i,s)||(a.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Tu,s[o])}function Wg(a){switch(a){case 5126:return Tg;case 35664:return Eg;case 35665:return Ag;case 35666:return Rg;case 35674:return Cg;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Ig;case 35667:case 35671:return Dg;case 35668:case 35672:return Ng;case 35669:case 35673:return Ug;case 5125:return zg;case 36294:return Og;case 36295:return Fg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Hg}}class Xg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=wg(e.type)}}class qg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wg(e.type)}}class Yg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const r=n[s];r.setValue(t,e[r.id],i)}}}const to=/(\w+)(\])?(\[|\.)?/g;function Wc(a,t){a.seq.push(t),a.map[t.id]=t}function $g(a,t,e){const i=a.name,n=i.length;for(to.lastIndex=0;;){const s=to.exec(i),o=to.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===n){Wc(e,c===void 0?new Xg(r,a,t):new qg(r,a,t));break}else{let u=e.map[r];u===void 0&&(u=new Yg(r),Wc(e,u)),e=u}}}class Qa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=t.getActiveUniform(e,o),l=t.getUniformLocation(e,r.name);$g(r,l,this)}const n=[],s=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){const r=e[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function Xc(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const Kg=37297;let Zg=0;function Jg(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){const r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}const qc=new Jt;function Qg(a){ue._getMatrix(qc,ue.workingColorSpace,a);const t=`mat3( ${qc.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(a)){case ir:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Yc(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Jg(a.getShaderSource(t),r)}else return s}function jg(a,t){const e=Qg(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const tx={[Ah]:"Linear",[Rh]:"Reinhard",[Ch]:"Cineon",[rl]:"ACESFilmic",[Lh]:"AgX",[Ih]:"Neutral",[Ph]:"Custom"};function ex(a,t){const e=tx[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ba=new A;function ix(){ue.getLuminanceCoefficients(Ba);const a=Ba.x.toFixed(4),t=Ba.y.toFixed(4),e=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nx(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function sx(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ax(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),o=s.name;let r=1;s.type===a.FLOAT_MAT2&&(r=2),s.type===a.FLOAT_MAT3&&(r=3),s.type===a.FLOAT_MAT4&&(r=4),e[o]={type:s.type,location:a.getAttribLocation(t,o),locationSize:r}}return e}function Fs(a){return a!==""}function $c(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kc(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(a){return a.replace(rx,ox)}function ox(a,t){const e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tl(e)}const lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(a){return a.replace(lx,cx)}function cx(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Jc(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}const hx={[Bs]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function ux(a){return hx[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const dx={[Zs]:"ENVMAP_MODE_REFRACTION"};function fx(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":dx[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const px={[Eh]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function mx(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":px[a.combine]||"ENVMAP_BLENDING_NONE"}function gx(a,t,e,i){const n=a.getContext(),s=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=ux(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fx(e),u=mx(e),d=nx(e),f=sx(s),p=n.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fs).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fs).join(`
`),m.length>0&&(m+=`
`)):(x=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),m=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?ie.tonemapping_pars_fragment:"",e.toneMapping!==Ji?ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,jg("linearToOutputTexel",e.outputColorSpace),ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),o=tl(o),o=$c(o,e),o=Kc(o,e),r=tl(r),r=$c(r,e),r=Kc(r,e),o=Zc(o),r=Zc(r),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+x+o,M=g+m+r,_=Xc(n,n.VERTEX_SHADER,y),S=Xc(n,n.FRAGMENT_SHADER,M);n.attachShader(p,_),n.attachShader(p,S),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function b(C){if(a.debug.checkShaderErrors){const L=n.getProgramInfoLog(p)||"",F=n.getShaderInfoLog(_)||"",B=n.getShaderInfoLog(S)||"",I=L.trim(),k=F.trim(),D=B.trim();let O=!0,tt=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(O=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,p,_,S);else{const X=Yc(n,_,"vertex"),Q=Yc(n,S,"fragment");me("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+X+`
`+Q)}else I!==""?qt("WebGLProgram: Program Info Log:",I):(k===""||D==="")&&(tt=!1);tt&&(C.diagnostics={runnable:O,programLog:I,vertexShader:{log:k,prefix:x},fragmentShader:{log:D,prefix:m}})}n.deleteShader(_),n.deleteShader(S),v=new Qa(n,p),w=ax(n,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(p,Kg)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}let xx=0;class vx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new yx(t),e.set(t,i)),i}}class yx{constructor(t){this.id=xx++,this.code=t,this.usedTimes=0}}function _x(a){return a===Nn||a===ja||a===tr}function Mx(a,t,e,i,n,s){const o=new Yh,r=new vx,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,P,C,L,F){const B=C.fog,I=L.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=t.get(v.envMap||k,D),tt=d[v.type];let X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&qt("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));const Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,st=Q!==void 0?Q.length:0;let Ct=0;I.morphAttributes.position!==void 0&&(Ct=1),I.morphAttributes.normal!==void 0&&(Ct=2),I.morphAttributes.color!==void 0&&(Ct=3);let Wt,$,bt,Pt;if(tt){const wt=Ni[tt];Wt=wt.vertexShader,$=wt.fragmentShader}else{Wt=v.vertexShader,$=v.fragmentShader;const wt=r.getVertexShaderStage(v),ye=r.getFragmentShaderStage(v);r.update(v,wt,ye),bt=wt.id,Pt=ye.id}const Vt=a.getRenderTarget(),St=a.state.buffers.depth.getReversed(),Gt=L.isInstancedMesh===!0,Ee=L.isBatchedMesh===!0,Xt=!!v.map,ne=!!v.matcap,re=!!O,it=re&&O.isPMREMTexture===!0,pt=!!v.aoMap,ut=!!v.lightMap,Rt=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,jt=!!v.displacementMap,Ot=!!v.emissiveMap,oe=!!v.metalnessMap,le=!!v.roughnessMap,ge=v.anisotropy>0,z=v.clearcoat>0,Ue=v.diffuseRoughness>0,se=v.dispersion>0,be=v.retroreflectivity>0,vt=v.iridescence>0,Le=v.sheen>0,Ht=v.transmission>0,Kt=ge&&!!v.anisotropyMap,R=z&&!!v.clearcoatMap,T=z&&!!v.clearcoatNormalMap,H=z&&!!v.clearcoatRoughnessMap,rt=Ue&&!!v.diffuseRoughnessMap,j=vt&&!!v.iridescenceMap,dt=vt&&!!v.iridescenceThicknessMap,yt=Le&&!!v.sheenColorMap,K=Le&&!!v.sheenRoughnessMap,Z=!!v.specularMap,mt=!!v.specularColorMap,N=!!v.specularIntensityMap,J=Ht&&!!v.transmissionMap,Y=Ht&&!!v.thicknessMap,gt=!!v.gradientMap,lt=!!v.alphaMap,ft=v.alphaTest>0,Ft=!!v.alphaHash,ee=!!v.extensions;let ot=Ji;v.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(ot=a.toneMapping);const kt=it?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,te={shaderID:tt,shaderType:v.type,shaderName:v.name,vertexShader:Wt,fragmentShader:$,defines:v.defines,customVertexShaderID:bt,customFragmentShaderID:Pt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ee,batchingColor:Ee&&L._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&L.instanceColor!==null,instancingMorph:Gt&&L.morphTexture!==null,outputColorSpace:Vt===null?a.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Xt,matcap:ne,envMap:re,envMapMode:re&&O.mapping,envMapPMREM:it,envMapMaxLod:it?kt.length-1:null,envMapSize:it?kt[0].width:null,aoMap:pt,lightMap:ut,bumpMap:Rt,normalMap:Mt,displacementMap:jt,emissiveMap:Ot,normalMapObjectSpace:Mt&&v.normalMapType===hd,normalMapTangentSpace:Mt&&v.normalMapType===$o,packedNormalMap:Mt&&v.normalMapType===$o&&_x(v.normalMap.format),metalnessMap:oe,roughnessMap:le,anisotropy:ge,anisotropyMap:Kt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:Ue,diffuseRoughnessMap:rt,dispersion:se,retroreflection:be,iridescence:vt,iridescenceMap:j,iridescenceThicknessMap:dt,sheen:Le,sheenColorMap:yt,sheenRoughnessMap:K,specularMap:Z,specularColorMap:mt,specularIntensityMap:N,transmission:Ht,transmissionMap:J,thicknessMap:Y,gradientMap:gt,opaque:v.transparent===!1&&v.blending===cs&&v.alphaToCoverage===!1,alphaMap:lt,alphaTest:ft,alphaHash:Ft,combine:v.combine,mapUv:Xt&&f(v.map.channel),aoMapUv:pt&&f(v.aoMap.channel),lightMapUv:ut&&f(v.lightMap.channel),bumpMapUv:Rt&&f(v.bumpMap.channel),normalMapUv:Mt&&f(v.normalMap.channel),displacementMapUv:jt&&f(v.displacementMap.channel),emissiveMapUv:Ot&&f(v.emissiveMap.channel),metalnessMapUv:oe&&f(v.metalnessMap.channel),roughnessMapUv:le&&f(v.roughnessMap.channel),anisotropyMapUv:Kt&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(v.sheenRoughnessMap.channel),specularMapUv:Z&&f(v.specularMap.channel),specularColorMapUv:mt&&f(v.specularColorMap.channel),specularIntensityMapUv:N&&f(v.specularIntensityMap.channel),transmissionMapUv:J&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:lt&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Mt||ge),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Xt||lt),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Ct,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.filter(wt=>wt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:a.shadowMap.enabled&&P.length>0,shadowMapType:a.shadowMap.type,toneMapping:ot,decodeVideoTexture:Xt&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===_e,decodeVideoTextureEmissive:Ot&&v.emissiveMap.isVideoTexture===!0&&ue.getTransfer(v.emissiveMap.colorSpace)===_e,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ai,flipSided:v.side===ui,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ee&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&v.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function x(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)w.push(P),w.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(w,v),g(w,v),w.push(a.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){const w=d[v.type];let P;if(w){const C=Ni[w];P=Gf.clone(C.uniforms)}else P=v.uniforms;return P}function M(v,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new gx(a,w,v,n),c.push(P),h.set(w,P)),P}function _(v){if(--v.usedTimes===0){const w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){r.remove(v)}function b(){r.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:b}}function bx(){let a=new WeakMap;function t(o){return a.has(o)}function e(o){let r=a.get(o);return r===void 0&&(r={},a.set(o,r)),r}function i(o){a.delete(o)}function n(o,r,l){a.get(o)[r]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Sx(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.materialVariant!==t.materialVariant?a.materialVariant-t.materialVariant:a.z!==t.z?a.z-t.z:a.id-t.id}function Qc(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function jc(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function r(d,f,p,x,m,g){let y=a[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},a[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);const M=r(d,f,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function c(d,f,p,x,m,g){const y=r(d,f,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||Sx),i.length>1&&i.sort(f||Qc),n.length>1&&n.sort(f||Qc)}function u(){for(let d=t,f=a.length;d<f;d++){const p=a[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function wx(){let a=new WeakMap;function t(i,n){const s=a.get(i);let o;return s===void 0?(o=new jc,a.set(i,[o])):n>=s.length?(o=new jc,s.push(o)):o=s[n],o}function e(){a=new WeakMap}return{get:t,dispose:e}}function Tx(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new At};break;case"SpotLight":e={position:new A,direction:new A,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new A,halfWidth:new A,halfHeight:new A};break}return a[t.id]=e,e}}}function Ex(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let Ax=0;function Rx(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Cx(a){const t=new Tx,e=Ex(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);const n=new A,s=new de,o=new de;function r(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,y=0,M=0,_=0,S=0,b=0,v=0,w=0,P=0,C=0;c.sort(Rx);for(let F=0,B=c.length;F<B;F++){const I=c[F],k=I.color,D=I.intensity,O=I.distance;let tt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Nn?tt=I.shadow.map.texture:tt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*D,u+=k.g*D,d+=k.b*D;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],D);C++}else if(I.isSunLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Q=I.shadow,st=e.get(I);st.shadowIntensity=Q.intensity,st.shadowBias=Q.bias,st.shadowNormalBias=Q.normalBias,st.shadowRadius=Q.radius,st.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[p]=st,i.sunShadowMap[p]=tt;const Ct=Q.getViewportCount();for(let Wt=0;Wt<Ct;Wt++)i.sunShadowMatrix[x+Wt]=Q.getMatrix(Wt),i.sunShadowCascade[x+Wt]=Q._cascadeData[Wt];x+=Ct,p++}i.sun[f]=X,f++}else if(I.isDirectionalLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Q=I.shadow,st=e.get(I);st.shadowIntensity=Q.intensity,st.shadowBias=Q.bias,st.shadowNormalBias=Q.normalBias,st.shadowRadius=Q.radius,st.shadowMapSize=Q.mapSize,i.directionalShadow[m]=st,i.directionalShadowMap[m]=tt,i.directionalShadowMatrix[m]=I.shadow.matrix,S++}i.directional[m]=X,m++}else if(I.isSpotLight){const X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(k).multiplyScalar(D),X.distance=O,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[y]=X;const Q=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,Q.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[y]=Q.matrix,I.castShadow){const st=e.get(I);st.shadowIntensity=Q.intensity,st.shadowBias=Q.bias,st.shadowNormalBias=Q.normalBias,st.shadowRadius=Q.radius,st.shadowMapSize=Q.mapSize,i.spotShadow[y]=st,i.spotShadowMap[y]=tt,v++}y++}else if(I.isRectAreaLight){const X=t.get(I);X.color.copy(k).multiplyScalar(D),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=X,M++}else if(I.isPointLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const Q=I.shadow,st=e.get(I);st.shadowIntensity=Q.intensity,st.shadowBias=Q.bias,st.shadowNormalBias=Q.normalBias,st.shadowRadius=Q.radius,st.shadowMapSize=Q.mapSize,st.shadowCameraNear=Q.camera.near,st.shadowCameraFar=Q.camera.far,i.pointShadow[g]=st,i.pointShadowMap[g]=tt,i.pointShadowMatrix[g]=I.shadow.matrix,b++}i.point[g]=X,g++}else if(I.isHemisphereLight){const X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(D),X.groundColor.copy(I.groundColor).multiplyScalar(D),i.hemi[_]=X,_++}}M>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const L=i.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==M||L.hemiLength!==_||L.numSunShadows!==p||L.numDirectionalShadows!==S||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==w||L.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=y,L.rectAreaLength=M,L.hemiLength=_,L.numSunShadows=p,L.numDirectionalShadows=S,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=w,L.numLightProbes=C,i.version=Ax++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){const _=c[y];if(_.isSunLight){const S=i.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),u++}else if(_.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),d++}else if(_.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const S=i.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const S=i.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:r,setupView:l,state:i}}function th(a){const t=new Cx(a),e=[],i=[],n=[];function s(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function r(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:r}}function Px(a){let t=new WeakMap;function e(n,s=0){const o=t.get(n);let r;return o===void 0?(r=new th(a),t.set(n,[r])):s>=o.length?(r=new th(a),o.push(r)):r=o[s],r}function i(){t=new WeakMap}return{get:e,dispose:i}}const Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`,Dx=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],Nx=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],eh=new de,Ls=new A,eo=new A;function Ux(a,t,e){let i=new ea;const n=new ct,s=new ct,o=new Ce,r=new qf,l=new Yf,c={},h=e.maxTextureSize,u={[In]:ui,[ui]:In,[ai]:ai},d=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Lx,fragmentShader:Ix}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new De;p.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Yt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let g=this.type;this.render=function(b,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===lo&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);const P=a.getRenderTarget(),C=a.getActiveCubeFace(),L=a.getActiveMipmapLevel(),F=a.state;F.setBlending(ls),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const B=g!==this.type;B&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=b.length;I<k;I++){const D=b[I],O=D.shadow;if(O===void 0){qt("WebGLShadowMap:",D,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);const tt=O.getFrameExtents();n.multiply(tt),s.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/tt.x),n.x=s.x*tt.x,O.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/tt.y),n.y=s.y*tt.y,O.mapSize.y=s.y));const X=a.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===zs){if(D.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Fi(n.x,n.y,{format:Nn,type:Bi,minFilter:ri,magFilter:ri,generateMipmaps:!1}),O.map.texture.name=D.name+".shadowMap",O.map.depthTexture=new fs(n.x,n.y,Pi),O.map.depthTexture.name=D.name+".shadowMapDepth",O.map.depthTexture.format=gn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=je,O.map.depthTexture.magFilter=je}else D.isPointLight?(O.map=new El(n.x),O.map.depthTexture=new nu(n.x,ki)):(O.map=new Fi(n.x,n.y),O.map.depthTexture=new fs(n.x,n.y,ki)),O.map.depthTexture.name=D.name+".shadowMap",O.map.depthTexture.format=gn,this.type===Bs?(O.map.depthTexture.compareFunction=X?Vh:Bh,O.map.depthTexture.minFilter=ri,O.map.depthTexture.magFilter=ri):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=je,O.map.depthTexture.magFilter=je);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);const Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();D.isPointLight!==!0&&O.updateMatrices(D,w);const st=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let Ct=0;Ct<Q;Ct++){const Wt=O.getCamera(Ct);if(D.isPointLight){const $=O.camera,bt=O.matrix,Pt=D.distance||$.far;Pt!==$.far&&($.far=Pt,$.updateProjectionMatrix()),Ls.setFromMatrixPosition(D.matrixWorld),$.position.copy(Ls),eo.copy($.position),eo.add(Dx[Ct]),$.up.copy(Nx[Ct]),$.lookAt(eo),$.updateMatrixWorld(),bt.makeTranslation(-Ls.x,-Ls.y,-Ls.z),eh.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(eh,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)a.setRenderTarget(O.map,Ct),a.clear();else{Ct===0&&(a.setRenderTarget(O.map),a.clear());const $=O.getViewport(Ct);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),F.viewport(o)}i=O.getFrustum(Ct),_(v,w,Wt,D,st,this.type)}O.isPointLightShadow!==!0&&this.type===zs&&y(O,w),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,a.setRenderTarget(P,C,L)};function y(b,v){const w=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Fi(n.x,n.y,{format:Nn,type:Bi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,a.setRenderTarget(b.mapPass),a.clear(),a.renderBufferDirect(v,null,w,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,a.setRenderTarget(b.map),a.clear(),a.renderBufferDirect(v,null,w,f,x,null)}function M(b,v,w,P){let C=null;const L=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)C=L;else if(C=w.isPointLight===!0?l:r,a.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const F=C.uuid,B=v.uuid;let I=c[F];I===void 0&&(I={},c[F]=I);let k=I[B];k===void 0&&(k=C.clone(),I[B]=k,v.addEventListener("dispose",S)),C=k}if(C.visible=v.visible,C.wireframe=v.wireframe,P===zs?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const F=a.properties.get(C);F.light=w}return C}function _(b,v,w,P,C,L){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===zs)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const I=t.update(b),k=b.material;if(Array.isArray(k)){const D=I.groups;for(let O=0,tt=D.length;O<tt;O++){const X=D[O],Q=k[X.materialIndex];if(Q&&Q.visible){const st=M(b,Q,P,L);b.onBeforeShadow(a,b,v,w,I,st,X),a.renderBufferDirect(w,null,I,st,b,X),b.onAfterShadow(a,b,v,w,I,st,X)}}}else if(k.visible){const D=M(b,k,P,L);b.onBeforeShadow(a,b,v,w,I,D,null),a.renderBufferDirect(w,null,I,D,b,null),b.onAfterShadow(a,b,v,w,I,D,null)}}const B=b.children;for(let I=0,k=B.length;I<k;I++)_(B[I],v,w,P,C,L)}function S(b){b.target.removeEventListener("dispose",S);for(const w in c){const P=c[w],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function zx(a,t){function e(){let N=!1;const J=new Ce;let Y=null;const gt=new Ce(0,0,0,0);return{setMask:function(lt){Y!==lt&&!N&&(a.colorMask(lt,lt,lt,lt),Y=lt)},setLocked:function(lt){N=lt},setClear:function(lt,ft,Ft,ee,ot){ot===!0&&(lt*=ee,ft*=ee,Ft*=ee),J.set(lt,ft,Ft,ee),gt.equals(J)===!1&&(a.clearColor(lt,ft,Ft,ee),gt.copy(J))},reset:function(){N=!1,Y=null,gt.set(-1,0,0,0)}}}function i(){let N=!1,J=!1,Y=null,gt=null,lt=null;return{setReversed:function(ft){if(J!==ft){const Ft=t.get("EXT_clip_control");ft?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),J=ft;const ee=lt;lt=null,this.setClear(ee)}},getReversed:function(){return J},setTest:function(ft){ft?St(a.DEPTH_TEST):Gt(a.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!N&&(a.depthMask(ft),Y=ft)},setFunc:function(ft){if(J&&(ft=_d[ft]),gt!==ft){switch(ft){case co:a.depthFunc(a.NEVER);break;case ho:a.depthFunc(a.ALWAYS);break;case uo:a.depthFunc(a.LESS);break;case Ks:a.depthFunc(a.LEQUAL);break;case fo:a.depthFunc(a.EQUAL);break;case po:a.depthFunc(a.GEQUAL);break;case mo:a.depthFunc(a.GREATER);break;case go:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}gt=ft}},setLocked:function(ft){N=ft},setClear:function(ft){lt!==ft&&(lt=ft,J&&(ft=1-ft),a.clearDepth(ft))},reset:function(){N=!1,Y=null,gt=null,lt=null,J=!1}}}function n(){let N=!1,J=null,Y=null,gt=null,lt=null,ft=null,Ft=null,ee=null,ot=null;return{setTest:function(kt){N||(kt?St(a.STENCIL_TEST):Gt(a.STENCIL_TEST))},setMask:function(kt){J!==kt&&!N&&(a.stencilMask(kt),J=kt)},setFunc:function(kt,te,wt){(Y!==kt||gt!==te||lt!==wt)&&(a.stencilFunc(kt,te,wt),Y=kt,gt=te,lt=wt)},setOp:function(kt,te,wt){(ft!==kt||Ft!==te||ee!==wt)&&(a.stencilOp(kt,te,wt),ft=kt,Ft=te,ee=wt)},setLocked:function(kt){N=kt},setClear:function(kt){ot!==kt&&(a.clearStencil(kt),ot=kt)},reset:function(){N=!1,J=null,Y=null,gt=null,lt=null,ft=null,Ft=null,ee=null,ot=null}}}const s=new e,o=new i,r=new n;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,S=null,b=null,v=null,w=new At(0,0,0),P=0,C=!1,L=null,F=null,B=null,I=null,k=null;const D=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,tt=0;const X=a.getParameter(a.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=tt>=2);let Q=null,st={};const Ct=a.getParameter(a.SCISSOR_BOX),Wt=a.getParameter(a.VIEWPORT),$=new Ce().fromArray(Ct),bt=new Ce().fromArray(Wt);function Pt(N,J,Y,gt){const lt=new Uint8Array(4),ft=a.createTexture();a.bindTexture(N,ft),a.texParameteri(N,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(N,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ft=0;Ft<Y;Ft++)N===a.TEXTURE_3D||N===a.TEXTURE_2D_ARRAY?a.texImage3D(J,0,a.RGBA,1,1,gt,0,a.RGBA,a.UNSIGNED_BYTE,lt):a.texImage2D(J+Ft,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,lt);return ft}const Vt={};Vt[a.TEXTURE_2D]=Pt(a.TEXTURE_2D,a.TEXTURE_2D,1),Vt[a.TEXTURE_CUBE_MAP]=Pt(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[a.TEXTURE_2D_ARRAY]=Pt(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Vt[a.TEXTURE_3D]=Pt(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),St(a.DEPTH_TEST),o.setFunc(Ks),Rt(!1),Mt(Gl),St(a.CULL_FACE),pt(ls);function St(N){h[N]!==!0&&(a.enable(N),h[N]=!0)}function Gt(N){h[N]!==!1&&(a.disable(N),h[N]=!1)}function Ee(N,J){return d[N]!==J?(a.bindFramebuffer(N,J),d[N]=J,N===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=J),N===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=J),!0):!1}function Xt(N,J){let Y=p,gt=!1;if(N){Y=f.get(J),Y===void 0&&(Y=[],f.set(J,Y));const lt=N.textures;if(Y.length!==lt.length||Y[0]!==a.COLOR_ATTACHMENT0){for(let ft=0,Ft=lt.length;ft<Ft;ft++)Y[ft]=a.COLOR_ATTACHMENT0+ft;Y.length=lt.length,gt=!0}}else Y[0]!==a.BACK&&(Y[0]=a.BACK,gt=!0);gt&&a.drawBuffers(Y)}function ne(N){return x!==N?(a.useProgram(N),x=N,!0):!1}const re={[as]:a.FUNC_ADD,[Hu]:a.FUNC_SUBTRACT,[Wu]:a.FUNC_REVERSE_SUBTRACT};re[Xu]=a.MIN,re[qu]=a.MAX;const it={[Yu]:a.ZERO,[$u]:a.ONE,[Ku]:a.SRC_COLOR,[wh]:a.SRC_ALPHA,[ed]:a.SRC_ALPHA_SATURATE,[ju]:a.DST_COLOR,[Ju]:a.DST_ALPHA,[Zu]:a.ONE_MINUS_SRC_COLOR,[Th]:a.ONE_MINUS_SRC_ALPHA,[td]:a.ONE_MINUS_DST_COLOR,[Qu]:a.ONE_MINUS_DST_ALPHA,[id]:a.CONSTANT_COLOR,[nd]:a.ONE_MINUS_CONSTANT_COLOR,[sd]:a.CONSTANT_ALPHA,[ad]:a.ONE_MINUS_CONSTANT_ALPHA};function pt(N,J,Y,gt,lt,ft,Ft,ee,ot,kt){if(N===ls){m===!0&&(Gt(a.BLEND),m=!1);return}if(m===!1&&(St(a.BLEND),m=!0),N!==Gu){if(N!==g||kt!==C){if((y!==as||S!==as)&&(a.blendEquation(a.FUNC_ADD),y=as,S=as),kt)switch(N){case cs:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case dn:a.blendFunc(a.ONE,a.ONE);break;case Hl:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Wl:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:me("WebGLState: Invalid blending: ",N);break}else switch(N){case cs:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case dn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Hl:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",N);break}M=null,_=null,b=null,v=null,w.set(0,0,0),P=0,g=N,C=kt}return}lt=lt||J,ft=ft||Y,Ft=Ft||gt,(J!==y||lt!==S)&&(a.blendEquationSeparate(re[J],re[lt]),y=J,S=lt),(Y!==M||gt!==_||ft!==b||Ft!==v)&&(a.blendFuncSeparate(it[Y],it[gt],it[ft],it[Ft]),M=Y,_=gt,b=ft,v=Ft),(ee.equals(w)===!1||ot!==P)&&(a.blendColor(ee.r,ee.g,ee.b,ot),w.copy(ee),P=ot),g=N,C=!1}function ut(N,J){N.side===ai?Gt(a.CULL_FACE):St(a.CULL_FACE);let Y=N.side===ui;J&&(Y=!Y),Rt(Y),N.blending===cs&&N.transparent===!1?pt(ls):pt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const gt=N.stencilWrite;r.setTest(gt),gt&&(r.setMask(N.stencilWriteMask),r.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),r.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?St(a.SAMPLE_ALPHA_TO_COVERAGE):Gt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(N){L!==N&&(N?a.frontFace(a.CW):a.frontFace(a.CCW),L=N)}function Mt(N){N!==Bu?(St(a.CULL_FACE),N!==F&&(N===Gl?a.cullFace(a.BACK):N===Vu?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Gt(a.CULL_FACE),F=N}function jt(N){N!==B&&(O&&a.lineWidth(N),B=N)}function Ot(N,J,Y){N?(St(a.POLYGON_OFFSET_FILL),(I!==J||k!==Y)&&(I=J,k=Y,o.getReversed()&&(J=-J,Y=-Y),a.polygonOffset(J,Y))):Gt(a.POLYGON_OFFSET_FILL)}function oe(N){N?St(a.SCISSOR_TEST):Gt(a.SCISSOR_TEST)}function le(N){N===void 0&&(N=a.TEXTURE0+D-1),Q!==N&&(a.activeTexture(N),Q=N)}function ge(N,J,Y){Y===void 0&&(Q===null?Y=a.TEXTURE0+D-1:Y=Q);let gt=st[Y];gt===void 0&&(gt={type:void 0,texture:void 0},st[Y]=gt),(gt.type!==N||gt.texture!==J)&&(Q!==Y&&(a.activeTexture(Y),Q=Y),a.bindTexture(N,J||Vt[N]),gt.type=N,gt.texture=J)}function z(){const N=st[Q];N!==void 0&&N.type!==void 0&&(a.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ue(){try{a.compressedTexImage2D(...arguments)}catch(N){me("WebGLState:",N)}}function se(){try{a.compressedTexImage3D(...arguments)}catch(N){me("WebGLState:",N)}}function be(){try{a.texSubImage2D(...arguments)}catch(N){me("WebGLState:",N)}}function vt(){try{a.texSubImage3D(...arguments)}catch(N){me("WebGLState:",N)}}function Le(){try{a.compressedTexSubImage2D(...arguments)}catch(N){me("WebGLState:",N)}}function Ht(){try{a.compressedTexSubImage3D(...arguments)}catch(N){me("WebGLState:",N)}}function Kt(){try{a.texStorage2D(...arguments)}catch(N){me("WebGLState:",N)}}function R(){try{a.texStorage3D(...arguments)}catch(N){me("WebGLState:",N)}}function T(){try{a.texImage2D(...arguments)}catch(N){me("WebGLState:",N)}}function H(){try{a.texImage3D(...arguments)}catch(N){me("WebGLState:",N)}}function rt(N){return u[N]!==void 0?u[N]:a.getParameter(N)}function j(N,J){u[N]!==J&&(a.pixelStorei(N,J),u[N]=J)}function dt(N){$.equals(N)===!1&&(a.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function yt(N){bt.equals(N)===!1&&(a.viewport(N.x,N.y,N.z,N.w),bt.copy(N))}function K(N,J){let Y=c.get(J);Y===void 0&&(Y=new WeakMap,c.set(J,Y));let gt=Y.get(N);gt===void 0&&(gt=a.getUniformBlockIndex(J,N.name),a.uniformBlockBinding(J,gt,gt),Y.set(N,gt))}function Z(N,J,Y){const lt=c.get(J).get(N);l[lt]!==Y&&(a.bindBufferBase(a.UNIFORM_BUFFER,lt,Y),l[lt]=Y)}function mt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),o.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,st={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,S=null,b=null,v=null,w=new At(0,0,0),P=0,C=!1,L=null,F=null,B=null,I=null,k=null,$.set(0,0,a.canvas.width,a.canvas.height),bt.set(0,0,a.canvas.width,a.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:St,disable:Gt,bindFramebuffer:Ee,drawBuffers:Xt,useProgram:ne,setBlending:pt,setMaterial:ut,setFlipSided:Rt,setCullFace:Mt,setLineWidth:jt,setPolygonOffset:Ot,setScissorTest:oe,activeTexture:le,bindTexture:ge,unbindTexture:z,compressedTexImage2D:Ue,compressedTexImage3D:se,texImage2D:T,texImage3D:H,pixelStorei:j,getParameter:rt,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:Kt,texStorage3D:R,texSubImage2D:be,texSubImage3D:vt,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ht,scissor:dt,viewport:yt,reset:mt}}function Ox(a,t,e,i,n,s,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):nr("canvas")}function y(R,T,H){let rt=1;const j=Kt(R);if((j.width>H||j.height>H)&&(rt=H/Math.max(j.width,j.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const dt=Math.floor(rt*j.width),yt=Math.floor(rt*j.height);d===void 0&&(d=g(dt,yt));const K=T?g(dt,yt):d;return K.width=dt,K.height=yt,K.getContext("2d").drawImage(R,0,0,dt,yt),qt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+dt+"x"+yt+")."),K}else return"data"in R&&qt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function M(R){return R.generateMipmaps}function _(R){a.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?a.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function b(R,T,H,rt,j,dt=!1){if(R!==null){if(a[R]!==void 0)return a[R];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;rt&&(yt=t.get("EXT_texture_norm16"),yt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===a.RED&&(H===a.FLOAT&&(K=a.R32F),H===a.HALF_FLOAT&&(K=a.R16F),H===a.UNSIGNED_BYTE&&(K=a.R8),H===a.UNSIGNED_SHORT&&yt&&(K=yt.R16_EXT),H===a.SHORT&&yt&&(K=yt.R16_SNORM_EXT)),T===a.RED_INTEGER&&(H===a.UNSIGNED_BYTE&&(K=a.R8UI),H===a.UNSIGNED_SHORT&&(K=a.R16UI),H===a.UNSIGNED_INT&&(K=a.R32UI),H===a.BYTE&&(K=a.R8I),H===a.SHORT&&(K=a.R16I),H===a.INT&&(K=a.R32I)),T===a.RG&&(H===a.FLOAT&&(K=a.RG32F),H===a.HALF_FLOAT&&(K=a.RG16F),H===a.UNSIGNED_BYTE&&(K=a.RG8),H===a.UNSIGNED_SHORT&&yt&&(K=yt.RG16_EXT),H===a.SHORT&&yt&&(K=yt.RG16_SNORM_EXT)),T===a.RG_INTEGER&&(H===a.UNSIGNED_BYTE&&(K=a.RG8UI),H===a.UNSIGNED_SHORT&&(K=a.RG16UI),H===a.UNSIGNED_INT&&(K=a.RG32UI),H===a.BYTE&&(K=a.RG8I),H===a.SHORT&&(K=a.RG16I),H===a.INT&&(K=a.RG32I)),T===a.RGB_INTEGER&&(H===a.UNSIGNED_BYTE&&(K=a.RGB8UI),H===a.UNSIGNED_SHORT&&(K=a.RGB16UI),H===a.UNSIGNED_INT&&(K=a.RGB32UI),H===a.BYTE&&(K=a.RGB8I),H===a.SHORT&&(K=a.RGB16I),H===a.INT&&(K=a.RGB32I)),T===a.RGBA_INTEGER&&(H===a.UNSIGNED_BYTE&&(K=a.RGBA8UI),H===a.UNSIGNED_SHORT&&(K=a.RGBA16UI),H===a.UNSIGNED_INT&&(K=a.RGBA32UI),H===a.BYTE&&(K=a.RGBA8I),H===a.SHORT&&(K=a.RGBA16I),H===a.INT&&(K=a.RGBA32I)),T===a.RGB&&(H===a.UNSIGNED_SHORT&&yt&&(K=yt.RGB16_EXT),H===a.SHORT&&yt&&(K=yt.RGB16_SNORM_EXT),H===a.UNSIGNED_INT_5_9_9_9_REV&&(K=a.RGB9_E5),H===a.UNSIGNED_INT_10F_11F_11F_REV&&(K=a.R11F_G11F_B10F)),T===a.RGBA){const Z=dt?ir:ue.getTransfer(j);H===a.FLOAT&&(K=a.RGBA32F),H===a.HALF_FLOAT&&(K=a.RGBA16F),H===a.UNSIGNED_BYTE&&(K=Z===_e?a.SRGB8_ALPHA8:a.RGBA8),H===a.UNSIGNED_SHORT&&yt&&(K=yt.RGBA16_EXT),H===a.SHORT&&yt&&(K=yt.RGBA16_SNORM_EXT),H===a.UNSIGNED_SHORT_4_4_4_4&&(K=a.RGBA4),H===a.UNSIGNED_SHORT_5_5_5_1&&(K=a.RGB5_A1)}return(K===a.R16F||K===a.R32F||K===a.RG16F||K===a.RG32F||K===a.RGBA16F||K===a.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(R,T){let H;return R?T===null||T===ki||T===ds?H=a.DEPTH24_STENCIL8:T===Pi?H=a.DEPTH32F_STENCIL8:T===Js&&(H=a.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ki||T===ds?H=a.DEPTH_COMPONENT24:T===Pi?H=a.DEPTH_COMPONENT32F:T===Js&&(H=a.DEPTH_COMPONENT16),H}function w(R,T){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==je&&R.minFilter!==ri?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function P(R){const T=new WeakRef(R);i.get(R).__ref=T,p.add(T),x.register(R,T,T)}function C(R){const T=i.get(R).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function L(R){B(R.target)}function F(R){I(R.target)}function B(R){R.removeEventListener("dispose",L),C(R),D(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",F),C(R),tt(R)}function k(){for(const R of p){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):B(T))}p.clear(),u.clear()}function D(R){const T=i.get(R);if(T.__webglInit===void 0)return;const H=R.source,rt=f.get(H);if(rt){const j=rt[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(R),Object.keys(rt).length===0&&f.delete(H)}i.remove(R)}function O(R){const T=i.get(R);a.deleteTexture(T.__webglTexture);const H=R.source,rt=f.get(H);delete rt[T.__cacheKey],o.memory.textures--}function tt(R){const T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const H=R.depthTexture;if(H&&H.renderTarget===R&&B(H),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let dt=0;dt<T.__webglFramebuffer[j].length;dt++)a.deleteFramebuffer(T.__webglFramebuffer[j][dt]);else a.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)a.deleteFramebuffer(T.__webglFramebuffer[j]);else a.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&a.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&a.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&a.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const rt=R.textures;for(let j=0,dt=rt.length;j<dt;j++){const yt=i.get(rt[j]);yt.__webglTexture&&(a.deleteTexture(yt.__webglTexture),o.memory.textures--),i.remove(rt[j])}i.remove(R)}let X=0;function Q(){X=0}function st(){return X}function Ct(R){X=R}function Wt(){const R=X;return R>=n.maxTextures&&qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,R}function $(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function bt(R,T){const H=i.get(R);if(R.isVideoTexture&&Le(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const rt=R.image;if(rt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(H,R,T);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,H.__webglTexture,a.TEXTURE0+T)}function Pt(R,T){const H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ut(H,R,T);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(a.TEXTURE_2D_ARRAY,H.__webglTexture,a.TEXTURE0+T)}function Vt(R,T){const H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){ut(H,R,T);return}e.bindTexture(a.TEXTURE_3D,H.__webglTexture,a.TEXTURE0+T)}function St(R,T){const H=i.get(R);if(R.version>0&&H.__version!==R.version){Rt(H,R,T);return}e.bindTexture(a.TEXTURE_CUBE_MAP,H.__webglTexture,a.TEXTURE0+T)}const Gt={[Dn]:a.REPEAT,[Ui]:a.CLAMP_TO_EDGE,[xo]:a.MIRRORED_REPEAT},Ee={[je]:a.NEAREST,[ld]:a.NEAREST_MIPMAP_NEAREST,[ca]:a.NEAREST_MIPMAP_LINEAR,[ri]:a.LINEAR,[Er]:a.LINEAR_MIPMAP_NEAREST,[fn]:a.LINEAR_MIPMAP_LINEAR},Xt={[dd]:a.NEVER,[Gh]:a.ALWAYS,[fd]:a.LESS,[Bh]:a.LEQUAL,[pd]:a.EQUAL,[Vh]:a.GEQUAL,[md]:a.GREATER,[gd]:a.NOTEQUAL};function ne(R,T){if(T.type===Pi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ri||T.magFilter===Er||T.magFilter===ca||T.magFilter===fn||T.minFilter===ri||T.minFilter===Er||T.minFilter===ca||T.minFilter===fn)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(R,a.TEXTURE_WRAP_S,Gt[T.wrapS]),a.texParameteri(R,a.TEXTURE_WRAP_T,Gt[T.wrapT]),(R===a.TEXTURE_3D||R===a.TEXTURE_2D_ARRAY)&&a.texParameteri(R,a.TEXTURE_WRAP_R,Gt[T.wrapR]),a.texParameteri(R,a.TEXTURE_MAG_FILTER,Ee[T.magFilter]),a.texParameteri(R,a.TEXTURE_MIN_FILTER,Ee[T.minFilter]),T.compareFunction&&(a.texParameteri(R,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(R,a.TEXTURE_COMPARE_FUNC,Xt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===je||T.minFilter!==ca&&T.minFilter!==fn||T.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");a.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function re(R,T){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",L),P(T));const rt=T.source;let j=f.get(rt);j===void 0&&(j={},f.set(rt,j));const dt=$(T);if(dt!==R.__cacheKey){j[dt]===void 0&&(j[dt]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[dt].usedTimes++;const yt=j[R.__cacheKey];yt!==void 0&&(j[R.__cacheKey].usedTimes--,yt.usedTimes===0&&O(T)),R.__cacheKey=dt,R.__webglTexture=j[dt].texture}return H}function it(R,T,H){return Math.floor(Math.floor(R/H)/T)}function pt(R,T,H,rt){const dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,T.width,T.height,H,rt,T.data);else{dt.sort((N,J)=>N.start-J.start);let yt=0;for(let N=1;N<dt.length;N++){const J=dt[yt],Y=dt[N],gt=J.start+J.count,lt=it(Y.start,T.width,4),ft=it(J.start,T.width,4);Y.start<=gt+1&&lt===ft&&it(Y.start+Y.count-1,T.width,4)===lt?J.count=Math.max(J.count,Y.start+Y.count-J.start):(++yt,dt[yt]=Y)}dt.length=yt+1;const K=e.getParameter(a.UNPACK_ROW_LENGTH),Z=e.getParameter(a.UNPACK_SKIP_PIXELS),mt=e.getParameter(a.UNPACK_SKIP_ROWS);e.pixelStorei(a.UNPACK_ROW_LENGTH,T.width);for(let N=0,J=dt.length;N<J;N++){const Y=dt[N],gt=Math.floor(Y.start/4),lt=Math.ceil(Y.count/4),ft=gt%T.width,Ft=Math.floor(gt/T.width),ee=lt,ot=1;e.pixelStorei(a.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(a.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(a.TEXTURE_2D,0,ft,Ft,ee,ot,H,rt,T.data)}R.clearUpdateRanges(),e.pixelStorei(a.UNPACK_ROW_LENGTH,K),e.pixelStorei(a.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(a.UNPACK_SKIP_ROWS,mt)}}function ut(R,T,H){let rt=a.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=a.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=a.TEXTURE_3D);const j=re(R,T),dt=T.source;e.bindTexture(rt,R.__webglTexture,a.TEXTURE0+H);const yt=i.get(dt);if(dt.version!==yt.__version||j===!0){if(e.activeTexture(a.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ot=ue.getPrimaries(ue.workingColorSpace),kt=T.colorSpace===hn?null:ue.getPrimaries(T.colorSpace),te=T.colorSpace===hn||ot===kt?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment);let Z=y(T.image,!1,n.maxTextureSize);Z=Ht(T,Z);const mt=s.convert(T.format,T.colorSpace),N=s.convert(T.type);let J=b(T.internalFormat,mt,N,T.normalized,T.colorSpace,T.isVideoTexture);ne(rt,T);let Y;const gt=T.mipmaps,lt=T.isVideoTexture!==!0,ft=yt.__version===void 0||j===!0,Ft=dt.dataReady,ee=w(T,Z);if(T.isDepthTexture)J=v(T.format===pn,T.type),ft&&(lt?e.texStorage2D(a.TEXTURE_2D,1,J,Z.width,Z.height):e.texImage2D(a.TEXTURE_2D,0,J,Z.width,Z.height,0,mt,N,null));else if(T.isDataTexture)if(gt.length>0){lt&&ft&&e.texStorage2D(a.TEXTURE_2D,ee,J,gt[0].width,gt[0].height);for(let ot=0,kt=gt.length;ot<kt;ot++)Y=gt[ot],lt?Ft&&e.texSubImage2D(a.TEXTURE_2D,ot,0,0,Y.width,Y.height,mt,N,Y.data):e.texImage2D(a.TEXTURE_2D,ot,J,Y.width,Y.height,0,mt,N,Y.data);T.generateMipmaps=!1}else lt?(ft&&e.texStorage2D(a.TEXTURE_2D,ee,J,Z.width,Z.height),Ft&&pt(T,Z,mt,N)):e.texImage2D(a.TEXTURE_2D,0,J,Z.width,Z.height,0,mt,N,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){lt&&ft&&e.texStorage3D(a.TEXTURE_2D_ARRAY,ee,J,gt[0].width,gt[0].height,Z.depth);for(let ot=0,kt=gt.length;ot<kt;ot++)if(Y=gt[ot],T.format!==zi)if(mt!==null)if(lt){if(Ft)if(T.layerUpdates.size>0){const te=Nc(Y.width,Y.height,T.format,T.type);for(const wt of T.layerUpdates){const ye=Y.data.subarray(wt*te/Y.data.BYTES_PER_ELEMENT,(wt+1)*te/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ot,0,0,wt,Y.width,Y.height,1,mt,ye)}}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,Z.depth,mt,Y.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,ot,J,Y.width,Y.height,Z.depth,0,Y.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Ft&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,Z.depth,mt,N,Y.data):e.texImage3D(a.TEXTURE_2D_ARRAY,ot,J,Y.width,Y.height,Z.depth,0,mt,N,Y.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{lt&&ft&&e.texStorage2D(a.TEXTURE_2D,ee,J,gt[0].width,gt[0].height);for(let ot=0,kt=gt.length;ot<kt;ot++)Y=gt[ot],T.format!==zi?mt!==null?lt?Ft&&e.compressedTexSubImage2D(a.TEXTURE_2D,ot,0,0,Y.width,Y.height,mt,Y.data):e.compressedTexImage2D(a.TEXTURE_2D,ot,J,Y.width,Y.height,0,Y.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Ft&&e.texSubImage2D(a.TEXTURE_2D,ot,0,0,Y.width,Y.height,mt,N,Y.data):e.texImage2D(a.TEXTURE_2D,ot,J,Y.width,Y.height,0,mt,N,Y.data)}else if(T.isDataArrayTexture)if(lt){if(ft&&e.texStorage3D(a.TEXTURE_2D_ARRAY,ee,J,Z.width,Z.height,Z.depth),Ft)if(T.layerUpdates.size>0){const ot=Nc(Z.width,Z.height,T.format,T.type);for(const kt of T.layerUpdates){const te=Z.data.subarray(kt*ot/Z.data.BYTES_PER_ELEMENT,(kt+1)*ot/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,kt,Z.width,Z.height,1,mt,N,te)}T.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,mt,N,Z.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,mt,N,Z.data);else if(T.isData3DTexture)lt?(ft&&e.texStorage3D(a.TEXTURE_3D,ee,J,Z.width,Z.height,Z.depth),Ft&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,mt,N,Z.data)):e.texImage3D(a.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,mt,N,Z.data);else if(T.isFramebufferTexture){if(ft)if(lt)e.texStorage2D(a.TEXTURE_2D,ee,J,Z.width,Z.height);else{let ot=Z.width,kt=Z.height;for(let te=0;te<ee;te++)e.texImage2D(a.TEXTURE_2D,te,J,ot,kt,0,mt,N,null),ot>>=1,kt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in a){const ot=a.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),Z.parentNode!==ot){ot.appendChild(Z),u.add(T),ot.onpaint=kt=>{const te=kt.changedElements;for(const wt of u)te.includes(wt.image)&&(wt.needsUpdate=!0)},ot.requestPaint();return}if(a.texElementImage2D.length===3)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,Z);else{const te=a.RGBA,wt=a.RGBA,ye=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,te,wt,ye,Z)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(gt.length>0){if(lt&&ft){const ot=Kt(gt[0]);e.texStorage2D(a.TEXTURE_2D,ee,J,ot.width,ot.height)}for(let ot=0,kt=gt.length;ot<kt;ot++)Y=gt[ot],lt?Ft&&e.texSubImage2D(a.TEXTURE_2D,ot,0,0,mt,N,Y):e.texImage2D(a.TEXTURE_2D,ot,J,mt,N,Y);T.generateMipmaps=!1}else if(lt){if(ft){const ot=Kt(Z);e.texStorage2D(a.TEXTURE_2D,ee,J,ot.width,ot.height)}Ft&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,mt,N,Z)}else e.texImage2D(a.TEXTURE_2D,0,J,mt,N,Z);M(T)&&T.mipmapsAutoUpdate===!0&&_(rt),yt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Rt(R,T,H){if(T.image.length!==6)return;const rt=re(R,T),j=T.source;e.bindTexture(a.TEXTURE_CUBE_MAP,R.__webglTexture,a.TEXTURE0+H);const dt=i.get(j);if(j.version!==dt.__version||rt===!0){e.activeTexture(a.TEXTURE0+H);const yt=ue.getPrimaries(ue.workingColorSpace),K=T.colorSpace===hn?null:ue.getPrimaries(T.colorSpace),Z=T.colorSpace===hn||yt===K?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const mt=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,J=[];for(let wt=0;wt<6;wt++)!mt&&!N?J[wt]=y(T.image[wt],!0,n.maxCubemapSize):J[wt]=N?T.image[wt].image:T.image[wt],J[wt]=Ht(T,J[wt]);const Y=J[0],gt=s.convert(T.format,T.colorSpace),lt=s.convert(T.type);let ft=b(T.internalFormat,gt,lt,T.normalized,T.colorSpace);const Ft=T.isVideoTexture!==!0,ee=dt.__version===void 0||rt===!0,ot=j.dataReady;let kt=w(T,Y);ne(a.TEXTURE_CUBE_MAP,T);let te;if(T.isDepthTexture){if(ft=v(T.format===pn,T.type),ee)if(Ft)e.texStorage2D(a.TEXTURE_CUBE_MAP,1,ft,Y.width,Y.height);else for(let wt=0;wt<6;wt++)e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ft,Y.width,Y.height,0,gt,lt,null)}else if(mt){Ft&&ee&&e.texStorage2D(a.TEXTURE_CUBE_MAP,kt,ft,Y.width,Y.height);for(let wt=0;wt<6;wt++){te=J[wt].mipmaps;for(let ye=0;ye<te.length;ye++){const We=te[ye];T.format!==zi?gt!==null?Ft?ot&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye,0,0,We.width,We.height,gt,We.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye,ft,We.width,We.height,0,We.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?ot&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye,0,0,We.width,We.height,gt,lt,We.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye,ft,We.width,We.height,0,gt,lt,We.data)}}}else{if(te=T.mipmaps,Ft&&ee){te.length>0&&kt++;const wt=Kt(J[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,kt,ft,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(N){Ft?ot&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,J[wt].width,J[wt].height,gt,lt,J[wt].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ft,J[wt].width,J[wt].height,0,gt,lt,J[wt].data);for(let ye=0;ye<te.length;ye++){const en=te[ye].image[wt].image;Ft?ot&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye+1,0,0,en.width,en.height,gt,lt,en.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye+1,ft,en.width,en.height,0,gt,lt,en.data)}}else{Ft?ot&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,gt,lt,J[wt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ft,gt,lt,J[wt]);for(let ye=0;ye<te.length;ye++){const We=te[ye];Ft?ot&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye+1,0,0,gt,lt,We.image[wt]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye+1,ft,gt,lt,We.image[wt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&_(a.TEXTURE_CUBE_MAP),dt.__version=j.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Mt(R,T,H,rt,j,dt){const yt=s.convert(H.format,H.colorSpace),K=s.convert(H.type),Z=b(H.internalFormat,yt,K,H.normalized,H.colorSpace),mt=i.get(T),N=i.get(H);if(N.__renderTarget=T,!mt.__hasExternalTextures){const J=Math.max(1,T.width>>dt),Y=Math.max(1,T.height>>dt);j===a.TEXTURE_3D||j===a.TEXTURE_2D_ARRAY?e.texImage3D(j,dt,Z,J,Y,T.depth,0,yt,K,null):e.texImage2D(j,dt,Z,J,Y,0,yt,K,null)}e.bindFramebuffer(a.FRAMEBUFFER,R),vt(T)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,rt,j,N.__webglTexture,0,be(T)):(j===a.TEXTURE_2D||j>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,rt,j,N.__webglTexture,dt),e.bindFramebuffer(a.FRAMEBUFFER,null)}function jt(R,T,H){if(a.bindRenderbuffer(a.RENDERBUFFER,R),T.depthBuffer){const rt=T.depthTexture,j=rt&&rt.isDepthTexture?rt.type:null,dt=v(T.stencilBuffer,j),yt=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;vt(T)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,be(T),dt,T.width,T.height):H?a.renderbufferStorageMultisample(a.RENDERBUFFER,be(T),dt,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,dt,T.width,T.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,yt,a.RENDERBUFFER,R)}else{const rt=T.textures;for(let j=0;j<rt.length;j++){const dt=rt[j],yt=s.convert(dt.format,dt.colorSpace),K=s.convert(dt.type),Z=b(dt.internalFormat,yt,K,dt.normalized,dt.colorSpace);vt(T)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,be(T),Z,T.width,T.height):H?a.renderbufferStorageMultisample(a.RENDERBUFFER,be(T),Z,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,Z,T.width,T.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ot(R,T,H){const rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(a.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(T.depthTexture);j.__renderTarget=T;const dt=rt?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||dt.width!==T.width||dt.height!==T.height)&&(dt.width=T.width,dt.height=T.height,T.depthTexture.needsUpdate=!0),rt?St(T.depthTexture,0):bt(T.depthTexture,0);const yt=j.__webglTexture,K=be(T),Z=rt?a.TEXTURE_CUBE_MAP_POSITIVE_X+H:a.TEXTURE_2D,mt=T.depthTexture.format===pn?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(T.depthTexture.format===gn)vt(T)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,mt,Z,yt,0,K):a.framebufferTexture2D(a.FRAMEBUFFER,mt,Z,yt,0);else if(T.depthTexture.format===pn)vt(T)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,mt,Z,yt,0,K):a.framebufferTexture2D(a.FRAMEBUFFER,mt,Z,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(R){const T=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const rt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){const j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",j)};rt.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=rt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let rt=0;rt<6;rt++)Ot(T.__webglFramebuffer[rt],R,rt);else R.texture.mipmaps.length>0?Ot(T.__webglFramebuffer[0],R,0):Ot(T.__webglFramebuffer,R,0);else if(H){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=a.createRenderbuffer(),jt(T.__webglDepthbuffer[rt],R,!1);else{const j=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[rt];a.bindRenderbuffer(a.RENDERBUFFER,dt),a.framebufferRenderbuffer(a.FRAMEBUFFER,j,a.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=a.createRenderbuffer(),jt(T.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,dt),a.framebufferRenderbuffer(a.FRAMEBUFFER,j,a.RENDERBUFFER,dt)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function le(R,T,H){const rt=i.get(R);T!==void 0&&Mt(rt.__webglFramebuffer,R,R.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),H!==void 0&&oe(R)}function ge(R){const T=R.texture,H=i.get(R),rt=i.get(T);R.addEventListener("dispose",F),P(R);const j=R.textures,dt=R.isWebGLCubeRenderTarget===!0,yt=j.length>1;if(yt||(rt.__webglTexture===void 0&&(rt.__webglTexture=a.createTexture()),rt.__version=T.version,o.memory.textures++),dt){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let Z=0;Z<T.mipmaps.length;Z++)H.__webglFramebuffer[K][Z]=a.createFramebuffer()}else H.__webglFramebuffer[K]=a.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)H.__webglFramebuffer[K]=a.createFramebuffer()}else H.__webglFramebuffer=a.createFramebuffer();if(yt)for(let K=0,Z=j.length;K<Z;K++){const mt=i.get(j[K]);mt.__webglTexture===void 0&&(mt.__webglTexture=a.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){H.__webglMultisampledFramebuffer=a.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){const Z=j[K];H.__webglColorRenderbuffer[K]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,H.__webglColorRenderbuffer[K]);const mt=s.convert(Z.format,Z.colorSpace),N=s.convert(Z.type),J=b(Z.internalFormat,mt,N,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),Y=be(R);a.renderbufferStorageMultisample(a.RENDERBUFFER,Y,J,R.width,R.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+K,a.RENDERBUFFER,H.__webglColorRenderbuffer[K])}a.bindRenderbuffer(a.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=a.createRenderbuffer(),jt(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(dt){e.bindTexture(a.TEXTURE_CUBE_MAP,rt.__webglTexture),ne(a.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)Mt(H.__webglFramebuffer[K][Z],R,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else Mt(H.__webglFramebuffer[K],R,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(T)?_(a.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let K=0,Z=j.length;K<Z;K++){const mt=j[K],N=i.get(mt);let J=a.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(J,N.__webglTexture),ne(J,mt),Mt(H.__webglFramebuffer,R,mt,a.COLOR_ATTACHMENT0+K,J,0),M(mt)&&_(J)}e.unbindTexture()}else{let K=a.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(K,rt.__webglTexture),ne(K,T),T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)Mt(H.__webglFramebuffer[Z],R,T,a.COLOR_ATTACHMENT0,K,Z);else Mt(H.__webglFramebuffer,R,T,a.COLOR_ATTACHMENT0,K,0);M(T)?_(K):T.mipmaps.length>0&&a.texParameteri(K,a.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&oe(R)}function z(R){const T=R.textures;for(let H=0,rt=T.length;H<rt;H++){const j=T[H];if(M(j)&&j.mipmapsAutoUpdate===!0){const dt=S(R),yt=i.get(j).__webglTexture;e.bindTexture(dt,yt),_(dt),e.unbindTexture()}}}const Ue=[];function se(R){if(R.samples>0){if(vt(R)===!1){const T=R.textures,H=R.width,rt=R.height;let j=a.COLOR_BUFFER_BIT;const dt=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,yt=i.get(R),K=T.length>1;if(K)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(a.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+mt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,yt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+mt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=a.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=a.STENCIL_BUFFER_BIT)),K){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);const N=i.get(T[mt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,N,0)}a.blitFramebuffer(0,0,H,rt,0,0,H,rt,j,a.NEAREST),l===!0&&(Ue.length=0,Ue.push(a.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ue.push(dt),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),K)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(a.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+mt,a.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);const N=i.get(T[mt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,yt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+mt,a.TEXTURE_2D,N,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const T=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[T])}}}function be(R){return Math.min(n.maxSamples,R.samples)}function vt(R){const T=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Le(R){const T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Ht(R,T){const H=R.colorSpace,rt=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==er&&H!==hn&&(ue.getTransfer(H)===_e?(rt!==zi||j!==gi)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",H)),T}function Kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=Q,this.getTextureUnits=st,this.setTextureUnits=Ct,this.setTexture2D=bt,this.setTexture2DArray=Pt,this.setTexture3D=Vt,this.setTextureCube=St,this.rebindTextures=le,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=vt,this.dispose=k}function Fx(a,t){function e(i,n=hn){let s;const o=ue.getTransfer(n);if(i===gi)return a.UNSIGNED_BYTE;if(i===ll)return a.UNSIGNED_SHORT_4_4_4_4;if(i===cl)return a.UNSIGNED_SHORT_5_5_5_1;if(i===zh)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nh)return a.BYTE;if(i===Uh)return a.SHORT;if(i===Js)return a.UNSIGNED_SHORT;if(i===ol)return a.INT;if(i===ki)return a.UNSIGNED_INT;if(i===Pi)return a.FLOAT;if(i===Bi)return a.HALF_FLOAT;if(i===Fh)return a.ALPHA;if(i===kh)return a.RGB;if(i===zi)return a.RGBA;if(i===gn)return a.DEPTH_COMPONENT;if(i===pn)return a.DEPTH_STENCIL;if(i===hl)return a.RED;if(i===ul)return a.RED_INTEGER;if(i===Nn)return a.RG;if(i===dl)return a.RG_INTEGER;if(i===fl)return a.RGBA_INTEGER;if(i===Ya||i===$a||i===Ka||i===Za)if(o===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$a)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vo||i===yo||i===_o||i===Mo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===vo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_o)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bo||i===So||i===wo||i===To||i===Eo||i===ja||i===Ao)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bo||i===So)return o===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wo)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===To)return s.COMPRESSED_R11_EAC;if(i===Eo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ja)return s.COMPRESSED_RG11_EAC;if(i===Ao)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ro||i===Co||i===Po||i===Lo||i===Io||i===Do||i===No||i===Uo||i===zo||i===Oo||i===Fo||i===ko||i===Bo||i===Vo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ro)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Co)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Po)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lo)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Io)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Do)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===No)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uo)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zo)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oo)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fo)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ko)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bo)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vo)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Go||i===Ho||i===Wo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Go)return o===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ho)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xo||i===qo||i===tr||i===Yo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===qo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ds?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}const kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`;class Vx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new su(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Vi({vertexShader:kx,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gx extends zn{constructor(t,e){super();const i=this;let n=null,s=1,o=null,r="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",m=new Vx,g={},y=e.getContextAttributes();let M=null,_=null;const S=[],b=[],v=new ct;let w=null,P=null;const C=new yi;C.viewport=new Ce;const L=new yi;L.viewport=new Ce;const F=[C,L],B=new tp;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let bt=S[$];return bt===void 0&&(bt=new Dr,S[$]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function($){let bt=S[$];return bt===void 0&&(bt=new Dr,S[$]=bt),bt.getGripSpace()},this.getHand=function($){let bt=S[$];return bt===void 0&&(bt=new Dr,S[$]=bt),bt.getHandSpace()};function D($){const bt=b.indexOf($.inputSource);if(bt===-1)return;const Pt=S[bt];Pt!==void 0&&(Pt.update($.inputSource,$.frame,c||o),Pt.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){n.removeEventListener("select",D),n.removeEventListener("selectstart",D),n.removeEventListener("selectend",D),n.removeEventListener("squeeze",D),n.removeEventListener("squeezestart",D),n.removeEventListener("squeezeend",D),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",tt);for(let $=0;$<S.length;$++){const bt=b[$];bt!==null&&(b[$]=null,S[$].disconnect(bt))}I=null,k=null,m.reset();for(const $ in g)delete g[$];if(t.setRenderTarget(M),f=null,d=null,u=null,n=null,_=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),P!==null){const $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){r=$,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",D),n.addEventListener("selectstart",D),n.addEventListener("selectend",D),n.addEventListener("squeeze",D),n.addEventListener("squeezestart",D),n.addEventListener("squeezeend",D),n.addEventListener("end",O),n.addEventListener("inputsourceschange",tt),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Vt=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=y.stencil?pn:gn,Vt=y.stencil?ds:ki);const Gt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Gt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Fi(d.textureWidth,d.textureHeight,{format:zi,type:gi,depthTexture:new fs(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,Pt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Fi(f.framebufferWidth,f.framebufferHeight,{format:zi,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(r),Wt.setContext(n),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt($){for(let bt=0;bt<$.removed.length;bt++){const Pt=$.removed[bt],Vt=b.indexOf(Pt);Vt>=0&&(b[Vt]=null,S[Vt].disconnect(Pt))}for(let bt=0;bt<$.added.length;bt++){const Pt=$.added[bt];let Vt=b.indexOf(Pt);if(Vt===-1){for(let Gt=0;Gt<S.length;Gt++)if(Gt>=b.length){b.push(Pt),Vt=Gt;break}else if(b[Gt]===null){b[Gt]=Pt,Vt=Gt;break}if(Vt===-1)break}const St=S[Vt];St&&St.connect(Pt)}}function X($,bt){bt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(bt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let bt=$.near,Pt=$.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),B.near=L.near=C.near=bt,B.far=L.far=C.far=Pt,(I!==B.near||k!==B.far)&&(n.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,k=B.far),B.layers.mask=$.layers.mask|6,C.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;const Vt=$.parent,St=B.cameras;X(B,Vt);for(let Gt=0;Gt<St.length;Gt++)X(St[Gt],Vt);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),Q($,B,Vt)};function Q($,bt,Pt){Pt===null?$.matrix.copy(bt.matrixWorld):($.matrix.copy(Pt.matrixWorld),$.matrix.invert(),$.matrix.multiply(bt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(bt.projectionMatrix),$.projectionMatrixInverse.copy(bt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=js*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function($){return g[$]};let st=null;function Ct($,bt){if(h=bt.getViewerPose(c||o),p=bt,h!==null){const Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Vt=!1;Pt.length!==B.cameras.length&&(B.cameras.length=0,Vt=!0);for(let Xt=0;Xt<Pt.length;Xt++){const ne=Pt[Xt];let re=null;if(f!==null)re=f.getViewport(ne);else{const pt=u.getViewSubImage(d,ne);re=pt.viewport,Xt===0&&(t.setRenderTargetTextures(_,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(_))}let it=F[Xt];it===void 0&&(it=new yi,it.layers.enable(Xt),it.viewport=new Ce,F[Xt]=it),it.matrix.fromArray(ne.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ne.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(re.x,re.y,re.width,re.height),Xt===0&&(B.matrix.copy(it.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Vt===!0&&B.cameras.push(it)}const St=n.enabledFeatures;if(St&&St.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const Xt=u.getDepthInformation(Pt[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,n.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Xt=0;Xt<Pt.length;Xt++){const ne=Pt[Xt].camera;if(ne){let re=g[ne];re||(re=new su,g[ne]=re);const it=u.getCameraImage(ne);re.sourceTexture=it}}}}for(let Pt=0;Pt<S.length;Pt++){const Vt=b[Pt],St=S[Pt];Vt!==null&&St!==void 0&&St.update(Vt,bt,c||o)}st&&st($,bt),bt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:bt}),p=null}const Wt=new vu;Wt.setAnimationLoop(Ct),this.setAnimationLoop=function($){st=$},this.dispose=function(){}}}const Hx=new de,Ru=new Jt;Ru.set(-1,0,0,0,1,0,0,0,1);function Wx(a,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,pu(a)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&r(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ui&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ui&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ru),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function r(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ui&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Xx(a,t,e,i){let n={},s={};function o(y,M){const _=M.program;i.uniformBlockBinding(y,_,n[y.id])}function r(y,M){let _=n[y.id];_===void 0&&(p(y),_=l(y),n[y.id]=_,y.addEventListener("dispose",m));const S=M.program;i.updateUBOMapping(y,S);const b=t.render.frame;s[y.id]!==b&&(c(y),s[y.id]=b)}function l(y){const M=a.createBuffer(),_=y.__size,S=y.usage;return a.bindBuffer(a.UNIFORM_BUFFER,M),a.bufferData(a.UNIFORM_BUFFER,_,S),a.bindBuffer(a.UNIFORM_BUFFER,null),M}function c(y){const M=n[y.id],_=y.uniforms,S=y.__cache;a.bindBuffer(a.UNIFORM_BUFFER,M);for(let b=0,v=_.length;b<v;b++){const w=_[b];if(Array.isArray(w))for(let P=0,C=w.length;P<C;P++)h(w[P],b,P,S);else h(w,b,0,S)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function h(y,M,_,S){if(d(y,M,_,S)===!0){const b=y.__offset,v=y.value;if(Array.isArray(v)){let w=0;for(let P=0;P<v.length;P++){const C=v[P],L=x(C,!0);u(C,y.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,b,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function d(y,M,_,S){const b=y.value,v=M+"_"+_;if(Array.isArray(b)){S[v]===void 0&&(S[v]=[]);const w=S[v];let P=!1;for(let C=0;C<b.length;C++)f(b[C],w,C)===!0&&(P=!0);return P}return f(b,S,v)}function f(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{const S=M[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){const M=y.uniforms;let _=0;const S=16;for(let v=0,w=M.length;v<w;v++){const P=Array.isArray(M[v])?M[v]:[M[v]];for(let C=0,L=P.length;C<L;C++){const F=P[C],B=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(M[v])||Array.isArray(F.value);let k=_;for(let O=0,tt=B.length;O<tt;O++){const X=B[O],Q=x(X,I),st=_%S,Ct=st%Q.boundary,Wt=st+Ct;_+=Ct,Wt!==0&&S-Wt<Q.storage&&(_+=S-Wt),O===0&&(k=_),_+=Q.storage}const D=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new D((_-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}const b=_%S;return b>0&&(_+=S-b),y.__size=_,y.__cache={},this}function x(y,M){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){const M=y.target;M.removeEventListener("dispose",m),a.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function g(){for(const y in n)a.deleteBuffer(n[y]);n={},s={}}return{bind:o,update:r,dispose:g}}const qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Di=null;function Yx(){return Di===null&&(Di=new Qh(qx,16,16,Nn,Bi),Di.name="DFG_LUT",Di.minFilter=ri,Di.magFilter=ri,Di.wrapS=Ui,Di.wrapT=Ui,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class $x{constructor(t={}){const{canvas:e=vd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const x=f,m=new Set([fl,dl,ul]),g=new Set([gi,ki,Js,ds,ll,cl]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let S=null,b=null;const v=[],w=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let L=!1,F=null,B=null,I=null,k=null;this._outputColorSpace=Ye;let D=0,O=0,tt=null,X=-1,Q=null;const st=new Ce,Ct=new Ce;let Wt=null;const $=new At(0);let bt=0,Pt=e.width,Vt=e.height,St=1,Gt=null,Ee=null;const Xt=new Ce(0,0,Pt,Vt),ne=new Ce(0,0,Pt,Vt);let re=!1;const it=new ea,pt=new _l;let ut=!1,Rt=!1;const Mt=new de,jt=new A,Ot=new Ce,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function ge(){return tt===null?St:1}let z=i;function Ue(E,U){return e.getContext(E,U)}let se,be,vt,Le,Ht,Kt,R,T,H,rt,j,dt,yt,K,Z,mt,N,J,Y,gt,lt,ft,Ft;try{const E={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${al}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",wt,!1),z===null){const U="webgl2";if(z=Ue(U,E),z===null)throw Ue(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(E){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),me("WebGLRenderer: "+E.message),E}function ee(){se=new Jm(z),se.init(),lt=new Fx(z,se),be=new Bm(z,se,t,lt),vt=new zx(z,se),be.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),B=z.createFramebuffer(),I=z.createFramebuffer(),k=z.createFramebuffer(),Le=new tg(z),Ht=new bx,Kt=new Ox(z,se,vt,Ht,be,lt,Le),R=new Zm(C),T=new ip(z),ft=new Fm(z,T),H=new Qm(z,T,Le,ft),rt=new ig(z,H,T,ft,Le),J=new eg(z,be,Kt),Z=new Vm(Ht),j=new Mx(C,R,se,be,ft,Z),dt=new Wx(C,Ht),yt=new wx,K=new Px(se),N=new Om(C,R,vt,rt,p,l),mt=new Ux(C,rt,be),Ft=new Xx(z,Le,be,vt),Y=new km(z,se,Le),gt=new jm(z,se,Le),Le.programs=j.programs,C.capabilities=be,C.extensions=se,C.properties=Ht,C.renderLists=yt,C.shadowMap=mt,C.state=vt,C.info=Le}x!==gi&&(P=new sg(x,e.width,e.height,r,n,s));const ot=new Gx(C,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E!==void 0&&(St=E,this.setSize(Pt,Vt,!1))},this.getSize=function(E){return E.set(Pt,Vt)},this.setSize=function(E,U,q=!0){if(ot.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=E,Vt=U,e.width=Math.floor(E*St),e.height=Math.floor(U*St),q===!0&&(e.style.width=E+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Pt*St,Vt*St).floor()},this.setDrawingBufferSize=function(E,U,q){Pt=E,Vt=U,St=q,e.width=Math.floor(E*q),e.height=Math.floor(U*q),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===gi){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(st)},this.getViewport=function(E){return E.copy(Xt)},this.setViewport=function(E,U,q,G){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,U,q,G),vt.viewport(st.copy(Xt).multiplyScalar(ge()).round())},this.getScissor=function(E){return E.copy(ne)},this.setScissor=function(E,U,q,G){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,U,q,G),vt.scissor(Ct.copy(ne).multiplyScalar(ge()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(E){vt.setScissorTest(re=E)},this.setOpaqueSort=function(E){Gt=E},this.setTransparentSort=function(E){Ee=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,q=!0){let G=0;if(E){let W=!1;if(tt!==null){const _t=tt.texture.format;W=m.has(_t)}if(W){const _t=tt.texture.type,It=g.has(_t),xt=N.getClearColor(),Et=N.getClearAlpha(),Ut=xt.r,Qt=xt.g,ce=xt.b;It?(y[0]=Ut,y[1]=Qt,y[2]=ce,y[3]=Et,z.clearBufferuiv(z.COLOR,0,y)):(M[0]=Ut,M[1]=Qt,M[2]=ce,M[3]=Et,z.clearBufferiv(z.COLOR,0,M))}else G|=z.COLOR_BUFFER_BIT}U&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),N.dispose(),yt.dispose(),K.dispose(),Kt.dispose(),Ht.dispose(),R.dispose(),rt.dispose(),H.dispose(),ft.dispose(),Ft.dispose(),j.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Il),ot.removeEventListener("sessionend",Dl),vn.stop()};function kt(E){E.preventDefault(),sr("WebGLRenderer: Context Lost."),L=!0}function te(){sr("WebGLRenderer: Context Restored."),L=!1;const E=Le.autoReset,U=mt.enabled,q=mt.autoUpdate,G=mt.needsUpdate,W=mt.type;ee(),Le.autoReset=E,mt.enabled=U,mt.autoUpdate=q,mt.needsUpdate=G,mt.type=W}function wt(E){me("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ye(E){const U=E.target;U.removeEventListener("dispose",ye),We(U)}function We(E){en(E),Ht.remove(E)}function en(E){const U=Ht.get(E).programs;U!==void 0&&(U.forEach(function(q){j.releaseProgram(q)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,q,G,W,_t){U===null&&(U=oe);const It=W.isMesh&&W.matrixWorld.determinantAffine()<0,xt=Ou(E,U,q,G,W);vt.setMaterial(G,It);let Et=q.index,Ut=1;if(G.wireframe===!0){if(Et=H.getWireframeAttribute(q),Et===void 0)return;Ut=2}const Qt=q.drawRange,ce=q.attributes.position;let Dt=Qt.start*Ut,he=(Qt.start+Qt.count)*Ut;_t!==null&&(Dt=Math.max(Dt,_t.start*Ut),he=Math.min(he,(_t.start+_t.count)*Ut)),Et!==null?(Dt=Math.max(Dt,0),he=Math.min(he,Et.count)):ce!=null&&(Dt=Math.max(Dt,0),he=Math.min(he,ce.count));const ze=he-Dt;if(ze<0||ze===1/0)return;ft.setup(W,G,xt,q,Et);let we,Se=Y;if(Et!==null&&(we=T.get(Et),Se=gt,Se.setIndex(we)),W.isMesh)G.wireframe===!0?(vt.setLineWidth(G.wireframeLinewidth*ge()),Se.setMode(z.LINES)):Se.setMode(z.TRIANGLES);else if(W.isLine){let ti=G.linewidth;ti===void 0&&(ti=1),vt.setLineWidth(ti*ge()),W.isLineSegments?Se.setMode(z.LINES):W.isLineLoop?Se.setMode(z.LINE_LOOP):Se.setMode(z.LINE_STRIP)}else W.isPoints?Se.setMode(z.POINTS):W.isSprite&&Se.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Se.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const ti=W._multiDrawStarts,Nt=W._multiDrawCounts,li=W._multiDrawCount,xe=Et?T.get(Et).bytesPerElement:1,yn=Ht.get(G).currentProgram.getUniforms();for(let ei=0;ei<li;ei++)yn.setValue(z,"_gl_DrawID",ei),Se.render(ti[ei]/xe,Nt[ei])}else if(W.isInstancedMesh)Se.renderInstances(Dt,ze,W.count);else if(q.isInstancedBufferGeometry){const ti=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Nt=Math.min(q.instanceCount,ti);Se.renderInstances(Dt,ze,Nt)}else Se.render(Dt,ze)};function Ll(E,U,q,G){F!==null&&E.isNodeMaterial&&F.setObject(G,E),ut===!0&&Z.setState(E,q,!1),E.transparent===!0&&E.side===ai&&E.forceSinglePass===!1?(E.side=ui,E.needsUpdate=!0,_s(E,U,G),E.side=In,E.needsUpdate=!0,_s(E,U,G),E.side=ai):_s(E,U,G)}this.compile=function(E,U,q=null){q===null&&(q=E),F!==null&&F.renderStart(E,U,q),b=K.get(q),b.init(U),w.push(b),q.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),E!==q&&E.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Rt=this.localClippingEnabled,ut=Z.init(this.clippingPlanes,Rt),ut===!0&&Z.setGlobalState(this.clippingPlanes,U),F!==null&&mt.render(b.state.shadowsArray,q,U);const G=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const _t=W.material;if(_t)if(Array.isArray(_t))for(let It=0;It<_t.length;It++){const xt=_t[It];Ll(xt,q,U,W),G.add(xt)}else Ll(_t,q,U,W),G.add(_t)}),b=w.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(E,U,q=null){const G=this.compile(E,U,q);return new Promise(W=>{function _t(){if(G.forEach(function(It){const Et=Ht.get(It).currentProgram;(Et===void 0||Et.isReady())&&G.delete(It)}),G.size===0){W(E);return}setTimeout(_t,10)}se.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let br=null;function Uu(E){br&&br(E)}function Il(){vn.stop()}function Dl(){vn.start()}const vn=new vu;vn.setAnimationLoop(Uu),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(E){br=E,ot.setAnimationLoop(E),E===null?vn.stop():vn.start()},ot.addEventListener("sessionstart",Il),ot.addEventListener("sessionend",Dl),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(E,U);const q=ot.enabled===!0&&ot.isPresenting===!0,G=P!==null&&(tt===null||q)&&P.begin(C,tt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,U,tt),b=K.get(E,w.length),b.init(U),b.state.textureUnits=Kt.getTextureUnits(),w.push(b),Mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?pt.setFromArrayCamera(U):it.setFromProjectionMatrix(Mt,Li,U.reversedDepth),Rt=this.localClippingEnabled,ut=Z.init(this.clippingPlanes,Rt),S=yt.get(E,v.length),S.init(),v.push(S),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){const It=C.xr.getDepthSensingMesh();It!==null&&Sr(It,U,-1/0,C.sortObjects)}Sr(E,U,0,C.sortObjects),S.finish(),F!==null&&F.updateLights(b.state.lightsArray),C.sortObjects===!0&&S.sort(Gt,Ee),le=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,le&&N.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Z.beginShadows();const W=b.state.shadowsArray;if(mt.render(W,E,U),ut===!0&&Z.endShadows(),(G&&P.hasRenderPass())===!1){const It=S.opaque,xt=S.transmissive;if(b.setupLights(),U.isArrayCamera){const Et=U.cameras;if(xt.length>0)for(let Ut=0,Qt=Et.length;Ut<Qt;Ut++){const ce=Et[Ut];Ul(It,xt,E,ce)}le&&N.render(E);for(let Ut=0,Qt=Et.length;Ut<Qt;Ut++){const ce=Et[Ut];Nl(S,E,ce,ce.viewport)}}else xt.length>0&&Ul(It,xt,E,U),le&&N.render(E),Nl(S,E,U)}tt!==null&&O===0&&(Kt.updateMultisampleRenderTarget(tt),Kt.updateRenderTargetMipmap(tt)),G&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,U),ft.resetDefaultState(),X=-1,Q=null,w.pop(),w.length>0?(b=w[w.length-1],Kt.setTextureUnits(b.state.textureUnits),ut===!0&&Z.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,F!==null&&F.renderEnd()};function Sr(E,U,q,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){const It=U.isArrayCamera?pt:it;if(!E.frustumCulled||E.intersectsFrustum(It)){G&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);const xt=rt.update(E),Et=E.material;Et.visible&&S.push(E,xt,Et,q,Ot.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){const It=U.isArrayCamera?pt:it;if(!E.frustumCulled||E.intersectsFrustum(It)){const xt=rt.update(E),Et=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ot.copy(xt.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Et)){const Ut=xt.groups;for(let Qt=0,ce=Ut.length;Qt<ce;Qt++){const Dt=Ut[Qt],he=Et[Dt.materialIndex];he&&he.visible&&S.push(E,xt,he,q,Ot.z,Dt,U)}}else Et.visible&&S.push(E,xt,Et,q,Ot.z,null,U)}}}const _t=E.children;for(let It=0,xt=_t.length;It<xt;It++)Sr(_t[It],U,q,G)}function Nl(E,U,q,G){const{opaque:W,transmissive:_t,transparent:It}=E;b.setupLightsView(q),ut===!0&&Z.setGlobalState(C.clippingPlanes,q),G&&vt.viewport(st.copy(G)),W.length>0&&oa(W,U,q),_t.length>0&&oa(_t,U,q),It.length>0&&oa(It,U,q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Ul(E,U,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){const Dt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new Fi(1,1,{generateMipmaps:!0,type:Dt?Bi:gi,minFilter:fn,samples:Math.max(4,be.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}const _t=b.state.transmissionRenderTarget[G.id],It=G.viewport||st;_t.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);const xt=C.getRenderTarget(),Et=C.getActiveCubeFace(),Ut=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor($),bt=C.getClearAlpha(),bt<1&&C.setClearColor(16777215,.5),C.clear(),le&&N.render(q);const Qt=C.toneMapping;C.toneMapping=Ji;const ce=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),ut===!0&&Z.setGlobalState(C.clippingPlanes,G),oa(E,q,G),Kt.updateMultisampleRenderTarget(_t),Kt.updateRenderTargetMipmap(_t),se.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let he=0,ze=U.length;he<ze;he++){const we=U[he],{object:Se,geometry:ti,material:Nt,group:li}=we;if(Nt.side===ai&&Se.layers.test(G.layers)){const xe=Nt.side;Nt.side=ui,Nt.needsUpdate=!0,zl(Se,q,G,ti,Nt,li),Nt.side=xe,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Kt.updateMultisampleRenderTarget(_t),Kt.updateRenderTargetMipmap(_t))}C.setRenderTarget(xt,Et,Ut),C.setClearColor($,bt),ce!==void 0&&(G.viewport=ce),C.toneMapping=Qt}function oa(E,U,q){const G=U.isScene===!0?U.overrideMaterial:null;for(let W=0,_t=E.length;W<_t;W++){const It=E[W],{object:xt,geometry:Et,group:Ut}=It;let Qt=It.material;Qt.allowOverride===!0&&G!==null&&(Qt=G),xt.layers.test(q.layers)&&zl(xt,U,q,Et,Qt,Ut)}}function zl(E,U,q,G,W,_t){F!==null&&W.isNodeMaterial&&F.setObject(E,W),E.onBeforeRender(C,U,q,G,W,_t),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(C,U,q,G,E,_t),W.transparent===!0&&W.side===ai&&W.forceSinglePass===!1?(W.side=ui,W.needsUpdate=!0,C.renderBufferDirect(q,U,G,W,E,_t),W.side=In,W.needsUpdate=!0,C.renderBufferDirect(q,U,G,W,E,_t),W.side=ai):C.renderBufferDirect(q,U,G,W,E,_t),E.onAfterRender(C,U,q,G,W,_t)}function Ol(E){let U=0;for(const q of E)q.texture!==null&&U++;return U}function _s(E,U,q){U.isScene!==!0&&(U=oe);const G=Ht.get(E),W=b.state.lights,_t=b.state.shadowsArray,It=W.state.version,xt=j.getParameters(E,W.state,_t,U,q,b.state.lightProbeGridArray),Et=j.getProgramCacheKey(xt);let Ut=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;const Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=R.get(E.envMap||G.environment,Qt),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ut===void 0&&(E.addEventListener("dispose",ye),Ut=new Map,G.programs=Ut,G.programVariants=new Map);let ce=Ut.get(Et);if(ce!==void 0){if(G.currentProgram===ce&&G.lightsStateVersion===It)return kl(E,xt),ce}else xt.uniforms=j.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,q,xt),E.onBeforeCompile(xt,C),ce=j.acquireProgram(xt,Et),Ut.set(Et,ce),G.uniforms=xt.uniforms;const Dt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=Z.uniform),kl(E,xt),G.needsLights=ku(E),G.lightsStateVersion=It,G.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.lightProbe.value=W.state.probe,Dt.sunLights.value=W.state.sun,Dt.sunLightShadows.value=W.state.sunShadow,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.sunShadowMatrix.value=W.state.sunShadowMatrix,Dt.sunShadowCascade.value=W.state.sunShadowCascade,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Ol(b.state.lightProbeGridArray),G.currentProgram=ce,G.uniformsList=null,ce}function zu(E,U,q,G,W){const _t=Ht.get(E),It=_t.currentProgram.id+","+G+","+W;let xt=_t.programVariants.get(It);return xt===void 0?(xt=_s(E,U,q),_t.programVariants.set(It,xt)):(_t.currentProgram=xt,_t.uniformsList=null,_t.outputColorSpace=G,_t.toneMapping=W),xt}function Fl(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Qa.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function kl(E,U){const q=Ht.get(E);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Ou(E,U,q,G,W){U.isScene!==!0&&(U=oe),Kt.resetTextureUnits();const _t=U.fog,It=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,xt=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ue.workingColorSpace,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ut=R.get(G.envMap||It,Et),Qt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ce=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Dt=!!q.morphAttributes.position,he=!!q.morphAttributes.normal,ze=!!q.morphAttributes.color;let we=Ji;G.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(we=C.toneMapping);const Se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ti=Se!==void 0?Se.length:0,Nt=Ht.get(G),li=b.state.lights;if(ut===!0&&(Rt===!0||E!==Q)){const Re=E===Q&&G.id===X;Z.setState(G,E,Re)}let xe=!1,yn=!1;G.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==li.state.version||W.isBatchedMesh&&Nt.batching===!1||!W.isBatchedMesh&&Nt.batching===!0||W.isBatchedMesh&&Nt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Nt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Nt.instancing===!1||!W.isInstancedMesh&&Nt.instancing===!0||W.isSkinnedMesh&&Nt.skinning===!1||!W.isSkinnedMesh&&Nt.skinning===!0||W.isInstancedMesh&&Nt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Nt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Nt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Nt.instancingMorph===!1&&W.morphTexture!==null||Nt.envMap!==Ut||G.fog===!0&&Nt.fog!==_t||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Z.numPlanes||Nt.numIntersection!==Z.numIntersection)||Nt.vertexAlphas!==Qt||Nt.vertexTangents!==ce||Nt.morphTargets!==Dt||Nt.morphNormals!==he||Nt.morphColors!==ze||Nt.morphTargetsCount!==ti||Nt.numLightProbeGrids!==Ol(b.state.lightProbeGridArray)?xe=!0:(Nt.outputColorSpace!==xt||Nt.toneMapping!==we)&&(yn=!0):(xe=!0,Nt.__version=G.version);let ei=Nt.currentProgram;(xe===!0||yn===!0)&&(ei=yn===!0?zu(G,U,W,xt,we):_s(G,U,W),F&&G.isNodeMaterial&&F.onUpdateProgram(G,ei,Nt));let la=!1,nn=!1,_n=!1;const pe=ei.getUniforms(),$e=Nt.uniforms;if(vt.useProgram(ei.program)&&(la=!0,nn=!0,_n=!0),G.id!==X&&(X=G.id,nn=!0),la||Q!==E){vt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),pe.setValue(z,"projectionMatrix",E.projectionMatrix),pe.setValue(z,"viewMatrix",E.matrixWorldInverse);const Xe=pe.map.cameraPosition;Xe!==void 0&&Xe.setValue(z,jt.setFromMatrixPosition(E.matrixWorld)),be.logarithmicDepthBuffer&&pe.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&pe.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,nn=!0,_n=!0)}if(Nt.needsLights&&(li.state.sunShadowMap.length>0&&pe.setValue(z,"sunShadowMap",li.state.sunShadowMap,Kt),li.state.directionalShadowMap.length>0&&pe.setValue(z,"directionalShadowMap",li.state.directionalShadowMap,Kt),li.state.spotShadowMap.length>0&&pe.setValue(z,"spotShadowMap",li.state.spotShadowMap,Kt),li.state.pointShadowMap.length>0&&pe.setValue(z,"pointShadowMap",li.state.pointShadowMap,Kt)),W.isSkinnedMesh){pe.setOptional(z,W,"bindMatrix"),pe.setOptional(z,W,"bindMatrixInverse");const Re=W.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),pe.setValue(z,"boneTexture",Re.boneTexture,Kt))}W.isBatchedMesh&&(pe.setOptional(z,W,"batchingTexture"),pe.setValue(z,"batchingTexture",W._matricesTexture,Kt),pe.setOptional(z,W,"batchingIdTexture"),pe.setValue(z,"batchingIdTexture",W._indirectTexture,Kt),pe.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&pe.setValue(z,"batchingColorTexture",W._colorsTexture,Kt));const Si=q.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&J.update(W,q,ei),(nn||Nt.receiveShadow!==W.receiveShadow)&&(Nt.receiveShadow=W.receiveShadow,pe.setValue(z,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&($e.envMapIntensity.value=U.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=Yx()),nn){if(pe.setValue(z,"toneMappingExposure",C.toneMappingExposure),Nt.needsLights&&Fu($e,_n),_t&&G.fog===!0&&dt.refreshFogUniforms($e,_t),dt.refreshMaterialUniforms($e,G,St,Vt,b.state.transmissionRenderTarget[E.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){const Re=_;let Xe=0;for(const Hi of b.state.lightProbeGridArray)Hi.texture!==null&&(Re.textures[Xe]=Hi.texture,Re.min[Xe]=Hi.boundingBox.min,Re.max[Xe]=Hi.boundingBox.max,Re.resolution[Xe]=Hi.resolution,Xe++);for(const Hi in Re)Re[Hi].length=Xe;$e.probesSH.value=Re.textures,$e.probesMin.value=Re.min,$e.probesMax.value=Re.max,$e.probesResolution.value=Re.resolution}Qa.upload(z,Fl(Nt),$e,Kt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Qa.upload(z,Fl(Nt),$e,Kt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&pe.setValue(z,"center",W.center),pe.setValue(z,"modelViewMatrix",W.modelViewMatrix),pe.setValue(z,"normalMatrix",W.normalMatrix),pe.setValue(z,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){const Re=G.uniformsGroups;for(let Xe=0,Hi=Re.length;Xe<Hi;Xe++){const Vl=Re[Xe];Ft.update(Vl,ei),Ft.bind(Vl,ei)}}return ei}function Fu(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function ku(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(E,U,q){const G=Ht.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ht.get(E.texture).__webglTexture=U,Ht.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){const q=Ht.get(E);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,q=0){tt=E,D=U,O=q;let G=null,W=!1,_t=!1;if(E){const xt=Ht.get(E);if(xt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(z.FRAMEBUFFER,xt.__webglFramebuffer),st.copy(E.viewport),Ct.copy(E.scissor),Wt=E.scissorTest,vt.viewport(st),vt.scissor(Ct),vt.setScissorTest(Wt),X=-1;return}else if(xt.__webglFramebuffer===void 0)Kt.setupRenderTarget(E);else if(xt.__hasExternalTextures)Kt.rebindTextures(E,Ht.get(E.texture).__webglTexture,Ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Qt=E.depthTexture;if(xt.__boundDepthTexture!==Qt){if(Qt!==null&&Ht.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(E)}}const Et=E.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(_t=!0);const Ut=Ht.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?G=Ut[U][q]:G=Ut[U],W=!0):E.samples>0&&Kt.useMultisampledRTT(E)===!1?G=Ht.get(E).__webglMultisampledFramebuffer:Array.isArray(Ut)?G=Ut[q]:G=Ut,st.copy(E.viewport),Ct.copy(E.scissor),Wt=E.scissorTest}else st.copy(Xt).multiplyScalar(St).floor(),Ct.copy(ne).multiplyScalar(St).floor(),Wt=re;if(q!==0&&(G=B),vt.bindFramebuffer(z.FRAMEBUFFER,G)&&vt.drawBuffers(E,G),vt.viewport(st),vt.scissor(Ct),vt.setScissorTest(Wt),W){const xt=Ht.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,q)}else if(_t){const xt=U;for(let Et=0;Et<E.textures.length;Et++){const Ut=Ht.get(E.textures[Et]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Et,Ut.__webglTexture,q,xt)}}else if(E!==null&&q!==0){const xt=Ht.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xt.__webglTexture,q)}X=-1};function Bl(E){const U=Ht.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=be.textureFormatReadable(E.format),U.__typeReadable=be.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,q,G,W,_t,It,xt=0){if(!(E&&E.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It],Array.isArray(Et)&&(Et=Et[0])),Et){vt.bindFramebuffer(z.FRAMEBUFFER,Et);try{const Ut=E.textures[xt],Qt=Ut.format,ce=Ut.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);const Dt=Bl(Ut);if(Dt.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&q>=0&&q<=E.height-W&&z.readPixels(U,q,G,W,lt.convert(Qt),lt.convert(ce),_t)}finally{const Ut=tt!==null?Ht.get(tt).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(E,U,q,G,W,_t,It,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It],Array.isArray(Et)&&(Et=Et[0])),Et)if(U>=0&&U<=E.width-G&&q>=0&&q<=E.height-W){vt.bindFramebuffer(z.FRAMEBUFFER,Et);const Ut=E.textures[xt],Qt=Ut.format,ce=Ut.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);const Dt=Bl(Ut);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,he),z.bufferData(z.PIXEL_PACK_BUFFER,_t.byteLength,z.STREAM_READ),z.readPixels(U,q,G,W,lt.convert(Qt),lt.convert(ce),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const ze=tt!==null?Ht.get(tt).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,ze);const we=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await yd(z,we,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,he),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,_t),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(he),z.deleteSync(we),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,q=0){const G=Math.pow(2,-q),W=Math.floor(E.image.width*G),_t=Math.floor(E.image.height*G),It=U!==null?U.x:0,xt=U!==null?U.y:0;Kt.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,It,xt,W,_t),vt.unbindTexture()},this.copyTextureToTexture=function(E,U,q=null,G=null,W=0,_t=0){let It,xt,Et,Ut,Qt,ce,Dt,he,ze;const we=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(q!==null)It=q.max.x-q.min.x,xt=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,Ut=q.min.x,Qt=q.min.y,ce=q.isBox3?q.min.z:0;else{const pe=Math.pow(2,-W);It=Math.floor(we.width*pe),xt=Math.floor(we.height*pe),E.isDataArrayTexture?Et=we.depth:E.isData3DTexture?Et=Math.floor(we.depth*pe):Et=1,Ut=0,Qt=0,ce=0}G!==null?(Dt=G.x,he=G.y,ze=G.z):(Dt=0,he=0,ze=0);const Se=lt.convert(U.format),ti=lt.convert(U.type);let Nt;U.isData3DTexture?(Kt.setTexture3D(U,0),Nt=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Kt.setTexture2DArray(U,0),Nt=z.TEXTURE_2D_ARRAY):(Kt.setTexture2D(U,0),Nt=z.TEXTURE_2D),vt.activeTexture(z.TEXTURE0),vt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),vt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),vt.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);const li=vt.getParameter(z.UNPACK_ROW_LENGTH),xe=vt.getParameter(z.UNPACK_IMAGE_HEIGHT),yn=vt.getParameter(z.UNPACK_SKIP_PIXELS),ei=vt.getParameter(z.UNPACK_SKIP_ROWS),la=vt.getParameter(z.UNPACK_SKIP_IMAGES);vt.pixelStorei(z.UNPACK_ROW_LENGTH,we.width),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,we.height),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ut),vt.pixelStorei(z.UNPACK_SKIP_ROWS,Qt),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,ce);const nn=E.isDataArrayTexture||E.isData3DTexture,_n=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const pe=Ht.get(E),$e=Ht.get(U),Si=Ht.get(pe.__renderTarget),Re=Ht.get($e.__renderTarget);vt.bindFramebuffer(z.READ_FRAMEBUFFER,Si.__webglFramebuffer),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Xe=0;Xe<Et;Xe++)nn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(E).__webglTexture,W,ce+Xe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(U).__webglTexture,_t,ze+Xe)),z.blitFramebuffer(Ut,Qt,Ut+It,Qt+xt,Dt,he,Dt+It,he+xt,z.DEPTH_BUFFER_BIT,z.NEAREST);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Ht.has(E)){const pe=Ht.get(E),$e=Ht.get(U);vt.bindFramebuffer(z.READ_FRAMEBUFFER,I),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let Si=0;Si<Et;Si++)nn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pe.__webglTexture,W,ce+Si):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,W),_n?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$e.__webglTexture,_t,ze+Si):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,$e.__webglTexture,_t),W!==0?z.blitFramebuffer(Ut,Qt,Ut+It,Qt+xt,Dt,he,Dt+It,he+xt,z.COLOR_BUFFER_BIT,z.NEAREST):_n?z.copyTexSubImage3D(Nt,_t,Dt,he,ze+Si,Ut,Qt,It,xt):z.copyTexSubImage2D(Nt,_t,Dt,he,Ut,Qt,It,xt);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else _n?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Nt,_t,Dt,he,ze,It,xt,Et,Se,ti,we.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,_t,Dt,he,ze,It,xt,Et,Se,we.data):z.texSubImage3D(Nt,_t,Dt,he,ze,It,xt,Et,Se,ti,we):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,_t,Dt,he,It,xt,Se,ti,we.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,_t,Dt,he,we.width,we.height,Se,we.data):z.texSubImage2D(z.TEXTURE_2D,_t,Dt,he,It,xt,Se,ti,we);vt.pixelStorei(z.UNPACK_ROW_LENGTH,li),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xe),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,yn),vt.pixelStorei(z.UNPACK_SKIP_ROWS,ei),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,la),_t===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(Nt),vt.unbindTexture()},this.initRenderTarget=function(E){Ht.get(E).__webglFramebuffer===void 0&&Kt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Kt.setTextureCube(E,0):E.isData3DTexture?Kt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Kt.setTexture2DArray(E,0):Kt.setTexture2D(E,0),vt.unbindTexture()},this.resetState=function(){D=0,O=0,tt=null,vt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}function Kx(a,t=!1){const e=a[0].index!==null,i=new Set(Object.keys(a[0].attributes)),n=new Set(Object.keys(a[0].morphAttributes)),s={},o={},r=a[0].morphTargetsRelative,l=new De;l.morphTargetsRelative=r;let c=0;for(let h=0;h<a.length;++h){const u=a[h];let d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==a[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let d=0;d<a.length;++d){const f=a[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=a[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=ih(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const p=ih(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function ih(a){let t,e,i,n=-1,s=0;for(let c=0;c<a.length;++c){const h=a[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),r=new Fe(o,e,i);let l=0;for(let c=0;c<a.length;++c){const h=a[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){const x=h.getComponent(d,p);r.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(r.gpuType=n),r}const $t=5400,Me=0,at=(a,t,e)=>a<t?t:a>e?e:a,ht=(a,t,e)=>a+(t-a)*e,Ln=(a,t,e)=>{const i=at((e-a)/(t-a),0,1);return i*i*(3-2*i)},V=(a=0,t=1)=>a+Math.random()*(t-a),Zx=(a,t)=>Math.floor(V(a,t+1)),Mi=a=>a[Math.floor(Math.random()*a.length)],Zt=(a,t,e,i)=>Math.hypot(a-e,t-i);function Jx(a){let t=a>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Va(a,t,e=0){let i=Math.imul(a|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function Qx(a,t,e=0){const i=Math.floor(a),n=Math.floor(t),s=a-i,o=t-n,r=s*s*(3-2*s),l=o*o*(3-2*o),c=Va(i,n,e),h=Va(i+1,n,e),u=Va(i,n+1,e),d=Va(i+1,n+1,e);return ht(ht(c,h,r),ht(u,d,r),l)}function gs(a,t,e=4,i=0){let n=0,s=.5,o=1;for(let r=0;r<e;r++)n+=Qx(a*o,t*o,i+r*17)*s,o*=2.03,s*=.5;return n}const jx=[{x:0,z:0,rx:1950,rz:980,peak:58,seed:11,ridge:1},{x:-1450,z:-80,rx:980,rz:820,peak:44,seed:12,ridge:.5},{x:1450,z:80,rx:1e3,rz:840,peak:46,seed:13},{x:-180,z:-760,rx:1350,rz:720,peak:50,seed:14},{x:200,z:780,rx:1400,rz:760,peak:40,seed:15},{x:-950,z:-560,rx:640,rz:540,peak:32,seed:16},{x:980,z:560,rx:680,rz:560,peak:34,seed:17}],Xs=[{id:"A",key:"airstrip",name:"AIRSTRIP",x:-700,z:-300,r:62,start:"red",alt:28,type:"air"},{id:"B",key:"landing",name:"LANDING",x:-1350,z:300,r:58,start:"blue",alt:6,type:"beach"},{id:"C",key:"harbor",name:"HARBOR",x:-200,z:880,r:60,start:"neutral",alt:8,type:"port"},{id:"D",key:"outpost",name:"OUTPOST",x:1100,z:-280,r:56,start:"red",alt:16,type:"fort"},{id:"E",key:"reef",name:"REEF",x:1700,z:250,r:58,start:"neutral",alt:7,type:"reef"},{id:"F",key:"carrier",name:"CARRIER",x:0,z:2100,r:70,start:"blue",alt:13,type:"carrier"},{id:"G",key:"city",name:"CITY",x:200,z:100,r:110,start:"neutral",alt:20,type:"city"},{id:"H",key:"industry",name:"INDUSTRY",x:-1650,z:150,r:66,start:"red",alt:9,type:"industry"},{id:"I",key:"ridge",name:"RIDGE",x:-350,z:-750,r:62,start:"neutral",alt:36,type:"fort"},{id:"J",key:"docks",name:"DOCKS",x:1750,z:-120,r:66,start:"blue",alt:7,type:"port"},{id:"K",key:"resort",name:"RESORT",x:1350,z:600,r:70,start:"neutral",alt:9,type:"city"},{id:"L",key:"quarry",name:"QUARRY",x:-1350,z:-550,r:68,start:"red",alt:12,type:"industry"},{id:"M",key:"station",name:"STATION",x:600,z:950,r:68,start:"neutral",alt:9,type:"city"}];function t1(a){return Xs.find(t=>t.id===a||t.key===a)}const e1=[{x:-700,z:-300,rx:245,rz:112,y:28,feather:.2},{x:-1350,z:300,rx:120,rz:92,y:6,feather:.3},{x:-200,z:880,rx:120,rz:96,y:8,feather:.28},{x:1100,z:-280,rx:110,rz:96,y:16,feather:.3},{x:1700,z:250,rx:86,rz:68,y:7,feather:.35},{x:200,z:100,rx:175,rz:180,y:20,feather:.24},{x:-1650,z:150,rx:118,rz:100,y:9,feather:.3},{x:-350,z:-750,rx:108,rz:96,y:36,feather:.32},{x:1750,z:-120,rx:116,rz:100,y:7,feather:.3},{x:1350,z:600,rx:120,rz:100,y:9,feather:.3},{x:-1350,z:-550,rx:116,rz:100,y:12,feather:.3},{x:600,z:950,rx:116,rz:98,y:9,feather:.3}];function i1(a,t,e){const i=Math.abs(a-e.x)/e.rx,n=Math.abs(t-e.z)/e.rz,s=Math.max(i,n);return 1-Ln(1-e.feather,1+e.feather,s)}const nh=new Map;function fe(a,t){const e=(a|0)+":"+(t|0),i=nh.get(e);if(i!==void 0)return i;let n=-20;for(const s of jx){let o=(a-s.x)/s.rx,r=(t-s.z)/s.rz,l=Math.sqrt(o*o+r*r);const c=Math.atan2(r,o);l+=.075*Math.sin(c*3+s.seed)+.05*Math.sin(c*7+s.seed*2);const h=at(1-l,0,1);h>0&&(n+=s.peak*Math.pow(h,1.35))}if(n>-8){const s=Ln(-4,14,n),o=(gs(a*.0075,t*.0075,4,7)-.48)*22+(gs(a*.024,t*.024,3,3)-.5)*5;n+=o*s;const r=Math.exp(-Math.pow((a-40+Math.sin(t*.008)*120)/95,2))*Ln(120,420,Math.abs(t))*0;n+=r}for(const s of e1){const o=i1(a,t,s);o>0&&(n=ht(n,s.y,o))}return nh.set(e,n),n}function n1(a,t,e=new A){const n=fe(a-2.5,t),s=fe(a+2.5,t),o=fe(a,t-2.5),r=fe(a,t+2.5);return e.set(n-s,2*2.5,o-r).normalize()}function s1(a,t,e,i){const n=new At,s=gs(e*.045,i*.045,2,5),o=gs(e*.006+13.7,i*.006-4.2,3,4);return a<-2?n.setHex(3494220):a<1.4?n.setHex(12891017):a<2.6?n.setHex(14273439):a>58?n.setHex(6446928):a>42?n.setHex(6055495):(n.setHex(5662783),o>.58?n.lerp(new At(7306565),.55):o<.4&&n.lerp(new At(4544815),.5),o>.72&&s>.5&&n.lerp(new At(9076562),.4)),a>3&&a<45&&t>.42&&n.lerp(new At(7039574),.7),a>20&&t>.55&&n.lerp(new At(6118480),.7),n.offsetHSL((s-.5)*.05,(s-.5)*.14,(s-.5)*.12),n}const sh=new de,ah=new bi,rh=new Je,oh=new A,lh=new A;class Lt{constructor(){this.geos=[],this.c=new At}add(t,e,i=[0,0,0],n=[0,0,0],s=[1,1,1]){let o=t.clone();if(rh.set(n[0],n[1],n[2]),ah.setFromEuler(rh),oh.set(i[0],i[1],i[2]),lh.set(s[0],s[1],s[2]),sh.compose(oh,ah,lh),o.applyMatrix4(sh),o.index){const c=o.toNonIndexed();o.dispose(),o=c}const r=o.attributes.position.count;this.c.set(e);const l=new Float32Array(r*3);for(let c=0;c<r;c++)l[c*3]=this.c.r,l[c*3+1]=this.c.g,l[c*3+2]=this.c.b;if(o.setAttribute("color",new Fe(l,3)),!o.attributes.uv){const c=new Float32Array(r*2);o.setAttribute("uv",new Fe(c,2))}return this.geos.push(o),this}box(t,e,i,n,s,o,r=[1,1,1]){return this.add(new Ne(t,e,i),n,s,o,r)}cyl(t,e,i,n,s,o,r){return this.add(new xs(t,e,i,n),s,o,r)}sphere(t,e,i,n=8,s=[1,1,1]){return this.add(new ke(t,n,Math.max(4,n>>1)),e,i,[0,0,0],s)}cone(t,e,i,n,s,o){return this.add(new mr(t,e,i),n,s,o)}torus(t,e,i,n,s){return this.add(new Tl(t,e,5,10),i,n,s)}merge(){if(!this.geos.length)return null;const t=Kx(this.geos,!1);return this.geos.forEach(e=>e.dispose()),this.geos=[],t.computeBoundingSphere(),t}mesh(t,e=!0,i=!0){const n=this.merge();if(!n)return null;const s=new Yt(n,t);return s.castShadow=e,s.receiveShadow=i,s}}function zt(a={}){return new Ae({vertexColors:!0,roughness:.72,metalness:.18,...a})}function ur(a={}){return new Ae({color:2969699,roughness:.18,metalness:.55,transparent:!0,opacity:.58,emissive:728358,emissiveIntensity:.8,...a})}function Te(a,t,e,i=1,n=1,s=0,o=0){const r=new Ne(a,t,e,2,2,2),l=r.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c),u=l.getY(c),d=l.getZ(c);const f=(u+t/2)/t;if(h*=ht(1,i,f),d*=ht(1,n,f),d<0&&(h+=s*f),o>0){const p=at(1-Math.abs(h)/(a/2),0,1),x=at(1-Math.abs(d)/(e/2),0,1);u+=p*x*o}l.setXYZ(c,h,u,d)}return r.computeVertexNormals(),r}function ch(a,t,e,i=1){const n=document.createElement("canvas");n.width=a,n.height=t;const s=n.getContext("2d");e(s,a,t);const o=new ji(n);return o.wrapS=o.wrapT=Dn,o.repeat.set(i,i),o.anisotropy=4,o}function a1(a){const t=navigator.userAgent,e=/iPhone|iPad|iPod/i.test(t)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,i=/Android/i.test(t),n=window.matchMedia("(pointer: coarse)").matches,s="ontouchstart"in window||navigator.maxTouchPoints>0,o=i||e||n&&s||/Mobile|Tablet/i.test(t);let r="Unknown GPU";try{const u=a.getContext(),d=u.getExtension("WEBGL_debug_renderer_info");d&&(r=u.getParameter(d.UNMASKED_RENDERER_WEBGL)||r)}catch{}const l=/Mali-4|Mali-T|Adreno 3|Adreno 4|PowerVR|SwiftShader|llvmpipe|Software/i.test(r);let c=o?l?"low":"medium":l?"low":"high";navigator.hardwareConcurrency>=8&&!o&&!l&&(c="high"),navigator.hardwareConcurrency<=4&&o&&(c="low"),a.capabilities&&a.capabilities.maxTextureSize<=4096&&o&&(c="low");let h="DESKTOP / PC";return i?h="ANDROID MOBILE":e?h="APPLE MOBILE":o&&(h="MOBILE BROWSER"),{mobile:o,touch:s,isAndroid:i,isIOS:e,coarse:n,gpu:r,preset:c,platform:h,cores:navigator.hardwareConcurrency||4,ram:navigator.deviceMemory||"—",dpr:window.devicePixelRatio,ua:t}}function qs(a){return a=Math.max(0,a|0),String(Math.floor(a/60)).padStart(2,"0")+":"+String(a%60).padStart(2,"0")}const kn=a=>a==="blue"?{base:4347234,base2:3490637,dark:2239280,accent:4956136,camo:3095874,metal:4869969}:{base:6833213,base2:5453103,dark:2892320,accent:15229263,camo:4272429,metal:4999751},el=1776666,Qe=3817281,Oi=1452596;function Mr(a,t,e,i,n,s,o=el){a.cyl(n,n,s,12,o,[t,e,i],[0,0,Math.PI/2]),a.cyl(n*.52,n*.52,s+.06,8,6974824,[t,e,i],[0,0,Math.PI/2]);for(let r=0;r<4;r++){const l=r*Math.PI/2;a.box(n*.5,.06,s+.04,2895146,[t,e+Math.sin(l)*n*.5,i+Math.cos(l)*n*.5])}}function r1(){const a=document.createElement("canvas");a.width=32,a.height=64;const t=a.getContext("2d");t.fillStyle="#242522",t.fillRect(0,0,32,64),t.fillStyle="#3a3b36";for(let i=0;i<64;i+=16)t.fillRect(2,i,28,9);t.fillStyle="#151614";for(let i=8;i<64;i+=16)t.fillRect(5,i,5,3),t.fillRect(22,i,5,3);const e=new ji(a);return e.wrapS=e.wrapT=Dn,e.repeat.set(1,2),e}const o1=r1();function l1(a){const t=kn(a),e=new Bt,i=new Lt;i.add(Te(3.3,.85,6.5,.96,.92,0),t.base,[0,1,0]),i.box(2.2,.42,5.2,t.dark,[0,.58,0]),i.add(Te(3.05,.6,3.1,.82,.7,0,.06),t.base2,[0,1.55,-1.55],[-.13,0,0]),i.box(3.15,.55,2.4,t.base,[0,1.58,1.35]),i.box(2.7,.18,2.1,t.base2,[0,1.9,1.3]);for(let d=0;d<5;d++)i.box(2.2,.035,.08,t.dark,[0,2,.55+d*.32]);i.box(3.95,.16,6.6,t.base2,[0,1.42,0]),i.box(3.95,.5,.28,t.base2,[0,1.18,-3.2]);for(const d of[-1,1])i.box(.12,.55,4.6,t.base2,[d*1.85,1.15,.4]),i.box(.2,.9,1.5,t.dark,[d*1.62,1.85,1.95]),i.box(.5,.25,.8,t.camo,[d*1.6,2.15,1.2]);for(const d of[-1,1]){i.box(.68,.92,6.8,t.dark,[d*1.65,.7,0]);for(let f=0;f<6;f++)Mr(i,d*1.65,.62,-2.4+f*.96,.38,.78);i.cyl(.42,.42,.5,10,t.dark,[d*1.65,1.15,-2.9],[0,0,Math.PI/2]),i.cyl(.42,.42,.5,10,t.dark,[d*1.65,1.15,2.9],[0,0,Math.PI/2])}for(const d of[-1,1])i.box(.28,.18,.1,16774354,[d*.95,1.28,-3.24]),i.box(.2,.2,.3,t.dark,[d*1.1,1.02,-3.28]),i.box(.1,.5,.1,t.metal,[d*1.35,1.15,3.3]);i.box(.16,.9,.16,2435625,[.9,2.4,2.2]);const n=i.mesh(zt());e.add(n);const s=[];for(const d of[-1,1]){const f=new Yt(new Ne(.62,.78,6.55),new Ae({map:o1,color:10132114,roughness:.95,metalness:.05}));f.position.set(d*1.65,.55,0),f.castShadow=!0,e.add(f),s.push(f)}const o=new Bt;o.position.set(0,1.92,.1);const r=new Lt;r.add(Te(2.55,.72,2.9,.78,.74,.05,.05),t.base,[0,.42,0]),r.box(2.3,.45,1.6,t.base2,[0,.28,-1.42]),r.box(2,.3,.9,t.base,[0,.3,1.5]),r.box(1.9,.28,.55,t.base2,[0,.45,1.85]),r.add(Te(2.2,.5,1,.75,.25,0),t.base2,[0,.4,-1.8],[.08,0,0]),r.cyl(.5,.55,.28,10,t.base2,[-.45,.88,.35]),r.cyl(.46,.46,.08,10,t.dark,[-.45,1.03,.35]),r.box(.5,.06,.3,t.dark,[-.45,1.09,.35]),r.cyl(.34,.34,.06,8,t.dark,[.55,.79,.2]),r.box(.07,.07,.95,Qe,[-.45,1.2,-.3]),r.box(.16,.16,.3,t.dark,[-.45,1.22,.1]),r.cyl(.05,.05,.5,6,Qe,[-.45,1.26,-.9],[Math.PI/2,0,0]);for(const d of[-1,1])for(let f=0;f<3;f++)r.cyl(.075,.075,.34,6,t.dark,[d*.9,.62,-.9-f*.16],[.6,0,0]);r.box(.035,1.1,.035,2040866,[.95,1.15,.9]),r.box(.035,.8,.035,2040866,[-.9,1.1,1]),r.box(1.25,.1,.06,t.accent,[0,.68,-1.85]),r.box(.55,.38,.05,t.dark,[.62,.34,1.76]),r.box(.35,.08,.06,14276292,[.62,.42,1.79]),r.box(.35,.08,.06,14276292,[.62,.3,1.79]);const l=r.mesh(zt());o.add(l);const c=new Bt;c.position.set(0,.42,-1.9);const h=new Lt;h.cyl(.105,.13,3.7,10,t.metal,[0,0,-1.8],[Math.PI/2,0,0]),h.cyl(.16,.16,.55,10,t.dark,[0,0,-3.55],[Math.PI/2,0,0]),h.box(.22,.22,.5,t.base2,[0,0,-.4]),h.box(.12,.12,.4,1975074,[0,.16,-2.3]);const u=h.mesh(zt());return c.add(u),o.add(c),e.add(o),e.userData.dims={w:3.9,h:2.9,l:7.2},{group:e,turret:o,barrel:c,tracks:s,muzzle:null,name:"M1A3 ABRAMS",type:"tank",role:"MBT",hp:900,speed:9.5,reverse:4.2,accel:3,seats:2,markerY:3.4,camOffset:[0,3.4,10],cockpit:[0,2.62,.5],exit:[0,1.2,3.8],weapon:{name:"120MM SMOOTHBORE",dmg:260,splash:8,cooldown:3.2,ammo:20,cal:"cannon"}}}function c1(a){const t=kn(a),e=new Bt,i=new Lt;i.add(Te(2.6,1.35,6.2,.9,.82,0,.05),t.base,[0,1.5,0]),i.add(Te(2.4,.5,1.7,.85,.5,0),t.base2,[0,2.1,-2.35],[-.1,0,0]),i.box(2.65,.5,4.4,t.base2,[0,.9,0]),i.box(2.5,.16,5.9,t.dark,[0,2.18,0]),i.box(1.55,.42,.05,Oi,[0,1.85,-3],[-.13,0,0]);for(const r of[-1,1])i.box(.05,.36,1.2,Oi,[r*1.3,1.8,-1.75]),i.box(.06,.5,2.2,Oi,[r*1.32,1.62,.7]),i.box(.4,.3,.1,16773312,[r*.8,1.45,-3.12]),i.box(.07,.05,1.4,t.metal,[r*1.32,1.98,.7]),i.box(.4,.1,.7,t.camo,[r*1.05,2.3,1.6]);i.box(1.7,1.15,.12,t.base2,[0,1.5,3.15]),i.box(.05,1,.05,t.dark,[0,1.5,3.22]),i.box(2.1,.12,1.3,t.dark,[0,.55,3.55],[.35,0,0]),i.cyl(.38,.38,.06,8,t.dark,[0,2.3,-1.3]),i.cyl(.32,.32,.06,8,t.dark,[.7,2.3,.5]),i.box(.06,.5,.06,2106661,[-.8,2.7,-.8]);for(const r of[-1,1])for(let l=0;l<3;l++)Mr(i,r*1.32,.62,-1.9+l*1.9,.58,.4);i.box(.12,.6,3.9,t.camo,[1.33,1.2,.2]),i.box(.12,.6,3.9,t.camo,[-1.33,1.2,.2]);const n=i.mesh(zt());e.add(n);const s=new Bt;s.position.set(0,2.3,-.8);const o=new Lt;return o.cyl(.42,.46,.24,8,t.base2,[0,.05,0]),o.box(.42,.34,.55,t.dark,[0,.3,-.1]),o.cyl(.055,.07,1.35,7,Qe,[0,.3,-1],[Math.PI/2,0,0]),o.box(.15,.12,.4,t.dark,[0,.3,.2]),o.sphere(.06,7128575,[.12,.38,-.55],5),s.add(o.mesh(zt())),e.add(s),e.userData.dims={w:2.9,h:2.6,l:6.7},{group:e,turret:s,name:"M1126 STRYKER",type:"apc",role:"APC",hp:460,speed:11.5,reverse:5.5,accel:4.2,seats:8,amphibious:!0,waterSpeed:1.7,markerY:3.2,camOffset:[0,3,9],cockpit:[0,2.35,-1.6],exit:[0,1.2,3.8],wheels:[],weapon:{name:"M2 .50 CAL",dmg:26,splash:0,cooldown:.11,ammo:400,cal:"mg"}}}function h1(a){const t=kn(a),e=new Bt,i=new Lt;i.box(1.05,.35,5.6,t.dark,[0,.62,0]),i.box(2.35,1.25,2.1,t.base,[0,1.5,-1.85]),i.add(Te(2.2,.35,.8,.9,.7,0),t.base2,[0,2.16,-2.55],[-.1,0,0]),i.box(1.95,.52,.05,Oi,[0,1.92,-2.92],[-.1,0,0]);for(const s of[-1,1])i.box(.05,.48,.95,Oi,[s*1.18,1.85,-1.9]),i.box(.18,.22,.1,16773312,[s*.78,1.2,-2.93]),i.box(.08,.9,.08,Qe,[s*1.18,1.35,-2.55]),i.box(.26,.14,.1,t.dark,[s*1.18,1.85,-2.55]),i.box(.5,.5,.5,t.camo,[s*1.22,.98,-1.2]);i.box(2.05,.12,2,t.dark,[0,2.12,-1.75]),i.box(2.4,.5,3.7,t.base2,[0,1.22,1.35]),i.box(2.3,.12,3.6,t.dark,[0,.95,1.35]),i.add(Te(2.35,1.35,3.55,.92,.92,0),5068102,[0,2,1.35]);for(let s=0;s<4;s++)i.box(2.38,.04,.06,3751983,[0,1.5+s*.25,1.35]);for(const s of[-1,1])i.box(.1,.9,.1,t.metal,[s*1.13,1.45,-.2]),i.box(.1,.9,.1,t.metal,[s*1.13,1.45,2.9]),i.box(.06,1.2,.06,2435624,[s*1.16,2.7,2.9]);i.box(2.42,.08,.1,t.accent,[0,1.45,1.35]),i.box(.5,.3,.06,14210501,[.7,1.3,2.98]);for(const s of[-1,1])for(let o=0;o<3;o++)Mr(i,s*1.12,.6,-2.2+o*1.85,.6,.38);i.cyl(.36,.36,.8,8,t.dark,[0,1.05,3.1]);const n=i.mesh(zt());return e.add(n),e.userData.dims={w:2.6,h:3,l:6.3},{group:e,turret:null,name:"M1083 MTV",type:"truck",role:"TRANSPORT",hp:260,speed:14,reverse:6,accel:5,seats:8,markerY:3.4,camOffset:[0,3.4,10],cockpit:[0,2,-1.8],exit:[1.8,1.2,0],weapon:{name:"M240B LMG",dmg:18,splash:0,cooldown:.1,ammo:300,cal:"mg"}}}function u1(a){const t=kn(a),e=new Bt,i=new Lt;i.box(2,.35,3.4,t.base,[0,.88,0]),i.add(Te(1.9,.35,1.2,.85,.9,0),t.base2,[0,1.15,-1.3]),i.box(1.4,.55,1.2,t.dark,[0,1.3,.2]),i.box(1.25,.5,.05,Oi,[0,1.42,-1.75],[-.18,0,0]),i.box(.55,.1,.55,t.dark,[0,1.05,-.1]);for(const o of[-1,1])i.box(.1,.5,.1,t.metal,[o*.9,1.35,-.6]),i.box(.08,1.2,.08,Qe,[o*.92,1.9,-.05]),i.box(.4,.15,.1,16773312,[o*.72,1,-1.9]);i.box(1.5,.08,.1,t.accent,[0,.98,1.65]);const n=new Bt;n.position.set(-.2,1.4,.55);const s=new Lt;s.cyl(.08,.09,.05,6,t.dark,[0,0,0]),s.cyl(.04,.05,1.15,6,Qe,[0,.12,-.55],[Math.PI/2,0,0]),s.box(.16,.14,.3,t.dark,[0,.12,-.05]),n.add(s.mesh(zt())),e.add(n);for(const o of[-1,1])for(const r of[-1.25,1.25])Mr(i,o*1.02,.62,r,.5,.36);return e.add(i.mesh(zt())),e.userData.dims={w:2.4,h:2.1,l:4.4},{group:e,turret:n,name:"M-GATOR RECON",type:"buggy",role:"RECON",hp:170,speed:16,reverse:7,accel:7,seats:3,markerY:2.5,camOffset:[0,2.6,7],cockpit:[0,1.7,-.4],exit:[1.4,.8,0],weapon:{name:"M2 .50 CAL",dmg:24,splash:0,cooldown:.12,ammo:250,cal:"mg"}}}function Ys(a,t="fighter"){const e=kn(a),i=new Bt,n=new Lt,s=t==="bomber",o=t==="attack"||s;n.add(Te(1.55,1.25,7.4,.7,.68,0,.12),e.base,[0,0,.4]),n.add(Te(1.2,.9,3,.5,.35,0),e.base2,[0,-.02,-4.4]),n.add(Te(.75,.55,1.6,.3,.2,0),e.base2,[0,-.02,-6]),n.cone(.28,1.1,8,e.dark,[0,-.02,-7.2],[-Math.PI/2,0,0]);const r=new Yt(new ke(.62,12,8,0,Math.PI*2,0,Math.PI/2),ur({color:2835280,opacity:.55}));r.scale.set(.8,.85,1.9),r.position.set(0,.62,-2.1),i.add(r),n.box(.95,.12,1.2,e.dark,[0,.52,-1.2]),n.sphere(.18,11108960,[0,.45,-2.3],6,[1,1.1,1]),n.sphere(.21,3159600,[0,.52,-2.28],6,[1,.9,1.05]);const l=new cr;l.moveTo(0,2.6),l.lineTo(s?7.2:o?5.6:4.9,.4),l.lineTo(s?7.2:o?5.6:4.9,-.6),l.lineTo(0,-1.9),l.closePath();const c=new aa(l,{depth:.16,bevelEnabled:!1});c.rotateX(-Math.PI/2),c.translate(0,.05,0);const h=new Lt;h.add(c,e.base,[0,0,.8]),h.box(4,.02,.12,e.accent,[2.4,.09,-.45],[0,-.18,0]);const u=h.mesh(zt());u.name="wingR",u.userData.detach="wingR";const d=new Lt,f=c.clone();f.scale(-1,1,1),d.add(f,e.base,[0,0,.8]),d.box(4,.02,.12,e.accent,[-2.4,.09,-.45],[0,.18,0]);const p=d.mesh(zt());p.name="wingL",p.userData.detach="wingL",i.add(u,p),n.box(.8,.16,2.4,e.base2,[.65,.1,-2],[0,0,.1]),n.box(.8,.16,2.4,e.base2,[-.65,.1,-2],[0,0,-.1]);const x=new Lt;for(const S of[-1,1])x.add(Te(.12,1.5,1.7,.3,.4,0),e.base2,[S*.62,.9,2.4],[-.25,0,S*.35]),x.add(Te(.1,.55,1.35,.6,.5,0),e.base2,[S*1.5,.1,2.9],[0,0,S*.1]);x.box(1.3,.1,1.6,e.base2,[0,.68,2.2]);const m=x.mesh(zt());m.name="tail",m.userData.detach="tail",i.add(m);for(const S of[-1,1])n.add(Te(.55,.65,2.2,.8,.7,0),e.base2,[S*.9,-.1,-1]),n.box(.5,.45,.15,1119766,[S*.9,-.1,-2.1]);for(const S of[-1,1])n.cyl(.42,.48,1.1,10,e.metal,[S*.48,-.05,4.4],[Math.PI/2,0,0]),n.cyl(.34,.34,.2,10,1185044,[S*.48,-.05,4.98],[Math.PI/2,0,0]);if(s)for(const S of[-1,1])n.cyl(.5,.56,2.4,10,e.metal,[S*2.1,-.12,2.2],[Math.PI/2,0,0]),n.cyl(.4,.4,.25,10,1185044,[S*2.1,-.12,3.5],[Math.PI/2,0,0]),n.box(.2,.5,1.2,e.dark,[S*2.1,.15,2.2]);if(s){n.box(1.5,.45,3.2,1777694,[0,-.62,.7]);for(let S=0;S<4;S++)n.cyl(.14,.14,.85,6,10263180,[-.5+S*.33,-.78,.4],[Math.PI/2,0,0]),n.cone(.14,.3,6,9058864,[-.5+S*.33,-.78,-.05],[-Math.PI/2,0,0])}for(const S of[-1,1])for(let b=0;b<2;b++){const v=.2+b*1.2;n.box(.12,.25,1,e.dark,[S*2.3,-.18,v]),n.cyl(.11,.11,1.9,7,14211279,[S*2.3,-.34,v-.2],[Math.PI/2,0,0]),n.cone(.11,.4,7,11814202,[S*2.3,-.34,v-1.35],[-Math.PI/2,0,0]),n.box(.4,.04,.4,10132882,[S*2.3,-.34,v+.4])}if(o)for(const S of[-1,1])n.cyl(.24,.24,2.2,8,e.base2,[S*1.5,-.4,.2],[Math.PI/2,0,0]);const g=new Yt(new ke(.09,6,4),new Ve({color:16724770}));g.position.set(-4.85,.12,.2),p.add(g);const y=new Yt(new ke(.09,6,4),new Ve({color:3407718}));y.position.set(4.85,.12,.2),u.add(y);const M=new Bt,_=new Lt;_.box(.09,.75,.09,Qe,[0,-.75,-4.2]),_.cyl(.26,.26,.18,8,el,[0,-1.15,-4.2],[0,0,Math.PI/2]);for(const S of[-1,1])_.box(.08,.65,.08,Qe,[S*.8,-.7,1.2]),_.cyl(.3,.3,.2,8,el,[S*.8,-1.05,1.2],[0,0,Math.PI/2]);return M.add(_.mesh(zt())),i.add(M),n.box(1.15,.08,.35,14276812,[0,.3,1.25]),n.box(.55,.22,.05,e.dark,[0,-.35,-1]),i.add(n.mesh(zt())),s&&i.scale.setScalar(1.35),i.userData.dims={w:s?19.4:o?11.4:10,h:s?3.5:2.6,l:s?20:15},{group:i,gear:M,canopy:r,navL:g,navR:y,parts:{wingL:p,wingR:u,tail:m},name:s?"B-52 STRATOFORTRESS":o?"A-9 WARDEN":"F/A-27 VECTOR",type:"jet",role:s?"BOMBER":o?"ATTACK":"FIGHTER",hp:s?620:320,speed:s?82:95,maxSpeed:s?74:o?82:115,stall:s?30:34,accel:s?10:16,seats:1,markerY:s?4.2:3,camOffset:s?[0,9,24]:[0,5,15],cockpit:[0,.75,-2.15],exit:[0,1.3,0],detachables:[{name:"wingL",obj:p,threshold:.56},{name:"wingR",obj:u,threshold:.56},{name:"tail",obj:m,threshold:.3}],weapon:{name:s?"TAIL 20MM":"20MM CANNON",dmg:s?22:32,splash:1.4,cooldown:.085,ammo:500,cal:"cannon"},bombs:s?{name:"MK-82",count:8,dmg:150,splash:17,cooldown:6}:null}}function Cu(a,t="transport"){const e=kn(a),i=new Bt,n=new Lt;n.add(Te(2.15,1.7,4.1,.82,.72,0,.08),e.base,[0,.35,-.4]),n.add(Te(1.85,.8,1.9,.7,.4,0),e.base2,[0,.55,-2.5],[-.12,0,0]),n.sphere(.85,e.base2,[0,.5,-2.55],10,[.95,.8,.8]);const s=new Yt(new ke(.92,12,8,0,Math.PI*2,0,Math.PI/2.2),ur({opacity:.5}));s.scale.set(1.02,1,1.15),s.position.set(0,.58,-2.7),i.add(s),n.box(1.75,.1,.8,e.dark,[0,1.18,-1.8]),n.cyl(.22,.34,4.8,8,e.base,[0,.55,3.9],[Math.PI/2,0,0]),n.add(Te(.28,1.45,.9,.5,.8,0),e.base2,[0,.95,6.3],[-.2,0,0]),n.box(1.5,.12,.7,e.base2,[0,.45,6.2]),n.cyl(.05,.05,1.2,6,1842974,[0,2.05,6.4],[Math.PI/2,0,0]);for(const g of[-1,1])n.box(.1,.1,3.7,Qe,[g*.95,-1,-.2]),n.box(.09,.55,.09,Qe,[g*.72,-.72,-1.3]),n.box(.09,.55,.09,Qe,[g*.72,-.72,.9]),n.box(.14,.14,1,e.dark,[g*.95,-.98,-.9]);n.box(1.5,.62,2.1,e.base2,[0,1.35,.6]),n.cyl(.24,.28,.9,8,e.dark,[-.5,1.6,1.5],[Math.PI/2,0,0]),n.cyl(.24,.28,.9,8,e.dark,[.5,1.6,1.5],[Math.PI/2,0,0]);for(const g of[-1,1])n.box(.05,.8,1.5,2503482,[g*1.06,.55,.1]),n.box(.06,.75,1.1,ur({opacity:.5}).name||1714739,[g*1.08,.62,-1.2]),n.box(.12,.8,1.1,e.metal,[g*1.08,.18,-1.9]);for(const g of[-1,1]){n.box(.12,.18,1,e.dark,[g*1.15,-.1,.2]),n.cyl(.22,.22,1.2,8,e.dark,[g*1.35,-.3,.2],[Math.PI/2,0,0]);for(let y=0;y<4;y++)n.cyl(.045,.045,.15,5,1842202,[g*1.35+Math.cos(y)*.1,-.3+Math.sin(y)*.1,-.42],[Math.PI/2,0,0])}const o=new Bt;o.position.set(0,-.6,-2.45);const r=new Lt;r.cyl(.19,.21,.2,8,e.dark,[0,0,0]),r.box(.28,.24,.34,e.base2,[0,-.03,.04]),o.add(r.mesh(zt()));const l=new Bt;l.position.set(0,-.02,-.12);const c=new Lt;c.cyl(.045,.055,1.05,6,1777438,[0,0,-.55],[Math.PI/2,0,0]),c.cyl(.075,.075,.16,6,2764589,[0,0,-1.08],[Math.PI/2,0,0]),c.box(.1,.08,.18,2106660,[0,.08,-.2]),l.add(c.mesh(zt())),o.add(l),i.add(o);const h=new Bt;h.position.set(0,1.9,.4);const u=new Lt;u.cyl(.16,.2,.35,8,e.dark,[0,0,0]);for(let g=0;g<4;g++){const y=g*Math.PI/2;u.box(.16,.045,6.4,2501161,[Math.sin(y)*3.2,0,Math.cos(y)*3.2],[0,y,0]),u.box(.2,.06,.5,e.accent,[Math.sin(y)*5.7,.02,Math.cos(y)*5.7],[0,y,0])}h.add(u.mesh(zt())),i.add(h);const d=new Bt;d.position.set(.22,.95,6.55);const f=new Lt;for(let g=0;g<3;g++)f.box(.05,1.5,.16,2435368,[0,0,0],[g*Math.PI/3,0,0]);d.add(f.mesh(zt())),i.add(d);const p=new Yt(new ke(.09,6,4),new Ve({color:16724770}));p.position.set(1.1,.25,-1),i.add(p);const x=new Yt(new ke(.09,6,4),new Ve({color:3407718}));x.position.set(-1.1,.25,-1),i.add(x);const m=new Yt(new ke(.07,6,4),new Ve({color:16733491}));return m.position.set(0,1.72,1),i.add(m),i.add(n.mesh(zt())),i.userData.dims={w:3,h:3.4,l:12},{group:i,rotor:h,tailRotor:d,glass:s,beacon:m,turret:o,barrel:l,parts:{rotor:h,tailRotor:d,glass:s},name:"UH-60 BLACKHAWK",type:"heli",role:"TRANSPORT",hp:380,speed:48,accel:9,seats:6,markerY:3.8,camOffset:[0,4.2,15],cockpit:[0,1,-2.4],exit:[2,1,0],detachables:[{name:"tailRotor",obj:d,threshold:.42},{name:"rotor",obj:h,threshold:.16}],weapon:{name:"M134 MINIGUN",dmg:20,splash:0,cooldown:.07,ammo:600,cal:"mg"},rockets:{name:"HYDRA 70",count:12,dmg:62,splash:7,cooldown:1.1}}}function Pu(a,t="patrol"){const e=kn(a),i=new Bt,n=new Lt,s=t==="landing";let o=null;if(s){n.add(Te(7.2,2,19.6,.92,.72,0,.2),e.base,[0,1,0]),n.box(6.8,.55,17.8,e.base2,[0,1.62,.2]),n.box(6.1,.22,13.2,e.dark,[0,1.95,1.6]),n.box(6.3,.55,.8,e.base2,[0,2,-5.4]),o=new Bt,o.position.set(0,1.45,-9.5);const r=new Lt;r.box(5.9,.26,4.8,e.dark,[0,-.22,-2.15],[-.34,0,0]),r.box(6,.07,.32,e.accent,[0,-.62,-4.28],[-.34,0,0]);for(const l of[-1,1])r.box(.16,.55,.16,e.metal,[l*2.75,.25,-.4]),r.box(.1,.1,4.1,e.metal,[l*2.75,.5,-2.2],[-.34,0,0]);o.add(r.mesh(zt())),i.add(o),n.box(5.6,2.5,4.4,e.base,[0,3.15,7]),n.box(5,1.05,.18,Oi,[0,3.65,4.75]);for(const l of[-1,1])n.box(.16,.9,1.6,Oi,[l*2.72,3.55,6.2]);n.box(5.9,.2,4.8,e.base2,[0,4.48,7]),n.cyl(.06,.07,3.4,5,Qe,[1.8,6.1,7.4]),n.box(.22,.18,.22,e.dark,[1.8,7.9,7.4]);for(const l of[-1,1]){n.box(.34,1,15.4,e.base2,[l*3.45,2.22,.6]),n.box(.12,.12,15.4,e.metal,[l*3.45,2.85,.6]);for(let c=0;c<8;c++)n.box(.1,.75,.1,e.metal,[l*3.45,2.5,-6.8+c*2.1]);n.box(.6,.35,2,e.base2,[l*2.9,2.45,-4.9])}for(let l=0;l<7;l++)n.box(5.9,.05,.09,7041128,[0,2.08,-4.6+l*2]);n.box(5,.3,1,e.base2,[0,2,11.2],[.12,0,0]);for(const l of[-1,1])n.cyl(.45,.45,1,8,Qe,[l*2.2,.45,10.4],[Math.PI/2,0,0]),n.box(.7,.7,.5,e.dark,[l*2.2,.45,11.1]);n.cyl(.3,.35,.24,8,e.base2,[0,4.7,5.7]),n.cyl(.05,.06,1.2,6,Qe,[0,4.95,4.9],[Math.PI/2,0,0])}else{n.add(Te(2.6,.9,8.2,.78,.5,0),e.base,[0,.45,.6]),n.add(Te(1.8,.8,3,.7,.55,0),e.base2,[0,.78,-3.3]),n.box(2.2,.5,2.8,e.base,[0,1.2,.3]),n.box(1.65,.68,1.55,e.base2,[0,1.72,.2]),n.box(1.35,.42,.06,Oi,[0,1.85,-.58],[-.1,0,0]);for(const c of[-1,1])n.box(.06,.4,.9,Oi,[c*.85,1.8,.25]);n.box(1.9,.1,1.9,e.base2,[0,2.12,.3]),n.cyl(.05,.05,2.2,5,Qe,[.5,2.7,.4]),n.cyl(.14,.14,.16,8,e.dark,[.5,3.6,.4]),n.box(2.4,.12,.3,e.accent,[0,.75,3.5]),n.box(.9,.55,.9,e.dark,[0,1.02,3.3]),n.box(.25,.5,.6,2239020,[0,1.45,3.3]);for(const c of[-1,1])n.box(.12,1,.12,Qe,[c*1.05,1.15,3]);n.cyl(.38,.42,.28,8,e.base2,[0,1.35,-1.9]),n.cyl(.05,.06,1.5,6,Qe,[0,1.5,-2.7],[Math.PI/2,0,0]),n.box(.18,.18,.3,e.dark,[0,1.45,-2.05]);for(let c=0;c<5;c++)n.box(1.2,.04,.6,15000018,[0,.95+c*.01,-1-c*.15]);n.box(2.3,.05,.8,2767418,[0,1.05,-2.25]);const r=new Yt(new ke(.07,6,4),new Ve({color:16724770}));r.position.set(1.2,1.1,-.4),i.add(r);const l=new Yt(new ke(.07,6,4),new Ve({color:3407718}));l.position.set(-1.2,1.1,-.4),i.add(l)}return i.add(n.mesh(zt())),i.userData.dims={w:s?7.4:2.8,h:s?5:2.6,l:s?21:8.8},{group:i,ramp:o,landing:s,variant:s?"landing":"patrol",name:s?"LCU-9 LANDING CRAFT":"CB-90 PATROL BOAT",type:"boat",role:s?"LANDING":"NAVAL",hp:s?650:300,speed:s?7:16,accel:s?2.2:3,seats:s?14:4,cargoMax:s?3:0,markerY:s?4.6:3,camOffset:s?[0,8,22]:[0,4.5,13],cockpit:s?[0,4.2,6.4]:[0,2.2,.5],exit:s?[0,2.2,4.2]:[0,1.3,1.5],weapon:{name:s?"12.7MM DECK MG":"12.7MM NAVAL MG",dmg:24,splash:0,cooldown:.11,ammo:400,cal:"mg"}}}function d1(a){a.traverse(t=>{t.isMesh&&t.material&&t.material.color&&!t.material.transparent&&(t.material=t.material.clone(),t.material.color.multiplyScalar(.22),t.material.roughness=.95,t.material.metalness=.05)})}function f1(){const a=new Lt;a.cyl(.15,.26,6.6,7,6967863,[0,3.3,0]);for(let i=0;i<5;i++)a.cyl(.24-i*.03,.27-i*.03,.42,7,6113586,[0,.4+i*1.25,0]);const t=a.merge(),e=new Lt;for(let i=0;i<8;i++){const n=i*Math.PI/4,s=2.8+i%3*.4;e.box(.5,.06,s,i%2?4156210:5012027,[Math.sin(n)*s*.42,-.18-i%2*.18,Math.cos(n)*s*.42],[.28*Math.cos(n),n,-.28*Math.sin(n)]),e.box(.18,.04,s*.7,5999167,[Math.sin(n)*s*.3,.1,Math.cos(n)*s*.3],[.5*Math.cos(n),n,-.5*Math.sin(n)])}for(let i=0;i<3;i++)e.sphere(.16,9071410,[Math.sin(i*2)*.25,-.2,Math.cos(i*2)*.25],5);return{trunk:t,leaves:e.merge()}}function p1(){const a=new xr(1,0),t=a.attributes.position;for(let e=0;e<t.count;e++){const i=.72+Math.random()*.6;t.setXYZ(e,t.getX(e)*i,t.getY(e)*i*.7,t.getZ(e)*i)}return a.computeVertexNormals(),a}function Ga(a){const t=new Lt,e=[9067068,4152680,7040850,9202495],i=e[Math.floor(Math.random()*e.length)];t.box(2.4,2.5,6,i,[0,1.25,0]);for(let n=0;n<12;n++)t.box(.06,2.3,.08,3092266,[-1.18,1.25,-2.7+n*.48]);return t.box(2.42,.12,6.02,3815987,[0,2.46,0]),t.box(.5,.4,.08,14341826,[0,1.4,-3.02]),t.mesh(zt())}const nt={concrete:10197644,concrete2:8355700,darkCon:6250843,metal:5858154,metal2:4344657,green:4938313,green2:3753530,sand:10325606,rust:8014646,white:14144708,red:11946555,yellow:12032837,black:2106146,wood:7164725};function mn(a,t,e,i,n=[0,0,0]){const s=new Yt(new Ne(a,t,e),ur({opacity:.55}));return s.position.set(i[0],i[1],i[2]),s.rotation.set(n[0],n[1],n[2]),s.castShadow=!1,s.receiveShadow=!0,s}function ys(a,t,e,i,n,s,o={}){const r=o.thickness??.32,l=o.overhang??.7,c=o.gableOverhang??Math.min(l,.22),h=!!o.ridgeAlongZ,u=h?t:e,d=h?e:t,f=u/2,p=Math.atan2(i,f),x=Math.hypot(f,i)+l,m=n,g=o.gableColor??s;if(h){const y=Math.cos(p)*x/2+Math.sin(p)*r/2,M=i-Math.sin(p)*x/2+Math.cos(p)*r/2;if(a.box(x,r,d+c*2,s,[y,m+M,0],[0,0,-p]),a.box(x,r,d+c*2,s,[-y,m+M,0],[0,0,p]),a.box(.8,r*.9,d+c*2,o.ridgeColor??s,[0,m+i+r*.35,0]),o.fascia!==!1){const b=f+Math.cos(p)*l,v=m-Math.sin(p)*l+r*.25;a.box(.18,r*1.5,d+c*2,o.fasciaColor??s,[b,v,0]),a.box(.18,r*1.5,d+c*2,o.fasciaColor??s,[-b,v,0])}const _=new cr;_.moveTo(-f,0),_.lineTo(f,0),_.lineTo(0,i),_.closePath();const S=new aa(_,{depth:.34,bevelEnabled:!1});if(S.translate(0,0,-.17),a.add(S,g,[0,m,e/2-.17],[0,0,0]),a.add(S,g,[0,m,-e/2+.17],[0,0,0]),o.bargeboard!==!1){const b=x-.1,v=i-Math.sin(p)*x/2,w=Math.cos(p)*x/2,P=o.bargeColor??o.fasciaColor??s;for(const C of[-1,1])a.box(b,.24,.14,P,[w,m+v,C*(e/2+c)],[0,0,-p]),a.box(b,.24,.14,P,[-w,m+v,C*(e/2+c)],[0,0,p])}}else{const y=i-Math.sin(p)*x/2+Math.cos(p)*r/2,M=Math.cos(p)*x/2+Math.sin(p)*r/2;if(a.box(d+c*2,r,x,s,[0,m+y,M],[p,0,0]),a.box(d+c*2,r,x,s,[0,m+y,-M],[-p,0,0]),a.box(d+c*2,r*.9,.8,o.ridgeColor??s,[0,m+i+r*.35,0]),o.fascia!==!1){const b=f+Math.cos(p)*l,v=m-Math.sin(p)*l+r*.25;a.box(d+c*2,r*1.5,.18,o.fasciaColor??s,[0,v,b]),a.box(d+c*2,r*1.5,.18,o.fasciaColor??s,[0,v,-b])}const _=new cr;_.moveTo(-f,0),_.lineTo(f,0),_.lineTo(0,i),_.closePath();const S=new aa(_,{depth:.34,bevelEnabled:!1});if(S.translate(0,0,-.17),a.add(S,g,[t/2-.17,m,0],[0,Math.PI/2,0]),a.add(S,g,[-t/2+.17,m,0],[0,Math.PI/2,0]),o.bargeboard!==!1){const b=x-.1,v=i-Math.sin(p)*x/2,w=Math.cos(p)*x/2,P=o.bargeColor??o.fasciaColor??s;for(const C of[-1,1])a.box(.14,.24,b,P,[C*(t/2+c),m+v,w],[p,0,0]),a.box(.14,.24,b,P,[C*(t/2+c),m+v,-w],[-p,0,0])}}}function io(a,t,e,i=0,n="blue"){const s=new Bt;s.position.set(t,0,e),s.rotation.y=i;const o=24,r=30,l=8,c=new Lt;c.box(o+3,.35,r+3,nt.concrete2,[0,.18,0]),c.box(o,.22,r,nt.darkCon,[0,.36,0]),c.box(o-3,.1,r-2,4870219,[0,.5,0]),c.box(.7,l,r,nt.green2,[-o/2,l/2,0]),c.box(.7,l,r,nt.green2,[o/2,l/2,0]),c.box(o,l,.7,nt.green,[0,l/2,-r/2]),c.box(4.2,l,.7,nt.green,[-o/2+2.1,l/2,r/2]),c.box(4.2,l,.7,nt.green,[o/2-2.1,l/2,r/2]),c.box(o-8.4,1.1,.7,nt.green,[0,l-.55,r/2]);const h=o/2+.5;for(let d=0;d<9;d++){const f=-Math.PI/2+d/9*Math.PI,p=-Math.PI/2+(d+1)/9*Math.PI,x=(f+p)/2,m=h*(p-f)*1.05;c.box(m,.34,r+1.6,d%2?4674122:5200464,[Math.sin(x)*h,l+Math.cos(x)*h,0],[0,0,-x])}for(const d of[-r/2+2,0,r/2-2])for(let f=0;f<8;f++){const p=-Math.PI/2+f/8*Math.PI;c.box(.25,1,.35,nt.metal2,[Math.sin(p)*h,l+Math.cos(p)*h,d],[0,0,-p])}c.box(o+1,.6,.8,nt.metal2,[0,l+.2,r/2]),c.box(.8,l,.8,nt.yellow,[-o/2+1,l/2,r/2+.1]),c.box(.8,l,.8,nt.yellow,[o/2-1,l/2,r/2+.1]),c.box(2.2,l-1.4,.2,2304549,[o/2-6,(l-1.4)/2+.3,r/2+.2]);for(let d=0;d<8;d++)c.box(1.1,.35,.12,d%2?nt.black:nt.yellow,[-o/2+2+d*2.2,l+.2,r/2+.35]);c.box(3,.15,8,15786928,[0,l-.6,-2]);const u=c.mesh(zt({side:ai}));return s.add(u),s.add(mn(6,1.6,.2,[-o/2+6.5,l-1.4,r/2-.3])),a.addBuilding(s,{x:t,z:e,rot:i,hw:o/2+1,hd:r/2+1,hp:850,radius:20,name:"AIRCRAFT HANGAR"}),s}function m1(a,t,e,i=0){const n=new Bt;n.position.set(t,0,e),n.rotation.y=i;const s=new Lt;s.box(9,.5,9,nt.concrete2,[0,.25,0]),s.box(7,12,7,nt.concrete,[0,6.2,0]),s.box(7.4,.4,7.4,nt.concrete2,[0,12.3,0]),s.box(5.5,4,5.5,nt.concrete,[0,14.4,0]);for(const d of[-1,1])for(const f of[-1,1])s.box(.24,12,.24,nt.concrete2,[d*3.42,6.2,f*3.42]);for(const d of[3.4,7,9.6])s.box(7.1,.16,7.1,nt.concrete2,[0,d,0]);for(const d of[8.4,10.6])s.box(2.6,.9,.12,2832956,[0,d,3.52]),s.box(2.76,.1,.18,9408644,[0,d+.52,3.54]),s.box(2.76,.1,.18,9408644,[0,d-.52,3.54]),s.box(.12,.9,.12,2832956,[1.4,d,3.52]),s.box(.12,.9,.12,2832956,[-1.4,d,3.52]),s.box(.12,.12,.12,2832956,[3.52,d,0]),s.box(.12,.12,.12,2832956,[-3.52,d,0]);s.box(1.8,2.8,.16,3817534,[0,1.4,3.54]),s.box(2.2,.16,.5,nt.concrete2,[0,2.9,3.62]),s.box(2.4,.55,.12,3029562,[0,3.9,3.6]),s.box(2,.1,.14,nt.white,[0,3.98,3.66]),s.box(9.6,.4,9.6,nt.metal2,[0,16.7,0]),s.box(9.4,.7,9.4,nt.concrete,[0,17.25,0]),s.box(9.4,.7,9.4,nt.metal2,[0,20.15,0]),s.box(9.2,.1,9.2,2830896,[0,17,0]);for(const d of[-1,1])for(const f of[-1,1])s.box(.55,3.6,.55,nt.metal2,[d*4.42,18.7,f*4.42]);for(let d=-2;d<=2;d++){const f=d*1.72;s.box(.14,2.2,.2,nt.metal,[f,18.7,4.5]),s.box(.14,2.2,.2,nt.metal,[f,18.7,-4.5]),s.box(.2,2.2,.14,nt.metal,[4.5,18.7,f]),s.box(.2,2.2,.14,nt.metal,[-4.5,18.7,f])}s.box(2.4,.75,.8,4147271,[0,17.6,2.9]),s.box(1.2,.08,.5,8376575,[0,17.98,2.9]),s.box(1.5,.08,1.5,15786928,[0,20,0]),s.box(9.9,.4,9.9,nt.concrete2,[0,20.6,0]);for(const d of[-1,1])s.box(.12,1,9.5,nt.metal,[d*4.8,21.1,0]),s.box(9.5,1,.12,nt.metal,[0,21.1,d*4.8]);s.cyl(.22,.3,13,6,nt.metal,[0,27,0]),s.cyl(.1,.12,8,5,nt.metal2,[0,36,0]),s.box(3.2,.25,.25,nt.metal,[0,33,0]),s.box(.15,.15,3.2,nt.metal,[0,30.5,0]),s.box(2.4,1.4,2.4,nt.metal2,[0,22.2,-2.2]),s.box(.55,.4,2.4,nt.metal,[0,23.4,-2.2]);const o=14,r=11.6/o,l=.78,c=Math.atan2(11.6,l*o);for(let d=0;d<o;d++){const f=.4+r*(d+.5),p=12.4-d*l;s.box(2.2,.16,.84,nt.metal,[4.7,f,p]),s.box(.07,.95,.07,nt.metal,[5.72,f+.5,p])}s.box(.22,.38,16.1,nt.metal2,[3.66,6.2,7.1],[c,0,0]),s.box(.22,.38,16.1,nt.metal2,[5.74,6.2,7.1],[c,0,0]),s.box(.08,.08,16.1,nt.metal,[5.74,7.2,7.1],[c,0,0]);const h=s.mesh(zt());n.add(h);for(const[d,f,p]of[[1,0,0],[-1,0,0],[0,1,Math.PI/2],[0,-1,Math.PI/2]]){const x=mn(8.8,2.2,.18,[d*4.5,18.7,f*4.5],[0,p,0]);n.add(x)}const u=new Yt(new ke(1.6,14,7,0,Math.PI*2,0,Math.PI/2.7),new Ae({color:13224120,side:ai,roughness:.6}));return u.rotation.x=-1.1,u.position.set(2.6,22.4,0),n.add(u),a.addBuilding(n,{x:t,z:e,rot:i,hw:5,hd:5,hp:700,radius:12,name:"CONTROL TOWER"}),n}function Ki(a,t,e,i=0,n=1){const s=new Bt;s.position.set(t,0,e),s.rotation.y=i,s.scale.setScalar(n);const o=new Lt,r=22,l=14,c=7;o.box(r+2,.5,l+2,nt.concrete2,[0,.25,0]),o.box(r,c,l,6975076,[0,c/2,0]),ys(o,r,l,2.7,c,6581088,{thickness:.3,overhang:.7,gableColor:6975076,ridgeColor:5331023,fasciaColor:10132108,bargeColor:9409416});for(let u=0;u<8;u++){const d=-r/2+1.6+u*2.7;o.box(.1,.05,Math.hypot(l/2,2.7)+.5,4673094,[d,c+1.62,l*.27],[Math.atan2(2.7,l/2),0,0]),o.box(.1,.05,Math.hypot(l/2,2.7)+.5,4673094,[d,c+1.62,-l*.27],[-Math.atan2(2.7,l/2),0,0])}for(let u=0;u<10;u++)o.box(.2,c-.5,.15,5922645,[-r/2+1+u*2.2,c/2,l/2+.05]);for(let u=0;u<2;u++){o.box(4.4,4.4,.18,4080965,[-5.5+u*11,2.4,l/2+.1]);for(let d=0;d<7;d++)o.box(4.2,.1,.22,5857376,[-5.5+u*11,.7+d*.55,l/2+.2]);o.box(4.8,.5,.3,nt.yellow,[-5.5+u*11,4.9,l/2+.12])}o.box(r-2,.8,.2,nt.metal2,[0,5.8,l/2+.1]);for(let u=0;u<4;u++)o.box(1.2,.7,.1,2896693,[-6+u*4,6.2,l/2+.2]);o.box(2.8,3.1,.2,4015172,[r/2-4,1.8,l/2+.15]),o.cyl(.3,.3,5,6,nt.metal,[r/2+.2,4,-3]),o.box(1.4,1.2,1,nt.concrete,[-r/2+3,c-.5,2]),o.box(.14,1.3,5.2,3029562,[r/2+.06,c+1.15,0]),o.box(.16,.14,4.4,nt.white,[r/2+.15,c+1.45,0]),o.box(.16,.14,3.2,nt.white,[r/2+.15,c+1.1,0]);const h=o.mesh(zt());return s.add(h),s.add(mn(3,1.1,.2,[-r/2-.05,4.2,0],[0,Math.PI/2,0])),a.addBuilding(s,{x:t,z:e,rot:i,hw:(r/2+1)*n,hd:(l/2+1)*n,hp:600,radius:18,name:"HARBOR WAREHOUSE"}),s}function un(a,t,e,i=0){const n=new Bt;n.position.set(t,0,e),n.rotation.y=i;const s=new Lt,o=17,r=9,l=4.4;s.box(o+2,.45,r+2,nt.concrete2,[0,.22,0]),s.box(o,l,r,8026216,[0,l/2,0]),ys(s,o,r,3,l,7170904,{thickness:.32,overhang:.5,gableColor:8026216,ridgeColor:5593163,fasciaColor:10131333,bargeColor:10131333});for(let h=0;h<6;h++){const u=-o/2+2+h*2.9;s.box(.09,.05,Math.hypot(r/2,3)+.3,4868930,[u,l+1.65,r*.25],[Math.atan2(3,r/2),0,0]),s.box(.09,.05,Math.hypot(r/2,3)+.3,4868930,[u,l+1.65,-r*.25],[-Math.atan2(3,r/2),0,0])}for(let h=0;h<5;h++)s.box(1.5,1.2,.18,2306612,[-6+h*3,2.4,r/2+.05]),s.box(1.7,.12,.3,nt.white,[-6+h*3,1.7,r/2+.12]),s.box(.12,1.35,.25,2896693,[-6+h*3,2.4,r/2+.13]);s.box(1.5,3,.18,3817534,[0,1.5,r/2+.07]),s.box(2,.2,.8,nt.concrete,[0,.3,r/2+.5]),s.box(1.2,.7,.7,9079676,[o/2-2,l+.8,0]),s.cyl(.16,.16,4,5,nt.metal,[o/2-.6,l+1.6,-3]),s.box(2.2,.5,.7,4869959,[-o/2+2,l+.8,1.5]),s.box(2.2,.16,.6,nt.concrete2,[0,.1,r/2+.8]);for(const h of[-1,1])for(const u of[-2.2,2.2])s.box(.14,1.1,1.3,2306612,[h*(o/2+.02),2.55,u]),s.box(.2,.1,1.55,10329485,[h*(o/2+.03),2.05,u]),s.box(.2,.1,1.55,10329485,[h*(o/2+.03),3.05,u]),s.box(.2,1.2,.1,10329485,[h*(o/2+.03),2.55,u-.7]),s.box(.2,1.2,.1,10329485,[h*(o/2+.03),2.55,u+.7]);s.box(.16,2.7,1.3,3817534,[o/2+.03,1.35,0]),s.box(.9,.12,1.8,4934980,[o/2+.45,3,0]);for(const h of[-1,1])for(const u of[-1,1])s.cyl(.11,.11,4.2,6,5067080,[h*(o/2-.35),2.1,u*(r/2-.2)]);const c=s.mesh(zt());return n.add(c),a.addBuilding(n,{x:t,z:e,rot:i,hw:o/2+1,hd:r/2+1,hp:450,radius:13,name:"BARRACKS"}),n}function Tn(a,t,e,i=0,n=1){const s=new Bt;s.position.set(t,0,e),s.rotation.y=i,s.scale.setScalar(n);const o=new Lt;o.box(4.9,.14,7.9,nt.darkCon,[0,.07,0]),o.box(4.2,2.15,7.2,7039569,[0,1.08,0]);for(let l=0;l<6;l++)o.box(.07,2.05,.07,5659458,[0,1.1,-3.3+l*1.32]);for(const l of[-1,1])for(const c of[-1,1])o.box(.12,2.2,.12,5199166,[l*2.05,1.1,c*3.55]);o.box(4.35,.2,7.35,5593669,[0,2.15,0]),ys(o,4.2,7.2,1.35,2.24,6844495,{ridgeAlongZ:!0,thickness:.16,overhang:.55,gableColor:7039569,ridgeColor:4869948,fascia:!1}),o.box(1.5,1.9,.16,2830119,[0,1,3.62]),o.box(1.66,.12,.22,5659458,[0,2,3.64]),o.box(.12,2,.22,5659458,[-.83,1,3.64]),o.box(.12,2,.22,5659458,[.83,1,3.64]),o.box(2.2,.13,.15,nt.white,[0,1.55,3.73]),o.box(.12,.55,.15,nt.red,[-.35,1.65,3.74]),o.box(.45,.13,.15,nt.red,[-.35,1.65,3.74]),o.box(.35,.55,.2,nt.metal,[2.1,1.4,3.4]);const r=o.mesh(zt());return s.add(r),a.addBuilding(s,{x:t,z:e,rot:i,hw:2.6*n,hd:4.1*n,hp:120,radius:7,name:"FIELD TENT"}),s}function si(a,t,e,i=0){const n=new Bt;n.position.set(t,0,e),n.rotation.y=i;const s=new Lt;s.box(5,.4,5,nt.concrete2,[0,.2,0]);for(const r of[-1,1])for(const l of[-1,1])s.box(.32,8,.32,nt.wood,[r*1.7,4,l*1.7]),s.box(.12,.12,4.2,nt.wood,[r*1.7,5.2,0],[0,0,.5]);s.box(4.2,.3,4.2,nt.wood,[0,8,0]),s.box(4,.14,4,nt.metal2,[0,8.2,0]),s.box(4,.2,4,nt.wood,[0,8.25,0]),s.box(3.6,.5,3.6,6053967,[0,8.6,0]),s.box(3.6,.5,3.6,6053967,[0,10.6,0]);for(const r of[-1,1])for(const l of[-1,1])s.box(.22,2.5,.22,5067331,[r*1.68,9.6,l*1.68]);ys(s,4.2,4.2,.95,10.85,5922642,{thickness:.18,overhang:.28,gableOverhang:.12,gableColor:6053967,ridgeColor:4146236,fasciaColor:7040865,bargeColor:7040865});for(let r=0;r<5;r++)for(const l of[-1,1])s.box(.62,.3,.4,nt.sand,[-1.55+r*.78,8.4,l*1.95]),s.box(.4,.3,.62,nt.sand,[l*1.95,8.4,-1.55+r*.78]),s.box(.62,.28,.4,nt.sand,[-1.55+r*.78,8.68,l*1.95]),s.box(.4,.28,.62,nt.sand,[l*1.95,8.68,-1.55+r*.78]);s.box(.15,8,.15,nt.metal,[2.6,4,1.5]);for(let r=0;r<10;r++)s.box(1.3,.12,.25,nt.metal,[2.6,1+r*.72,1.5]);s.box(.1,2.4,.1,nt.metal,[1.8,11,1.8]);const o=s.mesh(zt());return n.add(o),n.add(mn(2.9,1.3,.15,[0,9.6,1.78])),n.add(mn(.15,1.3,2.9,[1.78,9.6,0])),n.add(mn(2.9,1.3,.15,[0,9.6,-1.78])),n.add(mn(.15,1.3,2.9,[-1.78,9.6,0])),a.addBuilding(n,{x:t,z:e,rot:i,hw:2.8,hd:2.8,hp:240,radius:6,name:"WATCHTOWER"}),n}function ks(a,t,e,i=0,n=1){const s=new Bt;s.position.set(t,0,e),s.rotation.y=i,s.scale.setScalar(n);const o=new Lt;o.box(5,.6,5,nt.concrete2,[0,.3,0]),o.box(2.2,2.8,2.2,nt.metal2,[0,1.9,0]),o.box(1,1.6,1,6055016,[0,3.9,0]),o.cyl(.16,.22,6.5,7,nt.metal,[0,7.5,0]),o.box(2.2,2.6,.5,4936792,[0,4.1,1.1]),o.box(.6,.5,.7,nt.darkCon,[0,9.2,0]),o.box(5.5,.12,.18,nt.metal,[0,10.2,0]),o.box(.18,.12,3.2,nt.metal,[0,10.2,0]);const r=o.mesh(zt());s.add(r);const l=new Bt,c=new Lt;return c.add(new ke(2.5,18,9,0,Math.PI*2,0,Math.PI/2.8),12172722,[0,0,0]),c.cyl(.08,.12,2.3,6,nt.metal,[0,-.6,0]),l.add(c.mesh(zt())),l.position.set(0,10.5,0),l.rotation.x=-1.05,s.add(l),a.radars=a.radars||[],a.radars.push(l),o.box(2.4,.5,.1,nt.yellow,[0,1.5,1.2]),o.box(2.4,.5,.1,nt.red,[0,1.5,-1.2]),a.addBuilding(s,{x:t,z:e,rot:i,hw:3,hd:3,hp:300,radius:8,name:"RADAR STATION"}),s}function Ci(a,t,e,i=1){const n=new Bt;n.position.set(t,0,e),n.scale.setScalar(i);const s=new Lt,o=4.2,r=7;s.cyl(o+.6,o+.6,.4,18,nt.concrete2,[0,.2,0]),s.cyl(o,o,r,20,10723988,[0,r/2+.4,0]),s.sphere(o,11052952,[0,r+.3,0],20,[1,.32,1]),s.cyl(o+.12,o+.12,.18,20,6974562,[0,r*.28,0]),s.cyl(o+.12,o+.12,.18,20,6974562,[0,r*.72,0]);for(let c=0;c<18;c++)s.box(1,.6,.1,c%2?nt.yellow:nt.black,[Math.cos(c/18*6.28)*o,5.5,Math.sin(c/18*6.28)*o],[0,-c/18*6.28,0]);for(let c=0;c<12;c++)s.box(.7,.1,.12,6974562,[-o-.02,.8+c*.58,0],[0,0,0]);s.box(.1,7.2,.12,6974562,[-o-.28,4,0]),s.box(.1,7.2,.12,6974562,[-o+.28,4,0]),s.cyl(.28,.28,10,8,8027248,[0,.8,-o-2.5],[Math.PI/2,0,0]),s.cyl(.28,.28,5,8,8027248,[0,.8,-o-7.4]),s.box(1.2,1.2,1.2,nt.metal,[0,.9,-o-7.6]),s.box(2.4,.5,.1,nt.white,[0,6.4,-o-.15]);const l=s.mesh(zt());return n.add(l),a.addBuilding(n,{x:t,z:e,hw:o+1,hd:o+1,hp:380,radius:10,name:"FUEL DEPOT"}),n}function Pn(a,t,e,i=0){const n=new Bt;n.position.set(t,0,e),n.rotation.y=i;const s=new Lt;s.box(6,1,6,nt.concrete2,[0,.5,0]);const o=20;for(const l of[-1,1])for(const c of[-1,1])s.box(.28,o,.28,nt.yellow,[l*1.2,o/2+.5,c*1.2]);for(let l=0;l<8;l++)s.box(2.4,.16,.16,nt.yellow,[0,2+l*2.4,1.2],[0,0,.5]),s.box(2.4,.16,.16,nt.yellow,[0,2+l*2.4,-1.2],[0,0,-.5]),s.box(.16,.16,2.4,nt.yellow,[1.2,2+l*2.4,0],[.5,0,0]),s.box(.16,.16,2.4,nt.yellow,[-1.2,2+l*2.4,0],[-.5,0,0]);s.box(4.2,3,3.4,5200478,[0,o+1.8,0]),s.box(3,1.3,2.4,2897980,[0,o+2.2,1.5]),s.box(1.4,.8,24,nt.yellow,[0,o+4.2,9],[-.13,0,0]),s.box(1,.5,22,3817275,[0,o+4.55,9],[-.13,0,0]),s.box(4,2.2,3,4935497,[0,o+3.5,-3.5]),s.cyl(.06,.06,12,4,2238502,[0,o+1,15],[0,0,0]),s.box(1,.8,1,2896693,[0,o-4.2,18]),s.box(1.6,.2,.2,nt.yellow,[0,o+4,21]),s.box(.2,2,.2,nt.metal,[0,o+5.2,0]);const r=s.mesh(zt());return n.add(r),a.addBuilding(n,{x:t,z:e,rot:i,hw:4,hd:4,hp:550,radius:12,name:"HARBOR CRANE"}),n}function Ie(a,t,e,i,n,s=3,o=!0){const r=new Bt,l=new Lt,c=i-t,h=n-e,u=Math.hypot(c,h),d=Math.atan2(c,h),f=Math.max(2,Math.round(u/.8));for(let x=0;x<s;x++)for(let m=0;m<f;m++){const g=(m+.5)/f,y=t+c*g,M=e+h*g,_=a.groundAt(y,M)+.25+x*.38,S=x%2*.3;l.box(.8,.4,.42,x%2?9602143:8878680,[y+Math.sin(d)*S,_,M+Math.cos(d)*S],[.05,d+(m%3-1)*.08,.04])}const p=l.mesh(zt());return p.receiveShadow=!0,r.add(p),a.scene.add(r),o&&a.addCollider((t+i)/2,(e+n)/2,.55,u/2,d),r}function il(a,t,e,i,n=14,s=2.4){for(let o=0;o<n;o++){if(o<s||o>n-s)continue;const r=o/n*Math.PI*2,l=(o+1)/n*Math.PI*2;Ie(a,t+Math.cos(r)*i,e+Math.sin(r)*i,t+Math.cos(l)*i,e+Math.sin(l)*i,2,!1)}}function En(a,t,e,i,n=20,s=0,o=5.5){const r=new Bt;r.position.set(t,0,e),r.rotation.y=s;const l=new Lt;l.box(n,.5,i,nt.concrete,[0,o,0]),l.box(n+.6,.6,.5,nt.concrete2,[0,o-.1,-i/2]),l.box(n+.6,.6,.5,nt.concrete2,[0,o-.1,i/2]);for(let h=0;h<Math.ceil(i/10);h++)for(const u of[-1,1])l.cyl(.55,.65,o+4,8,7039840,[u*n/2-u*1.5,(o-3)/2,-i/2+5+h*10]);for(let h=0;h<Math.ceil(i/5);h++)l.box(n,.08,.1,8223855,[0,o+.3,-i/2+2.5+h*5]);for(let h=0;h<4;h++)l.cyl(.35,.4,.9,8,nt.black,[-n/2+2,o+.7,-i/2+10+h*(i-20)/3]),l.cyl(.35,.4,.9,8,nt.black,[n/2-2,o+.7,-i/2+10+h*(i-20)/3]);for(let h=0;h<3;h++)l.box(2.2,1.6,1.4,h%2?nt.rust:nt.green2,[-n/2+3,o+1.1,2+h*3],[0,.2*h,0]);const c=l.mesh(zt());return r.add(c),a.scene.add(r),a.addSurface(t,e,n/2,i/2,o+.28,s),r}function Ri(a,t,e){const i=new Bt;i.position.set(t,a.groundAt(t,e),e);const n=new Lt;n.cyl(8,8.2,.25,24,nt.concrete2,[0,.16,0]),n.cyl(7.2,7.2,.06,24,7303269,[0,.31,0]),n.box(.6,.06,3.6,nt.white,[-1.6,.35,0]),n.box(.6,.06,3.6,nt.white,[1.6,.35,0]),n.box(3.8,.06,.6,nt.white,[0,.35,0]);for(let o=0;o<8;o++){const r=o/8*Math.PI*2;n.cyl(.16,.16,.2,5,nt.yellow,[Math.cos(r)*7.4,.3,Math.sin(r)*7.4])}const s=n.mesh(zt());return i.add(s),a.scene.add(i),i}function g1(a,t){const e=new Bt;e.position.set(t.x,0,t.z);const i=a.groundAt(t.x,t.z),n=new Lt;n.cyl(.14,.18,11,8,9080194,[0,i+5.5,0]),n.sphere(.24,13223862,[0,i+11.1,0],6),n.box(.9,.5,.9,nt.concrete2,[0,i+.25,0]),n.box(.1,.1,2.2,2370088,[0,i+8.6,0]);const s=n.mesh(zt());e.add(s);const o=new Ae({color:4956136,side:ai,roughness:.8}),r=new di(3.2,1.9,8,4),l=new Yt(r,o);return l.position.set(1.65,i+9.6,0),e.add(l),a.scene.add(e),a.flags=a.flags||{},a.flags[t.id]={group:e,cloth:l,clothMat:o,y:i},e}function Ze(a,t,e,i=0){const n=new Bt;n.position.set(t,a.groundAt(t,e),e),n.rotation.y=i;const s=new Lt;let o=0;for(let l=0;l<3;l++){const c=1+l%2*.2;s.box(1.3*c,1,1.3*c,l%2?7232058:5595199,[0,o+.5,0]),s.box(1.34*c,.08,1.34*c,3944994,[0,o+.55,0]),s.box(1.36*c,.1,.1,2761753,[0,o+.7,.62*c]);for(let h=0;h<2;h++)s.box(.1,.5,.05,12169370,[-.35+h*.7,o+.8,.66*c]);o+=1.02}s.box(1.2,1,1.2,5595199,[1.7,.5,.2]),s.box(1.2,1,1.2,7232058,[-1.7,.5,-.1],[0,.3,0]);const r=s.mesh(zt());return r.castShadow=!0,n.add(r),a.scene.add(n),n}function no(a,t,e,i=0){const n=new Bt,s=new Lt,o=a.groundAt(t,e);for(let l=0;l<3;l++)s.box(.18,2.4,.18,4868932,[t,o+.85,e],[Math.PI/4,i+l*Math.PI/3,0]);const r=s.mesh(zt());return n.add(r),a.scene.add(n),n}function $s(a,t,e,i=0){const n=new Lt,s=a.groundAt(t,e);n.box(2.6,.5,.5,5921618,[t,s+.35,e]),n.box(.35,1.5,.35,5921618,[t-.8,s+.8,e],[0,0,.7]),n.box(.35,1.5,.35,5921618,[t+.8,s+.8,e],[0,0,-.7]),n.box(.35,1.6,.35,6579546,[t,s+.75,e+.2]);const o=n.mesh(zt());return a.scene.add(o),o}function Lu(a,t,e,i=0,n=1){const s=new Bt;s.position.set(t,a.groundAt(t,e),e),s.rotation.y=i,s.scale.setScalar(n);const o=new Lt,r=0;o.cyl(3.2,3.4,3.4,10,10852988,[0,r+1.8,0]),o.cyl(3.6,3.7,.4,10,9208426,[0,r+3.6,0]),o.cone(4.3,3,10,9073732,[0,r+5.2,0]),o.cone(4.4,1.2,10,8087356,[0,r+6.2,0]),o.box(1.4,2.2,.2,4010531,[0,r+1.3,3.35]),o.box(.9,.8,.2,1909792,[1.8,r+2.3,2.8]),o.cyl(.12,.16,4,5,5917234,[-2.3,r+4.8,0]),o.box(2.8,.4,2.8,6971466,[0,r+.2,0]);const l=o.mesh(zt());return s.add(l),a.scene.add(s),a.addCollider(t,e,3.2*n,3.2*n,i),a.addBuilding(s,{x:t,z:e,rot:i,hw:2.7*n,hd:2.7*n,hp:200,radius:5*n,name:"DWELLING",collide:!1,ground:!1,height:6*n}),s}function Iu(a,t,e,i=0){const n=new Bt;n.position.set(t,0,e),n.rotation.y=i;const s=a.groundAt(t,e),o=new Lt;for(const l of[-1,1])for(const c of[-1,1])o.cyl(.2,.25,4.5,6,5920069,[l*1.8,s+2.2,c*1.8]);o.box(4.4,.3,4.4,7038031,[0,s+4.5,0]),o.box(3.7,.3,3.7,8024151,[0,s+4.75,0]),o.box(3.7,.45,3.7,8024151,[0,s+6.62,0]);for(const l of[-1,1])for(const c of[-1,1])o.box(.24,1.95,.24,6249030,[l*1.72,s+5.72,c*1.72]);o.box(1.4,.08,1.4,15786928,[0,s+6.5,0]),ys(o,4.3,4.3,.95,s+6.85,5396554,{thickness:.18,overhang:.3,gableOverhang:.12,gableColor:8024151,ridgeColor:4475455,fasciaColor:6711643,bargeColor:6711643}),o.box(.12,.2,3.2,nt.metal,[0,s+4.9,1.9]),o.cyl(.08,.1,5,5,nt.metal,[1.5,s+9.6,1.5]),o.box(.2,.1,.2,nt.red,[1.5,s+12.1,1.5]);const r=o.mesh(zt());n.add(r);for(const[l,c]of[[0,1],[0,-1],[1,0],[-1,0]])n.add(mn(c?3.3:.12,1.25,c?.12:3.3,[l*1.8,s+5.95,c*1.8]));return a.addBuilding(n,{x:t,z:e,rot:i,hw:3,hd:3,hp:280,radius:8,name:"OBSERVATION POST",collide:!1,ground:!1}),a.addCollider(t,e,2,2,i),n}function x1(a,t,e,i=0){const n=new Bt;n.position.set(t,0,e),n.rotation.set(.12,i,.16);const s=new Lt;s.add(Te(5.5,2.4,22,.7,.4,0),6113850,[0,1.2,0]),s.box(4.4,1.8,8,5588023,[0,2.6,3]),s.box(4,1.4,4,4865074,[0,3.2,3.6]),s.box(.3,3.2,.3,4141866,[0,4.9,3.6]),s.box(3.2,2.2,.3,3813417,[0,2.3,-1]);for(let r=0;r<6;r++)s.box(.14,1.4,.14,6962988,[Math.sin(r)*2,2.6,-4+r*2],[0,0,.4]);s.box(4,.2,2,7158054,[1,1.4,-5],[.4,.2,0]);const o=s.mesh(zt());return n.add(o),a.scene.add(n),a.addCollider(t,e,3,9,i),n}function v1(a,t,e,i=350,n=44,s=0){const o=document.createElement("canvas");o.width=1024,o.height=128;const r=o.getContext("2d");r.fillStyle="#31332f",r.fillRect(0,0,1024,128);for(let _=0;_<2e3;_++){const S=40+Math.random()*18;r.fillStyle=`rgb(${S},${S},${S-2})`,r.fillRect(Math.random()*1024,Math.random()*128,2,2)}r.strokeStyle="rgba(226,222,198,.85)",r.lineWidth=3,r.setLineDash([34,30]),r.beginPath(),r.moveTo(30,64),r.lineTo(994,64),r.stroke(),r.setLineDash([]),r.strokeStyle="rgba(226,222,198,.75)",r.lineWidth=2;for(let _=0;_<8;_++)r.beginPath(),r.moveTo(34+_*10,16),r.lineTo(34+_*10,52),r.stroke(),r.beginPath(),r.moveTo(34+_*10,112),r.lineTo(34+_*10,76),r.stroke(),r.beginPath(),r.moveTo(990-_*10,16),r.lineTo(990-_*10,52),r.stroke(),r.beginPath(),r.moveTo(990-_*10,112),r.lineTo(990-_*10,76),r.stroke();r.font="bold 58px Arial",r.fillStyle="rgba(230,226,204,.9)",r.textAlign="center",r.fillText("09",110,84),r.save(),r.translate(914,64),r.rotate(Math.PI),r.fillText("27",0,20),r.restore(),r.strokeStyle="rgba(226,222,198,.8)",r.lineWidth=5,r.strokeRect(5,5,1014,118);const l=new ji(o);l.colorSpace=Ye,l.anisotropy=8;const c=a.groundAt(t,e),h=new di(i,n),u=new Ae({map:l,roughness:.85,metalness:.05}),d=new Yt(h,u);d.rotation.x=-Math.PI/2,d.rotation.z=s,d.position.set(t,c+.32,e),d.receiveShadow=!0,a.scene.add(d);const f=new Yt(new di(i*.75,16),new Ae({color:3619121,roughness:.9}));f.rotation.x=-Math.PI/2,f.rotation.z=s,f.position.set(t+22,c+.28,e-52),f.receiveShadow=!0,a.scene.add(f);const p=new Yt(new di(120,34),new Ae({color:3816500,roughness:.9}));p.rotation.x=-Math.PI/2,p.position.set(t+40,c+.27,e-62),p.receiveShadow=!0,a.scene.add(p);const x=new ke(.18,5,4),m=new Ve({color:16769696}),g=new Cn(x,m,80),y=new de;let M=0;for(let _=0;_<18;_++)for(const S of[-1,1])y.makeTranslation(t-i/2+10+_*(i-20)/17,c+.55,e+S*(n/2+1)),g.setMatrixAt(M++,y);return g.count=M,g.instanceMatrix.needsUpdate=!0,g.visible=!1,a.scene.add(g),a.runwayLights=g,d}function y1(a,t,e){const i=[[-14,-8,.3],[16,-2,-.5],[4,18,-.1],[-20,14,.8],[26,20,.2]];for(const[n,s,o]of i)Lu(a,t+n,e+s,o,.85+Math.random()*.3);Ie(a,t-4,e+30,t+12,e+30,1,!1)}const hh=[10129796,9143160,10721931,8551024,9668987,8222318],uh=[6971994,7629665,6248530],dh=[5065542,5789006,4539455];function _1(a,t,e,i,n,s,o,r,l){const c=new Bt;c.position.set(t,0,e),c.rotation.y=o;const h=new Lt,u=hh[r%hh.length],d=uh[r%uh.length],f=dh[r%dh.length],p=2832960;h.box(i+1.2,.7,n+1.2,d,[0,.35,0]),h.box(i,s,n,u,[0,s/2+.7,0]);const x=3.1,m=Math.max(2,Math.floor((s-1)/x));for(let S=0;S<m;S++){const b=1.5+S*x;if(b+1.2>s)break;h.box(i+.12,.18,n+.12,d,[0,b+1.15,0]),h.box(i*.64,1.15,.16,p,[0,b,n/2+.02]),h.box(i*.64,1.15,.16,p,[0,b,-n/2-.02]),h.box(.16,1.15,n*.56,p,[i/2+.02,b,0]),h.box(.16,1.15,n*.56,p,[-i/2-.02,b,0])}h.box(2.8,3,.24,3155743,[0,2.2,n/2+.05]);const g=s+.7;h.box(i+.8,.7,n+.8,f,[0,g+.35,0]),h.box(i-1.4,.5,n-1.4,3881526,[0,g+.55,0]);const y=1.2+l%3*.5;h.box(y,.9,y,7039586,[i*.2,g+1.1,-n*.15]),h.cyl(.55,.55,1.4,8,8024934,[-i*.22,g+1.4,n*.18]),r%3===0&&h.box(.16,3.4,.16,5527116,[0,g+2.2,0]);const M=h.mesh(zt());c.add(M);const _=Math.round(280+i*n*2.4+s*18);return a.addBuilding(c,{x:t,z:e,rot:o,hw:i/2+.6,hd:n/2+.6,hp:_,radius:Math.max(i,n)*.55,name:"CITY BLOCK",height:s}),c}function M1(a,t,e){const i=a.groundAt(t,e),n=Jx((t*73856093^e*19349663)>>>0),s=new Yt(new xs(26,27,.22,28),new Ae({color:9143671,roughness:.96}));s.position.set(t,i+.08,e),s.receiveShadow=!0,a.scene.add(s);const o=new Lt;for(let b=0;b<24;b++){const v=b/24*Math.PI*2;o.box(2.4,.45,.7,7301726,[t+Math.cos(v)*27,i+.22,e+Math.sin(v)*27],[0,-v,0])}const r=o.mesh(zt());a.scene.add(r);const l=new Lt;for(const b of[-121,-71,-21,21,71,121])l.box(9,.06,322,3487279,[t+b,i+.12,e]);for(const b of[-150,-101,-47,9,65,115,160])l.box(330,.06,9,3487279,[t,i+.12,e+b]);const c=l.mesh(zt(),!1,!0);a.scene.add(c);const h=new Lt;for(let b=-15;b<=15;b++)h.box(1.6,.04,.22,12038294,[t+b*10.5,i+.16,e+9]),h.box(.22,.04,1.6,12038294,[t+21,i+.16,e+b*10.5]);const u=h.mesh(zt(),!1,!1);a.scene.add(u);const d=a.groundAt(t,e-52),f=new Lt;f.box(26,10,16,11050895,[0,5,0]),f.box(27,.8,17,7498334,[0,10.2,0]),f.box(9,15,9,10261636,[0,7.5,-4]),f.box(9.6,.7,9.6,7300956,[0,15.1,-4]),f.box(2,4.5,.3,3023128,[0,2.5,8.1]);for(let b=0;b<3;b++)for(let v=-4;v<=4;v++)f.box(1.6,1.8,.2,2832960,[v*2.7,2.8+b*2.6,8.05]),f.box(1.6,1.8,.2,2832960,[v*2.7,2.8+b*2.6,-8.05]);f.add(Te(8,6,8,.5,.5,0),6248528,[0,17.9,-4]),f.box(.16,4.5,.16,5198152,[0,22.5,-4]);const p=f.mesh(zt()),x=new Bt;x.position.set(t,d,e-52),x.add(p),a.addBuilding(x,{x:t,z:e-52,hw:13.5,hd:8.5,hp:1500,radius:18,name:"CITY HALL",height:16});const m=a.groundAt(t+62,e+64),g=new Lt;g.cyl(2.4,3.2,16,8,9274742,[0,8,0]),g.cyl(3.4,3.4,1.1,8,7235420,[0,16.3,0]),g.cone(3.6,3.2,8,6051148,[0,18.4,0]),g.cyl(.2,.2,2.4,5,5000774,[0,20.5,0]);const y=g.mesh(zt()),M=new Bt;M.position.set(t+62,m,e+64),M.add(y),a.addBuilding(M,{x:t+62,z:e+64,hw:3,hd:3,hp:700,radius:7,name:"WATER TOWER",height:18});const _=[-146,-96,-46,46,96,146],S=[-128,-74,-20,38,92,138];for(const b of _)for(const v of S){if(Math.hypot(b,v)<62||b===-46&&(v===-74||v===-20)||b===46&&v===38)continue;const w=(n()-.5)*6,P=(n()-.5)*6,C=20+n()*13,L=16+n()*12,F=7+n()*15+(Math.abs(b)<80&&Math.abs(v)<80?5:0),B=(n()-.5)*.1;_1(a,t+b+w,e+v+P,C,L,F,B,n()*6|0,n()*1e3|0)}for(let b=0;b<10;b++){const v=b/10*Math.PI*2,w=t+Math.cos(v)*34,P=e+Math.sin(v)*34,C=new Lt;C.cyl(.09,.12,4.2,5,4869189,[0,2.1,0]),C.box(1.2,.18,.18,4869189,[.5,4.1,0]),C.sphere(.22,16771504,[1,4,0],6);const L=C.mesh(zt(),!1,!1);L.position.set(w,a.groundAt(w,P),P),a.scene.add(L)}return Ze(a,t-16,e+16,.3),Ze(a,t+18,e-14,-.4),Ie(a,t+30,e+26,t+46,e+26,1.5,!1),Ie(a,t-46,e-30,t-30,e-30,1.5,!1),{x:t,z:e}}function fh(a,t,e){const i=a.groundAt(t,e),n=new Bt;n.position.set(t,0,e);const s=new Yt(new xs(13,13.4,.18,20),new Ae({color:9406319,roughness:.95}));s.position.set(t,i+.05,e),s.receiveShadow=!0,a.scene.add(s);const o=new Lt,r=a.groundAt(t,e-20);o.box(7.5,9,8,10327424,[0,r+4.5,-20]),o.box(8.1,.5,8.6,8485479,[0,r+9.1,-20]),o.box(3,7.5,3,10327424,[0,r+12.6,-22]),o.box(3.4,.35,3.4,8485479,[0,r+16.5,-22]),ys(o,8.1,8.6,2.6,r+9.35,7162932,{thickness:.22,overhang:.5,gableColor:10327424,fasciaColor:8088148}),o.cone(3.6,1.9,4,7162932,[0,r+17.3,-22],[0,Math.PI/4,0]),o.box(1.5,2.6,.18,4864040,[0,r+1.4,-15.9]);for(const h of[-2.4,2.4])o.box(.9,1.4,.16,2107436,[h,r+5.4,-15.9]);o.box(.16,1.1,.16,5527116,[0,r+18.5,-22]),o.box(1.4,.2,.2,5527116,[.6,r+18.9,-22]);const l=o.mesh(zt());l.position.set(t,0,e),a.scene.add(l),a.addCollider(t,e-20,4.2,4.4,0),a.addCollider(t,e-22,1.8,1.8,0);for(const[h,u,d,f]of[[-9,-2,.2,11618619],[9,1,-.3,4157066],[-3,9,.1,11569978],[7,-8,-.15,4880980]]){const p=a.groundAt(t+h,e+u),x=new Lt;for(const g of[-1.4,1.4])for(const y of[-1.1,1.1])x.cyl(.07,.08,2.3,5,6968117,[g,p+1.15,y]);x.box(3.4,.12,2.6,8019260,[0,p+1,0]),x.box(3.8,.14,3,f,[0,p+2.5,0],[0,0,.06]),x.box(.7,.55,.7,9207125,[-.9,p+1.35,.2]),x.box(.5,.38,.55,7760202,[.8,p+1.28,-.1]);const m=x.mesh(zt());m.position.set(t+h,0,e+u),m.rotation.y=d,a.scene.add(m),a.addCollider(t+h,e+u,1.5,1.2,d)}const c=[[-30,-6,.12,1.05],[-34,20,-.2,.9],[-20,34,.25,1.1],[0,38,.1,.95],[24,32,-.3,1],[35,12,.2,1.15],[31,-18,-.1,.9],[12,-34,.3,1.05],[-16,-35,-.15,.95]];for(const[h,u,d,f]of c)Lu(a,t+h,e+u,d,f);return Ie(a,t-18,e+44,t+4,e+44,1.4,!1),Ie(a,t-44,e-8,t-44,e+10,1.4,!1),Ze(a,t+12,e+8,.3),Ze(a,t-12,e-6,-.4),n}function ph(a,t,e){Ki(a,t-34,e-18,.05,1.15),Ki(a,t+18,e-24,-.08,1),Ki(a,t+44,e+20,.12,.9),Ci(a,t-46,e+26,1.1),Ci(a,t-30,e+34,.85),Ci(a,t-14,e+38,.7),Pn(a,t+28,e+40,.35),Pn(a,t+4,e+44,-.25),si(a,t-58,e-2,.35),si(a,t+58,e-2,-.35),un(a,t-10,e+14,Math.PI),Ze(a,t+32,e+4,.2),Ze(a,t+38,e+1,-.3),Ie(a,t-60,e+52,t-30,e+52,1.8,!1),Ie(a,t+12,e+55,t+44,e+55,1.8,!1);for(let i=0;i<6;i++){const n=new Lt,s=t+10+i%3*9,o=e-2+Math.floor(i/3)*7,r=a.groundAt(s,o),l=i%2?8011829:3561067;n.box(8.2,2.7,4.2,l,[0,1.35,0]),n.box(8.3,.18,4.3,2238506,[0,2.75,0]);for(let h=0;h<5;h++)n.box(.22,2.5,4.24,2041384,[-3.2+h*1.6,1.35,0]);const c=n.mesh(zt());c.position.set(s,r,o),a.scene.add(c),a.addCollider(s,o,4.2,2.2,0)}}function b1(a,t,e){Iu(a,t,e-12,0),un(a,t-28,e+26,0),un(a,t+30,e+24,Math.PI),si(a,t-52,e-28,.35),si(a,t+52,e-28,-.35),si(a,t-52,e+42,.65),si(a,t+52,e+42,-.65),ks(a,t+26,e-34,0,.85),Ci(a,t-30,e-30,.7),Ri(a,t+50,e-4),il(a,t,e,34,18,2.8),Ie(a,t-62,e+8,t-62,e+46,2,!1),Ie(a,t+62,e+8,t+62,e+46,2,!1),$s(a,t-16,e+50,.4),$s(a,t+18,e+52,-.3),Ze(a,t-6,e+12,.2)}const dr={blue:{uniform:3887976,uniform2:3031892,helmet:3361114,vest:1910573,accent:4956136,patch:2841733},red:{uniform:7225657,uniform2:5714733,helmet:5910827,vest:2760733,accent:15229263,patch:8205098}},mh=[12159592,10120270,8212792,13081206],gh={rifleman:{pack:2764841,band:null,bulk:1},medic:{pack:12567736,band:14211535,bulk:1.05},engineer:{pack:4933172,band:13939798,bulk:1.08},support:{pack:3160109,band:null,bulk:1.2},scout:{pack:3291694,band:9080682,bulk:.92},crew:{pack:2304037,band:null,bulk:.95},pilot:{pack:3095094,band:null,bulk:.95,flight:!0},naval:{pack:2503226,band:null,bulk:1}};function S1(a,t,e,i=1){let n=i;const s=()=>(n=n*16807%2147483647,n/2147483647);for(const o of e)for(let r=0;r<4;r++){const l=.1+s()*.16,c=.08+s()*.14;a.box(l,c,.012,t,[o[0]+(s()-.5)*o[3],o[1]+(s()-.5)*o[4],o[2]],[0,0,(s()-.5)*.5])}}function Du(a,t="rifleman"){const e=dr[a]||dr.blue,i=gh[t]||gh.rifleman,n=mh[Math.floor(Math.random()*mh.length)],s=i.flight,o=s?4016706:e.uniform,r=s?3160884:e.uniform2,l=new Bt,c=zt({roughness:.82,metalness:.05}),h={rifleman:"RIFLEMAN",medic:"MEDIC",engineer:"ENGINEER",support:"SUPPORT",scout:"SCOUT",crew:"CREW",pilot:"PILOT",naval:"NAVAL"},u=new Lt;u.box(.52,.24,.32,r,[0,.04,0]),u.box(.55,.06,.34,2501158,[0,.16,0]),u.add(new Ne(.55,.52,.32,2,2,2),o,[0,.42,0]),u.box(.46,.16,.06,r,[0,.55,-.16]),u.box(.48,.2,.02,e.patch,[0,.36,-.166]),u.box(.5,.34,.07,i.pack===12567736?3818042:i.pack,[0,.44,.19]),u.box(.5,.36,.09,1712160,[0,.42,.21]);for(let _=0;_<3;_++)u.box(.12,.1,.045,3027756,[-.15+_*.15,.3,.265]);u.cyl(.1,.115,.1,7,n,[0,.72,0]),u.sphere(.155,n,[0,.82,-.01],8,[.92,1.04,.96]),u.box(.12,.05,.1,7031608,[0,.75,-.13]),u.box(.07,.028,.02,1643794,[0,.84,-.162]),s?(u.sphere(.185,3819584,[0,.885,.01],8,[1,.85,1.05]),u.box(.24,.08,.12,1581091,[0,.86,-.15]),u.box(.22,.055,.015,6261398,[0,.87,-.215])):(u.sphere(.178,e.helmet,[0,.885,.01],8,[1,.72,1.03]),u.box(.32,.07,.3,e.helmet,[0,.83,.02]),u.box(.2,.06,.12,2304556,[0,.84,-.15]),u.box(.08,.04,.05,3095871,[.06,.84,-.19]),u.box(.04,.2,.04,2237988,[.14,.74,-.05]));const d=i.bulk>1.1?.46:.38;if(u.box(d,.44*i.bulk,.22,i.pack,[0,.45,.29]),u.box(d*.8,.16,.12,2764843,[0,.3,.36]),t==="medic"&&(u.box(.16,.1,.02,12728882,[0,.48,.295]),u.box(.06,.16,.02,12728882,[0,.48,.296]),u.box(.08,.22,.02,15000278,[.22,.42,0])),t==="support"){u.box(.2,.24,.14,4868925,[.22,.36,.2]);for(let _=0;_<3;_++)u.box(.05,.16,.05,10128210,[-.08+_*.08,.36,-.21])}t==="engineer"&&(u.box(.18,.12,.1,6969915,[-.18,.3,.28]),u.box(.12,.18,.02,i.band,[.18,.5,.24])),t==="scout"&&u.box(.3,.1,.03,i.band,[0,.61,.19]),(t==="naval"||t==="crew")&&u.box(.3,.08,.02,e.accent,[0,.58,-.18]),u.box(.1,.12,.02,e.accent,[-.18,.53,-.17]),u.box(.1,.05,.02,15328725,[-.18,.56,-.182]);for(const _ of[-1,1])u.box(.16,.13,.3,r,[_*.29,.56,0]),u.box(.12,.05,.32,2304036,[_*.3,.61,0]),u.box(.055,.34,.04,1777950,[_*.14,.45,-.17],[0,0,_*.06]);u.box(.1,.06,.03,9080702,[0,.44,-.185]),u.box(.13,.13,.08,3751983,[-.16,.27,-.2]),u.box(.1,.1,.07,3093801,[.17,.26,-.2]),u.box(.07,.12,.07,5922115,[.22,.4,-.16]),u.box(.06,.1,.06,6969914,[-.22,.4,-.16]),u.box(.16,.22,.09,2238495,[.14,.5,.34]),u.cyl(.012,.012,.55,4,1382933,[.2,.78,.34]),u.cyl(.07,.07,.14,6,4870456,[-.2,.3,.3],[0,0,Math.PI/2]),u.box(.05,.07,.05,11106904,[0,.81,-.17]),u.box(.09,.02,.03,5913388,[0,.755,-.165]);for(const _ of[-1,1])u.box(.03,.06,.05,11106904,[_*.155,.81,-.01]);u.box(.34,.035,.32,2765097,[0,.855,.02]),u.box(.22,.05,.05,1317400,[0,.9,-.15]),u.box(.08,.07,.03,11577450,[0,.16,-.17]),u.box(.11,.2,.08,2435618,[.24,.05,.06]),S1(u,r,[[0,.42,.166,.35,.3],[.18,.3,.165,.15,.2]],9+(a==="red"?3:0));const f=u.mesh(c);f.position.y=.95,l.add(f);function p(_,S){const b=new Lt;b.sphere(.105,o,[0,-.02,0],7),b.add(new Ne(.15,.34,.17,2,2,2),o,[_*.012,-.19,0]),b.sphere(.095,r,[_*.015,-.37,0],6),b.add(new Ne(.13,.3,.15,2,2,2),o,[_*.015,-.52,-.01]),b.box(.13,.13,.17,2435880,[_*.015,-.69,-.02]),t==="medic"&&b.box(.08,.1,.02,14211535,[_*.08,-.22,-.085]),t==="engineer"&&b.box(.09,.06,.02,13939798,[_*.08,-.24,-.085]),b.box(.12,.1,.15,2764843,[0,-.35,0]),b.box(.1,.1,.1,1975328,[0,-.74,-.02]),S&&(b.box(.075,.11,.62,2237988,[0,-.7,-.23]),b.box(.055,.07,.3,3225136,[0,-.7+.02,-.62]),b.cyl(.022,.022,.52,6,1645852,[0,-.7+.025,-.95],[Math.PI/2,0,0]),b.cyl(.033,.033,.12,6,2237988,[0,-.7+.025,-1.23],[Math.PI/2,0,0]),b.box(.055,.2,.11,2501416,[0,-.7-.14,-.19],[.35,0,0]),b.box(.06,.12,.25,2896429,[0,-.7+.02,.22]),b.box(.05,.03,.3,1909280,[0,-.7+.075,-.28]),b.box(.045,.09,.05,988179,[0,-.7+.14,-.25]),b.box(.03,.04,.04,7031864,[0,-.7-.01,-.55]),b.box(.1,.06,.04,4869960,[0,-.7+.035,-1.1]),b.box(.05,.05,.16,1053715,[0,-.7+.1,-.62]),b.box(.03,.03,.2,1711644,[0,-.7+.15,-.55]),b.box(.015,.13,.015,2435623,[-.035,-.7-.05,-1]),b.box(.015,.13,.015,2435623,[.035,-.7-.05,-1]),b.box(.03,.14,.03,2764843,[0,-.7-.12,-.62]));const v=b.mesh(c),w=new Bt;return w.position.set(_*.3,1.47,0),w.add(v),l.add(w),w}const x=p(-1,!1),m=p(1,!0);function g(_){const S=new Lt;S.add(new Ne(.19,.4,.2,2,2,2),r,[0,-.2,0]),S.sphere(.11,r,[0,-.42,0],6),S.add(new Ne(.17,.38,.18,2,2,2),r,[0,-.6,.01]),S.box(.19,.14,.27,2106399,[0,-.83,-.045]),S.box(.2,.05,.3,1382421,[0,-.9,-.05]),S.box(.17,.08,.14,2764328,[0,-.76,-.1]),S.box(.18,.12,.2,2830378,[0,-.38,-.02]),S.box(.2,.03,.29,1053456,[0,-.92,-.05]),S.box(.14,.06,.1,1711642,[0,-.82,-.18]),t==="support"&&S.box(.13,.12,.03,10128210,[0,-.3,-.11]);const b=S.mesh(c),v=new Bt;return v.position.set(_*.135,.95,0),v.add(b),l.add(v),v}const y=g(-1),M=g(1);return l.userData={team:a,role:t,roleName:h[t]||"RIFLEMAN",torso:f,armL:x,armR:m,legL:y,legR:M,mat:c},l.scale.setScalar(.98),{group:l,torso:f,armL:x,armR:m,legL:y,legR:M,mat:c,team:a,role:t}}function w1(a,t,e,i,n,s=null){const o=dr[a]||dr.blue,r=zt({roughness:.85,metalness:.03}),l=new Bt,c=[],h=(f,p,x,m,g,y=1,M=1,_=1,S=.3)=>{const b=new Lt;b.add(f,p,[0,0,0],[0,0,0],[y,M,_]);const v=b.mesh(r);return v.position.set(e+x,i+m,n+g),v.userData.radius=S,v.userData.vel=new A((s?s.x:0)+(Math.random()-.5)*3,2+Math.random()*4,(s?s.z:0)+(Math.random()-.5)*3),v.userData.rotVel=new A((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),v.userData.settled=!1,l.add(v),c.push(v),v},u=new Lt;u.add(new Ne(.55,.62,.32),o.uniform,[0,.28,0]),u.box(.5,.34,.1,1844258,[0,.3,.16]),u.sphere(.16,11106904,[0,.66,0],7),u.sphere(.18,o.helmet,[0,.71,0],7,[1,.8,1.05]),u.box(.36,.2,.22,2370344,[0,.32,.27]);const d=u.mesh(r);return d.position.set(e,i+.95,n),d.userData.radius=.34,d.userData.vel=new A((s?s.x:0)+(Math.random()-.5)*2,2.4,(s?s.z:0)+(Math.random()-.5)*2),d.userData.rotVel=new A((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5),l.add(d),c.push(d),h(new Ne(.16,.68,.17),o.uniform,-.34,1.1,0,1,1,1,.3),h(new Ne(.16,.68,.17),o.uniform,.34,1.1,0,1,1,1,.3),h(new Ne(.19,.9,.2),o.uniform2,-.14,.45,0,1,1,1,.35),h(new Ne(.19,.9,.2),o.uniform2,.14,.45,0,1,1,1,.35),l.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),{group:l,parts:c}}function T1(a,t,e){const i=t1("F"),n=t??i?.x??0,s=e??i?.z??2100,o=new Bt;o.position.set(n,0,s);const r=new Lt,l=4871002,c=3949643,h=3159610,u=2567216,d=5529187,f=2238250;r.add(Te(58,13,245,.95,.78,0),l,[0,6.5,12]),r.add(Te(30,12,62,.72,.18,0),l,[0,6.2,-145],[0,0,0]),r.add(Te(26,9,34,.58,.15,0),l,[0,5.2,-180]),r.box(58,2.2,280,c,[0,12.4,0]),r.box(8,8,4,l,[0,8.5,138]),r.box(4,4,10,f,[0,9,143]),r.box(44,1.2,16,c,[0,12.9,143]),r.box(40,.35,14,u,[0,13.7,143]),r.box(58.2,1,250,2764852,[0,1.2,10]),r.box(58.2,1.3,246,5923430,[0,3.4,10]),r.box(58.2,.5,246,9124658,[0,.85,10]),r.box(64,1.7,292,h,[0,13.7,-2]),r.box(58,.5,60,h,[0,14.3,-150]),r.box(30,1.4,130,h,[-13,13.9,-55],[0,.13,0]);for(const D of[-1,1]){r.box(2.4,1.2,280,c,[D*32.5,13.2,0]),r.box(.22,1,280,6055016,[D*33.6,14.6,0]);for(let O=0;O<24;O++)r.box(.12,1.4,.12,6055016,[D*33.4,15.2,-133+O*11.5]);r.box(2.6,.3,280,6384238,[D*33.4,15.9,0])}for(const D of[-110,-20,70])r.box(17,.4,20,u,[-10,14.75,D]),r.box(17,.1,.2,9079416,[-10,14.98,D-9.8]),r.box(17,.1,.2,9079416,[-10,14.98,D+9.8]);r.box(17,9,44,d,[23,18.7,-18]),r.box(15,4.5,34,d,[22,25.5,-12]),r.box(10,4,16,d,[20,29.5,-6]),r.box(8,9,8,d,[20,36.5,-4]),r.box(12,.5,20,6976376,[22,30.3,-22]),r.box(10,.5,14,6976376,[21,24.5,2]);for(let D=0;D<7;D++)r.box(.3,.9,2,1715254,[14.55,21.5,-34+D*4.2]);for(let D=0;D<5;D++)r.box(.3,.8,1.8,1715254,[14.55,25.8,-24+D*4.2]);r.box(.4,1.6,12,1386031,[15.05,29.7,4]),r.box(.4,1.4,6,1386031,[15.05,33.5,-4]),r.cyl(.25,.35,17,8,7173239,[20,42,-4]),r.cyl(.15,.2,8,6,5923429,[20,50,-4]),r.box(3.4,.2,.2,9080978,[20,46,-4]),r.box(.2,.2,4,9080978,[20,44,-4]),r.cyl(.9,1.1,1,10,7107446,[-24,15.4,-78]),r.cyl(.16,.2,2.4,6,2764335,[-24,16.6,-79.2],[Math.PI/2,0,0]),r.box(2.4,2,4,5199964,[24,15.6,82]);for(let D=0;D<6;D++)r.cyl(.24,.24,.1,6,2040869,[23.2+D%3*.8,16.4,80.6+Math.floor(D/3)*1.4],[Math.PI/2,0,0]);for(const D of[-1,1]){for(let O=0;O<30;O++)r.box(.08,1,.08,6647153,[D*31.6,15.2,-140+O*9.6]);r.box(.1,.1,286,6647153,[D*31.6,15.7,-2])}r.box(2,5,18,3949643,[-33,10.5,40]),r.box(26,1.2,12,u,[0,13.8,145],[-.12,0,0]),r.box(10,4,.2,4147020,[0,9.5,-196]);for(const D of[-6,6])r.box(1.2,.12,52,2304043,[D,14.65,-120]);for(let D=0;D<3;D++)r.box(42,.08,.08,1382682,[0,14.7,80+D*12]);r.box(13,2.6,.5,5199964,[16,16,-65],[-.38,0,0]),r.box(3.2,1.5,2.2,11835970,[-24,15.55,18]),r.box(2.2,.8,1.6,2830386,[-24,16.6,18]),r.box(.7,.7,.7,1909284,[-25.1,15.1,18]),r.box(.7,.7,.7,1909284,[-23.2,15.1,18]),r.box(1.2,5.5,1.2,5989222,[-27,17.1,96]),r.box(.9,.9,11,7173239,[-27,19.6,91],[.18,0,0]),r.cyl(.12,.12,6,6,2830386,[-27,20.4,85.6]),r.box(1.4,2.6,1.4,3423038,[-27,15.8,96]);for(const D of[-1,1])r.cyl(.34,.42,.8,8,2106663,[D*21,5.2,-132],[Math.PI/2,0,0]),r.box(.7,2.2,.7,3028023,[D*21,3.6,-128]),r.cyl(.28,.28,1.4,7,2238506,[D*25,13.4,112],[Math.PI/2,0,0]);for(let D=0;D<6;D++)r.cyl(.38,.38,1.3,8,14210498,[15.6,17.1,8+D*3.1],[0,0,Math.PI/2]);for(let D=0;D<3;D++)r.box(1,4.2,7.5,1317404,[14,16.4,8+D*9]);for(let D=0;D<3;D++)r.box(.4,.5,8.2,5989222,[13.6,18.6,8+D*9]);r.box(7,2.6,.22,4015433,[0,10.5,-178]);for(let D=0;D<4;D++)r.box(.16,3.2,.16,5133913,[D%2?18:-18,16.6,116+D*7]);const p=r.mesh(zt());o.add(p);const x=document.createElement("canvas");x.width=256,x.height=1024;const m=x.getContext("2d");m.fillStyle="rgba(0,0,0,0)",m.fillRect(0,0,256,1024),m.strokeStyle="rgba(220,218,200,.85)",m.lineWidth=3,m.setLineDash([26,22]),m.beginPath(),m.moveTo(128,40),m.lineTo(128,930),m.stroke(),m.setLineDash([]),m.strokeStyle="rgba(220,218,200,.7)",m.lineWidth=2;for(let D=0;D<10;D++)m.beginPath(),m.moveTo(62+D*14,20),m.lineTo(62+D*14,80),m.stroke();m.font="bold 74px Arial",m.fillStyle="rgba(225,223,205,.85)",m.textAlign="center",m.fillText("27",128,120),m.lineWidth=4,m.strokeStyle="rgba(225,223,205,.75)",m.strokeRect(84,700,88,240),m.beginPath(),m.moveTo(44,430),m.lineTo(212,430),m.stroke();const g=new ji(x);g.colorSpace=Ye;const y=new Yt(new di(52,270),new Ve({map:g,transparent:!0,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.set(0,14.58,-12),o.add(y);const M=new ke(.18,5,4),_=new Ve({color:16765562}),S=new Cn(M,_,90),b=new de;let v=0;for(const D of[-1,1])for(let O=0;O<34;O++)b.makeTranslation(D*26,14.9,-140+O*8.3),S.setMatrixAt(v++,b);for(let D=0;D<22;D++)b.makeTranslation(-24+D%2*48,14.9,120-D*3.4),S.setMatrixAt(v++,b);S.count=v,S.instanceMatrix.needsUpdate=!0,S.visible=!1,o.add(S),a.carrierLights=S;const w=new Bt,P=new Lt;P.box(3.6,.18,.18,10528424,[0,0,0]),P.box(.18,.18,3.2,10528424,[0,0,0]),P.box(1,.5,1,7041911,[0,-.3,0]),w.add(P.mesh(zt())),w.position.set(20,43.5,-4),o.add(w);const C=new Yt(new ke(2.1,16,8,0,Math.PI*2,0,Math.PI/3),new Ae({color:12568e3,side:ai,roughness:.6}));C.rotation.x=-1.2,C.position.set(18,30.6,-26),o.add(C);try{const D=Ys("blue");D.group.position.set(18,15.95,52),D.group.rotation.y=.35,D.group.scale.setScalar(1),o.add(D.group);const O=Ys("blue","attack");O.group.position.set(-8,15.95,28),O.group.rotation.y=.35,o.add(O.group);const tt=Ys("blue","bomber");tt.group.position.set(-12,16.2,8),tt.group.rotation.y=.16,o.add(tt.group);const X=Cu("blue");X.group.position.set(18,15.75,-40),X.group.rotation.y=1.2,X.group.scale.setScalar(.9),o.add(X.group),a.carrierRotors=[X.rotor]}catch(D){console.warn("carrier aircraft",D)}const L=[[10,14.56,6],[-6,14.56,90],[24,14.56,4],[-20,14.56,110]],F=[];L.forEach((D,O)=>{const tt=Du("blue",O===0?"naval":"crew");tt.group.position.set(D[0],D[1],D[2]),tt.group.rotation.y=O*1.7,tt.group.scale.setScalar(1.08),o.add(tt.group),F.push(tt)});const B=document.createElement("canvas");B.width=256,B.height=64;const I=B.getContext("2d");I.fillStyle="rgba(30,36,40,1)",I.fillRect(0,0,256,64),I.font="bold 46px Arial",I.fillStyle="#d8d8c8",I.textAlign="center",I.textBaseline="middle",I.fillText("CVN-71",128,34);const k=new ji(B);k.colorSpace=Ye;for(const D of[-1,1]){const O=new Yt(new di(7,1.75),new Ve({map:k}));O.position.set(23+D*8.52,19.2,-18),O.rotation.y=D*Math.PI/2,o.add(O)}return a.scene.add(o),a.addSurface(n,s,31,142,14.56),a.addSurface(n-13,s-55,14,65,14.56,.13),a.addSurface(n,s+143,21,7,13.88),a.addCollider(n+23,s-18,8.5,22,0),a.addCollider(n+22,s-12,8,17,0),a.addCollider(n+20,s-4,5,4,0),{group:o,radar:w,dish:C,crewModels:F,x:n,z:s,center:{x:n,z:s},deckY:14.56,spawns:{jets:[{x:n+12,z:s+110,yaw:0,y:14.56},{x:n-12,z:s+95,yaw:0,y:14.56},{x:n+4,z:s+72,yaw:0,y:14.56,variant:"bomber"}],helis:[{x:n+16,z:s+130,yaw:1.57,y:14.56}],infantry:[{x:n+22,z:s+100},{x:n+26,z:s+92},{x:n+18,z:s+88},{x:n-20,z:s+110},{x:n-26,z:s+100},{x:n+4,z:s+120},{x:n+8,z:s+80},{x:n-8,z:s+118}]}}}function mi(a,t,e,i=3,n=600){for(let s=20;s<n;s+=6){const o=a+Math.cos(e)*s,r=t+Math.sin(e)*s;if(fe(o,r)<-i){const l=Math.atan2(a-o,t-r);return{x:o,z:r,yaw:l}}}return{x:a+Math.cos(e)*120,z:t+Math.sin(e)*120,yaw:e}}function E1(a){return a.filter((t,e)=>a.findIndex(i=>Math.hypot(t.x-i.x,t.z-i.z)<3)===e)}function A1(a){const t=Object.fromEntries(Xs.map(o=>[o.id,o])),e={};{const o=t.A,r=o.x,l=o.z;v1(a,r,l,350,44,0),io(a,r-150,l-84,0),io(a,r-88,l-84,0),io(a,r-26,l-84,0),m1(a,r+60,l-82,0),Ci(a,r+120,l-78,1),Ci(a,r+158,l-80,.8),ks(a,r+208,l-32,0,.9),un(a,r+185,l-84,Math.PI),Ri(a,r+205,l+56),Ie(a,r-210,l-25,r-170,l-25,2,!1),Ie(a,r+130,l+38,r+170,l+38,2,!1);const c=Ys("red");c.group.position.set(r+75,a.groundAt(r+75,l-67),l-67),c.group.rotation.y=1.65,c.group.scale.setScalar(.92),a.scene.add(c.group),e.A={infantry:[{x:r-185,z:l-46},{x:r-125,z:l-48},{x:r-55,z:l-48},{x:r+15,z:l-47},{x:r+95,z:l-40},{x:r+165,z:l-22},{x:r-200,z:l-8},{x:r+120,z:l+28},{x:r+30,z:l+28},{x:r-150,z:l-25}],jets:[{x:r-145,z:l,yaw:-Math.PI/2},{x:r-105,z:l,yaw:-Math.PI/2},{x:r-45,z:l,yaw:-Math.PI/2,variant:"bomber"}],helis:[{x:r+205,z:l+56,yaw:0}],tanks:[{x:r-205,z:l+64,yaw:-Math.PI/2},{x:r-160,z:l+64,yaw:-Math.PI/2}],apcs:[{x:r-105,z:l+64,yaw:-Math.PI/2}],trucks:[{x:r-45,z:l+64,yaw:-Math.PI/2},{x:r+10,z:l+64,yaw:-Math.PI/2}],buggies:[{x:r+65,z:l+64,yaw:-Math.PI/2}],boats:[]}}{const o=t.B,r=o.x,l=o.z;Tn(a,r-78,l-58,.1),Tn(a,r-42,l-64,-.05),Tn(a,r-6,l-58,.08),Tn(a,r+30,l-52,-.1),Tn(a,r-46,l-8,.2),Tn(a,r+44,l-6,-.2),si(a,r-100,l+38,.2),si(a,r+96,l+38,-.2),ks(a,r-72,l-80,.4,.75),Ci(a,r-108,l-18,.65),Ri(a,r+58,l+32),Ze(a,r-90,l+10,.5),Ze(a,r-20,l+52,-.3),Ie(a,r-90,l+56,r-40,l+56,2,!1),Ie(a,r+20,l+58,r+70,l+58,2,!1),il(a,r,l-4,20,10,2.2),$s(a,r-100,l+78,.3),$s(a,r+80,l+80,-.4),no(a,r-44,l+84,.2),no(a,r+30,l+86,.6);const c=mi(r,l+70,Math.PI/2,2.6,400),h=mi(r-34,l+74,Math.PI*.42,2.6,400),u=mi(r+36,l+74,Math.PI*.58,2.6,400);e.B={infantry:[{x:r-40,z:l+20},{x:r-10,z:l+24},{x:r+20,z:l+20},{x:r-60,z:l+40},{x:r+40,z:l+42},{x:r-80,z:l+26},{x:r+78,z:l+26},{x:r-20,z:l-30},{x:r+30,z:l-30}],jets:[],helis:[{x:r+58,z:l+32,yaw:.4}],tanks:[{x:r-60,z:l-66,yaw:0},{x:r-20,z:l-70,yaw:0},{x:r+24,z:l-70,yaw:0},{x:r+62,z:l-66,yaw:0}],apcs:[{x:r-90,z:l-52,yaw:0},{x:r+84,z:l-52,yaw:0}],trucks:[{x:r-6,z:l+44,yaw:Math.PI},{x:r+40,z:l+40,yaw:Math.PI}],buggies:[{x:r-52,z:l+42,yaw:Math.PI}],boats:[c,{x:h.x-22,z:h.z+12,yaw:h.yaw},{x:u.x+26,z:u.z+12,yaw:u.yaw}]}}{const o=t.C,r=o.x,l=o.z,c=a.groundAt(r,l)+1.6;Ki(a,r-78,l-74,0),Ki(a,r-16,l-82,0),un(a,r+80,l-78,Math.PI),Pn(a,r+20,l+12,.5),Pn(a,r+80,l+16,-.4),En(a,r+20,l+120,190,22,0,c),En(a,r+88,l+128,120,14,.22,c),Ci(a,r-96,l-40,.8),Ze(a,r-30,l-16,.3),Ze(a,r+54,l-24,-.2),Ie(a,r-60,l+54,r-30,l+74,2,!1),si(a,r-104,l-10,.2),Ri(a,r-80,l+20);const h=Ga();h.position.set(r+42,a.groundAt(r+42,l-34),l-34),h.rotation.y=.1,a.scene.add(h);const u=Ga();u.position.set(r+42,a.groundAt(r+42,l-40),l-40),u.rotation.y=.1,a.scene.add(u);const d=Ga();d.position.set(r+50,a.groundAt(r+50,l-37)+2.5,l-37),d.rotation.y=.1,a.scene.add(d),a.addCollider(r+46,l-37,4,6,.1);const f=mi(r+30,l+110,Math.PI/2,3.2,500),p=mi(r+96,l+120,Math.PI/2,3.2,500);e.C={infantry:[{x:r-40,z:l-20},{x:r-6,z:l-34},{x:r+30,z:l-44},{x:r-62,z:l-52},{x:r+20,z:l+24},{x:r+56,z:l+8},{x:r-74,z:l+4},{x:r+86,z:l-34},{x:r-16,z:l+4}],jets:[],helis:[{x:r-80,z:l+20,yaw:0}],tanks:[{x:r-104,z:l-78,yaw:Math.PI/2}],apcs:[{x:r-64,z:l-88,yaw:Math.PI/2}],trucks:[{x:r-30,z:l-92,yaw:Math.PI/2},{x:r+4,z:l-96,yaw:Math.PI/2}],buggies:[{x:r+32,z:l-90,yaw:Math.PI/2}],boats:[f,{x:p.x+18,z:p.z+8,yaw:p.yaw}]}}{const o=t.D,r=o.x,l=o.z;un(a,r-54,l-52,0),un(a,r+30,l-54,0),si(a,r-72,l-78,0),si(a,r+72,l-78,0),si(a,r-72,l+62,Math.PI),si(a,r+72,l+62,Math.PI),ks(a,r+8,l-80,0,.9),Ci(a,r+56,l-18,.75),Ri(a,r-58,l+58),Ie(a,r-52,l-82,r-52,l-42,2,!1),Ie(a,r+44,l+66,r+44,l+36,2,!1),Ze(a,r-24,l-18,.2),Ze(a,r+10,l-14,-.4),il(a,r,l+2,38,16,2.2),e.D={infantry:[{x:r-20,z:l+6},{x:r+12,z:l+16},{x:r+26,z:l-18},{x:r-42,z:l+12},{x:r+55,z:l+4},{x:r-10,z:l-34},{x:r+40,z:l+42},{x:r-30,z:l+40},{x:r+10,z:l+20}],jets:[],helis:[{x:r-58,z:l+58,yaw:.3}],tanks:[{x:r+32,z:l+44,yaw:Math.PI},{x:r+68,z:l+2,yaw:Math.PI}],apcs:[{x:r-4,z:l+48,yaw:Math.PI}],trucks:[{x:r-26,z:l+58,yaw:Math.PI},{x:r-52,z:l+28,yaw:Math.PI}],buggies:[{x:r-58,z:l+6,yaw:Math.PI}],boats:[]}}{const o=t.E,r=o.x,l=o.z,c=a.groundAt(r,l)+1.7;Iu(a,r-8,l-28,.3),ks(a,r+30,l-44,.8,.55),Tn(a,r-42,l+16,.1,.8),Ze(a,r+22,l+24,.6),Ie(a,r-40,l-4,r-40,l-24,2,!1),Ri(a,r-52,l-30),x1(a,r+50,l+34,.5),En(a,r+70,l+2,180,12,Math.PI/2,c);const h=mi(r+80,l-6,0,3,400),u=mi(r+90,l+40,.2,3,400);e.E={infantry:[{x:r-20,z:l+18},{x:r+6,z:l+10},{x:r-40,z:l+2},{x:r+14,z:l-8},{x:r-30,z:l-40},{x:r+8,z:l+40},{x:r+40,z:l+8},{x:r-10,z:l-2}],jets:[],helis:[{x:r-52,z:l-30,yaw:.2}],tanks:[],apcs:[],trucks:[],buggies:[],boats:[h,{x:u.x-10,z:u.z+6,yaw:u.yaw}]}}{const o=T1(a,t.F.x,t.F.z);e.F={infantry:o.spawns.infantry.map(r=>({x:r.x,z:r.z})),jets:o.spawns.jets.map(r=>({...r})),helis:o.spawns.helis.map(r=>({...r})),tanks:[],apcs:[],trucks:[],buggies:[],boats:[]},a.carrier=o}{const o=t.G,r=o.x,l=o.z;M1(a,r,l),Ri(a,r,l+158),e.G={infantry:[{x:r-18,z:l+18},{x:r+20,z:l+22},{x:r-42,z:l+2},{x:r+40,z:l+8},{x:r-70,z:l+48},{x:r+70,z:l+48},{x:r-92,z:l-42},{x:r+92,z:l-40},{x:r+2,z:l-34},{x:r+2,z:l+40}],jets:[],helis:[{x:r,z:l+158,yaw:.4}],tanks:[{x:r-124,z:l+138,yaw:.6},{x:r+124,z:l+138,yaw:-.6}],apcs:[{x:r-146,z:l-112,yaw:.4}],trucks:[{x:r+146,z:l-108,yaw:1.2},{x:r-138,z:l+152,yaw:-1.1}],buggies:[{x:r+116,z:l+152,yaw:.2},{x:r-112,z:l+158,yaw:-.3}],boats:[]}}{const o=t.H,r=o.x,l=o.z;ph(a,r,l),Ri(a,r-64,l-64),e.H={infantry:[{x:r+10,z:l+20},{x:r-14,z:l+14},{x:r+4,z:l-12},{x:r-22,z:l-10},{x:r+28,z:l+34},{x:r-30,z:l+34},{x:r-8,z:l+44},{x:r+34,z:l-2},{x:r-44,z:l+4},{x:r+20,z:l-24}],jets:[],helis:[{x:r-64,z:l-64,yaw:0}],tanks:[{x:r-46,z:l+62,yaw:0},{x:r+42,z:l+62,yaw:Math.PI}],apcs:[{x:r-20,z:l-64,yaw:.2},{x:r+38,z:l-64,yaw:-.2}],trucks:[{x:r-60,z:l-32,yaw:.3},{x:r+48,z:l-26,yaw:-.3},{x:r-40,z:l+38,yaw:0}],buggies:[{x:r+56,z:l+14,yaw:-1.2}],boats:[]}}{const o=t.I,r=o.x,l=o.z;b1(a,r,l),e.I={infantry:[{x:r-8,z:l-2},{x:r+14,z:l-6},{x:r+2,z:l-24},{x:r-16,z:l+16},{x:r+22,z:l+18},{x:r,z:l+32},{x:r-32,z:l-4},{x:r+34,z:l-10},{x:r-14,z:l-32},{x:r+20,z:l-28}],jets:[],helis:[{x:r+50,z:l-4,yaw:0}],tanks:[{x:r-42,z:l+22,yaw:.2}],apcs:[{x:r+44,z:l+24,yaw:-.2}],trucks:[{x:r+26,z:l+46,yaw:0},{x:r-22,z:l+48,yaw:0}],buggies:[{x:r+52,z:l-26,yaw:-1.3}],boats:[]}}{const o=t.J,r=o.x,l=o.z,c=a.groundAt(r,l)+1.5;Ki(a,r-58,l-48,0,1.05),Ki(a,r-50,l+34,0,.9),Pn(a,r+20,l-52,.35),Pn(a,r+10,l+40,-.25),En(a,r+70,l-10,220,24,Math.PI/2,c),En(a,r+60,l+58,150,14,Math.PI/2,c),Ci(a,r-82,l,.75),un(a,r-70,l+66,Math.PI),si(a,r-92,l-70,.2),si(a,r-92,l+72,-.2),Ze(a,r+2,l-16,.3),Ze(a,r-20,l-14,-.25),Ie(a,r-96,l+4,r-68,l+4,1.8,!1);for(let d=0;d<5;d++){const f=r-70+d*12,p=l+4,x=a.groundAt(f,p),m=Ga();m.position.set(f,x,p),m.rotation.y=0,a.scene.add(m),a.addCollider(f,p,1.2,3,0)}const h=mi(r+90,l-20,0,3.2,560),u=mi(r+80,l+60,.1,3.2,560);e.J={infantry:[{x:r-10,z:l-30},{x:r+14,z:l-24},{x:r-4,z:l+6},{x:r-26,z:l-44},{x:r+26,z:l-48},{x:r-14,z:l+58},{x:r+10,z:l+62},{x:r-42,z:l-14},{x:r+42,z:l-10},{x:r-32,z:l+34}],jets:[],helis:[{x:r-96,z:l+90,yaw:.3}],tanks:[{x:r-70,z:l+92,yaw:.4}],apcs:[{x:r-20,z:l+88,yaw:-.4}],trucks:[{x:r-60,z:l-88,yaw:.2},{x:r+4,z:l-92,yaw:-.2}],buggies:[{x:r-96,z:l-44,yaw:-1.4}],boats:[h,{x:u.x+22,z:u.z+10,yaw:u.yaw}]}}{const o=t.K,r=o.x,l=o.z,c=a.groundAt(r,l)+1.5;fh(a,r,l),Ri(a,r+72,l-38),Ki(a,r-84,l-10,.2,.9),Ie(a,r-60,l-62,r-20,l-62,1.6,!1),Ze(a,r+70,l+20,.3),En(a,r+30,l+96,150,14,0,c);const h=mi(r+30,l+80,Math.PI/2,3,420),u=mi(r-30,l+86,Math.PI/2,3,420);e.K={infantry:[{x:r-10,z:l+16},{x:r+18,z:l+10},{x:r-14,z:l-18},{x:r-38,z:l-6},{x:r+32,z:l-8},{x:r-14,z:l+42},{x:r+30,z:l+38},{x:r-44,z:l+18},{x:r+50,z:l+24},{x:r+12,z:l-36}],jets:[],helis:[{x:r+72,z:l-38,yaw:.4}],tanks:[{x:r-46,z:l+54,yaw:.5}],apcs:[{x:r+70,z:l+66,yaw:-.4}],trucks:[{x:r-70,z:l+42,yaw:.2},{x:r+2,z:l+72,yaw:-.2}],buggies:[{x:r+84,z:l-16,yaw:-1.4}],boats:[h,{x:u.x+20,z:u.z+8,yaw:u.yaw}]}}{const o=t.L,r=o.x,l=o.z;ph(a,r,l),Ri(a,r-62,l-64),si(a,r+60,l-70,.3),Ie(a,r-70,l-78,r-36,l-78,1.8,!1),e.L={infantry:[{x:r+12,z:l+18},{x:r-12,z:l+12},{x:r+6,z:l-14},{x:r-22,z:l-12},{x:r+28,z:l+32},{x:r-30,z:l+32},{x:r-8,z:l+42},{x:r+34,z:l-4},{x:r-44,z:l+2},{x:r+20,z:l-26}],jets:[],helis:[{x:r-62,z:l-64,yaw:0}],tanks:[{x:r-44,z:l+60,yaw:Math.PI},{x:r+40,z:l+58,yaw:0}],apcs:[{x:r-20,z:l-62,yaw:0},{x:r+38,z:l-62,yaw:Math.PI}],trucks:[{x:r-58,z:l-30,yaw:.3},{x:r+46,z:l-24,yaw:-.3},{x:r-40,z:l+36,yaw:0}],buggies:[{x:r+54,z:l+12,yaw:-1.2}],boats:[]}}{const o=t.M,r=o.x,l=o.z,c=a.groundAt(r,l)+1.6;fh(a,r,l),Ri(a,r-78,l+56),Ki(a,r+84,l+20,-.1,1.05),Ci(a,r-84,l-30,.9),Pn(a,r+88,l-36,.25),Ie(a,r-60,l-66,r-24,l-66,1.6,!1),En(a,r+20,l+110,150,14,0,c);const h=mi(r+20,l+96,Math.PI/2,3,460),u=mi(r-30,l+104,Math.PI/2,3,460);e.M={infantry:[{x:r-10,z:l+14},{x:r+16,z:l+8},{x:r-14,z:l-18},{x:r-38,z:l-10},{x:r+30,z:l-12},{x:r-16,z:l+40},{x:r+30,z:l+36},{x:r-44,z:l+18},{x:r+48,z:l+22},{x:r+12,z:l-38}],jets:[],helis:[{x:r-78,z:l+56,yaw:.3}],tanks:[{x:r-46,z:l+56,yaw:Math.PI}],apcs:[{x:r+68,z:l+62,yaw:0}],trucks:[{x:r-70,z:l+40,yaw:0},{x:r+4,z:l+70,yaw:0}],buggies:[{x:r+84,z:l-8,yaw:-1.4}],boats:[h,{x:u.x+18,z:u.z+8,yaw:u.yaw}]}}y1(a,t.G.x-170,t.G.z+40),$s(a,t.G.x-120,t.G.z+150,.4),no(a,t.G.x-140,t.G.z+160,.2);for(const o of a.capturePoints)g1(a,o);const i=Pu("blue"),n=t.C.x+60,s=t.C.z+150;i.group.position.set(n,a.groundAt(n,s),s),i.group.rotation.y=-2.2,i.group.scale.setScalar(.9),a.scene.add(i.group);for(const o of Object.keys(e)){const r=e[o];for(const l of["infantry","jets","helis","tanks","apcs","trucks","buggies","boats"])r[l]||(r[l]=[]),r[l]=E1(r[l])}a.spawns=e,a.carrierDeck=a.carrier.deckY}const Zi=$t/2;function R1(a=512){const t=document.createElement("canvas");t.width=t.height=a;const e=t.getContext("2d"),i=e.createImageData(a,a),n=i.data;for(let o=0;o<a;o++)for(let r=0;r<a;r++){const l=r/a*$t-Zi,c=o/a*$t-Zi,h=at((fe(l,c)+24)/64,0,1)*255,u=(o*a+r)*4;n[u]=h,n[u+1]=h,n[u+2]=h,n[u+3]=255}e.putImageData(i,0,0);const s=new ji(t);return s.wrapS=s.wrapT=Ui,s.minFilter=ri,s.magFilter=ri,{texture:s,canvas:t}}function C1(a,t){const e=document.createElement("canvas");e.width=e.height=a;const i=e.getContext("2d"),n=i.createImageData(a,a),s=n.data;for(let r=0;r<a;r++)for(let l=0;l<a;l++){const c=l/a*$t-Zi,h=r/a*$t-Zi,u=fe(c,h);let d,f,p;if(u<-.8){const m=at(-u/24,0,1);d=ht(48,8,m),f=ht(136,36,m),p=ht(142,55,m);const g=1-Ln(.3,5,-u);d=ht(d,86,g*.22),f=ht(f,196,g*.3),p=ht(p,194,g*.3)}else{const m=gs(c*.012,h*.012,2,9),g=1-at((fe(c+5,h+5)-u)*.028,-.18,.18);u<2.4?(d=208,f=192,p=148):u<40?(d=ht(76,62,m),f=ht(104,86,m),p=ht(58,49,m)):u<62?(d=91,f=93,p=70):(d=112,f=107,p=90),d*=g,f*=g,p*=g,u>3&&u<9&&(d=ht(d,190,.25),f=ht(f,178,.25),p=ht(p,140,.25));const y=$t/a,M=fe(c-y,h),_=fe(c,h-y);for(let S=10;S<70;S+=10)if(u>=S&&(M<S||_<S)||u<S&&(M>=S||_>=S)){d=ht(d,228,.2),f=ht(f,220,.2),p=ht(p,188,.2);break}u>2.4&&u<7&&gs(c*.03+11,h*.03-7,2,5)>.58&&(d=ht(d,116,.35),f=ht(f,150,.35),p=ht(p,112,.35))}const x=(r*a+l)*4;s[x]=d,s[x+1]=f,s[x+2]=p,s[x+3]=255}i.putImageData(n,0,0);const o=(r,l)=>[(r+Zi)/$t*a,(l+Zi)/$t*a];for(const r of t)i.beginPath(),r.points.forEach((l,c)=>{const h=o(l.x,l.z);c?i.lineTo(h[0],h[1]):i.moveTo(h[0],h[1])}),i.strokeStyle=r.bridge?"rgba(200,190,160,.6)":"rgba(206,196,160,.5)",i.lineWidth=r.bridge?2:1.4,i.stroke();try{const l=i.getImageData(0,0,a,a).data,c=i.createImageData(a,a),h=c.data;for(let u=1;u<a-1;u++)for(let d=1;d<a-1;d++){const f=(u*a+d)*4;if(l[f]+l[f+1]+l[f+2]<250){const x=l[f+4]+l[f+5]+l[f+6],m=l[f+a*4]+l[f+a*4+1]+l[f+a*4+2];x>300||m>300?(h[f]=150,h[f+1]=210,h[f+2]=205,h[f+3]=255):(h[f]=30,h[f+1]=70,h[f+2]=80,h[f+3]=255)}else h[f]=l[f],h[f+1]=l[f+1],h[f+2]=l[f+2],h[f+3]=255}i.putImageData(c,0,0)}catch{}return e}const P1=`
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
}`,L1=`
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
  vec2 uv = (vec2(vWorld.x, vWorld.z) + ${Zi.toFixed(1)}) / ${$t.toFixed(1)};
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
}`,I1="varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",D1=`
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
}`;class N1{constructor(t,e,i="high",n=()=>{}){this.scene=t,this.renderer=e,this.quality=i,this.colliders=[],this.surfaces=[],this.buildings=[],this.capturePoints=Xs.map(s=>({...s,owner:s.start,progress:s.start==="neutral"?0:100,contested:!1})),this.spawns={},this.roadPaths=[],this.timeOfDay=8.2,this.weather="clear",this.rain=null,this.waterUniforms=null,this.sunDir=new A(.5,.7,.3).normalize(),this.tmp=new A,this.extraLights=[],this.onProgress=n,this.flakCooldown=0,this.ready=this.build(t)}async build(t){const e=this.onProgress;e(.08,"SHAPING TERRAIN"),this.buildSky(),await ns(),e(.16,"FLOODING OCEAN"),this.buildTerrain(),this.buildWater(),await ns(),e(.3,"CONNECTING ROADS"),this.buildRoads(),await ns(),e(.42,"PLANTING VEGETATION"),this.buildVegetation(),await ns(),e(.52,"CONSTRUCTING BASES"),A1(this),await ns(),e(.72,"PREPARING TACTICAL MAP"),this.buildMap(),await ns(),e(.86,"CALIBRATING WEATHER"),this.buildWeather(),this.setTime(8.2),this.setWeather("clear"),e(.95,"SYSTEMS READY")}buildSky(){const t=this.scene;this.skyUniforms={uTop:{value:new At(1789299)},uHorizon:{value:new At(12176850)},uSun:{value:new A(.5,.6,.3)},uSunColor:{value:new At(16773327)},uNight:{value:0},uStorm:{value:0}};const e=new Vi({uniforms:this.skyUniforms,vertexShader:I1,fragmentShader:D1,side:ui,depthWrite:!1});this.sky=new Yt(new ke(2600,32,16),e),this.sky.renderOrder=-10,t.add(this.sky);const i=ch(256,256,(o,r,l)=>{o.clearRect(0,0,r,l);for(let c=0;c<90;c++){const h=Math.random()*r,u=Math.random()*l,d=10+Math.random()*34,f=o.createRadialGradient(h,u,0,h,u,d);f.addColorStop(0,"rgba(255,255,255,0.16)"),f.addColorStop(.6,"rgba(255,255,255,0.06)"),f.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=f,o.beginPath(),o.arc(h,u,d,0,7),o.fill()}});i.wrapS=i.wrapT=Dn,this.cloudMat=new Ve({map:i,transparent:!0,depthWrite:!1,opacity:.85,side:ai,color:16777215});const n=new di(5600,5600);this.clouds=new Yt(n,this.cloudMat),this.clouds.rotation.x=-Math.PI/2,this.clouds.position.y=520,this.clouds.renderOrder=-8,this.cloudTex=i,t.add(this.clouds),this.hemi=new $f(12375782,6971461,.85),t.add(this.hemi),this.sun=new Qf(16770751,2.3),this.sun.castShadow=!0;const s=this.quality;this.sun.shadow.mapSize.set(s==="low"?1024:2048,s==="low"?1024:2048),this.sun.shadow.camera.left=-95,this.sun.shadow.camera.right=95,this.sun.shadow.camera.top=95,this.sun.shadow.camera.bottom=-95,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=460,this.sun.shadow.bias=-45e-5,this.sun.shadow.normalBias=.05,t.add(this.sun),t.add(this.sun.target),this.ambient=new jf(6058886,.22),t.add(this.ambient),t.fog=new vl(11059400,36e-5),this.fogColor=new At(11059400)}setTime(t){this.timeOfDay=(t%24+24)%24;const e=(this.timeOfDay-6)/12*Math.PI,i=Math.sin(e)*1.05,n=new A(Math.cos(e)*.92,Math.max(i,-.15),.32+Math.sin(e)*.15).normalize();this.sunDir.copy(n),this.sun.position.copy(n).multiplyScalar(260),this.sun.target.position.set(0,0,0);const s=Ln(-.12,.18,n.y),o=1-s;Ln(0,.45,1-Math.abs(n.y-.1)*4);const r=new At().setHSL(ht(.09,.13,Ln(.05,.5,n.y)),ht(.75,.42,s),ht(.58,.92,s));this.sun.color.copy(r),this.sun.intensity=2.5*s+.05,this.hemi.intensity=.85*s+.12,this.baseSun=this.sun.intensity,this.baseHemi=this.hemi.intensity,this.hemi.color.setHSL(.57,.25,ht(.18,.72,s)),this.ambient.intensity=.1+.16*s;const l=new At().setHSL(.58,.48,ht(.03,.3,s)),c=new At().setHSL(ht(.08,.52,s),ht(.55,.22,s),ht(.11,.73,s));this.skyUniforms.uTop.value.copy(l),this.skyUniforms.uHorizon.value.copy(c),this.skyUniforms.uSun.value.copy(n),this.skyUniforms.uSunColor.value.copy(r),this.skyUniforms.uNight.value=o,this.fogColor.copy(c).lerp(new At(10467522),.5),this.scene.fog.color.copy(this.fogColor),this.cloudMat&&(this.cloudMat.color.copy(new At(16777215)).multiplyScalar(.3+.7*s),this.cloudMat.opacity=.2+.6*s,this.baseCloudOpacity=this.cloudMat.opacity),this.waterUniforms&&(this.waterUniforms.uSunDir.value.copy(n),this.waterUniforms.uSunColor.value.copy(r),this.waterUniforms.uNight.value=o,this.waterUniforms.uSky.value.copy(c).lerp(l,.5),this.waterUniforms.uFogColor.value.copy(this.fogColor)),this.hemi&&(this.scene.background=null),this.night=o,this.runwayLights&&(this.runwayLights.visible=o>.25),this.carrierLights&&(this.carrierLights.visible=o>.2),this.applyWeatherLight()}buildTerrain(){const t=this.quality,e=t==="low"?160:t==="medium"?220:t==="ultra"?330:280,i=new di($t,$t,e,e);i.rotateX(-Math.PI/2);const n=i.attributes.position,s=new Float32Array(n.count*3),o=new At,r=3;for(let h=0;h<n.count;h++){const u=n.getX(h),d=n.getZ(h),f=fe(u,d);n.setY(h,f);const p=fe(u-r,d),x=fe(u+r,d),m=fe(u,d-r),g=fe(u,d+r),y=Math.min(1,Math.hypot(x-p,g-m)/(2*r)*1.2);o.copy(s1(f,y,u,d)),s[h*3]=o.r,s[h*3+1]=o.g,s[h*3+2]=o.b}i.setAttribute("color",new Fe(s,3)),i.computeVertexNormals();const l=ch(128,128,(h,u,d)=>{for(let f=0;f<d;f++)for(let p=0;p<u;p++){const x=200+Math.random()*55;h.fillStyle=`rgb(${x},${x},${x})`,h.fillRect(p,f,1,1)}},150);l.wrapS=l.wrapT=Dn,l.repeat.set($t/16,$t/16),l.anisotropy=Math.min(8,this.renderer?.capabilities?.getMaxAnisotropy?.()||4);const c=new Ae({vertexColors:!0,map:l,roughness:.95,metalness:.02});this.terrain=new Yt(i,c),this.terrain.receiveShadow=!0,this.terrain.name="terrain",this.scene.add(this.terrain)}buildWater(){const t=R1(512);this.depthMap=t;const e=new di(7200,7200,this.quality==="low"?80:180,this.quality==="low"?80:180);e.rotateX(-Math.PI/2);const i={uTime:{value:0},uSunDir:{value:this.sunDir.clone()},uSunColor:{value:new At(16770751)},uDeep:{value:new At(403252)},uShallow:{value:new At(1802112)},uSky:{value:new At(12176850)},uFogColor:{value:this.fogColor.clone()},uDepth:{value:t.texture},uNight:{value:0},uStorm:{value:0}};this.waterUniforms=i;const n=new Vi({uniforms:i,vertexShader:P1,fragmentShader:L1});this.water=new Yt(e,n),this.water.position.y=.15,this.water.renderOrder=1,this.scene.add(this.water)}buildRoads(){const t=Object.fromEntries(Xs.map(r=>[r.id,r])),e=[["A","D"],["D","J"],["J","E"],["E","K"],["K","M"],["M","C"],["C","B"],["B","H"],["H","L"],["L","I"],["I","A"],["G","A"],["G","D"],["G","C"],["G","M"],["G","K"],["G","H"],["G","I"]],i=[];for(const[r,l]of e){const c=t[r],h=t[l];if(!c||!h)continue;const u=h.x-c.x,d=h.z-c.z,f=Math.hypot(u,d)||1,p=-d/f,x=u/f,m=Math.sin((r.charCodeAt(0)+l.charCodeAt(0))*1.7)*Math.min(110,f*.12),g={x:c.x+u*.33+p*m,z:c.z+d*.33+x*m},y={x:c.x+u*.66+p*m*.7,z:c.z+d*.66+x*m*.7};i.push({name:`${r}-${l}`,pts:[[c.x,c.z],[g.x,g.z],[y.x,y.z],[h.x,h.z]]})}const n=[["city-ring","G",118],["resort-ring","K",84],["station-ring","M",84],["industry-ring","H",78],["quarry-ring","L",78]];for(const[r,l,c]of n){const h=t[l];if(!h)continue;const u=[];for(let d=0;d<=10;d++){const f=d/10*Math.PI*2;u.push([h.x+Math.cos(f)*c,h.z+Math.sin(f)*c])}i.push({name:r,pts:u})}this.roadPaths=[];const s=new Ae({color:4145208,roughness:.94,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-2}),o=new Ve({color:11052170,transparent:!0,opacity:.55});for(const r of i){const l=new au(r.pts.map(y=>new A(y[0],0,y[1]))),c=100,h=3.8,u=[],d=[],f=[],p=[];for(let y=0;y<=c;y++){const M=y/c,_=l.getPoint(M),S=l.getTangent(M),b=-S.z,v=S.x,w=fe(_.x+b*h,_.z+v*h)+.16,P=fe(_.x-b*h,_.z-v*h)+.16,C=(w+P)/2;if(u.push(_.x+b*h,w,_.z+v*h,_.x-b*h,P,_.z-v*h),d.push(0,M*24,1,M*24),p.push({x:_.x,z:_.z,y:C}),y<c){const L=y*2;f.push(L,L+1,L+2,L+1,L+3,L+2)}}const x=new De;x.setAttribute("position",new ve(u,3)),x.setAttribute("uv",new ve(d,2)),x.setIndex(f),x.computeVertexNormals();const m=new Yt(x,s);m.receiveShadow=!0,this.scene.add(m);const g=[];for(let y=0;y<p.length-2;y+=3){const M=p[y],_=p[y+1],S=_.x-M.x,b=_.z-M.z,v=Math.hypot(S,b)||1;if(v<.5)continue;const w=-b/v*.12,P=S/v*.12;g.push(M.x-w,M.y+.04,M.z-P,M.x+w,M.y+.04,M.z+P,_.x+w,_.y+.04,_.z+P,_.x-w,_.y+.04,_.z-P)}if(g.length){const y=new De;y.setAttribute("position",new ve(g,3)),y.setIndex(g.length/3>65535?[]:Array.from({length:g.length/12},(M,_)=>[_*4,_*4+1,_*4+2,_*4,_*4+2,_*4+3]).flat()),y.computeVertexNormals(),this.scene.add(new Yt(y,o))}this.roadPaths.push({name:r.name,points:l.getPoints(150).map(y=>({x:y.x,z:y.z}))})}}buildVegetation(){const t=(()=>{let B=4242;return()=>(B=B*16807%2147483647,B/2147483647)})(),e=this.quality,i=e==="low"?380:e==="ultra"?1250:900,n=e==="low"?1e3:e==="ultra"?3200:2400,s=e==="low"?220:e==="ultra"?560:440,o=$t-240,r=f1(),l=i,c=new Ae({color:6967863,roughness:1,vertexColors:!1}),h=new Ae({color:4747063,roughness:.9,side:ai}),u=new Cn(r.trunk,c,l),d=new Cn(r.leaves,h,l),f=new de,p=new bi,x=new A,m=new A,g=new A(0,1,0);let y=0,M=0;for(;y<l&&M++<2e4;){const B=(t()-.5)*o,I=(t()-.5)*o,k=fe(B,I);if(k<2.5||k>60||this.nearRoad(B,I,7)||this.nearBase(B,I,46))continue;const D=.68+t()*.85;m.set(B,k-.1,I),p.setFromAxisAngle(g,t()*6.28),x.set(D,D*(.9+t()*.25),D),f.compose(m,p,x),u.setMatrixAt(y,f),d.setMatrixAt(y,f),y++}u.count=y,d.count=y,u.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,u.castShadow=this.quality!=="low",d.castShadow=this.quality==="ultra",this.scene.add(u),this.scene.add(d),this.palms={trunks:u,leaves:d};const _=p1(),S=new Ae({color:7171168,roughness:1,vertexColors:!1}),b=new Cn(_,S,s);for(y=0,M=0;y<s&&M++<12e3;){const B=(t()-.5)*o,I=(t()-.5)*o,k=fe(B,I);if(k<.5||k>70||this.nearBase(B,I,34))continue;const D=.7+t()*2.8;m.set(B,k,I),p.setFromAxisAngle(g,t()*6.28),x.set(D,D*(.5+t()*.6),D*(.8+t()*.5)),f.compose(m,p,x),b.setMatrixAt(y++,f)}b.count=y,b.instanceMatrix.needsUpdate=!0,b.castShadow=!1,b.receiveShadow=!0,this.scene.add(b);const v=new Sl(.6,0),w=new Ae({color:4875830,roughness:1,flatShading:!0}),P=new Cn(v,w,n);for(y=0,M=0;y<n&&M++<22e3;){const B=(t()-.5)*o,I=(t()-.5)*o,k=fe(B,I);if(k<2||k>56||this.nearRoad(B,I,3)||this.nearBase(B,I,20))continue;const D=.45+t()*1.1;m.set(B,k+.2,I),p.setFromAxisAngle(g,t()*6.28),x.set(D,D*(.6+t()*.8),D),f.compose(m,p,x),P.setMatrixAt(y++,f)}P.count=y,P.instanceMatrix.needsUpdate=!0,this.scene.add(P);const C=new Ae({color:11889247,roughness:.9,flatShading:!0}),L=new mr(.6,1.8,5),F=new Cn(L,C,200);for(y=0,M=0;y<200&&M++<6e3;){const B=430+(t()-.5)*420,I=820+(t()-.5)*330,k=fe(B,I);if(k>-.8||k<-8)continue;const D=.6+t()*2;m.set(B,k+.6,I),p.setFromAxisAngle(g,t()*6.28),x.set(D,D,D),f.compose(m,p,x),F.setMatrixAt(y++,f)}F.count=y,F.instanceMatrix.needsUpdate=!0,this.scene.add(F)}buildMap(){this.mapCanvas=C1(640,this.roadPaths),this.mapTexture=new ji(this.mapCanvas),this.mapTexture.colorSpace=Ye}buildWeather(){const e=new De,i=new Float32Array(2200*3);for(let s=0;s<2200;s++)i[s*3]=(Math.random()-.5)*90,i[s*3+1]=Math.random()*50,i[s*3+2]=(Math.random()-.5)*90;e.setAttribute("position",new Fe(i,3));const n=new tu({color:10468810,size:.32,transparent:!0,opacity:.5,depthWrite:!1,sizeAttenuation:!0});this.rain=new eu(e,n),this.rain.frustumCulled=!1,this.rain.visible=!1,this.scene.add(this.rain),this.wind=0}setWeather(t){this.weather=t;const e=this.scene.fog,r=t==="rain"?{fog:.0012,sun:.55,hemi:.75,rain:1,storm:0,wind:3}:t==="fog"?{fog:.0035,sun:.5,hemi:.85,rain:0,storm:.2,wind:1}:t==="storm"?{fog:.0022,sun:.26,hemi:.55,rain:2,storm:1,wind:8}:{fog:22e-5,sun:1,hemi:1,rain:0,storm:0,wind:0};e.density=r.fog,this.weatherSun=r.sun,this.weatherHemi=r.hemi,this.weatherCloud=t==="clear"?1:1.25,this.rain&&(this.rain.visible=r.rain>0,this.rain.material.opacity=r.rain===2?.7:.42,this.rain.material.size=r.rain===2?.24:.3),this.skyUniforms&&(this.skyUniforms.uStorm.value=r.storm),this.waterUniforms&&(this.waterUniforms.uStorm.value=r.storm),this.stormLevel=r.storm,this.wind=r.wind,this.applyWeatherLight()}applyWeatherLight(){this.sun&&(this.sun.intensity=(this.baseSun??this.sun.intensity)*(this.weatherSun||1)),this.hemi&&(this.hemi.intensity=(this.baseHemi??this.hemi.intensity)*(this.weatherHemi||1)),this.cloudMat&&(this.cloudMat.opacity=Math.min(1,(this.baseCloudOpacity??this.cloudMat.opacity)*(this.weatherCloud||1)))}addCollider(t,e,i,n,s=0){this.colliders.push({x:t,z:e,hw:i,hd:n,rot:s,cos:Math.cos(-s),sin:Math.sin(-s)})}addSurface(t,e,i,n,s,o=0){this.surfaces.push({x:t,z:e,hw:i,hd:n,y:s,rot:o,cos:Math.cos(-o),sin:Math.sin(-o)})}surfaceAt(t,e){for(const i of this.surfaces){const n=t-i.x,s=e-i.z,o=n*i.cos-s*i.sin,r=n*i.sin+s*i.cos;if(Math.abs(o)<i.hw&&Math.abs(r)<i.hd)return i.y}return null}groundAt(t,e){const i=fe(t,e),n=this.surfaceAt(t,e);return n!==null?Math.max(i,n):i}resolveCollision(t,e){for(const i of this.colliders){const n=t.x-i.x,s=t.z-i.z,o=n*i.cos-s*i.sin,r=n*i.sin+s*i.cos,l=at(o,-i.hw,i.hw),c=at(r,-i.hd,i.hd);let h=o-l,u=r-c,d=Math.hypot(h,u);if(d<e){d<.001&&(h=1,u=0,d=1);const f=(e-d)/d,p=h*i.cos+u*i.sin,x=-h*i.sin+u*i.cos;t.x+=p*f,t.z+=x*f}}return t}nearBase(t,e,i){for(const n of Xs)if(Math.hypot(t-n.x,e-n.z)<n.r+i)return!0;return!1}nearRoad(t,e,i){for(const n of this.roadPaths)for(let s=0;s<n.points.length;s+=2){const o=n.points[s];if(Math.abs(t-o.x)<i+2&&Math.abs(e-o.z)<i+2&&Math.hypot(t-o.x,e-o.z)<i)return!0}return!1}addBuilding(t,e={}){if(t.position.y===0&&e.ground!==!1){const n=e.x??t.position.x,s=e.z??t.position.z;t.position.y=this.groundAt(n,s)}const i={group:t,hp:e.hp||500,maxHp:e.hp||500,destroyed:!1,x:e.x||0,z:e.z||0,radius:e.radius||14,name:e.name||"STRUCTURE",materials:[],fire:null};return t.traverse(n=>{n.isMesh&&n.material&&i.materials.push(n.material)}),this.buildings.push(i),e.collide!==!1&&this.addCollider(e.x,e.z,e.hw||6,e.hd||6,e.rot||0),this.scene.add(t),i}damageBuilding(t,e){if(t.destroyed)return!1;t.hp-=e;const i=at(t.hp/t.maxHp,0,1);for(const n of t.materials)n.color&&n.color.setScalar(.35+.65*i);if(t.hp<=0){t.destroyed=!0,t.hp=0,t.group.scale.y=.26+Math.random()*.1,t.group.rotation.y+=(Math.random()-.5)*.22,t.group.rotation.z+=(Math.random()-.5)*.08,t.group.position.y=this.groundAt(t.x,t.z)-.25;for(const n of t.materials)n.color&&n.color.setHex(2499871);return this.spawnRubble(t),!0}return!1}spawnRubble(t){const e=Math.max(5,t.radius||8),i=new Lt,n=7+Math.min(12,Math.round(e/1.6)),s=[3815475,4867646,5919818,3026217,6971734];for(let l=0;l<n;l++){const c=Math.random()*Math.PI*2,h=Math.random()*e*.9,u=1+Math.random()*2.6,d=.4+Math.random()*1.4,f=1+Math.random()*2.4;i.box(u,d,f,s[Math.random()*s.length|0],[Math.cos(c)*h,d/2,Math.sin(c)*h],[0,Math.random()*3,(Math.random()-.5)*.5])}const o=i.mesh(zt(),!1,!0),r=new Bt;r.position.set(t.x,this.groundAt(t.x,t.z)+.05,t.z),r.add(o),this.scene.add(r)}nearestBuilding(t,e,i=30){let n=null,s=i*i;for(const o of this.buildings){if(o.destroyed)continue;const r=(o.x-t)**2+(o.z-e)**2;r<s&&(s=r,n=o)}return n}update(t,e,i,n){if(this.sky&&n&&this.sky.position.copy(n.position),this.clouds&&n&&(this.clouds.position.x=n.position.x,this.clouds.position.z=n.position.z),this.waterUniforms&&(this.waterUniforms.uTime.value=e),this.cloudTex&&(this.cloudTex.offset.x=e*9e-4%1,this.cloudTex.offset.y=e*4e-4%1),i&&this.sun&&(this.sun.position.copy(i).addScaledVector(this.sunDir,210),this.sun.target.position.copy(i),this.sun.target.updateMatrixWorld()),this.rain&&this.rain.visible&&n){const s=this.rain.geometry.attributes.position.array,o=s.length/3,r=this.weather==="storm"?65:40;for(let l=0;l<o;l++)s[l*3+1]-=t*r,s[l*3]+=t*(this.wind||0)*.4,s[l*3+1]<-4&&(s[l*3]=(Math.random()-.5)*90,s[l*3+1]=42+Math.random()*20,s[l*3+2]=(Math.random()-.5)*90);this.rain.geometry.attributes.position.needsUpdate=!0,this.rain.position.set(n.position.x,0,n.position.z)}if(this.dynamicLights)for(const s of this.dynamicLights)s.userData.blink&&(s.material.opacity=Math.sin(e*3+s.userData.phase)>.4?1:.15)}setQuality(t){if(this.quality=t,this.sun){const e=t==="low"?1024:2048;this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.sun.castShadow=t!=="low"}}mapPoint(t,e,i){return[(t+Zi)/$t*i,(e+Zi)/$t*i]}}function ns(){return new Promise(a=>setTimeout(a,0))}const U1=new A;function Nu(){const a=document.createElement("canvas");a.width=a.height=64;const t=a.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new ji(a)}const z1=`
attribute float size; attribute vec3 pcolor; attribute float alpha;
varying vec3 vColor; varying float vAlpha;
void main(){
  vColor = pcolor; vAlpha = alpha;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = size * (420.0 / max(1.0, -mv.z));
  gl_Position = projectionMatrix * mv;
}`,O1=`
uniform sampler2D map;
varying vec3 vColor; varying float vAlpha;
void main(){
  vec4 t = texture2D(map, gl_PointCoord);
  if(t.a < .01) discard;
  gl_FragColor = vec4(vColor, t.a * vAlpha);
}`;class xh{constructor(t,e,i=!1){this.max=e,this.items=[],this.geo=new De,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.siz=new Float32Array(e),this.alp=new Float32Array(e),this.geo.setAttribute("position",new Fe(this.pos,3).setUsage(rs)),this.geo.setAttribute("pcolor",new Fe(this.col,3).setUsage(rs)),this.geo.setAttribute("size",new Fe(this.siz,1).setUsage(rs)),this.geo.setAttribute("alpha",new Fe(this.alp,1).setUsage(rs));const n=new Vi({uniforms:{map:{value:Nu()}},vertexShader:z1,fragmentShader:O1,transparent:!0,depthWrite:!1,blending:i?dn:cs});this.points=new eu(this.geo,n),this.points.frustumCulled=!1,this.points.renderOrder=6,t.add(this.points)}spawn(t,e,i,n,s,o,r,l,c,h=0,u=.98){this.items.length>=this.max&&this.items.shift(),this.items.push({x:t,y:e,z:i,vx:n,vy:s,vz:o,size:r,color:l,life:c,maxLife:c,grow:h,drag:u})}update(t){const e=this.items;for(let n=e.length-1;n>=0;n--){const s=e[n];if(s.life-=t,s.life<=0){e.splice(n,1);continue}s.vy+=s.grow*.35*t,s.vx*=s.drag,s.vy*=s.drag,s.vz*=s.drag,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.size+=s.grow*t}const i=e.length;for(let n=0;n<i;n++){const s=e[n];this.pos[n*3]=s.x,this.pos[n*3+1]=s.y,this.pos[n*3+2]=s.z,this.col[n*3]=s.color.r,this.col[n*3+1]=s.color.g,this.col[n*3+2]=s.color.b,this.siz[n]=Math.max(.05,s.size),this.alp[n]=Math.max(0,Math.min(1,s.life/s.maxLife*.85))}this.geo.setDrawRange(0,i),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.pcolor.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0,this.geo.attributes.alpha.needsUpdate=!0}}class F1{constructor(t){this.scene=t,this.smokePool=new xh(t,640,!1),this.firePool=new xh(t,460,!0),this.tracers=[];const e=new De;this.tracerPos=new Float32Array(320*3),this.tracerCol=new Float32Array(320*3),e.setAttribute("position",new Fe(this.tracerPos,3).setUsage(rs)),e.setAttribute("color",new Fe(this.tracerCol,3).setUsage(rs)),this.tracerGeo=e,this.tracerLines=new lf(e,new jh({vertexColors:!0,transparent:!0,opacity:.9,blending:dn,depthWrite:!1})),this.tracerLines.frustumCulled=!1,t.add(this.tracerLines),this.flashes=[];const i=Nu();for(let s=0;s<10;s++){const o=new ta({map:i,color:16761962,transparent:!0,blending:dn,depthWrite:!1,opacity:0}),r=new rr(o);r.scale.setScalar(1),r.visible=!1,t.add(r),this.flashes.push({sp:r,life:0})}this.bulletPool=[],this.skids=[];const n=new di(1,1);n.rotateX(-Math.PI/2);for(let s=0;s<64;s++){const o=new Ve({color:1907480,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),r=new Yt(n,o);r.visible=!1,r.renderOrder=2,t.add(r),this.skids.push({mesh:r,life:0,max:1})}this.skidIdx=0,this.bloodMarks=[];for(let s=0;s<48;s++){const o=new Ve({color:7155494,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),r=new Yt(n,o);r.visible=!1,r.renderOrder=3,t.add(r),this.bloodMarks.push({mesh:r,life:0,max:1})}this.bloodIdx=0;for(let s=0;s<90;s++){const o=new ta({map:i,color:16773296,transparent:!0,blending:dn,depthWrite:!1,opacity:0}),r=new rr(o);r.scale.setScalar(.16),r.visible=!1,r.renderOrder=7,t.add(r),this.bulletPool.push({sp:r,busy:!1})}this.bulletCursor=0,this.waves=[];for(let s=0;s<8;s++){const o=new Yt(new wl(.6,1,28),new Ve({color:16764565,transparent:!0,opacity:0,side:ai,depthWrite:!1,blending:dn}));o.rotation.x=-Math.PI/2,o.visible=!1,t.add(o),this.waves.push({mesh:o,life:0,max:1,scale:1})}this.lights=[];for(let s=0;s<4;s++){const o=new Zf(16751178,0,60,2);t.add(o),this.lights.push({light:o,life:0,max:1})}this.decals=[];for(let s=0;s<40;s++){const o=new Yt(new di(.45,.45),new Ve({color:1118481,transparent:!0,opacity:0,depthWrite:!1}));o.visible=!1,t.add(o),this.decals.push({mesh:o,life:0})}this.decalIndex=0}tracer(t,e,i=16764040){const n=U1.copy(e).sub(t),s=n.length();if(s<.01)return;n.multiplyScalar(1/s);let o=this.bulletPool.find(l=>!l.busy);if(!o){const l=this.tracers.shift();l?.head&&(l.head.sp.visible=!1,l.head.busy=!1,o=l.head)}if(!o)return;o.busy=!0,o.sp.visible=!0,o.sp.material.color.setHex(i),o.sp.material.opacity=1,o.sp.position.copy(t),o.sp.scale.setScalar(.18);const r=at(s*16,160,760);this.tracers.push({a:t.clone(),b:e.clone(),dir:n.clone(),dist:s,travelled:0,speed:r,life:Math.min(1.2,s/r+.075),color:new At(i),head:o})}muzzle(t,e,i=1){const n=this.flashes.find(s=>s.life<=0)||this.flashes[0];n.life=.06,n.max=.06,n.sp.position.copy(t),n.sp.visible=!0,n.sp.scale.setScalar(.9*i),n.sp.material.color.setHex(16761962),n.sp.material.opacity=1}smoke(t,e=1,i=1.4,n=9145220){const s=new At(n);s.offsetHSL(0,0,(Math.random()-.5)*.1),this.smokePool.spawn(t.x+V(-.3,.3),t.y,t.z+V(-.3,.3),V(-.4,.4),V(.4,1.2),V(-.4,.4),e*1.4,s,i*V(.8,1.3),e*1.1,.97)}fire(t,e=1){const i=new At().setHSL(V(.03,.1),1,V(.5,.66));this.firePool.spawn(t.x,t.y,t.z,V(-.6,.6),V(1.4,3),V(-.6,.6),e*.8,i,V(.25,.55),e*1.4,.96)}dust(t,e=1,i=11114354){const n=new At(i);this.smokePool.spawn(t.x,t.y+.1,t.z,V(-1.4,1.4),V(.6,2.4),V(-1.4,1.4),e*.7,n,V(.5,1.1),e*1.4,.94)}sparks(t,e=8,i=16759654){for(let n=0;n<e;n++){const s=new At(i);this.firePool.spawn(t.x,t.y,t.z,V(-5,5),V(1,6),V(-5,5),V(.08,.2),s,V(.2,.5),-.2,.96)}}blood(t,e=null){const i=e==="blue"?new At(4157352):e==="red"?new At(10236712):new At(7557192);for(let n=0;n<4;n++)this.smokePool.spawn(t.x+V(-.18,.18),t.y+V(-.15,.15),t.z+V(-.18,.18),V(-.5,.5),V(.2,1.1),V(-.5,.5),V(.16,.3),i,V(.7,1.4),V(.3,.6),.985)}skid(t,e=0,i=.55,n=3.2){const s=this.skids[this.skidIdx%this.skids.length];this.skidIdx++,s&&(s.life=26,s.max=26,s.mesh.visible=!0,s.mesh.position.set(t.x,t.y+.03,t.z),s.mesh.rotation.set(0,e,0),s.mesh.scale.set(i,1,n),s.mesh.material.opacity=.62)}bloodMark(t,e=null,i=1){const n=this.bloodMarks[this.bloodIdx%this.bloodMarks.length];this.bloodIdx++,n&&(n.life=34,n.max=34,n.mesh.visible=!0,n.mesh.position.set(t.x,t.y+.04,t.z),n.mesh.rotation.set(0,V(0,6.28),0),n.mesh.scale.setScalar(V(.7,1.5)*i),n.mesh.material.color.setHex(e==="blue"?3104140:e==="red"?9054754:7155494),n.mesh.material.opacity=.72)}explosion(t,e=1,i=!1){const n=Math.floor(18*e);for(let r=0;r<n;r++){const l=new At().setHSL(V(.02,.12),1,V(.55,.78));this.firePool.spawn(t.x+V(-1,1)*e,t.y+V(0,1.4)*e,t.z+V(-1,1)*e,V(-5,5)*e,V(3,11)*e,V(-5,5)*e,V(.7,1.9)*e,l,V(.35,.95),e*1.9,.93)}for(let r=0;r<Math.floor(4*e);r++)this.firePool.spawn(t.x+V(-.5,.5)*e,t.y+V(.2,1.1)*e,t.z+V(-.5,.5)*e,V(-2,2),V(4,9)*e,V(-2,2),V(1.4,2.6)*e,new At().setHSL(.11,.55,V(.82,.96)),V(.18,.4),e*2.4,.9);for(let r=0;r<Math.floor(11*e);r++){const l=new At().setHSL(V(.01,.09),1,V(.55,.82));this.firePool.spawn(t.x,t.y+V(0,1)*e,t.z,V(-11,11)*e,V(5,16)*e,V(-11,11)*e,V(.16,.42)*e,l,V(.8,1.8),-.35,.985)}for(let r=0;r<Math.floor(n*1.4);r++)this.smokePool.spawn(t.x+V(-1.8,1.8)*e,t.y+V(.2,2.4)*e,t.z+V(-1.8,1.8)*e,V(-2,2),V(2,5.5),V(-2,2),V(1.4,2.8)*e,new At(i?14148834:4012854),V(1.8,3.8),e*1.4,.96);for(let r=0;r<Math.floor(4*e);r++)this.smokePool.spawn(t.x+V(-1.4,1.4)*e,t.y+V(3,5)*e,t.z+V(-1.4,1.4)*e,V(-.8,.8),V(5,8),V(-.8,.8),V(2.6,4)*e,new At(i?14937836:5328197),V(2.6,4.2),e*2.1,.975);for(let r=0;r<Math.floor(8*e);r++){const l=Math.random()*6.283,c=V(1.5,3.8)*e;this.smokePool.spawn(t.x+Math.cos(l)*c,t.y+.3,t.z+Math.sin(l)*c,Math.cos(l)*e*5.5,V(.4,1.6),Math.sin(l)*e*5.5,V(1.8,3.4)*e,new At(i?13163737:9077363),V(1.2,2.6),e*1.5,.95)}this.sparks(t,Math.floor(16*e),16765066);const s=this.flashes.find(r=>r.life<=0)||this.flashes[0];s.life=.22,s.max=.22,s.sp.position.copy(t),s.sp.position.y+=1.6*e,s.sp.visible=!0,s.sp.material.color.setHex(i?12576996:16766086),s.sp.scale.setScalar(15*e),s.sp.material.opacity=1,i||this.scorch(t,3.4*e);for(let r=0;r<2;r++){const l=this.waves.find(c=>c.life<=0)||this.waves[r%this.waves.length];l.life=r?.7:.45,l.max=l.life,l.scale=e*(r?17:8),l.mesh.position.copy(t),l.mesh.position.y+=r?.12:.25,l.mesh.visible=!0}const o=this.lights.find(r=>r.life<=0)||this.lights[0];o.life=.55,o.max=.55,o.light.position.copy(t),o.light.position.y+=2.5,o.light.intensity=75*e,this.shake=Math.min(1,(this.shake||0)+.38*e)}scorch(t,e=3){const i=this.skids[this.skidIdx++%this.skids.length];i.life=42,i.max=42,i.mesh.visible=!0,i.mesh.position.set(t.x,t.y+.04,t.z),i.mesh.rotation.set(0,V(0,6.28),0),i.mesh.scale.setScalar(e),i.mesh.material.color.setHex(1380878),i.mesh.material.opacity=.82}impact(t,e,i="ground"){i==="ground"?this.dust(t,.6):i==="metal"?this.sparks(t,5,16769184):this.dust(t,.4,10197132)}decal(t,e){const i=this.decals[this.decalIndex++%this.decals.length];i.life=14,i.mesh.visible=!0,i.mesh.material.opacity=.75,i.mesh.position.copy(t).addScaledVector(e,.05),i.mesh.lookAt(t.clone().add(e))}update(t){this.smokePool.update(t),this.firePool.update(t);for(const i of this.skids)i.life<=0||(i.life-=t,i.mesh.material.opacity=Math.max(0,i.life/i.max*.62),i.life<=0&&(i.mesh.visible=!1));for(const i of this.bloodMarks)i.life<=0||(i.life-=t,i.mesh.material.opacity=Math.max(0,i.life/i.max*.72),i.life<=0&&(i.mesh.visible=!1));for(let i=this.tracers.length-1;i>=0;i--){const n=this.tracers[i];n.life-=t,n.travelled=Math.min(n.dist,n.travelled+n.speed*t),n.head&&n.travelled<n.dist+1&&(n.head.sp.position.copy(n.a).addScaledVector(n.dir,n.travelled),n.head.sp.scale.setScalar(.14+.1*Math.min(1,n.speed/760))),n.life<=0&&(n.head&&(n.head.busy=!1,n.head.sp.visible=!1),this.tracers.splice(i,1))}const e=Math.min(this.tracers.length,160);for(let i=0;i<e;i++){const n=this.tracers[i],s=i*6,o=n.travelled,r=Math.max(0,o-7);this.tracerPos[s]=n.a.x+n.dir.x*r,this.tracerPos[s+1]=n.a.y+n.dir.y*r,this.tracerPos[s+2]=n.a.z+n.dir.z*r,this.tracerPos[s+3]=n.a.x+n.dir.x*o,this.tracerPos[s+4]=n.a.y+n.dir.y*o,this.tracerPos[s+5]=n.a.z+n.dir.z*o,this.tracerCol[s]=n.color.r,this.tracerCol[s+1]=n.color.g,this.tracerCol[s+2]=n.color.b,this.tracerCol[s+3]=n.color.r*1.5,this.tracerCol[s+4]=n.color.g*1.5,this.tracerCol[s+5]=n.color.b*1.5}this.tracerGeo.setDrawRange(0,e*2),this.tracerGeo.attributes.position.needsUpdate=!0,this.tracerGeo.attributes.color.needsUpdate=!0;for(const i of this.flashes)i.life>0&&(i.life-=t,i.sp.material.opacity=Math.max(0,i.life/i.max),i.sp.scale.setScalar(.8+(1-i.life/i.max)*1.2),i.life<=0&&(i.sp.visible=!1));for(const i of this.waves)if(i.life>0){i.life-=t;const n=1-i.life/i.max;i.mesh.scale.setScalar(.4+n*i.scale),i.mesh.material.opacity=(1-n)*.55,i.life<=0&&(i.mesh.visible=!1)}for(const i of this.lights)i.life>0&&(i.life-=t,i.light.intensity=Math.max(0,i.life/i.max)*45,i.life<=0&&(i.light.intensity=0));for(const i of this.decals)i.life>0&&(i.life-=t,i.life<2&&(i.mesh.material.opacity=i.life/2*.75),i.life<=0&&(i.mesh.visible=!1));this.shake=Math.max(0,(this.shake||0)-t*2.2)}}class k1{constructor(){this.ctx=null,this.ready=!1,this.master=null,this.musicGain=null,this.sfx=null,this.vol=.8,this.musicVol=.35,this.radioOn=!0,this.engine=null,this.rotor=null,this.ambience=null,this.lastFoot=0,this.lastRadio=0,this.phrases=["Вижу противника, квадрат два-семь.","Цель захвачена. Держим позицию.","Нужна поддержка у гавани.","Танк противника на восточном направлении.","Вертушка заходит с юга.","Перезарядка, прикройте меня!","Авианосец на связи, курс прежний.","Раненый боец, нужен медик.","Противник на точке Чарли.","Огонь по готовности.","Отходим к побережью."],this.phraseIdx=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.vol,this.master.connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=1,this.sfx.connect(this.master),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicVol*.55,this.musicGain.connect(this.master),this.ready=!0,this.makeNoise(),this.startAmbience(),this.startMusic(),this.setVolumes(this.vol,this.musicVol)}catch(t){console.warn("audio init failed",t)}}setVolumes(t,e){this.vol=t,this.musicVol=e,this.master&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05),this.musicGain&&this.musicGain.gain.setTargetAtTime(e*.5,this.ctx.currentTime,.1)}makeNoise(){const t=this.ctx.sampleRate*2,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=e.getChannelData(0);for(let n=0;n<t;n++)i[n]=Math.random()*2-1;this.noise=e}noiseSource(t=!0){const e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=t,e}startAmbience(){if(!this.ctx)return;const t=this.noiseSource(),e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=380;const i=this.ctx.createGain();i.gain.value=.06;const n=this.ctx.createOscillator();n.frequency.value=.11;const s=this.ctx.createGain();s.gain.value=.035,n.connect(s),s.connect(i.gain),t.connect(e),e.connect(i),i.connect(this.master),t.start(),n.start();const o=this.noiseSource(),r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=520,r.Q.value=.4;const l=this.ctx.createGain();l.gain.value=.018,o.connect(r),r.connect(l),l.connect(this.master),o.start(),this.ambience={ocean:i,wind:l}}startMusic(){if(!this.ctx)return;const t=this.ctx.createOscillator();t.type="sine",t.frequency.value=55;const e=this.ctx.createOscillator();e.type="sine",e.frequency.value=82.5;const i=this.ctx.createOscillator();i.type="triangle",i.frequency.value=110,i.detune.value=7;const n=this.ctx.createGain();n.gain.value=.045;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=420,t.connect(s),e.connect(s),i.connect(s),s.connect(n),n.connect(this.musicGain),t.start(),e.start(),i.start();const o=this.ctx.createOscillator();o.frequency.value=.07;const r=this.ctx.createGain();r.gain.value=.02,o.connect(r),r.connect(n.gain),o.start(),this.musicNodes={o1:t,o2:e,o3:i,g:n}}setMusicDuck(t){this.musicGain&&this.musicGain.gain.setTargetAtTime(this.musicVol*.5*t,this.ctx.currentTime,.5)}gun(t,e=1,i=!1){if(!this.ready)return;const n=this.ctx.currentTime,s=this.noiseSource(!1),o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=i?500:1200,o.Q.value=i?1.5:.7;const r=this.ctx.createGain();if(r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.22*e,n+.004),r.gain.exponentialRampToValueAtTime(.001,n+(i?.35:.12)),s.connect(o),o.connect(r),r.connect(this.sfx),s.start(n),s.stop(n+.4),!i){const l=this.ctx.createOscillator();l.type="square",l.frequency.setValueAtTime(140,n),l.frequency.exponentialRampToValueAtTime(50,n+.07);const c=this.ctx.createGain();c.gain.setValueAtTime(.08*e,n),c.gain.exponentialRampToValueAtTime(.001,n+.08),l.connect(c),c.connect(this.sfx),l.start(n),l.stop(n+.09)}}boom(t,e=1){if(!this.ready)return;const i=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(90,i),n.frequency.exponentialRampToValueAtTime(24,i+.8);const s=this.ctx.createGain();s.gain.setValueAtTime(.5*e,i),s.gain.exponentialRampToValueAtTime(.001,i+1.2),n.connect(s),s.connect(this.sfx),n.start(i),n.stop(i+1.2);const o=this.noiseSource(!1),r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=900;const l=this.ctx.createGain();l.gain.setValueAtTime(.5*e,i),l.gain.exponentialRampToValueAtTime(.001,i+1.4),o.connect(r),r.connect(l),l.connect(this.sfx),o.start(i),o.stop(i+1.5)}explosion(t=0){const e=Math.max(.05,Math.min(1,1-t/500));this.boom(null,e)}footstep(){if(!this.ready)return;const t=this.ctx.currentTime;if(t-this.lastFoot<.25)return;this.lastFoot=t;const e=this.noiseSource(!1),i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=260+Math.random()*140;const n=this.ctx.createGain();n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(i),i.connect(n),n.connect(this.sfx),e.start(t),e.stop(t+.12)}click(){if(!this.ready)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="square",e.frequency.value=780;const i=this.ctx.createGain();i.gain.setValueAtTime(.03,t),i.gain.exponentialRampToValueAtTime(.001,t+.04),e.connect(i),i.connect(this.sfx),e.start(t),e.stop(t+.05)}reload(){if(!this.ready)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const i=this.ctx.createOscillator();i.type="square",i.frequency.value=220+e*90;const n=this.ctx.createGain();n.gain.setValueAtTime(.04,t+e*.16),n.gain.exponentialRampToValueAtTime(.001,t+e*.16+.07),i.connect(n),n.connect(this.sfx),i.start(t+e*.16),i.stop(t+e*.16+.08)}}hit(t=!1){if(!this.ready)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="sine",i.frequency.value=t?880:520;const n=this.ctx.createGain();n.gain.setValueAtTime(.07,e),n.gain.exponentialRampToValueAtTime(.001,e+.12),i.connect(n),n.connect(this.sfx),i.start(e),i.stop(e+.13)}alarm(){if(!this.ready)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=620;const n=this.ctx.createGain();n.gain.setValueAtTime(.05,t+e*.18),n.gain.exponentialRampToValueAtTime(.001,t+e*.18+.14),i.connect(n),n.connect(this.sfx),i.start(t+e*.18),i.stop(t+e*.18+.15)}}setEngine(t,e,i){if(!this.ready)return;if(!this.engine){const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.value=40;const r=this.ctx.createOscillator();r.type="square",r.frequency.value=20;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=240;const c=this.ctx.createGain();c.gain.value=0,o.connect(l),r.connect(l),l.connect(c),c.connect(this.sfx),o.start(),r.start(),this.engine={o,o2:r,lp:l,g:c,kind:null}}if(!t){this.engine.g.gain.setTargetAtTime(0,this.ctx.currentTime,.15),this.engine.kind=null;return}if(this.engine.kind!==t){this.engine.kind=t;const o=t==="tank"?34:t==="truck"?52:t==="jet"?180:t==="heli"?70:60;this.engine.o.frequency.setTargetAtTime(o,this.ctx.currentTime,.2),this.engine.o2.frequency.setTargetAtTime(o/2,this.ctx.currentTime,.2)}const n=this.ctx.currentTime,s=.045+Math.abs(e)*.07+i*.03;this.engine.g.gain.setTargetAtTime(s,n,.12),this.engine.o.frequency.setTargetAtTime((this.engine.kind==="jet"?160:45)+i*(this.engine.kind==="jet"?260:70),n,.2),this.engine.lp.frequency.setTargetAtTime(220+i*500,n,.2)}stopEngine(){this.engine&&(this.engine.g.gain.setTargetAtTime(0,this.ctx.currentTime,.2),this.engine.kind=null)}setRotor(t,e=1){if(this.ready){if(t&&!this.rotor){const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=11;const n=this.ctx.createOscillator();n.type="sine",n.frequency.value=22;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=300;const o=this.ctx.createGain();o.gain.value=0,i.connect(s),n.connect(s),s.connect(o),o.connect(this.sfx),i.start(),n.start(),this.rotor={o:i,o2:n,g:o}}this.rotor&&(this.rotor.g.gain.setTargetAtTime(t?.06*e:0,this.ctx.currentTime,.2),this.rotor.o.frequency.setTargetAtTime(9+e*5,this.ctx.currentTime,.3))}}radio(t=!1){if(!this.ready||!this.radioOn)return;const e=this.ctx.currentTime;if(!t&&e-this.lastRadio<9)return;this.lastRadio=e;const i=this.noiseSource(!1),n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1800,n.Q.value=2;const s=this.ctx.createGain();if(s.gain.setValueAtTime(.03,e),s.gain.exponentialRampToValueAtTime(.001,e+.25),i.connect(n),n.connect(s),s.connect(this.sfx),i.start(e),i.stop(e+.3),"speechSynthesis"in window)try{const o=new SpeechSynthesisUtterance(this.phrases[this.phraseIdx++%this.phrases.length]);o.lang="ru-RU",o.volume=Math.min(.4,this.vol*.45),o.rate=1.15,o.pitch=.75,speechSynthesis.speak(o)}catch{}}radioText(){return this.phrases[this.phraseIdx%this.phrases.length]}}const so=a=>document.getElementById(a),Is={blue:"#4b9fe8",red:"#e8614f",neutral:"#9aa6a6"};class B1{constructor(t){this.game=t,this.el={};for(const e of["blue-tickets","red-tickets","blue-flags","red-flags","blue-fill","red-fill","match-timer","match-mode","capture-hud","cap-name","cap-fill","cap-status","cap-blue","cap-red","killfeed","objective-text","objective-sub","radio-feed","hp-fill","hp-val","stam-fill","weapon-block","w-name","w-mag","w-reserve","w-mode","vehicle-block","v-name","v-speed","v-hp","v-alt","v-alt-wrap","v-hint","interact","interact-text","notify","capture-toast","toast-title","toast-sub","spectate","replay-banner","replay-time","perf-fps","perf-ms","perf-dev","crosshair","vehicle-reticle","hud-team","hud-name","hud-role","squad-size","role-tag","mini-grid","minimap","tac-map","tac-objectives","tac-blue","tac-red","tac-vehicle-count","tac-selected","perf","lock-target","lock-name","igla-hud","igla-ammo","igla-state","v-cm"])this.el[e]=so(e);this.mini=this.el.minimap.getContext("2d"),this.tac=this.el["tac-map"].getContext("2d"),this.tacZoom=1,this.hudT=0,this.miniT=0,this.tacT=0,this.kills=[],this.radios=[],this.toastT=0,this.notifyT=0,this.hitT=0,this.objectiveRows=""}setPerf(t,e,i){this.el["perf-fps"].textContent=t,this.el["perf-fps"].style.color=t>=50?"#65c88a":t>=30?"#e9b95a":"#e8614f",this.el["perf-ms"].textContent=e,this.el["perf-dev"].textContent=i||"AUTO"}kill(t,e,i,n,s,o){const r=`<b class="${e}">${t}</b>`,l=`<b class="${n}">${i}</b>`,c=`<div class="kf" ${o?'style="border-left-color:#e9b95a"':""}>${r} <span style="color:#5d7078">▸ ${s}</span> ${l}</div>`;this.kills.unshift({html:c,t:this.game.time}),this.kills.length>6&&this.kills.pop(),this.el.killfeed.innerHTML=this.kills.map(h=>h.html).join("")}radio(t){this.radios.unshift({text:t,t:this.game.time}),this.radios.length>4&&this.radios.pop(),this.el["radio-feed"].innerHTML=this.radios.map(e=>`<div class="radio-msg">${e.text}</div>`).join("")}notify(t,e=2.2){this.el.notify.textContent=t,this.el.notify.classList.add("show"),this.notifyT=e}toast(t,e){this.el["toast-title"].textContent=`${t} ${e==="neutral"?"NEUTRALIZED":"CAPTURED"}`,this.el["toast-sub"].textContent=e==="neutral"?"CAPTURE POINT CONTESTED":e==="blue"?"BLUE FEDERATION":"RED COALITION",this.el["toast-sub"].style.color=Is[e]||"#e9b95a",this.el["capture-toast"].classList.remove("hidden"),this.toastT=3}hit(t=!1){const e=so("hitmarker");if(!e)return;e.classList.add(t?"kill":"hit");const i=so("crosshair-hit");i&&(i.style.opacity="1",setTimeout(()=>i.style.opacity="0",90)),setTimeout(()=>e.classList.remove("hit","kill"),130)}update(t){const e=this.game,i=e.player,n=e.match;if(this.hudT-=t,this.miniT-=t,this.tacT-=t,this.toastT>0&&(this.toastT-=t,this.toastT<=0&&this.el["capture-toast"].classList.add("hidden")),this.notifyT>0&&(this.notifyT-=t,this.notifyT<=0&&this.el.notify.classList.remove("show")),this.hudT>0){this.drawMinimap(t);return}if(this.hudT=.1,n){this.el["blue-tickets"].textContent=Math.max(0,Math.ceil(n.blueTickets)),this.el["red-tickets"].textContent=Math.max(0,Math.ceil(n.redTickets));const o=e.capturePoints.filter(l=>e.captureState[l.id].owner==="blue").length,r=e.capturePoints.filter(l=>e.captureState[l.id].owner==="red").length;this.el["blue-flags"].textContent=o,this.el["red-flags"].textContent=r,this.el["blue-fill"].style.width=at(n.blueTickets/n.startTickets*100,0,100)+"%",this.el["red-fill"].style.width=at(n.redTickets/n.startTickets*100,0,100)+"%",this.el["match-timer"].textContent=qs(e.matchTime),this.el["match-mode"].textContent=n.mode==="sandbox"?"SANDBOX":n.mode==="testing"?"TEST RANGE":"CONQUEST"}if(i){const o=i.health<35;this.el["hp-fill"].style.width=at(i.health,0,100)+"%",this.el["hp-fill"].parentElement.classList.toggle("low",o),this.el["hp-val"].textContent=Math.max(0,Math.ceil(i.health)),this.el["stam-fill"].style.width=at(i.stamina,0,100)+"%",this.el["hud-team"].className="dot-mini "+(i.team==="red"?"red":""),this.el["hud-name"].textContent=i.name,this.el["hud-role"].textContent=(i.role||"rifleman").toUpperCase(),this.el["squad-size"].textContent="SQUAD "+(i.squadSize||1),this.el["role-tag"].textContent=(i.role||"rifleman").toUpperCase();const r=(f=>f.charAt(0).toUpperCase()+f.slice(1))(i.role||"rifleman");this.el["hud-role"].textContent=r,this.el["role-tag"].textContent=r;const l=i.inVehicle;if(this.el["weapon-block"].classList.toggle("hidden",!!l),this.el["vehicle-block"].classList.toggle("hidden",!l),this.el.crosshair.style.opacity=l?"0":"1",this.el["vehicle-reticle"].classList.toggle("hidden",!l||i.inVehicle.type==="jet"||i.inVehicle.type==="heli"||i.inVehicle.type==="boat"),!l)this.el["w-name"].textContent=i.weaponName||"AR-14 CARBINE",this.el["w-mag"].textContent=i.ammo??0,this.el["w-reserve"].textContent=i.reserve??0,this.el["w-mode"].textContent=i.reloading?"RELOADING":i.aiming?"SEMI · ADS":"AUTO",this.el["weapon-block"].classList.toggle("reloading",!!i.reloading),this.el.crosshair.classList.toggle("ads",!!i.aiming);else{const f=l;this.el["v-name"].textContent=f.name,this.el["v-speed"].textContent=Math.round(Math.abs(f.speed)*3.6),this.el["v-hp"].textContent=Math.max(0,Math.ceil(f.hp/f.maxHp*100));const p=Math.max(0,Math.round(f.pos.y));this.el["v-alt"].textContent=p,this.el["v-alt-wrap"].style.display=f.type==="jet"||f.type==="heli"?"flex":"none",this.el["v-hint"].textContent=e.touchEnabled?f.type==="jet"?"STICK PITCH/ROLL · THR UP/DOWN · GEAR":f.type==="heli"?"THR UP/DOWN · STICK STEER · CAM":f.type==="boat"?"STICK THROTTLE · FIRE BUTTON":"STICK THROTTLE · FIRE BUTTON · CAM":f.type==="jet"?"W/S PITCH · A/D ROLL · SHIFT THROTTLE · L GEAR":f.type==="heli"?"SPACE/CTRL COLLECTIVE · W/S FORWARD · A/D TURN":f.type==="boat"?"W/S THROTTLE · A/D STEER · LMB FIRE":"W/S THROTTLE · A/D STEER · MOUSE AIM · LMB FIRE";const x=f.type==="jet"||f.type==="heli";if(this.el["v-cm"].classList.toggle("hidden",!x),x){const m=f.flareCd>0;this.el["v-cm"].textContent=m?`FLARES RECHARGING ${f.flareCd.toFixed(1)}s`:`FLARES ×${f.flares} · X`,this.el["v-cm"].classList.toggle("empty",f.flares<=0)}}const c=e.playerCtrl;if(this.el["igla-hud"].classList.toggle("hidden",!!l),!l&&c){this.el["igla-ammo"].textContent="×"+c.iglaAmmo;const f=!!e.lockTarget;this.el["igla-state"].textContent=c.iglaAmmo<=0?"EMPTY":c.iglaCd>0?"RELOADING":f?"LOCK":"NO LOCK",this.el["igla-hud"].classList.toggle("locked",f),this.el["igla-hud"].classList.toggle("empty",c.iglaAmmo<=0)}const h=!l&&!!e.lockTarget;if(this.el["lock-target"].classList.toggle("hidden",!h),h){const f=e.lockTarget;this.el["lock-name"].textContent=(f.name||"AIRCRAFT")+" · "+Math.round(e.camera.position.distanceTo(f.pos))+"m"}this.el.spectate.classList.toggle("hidden",!i.dead&&!e.spectating),e.replay?(this.el["replay-banner"].classList.remove("hidden"),this.el["replay-time"].textContent=e.replay.t.toFixed(1)+"s",this.el["replay-banner"].querySelector("span:last-child").textContent="CRASH REPLAY · "+Math.max(0,5-e.replay.t).toFixed(1)+"s"):this.el["replay-banner"].classList.add("hidden");const u=this.el.interact.querySelector("kbd");if(u){const f=e.touchEnabled?"USE":"E";u.textContent!==f&&(u.textContent=f)}e.interactVehicle&&!l?(this.el.interact.classList.remove("hidden"),this.el["interact-text"].textContent=`ENTER ${e.interactVehicle.name}`):l?(this.el.interact.classList.remove("hidden"),this.el["interact-text"].textContent="EXIT VEHICLE"):this.el.interact.classList.add("hidden");const d=e.currentObjective();d&&(this.el["objective-text"].textContent=d.title,this.el["objective-sub"].textContent=d.sub)}const s=e.zoneNearPlayer();if(s){this.el["capture-hud"].classList.remove("hidden"),this.el["cap-name"].textContent=s.name;const o=e.captureState[s.id],r=e.zoneCounts[s.id]||{blue:0,red:0};let l=o.progress,c=Is[o.captureTeam||o.owner];o.contested&&(c="#e9b95a"),this.el["cap-fill"].style.width=at(l,0,100)+"%",this.el["cap-fill"].style.background=`linear-gradient(90deg,rgba(255,255,255,.15),${c})`,this.el["cap-status"].textContent=o.contested?"CONTESTED":o.owner==="neutral"?"NEUTRAL":`${o.owner.toUpperCase()} HELD`,this.el["cap-blue"].textContent=`${r.blue} BLUE`,this.el["cap-red"].textContent=`${r.red} RED`}else this.el["capture-hud"].classList.add("hidden");this.drawMinimap(t),e.mapOpen&&this.drawTactical()}drawMinimap(){if(this.miniT>0)return;this.miniT=.12;const t=this.game;if(!t.player||!t.world.mapCanvas)return;const e=this.mini,i=240,n=i/2,s=720,o=t.world.mapCanvas,r=o.width/$t,l=s*r,c=t.player,h=((c.inVehicle?c.inVehicle.pos.x:c.pos.x)+$t/2)/$t*o.width,u=((c.inVehicle?c.inVehicle.pos.z:c.pos.z)+$t/2)/$t*o.height;e.clearRect(0,0,i,i),e.save(),e.beginPath(),e.arc(n,n,n-2,0,7),e.clip(),e.fillStyle="#061014",e.fillRect(0,0,i,i),e.drawImage(o,h-l/2,u-l/2,l,l,0,0,i,i);const d=i/s,f=(y,M)=>[n+(y-(c.inVehicle?c.inVehicle.pos.x:c.pos.x))*d,n+(M-(c.inVehicle?c.inVehicle.pos.z:c.pos.z))*d];for(const y of t.capturePoints){const[M,_]=f(y.x,y.z);if(M<-40||M>i+40||_<-40||_>i+40)continue;const S=Is[t.captureState[y.id].owner];e.beginPath(),e.arc(M,_,y.r*d,0,7),e.fillStyle=S+"26",e.fill(),e.strokeStyle=S,e.lineWidth=1.5,e.stroke(),e.beginPath(),e.arc(M,_,4,0,7),e.fillStyle=S,e.fill(),e.font='bold 8px "Courier New"',e.fillStyle="#eaf2f4",e.textAlign="center",e.fillText(y.id,M,_-y.r*d-3)}for(const y of t.vehicles){if(y.destroyed||y.team!==t.player.team&&Math.hypot(y.pos.x-(c.inVehicle?c.inVehicle.pos.x:c.pos.x),y.pos.z-(c.inVehicle?c.inVehicle.pos.z:c.pos.z))>420)continue;const[M,_]=f(y.pos.x,y.pos.z);M<0||M>i||_<0||_>i||(e.save(),e.translate(M,_),e.rotate(-y.yaw),e.fillStyle=y.team==="blue"?"#6fc0ff":"#ff7a63",e.fillRect(-2.5,-2.5,5,5),e.restore())}for(const y of t.soldiers){if(y.dead||y.hidden||y.team!==t.player.team&&Math.hypot(y.pos.x-c.pos.x,y.pos.z-c.pos.z)>150)continue;const[M,_]=f(y.pos.x,y.pos.z);M<0||M>i||_<0||_>i||(e.beginPath(),e.arc(M,_,y.isPlayer?3.5:1.6,0,7),e.fillStyle=y.team==="blue"?"#9fd8ff":"#ff9a86",e.fill())}const[p,x]=f(c.inVehicle?c.inVehicle.pos.x:c.pos.x,c.inVehicle?c.inVehicle.pos.z:c.pos.z);e.save(),e.translate(p,x),e.rotate(-(c.inVehicle?c.inVehicle.yaw:c.yaw)),e.beginPath(),e.moveTo(0,-7),e.lineTo(5,5),e.lineTo(0,2),e.lineTo(-5,5),e.closePath(),e.fillStyle="#ffffff",e.fill(),e.strokeStyle="#0a1418",e.lineWidth=1,e.stroke(),e.restore(),e.restore(),c.inVehicle&&f(c.inVehicle.pos.x,c.inVehicle.pos.z),e.strokeStyle="rgba(160,200,215,.25)",e.lineWidth=1;for(let y=0;y<24;y++){const M=y/24*6.283;e.beginPath(),e.moveTo(n+Math.cos(M)*(n-6),n+Math.sin(M)*(n-6)),e.lineTo(n+Math.cos(M)*(n-2),n+Math.sin(M)*(n-2)),e.stroke()}const m=Math.floor((c.pos.x+$t/2)/170),g=Math.floor((c.pos.z+$t/2)/170);this.el["mini-grid"].textContent=`GRID ${m}.${String.fromCharCode(65+g%26)}`}drawTactical(){if(this.tacT>0)return;this.tacT=.1;const t=this.game,e=this.tac,i=this.el["tac-map"],n=i.width,s=i.height;e.clearRect(0,0,n,s),e.fillStyle="#04090c",e.fillRect(0,0,n,s);const o=t.world.mapCanvas,r=Math.min(n,s)*.92*this.tacZoom,l=(n-r)/2,c=(s-r)/2;e.imageSmoothingEnabled=!0,e.drawImage(o,l,c,r,r),e.strokeStyle="rgba(120,180,200,.1)",e.lineWidth=1;for(let M=1;M<10;M++)e.beginPath(),e.moveTo(l+r*M/10,c),e.lineTo(l+r*M/10,c+r),e.stroke(),e.beginPath(),e.moveTo(l,c+r*M/10),e.lineTo(l+r,c+r*M/10),e.stroke();const h=(M,_)=>[l+(M+$t/2)/$t*r,c+(_+$t/2)/$t*r];for(const M of t.capturePoints){const _=t.captureState[M.id],[S,b]=h(M.x,M.z),v=Is[_.owner],w=M.r/$t*r;e.beginPath(),e.arc(S,b,Math.max(10,w),0,7),e.fillStyle=v+"20",e.fill(),e.strokeStyle=v,e.lineWidth=2,e.stroke(),e.beginPath(),e.arc(S,b,Math.max(10,w),-Math.PI/2,-Math.PI/2+Math.PI*2*_.progress/100),e.strokeStyle=v,e.lineWidth=3,e.stroke(),e.fillStyle=v,e.fillRect(S-4,b-15,8,8),e.strokeStyle="#071014",e.strokeRect(S-4,b-15,8,8),e.font='bold 9px "Courier New"',e.fillStyle="#dce8ec",e.textAlign="center",e.fillText(M.id,S,b-18),e.font='8px "Courier New"',e.fillStyle="rgba(210,228,235,.85)",e.fillText(M.name,S,b+Math.max(10,w)+12),_.contested&&(e.fillStyle="#e9b95a",e.font='bold 7px "Courier New"',e.fillText("CONTESTED",S,b+Math.max(10,w)+21))}for(const M of t.vehicles){if(M.destroyed)continue;const[_,S]=h(M.pos.x,M.pos.z);e.fillStyle=M.team==="blue"?"#72c5ff":"#ff8a70",e.save(),e.translate(_,S),e.rotate(-M.yaw),e.fillRect(-3,-3,6,6),e.restore()}for(const M of t.soldiers){if(M.dead||M.hidden)continue;const[_,S]=h(M.pos.x,M.pos.z);M.isPlayer||(e.beginPath(),e.arc(_,S,M.team===t.player.team?2:2.4,0,7),e.fillStyle=M.team==="blue"?"#9fd8ff":"#ff9a86",e.fill())}const u=t.world.carrier;if(u){const[M,_]=h(u.center.x,u.center.z);e.save(),e.translate(M,_),e.fillStyle="#e9b95a",e.fillRect(-9,-22,18,44),e.strokeStyle="#071014",e.lineWidth=2,e.strokeRect(-9,-22,18,44),e.fillStyle="#071014",e.fillRect(-2,-18,4,20),e.restore()}if(t.player&&!t.player.inVehicle){const[M,_]=h(t.player.pos.x,t.player.pos.z);e.save(),e.translate(M,_),e.rotate(-t.player.yaw),e.beginPath(),e.moveTo(0,-9),e.lineTo(6,6),e.lineTo(0,3),e.lineTo(-6,6),e.closePath(),e.fillStyle="#fff",e.fill(),e.strokeStyle="#071014",e.lineWidth=1.5,e.stroke(),e.restore()}else if(t.player?.inVehicle){const M=t.player.inVehicle,[_,S]=h(M.pos.x,M.pos.z);e.save(),e.translate(_,S),e.rotate(-M.yaw),e.beginPath(),e.moveTo(0,-10),e.lineTo(7,7),e.lineTo(0,3),e.lineTo(-7,7),e.closePath(),e.fillStyle="#fff",e.fill(),e.strokeStyle="#071014",e.lineWidth=1.5,e.stroke(),e.restore()}e.font='9px "Courier New"',e.fillStyle="rgba(150,180,190,.6)",e.textAlign="left",e.fillText("N ↑   RAVEN ISLAND   //   SCALE 1:"+Math.round(9e3/this.tacZoom),16,s-14);const d=t.soldiers.filter(M=>M.team==="blue"&&!M.dead).length,f=t.soldiers.filter(M=>M.team==="red"&&!M.dead).length;this.el["tac-blue"].textContent=d,this.el["tac-red"].textContent=f;const p=t.vehicles.filter(M=>M.team==="blue"&&!M.destroyed).length,x=t.vehicles.filter(M=>M.team==="red"&&!M.destroyed).length;this.el["tac-vehicle-count"].textContent=`VEHICLES ${p} / ${x}`;const m=t.selectedSpawnId||"NONE";this.el["tac-selected"].textContent="NEXT DEPLOY: "+(m==="NONE"?"AUTO":m);const g=t.playerCtrl?.team||"blue",y=t.capturePoints.map(M=>{const _=t.captureState[M.id],S=_.owner===g;return`<div class="tac-obj ${t.selectedSpawnId===M.id?"active":""}" data-tacspawn="${M.id}"><i class="sdot" style="background:${Is[_.owner]}"></i><span class="tac-obj-name">${M.name}</span><b>${_.owner==="neutral"?"NEUTRAL":_.owner.toUpperCase()} ${Math.round(_.progress)}%</b>`+(S?`<button class="tac-deploy" data-tacdeploy="${M.id}">DEPLOY</button>`:'<small class="tac-locked">LOCKED</small>')+"</div>"}).join("");y!==this.objectiveRows&&(this.objectiveRows=y,this.el["tac-objectives"].innerHTML=y)}tacWorldFromPixel(t,e){const i=this.el["tac-map"],n=Math.min(i.width,i.height)*.92*this.tacZoom,s=(i.width-n)/2,o=(i.height-n)/2;return{x:(t-s)/n*$t-$t/2,z:(e-o)/n*$t-$t/2,bx:s,by:o,base:n}}}const V1=["KANE","VOSS","MERCER","HALE","ROURKE","DRAKE","FINCH","SLOAN","BRIGGS","TALBOT","WARD","KOVAC","REYES","MORROW","STONE","BLAKE","PRIOR","MASON","COLE","HART","NASH","PARKER","DUNN","FROST","GRAY","HOLT","IVES","KELSO","LOWE","MACK"],G1=["PVT.","CPL.","SGT.","SSGT.","LT.","SPC."];class H1{constructor(t,e,i,n,s,o={}){if(this.game=t,this.team=e,this.role=i,this.isPlayer=!!o.isPlayer,this.name=o.name||`${Mi(G1)} ${Mi(V1)}`,this.model=Du(e,i),this.group=this.model.group,this.pos=new A(n,0,s),this.pos.y=t.world.groundAt(n,s),this.group.position.copy(this.pos),this.yaw=o.yaw||V(0,6.28),this.group.rotation.y=this.yaw,this.health=100,this.maxHealth=100,this.dead=!1,this.crouch=!1,this.aiming=!1,this.running=!1,this.phase=V(0,20),this.speedVis=0,this.thinkT=V(0,.5),this.target=null,this.fireT=0,this.targetPoint=o.targetPoint||null,this.squad=o.squad||0,this.squadLeader=o.squadLeader||!1,this.inVehicle=null,this.hidden=!!o.hidden,this.vehicleTime=0,this.lastShot=0,this.swimming=!1,this.stamina=100,this.deployedAt=t.time,this.knocked=!1,this.knockT=0,this.knockRagdoll=null,this.bailing=!1,this.bailVel=0,this.bailChute=!1,this.marker=null,o.marker!==!1&&t.markerTex){const r=new ta({map:t.markerTex,color:e==="blue"?7521791:16743268,transparent:!0,opacity:.72,depthWrite:!1,depthTest:!0,sizeAttenuation:!0}),l=new rr(r);l.scale.set(.55,.55,1),l.position.y=2.32,this.group.add(l),this.marker=l}t.scene.add(this.group),this.isPlayer&&(this.group.visible=t.camPref!=="first",this.name="SGT. RAVEN")}get headPos(){return new A(this.pos.x,this.pos.y+(this.crouch?1.1:1.55),this.pos.z)}get aimPos(){return new A(this.pos.x,this.pos.y+(this.crouch?1.05:1.45),this.pos.z)}setVisible(t){this.group.visible=t}animate(t){const e=this.model,i=this.speedVis>.4;this.phase+=t*(this.running?10.5:7)*(i?1:.35);const n=this.running?.72:.45,s=i?Math.sin(this.phase):0,o=this.aiming?1.48:i?-.25*Math.sin(this.phase):.12,r=this.crouch?.3:0;e.torso.position.y=ht(e.torso.position.y,.95-r,Math.min(1,t*10)),e.armL.position.y=e.armR.position.y=ht(e.armL.position.y,1.47-r,Math.min(1,t*10)),e.legL.position.y=e.legR.position.y=ht(e.legL.position.y,.95-r*.55,Math.min(1,t*10)),this.aiming?(e.armR.rotation.x=ht(e.armR.rotation.x,1.52,Math.min(1,t*12)),e.armL.rotation.x=ht(e.armL.rotation.x,1.38,Math.min(1,t*12)),e.armL.rotation.z=ht(e.armL.rotation.z,-.48,Math.min(1,t*12)),e.armR.rotation.z=ht(e.armR.rotation.z,.05,Math.min(1,t*12))):(e.armL.rotation.z=ht(e.armL.rotation.z,0,Math.min(1,t*10)),e.armR.rotation.z=ht(e.armR.rotation.z,0,Math.min(1,t*10)),e.armR.rotation.x=ht(e.armR.rotation.x,o+s*.14,Math.min(1,t*10)),e.armL.rotation.x=ht(e.armL.rotation.x,-s*.5+.05,Math.min(1,t*10))),this.swimming?(e.torso.rotation.x=ht(e.torso.rotation.x,.52,Math.min(1,t*8)),e.torso.rotation.z=Math.sin(this.phase*.7)*.08,e.legL.rotation.x=Math.sin(this.phase*1.4)*.55,e.legR.rotation.x=-Math.sin(this.phase*1.4)*.55,e.armL.rotation.x=-1.2+Math.sin(this.phase*1.4)*.5,e.armR.rotation.x=1.2+Math.sin(this.phase*1.4)*.5,e.armL.rotation.z=-.35,e.armR.rotation.z=.35):i?(e.legL.rotation.x=s*n,e.legR.rotation.x=-s*n,e.torso.rotation.z=Math.sin(this.phase)*.03,e.torso.rotation.x=this.running?.08:.02):(e.legL.rotation.x=ht(e.legL.rotation.x,this.crouch?.65:0,Math.min(1,t*8)),e.legR.rotation.x=ht(e.legR.rotation.x,this.crouch?-.2:0,Math.min(1,t*8)),e.torso.rotation.z=0,e.torso.rotation.x=0),this.crouch&&(e.torso.rotation.x=.14),e.group.position.y=this.pos.y+(i&&!this.swimming?Math.abs(Math.sin(this.phase))*.035:0),e.group.rotation.y=ht(e.group.rotation.y,this.yaw,Math.min(1,t*12)),e.group.visible=!this.hidden&&this.group.visible!==!1}takeDamage(t,e,i=!1){if(!this.dead){if(this.knocked){this.health-=t*1.4,this.health<=0&&this.die(e);return}this.health-=t,i||this.game.fx.blood(this.headPos,this.team),this.isPlayer&&this.game.onPlayerHit(t,e),this.health<=0?this.die(e):!this.isPlayer&&t>=26&&Math.random()<at(t/120,.08,.4)?this.knockDown(e):!this.isPlayer&&this.game.time-this.lastShot<1.2&&(this.aiming=!0)}}knockDown(t){if(this.knocked||this.dead)return;this.knocked=!0,this.knockT=V(2.2,3.4),this.health=Math.max(this.health,10),this.group.visible=!1,this.marker&&(this.marker.visible=!1);const e=this.pos.clone().sub(t?.pos||this.pos).normalize().multiplyScalar(3);e.y+=2.2,this.knockRagdoll=this.game.spawnRagdoll(this.pos.clone(),this.team,this.role,e),this.game.fx.blood(this.headPos,this.team);const i=this.game.world.groundAt(this.pos.x,this.pos.z);this.game.fx.bloodMark(new A(this.pos.x,i,this.pos.z),this.team,.7),this.game.audio?.hit?.(.5)}updateKnock(t){this.knocked&&(this.knockT-=t,!(this.knockT>0)&&(this.knocked=!1,this.knockRagdoll&&(this.knockRagdoll.dead=!0,this.game.scene.remove(this.knockRagdoll.group),this.knockRagdoll=null),!this.dead&&(this.health=Math.max(18,this.health),this.group.visible=!this.hidden,this.marker&&(this.marker.visible=!0),this.group.position.copy(this.pos),this.aiState=null,this.crouch=!1)))}die(t){if(this.dead)return;this.dead=!0,this.health=0,this.knockRagdoll&&(this.knockRagdoll.dead=!0,this.game.scene.remove(this.knockRagdoll.group),this.knockRagdoll=null),this.knocked=!1,this.group.visible=!1,this.hidden&&(this.hidden=!1);const e=t?.pos?this.pos.clone().sub(t.pos).normalize().multiplyScalar(2.4):new A(0,2,0);this.game.spawnRagdoll(this.pos.clone(),this.team,this.role,e);const i=this.game.world.groundAt(this.pos.x,this.pos.z);this.game.fx.bloodMark(new A(this.pos.x,i,this.pos.z),this.team,1),this.game.onSoldierDeath(this,t),this.marker&&(this.marker.visible=!1)}dispose(){this.game.scene.remove(this.group)}}class W1{constructor(t,e,i,n,s,o,r){const l=w1(s,o,e,i,n,r);this.game=t,this.group=l.group,this.parts=l.parts,this.time=0,this.life=13,t.scene.add(this.group)}update(t){this.time+=t;const e=this.game.world;for(const i of this.parts){if(i.userData.settled)continue;const n=i.userData.vel;n.y-=13*t,i.position.addScaledVector(n,t);const s=e.groundAt(i.position.x,i.position.z)+i.userData.radius*.45;i.position.y<s&&(i.position.y=s,n.y<-1.5?(n.y*=-.22,n.x*=.55,n.z*=.55):(n.set(0,0,0),i.userData.settled=!0)),e.surfaceAt(i.position.x,i.position.z)===null&&i.position.y<.1&&(i.userData.settled=!0,this.splash=!0);const o=i.userData.rotVel;i.rotation.x+=o.x*t,i.rotation.y+=o.y*t,i.rotation.z+=o.z*t,i.userData.settled&&(i.rotation.x=ht(i.rotation.x,Math.round(i.rotation.x/(Math.PI/2))*Math.PI/2,t*3),i.rotation.z=ht(i.rotation.z,Math.round(i.rotation.z/(Math.PI/2))*Math.PI/2,t*3))}this.time>this.life&&(this.dead=!0,this.game.scene.remove(this.group))}}const X1=new A(0,1,0),ao=new A,ro=new A;new de;const q1={tank:l1,apc:c1,truck:h1,buggy:u1,jet:Ys,heli:Cu,boat:Pu};class Ha{constructor(t,e,i,n={}){this.game=t,this.type=e,this.team=i;const s=e==="jet"?n.variant||(Math.random()<.4?"attack":"fighter"):e==="boat"?n.variant||(n.landing?"landing":"patrol"):"default",o=q1[e](i,s);this.def=o,this.group=o.group,this.group.position.set(n.x||0,0,n.z||0),this.yaw=n.yaw||0,this.group.rotation.y=this.yaw,this.pos=new A(n.x||0,0,n.z||0),this.basePos=this.pos.clone(),this.hp=o.hp,this.maxHp=o.hp,this.name=o.name,this.role=o.role,this.seats=o.seats,this.markerY=o.markerY||3,this.speed=0,this.vertVel=0,this.onGround=!0,this.pitch=0,this.roll=0,this.engineOn=!0,this.turretYaw=0,this.barrelPitch=0,this.cooldown=0,this.ammo=o.weapon?o.weapon.ammo:0,this.controlled=!1,this.ai=!!n.ai,this.destroyed=!1,this.occupants=[],this.passengers=[],this.lastDamage=0,this.smokeT=0,this.fireT=0,this.aiScan=0,this.aiTarget=null,this.aiEnemy=null,this.gearDown=!0,this.rotorAngle=0,this.rotorSpeed=0,this.flares=e==="jet"||e==="heli"?7:0,this.flareCd=0,this.wheelSpin=0,this.trackOffset=0,this.transport=n.transport||null,this.landedForDrop=!1,this.y=0,this.state="idle",this.warp=0,this.isPlayerVehicle=!1,this.tracerColor=i==="blue"?9425151:16751226,this.targetPoint=n.targetPoint||null,this.patrol=0,this.marker=null,this.wheelMeshes=o.wheels||[],this.variant=o.variant||s,this.amphibious=!!o.amphibious,this.isLanding=!!o.landing,this.swimming=!1,this.parts=o.parts||{},this.detachables=(o.detachables||[]).map(l=>({...l,detached:!1})),this.maneuver=null,this.maneuverCd=V(5,12),this.specialEvade=e==="jet"&&s!=="bomber",this.wreckMode=null,this.wreckSpeed=0,this.wreckVert=0,this.wreckPitch=0,this.wreckRoll=0,this.wreckYaw=0,this.wreckGrounded=!1,this.wreckSpin=0,this.detachT=0,this.lastSkid=0,this.wreckT=0,this.missileCd=V(4,9),this.aiAirTarget=null,this.airScan=0,this.rocketCd=V(2,5),this.rocketsLeft=o.rockets?o.rockets.count:0,this.bombCd=V(3,7),this.bombsLeft=o.bombs?o.bombs.count:0,this.cargo=[],this.cargoMax=o.cargoMax||0,this.inTransport=null,this.boarding=!1,this.ejectPending=!1,this.beached=!1,this.transportPhase="load",this.transportT=0,this.reverseT=0;const r=this.groundY(n.x||0,n.z||0);e==="jet"?this.y=r+1.45:e==="heli"?this.y=r+1.4:e==="boat"?this.y=0:this.y=r,this.pos.y=this.y,this.group.position.y=this.y,this.group.rotation.order="YXZ",t.scene.add(this.group),n.hidden&&(this.group.visible=!1)}groundY(t,e){return this.game.world.groundAt(t,e)}addMarker(t){if(!t)return;const e=new ta({map:t,color:this.team==="blue"?7323903:16743011,transparent:!0,opacity:.75,depthWrite:!1}),i=new rr(e);i.scale.set(1.6,1.6,1),i.position.y=this.markerY+1.2,this.group.add(i),this.marker=i}get forward(){return ao.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}update(t,e=0,i=0){if(this.flareCd=Math.max(0,this.flareCd-t),this.missileCd=Math.max(0,(this.missileCd||0)-t),this.rocketCd=Math.max(0,(this.rocketCd||0)-t),this.bombCd=Math.max(0,(this.bombCd||0)-t),this.maneuverCd=Math.max(0,(this.maneuverCd||0)-t),this.inTransport){this.updateCargo(t);return}if(this.destroyed){this.updateWreck(t);return}this.cooldown-=t;const n=this.controlled?this.game.input:null,s=this.type;if(s==="jet"?this.updateJet(t,n):s==="heli"?this.updateHeli(t,n):s==="boat"?this.updateBoat(t,n):this.updateGround(t,n),this.def.turret){let r=this.turretYaw,l=0,c=null;if(this.controlled){r=e-this.yaw,l=i;const d=new A(0,0,-1).applyEuler(new Je(i,e,0,"YXZ"));c=this.pos.clone().addScaledVector(d,460)}else{const d=this.aiAirTarget&&!this.aiAirTarget.destroyed?this.aiAirTarget:this.aiEnemy&&!this.aiEnemy.dead?this.aiEnemy:null;if(d&&d.pos){const f=this.type==="heli"||this.type==="jet"?this.leadPoint(d):d.pos,p=f.x-this.pos.x,x=f.z-this.pos.z,m=(f.y||this.y+1)-(this.y+1.8);r=Math.atan2(-p,-x)-this.yaw,l=Math.atan2(m,Math.max(1,Math.hypot(p,x))),c=f;const g=this.pos.distanceTo(d.pos),y=this.type==="heli"?640:240,M=(r-this.turretYaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.cooldown<=0&&g<y&&Math.abs(M)<.45&&this.fire(c)}}let h=(r-this.turretYaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.turretYaw+=at(h,-t*1.8,t*1.8),this.def.turret&&(this.def.turret.rotation.y=this.turretYaw);const u=this.type==="heli"?[-.75,.95]:[-.18,.32];this.barrelPitch=ht(this.barrelPitch,at(l,u[0],u[1]),t*5),this.def.barrel&&(this.def.barrel.rotation.x=this.barrelPitch),this.controlled&&this.game.input.fire&&this.cooldown<=0&&this.fire(c),this.controlled&&this.type==="tank"&&this.game.input.firePrimary&&this.cooldown<=0&&this.fire(c)}const o=this.hp/this.maxHp;o<.45&&(this.smokeT-=t,this.smokeT<=0&&(this.smokeT=o<.2?.06:.17,this.game.fx.smoke(this.getSmokePos(),o<.2?.9:.55,o<.2?2.2:1.4))),o<.22&&(this.fireT-=t,this.fireT<=0&&(this.fireT=.07,this.game.fx.fire(this.pos.clone().add(new A(V(-.8,.8),2,V(-.8,.8))),.8))),this.marker&&(this.marker.visible=this.game.showMarkers&&!this.controlled)}updateGround(t,e){const i=this.type==="tank",n=this.def.speed,s=this.amphibious?this.def.waterSpeed||1.7:n;this.swimming&&this.amphibious&&(this.speed=at(this.speed,-s,s));let o=0,r=0,l=!1;if(e)o=e.forward||0,r=e.strafe||0,l=!!e.brake,!e.forward&&!e.back&&(o=0),e.back&&(o=-1);else if(this.ai){const L=this.aiDrive(t);o=L.throttle,r=L.steer}const c=this.def.accel*(i?.55:.8);o>0?this.speed+=c*o*t:o<0?this.speed-=c*.7*t:this.speed*=1-t*(l?2.2:.55),l&&(this.speed*=1-t*2.5),this.speed=at(this.speed,-this.def.reverse,n);const h=i?.42:.78;this.yaw+=r*h*t*at(Math.abs(this.speed)/6,.18,1)*(this.speed<0?-1:1);const u=this.forward,d=this.pos.x+u.x*this.speed*t,f=this.pos.z+u.z*this.speed*t,p=this.groundY(d,f),x=this.groundY(this.pos.x,this.pos.z),m=Math.max(.8,Math.hypot(d-this.pos.x,f-this.pos.z)),g=at((p-x)/m,-1.1,1.1);this.speed-=g*(i?5.2:8.8)*t,this.speed=at(this.speed,-this.def.reverse,n),p<Me+.35&&x>Me+.2&&!this.amphibious?this.speed*=.4:p-x>2.4?this.speed*=.5:(this.pos.x=d,this.pos.z=f);const M=this.pos.clone();this.game.world.resolveCollision(this.pos,i?2.6:1.9),this.pos.distanceToSquared(M)>.01&&(this.speed*=.35);const _=this.groundY(this.pos.x,this.pos.z),S=this.amphibious&&_<Me-.3;if(this.swimming=S,S){this.speed=at(this.speed,-s,s),this.speed*=1-t*.5,this.speed>s*.9&&(this.speed=s);const L=this.game.time,F=Me+.42+Math.sin(L*1.5+this.pos.x*.03)*.16+Math.sin(L*.9+this.pos.z*.025)*.1;this.y=ht(this.y,F,Math.min(1,t*4)),this.pos.y=this.y,this.group.position.copy(this.pos);const B=Math.sin(L*1.2+this.pos.z*.02)*.035,I=Math.sin(L*1.7+this.pos.x*.02)*.05;if(this.group.rotation.set(B,this.yaw,I,"YXZ"),L-(this.lastWake||0)>.16){this.lastWake=L;const k=this.forward;this.game.fx?.dust?.(new A(this.pos.x+k.x*2.4,Me+.18,this.pos.z+k.z*2.4),.45,14085354),this.game.fx?.dust?.(new A(this.pos.x-k.x*2,Me+.1,this.pos.z-k.z*2),.35,13624547)}if(this.def.wheels)for(const k of this.def.wheels)k.rotation.x+=this.speed*t*.7;this.ai&&this.def.weapon&&this.aiEnemy&&this.cooldown<=0&&this.pos.distanceTo(this.aiEnemy.pos)<180&&this.fire();return}this.y=ht(this.y,_+(this.type==="truck"?.1:.05),Math.min(1,t*12)),this.pos.y=this.y;const b=n1(this.pos.x,this.pos.z),v=new A(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),w=new A(Math.cos(this.yaw),0,-Math.sin(this.yaw)),P=at(-Math.asin(at(b.dot(v),-1,1)),-.55,.55),C=at(Math.asin(at(b.dot(w),-1,1)),-.5,.5);if(this.groundPitch=ht(this.groundPitch??P,P,Math.min(1,t*9)),this.groundRoll=ht(this.groundRoll??C,C,Math.min(1,t*9)),this.group.position.copy(this.pos),this.group.rotation.set(this.groundPitch,this.yaw,this.groundRoll,"YXZ"),this.def.tracks){this.trackOffset+=this.speed*t*.55;for(const L of this.def.tracks)L.material.map.offset.y=this.trackOffset%1}if(this.def.wheels)for(const L of this.def.wheels)L.rotation.x+=this.speed*t*1.2;this.ai&&this.def.weapon&&this.aiEnemy&&this.cooldown<=0&&this.pos.distanceTo(this.aiEnemy.pos)<180&&this.fire()}updateJet(t,e){const i=this.def.maxSpeed||110,n=this.def.stall||34,s=this.aiAirTarget&&!this.aiAirTarget.destroyed?this.aiAirTarget:null;let o=0,r=0,l=0,c=0,h=!1;if(this.maneuver){const u=this.maneuver;if(u.t-=t,h=!0,u.type==="cobra")this.pitch=ht(this.pitch,1.12,t*3.3),this.roll=ht(this.roll,-.6,t*2),this.speed=Math.max(16,this.speed*(1-t*.68)),l=0;else if(u.type==="break"){const d=u.dir||1;this.pitch=ht(this.pitch,-.3+Math.sin(u.t*5)*.08,t*2.6),this.roll=ht(this.roll,d*1.25,t*3.4),this.speed=Math.min(i,this.speed+18*t),l=1}else this.pitch=ht(this.pitch,-.16,t*2.7),this.roll=ht(this.roll,0,t*2.5),this.speed=Math.min(i,this.speed+30*t),l=1;u.t<=0&&(u.type==="recover"?(this.maneuver=null,this.maneuverCd=V(9,15)):(this.maneuver={type:"recover",t:.9},this.speed=Math.max(this.speed,30)))}if(this.ai&&!this.maneuver){let u=!1;if(this.game.aa){for(const d of this.game.aa.missiles)if(d.team!==this.team&&d.pos.distanceToSquared(this.pos)<520*520){u=!0;break}}if(!u&&s&&this.pos.distanceTo(s.pos)<300){const f=ao.set(-Math.sin(s.yaw),0,-Math.cos(s.yaw)),p=ro.set(this.pos.x-s.pos.x,0,this.pos.z-s.pos.z).normalize();f.dot(p)>.5&&(u=!0)}u&&Math.random()<t*4.5&&(this.maneuver={type:"break",t:V(1.1,1.8),dir:Math.random()<.5?-1:1},this.maneuverCd=V(7,12))}if(e)o=e.pitch||0,r=e.roll||0,l=Math.max(e.throttle||0,e.forward>0?1:0,this.onGround?0:.3),c=e.yaw||0,this.onGround&&(l=e.forward||0,r=0,c=e.strafe||0,this.speed>42&&e.forward>.5&&(this.onGround=!1,this.pitch=.16,this.vertVel=4.5)),e.gearToggle&&(this.gearDown=!this.gearDown,e.gearToggle=!1,this.def.gear&&(this.def.gear.visible=this.gearDown));else if(this.ai){if(this.onGround)l=1,this.speed>50&&(this.onGround=!1,this.pitch=.14,this.vertVel=3);else if(!h){const u=this.aiFly(t);o=u.pitch,r=u.roll,l=u.throttle,c=u.yaw}}if(this.onGround){this.speed+=(l>0?22:l<0?-10:0)*t,this.speed*=1-t*.2,this.speed=at(this.speed,0,i),this.yaw+=c*t*.6*at(this.speed/20,0,1),this.pos.x+=-Math.sin(this.yaw)*this.speed*t,this.pos.z+=-Math.cos(this.yaw)*this.speed*t;const u=this.groundY(this.pos.x,this.pos.z);u<.3&&(this.pos.x-=-Math.sin(this.yaw)*this.speed*t,this.pos.z-=-Math.cos(this.yaw)*this.speed*t,this.speed=0),this.y=u+1.45,this.pos.y=this.y,this.group.position.copy(this.pos),this.group.rotation.set(0,this.yaw,0,"YXZ"),this.vertVel=0}else{this.speed+=(l>0?this.def.accel:l<0?-this.def.accel*.8:0)*t,this.speed*=1-t*.08;const u=h?10:12;this.speed=at(this.speed,u,i);const d=at(this.speed/n,.18,1.3);if(h||(this.ai&&!this.controlled?(this.roll=ht(this.roll,at(r,-1.2,1.2),t*2.7),this.pitch=ht(this.pitch,at(o,-.85,.9),t*2.5)):(this.roll+=r*t*1.7*d,this.roll=at(this.roll,-1.55,1.55),!e&&!this.ai&&(this.roll*=1-t*.5),this.pitch+=o*t*1.15*d,this.pitch=at(this.pitch,-1.25,1.25))),this.ai&&!h&&!this.controlled){const g=Math.max(this.groundY(this.pos.x,this.pos.z),this.groundY(this.pos.x-Math.sin(this.yaw)*90,this.pos.z-Math.cos(this.yaw)*90)),y=this.pos.y-g;y<70&&(this.pitch=Math.max(this.pitch,.16+(70-y)*.006)),y<35&&(this.pitch=Math.max(this.pitch,.45))}const f=-Math.sin(this.roll)*1.15*d;this.yaw+=(f+c*.55)*t;const p=this.speed<n;p&&!h&&(this.pitch-=t*.55*(1-this.speed/n),this.vertVel-=t*11*(1-this.speed/n));const x=new A(0,0,-1).applyEuler(new Je(this.pitch,this.yaw,0,"YXZ"));this.pos.x+=x.x*this.speed*t,this.pos.z+=x.z*this.speed*t,this.pos.y+=(x.y*this.speed+this.vertVel)*t,this.vertVel=ht(this.vertVel,0,t*(p?.4:1.4)),h||(this.roll=ht(this.roll,at(this.roll,-.6,.6),t*.25)),this.group.position.copy(this.pos),this.group.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");const m=this.groundY(this.pos.x,this.pos.z);this.pos.y<m+1&&(Math.max(0,-(x.y*this.speed+this.vertVel))>24||this.speed>82||this.hp<this.maxHp*.22?this.crash():(this.onGround=!0,this.y=m+1.45,this.pos.y=this.y,this.pitch=0,this.roll=0,this.speed*=.62,this.vertVel=0)),this.pos.y<.35&&m<.2&&this.crash(),this.pos.y>600&&(this.pos.y=600)}if(this.def.gear&&(this.def.gear.visible=this.gearDown),this.def.navL&&this.def.navL.material.color.setHex(Math.sin(this.game.time*3)>0?16724770:5574928),this.ai&&this.def.weapon&&this.cooldown<=0){const u=s||this.aiEnemy;if(u){const d=this.leadPoint(u),f=ro.copy(d).sub(this.pos).normalize(),p=new A(0,0,-1).applyEuler(new Je(this.pitch,this.yaw,0,"YXZ")),x=this.pos.distanceTo(u.pos);f.dot(p)>(s?.955:.985)&&x<950&&this.fire(s?d:null)}}if(this.ai&&s&&this.missileCd<=0&&this.game.aa){const u=this.pos.distanceTo(s.pos),d=ro.copy(s.pos).sub(this.pos).normalize(),f=new A(0,0,-1).applyEuler(new Je(this.pitch,this.yaw,0,"YXZ"));u>90&&u<950&&d.dot(f)>.6&&(this.game.aa.launch(this.getMuzzleWorld(),s,this.team,this,!1),this.missileCd=V(10,17))}if(e&&e.fire&&this.cooldown<=0&&this.fire(),this.def.bombs&&this.bombCd<=0){const u=d=>{this.game.aa?.launchRocket?.(this.pos.clone().add(new A(0,-1.6,0)),d,this.team,this,{dmg:this.def.bombs.dmg,splash:this.def.bombs.splash,speed:62,arc:0}),this.bombCd=this.def.bombs.cooldown,this.game.audio?.boom?.(this.pos,.4)};if(this.ai&&!s&&this.aiEnemy&&!this.aiEnemy.dead&&this.pos.distanceTo(this.aiEnemy.pos)<340&&this.pos.y>this.aiEnemy.pos.y+24&&u(this.aiEnemy.pos.clone()),e&&e.fireSecondary){const d=this.game.camera.getWorldDirection(new A);u(this.pos.clone().addScaledVector(d,420))}}}leadPoint(t){const e=t.pos.clone();if(t.type==="jet"||t.type==="heli"){const i=new A(0,0,-1).applyEuler(new Je(t.pitch||0,t.yaw||0,0,"YXZ")),s=this.pos.distanceTo(e)/Math.max(40,this.speed||80);e.addScaledVector(i,(t.speed||0)*s)}return e}updateHeli(t,e){const i=this.aiAirTarget&&!this.aiAirTarget.destroyed?this.aiAirTarget:null,n=1;this.rotorSpeed=ht(this.rotorSpeed,n,t*1.4),this.rotorAngle+=this.rotorSpeed*t*34,this.def.rotor&&(this.def.rotor.rotation.y=this.rotorAngle),this.def.tailRotor&&(this.def.tailRotor.rotation.x+=this.rotorSpeed*t*48);let s=0,o=0,r=0,l=0,c=0;if(e)s=(e.up?1:0)-(e.down?1:0),o=e.pitch||0,r=e.roll||0,l=e.strafe||0,c=(e.forward||0)-(e.back||0);else if(this.ai){const h=this.aiFly(t,!0);s=h.lift,o=h.pitch,r=h.roll,l=h.yaw,c=h.forward}if(this.onGround&&(s>.05?(this.vertVel+=s*9*t,this.onGround=!1):this.vertVel=0),this.onGround){const h=this.groundY(this.pos.x,this.pos.z);this.pos.y=h+1.4,this.yaw+=l*t*.4,this.group.position.copy(this.pos),this.group.rotation.set(0,this.yaw,0,"YXZ")}else{this.vertVel+=s*8*t,this.vertVel-=2*t,this.vertVel*=1-t*1.3,this.controlled&&!e.up&&!e.down&&(this.vertVel=ht(this.vertVel,0,t*2.2)),this.pitch=ht(this.pitch,at(o,-.55,.7),t*2.6),this.roll=ht(this.roll,at(r,-.6,.6),t*2.6),this.yaw+=l*t*.9,this.speed=ht(this.speed,c*34+Math.abs(o)*14,t*1.4);const h=new A(0,0,-1).applyEuler(new Je(this.pitch,this.yaw,this.roll,"YXZ"));this.pos.x+=h.x*this.speed*t,this.pos.z+=h.z*this.speed*t,this.pos.y+=this.vertVel*t,this.group.position.copy(this.pos),this.group.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");const u=this.groundY(this.pos.x,this.pos.z);this.pos.y<u+1.4&&(this.vertVel<-10||this.hp<this.maxHp*.22?this.crash():(this.pos.y=u+1.4,this.vertVel=0,this.onGround=!0,this.pitch=0,this.roll=0,this.speed=0)),this.pos.y<.3&&this.crash()}if(this.y=this.pos.y,this.def.beacon&&(this.def.beacon.visible=Math.sin(this.game.time*4)>0),this.def.rockets){if(this.ai&&this.rocketCd<=0&&!i&&this.aiEnemy&&!this.aiEnemy.dead){const h=this.pos.distanceTo(this.aiEnemy.pos);h>70&&h<430&&this.fireRockets(this.aiEnemy.pos,2)}if(e&&e.fireSecondary&&this.rocketCd<=0){const h=this.game.camera.getWorldDirection(new A),u=this.pos.clone().addScaledVector(h,520);this.fireRockets(u,2)}}}fireRockets(t,e=2){if(!this.def.rockets||this.destroyed)return;const i=this.def.rockets,n=new Je(0,this.yaw,0);let s=this.pos.clone();for(let o=0;o<e;o++){const r=o%2===0?-1:1,l=new A(r*1.35,-.15,.2).applyEuler(n);s=this.pos.clone().add(l),this.game.aa?.launchRocket?.(s,t,this.team,this,{dmg:i.dmg,splash:i.splash})}this.rocketCd=i.cooldown,this.game.audio?.boom?.(this.pos,.3),this.game.fx?.muzzle?.(s,this.forward,1.4)}updateBoat(t,e){let i=0,n=0;if(e)i=(e.forward||0)-(e.back||0),n=e.strafe||0;else if(this.ai){const l=this.aiBoat(t);i=l.throttle,n=l.steer}if(this.refloating=!1,!e&&this.transportPhase!=="load"){const l=fe(this.pos.x,this.pos.z);if(l>.9){let c=l,h=0,u=0;for(let d=0;d<16;d++){const f=d/16*Math.PI*2,p=fe(this.pos.x+Math.cos(f)*36,this.pos.z+Math.sin(f)*36);p<c&&(c=p,h=Math.cos(f),u=Math.sin(f))}if(h||u){let f=(Math.atan2(-h,-u)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;n=at(f*1.5,-1,1),i=.8,this.refloating=!0}}}i>0?this.speed+=this.def.accel*i*t:i<0?this.speed-=this.def.accel*.8*t:this.speed*=1-t*.5,this.speed=at(this.speed,-8,this.def.speed),this.yaw+=n*t*.55*at(Math.abs(this.speed)/8,.2,1),this.reverseT=Math.max(0,(this.reverseT||0)-t);const s=this.forward,o=this.isLanding?1.8:-.6;if(this.reverseT>0){this.speed=-3.2;const l=this.pos.x-s.x*3.2*t,c=this.pos.z-s.z*3.2*t;fe(l,c)<o+.6&&(this.pos.x=l,this.pos.z=c)}else{const l=this.pos.x+s.x*this.speed*t,c=this.pos.z+s.z*this.speed*t,h=fe(l,c);if(h<o||this.refloating&&this.speed>0&&h<fe(this.pos.x,this.pos.z)+.12)this.pos.x=l,this.pos.z=c;else if(this.speed>.4)this.speed=0,this.reverseT=1.1;else{this.speed=Math.max(this.speed,-3.2);const u=this.pos.x+s.x*this.speed*t,d=this.pos.z+s.z*this.speed*t;this.speed<0&&fe(u,d)<o+.5&&(this.pos.x=u,this.pos.z=d)}}if(this.beached=this.isLanding&&this.transportPhase!=="return"&&fe(this.pos.x,this.pos.z)>-1.4&&Math.abs(this.speed)<9,this.beached){if(this.speed*=1-t*3.4,this.isLanding&&Math.abs(this.speed)<1.2){let h=0,u=0,d=fe(this.pos.x,this.pos.z);for(let f=0;f<8;f++){const p=f/8*Math.PI*2,x=fe(this.pos.x+Math.cos(p)*16,this.pos.z+Math.sin(p)*16);x<d&&(d=x,h=Math.cos(p),u=Math.sin(p))}(h||u)&&(this.pos.x+=h*t*5,this.pos.z+=u*t*5,this.yaw=Math.atan2(-h,-u))}const l=this.basePos?Math.hypot(this.pos.x-this.basePos.x,this.pos.z-this.basePos.z):999;(!this.isLanding||this.transportPhase==="assault"&&l>70)&&(this.cargo.length||this.passengers.length)&&this.unloadAtShore()}if(this.def.ramp){const l=this.beached||this.transportPhase==="load"||this.transportPhase==="return"?0:.72;this.def.ramp.rotation.x=ht(this.def.ramp.rotation.x||0,l,Math.min(1,t*2.2))}const r=this.game.time;if(this.pos.y=Math.sin(r*1.4+this.pos.x*.01)*.35+Math.sin(r*.8+this.pos.z*.02)*.2,this.group.position.copy(this.pos),this.group.rotation.set(Math.sin(r*1.1)*.025,this.yaw,Math.sin(r*1.5)*.03,"YXZ"),this.swimming=!0,Math.abs(this.speed)>5&&Math.random()<t*12){const l=this.pos.clone().addScaledVector(s,this.def.seats>8?-8:-4);this.game.fx.dust(l,.5,14216427)}this.ai&&this.def.weapon&&this.cooldown<=0&&this.aiEnemy&&this.pos.distanceTo(this.aiEnemy.pos)<170&&this.fire(),e&&e.fire&&this.cooldown<=0&&this.fire()}aiDrive(t){const e=this.aiTarget;let i=0,n=0;if(e){const s=e.x-this.pos.x,o=e.z-this.pos.z;if(Math.hypot(s,o)>18){let c=(Math.atan2(-s,-o)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;n=at(c*2.2,-1,1),i=Math.abs(c)>.9?.25:1;const h=this.pos.x-Math.sin(this.yaw)*14,u=this.pos.z-Math.cos(this.yaw)*14;this.groundY(h,u)<.4&&!this.amphibious&&(i=-.5,n=1)}else i=0,n=.3}return Math.abs(this.speed)<.2?this.stuckT=(this.stuckT||0)+t:this.stuckT=0,this.stuckT>3&&(i=-1,n=1,this.stuckT=0),{throttle:i,steer:n}}aiFly(t,e=!1){const i=this.variant!=="bomber"&&this.aiAirTarget&&!this.aiAirTarget.destroyed?this.aiAirTarget:null,n=this.aiEnemy&&!this.aiEnemy.dead?this.aiEnemy:null,s=i?i.pos:n?n.pos:this.aiTarget;if(!s)return e?{lift:.15,pitch:0,roll:0,yaw:0,forward:0}:{pitch:0,roll:0,throttle:.5,yaw:0};const o=s.x-this.pos.x,r=s.z-this.pos.z,l=Math.hypot(o,r);let h=(Math.atan2(-o,-r)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(e){let M=30+Math.sin(this.game.time*.5+this.warp)*6,_=0;if(i){M=at(i.pos.y+6,26,56);const P=i.pos.y-this.pos.y;_=at(Math.atan2(P,Math.max(8,l))*.8,-.5,.7)}else n&&(M=24,_=at((n.pos.y-this.pos.y)*.01,-.25,.12));(this.cargo.length||this.passengers.length)&&l<32&&(M=this.groundY(this.pos.x,this.pos.z)+4.5);const S=M-this.pos.y;let b=at(S*.07,-.8,1);const v=at(h,-.7,.7),w=i||l>34?1:0;return l<30&&!i&&(b=at((this.groundY(this.pos.x,this.pos.z)+1.5-this.pos.y)*.12,-1,.35)),{lift:b,pitch:w*.42+_,roll:i?at(h*.8,-.55,.55):0,yaw:v,forward:w}}const u=this.groundY(this.pos.x,this.pos.z);let d,f,p=0;if(i){if(this.specialEvade&&!this.maneuver&&this.maneuverCd<=0&&l<330){const b=new A(-Math.sin(i.yaw),0,-Math.cos(i.yaw)),v=ao.set(this.pos.x-i.pos.x,0,this.pos.z-i.pos.z).normalize();b.dot(v)>.48&&Math.random()<t*6&&(this.maneuver={type:"cobra",t:1.7},this.maneuverCd=15)}const M=this.leadPoint(i);h=(Math.atan2(-(M.x-this.pos.x),-(M.z-this.pos.z))-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;const S=M.y-this.pos.y;d=at(Math.atan2(S,Math.max(20,l))*1.1,-.65,.8),f=at(h*-1.3,-1.15,1.15),p=at(h*.35,-.45,.45)}else if(n){const M=this.pos.distanceTo(n.pos),_=this.pos.y-u;if(M<420&&n.pos.y>this.pos.y-40&&!this.onGround){h=(Math.atan2(-(n.pos.x-this.pos.x),-(n.pos.z-this.pos.z))-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI,f=at(h*-1.2,-1,1);const b=at((n.pos.y-this.pos.y)*.006-.04,-.16,.24);d=_<85?Math.max(b,.12):b}else{const S=Math.max(u+85,105);d=at((S-this.pos.y)*.02,-.18,.4),f=at(h*-.8,-1,1)}}else{const M=Math.max(u+70,90+Math.sin(this.game.time*.7+this.warp)*18);d=at((M-this.pos.y)*.02,-.35,.45),f=at(h*-.9,-1,1),l<140&&(f=at(h,-.8,.8),d=at((M-this.pos.y)*.015,-.2,.3))}const x=-Math.sin(this.yaw),m=-Math.cos(this.yaw),y=Math.max(u,this.groundY(this.pos.x+x*110,this.pos.z+m*110),this.groundY(this.pos.x+x*220,this.pos.z+m*220))+55;return this.pos.y<y?d=Math.max(d,.5):this.pos.y<y+30&&(d=Math.max(d,.18)),{pitch:d,roll:f,throttle:1,yaw:p}}aiBoat(t){const e=this.aiTarget;if(!e)return{throttle:0,steer:0};const i=e.x-this.pos.x,n=e.z-this.pos.z,s=Math.hypot(i,n);let r=(Math.atan2(-i,-n)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(this.isLanding&&this.transportPhase==="load")return s>26?{throttle:.45,steer:at(r*1.2,-1,1)}:{throttle:0,steer:0};if(this.isLanding&&this.beached)return{throttle:-.65,steer:at(-r*1.1,-1,1)};if(this.isLanding&&s<80)return{throttle:s>12?.8:.25,steer:at(r*1.4,-1,1)};const l=-Math.sin(this.yaw),c=-Math.cos(this.yaw);if(!this.isLanding&&this.groundY(this.pos.x+l*24,this.pos.z+c*24)>-1.2){const h=this.yaw+1.1,u=this.yaw-1.1,d=this.groundY(this.pos.x-Math.sin(h)*28,this.pos.z-Math.cos(h)*28),f=this.groundY(this.pos.x-Math.sin(u)*28,this.pos.z-Math.cos(u)*28);return{throttle:.55,steer:d>f?-1:1}}return{throttle:s>30?1:0,steer:at(r*1.6,-1,1)}}fire(t=null){if(this.destroyed||!this.def.weapon)return;const e=this.def.weapon;if(this.cooldown>0)return;if(this.ammo<=0){this.cooldown=1;return}this.cooldown=e.cooldown,e.cal!=="cannon"&&this.ammo--;const i=this.getMuzzleWorld();let n;t?n=t.clone().sub(i).normalize():this.def.barrel?(this.def.barrel.updateMatrixWorld(!0),n=new A(0,0,-1).applyQuaternion(this.def.barrel.getWorldQuaternion(new bi))):this.def.turret?(this.def.turret.updateMatrixWorld(!0),n=new A(0,0,-1).applyQuaternion(this.def.turret.getWorldQuaternion(new bi))):n=new A(0,0,-1).applyQuaternion(this.group.getWorldQuaternion(new bi)),!t&&(this.type==="jet"||this.type==="heli")&&(n.y+=this.ai?this.aiEnemy?.004:-.01:0);const s=t?.004:e.cal==="cannon"?.002:.013;n.x+=(Math.random()-.5)*s,n.y+=(Math.random()-.5)*s,n.z+=(Math.random()-.5)*s,n.normalize(),this.game.hitscan(i,n,{dmg:e.dmg,team:this.team,range:e.cal==="cannon"?900:700,tracer:e.cal!=="cannon",color:this.tracerColor,splash:e.splash||0,source:this,caliber:e.cal}),this.game.fx.muzzle(i,n,e.cal==="cannon"?2.2:.9),e.cal==="cannon"?(this.game.shakeAt(this.pos,.4),this.def.barrel&&(this.barrelPitch-=.06),this.game.audio.boom(this.pos,.35)):this.game.audio.gun(this.pos,.18),this.ammo<=0&&e.cal!=="cannon"&&(this.ammo=e.ammo)}getMuzzleWorld(){let t=new A(0,1.4,-4);return this.def.barrel?(this.def.barrel.updateMatrixWorld(!0),t.set(0,0,-3.8),this.def.barrel.localToWorld(t)):this.def.turret?(this.def.turret.updateMatrixWorld(!0),t.set(0,.4,-1.4),this.def.turret.localToWorld(t)):(t.set(0,1.2,-2.5),this.group.localToWorld(t)),t}getSmokePos(){return this.pos.clone().add(new A(V(-1,1),2.2,V(-1,1)))}takeDamage(t,e,i=null){if(!this.destroyed){if(this.hp-=t,this.lastDamage=this.game.time,this.controlled&&this.game.damageFlash(Math.min(.7,t/160)),(this.type==="jet"||this.type==="heli")&&this.hp>0){const n=this.hp/this.maxHp;if(this.detachables.filter(o=>!o.detached&&n<o.threshold).length&&Math.random()<at(t/52,.1,.7)){let o=null;if(i){this.group.updateMatrixWorld(!0);const r=this.group.worldToLocal(i.clone());this.type==="heli"?r.y>1.6?o="rotor":r.z>1.8&&(o="tailRotor"):r.z>1.6?o="tail":r.x>1.4?o="wingR":r.x<-1.4&&(o="wingL")}this.detachPart(o)}else t>30&&Math.random()<.22&&this.detachPart()}this.hp<=0&&this.destroy(e)}}crash(){this.destroyed||(this.detachPart(),Math.random()<.7&&this.detachPart(),this.destroy(null,!0),this.controlled&&this.game.playerVehicleCrash(this))}destroy(t,e=!1){if(this.destroyed)return;this.destroyed=!0,this.engineOn=!1,d1(this.group),this.wreckT=0,this.wreckSpeed=Math.max(this.speed||0,this.type==="jet"?42:this.type==="heli"?16:0),this.wreckVert=this.vertVel||0,this.wreckPitch=this.pitch||0,this.wreckRoll=this.roll||0,this.wreckYaw=this.yaw,this.wreckGrounded=e||this.type!=="jet"&&this.type!=="heli";const i=this.type==="jet"||this.type==="heli";if(this.type==="heli")this.wreckMode="heli-spin";else if(this.type==="jet")if(e)this.wreckMode="ground";else{const n=Math.random();this.wreckMode=n<.34?"spin":n<.66?"dive":"glide"}else this.wreckMode="ground";this.group.rotation.z+=V(-.25,.25),this.marker&&(this.marker.visible=!1),this.game.explode(this.pos.clone(),e?i?18:15:10.5,e?165:115,"none",this,!0),this.game.onVehicleDestroyed(this),i&&!e&&(this.game.onVehicleDisabled?.(this),!this.controlled&&(this.passengers.length||Math.random()<.6)&&this.game.bailOutCrew?.(this))}detachPart(t=null){const e=this.detachables.filter(r=>!r.detached&&r.obj&&r.obj.parent);if(!e.length)return!1;const i=t&&e.find(r=>r.name===t)||e[Math.floor(Math.random()*e.length)];i.detached=!0;const n=i.obj;n.updateMatrixWorld(!0);const s=new A;n.getWorldPosition(s),this.game.scene.attach(n);const o=new A(V(-9,9),V(-3,6),V(-9,9)).addScaledVector(this.forward,Math.max(4,this.wreckSpeed||this.speed)*.35);return this.game.addDebris(n,o,new A(V(-7,7),V(-7,7),V(-7,7)),16),this.game.fx.sparks(s,16,16765850),this.game.fx.smoke(s,.7,2,3091753),(i.name==="tail"||i.name==="tailRotor")&&(this.wreckSpin+=2.5),!0}updateWreck(t){const e=this.type==="jet"||this.type==="heli";this.wreckT=(this.wreckT||0)+t,this.detachT=(this.detachT||0)-t,this.fireT=(this.fireT||0)-t;const i=this.groundY(this.pos.x,this.pos.z);if(e&&!this.wreckGrounded){this.wreckMode==="glide"?(this.wreckPitch=ht(this.wreckPitch,-.13,t*.55),this.wreckSpeed*=1-t*.035,this.wreckVert=ht(this.wreckVert,-3.5,t*.4)):this.wreckMode==="dive"?(this.wreckPitch=ht(this.wreckPitch,-.92,t*.9),this.wreckSpeed+=t*9,this.wreckVert-=t*14):(this.wreckRoll+=t*(this.wreckMode==="heli-spin"?2.6:3.4),this.wreckYaw+=t*(this.wreckMode==="heli-spin"?4:1.8),this.wreckPitch=ht(this.wreckPitch,this.wreckMode==="heli-spin"?-.22:-.55,t*.7),this.wreckVert-=t*(this.wreckMode==="heli-spin"?15:21),this.wreckSpeed*=1-t*.12);const n=new A(0,0,-1).applyEuler(new Je(this.wreckPitch,this.wreckYaw,this.wreckRoll,"YXZ"));this.pos.x+=n.x*this.wreckSpeed*t,this.pos.z+=n.z*this.wreckSpeed*t,this.pos.y+=(n.y*this.wreckSpeed+this.wreckVert)*t,this.group.position.copy(this.pos),this.group.rotation.set(this.wreckPitch,this.wreckYaw,this.wreckRoll,"YXZ"),this.detachT<=0&&this.wreckT<8&&(this.detachT=V(1.1,2.6),this.detachPart()),this.pos.y<i+.8&&(this.pos.y=i+.8,this.wreckGrounded=!0,this.wreckSpeed*=.55,this.wreckVert=0,this.game.explode(this.pos.clone(),9,70,"none",this,!0),this.detachPart()),this.pos.y>650&&(this.pos.y=650)}else if(e){this.wreckSpeed*=1-t*1.25,this.wreckYaw+=(this.wreckSpin||0)*t,this.pos.x+=-Math.sin(this.wreckYaw)*this.wreckSpeed*t,this.pos.z+=-Math.cos(this.wreckYaw)*this.wreckSpeed*t;const n=this.groundY(this.pos.x,this.pos.z);if(this.pos.y=ht(this.pos.y,n+.35,Math.min(1,t*9)),this.group.position.copy(this.pos),this.group.rotation.set(this.wreckPitch*.25,this.wreckYaw,this.wreckRoll*.25,"YXZ"),this.lastSkid=(this.lastSkid||0)-t,Math.abs(this.wreckSpeed)>3&&this.lastSkid<=0){this.lastSkid=.08;const s=this.pos.clone();s.y=n+.06,this.game.fx.skid?.(s,this.wreckYaw),Math.abs(this.wreckSpeed)>14&&this.game.fx.sparks(s,3,16763274)}Math.abs(this.wreckSpeed)<.8&&(this.wreckSpeed=0)}this.smokeT-=t,this.smokeT<=0&&(this.smokeT=e&&!this.wreckGrounded?.09:.22,this.game.fx.smoke(this.pos.clone().add(new A(V(-2,2),1.5,V(-2,2))),e?.9:.6,2.2)),this.fireT<=0&&this.wreckT<20&&(this.fireT=.1,this.game.fx.fire(this.pos.clone().add(new A(V(-1.5,1.5),.8,V(-1.5,1.5))),.8)),this.beached&&(this.cargo.length||this.passengers.length)&&(!this.isLanding||this.transportPhase==="assault")&&this.unloadAtShore()}addPassenger(t){return!t||t.inVehicle||this.destroyed||this.passengers.length>=this.seats?!1:(this.passengers.push(t),t.inVehicle=this,t.hidden=!0,t.group.visible=!1,!0)}removePassengers(){const t=[];for(const e of this.passengers)e.inVehicle=null,e.hidden=!1,e.group.visible=!0,t.push(e);return this.passengers.length=0,t}embarkCargo(t){return!t||t===this||this.cargoMax<=0||this.cargo.length>=this.cargoMax||t.inTransport||t.destroyed?!1:(this.cargo.push(t),t.inTransport=this,t.group.visible=!1,!0)}cargoSpace(){return Math.max(0,this.cargoMax-this.cargo.length)}passengerSpace(){return Math.max(0,this.seats-this.passengers.length)}updateCargo(t){this.group.parent,this.group.visible=!1}unloadAtShore(){const t=this.game,e=this.cargo.length,i=this.forward,n=(o,r)=>{for(let l=0;l<14;l++){const c=this.pos.x+i.x*o+Math.cos(this.yaw)*r+V(-4,4),h=this.pos.z+i.z*o-Math.sin(this.yaw)*r+V(-4,4);if(t.world.groundAt(c,h)>.45)return{x:c,z:h};o+=2.5}return null};for(let o=0;o<this.cargo.length;o++){const r=this.cargo[o],l=n(9+o*6,(o-(this.cargo.length-1)/2)*6)||{x:this.pos.x+i.x*10,z:this.pos.z+i.z*10};if(r.inTransport=null,r.pos.set(l.x,t.world.groundAt(l.x,l.z),l.z),r.y=r.pos.y,r.group.visible=!0,r.group.position.copy(r.pos),r.ai=!0,r.speed=0,t.ai){const c=t.capturePoints.filter(h=>t.captureState[h.id].owner!==r.team);r.aiTarget=c.length?Mi(c):Mi(t.capturePoints)}}this.cargo.length=0;const s=this.removePassengers();s.forEach((o,r)=>{const l=n(5+r%4*3,(r%5-2)*3.2)||{x:this.pos.x,z:this.pos.z};o.pos.set(l.x,t.world.groundAt(l.x,l.z),l.z),o.group.position.copy(o.pos),o.aiState=null,o.swimming=!1}),e+s.length!==0&&(t.hud?.notify("LANDING CRAFT — TROOPS AND VEHICLES ASHORE",2.4),this.beached=!1,this.isLanding&&(this.transportPhase="return",this.transportT=0,this.aiTarget=this.basePos))}syncCargoVisuals(){}cameraLocal(t="third"){if(t==="cockpit")return new A(...this.def.cockpit||[0,2,0]);const e=this.def.camOffset||[0,4,10];return this.type==="jet"?new A(e[0],e[1],e[2]+4):new A(e[0],e[1],e[2])}getExitPosition(){const t=this.def.exit||[2,1,0],e=new A(t[0],0,t[2]);return e.applyAxisAngle(X1,this.yaw),new A(this.pos.x+e.x,0,this.pos.z+e.z)}dispose(){this.game.scene.remove(this.group),this.group.traverse(t=>{t.geometry&&t.geometry.dispose()})}}const Y1=new A(0,1,0),vi=new A,Ai=new A,An=new A,Ds={rifleman:{name:"AR-14 CARBINE",mag:30,reserve:210,dmg:28,rpm:640,spread:.012},medic:{name:"AR-14 CARBINE",mag:30,reserve:210,dmg:28,rpm:640,spread:.012},engineer:{name:"SG-9 BREACHER",mag:8,reserve:72,dmg:62,rpm:180,spread:.026},support:{name:"LMG-240 SAW",mag:80,reserve:320,dmg:24,rpm:750,spread:.019},scout:{name:"DMR-7 SCOUT",mag:12,reserve:96,dmg:52,rpm:240,spread:.006}};function $1(a,t){const e=a==="blue"?4956136:15229263,i=new Bt,n=new Lt,s=3883332,o=2238506,r=t==="scout"?4864552:2962224,l=t==="support"||t==="scout";n.box(.115,.12,.46,o,[0,0,0]),n.box(.095,.1,.4,s,[0,.01,-.4]);for(let d=0;d<4;d++)n.box(.105,.025,.035,1514268,[0,.05,-.24-d*.08]);n.cyl(.022,.022,l?.62:.5,8,s,[0,.015,l?-.88:-.8],[Math.PI/2,0,0]),n.cyl(.036,.036,.08,8,o,[0,.015,l?-1.19:-1.06],[Math.PI/2,0,0]),n.box(.085,.22,.12,o,[0,-.14,-.03],[.18,0,0]),n.box(.075,.17,.09,1909284,[0,-.12,.2],[-.32,0,0]),n.box(.09,.13,.28,r,[0,-.03,.36]),n.box(.05,.065,.2,1382426,[0,.105,-.1]),n.cyl(.028,.032,.17,8,987667,[0,.13,-.1],[Math.PI/2,0,0]),n.box(.118,.022,.12,e,[0,.005,-.18]);const c=new Ae({color:2764326,roughness:.9}),h=new Yt(new Ne(.1,.09,.14),c);h.position.set(.015,-.075,-.38),h.rotation.x=.12;const u=new Yt(new Ne(.09,.1,.13),c);return u.position.set(.01,-.1,.18),u.rotation.x=-.25,i.add(n.mesh(zt()),h,u),i.position.set(.22,-.27,-.6),i.rotation.set(.02,-.08,0),i.scale.setScalar(.7),i.traverse(d=>{d.isMesh&&(d.castShadow=!1,d.receiveShadow=!1,d.renderOrder=999,d.frustumCulled=!1)}),i}class K1{constructor(t){this.game=t,this.s=null,this.lookYaw=0,this.lookPitch=0,this.vy=0,this.onGround=!0,this.stamina=100,this.sprinting=!1,this.aiming=!1,this.fireCd=0,this.reloading=!1,this.reloadT=0,this.grenades=[],this.nades=3,this.touchMove={x:0,y:0},this.touchThrottle=0,this.touchFire=!1,this.touchUp=!1,this.touchDown=!1,this.touchBrake=!1,this.aimHeld=!1,this.jumpQueued=!1,this.kills=0,this.deaths=0,this.captures=0,this.vehicleTime=0,this.lastDamage=-20,this.respawnT=0,this.dead=!1,this.hoverAssist=!0,this.stepClock=0,this.recoil=0,this.swimming=!1,this.iglaAmmo=2,this.iglaCd=0,this.safePos=new A,this._grenadeGeo=new ke(.09,6,5),this._grenadeMat=new Ae({color:2896679,roughness:.8}),this._muzzleLight=null,this.weaponView=null,this.weaponRole=null,this._bob=0,this._camBob=0,this.boarding=null,this.boardT=0}buildWeaponView(t,e){const i=this.game.camera;return this.weaponView&&(i.remove(this.weaponView),this.weaponView.traverse(n=>{n.isMesh&&n.geometry?.dispose?.()})),this.weaponRole=e,this.weaponView=$1(t,e),i.add(this.weaponView),this.weaponView}get inVehicle(){return this.s?this.s.inVehicle:null}get team(){return this.s?this.s.team:"blue"}spawn(t,e,i,n="rifleman"){const s=this.game;return this.s&&s.scene.remove(this.s.group),this.s?.inVehicle&&(this.s.inVehicle.controlled&&(this.s.inVehicle.controlled=!1),this.s.inVehicle.isPlayerVehicle=!1,this.s.inVehicle=null),this.boarding=null,this.boardT=0,this.s=s.spawnSoldier(t,n,e,i,{isPlayer:!0,yaw:this.lookYaw+Math.PI,marker:!1}),this.s.weaponName=Ds[n]?.name||"AR-14 CARBINE",this.s.ammo=Ds[n]?.mag||30,this.s.reserve=Ds[n]?.reserve||210,this.s.reloading=!1,this.s.squadSize=4,this.s.hidden=!0,this.s.group.visible=!1,this.weapon=Ds[n]||Ds.rifleman,this.magSize=this.weapon.mag,this.dead=!1,this.respawnT=0,this.vy=0,this.onGround=!0,this.stamina=100,this.aiming=!1,this.reloading=!1,this.reloadT=0,this.fireCd=0,this.iglaAmmo=2,this.iglaCd=0,this.swimming=!1,this.s&&(this.s.swimming=!1),this.nades=3,this.grenades.forEach(o=>s.scene.remove(o.mesh)),this.grenades.length=0,this.vehicleTime=0,this.game.scene.add(s.camera),(!this.weaponView||this.weaponRole!==n)&&this.buildWeaponView(t,n),this.weaponView&&(this.weaponView.visible=!0),this.placeCameraBehind(),this.s}placeCameraBehind(){const t=this.s;if(!t)return;let e=null,i=1e9;for(const n of this.game.capturePoints){if(this.game.captureState[n.id].owner!==t.team)continue;const s=(n.x-t.pos.x)**2+(n.z-t.pos.z)**2;s<i&&(i=s,e=n)}e||(e=this.game.capturePoints[0]),this.lookYaw=Math.atan2(-(e.x-t.pos.x),-(e.z-t.pos.z)),this.lookPitch=-.04,this.updateCamera(1,!0)}look(t,e){if(this.dead)return;const i=(this.game.settings.sensitivity||1)*(this.inVehicle?.9:1);this.lookYaw-=t*.0024*i;const n=this.game.settings.invertY?-1:1;this.lookPitch-=e*.002*i*n,this.lookPitch=at(this.lookPitch,-1.2,1.15),this.lookYaw>Math.PI&&(this.lookYaw-=Math.PI*2),this.lookYaw<-Math.PI&&(this.lookYaw+=Math.PI*2)}key(...t){const e=this.game.keys;for(const i of t)if(e[i])return!0;return!1}handleInput(t){const e=this.game,i=this.s;if(!i)return;if(this.fireCd-=t,this.iglaCd=Math.max(0,this.iglaCd-t),this.boarding){e.input.forward=0,e.input.back=0,e.input.strafe=0,e.input.fire=!1,e.input.firePrimary=!1,e.input.fireSecondary=!1;return}const n=!i.dead,s=n?(this.key("KeyW","ArrowUp")?1:0)-(this.key("KeyS","ArrowDown")?1:0)+-this.touchMove.y:0,o=n?(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+this.touchMove.x:0;if(e.input.forward=at(s,-1,1),e.input.back=Math.max(0,-e.input.forward),e.input.back>0&&(e.input.forward=0),e.input.strafe=at(o,-1,1),e.input.brake=(this.key("Space")||this.touchBrake)&&!this.inVehicle,e.input.fire=!!e.mouseDown||!!this.touchFire||!!this.inVehicle&&this.key("KeyF"),e.input.firePrimary=e.input.fire,e.input.fireSecondary=!!this.aimHeld,e.input.aim=!!this.aimHeld,e.input.up=this.key("Space")||this.touchUp,e.input.down=this.key("ControlLeft","ControlRight")||this.touchDown,e.input.throttle=this.key("ShiftLeft","ShiftRight")?1:0,this.inVehicle){const r=this.inVehicle;r.type==="jet"?(e.input.pitch=(this.key("KeyW","ArrowUp")?1:0)-(this.key("KeyS","ArrowDown")?1:0)+(this.touchUp?1:0)-(this.touchDown?1:0),e.input.roll=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.yaw=0):r.type==="heli"?(e.input.strafe=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.pitch=0,e.input.roll=0,e.input.forward=(this.key("KeyW","ArrowUp")?1:0)+Math.max(0,-this.touchMove.y),e.input.back=(this.key("KeyS","ArrowDown")?1:0)+Math.max(0,this.touchMove.y),e.input.up=this.key("Space")||this.touchUp,e.input.down=this.key("ControlLeft","ControlRight")||this.touchDown):(e.input.forward=(this.key("KeyW","ArrowUp")?1:0)+this.touchUp,e.input.back=(this.key("KeyS","ArrowDown")?1:0)+this.touchDown,e.input.strafe=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.brake=this.key("Space")||this.touchBrake),this.vehicleTime+=t}}updateMovement(t){const e=this.game,i=this.s;if(!i||i.dead)return;const n=e.input.forward,s=e.input.strafe;let o=Math.min(1,Math.hypot(n,s));const r=e.world.groundAt(i.pos.x,i.pos.z),l=r<Me-.75;this.swimming=l,i.swimming=l,this.sprinting=!l&&this.key("ShiftLeft","ShiftRight")&&n>.45&&!this.aiming&&this.stamina>3,this.aiming=!!e.input.aim&&!this.sprinting&&!l;let c=6.3;i.crouch&&(c=2.9),this.aiming&&(c=Math.min(c,4.1)),this.sprinting&&(c=10.4),l?c=3.15:r<.55&&(c*=.55),l?this.stamina=Math.max(0,this.stamina-t*3.5):this.sprinting?this.stamina=Math.max(0,this.stamina-t*17):this.stamina=Math.min(100,this.stamina+t*(o>.1?7:15));const h=Math.sin(this.lookYaw),u=Math.cos(this.lookYaw);let d=(-h*n+u*s)*c*o,f=(-u*n-h*s)*c*o;this.aiming&&(d*=.75,f*=.75);const p=$t/2-36;o>.05&&(i.pos.x=at(i.pos.x+d*t,-p,p),i.pos.z=at(i.pos.z+f*t,-p,p),l||(e.world.resolveCollision(i.pos,.55),e.world.resolveCollision(i.pos,0)));const x=e.world.groundAt(i.pos.x,i.pos.z),m=x<Me-.75;if(this.swimming=m,i.swimming=m,m){const g=Me+.46;this.vy=0,this.onGround=!1,i.pos.y=ht(i.pos.y,Math.max(x+.2,g),Math.min(1,t*6))}else(this.key("Space")||this.jumpQueued)&&this.onGround&&!this.inVehicle&&(this.vy=5.9,this.onGround=!1),this.jumpQueued=!1,this.onGround?(i.pos.y=ht(i.pos.y,x,Math.min(1,t*22)),Math.abs(i.pos.y-x)>1.2&&(this.onGround=!1,this.vy=0)):(this.vy-=19*t,i.pos.y+=this.vy*t,i.pos.y<=x&&(i.pos.y=x,this.vy=0,this.onGround=!0)),i.pos.y>=Me-.2&&this.safePos.copy(i.pos);if(!Number.isFinite(i.pos.x)||!Number.isFinite(i.pos.z)||!Number.isFinite(i.pos.y)||i.pos.y<Math.min(x,Me)-9){const g=i.team,y=e.capturePoints.find(M=>e.captureState[M.id]?.owner===g)||e.capturePoints[0];i.pos.set(y.x,e.world.groundAt(y.x,y.z),y.z),this.vy=0,this.onGround=!0}i.pos.x=at(i.pos.x,-p,p),i.pos.z=at(i.pos.z,-p,p),i.group.position.copy(i.pos),i.yaw=this.lookYaw,i.running=this.sprinting,i.aiming=this.aiming,i.crouch=!!e.crouch&&!this.swimming,i.speedVis=o*c,i.animate(t),this.sprinting&&this.onGround&&(this.stepClock+=t*9,this.stepClock>1&&(this.stepClock=0,e.audio.footstep())),e.time-this.lastDamage>6.5&&i.health<100&&(i.health=Math.min(100,i.health+t*7))}updateWeapons(t){const e=this.game,i=this.s;if(!(!i||i.dead||this.inVehicle)){if(this.reloading&&(this.reloadT-=t,i.reloading=!0,this.reloadT<=0)){const n=this.magSize-i.ammo,s=Math.min(n,i.reserve);i.ammo+=s,i.reserve-=s,this.reloading=!1,i.reloading=!1}i.aiming=this.aiming,this.recoil=Math.max(0,this.recoil-t*4.5),e.input.fire&&!this.reloading&&this.fireCd<=0&&i.ammo>0&&this.fire(),this.updateGrenades(t),this.updateWeaponView(t)}}updateWeaponView(t){const e=this.weaponView;if(!e)return;const i=this.s,n=!!i&&!i.dead&&!i.inVehicle&&!this.swimming;if(e.visible=n,!n)return;const s=Math.hypot(this.game.input.forward,this.game.input.strafe);this._bob+=t*(s>.1?8.5:2.2);const o=Math.sin(this._bob)*(s>.1?.011:.0025),r=Math.abs(Math.cos(this._bob))*(s>.1?.009:.002),l=this.aiming?1:0;e.position.x=ht(.22,0,l)+o,e.position.y=ht(-.27,-.15,l)+r-this.recoil*.55,e.position.z=ht(-.6,-.46,l)+this.recoil*.5,e.rotation.x=.02+this.recoil*2.4,e.rotation.y=-.06*(1-l)+o*1.5,e.rotation.z=r*.8}fire(){const t=this.game,e=this.s,i=t.camera;i.getWorldDirection(Ai);const n=this.aiming?this.weapon.spread*.35:this.weapon.spread*(1.5+Math.abs(t.input.strafe)*.8+Math.abs(t.input.forward)*.8);Ai.x+=V(-n,n),Ai.y+=V(-n,n),Ai.z+=V(-n,n),Ai.normalize();const s=new A(i.position.x,i.position.y,i.position.z);e.ammo--,this.fireCd=60/this.weapon.rpm,this.recoil=Math.min(.09,this.recoil+.012),this.lookPitch=at(this.lookPitch+V(.003,.008)*(this.aiming?.45:1),-1.2,1.15),this.lookYaw+=V(-.0025,.0025);const o=e.aimPos.addScaledVector(Ai,.55);t.fx.muzzle(o,Ai,this.aiming?.55:.7),t.audio.gun(null,.7),t.hitscan(s,Ai,{dmg:this.weapon.dmg,team:e.team,range:420,tracer:!0,color:e.team==="blue"?10475775:16756890,source:e,fromPlayer:!0,weapon:this.weapon.name}),e.ammo<=0&&this.startReload()}startReload(){const t=this.s;!t||t.dead||this.reloading||t.reserve<=0||t.ammo>=this.magSize||(this.reloading=!0,this.reloadT=1.85,this.game.audio.reload())}throwGrenade(){const t=this.game,e=this.s;if(!e||e.dead||this.inVehicle||this.nades<=0)return;this.nades--,t.camera.getWorldDirection(Ai);const i=new Yt(this._grenadeGeo,this._grenadeMat);i.position.copy(t.camera.position).addScaledVector(Ai,.8),i.castShadow=!0,t.scene.add(i),this.grenades.push({mesh:i,vel:Ai.clone().multiplyScalar(19).add(new A(0,4,0)),fuse:2.4,team:e.team}),t.audio.click()}updateGrenades(t){const e=this.game;for(let i=this.grenades.length-1;i>=0;i--){const n=this.grenades[i];n.fuse-=t,n.vel.y-=17*t,n.mesh.position.addScaledVector(n.vel,t);const s=e.world.groundAt(n.mesh.position.x,n.mesh.position.z);n.mesh.position.y<s+.12&&(n.mesh.position.y=s+.12,n.vel.y<-2?(n.vel.y*=-.32,n.vel.x*=.6,n.vel.z*=.6):n.vel.set(n.vel.x*.82,0,n.vel.z*.82)),n.fuse<=0&&(e.explode(n.mesh.position.clone(),9.5,120,n.team,this.s),e.scene.remove(n.mesh),this.grenades.splice(i,1))}}toggleVehicle(){const t=this.game;if(!this.s||this.s.dead)return;if(this.s.inVehicle){this.exitVehicle();return}if(this.boarding)return;const e=t.interactVehicle;e&&this.beginBoard(e)}beginBoard(t){const e=this.game;!t||t.destroyed||this.boarding||(this.boarding={v:t,from:this.s.pos.clone()},this.boardT=0,this.aiming=!1,this.weaponView&&(this.weaponView.visible=!1),e.interactVehicle=null,e.audio.click(),e.hud.notify("BOARDING — "+t.name,1.2))}updateBoarding(t){const e=this.boarding;if(!e)return!1;const i=this.game,n=this.s,s=e.v;if(!n||n.dead||!s||s.destroyed)return this.boarding=null,this.weaponView&&(this.weaponView.visible=!0),!1;this.boardT+=t;const o=s.isLanding?.85:s.type==="heli"?.7:.5,r=at(this.boardT/o,0,1),l=s.getExitPosition(),c=Math.max(i.world.groundAt(l.x,l.z),s.pos.y-.4);return n.pos.x=ht(e.from.x,l.x,r),n.pos.z=ht(e.from.z,l.z,r),n.pos.y=ht(e.from.y,c,r),n.group.position.copy(n.pos),this.lookYaw=Math.atan2(-(s.pos.x-n.pos.x),-(s.pos.z-n.pos.z)),this.lookPitch=ht(this.lookPitch,-.12,Math.min(1,t*5)),this.weaponView&&(this.weaponView.visible=r>.82),r>=1&&(this.boarding=null,this.enterVehicle(s)),!0}enterVehicle(t){const e=this.game,i=this.s;if(!t||t.destroyed){this.boarding=null;return}i.inVehicle=t,t.controlled=!0,t.isPlayerVehicle=!0,i.hidden=!0,i.group.visible=!1,this.aiming=!1,e.interactVehicle=null,e.audio.click(),e.hud.notify(t.name+" — "+(t.type==="jet"?"FLIGHT CONTROL ACTIVE":"SYSTEMS ONLINE"))}exitVehicle(){const t=this.game,e=this.s,i=e.inVehicle;if(!i)return;const n=i.getExitPosition();e.pos.set(n.x,Math.max(t.world.groundAt(n.x,n.z),i.pos.y-.4),n.z),e.inVehicle=null,i.controlled=!1,i.isPlayerVehicle=!1,e.hidden=!0,e.group.visible=!1,e.group.position.copy(e.pos),this.onGround=!0,this.vy=0,this.weaponView&&(this.weaponView.visible=!0),!i.onGround&&(i.type==="jet"||i.type==="heli")&&(e.pos.y=i.pos.y,this.vy=-2,this.onGround=!1),t.audio.click()}updateCamera(t,e=!1){const i=this.game,n=this.s;if(!n)return;const s=i.camera,o=e?1:Math.min(1,t*16);let r=72;const l=n.inVehicle;if(i.replay){const h=i.replay.t,u=i.replay.pos,d=i.replay.yaw+1.2+h*.4;s.position.set(u.x+Math.sin(d)*26,u.y+9+h*1.5,u.z+Math.cos(d)*26),s.lookAt(u.x,u.y+1.8,u.z)}else if(l){const h=l;if(r=h.type==="jet"?78:72,i.camPref==="first"){const u=h.cameraLocal("cockpit");h.group.updateMatrixWorld(!0),vi.copy(u),h.group.localToWorld(vi),s.position.lerp(vi,o);const d=h.forward;An.copy(s.position).addScaledVector(d,45),An.y+=Math.tan(this.lookPitch)*40,s.lookAt(An),s.rotateZ(0)}else{const u=h.cameraLocal("third");vi.copy(u).applyAxisAngle(Y1,h.yaw),An.copy(h.pos),An.y+=h.type==="jet"?4:2.2,vi.add(h.pos),vi.y<i.world.groundAt(vi.x,vi.z)+1.2&&(vi.y=i.world.groundAt(vi.x,vi.z)+1.2),s.position.lerp(vi,o),An.addScaledVector(h.forward,10),s.lookAt(An),(h.type==="jet"||h.type==="heli")&&s.rotateZ(-h.roll*.25)}s.up.set(0,1,0)}else{const h=n.crouch,u=n.pos.y+(this.swimming?.78:h?1.12:1.62),d=Me+.58;s.position.set(n.pos.x,Math.max(u,d),n.pos.z),s.rotation.order="YXZ",s.rotation.set(this.lookPitch,this.lookYaw,0);const f=Math.hypot(i.input.forward,i.input.strafe);this._camBob+=t*(f>.1?this.sprinting?12:8.5:2.1);const p=f>.1?this.sprinting?.05:.03:.008;s.position.y+=Math.sin(this._camBob*2)*p,s.position.x+=Math.cos(this._camBob)*p*.55,s.rotation.z+=Math.sin(this._camBob)*(f>.1?.009:.003),r=this.swimming?74:this.aiming?55:this.sprinting?77:71}const c=i.fx.shake||0;if(c>.01&&(s.position.x+=(Math.random()-.5)*c*.5,s.position.y+=(Math.random()-.5)*c*.35,s.position.z+=(Math.random()-.5)*c*.5,s.rotation.z+=(Math.random()-.5)*c*.03),!e){const h=ht(s.fov,r,Math.min(1,t*10));Math.abs(h-s.fov)>.05&&(s.fov=h,s.updateProjectionMatrix())}}toggleCamera(){const t=this.game;if(!this.s?.inVehicle){t.camPref="first",t.settings.camera="first",t.hud?.notify("ON FOOT — FIRST-PERSON VIEW",1.6);return}t.camPref=t.camPref==="first"?"third":"first",t.settings.camera=t.camPref,t.saveSettings(),t.hud.notify(t.camPref==="first"?"FIRST PERSON":"THIRD PERSON")}fireIgla(){const t=this.game;if(!this.s||this.s.dead||this.inVehicle||this.dead)return;if(this.iglaAmmo<=0){t.hud?.notify("IGLA — NO MISSILES REMAINING",1.6);return}if(this.iglaCd>0)return;t.aa?.playerLaunch(this)||t.hud?.notify("IGLA — LAUNCH FAILED",1.2)}dropFlares(){const t=this.game,e=this.inVehicle;if(e){if(e.type!=="jet"&&e.type!=="heli"){t.hud?.notify("NO COUNTERMEASURES ON THIS VEHICLE",1.6);return}if(e.flares<=0){t.hud?.notify("FLARES DEPLETED",1.4);return}if(e.flareCd>0){t.hud?.notify("COUNTERMEASURES RECHARGING",1.1);return}t.aa?.spawnFlares(e)&&t.audio.click()}}toggleCrouch(){this.game.crouch=!this.game.crouch,this.s&&(this.s.crouch=this.game.crouch)}tryJump(){this.jumpQueued=!0}onDamaged(t,e){this.lastDamage=this.game.time;const i=this.s;i&&i.health<30&&this.game.audio.alarm()}die(t){this.deaths++,this.dead=!0,this.aiming=!1,this.reloading=!1,this.s.reloading=!1,this.respawnT=this.game.replay?5:5.5,this.game.spectating=!0,this.game.interactVehicle=null,this.game.exitPointerLock()}respawn(t,e){const i=this.game,n=this.s;this.dead=!1,this.respawnT=0,this.reloading=!1,this.reloadT=0,this.fireCd=0,this.vy=0,this.onGround=!0,this.stamina=100,this.iglaAmmo=2,this.iglaCd=0,this.swimming=!1,n.swimming=!1,this.grenades.forEach(s=>i.scene.remove(s.mesh)),this.grenades.length=0,this.nades=3,n.inVehicle&&(n.inVehicle.controlled=!1,n.inVehicle=null),this.boarding=null,this.boardT=0,n.dead=!1,n.health=100,n.pos.set(t,i.world.groundAt(t,e),e),n.group.position.copy(n.pos),n.hidden=!0,n.group.visible=!1,n.marker&&(n.marker.visible=!1),n.ammo=this.magSize,n.reserve=this.weapon.reserve,n.weaponName=this.weapon.name,this.lastDamage=i.time-20,i.spectating=!1,i.replay=null,this.placeCameraBehind(),i.hud.notify("REDEPLOYED")}dispose(){this.grenades.forEach(t=>this.game.scene.remove(t.mesh)),this.grenades.length=0,this.s&&(this.game.scene.remove(this.s.group),this.s=null)}}const Z1={recruit:.65,regular:1,veteran:1.4},ss=new A,Wa=new A;class J1{constructor(t){this.game=t,this.respawnT=2,this.objectiveT=0,this.squadTarget={blue:[],red:[]},this.cleanupT=0,this.vehicleScanT=0,this.deployT=0,this.boardT=0,this.transportT=0,this.landingPickT=0,this._land=null}ensureLandmass(){if(this._land)return;const t=this.game.world,e=120,i=$t/2,n=$t/e,s=new Int16Array(e*e).fill(-1),o=new Uint8Array(e*e);for(let c=0;c<e;c++)for(let h=0;h<e;h++){const u=-i+(h+.5)*n,d=-i+(c+.5)*n;Math.max(t.groundAt(u,d),t.groundAt(u-n*.35,d),t.groundAt(u+n*.35,d),t.groundAt(u,d-n*.35),t.groundAt(u,d+n*.35))>-1.4&&(o[c*e+h]=1)}let r=0;const l=[];for(let c=0;c<e*e;c++)if(!(!o[c]||s[c]!==-1))for(r++,s[c]=r,l.push(c);l.length;){const h=l.pop(),u=h%e,d=h/e|0;if(u>0){const f=h-1;o[f]&&s[f]===-1&&(s[f]=r,l.push(f))}if(u<e-1){const f=h+1;o[f]&&s[f]===-1&&(s[f]=r,l.push(f))}if(d>0){const f=h-e;o[f]&&s[f]===-1&&(s[f]=r,l.push(f))}if(d<e-1){const f=h+e;o[f]&&s[f]===-1&&(s[f]=r,l.push(f))}}this._land={N:e,half:i,cell:n,ids:s}}landmassAt(t,e){this.ensureLandmass();const{N:i,half:n,cell:s,ids:o}=this._land,r=at(Math.floor((t+n)/s),0,i-1),l=at(Math.floor((e+n)/s),0,i-1);let c=o[l*i+r];if(c>0)return c;for(let h=1;h<=2&&c<=0;h++)for(let u=-h;u<=h;u++)for(let d=-h;d<=h;d++){const f=r+d,p=l+u;if(f<0||p<0||f>=i||p>=i)continue;const x=o[p*i+f];if(x>0){c=x;break}}return c>0?c:-1}sameLand(t,e){const i=this.landmassAt(t.x,t.z),n=this.landmassAt(e.x,e.z);return i>0&&i===n}nearestLandPoint(t,e){this.ensureLandmass();const{N:i,half:n,cell:s,ids:o}=this._land,r=at(Math.floor((t+n)/s),0,i-1),l=at(Math.floor((e+n)/s),0,i-1);for(let c=1;c<=46;c++)for(let h=-c;h<=c;h++)for(let u=-c;u<=c;u++){if(Math.max(Math.abs(u),Math.abs(h))!==c)continue;const d=r+u,f=l+h;if(!(d<0||f<0||d>=i||f>=i)&&o[f*i+d]>0)return{x:-n+(d+.5)*s,z:-n+(f+.5)*s}}return null}onCarrier(t){const e=this.game.world.carrier;if(!e)return!1;const i=e.position?e.position.x:e.x??0,n=e.position?e.position.z:e.z??2100;return Zt(t.pos.x,t.pos.z,i,n)>158?!1:this.game.world.groundAt(t.pos.x,t.pos.z)>3}reachableObjective(t,e){const i=this.game;let n=null,s=1/0;for(const l of i.capturePoints){if(l.type==="carrier"||!this.sameLand(t.pos,l))continue;const c=i.captureState[l.id]?.owner,h=Zt(t.pos.x,t.pos.z,l.x,l.z)+(c===t.team?220:0);h<s&&(s=h,n=l)}if(n)return{...n,defend:i.captureState[n.id]?.owner===t.team};let o=null,r=1/0;for(const l of i.capturePoints){if(l.type==="carrier"||i.captureState[l.id]?.owner!==t.team)continue;const c=Zt(t.pos.x,t.pos.z,l.x,l.z);c<r&&(r=c,o=l)}return o?{...o,defend:!0}:{...e,defend:!0}}transportAvailable(t){const e=this.game;for(const i of e.vehicles){if(i.destroyed||i.team!==t.team||i.controlled||i.inTransport||!(i.isLanding||i.type==="truck"||i.type==="apc"||i.type==="heli")||i.isLanding&&i.transportPhase!=="load"||i.passengerSpace()<=0)continue;if(Zt(i.pos.x,i.pos.z,t.pos.x,t.pos.z)<(i.isLanding?320:60))return!0}return!1}beginDeployment(){this.deployT=2.5,this.boardT=.4,this.transportT=.2,this.pickSquadTargets();const t=this.game;for(const e of t.soldiers)e.isPlayer||e.dead||e.aiState||(e.aiSquad=e.aiSquad??Math.floor(Math.random()*10),e.aiState={scanT:V(0,.5),target:null,targetVehicle:!1,move:null,stuckT:0,stuckCount:0,lastX:e.pos.x,lastZ:e.pos.z,strafe:Math.random()<.5?1:-1,hold:V(0,.3),speed:V(5.2,6.2),rally:{x:e.pos.x+V(-6,6),z:e.pos.z+V(-6,6)}});for(const e of["blue","red"]){const i=t.vehicles.filter(s=>s.isLanding&&s.team===e&&!s.destroyed);if(!i.length)continue;const n=new Set;for(const s of i){const o=t.soldiers.filter(r=>!r.isPlayer&&!r.dead&&r.team===e&&!n.has(r)&&Zt(r.pos.x,r.pos.z,s.pos.x,s.pos.z)<260).sort((r,l)=>Zt(r.pos.x,r.pos.z,s.pos.x,s.pos.z)-Zt(l.pos.x,l.pos.z,s.pos.x,s.pos.z)).slice(0,Math.min(12,s.seats));for(const r of o)r.boardCraft=s,n.add(r),r.aiState&&(r.aiState.rally={x:s.pos.x,z:s.pos.z})}}}pickSquadTargets(){const t=this.game;for(const e of["blue","red"]){const i=t.capturePoints.filter(u=>t.captureState[u.id].owner===e),n=t.capturePoints.filter(u=>t.captureState[u.id].owner!==e&&u.type!=="carrier"),s=u=>i.length?Math.min(...i.map(d=>Zt(u.x,u.z,d.x,d.z))):9999,o=n.slice().sort((u,d)=>s(u)-s(d)).slice(0,4),r={city:0,industry:0,port:1,fort:2,beach:3},l=i.filter(u=>u.type!=="carrier").sort((u,d)=>(r[u.type]??4)-(r[d.type]??4)),c=i[0]||t.capturePoints[0],h=[];for(let u=0;u<10;u++){const d=u>=7;let f;d&&l.length?f=l[u%l.length]:o.length?f=o[u%o.length]:f=c,f={...f,defend:d},h.push(f)}this.squadTarget[e]=h}}objectiveFor(t){const e=this.squadTarget[t.team]||[],i=t.aiSquad??0;return e[i%Math.max(1,e.length)]||this.game.capturePoints[0]}los(t,e){const i=e.x-t.x,n=e.z-t.z,s=e.y-t.y,o=Math.hypot(i,n),r=Math.min(20,Math.ceil(o/8));for(let l=1;l<r;l++){const c=l/r,h=t.x+i*c,u=t.z+n*c,d=t.y+s*c;if(fe(h,u)>d+.35)return!1}return!0}findTarget(t){const e=this.game;let i=null,n=230;const s=t.pos.x,o=t.pos.z;for(const r of e.soldiers){if(r.dead||r===t||r.team===t.team)continue;const l=r.inVehicle?r.inVehicle.pos.x:r.pos.x,c=r.inVehicle?r.inVehicle.pos.z:r.pos.z,h=Zt(s,o,l,c);if(h<n){const u=r.inVehicle?Wa.set(l,r.inVehicle.pos.y+2,c):r.headPos;this.los(t.aimPos,u)&&(n=h,i=r)}}if(!i)for(const r of e.vehicles){if(r.destroyed||r.team===t.team)continue;const l=Zt(s,o,r.pos.x,r.pos.z);if(l<150&&l<n&&this.los(t.aimPos,Wa.set(r.pos.x,r.pos.y+2,r.pos.z)))return n=l,i=r,{target:r,isVehicle:!0,dist:l}}return i?{target:i,isVehicle:!1,dist:n}:null}updateSoldiers(t){const e=this.game,i=Z1[e.settings.difficulty]||1,n=$t/2-48;this.objectiveT-=t,this.objectiveT<=0&&(this.objectiveT=9,this.pickSquadTargets()),this.deployT=Math.max(0,this.deployT-t),this.boardT-=t,this.boardT<=0&&(this.boardT=.75,this.tryBoarding());for(const s of e.soldiers){if(s.isPlayer||s.dead||s.inVehicle||s.knocked||s.bailing)continue;s.aiState||(s.aiSquad=Math.floor(Math.random()*10),s.aiState={scanT:V(0,.5),target:null,targetVehicle:!1,move:null,stuckT:0,stuckCount:0,lastX:s.pos.x,lastZ:s.pos.z,strafe:Math.random()<.5?1:-1,hold:V(0,.35),speed:V(5.2,6.2)});const o=s.aiState;if(o.scanT-=t,o.hold-=t,o.scanT<=0){o.scanT=V(.3,.55);const p=this.findTarget(s);o.target=p?p.target:null,o.targetVehicle=p?p.isVehicle:!1,o.dist=p?p.dist:0}o.target&&(o.target.dead||o.target.destroyed)&&(o.target=null);let r=0,l=0;const c=this.deployT>0?null:o.target;let h=s.boardCraft&&!s.boardCraft.destroyed&&!s.boardCraft.inTransport?s.boardCraft:null;if(h&&(h.transportPhase!=="load"||Zt(s.pos.x,s.pos.z,h.pos.x,h.pos.z)>110)&&(s.boardCraft=null,h=null),h)Zt(s.pos.x,s.pos.z,h.pos.x,h.pos.z)>3&&(r=h.pos.x-s.pos.x,l=h.pos.z-s.pos.z),s.aiming=!1;else if(this.deployT>0){const p=o.rally||s.pos;Zt(s.pos.x,s.pos.z,p.x,p.z)>4.5&&(r=p.x-s.pos.x,l=p.z-s.pos.z),s.aiming=!1}else if(c){const p=c.pos||c.pos===0?c.pos:null,x=c.inVehicle?c.inVehicle.pos.x:p?p.x:c.pos.x,m=c.inVehicle?c.inVehicle.pos.z:p?p.z:c.pos.z,g=Zt(s.pos.x,s.pos.z,x,m);g>55?(r=x-s.pos.x,l=m-s.pos.z):g<14?(r=s.pos.x-x,l=s.pos.z-m):(r=-(m-s.pos.z)*o.strafe,l=(x-s.pos.x)*o.strafe),s.aiming=!0,s.yaw=Math.atan2(-(x-s.pos.x),-(m-s.pos.z))}else if(this.onCarrier(s)){if(!o.move||Zt(s.pos.x,s.pos.z,o.move.x,o.move.z)<3.5){o.targetObj={id:"F",x:s.pos.x,z:s.pos.z,r:12,defend:!0},o.defend=!0;let x=s.pos.x,m=s.pos.z;for(let g=0;g<8;g++){const y=Math.random()*6.283,M=5+Math.random()*22,_=s.pos.x+Math.cos(y)*M,S=s.pos.z+Math.sin(y)*M;if(e.world.groundAt(_,S)>3.2){x=_,m=S;break}}o.move={x,z:m}}Zt(s.pos.x,s.pos.z,o.move.x,o.move.z)>1.6&&(r=o.move.x-s.pos.x,l=o.move.z-s.pos.z),s.aiming=!1}else{let p=this.objectiveFor(s);!this.sameLand(s.pos,p)&&!this.transportAvailable(s)&&(p=this.reachableObjective(s,p));const x=!!p.defend;if(!o.move||!o.targetObj||o.targetObj.id!==p.id||Zt(s.pos.x,s.pos.z,o.move.x,o.move.z)<6){o.targetObj=p,o.defend=x;const g=Math.random()*6.283,y=p.r*(x?1.08:.7)*Math.sqrt(Math.random());let M=p.x+Math.cos(g)*y,_=p.z+Math.sin(g)*y;for(let S=0;S<5&&e.world.groundAt(M,_)<-.5;S++){const b=Math.random()*6.283,v=p.r*.7*Math.sqrt(Math.random());M=p.x+Math.cos(b)*v,_=p.z+Math.sin(b)*v}o.move={x:M,z:_}}Zt(s.pos.x,s.pos.z,o.move.x,o.move.z)>4?(r=o.move.x-s.pos.x,l=o.move.z-s.pos.z):(o.move=null,o.hold=x?V(.5,1.6):0),s.aiming=!1}let u=!1;const d=Math.hypot(r,l);if(d>.6&&o.hold<=0){let p=r/d,x=l/d;const m=o.strafe,g=-x*m,y=p*m,M=e.world.groundAt(s.pos.x+p*6,s.pos.z+x*6);M<Me-1.2&&M>-4.5&&e.world.groundAt(s.pos.x+g*7,s.pos.z+y*7)>Me-.5&&(p=g,x=y);const S=e.world.groundAt(s.pos.x,s.pos.z)<Me-.75;let b=c?o.dist>55?o.speed*1.4:o.speed*.8:o.speed*(d>40?1.45:1);S&&(b*=.5);const v=at(s.pos.x+p*b*t,-n,n),w=at(s.pos.z+x*b*t,-n,n);s.pos.x=v,s.pos.z=w,S||e.world.resolveCollision(s.pos,.5);const P=e.world.groundAt(s.pos.x,s.pos.z),C=P<Me-.75;if(s.swimming=C,C&&s.pos.y>Me+1.4)s.pos.y=Me+.46,e.fx?.dust?.(new A(s.pos.x,Me+.1,s.pos.z),1.1,13624547);else{const L=C?Math.max(P+.2,Me+.46):P;s.pos.y=$l.lerp(s.pos.y,L,Math.min(1,t*(C?9:18)))}s.yaw=Math.atan2(-p,-x),u=!0}else{const p=e.world.groundAt(s.pos.x,s.pos.z),x=p<Me-.75;s.swimming=x,x&&s.pos.y>Me+1.4?(s.pos.y=Me+.46,e.fx?.dust?.(new A(s.pos.x,Me+.1,s.pos.z),.9,13624547)):s.pos.y=$l.lerp(s.pos.y,x?Math.max(p+.2,Me+.46):p,Math.min(1,t*(x?9:14)))}const f=e.world.groundAt(s.pos.x,s.pos.z);if(s.swimming){if(s.swimT=(s.swimT||0)+t,s.swimT>20&&!o.target){let p=null,x=1e9;for(const m of e.capturePoints){if(m.type==="carrier"||m.id===o.targetObj?.id||!this.sameLand({x:s.pos.x,z:s.pos.z},m))continue;const g=Zt(s.pos.x,s.pos.z,m.x,m.z);g<x&&(x=g,p=m)}if(p)o.targetObj={...p,defend:o.targetObj?.owner===s.team},o.defend=o.targetObj.defend,o.move={x:p.x,z:p.z};else{const m=e.ai?.nearestLandPoint?.(s.pos.x,s.pos.z);m&&(o.move=m)}s.swimT=0}}else s.swimT=0;if(!Number.isFinite(s.pos.x)||!Number.isFinite(s.pos.z)||!Number.isFinite(s.pos.y)||s.pos.y<Math.min(f,Me)-6){const p=e.capturePoints.find(m=>e.captureState[m.id]?.owner===s.team)||e.capturePoints[0],x=e.pickSpawn(p,"infantry")||{x:p.x,z:p.z};s.pos.set(x.x,e.world.groundAt(x.x,x.z),x.z),s.swimming=!1}if(s.pos.x=at(s.pos.x,-n,n),s.pos.z=at(s.pos.z,-n,n),!s.swimming){const p=e.world.groundAt(s.pos.x,s.pos.z);s.pos.y<p-.2&&(s.pos.y=p)}if(s.animate(t),s.speedVis=u?s.swimming?3:5:0,s.running=u&&!s.swimming&&(c?o.dist>55:d>50),s.crouch=!1,s.fireT=(s.fireT||0)-t,c&&!s.swimming&&s.fireT<=0){const p=c.inVehicle?c.inVehicle.pos:c.pos,x=c.inVehicle?Wa.set(p.x,p.y+1.6,p.z):o.targetVehicle?Wa.set(c.pos.x,c.pos.y+1.8,c.pos.z):c.aimPos,m=Zt(s.pos.x,s.pos.z,p.x,p.z);if(m<200&&this.los(s.aimPos,x)){s.fireT=V(.32,.62)*(s.role==="support"?.7:1),ss.copy(x),ss.x+=V(-1.4,1.4),ss.y+=V(-1.2,1.2),ss.z+=V(-1.4,1.4);const g=s.aimPos.clone();e.fx.muzzle(g,ss.clone().sub(g).normalize(),.55),e.fx.tracer(g,ss,s.team==="blue"?10475775:16756890),Zt(e.camera.position.x,e.camera.position.z,s.pos.x,s.pos.z)<120&&e.audio.gun(null,.3);const y=at(.46-m*.0024,.08,.4)*i;if(Math.random()<y){const M=(s.role==="support"?V(11,17):s.role==="scout"?V(16,24):V(9,15))*(.75+i*.25);c.takeDamage(M,s)}}}if(o.stuckT+=t,o.stuckT>2.2){const p=Zt(o.lastX,o.lastZ,s.pos.x,s.pos.z);if(p<.55&&!c){if(o.stuckCount=(o.stuckCount||0)+1,o.move=null,o.strafe*=-1,o.hold=0,o.stuckCount>=3){const x=o.targetObj||this.objectiveFor(s),m=Math.random()*6.283;let g=x.x+Math.cos(m)*x.r*.5,y=x.z+Math.sin(m)*x.r*.5;e.world.groundAt(g,y)<-.5&&(g=x.x,y=x.z),s.pos.set(g,e.world.groundAt(g,y),y),o.stuckCount=0,o.lastX=g,o.lastZ=y}}else p>=.55&&(o.stuckCount=0);o.lastX=s.pos.x,o.lastZ=s.pos.z,o.stuckT=0}}}tryBoarding(){const t=this.game;for(const e of t.soldiers){if(e.isPlayer||e.dead||e.inVehicle||e.knocked||e.bailing||e.boardCraft&&!e.boardCraft.destroyed&&e.boardCraft.transportPhase==="load"&&e.boardCraft.team===e.team)continue;const i=this.objectiveFor(e),n=i&&Zt(e.pos.x,e.pos.z,i.x,i.z)>165,s=t.world.groundAt(e.pos.x,e.pos.z)<1.2;if(!n&&!s)continue;let o=null,r=999;for(const l of t.vehicles){if(l.destroyed||l.controlled||l.inTransport||l.team!==e.team||!(l.isLanding||l.type==="truck"||l.type==="apc"||l.type==="heli")||l.isLanding&&l.transportPhase!=="load"||l.passengerSpace()<=0)continue;const c=Zt(l.pos.x,l.pos.z,e.pos.x,e.pos.z),h=l.isLanding?this.sameLand(e.pos,l.pos)?320:36:32;c>h||!l.isLanding&&c>12&&Math.abs(l.speed)>5||c<r&&(r=c,o=l)}o&&(Zt(o.pos.x,o.pos.z,e.pos.x,e.pos.z)>4.2?(e.boardCraft=o,e.aiState&&(e.aiState.rally={x:o.pos.x,z:o.pos.z})):(e.boardAt||(e.boardAt=t.time+V(.35,.85)),t.time>=e.boardAt&&o.addPassenger(e)&&(e.boardAt=0,e.aiState=null,e.swimming=!1,e.group.visible=!1,t.fx?.dust?.(new A(e.pos.x,e.pos.y+.1,e.pos.z),.35,12170146))))}}unloadVehicle(t){const e=this.game,i=t.removePassengers();i.forEach((n,s)=>{const o=s/Math.max(1,i.length)*6.283,r=4+s%3*1.6;let l=t.pos.x+Math.cos(o)*r,c=t.pos.z+Math.sin(o)*r;e.world.groundAt(l,c)<.4&&(l=t.pos.x,c=t.pos.z),n.pos.set(l,e.world.groundAt(l,c),c),n.group.position.copy(n.pos),n.hidden=!1,n.group.visible=!0,n.swimming=!1,n.boardCraft=null,n.boardAt=0,n.aiState=null}),t.aiTarget=null}manageTransports(){const t=this.game;for(const e of t.vehicles){if(!e.isLanding||e.destroyed||!e.ai||e.inTransport)continue;const i=e.transportPhase==="load",n=e.beached?70:58;if(i&&e.cargoSpace()>0){const s=t.vehicles.filter(o=>o!==e&&!o.destroyed&&!o.controlled&&!o.inTransport&&o.team===e.team&&o.type!=="jet"&&o.type!=="heli"&&o.type!=="boat").sort((o,r)=>Zt(e.pos.x,e.pos.z,o.pos.x,o.pos.z)-Zt(e.pos.x,e.pos.z,r.pos.x,r.pos.z)).slice(0,e.cargoSpace());for(const o of s)Zt(e.pos.x,e.pos.z,o.pos.x,o.pos.z)>190||(o.aiTarget={x:e.pos.x,z:e.pos.z})}if(i&&e.cargoSpace()>0)for(const s of t.vehicles)s===e||s.destroyed||s.controlled||s.inTransport||s.type==="jet"||s.type==="heli"||s.type==="boat"||s.team!==e.team||Zt(e.pos.x,e.pos.z,s.pos.x,s.pos.z)>n||e.embarkCargo(s)&&(s.speed=0);if(i&&e.passengerSpace()>0)for(const s of t.soldiers){if(s.isPlayer||s.dead||s.inVehicle||s.knocked||s.bailing||s.team!==e.team)continue;const o=Zt(e.pos.x,e.pos.z,s.pos.x,s.pos.z);o>n||o>18||(s.boardAt||(s.boardAt=t.time+V(.3,.7)),!(t.time<s.boardAt)&&e.addPassenger(s)&&(s.boardAt=0,t.fx?.dust?.(new A(s.pos.x,s.pos.y+.1,s.pos.z),.3,12170146)))}}for(const e of t.vehicles){if(e.isLanding||e.destroyed||e.inTransport||!e.ai||!e.passengers.length||!e.aiTarget)continue;Zt(e.pos.x,e.pos.z,e.aiTarget.x,e.aiTarget.z)<(e.type==="heli"?42:34)&&this.unloadVehicle(e)}}updateVehicleTargets(t){const e=this.game;if(this.transportT-=t,this.transportT<=0&&(this.transportT=.55,this.manageTransports()),this.vehicleScanT-=t,!(this.vehicleScanT>0)){this.vehicleScanT=1.2;for(const i of e.vehicles){if(i.controlled||i.destroyed||i.inTransport)continue;let n=null,s=380;for(const r of e.soldiers){if(r.dead||r.team===i.team)continue;const l=Zt(i.pos.x,i.pos.z,r.pos.x,r.pos.z);l<s&&(s=l,n=r)}if(i.aiEnemy=n,(i.type==="jet"||i.type==="heli")&&i.variant!=="bomber"){let r=null,l=1200;for(const c of e.vehicles){if(c===i||c.team===i.team||c.destroyed||c.type!=="jet"&&c.type!=="heli"||c.onGround&&c.pos.y<22)continue;const h=Zt(i.pos.x,i.pos.z,c.pos.x,c.pos.z);i.type==="heli"&&(c.pos.y>68||h>560)||h<l&&(l=h,r=c)}i.aiAirTarget=r}if(!i.ai)continue;const o=i.aiTarget&&Zt(i.pos.x,i.pos.z,i.aiTarget.x,i.aiTarget.z)<(i.type==="boat"?55:30);if(i.isLanding)if(i.cargo.length||i.passengers.length,i.transportT=(i.transportT||0)+1.2,i.transportPhase==="load"){i.aiTarget=i.basePos,i.loadStart==null&&(i.loadStart=e.time);const r=e.time-i.loadStart,l=i.passengers.length>=Math.min(10,i.seats);if(r>6&&(l||i.passengers.length>=7||r>26)){i.transportPhase="assault",i.transportT=0,i.loadStart=null;for(const c of e.soldiers)if(!(c.boardCraft!==i||c.inVehicle)){if(i.passengerSpace()>0&&!c.isPlayer&&!c.dead&&c.team===i.team&&Zt(c.pos.x,c.pos.z,i.pos.x,i.pos.z)<55&&i.addPassenger(c)){c.boardCraft=null,c.swimming=!1;continue}c.boardCraft=null}}}else if(i.transportPhase==="assault"){if(!i.aiTarget||o||i.aiTarget.owner===i.team){const r=i.basePos||i.pos,l=e.capturePoints.filter(h=>h.type!=="carrier"&&e.captureState[h.id].owner!==i.team).sort((h,u)=>Zt(r.x,r.z,h.x,h.z)-Zt(r.x,r.z,u.x,u.z)),c=e.capturePoints.filter(h=>h.type!=="carrier");i.aiTarget=l.length?l[0]:c.length?Mi(c):null}}else i.aiTarget=i.basePos,(Zt(i.pos.x,i.pos.z,i.basePos.x,i.basePos.z)<45||i.transportT>90)&&(i.transportPhase="load",i.transportT=0,i.beached=!1,i.loadStart=null);else if(!i.aiTarget||o||Math.random()<.06)if(i.type==="boat"){let r=null;for(let l=0;l<12;l++){const c=Math.random()*6.283,h=60+Math.random()*160,u=i.basePos.x+Math.cos(c)*h,d=i.basePos.z+Math.sin(c)*h;if(fe(u,d)<-2.5){r={x:u,z:d};break}}i.aiTarget=r||{x:i.basePos.x,z:i.basePos.z}}else{const r=e.capturePoints.filter(l=>e.captureState[l.id].owner!==i.team);i.aiTarget=r.length?Mi(r):Mi(e.capturePoints)}}}}maintain(t){const e=this.game,i=e.match;if(!(!i||!i.active||i.over)){if(this.cleanupT-=t,this.respawnT-=t,this.cleanupT<=0){this.cleanupT=1.5;for(let n=e.soldiers.length-1;n>=0;n--){const s=e.soldiers[n];!s.isPlayer&&s.dead&&e.time-(s.deathTime||0)>12&&(s.dispose(),e.soldiers.splice(n,1))}}if(!(this.respawnT>0)){this.respawnT=2.4;for(const n of["blue","red"]){const s=e.botTarget?.[n]||0,o=e.soldiers.filter(c=>c.team===n&&!c.dead&&!c.isPlayer).length;if(o>=s||i[n+"Tickets"]<=0)continue;const r=e.capturePoints.filter(c=>e.captureState[c.id].owner===n);if(!r.length)continue;const l=Math.min(3,s-o);for(let c=0;c<l;c++){const h=Mi(r),u=e.pickSpawn(h,"infantry");u&&e.spawnBot(n,u.x+V(-4,4),u.z+V(-4,4))}}}}}}const vh=new A(0,0,-1),Rn=new A,Ns=new A,Xa=new bi;function Q1(){const a=new Lt;a.cyl(.075,.11,1.9,7,14276294,[0,0,0],[Math.PI/2,0,0]),a.cone(.11,.38,7,10436403,[0,0,-1.13],[-Math.PI/2,0,0]);for(let t=0;t<4;t++){const e=t*Math.PI/2;a.box(.22,.018,.34,4936532,[Math.sin(e)*.16,Math.cos(e)*.16,.72],[0,0,e])}return a.merge()}const nl=Q1(),j1=new ke(.19,6,4);function t2(){const a=new Bt,t=new Lt;t.cyl(.7,.95,.24,10,5068110,[0,.12,0]),t.cyl(.11,.13,1.55,7,5002066,[0,.95,0]);for(let r=0;r<3;r++){const l=r/3*Math.PI*2;t.box(.09,1.35,.09,5857630,[Math.cos(l)*.56,.7,Math.sin(l)*.56],[Math.sin(l)*.27,0,-Math.cos(l)*.27])}t.box(.34,.25,.42,2963255,[0,1.55,0]),t.box(.5,.16,.5,3950664,[0,1.32,0]),t.box(.3,.18,.16,1910568,[0,1.72,.24]),t.sphere(.06,8312319,[0,1.74,.32],6);const e=t.mesh(zt());a.add(e);const i=new Bt;i.position.set(0,1.55,0);const n=new Lt;n.cyl(.19,.22,1.35,9,4872771,[0,.05,0],[Math.PI/2,0,0]),n.cyl(.25,.25,.11,9,2436393,[0,.05,-.71],[Math.PI/2,0,0]),n.cyl(.24,.24,.1,9,2436393,[0,.05,.7],[Math.PI/2,0,0]),n.box(.22,.2,.35,3555898,[0,-.2,-.2]),n.box(.08,.25,.08,2765358,[.24,-.05,.1]),n.sphere(.055,8312319,[.18,.23,-.58],6);const s=n.mesh(zt());i.add(s);const o=new Yt(nl,new Ae({color:14276294,roughness:.55,metalness:.25}));return o.position.set(0,.05,-.95),i.add(o),a.add(i),{group:a,pivot:i,loaded:o}}class e2{constructor(t){this.game=t,this.sites=[],this.missiles=[],this.rockets=[],this.decoys=[],this.trailT=0,this.buildSites()}buildSites(){const t=this.game.capturePoints||[];for(const e of t){const i=(e.x+e.z)*.0017,n=e.x+Math.cos(i)*15,s=e.z+Math.sin(i)*15,o=t2(),r=this.game.world?.carrierDeck,l=e.type==="carrier"?r!=null?r+.02:(e.alt||13)+1.5:this.game.world.groundAt(n,s),c=Math.atan2(-(0-n),-(0-s));o.group.position.set(n,l,s),o.group.rotation.y=c,o.group.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),this.game.scene.add(o.group),this.sites.push({base:e.id,x:n,z:s,y:l+1.7,group:o.group,pivot:o.pivot,owner:"neutral",cooldown:V(1,4),aimYaw:c,target:null})}}clear(){for(const t of this.missiles)this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.();for(const t of this.rockets)this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.();for(const t of this.decoys)this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.();this.missiles.length=0,this.rockets.length=0,this.decoys.length=0;for(const t of this.sites)t.target=null,t.cooldown=V(1,4),t.owner="neutral";this.game.lockTarget=null}dispose(){this.clear();for(const t of this.sites)this.game.scene.remove(t.group);this.sites.length=0}isAir(t){return!!(t&&!t.destroyed&&(t.type==="jet"||t.type==="heli"))}isFlying(t){return this.isAir(t)&&(!t.onGround||t.pos.y>Me+8)}findAirTarget(t,e,i,n,s=760,o=null,r=-.2){let l=null,c=-1e9;for(const h of this.game.vehicles){if(h.team===t||!this.isFlying(h))continue;const u=Math.hypot(h.pos.x-e,h.pos.z-n);if(u>s||o&&(Rn.set(h.pos.x-e,h.pos.y-i,h.pos.z-n).normalize(),Rn.dot(o)<r))continue;const d=s-u+(h.pos.y>12?110:0);d>c&&(c=d,l=h)}return l}update(t){const e=this.game;this.trailT-=t;for(const n of this.sites){const s=e.captureState[n.base];if(n.owner=s?s.owner:"neutral",n.cooldown-=t,n.owner==="neutral"){n.target=null;continue}if((!n.target||n.target.destroyed)&&(n.target=this.findAirTarget(n.owner,n.x,n.y,n.z,560)),!n.target)continue;const o=n.target.pos.x-n.x,r=n.target.pos.z-n.z,l=n.target.pos.y+1.2-n.y;let h=(Math.atan2(-o,-r)-n.aimYaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(n.aimYaw+=at(h,-t*1.8,t*1.8),n.pivot.rotation.y=n.aimYaw-n.group.rotation.y,n.pivot.rotation.x=at(-Math.atan2(l,Math.hypot(o,r))*.7,-.6,.45),n.cooldown<=0&&Math.abs(h)<.55){const u=new A(n.x,n.y+.1,n.z);this.launch(u,n.target,n.owner,null,!0),n.cooldown=V(11,16)}}for(const n of e.vehicles){if(!this.isAir(n)||n.controlled||n.flares<=0||n.flareCd>0)continue;let s=!1;for(const o of this.missiles)if(o.team!==n.team&&o.pos.distanceToSquared(n.pos)<480*480){s=!0;break}s&&Math.random()<t*4&&this.spawnFlares(n)}for(let n=this.decoys.length-1;n>=0;n--){const s=this.decoys[n];s.life-=t,s.vel.y-=5.5*t,s.pos.addScaledVector(s.vel,t),s.mesh.position.copy(s.pos),Math.random()<t*18&&(e.fx.fire(s.pos,.22),e.fx.smoke(s.pos,.18,.55,11053728)),s.life<=0&&(e.scene.remove(s.mesh),s.mesh.material?.dispose?.(),this.decoys.splice(n,1))}for(let n=this.rockets.length-1;n>=0;n--){const s=this.rockets[n];s.life-=t,s.vel.y-=2.2*t,s.pos.addScaledVector(s.vel,t),s.mesh.position.copy(s.pos),Xa.setFromUnitVectors(vh,s.vel.clone().normalize()),s.mesh.quaternion.copy(Xa),this.trailT<=0&&(e.fx.smoke(s.pos.clone(),.12,.55,12105386),e.fx.fire(s.pos.clone(),.1));const o=e.world.groundAt(s.pos.x,s.pos.z);(s.targetPos&&s.pos.distanceToSquared(s.targetPos)<9||s.life<=0||s.pos.y<o+.3||s.pos.y<Me-.5)&&(this.detonateRocket(s),this.rockets.splice(n,1))}this.trailT<=0&&(this.trailT=.035);for(let n=this.missiles.length-1;n>=0;n--){const s=this.missiles[n];s.life-=t;let o=s.target;if(o&&o.destroyed&&(o=null),o&&o.team&&o.team===s.team&&(o=null),!s.onDecoy&&o){let c=null,h=75;for(const u of this.decoys){if(u.team===s.team)continue;const d=u.pos.distanceTo(s.pos);d<h&&(h=d,c=u)}c&&Math.random()<t*3.8&&(s.target=c,s.onDecoy=!0,o=c)}o||(s.onDecoy=!1,o=this.findAirTarget(s.team,s.pos.x,s.pos.y,s.pos.z,850,s.vel.clone().normalize(),-.55),s.target=o);const r=o?o.pos||o.mesh?.position:null;if(r){if(Rn.copy(r),s.onDecoy||(Rn.y+=1.4),Ns.copy(Rn).sub(s.pos),Ns.length()<7.5||s.life<=0){this.detonate(s),this.missiles.splice(n,1);continue}Ns.normalize().multiplyScalar(s.speed),s.vel.lerp(Ns,at(t*2.7,0,1)),s.vel.lengthSq()<1&&s.vel.copy(Ns)}else s.vel.y-=4*t;s.pos.addScaledVector(s.vel,t),s.mesh.position.copy(s.pos),Xa.setFromUnitVectors(vh,s.vel.clone().normalize()),s.mesh.quaternion.copy(Xa),this.trailT<=0&&(e.fx.smoke(s.pos.clone(),.16,.8,12171438),e.fx.fire(s.pos.clone(),.12));const l=e.world.groundAt(s.pos.x,s.pos.z);(s.pos.y<l+.3||s.pos.y<Me-.5)&&(this.detonate(s),this.missiles.splice(n,1))}this.trailT<=0&&(this.trailT=.035);const i=e.playerCtrl;if(i&&i.s&&!i.s.inVehicle&&!i.s.dead&&i.iglaAmmo>0){const n=e.camera;n.getWorldDirection(Rn),e.lockTarget=this.findAirTarget(i.team,n.position.x,n.position.y,n.position.z,980,Rn,.55)}else e.lockTarget=null}launch(t,e,i,n=null,s=!1){const o=new Yt(nl,new Ae({color:14276294,roughness:.5,metalness:.3,emissive:3805963,emissiveIntensity:.35}));o.position.copy(t),o.castShadow=!0,this.game.scene.add(o);const r=e?new A().copy(e.pos).sub(t).normalize():new A(0,.2,-1).normalize(),l={mesh:o,pos:t.clone(),vel:r.multiplyScalar(52),speed:58,target:e,team:i,source:n,life:9.5,onDecoy:!1,fromSite:s};return this.missiles.push(l),this.game.audio.boom(t,.18),l}launchRocket(t,e,i,n=null,s={}){const o=new Yt(nl,new Ae({color:13617330,roughness:.6,metalness:.2,emissive:4856330,emissiveIntensity:.4}));o.scale.setScalar(.8),o.position.copy(t),this.game.scene.add(o);const r=e?new A().copy(e):t.clone().add(new A(0,0,-400)),l=r.clone().sub(t),c=Math.max(1,l.length());l.normalize(),l.y+=s.arc!=null?s.arc:at(c/900,0,.28),l.normalize();const h=s.speed||105;return this.rockets.push({mesh:o,pos:t.clone(),vel:l.multiplyScalar(h),speed:h,team:i,source:n,life:Math.min(8,c/h+1.2),targetPos:r,dmg:s.dmg||62,splash:s.splash||7}),this.game.audio.boom(t,.16),this.rockets[this.rockets.length-1]}playerLaunch(t,e=null){const i=this.game,n=t.s;if(!n||n.dead||t.iglaAmmo<=0||t.iglaCd>0)return!1;const s=i.camera,o=s.getWorldDirection(new A),r=s.position.clone().addScaledVector(o,1.2);return r.y-=.18,e||(e=this.findAirTarget(n.team,r.x,r.y,r.z,1100,o,.42)),this.launch(r,e,n.team,n,!1),t.iglaAmmo--,t.iglaCd=1.4,i.hud.notify(e?"IGLA LAUNCHED — LOCK ACQUIRED":"IGLA LAUNCHED — SEEKING TARGET",2.1),i.audio.boom(r,.13),!0}spawnFlares(t){if(!t||t.destroyed||t.flareCd>0||t.flares<=0)return!1;t.flares--,t.flareCd=3.5;const e=t.pos.clone(),i=new A(Math.cos(t.yaw),0,-Math.sin(t.yaw)),n=new A(-Math.sin(t.yaw),0,-Math.cos(t.yaw));for(let s=0;s<6;s++){const o=new Ve({color:s%2?16773296:16738869,transparent:!0,opacity:1,blending:dn,depthWrite:!1}),r=new Yt(j1,o),l=e.clone().addScaledVector(n,3+V(0,2)).addScaledVector(i,V(-2.4,2.4));l.y+=V(-.3,.3),r.position.copy(l),this.game.scene.add(r),this.decoys.push({mesh:r,pos:l,life:V(3.4,5.2),team:t.team,vel:new A(V(-7,7),V(-2,3),V(-7,7)).addScaledVector(n,8)})}return this.game.audio.launch?.(t.pos),this.game.hud?.notify("FLARES DEPLOYED — "+t.flares+" SALVO LEFT",2),!0}detonateRocket(t){const e=t.pos.clone();this.game.explode(e,t.splash||7,t.dmg||62,t.team,t.source,!1),t.mesh.parent&&this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.()}detonate(t){const e=t.pos.clone();this.game.explode(e,t.onDecoy?3.5:7.5,t.onDecoy?20:95,t.team,t.source,!1),t.mesh.parent&&this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.()}}const yh={blue:4956136,red:15229263,neutral:10135206};class i2{constructor(t){this.game=t,this.match=null,this.rallyT=0}reset(t,e,i={}){const n=this.game,s=i.tickets||350;this.match={mode:e,playerTeam:t,startTickets:s,blueTickets:s,redTickets:s,active:!0,over:!1,noEnd:e==="sandbox"||e==="testing",startedAt:n.time,endAt:n.time+900,blueDeaths:0,redDeaths:0},n.match=this.match,n.matchTime=0,n.captureTime={};for(const o of n.capturePoints){n.captureTime[o.id]=0;const r=n.captureState[o.id];r.owner=o.start,r.progress=o.start==="neutral"?0:100,r.captureTeam=null,r.contested=!1,this.paintFlag(o.id,r.owner)}return n.zoneCounts={},this.match}paintFlag(t,e){const i=this.game.world.flags&&this.game.world.flags[t];i&&i.clothMat&&i.clothMat.color.setHex(yh[e]||yh.neutral)}onDeath(t){const e=this.match;!e||e.over||(t==="blue"?(e.blueTickets=Math.max(0,e.blueTickets-.45),e.blueDeaths++):t==="red"&&(e.redTickets=Math.max(0,e.redTickets-.45),e.redDeaths++))}capturePointNear(t,e,i=0){for(const n of this.game.capturePoints)if(Zt(t,e,n.x,n.z)<n.r+i)return n;return null}update(t){const e=this.game,i=this.match;if(!i||!i.active||i.over)return;e.matchTime+=t;let n=0,s=0;const o={};for(const l of e.capturePoints){let c=0,h=0;for(const f of e.soldiers){if(f.dead)continue;const p=f.inVehicle?f.inVehicle.pos.x:f.pos.x,x=f.inVehicle?f.inVehicle.pos.z:f.pos.z;Zt(p,x,l.x,l.z)>l.r||(f.team==="blue"?c++:h++)}o[l.id]={blue:c,red:h};const u=e.captureState[l.id],d=u.owner;if(c>0&&h>0)u.contested=!0,u.captureTeam=null;else if(c>0||h>0){u.contested=!1;const f=c>0?"blue":"red",p=c>0?c:h;if(u.owner===f)u.progress=100,u.captureTeam=null;else{u.captureTeam!==f&&(u.captureTeam=f,u.progress=0);const x=100/7.5*at(.55+p*.32,.55,2.4);u.progress=Math.min(100,u.progress+t*x),u.progress>=100&&(u.owner=f,u.progress=100,u.captureTeam=null,e.captureTime[l.id]=e.matchTime,this.onCaptured(l,f,c,h))}}else u.contested=!1,u.captureTeam&&u.owner!==u.captureTeam?(u.progress=Math.max(0,u.progress-t*8),u.progress<=0&&(u.captureTeam=null)):u.owner!=="neutral"&&(u.progress=100);u.owner==="blue"?n++:u.owner==="red"&&s++,d!==u.owner&&this.paintFlag(l.id,u.owner)}if(e.zoneCounts=o,e.blueFlags=n,e.redFlags=s,!i.noEnd){const l=n-s;if(l>0?i.redTickets=Math.max(0,i.redTickets-t*(.16+.11*(l-1))):l<0&&(i.blueTickets=Math.max(0,i.blueTickets-t*(.16+.11*(-l-1)))),i.redTickets<=0||i.blueTickets<=0){this.finish(i.blueTickets<=0?"red":"blue");return}if(e.time>i.endAt){const c=i.blueTickets===i.redTickets?n===s?"draw":n>s?"blue":"red":i.blueTickets>i.redTickets?"blue":"red";this.finish(c);return}}const r=e.playerCtrl;r&&r.dead&&r.respawnT>0&&(r.respawnT-=t,r.respawnT<=0&&e.respawnPlayer()),this.rallyT-=t,this.rallyT<=0&&(this.rallyT=15+Math.random()*12,e.audio.radio(),e.hud.radio(e.audio.radioText()))}onCaptured(t,e,i,n){const s=this.game;this.match,s.hud.toast(t.name,e),s.audio.alarm(),this.paintFlag(t.id,e);const o=t.start==="neutral"?"SECURED":"CAPTURED";s.hud.radio(`<b class="${e}">${t.name}</b> ${o} — ${i} BLUE / ${n} RED`);const r=s.playerCtrl,l=s.captureState[t.id];r&&r.s&&!r.s.dead&&l.owner===r.team&&Zt(r.s.inVehicle?r.s.inVehicle.pos.x:r.s.pos.x,r.s.inVehicle?r.s.inVehicle.pos.z:r.s.pos.z,t.x,t.z)<t.r&&e===r.team&&(r.captures++,s.hud.notify(`CAPTURE CREDIT +1 — ${t.name}`,2.6),s.audio.hit(!0)),e===s.playerCtrl?.team&&l.owner===e&&s.hud.notify(`OBJECTIVE ${t.name} SECURED`,2.2)}finish(t){const e=this.game,i=this.match;!i||i.over||(i.over=!0,i.active=!1,i.winner=t,e.onMatchEnd(t))}}const et=a=>document.getElementById(a),Us={blue:"#4b9fe8",red:"#e8614f",neutral:"#9aa6a6"},n2=["loading","menu","deploy","settings","controlsScreen","about","results","mapScreen"],_h=["TIP // Capture points bleed enemy tickets. Hold more flags than the enemy to win.","TIP // Vehicles spawn at friendly capture points. Lose the flag, lose the armour.","TIP // Helicopters need collective input. SPACE lifts, CTRL settles.","TIP // A tank round carries splash damage. Aim for clustered infantry.","TIP // First person is tighter; third person shows more of the battlefield.","TIP // Enter any vehicle with E. Touch players use the USE button.","TIP // The carrier is a mobile airbase. Jets launch from its deck."];function oo(a){const t=Math.min(a.width,a.height)*.94;return{size:t,x:(a.width-t)/2,y:(a.height-t)/2}}function qa(a,t,e){return[e.x+(a+$t/2)/$t*e.size,e.y+(t+$t/2)/$t*e.size]}function Mh(a,t,e){return{x:(a-e.x)/e.size*$t-$t/2,z:(t-e.y)/e.size*$t-$t/2}}class s2{constructor(t){this.game=t,this.team="blue",this.selectedSpawn=null,this.pendingMode="play",this.returnTo="menu",this.tipIdx=0,this.loadT=0,this._bind(),this._buildSpawnPanel(),this._applyDeviceLabels(),this.renderSpawnList(),this.drawMenuMap(),this.drawLoadMap(),this._setTips(),setInterval(()=>this._setTips(),5200),window.addEventListener("resize",()=>{this.drawMenuMap(),this.drawDeployMap(),this.updateRotateWarn()}),this.updateRotateWarn()}$(t){return et(t)}qsa(t){return Array.from(document.querySelectorAll(t))}showScreen(t){for(const e of n2){const i=et(e);i&&i.classList.toggle("hidden",e!==t)}this.game.mapOpen=t==="mapScreen"}hideScreens(){this.showScreen(null)}showMenu(){this.showScreen("menu"),this.game.paused=!0,this.selectedSpawn=this._firstOwned(this.team),this.drawMenuMap()}_firstOwned(t){const e=this.game,i=e.capturePoints.filter(s=>e.captureState[s.id].owner===t);return(i.find(s=>s.key==="landing"||s.key==="airstrip")||i[0]||e.capturePoints[0]).id}openDeploy(t="play"){this.pendingMode=t,this.team=this.game.playerTeamPref||"blue",this.selectedSpawn=this._firstOwned(this.team),this.showScreen("deploy"),this.syncDeploy(),this.game.paused=!0,et("condition-readout").textContent=t==="play"?"CONQUEST":t==="sandbox"?"SANDBOX":"CONQUEST"}syncDeploy(){const t=this.game;this.qsa(".team-btn").forEach(e=>e.classList.toggle("active",e.dataset.team===this.team)),et("spawn-owner").textContent=this.team.toUpperCase()+" HELD",et("spawn-owner").className="owner "+this.team,et("bots-val").textContent=t.settings.botCount,et("bots-range").value=t.settings.botCount,this.qsa("#difficulty button").forEach(e=>e.classList.toggle("active",e.dataset.diff===t.settings.difficulty)),this.qsa("#tickets button").forEach(e=>e.classList.toggle("active",+e.dataset.tick===t.settings.tickets)),this.renderSpawnList(),this.drawDeployMap()}renderSpawnList(){const t=this.game,e=et("spawn-list");if(e){e.innerHTML="";for(const i of t.capturePoints){const n=t.captureState[i.id],s=n.owner===this.team,o=document.createElement("div");o.className="spawn-row"+(this.selectedSpawn===i.id?" active":"")+(s?"":" unavailable"),o.dataset.spawn=i.id,o.innerHTML=`<i class="sdot" style="background:${Us[n.owner]}"></i><span class="sname">${i.name}</span><small>${i.id}</small><b class="sgo">${s?"DEPLOY":"LOCKED"}</b>`,o.title=s?`Deploy at ${i.name}`:`${i.name} is held by ${n.owner}`,o.addEventListener("click",()=>{if(!s){et("spawn-note").textContent="That point is not under your control. Choose another insertion point.";return}this.selectedSpawn=i.id,this.game.selectedSpawnId=i.id,this.renderSpawnList(),this.drawDeployMap(),et("spawn-note").textContent=`${i.name} — safe infantry insertion. Vehicles available at this point: ${this._vehicleSummary(i.id)}.`}),o.querySelector(".sgo").addEventListener("click",l=>{if(l.stopPropagation(),!s){et("spawn-note").textContent="That point is not under your control. Choose another insertion point.";return}this.selectedSpawn=i.id,this.game.selectedSpawnId=i.id,this._deployNow()}),e.appendChild(o)}if(this.selectedSpawn){const i=t.capturePoints.find(n=>n.id===this.selectedSpawn);i&&(et("spawn-note").textContent=`${i.name} — safe infantry insertion. Vehicles available at this point: ${this._vehicleSummary(i.id)}.`)}}}_deployNow(){this.game.deploy({mode:this.pendingMode,team:this.team,spawnId:this.selectedSpawn,bots:this.game.settings.botCount,tickets:this.game.settings.tickets,difficulty:this.game.settings.difficulty})}_vehicleSummary(t){const e=this.game.world.spawns[t];if(!e)return"none";const i=[];for(const n of["tanks","apcs","trucks","buggies","helis","jets","boats"])e[n]&&e[n].length&&i.push(`${e[n].length} ${n}`);return i.length?i.join(", "):"infantry only"}drawMenuMap(){const t=et("menu-map");if(!t)return;const e=t.getContext("2d"),i=t.width,n=t.height;e.clearRect(0,0,i,n);const s=this.game.world?.mapCanvas;if(s){e.drawImage(s,0,0,i,n),e.fillStyle="rgba(3,9,12,.42)",e.fillRect(0,0,i,n),e.strokeStyle="rgba(120,180,200,.16)",e.lineWidth=1;for(let l=1;l<8;l++)e.beginPath(),e.moveTo(i*l/8,0),e.lineTo(i*l/8,n),e.stroke(),e.beginPath(),e.moveTo(0,n*l/8),e.lineTo(i,n*l/8),e.stroke();for(const l of this.game.capturePoints){const c=this.game.captureState[l.id],[h,u]=qa(l.x,l.z,{size:i,x:0,y:0});e.beginPath(),e.arc(h,u,8,0,7),e.fillStyle=Us[c.owner],e.fill(),e.strokeStyle="rgba(0,0,0,.5)",e.stroke(),e.font='bold 9px "Courier New"',e.fillStyle="#eaf2f4",e.textAlign="center",e.fillText(l.id,h,u-12)}const r=this.game.world.carrier;if(r){const[l,c]=qa(r.center.x,r.center.z,{size:i,x:0,y:0});e.save(),e.translate(l,c),e.fillStyle="#e9b95a",e.fillRect(-5,-12,10,24),e.strokeStyle="#071014",e.strokeRect(-5,-12,10,24),e.restore()}}else{e.fillStyle="#071014",e.fillRect(0,0,i,n),e.strokeStyle="rgba(120,180,200,.15)";for(let r=1;r<12;r++)e.beginPath(),e.moveTo(i*r/12,0),e.lineTo(i*r/12,n),e.stroke(),e.beginPath(),e.moveTo(0,n*r/12),e.lineTo(i,n*r/12),e.stroke()}e.save(),e.globalCompositeOperation="lighter";const o=e.createLinearGradient(0,0,i,0);o.addColorStop(0,"rgba(80,180,220,0)"),o.addColorStop(1,"rgba(80,180,220,.12)"),e.fillStyle=o,e.fillRect(0,0,i,n),e.restore(),this.menuTime=performance.now()}drawDeployMap(){const t=et("deploy-map");if(!t)return;const e=t.getBoundingClientRect();if(e.width>20&&e.height>20){const h=Math.min(2,window.devicePixelRatio||1),u=Math.round(e.width*h),d=Math.round(e.height*h);(t.width!==u||t.height!==d)&&(t.width=u,t.height=d)}const i=this.game,n=t.getContext("2d"),s=t.width,o=t.height;n.clearRect(0,0,s,o),n.fillStyle="#04090c",n.fillRect(0,0,s,o);const r=oo(t),l=i.world?.mapCanvas;l&&(n.imageSmoothingEnabled=!0,n.drawImage(l,r.x,r.y,r.size,r.size),n.fillStyle="rgba(2,8,11,.36)",n.fillRect(r.x,r.y,r.size,r.size)),n.strokeStyle="rgba(120,180,200,.14)",n.lineWidth=1;for(let h=1;h<12;h++)n.beginPath(),n.moveTo(r.x+r.size*h/12,r.y),n.lineTo(r.x+r.size*h/12,r.y+r.size),n.stroke(),n.beginPath(),n.moveTo(r.x,r.y+r.size*h/12),n.lineTo(r.x+r.size,r.y+r.size*h/12),n.stroke();for(const h of i.capturePoints){const u=i.captureState[h.id],[d,f]=qa(h.x,h.z,r),p=h.r/$t*r.size,x=u.owner===this.team;if(n.beginPath(),n.arc(d,f,Math.max(16,p),0,7),n.fillStyle=Us[u.owner]+"22",n.fill(),n.strokeStyle=Us[u.owner],n.lineWidth=x?2.4:1.4,n.stroke(),n.beginPath(),n.arc(d,f,5,0,7),n.fillStyle=Us[u.owner],n.fill(),n.font='bold 16px "Courier New"',n.fillStyle="#eef5f7",n.textAlign="center",n.fillText(h.id,d,f-Math.max(16,p)-8),n.font='10px "Courier New"',n.fillStyle="rgba(215,232,238,.82)",n.fillText(h.name,d,f+Math.max(16,p)+15),n.font='bold 8px "Courier New"',n.fillStyle=x?"#e9b95a":"rgba(160,180,190,.7)",n.fillText(x?"DEPLOYABLE":u.owner.toUpperCase(),d,f+Math.max(16,p)+27),this.selectedSpawn===h.id){const m=performance.now()/400;n.beginPath(),n.arc(d,f,Math.max(16,p)+7+Math.sin(m)*3,0,7),n.strokeStyle="#e9b95a",n.lineWidth=2,n.setLineDash([7,7]),n.stroke(),n.setLineDash([]),n.beginPath(),n.moveTo(d,f-Math.max(16,p)-24),n.lineTo(d-5,f-Math.max(16,p)-33),n.lineTo(d+5,f-Math.max(16,p)-33),n.closePath(),n.fillStyle="#e9b95a",n.fill()}}const c=i.world?.carrier;if(c){const[h,u]=qa(c.center.x,c.center.z,r);n.save(),n.translate(h,u),n.fillStyle="#e9b95a",n.fillRect(-8,-26,16,52),n.strokeStyle="#071014",n.lineWidth=2,n.strokeRect(-8,-26,16,52),n.fillStyle="#071014",n.fillRect(-2,-22,4,24),n.restore()}n.font='9px "Courier New"',n.fillStyle="rgba(150,180,190,.55)",n.textAlign="left",n.fillText("RAVEN ISLAND // TACTICAL OVERVIEW",r.x+10,r.y+18),n.textAlign="right",n.fillText("CLICK A FRIENDLY FLAG TO SELECT",r.x+r.size-10,r.y+r.size-10)}drawLoadMap(){const t=et("load-map");if(!t)return;const e=t.getContext("2d"),i=t.width,n=t.height;e.fillStyle="#05090c",e.fillRect(0,0,i,n),e.strokeStyle="rgba(90,150,170,.22)",e.lineWidth=1;for(let s=1;s<8;s++)e.beginPath(),e.moveTo(i*s/8,0),e.lineTo(i*s/8,n),e.stroke(),e.beginPath(),e.moveTo(0,n*s/8),e.lineTo(i,n*s/8),e.stroke();e.fillStyle="rgba(75,159,232,.24)";for(let s=0;s<14;s++){const o=Math.random()*i,r=Math.random()*n,l=1+Math.random()*3;e.beginPath(),e.arc(o,r,l,0,7),e.fill()}e.strokeStyle="rgba(75,159,232,.5)",e.beginPath(),e.arc(i/2,n/2,i*.34,0,7),e.stroke(),e.font='9px "Courier New"',e.fillStyle="rgba(160,200,215,.65)",e.textAlign="center",e.fillText("SCANNING THEATRE",i/2,n-18)}setLoading(t,e){const i=et("load-bar"),n=et("load-pct"),s=et("load-status");i&&(i.style.width=Math.round(t*100)+"%"),n&&(n.textContent=Math.round(t*100)+"%"),s&&e&&(s.textContent=e),this.game.world&&t>.6&&this.drawLoadMap()}_setTips(){const t=et("load-tip");t&&(t.textContent=_h[this.tipIdx++%_h.length])}_applyDeviceLabels(){const t=this.game,e=t.device,i=e.mobile?e.isAndroid?"ANDROID":e.isIOS?"APPLE":"MOBILE":"DESKTOP";et("btn-device").textContent="DEVICE: "+i,et("device-foot").textContent=`${e.platform} · ${e.cores} CORES · ${(e.gpu||"").slice(0,40)}`,et("settings-device").textContent=e.platform,et("controls-device").textContent=(e.touch?"TOUCH + ":"")+"KEYBOARD/MOUSE",et("dev-platform").textContent=e.platform,et("dev-class").textContent=e.mobile?e.coarse?"TOUCH MOBILE":"MOBILE BROWSER":"DESKTOP CLASS",et("dev-gpu").textContent=e.gpu||"—",et("dev-input").textContent=e.touch?"TOUCH / GESTURE":"MOUSE + KEYBOARD",et("dev-preset").textContent=(t.settings.quality||e.preset).toUpperCase()}updateRotateWarn(){const t=et("rotate-warn");if(!t)return;const e=this.game.device.mobile&&window.innerHeight>window.innerWidth&&this.game.inMatch;t.classList.toggle("hidden",!e)}_setTimeWeather(){const t=this.game.world;if(!t)return;const e=Math.floor(t.timeOfDay),i=Math.floor(t.timeOfDay%1*60);et("menu-time").textContent=String(e).padStart(2,"0")+":"+String(i).padStart(2,"0"),et("menu-weather").textContent=(t.weather||"clear").toUpperCase(),et("settings-device").textContent=this.game.device.platform}_bind(){this.qsa("[data-menu]").forEach(e=>e.addEventListener("click",()=>{const i=e.dataset.menu;this.game.audioInit(),i==="play"?this.openDeploy("play"):i==="instant"?this.game.startQuick("instant"):i==="sandbox"?this.game.startQuick("sandbox"):i==="testing"?this.game.startQuick("testing"):i==="settings"?(this.returnTo="menu",this.showScreen("settings"),this.syncSettings()):i==="controls"?this.showScreen("controlsScreen"):i==="about"&&this.showScreen("about")})),et("btn-device").addEventListener("click",()=>{this.returnTo="menu",this.showScreen("settings"),this.syncSettings()}),et("btn-sound").addEventListener("click",()=>this.toggleSound()),this.qsa("[data-back]").forEach(e=>e.addEventListener("click",()=>{this.game.audio.click(),this.returnTo==="pause"?(this.returnTo="menu",this.showScreen(null),this.showPause(!0)):this.showMenu()})),this.qsa(".team-btn").forEach(e=>e.addEventListener("click",()=>{this.team=e.dataset.team,this.game.playerTeamPref=this.team,this.game.capturePoints.some(i=>i.id===this.selectedSpawn&&this.game.captureState[i.id].owner===this.team)||(this.selectedSpawn=this._firstOwned(this.team)),this.game.selectedSpawnId=this.selectedSpawn,this.game.audio.click(),this.syncDeploy()})),et("bots-range").addEventListener("input",e=>{this.game.settings.botCount=+e.target.value,et("bots-val").textContent=e.target.value,this.game.saveSettings()}),this.qsa("#difficulty button").forEach(e=>e.addEventListener("click",()=>{this.game.settings.difficulty=e.dataset.diff,this.qsa("#difficulty button").forEach(i=>i.classList.toggle("active",i===e)),this.game.saveSettings(),this.game.audio.click()})),this.qsa("#tickets button").forEach(e=>e.addEventListener("click",()=>{this.game.settings.tickets=+e.dataset.tick,this.qsa("#tickets button").forEach(i=>i.classList.toggle("active",i===e)),this.game.saveSettings(),this.game.audio.click()})),et("deploy-go").addEventListener("click",()=>this._deployNow()),et("deploy-map").addEventListener("mousemove",e=>{const i=e.currentTarget,n=i.getBoundingClientRect(),s=(e.clientX-n.left)/n.width*i.width,o=(e.clientY-n.top)/n.height*i.height,r=Mh(s,o,oo(i));et("deploy-coords").textContent=`GRID ${Math.round((r.x+$t/2)/10)} / ${Math.round((r.z+$t/2)/10)}`}),et("deploy-map").addEventListener("click",e=>{const i=e.currentTarget,n=i.getBoundingClientRect(),s=(e.clientX-n.left)/n.width*i.width,o=(e.clientY-n.top)/n.height*i.height,r=Mh(s,o,oo(i));let l=null,c=1e9;for(const h of this.game.capturePoints){const u=Math.hypot(h.x-r.x,h.z-r.z);u<c&&(c=u,l=h)}l&&c<120&&this.game.captureState[l.id].owner===this.team&&(this.selectedSpawn=l.id,this.game.selectedSpawnId=l.id,this.renderSpawnList(),this.drawDeployMap(),this.game.audio.click())});const t=(e,i,n)=>{this.qsa(`#${e} button`).forEach(s=>s.addEventListener("click",()=>{this.qsa(`#${e} button`).forEach(o=>o.classList.toggle("active",o===s)),n(s.dataset[i]),this.game.saveSettings(),this.game.audio.click()}))};t("quality","q",e=>this.game.applyQuality(e)),t("shadows","sh",e=>{this.game.settings.shadows=e,this.game.applyRendererSettings()}),t("fpslimit","fps",e=>{this.game.settings.fpsLimit=+e}),t("weather","w",e=>{this.game.settings.weather=e,this.game.world.setWeather(e),this._setTimeWeather()}),t("cameraPref","cam",e=>{this.game.camPref=e,this.game.settings.camera=e,this.game.refreshPlayerVisibility()}),t("layout","lay",e=>{this.game.settings.layout=e,this.game.updateInputMode()}),et("adaptive").addEventListener("change",e=>{this.game.settings.adaptive=e.target.checked,this.game.applyRendererSettings()}),et("scale").addEventListener("input",e=>{this.game.settings.resolutionScale=+e.target.value/100,et("scale-val").textContent=e.target.value+"%",this.game.applyRendererSettings()}),et("draw").addEventListener("input",e=>{this.game.settings.drawScale=+e.target.value/100,et("draw-val").textContent=e.target.value+"%",this.game.applyRendererSettings()}),et("perfToggle").addEventListener("change",e=>{this.game.settings.perf=e.target.checked,et("perf").classList.toggle("hidden",!e.target.checked)}),et("replayToggle").addEventListener("change",e=>{this.game.settings.replayCamera=e.target.checked}),et("markersToggle").addEventListener("change",e=>{this.game.settings.markers=e.target.checked,this.game.showMarkers=e.target.checked}),et("volume").addEventListener("input",e=>{this.game.settings.volume=+e.target.value/100,et("vol-val").textContent=e.target.value+"%",this.game.audio.setVolumes(this.game.settings.volume,this.game.settings.music)}),et("music").addEventListener("input",e=>{this.game.settings.music=+e.target.value/100,et("mus-val").textContent=e.target.value+"%",this.game.audio.setVolumes(this.game.settings.volume,this.game.settings.music)}),et("radioToggle").addEventListener("change",e=>{this.game.settings.radio=e.target.checked,this.game.audio.radioOn=e.target.checked}),et("sensitivity").addEventListener("input",e=>{this.game.settings.sensitivity=+e.target.value/100,et("sens-val").textContent=this.game.settings.sensitivity.toFixed(1)+"x"}),et("stickSize").addEventListener("input",e=>{this.game.settings.stickScale=+e.target.value/100,et("stick-val").textContent=e.target.value+"%",this.game.applyInputLayout()}),et("invertY").addEventListener("change",e=>{this.game.settings.invertY=e.target.checked}),et("reset-settings").addEventListener("click",()=>{this.game.resetSettings(),this.syncSettings()}),et("map-close").addEventListener("click",()=>this.game.closeMap()),et("map-zoom-in").addEventListener("click",()=>{this.game.hud.tacZoom=at(this.game.hud.tacZoom+.2,.7,2.2)}),et("map-zoom-out").addEventListener("click",()=>{this.game.hud.tacZoom=at(this.game.hud.tacZoom-.2,.7,2.2)}),et("tac-objectives").addEventListener("click",e=>{const i=e.target.closest("[data-tacdeploy]");if(i){e.stopPropagation(),this.game.requestDeploy(i.dataset.tacdeploy);return}const n=e.target.closest("[data-tacspawn]");if(!n)return;const s=n.dataset.tacspawn;this.game.captureState[s].owner===this.game.player.team&&this.game.setSelectedSpawn(s)}),et("pause-resume").addEventListener("click",()=>this.game.resume()),et("pause-settings").addEventListener("click",()=>{this.returnTo="pause",this.showPause(!1),this.showScreen("settings"),this.syncSettings()}),et("pause-map").addEventListener("click",()=>{this.showPause(!1),this.game.openMap()}),et("pause-camera").addEventListener("click",()=>{this.game.playerCtrl?.toggleCamera(),this.showPause(!1),this.game.resume()}),et("pause-restart").addEventListener("click",()=>{this.showPause(!1),this.game.restartMatch()}),et("pause-quit").addEventListener("click",()=>{this.showPause(!1),this.game.quitToMenu()}),et("res-menu").addEventListener("click",()=>this.game.quitToMenu()),et("res-again").addEventListener("click",()=>this.game.restartMatch()),et("sp-close").addEventListener("click",()=>et("spawnPanel").classList.add("hidden")),et("spawnPanelBtn").addEventListener("click",()=>et("spawnPanel").classList.toggle("hidden")),this.syncSettings()}_buildSpawnPanel(){const t=et("sp-grid");if(!t)return;const e=[["tank","MBT"],["apc","APC"],["truck","TRANSPORT"],["buggy","RECON"],["heli","HELICOPTER"],["jet","FIGHTER"],["boat","PATROL BOAT"]];for(const[n,s]of e){const o=document.createElement("button");o.textContent="+ "+s,o.addEventListener("click",()=>this.game.spawnSandboxVehicle(n)),t.appendChild(o)}for(const[n,s]of[["blue","BLUE SQUAD"],["red","RED SQUAD"]]){const o=document.createElement("button");o.textContent="+ "+s,o.addEventListener("click",()=>this.game.spawnSandboxSquad(n)),t.appendChild(o)}const i=document.createElement("button");i.textContent="+ AMMO / HEALTH",i.addEventListener("click",()=>this.game.sandboxResupply()),t.appendChild(i)}toggleSound(){const t=this.game;t.soundOn=!t.soundOn,t.settings.sound=t.soundOn,t.saveSettings(),et("btn-sound").textContent=t.soundOn?"AUDIO ON":"AUDIO OFF",t.soundOn&&t.audioInit(),t.audio.setVolumes(t.soundOn?t.settings.volume:0,t.soundOn?t.settings.music:0)}syncSettings(){const t=this.game.settings,e=(i,n,s)=>this.qsa(`#${i} button`).forEach(o=>o.classList.toggle("active",o.dataset[n]===String(s)));e("quality","q",t.quality),e("shadows","sh",t.shadows),e("fpslimit","fps",t.fpsLimit),e("weather","w",t.weather),e("cameraPref","cam",t.camera),e("layout","lay",t.layout),et("adaptive").checked=!!t.adaptive,et("scale").value=Math.round(t.resolutionScale*100),et("scale-val").textContent=Math.round(t.resolutionScale*100)+"%",et("draw").value=Math.round(t.drawScale*100),et("draw-val").textContent=Math.round(t.drawScale*100)+"%",et("perfToggle").checked=!!t.perf,et("replayToggle").checked=!!t.replayCamera,et("markersToggle").checked=!!t.markers,et("volume").value=Math.round(t.volume*100),et("vol-val").textContent=Math.round(t.volume*100)+"%",et("music").value=Math.round(t.music*100),et("mus-val").textContent=Math.round(t.music*100)+"%",et("radioToggle").checked=!!t.radio,et("sensitivity").value=Math.round(t.sensitivity*100),et("sens-val").textContent=t.sensitivity.toFixed(1)+"x",et("stickSize").value=Math.round(t.stickScale*100),et("stick-val").textContent=Math.round(t.stickScale*100)+"%",et("invertY").checked=!!t.invertY,et("perf").classList.toggle("hidden",!t.perf),this._applyDeviceLabels(),this._setTimeWeather()}showPause(t){const e=et("pause");if(e&&(e.classList.toggle("hidden",!t),t)){const i=this.game,n=i.capturePoints.filter(o=>i.captureState[o.id].owner==="blue").length,s=i.capturePoints.filter(o=>i.captureState[o.id].owner==="red").length;et("pause-stats").textContent=`BLUE ${n} — ${s} RED · ${qs(i.matchTime)} · ${Math.ceil(i.match?.blueTickets||0)} / ${Math.ceil(i.match?.redTickets||0)} TICKETS`}}showResults(t){const e=this.game;this.showPause(!1),this.showScreen("results");const i=t===e.playerCtrl.team,n=t==="draw";et("results").classList.toggle("defeat",!i&&!n),et("res-title").textContent=n?"STALEMATE":i?"VICTORY":"DEFEAT",et("res-sub").textContent=n?"OPERATION ENDS IN A DRAW — NO SIDE CONTROLS THE ISLAND":i?`${e.playerCtrl.team.toUpperCase()} FEDERATION HOLDS THE ISLAND`:"THE ISLAND HAS FALLEN";const s=e.match;et("res-time").textContent=qs(e.matchTime),et("res-tickets").textContent=`${Math.ceil(s.blueTickets)} — ${Math.ceil(s.redTickets)}`,et("res-flags").textContent=`${e.blueFlags} — ${e.redFlags}`,et("res-bots").textContent=e.soldiers.filter(r=>!r.isPlayer&&!r.dead).length;const o=e.playerCtrl;et("res-kills").textContent=o.kills,et("res-deaths").textContent=o.deaths,et("res-caps").textContent=o.captures,et("res-vehicle").textContent=qs(o.vehicleTime),et("res-report").textContent=n?"Both fleets exhausted their reserves. The island remains contested; a new operation will decide its fate.":i?`Blue forces broke the Red Coalition's hold on the island. ${e.blueFlags} of ${e.capturePoints.length} flags were held at the close of the operation.`:`Red Coastal Defence outlasted the naval expeditionary force. Blue held ${e.blueFlags} flags when tickets ran dry.`,et("hud").classList.add("hidden"),et("touch-controls").classList.add("hidden"),et("spawnPanelBtn").classList.add("hidden"),et("spawnPanel").classList.add("hidden"),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),e.exitPointerLock()}}const sl=a=>document.getElementById(a);function a2(a){const t=a.canvas;window.addEventListener("keydown",e=>{if(e.repeat){a.keys[e.code]=!0;return}if(a.keys[e.code]=!0,["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),a.audioInit(),!a.inMatch)return;if(e.code==="Escape"){a.mapOpen?a.closeMap():a.resultsShown||a.togglePause();return}if(a.resultsShown||a.match?.over)return;if(e.code==="Tab"||e.code==="KeyM"){e.preventDefault(),(!a.paused||a.mapOpen)&&a.toggleMap();return}if(a.paused)return;const i=a.playerCtrl;switch(e.code){case"KeyV":i?.toggleCamera();break;case"KeyR":i?.startReload();break;case"KeyG":i?.throwGrenade();break;case"KeyE":i?.toggleVehicle();break;case"KeyC":i?.toggleCrouch();break;case"KeyX":case"KeyQ":i?.inVehicle?i.dropFlares():i?.fireIgla();break;case"KeyF":i?.inVehicle||i?.startReload();break;case"KeyL":i?.inVehicle&&i.inVehicle.type==="jet"&&(a.input.gearToggle=!0);break;case"KeyH":i?.inVehicle&&i.inVehicle.type==="heli"&&(i.hoverAssist=!i.hoverAssist,a.hud.notify("HOVER ASSIST "+(i.hoverAssist?"ON":"OFF")));break;case"KeyP":a.settings.perf=!a.settings.perf,sl("perf")?.classList.toggle("hidden",!a.settings.perf),a.saveSettings();break;case"KeyI":i?.toggleCamera();break}}),window.addEventListener("keyup",e=>{a.keys[e.code]=!1}),window.addEventListener("blur",()=>{a.keys={},a.mouseDown=!1}),t.addEventListener("mousedown",e=>{if(a.audioInit(),!(!a.inMatch||a.paused||a.resultsShown)){if(e.button===0&&(a.mouseDown=!0,!a.touchEnabled&&document.pointerLockElement!==t)){a.requestPointerLock();return}e.button===2&&a.playerCtrl&&(a.playerCtrl.aimHeld=!0)}}),window.addEventListener("mouseup",e=>{e.button===0&&(a.mouseDown=!1),e.button===2&&a.playerCtrl&&(a.playerCtrl.aimHeld=!1)}),t.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("mousemove",e=>{document.pointerLockElement===t&&a.inMatch&&!a.paused&&a.playerCtrl&&a.playerCtrl.look(e.movementX||0,e.movementY||0)}),document.addEventListener("wheel",e=>{!a.inMatch||a.paused||!a.playerCtrl?.s?.inVehicle||(a.camera.fov=Math.max(35,Math.min(85,a.camera.fov+Math.sign(e.deltaY)*3)),a.camera.updateProjectionMatrix())},{passive:!0}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===t){a.pointerLocked=!0;return}a.pointerLocked=!1,a.inMatch&&!a.paused&&!a.resultsShown&&!a.mapOpen&&!a.touchEnabled&&!a.playerCtrl?.dead&&!a.spectating&&a.openPause()}),document.addEventListener("pointerdown",()=>a.audioInit(),{once:!0}),r2(a)}function r2(a){const t=sl("stick-zone"),e=t?.querySelector(".stick-knob"),i=sl("look-zone");let n=null,s=null,o=60,r=null,l=0,c=0;if(t){t.addEventListener("pointerdown",d=>{if(n!==null)return;n=d.pointerId;const f=t.getBoundingClientRect();o=Math.max(1,f.width*.36),s={x:f.left+f.width/2,y:f.top+f.height/2};try{t.setPointerCapture(d.pointerId)}catch{}h(d)});const h=d=>{if(d.pointerId!==n||!s)return;let f=(d.clientX-s.x)/o,p=(d.clientY-s.y)/o;const x=Math.hypot(f,p);x>1&&(f/=x,p/=x),a.playerCtrl.touchMove.x=f,a.playerCtrl.touchMove.y=p,e&&(e.style.transform=`translate(calc(-50% + ${f*o*.7}px), calc(-50% + ${p*o*.7}px))`)};t.addEventListener("pointermove",h);const u=d=>{d.pointerId===n&&(n=null,a.playerCtrl.touchMove.x=0,a.playerCtrl.touchMove.y=0,e&&(e.style.transform="translate(-50%,-50%)"))};t.addEventListener("pointerup",u),t.addEventListener("pointercancel",u)}if(i){i.addEventListener("pointerdown",u=>{if(r===null){r=u.pointerId,l=u.clientX,c=u.clientY;try{i.setPointerCapture(u.pointerId)}catch{}}}),i.addEventListener("pointermove",u=>{if(u.pointerId!==r)return;const d=u.clientX-l,f=u.clientY-c;l=u.clientX,c=u.clientY,a.playerCtrl.look(d*1.6,f*1.6)});const h=u=>{u.pointerId===r&&(r=null)};i.addEventListener("pointerup",h),i.addEventListener("pointercancel",h)}document.querySelectorAll(".tbtn").forEach(h=>{const u=h.dataset.touch,d=()=>a.playerCtrl,f=x=>{if(x.preventDefault(),x.stopPropagation(),a.audioInit(),!(!a.inMatch||a.paused))switch(h.classList.add("on"),u){case"fire":d().touchFire=!0;break;case"aim":d().aimHeld=!d().aimHeld,h.classList.toggle("on",d().aimHeld);break;case"reload":d().startReload();break;case"jump":d().tryJump();break;case"crouch":d().toggleCrouch();break;case"use":d().toggleVehicle();break;case"grenade":d().throwGrenade();break;case"igla":d().fireIgla();break;case"flare":d().dropFlares();break;case"thrUp":d().touchUp=!0;break;case"thrDown":d().touchDown=!0;break;case"brake":d().touchBrake=!0;break;case"gear":d().inVehicle&&(a.input.gearToggle=!0);break;case"camera":d().toggleCamera();break;case"hover":d().hoverAssist=!d().hoverAssist,a.hud.notify("HOVER ASSIST "+(d().hoverAssist?"ON":"OFF"));break}},p=x=>{switch(h.classList.remove("on"),u){case"fire":d().touchFire=!1;break;case"thrUp":d().touchUp=!1;break;case"thrDown":d().touchDown=!1;break;case"brake":d().touchBrake=!1;break}u==="aim"&&h.classList.toggle("on",d().aimHeld)};h.addEventListener("pointerdown",f),h.addEventListener("pointerup",p),h.addEventListener("pointercancel",p),h.addEventListener("pointerleave",p)})}const Ke=a=>document.getElementById(a),bh={quality:"high",adaptive:!1,resolutionScale:1,drawScale:1,shadows:"high",fpsLimit:60,weather:"clear",camera:"third",layout:"auto",perf:!0,replayCamera:!0,markers:!0,volume:.8,music:.35,radio:!0,sensitivity:1,stickScale:1,invertY:!1,botCount:80,difficulty:"regular",tickets:350,sound:!0},o2=[["tanks","tank"],["apcs","apc"],["trucks","truck"],["buggies","buggy"],["helis","heli"],["jets","jet"],["boats","boat"]];function l2(){const a=document.createElement("canvas");a.width=a.height=48;const t=a.getContext("2d"),e=t.createRadialGradient(24,24,2,24,24,22);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.arc(24,24,22,0,7),t.fill();const i=new ji(a);return i.colorSpace=Ye,i}class c2{constructor(t){this.canvas=t,this.settings=this.loadSettings(),this.soundOn=this.settings.sound!==!1,this.playerTeamPref="blue",this.selectedSpawnId="B",this.camPref=this.settings.camera||"third",this.showMarkers=this.settings.markers!==!1,this.keys={},this.mouseDown=!1,this.pointerLocked=!1,this.input={forward:0,back:0,strafe:0,brake:!1,fire:!1,firePrimary:!1,aim:!1,up:!1,down:!1,pitch:0,roll:0,yaw:0,throttle:0,gearToggle:!1},this.soldiers=[],this.vehicles=[],this.ragdolls=[],this.debris=[],this.pendingBlasts=[],this.debrisMat=new Ae({color:2893860,roughness:.92,metalness:.18}),this.captureState={},this.captureTime={},this.zoneCounts={},this.blueFlags=0,this.redFlags=0,this.match=null,this.matchTime=0,this.inMatch=!1,this.resultsShown=!1,this.paused=!0,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.crouch=!1,this.interactVehicle=null,this.botTarget={blue:0,red:0},this.time=0,this.menuAngle=.7,this.dynScale=1,this.fps=60,this.lastRender=0,this.lastTime=0,this.frameCount=0,this.fpsClock=0,this.adaptClock=0,this.respawnT=0,this.lastConfig=null;try{this.renderer=new $x({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(e){throw Ke("fatal").classList.remove("hidden"),Ke("fatal-msg").textContent="WebGL2 is required to run this simulation. "+(e?.message||""),e}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=Ye,this.renderer.toneMapping=rl,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=lo,this.scene=new Kd,this.camera=new yi(70,window.innerWidth/window.innerHeight,.08,5200),this.camera.position.set(900,260,1050),this.camera.lookAt(0,20,0),this.scene.add(this.camera),this.device=a1(this.renderer),this._hadSaved||(this.settings.quality=this.device.preset,this.settings.adaptive=!!this.device.mobile,this.settings.resolutionScale=this.device.mobile?.88:1,this.settings.shadows=this.device.preset==="low"?"off":"high",this.settings.fpsLimit=(this.device.mobile,60),this.settings.botCount=this.device.mobile?50:80),this.quality=this.settings.quality,this.device.mobile||(this.settings.adaptive=!1,this.settings.resolutionScale=Math.max(1,this.settings.resolutionScale||1)),this.fx=new F1(this.scene),this.audio=new k1,this.audio.radioOn=this.settings.radio!==!1,this.markerTex=l2(),this.capturePoints=[],this.playerCtrl=null,this.player=null,this.ai=null,this.aa=null,this.lockTarget=null,this.matchMgr=null,this.hud=null,this.ui=null,this._resize=()=>this.onResize(),window.addEventListener("resize",this._resize)}loadSettings(){let t=null;try{t=JSON.parse(localStorage.getItem("ravenfield.settings")||"null")}catch{}return this._hadSaved=!!t,{...bh,...t||{}}}saveSettings(){try{localStorage.setItem("ravenfield.settings",JSON.stringify(this.settings))}catch{}}resetSettings(){this.settings={...bh},this.device&&(this.settings.quality=this.device.preset,this.settings.adaptive=!!this.device.mobile,this.settings.resolutionScale=this.device.mobile?.88:1,this.settings.shadows=this.device.preset==="low"?"off":"high"),this.camPref=this.settings.camera,this.showMarkers=this.settings.markers,this.applyRendererSettings(!0),this.applyInputLayout(),this.world?.setQuality(this.settings.quality),this.world?.setWeather(this.settings.weather),this.saveSettings(),this.hud?.notify("SETTINGS RESET TO HARDWARE DEFAULT")}applyRendererSettings(t=!1){if(!this.renderer)return;const e=this.settings.quality,i=window.devicePixelRatio||1,n=e==="low"?1.5:e==="medium"?2:2.5,o=(this.settings.adaptive?Math.max(.85,this.dynScale):1)*Math.max(.85,this.settings.resolutionScale||1);this.renderer.setPixelRatio(at(Math.min(i,n)*o,.85,2.5)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1);const r=this.settings.shadows;this.renderer.shadowMap.enabled=r!=="off",this.renderer.shadowMap.type=r==="high"?lo:Bs,this.world?.setQuality(e),this.world?.sun&&(this.world.sun.castShadow=r!=="off"),this.camera.far=at(5300*(this.settings.drawScale||1),4e3,6400),this.camera.updateProjectionMatrix(),Ke("perf")?.classList.toggle("hidden",!this.settings.perf),t&&this.saveSettings()}applyQuality(t){this.settings.quality=t;const e={low:"off",medium:"low",high:"high",ultra:"high"}[t];e&&(this.settings.shadows=e),this.world?.setQuality(t),this.applyRendererSettings(!0),this.ui?._applyDeviceLabels(),this.ui?.syncSettings(),this.inMatch&&this.hud?.notify("GRAPHICS PRESET — "+t.toUpperCase())}applyInputLayout(){const t=this.settings.layout,e=t==="desktop"?!1:t==="touch"?!0:!!this.device?.touch;this.touchEnabled=e,document.body.classList.toggle("touch-device",e),document.body.classList.toggle("no-touch",!e);const i=Ke("stick-zone"),n=document.querySelector(".touch-buttons");i&&(i.style.transform=`scale(${this.settings.stickScale||1})`),n&&(n.style.transform=`scale(${this.settings.stickScale||1})`),this.updateTouchVisibility(),this.saveSettings()}updateInputMode(){this.applyInputLayout()}updateTouchVisibility(){const t=this.inMatch&&this.touchEnabled&&!this.resultsShown;if(Ke("touch-controls")?.classList.toggle("hidden",!t),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),!this.inMatch)return;const e=this.playerCtrl;!e||!e.s||e.dead||e.dead&&this.spectating?document.body.classList.add("mode-spectator"):e.s.inVehicle?document.body.classList.add("mode-vehicle"):document.body.classList.add("mode-infantry")}audioInit(){if(this.audio.ready){this.soundOn&&this.audio.setVolumes(this.settings.volume,this.settings.music);return}if(this.settings.sound===!1){this.soundOn=!1;return}this.audio.init(),this.audio.setVolumes(this.settings.volume,this.settings.music),this.audio.radioOn=this.settings.radio!==!1}async init(){this.updateLoading(.03,"INITIALIZING SYSTEMS"),this.world=new N1(this.scene,this.renderer,this.settings.quality,(t,e)=>this.updateLoading(t,e)),await this.world.ready,this.capturePoints=this.world.capturePoints;for(const t of this.capturePoints)this.captureState[t.id]={owner:t.start,progress:t.start==="neutral"?0:100,captureTeam:null,contested:!1},this.captureTime[t.id]=0;this.blueFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="blue").length,this.redFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="red").length,this.hud=new B1(this),this.matchMgr=new i2(this),this.playerCtrl=new K1(this),this.ai=new J1(this),this.aa=new e2(this),this.applyRendererSettings(),this.applyInputLayout(),this.world.setWeather(this.settings.weather),this.settings.weather,this.ui=new s2(this),a2(this),this.updateLoading(1,"SYSTEMS READY"),this.audio.setVolumes(this.soundOn?this.settings.volume:0,this.soundOn?this.settings.music:0),await new Promise(t=>setTimeout(t,260)),Ke("loading").classList.add("hidden"),this.inMatch=!1,this.paused=!0,this.ui.showMenu(),this.camera.position.set(930,265,1080),this.camera.lookAt(0,24,0),this.camera.fov=58,this.camera.updateProjectionMatrix(),this.lastTime=performance.now(),this.lastRender=this.lastTime,requestAnimationFrame(t=>this.loop(t))}updateLoading(t,e){const i=Ke("load-bar"),n=Ke("load-pct"),s=Ke("load-status");i&&(i.style.width=Math.round(t*100)+"%"),n&&(n.textContent=Math.round(t*100)+"%"),s&&e&&(s.textContent=e)}onResize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.applyRendererSettings(),this.ui?.updateRotateWarn()}loop(t){requestAnimationFrame(n=>this.loop(n)),this.lastTime||(this.lastTime=t),Math.min(.06,Math.max(0,(t-this.lastTime)/1e3)),this.lastTime=t;const e=this.settings.fpsLimit||60;if(e<120){const n=1e3/e-1.5;if(t-this.lastRender<n)return}const i=Math.min(.06,Math.max(1e-4,(t-this.lastRender)/1e3));this.lastRender=t,this.time+=i,this.inMatch?(!this.paused&&this.match&&!this.match.over?this.updateGame(i):this.idleMatch(i),(this.mapOpen||this.paused)&&this.hud?.update(i)):this.updateMenu(i),this.renderer.render(this.scene,this.camera),this.trackPerf(t,i)}updateMenu(t){this.menuAngle+=t*.035;const e=this.menuAngle;this.camera.position.set(Math.cos(e)*1080,250+Math.sin(e*.7)*26,Math.sin(e)*880+120),this.camera.lookAt(0,22,-40),this.camera.fov=56,this.camera.updateProjectionMatrix(),this.world?.update(t,this.time,null,this.camera),this.fx.update(t)}idleMatch(t){const e=this.playerCtrl?.s?this.playerCtrl.s.pos:this.camera.position;this.world?.update(t,this.time,e,this.camera),this.replay&&(this.replay.t+=t,this.replay.t>5&&(this.replay=null)),this.paused||this.fx.update(t)}updateGame(t){const e=this.playerCtrl;if(!e||!e.s)return;e.handleInput(t);const i=e.updateBoarding(t);!e.s.inVehicle&&!i&&e.updateMovement(t),this.ai.updateVehicleTargets(t);for(const s of this.vehicles)s.update(t,e.lookYaw,e.lookPitch);this.aa?.update(t),this.constrainUnits(),e.updateCamera(t),e.updateWeapons(t),this.replay&&(this.replay.t+=t,this.replay.t>5&&(this.replay=null)),this.ai.updateSoldiers(t),this.ai.maintain(t),this.matchMgr.update(t),this.updateInteract(),this.cleanup(t),this.updatePendingBlasts(t);const n=e.s.pos;if(this.world.update(t,this.time,n,this.camera),this.fx.update(t),this.hud.update(t),this.updateTouchVisibility(),e.s.inVehicle&&e.inVehicle?.type==="heli")this.audio.setRotor(!0,.8);else if(e.s.inVehicle){this.audio.setRotor(!1);const s=e.inVehicle;this.audio.setEngine(s.type,this.input.forward-this.input.back,at(Math.abs(s.speed)/40,0,1))}else this.audio.stopEngine(),this.audio.setRotor(!1)}cleanup(t){for(let e=this.ragdolls.length-1;e>=0;e--){const i=this.ragdolls[e];i.update(t),i.dead&&this.ragdolls.splice(e,1)}if(this.ragdolls.length>40){const e=this.ragdolls.shift();this.scene.remove(e.group)}for(let e=this.debris.length-1;e>=0;e--){const i=this.debris[e];if(i.life-=t,i.life<=0){this.scene.remove(i.obj),i.obj.traverse?.(s=>{s.isMesh&&s.geometry?.dispose?.()}),this.debris.splice(e,1);continue}i.vel.y-=18*t,i.obj.position.addScaledVector(i.vel,t),i.obj.rotation.x+=i.spin.x*t,i.obj.rotation.y+=i.spin.y*t,i.obj.rotation.z+=i.spin.z*t;const n=this.world.groundAt(i.obj.position.x,i.obj.position.z);i.obj.position.y<n+.2&&(i.obj.position.y=n+.2,i.vel.y<-2?(i.vel.y*=-.28,i.vel.x*=.6,i.vel.z*=.6,i.spin.multiplyScalar(.62),i.vel.lengthSq()>9&&this.fx.dust(i.obj.position,.5)):(i.vel.set(0,0,0),i.spin.multiplyScalar(.9)))}for(const e of this.soldiers)e.knocked&&e.updateKnock(t);this.updateBailout(t)}addDebris(t,e,i,n=14){t&&this.debris.push({obj:t,vel:e?e.clone():new A,spin:i?i.clone():new A,life:n})}constrainUnits(){const t=$t/2-24;for(const e of this.soldiers){if(!e||e.isPlayer)continue;if(!Number.isFinite(e.pos.x)||!Number.isFinite(e.pos.z)||!Number.isFinite(e.pos.y)||Math.abs(e.pos.x)>t||Math.abs(e.pos.z)>t||e.pos.y<-70){const n=this.capturePoints.find(o=>this.captureState[o.id]?.owner===e.team)||this.capturePoints[0],s=this.pickSpawn(n,"infantry")||{x:n.x,z:n.z};e.pos.set(s.x,this.world.groundAt(s.x,s.z),s.z),e.swimming=!1}}for(const e of this.vehicles)!e||e.destroyed||(!Number.isFinite(e.pos.x)||!Number.isFinite(e.pos.z)||!Number.isFinite(e.pos.y))&&(e.pos.copy(e.basePos),e.pos.y=this.world.groundAt(e.basePos.x,e.basePos.z),e.group.position.copy(e.pos))}trackPerf(t,e){if(this.frameCount++,this.fpsClock+=e,this.adaptClock+=e,this.fpsClock>=.5&&(this.fps=Math.round(this.frameCount/this.fpsClock),this.frameCount=0,this.fpsClock=0,this.hud?.setPerf(this.fps,Math.round(1e3/Math.max(1,this.fps)),`${this.settings.quality.toUpperCase()} ${Math.round(this.renderer.getPixelRatio()*100)}%`)),this.adaptClock>2&&this.settings.adaptive&&this.inMatch&&!this.paused){this.adaptClock=0;let i=!1;this.fps<40&&this.dynScale>.85?(this.dynScale=Math.max(.85,this.dynScale-.05),i=!0):this.fps>57&&this.dynScale<1&&(this.dynScale=Math.min(1,this.dynScale+.04),i=!0),i&&this.applyRendererSettings()}}startQuick(t){const e="blue";let n=this.capturePoints.filter(r=>this.captureState[r.id].owner===e)[0]?.id||"B";const s=t==="instant"?this.device.mobile?50:64:t==="sandbox"?12:0,o=t==="instant"?220:999;t==="testing"&&(n="A"),this.deploy({mode:t,team:e,spawnId:n,bots:s,tickets:o,difficulty:this.settings.difficulty})}deploy(t){const e={...t};if(e.mode=e.mode||"play",e.team=e.team||"blue",e.bots=Number.isFinite(e.bots)?e.bots:this.settings.botCount,e.tickets=Number.isFinite(e.tickets)?e.tickets:this.settings.tickets,e.difficulty=e.difficulty||this.settings.difficulty,this.settings.difficulty=e.difficulty,this.audioInit(),this.clearBattlefield(),this.lastConfig=e,this.inMatch=!0,this.resultsShown=!1,this.paused=!1,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.matchTime=0,this.crouch=!1,this.playerTeamPref=e.team,this.selectedSpawnId=e.spawnId,this.matchMgr.reset(e.team,e.mode,{tickets:e.tickets}),this.match.difficulty=e.difficulty,e.mode==="testing"){const n=this.captureState.A;n&&(n.owner=e.team,n.progress=100,this.matchMgr.paintFlag("A",e.team))}const i=e.team==="blue"?"red":"blue";if(e.mode==="play"||e.mode==="instant"){const n=Math.ceil(e.bots/2),s=e.bots-n;this.botTarget={[e.team]:s,[i]:n}}else e.mode==="sandbox"?this.botTarget={[e.team]:e.bots,[i]:0}:this.botTarget={blue:0,red:0};this.spawnInitialBots(),e.mode==="testing"?this.spawnVehiclesForTeam(e.team,{only:"A",all:!0}):e.mode==="sandbox"?this.spawnVehiclesForTeam(e.team,{ai:!1}):(this.spawnVehiclesForTeam("blue"),this.spawnVehiclesForTeam("red")),this.ai?.beginDeployment?.(),this.spawnPlayer(e.team,e.spawnId,e.mode),this.ui.showScreen(null),this.ui.showPause(!1),Ke("hud").classList.remove("hidden"),Ke("spawnPanelBtn").classList.toggle("hidden",e.mode!=="sandbox"&&e.mode!=="testing"),Ke("spawnPanel").classList.add("hidden"),this.updateTouchVisibility(),this.updateInputMode(),this.hud.tacZoom=1,this.hud.radio(`<b class="${e.team}">${e.mode==="sandbox"?"SANDBOX":e.mode==="testing"?"TEST RANGE":"OPERATION LIVE"}</b> — ${e.bots} AI UNITS DEPLOYED`),this.hud.notify(e.mode==="testing"?"VEHICLE TEST RANGE — ARMORY AVAILABLE":e.mode==="sandbox"?"SANDBOX — ARMORY AVAILABLE":"DEPLOYED — CAPTURE THE FLAGS",3),this.audio.radio(!0),setTimeout(()=>this.requestPointerLock(),60)}clearBattlefield(){for(const t of this.soldiers)t.dispose();this.soldiers.length=0;for(const t of this.vehicles)t.dispose();this.vehicles.length=0;for(const t of this.ragdolls)this.scene.remove(t.group);this.ragdolls.length=0;for(const t of this.debris)this.scene.remove(t.obj);this.debris.length=0,this.pendingBlasts.length=0,this.playerCtrl?.dispose(),this.player=null,this.interactVehicle=null,this.lockTarget=null,this.aa?.clear(),this.replay=null,this.spectating=!1,this.crouch=!1,this.mouseDown=!1,this.keys={},this.audio.stopEngine(),this.audio.setRotor(!1)}spawnPlayer(t,e,i){let n=this.capturePoints.find(o=>o.id===e&&this.captureState[o.id].owner===t);n||(n=this.capturePoints.find(o=>o.id===e)),n||(n=this.capturePoints.find(o=>this.captureState[o.id].owner===t)),n||(n=this.capturePoints.find(o=>o.id===(t==="blue"?"B":"A")));const s=this.pickSpawn(n,"infantry")||{x:n.x,z:n.z};this.playerCtrl.spawn(t,s.x+V(-2,2),s.z+V(-2,2),"rifleman"),this.player=this.playerCtrl.s,this.player.squadSize=4,this.player.hidden=!0,this.player.group.visible=!1,this.selectedSpawnId=n.id,this.lastSpawnBase=n.id}spawnInitialBots(){for(const t of["blue","red"]){const e=this.botTarget[t]||0,i=this.capturePoints.filter(r=>this.captureState[r.id].owner===t),n=i.length?i:[this.capturePoints.find(r=>r.id===(t==="blue"?"B":"A"))].filter(Boolean);let s=0,o=0;for(;s<e;){const r=Mi(n),l=this.pickSpawn(r,"infantry");if(!l)break;const c=Math.min(4,e-s);for(let h=0;h<c;h++,s++)this.spawnBot(t,l.x+V(-3.2,3.2),l.z+V(-3.2,3.2),null,o);o++}}}pickSpawn(t,e="infantry"){const i=this.world.spawns?.[t.id]?.[e]||[];return i.length?Mi(i):{x:t.x+V(-8,8),z:t.z+V(-8,8)}}spawnBot(t,e,i,n,s=null){if(this.world.groundAt(e,i)<.35){const l=this.capturePoints.find(h=>this.captureState[h.id].owner===t)||this.capturePoints.find(h=>h.id===(t==="blue"?"B":"A")),c=this.pickSpawn(l,"infantry");e=c.x,i=c.z}const o=n||Mi(["rifleman","rifleman","rifleman","medic","support","scout","engineer"]),r=this.spawnSoldier(t,o,e,i,{yaw:V(0,6.283)});return r.aiSquad=s??Zx(0,7),r.squad=r.aiSquad,r}spawnSoldier(t,e,i,n,s={}){const o=new H1(this,t,e,i,n,s);return this.soldiers.push(o),o}spawnVehiclesForTeam(t,e={}){const i=e.only?this.capturePoints.filter(s=>s.id===e.only):this.capturePoints.filter(s=>this.captureState[s.id].owner===t),n=e.ai!==!1;for(const s of i){const o=this.world.spawns?.[s.id];if(o)for(const[r,l]of o2){const c=o[r]||[];for(const h of c){const u=l==="boat"&&s.type==="beach",d=new Ha(this,l,t,{x:h.x,z:h.z,yaw:h.yaw||0,ai:n,landing:u,variant:h.variant});d.addMarker(this.markerTex),d.basePos.set(h.x,this.world.groundAt(h.x,h.z),h.z),this.vehicles.push(d)}}}if(e.all){const s=this.capturePoints.find(o=>o.id==="A");if(!this.vehicles.some(o=>o.team===t&&o.type==="boat")){const o=new Ha(this,"boat",t,{x:352,z:622,yaw:-2.2,ai:!1});o.addMarker(this.markerTex),this.vehicles.push(o)}if(s&&!this.vehicles.some(o=>o.type==="tank"&&o.team===t)){const o=new Ha(this,"tank",t,{x:s.x-70,z:s.z+45,yaw:0,ai:!1});o.addMarker(this.markerTex),this.vehicles.push(o)}}}requestPointerLock(){if(!this.touchEnabled)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}exitPointerLock(){if(document.pointerLockElement)try{document.exitPointerLock()}catch{}this.pointerLocked=!1}togglePause(){if(!(!this.inMatch||this.resultsShown)){if(this.mapOpen){this.closeMap();return}this.paused?this.resume():this.openPause()}}openPause(){!this.inMatch||this.resultsShown||(this.paused=!0,this.ui?.showPause(!0),this.exitPointerLock())}resume(){!this.inMatch||this.resultsShown||(this.paused=!1,this.ui?.showPause(!1),this.ui?.showScreen(null),this.requestPointerLock(),this.updateTouchVisibility())}openMap(){!this.inMatch||this.resultsShown||(this.mapOpen=!0,this.paused=!0,this.ui?.showPause(!1),this.ui?.showScreen("mapScreen"),this.hud.tacZoom=1,this.exitPointerLock())}closeMap(){this.mapOpen&&(this.mapOpen=!1,this.ui?.showScreen(null),this.inMatch&&!this.resultsShown&&(this.paused=!1,this.requestPointerLock()),this.updateTouchVisibility())}toggleMap(){this.mapOpen?this.closeMap():this.openMap()}setSelectedSpawn(t){this.selectedSpawnId=t,this.hud.notify("NEXT DEPLOY — "+t)}requestDeploy(t){const e=this.playerCtrl;if(!e?.s)return;const i=this.capturePoints.find(n=>n.id===t);if(i){if(this.captureState[t].owner!==e.team){this.hud.notify(`${i.name} IS NOT UNDER ${e.team.toUpperCase()} CONTROL`,2);return}if(this.selectedSpawnId=t,e.dead){this.respawnPlayer(),this.closeMap();return}if(this.lastConfig?.mode==="sandbox"||this.lastConfig?.mode==="testing"){this.respawnPlayer(),this.closeMap();return}this.hud.notify("INSERTION POINT SET — "+i.name,1.8)}}respawnPlayer(){const t=this.playerCtrl;if(!t||!t.s)return;const e=t.team;let i=this.capturePoints.filter(o=>this.captureState[o.id].owner===e);i.length||(i=[this.capturePoints.find(o=>o.id===(e==="blue"?"B":"A"))]);let n=this.capturePoints.find(o=>o.id===this.selectedSpawnId&&this.captureState[o.id].owner===e);n||(n=Mi(i.filter(Boolean))),n||(n=this.capturePoints[0]);const s=this.pickSpawn(n,"infantry")||{x:n.x,z:n.z};t.respawn(s.x+V(-3,3),s.z+V(-3,3)),this.crouch=!1,this.player=t.s,this.updateTouchVisibility(),this.updateInputMode(),this.requestPointerLock()}refreshPlayerVisibility(){const t=this.playerCtrl;!t||!t.s||t.s.inVehicle||(t.s.hidden=!0,t.s.group.visible=!1)}onPlayerHit(t,e){this.playerCtrl?.onDamaged(t,e);const i=this.playerCtrl?.s,n=i?at(t/Math.max(20,i.health+t),.12,.7):.2;this.damageFlash(n),this.playerCtrl?.s&&this.playerCtrl.s.health>0&&this.playerCtrl.s.health<30&&this.audio.alarm()}damageFlash(t){const e=Ke("damage-vignette");e&&(e.style.opacity=String(at(t,.12,.8)),clearTimeout(this._flashTo),this._flashTo=setTimeout(()=>{e.style.opacity="0"},190))}shakeAt(t,e){const i=this.playerCtrl?.s?.pos;if(!i||!t){this.fx.shake=Math.min(1,(this.fx.shake||0)+e);return}const n=Math.hypot(t.x-i.x,t.z-i.z);n<140&&(this.fx.shake=Math.min(1,(this.fx.shake||0)+e*(1-n/140)))}explode(t,e=8,i=100,n="none",s=null,o=!1,r=!1){if(this.fx.explosion(t,e/7,t.y<.4),this.audio.explosion(Math.hypot(t.x-this.camera.position.x,t.z-this.camera.position.z)),this.shakeAt(t,at(e/16,.15,.9)),!r&&((o||e>=10)&&this.spawnBlastDebris(t,e),e>=11&&this.pendingBlasts.length<30))for(let l=0;l<3;l++)this.pendingBlasts.push({t:V(.18,.95),pos:new A(t.x+V(-4,4),t.y+V(0,2.2),t.z+V(-4,4)),radius:e*V(.32,.5),dmg:i*.3,team:n,source:s});for(const l of this.soldiers){if(l.dead||n!=="none"&&l.team===n&&l!==s)continue;const c=l.inVehicle?l.inVehicle.pos.x:l.pos.x,h=l.inVehicle?l.inVehicle.pos.z:l.pos.z,u=Zt(t.x,t.z,c,h);if(u<e){const d=at(1-Math.abs(l.pos.y+1-t.y)/(e*2),.25,1);l.takeDamage(i*(1-u/e)*d,s)}}for(const l of this.vehicles){if(l.destroyed||l===s||n!=="none"&&l.team===n)continue;const c=l.pos.distanceTo(t);c<e*1.3&&l.takeDamage(i*(1-c/(e*1.3))*.9,s,t)}for(const l of this.world.buildings)l.destroyed||Zt(t.x,t.z,l.x,l.z)<e+(l.radius||8)*.4&&this.world.damageBuilding(l,i*.55)&&this.fx.dust(new A(l.x,this.world.groundAt(l.x,l.z)+4,l.z),2)}spawnBlastDebris(t,e){const i=at(Math.round(e/2.2),3,10);for(let n=0;n<i;n++){const s=new xr(V(.28,.8),0),o=new Yt(s,this.debrisMat);o.position.set(t.x+V(-1.2,1.2),t.y+V(.2,1.6),t.z+V(-1.2,1.2)),o.scale.set(V(.7,1.5),V(.5,1.2),V(.7,1.5)),this.scene.add(o),this.addDebris(o,new A(V(-9,9),V(6,15),V(-9,9)),new A(V(-5,5),V(-5,5),V(-5,5)),V(7,13))}}updatePendingBlasts(t){for(let e=this.pendingBlasts.length-1;e>=0;e--){const i=this.pendingBlasts[e];i.t-=t,!(i.t>0)&&(this.pendingBlasts.splice(e,1),this.explode(i.pos,i.radius,i.dmg,i.team,i.source,!1,!0))}}hitscan(t,e,i={}){const n=i.range||600,s=i.dmg||20,o=i.team||"none",r=i.source||null,l=t.x,c=t.y,h=t.z,u=e.x,d=e.y,f=e.z;let p=n,x=null,m=null,g=null,y=null,M=!1;const _=3.5;for(let P=2;P<n;P+=_){const C=l+u*P,L=c+d*P,F=h+f*P,B=this.world.groundAt(C,F);if(L<=B+.05){p=P,x="ground";break}if(L<=.2&&B<=.05){p=P,x="water",M=!0;break}}for(const P of this.soldiers){if(P.dead||P===r||o!=="none"&&P.team===o)continue;const C=P.aimPos,L=C.x-l,F=C.y-c,B=C.z-h,I=L*u+F*d+B*f;if(I<=0||I>=p)continue;const k=l+u*I,D=c+d*I,O=h+f*I;(C.x-k)**2+(C.y-D)**2+(C.z-O)**2<.55&&(p=I,x="soldier",m=P,g=null,y=null)}for(const P of this.vehicles){if(P.destroyed||P===r||o!=="none"&&P.team===o)continue;const C=P.type==="tank"?3.2:P.type==="jet"?3.8:P.type==="heli"?3:P.type==="boat"?4.2:2.5,L=P.pos.x,F=P.pos.y+1.4,B=P.pos.z,I=L-l,k=F-c,D=B-h,O=I*u+k*d+D*f;if(O<=0||O>=p)continue;const tt=l+u*O,X=c+d*O,Q=h+f*O;(L-tt)**2+(F-X)**2+(B-Q)**2<C*C&&(p=O,x="vehicle",g=P,m=null,y=null)}for(const P of this.world.buildings){if(P.destroyed)continue;const C=this.world.groundAt(P.x,P.z),L=P.x,F=C+4,B=P.z,I=Math.max(4,P.radius||8)*.75,k=L-l,D=F-c,O=B-h,tt=k*u+D*d+O*f;if(tt<=0||tt>=p)continue;const X=l+u*tt,Q=c+d*tt,st=h+f*tt;(L-X)**2+(F-Q)**2+(B-st)**2<I*I&&(p=tt,x="building",y=P,m=null,g=null)}const S=new A(l+u*p,c+d*p,h+f*p),b=new A(l+u*1.1,c+d*1.1,h+f*1.1),v=i.color||16764040;i.tracer!==!1&&this.fx.tracer(b,S,v);let w=!1;if(x==="soldier"&&m){const P=at(1-p/(n*1.6),.65,1),C=m.dead;m.takeDamage(s*P,r),w=!C&&m.dead,this.fx.blood(S,m.team),i.fromPlayer&&(this.hud.hit(w),this.audio.hit(w))}else if(x==="vehicle"&&g){const P=g.destroyed;g.takeDamage(s*at(1-p/(n*2),.5,1),r,S),w=!P&&g.destroyed,this.fx.sparks(S,6,16765578),i.fromPlayer&&(this.hud.hit(w),this.audio.hit(w))}else x==="building"&&y?(this.world.damageBuilding(y,s*.7),this.fx.impact(S,new A(0,1,0),"metal")):x==="water"||M?this.fx.dust(S,.7,13624547):x==="ground"&&this.fx.impact(S,new A(0,1,0),"ground");return i.splash&&x&&x!=="water"&&this.explode(S.clone(),i.splash,s*.4,o,r),{hit:!!x,point:S,type:x,soldier:m,vehicle:g,building:y,killed:w}}spawnRagdoll(t,e,i,n){const s=new W1(this,t.x,t.y,t.z,e,i,n);return this.ragdolls.push(s),s}onSoldierDeath(t,e){t.deathTime=this.time,this.matchMgr.onDeath(t.team);const i=e?e.name||"UNKNOWN":"EXPLOSION",n=e?.team||"neutral",s=e?.type||e?.weapon?.name||"EXPLOSION",o=!!t.isPlayer||!!e?.isPlayer||!!e?.controlled;if(this.hud.kill(i,n,t.name,t.team,s,o),t.isPlayer)this.playerCtrl.die(e),this.hud.notify("KILLED IN ACTION — REDEPLOYING",3),this.audio.alarm();else if((e?.isPlayer||e?.controlled)&&!t.isPlayer){this.playerCtrl.kills++;const r=this.playerCtrl.s;r&&!r.inVehicle&&(r.reserve=Math.min(300,r.reserve+20))}}onVehicleDestroyed(t){t.team===this.playerCtrl?.team&&this.hud.notify(t.name+" DESTROYED",2)}playerVehicleCrash(t){if(this.resultsShown)return;this.settings.replayCamera&&(this.replay={t:0,pos:t.pos.clone(),yaw:t.yaw});const e=this.playerCtrl.s;e&&(e.inVehicle=null),e&&!e.dead?e.die(t):(this.playerCtrl.dead=!0,this.playerCtrl.deaths++,this.playerCtrl.respawnT=5,this.spectating=!0,this.exitPointerLock()),this.hud.notify("AIRFRAME LOST — CRASH REPLAY",3),this.hud.toast(t.name,t.team==="blue"?"red":"blue")}onVehicleDisabled(t){t.team===this.playerCtrl?.team&&this.hud?.notify(t.name+" — AIRFRAME CRITICAL",2)}bailOutCrew(t){if(!t||t.destroyed)return;const e=t.removePassengers();if(e.length){for(const i of e)!i||i.dead||(i.inVehicle=null,i.hidden=!1,i.group.visible=!0,i.pos.copy(t.pos),i.pos.x+=V(-2.5,2.5),i.pos.z+=V(-2.5,2.5),i.pos.y=Math.max(t.pos.y+1.5,this.world.groundAt(i.pos.x,i.pos.z)+1.5),i.group.position.copy(i.pos),i.swimming=!1,i.bailing=!0,i.bailVel=-2,i.bailChute=t.pos.y-this.world.groundAt(i.pos.x,i.pos.z)>22,i.aiState=null,i.knocked=!1);this.hud?.notify(t.name+" — CREW BAILED OUT",2.2)}}updateBailout(t){for(const e of this.soldiers){if(!e.bailing||e.dead)continue;const i=this.world.groundAt(e.pos.x,e.pos.z);e.bailChute?e.bailVel=ht(e.bailVel,-4.2,t*2):e.bailVel-=16*t,e.pos.y+=e.bailVel*t,e.pos.x+=Math.sin(this.time*1.7+e.phase)*1.6*t,e.pos.z+=Math.cos(this.time*1.3+e.phase)*1.6*t,e.group.position.copy(e.pos),e.group.rotation.y=e.yaw,e.bailChute&&Math.random()<t*14&&this.fx.smoke(e.pos.clone().add(new A(0,2.2,0)),.35,.5,14212576),e.pos.y<=i+.05&&(e.pos.y=i,e.bailing=!1,e.health=Math.max(e.health,55),e.aiState=null)}}onMatchEnd(t){this.resultsShown||(this.resultsShown=!0,this.paused=!0,this.exitPointerLock(),this.ui?.showResults(t),this.hud?.radio(`<b class="${t==="draw"?"neutral":t}">OPERATION COMPLETE</b> — ${qs(this.matchTime)}`))}quitToMenu(){this.inMatch=!1,this.paused=!0,this.resultsShown=!1,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.clearBattlefield(),this.match=null,this.matchTime=0,this.hud?.el&&Ke("hud").classList.add("hidden"),Ke("touch-controls").classList.add("hidden"),Ke("spawnPanelBtn").classList.add("hidden"),Ke("spawnPanel").classList.add("hidden"),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),this.exitPointerLock();for(const t of this.capturePoints){const e=this.captureState[t.id];e.owner=t.start,e.progress=t.start==="neutral"?0:100,e.captureTeam=null,e.contested=!1,this.matchMgr?.paintFlag(t.id,t.start)}this.blueFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="blue").length,this.redFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="red").length,this.ui?.showMenu(),this.camera.position.set(930,265,1080),this.camera.lookAt(0,24,0),this.camera.fov=58,this.camera.updateProjectionMatrix()}restartMatch(){this.lastConfig?this.deploy(this.lastConfig):this.startQuick("instant")}spawnSandboxVehicle(t){if(!this.inMatch||!this.playerCtrl?.s)return;const e=this.playerCtrl.s,i=e.team;this.camera.getWorldDirection(new A);const n=this.camera.getWorldDirection(new A);let s=e.pos.x+n.x*16,o=e.pos.z+n.z*16;if(t==="boat"){let l=null;for(let c=20;c<220&&!l;c+=10)for(let h=0;h<14;h++){const u=h/14*6.283,d=e.pos.x+Math.cos(u)*c,f=e.pos.z+Math.sin(u)*c;if(fe(d,f)<-2.2){l={x:d,z:f};break}}l&&(s=l.x,o=l.z)}this.world.groundAt(s,o)<.2&&t!=="boat"&&(s=e.pos.x-n.x*8,o=e.pos.z-n.z*8);const r=new Ha(this,t,i,{x:s,z:o,yaw:this.playerCtrl.lookYaw,ai:!1});r.addMarker(this.markerTex),this.vehicles.push(r),this.hud.notify(r.name+" DEPLOYED"),this.audio.click()}spawnSandboxSquad(t){if(!this.inMatch||!this.playerCtrl?.s)return;const e=this.playerCtrl.s.pos;for(let i=0;i<7;i++){const n=i/7*6.283,s=e.x+Math.cos(n)*(10+Math.random()*6),o=e.z+Math.sin(n)*(10+Math.random()*6);this.world.groundAt(s,o)<.4||this.spawnBot(t,s,o)}this.hud.notify((t==="blue"?"BLUE":"RED")+" SQUAD DEPLOYED")}sandboxResupply(){const t=this.playerCtrl;t?.s&&(t.s.health=100,t.s.ammo=t.magSize,t.s.reserve=t.weapon.reserve,t.nades=3,this.hud.notify("RESUPPLIED — AMMO AND HEALTH RESTORED"),this.audio.reload())}updateInteract(){const t=this.playerCtrl;if(!t||!t.s||t.s.dead||t.s.inVehicle){this.interactVehicle=null;return}const e=t.s;let i=null,n=8;for(const s of this.vehicles){if(s.destroyed||s.controlled)continue;const o=Math.hypot(s.pos.x-e.pos.x,s.pos.z-e.pos.z);o<n&&(n=o,i=s)}this.interactVehicle=i}zoneNearPlayer(){const t=this.playerCtrl;if(!t?.s)return null;const e=t.s.inVehicle?t.s.inVehicle.pos:t.s.pos;for(const i of this.capturePoints)if(Zt(e.x,e.z,i.x,i.z)<i.r+12)return i;return null}currentObjective(){const t=this.playerCtrl;if(!t?.s)return{title:"Deploy to the battlefield",sub:"Select an insertion point"};const e=t.s.inVehicle?t.s.inVehicle.pos:t.s.pos,i=t.team,n=this.capturePoints.filter(l=>this.captureState[l.id].owner!==i);if(!n.length)return{title:"Hold the island",sub:"All capture points secured — defend the flags"};n.sort((l,c)=>Zt(e.x,e.z,l.x,l.z)-Zt(e.x,e.z,c.x,c.z));const s=n[0],o=this.captureState[s.id],r=Math.round(Zt(e.x,e.z,s.x,s.z));return{title:`Capture the ${s.name}`,sub:`${r}m — ${s.id} // ${o.owner==="neutral"?"NEUTRAL":o.owner.toUpperCase()} HELD`}}}const Sh=document.getElementById("game");function h2(a){const t=document.getElementById("fatal"),e=document.getElementById("fatal-msg");t&&t.classList.remove("hidden"),e&&(e.textContent="The simulation failed to start. "+(a?.message||a||"Unknown error")),console.error("[RAVENFIELD] boot failure",a)}async function u2(){if(!Sh)throw new Error("Game canvas not found.");const a=new c2(Sh);window.game=a,await a.init()}u2().catch(h2);
