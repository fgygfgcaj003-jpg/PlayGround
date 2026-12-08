(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const Ko="187",Iu=0,Dl=1,Du=2,Is=1,to=2,Cs=3,Tn=0,li=1,ei=2,es=0,is=1,an=2,Nl=3,Ul=4,Nu=5,Qn=100,Uu=101,Ou=102,Fu=103,zu=104,ku=200,Bu=201,Vu=202,Gu=203,gh=204,xh=205,Hu=206,Wu=207,Xu=208,qu=209,Yu=210,$u=211,Ku=212,Zu=213,Ju=214,eo=0,io=1,no=2,zs=3,so=4,ro=5,ao=6,oo=7,vh=0,Qu=1,ju=2,Xi=0,_h=1,yh=2,Mh=3,Zo=4,Sh=5,bh=6,wh=7,Th=300,ss=301,ks=302,ga=303,xa=304,rs=1e3,Pi=1001,lo=1002,Ze=1003,td=1004,tr=1005,ii=1006,va=1007,on=1008,di=1009,Eh=1010,Ah=1011,Bs=1012,Jo=1013,Ni=1014,Ti=1015,Ui=1016,Qo=1017,jo=1018,as=1020,Rh=35902,Ch=35899,Ph=1021,Lh=1022,Li=1023,hn=1026,ln=1027,tl=1028,el=1029,En=1030,il=1031,nl=1033,zr=33776,kr=33777,Br=33778,Vr=33779,co=35840,ho=35841,uo=35842,fo=35843,po=36196,mo=37492,go=37496,xo=37488,vo=37489,Wr=37490,_o=37491,yo=37808,Mo=37809,So=37810,bo=37811,wo=37812,To=37813,Eo=37814,Ao=37815,Ro=37816,Co=37817,Po=37818,Lo=37819,Io=37820,Do=37821,No=36492,Uo=36494,Oo=36495,Fo=36283,zo=36284,Xr=36285,ko=36286,ed=3200,Bo=0,id=1,rn="",qe="srgb",qr="srgb-linear",Yr="linear",_e="srgb",_a=7680,nd=519,sd=512,rd=513,ad=514,Ih=515,od=516,ld=517,Dh=518,Nh=519,Uh=35044,jn=35048,Ol="300 es",Ei=2e3,Vs=2001;function cd(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function $r(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function hd(){const r=$r("canvas");return r.style.display="block",r}const Fl={};function Kr(...r){const t="THREE."+r.shift();console.log(t,...r)}function Oh(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Wt(...r){r=Oh(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function pe(...r){r=Oh(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Gr(...r){const t=r.join(" ");t in Fl||(Fl[t]=!0,Wt(...r))}function ud(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const dd={[eo]:eo,[no]:ao,[so]:so,[zs]:ro,[io]:io,[ao]:no,[oo]:oo,[ro]:zs};class Rn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zl=1234567;const Ds=Math.PI/180,Gs=180/Math.PI;function $i(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[r&255]+je[r>>8&255]+je[r>>16&255]+je[r>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function se(r,t,e){return Math.max(t,Math.min(e,r))}function sl(r,t){return(r%t+t)%t}function fd(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function pd(r,t,e){return r!==t?(e-r)/(t-r):0}function Ns(r,t,e){return(1-e)*r+e*t}function md(r,t,e,i){return Ns(r,t,1-Math.exp(-e*i))}function gd(r,t=1){return t-Math.abs(sl(r,t*2)-t)}function xd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function vd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function _d(r,t){return r+Math.floor(Math.random()*(t-r+1))}function yd(r,t){return r+Math.random()*(t-r)}function Md(r){return r*(.5-Math.random())}function Sd(r){r!==void 0&&(zl=r);let t=zl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bd(r){return r*Ds}function wd(r){return r*Gs}function Td(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Ed(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Fh(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ad(r,t,e,i,n){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+i)/2),h=a((t+i)/2),u=s((t-i)/2),f=a((t-i)/2),d=s((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":r.set(o*h,l*u,l*f,o*c);break;case"YZY":r.set(l*f,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*f,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*d,o*h,o*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function aa(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rl(r,t){if(t.constructor===Float32Array)return r;const e=aa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function al(r,t){if(t.constructor===Float32Array)return r;const e=aa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}const kl={DEG2RAD:Ds,RAD2DEG:Gs,generateUUID:$i,clamp:se,euclideanModulo:sl,mapLinear:fd,inverseLerp:pd,lerp:Ns,damp:md,pingpong:gd,smoothstep:xd,smootherstep:vd,randInt:_d,randFloat:yd,randFloatSpread:Md,seededRandom:Sd,degToRad:bd,radToDeg:wd,isPowerOfTwo:Td,ceilPowerOfTwo:Ed,floorPowerOfTwo:Fh,setQuaternionFromProperEuler:Ad,normalize:al,denormalize:rl},vl=class vl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vl.prototype.isVector2=!0;let lt=vl;class vi{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=s[a+0],d=s[a+1],p=s[a+2],x=s[a+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),f=l(i/2),d=l(n/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-n)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(s-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _l=class _l{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ya.copy(this).projectOnVector(t),this.sub(ya)}reflect(t){return this.sub(ya.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_l.prototype.isVector3=!0;let C=_l;const ya=new C,Bl=new vi,yl=class yl{constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=n[0],m=n[3],g=n[6],y=n[1],M=n[4],_=n[7],E=n[2],T=n[5],v=n[8];return s[0]=a*x+o*y+l*E,s[3]=a*m+o*M+l*T,s[6]=a*g+o*_+l*v,s[1]=c*x+h*y+u*E,s[4]=c*m+h*M+u*T,s[7]=c*g+h*_+u*v,s[2]=f*x+d*y+p*E,s[5]=f*m+d*M+p*T,s[8]=f*g+d*_+p*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=f*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yl.prototype.isMatrix3=!0;let $t=yl;const Ma=new $t,Vl=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){const r={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_e&&(n.r=qi(n.r),n.g=qi(n.g),n.b=qi(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(n.r=ns(n.r),n.g=ns(n.g),n.b=ns(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===rn?Yr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[qr]:{primaries:t,whitePoint:i,transfer:Yr,toXYZ:Vl,fromXYZ:Gl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:Vl,fromXYZ:Gl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),r}const ue=Rd();function qi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ns(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let In;class Cd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{In===void 0&&(In=$r("canvas")),In.width=t.width,In.height=t.height;const n=In.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=In}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$r("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=qi(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qi(e[i]/255)*255):e[i]=qi(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pd=0;class ol{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Sa(n[a].image)):s.push(Sa(n[a]))}else s=Sa(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function Sa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Cd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}let Ld=0;const ba=new C;class ni extends Rn{constructor(t=ni.DEFAULT_IMAGE,e=ni.DEFAULT_MAPPING,i=Pi,n=Pi,s=ii,a=on,o=Li,l=di,c=ni.DEFAULT_ANISOTROPY,h=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=$i(),this.name="",this.source=new ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rs:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rs:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Th;ni.DEFAULT_ANISOTROPY=1;const Ml=class Ml{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(d+1)/2,E=(g+1)/2,T=(h+f)/4,v=(u+x)/4,S=(p+m)/4;return M>_&&M>E?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=T/i,s=v/i):_>E?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=T/n,s=S/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=v/s,n=S/s),this.set(i,n,s,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ml.prototype.isVector4=!0;let Ae=Ml;class Id extends Rn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];const n=i.count;for(let s=0;s<n;s++)this.textures[s]=new ni({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new ol(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends Id{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class zh extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dd extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const ra=class ra{constructor(t,e,i,n,s,a,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,u,f,d,p,x,m)}set(t,e,i,n,s,a,o,l,c,h,u,f,d,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ra().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/Dn.setFromMatrixColumn(t,0).length(),s=1/Dn.setFromMatrixColumn(t,1).length(),a=1/Dn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nd,t,Ud)}lookAt(t,e,i){const n=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ji.crossVectors(i,hi),Ji.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ji.crossVectors(i,hi)),Ji.normalize(),er.crossVectors(hi,Ji),n[0]=Ji.x,n[4]=er.x,n[8]=hi.x,n[1]=Ji.y,n[5]=er.y,n[9]=hi.y,n[2]=Ji.z,n[6]=er.z,n[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],M=i[7],_=i[11],E=i[15],T=n[0],v=n[4],S=n[8],P=n[12],R=n[1],L=n[5],F=n[9],D=n[13],I=n[2],z=n[6],X=n[10],k=n[14],st=n[3],W=n[7],j=n[11],nt=n[15];return s[0]=a*T+o*R+l*I+c*st,s[4]=a*v+o*L+l*z+c*W,s[8]=a*S+o*F+l*X+c*j,s[12]=a*P+o*D+l*k+c*nt,s[1]=h*T+u*R+f*I+d*st,s[5]=h*v+u*L+f*z+d*W,s[9]=h*S+u*F+f*X+d*j,s[13]=h*P+u*D+f*k+d*nt,s[2]=p*T+x*R+m*I+g*st,s[6]=p*v+x*L+m*z+g*W,s[10]=p*S+x*F+m*X+g*j,s[14]=p*P+x*D+m*k+g*nt,s[3]=y*T+M*R+_*I+E*st,s[7]=y*v+M*L+_*z+E*W,s[11]=y*S+M*F+_*X+E*j,s[15]=y*P+M*D+_*k+E*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*d-c*f,M=o*d-c*u,_=o*f-l*u,E=a*d-c*h,T=a*f-l*h,v=a*u-o*h;return e*(x*y-m*M+g*_)-i*(p*y-m*E+g*T)+n*(p*M-x*E+g*v)-s*(p*_-x*T+m*v)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*o-i*a,M=e*l-n*a,_=e*c-s*a,E=i*l-n*o,T=i*c-s*o,v=n*c-s*l,S=h*x-u*p,P=h*m-f*p,R=h*g-d*p,L=u*m-f*x,F=u*g-d*x,D=f*g-d*m,I=y*D-M*F+_*L+E*R-T*P+v*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/I;return t[0]=(o*D-l*F+c*L)*z,t[1]=(n*F-i*D-s*L)*z,t[2]=(x*v-m*T+g*E)*z,t[3]=(f*T-u*v-d*E)*z,t[4]=(l*R-a*D-c*P)*z,t[5]=(e*D-n*R+s*P)*z,t[6]=(m*_-p*v-g*M)*z,t[7]=(h*v-f*_+d*M)*z,t[8]=(a*F-o*R+c*S)*z,t[9]=(i*R-e*F-s*S)*z,t[10]=(p*T-x*_+g*y)*z,t[11]=(u*_-h*T-d*y)*z,t[12]=(o*P-a*L-l*S)*z,t[13]=(e*L-i*P+n*S)*z,t[14]=(x*M-p*E-m*y)*z,t[15]=(h*E-u*M+f*y)*z,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,p=s*u,x=a*h,m=a*u,g=o*u,y=l*c,M=l*h,_=l*u,E=i.x,T=i.y,v=i.z;return n[0]=(1-(x+g))*E,n[1]=(d+_)*E,n[2]=(p-M)*E,n[3]=0,n[4]=(d-_)*T,n[5]=(1-(f+g))*T,n[6]=(m+y)*T,n[7]=0,n[8]=(p+M)*v,n[9]=(m-y)*v,n[10]=(1-(f+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=Dn.set(n[0],n[1],n[2]).length();const o=Dn.set(n[4],n[5],n[6]).length(),l=Dn.set(n[8],n[9],n[10]).length();s<0&&(a=-a),yi.copy(this);const c=1/a,h=1/o,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,e.setFromRotationMatrix(yi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=Ei,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n);let p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===Ei)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Vs)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Ei,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n);let p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===Ei)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Vs)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ra.prototype.isMatrix4=!0;let de=ra;const Dn=new C,yi=new de,Nd=new C(0,0,0),Ud=new C(1,1,1),Ji=new C,er=new C,hi=new C,Hl=new de,Wl=new vi;class oi{constructor(t=0,e=0,i=0,n=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class kh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Od=0;const Xl=new C,Nn=new vi,ki=new de,ir=new C,ds=new C,Fd=new C,zd=new vi,ql=new C(1,0,0),Yl=new C(0,1,0),$l=new C(0,0,1),Kl={type:"added"},kd={type:"removed"},Un={type:"childadded",child:null},wa={type:"childremoved",child:null};class ke extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new C,e=new oi,i=new vi,n=new C(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new $t}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.premultiply(Nn),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis($l,t)}translateOnAxis(t,e){return Xl.copy(t).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis($l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ir.copy(t):ir.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ds,ir,this.up):ki.lookAt(ir,ds,this.up),this.quaternion.setFromRotationMatrix(ki),n&&(ki.extractRotation(n.matrixWorld),Nn.setFromRotationMatrix(ki),this.quaternion.premultiply(Nn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),Un.child=t,this.dispatchEvent(Un),Un.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kd),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),Un.child=t,this.dispatchEvent(Un),Un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,Fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ke.DEFAULT_UP=new C(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xt extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bd={type:"move"};class Ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bd)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},nr={h:0,s:0,l:0};function Ea(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Lt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ue.workingColorSpace){if(t=sl(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Ea(a,s,t+1/3),this.g=Ea(a,s,t),this.b=Ea(a,s,t-1/3)}return ue.colorSpaceToWorking(this,n),this}setStyle(t,e=qe){function i(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const i=Bh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ue.workingToColorSpace(ti.copy(this),t),Math.round(se(ti.r*255,0,255))*65536+Math.round(se(ti.g*255,0,255))*256+Math.round(se(ti.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(ti.copy(this),e);const i=ti.r,n=ti.g,s=ti.b,a=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=qe){ue.workingToColorSpace(ti.copy(this),t);const e=ti.r,i=ti.g,n=ti.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(nr);const i=Ns(Qi.h,nr.h,e),n=Ns(Qi.s,nr.s,e),s=Ns(Qi.l,nr.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ti=new Lt;Lt.NAMES=Bh;class ll{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new ll(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vd extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Mi=new C,Bi=new C,Aa=new C,Vi=new C,On=new C,Fn=new C,Zl=new C,Ra=new C,Ca=new C,Pa=new C,La=new Ae,Ia=new Ae,Da=new Ae;class xi{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Mi.subVectors(t,e),n.cross(Mi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Mi.subVectors(n,e),Bi.subVectors(i,e),Aa.subVectors(t,e);const a=Mi.dot(Mi),o=Mi.dot(Bi),l=Mi.dot(Aa),c=Bi.dot(Bi),h=Bi.dot(Aa),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return La.setScalar(0),Ia.setScalar(0),Da.setScalar(0),La.fromBufferAttribute(t,e),Ia.fromBufferAttribute(t,i),Da.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(La,s.x),a.addScaledVector(Ia,s.y),a.addScaledVector(Da,s.z),a}static isFrontFacing(t,e,i,n){return Mi.subVectors(i,e),Bi.subVectors(t,e),Mi.cross(Bi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),Mi.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return xi.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return xi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let a,o;On.subVectors(n,i),Fn.subVectors(s,i),Ra.subVectors(t,i);const l=On.dot(Ra),c=Fn.dot(Ra);if(l<=0&&c<=0)return e.copy(i);Ca.subVectors(t,n);const h=On.dot(Ca),u=Fn.dot(Ca);if(h>=0&&u<=h)return e.copy(n);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(On,a);Pa.subVectors(t,s);const d=On.dot(Pa),p=Fn.dot(Pa);if(p>=0&&d<=p)return e.copy(s);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Fn,o);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Zl.subVectors(s,n),o=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(Zl,o);const g=1/(m+x+f);return a=x*g,o=f*g,e.copy(i).addScaledVector(On,a).addScaledVector(Fn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Cn{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Si):Si.fromBufferAttribute(s,a),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sr.copy(i.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}const n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),rr.subVectors(this.max,fs),zn.subVectors(t.a,fs),kn.subVectors(t.b,fs),Bn.subVectors(t.c,fs),ji.subVectors(kn,zn),tn.subVectors(Bn,kn),mn.subVectors(zn,Bn);let e=[0,-ji.z,ji.y,0,-tn.z,tn.y,0,-mn.z,mn.y,ji.z,0,-ji.x,tn.z,0,-tn.x,mn.z,0,-mn.x,-ji.y,ji.x,0,-tn.y,tn.x,0,-mn.y,mn.x,0];return!Na(e,zn,kn,Bn,rr)||(e=[1,0,0,0,1,0,0,0,1],!Na(e,zn,kn,Bn,rr))?!1:(ar.crossVectors(ji,tn),e=[ar.x,ar.y,ar.z],Na(e,zn,kn,Bn,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Gi=[new C,new C,new C,new C,new C,new C,new C,new C],Si=new C,sr=new Cn,zn=new C,kn=new C,Bn=new C,ji=new C,tn=new C,mn=new C,fs=new C,rr=new C,ar=new C,gn=new C;function Na(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){gn.fromArray(r,s);const o=n.x*Math.abs(gn.x)+n.y*Math.abs(gn.y)+n.z*Math.abs(gn.z),l=t.dot(gn),c=e.dot(gn),h=i.dot(gn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ne=new C,or=new lt;let Gd=0;class Fe extends Rn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Uh,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?aa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):al(t,this.array)}}class Vh extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Gh extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class xe extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Hd=new Cn,ps=new C,Ua=new C;class Pn{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Hd.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ps,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(Ua)),this.expandByPoint(ps.copy(t.center).sub(Ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Wd=0;const pi=new de,Oa=new ke,Vn=new C,ui=new Cn,ms=new Cn,Xe=new C;class Pe extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cd(t)?Gh:Vh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $t().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,i){return pi.makeTranslation(t,e,i),this.applyMatrix4(pi),this}scale(t,e,i){return pi.makeScale(t,e,i),this.applyMatrix4(pi),this}lookAt(t){return Oa.lookAt(t),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vn).negate(),this.translate(Vn.x,Vn.y,Vn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(ui.min,ms.min),ui.expandByPoint(Xe),Xe.addVectors(ui.max,ms.max),ui.expandByPoint(Xe)):(ui.expandByPoint(ms.min),ui.expandByPoint(ms.max))}ui.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Xe.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Xe));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xe.fromBufferAttribute(o,c),l&&(Vn.fromBufferAttribute(t,c),Xe.add(Vn)),n=Math.max(n,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Fe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new C,l[P]=new C;const h=new C,u=new C,f=new C,d=new lt,p=new lt,x=new lt,m=new C,g=new C;function y(P,R,L){c[P]=c[R]=c[L]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,L),d.fromBufferAttribute(s,P),p.fromBufferAttribute(s,R),x.fromBufferAttribute(s,L),u.sub(h),f.sub(h),p.sub(d),x.sub(d);const F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),o[P].add(m),o[R].add(m),o[L].add(m),l[P].add(g),l[R].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,R=M.length;P<R;++P){const L=M[P],F=L.start,D=L.count;for(let I=F,z=F+D;I<z;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const _=new C,E=new C,T=new C,v=new C;function S(P){T.fromBufferAttribute(n,P),v.copy(T);const R=o[P];_.copy(R),_.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(v,R);const F=E.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,F)}for(let P=0,R=i.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const n=new C,s=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Fe(f,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Jl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Jl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Jl(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=$i()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const ri=new C;class Zr{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?aa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Zr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):al(t,this.data.array)}}const Fa=new C,qd=new C,Yd=new $t;class sn{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Fa.subVectors(i,e).cross(qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(Fa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Yd.getNormalMatrix(t),n=this.coplanarPoint(Fa).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let $d=0;class un extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=is,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=xh,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new sn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new lt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Hs extends un{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Gn;const gs=new C,Hn=new C,Wn=new C,Xn=new lt,xs=new lt,Hh=new de,lr=new C,vs=new C,cr=new C,Ql=new lt,za=new lt,jl=new lt;class Jr extends ke{constructor(t=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",Gn===void 0){Gn=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Xd(e,5);Gn.setIndex([0,1,2,0,2,3]),Gn.setAttribute("position",new Zr(i,3,0,!1)),Gn.setAttribute("uv",new Zr(i,2,3,!1))}this.geometry=Gn,this.material=t,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&pe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hn.setFromMatrixScale(this.matrixWorld),Hh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hn.multiplyScalar(-Wn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const a=this.center;hr(lr.set(-.5,-.5,0),Wn,a,Hn,n,s),hr(vs.set(.5,-.5,0),Wn,a,Hn,n,s),hr(cr.set(.5,.5,0),Wn,a,Hn,n,s),Ql.set(0,0),za.set(1,0),jl.set(1,1);let o=t.ray.intersectTriangle(lr,vs,cr,!1,gs);if(o===null&&(hr(vs.set(-.5,.5,0),Wn,a,Hn,n,s),za.set(0,1),o=t.ray.intersectTriangle(lr,cr,vs,!1,gs),o===null))return;const l=t.ray.origin.distanceTo(gs);l<t.near||l>t.far||e.push({distance:l,point:gs.clone(),uv:xi.getInterpolation(gs,lr,vs,cr,Ql,za,jl,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function hr(r,t,e,i,n,s){Xn.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(xs.x=s*Xn.x-n*Xn.y,xs.y=n*Xn.x+s*Xn.y):xs.copy(Xn),r.copy(t),r.x+=xs.x,r.y+=xs.y,r.applyMatrix4(Hh)}const Hi=new C,ka=new C,ur=new C,dr=new C;class cl{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ka.copy(t).add(e).multiplyScalar(.5),ur.copy(e).sub(t).normalize(),dr.copy(this.origin).sub(ka);const s=t.distanceTo(e)*.5,a=-this.direction.dot(ur),o=dr.dot(this.direction),l=-dr.dot(ur),c=dr.lengthSq(),h=Math.abs(1-a*a);let u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=s*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ka).addScaledVector(ur,f),d}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);const i=Hi.dot(this.direction),n=Hi.dot(Hi)-i*i,s=t.radius*t.radius;if(n>s)return null;const a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,n,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,M=i.z-a.z,_=Math.abs(l),E=Math.abs(c),T=Math.abs(h);let v,S,P,R,L,F,D,I,z,X,k,st;if(_>=E&&_>=T?(P=l,F=u,z=p,st=g,l>=0?(v=c,S=h,R=f,L=d,D=x,I=m,X=y,k=M):(v=h,S=c,R=d,L=f,D=m,I=x,X=M,k=y)):E>=T?(P=c,F=f,z=x,st=y,c>=0?(v=h,S=l,R=d,L=u,D=m,I=p,X=M,k=g):(v=l,S=h,R=u,L=d,D=p,I=m,X=g,k=M)):(P=h,F=d,z=m,st=M,h>=0?(v=l,S=c,R=u,L=f,D=p,I=x,X=g,k=y):(v=c,S=l,R=f,L=u,D=x,I=p,X=y,k=g)),P===0)return null;const W=v/P,j=S/P,nt=1/P,Rt=R-W*F,Gt=L-j*F,Y=D-W*z,Mt=I-j*z,Ct=X-W*st,zt=k-j*st,bt=Ct*Mt-zt*Y,kt=Rt*zt-Gt*Ct,we=Y*Gt-Mt*Rt;if(n){if(bt<0||kt<0||we<0)return null}else if((bt<0||kt<0||we<0)&&(bt>0||kt>0||we>0))return null;const Ht=bt+kt+we;if(Ht===0)return null;const ie=nt*(bt*F+kt*z+we*st);return(Ht>0?ie<0:ie>0)?null:this.at(ie/Ht,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Be extends un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tc=new de,xn=new cl,fr=new Pn,ec=new C,pr=new C,mr=new C,gr=new C,Ba=new C,xr=new C,ic=new C,vr=new C;class Kt extends ke{constructor(t=new Pe,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(s&&o){xr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Ba.fromBufferAttribute(u,t),a?xr.addScaledVector(Ba,h):xr.addScaledVector(Ba.sub(e),h))}e.add(xr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fr.copy(i.boundingSphere),fr.applyMatrix4(s),xn.copy(t.ray).recast(t.near),!(fr.containsPoint(xn.origin)===!1&&(xn.intersectSphere(fr,ec)===null||xn.origin.distanceToSquared(ec)>(t.far-t.near)**2))&&(tc.copy(s).invert(),xn.copy(t.ray).applyMatrix4(tc),!(i.boundingBox!==null&&xn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,E=M;_<E;_+=3){const T=o.getX(_),v=o.getX(_+1),S=o.getX(_+2);n=_r(this,g,t,i,c,h,u,T,v,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);n=_r(this,a,t,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,E=M;_<E;_+=3){const T=_,v=_+1,S=_+2;n=_r(this,g,t,i,c,h,u,T,v,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const y=m,M=m+1,_=m+2;n=_r(this,a,t,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function Kd(r,t,e,i,n,s,a,o){let l;if(t.side===li?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Tn,o),l===null)return null;vr.copy(o),vr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(vr);return c<e.near||c>e.far?null:{distance:c,point:vr.clone(),object:r}}function _r(r,t,e,i,n,s,a,o,l,c){r.getVertexPosition(o,pr),r.getVertexPosition(l,mr),r.getVertexPosition(c,gr);const h=Kd(r,t,e,i,pr,mr,gr,ic);if(h){const u=new C;xi.getBarycoord(ic,pr,mr,gr,u),n&&(h.uv=xi.getInterpolatedAttribute(n,o,l,c,u,new lt)),s&&(h.uv1=xi.getInterpolatedAttribute(s,o,l,c,u,new lt)),a&&(h.normal=xi.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new C,materialIndex:0};xi.getNormal(pr,mr,gr,f.normal),h.face=f,h.barycoord=u}return h}class Wh extends ni{constructor(t=null,e=1,i=1,n,s,a,o,l,c=Ze,h=Ze,u,f){super(null,a,o,l,c,h,n,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nc extends Fe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const qn=new de,sc=new de,yr=[],rc=new Cn,Zd=new de,_s=new Kt,ys=new Pn;class bn extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Zd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qn),rc.copy(t.boundingBox).applyMatrix4(qn),this.boundingBox.union(rc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qn),ys.copy(t.boundingSphere).applyMatrix4(qn),this.boundingSphere.union(ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(i),t.ray.intersectsSphere(ys)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,qn),sc.multiplyMatrices(i,qn),_s.matrixWorld=sc,_s.raycast(t,yr);for(let a=0,o=yr.length;a<o;a++){const l=yr[a];l.instanceId=s,l.object=this,e.push(l)}yr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wh(new Float32Array(n*this.count),n,this.count,tl,Ti));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vn=new Pn,Jd=new lt(.5,.5),Mr=new C;class Ws{constructor(t=new sn,e=new sn,i=new sn,n=new sn,s=new sn,a=new sn){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){const n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],y=s[12],M=s[13],_=s[14],E=s[15];if(n[0].setComponents(c-a,d-h,g-p,E-y).normalize(),n[1].setComponents(c+a,d+h,g+p,E+y).normalize(),n[2].setComponents(c+o,d+u,g+x,E+M).normalize(),n[3].setComponents(c-o,d-u,g-x,E-M).normalize(),i)n[4].setComponents(l,f,m,_).normalize(),n[5].setComponents(c-l,d-f,g-m,E-_).normalize();else if(n[4].setComponents(c-l,d-f,g-m,E-_).normalize(),e===Ei)n[5].setComponents(c+l,d+f,g+m,E+_).normalize();else if(e===Vs)n[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vn)}intersectsSprite(t){vn.center.set(0,0,0);const e=Jd.distanceTo(t.center);return vn.radius=.7071067811865476+e,vn.applyMatrix4(t.matrixWorld),this.intersectsSphere(vn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Mr.x=n.normal.x>0?t.max.x:t.min.x,Mr.y=n.normal.y>0?t.max.y:t.min.y,Mr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ac=new de;class hl{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const s=e[n];ac.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ws),i[n].setFromProjectionMatrix(ac,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ws),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new hl().copy(this)}}class Xh extends un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qr=new C,jr=new C,oc=new de,Ms=new cl,Sr=new Pn,Va=new C,lc=new C;class Qd extends ke{constructor(t=new Pe,e=new Xh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Qr.fromBufferAttribute(e,n-1),jr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Qr.distanceTo(jr);t.setAttribute("lineDistance",new xe(i,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sr.copy(i.boundingSphere),Sr.applyMatrix4(n),Sr.radius+=s,t.ray.intersectsSphere(Sr)===!1)return;oc.copy(n).invert(),Ms.copy(t.ray).applyMatrix4(oc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){const g=h.getX(x),y=h.getX(x+1),M=br(this,t,Ms,l,g,y,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(p-1),m=h.getX(d),g=br(this,t,Ms,l,x,m,p-1);g&&e.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){const g=br(this,t,Ms,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=br(this,t,Ms,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function br(r,t,e,i,n,s,a){const o=r.geometry.attributes.position;if(Qr.fromBufferAttribute(o,n),jr.fromBufferAttribute(o,s),e.distanceSqToSegment(Qr,jr,Va,lc)>i)return;Va.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Va);if(!(c<t.near||c>t.far))return{distance:c,point:lc.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const cc=new C,hc=new C;class jd extends Qd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)cc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+cc.distanceTo(hc);t.setAttribute("lineDistance",new xe(i,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qh extends un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const uc=new de,Vo=new cl,wr=new Pn,Tr=new C;class Yh extends ke{constructor(t=new Pe,e=new qh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(n),wr.radius+=s,t.ray.intersectsSphere(wr)===!1)return;uc.copy(n).invert(),Vo.copy(t.ray).applyMatrix4(uc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){const m=c.getX(p);Tr.fromBufferAttribute(u,m),dc(Tr,m,l,n,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)Tr.fromBufferAttribute(u,p),dc(Tr,p,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function dc(r,t,e,i,n,s,a){const o=Vo.distanceSqToPoint(r);if(o<e){const l=new C;Vo.closestPointToPoint(r,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class $h extends ni{constructor(t=[],e=ss,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yi extends ni{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class os extends ni{constructor(t,e,i=Ni,n,s,a,o=Ze,l=Ze,c,h=hn,u=1){if(h!==hn&&h!==ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ol(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Kh extends os{constructor(t,e=Ni,i=ss,n,s,a=Ze,o=Ze,l,c=hn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Zh extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Le extends Pe{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function p(x,m,g,y,M,_,E,T,v,S,P){const R=_/v,L=E/S,F=_/2,D=E/2,I=T/2,z=v+1,X=S+1;let k=0,st=0;const W=new C;for(let j=0;j<X;j++){const nt=j*L-D;for(let Rt=0;Rt<z;Rt++){const Gt=Rt*R-F;W[x]=Gt*y,W[m]=nt*M,W[g]=I,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(Rt/v),u.push(1-j/S),k+=1}}for(let j=0;j<S;j++)for(let nt=0;nt<v;nt++){const Rt=f+nt+z*j,Gt=f+nt+z*(j+1),Y=f+(nt+1)+z*(j+1),Mt=f+(nt+1)+z*j;l.push(Rt,Gt,Mt),l.push(Gt,Y,Mt),st+=6}o.addGroup(d,st,P),d+=st,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class oa extends Pe{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],f=[],d=[];let p=0;const x=[],m=i/2;let g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(d,2));function y(){const _=new C,E=new C;let T=0;const v=(e-t)/i;for(let S=0;S<=s;S++){const P=[],R=S/s,L=R*(e-t)+t;for(let F=0;F<=n;F++){const D=F/n,I=D*l+o,z=Math.sin(I),X=Math.cos(I);E.x=L*z,E.y=-R*i+m,E.z=L*X,u.push(E.x,E.y,E.z),_.set(z,v,X).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-R),P.push(p++)}x.push(P)}for(let S=0;S<n;S++)for(let P=0;P<s;P++){const R=x[P][S],L=x[P+1][S],F=x[P+1][S+1],D=x[P][S+1];(t>0||P!==0)&&(h.push(R,L,D),T+=3),(e>0||P!==s-1)&&(h.push(L,F,D),T+=3)}c.addGroup(g,T,0),g+=T}function M(_){const E=p,T=new lt,v=new C;let S=0;const P=_===!0?t:e,R=_===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;const L=p;for(let F=0;F<=n;F++){const I=F/n*l+o,z=Math.cos(I),X=Math.sin(I);v.x=P*X,v.y=m*R,v.z=P*z,u.push(v.x,v.y,v.z),f.push(0,R,0),T.x=z*.5+.5,T.y=X*.5*R+.5,d.push(T.x,T.y),p++}for(let F=0;F<n;F++){const D=E+F,I=L+F;_===!0?h.push(I,I+1,D):h.push(I+1,I,D),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oa(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class la extends oa{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new la(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ca extends Pe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(s.slice(),3)),this.setAttribute("uv",new xe(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new C,_=new C,E=new C;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],_),d(e[T+2],E),l(M,_,E,y)}function l(y,M,_,E){const T=E+1,v=[];for(let S=0;S<=T;S++){v[S]=[];const P=y.clone().lerp(_,S/T),R=M.clone().lerp(_,S/T),L=T-S;for(let F=0;F<=L;F++)F===0&&S===T?v[S][F]=P:v[S][F]=P.clone().lerp(R,F/L)}for(let S=0;S<T;S++)for(let P=0;P<2*(T-S)-1;P++){const R=Math.floor(P/2);P%2===0?(f(v[S][R+1]),f(v[S+1][R]),f(v[S][R])):(f(v[S][R+1]),f(v[S+1][R+1]),f(v[S+1][R]))}}function c(y){const M=new C;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(y),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function h(){const y=new C;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const _=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(_,1-E)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){const M=a[y+0],_=a[y+2],E=a[y+4],T=Math.max(M,_,E),v=Math.min(M,_,E);T>.9&&v<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,M){const _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){const y=new C,M=new C,_=new C,E=new C,T=new lt,v=new lt,S=new lt;for(let P=0,R=0;P<s.length;P+=9,R+=6){y.set(s[P+0],s[P+1],s[P+2]),M.set(s[P+3],s[P+4],s[P+5]),_.set(s[P+6],s[P+7],s[P+8]),T.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),E.copy(y).add(M).add(_).divideScalar(3);const L=m(E);x(T,R+0,y,L),x(v,R+2,M,L),x(S,R+4,_,L)}}function x(y,M,_,E){E<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ca(t.vertices,t.indices,t.radius,t.detail)}}class ul extends ca{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ul(t.radius,t.detail)}}class Fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const s=i.length;let a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);const h=i[n],f=i[n+1]-h,d=(a-h)/f;return(n+d)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const a=this.getPoint(n),o=this.getPoint(s),l=e||(a.isVector2?new lt:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new C,n=[],s=[],a=[],o=new C,l=new de;for(let d=0;d<=t;d++){const p=d/t;n[d]=this.getTangentAt(p,new C)}s[0]=new C,a[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(se(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(n[d],s[d])}if(e===!0){let d=Math.acos(se(s[0].dot(s[t]),-1,1));d/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),a[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class dl extends Fi{constructor(t=0,e=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new lt){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class tf extends dl{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function fl(){let r=0,t=0,e=0,i=0;function n(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,n(a,o,f,d)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+i*o}}}const fc=new C,pc=new C,Ga=new fl,Ha=new fl,Wa=new fl;class Jh extends Fi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){const i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(pc.subVectors(n[0],n[1]).add(n[0]),c=pc);const u=n[o%s],f=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(fc.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=fc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ga.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Ha.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Wa.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ga.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ha.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Wa.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Ga.calc(l),Ha.calc(l),Wa.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function mc(r,t,e,i,n){const s=(i-t)*.5,a=(n-e)*.5,o=r*r,l=r*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*r+e}function ef(r,t){const e=1-r;return e*e*t}function nf(r,t){return 2*(1-r)*r*t}function sf(r,t){return r*r*t}function Us(r,t,e,i){return ef(r,t)+nf(r,e)+sf(r,i)}function rf(r,t){const e=1-r;return e*e*e*t}function af(r,t){const e=1-r;return 3*e*e*r*t}function of(r,t){return 3*(1-r)*r*r*t}function lf(r,t){return r*r*r*t}function Os(r,t,e,i,n){return rf(r,t)+af(r,e)+of(r,i)+lf(r,n)}class Qh extends Fi{constructor(t=new lt,e=new lt,i=new lt,n=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new lt){const i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Os(t,n.x,s.x,a.x,o.x),Os(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cf extends Fi{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){const i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Os(t,n.x,s.x,a.x,o.x),Os(t,n.y,s.y,a.y,o.y),Os(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jh extends Fi{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hf extends Fi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tu extends Fi{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){const i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(Us(t,n.x,s.x,a.x),Us(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uf extends Fi{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){const i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(Us(t,n.x,s.x,a.x),Us(t,n.y,s.y,a.y),Us(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eu extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(mc(o,l.x,c.x,h.x,u.x),mc(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new lt().fromArray(n))}return this}}var Go=Object.freeze({__proto__:null,ArcCurve:tf,CatmullRomCurve3:Jh,CubicBezierCurve:Qh,CubicBezierCurve3:cf,EllipseCurve:dl,LineCurve:jh,LineCurve3:hf,QuadraticBezierCurve:tu,QuadraticBezierCurve3:uf,SplineCurve:eu});class df extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const a=s[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new Go[n.type]().fromJSON(n))}return this.cacheLengths=null,this}}class gc extends df{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new jh(this.currentPoint.clone(),new lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const s=new tu(this.currentPoint.clone(),new lt(t,e),new lt(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,a){const o=new Qh(this.currentPoint.clone(),new lt(t,e),new lt(i,n),new lt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new eu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,s,a),this}absarc(t,e,i,n,s,a){return this.absellipse(t,e,i,i,n,s,a),this}ellipse(t,e,i,n,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,a,o,l),this}absellipse(t,e,i,n,s,a,o,l){const c=new dl(t,e,i,n,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ta extends gc{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new gc().fromJSON(n))}return this}}function ff(r,t,e=2){const i=t&&t.length,n=i?t[0]*e:r.length;let s=iu(r,0,n,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=vf(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let h=o,u=l;for(let f=e;f<n;f+=e){const d=r[f],p=r[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Xs(s,a,e,o,l,c,0),a}function iu(r,t,e,i,n){let s;if(n===Cf(r,t,e,i)>0)for(let a=t;a<e;a+=i)s=xc(a/i|0,r[a],r[a+1],s);else for(let a=e-i;a>=t;a-=i)s=xc(a/i|0,r[a],r[a+1],s);return s&&ls(s,s.next)&&(Ys(s),s=s.next),s}function An(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(ls(e,e.next)||Re(e.prev,e,e.next)===0)){if(Ys(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xs(r,t,e,i,n,s,a){if(!r)return;!a&&s&&bf(r,i,n,s);let o=r;for(;r.prev!==r.next;){const l=r.prev,c=r.next;if(s?mf(r,i,n,s):pf(r)){t.push(l.i,r.i,c.i),Ys(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=gf(An(r),t),Xs(r,t,e,i,n,s,2)):a===2&&xf(r,t,e,i,n,s):Xs(An(r),t,e,i,n,s,1);break}}}function pf(r){const t=r.prev,e=r,i=r.next;if(Re(t,e,i)>=0)return!1;const n=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,s,a),u=Math.min(o,l,c),f=Math.max(n,s,a),d=Math.max(o,l,c);let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ps(n,o,s,l,a,c,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mf(r,t,e,i){const n=r.prev,s=r,a=r.next;if(Re(n,s,a)>=0)return!1;const o=n.x,l=s.x,c=a.x,h=n.y,u=s.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),g=Ho(d,p,t,e,i),y=Ho(x,m,t,e,i);let M=r.prevZ,_=r.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&Ps(o,h,l,u,c,f,M.x,M.y)&&Re(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Ps(o,h,l,u,c,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&Ps(o,h,l,u,c,f,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Ps(o,h,l,u,c,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function gf(r,t){let e=r;do{const i=e.prev,n=e.next.next;!ls(i,n)&&su(i,e,e.next,n)&&qs(i,n)&&qs(n,i)&&(t.push(i.i,e.i,n.i),Ys(e),Ys(e.next),e=r=n),e=e.next}while(e!==r);return An(e)}function xf(r,t,e,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ef(a,o)){let l=ru(a,o);a=An(a,a.next),l=An(l,l.next),Xs(a,t,e,i,n,s,0),Xs(l,t,e,i,n,s,0);return}o=o.next}a=a.next}while(a!==r)}function vf(r,t,e,i){const n=[];for(let s=0,a=t.length;s<a;s++){const o=t[s]*i,l=s<a-1?t[s+1]*i:r.length,c=iu(r,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Tf(c))}n.sort(_f);for(let s=0;s<n.length;s++)e=yf(n[s],e);return e}function _f(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){const i=(r.next.y-r.y)/(r.next.x-r.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function yf(r,t){const e=Mf(r,t);if(!e)return t;const i=ru(e,r);return An(i,i.next),An(e,e.next)}function Mf(r,t){let e=t;const i=r.x,n=r.y;let s=-1/0,a;if(ls(r,e))return e;do{if(ls(r,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){const u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&nu(n<c?i:s,n,l,c,n<c?s:i,n,e.x,e.y)){const u=Math.abs(n-e.y)/(i-e.x);qs(e,r)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Sf(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Sf(r,t){return Re(r.prev,r,t.prev)<0&&Re(t.next,r,r.next)<0}function bf(r,t,e,i){let n=r;do n.z===0&&(n.z=Ho(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,wf(n)}function wf(r){let t,e=1;do{let i=r,n;r=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=a}s.nextZ=null,e*=2}while(t>1);return r}function Ho(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Tf(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function nu(r,t,e,i,n,s,a,o){return(n-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(n-a)*(i-o)}function Ps(r,t,e,i,n,s,a,o){return!(r===a&&t===o)&&nu(r,t,e,i,n,s,a,o)}function Ef(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Af(r,t)&&(qs(r,t)&&qs(t,r)&&Rf(r,t)&&(Re(r.prev,r,t.prev)||Re(r,t.prev,t))||ls(r,t)&&Re(r.prev,r,r.next)>0&&Re(t.prev,t,t.next)>0)}function Re(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function ls(r,t){return r.x===t.x&&r.y===t.y}function su(r,t,e,i){const n=Ar(Re(r,t,e)),s=Ar(Re(r,t,i)),a=Ar(Re(e,i,r)),o=Ar(Re(e,i,t));return!!(n!==s&&a!==o||n===0&&Er(r,e,t)||s===0&&Er(r,i,t)||a===0&&Er(e,r,i)||o===0&&Er(e,t,i))}function Er(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ar(r){return r>0?1:r<0?-1:0}function Af(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&su(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function qs(r,t){return Re(r.prev,r,r.next)<0?Re(r,t,r.next)>=0&&Re(r,r.prev,t)>=0:Re(r,t,r.prev)<0||Re(r,r.next,t)<0}function Rf(r,t){let e=r,i=!1;const n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function ru(r,t){const e=Wo(r.i,r.x,r.y),i=Wo(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function xc(r,t,e,i){const n=Wo(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ys(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Wo(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cf(r,t,e,i){let n=0;for(let s=t,a=e-i;s<e;s+=i)n+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return n}class Pf{static triangulate(t,e,i=2){return ff(t,e,i)}}class ts{static area(t){const e=t.length;let i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return ts.area(t)<0}static triangulateShape(t,e){const i=[],n=[],s=[];vc(t),_c(i,t);let a=t.length;e.forEach(vc);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,_c(i,e[l]);const o=Pf.triangulate(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function vc(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function _c(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class $s extends Pe{constructor(t=new ta([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new xe(n,3)),this.setAttribute("uv",new xe(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Lf;let M,_=!1,E,T,v,S;if(g){M=g.getSpacedPoints(h),_=!0,f=!1;const it=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,it),T=new C,v=new C,S=new C}f||(m=0,d=0,p=0,x=0);const P=o.extractPoints(c);let R=P.shape;const L=P.holes;if(!ts.isClockWise(R)){R=R.reverse();for(let it=0,ft=L.length;it<ft;it++){const ht=L[it];ts.isClockWise(ht)&&(L[it]=ht.reverse())}}function D(it){const ht=10000000000000001e-36;let At=it[0];for(let yt=1;yt<=it.length;yt++){const Jt=yt%it.length,Ut=it[Jt],ae=Ut.x-At.x,oe=Ut.y-At.y,me=ae*ae+oe*oe,O=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(At.x),Math.abs(At.y)),Ie=ht*O*O;if(me<=Ie){it.splice(Jt,1),yt--;continue}At=Ut}}D(R),L.forEach(D);const I=L.length,z=R;for(let it=0;it<I;it++){const ft=L[it];R=R.concat(ft)}function X(it,ft,ht){return ft||pe("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ft,ht)}const k=R.length;function st(it,ft,ht){let At,yt,Jt;const Ut=it.x-ft.x,ae=it.y-ft.y,oe=ht.x-it.x,me=ht.y-it.y,O=Ut*Ut+ae*ae,Ie=Ut*me-ae*oe;if(Math.abs(Ie)>Number.EPSILON){const ne=Math.sqrt(O),ye=Math.sqrt(oe*oe+me*me),xt=ft.x-ae/ne,Ce=ft.y+Ut/ne,Bt=ht.x-me/ye,qt=ht.y+oe/ye,A=((Bt-xt)*me-(qt-Ce)*oe)/(Ut*me-ae*oe);At=xt+Ut*A-it.x,yt=Ce+ae*A-it.y;const b=At*At+yt*yt;if(b<=2)return new lt(At,yt);Jt=Math.sqrt(b/2)}else{let ne=!1;Ut>Number.EPSILON?oe>Number.EPSILON&&(ne=!0):Ut<-Number.EPSILON?oe<-Number.EPSILON&&(ne=!0):Math.sign(ae)===Math.sign(me)&&(ne=!0),ne?(At=-ae,yt=Ut,Jt=Math.sqrt(O)):(At=Ut,yt=ae,Jt=Math.sqrt(O/2))}return new lt(At/Jt,yt/Jt)}const W=[];for(let it=0,ft=z.length,ht=ft-1,At=it+1;it<ft;it++,ht++,At++)ht===ft&&(ht=0),At===ft&&(At=0),W[it]=st(z[it],z[ht],z[At]);const j=[];let nt,Rt=W.concat();for(let it=0,ft=I;it<ft;it++){const ht=L[it];nt=[];for(let At=0,yt=ht.length,Jt=yt-1,Ut=At+1;At<yt;At++,Jt++,Ut++)Jt===yt&&(Jt=0),Ut===yt&&(Ut=0),nt[At]=st(ht[At],ht[Jt],ht[Ut]);j.push(nt),Rt=Rt.concat(nt)}let Gt;if(m===0)Gt=ts.triangulateShape(z,L);else{const it=[],ft=[];for(let ht=0;ht<m;ht++){const At=ht/m,yt=d*Math.cos(At*Math.PI/2),Jt=p*Math.sin(At*Math.PI/2)+x;for(let Ut=0,ae=z.length;Ut<ae;Ut++){const oe=X(z[Ut],W[Ut],Jt);kt(oe.x,oe.y,-yt),At===0&&it.push(oe)}for(let Ut=0,ae=I;Ut<ae;Ut++){const oe=L[Ut];nt=j[Ut];const me=[];for(let O=0,Ie=oe.length;O<Ie;O++){const ne=X(oe[O],nt[O],Jt);kt(ne.x,ne.y,-yt),At===0&&me.push(ne)}At===0&&ft.push(me)}}Gt=ts.triangulateShape(it,ft)}const Y=Gt.length,Mt=p+x;for(let it=0;it<k;it++){const ft=f?X(R[it],Rt[it],Mt):R[it];_?(v.copy(E.normals[0]).multiplyScalar(ft.x),T.copy(E.binormals[0]).multiplyScalar(ft.y),S.copy(M[0]).add(v).add(T),kt(S.x,S.y,S.z)):kt(ft.x,ft.y,0)}for(let it=1;it<=h;it++)for(let ft=0;ft<k;ft++){const ht=f?X(R[ft],Rt[ft],Mt):R[ft];_?(v.copy(E.normals[it]).multiplyScalar(ht.x),T.copy(E.binormals[it]).multiplyScalar(ht.y),S.copy(M[it]).add(v).add(T),kt(S.x,S.y,S.z)):kt(ht.x,ht.y,u/h*it)}for(let it=m-1;it>=0;it--){const ft=it/m,ht=d*Math.cos(ft*Math.PI/2),At=p*Math.sin(ft*Math.PI/2)+x;for(let yt=0,Jt=z.length;yt<Jt;yt++){const Ut=X(z[yt],W[yt],At);kt(Ut.x,Ut.y,u+ht)}for(let yt=0,Jt=L.length;yt<Jt;yt++){const Ut=L[yt];nt=j[yt];for(let ae=0,oe=Ut.length;ae<oe;ae++){const me=X(Ut[ae],nt[ae],At);_?kt(me.x,me.y+M[h-1].y,M[h-1].x+ht):kt(me.x,me.y,u+ht)}}}Ct(),zt();function Ct(){const it=n.length/3;if(f){let ft=0,ht=k*ft;for(let At=0;At<Y;At++){const yt=Gt[At];we(yt[2]+ht,yt[1]+ht,yt[0]+ht)}ft=h+m*2,ht=k*ft;for(let At=0;At<Y;At++){const yt=Gt[At];we(yt[0]+ht,yt[1]+ht,yt[2]+ht)}}else{for(let ft=0;ft<Y;ft++){const ht=Gt[ft];we(ht[2],ht[1],ht[0])}for(let ft=0;ft<Y;ft++){const ht=Gt[ft];we(ht[0]+k*h,ht[1]+k*h,ht[2]+k*h)}}i.addGroup(it,n.length/3-it,0)}function zt(){const it=n.length/3;let ft=0;bt(z,ft),ft+=z.length;for(let ht=0,At=L.length;ht<At;ht++){const yt=L[ht];bt(yt,ft),ft+=yt.length}i.addGroup(it,n.length/3-it,1)}function bt(it,ft){let ht=it.length;for(;--ht>=0;){const At=ht;let yt=ht-1;yt<0&&(yt=it.length-1);for(let Jt=0,Ut=h+m*2;Jt<Ut;Jt++){const ae=k*Jt,oe=k*(Jt+1),me=ft+At+ae,O=ft+yt+ae,Ie=ft+yt+oe,ne=ft+At+oe;Ht(me,O,Ie,ne)}}}function kt(it,ft,ht){l.push(it),l.push(ft),l.push(ht)}function we(it,ft,ht){ie(it),ie(ft),ie(ht);const At=n.length/3,yt=y.generateTopUV(i,n,At-3,At-2,At-1);re(yt[0]),re(yt[1]),re(yt[2])}function Ht(it,ft,ht,At){ie(it),ie(ft),ie(At),ie(ft),ie(ht),ie(At);const yt=n.length/3,Jt=y.generateSideWallUV(i,n,yt-6,yt-3,yt-2,yt-1);re(Jt[0]),re(Jt[1]),re(Jt[3]),re(Jt[1]),re(Jt[2]),re(Jt[3])}function ie(it){n.push(l[it*3+0]),n.push(l[it*3+1]),n.push(l[it*3+2])}function re(it){s.push(it.x),s.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return If(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Go[n.type]().fromJSON(n)),new $s(i,t.options)}}const Lf={generateTopUV:function(r,t,e,i,n){const s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new lt(s,a),new lt(o,l),new lt(c,h)]},generateSideWallUV:function(r,t,e,i,n,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],p=t[n*3+2],x=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new lt(a,1-l),new lt(c,1-u),new lt(f,1-p),new lt(x,1-g)]:[new lt(o,1-l),new lt(h,1-u),new lt(d,1-p),new lt(m,1-g)]}};function If(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){const s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class pl extends ca{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pl(t.radius,t.detail)}}class ci extends Pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const y=g*f-a;for(let M=0;M<c;M++){const _=M*u-s;p.push(_,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){const M=y+c*g,_=y+c*(g+1),E=y+1+c*(g+1),T=y+1+c*g;d.push(M,_,T),d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.width,t.height,t.widthSegments,t.heightSegments)}}class ml extends Pe{constructor(t=.5,e=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/n,d=new C,p=new lt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){const g=s+m/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<n;x++){const m=x*(i+1);for(let g=0;g<i;g++){const y=g+m,M=y,_=y+i+1,E=y+i+2,T=y+1;o.push(M,_,T),o.push(_,E,T)}}this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ml(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ze extends Pe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new C,f=new C,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){const y=[],M=g/i,_=a+M*o,E=t*Math.cos(_),T=Math.sqrt(t*t-E*E);let v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const P=S/e,R=n+P*s;u.x=-T*Math.cos(R),u.y=E,u.z=T*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(P+v,1-M),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){const M=h[g][y+1],_=h[g][y],E=h[g+1][y],T=h[g+1][y+1];(g!==0||a>0)&&d.push(M,_,T),(g!==i-1||l<Math.PI)&&d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gl extends Pe{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],h=[],u=[],f=new C,d=new C,p=new C;for(let x=0;x<=i;x++){const m=a+x/i*o;for(let g=0;g<=n;g++){const y=g/n*s;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){const g=(n+1)*x+m-1,y=(n+1)*(x-1)+m-1,M=(n+1)*(x-1)+m,_=(n+1)*x+m;l.push(g,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function cs(r){const t={};for(const e in r){t[e]={};for(const i in r[e]){const n=r[e][i];if(yc(n))n.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(yc(n[0])){const s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ai(r){const t={};for(let e=0;e<r.length;e++){const i=cs(r[e]);for(const n in i)t[n]=i[n]}return t}function yc(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Df(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function au(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Nf={clone:cs,merge:ai};var Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oi extends un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Lt().setHex(n.value);break;case"v2":this.uniforms[i].value=new lt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ae().fromArray(n.value);break;case"m3":this.uniforms[i].value=new $t().fromArray(n.value);break;case"m4":this.uniforms[i].value=new de().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Ff extends Oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Oe extends un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zf extends un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class kf extends un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ha extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Bf extends ha{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Xa=new de,Mc=new C,Sc=new C;class ou{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mc),Sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Xa,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===Vs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rr=new C,Cr=new vi,Ai=new C;class lu extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rr,Cr,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Rr,Cr,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const en=new C,bc=new lt,wc=new lt;class gi extends lu{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){en.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(en.x,en.y).multiplyScalar(-t/en.z),en.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(en.x,en.y).multiplyScalar(-t/en.z)}getViewSize(t,e){return this.getViewBounds(t,bc,wc),e.subVectors(wc,bc)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ds*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Vf extends ou{constructor(){super(new gi(90,1,.5,500)),this.isPointLightShadow=!0}}class cu extends ha{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Vf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class hu extends lu{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gf extends ou{constructor(){super(new hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hf extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Gf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Wf extends ha{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Yn=-90,$n=1;class Xo extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new gi(Yn,$n,t,e);n.layers=this.layers,this.add(n);const s=new gi(Yn,$n,t,e);s.layers=this.layers,this.add(s);const a=new gi(Yn,$n,t,e);a.layers=this.layers,this.add(a);const o=new gi(Yn,$n,t,e);o.layers=this.layers,this.add(o);const l=new gi(Yn,$n,t,e);l.layers=this.layers,this.add(l);const c=new gi(Yn,$n,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Xf extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Tc(r,t,e,i){const n=qf(i);switch(e){case Ph:return r*t;case tl:return r*t/n.components*n.byteLength;case el:return r*t/n.components*n.byteLength;case En:return r*t*2/n.components*n.byteLength;case il:return r*t*2/n.components*n.byteLength;case Lh:return r*t*3/n.components*n.byteLength;case Li:return r*t*4/n.components*n.byteLength;case nl:return r*t*4/n.components*n.byteLength;case zr:case kr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Br:case Vr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ho:case fo:return Math.max(r,16)*Math.max(t,8)/4;case co:case uo:return Math.max(r,8)*Math.max(t,8)/2;case po:case mo:case xo:case vo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case go:case Wr:case _o:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case yo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case So:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case bo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case wo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case To:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ro:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Co:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Po:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Io:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Do:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case No:case Uo:case Oo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Fo:case zo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Xr:case ko:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qf(r){switch(r){case di:case Eh:return{byteLength:1,components:1};case Bs:case Ah:case Ui:return{byteLength:2,components:1};case Qo:case jo:return{byteLength:2,components:4};case Ni:case Jo:case Ti:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ko}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ko);function uu(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Yf(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}var $f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kf=`#ifdef USE_ALPHAHASH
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
#endif`,Zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tp=`#ifdef USE_AOMAP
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
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ip=`#ifdef USE_BATCHING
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
#endif`,np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,lp=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xp=`#define PI 3.141592653589793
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
} // validated`,vp=`vec3 transformedNormal = objectNormal;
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
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Np=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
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
#endif`,Xp=`uniform sampler2D dfgLUT;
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
}`,qp=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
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
#endif`,lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gm=`#ifdef USE_NORMALMAP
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
#endif`,xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Im=`float getShadowMask() {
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
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform float backgroundBlurriness;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,t0=`#if DEPTH_PACKING == 3200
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
}`,e0=`#define DISTANCE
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
}`,i0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`uniform float scale;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define MATCAP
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
}`,d0=`#define MATCAP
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
}`,f0=`#define NORMAL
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
}`,p0=`#define NORMAL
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
}`,m0=`#define PHONG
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
}`,g0=`#define PHONG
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
}`,x0=`#define STANDARD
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
}`,v0=`#define STANDARD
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
}`,_0=`#define TOON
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
}`,y0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,S0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,w0=`uniform vec3 color;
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
}`,T0=`uniform float rotation;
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
}`,E0=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:$f,alphahash_pars_fragment:Kf,alphamap_fragment:Zf,alphamap_pars_fragment:Jf,alphatest_fragment:Qf,alphatest_pars_fragment:jf,aomap_fragment:tp,aomap_pars_fragment:ep,batching_pars_vertex:ip,batching_vertex:np,begin_vertex:sp,beginnormal_vertex:rp,bsdfs:ap,iridescence_fragment:op,bumpmap_pars_fragment:lp,clipping_planes_fragment:cp,clipping_planes_pars_fragment:hp,clipping_planes_pars_vertex:up,clipping_planes_vertex:dp,color_fragment:fp,color_pars_fragment:pp,color_pars_vertex:mp,color_vertex:gp,common:xp,defaultnormal_vertex:vp,displacementmap_pars_vertex:_p,displacementmap_vertex:yp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Sp,colorspace_fragment:bp,colorspace_pars_fragment:wp,envmap_fragment:Tp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:Ap,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:kp,envmap_vertex:Cp,fog_vertex:Pp,fog_pars_vertex:Lp,fog_fragment:Ip,fog_pars_fragment:Dp,gradientmap_pars_fragment:Np,lightmap_pars_fragment:Up,lights_lambert_fragment:Op,lights_lambert_pars_fragment:Fp,lights_pars_begin:zp,lights_toon_fragment:Bp,lights_toon_pars_fragment:Vp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:qp,lights_fragment_maps:Yp,lights_fragment_end:$p,lightprobes_pars_fragment:Kp,logdepthbuf_fragment:Zp,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:Qp,logdepthbuf_vertex:jp,map_fragment:tm,map_pars_fragment:em,map_particle_fragment:im,map_particle_pars_fragment:nm,metalnessmap_fragment:sm,metalnessmap_pars_fragment:rm,morphinstance_vertex:am,morphcolor_vertex:om,morphnormal_vertex:lm,morphtarget_pars_vertex:cm,morphtarget_vertex:hm,normal_fragment_begin:um,normal_fragment_maps:dm,normal_pars_fragment:fm,normal_pars_vertex:pm,normal_vertex:mm,normalmap_pars_fragment:gm,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:ym,opaque_fragment:Mm,packing:Sm,premultiplied_alpha_fragment:bm,project_vertex:wm,dithering_fragment:Tm,dithering_pars_fragment:Em,roughnessmap_fragment:Am,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:Pm,shadowmap_vertex:Lm,shadowmask_pars_fragment:Im,skinbase_vertex:Dm,skinning_pars_vertex:Nm,skinning_vertex:Um,skinnormal_vertex:Om,specularmap_fragment:Fm,specularmap_pars_fragment:zm,tonemapping_fragment:km,tonemapping_pars_fragment:Bm,transmission_fragment:Vm,transmission_pars_fragment:Gm,uv_pars_fragment:Hm,uv_pars_vertex:Wm,uv_vertex:Xm,worldpos_vertex:qm,background_vert:Ym,background_frag:$m,backgroundCube_vert:Km,backgroundCube_frag:Zm,cube_vert:Jm,cube_frag:Qm,depth_vert:jm,depth_frag:t0,distance_vert:e0,distance_frag:i0,equirect_vert:n0,equirect_frag:s0,linedashed_vert:r0,linedashed_frag:a0,meshbasic_vert:o0,meshbasic_frag:l0,meshlambert_vert:c0,meshlambert_frag:h0,meshmatcap_vert:u0,meshmatcap_frag:d0,meshnormal_vert:f0,meshnormal_frag:p0,meshphong_vert:m0,meshphong_frag:g0,meshphysical_vert:x0,meshphysical_frag:v0,meshtoon_vert:_0,meshtoon_frag:y0,points_vert:M0,points_frag:S0,shadow_vert:b0,shadow_frag:w0,sprite_vert:T0,sprite_frag:E0},Tt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Ci={basic:{uniforms:ai([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:ai([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:ai([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:ai([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:ai([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:ai([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:ai([Tt.points,Tt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:ai([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:ai([Tt.common,Tt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:ai([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:ai([Tt.sprite,Tt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:ai([Tt.common,Tt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:ai([Tt.lights,Tt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ci.physical={uniforms:ai([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const Pr={r:0,b:0,g:0},A0=new de,du=new $t;du.set(-1,0,0,0,1,0,0,0,1);function R0(r,t,e,i,n,s){const a=new Lt(0);let o=n===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){const _=y.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(y){let M=!1;const _=d(y);_===null?m(a,o):_&&_.isColor&&(m(_,1),M=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(y,M){const _=d(M);_&&_.isCubeTexture?(c===void 0&&(c=new Kt(new Le(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:cs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(du),c.material.toneMapped=ue.getTransfer(_.colorSpace)!==_e,(h!==_||u!==_.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Kt(new ci(2,2),new Oi({name:"BackgroundMaterial",uniforms:cs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Pr,au(r)),e.buffers.color.setClear(Pr.r,Pr.g,Pr.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:x,dispose:g}}function C0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null);let s=n,a=!1;function o(L,F,D,I,z){let X=!1;const k=u(L,I,D,F);s!==k&&(s=k,c(s.object)),X=d(L,I,D,z),X&&p(L,I,D,z),z!==null&&t.update(z,r.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(L,F,D,I),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function h(L){return r.deleteVertexArray(L)}function u(L,F,D,I){const z=I.wireframe===!0;let X=i[F.id];X===void 0&&(X={},i[F.id]=X);const k=L.isInstancedMesh===!0?L.id:0;let st=X[k];st===void 0&&(st={},X[k]=st);let W=st[D.id];W===void 0&&(W={},st[D.id]=W);let j=W[z];return j===void 0&&(j=f(l()),W[z]=j),j}function f(L){const F=[],D=[],I=[];for(let z=0;z<e;z++)F[z]=0,D[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:I,object:L,attributes:{},index:null}}function d(L,F,D,I){const z=s.attributes,X=F.attributes;let k=0;const st=D.getAttributes();for(const W in st)if(st[W].location>=0){const nt=z[W];let Rt=X[W];if(Rt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Rt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Rt=L.instanceColor)),nt===void 0||nt.attribute!==Rt||Rt&&nt.data!==Rt.data)return!0;k++}return s.attributesNum!==k||s.index!==I}function p(L,F,D,I){const z={},X=F.attributes;let k=0;const st=D.getAttributes();for(const W in st)if(st[W].location>=0){let nt=X[W];nt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor));const Rt={};Rt.attribute=nt,nt&&nt.data&&(Rt.data=nt.data),z[W]=Rt,k++}s.attributes=z,s.attributesNum=k,s.index=I}function x(){const L=s.newAttributes;for(let F=0,D=L.length;F<D;F++)L[F]=0}function m(L){g(L,0)}function g(L,F){const D=s.newAttributes,I=s.enabledAttributes,z=s.attributeDivisors;D[L]=1,I[L]===0&&(r.enableVertexAttribArray(L),I[L]=1),z[L]!==F&&(r.vertexAttribDivisor(L,F),z[L]=F)}function y(){const L=s.newAttributes,F=s.enabledAttributes;for(let D=0,I=F.length;D<I;D++)F[D]!==L[D]&&(r.disableVertexAttribArray(D),F[D]=0)}function M(L,F,D,I,z,X,k){k===!0?r.vertexAttribIPointer(L,F,D,z,X):r.vertexAttribPointer(L,F,D,I,z,X)}function _(L,F,D,I){x();const z=I.attributes,X=D.getAttributes(),k=F.defaultAttributeValues;for(const st in X){const W=X[st];if(W.location>=0){let j=z[st];if(j===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){const nt=j.normalized,Rt=j.itemSize,Gt=t.get(j);if(Gt===void 0)continue;const Y=Gt.buffer,Mt=Gt.type,Ct=Gt.bytesPerElement,zt=Mt===r.INT||Mt===r.UNSIGNED_INT||j.gpuType===Jo;if(j.isInterleavedBufferAttribute){const bt=j.data,kt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,we=j.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Ht=0;Ht<W.locationSize;Ht++)g(W.location+Ht,bt.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Ht=0;Ht<W.locationSize;Ht++)m(W.location+Ht);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Ht=0;Ht<W.locationSize;Ht++)M(W.location+Ht,Rt/W.locationSize,Mt,nt,kt*Ct,(we+Rt/W.locationSize*Ht)*Ct,zt)}else{if(j.isInstancedBufferAttribute){for(let bt=0;bt<W.locationSize;bt++)g(W.location+bt,j.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let bt=0;bt<W.locationSize;bt++)m(W.location+bt);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let bt=0;bt<W.locationSize;bt++)M(W.location+bt,Rt/W.locationSize,Mt,nt,Rt*Ct,Rt/W.locationSize*bt*Ct,zt)}}else if(k!==void 0){const nt=k[st];if(nt!==void 0)switch(nt.length){case 2:r.vertexAttrib2fv(W.location,nt);break;case 3:r.vertexAttrib3fv(W.location,nt);break;case 4:r.vertexAttrib4fv(W.location,nt);break;default:r.vertexAttrib1fv(W.location,nt)}}}}y()}function E(){P();for(const L in i){const F=i[L];for(const D in F){const I=F[D];for(const z in I){const X=I[z];for(const k in X)h(X[k].object),delete X[k];delete I[z]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;const F=i[L.id];for(const D in F){const I=F[D];for(const z in I){const X=I[z];for(const k in X)h(X[k].object),delete X[k];delete I[z]}}delete i[L.id]}function v(L){for(const F in i){const D=i[F];for(const I in D){const z=D[I];if(z[L.id]===void 0)continue;const X=z[L.id];for(const k in X)h(X[k].object),delete X[k];delete z[L.id]}}}function S(L){for(const F in i){const D=i[F],I=L.isInstancedMesh===!0?L.id:0,z=D[I];if(z!==void 0){for(const X in z){const k=z[X];for(const st in k)h(k[st].object),delete k[st];delete z[X]}delete D[I],Object.keys(D).length===0&&delete i[F]}}}function P(){R(),a=!0,s!==n&&(s=n,c(s.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function P0(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function L0(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==Li&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==di&&v!==Ti&&!S&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:T}}function I0(r){const t=this;let e=null,i=0,n=!1,s=!1;const a=new sn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=r.get(u);if(!n||p===null||p.length===0||s&&!m)s?h(null):c();else{const y=s?0:i,M=y*4;let _=g.clippingState||null;l.value=_,_=h(p,f,M,d);for(let E=0;E!==M;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class xl extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new $h(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Le(5,5,5),s=new Oi({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:es});s.uniforms.tEquirect.value=e;const a=new Kt(n,s),o=e.minFilter;return e.minFilter===on&&(e.minFilter=ii),new Xo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}}const Ec=256,D0=3,N0=20,fu=256,pu=16,U0=3,O0=new C,F0=new Lt;class ea{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xo(1,10,null),this._boxMesh=new Kt(new Le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){const{size:a=256,position:o=O0}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(F0));const m=new Xo(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ec,Fh(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===ks?this._setSize(t.image.length===0?Ec:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Ac(t,!1,!1),i=Math.log2(t)-D0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ac(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ss||t.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z0(),this._integrationMaterial=k0());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/pu);for(let a=0;a<=i;a++){const o=ea.lodToRoughness(a,i);if(a>i-U0)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(fu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=B0());const i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(s,0,i)}}function Ac(r,t,e){return new xl(r,{minFilter:on,generateMipmaps:t,type:Ui,colorSpace:qr,depthBuffer:e})}function Zs(r,t,e){return new Oi({name:r,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:li,blending:es,depthTest:!1,depthWrite:!1})}function z0(){return Zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fu}u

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
	`)}function k0(){return Zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pu}},`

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
	`)}function B0(){return Zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N0}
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
	`)}function Rc(){return Zs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cc(){return Zs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function V0(r){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===ga||d===xa)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new xl(p.height);return x.fromEquirectangularTexture(r,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===ga||d===xa,x=d===ss||d===ks;if(p||x){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new ea(r)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new ea(r)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===ga?f.mapping=ss:d===xa&&(f.mapping=ks),f}function l(f){let d=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function G0(r){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Gr("WebGLRenderer: "+i+" extension not supported."),n}}}function H0(r,t,e,i){const n={},s=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);const x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)t.update(x[m],r.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Gh:Vh,_=new M(Math.ceil(y/3)*6,1),E=_.array;if(x!==null){const v=x.array;g=x.version;for(let S=0,P=0;S<y;S+=3){const R=v[S+0],L=v[S+1],F=v[S+2];E[P++]=R,E[P++]=L,E[P++]=L,E[P++]=F,E[P++]=F,E[P++]=R}}else{g=m.version;for(let v=0,S=0;v<y;v+=3){const P=v+0,R=v+1,L=v+2;E[S++]=P,E[S++]=R,E[S++]=R,E[S++]=L,E[S++]=L,E[S++]=P}}_.version=g;const T=s.get(p);T&&t.remove(T),s.set(p,_)}function f(p){const x=s.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return s.get(p)}function d(){for(const p in n){const x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function W0(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(i,f,s,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(r.drawElementsInstanced(i,f,s,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:pe("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function q0(r,t,e){const i=new WeakMap,n=new Ae;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let R=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var d=R;f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;p===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let E=o.attributes.position.count*_,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const v=new Float32Array(E*T*4*u),S=new zh(v,E,T,u);S.type=Ti,S.needsUpdate=!0;const P=_*4;for(let L=0;L<u;L++){const F=g[L],D=y[L],I=M[L],z=E*T*4*L;for(let X=0;X<F.count;X++){const k=X*P;p===!0&&(n.fromBufferAttribute(F,X),v[z+k+0]=n.x,v[z+k+1]=n.y,v[z+k+2]=n.z,v[z+k+3]=0),x===!0&&(n.fromBufferAttribute(D,X),v[z+k+4]=n.x,v[z+k+5]=n.y,v[z+k+6]=n.z,v[z+k+7]=0),m===!0&&(n.fromBufferAttribute(I,X),v[z+k+8]=n.x,v[z+k+9]=n.y,v[z+k+10]=n.z,v[z+k+11]=I.itemSize===4?n.w:1)}}f={count:u,texture:S,size:new lt(E,T)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Y0(r,t,e,i,n){let s=new WeakMap;function a(c){const h=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const $0={[_h]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[Mh]:"CINEON_TONE_MAPPING",[Zo]:"ACES_FILMIC_TONE_MAPPING",[bh]:"AGX_TONE_MAPPING",[wh]:"NEUTRAL_TONE_MAPPING",[Sh]:"CUSTOM_TONE_MAPPING"};function K0(r,t,e,i,n,s){const a=new Di(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Pe;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));const u=new Ff({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Kt(h,u),d=new hu(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,y=null,M=[],_=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let v=0;v<M.length;v++){const S=M[v];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){M=E,_=M.length>0&&M[0].isRenderPass===!0;const T=a.width,v=a.height;M.length>0&&o===null&&(o=new Di(T,v,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),l=new Di(T,v,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));const S=n===!0&&M.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new os(T,v),s===!0&&(c.format=ln,c.type=as)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<M.length;P++){const R=M[P];R.setSize&&R.setSize(T,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===Xi&&M.length===0)return!1;if(y=T,T!==null){const v=T.width,S=T.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return _===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Xi,!0},this.hasRenderPass=function(){return _},this.end=function(E,T){E.toneMapping=g,m=!0;let v=a,S=o;for(let P=0;P<M.length;P++){const R=M[P];R.enabled!==!1&&(R.render(E,S,v,T),R.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,u.defines={},ue.getTransfer(p)===_e&&(u.defines.SRGB_TRANSFER="");const P=$0[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(y),E.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const mu=new ni,gu=new os(1,1),xu=new Kh(1),vu=new zh,_u=new Dd,yu=new $h,Pc=[],Lc=[],Ic=new Float32Array(16),Dc=new Float32Array(9),Nc=new Float32Array(4);function hs(r,t,e){const i=r[0];if(i<=0||i>0)return r;const n=t*e;let s=Pc[n];if(s===void 0&&(s=new Float32Array(n),Pc[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ve(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ge(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function ua(r,t){let e=Lc[t];e===void 0&&(e=new Int32Array(t),Lc[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Z0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function J0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2fv(this.addr,t),Ge(e,t)}}function Q0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;r.uniform3fv(this.addr,t),Ge(e,t)}}function j0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4fv(this.addr,t),Ge(e,t)}}function tg(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Nc.set(i),r.uniformMatrix2fv(this.addr,!1,Nc),Ge(e,i)}}function eg(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Dc.set(i),r.uniformMatrix3fv(this.addr,!1,Dc),Ge(e,i)}}function ig(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Ic.set(i),r.uniformMatrix4fv(this.addr,!1,Ic),Ge(e,i)}}function ng(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function sg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2iv(this.addr,t),Ge(e,t)}}function rg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3iv(this.addr,t),Ge(e,t)}}function ag(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4iv(this.addr,t),Ge(e,t)}}function og(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function lg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2uiv(this.addr,t),Ge(e,t)}}function cg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3uiv(this.addr,t),Ge(e,t)}}function hg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4uiv(this.addr,t),Ge(e,t)}}function da(r){return r.version===0&&(r.compareFunction=Nh,r.needsUpdate=!0),r}function ug(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=da(gu):s=mu,e.setTexture2D(t||s,n)}function dg(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||_u,n)}function fg(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=da(xu):s=yu,e.setTextureCube(t||s,n)}function pg(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||vu,n)}function mg(r){switch(r){case 5126:return Z0;case 35664:return J0;case 35665:return Q0;case 35666:return j0;case 35674:return tg;case 35675:return eg;case 35676:return ig;case 5124:case 35670:return ng;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(r,t){r.uniform1fv(this.addr,t)}function xg(r,t){const e=hs(t,this.size,2);r.uniform2fv(this.addr,e)}function vg(r,t){const e=hs(t,this.size,3);r.uniform3fv(this.addr,e)}function _g(r,t){const e=hs(t,this.size,4);r.uniform4fv(this.addr,e)}function yg(r,t){const e=hs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Mg(r,t){const e=hs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Sg(r,t){const e=hs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function bg(r,t){r.uniform1iv(this.addr,t)}function wg(r,t){r.uniform2iv(this.addr,t)}function Tg(r,t){r.uniform3iv(this.addr,t)}function Eg(r,t){r.uniform4iv(this.addr,t)}function Ag(r,t){r.uniform1uiv(this.addr,t)}function Rg(r,t){r.uniform2uiv(this.addr,t)}function Cg(r,t){r.uniform3uiv(this.addr,t)}function Pg(r,t){r.uniform4uiv(this.addr,t)}function Lg(r,t,e){const i=this.cache,n=t.length,s=ua(e,n);Ve(i,s)||(r.uniform1iv(this.addr,s),Ge(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=da(gu):a=mu;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function Ig(r,t,e){const i=this.cache,n=t.length,s=ua(e,n);Ve(i,s)||(r.uniform1iv(this.addr,s),Ge(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||_u,s[a])}function Dg(r,t,e){const i=this.cache,n=t.length,s=ua(e,n);Ve(i,s)||(r.uniform1iv(this.addr,s),Ge(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=da(xu):a=yu;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function Ng(r,t,e){const i=this.cache,n=t.length,s=ua(e,n);Ve(i,s)||(r.uniform1iv(this.addr,s),Ge(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||vu,s[a])}function Ug(r){switch(r){case 5126:return gg;case 35664:return xg;case 35665:return vg;case 35666:return _g;case 35674:return yg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return bg;case 35667:case 35671:return wg;case 35668:case 35672:return Tg;case 35669:case 35673:return Eg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}class Og{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mg(e.type)}}class Fg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ug(e.type)}}class zg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const qa=/(\w+)(\])?(\[|\.)?/g;function Uc(r,t){r.seq.push(t),r.map[t.id]=t}function kg(r,t,e){const i=r.name,n=i.length;for(qa.lastIndex=0;;){const s=qa.exec(i),a=qa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Uc(e,c===void 0?new Og(o,r,t):new Fg(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new zg(o),Uc(e,u)),e=u}}}class Hr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);kg(o,l,this)}const n=[],s=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function Oc(r,t,e){const i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}const Bg=37297;let Vg=0;function Gg(r,t){const e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Fc=new $t;function Hg(r){ue._getMatrix(Fc,ue.workingColorSpace,r);const t=`mat3( ${Fc.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(r)){case Yr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function zc(r,t,e){const i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Gg(r.getShaderSource(t),o)}else return s}function Wg(r,t){const e=Hg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Xg={[_h]:"Linear",[yh]:"Reinhard",[Mh]:"Cineon",[Zo]:"ACESFilmic",[bh]:"AgX",[wh]:"Neutral",[Sh]:"Custom"};function qg(r,t){const e=Xg[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Lr=new C;function Yg(){ue.getLuminanceCoefficients(Lr);const r=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function Kg(r){const t=[];for(const e in r){const i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zg(r,t){const e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(t,n),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Ls(r){return r!==""}function kc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qo(r){return r.replace(Jg,Qg)}function Qg(r,t){const e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qo(e)}const jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(r){return r.replace(jg,tx)}function tx(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Gc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const ex={[Is]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function ix(r){return ex[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const nx={[ks]:"ENVMAP_MODE_REFRACTION"};function sx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":nx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const rx={[vh]:"ENVMAP_BLENDING_MULTIPLY",[Qu]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function ax(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":rx[r.combine]||"ENVMAP_BLENDING_NONE"}function ox(r,t,e,i){const n=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=ix(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sx(e),u=ax(e),f=$g(e),d=Kg(s),p=n.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ls).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ls).join(`
`),m.length>0&&(m+=`
`)):(x=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),m=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?ee.tonemapping_pars_fragment:"",e.toneMapping!==Xi?qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Wg("linearToOutputTexel",e.outputColorSpace),Yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),a=qo(a),a=kc(a,e),a=Bc(a,e),o=qo(o),o=kc(o,e),o=Bc(o,e),a=Vc(a),o=Vc(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+x+a,M=g+m+o,_=Oc(n,n.VERTEX_SHADER,y),E=Oc(n,n.FRAGMENT_SHADER,M);n.attachShader(p,_),n.attachShader(p,E),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function T(R){if(r.debug.checkShaderErrors){const L=n.getProgramInfoLog(p)||"",F=n.getShaderInfoLog(_)||"",D=n.getShaderInfoLog(E)||"",I=L.trim(),z=F.trim(),X=D.trim();let k=!0,st=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,_,E);else{const W=zc(n,_,"vertex"),j=zc(n,E,"fragment");pe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+W+`
`+j)}else I!==""?Wt("WebGLProgram: Program Info Log:",I):(z===""||X==="")&&(st=!1);st&&(R.diagnostics={runnable:k,programLog:I,vertexShader:{log:z,prefix:x},fragmentShader:{log:X,prefix:m}})}n.deleteShader(_),n.deleteShader(E),v=new Hr(n,p),S=Zg(n,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(p,Bg)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}let lx=0;class cx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new hx(t),e.set(t,i)),i}}class hx{constructor(t){this.id=lx++,this.code=t,this.usedTimes=0}}function ux(r){return r===En||r===Wr||r===Xr}function dx(r,t,e,i,n,s){const a=new kh,o=new cx,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,P,R,L,F){const D=R.fog,I=L.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||z,X),st=f[v.type];let W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&Wt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));const j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,nt=j!==void 0?j.length:0;let Rt=0;I.morphAttributes.position!==void 0&&(Rt=1),I.morphAttributes.normal!==void 0&&(Rt=2),I.morphAttributes.color!==void 0&&(Rt=3);let Gt,Y,Mt,Ct;if(st){const wt=Ci[st];Gt=wt.vertexShader,Y=wt.fragmentShader}else{Gt=v.vertexShader,Y=v.fragmentShader;const wt=o.getVertexShaderStage(v),ve=o.getFragmentShaderStage(v);o.update(v,wt,ve),Mt=wt.id,Ct=ve.id}const zt=r.getRenderTarget(),bt=r.state.buffers.depth.getReversed(),kt=L.isInstancedMesh===!0,we=L.isBatchedMesh===!0,Ht=!!v.map,ie=!!v.matcap,re=!!k,it=re&&k.isPMREMTexture===!0,ft=!!v.aoMap,ht=!!v.lightMap,At=!!v.bumpMap&&v.wireframe===!1,yt=!!v.normalMap,Jt=!!v.displacementMap,Ut=!!v.emissiveMap,ae=!!v.metalnessMap,oe=!!v.roughnessMap,me=v.anisotropy>0,O=v.clearcoat>0,Ie=v.diffuseRoughness>0,ne=v.dispersion>0,ye=v.retroreflectivity>0,xt=v.iridescence>0,Ce=v.sheen>0,Bt=v.transmission>0,qt=me&&!!v.anisotropyMap,A=O&&!!v.clearcoatMap,b=O&&!!v.clearcoatNormalMap,V=O&&!!v.clearcoatRoughnessMap,rt=Ie&&!!v.diffuseRoughnessMap,tt=xt&&!!v.iridescenceMap,ut=xt&&!!v.iridescenceThicknessMap,vt=Ce&&!!v.sheenColorMap,$=Ce&&!!v.sheenRoughnessMap,K=!!v.specularMap,pt=!!v.specularColorMap,N=!!v.specularIntensityMap,Z=Bt&&!!v.transmissionMap,q=Bt&&!!v.thicknessMap,mt=!!v.gradientMap,ot=!!v.alphaMap,dt=v.alphaTest>0,Ot=!!v.alphaHash,te=!!v.extensions;let at=Xi;v.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(at=r.toneMapping);const Ft=it?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,jt={shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:Gt,fragmentShader:Y,defines:v.defines,customVertexShaderID:Mt,customFragmentShaderID:Ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:we,batchingColor:we&&L._colorsTexture!==null,instancing:kt,instancingColor:kt&&L.instanceColor!==null,instancingMorph:kt&&L.morphTexture!==null,outputColorSpace:zt===null?r.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ht,matcap:ie,envMap:re,envMapMode:re&&k.mapping,envMapPMREM:it,envMapMaxLod:it?Ft.length-1:null,envMapSize:it?Ft[0].width:null,aoMap:ft,lightMap:ht,bumpMap:At,normalMap:yt,displacementMap:Jt,emissiveMap:Ut,normalMapObjectSpace:yt&&v.normalMapType===id,normalMapTangentSpace:yt&&v.normalMapType===Bo,packedNormalMap:yt&&v.normalMapType===Bo&&ux(v.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:me,anisotropyMap:qt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:Ie,diffuseRoughnessMap:rt,dispersion:ne,retroreflection:ye,iridescence:xt,iridescenceMap:tt,iridescenceThicknessMap:ut,sheen:Ce,sheenColorMap:vt,sheenRoughnessMap:$,specularMap:K,specularColorMap:pt,specularIntensityMap:N,transmission:Bt,transmissionMap:Z,thicknessMap:q,gradientMap:mt,opaque:v.transparent===!1&&v.blending===is&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:dt,alphaHash:Ot,combine:v.combine,mapUv:Ht&&d(v.map.channel),aoMapUv:ft&&d(v.aoMap.channel),lightMapUv:ht&&d(v.lightMap.channel),bumpMapUv:At&&d(v.bumpMap.channel),normalMapUv:yt&&d(v.normalMap.channel),displacementMapUv:Jt&&d(v.displacementMap.channel),emissiveMapUv:Ut&&d(v.emissiveMap.channel),metalnessMapUv:ae&&d(v.metalnessMap.channel),roughnessMapUv:oe&&d(v.roughnessMap.channel),anisotropyMapUv:qt&&d(v.anisotropyMap.channel),clearcoatMapUv:A&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(v.sheenRoughnessMap.channel),specularMapUv:K&&d(v.specularMap.channel),specularColorMapUv:pt&&d(v.specularColorMap.channel),specularIntensityMapUv:N&&d(v.specularIntensityMap.channel),transmissionMapUv:Z&&d(v.transmissionMap.channel),thicknessMapUv:q&&d(v.thicknessMap.channel),alphaMapUv:ot&&d(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(yt||me),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Ht||ot),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&yt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(wt=>wt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:at,decodeVideoTexture:Ht&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===_e,decodeVideoTextureEmissive:Ut&&v.emissiveMap.isVideoTexture===!0&&ue.getTransfer(v.emissiveMap.colorSpace)===_e,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ei,flipSided:v.side===li,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function x(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(r.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){const S=f[v.type];let P;if(S){const R=Ci[S];P=Nf.clone(R.uniforms)}else P=v.uniforms;return P}function M(v,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new ox(r,S,v,n),c.push(P),h.set(S,P)),P}function _(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:T}}function fx(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function px(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Hc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Wc(){const r=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let y=r[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},r[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);const M=o(f,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function c(f,d,p,x,m,g){const y=o(f,d,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||px),i.length>1&&i.sort(d||Hc),n.length>1&&n.sort(d||Hc)}function u(){for(let f=t,d=r.length;f<d;f++){const p=r[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function mx(){let r=new WeakMap;function t(i,n){const s=r.get(i);let a;return s===void 0?(a=new Wc,r.set(i,[a])):n>=s.length?(a=new Wc,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function gx(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Lt};break;case"SpotLight":e={position:new C,direction:new C,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new C,halfWidth:new C,halfHeight:new C};break}return r[t.id]=e,e}}}function xx(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let vx=0;function _x(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function yx(r){const t=new gx,e=xx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);const n=new C,s=new de,a=new de;function o(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,M=0,_=0,E=0,T=0,v=0,S=0,P=0,R=0;c.sort(_x);for(let F=0,D=c.length;F<D;F++){const I=c[F],z=I.color,X=I.intensity,k=I.distance;let st=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===En?st=I.shadow.map.texture:st=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*X,u+=z.g*X,f+=z.b*X;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],X);R++}else if(I.isSunLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,nt=e.get(I);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[p]=nt,i.sunShadowMap[p]=st;const Rt=j.getViewportCount();for(let Gt=0;Gt<Rt;Gt++)i.sunShadowMatrix[x+Gt]=j.getMatrix(Gt),i.sunShadowCascade[x+Gt]=j._cascadeData[Gt];x+=Rt,p++}i.sun[d]=W,d++}else if(I.isDirectionalLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,nt=e.get(I);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,i.directionalShadow[m]=nt,i.directionalShadowMap[m]=st,i.directionalShadowMatrix[m]=I.shadow.matrix,E++}i.directional[m]=W,m++}else if(I.isSpotLight){const W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(z).multiplyScalar(X),W.distance=k,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[y]=W;const j=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,j.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[y]=j.matrix,I.castShadow){const nt=e.get(I);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,i.spotShadow[y]=nt,i.spotShadowMap[y]=st,v++}y++}else if(I.isRectAreaLight){const W=t.get(I);W.color.copy(z).multiplyScalar(X),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=W,M++}else if(I.isPointLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const j=I.shadow,nt=e.get(I);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,nt.shadowCameraNear=j.camera.near,nt.shadowCameraFar=j.camera.far,i.pointShadow[g]=nt,i.pointShadowMap[g]=st,i.pointShadowMatrix[g]=I.shadow.matrix,T++}i.point[g]=W,g++}else if(I.isHemisphereLight){const W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(X),W.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[_]=W,_++}}M>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const L=i.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==M||L.hemiLength!==_||L.numSunShadows!==p||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==v||L.numSpotMaps!==S||L.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=y,L.rectAreaLength=M,L.hemiLength=_,L.numSunShadows=p,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=v,L.numSpotMaps=S,L.numLightProbes=R,i.version=vx++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){const _=c[y];if(_.isSunLight){const E=i.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),u++}else if(_.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),f++}else if(_.isSpotLight){const E=i.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){const E=i.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Xc(r){const t=new yx(r),e=[],i=[],n=[];function s(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mx(r){let t=new WeakMap;function e(n,s=0){const a=t.get(n);let o;return a===void 0?(o=new Xc(r),t.set(n,[o])):s>=a.length?(o=new Xc(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
}`,wx=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Tx=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],qc=new de,Ss=new C,Ya=new C;function Ex(r,t,e){let i=new Ws;const n=new lt,s=new lt,a=new Ae,o=new zf,l=new kf,c={},h=e.maxTextureSize,u={[Tn]:li,[li]:Tn,[ei]:ei},f=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Sx,fragmentShader:bx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Pe;p.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Kt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let g=this.type;this.render=function(T,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===to&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);const P=r.getRenderTarget(),R=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),F=r.state;F.setBlending(es),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=g!==this.type;D&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=T.length;I<z;I++){const X=T[I],k=X.shadow;if(k===void 0){Wt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);const st=k.getFrameExtents();n.multiply(st),s.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/st.x),n.x=s.x*st.x,k.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/st.y),n.y=s.y*st.y,k.mapSize.y=s.y));const W=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Cs){if(X.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Di(n.x,n.y,{format:En,type:Ui,minFilter:ii,magFilter:ii,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new os(n.x,n.y,Ti),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=hn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ze,k.map.depthTexture.magFilter=Ze}else X.isPointLight?(k.map=new xl(n.x),k.map.depthTexture=new Kh(n.x,Ni)):(k.map=new Di(n.x,n.y),k.map.depthTexture=new os(n.x,n.y,Ni)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=hn,this.type===Is?(k.map.depthTexture.compareFunction=W?Dh:Ih,k.map.depthTexture.minFilter=ii,k.map.depthTexture.magFilter=ii):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ze,k.map.depthTexture.magFilter=Ze);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);const j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,S);const nt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let Rt=0;Rt<j;Rt++){const Gt=k.getCamera(Rt);if(X.isPointLight){const Y=k.camera,Mt=k.matrix,Ct=X.distance||Y.far;Ct!==Y.far&&(Y.far=Ct,Y.updateProjectionMatrix()),Ss.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Ss),Ya.copy(Y.position),Ya.add(wx[Rt]),Y.up.copy(Tx[Rt]),Y.lookAt(Ya),Y.updateMatrixWorld(),Mt.makeTranslation(-Ss.x,-Ss.y,-Ss.z),qc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(qc,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,Rt),r.clear();else{Rt===0&&(r.setRenderTarget(k.map),r.clear());const Y=k.getViewport(Rt);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),F.viewport(a)}i=k.getFrustum(Rt),_(v,S,Gt,X,nt,this.type)}k.isPointLightShadow!==!0&&this.type===Cs&&y(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(P,R,L)};function y(T,v){const S=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Di(n.x,n.y,{format:En,type:Ui}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(v,null,S,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(v,null,S,d,x,null)}function M(T,v,S,P){let R=null;const L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const F=R.uuid,D=v.uuid;let I=c[F];I===void 0&&(I={},c[F]=I);let z=I[D];z===void 0&&(z=R.clone(),I[D]=z,v.addEventListener("dispose",E)),R=z}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Cs?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=r.properties.get(R);F.light=S}return R}function _(T,v,S,P,R,L){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Cs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const I=t.update(T),z=T.material;if(Array.isArray(z)){const X=I.groups;for(let k=0,st=X.length;k<st;k++){const W=X[k],j=z[W.materialIndex];if(j&&j.visible){const nt=M(T,j,P,L);T.onBeforeShadow(r,T,v,S,I,nt,W),r.renderBufferDirect(S,null,I,nt,T,W),T.onAfterShadow(r,T,v,S,I,nt,W)}}}else if(z.visible){const X=M(T,z,P,L);T.onBeforeShadow(r,T,v,S,I,X,null),r.renderBufferDirect(S,null,I,X,T,null),T.onAfterShadow(r,T,v,S,I,X,null)}}const D=T.children;for(let I=0,z=D.length;I<z;I++)_(D[I],v,S,P,R,L)}function E(T){T.target.removeEventListener("dispose",E);for(const S in c){const P=c[S],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Ax(r,t){function e(){let N=!1;const Z=new Ae;let q=null;const mt=new Ae(0,0,0,0);return{setMask:function(ot){q!==ot&&!N&&(r.colorMask(ot,ot,ot,ot),q=ot)},setLocked:function(ot){N=ot},setClear:function(ot,dt,Ot,te,at){at===!0&&(ot*=te,dt*=te,Ot*=te),Z.set(ot,dt,Ot,te),mt.equals(Z)===!1&&(r.clearColor(ot,dt,Ot,te),mt.copy(Z))},reset:function(){N=!1,q=null,mt.set(-1,0,0,0)}}}function i(){let N=!1,Z=!1,q=null,mt=null,ot=null;return{setReversed:function(dt){if(Z!==dt){const Ot=t.get("EXT_clip_control");dt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Z=dt;const te=ot;ot=null,this.setClear(te)}},getReversed:function(){return Z},setTest:function(dt){dt?bt(r.DEPTH_TEST):kt(r.DEPTH_TEST)},setMask:function(dt){q!==dt&&!N&&(r.depthMask(dt),q=dt)},setFunc:function(dt){if(Z&&(dt=dd[dt]),mt!==dt){switch(dt){case eo:r.depthFunc(r.NEVER);break;case io:r.depthFunc(r.ALWAYS);break;case no:r.depthFunc(r.LESS);break;case zs:r.depthFunc(r.LEQUAL);break;case so:r.depthFunc(r.EQUAL);break;case ro:r.depthFunc(r.GEQUAL);break;case ao:r.depthFunc(r.GREATER);break;case oo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}mt=dt}},setLocked:function(dt){N=dt},setClear:function(dt){ot!==dt&&(ot=dt,Z&&(dt=1-dt),r.clearDepth(dt))},reset:function(){N=!1,q=null,mt=null,ot=null,Z=!1}}}function n(){let N=!1,Z=null,q=null,mt=null,ot=null,dt=null,Ot=null,te=null,at=null;return{setTest:function(Ft){N||(Ft?bt(r.STENCIL_TEST):kt(r.STENCIL_TEST))},setMask:function(Ft){Z!==Ft&&!N&&(r.stencilMask(Ft),Z=Ft)},setFunc:function(Ft,jt,wt){(q!==Ft||mt!==jt||ot!==wt)&&(r.stencilFunc(Ft,jt,wt),q=Ft,mt=jt,ot=wt)},setOp:function(Ft,jt,wt){(dt!==Ft||Ot!==jt||te!==wt)&&(r.stencilOp(Ft,jt,wt),dt=Ft,Ot=jt,te=wt)},setLocked:function(Ft){N=Ft},setClear:function(Ft){at!==Ft&&(r.clearStencil(Ft),at=Ft)},reset:function(){N=!1,Z=null,q=null,mt=null,ot=null,dt=null,Ot=null,te=null,at=null}}}const s=new e,a=new i,o=new n;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,E=null,T=null,v=null,S=new Lt(0,0,0),P=0,R=!1,L=null,F=null,D=null,I=null,z=null;const X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,st=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=st>=1):W.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=st>=2);let j=null,nt={};const Rt=r.getParameter(r.SCISSOR_BOX),Gt=r.getParameter(r.VIEWPORT),Y=new Ae().fromArray(Rt),Mt=new Ae().fromArray(Gt);function Ct(N,Z,q,mt){const ot=new Uint8Array(4),dt=r.createTexture();r.bindTexture(N,dt),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ot=0;Ot<q;Ot++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(Z,0,r.RGBA,1,1,mt,0,r.RGBA,r.UNSIGNED_BYTE,ot):r.texImage2D(Z+Ot,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ot);return dt}const zt={};zt[r.TEXTURE_2D]=Ct(r.TEXTURE_2D,r.TEXTURE_2D,1),zt[r.TEXTURE_CUBE_MAP]=Ct(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[r.TEXTURE_2D_ARRAY]=Ct(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),zt[r.TEXTURE_3D]=Ct(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(r.DEPTH_TEST),a.setFunc(zs),At(!1),yt(Dl),bt(r.CULL_FACE),ft(es);function bt(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function kt(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function we(N,Z){return f[N]!==Z?(r.bindFramebuffer(N,Z),f[N]=Z,N===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=Z),N===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ht(N,Z){let q=p,mt=!1;if(N){q=d.get(Z),q===void 0&&(q=[],d.set(Z,q));const ot=N.textures;if(q.length!==ot.length||q[0]!==r.COLOR_ATTACHMENT0){for(let dt=0,Ot=ot.length;dt<Ot;dt++)q[dt]=r.COLOR_ATTACHMENT0+dt;q.length=ot.length,mt=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,mt=!0);mt&&r.drawBuffers(q)}function ie(N){return x!==N?(r.useProgram(N),x=N,!0):!1}const re={[Qn]:r.FUNC_ADD,[Uu]:r.FUNC_SUBTRACT,[Ou]:r.FUNC_REVERSE_SUBTRACT};re[Fu]=r.MIN,re[zu]=r.MAX;const it={[ku]:r.ZERO,[Bu]:r.ONE,[Vu]:r.SRC_COLOR,[gh]:r.SRC_ALPHA,[Yu]:r.SRC_ALPHA_SATURATE,[Xu]:r.DST_COLOR,[Hu]:r.DST_ALPHA,[Gu]:r.ONE_MINUS_SRC_COLOR,[xh]:r.ONE_MINUS_SRC_ALPHA,[qu]:r.ONE_MINUS_DST_COLOR,[Wu]:r.ONE_MINUS_DST_ALPHA,[$u]:r.CONSTANT_COLOR,[Ku]:r.ONE_MINUS_CONSTANT_COLOR,[Zu]:r.CONSTANT_ALPHA,[Ju]:r.ONE_MINUS_CONSTANT_ALPHA};function ft(N,Z,q,mt,ot,dt,Ot,te,at,Ft){if(N===es){m===!0&&(kt(r.BLEND),m=!1);return}if(m===!1&&(bt(r.BLEND),m=!0),N!==Nu){if(N!==g||Ft!==R){if((y!==Qn||E!==Qn)&&(r.blendEquation(r.FUNC_ADD),y=Qn,E=Qn),Ft)switch(N){case is:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case an:r.blendFunc(r.ONE,r.ONE);break;case Nl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ul:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:pe("WebGLState: Invalid blending: ",N);break}else switch(N){case is:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case an:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Nl:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",N);break}M=null,_=null,T=null,v=null,S.set(0,0,0),P=0,g=N,R=Ft}return}ot=ot||Z,dt=dt||q,Ot=Ot||mt,(Z!==y||ot!==E)&&(r.blendEquationSeparate(re[Z],re[ot]),y=Z,E=ot),(q!==M||mt!==_||dt!==T||Ot!==v)&&(r.blendFuncSeparate(it[q],it[mt],it[dt],it[Ot]),M=q,_=mt,T=dt,v=Ot),(te.equals(S)===!1||at!==P)&&(r.blendColor(te.r,te.g,te.b,at),S.copy(te),P=at),g=N,R=!1}function ht(N,Z){N.side===ei?kt(r.CULL_FACE):bt(r.CULL_FACE);let q=N.side===li;Z&&(q=!q),At(q),N.blending===is&&N.transparent===!1?ft(es):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const mt=N.stencilWrite;o.setTest(mt),mt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ut(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?bt(r.SAMPLE_ALPHA_TO_COVERAGE):kt(r.SAMPLE_ALPHA_TO_COVERAGE)}function At(N){L!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),L=N)}function yt(N){N!==Iu?(bt(r.CULL_FACE),N!==F&&(N===Dl?r.cullFace(r.BACK):N===Du?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):kt(r.CULL_FACE),F=N}function Jt(N){N!==D&&(k&&r.lineWidth(N),D=N)}function Ut(N,Z,q){N?(bt(r.POLYGON_OFFSET_FILL),(I!==Z||z!==q)&&(I=Z,z=q,a.getReversed()&&(Z=-Z,q=-q),r.polygonOffset(Z,q))):kt(r.POLYGON_OFFSET_FILL)}function ae(N){N?bt(r.SCISSOR_TEST):kt(r.SCISSOR_TEST)}function oe(N){N===void 0&&(N=r.TEXTURE0+X-1),j!==N&&(r.activeTexture(N),j=N)}function me(N,Z,q){q===void 0&&(j===null?q=r.TEXTURE0+X-1:q=j);let mt=nt[q];mt===void 0&&(mt={type:void 0,texture:void 0},nt[q]=mt),(mt.type!==N||mt.texture!==Z)&&(j!==q&&(r.activeTexture(q),j=q),r.bindTexture(N,Z||zt[N]),mt.type=N,mt.texture=Z)}function O(){const N=nt[j];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ie(){try{r.compressedTexImage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function ne(){try{r.compressedTexImage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function ye(){try{r.texSubImage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function xt(){try{r.texSubImage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function Ce(){try{r.compressedTexSubImage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function Bt(){try{r.compressedTexSubImage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function qt(){try{r.texStorage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function A(){try{r.texStorage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function b(){try{r.texImage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function V(){try{r.texImage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function rt(N){return u[N]!==void 0?u[N]:r.getParameter(N)}function tt(N,Z){u[N]!==Z&&(r.pixelStorei(N,Z),u[N]=Z)}function ut(N){Y.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function vt(N){Mt.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),Mt.copy(N))}function $(N,Z){let q=c.get(Z);q===void 0&&(q=new WeakMap,c.set(Z,q));let mt=q.get(N);mt===void 0&&(mt=r.getUniformBlockIndex(Z,N.name),r.uniformBlockBinding(Z,mt,mt),q.set(N,mt))}function K(N,Z,q){const ot=c.get(Z).get(N);l[ot]!==q&&(r.bindBufferBase(r.UNIFORM_BUFFER,ot,q),l[ot]=q)}function pt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,nt={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,E=null,T=null,v=null,S=new Lt(0,0,0),P=0,R=!1,L=null,F=null,D=null,I=null,z=null,Y.set(0,0,r.canvas.width,r.canvas.height),Mt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:bt,disable:kt,bindFramebuffer:we,drawBuffers:Ht,useProgram:ie,setBlending:ft,setMaterial:ht,setFlipSided:At,setCullFace:yt,setLineWidth:Jt,setPolygonOffset:Ut,setScissorTest:ae,activeTexture:oe,bindTexture:me,unbindTexture:O,compressedTexImage2D:Ie,compressedTexImage3D:ne,texImage2D:b,texImage3D:V,pixelStorei:tt,getParameter:rt,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:qt,texStorage3D:A,texSubImage2D:ye,texSubImage3D:xt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Bt,scissor:ut,viewport:vt,reset:pt}}function Rx(r,t,e,i,n,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return m?new OffscreenCanvas(A,b):$r("canvas")}function y(A,b,V){let rt=1;const tt=qt(A);if((tt.width>V||tt.height>V)&&(rt=V/Math.max(tt.width,tt.height)),rt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ut=Math.floor(rt*tt.width),vt=Math.floor(rt*tt.height);f===void 0&&(f=g(ut,vt));const $=b?g(ut,vt):f;return $.width=ut,$.height=vt,$.getContext("2d").drawImage(A,0,0,ut,vt),Wt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ut+"x"+vt+")."),$}else return"data"in A&&Wt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function M(A){return A.generateMipmaps}function _(A){r.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(A,b,V,rt,tt,ut=!1){if(A!==null){if(r[A]!==void 0)return r[A];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let vt;rt&&(vt=t.get("EXT_texture_norm16"),vt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===r.RED&&(V===r.FLOAT&&($=r.R32F),V===r.HALF_FLOAT&&($=r.R16F),V===r.UNSIGNED_BYTE&&($=r.R8),V===r.UNSIGNED_SHORT&&vt&&($=vt.R16_EXT),V===r.SHORT&&vt&&($=vt.R16_SNORM_EXT)),b===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.R8UI),V===r.UNSIGNED_SHORT&&($=r.R16UI),V===r.UNSIGNED_INT&&($=r.R32UI),V===r.BYTE&&($=r.R8I),V===r.SHORT&&($=r.R16I),V===r.INT&&($=r.R32I)),b===r.RG&&(V===r.FLOAT&&($=r.RG32F),V===r.HALF_FLOAT&&($=r.RG16F),V===r.UNSIGNED_BYTE&&($=r.RG8),V===r.UNSIGNED_SHORT&&vt&&($=vt.RG16_EXT),V===r.SHORT&&vt&&($=vt.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RG8UI),V===r.UNSIGNED_SHORT&&($=r.RG16UI),V===r.UNSIGNED_INT&&($=r.RG32UI),V===r.BYTE&&($=r.RG8I),V===r.SHORT&&($=r.RG16I),V===r.INT&&($=r.RG32I)),b===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RGB8UI),V===r.UNSIGNED_SHORT&&($=r.RGB16UI),V===r.UNSIGNED_INT&&($=r.RGB32UI),V===r.BYTE&&($=r.RGB8I),V===r.SHORT&&($=r.RGB16I),V===r.INT&&($=r.RGB32I)),b===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RGBA8UI),V===r.UNSIGNED_SHORT&&($=r.RGBA16UI),V===r.UNSIGNED_INT&&($=r.RGBA32UI),V===r.BYTE&&($=r.RGBA8I),V===r.SHORT&&($=r.RGBA16I),V===r.INT&&($=r.RGBA32I)),b===r.RGB&&(V===r.UNSIGNED_SHORT&&vt&&($=vt.RGB16_EXT),V===r.SHORT&&vt&&($=vt.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),b===r.RGBA){const K=ut?Yr:ue.getTransfer(tt);V===r.FLOAT&&($=r.RGBA32F),V===r.HALF_FLOAT&&($=r.RGBA16F),V===r.UNSIGNED_BYTE&&($=K===_e?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&vt&&($=vt.RGBA16_EXT),V===r.SHORT&&vt&&($=vt.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(A,b){let V;return A?b===null||b===Ni||b===as?V=r.DEPTH24_STENCIL8:b===Ti?V=r.DEPTH32F_STENCIL8:b===Bs&&(V=r.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ni||b===as?V=r.DEPTH_COMPONENT24:b===Ti?V=r.DEPTH_COMPONENT32F:b===Bs&&(V=r.DEPTH_COMPONENT16),V}function S(A,b){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ze&&A.minFilter!==ii?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function P(A){const b=new WeakRef(A);i.get(A).__ref=b,p.add(b),x.register(A,b,b)}function R(A){const b=i.get(A).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function L(A){D(A.target)}function F(A){I(A.target)}function D(A){A.removeEventListener("dispose",L),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function I(A){A.removeEventListener("dispose",F),R(A),st(A)}function z(){for(const A of p){const b=A.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):D(b))}p.clear(),u.clear()}function X(A){const b=i.get(A);if(b.__webglInit===void 0)return;const V=A.source,rt=d.get(V);if(rt){const tt=rt[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&k(A),Object.keys(rt).length===0&&d.delete(V)}i.remove(A)}function k(A){const b=i.get(A);r.deleteTexture(b.__webglTexture);const V=A.source,rt=d.get(V);delete rt[b.__cacheKey],a.memory.textures--}function st(A){const b=i.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();const V=A.depthTexture;if(V&&V.renderTarget===A&&D(V),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let ut=0;ut<b.__webglFramebuffer[tt].length;ut++)r.deleteFramebuffer(b.__webglFramebuffer[tt][ut]);else r.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)r.deleteFramebuffer(b.__webglFramebuffer[tt]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const rt=A.textures;for(let tt=0,ut=rt.length;tt<ut;tt++){const vt=i.get(rt[tt]);vt.__webglTexture&&(r.deleteTexture(vt.__webglTexture),a.memory.textures--),i.remove(rt[tt])}i.remove(A)}let W=0;function j(){W=0}function nt(){return W}function Rt(A){W=A}function Gt(){const A=W;return A>=n.maxTextures&&Wt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function Y(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Mt(A,b){const V=i.get(A);if(A.isVideoTexture&&Ce(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){const rt=A.image;if(rt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(V,A,b);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+b)}function Ct(A,b){const V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){ht(V,A,b);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+b)}function zt(A,b){const V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){ht(V,A,b);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+b)}function bt(A,b){const V=i.get(A);if(A.version>0&&V.__version!==A.version){At(V,A,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+b)}const kt={[rs]:r.REPEAT,[Pi]:r.CLAMP_TO_EDGE,[lo]:r.MIRRORED_REPEAT},we={[Ze]:r.NEAREST,[td]:r.NEAREST_MIPMAP_NEAREST,[tr]:r.NEAREST_MIPMAP_LINEAR,[ii]:r.LINEAR,[va]:r.LINEAR_MIPMAP_NEAREST,[on]:r.LINEAR_MIPMAP_LINEAR},Ht={[sd]:r.NEVER,[Nh]:r.ALWAYS,[rd]:r.LESS,[Ih]:r.LEQUAL,[ad]:r.EQUAL,[Dh]:r.GEQUAL,[od]:r.GREATER,[ld]:r.NOTEQUAL};function ie(A,b){if(b.type===Ti&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ii||b.magFilter===va||b.magFilter===tr||b.magFilter===on||b.minFilter===ii||b.minFilter===va||b.minFilter===tr||b.minFilter===on)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,kt[b.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,kt[b.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,kt[b.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,we[b.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,we[b.minFilter]),b.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,Ht[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ze||b.minFilter!==tr&&b.minFilter!==on||b.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function re(A,b){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",L),P(b));const rt=b.source;let tt=d.get(rt);tt===void 0&&(tt={},d.set(rt,tt));const ut=Y(b);if(ut!==A.__cacheKey){tt[ut]===void 0&&(tt[ut]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[ut].usedTimes++;const vt=tt[A.__cacheKey];vt!==void 0&&(tt[A.__cacheKey].usedTimes--,vt.usedTimes===0&&k(b)),A.__cacheKey=ut,A.__webglTexture=tt[ut].texture}return V}function it(A,b,V){return Math.floor(Math.floor(A/V)/b)}function ft(A,b,V,rt){const ut=A.updateRanges;if(ut.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,V,rt,b.data);else{ut.sort((N,Z)=>N.start-Z.start);let vt=0;for(let N=1;N<ut.length;N++){const Z=ut[vt],q=ut[N],mt=Z.start+Z.count,ot=it(q.start,b.width,4),dt=it(Z.start,b.width,4);q.start<=mt+1&&ot===dt&&it(q.start+q.count-1,b.width,4)===ot?Z.count=Math.max(Z.count,q.start+q.count-Z.start):(++vt,ut[vt]=q)}ut.length=vt+1;const $=e.getParameter(r.UNPACK_ROW_LENGTH),K=e.getParameter(r.UNPACK_SKIP_PIXELS),pt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let N=0,Z=ut.length;N<Z;N++){const q=ut[N],mt=Math.floor(q.start/4),ot=Math.ceil(q.count/4),dt=mt%b.width,Ot=Math.floor(mt/b.width),te=ot,at=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(r.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(r.TEXTURE_2D,0,dt,Ot,te,at,V,rt,b.data)}A.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,$),e.pixelStorei(r.UNPACK_SKIP_PIXELS,K),e.pixelStorei(r.UNPACK_SKIP_ROWS,pt)}}function ht(A,b,V){let rt=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=r.TEXTURE_3D);const tt=re(A,b),ut=b.source;e.bindTexture(rt,A.__webglTexture,r.TEXTURE0+V);const vt=i.get(ut);if(ut.version!==vt.__version||tt===!0){if(e.activeTexture(r.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const at=ue.getPrimaries(ue.workingColorSpace),Ft=b.colorSpace===rn?null:ue.getPrimaries(b.colorSpace),jt=b.colorSpace===rn||at===Ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let K=y(b.image,!1,n.maxTextureSize);K=Bt(b,K);const pt=s.convert(b.format,b.colorSpace),N=s.convert(b.type);let Z=T(b.internalFormat,pt,N,b.normalized,b.colorSpace,b.isVideoTexture);ie(rt,b);let q;const mt=b.mipmaps,ot=b.isVideoTexture!==!0,dt=vt.__version===void 0||tt===!0,Ot=ut.dataReady,te=S(b,K);if(b.isDepthTexture)Z=v(b.format===ln,b.type),dt&&(ot?e.texStorage2D(r.TEXTURE_2D,1,Z,K.width,K.height):e.texImage2D(r.TEXTURE_2D,0,Z,K.width,K.height,0,pt,N,null));else if(b.isDataTexture)if(mt.length>0){ot&&dt&&e.texStorage2D(r.TEXTURE_2D,te,Z,mt[0].width,mt[0].height);for(let at=0,Ft=mt.length;at<Ft;at++)q=mt[at],ot?Ot&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,q.width,q.height,pt,N,q.data):e.texImage2D(r.TEXTURE_2D,at,Z,q.width,q.height,0,pt,N,q.data);b.generateMipmaps=!1}else ot?(dt&&e.texStorage2D(r.TEXTURE_2D,te,Z,K.width,K.height),Ot&&ft(b,K,pt,N)):e.texImage2D(r.TEXTURE_2D,0,Z,K.width,K.height,0,pt,N,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,te,Z,mt[0].width,mt[0].height,K.depth);for(let at=0,Ft=mt.length;at<Ft;at++)if(q=mt[at],b.format!==Li)if(pt!==null)if(ot){if(Ot)if(b.layerUpdates.size>0){const jt=Tc(q.width,q.height,b.format,b.type);for(const wt of b.layerUpdates){const ve=q.data.subarray(wt*jt/q.data.BYTES_PER_ELEMENT,(wt+1)*jt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,wt,q.width,q.height,1,pt,ve)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,q.width,q.height,K.depth,pt,q.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,at,Z,q.width,q.height,K.depth,0,q.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ot&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,q.width,q.height,K.depth,pt,N,q.data):e.texImage3D(r.TEXTURE_2D_ARRAY,at,Z,q.width,q.height,K.depth,0,pt,N,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&dt&&e.texStorage2D(r.TEXTURE_2D,te,Z,mt[0].width,mt[0].height);for(let at=0,Ft=mt.length;at<Ft;at++)q=mt[at],b.format!==Li?pt!==null?ot?Ot&&e.compressedTexSubImage2D(r.TEXTURE_2D,at,0,0,q.width,q.height,pt,q.data):e.compressedTexImage2D(r.TEXTURE_2D,at,Z,q.width,q.height,0,q.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ot&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,q.width,q.height,pt,N,q.data):e.texImage2D(r.TEXTURE_2D,at,Z,q.width,q.height,0,pt,N,q.data)}else if(b.isDataArrayTexture)if(ot){if(dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,te,Z,K.width,K.height,K.depth),Ot)if(b.layerUpdates.size>0){const at=Tc(K.width,K.height,b.format,b.type);for(const Ft of b.layerUpdates){const jt=K.data.subarray(Ft*at/K.data.BYTES_PER_ELEMENT,(Ft+1)*at/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ft,K.width,K.height,1,pt,N,jt)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pt,N,K.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Z,K.width,K.height,K.depth,0,pt,N,K.data);else if(b.isData3DTexture)ot?(dt&&e.texStorage3D(r.TEXTURE_3D,te,Z,K.width,K.height,K.depth),Ot&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pt,N,K.data)):e.texImage3D(r.TEXTURE_3D,0,Z,K.width,K.height,K.depth,0,pt,N,K.data);else if(b.isFramebufferTexture){if(dt)if(ot)e.texStorage2D(r.TEXTURE_2D,te,Z,K.width,K.height);else{let at=K.width,Ft=K.height;for(let jt=0;jt<te;jt++)e.texImage2D(r.TEXTURE_2D,jt,Z,at,Ft,0,pt,N,null),at>>=1,Ft>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in r){const at=r.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),K.parentNode!==at){at.appendChild(K),u.add(b),at.onpaint=Ft=>{const jt=Ft.changedElements;for(const wt of u)jt.includes(wt.image)&&(wt.needsUpdate=!0)},at.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,K);else{const jt=r.RGBA,wt=r.RGBA,ve=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,jt,wt,ve,K)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(mt.length>0){if(ot&&dt){const at=qt(mt[0]);e.texStorage2D(r.TEXTURE_2D,te,Z,at.width,at.height)}for(let at=0,Ft=mt.length;at<Ft;at++)q=mt[at],ot?Ot&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,pt,N,q):e.texImage2D(r.TEXTURE_2D,at,Z,pt,N,q);b.generateMipmaps=!1}else if(ot){if(dt){const at=qt(K);e.texStorage2D(r.TEXTURE_2D,te,Z,at.width,at.height)}Ot&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,pt,N,K)}else e.texImage2D(r.TEXTURE_2D,0,Z,pt,N,K);M(b)&&b.mipmapsAutoUpdate===!0&&_(rt),vt.__version=ut.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function At(A,b,V){if(b.image.length!==6)return;const rt=re(A,b),tt=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+V);const ut=i.get(tt);if(tt.version!==ut.__version||rt===!0){e.activeTexture(r.TEXTURE0+V);const vt=ue.getPrimaries(ue.workingColorSpace),$=b.colorSpace===rn?null:ue.getPrimaries(b.colorSpace),K=b.colorSpace===rn||vt===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const pt=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,Z=[];for(let wt=0;wt<6;wt++)!pt&&!N?Z[wt]=y(b.image[wt],!0,n.maxCubemapSize):Z[wt]=N?b.image[wt].image:b.image[wt],Z[wt]=Bt(b,Z[wt]);const q=Z[0],mt=s.convert(b.format,b.colorSpace),ot=s.convert(b.type);let dt=T(b.internalFormat,mt,ot,b.normalized,b.colorSpace);const Ot=b.isVideoTexture!==!0,te=ut.__version===void 0||rt===!0,at=tt.dataReady;let Ft=S(b,q);ie(r.TEXTURE_CUBE_MAP,b);let jt;if(b.isDepthTexture){if(dt=v(b.format===ln,b.type),te)if(Ot)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,dt,q.width,q.height);else for(let wt=0;wt<6;wt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,q.width,q.height,0,mt,ot,null)}else if(pt){Ot&&te&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Ft,dt,q.width,q.height);for(let wt=0;wt<6;wt++){jt=Z[wt].mipmaps;for(let ve=0;ve<jt.length;ve++){const He=jt[ve];b.format!==Li?mt!==null?Ot?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve,0,0,He.width,He.height,mt,He.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve,dt,He.width,He.height,0,He.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve,0,0,He.width,He.height,mt,ot,He.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve,dt,He.width,He.height,0,mt,ot,He.data)}}}else{if(jt=b.mipmaps,Ot&&te){jt.length>0&&Ft++;const wt=qt(Z[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Ft,dt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(N){Ot?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Z[wt].width,Z[wt].height,mt,ot,Z[wt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,Z[wt].width,Z[wt].height,0,mt,ot,Z[wt].data);for(let ve=0;ve<jt.length;ve++){const Ki=jt[ve].image[wt].image;Ot?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve+1,0,0,Ki.width,Ki.height,mt,ot,Ki.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve+1,dt,Ki.width,Ki.height,0,mt,ot,Ki.data)}}else{Ot?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,mt,ot,Z[wt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,mt,ot,Z[wt]);for(let ve=0;ve<jt.length;ve++){const He=jt[ve];Ot?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve+1,0,0,mt,ot,He.image[wt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ve+1,dt,mt,ot,He.image[wt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&_(r.TEXTURE_CUBE_MAP),ut.__version=tt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function yt(A,b,V,rt,tt,ut){const vt=s.convert(V.format,V.colorSpace),$=s.convert(V.type),K=T(V.internalFormat,vt,$,V.normalized,V.colorSpace),pt=i.get(b),N=i.get(V);if(N.__renderTarget=b,!pt.__hasExternalTextures){const Z=Math.max(1,b.width>>ut),q=Math.max(1,b.height>>ut);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,ut,K,Z,q,b.depth,0,vt,$,null):e.texImage2D(tt,ut,K,Z,q,0,vt,$,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),xt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,rt,tt,N.__webglTexture,0,ye(b)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,rt,tt,N.__webglTexture,ut),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Jt(A,b,V){if(r.bindRenderbuffer(r.RENDERBUFFER,A),b.depthBuffer){const rt=b.depthTexture,tt=rt&&rt.isDepthTexture?rt.type:null,ut=v(b.stencilBuffer,tt),vt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;xt(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ye(b),ut,b.width,b.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,ye(b),ut,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ut,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,vt,r.RENDERBUFFER,A)}else{const rt=b.textures;for(let tt=0;tt<rt.length;tt++){const ut=rt[tt],vt=s.convert(ut.format,ut.colorSpace),$=s.convert(ut.type),K=T(ut.internalFormat,vt,$,ut.normalized,ut.colorSpace);xt(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ye(b),K,b.width,b.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,ye(b),K,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,K,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ut(A,b,V){const rt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=i.get(b.depthTexture);tt.__renderTarget=b;const ut=rt?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||ut.width!==b.width||ut.height!==b.height)&&(ut.width=b.width,ut.height=b.height,b.depthTexture.needsUpdate=!0),rt?bt(b.depthTexture,0):Mt(b.depthTexture,0);const vt=tt.__webglTexture,$=ye(b),K=rt?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,pt=b.depthTexture.format===ln?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===hn)xt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pt,K,vt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,pt,K,vt,0);else if(b.depthTexture.format===ln)xt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pt,K,vt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,pt,K,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(A){const b=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const rt=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),rt){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,rt.removeEventListener("dispose",tt)};rt.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=rt}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let rt=0;rt<6;rt++)Ut(b.__webglFramebuffer[rt],A,rt);else A.texture.mipmaps.length>0?Ut(b.__webglFramebuffer[0],A,0):Ut(b.__webglFramebuffer,A,0);else if(V){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]===void 0)b.__webglDepthbuffer[rt]=r.createRenderbuffer(),Jt(b.__webglDepthbuffer[rt],A,!1);else{const tt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer[rt];r.bindRenderbuffer(r.RENDERBUFFER,ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,ut)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),Jt(b.__webglDepthbuffer,A,!1);else{const tt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,ut)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function oe(A,b,V){const rt=i.get(A);b!==void 0&&yt(rt.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&ae(A)}function me(A){const b=A.texture,V=i.get(A),rt=i.get(b);A.addEventListener("dispose",F),P(A);const tt=A.textures,ut=A.isWebGLCubeRenderTarget===!0,vt=tt.length>1;if(vt||(rt.__webglTexture===void 0&&(rt.__webglTexture=r.createTexture()),rt.__version=b.version,a.memory.textures++),ut){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let K=0;K<b.mipmaps.length;K++)V.__webglFramebuffer[$][K]=r.createFramebuffer()}else V.__webglFramebuffer[$]=r.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)V.__webglFramebuffer[$]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(vt)for(let $=0,K=tt.length;$<K;$++){const pt=i.get(tt[$]);pt.__webglTexture===void 0&&(pt.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&xt(A)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<tt.length;$++){const K=tt[$];V.__webglColorRenderbuffer[$]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[$]);const pt=s.convert(K.format,K.colorSpace),N=s.convert(K.type),Z=T(K.internalFormat,pt,N,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=ye(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,q,Z,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,V.__webglColorRenderbuffer[$])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Jt(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ut){e.bindTexture(r.TEXTURE_CUBE_MAP,rt.__webglTexture),ie(r.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)yt(V.__webglFramebuffer[$][K],A,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else yt(V.__webglFramebuffer[$],A,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(b)?_(r.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let $=0,K=tt.length;$<K;$++){const pt=tt[$],N=i.get(pt);let Z=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Z,N.__webglTexture),ie(Z,pt),yt(V.__webglFramebuffer,A,pt,r.COLOR_ATTACHMENT0+$,Z,0),M(pt)&&_(Z)}e.unbindTexture()}else{let $=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture($,rt.__webglTexture),ie($,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)yt(V.__webglFramebuffer[K],A,b,r.COLOR_ATTACHMENT0,$,K);else yt(V.__webglFramebuffer,A,b,r.COLOR_ATTACHMENT0,$,0);M(b)?_($):b.mipmaps.length>0&&r.texParameteri($,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ae(A)}function O(A){const b=A.textures;for(let V=0,rt=b.length;V<rt;V++){const tt=b[V];if(M(tt)&&tt.mipmapsAutoUpdate===!0){const ut=E(A),vt=i.get(tt).__webglTexture;e.bindTexture(ut,vt),_(ut),e.unbindTexture()}}}const Ie=[];function ne(A){if(A.samples>0){if(xt(A)===!1){const b=A.textures,V=A.width,rt=A.height;let tt=r.COLOR_BUFFER_BIT;const ut=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=i.get(A),$=b.length>1;if($)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),$){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,vt.__webglColorRenderbuffer[pt]);const N=i.get(b[pt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,N,0)}r.blitFramebuffer(0,0,V,rt,0,0,V,rt,tt,r.NEAREST),l===!0&&(Ie.length=0,Ie.push(r.COLOR_ATTACHMENT0+pt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ie.push(ut),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),$)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,vt.__webglColorRenderbuffer[pt]);const N=i.get(b[pt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,N,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const b=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function ye(A){return Math.min(n.maxSamples,A.samples)}function xt(A){const b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ce(A){const b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Bt(A,b){const V=A.colorSpace,rt=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==qr&&V!==rn&&(ue.getTransfer(V)===_e?(rt!==Li||tt!==di)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",V)),b}function qt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=j,this.getTextureUnits=nt,this.setTextureUnits=Rt,this.setTexture2D=Mt,this.setTexture2DArray=Ct,this.setTexture3D=zt,this.setTextureCube=bt,this.rebindTextures=oe,this.setupRenderTarget=me,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=xt,this.dispose=z}function Cx(r,t){function e(i,n=rn){let s;const a=ue.getTransfer(n);if(i===di)return r.UNSIGNED_BYTE;if(i===Qo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===jo)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Rh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Ch)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Eh)return r.BYTE;if(i===Ah)return r.SHORT;if(i===Bs)return r.UNSIGNED_SHORT;if(i===Jo)return r.INT;if(i===Ni)return r.UNSIGNED_INT;if(i===Ti)return r.FLOAT;if(i===Ui)return r.HALF_FLOAT;if(i===Ph)return r.ALPHA;if(i===Lh)return r.RGB;if(i===Li)return r.RGBA;if(i===hn)return r.DEPTH_COMPONENT;if(i===ln)return r.DEPTH_STENCIL;if(i===tl)return r.RED;if(i===el)return r.RED_INTEGER;if(i===En)return r.RG;if(i===il)return r.RG_INTEGER;if(i===nl)return r.RGBA_INTEGER;if(i===zr||i===kr||i===Br||i===Vr)if(a===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Br)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===co||i===ho||i===uo||i===fo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===co)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ho)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===po||i===mo||i===go||i===xo||i===vo||i===Wr||i===_o)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===po||i===mo)return a===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===go)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===xo)return s.COMPRESSED_R11_EAC;if(i===vo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return s.COMPRESSED_RG11_EAC;if(i===_o)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yo||i===Mo||i===So||i===bo||i===wo||i===To||i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===Lo||i===Io||i===Do)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===yo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===So)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===To)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Eo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ao)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ro)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Co)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Po)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Io)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Do)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===No||i===Uo||i===Oo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===No)return a===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fo||i===zo||i===Xr||i===ko)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Fo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===zo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ko)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}const Px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lx=`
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

}`;class Ix{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Zh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Oi({vertexShader:Px,fragmentShader:Lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dx extends Rn{constructor(t,e){super();const i=this;let n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new Ix,g={},y=e.getContextAttributes();let M=null,_=null;const E=[],T=[],v=new lt;let S=null,P=null;const R=new gi;R.viewport=new Ae;const L=new gi;L.viewport=new Ae;const F=[R,L],D=new Xf;let I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Mt=E[Y];return Mt===void 0&&(Mt=new Ta,E[Y]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(Y){let Mt=E[Y];return Mt===void 0&&(Mt=new Ta,E[Y]=Mt),Mt.getGripSpace()},this.getHand=function(Y){let Mt=E[Y];return Mt===void 0&&(Mt=new Ta,E[Y]=Mt),Mt.getHandSpace()};function X(Y){const Mt=T.indexOf(Y.inputSource);if(Mt===-1)return;const Ct=E[Mt];Ct!==void 0&&(Ct.update(Y.inputSource,Y.frame,c||a),Ct.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",st);for(let Y=0;Y<E.length;Y++){const Mt=T[Y];Mt!==null&&(T[Y]=null,E[Y].disconnect(Mt))}I=null,z=null,m.reset();for(const Y in g)delete g[Y];if(t.setRenderTarget(M),d=null,f=null,u=null,n=null,_=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),P!==null){const Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",k),n.addEventListener("inputsourceschange",st),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,zt=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=y.stencil?ln:hn,zt=y.stencil?as:Ni);const kt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(kt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Di(f.textureWidth,f.textureHeight,{format:Li,type:di,depthTexture:new os(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,Ct),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Di(d.framebufferWidth,d.framebufferHeight,{format:Li,type:di,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Gt.setContext(n),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(Y){for(let Mt=0;Mt<Y.removed.length;Mt++){const Ct=Y.removed[Mt],zt=T.indexOf(Ct);zt>=0&&(T[zt]=null,E[zt].disconnect(Ct))}for(let Mt=0;Mt<Y.added.length;Mt++){const Ct=Y.added[Mt];let zt=T.indexOf(Ct);if(zt===-1){for(let kt=0;kt<E.length;kt++)if(kt>=T.length){T.push(Ct),zt=kt;break}else if(T[kt]===null){T[kt]=Ct,zt=kt;break}if(zt===-1)break}const bt=E[zt];bt&&bt.connect(Ct)}}function W(Y,Mt){Mt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Mt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let Mt=Y.near,Ct=Y.far;m.texture!==null&&(m.depthNear>0&&(Mt=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),D.near=L.near=R.near=Mt,D.far=L.far=R.far=Ct,(I!==D.near||z!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,z=D.far),D.layers.mask=Y.layers.mask|6,R.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;const zt=Y.parent,bt=D.cameras;W(D,zt);for(let kt=0;kt<bt.length;kt++)W(bt[kt],zt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,D,zt)};function j(Y,Mt,Ct){Ct===null?Y.matrix.copy(Mt.matrixWorld):(Y.matrix.copy(Ct.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Mt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Mt.projectionMatrix),Y.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Gs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Y){return g[Y]};let nt=null;function Rt(Y,Mt){if(h=Mt.getViewerPose(c||a),p=Mt,h!==null){const Ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let zt=!1;Ct.length!==D.cameras.length&&(D.cameras.length=0,zt=!0);for(let Ht=0;Ht<Ct.length;Ht++){const ie=Ct[Ht];let re=null;if(d!==null)re=d.getViewport(ie);else{const ft=u.getViewSubImage(f,ie);re=ft.viewport,Ht===0&&(t.setRenderTargetTextures(_,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(_))}let it=F[Ht];it===void 0&&(it=new gi,it.layers.enable(Ht),it.viewport=new Ae,F[Ht]=it),it.matrix.fromArray(ie.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ie.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(re.x,re.y,re.width,re.height),Ht===0&&(D.matrix.copy(it.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),zt===!0&&D.cameras.push(it)}const bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const Ht=u.getDepthInformation(Ct[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,n.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Ht=0;Ht<Ct.length;Ht++){const ie=Ct[Ht].camera;if(ie){let re=g[ie];re||(re=new Zh,g[ie]=re);const it=u.getCameraImage(ie);re.sourceTexture=it}}}}for(let Ct=0;Ct<E.length;Ct++){const zt=T[Ct],bt=E[Ct];zt!==null&&bt!==void 0&&bt.update(zt,Mt,c||a)}nt&&nt(Y,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),p=null}const Gt=new uu;Gt.setAnimationLoop(Rt),this.setAnimationLoop=function(Y){nt=Y},this.dispose=function(){}}}const Nx=new de,Mu=new $t;Mu.set(-1,0,0,0,1,0,0,0,1);function Ux(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,au(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===li&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===li&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===li&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ox(r,t,e,i){let n={},s={};function a(y,M){const _=M.program;i.uniformBlockBinding(y,_,n[y.id])}function o(y,M){let _=n[y.id];_===void 0&&(p(y),_=l(y),n[y.id]=_,y.addEventListener("dispose",m));const E=M.program;i.updateUBOMapping(y,E);const T=t.render.frame;s[y.id]!==T&&(c(y),s[y.id]=T)}function l(y){const M=r.createBuffer(),_=y.__size,E=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,_,E),r.bindBuffer(r.UNIFORM_BUFFER,null),M}function c(y){const M=n[y.id],_=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let T=0,v=_.length;T<v;T++){const S=_[T];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],T,P,E);else h(S,T,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,M,_,E){if(f(y,M,_,E)===!0){const T=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){const R=v[P],L=x(R,!0);u(R,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,T,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function f(y,M,_,E){const T=y.value,v=M+"_"+_;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);const S=E[v];let P=!1;for(let R=0;R<T.length;R++)d(T[R],S,R)===!0&&(P=!0);return P}return d(T,E,v)}function d(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{const E=M[_];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){const M=y.uniforms;let _=0;const E=16;for(let v=0,S=M.length;v<S;v++){const P=Array.isArray(M[v])?M[v]:[M[v]];for(let R=0,L=P.length;R<L;R++){const F=P[R],D=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(M[v])||Array.isArray(F.value);let z=_;for(let k=0,st=D.length;k<st;k++){const W=D[k],j=x(W,I),nt=_%E,Rt=nt%j.boundary,Gt=nt+Rt;_+=Rt,Gt!==0&&E-Gt<j.storage&&(_+=E-Gt),k===0&&(z=_),_+=j.storage}const X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((_-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}const T=_%E;return T>0&&(_+=E-T),y.__size=_,y.__cache={},this}function x(y,M){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){const M=y.target;M.removeEventListener("dispose",m),r.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function g(){for(const y in n)r.deleteBuffer(n[y]);n={},s={}}return{bind:a,update:o,dispose:g}}const Fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ri=null;function zx(){return Ri===null&&(Ri=new Wh(Fx,16,16,En,Ui),Ri.name="DFG_LUT",Ri.minFilter=ii,Ri.magFilter=ii,Ri.wrapS=Pi,Ri.wrapT=Pi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}class kx{constructor(t={}){const{canvas:e=hd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=di}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const x=d,m=new Set([nl,il,el]),g=new Set([di,Ni,Bs,as,Qo,jo]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const v=[],S=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,F=null,D=null,I=null,z=null;this._outputColorSpace=qe;let X=0,k=0,st=null,W=-1,j=null;const nt=new Ae,Rt=new Ae;let Gt=null;const Y=new Lt(0);let Mt=0,Ct=e.width,zt=e.height,bt=1,kt=null,we=null;const Ht=new Ae(0,0,Ct,zt),ie=new Ae(0,0,Ct,zt);let re=!1;const it=new Ws,ft=new hl;let ht=!1,At=!1;const yt=new de,Jt=new C,Ut=new Ae,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function me(){return st===null?bt:1}let O=i;function Ie(w,U){return e.getContext(w,U)}let ne,ye,xt,Ce,Bt,qt,A,b,V,rt,tt,ut,vt,$,K,pt,N,Z,q,mt,ot,dt,Ot;try{const w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ko}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),O===null){const U="webgl2";if(O=Ie(U,w),O===null)throw Ie(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(w){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),pe("WebGLRenderer: "+w.message),w}function te(){ne=new G0(O),ne.init(),ot=new Cx(O,ne),ye=new L0(O,ne,t,ot),xt=new Ax(O,ne),ye.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),D=O.createFramebuffer(),I=O.createFramebuffer(),z=O.createFramebuffer(),Ce=new X0(O),Bt=new fx,qt=new Rx(O,ne,xt,Bt,ye,ot,Ce),A=new V0(R),b=new Yf(O),dt=new C0(O,b),V=new H0(O,b,Ce,dt),rt=new Y0(O,V,b,dt,Ce),Z=new q0(O,ye,qt),K=new I0(Bt),tt=new dx(R,A,ne,ye,dt,K),ut=new Ux(R,Bt),vt=new mx,$=new Mx(ne),N=new R0(R,A,xt,rt,p,l),pt=new Ex(R,rt,ye),Ot=new Ox(O,Ce,ye,xt),q=new P0(O,ne,Ce),mt=new W0(O,ne,Ce),Ce.programs=tt.programs,R.capabilities=ye,R.extensions=ne,R.properties=Bt,R.renderLists=vt,R.shadowMap=pt,R.state=xt,R.info=Ce}x!==di&&(P=new K0(x,e.width,e.height,o,n,s));const at=new Dx(R,O);this.xr=at,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(w){w!==void 0&&(bt=w,this.setSize(Ct,zt,!1))},this.getSize=function(w){return w.set(Ct,zt)},this.setSize=function(w,U,H=!0){if(at.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=w,zt=U,e.width=Math.floor(w*bt),e.height=Math.floor(U*bt),H===!0&&(e.style.width=w+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Ct*bt,zt*bt).floor()},this.setDrawingBufferSize=function(w,U,H){Ct=w,zt=U,bt=H,e.width=Math.floor(w*H),e.height=Math.floor(U*H),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(x===di){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(nt)},this.getViewport=function(w){return w.copy(Ht)},this.setViewport=function(w,U,H,B){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,U,H,B),xt.viewport(nt.copy(Ht).multiplyScalar(me()).round())},this.getScissor=function(w){return w.copy(ie)},this.setScissor=function(w,U,H,B){w.isVector4?ie.set(w.x,w.y,w.z,w.w):ie.set(w,U,H,B),xt.scissor(Rt.copy(ie).multiplyScalar(me()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(w){xt.setScissorTest(re=w)},this.setOpaqueSort=function(w){kt=w},this.setTransparentSort=function(w){we=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,H=!0){let B=0;if(w){let G=!1;if(st!==null){const _t=st.texture.format;G=m.has(_t)}if(G){const _t=st.texture.type,Pt=g.has(_t),gt=N.getClearColor(),Et=N.getClearAlpha(),Nt=gt.r,Zt=gt.g,le=gt.b;Pt?(y[0]=Nt,y[1]=Zt,y[2]=le,y[3]=Et,O.clearBufferuiv(O.COLOR,0,y)):(M[0]=Nt,M[1]=Zt,M[2]=le,M[3]=Et,O.clearBufferiv(O.COLOR,0,M))}else B|=O.COLOR_BUFFER_BIT}U&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),N.dispose(),vt.dispose(),$.dispose(),qt.dispose(),Bt.dispose(),A.dispose(),rt.dispose(),V.dispose(),dt.dispose(),Ot.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",bl),at.removeEventListener("sessionend",wl),dn.stop()};function Ft(w){w.preventDefault(),Kr("WebGLRenderer: Context Lost."),L=!0}function jt(){Kr("WebGLRenderer: Context Restored."),L=!1;const w=Ce.autoReset,U=pt.enabled,H=pt.autoUpdate,B=pt.needsUpdate,G=pt.type;te(),Ce.autoReset=w,pt.enabled=U,pt.autoUpdate=H,pt.needsUpdate=B,pt.type=G}function wt(w){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ve(w){const U=w.target;U.removeEventListener("dispose",ve),He(U)}function He(w){Ki(w),Bt.remove(w)}function Ki(w){const U=Bt.get(w).programs;U!==void 0&&(U.forEach(function(H){tt.releaseProgram(H)}),w.isShaderMaterial&&tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,H,B,G,_t){U===null&&(U=ae);const Pt=G.isMesh&&G.matrixWorld.determinantAffine()<0,gt=Cu(w,U,H,B,G);xt.setMaterial(B,Pt);let Et=H.index,Nt=1;if(B.wireframe===!0){if(Et=V.getWireframeAttribute(H),Et===void 0)return;Nt=2}const Zt=H.drawRange,le=H.attributes.position;let It=Zt.start*Nt,ce=(Zt.start+Zt.count)*Nt;_t!==null&&(It=Math.max(It,_t.start*Nt),ce=Math.min(ce,(_t.start+_t.count)*Nt)),Et!==null?(It=Math.max(It,0),ce=Math.min(ce,Et.count)):le!=null&&(It=Math.max(It,0),ce=Math.min(ce,le.count));const De=ce-It;if(De<0||De===1/0)return;dt.setup(G,B,gt,H,Et);let be,Me=q;if(Et!==null&&(be=b.get(Et),Me=mt,Me.setIndex(be)),G.isMesh)B.wireframe===!0?(xt.setLineWidth(B.wireframeLinewidth*me()),Me.setMode(O.LINES)):Me.setMode(O.TRIANGLES);else if(G.isLine){let Je=B.linewidth;Je===void 0&&(Je=1),xt.setLineWidth(Je*me()),G.isLineSegments?Me.setMode(O.LINES):G.isLineLoop?Me.setMode(O.LINE_LOOP):Me.setMode(O.LINE_STRIP)}else G.isPoints?Me.setMode(O.POINTS):G.isSprite&&Me.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Me.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Je=G._multiDrawStarts,Dt=G._multiDrawCounts,si=G._multiDrawCount,ge=Et?b.get(Et).bytesPerElement:1,fn=Bt.get(B).currentProgram.getUniforms();for(let Qe=0;Qe<si;Qe++)fn.setValue(O,"_gl_DrawID",Qe),Me.render(Je[Qe]/ge,Dt[Qe])}else if(G.isInstancedMesh)Me.renderInstances(It,De,G.count);else if(H.isInstancedBufferGeometry){const Je=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Dt=Math.min(H.instanceCount,Je);Me.renderInstances(It,De,Dt)}else Me.render(It,De)};function Sl(w,U,H,B){F!==null&&w.isNodeMaterial&&F.setObject(B,w),ht===!0&&K.setState(w,H,!1),w.transparent===!0&&w.side===ei&&w.forceSinglePass===!1?(w.side=li,w.needsUpdate=!0,us(w,U,B),w.side=Tn,w.needsUpdate=!0,us(w,U,B),w.side=ei):us(w,U,B)}this.compile=function(w,U,H=null){H===null&&(H=w),F!==null&&F.renderStart(w,U,H),T=$.get(H),T.init(U),S.push(T),H.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),w!==H&&w.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),At=this.localClippingEnabled,ht=K.init(this.clippingPlanes,At),ht===!0&&K.setGlobalState(this.clippingPlanes,U),F!==null&&pt.render(T.state.shadowsArray,H,U);const B=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const _t=G.material;if(_t)if(Array.isArray(_t))for(let Pt=0;Pt<_t.length;Pt++){const gt=_t[Pt];Sl(gt,H,U,G),B.add(gt)}else Sl(_t,H,U,G),B.add(_t)}),T=S.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(w,U,H=null){const B=this.compile(w,U,H);return new Promise(G=>{function _t(){if(B.forEach(function(Pt){const Et=Bt.get(Pt).currentProgram;(Et===void 0||Et.isReady())&&B.delete(Pt)}),B.size===0){G(w);return}setTimeout(_t,10)}ne.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let pa=null;function Au(w){pa&&pa(w)}function bl(){dn.stop()}function wl(){dn.start()}const dn=new uu;dn.setAnimationLoop(Au),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(w){pa=w,at.setAnimationLoop(w),w===null?dn.stop():dn.start()},at.addEventListener("sessionstart",bl),at.addEventListener("sessionend",wl),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(w,U);const H=at.enabled===!0&&at.isPresenting===!0,B=P!==null&&(st===null||H)&&P.begin(R,st);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,U,st),T=$.get(w,S.length),T.init(U),T.state.textureUnits=qt.getTextureUnits(),S.push(T),yt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ft.setFromArrayCamera(U):it.setFromProjectionMatrix(yt,Ei,U.reversedDepth),At=this.localClippingEnabled,ht=K.init(this.clippingPlanes,At),E=vt.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const Pt=R.xr.getDepthSensingMesh();Pt!==null&&ma(Pt,U,-1/0,R.sortObjects)}ma(w,U,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(kt,we),oe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,oe&&N.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ht===!0&&K.beginShadows();const G=T.state.shadowsArray;if(pt.render(G,w,U),ht===!0&&K.endShadows(),(B&&P.hasRenderPass())===!1){const Pt=E.opaque,gt=E.transmissive;if(T.setupLights(),U.isArrayCamera){const Et=U.cameras;if(gt.length>0)for(let Nt=0,Zt=Et.length;Nt<Zt;Nt++){const le=Et[Nt];El(Pt,gt,w,le)}oe&&N.render(w);for(let Nt=0,Zt=Et.length;Nt<Zt;Nt++){const le=Et[Nt];Tl(E,w,le,le.viewport)}}else gt.length>0&&El(Pt,gt,w,U),oe&&N.render(w),Tl(E,w,U)}st!==null&&k===0&&(qt.updateMultisampleRenderTarget(st),qt.updateRenderTargetMipmap(st)),B&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,U),dt.resetDefaultState(),W=-1,j=null,S.pop(),S.length>0?(T=S[S.length-1],qt.setTextureUnits(T.state.textureUnits),ht===!0&&K.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,F!==null&&F.renderEnd()};function ma(w,U,H,B){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){const Pt=U.isArrayCamera?ft:it;if(!w.frustumCulled||w.intersectsFrustum(Pt)){B&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(yt);const gt=rt.update(w),Et=w.material;Et.visible&&E.push(w,gt,Et,H,Ut.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){const Pt=U.isArrayCamera?ft:it;if(!w.frustumCulled||w.intersectsFrustum(Pt)){const gt=rt.update(w),Et=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ut.copy(gt.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(yt)),Array.isArray(Et)){const Nt=gt.groups;for(let Zt=0,le=Nt.length;Zt<le;Zt++){const It=Nt[Zt],ce=Et[It.materialIndex];ce&&ce.visible&&E.push(w,gt,ce,H,Ut.z,It,U)}}else Et.visible&&E.push(w,gt,Et,H,Ut.z,null,U)}}}const _t=w.children;for(let Pt=0,gt=_t.length;Pt<gt;Pt++)ma(_t[Pt],U,H,B)}function Tl(w,U,H,B){const{opaque:G,transmissive:_t,transparent:Pt}=w;T.setupLightsView(H),ht===!0&&K.setGlobalState(R.clippingPlanes,H),B&&xt.viewport(nt.copy(B)),G.length>0&&Qs(G,U,H),_t.length>0&&Qs(_t,U,H),Pt.length>0&&Qs(Pt,U,H),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function El(w,U,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){const It=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new Di(1,1,{generateMipmaps:!0,type:It?Ui:di,minFilter:on,samples:Math.max(4,ye.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}const _t=T.state.transmissionRenderTarget[B.id],Pt=B.viewport||nt;_t.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);const gt=R.getRenderTarget(),Et=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(_t),R.getClearColor(Y),Mt=R.getClearAlpha(),Mt<1&&R.setClearColor(16777215,.5),R.clear(),oe&&N.render(H);const Zt=R.toneMapping;R.toneMapping=Xi;const le=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),ht===!0&&K.setGlobalState(R.clippingPlanes,B),Qs(w,H,B),qt.updateMultisampleRenderTarget(_t),qt.updateRenderTargetMipmap(_t),ne.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ce=0,De=U.length;ce<De;ce++){const be=U[ce],{object:Me,geometry:Je,material:Dt,group:si}=be;if(Dt.side===ei&&Me.layers.test(B.layers)){const ge=Dt.side;Dt.side=li,Dt.needsUpdate=!0,Al(Me,H,B,Je,Dt,si),Dt.side=ge,Dt.needsUpdate=!0,It=!0}}It===!0&&(qt.updateMultisampleRenderTarget(_t),qt.updateRenderTargetMipmap(_t))}R.setRenderTarget(gt,Et,Nt),R.setClearColor(Y,Mt),le!==void 0&&(B.viewport=le),R.toneMapping=Zt}function Qs(w,U,H){const B=U.isScene===!0?U.overrideMaterial:null;for(let G=0,_t=w.length;G<_t;G++){const Pt=w[G],{object:gt,geometry:Et,group:Nt}=Pt;let Zt=Pt.material;Zt.allowOverride===!0&&B!==null&&(Zt=B),gt.layers.test(H.layers)&&Al(gt,U,H,Et,Zt,Nt)}}function Al(w,U,H,B,G,_t){F!==null&&G.isNodeMaterial&&F.setObject(w,G),w.onBeforeRender(R,U,H,B,G,_t),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(R,U,H,B,w,_t),G.transparent===!0&&G.side===ei&&G.forceSinglePass===!1?(G.side=li,G.needsUpdate=!0,R.renderBufferDirect(H,U,B,G,w,_t),G.side=Tn,G.needsUpdate=!0,R.renderBufferDirect(H,U,B,G,w,_t),G.side=ei):R.renderBufferDirect(H,U,B,G,w,_t),w.onAfterRender(R,U,H,B,G,_t)}function Rl(w){let U=0;for(const H of w)H.texture!==null&&U++;return U}function us(w,U,H){U.isScene!==!0&&(U=ae);const B=Bt.get(w),G=T.state.lights,_t=T.state.shadowsArray,Pt=G.state.version,gt=tt.getParameters(w,G.state,_t,U,H,T.state.lightProbeGridArray),Et=tt.getProgramCacheKey(gt);let Nt=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;const Zt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=A.get(w.envMap||B.environment,Zt),B.envMapRotation=B.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Nt===void 0&&(w.addEventListener("dispose",ve),Nt=new Map,B.programs=Nt,B.programVariants=new Map);let le=Nt.get(Et);if(le!==void 0){if(B.currentProgram===le&&B.lightsStateVersion===Pt)return Pl(w,gt),le}else gt.uniforms=tt.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,H,gt),w.onBeforeCompile(gt,R),le=tt.acquireProgram(gt,Et),Nt.set(Et,le),B.uniforms=gt.uniforms;const It=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(It.clippingPlanes=K.uniform),Pl(w,gt),B.needsLights=Lu(w),B.lightsStateVersion=Pt,B.needsLights&&(It.ambientLightColor.value=G.state.ambient,It.lightProbe.value=G.state.probe,It.sunLights.value=G.state.sun,It.sunLightShadows.value=G.state.sunShadow,It.directionalLights.value=G.state.directional,It.directionalLightShadows.value=G.state.directionalShadow,It.spotLights.value=G.state.spot,It.spotLightShadows.value=G.state.spotShadow,It.rectAreaLights.value=G.state.rectArea,It.ltc_1.value=G.state.rectAreaLTC1,It.ltc_2.value=G.state.rectAreaLTC2,It.pointLights.value=G.state.point,It.pointLightShadows.value=G.state.pointShadow,It.hemisphereLights.value=G.state.hemi,It.sunShadowMatrix.value=G.state.sunShadowMatrix,It.sunShadowCascade.value=G.state.sunShadowCascade,It.directionalShadowMatrix.value=G.state.directionalShadowMatrix,It.spotLightMatrix.value=G.state.spotLightMatrix,It.spotLightMap.value=G.state.spotLightMap,It.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Rl(T.state.lightProbeGridArray),B.currentProgram=le,B.uniformsList=null,le}function Ru(w,U,H,B,G){const _t=Bt.get(w),Pt=_t.currentProgram.id+","+B+","+G;let gt=_t.programVariants.get(Pt);return gt===void 0?(gt=us(w,U,H),_t.programVariants.set(Pt,gt)):(_t.currentProgram=gt,_t.uniformsList=null,_t.outputColorSpace=B,_t.toneMapping=G),gt}function Cl(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=Hr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Pl(w,U){const H=Bt.get(w);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Cu(w,U,H,B,G){U.isScene!==!0&&(U=ae),qt.resetTextureUnits();const _t=U.fog,Pt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,gt=st===null?R.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ue.workingColorSpace,Et=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Nt=A.get(B.envMap||Pt,Et),Zt=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,le=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),It=!!H.morphAttributes.position,ce=!!H.morphAttributes.normal,De=!!H.morphAttributes.color;let be=Xi;B.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(be=R.toneMapping);const Me=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Je=Me!==void 0?Me.length:0,Dt=Bt.get(B),si=T.state.lights;if(ht===!0&&(At===!0||w!==j)){const Ee=w===j&&B.id===W;K.setState(B,w,Ee)}let ge=!1,fn=!1;B.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==si.state.version||G.isBatchedMesh&&Dt.batching===!1||!G.isBatchedMesh&&Dt.batching===!0||G.isBatchedMesh&&Dt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Dt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Dt.instancing===!1||!G.isInstancedMesh&&Dt.instancing===!0||G.isSkinnedMesh&&Dt.skinning===!1||!G.isSkinnedMesh&&Dt.skinning===!0||G.isInstancedMesh&&Dt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Dt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Dt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Dt.instancingMorph===!1&&G.morphTexture!==null||Dt.envMap!==Nt||B.fog===!0&&Dt.fog!==_t||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==K.numPlanes||Dt.numIntersection!==K.numIntersection)||Dt.vertexAlphas!==Zt||Dt.vertexTangents!==le||Dt.morphTargets!==It||Dt.morphNormals!==ce||Dt.morphColors!==De||Dt.morphTargetsCount!==Je||Dt.numLightProbeGrids!==Rl(T.state.lightProbeGridArray)?ge=!0:(Dt.outputColorSpace!==gt||Dt.toneMapping!==be)&&(fn=!0):(ge=!0,Dt.__version=B.version);let Qe=Dt.currentProgram;(ge===!0||fn===!0)&&(Qe=fn===!0?Ru(B,U,G,gt,be):us(B,U,G),F&&B.isNodeMaterial&&F.onUpdateProgram(B,Qe,Dt));let js=!1,Zi=!1,pn=!1;const fe=Qe.getUniforms(),Ye=Dt.uniforms;if(xt.useProgram(Qe.program)&&(js=!0,Zi=!0,pn=!0),B.id!==W&&(W=B.id,Zi=!0),js||j!==w){xt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),fe.setValue(O,"projectionMatrix",w.projectionMatrix),fe.setValue(O,"viewMatrix",w.matrixWorldInverse);const We=fe.map.cameraPosition;We!==void 0&&We.setValue(O,Jt.setFromMatrixPosition(w.matrixWorld)),ye.logarithmicDepthBuffer&&fe.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&fe.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,Zi=!0,pn=!0)}if(Dt.needsLights&&(si.state.sunShadowMap.length>0&&fe.setValue(O,"sunShadowMap",si.state.sunShadowMap,qt),si.state.directionalShadowMap.length>0&&fe.setValue(O,"directionalShadowMap",si.state.directionalShadowMap,qt),si.state.spotShadowMap.length>0&&fe.setValue(O,"spotShadowMap",si.state.spotShadowMap,qt),si.state.pointShadowMap.length>0&&fe.setValue(O,"pointShadowMap",si.state.pointShadowMap,qt)),G.isSkinnedMesh){fe.setOptional(O,G,"bindMatrix"),fe.setOptional(O,G,"bindMatrixInverse");const Ee=G.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),fe.setValue(O,"boneTexture",Ee.boneTexture,qt))}G.isBatchedMesh&&(fe.setOptional(O,G,"batchingTexture"),fe.setValue(O,"batchingTexture",G._matricesTexture,qt),fe.setOptional(O,G,"batchingIdTexture"),fe.setValue(O,"batchingIdTexture",G._indirectTexture,qt),fe.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&fe.setValue(O,"batchingColorTexture",G._colorsTexture,qt));const _i=H.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&Z.update(G,H,Qe),(Zi||Dt.receiveShadow!==G.receiveShadow)&&(Dt.receiveShadow=G.receiveShadow,fe.setValue(O,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(Ye.envMapIntensity.value=U.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=zx()),Zi){if(fe.setValue(O,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&Pu(Ye,pn),_t&&B.fog===!0&&ut.refreshFogUniforms(Ye,_t),ut.refreshMaterialUniforms(Ye,B,bt,zt,T.state.transmissionRenderTarget[w.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){const Ee=_;let We=0;for(const zi of T.state.lightProbeGridArray)zi.texture!==null&&(Ee.textures[We]=zi.texture,Ee.min[We]=zi.boundingBox.min,Ee.max[We]=zi.boundingBox.max,Ee.resolution[We]=zi.resolution,We++);for(const zi in Ee)Ee[zi].length=We;Ye.probesSH.value=Ee.textures,Ye.probesMin.value=Ee.min,Ye.probesMax.value=Ee.max,Ye.probesResolution.value=Ee.resolution}Hr.upload(O,Cl(Dt),Ye,qt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Hr.upload(O,Cl(Dt),Ye,qt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&fe.setValue(O,"center",G.center),fe.setValue(O,"modelViewMatrix",G.modelViewMatrix),fe.setValue(O,"normalMatrix",G.normalMatrix),fe.setValue(O,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){const Ee=B.uniformsGroups;for(let We=0,zi=Ee.length;We<zi;We++){const Il=Ee[We];Ot.update(Il,Qe),Ot.bind(Il,Qe)}}return Qe}function Pu(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Lu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(w,U,H){const B=Bt.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Bt.get(w.texture).__webglTexture=U,Bt.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const H=Bt.get(w);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,H=0){st=w,X=U,k=H;let B=null,G=!1,_t=!1;if(w){const gt=Bt.get(w);if(gt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,gt.__webglFramebuffer),nt.copy(w.viewport),Rt.copy(w.scissor),Gt=w.scissorTest,xt.viewport(nt),xt.scissor(Rt),xt.setScissorTest(Gt),W=-1;return}else if(gt.__webglFramebuffer===void 0)qt.setupRenderTarget(w);else if(gt.__hasExternalTextures)qt.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Zt=w.depthTexture;if(gt.__boundDepthTexture!==Zt){if(Zt!==null&&Bt.has(Zt)&&(w.width!==Zt.image.width||w.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(w)}}const Et=w.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(_t=!0);const Nt=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?B=Nt[U][H]:B=Nt[U],G=!0):w.samples>0&&qt.useMultisampledRTT(w)===!1?B=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[H]:B=Nt,nt.copy(w.viewport),Rt.copy(w.scissor),Gt=w.scissorTest}else nt.copy(Ht).multiplyScalar(bt).floor(),Rt.copy(ie).multiplyScalar(bt).floor(),Gt=re;if(H!==0&&(B=D),xt.bindFramebuffer(O.FRAMEBUFFER,B)&&xt.drawBuffers(w,B),xt.viewport(nt),xt.scissor(Rt),xt.setScissorTest(Gt),G){const gt=Bt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,gt.__webglTexture,H)}else if(_t){const gt=U;for(let Et=0;Et<w.textures.length;Et++){const Nt=Bt.get(w.textures[Et]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Et,Nt.__webglTexture,H,gt)}}else if(w!==null&&H!==0){const gt=Bt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gt.__webglTexture,H)}W=-1};function Ll(w){const U=Bt.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=ye.textureFormatReadable(w.format),U.__typeReadable=ye.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,H,B,G,_t,Pt,gt=0){if(!(w&&w.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt],Array.isArray(Et)&&(Et=Et[0])),Et){xt.bindFramebuffer(O.FRAMEBUFFER,Et);try{const Nt=w.textures[gt],Zt=Nt.format,le=Nt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+gt);const It=Ll(Nt);if(It.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-B&&H>=0&&H<=w.height-G&&O.readPixels(U,H,B,G,ot.convert(Zt),ot.convert(le),_t)}finally{const Nt=st!==null?Bt.get(st).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(w,U,H,B,G,_t,Pt,gt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt],Array.isArray(Et)&&(Et=Et[0])),Et)if(U>=0&&U<=w.width-B&&H>=0&&H<=w.height-G){xt.bindFramebuffer(O.FRAMEBUFFER,Et);const Nt=w.textures[gt],Zt=Nt.format,le=Nt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+gt);const It=Ll(Nt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.bufferData(O.PIXEL_PACK_BUFFER,_t.byteLength,O.STREAM_READ),O.readPixels(U,H,B,G,ot.convert(Zt),ot.convert(le),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const De=st!==null?Bt.get(st).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,De);const be=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ud(O,be,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_t),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ce),O.deleteSync(be),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,H=0){const B=Math.pow(2,-H),G=Math.floor(w.image.width*B),_t=Math.floor(w.image.height*B),Pt=U!==null?U.x:0,gt=U!==null?U.y:0;qt.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,H,0,0,Pt,gt,G,_t),xt.unbindTexture()},this.copyTextureToTexture=function(w,U,H=null,B=null,G=0,_t=0){let Pt,gt,Et,Nt,Zt,le,It,ce,De;const be=w.isCompressedTexture?w.mipmaps[_t]:w.image;if(H!==null)Pt=H.max.x-H.min.x,gt=H.max.y-H.min.y,Et=H.isBox3?H.max.z-H.min.z:1,Nt=H.min.x,Zt=H.min.y,le=H.isBox3?H.min.z:0;else{const fe=Math.pow(2,-G);Pt=Math.floor(be.width*fe),gt=Math.floor(be.height*fe),w.isDataArrayTexture?Et=be.depth:w.isData3DTexture?Et=Math.floor(be.depth*fe):Et=1,Nt=0,Zt=0,le=0}B!==null?(It=B.x,ce=B.y,De=B.z):(It=0,ce=0,De=0);const Me=ot.convert(U.format),Je=ot.convert(U.type);let Dt;U.isData3DTexture?(qt.setTexture3D(U,0),Dt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qt.setTexture2DArray(U,0),Dt=O.TEXTURE_2D_ARRAY):(qt.setTexture2D(U,0),Dt=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const si=xt.getParameter(O.UNPACK_ROW_LENGTH),ge=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),fn=xt.getParameter(O.UNPACK_SKIP_PIXELS),Qe=xt.getParameter(O.UNPACK_SKIP_ROWS),js=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,be.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,be.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Nt),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Zt),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,le);const Zi=w.isDataArrayTexture||w.isData3DTexture,pn=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const fe=Bt.get(w),Ye=Bt.get(U),_i=Bt.get(fe.__renderTarget),Ee=Bt.get(Ye.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,_i.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let We=0;We<Et;We++)Zi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(w).__webglTexture,G,le+We),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(U).__webglTexture,_t,De+We)),O.blitFramebuffer(Nt,Zt,Nt+Pt,Zt+gt,It,ce,It+Pt,ce+gt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Bt.has(w)){const fe=Bt.get(w),Ye=Bt.get(U);xt.bindFramebuffer(O.READ_FRAMEBUFFER,I),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let _i=0;_i<Et;_i++)Zi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fe.__webglTexture,G,le+_i):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fe.__webglTexture,G),pn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ye.__webglTexture,_t,De+_i):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ye.__webglTexture,_t),G!==0?O.blitFramebuffer(Nt,Zt,Nt+Pt,Zt+gt,It,ce,It+Pt,ce+gt,O.COLOR_BUFFER_BIT,O.NEAREST):pn?O.copyTexSubImage3D(Dt,_t,It,ce,De+_i,Nt,Zt,Pt,gt):O.copyTexSubImage2D(Dt,_t,It,ce,Nt,Zt,Pt,gt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else pn?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Dt,_t,It,ce,De,Pt,gt,Et,Me,Je,be.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Dt,_t,It,ce,De,Pt,gt,Et,Me,be.data):O.texSubImage3D(Dt,_t,It,ce,De,Pt,gt,Et,Me,Je,be):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_t,It,ce,Pt,gt,Me,Je,be.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_t,It,ce,be.width,be.height,Me,be.data):O.texSubImage2D(O.TEXTURE_2D,_t,It,ce,Pt,gt,Me,Je,be);xt.pixelStorei(O.UNPACK_ROW_LENGTH,si),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,fn),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,js),_t===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Dt),xt.unbindTexture()},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&qt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?qt.setTextureCube(w,0):w.isData3DTexture?qt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?qt.setTexture2DArray(w,0):qt.setTexture2D(w,0),xt.unbindTexture()},this.resetState=function(){X=0,k=0,st=null,xt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}function Bx(r,t=!1){const e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Pe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Yc(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);const p=Yc(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Yc(r){let t,e,i,n=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new Fe(a,e,i);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}const Qt=3400,Ue=0,ct=(r,t,e)=>r<t?t:r>e?e:r,St=(r,t,e)=>r+(t-r)*e,wn=(r,t,e)=>{const i=ct((e-r)/(t-r),0,1);return i*i*(3-2*i)},J=(r=0,t=1)=>r+Math.random()*(t-r),Vx=(r,t)=>Math.floor(J(r,t+1)),fi=r=>r[Math.floor(Math.random()*r.length)],he=(r,t,e,i)=>Math.hypot(r-e,t-i);function Ir(r,t,e=0){let i=Math.imul(r|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function Gx(r,t,e=0){const i=Math.floor(r),n=Math.floor(t),s=r-i,a=t-n,o=s*s*(3-2*s),l=a*a*(3-2*a),c=Ir(i,n,e),h=Ir(i+1,n,e),u=Ir(i,n+1,e),f=Ir(i+1,n+1,e);return St(St(c,h,o),St(u,f,o),l)}function Ks(r,t,e=4,i=0){let n=0,s=.5,a=1;for(let o=0;o<e;o++)n+=Gx(r*a,t*a,i+o*17)*s,a*=2.03,s*=.5;return n}const Hx=[{x:0,z:20,rx:720,rz:620,peak:84,seed:11,ridge:1},{x:30,z:-350,rx:430,rz:330,peak:44,seed:12,ridge:.5},{x:-880,z:140,rx:265,rz:215,peak:34,seed:21},{x:-60,z:-1080,rx:340,rz:285,peak:58,seed:31},{x:430,z:820,rx:195,rz:165,peak:17,seed:41},{x:590,z:760,rx:105,rz:90,peak:10,seed:42},{x:290,z:930,rx:85,rz:75,peak:8,seed:43},{x:790,z:210,rx:120,rz:95,peak:15,seed:51},{x:-440,z:-760,rx:85,rz:70,peak:9,seed:61}],$c=[{id:"A",key:"airstrip",name:"AIRSTRIP",x:0,z:-430,r:62,start:"red",alt:22,type:"air"},{id:"B",key:"landing",name:"LANDING",x:-880,z:150,r:55,start:"blue",alt:12,type:"beach"},{id:"C",key:"harbor",name:"HARBOR",x:250,z:430,r:60,start:"neutral",alt:7,type:"port"},{id:"D",key:"outpost",name:"OUTPOST",x:450,z:70,r:56,start:"red",alt:26,type:"fort"},{id:"E",key:"reef",name:"REEF",x:430,z:820,r:58,start:"neutral",alt:6,type:"reef"},{id:"F",key:"carrier",name:"CARRIER",x:-1120,z:-220,r:70,start:"blue",alt:13,type:"carrier"}],Wx=[{x:0,z:-430,rx:245,rz:105,y:24,feather:.2},{x:250,z:400,rx:120,rz:95,y:7,feather:.25},{x:450,z:70,rx:105,rz:92,y:26,feather:.3},{x:-880,z:150,rx:115,rz:88,y:11,feather:.3},{x:430,z:820,rx:74,rz:60,y:5,feather:.35}];function Xx(r,t,e){const i=Math.abs(r-e.x)/e.rx,n=Math.abs(t-e.z)/e.rz,s=Math.max(i,n);return 1-wn(1-e.feather,1+e.feather,s)}const Kc=new Map;function Se(r,t){const e=(r|0)+":"+(t|0),i=Kc.get(e);if(i!==void 0)return i;let n=-20;for(const s of Hx){let a=(r-s.x)/s.rx,o=(t-s.z)/s.rz,l=Math.sqrt(a*a+o*o);const c=Math.atan2(o,a);l+=.075*Math.sin(c*3+s.seed)+.05*Math.sin(c*7+s.seed*2);const h=ct(1-l,0,1);h>0&&(n+=s.peak*Math.pow(h,1.35))}if(n>-8){const s=wn(-4,14,n),a=(Ks(r*.0075,t*.0075,4,7)-.48)*22+(Ks(r*.024,t*.024,3,3)-.5)*5;n+=a*s;const o=Math.exp(-Math.pow((r-40+Math.sin(t*.008)*120)/95,2))*wn(120,420,Math.abs(t))*0;n+=o}for(const s of Wx){const a=Xx(r,t,s);a>0&&(n=St(n,s.y,a))}return Kc.set(e,n),n}function qx(r,t,e=new C){const n=Se(r-2.5,t),s=Se(r+2.5,t),a=Se(r,t-2.5),o=Se(r,t+2.5);return e.set(n-s,2*2.5,a-o).normalize()}function Yx(r,t,e,i){const n=new Lt,s=Ks(e*.045,i*.045,2,5);return r<-2?n.setHex(3885636):r<1.4?n.setHex(12562051):r<2.6?n.setHex(14075802):r>58?n.setHex(6052427):r>42?n.setHex(5660482):n.setHex(5662783),r>3&&r<45&&t>.42&&n.setHex(7039574),r>20&&t>.55&&n.setHex(6118480),n.offsetHSL((s-.5)*.035,(s-.5)*.1,(s-.5)*.09),n}const Zc=new de,Jc=new vi,Qc=new oi,jc=new C,th=new C;class Vt{constructor(){this.geos=[],this.c=new Lt}add(t,e,i=[0,0,0],n=[0,0,0],s=[1,1,1]){let a=t.clone();if(Qc.set(n[0],n[1],n[2]),Jc.setFromEuler(Qc),jc.set(i[0],i[1],i[2]),th.set(s[0],s[1],s[2]),Zc.compose(jc,Jc,th),a.applyMatrix4(Zc),a.index){const c=a.toNonIndexed();a.dispose(),a=c}const o=a.attributes.position.count;this.c.set(e);const l=new Float32Array(o*3);for(let c=0;c<o;c++)l[c*3]=this.c.r,l[c*3+1]=this.c.g,l[c*3+2]=this.c.b;if(a.setAttribute("color",new Fe(l,3)),!a.attributes.uv){const c=new Float32Array(o*2);a.setAttribute("uv",new Fe(c,2))}return this.geos.push(a),this}box(t,e,i,n,s,a,o=[1,1,1]){return this.add(new Le(t,e,i),n,s,a,o)}cyl(t,e,i,n,s,a,o){return this.add(new oa(t,e,i,n),s,a,o)}sphere(t,e,i,n=8,s=[1,1,1]){return this.add(new ze(t,n,Math.max(4,n>>1)),e,i,[0,0,0],s)}cone(t,e,i,n,s,a){return this.add(new la(t,e,i),n,s,a)}torus(t,e,i,n,s){return this.add(new gl(t,e,5,10),i,n,s)}merge(){if(!this.geos.length)return null;const t=Bx(this.geos,!1);return this.geos.forEach(e=>e.dispose()),this.geos=[],t.computeBoundingSphere(),t}mesh(t,e=!0,i=!0){const n=this.merge();if(!n)return null;const s=new Kt(n,t);return s.castShadow=e,s.receiveShadow=i,s}}function Yt(r={}){return new Oe({vertexColors:!0,roughness:.72,metalness:.18,...r})}function ia(r={}){return new Oe({color:1386547,roughness:.12,metalness:.85,transparent:!0,opacity:.62,...r})}function Te(r,t,e,i=1,n=1,s=0,a=0){const o=new Le(r,t,e,2,2,2),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c),u=l.getY(c),f=l.getZ(c);const d=(u+t/2)/t;if(h*=St(1,i,d),f*=St(1,n,d),f<0&&(h+=s*d),a>0){const p=ct(1-Math.abs(h)/(r/2),0,1),x=ct(1-Math.abs(f)/(e/2),0,1);u+=p*x*a}l.setXYZ(c,h,u,f)}return o.computeVertexNormals(),o}function eh(r,t,e,i=1){const n=document.createElement("canvas");n.width=r,n.height=t;const s=n.getContext("2d");e(s,r,t);const a=new Yi(n);return a.wrapS=a.wrapT=rs,a.repeat.set(i,i),a.anisotropy=4,a}function $x(r){const t=navigator.userAgent,e=/iPhone|iPad|iPod/i.test(t)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,i=/Android/i.test(t),n=window.matchMedia("(pointer: coarse)").matches,s="ontouchstart"in window||navigator.maxTouchPoints>0,a=i||e||n&&s||/Mobile|Tablet/i.test(t);let o="Unknown GPU";try{const u=r.getContext(),f=u.getExtension("WEBGL_debug_renderer_info");f&&(o=u.getParameter(f.UNMASKED_RENDERER_WEBGL)||o)}catch{}const l=/Mali-4|Mali-T|Adreno 3|Adreno 4|PowerVR|SwiftShader|llvmpipe|Software/i.test(o);let c=a?l?"low":"medium":l?"low":"high";navigator.hardwareConcurrency>=8&&!a&&!l&&(c="high"),navigator.hardwareConcurrency<=4&&a&&(c="low"),r.capabilities&&r.capabilities.maxTextureSize<=4096&&a&&(c="low");let h="DESKTOP / PC";return i?h="ANDROID MOBILE":e?h="APPLE MOBILE":a&&(h="MOBILE BROWSER"),{mobile:a,touch:s,isAndroid:i,isIOS:e,coarse:n,gpu:o,preset:c,platform:h,cores:navigator.hardwareConcurrency||4,ram:navigator.deviceMemory||"—",dpr:window.devicePixelRatio,ua:t}}function Fs(r){return r=Math.max(0,r|0),String(Math.floor(r/60)).padStart(2,"0")+":"+String(r%60).padStart(2,"0")}const Ln=r=>r==="blue"?{base:4347234,base2:3490637,dark:2239280,accent:4956136,camo:3095874,metal:4869969}:{base:6833213,base2:5453103,dark:2892320,accent:15229263,camo:4272429,metal:4999751},Yo=1776666,Ke=3817281,Ii=1452596;function fa(r,t,e,i,n,s,a=Yo){r.cyl(n,n,s,12,a,[t,e,i],[0,0,Math.PI/2]),r.cyl(n*.52,n*.52,s+.06,8,6974824,[t,e,i],[0,0,Math.PI/2]);for(let o=0;o<4;o++){const l=o*Math.PI/2;r.box(n*.5,.06,s+.04,2895146,[t,e+Math.sin(l)*n*.5,i+Math.cos(l)*n*.5])}}function Kx(){const r=document.createElement("canvas");r.width=32,r.height=64;const t=r.getContext("2d");t.fillStyle="#242522",t.fillRect(0,0,32,64),t.fillStyle="#3a3b36";for(let i=0;i<64;i+=16)t.fillRect(2,i,28,9);t.fillStyle="#151614";for(let i=8;i<64;i+=16)t.fillRect(5,i,5,3),t.fillRect(22,i,5,3);const e=new Yi(r);return e.wrapS=e.wrapT=rs,e.repeat.set(1,2),e}const Zx=Kx();function Jx(r){const t=Ln(r),e=new Xt,i=new Vt;i.add(Te(3.3,.85,6.5,.96,.92,0),t.base,[0,1,0]),i.box(2.2,.42,5.2,t.dark,[0,.58,0]),i.add(Te(3.05,.6,3.1,.82,.7,0,.06),t.base2,[0,1.55,-1.55],[-.13,0,0]),i.box(3.15,.55,2.4,t.base,[0,1.58,1.35]),i.box(2.7,.18,2.1,t.base2,[0,1.9,1.3]);for(let d=0;d<5;d++)i.box(2.2,.035,.08,t.dark,[0,2,.55+d*.32]);i.box(3.95,.16,6.6,t.base2,[0,1.42,0]),i.box(3.95,.5,.28,t.base2,[0,1.18,-3.2]);for(const d of[-1,1])i.box(.12,.55,4.6,t.base2,[d*1.85,1.15,.4]),i.box(.2,.9,1.5,t.dark,[d*1.62,1.85,1.95]),i.box(.5,.25,.8,t.camo,[d*1.6,2.15,1.2]);for(const d of[-1,1]){i.box(.68,.92,6.8,t.dark,[d*1.65,.7,0]);for(let p=0;p<6;p++)fa(i,d*1.65,.62,-2.4+p*.96,.38,.78);i.cyl(.42,.42,.5,10,t.dark,[d*1.65,1.15,-2.9],[0,0,Math.PI/2]),i.cyl(.42,.42,.5,10,t.dark,[d*1.65,1.15,2.9],[0,0,Math.PI/2])}for(const d of[-1,1])i.box(.28,.18,.1,16774354,[d*.95,1.28,-3.24]),i.box(.2,.2,.3,t.dark,[d*1.1,1.02,-3.28]),i.box(.1,.5,.1,t.metal,[d*1.35,1.15,3.3]);i.box(.16,.9,.16,2435625,[.9,2.4,2.2]);const n=i.mesh(Yt());e.add(n);const s=[];for(const d of[-1,1]){const p=new Kt(new Le(.62,.78,6.55),new Oe({map:Zx,color:10132114,roughness:.95,metalness:.05}));p.position.set(d*1.65,.55,0),p.castShadow=!0,e.add(p),s.push(p)}const a=new Xt;a.position.set(0,1.92,.1);const o=new Vt;o.add(Te(2.55,.72,2.9,.78,.74,.05,.05),t.base,[0,.42,0]),o.box(2.3,.45,1.6,t.base2,[0,.28,-1.42]),o.box(2,.3,.9,t.base,[0,.3,1.5]),o.box(1.9,.28,.55,t.base2,[0,.45,1.85]),o.add(Te(2.2,.5,1,.75,.25,0),t.base2,[0,.4,-1.8],[.08,0,0]),o.cyl(.5,.55,.28,10,t.base2,[-.45,.88,.35]),o.cyl(.46,.46,.08,10,t.dark,[-.45,1.03,.35]),o.box(.5,.06,.3,t.dark,[-.45,1.09,.35]),o.cyl(.34,.34,.06,8,t.dark,[.55,.79,.2]),o.box(.07,.07,.95,Ke,[-.45,1.2,-.3]),o.box(.16,.16,.3,t.dark,[-.45,1.22,.1]),o.cyl(.05,.05,.5,6,Ke,[-.45,1.26,-.9],[Math.PI/2,0,0]);for(const d of[-1,1])for(let p=0;p<3;p++)o.cyl(.075,.075,.34,6,t.dark,[d*.9,.62,-.9-p*.16],[.6,0,0]);o.box(.035,1.1,.035,2040866,[.95,1.15,.9]),o.box(.035,.8,.035,2040866,[-.9,1.1,1]),o.box(1.25,.1,.06,t.accent,[0,.68,-1.85]),o.box(.55,.38,.05,t.dark,[.62,.34,1.76]),o.box(.35,.08,.06,14276292,[.62,.42,1.79]),o.box(.35,.08,.06,14276292,[.62,.3,1.79]);const l=o.mesh(Yt());a.add(l);const c=new Xt;c.position.set(0,.42,-1.9);const h=new Vt;h.cyl(.105,.13,3.7,10,t.metal,[0,0,-1.8],[Math.PI/2,0,0]),h.cyl(.16,.16,.55,10,t.dark,[0,0,-3.55],[Math.PI/2,0,0]),h.box(.22,.22,.5,t.base2,[0,0,-.4]),h.box(.12,.12,.4,1975074,[0,.16,-2.3]);const u=h.mesh(Yt());c.add(u),a.add(c),e.add(a);const f=new cu(16756832,0,30,2);return f.position.set(0,2.3,-5.2),e.add(f),e.userData.dims={w:3.9,h:2.9,l:7.2},{group:e,turret:a,barrel:c,tracks:s,muzzle:f,name:"M1A3 ABRAMS",type:"tank",role:"MBT",hp:900,speed:13,reverse:6,accel:5,seats:2,markerY:3.4,camOffset:[0,3.4,10],cockpit:[0,2.62,.5],exit:[0,1.2,3.8],weapon:{name:"120MM SMOOTHBORE",dmg:260,splash:8,cooldown:3.2,ammo:20,cal:"cannon"}}}function Qx(r){const t=Ln(r),e=new Xt,i=new Vt;i.add(Te(2.6,1.35,6.2,.9,.82,0,.05),t.base,[0,1.5,0]),i.add(Te(2.4,.5,1.7,.85,.5,0),t.base2,[0,2.1,-2.35],[-.1,0,0]),i.box(2.65,.5,4.4,t.base2,[0,.9,0]),i.box(2.5,.16,5.9,t.dark,[0,2.18,0]),i.box(1.55,.42,.05,Ii,[0,1.85,-3],[-.13,0,0]);for(const o of[-1,1])i.box(.05,.36,1.2,Ii,[o*1.3,1.8,-1.75]),i.box(.06,.5,2.2,Ii,[o*1.32,1.62,.7]),i.box(.4,.3,.1,16773312,[o*.8,1.45,-3.12]),i.box(.07,.05,1.4,t.metal,[o*1.32,1.98,.7]),i.box(.4,.1,.7,t.camo,[o*1.05,2.3,1.6]);i.box(1.7,1.15,.12,t.base2,[0,1.5,3.15]),i.box(.05,1,.05,t.dark,[0,1.5,3.22]),i.box(2.1,.12,1.3,t.dark,[0,.55,3.55],[.35,0,0]),i.cyl(.38,.38,.06,8,t.dark,[0,2.3,-1.3]),i.cyl(.32,.32,.06,8,t.dark,[.7,2.3,.5]),i.box(.06,.5,.06,2106661,[-.8,2.7,-.8]);for(const o of[-1,1])for(let l=0;l<3;l++)fa(i,o*1.32,.62,-1.9+l*1.9,.58,.4);i.box(.12,.6,3.9,t.camo,[1.33,1.2,.2]),i.box(.12,.6,3.9,t.camo,[-1.33,1.2,.2]);const n=i.mesh(Yt());e.add(n);const s=new Xt;s.position.set(0,2.3,-.8);const a=new Vt;return a.cyl(.42,.46,.24,8,t.base2,[0,.05,0]),a.box(.42,.34,.55,t.dark,[0,.3,-.1]),a.cyl(.055,.07,1.35,7,Ke,[0,.3,-1],[Math.PI/2,0,0]),a.box(.15,.12,.4,t.dark,[0,.3,.2]),a.sphere(.06,7128575,[.12,.38,-.55],5),s.add(a.mesh(Yt())),e.add(s),e.userData.dims={w:2.9,h:2.6,l:6.7},{group:e,turret:s,name:"M1126 STRYKER",type:"apc",role:"APC",hp:460,speed:19,reverse:9,accel:8,seats:8,amphibious:!0,waterSpeed:8,markerY:3.2,camOffset:[0,3,9],cockpit:[0,2.35,-1.6],exit:[0,1.2,3.8],wheels:[],weapon:{name:"M2 .50 CAL",dmg:26,splash:0,cooldown:.11,ammo:400,cal:"mg"}}}function jx(r){const t=Ln(r),e=new Xt,i=new Vt;i.box(1.05,.35,5.6,t.dark,[0,.62,0]),i.box(2.35,1.25,2.1,t.base,[0,1.5,-1.85]),i.add(Te(2.2,.35,.8,.9,.7,0),t.base2,[0,2.16,-2.55],[-.1,0,0]),i.box(1.95,.52,.05,Ii,[0,1.92,-2.92],[-.1,0,0]);for(const s of[-1,1])i.box(.05,.48,.95,Ii,[s*1.18,1.85,-1.9]),i.box(.18,.22,.1,16773312,[s*.78,1.2,-2.93]),i.box(.08,.9,.08,Ke,[s*1.18,1.35,-2.55]),i.box(.26,.14,.1,t.dark,[s*1.18,1.85,-2.55]),i.box(.5,.5,.5,t.camo,[s*1.22,.98,-1.2]);i.box(2.05,.12,2,t.dark,[0,2.12,-1.75]),i.box(2.4,.5,3.7,t.base2,[0,1.22,1.35]),i.box(2.3,.12,3.6,t.dark,[0,.95,1.35]),i.add(Te(2.35,1.35,3.55,.92,.92,0),5068102,[0,2,1.35]);for(let s=0;s<4;s++)i.box(2.38,.04,.06,3751983,[0,1.5+s*.25,1.35]);for(const s of[-1,1])i.box(.1,.9,.1,t.metal,[s*1.13,1.45,-.2]),i.box(.1,.9,.1,t.metal,[s*1.13,1.45,2.9]),i.box(.06,1.2,.06,2435624,[s*1.16,2.7,2.9]);i.box(2.42,.08,.1,t.accent,[0,1.45,1.35]),i.box(.5,.3,.06,14210501,[.7,1.3,2.98]);for(const s of[-1,1])for(let a=0;a<3;a++)fa(i,s*1.12,.6,-2.2+a*1.85,.6,.38);i.cyl(.36,.36,.8,8,t.dark,[0,1.05,3.1]);const n=i.mesh(Yt());return e.add(n),e.userData.dims={w:2.6,h:3,l:6.3},{group:e,turret:null,name:"M1083 MTV",type:"truck",role:"TRANSPORT",hp:260,speed:23,reverse:10,accel:9,seats:8,markerY:3.4,camOffset:[0,3.4,10],cockpit:[0,2,-1.8],exit:[1.8,1.2,0],weapon:{name:"M240B LMG",dmg:18,splash:0,cooldown:.1,ammo:300,cal:"mg"}}}function t1(r){const t=Ln(r),e=new Xt,i=new Vt;i.box(2,.35,3.4,t.base,[0,.88,0]),i.add(Te(1.9,.35,1.2,.85,.9,0),t.base2,[0,1.15,-1.3]),i.box(1.4,.55,1.2,t.dark,[0,1.3,.2]),i.box(1.25,.5,.05,Ii,[0,1.42,-1.75],[-.18,0,0]),i.box(.55,.1,.55,t.dark,[0,1.05,-.1]);for(const a of[-1,1])i.box(.1,.5,.1,t.metal,[a*.9,1.35,-.6]),i.box(.08,1.2,.08,Ke,[a*.92,1.9,-.05]),i.box(.4,.15,.1,16773312,[a*.72,1,-1.9]);i.box(1.5,.08,.1,t.accent,[0,.98,1.65]);const n=new Xt;n.position.set(-.2,1.4,.55);const s=new Vt;s.cyl(.08,.09,.05,6,t.dark,[0,0,0]),s.cyl(.04,.05,1.15,6,Ke,[0,.12,-.55],[Math.PI/2,0,0]),s.box(.16,.14,.3,t.dark,[0,.12,-.05]),n.add(s.mesh(Yt())),e.add(n);for(const a of[-1,1])for(const o of[-1.25,1.25])fa(i,a*1.02,.62,o,.5,.36);return e.add(i.mesh(Yt())),e.userData.dims={w:2.4,h:2.1,l:4.4},{group:e,turret:n,name:"M-GATOR RECON",type:"buggy",role:"RECON",hp:170,speed:26,reverse:12,accel:12,seats:3,markerY:2.5,camOffset:[0,2.6,7],cockpit:[0,1.7,-.4],exit:[1.4,.8,0],weapon:{name:"M2 .50 CAL",dmg:24,splash:0,cooldown:.12,ammo:250,cal:"mg"}}}function na(r,t="fighter"){const e=Ln(r),i=new Xt,n=new Vt,s=t==="attack";n.add(Te(1.55,1.25,7.4,.7,.68,0,.12),e.base,[0,0,.4]),n.add(Te(1.2,.9,3,.5,.35,0),e.base2,[0,-.02,-4.4]),n.add(Te(.75,.55,1.6,.3,.2,0),e.base2,[0,-.02,-6]),n.cone(.28,1.1,8,e.dark,[0,-.02,-7.2],[-Math.PI/2,0,0]);const a=new Kt(new ze(.62,12,8,0,Math.PI*2,0,Math.PI/2),ia({color:2835280,opacity:.55}));a.scale.set(.8,.85,1.9),a.position.set(0,.62,-2.1),i.add(a),n.box(.95,.12,1.2,e.dark,[0,.52,-1.2]),n.sphere(.18,11108960,[0,.45,-2.3],6,[1,1.1,1]),n.sphere(.21,3159600,[0,.52,-2.28],6,[1,.9,1.05]);const o=new ta;o.moveTo(0,2.6),o.lineTo(s?5.6:4.9,.4),o.lineTo(s?5.6:4.9,-.6),o.lineTo(0,-1.9),o.closePath();const l=new $s(o,{depth:.16,bevelEnabled:!1});l.rotateX(-Math.PI/2),l.translate(0,.05,0);const c=new Vt;c.add(l,e.base,[0,0,.8]),c.box(4,.02,.12,e.accent,[2.4,.09,-.45],[0,-.18,0]);const h=c.mesh(Yt());h.name="wingR",h.userData.detach="wingR";const u=new Vt,f=l.clone();f.scale(-1,1,1),u.add(f,e.base,[0,0,.8]),u.box(4,.02,.12,e.accent,[-2.4,.09,-.45],[0,.18,0]);const d=u.mesh(Yt());d.name="wingL",d.userData.detach="wingL",i.add(h,d),n.box(.8,.16,2.4,e.base2,[.65,.1,-2],[0,0,.1]),n.box(.8,.16,2.4,e.base2,[-.65,.1,-2],[0,0,-.1]);const p=new Vt;for(const _ of[-1,1])p.add(Te(.12,1.5,1.7,.3,.4,0),e.base2,[_*.62,.9,2.4],[-.25,0,_*.35]),p.add(Te(.1,.55,1.35,.6,.5,0),e.base2,[_*1.5,.1,2.9],[0,0,_*.1]);p.box(1.3,.1,1.6,e.base2,[0,.68,2.2]);const x=p.mesh(Yt());x.name="tail",x.userData.detach="tail",i.add(x);for(const _ of[-1,1])n.add(Te(.55,.65,2.2,.8,.7,0),e.base2,[_*.9,-.1,-1]),n.box(.5,.45,.15,1119766,[_*.9,-.1,-2.1]);for(const _ of[-1,1])n.cyl(.42,.48,1.1,10,e.metal,[_*.48,-.05,4.4],[Math.PI/2,0,0]),n.cyl(.34,.34,.2,10,1185044,[_*.48,-.05,4.98],[Math.PI/2,0,0]);for(const _ of[-1,1])for(let E=0;E<2;E++){const T=.2+E*1.2;n.box(.12,.25,1,e.dark,[_*2.3,-.18,T]),n.cyl(.11,.11,1.9,7,14211279,[_*2.3,-.34,T-.2],[Math.PI/2,0,0]),n.cone(.11,.4,7,11814202,[_*2.3,-.34,T-1.35],[-Math.PI/2,0,0]),n.box(.4,.04,.4,10132882,[_*2.3,-.34,T+.4])}if(s)for(const _ of[-1,1])n.cyl(.24,.24,2.2,8,e.base2,[_*1.5,-.4,.2],[Math.PI/2,0,0]);const m=new Kt(new ze(.09,6,4),new Be({color:16724770}));m.position.set(-4.85,.12,.2),d.add(m);const g=new Kt(new ze(.09,6,4),new Be({color:3407718}));g.position.set(4.85,.12,.2),h.add(g);const y=new Xt,M=new Vt;M.box(.09,.75,.09,Ke,[0,-.75,-4.2]),M.cyl(.26,.26,.18,8,Yo,[0,-1.15,-4.2],[0,0,Math.PI/2]);for(const _ of[-1,1])M.box(.08,.65,.08,Ke,[_*.8,-.7,1.2]),M.cyl(.3,.3,.2,8,Yo,[_*.8,-1.05,1.2],[0,0,Math.PI/2]);return y.add(M.mesh(Yt())),i.add(y),n.box(1.15,.08,.35,14276812,[0,.3,1.25]),n.box(.55,.22,.05,e.dark,[0,-.35,-1]),i.add(n.mesh(Yt())),i.userData.dims={w:s?11.4:10,h:2.6,l:15},{group:i,gear:y,canopy:a,navL:m,navR:g,parts:{wingL:d,wingR:h,tail:x},name:s?"A-9 WARDEN":"F/A-27 VECTOR",type:"jet",role:s?"ATTACK":"FIGHTER",hp:320,speed:95,maxSpeed:s?82:115,stall:34,accel:16,seats:1,markerY:3,camOffset:[0,5,15],cockpit:[0,.75,-2.15],exit:[0,1.3,0],detachables:[{name:"wingL",obj:d,threshold:.56},{name:"wingR",obj:h,threshold:.56},{name:"tail",obj:x,threshold:.3}],weapon:{name:"20MM CANNON",dmg:32,splash:1.4,cooldown:.085,ammo:500,cal:"cannon"}}}function Su(r,t="transport"){const e=Ln(r),i=new Xt,n=new Vt;n.add(Te(2.15,1.7,4.1,.82,.72,0,.08),e.base,[0,.35,-.4]),n.add(Te(1.85,.8,1.9,.7,.4,0),e.base2,[0,.55,-2.5],[-.12,0,0]),n.sphere(.85,e.base2,[0,.5,-2.55],10,[.95,.8,.8]);const s=new Kt(new ze(.92,12,8,0,Math.PI*2,0,Math.PI/2.2),ia({opacity:.5}));s.scale.set(1.02,1,1.15),s.position.set(0,.58,-2.7),i.add(s),n.box(1.75,.1,.8,e.dark,[0,1.18,-1.8]),n.cyl(.22,.34,4.8,8,e.base,[0,.55,3.9],[Math.PI/2,0,0]),n.add(Te(.28,1.45,.9,.5,.8,0),e.base2,[0,.95,6.3],[-.2,0,0]),n.box(1.5,.12,.7,e.base2,[0,.45,6.2]),n.cyl(.05,.05,1.2,6,1842974,[0,2.05,6.4],[Math.PI/2,0,0]);for(const d of[-1,1])n.box(.1,.1,3.7,Ke,[d*.95,-1,-.2]),n.box(.09,.55,.09,Ke,[d*.72,-.72,-1.3]),n.box(.09,.55,.09,Ke,[d*.72,-.72,.9]),n.box(.14,.14,1,e.dark,[d*.95,-.98,-.9]);n.box(1.5,.62,2.1,e.base2,[0,1.35,.6]),n.cyl(.24,.28,.9,8,e.dark,[-.5,1.6,1.5],[Math.PI/2,0,0]),n.cyl(.24,.28,.9,8,e.dark,[.5,1.6,1.5],[Math.PI/2,0,0]);for(const d of[-1,1])n.box(.05,.8,1.5,2503482,[d*1.06,.55,.1]),n.box(.06,.75,1.1,ia({opacity:.5}).name||1714739,[d*1.08,.62,-1.2]),n.box(.12,.8,1.1,e.metal,[d*1.08,.18,-1.9]);for(const d of[-1,1]){n.box(.12,.18,1,e.dark,[d*1.15,-.1,.2]),n.cyl(.22,.22,1.2,8,e.dark,[d*1.35,-.3,.2],[Math.PI/2,0,0]);for(let p=0;p<4;p++)n.cyl(.045,.045,.15,5,1842202,[d*1.35+Math.cos(p)*.1,-.3+Math.sin(p)*.1,-.42],[Math.PI/2,0,0])}const a=new Xt;a.position.set(0,1.9,.4);const o=new Vt;o.cyl(.16,.2,.35,8,e.dark,[0,0,0]);for(let d=0;d<4;d++){const p=d*Math.PI/2;o.box(.16,.045,6.4,2501161,[Math.sin(p)*3.2,0,Math.cos(p)*3.2],[0,p,0]),o.box(.2,.06,.5,e.accent,[Math.sin(p)*5.7,.02,Math.cos(p)*5.7],[0,p,0])}a.add(o.mesh(Yt())),i.add(a);const l=new Xt;l.position.set(.22,.95,6.55);const c=new Vt;for(let d=0;d<3;d++)c.box(.05,1.5,.16,2435368,[0,0,0],[d*Math.PI/3,0,0]);l.add(c.mesh(Yt())),i.add(l);const h=new Kt(new ze(.09,6,4),new Be({color:16724770}));h.position.set(1.1,.25,-1),i.add(h);const u=new Kt(new ze(.09,6,4),new Be({color:3407718}));u.position.set(-1.1,.25,-1),i.add(u);const f=new Kt(new ze(.07,6,4),new Be({color:16733491}));return f.position.set(0,1.72,1),i.add(f),i.add(n.mesh(Yt())),i.userData.dims={w:3,h:3.4,l:12},{group:i,rotor:a,tailRotor:l,glass:s,beacon:f,parts:{rotor:a,tailRotor:l,glass:s},name:"UH-60 BLACKHAWK",type:"heli",role:"TRANSPORT",hp:380,speed:48,accel:9,seats:6,markerY:3.8,camOffset:[0,4.2,15],cockpit:[0,1,-2.4],exit:[2,1,0],detachables:[{name:"tailRotor",obj:l,threshold:.42},{name:"rotor",obj:a,threshold:.16}],weapon:{name:"M134 MINIGUN",dmg:20,splash:0,cooldown:.07,ammo:600,cal:"mg"}}}function bu(r,t="patrol"){const e=Ln(r),i=new Xt,n=new Vt,s=t==="landing";let a=null;if(s){n.add(Te(7.2,2,19.6,.92,.72,0,.2),e.base,[0,1,0]),n.box(6.8,.55,17.8,e.base2,[0,1.62,.2]),n.box(6.1,.22,13.2,e.dark,[0,1.95,1.6]),n.box(6.3,.55,.8,e.base2,[0,2,-5.4]),a=new Xt,a.position.set(0,1.45,-9.5);const o=new Vt;o.box(5.9,.26,4.8,e.dark,[0,-.22,-2.15],[-.34,0,0]),o.box(6,.07,.32,e.accent,[0,-.62,-4.28],[-.34,0,0]);for(const l of[-1,1])o.box(.16,.55,.16,e.metal,[l*2.75,.25,-.4]),o.box(.1,.1,4.1,e.metal,[l*2.75,.5,-2.2],[-.34,0,0]);a.add(o.mesh(Yt())),i.add(a),n.box(5.6,2.5,4.4,e.base,[0,3.15,7]),n.box(5,1.05,.18,Ii,[0,3.65,4.75]);for(const l of[-1,1])n.box(.16,.9,1.6,Ii,[l*2.72,3.55,6.2]);n.box(5.9,.2,4.8,e.base2,[0,4.48,7]),n.cyl(.06,.07,3.4,5,Ke,[1.8,6.1,7.4]),n.box(.22,.18,.22,e.dark,[1.8,7.9,7.4]);for(const l of[-1,1]){n.box(.34,1,15.4,e.base2,[l*3.45,2.22,.6]),n.box(.12,.12,15.4,e.metal,[l*3.45,2.85,.6]);for(let c=0;c<8;c++)n.box(.1,.75,.1,e.metal,[l*3.45,2.5,-6.8+c*2.1]);n.box(.6,.35,2,e.base2,[l*2.9,2.45,-4.9])}for(let l=0;l<7;l++)n.box(5.9,.05,.09,7041128,[0,2.08,-4.6+l*2]);n.box(5,.3,1,e.base2,[0,2,11.2],[.12,0,0]);for(const l of[-1,1])n.cyl(.45,.45,1,8,Ke,[l*2.2,.45,10.4],[Math.PI/2,0,0]),n.box(.7,.7,.5,e.dark,[l*2.2,.45,11.1]);n.cyl(.3,.35,.24,8,e.base2,[0,4.7,5.7]),n.cyl(.05,.06,1.2,6,Ke,[0,4.95,4.9],[Math.PI/2,0,0])}else{n.add(Te(2.6,.9,8.2,.78,.5,0),e.base,[0,.45,.6]),n.add(Te(1.8,.8,3,.7,.55,0),e.base2,[0,.78,-3.3]),n.box(2.2,.5,2.8,e.base,[0,1.2,.3]),n.box(1.65,.68,1.55,e.base2,[0,1.72,.2]),n.box(1.35,.42,.06,Ii,[0,1.85,-.58],[-.1,0,0]);for(const c of[-1,1])n.box(.06,.4,.9,Ii,[c*.85,1.8,.25]);n.box(1.9,.1,1.9,e.base2,[0,2.12,.3]),n.cyl(.05,.05,2.2,5,Ke,[.5,2.7,.4]),n.cyl(.14,.14,.16,8,e.dark,[.5,3.6,.4]),n.box(2.4,.12,.3,e.accent,[0,.75,3.5]),n.box(.9,.55,.9,e.dark,[0,1.02,3.3]),n.box(.25,.5,.6,2239020,[0,1.45,3.3]);for(const c of[-1,1])n.box(.12,1,.12,Ke,[c*1.05,1.15,3]);n.cyl(.38,.42,.28,8,e.base2,[0,1.35,-1.9]),n.cyl(.05,.06,1.5,6,Ke,[0,1.5,-2.7],[Math.PI/2,0,0]),n.box(.18,.18,.3,e.dark,[0,1.45,-2.05]);for(let c=0;c<5;c++)n.box(1.2,.04,.6,15000018,[0,.95+c*.01,-1-c*.15]);n.box(2.3,.05,.8,2767418,[0,1.05,-2.25]);const o=new Kt(new ze(.07,6,4),new Be({color:16724770}));o.position.set(1.2,1.1,-.4),i.add(o);const l=new Kt(new ze(.07,6,4),new Be({color:3407718}));l.position.set(-1.2,1.1,-.4),i.add(l)}return i.add(n.mesh(Yt())),i.userData.dims={w:s?7.4:2.8,h:s?5:2.6,l:s?21:8.8},{group:i,ramp:a,landing:s,variant:s?"landing":"patrol",name:s?"LCU-9 LANDING CRAFT":"CB-90 PATROL BOAT",type:"boat",role:s?"LANDING":"NAVAL",hp:s?650:300,speed:s?16:28,accel:s?3.5:4,seats:s?14:4,cargoMax:s?3:0,markerY:s?4.6:3,camOffset:s?[0,8,22]:[0,4.5,13],cockpit:s?[0,4.2,6.4]:[0,2.2,.5],exit:s?[0,2.2,4.2]:[0,1.3,1.5],weapon:{name:s?"12.7MM DECK MG":"12.7MM NAVAL MG",dmg:24,splash:0,cooldown:.11,ammo:400,cal:"mg"}}}function e1(r){r.traverse(t=>{t.isMesh&&t.material&&t.material.color&&!t.material.transparent&&(t.material=t.material.clone(),t.material.color.multiplyScalar(.22),t.material.roughness=.95,t.material.metalness=.05)})}function i1(){const r=new Vt;r.cyl(.15,.26,6.6,7,6967863,[0,3.3,0]);for(let i=0;i<5;i++)r.cyl(.24-i*.03,.27-i*.03,.42,7,6113586,[0,.4+i*1.25,0]);const t=r.merge(),e=new Vt;for(let i=0;i<8;i++){const n=i*Math.PI/4,s=2.8+i%3*.4;e.box(.5,.06,s,i%2?4156210:5012027,[Math.sin(n)*s*.42,-.18-i%2*.18,Math.cos(n)*s*.42],[.28*Math.cos(n),n,-.28*Math.sin(n)]),e.box(.18,.04,s*.7,5999167,[Math.sin(n)*s*.3,.1,Math.cos(n)*s*.3],[.5*Math.cos(n),n,-.5*Math.sin(n)])}for(let i=0;i<3;i++)e.sphere(.16,9071410,[Math.sin(i*2)*.25,-.2,Math.cos(i*2)*.25],5);return{trunk:t,leaves:e.merge()}}function n1(){const r=new ul(1,0),t=r.attributes.position;for(let e=0;e<t.count;e++){const i=.72+Math.random()*.6;t.setXYZ(e,t.getX(e)*i,t.getY(e)*i*.7,t.getZ(e)*i)}return r.computeVertexNormals(),r}function $a(r){const t=new Vt,e=[9067068,4152680,7040850,9202495],i=e[Math.floor(Math.random()*e.length)];t.box(2.4,2.5,6,i,[0,1.25,0]);for(let n=0;n<12;n++)t.box(.06,2.3,.08,3092266,[-1.18,1.25,-2.7+n*.48]);return t.box(2.42,.12,6.02,3815987,[0,2.46,0]),t.box(.5,.4,.08,14341826,[0,1.4,-3.02]),t.mesh(Yt())}const Q={concrete:10197644,concrete2:8355700,darkCon:6250843,metal:5858154,metal2:4344657,green:4938313,green2:3753530,sand:10325606,rust:8014646,white:14144708,red:11946555,yellow:12032837,black:2106146,wood:7164725};function cn(r,t,e,i,n=[0,0,0]){const s=new Kt(new Le(r,t,e),ia({opacity:.55}));return s.position.set(i[0],i[1],i[2]),s.rotation.set(n[0],n[1],n[2]),s.castShadow=!1,s.receiveShadow=!0,s}function Js(r,t,e,i,n,s,a={}){const o=a.thickness??.32,l=a.overhang??.7,c=a.gableOverhang??Math.min(l,.22),h=!!a.ridgeAlongZ,u=h?t:e,f=h?e:t,d=u/2,p=Math.atan2(i,d),x=Math.hypot(d,i)+l,m=n,g=a.gableColor??s;if(h){const y=Math.cos(p)*x/2+Math.sin(p)*o/2,M=i-Math.sin(p)*x/2+Math.cos(p)*o/2;if(r.box(x,o,f+c*2,s,[y,m+M,0],[0,0,-p]),r.box(x,o,f+c*2,s,[-y,m+M,0],[0,0,p]),r.box(.8,o*.9,f+c*2,a.ridgeColor??s,[0,m+i+o*.35,0]),a.fascia!==!1){const T=d+Math.cos(p)*l,v=m-Math.sin(p)*l+o*.25;r.box(.18,o*1.5,f+c*2,a.fasciaColor??s,[T,v,0]),r.box(.18,o*1.5,f+c*2,a.fasciaColor??s,[-T,v,0])}const _=new ta;_.moveTo(-d,0),_.lineTo(d,0),_.lineTo(0,i),_.closePath();const E=new $s(_,{depth:.34,bevelEnabled:!1});if(E.translate(0,0,-.17),r.add(E,g,[0,m,e/2-.17],[0,0,0]),r.add(E,g,[0,m,-e/2+.17],[0,0,0]),a.bargeboard!==!1){const T=x-.1,v=i-Math.sin(p)*x/2,S=Math.cos(p)*x/2,P=a.bargeColor??a.fasciaColor??s;for(const R of[-1,1])r.box(T,.24,.14,P,[S,m+v,R*(e/2+c)],[0,0,-p]),r.box(T,.24,.14,P,[-S,m+v,R*(e/2+c)],[0,0,p])}}else{const y=i-Math.sin(p)*x/2+Math.cos(p)*o/2,M=Math.cos(p)*x/2+Math.sin(p)*o/2;if(r.box(f+c*2,o,x,s,[0,m+y,M],[p,0,0]),r.box(f+c*2,o,x,s,[0,m+y,-M],[-p,0,0]),r.box(f+c*2,o*.9,.8,a.ridgeColor??s,[0,m+i+o*.35,0]),a.fascia!==!1){const T=d+Math.cos(p)*l,v=m-Math.sin(p)*l+o*.25;r.box(f+c*2,o*1.5,.18,a.fasciaColor??s,[0,v,T]),r.box(f+c*2,o*1.5,.18,a.fasciaColor??s,[0,v,-T])}const _=new ta;_.moveTo(-d,0),_.lineTo(d,0),_.lineTo(0,i),_.closePath();const E=new $s(_,{depth:.34,bevelEnabled:!1});if(E.translate(0,0,-.17),r.add(E,g,[t/2-.17,m,0],[0,Math.PI/2,0]),r.add(E,g,[-t/2+.17,m,0],[0,Math.PI/2,0]),a.bargeboard!==!1){const T=x-.1,v=i-Math.sin(p)*x/2,S=Math.cos(p)*x/2,P=a.bargeColor??a.fasciaColor??s;for(const R of[-1,1])r.box(.14,.24,T,P,[R*(t/2+c),m+v,S],[p,0,0]),r.box(.14,.24,T,P,[R*(t/2+c),m+v,-S],[-p,0,0])}}}function Ka(r,t,e,i=0,n="blue"){const s=new Xt;s.position.set(t,0,e),s.rotation.y=i;const a=24,o=30,l=8,c=new Vt;c.box(a+3,.35,o+3,Q.concrete2,[0,.18,0]),c.box(a,.22,o,Q.darkCon,[0,.36,0]),c.box(a-3,.1,o-2,4870219,[0,.5,0]),c.box(.7,l,o,Q.green2,[-a/2,l/2,0]),c.box(.7,l,o,Q.green2,[a/2,l/2,0]),c.box(a,l,.7,Q.green,[0,l/2,-o/2]),c.box(4.2,l,.7,Q.green,[-a/2+2.1,l/2,o/2]),c.box(4.2,l,.7,Q.green,[a/2-2.1,l/2,o/2]),c.box(a-8.4,1.1,.7,Q.green,[0,l-.55,o/2]);const h=a/2+.5;for(let f=0;f<9;f++){const d=-Math.PI/2+f/9*Math.PI,p=-Math.PI/2+(f+1)/9*Math.PI,x=(d+p)/2,m=h*(p-d)*1.05;c.box(m,.34,o+1.6,f%2?4674122:5200464,[Math.sin(x)*h,l+Math.cos(x)*h,0],[0,0,-x])}for(const f of[-o/2+2,0,o/2-2])for(let d=0;d<8;d++){const p=-Math.PI/2+d/8*Math.PI;c.box(.25,1,.35,Q.metal2,[Math.sin(p)*h,l+Math.cos(p)*h,f],[0,0,-p])}c.box(a+1,.6,.8,Q.metal2,[0,l+.2,o/2]),c.box(.8,l,.8,Q.yellow,[-a/2+1,l/2,o/2+.1]),c.box(.8,l,.8,Q.yellow,[a/2-1,l/2,o/2+.1]),c.box(2.2,l-1.4,.2,2304549,[a/2-6,(l-1.4)/2+.3,o/2+.2]);for(let f=0;f<8;f++)c.box(1.1,.35,.12,f%2?Q.black:Q.yellow,[-a/2+2+f*2.2,l+.2,o/2+.35]);c.box(3,.15,8,15786928,[0,l-.6,-2]);const u=c.mesh(Yt({side:ei}));return s.add(u),s.add(cn(6,1.6,.2,[-a/2+6.5,l-1.4,o/2-.3])),r.addBuilding(s,{x:t,z:e,rot:i,hw:a/2+1,hd:o/2+1,hp:850,radius:20,name:"AIRCRAFT HANGAR"}),s}function s1(r,t,e,i=0){const n=new Xt;n.position.set(t,0,e),n.rotation.y=i;const s=new Vt;s.box(9,.5,9,Q.concrete2,[0,.25,0]),s.box(7,12,7,Q.concrete,[0,6.2,0]),s.box(7.4,.4,7.4,Q.concrete2,[0,12.3,0]),s.box(5.5,4,5.5,Q.concrete,[0,14.4,0]);for(const f of[-1,1])for(const d of[-1,1])s.box(.24,12,.24,Q.concrete2,[f*3.42,6.2,d*3.42]);for(const f of[3.4,7,9.6])s.box(7.1,.16,7.1,Q.concrete2,[0,f,0]);for(const f of[8.4,10.6])s.box(2.6,.9,.12,2832956,[0,f,3.52]),s.box(2.76,.1,.18,9408644,[0,f+.52,3.54]),s.box(2.76,.1,.18,9408644,[0,f-.52,3.54]),s.box(.12,.9,.12,2832956,[1.4,f,3.52]),s.box(.12,.9,.12,2832956,[-1.4,f,3.52]),s.box(.12,.12,.12,2832956,[3.52,f,0]),s.box(.12,.12,.12,2832956,[-3.52,f,0]);s.box(1.8,2.8,.16,3817534,[0,1.4,3.54]),s.box(2.2,.16,.5,Q.concrete2,[0,2.9,3.62]),s.box(2.4,.55,.12,3029562,[0,3.9,3.6]),s.box(2,.1,.14,Q.white,[0,3.98,3.66]),s.box(9.6,.4,9.6,Q.metal2,[0,16.7,0]),s.box(9.4,.7,9.4,Q.concrete,[0,17.25,0]),s.box(9.4,.7,9.4,Q.metal2,[0,20.15,0]),s.box(9.2,.1,9.2,2830896,[0,17,0]);for(const f of[-1,1])for(const d of[-1,1])s.box(.55,3.6,.55,Q.metal2,[f*4.42,18.7,d*4.42]);for(let f=-2;f<=2;f++){const d=f*1.72;s.box(.14,2.2,.2,Q.metal,[d,18.7,4.5]),s.box(.14,2.2,.2,Q.metal,[d,18.7,-4.5]),s.box(.2,2.2,.14,Q.metal,[4.5,18.7,d]),s.box(.2,2.2,.14,Q.metal,[-4.5,18.7,d])}s.box(2.4,.75,.8,4147271,[0,17.6,2.9]),s.box(1.2,.08,.5,8376575,[0,17.98,2.9]),s.box(1.5,.08,1.5,15786928,[0,20,0]),s.box(9.9,.4,9.9,Q.concrete2,[0,20.6,0]);for(const f of[-1,1])s.box(.12,1,9.5,Q.metal,[f*4.8,21.1,0]),s.box(9.5,1,.12,Q.metal,[0,21.1,f*4.8]);s.cyl(.22,.3,13,6,Q.metal,[0,27,0]),s.cyl(.1,.12,8,5,Q.metal2,[0,36,0]),s.box(3.2,.25,.25,Q.metal,[0,33,0]),s.box(.15,.15,3.2,Q.metal,[0,30.5,0]),s.box(2.4,1.4,2.4,Q.metal2,[0,22.2,-2.2]),s.box(.55,.4,2.4,Q.metal,[0,23.4,-2.2]);const a=14,o=11.6/a,l=.78,c=Math.atan2(11.6,l*a);for(let f=0;f<a;f++){const d=.4+o*(f+.5),p=12.4-f*l;s.box(2.2,.16,.84,Q.metal,[4.7,d,p]),s.box(.07,.95,.07,Q.metal,[5.72,d+.5,p])}s.box(.22,.38,16.1,Q.metal2,[3.66,6.2,7.1],[c,0,0]),s.box(.22,.38,16.1,Q.metal2,[5.74,6.2,7.1],[c,0,0]),s.box(.08,.08,16.1,Q.metal,[5.74,7.2,7.1],[c,0,0]);const h=s.mesh(Yt());n.add(h);for(const[f,d,p]of[[1,0,0],[-1,0,0],[0,1,Math.PI/2],[0,-1,Math.PI/2]]){const x=cn(8.8,2.2,.18,[f*4.5,18.7,d*4.5],[0,p,0]);n.add(x)}const u=new Kt(new ze(1.6,14,7,0,Math.PI*2,0,Math.PI/2.7),new Oe({color:13224120,side:ei,roughness:.6}));return u.rotation.x=-1.1,u.position.set(2.6,22.4,0),n.add(u),r.addBuilding(n,{x:t,z:e,rot:i,hw:5,hd:5,hp:700,radius:12,name:"CONTROL TOWER"}),n}function ih(r,t,e,i=0,n=1){const s=new Xt;s.position.set(t,0,e),s.rotation.y=i,s.scale.setScalar(n);const a=new Vt,o=22,l=14,c=7;a.box(o+2,.5,l+2,Q.concrete2,[0,.25,0]),a.box(o,c,l,6975076,[0,c/2,0]),Js(a,o,l,2.7,c,6581088,{thickness:.3,overhang:.7,gableColor:6975076,ridgeColor:5331023,fasciaColor:10132108,bargeColor:9409416});for(let u=0;u<8;u++){const f=-o/2+1.6+u*2.7;a.box(.1,.05,Math.hypot(l/2,2.7)+.5,4673094,[f,c+1.62,l*.27],[Math.atan2(2.7,l/2),0,0]),a.box(.1,.05,Math.hypot(l/2,2.7)+.5,4673094,[f,c+1.62,-l*.27],[-Math.atan2(2.7,l/2),0,0])}for(let u=0;u<10;u++)a.box(.2,c-.5,.15,5922645,[-o/2+1+u*2.2,c/2,l/2+.05]);for(let u=0;u<2;u++){a.box(4.4,4.4,.18,4080965,[-5.5+u*11,2.4,l/2+.1]);for(let f=0;f<7;f++)a.box(4.2,.1,.22,5857376,[-5.5+u*11,.7+f*.55,l/2+.2]);a.box(4.8,.5,.3,Q.yellow,[-5.5+u*11,4.9,l/2+.12])}a.box(o-2,.8,.2,Q.metal2,[0,5.8,l/2+.1]);for(let u=0;u<4;u++)a.box(1.2,.7,.1,2896693,[-6+u*4,6.2,l/2+.2]);a.box(2.8,3.1,.2,4015172,[o/2-4,1.8,l/2+.15]),a.cyl(.3,.3,5,6,Q.metal,[o/2+.2,4,-3]),a.box(1.4,1.2,1,Q.concrete,[-o/2+3,c-.5,2]),a.box(.14,1.3,5.2,3029562,[o/2+.06,c+1.15,0]),a.box(.16,.14,4.4,Q.white,[o/2+.15,c+1.45,0]),a.box(.16,.14,3.2,Q.white,[o/2+.15,c+1.1,0]);const h=a.mesh(Yt());return s.add(h),s.add(cn(3,1.1,.2,[-o/2-.05,4.2,0],[0,Math.PI/2,0])),r.addBuilding(s,{x:t,z:e,rot:i,hw:(o/2+1)*n,hd:(l/2+1)*n,hp:600,radius:18,name:"HARBOR WAREHOUSE"}),s}function Dr(r,t,e,i=0){const n=new Xt;n.position.set(t,0,e),n.rotation.y=i;const s=new Vt,a=17,o=9,l=4.4;s.box(a+2,.45,o+2,Q.concrete2,[0,.22,0]),s.box(a,l,o,8026216,[0,l/2,0]),Js(s,a,o,3,l,7170904,{thickness:.32,overhang:.5,gableColor:8026216,ridgeColor:5593163,fasciaColor:10131333,bargeColor:10131333});for(let h=0;h<6;h++){const u=-a/2+2+h*2.9;s.box(.09,.05,Math.hypot(o/2,3)+.3,4868930,[u,l+1.65,o*.25],[Math.atan2(3,o/2),0,0]),s.box(.09,.05,Math.hypot(o/2,3)+.3,4868930,[u,l+1.65,-o*.25],[-Math.atan2(3,o/2),0,0])}for(let h=0;h<5;h++)s.box(1.5,1.2,.18,2306612,[-6+h*3,2.4,o/2+.05]),s.box(1.7,.12,.3,Q.white,[-6+h*3,1.7,o/2+.12]),s.box(.12,1.35,.25,2896693,[-6+h*3,2.4,o/2+.13]);s.box(1.5,3,.18,3817534,[0,1.5,o/2+.07]),s.box(2,.2,.8,Q.concrete,[0,.3,o/2+.5]),s.box(1.2,.7,.7,9079676,[a/2-2,l+.8,0]),s.cyl(.16,.16,4,5,Q.metal,[a/2-.6,l+1.6,-3]),s.box(2.2,.5,.7,4869959,[-a/2+2,l+.8,1.5]),s.box(2.2,.16,.6,Q.concrete2,[0,.1,o/2+.8]);for(const h of[-1,1])for(const u of[-2.2,2.2])s.box(.14,1.1,1.3,2306612,[h*(a/2+.02),2.55,u]),s.box(.2,.1,1.55,10329485,[h*(a/2+.03),2.05,u]),s.box(.2,.1,1.55,10329485,[h*(a/2+.03),3.05,u]),s.box(.2,1.2,.1,10329485,[h*(a/2+.03),2.55,u-.7]),s.box(.2,1.2,.1,10329485,[h*(a/2+.03),2.55,u+.7]);s.box(.16,2.7,1.3,3817534,[a/2+.03,1.35,0]),s.box(.9,.12,1.8,4934980,[a/2+.45,3,0]);for(const h of[-1,1])for(const u of[-1,1])s.cyl(.11,.11,4.2,6,5067080,[h*(a/2-.35),2.1,u*(o/2-.2)]);const c=s.mesh(Yt());return n.add(c),r.addBuilding(n,{x:t,z:e,rot:i,hw:a/2+1,hd:o/2+1,hp:450,radius:13,name:"BARRACKS"}),n}function _n(r,t,e,i=0,n=1){const s=new Xt;s.position.set(t,0,e),s.rotation.y=i,s.scale.setScalar(n);const a=new Vt;a.box(4.9,.14,7.9,Q.darkCon,[0,.07,0]),a.box(4.2,2.15,7.2,7039569,[0,1.08,0]);for(let l=0;l<6;l++)a.box(.07,2.05,.07,5659458,[0,1.1,-3.3+l*1.32]);for(const l of[-1,1])for(const c of[-1,1])a.box(.12,2.2,.12,5199166,[l*2.05,1.1,c*3.55]);a.box(4.35,.2,7.35,5593669,[0,2.15,0]),Js(a,4.2,7.2,1.35,2.24,6844495,{ridgeAlongZ:!0,thickness:.16,overhang:.55,gableColor:7039569,ridgeColor:4869948,fascia:!1}),a.box(1.5,1.9,.16,2830119,[0,1,3.62]),a.box(1.66,.12,.22,5659458,[0,2,3.64]),a.box(.12,2,.22,5659458,[-.83,1,3.64]),a.box(.12,2,.22,5659458,[.83,1,3.64]),a.box(2.2,.13,.15,Q.white,[0,1.55,3.73]),a.box(.12,.55,.15,Q.red,[-.35,1.65,3.74]),a.box(.45,.13,.15,Q.red,[-.35,1.65,3.74]),a.box(.35,.55,.2,Q.metal,[2.1,1.4,3.4]);const o=a.mesh(Yt());return s.add(o),r.addBuilding(s,{x:t,z:e,rot:i,hw:2.6*n,hd:4.1*n,hp:120,radius:7,name:"FIELD TENT"}),s}function yn(r,t,e,i=0){const n=new Xt;n.position.set(t,0,e),n.rotation.y=i;const s=new Vt;s.box(5,.4,5,Q.concrete2,[0,.2,0]);for(const o of[-1,1])for(const l of[-1,1])s.box(.32,8,.32,Q.wood,[o*1.7,4,l*1.7]),s.box(.12,.12,4.2,Q.wood,[o*1.7,5.2,0],[0,0,.5]);s.box(4.2,.3,4.2,Q.wood,[0,8,0]),s.box(4,.14,4,Q.metal2,[0,8.2,0]),s.box(4,.2,4,Q.wood,[0,8.25,0]),s.box(3.6,.5,3.6,6053967,[0,8.6,0]),s.box(3.6,.5,3.6,6053967,[0,10.6,0]);for(const o of[-1,1])for(const l of[-1,1])s.box(.22,2.5,.22,5067331,[o*1.68,9.6,l*1.68]);Js(s,4.2,4.2,.95,10.85,5922642,{thickness:.18,overhang:.28,gableOverhang:.12,gableColor:6053967,ridgeColor:4146236,fasciaColor:7040865,bargeColor:7040865});for(let o=0;o<5;o++)for(const l of[-1,1])s.box(.62,.3,.4,Q.sand,[-1.55+o*.78,8.4,l*1.95]),s.box(.4,.3,.62,Q.sand,[l*1.95,8.4,-1.55+o*.78]),s.box(.62,.28,.4,Q.sand,[-1.55+o*.78,8.68,l*1.95]),s.box(.4,.28,.62,Q.sand,[l*1.95,8.68,-1.55+o*.78]);s.box(.15,8,.15,Q.metal,[2.6,4,1.5]);for(let o=0;o<10;o++)s.box(1.3,.12,.25,Q.metal,[2.6,1+o*.72,1.5]);s.box(.1,2.4,.1,Q.metal,[1.8,11,1.8]);const a=s.mesh(Yt());return n.add(a),n.add(cn(2.9,1.3,.15,[0,9.6,1.78])),n.add(cn(.15,1.3,2.9,[1.78,9.6,0])),n.add(cn(2.9,1.3,.15,[0,9.6,-1.78])),n.add(cn(.15,1.3,2.9,[-1.78,9.6,0])),r.addBuilding(n,{x:t,z:e,rot:i,hw:2.8,hd:2.8,hp:240,radius:6,name:"WATCHTOWER"}),n}function Nr(r,t,e,i=0,n=1){const s=new Xt;s.position.set(t,0,e),s.rotation.y=i,s.scale.setScalar(n);const a=new Vt;a.box(5,.6,5,Q.concrete2,[0,.3,0]),a.box(2.2,2.8,2.2,Q.metal2,[0,1.9,0]),a.box(1,1.6,1,6055016,[0,3.9,0]),a.cyl(.16,.22,6.5,7,Q.metal,[0,7.5,0]),a.box(2.2,2.6,.5,4936792,[0,4.1,1.1]),a.box(.6,.5,.7,Q.darkCon,[0,9.2,0]),a.box(5.5,.12,.18,Q.metal,[0,10.2,0]),a.box(.18,.12,3.2,Q.metal,[0,10.2,0]);const o=a.mesh(Yt());s.add(o);const l=new Xt,c=new Vt;return c.add(new ze(2.5,18,9,0,Math.PI*2,0,Math.PI/2.8),12172722,[0,0,0]),c.cyl(.08,.12,2.3,6,Q.metal,[0,-.6,0]),l.add(c.mesh(Yt())),l.position.set(0,10.5,0),l.rotation.x=-1.05,s.add(l),r.radars=r.radars||[],r.radars.push(l),a.box(2.4,.5,.1,Q.yellow,[0,1.5,1.2]),a.box(2.4,.5,.1,Q.red,[0,1.5,-1.2]),r.addBuilding(s,{x:t,z:e,rot:i,hw:3,hd:3,hp:300,radius:8,name:"RADAR STATION"}),s}function bs(r,t,e,i=1){const n=new Xt;n.position.set(t,0,e),n.scale.setScalar(i);const s=new Vt,a=4.2,o=7;s.cyl(a+.6,a+.6,.4,18,Q.concrete2,[0,.2,0]),s.cyl(a,a,o,20,10723988,[0,o/2+.4,0]),s.sphere(a,11052952,[0,o+.3,0],20,[1,.32,1]),s.cyl(a+.12,a+.12,.18,20,6974562,[0,o*.28,0]),s.cyl(a+.12,a+.12,.18,20,6974562,[0,o*.72,0]);for(let c=0;c<18;c++)s.box(1,.6,.1,c%2?Q.yellow:Q.black,[Math.cos(c/18*6.28)*a,5.5,Math.sin(c/18*6.28)*a],[0,-c/18*6.28,0]);for(let c=0;c<12;c++)s.box(.7,.1,.12,6974562,[-a-.02,.8+c*.58,0],[0,0,0]);s.box(.1,7.2,.12,6974562,[-a-.28,4,0]),s.box(.1,7.2,.12,6974562,[-a+.28,4,0]),s.cyl(.28,.28,10,8,8027248,[0,.8,-a-2.5],[Math.PI/2,0,0]),s.cyl(.28,.28,5,8,8027248,[0,.8,-a-7.4]),s.box(1.2,1.2,1.2,Q.metal,[0,.9,-a-7.6]),s.box(2.4,.5,.1,Q.white,[0,6.4,-a-.15]);const l=s.mesh(Yt());return n.add(l),r.addBuilding(n,{x:t,z:e,hw:a+1,hd:a+1,hp:380,radius:10,name:"FUEL DEPOT"}),n}function nh(r,t,e,i=0){const n=new Xt;n.position.set(t,0,e),n.rotation.y=i;const s=new Vt;s.box(6,1,6,Q.concrete2,[0,.5,0]);const a=20;for(const l of[-1,1])for(const c of[-1,1])s.box(.28,a,.28,Q.yellow,[l*1.2,a/2+.5,c*1.2]);for(let l=0;l<8;l++)s.box(2.4,.16,.16,Q.yellow,[0,2+l*2.4,1.2],[0,0,.5]),s.box(2.4,.16,.16,Q.yellow,[0,2+l*2.4,-1.2],[0,0,-.5]),s.box(.16,.16,2.4,Q.yellow,[1.2,2+l*2.4,0],[.5,0,0]),s.box(.16,.16,2.4,Q.yellow,[-1.2,2+l*2.4,0],[-.5,0,0]);s.box(4.2,3,3.4,5200478,[0,a+1.8,0]),s.box(3,1.3,2.4,2897980,[0,a+2.2,1.5]),s.box(1.4,.8,24,Q.yellow,[0,a+4.2,9],[-.13,0,0]),s.box(1,.5,22,3817275,[0,a+4.55,9],[-.13,0,0]),s.box(4,2.2,3,4935497,[0,a+3.5,-3.5]),s.cyl(.06,.06,12,4,2238502,[0,a+1,15],[0,0,0]),s.box(1,.8,1,2896693,[0,a-4.2,18]),s.box(1.6,.2,.2,Q.yellow,[0,a+4,21]),s.box(.2,2,.2,Q.metal,[0,a+5.2,0]);const o=s.mesh(Yt());return n.add(o),r.addBuilding(n,{x:t,z:e,rot:i,hw:4,hd:4,hp:550,radius:12,name:"HARBOR CRANE"}),n}function wi(r,t,e,i,n,s=3,a=!0){const o=new Xt,l=new Vt,c=i-t,h=n-e,u=Math.hypot(c,h),f=Math.atan2(c,h),d=Math.max(2,Math.round(u/.8));for(let x=0;x<s;x++)for(let m=0;m<d;m++){const g=(m+.5)/d,y=t+c*g,M=e+h*g,_=r.groundAt(y,M)+.25+x*.38,E=x%2*.3;l.box(.8,.4,.42,x%2?9602143:8878680,[y+Math.sin(f)*E,_,M+Math.cos(f)*E],[.05,f+(m%3-1)*.08,.04])}const p=l.mesh(Yt());return p.receiveShadow=!0,o.add(p),r.scene.add(o),a&&r.addCollider((t+i)/2,(e+n)/2,.55,u/2,f),o}function r1(r,t,e,i,n=14,s=2.4){for(let a=0;a<n;a++){if(a<s||a>n-s)continue;const o=a/n*Math.PI*2,l=(a+1)/n*Math.PI*2;wi(r,t+Math.cos(o)*i,e+Math.sin(o)*i,t+Math.cos(l)*i,e+Math.sin(l)*i,2,!1)}}function sh(r,t,e,i,n=20,s=0,a=5.5){const o=new Xt;o.position.set(t,0,e),o.rotation.y=s;const l=new Vt;l.box(n,.5,i,Q.concrete,[0,a,0]),l.box(n+.6,.6,.5,Q.concrete2,[0,a-.1,-i/2]),l.box(n+.6,.6,.5,Q.concrete2,[0,a-.1,i/2]);for(let h=0;h<Math.ceil(i/10);h++)for(const u of[-1,1])l.cyl(.55,.65,a+4,8,7039840,[u*n/2-u*1.5,(a-3)/2,-i/2+5+h*10]);for(let h=0;h<Math.ceil(i/5);h++)l.box(n,.08,.1,8223855,[0,a+.3,-i/2+2.5+h*5]);for(let h=0;h<4;h++)l.cyl(.35,.4,.9,8,Q.black,[-n/2+2,a+.7,-i/2+10+h*(i-20)/3]),l.cyl(.35,.4,.9,8,Q.black,[n/2-2,a+.7,-i/2+10+h*(i-20)/3]);for(let h=0;h<3;h++)l.box(2.2,1.6,1.4,h%2?Q.rust:Q.green2,[-n/2+3,a+1.1,2+h*3],[0,.2*h,0]);const c=l.mesh(Yt());return o.add(c),r.scene.add(o),r.addSurface(t,e,n/2,i/2,a+.28,s),o}function a1(r,t,e,i,n,s=5.2){const a=(t+i)/2,o=(e+n)/2,l=Math.hypot(i-t,n-e),c=Math.atan2(i-t,n-e),h=new Xt;h.position.set(a,0,o),h.rotation.y=c;const u=new Vt;u.box(10,.7,l,Q.concrete2,[0,s,0]),u.box(8,.2,l,4934981,[0,s+.45,0]);for(let d=0;d<Math.floor(l/6);d++)u.box(.16,1.1,5.8,Q.metal,[-4.7,s+.95,-l/2+3+d*6]),u.box(.16,1.1,5.8,Q.metal,[4.7,s+.95,-l/2+3+d*6]);for(const d of[-1,1])u.box(.12,.12,l,Q.metal,[d*4.7,s+1.55,0]),u.box(.12,.12,l,Q.metal,[d*4.7,s+.4,0]);for(let d=0;d<Math.floor(l/22)+1;d++){const p=-l/2+8+d*22;for(const x of[-1,1])u.cyl(.7,.9,s+5,8,6974046,[x*3.2,(s-3)/2,p]);u.box(9,.8,1,Q.concrete,[0,s-.2,p])}u.box(10.4,.3,l,5527374,[0,s-.42,0]);const f=u.mesh(Yt());return h.add(f),r.scene.add(h),r.addSurface(a,o,4.7,l/2+1,s+.55,c),r.addCollider(a,o,5.4,l/2,c),h}function ws(r,t,e){const i=new Xt;i.position.set(t,r.groundAt(t,e),e);const n=new Vt;n.cyl(8,8.2,.25,24,Q.concrete2,[0,.16,0]),n.cyl(7.2,7.2,.06,24,7303269,[0,.31,0]),n.box(.6,.06,3.6,Q.white,[-1.6,.35,0]),n.box(.6,.06,3.6,Q.white,[1.6,.35,0]),n.box(3.8,.06,.6,Q.white,[0,.35,0]);for(let a=0;a<8;a++){const o=a/8*Math.PI*2;n.cyl(.16,.16,.2,5,Q.yellow,[Math.cos(o)*7.4,.3,Math.sin(o)*7.4])}const s=n.mesh(Yt());return i.add(s),r.scene.add(i),i}function o1(r,t){const e=new Xt;e.position.set(t.x,0,t.z);const i=r.groundAt(t.x,t.z),n=new Vt;n.cyl(.14,.18,11,8,9080194,[0,i+5.5,0]),n.sphere(.24,13223862,[0,i+11.1,0],6),n.box(.9,.5,.9,Q.concrete2,[0,i+.25,0]),n.box(.1,.1,2.2,2370088,[0,i+8.6,0]);const s=n.mesh(Yt());e.add(s);const a=new Oe({color:4956136,side:ei,roughness:.8}),o=new ci(3.2,1.9,8,4),l=new Kt(o,a);return l.position.set(1.65,i+9.6,0),e.add(l),r.scene.add(e),r.flags=r.flags||{},r.flags[t.id]={group:e,cloth:l,clothMat:a,y:i},e}function nn(r,t,e,i=0){const n=new Xt;n.position.set(t,r.groundAt(t,e),e),n.rotation.y=i;const s=new Vt;let a=0;for(let l=0;l<3;l++){const c=1+l%2*.2;s.box(1.3*c,1,1.3*c,l%2?7232058:5595199,[0,a+.5,0]),s.box(1.34*c,.08,1.34*c,3944994,[0,a+.55,0]),s.box(1.36*c,.1,.1,2761753,[0,a+.7,.62*c]);for(let h=0;h<2;h++)s.box(.1,.5,.05,12169370,[-.35+h*.7,a+.8,.66*c]);a+=1.02}s.box(1.2,1,1.2,5595199,[1.7,.5,.2]),s.box(1.2,1,1.2,7232058,[-1.7,.5,-.1],[0,.3,0]);const o=s.mesh(Yt());return o.castShadow=!0,n.add(o),r.scene.add(n),n}function Za(r,t,e,i=0){const n=new Xt,s=new Vt,a=r.groundAt(t,e);for(let l=0;l<3;l++)s.box(.18,2.4,.18,4868932,[t,a+.85,e],[Math.PI/4,i+l*Math.PI/3,0]);const o=s.mesh(Yt());return n.add(o),r.scene.add(n),n}function Ja(r,t,e,i=0){const n=new Vt,s=r.groundAt(t,e);n.box(2.6,.5,.5,5921618,[t,s+.35,e]),n.box(.35,1.5,.35,5921618,[t-.8,s+.8,e],[0,0,.7]),n.box(.35,1.5,.35,5921618,[t+.8,s+.8,e],[0,0,-.7]),n.box(.35,1.6,.35,6579546,[t,s+.75,e+.2]);const a=n.mesh(Yt());return r.scene.add(a),a}function l1(r,t,e,i=0,n=1){const s=new Xt;s.position.set(t,r.groundAt(t,e),e),s.rotation.y=i,s.scale.setScalar(n);const a=new Vt,o=r.groundAt(t,e);a.cyl(3.2,3.4,3.4,10,10852988,[0,o+1.8,0]),a.cyl(3.6,3.7,.4,10,9208426,[0,o+3.6,0]),a.cone(4.3,3,10,9073732,[0,o+5.2,0]),a.cone(4.4,1.2,10,8087356,[0,o+6.2,0]),a.box(1.4,2.2,.2,4010531,[0,o+1.3,3.35]),a.box(.9,.8,.2,1909792,[1.8,o+2.3,2.8]),a.cyl(.12,.16,4,5,5917234,[-2.3,o+4.8,0]),a.box(2.8,.4,2.8,6971466,[0,o+.2,0]);const l=a.mesh(Yt());return s.add(l),r.scene.add(s),r.addCollider(t,e,3.2*n,3.2*n,i),s}function c1(r,t,e,i=0){const n=new Xt;n.position.set(t,0,e),n.rotation.y=i;const s=r.groundAt(t,e),a=new Vt;for(const l of[-1,1])for(const c of[-1,1])a.cyl(.2,.25,4.5,6,5920069,[l*1.8,s+2.2,c*1.8]);a.box(4.4,.3,4.4,7038031,[0,s+4.5,0]),a.box(3.7,.3,3.7,8024151,[0,s+4.75,0]),a.box(3.7,.45,3.7,8024151,[0,s+6.62,0]);for(const l of[-1,1])for(const c of[-1,1])a.box(.24,1.95,.24,6249030,[l*1.72,s+5.72,c*1.72]);a.box(1.4,.08,1.4,15786928,[0,s+6.5,0]),Js(a,4.3,4.3,.95,s+6.85,5396554,{thickness:.18,overhang:.3,gableOverhang:.12,gableColor:8024151,ridgeColor:4475455,fasciaColor:6711643,bargeColor:6711643}),a.box(.12,.2,3.2,Q.metal,[0,s+4.9,1.9]),a.cyl(.08,.1,5,5,Q.metal,[1.5,s+9.6,1.5]),a.box(.2,.1,.2,Q.red,[1.5,s+12.1,1.5]);const o=a.mesh(Yt());n.add(o);for(const[l,c]of[[0,1],[0,-1],[1,0],[-1,0]])n.add(cn(c?3.3:.12,1.25,c?.12:3.3,[l*1.8,s+5.95,c*1.8]));return r.addBuilding(n,{x:t,z:e,rot:i,hw:3,hd:3,hp:280,radius:8,name:"OBSERVATION POST",collide:!1,ground:!1}),r.addCollider(t,e,2,2,i),n}function h1(r,t,e,i=0){const n=new Xt;n.position.set(t,0,e),n.rotation.set(.12,i,.16);const s=new Vt;s.add(Te(5.5,2.4,22,.7,.4,0),6113850,[0,1.2,0]),s.box(4.4,1.8,8,5588023,[0,2.6,3]),s.box(4,1.4,4,4865074,[0,3.2,3.6]),s.box(.3,3.2,.3,4141866,[0,4.9,3.6]),s.box(3.2,2.2,.3,3813417,[0,2.3,-1]);for(let o=0;o<6;o++)s.box(.14,1.4,.14,6962988,[Math.sin(o)*2,2.6,-4+o*2],[0,0,.4]);s.box(4,.2,2,7158054,[1,1.4,-5],[.4,.2,0]);const a=s.mesh(Yt());return n.add(a),r.scene.add(n),r.addCollider(t,e,3,9,i),n}function u1(r,t,e,i=350,n=44,s=0){const a=document.createElement("canvas");a.width=1024,a.height=128;const o=a.getContext("2d");o.fillStyle="#31332f",o.fillRect(0,0,1024,128);for(let M=0;M<2e3;M++){const _=40+Math.random()*18;o.fillStyle=`rgb(${_},${_},${_-2})`,o.fillRect(Math.random()*1024,Math.random()*128,2,2)}o.strokeStyle="rgba(226,222,198,.85)",o.lineWidth=3,o.setLineDash([34,30]),o.beginPath(),o.moveTo(30,64),o.lineTo(994,64),o.stroke(),o.setLineDash([]),o.strokeStyle="rgba(226,222,198,.75)",o.lineWidth=2;for(let M=0;M<8;M++)o.beginPath(),o.moveTo(34+M*10,16),o.lineTo(34+M*10,52),o.stroke(),o.beginPath(),o.moveTo(34+M*10,112),o.lineTo(34+M*10,76),o.stroke(),o.beginPath(),o.moveTo(990-M*10,16),o.lineTo(990-M*10,52),o.stroke(),o.beginPath(),o.moveTo(990-M*10,112),o.lineTo(990-M*10,76),o.stroke();o.font="bold 58px Arial",o.fillStyle="rgba(230,226,204,.9)",o.textAlign="center",o.fillText("09",110,84),o.save(),o.translate(914,64),o.rotate(Math.PI),o.fillText("27",0,20),o.restore(),o.strokeStyle="rgba(226,222,198,.8)",o.lineWidth=5,o.strokeRect(5,5,1014,118);const l=new Yi(a);l.colorSpace=qe,l.anisotropy=8;const c=new ci(i,n),h=new Oe({map:l,roughness:.85,metalness:.05}),u=new Kt(c,h);u.rotation.x=-Math.PI/2,u.rotation.z=s,u.position.set(t,24.32,e),u.receiveShadow=!0,r.scene.add(u);const f=new Kt(new ci(i*.75,16),new Oe({color:3619121,roughness:.9}));f.rotation.x=-Math.PI/2,f.rotation.z=s,f.position.set(t+22,24.28,e-52),f.receiveShadow=!0,r.scene.add(f);const d=new Kt(new ci(120,34),new Oe({color:3816500,roughness:.9}));d.rotation.x=-Math.PI/2,d.position.set(t+40,24.27,e-62),d.receiveShadow=!0,r.scene.add(d);const p=new ze(.18,5,4),x=new Be({color:16769696}),m=new bn(p,x,80),g=new de;let y=0;for(let M=0;M<18;M++)for(const _ of[-1,1])g.makeTranslation(t-i/2+10+M*(i-20)/17,24.55,e+_*(n/2+1)),m.setMatrixAt(y++,g);return m.count=y,m.instanceMatrix.needsUpdate=!0,m.visible=!1,r.scene.add(m),r.runwayLights=m,u}function d1(r,t,e){const i=[[-14,-8,.3],[16,-2,-.5],[4,18,-.1],[-20,14,.8],[26,20,.2]];for(const[n,s,a]of i)l1(r,t+n,e+s,a,.85+Math.random()*.3);wi(r,t-4,e+30,t+12,e+30,1,!1)}const sa={blue:{uniform:3887976,uniform2:3031892,helmet:3361114,vest:1910573,accent:4956136,patch:2841733},red:{uniform:7225657,uniform2:5714733,helmet:5910827,vest:2760733,accent:15229263,patch:8205098}},rh=[12159592,10120270,8212792,13081206],ah={rifleman:{pack:2764841,band:null,bulk:1},medic:{pack:12567736,band:14211535,bulk:1.05},engineer:{pack:4933172,band:13939798,bulk:1.08},support:{pack:3160109,band:null,bulk:1.2},scout:{pack:3291694,band:9080682,bulk:.92},crew:{pack:2304037,band:null,bulk:.95},pilot:{pack:3095094,band:null,bulk:.95,flight:!0},naval:{pack:2503226,band:null,bulk:1}};function f1(r,t,e,i=1){let n=i;const s=()=>(n=n*16807%2147483647,n/2147483647);for(const a of e)for(let o=0;o<4;o++){const l=.1+s()*.16,c=.08+s()*.14;r.box(l,c,.012,t,[a[0]+(s()-.5)*a[3],a[1]+(s()-.5)*a[4],a[2]],[0,0,(s()-.5)*.5])}}function wu(r,t="rifleman"){const e=sa[r]||sa.blue,i=ah[t]||ah.rifleman,n=rh[Math.floor(Math.random()*rh.length)],s=i.flight,a=s?4016706:e.uniform,o=s?3160884:e.uniform2,l=new Xt,c=Yt({roughness:.82,metalness:.05}),h={rifleman:"RIFLEMAN",medic:"MEDIC",engineer:"ENGINEER",support:"SUPPORT",scout:"SCOUT",crew:"CREW",pilot:"PILOT",naval:"NAVAL"},u=new Vt;u.box(.52,.24,.32,o,[0,.04,0]),u.box(.55,.06,.34,2501158,[0,.16,0]),u.add(new Le(.55,.52,.32,2,2,2),a,[0,.42,0]),u.box(.46,.16,.06,o,[0,.55,-.16]),u.box(.48,.2,.02,e.patch,[0,.36,-.166]),u.box(.5,.34,.07,i.pack===12567736?3818042:i.pack,[0,.44,.19]),u.box(.5,.36,.09,1712160,[0,.42,.21]);for(let _=0;_<3;_++)u.box(.12,.1,.045,3027756,[-.15+_*.15,.3,.265]);u.cyl(.1,.115,.1,7,n,[0,.72,0]),u.sphere(.155,n,[0,.82,-.01],8,[.92,1.04,.96]),u.box(.12,.05,.1,7031608,[0,.75,-.13]),u.box(.07,.028,.02,1643794,[0,.84,-.162]),s?(u.sphere(.185,3819584,[0,.885,.01],8,[1,.85,1.05]),u.box(.24,.08,.12,1581091,[0,.86,-.15]),u.box(.22,.055,.015,6261398,[0,.87,-.215])):(u.sphere(.178,e.helmet,[0,.885,.01],8,[1,.72,1.03]),u.box(.32,.07,.3,e.helmet,[0,.83,.02]),u.box(.2,.06,.12,2304556,[0,.84,-.15]),u.box(.08,.04,.05,3095871,[.06,.84,-.19]),u.box(.04,.2,.04,2237988,[.14,.74,-.05]));const f=i.bulk>1.1?.46:.38;if(u.box(f,.44*i.bulk,.22,i.pack,[0,.45,.29]),u.box(f*.8,.16,.12,2764843,[0,.3,.36]),t==="medic"&&(u.box(.16,.1,.02,12728882,[0,.48,.295]),u.box(.06,.16,.02,12728882,[0,.48,.296]),u.box(.08,.22,.02,15000278,[.22,.42,0])),t==="support"){u.box(.2,.24,.14,4868925,[.22,.36,.2]);for(let _=0;_<3;_++)u.box(.05,.16,.05,10128210,[-.08+_*.08,.36,-.21])}t==="engineer"&&(u.box(.18,.12,.1,6969915,[-.18,.3,.28]),u.box(.12,.18,.02,i.band,[.18,.5,.24])),t==="scout"&&u.box(.3,.1,.03,i.band,[0,.61,.19]),(t==="naval"||t==="crew")&&u.box(.3,.08,.02,e.accent,[0,.58,-.18]),u.box(.1,.12,.02,e.accent,[-.18,.53,-.17]),u.box(.1,.05,.02,15328725,[-.18,.56,-.182]),f1(u,o,[[0,.42,.166,.35,.3],[.18,.3,.165,.15,.2]],9+(r==="red"?3:0));const d=u.mesh(c);d.position.y=.95,l.add(d);function p(_,E){const T=new Vt;T.sphere(.105,a,[0,-.02,0],7),T.add(new Le(.15,.34,.17,2,2,2),a,[_*.012,-.19,0]),T.sphere(.095,o,[_*.015,-.37,0],6),T.add(new Le(.13,.3,.15,2,2,2),a,[_*.015,-.52,-.01]),T.box(.13,.13,.17,2435880,[_*.015,-.69,-.02]),t==="medic"&&T.box(.08,.1,.02,14211535,[_*.08,-.22,-.085]),t==="engineer"&&T.box(.09,.06,.02,13939798,[_*.08,-.24,-.085]),E&&(T.box(.075,.11,.62,2237988,[0,-.7,-.23]),T.box(.055,.07,.3,3225136,[0,-.7+.02,-.62]),T.cyl(.022,.022,.52,6,1645852,[0,-.7+.025,-.95],[Math.PI/2,0,0]),T.cyl(.033,.033,.12,6,2237988,[0,-.7+.025,-1.23],[Math.PI/2,0,0]),T.box(.055,.2,.11,2501416,[0,-.7-.14,-.19],[.35,0,0]),T.box(.06,.12,.25,2896429,[0,-.7+.02,.22]),T.box(.05,.03,.3,1909280,[0,-.7+.075,-.28]),T.box(.045,.09,.05,988179,[0,-.7+.14,-.25]),T.box(.03,.04,.04,7031864,[0,-.7-.01,-.55]),T.box(.1,.06,.04,4869960,[0,-.7+.035,-1.1]));const v=T.mesh(c),S=new Xt;return S.position.set(_*.3,1.47,0),S.add(v),l.add(S),S}const x=p(-1,!1),m=p(1,!0);function g(_){const E=new Vt;E.add(new Le(.19,.4,.2,2,2,2),o,[0,-.2,0]),E.sphere(.11,o,[0,-.42,0],6),E.add(new Le(.17,.38,.18,2,2,2),o,[0,-.6,.01]),E.box(.19,.14,.27,2106399,[0,-.83,-.045]),E.box(.2,.05,.3,1382421,[0,-.9,-.05]),E.box(.17,.08,.14,2764328,[0,-.76,-.1]),t==="support"&&E.box(.13,.12,.03,10128210,[0,-.3,-.11]);const T=E.mesh(c),v=new Xt;return v.position.set(_*.135,.95,0),v.add(T),l.add(v),v}const y=g(-1),M=g(1);return l.userData={team:r,role:t,roleName:h[t]||"RIFLEMAN",torso:d,armL:x,armR:m,legL:y,legR:M,mat:c},l.scale.setScalar(.98),{group:l,torso:d,armL:x,armR:m,legL:y,legR:M,mat:c,team:r,role:t}}function p1(r,t,e,i,n,s=null){const a=sa[r]||sa.blue,o=Yt({roughness:.85,metalness:.03}),l=new Xt,c=[],h=(d,p,x,m,g,y=1,M=1,_=1,E=.3)=>{const T=new Vt;T.add(d,p,[0,0,0],[0,0,0],[y,M,_]);const v=T.mesh(o);return v.position.set(e+x,i+m,n+g),v.userData.radius=E,v.userData.vel=new C((s?s.x:0)+(Math.random()-.5)*3,2+Math.random()*4,(s?s.z:0)+(Math.random()-.5)*3),v.userData.rotVel=new C((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),v.userData.settled=!1,l.add(v),c.push(v),v},u=new Vt;u.add(new Le(.55,.62,.32),a.uniform,[0,.28,0]),u.box(.5,.34,.1,1844258,[0,.3,.16]),u.sphere(.16,11106904,[0,.66,0],7),u.sphere(.18,a.helmet,[0,.71,0],7,[1,.8,1.05]),u.box(.36,.2,.22,2370344,[0,.32,.27]);const f=u.mesh(o);return f.position.set(e,i+.95,n),f.userData.radius=.34,f.userData.vel=new C((s?s.x:0)+(Math.random()-.5)*2,2.4,(s?s.z:0)+(Math.random()-.5)*2),f.userData.rotVel=new C((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5),l.add(f),c.push(f),h(new Le(.16,.68,.17),a.uniform,-.34,1.1,0,1,1,1,.3),h(new Le(.16,.68,.17),a.uniform,.34,1.1,0,1,1,1,.3),h(new Le(.19,.9,.2),a.uniform2,-.14,.45,0,1,1,1,.35),h(new Le(.19,.9,.2),a.uniform2,.14,.45,0,1,1,1,.35),l.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),{group:l,parts:c}}function m1(r){const i=new Xt;i.position.set(-1120,0,-220);const n=new Vt,s=4871002,a=3949643,o=3159610,l=2567216,c=5529187,h=2238250;n.add(Te(58,13,245,.95,.78,0),s,[0,6.5,12]),n.add(Te(30,12,62,.72,.18,0),s,[0,6.2,-145],[0,0,0]),n.add(Te(26,9,34,.58,.15,0),s,[0,5.2,-180]),n.box(58,2.2,280,a,[0,12.4,0]),n.box(8,8,4,s,[0,8.5,138]),n.box(4,4,10,h,[0,9,143]),n.box(44,1.2,16,a,[0,12.9,143]),n.box(40,.35,14,l,[0,13.7,143]),n.box(58.2,1,250,2764852,[0,1.2,10]),n.box(58.2,1.3,246,5923430,[0,3.4,10]),n.box(58.2,.5,246,9124658,[0,.85,10]),n.box(64,1.7,292,o,[0,13.7,-2]),n.box(58,.5,60,o,[0,14.3,-150]),n.box(30,1.4,130,o,[-13,13.9,-55],[0,.13,0]);for(const D of[-1,1]){n.box(2.4,1.2,280,a,[D*32.5,13.2,0]),n.box(.22,1,280,6055016,[D*33.6,14.6,0]);for(let I=0;I<24;I++)n.box(.12,1.4,.12,6055016,[D*33.4,15.2,-133+I*11.5]);n.box(2.6,.3,280,6384238,[D*33.4,15.9,0])}for(const D of[-110,-20,70])n.box(17,.4,20,l,[-10,14.75,D]),n.box(17,.1,.2,9079416,[-10,14.98,D-9.8]),n.box(17,.1,.2,9079416,[-10,14.98,D+9.8]);n.box(17,9,44,c,[23,18.7,-18]),n.box(15,4.5,34,c,[22,25.5,-12]),n.box(10,4,16,c,[20,29.5,-6]),n.box(8,9,8,c,[20,36.5,-4]),n.box(12,.5,20,6976376,[22,30.3,-22]),n.box(10,.5,14,6976376,[21,24.5,2]);for(let D=0;D<7;D++)n.box(.3,.9,2,1715254,[14.55,21.5,-34+D*4.2]);for(let D=0;D<5;D++)n.box(.3,.8,1.8,1715254,[14.55,25.8,-24+D*4.2]);n.box(.4,1.6,12,1386031,[15.05,29.7,4]),n.box(.4,1.4,6,1386031,[15.05,33.5,-4]),n.cyl(.25,.35,17,8,7173239,[20,42,-4]),n.cyl(.15,.2,8,6,5923429,[20,50,-4]),n.box(3.4,.2,.2,9080978,[20,46,-4]),n.box(.2,.2,4,9080978,[20,44,-4]),n.cyl(.9,1.1,1,10,7107446,[-24,15.4,-78]),n.cyl(.16,.2,2.4,6,2764335,[-24,16.6,-79.2],[Math.PI/2,0,0]),n.box(2.4,2,4,5199964,[24,15.6,82]);for(let D=0;D<6;D++)n.cyl(.24,.24,.1,6,2040869,[23.2+D%3*.8,16.4,80.6+Math.floor(D/3)*1.4],[Math.PI/2,0,0]);for(const D of[-1,1]){for(let I=0;I<30;I++)n.box(.08,1,.08,6647153,[D*31.6,15.2,-140+I*9.6]);n.box(.1,.1,286,6647153,[D*31.6,15.7,-2])}n.box(2,5,18,3949643,[-33,10.5,40]),n.box(26,1.2,12,l,[0,13.8,145],[-.12,0,0]),n.box(10,4,.2,4147020,[0,9.5,-196]);for(const D of[-6,6])n.box(1.2,.12,52,2304043,[D,14.65,-120]);for(let D=0;D<3;D++)n.box(42,.08,.08,1382682,[0,14.7,80+D*12]);n.box(13,2.6,.5,5199964,[16,16,-65],[-.38,0,0]),n.box(3.2,1.5,2.2,11835970,[-24,15.55,18]),n.box(2.2,.8,1.6,2830386,[-24,16.6,18]),n.box(.7,.7,.7,1909284,[-25.1,15.1,18]),n.box(.7,.7,.7,1909284,[-23.2,15.1,18]),n.box(1.2,5.5,1.2,5989222,[-27,17.1,96]),n.box(.9,.9,11,7173239,[-27,19.6,91],[.18,0,0]),n.cyl(.12,.12,6,6,2830386,[-27,20.4,85.6]),n.box(1.4,2.6,1.4,3423038,[-27,15.8,96]);for(const D of[-1,1])n.cyl(.34,.42,.8,8,2106663,[D*21,5.2,-132],[Math.PI/2,0,0]),n.box(.7,2.2,.7,3028023,[D*21,3.6,-128]),n.cyl(.28,.28,1.4,7,2238506,[D*25,13.4,112],[Math.PI/2,0,0]);for(let D=0;D<6;D++)n.cyl(.38,.38,1.3,8,14210498,[15.6,17.1,8+D*3.1],[0,0,Math.PI/2]);for(let D=0;D<3;D++)n.box(1,4.2,7.5,1317404,[14,16.4,8+D*9]);for(let D=0;D<3;D++)n.box(.4,.5,8.2,5989222,[13.6,18.6,8+D*9]);n.box(7,2.6,.22,4015433,[0,10.5,-178]);for(let D=0;D<4;D++)n.box(.16,3.2,.16,5133913,[D%2?18:-18,16.6,116+D*7]);const u=n.mesh(Yt());i.add(u);const f=document.createElement("canvas");f.width=256,f.height=1024;const d=f.getContext("2d");d.fillStyle="rgba(0,0,0,0)",d.fillRect(0,0,256,1024),d.strokeStyle="rgba(220,218,200,.85)",d.lineWidth=3,d.setLineDash([26,22]),d.beginPath(),d.moveTo(128,40),d.lineTo(128,930),d.stroke(),d.setLineDash([]),d.strokeStyle="rgba(220,218,200,.7)",d.lineWidth=2;for(let D=0;D<10;D++)d.beginPath(),d.moveTo(62+D*14,20),d.lineTo(62+D*14,80),d.stroke();d.font="bold 74px Arial",d.fillStyle="rgba(225,223,205,.85)",d.textAlign="center",d.fillText("27",128,120),d.lineWidth=4,d.strokeStyle="rgba(225,223,205,.75)",d.strokeRect(84,700,88,240),d.beginPath(),d.moveTo(44,430),d.lineTo(212,430),d.stroke();const p=new Yi(f);p.colorSpace=qe;const x=new Kt(new ci(52,270),new Be({map:p,transparent:!0,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.set(0,14.58,-12),i.add(x);const m=new ze(.18,5,4),g=new Be({color:16765562}),y=new bn(m,g,90),M=new de;let _=0;for(const D of[-1,1])for(let I=0;I<34;I++)M.makeTranslation(D*26,14.9,-140+I*8.3),y.setMatrixAt(_++,M);for(let D=0;D<22;D++)M.makeTranslation(-24+D%2*48,14.9,120-D*3.4),y.setMatrixAt(_++,M);y.count=_,y.instanceMatrix.needsUpdate=!0,y.visible=!1,i.add(y),r.carrierLights=y;const E=new Xt,T=new Vt;T.box(3.6,.18,.18,10528424,[0,0,0]),T.box(.18,.18,3.2,10528424,[0,0,0]),T.box(1,.5,1,7041911,[0,-.3,0]),E.add(T.mesh(Yt())),E.position.set(20,43.5,-4),i.add(E);const v=new Kt(new ze(2.1,16,8,0,Math.PI*2,0,Math.PI/3),new Oe({color:12568e3,side:ei,roughness:.6}));v.rotation.x=-1.2,v.position.set(18,30.6,-26),i.add(v);try{const D=na("blue");D.group.position.set(18,15.95,52),D.group.rotation.y=.35,D.group.scale.setScalar(1),i.add(D.group);const I=na("blue","attack");I.group.position.set(-8,15.95,28),I.group.rotation.y=.35,i.add(I.group);const z=Su("blue");z.group.position.set(18,15.75,-40),z.group.rotation.y=1.2,z.group.scale.setScalar(.9),i.add(z.group),r.carrierRotors=[z.rotor]}catch(D){console.warn("carrier aircraft",D)}const S=[[10,14.56,6],[-6,14.56,90],[24,14.56,4],[-20,14.56,110]],P=[];S.forEach((D,I)=>{const z=wu("blue",I===0?"naval":"crew");z.group.position.set(D[0],D[1],D[2]),z.group.rotation.y=I*1.7,z.group.scale.setScalar(1.08),i.add(z.group),P.push(z)});const R=document.createElement("canvas");R.width=256,R.height=64;const L=R.getContext("2d");L.fillStyle="rgba(30,36,40,1)",L.fillRect(0,0,256,64),L.font="bold 46px Arial",L.fillStyle="#d8d8c8",L.textAlign="center",L.textBaseline="middle",L.fillText("CVN-71",128,34);const F=new Yi(R);F.colorSpace=qe;for(const D of[-1,1]){const I=new Kt(new ci(7,1.75),new Be({map:F}));I.position.set(23+D*8.52,19.2,-18),I.rotation.y=D*Math.PI/2,i.add(I)}return r.scene.add(i),r.addSurface(-1120,-220,31,142,14.56),r.addSurface(-1133,-275,14,65,14.56,.13),r.addSurface(-1120,-77,21,7,13.88),r.addCollider(-1097,-238,8.5,22,0),r.addCollider(-1098,-232,8,17,0),r.addCollider(-1100,-224,5,4,0),{group:i,radar:E,dish:v,crewModels:P,center:{x:-1120,z:-220},deckY:14.56,spawns:{jets:[{x:-1108,z:-110,yaw:0,y:14.56},{x:-1132,z:-125,yaw:0,y:14.56}],helis:[{x:-1104,z:-90,yaw:1.57,y:14.56}],infantry:[{x:-1098,z:-120},{x:-1094,z:-128},{x:-1102,z:-132},{x:-1140,z:-110},{x:-1146,z:-120},{x:-1116,z:-100},{x:-1112,z:-140},{x:-1128,z:-102}]}}}function Kn(r,t,e,i=3,n=600){for(let s=20;s<n;s+=6){const a=r+Math.cos(e)*s,o=t+Math.sin(e)*s;if(Se(a,o)<-i){const l=Math.atan2(r-a,t-o);return{x:a,z:o,yaw:l}}}return{x:r+Math.cos(e)*120,z:t+Math.sin(e)*120,yaw:e}}function g1(r){return r.filter((t,e)=>r.findIndex(i=>Math.hypot(t.x-i.x,t.z-i.z)<3)===e)}function x1(r){const t={};u1(r,0,-430,350,44,0),Ka(r,-150,-512,0),Ka(r,-88,-512,0),Ka(r,-26,-512,0),s1(r,60,-510,0),bs(r,120,-506,1),bs(r,158,-508,.8),Nr(r,208,-460,0,.9),Dr(r,185,-514,Math.PI),ws(r,205,-372),wi(r,-210,-455,-180,-455,2,!1),wi(r,130,-392,170,-392,2,!1);const e=na("red");e.group.position.set(75,24,-497),e.group.rotation.y=1.65,e.group.scale.setScalar(.92),r.scene.add(e.group),r.scene.add(nn(r,-205,-450,.4).clone?new Xt:new Xt),t.A={infantry:[{x:-185,z:-476},{x:-125,z:-478},{x:-55,z:-478},{x:15,z:-477},{x:95,z:-470},{x:165,z:-452},{x:-200,z:-438},{x:120,z:-402},{x:30,z:-402},{x:-150,z:-455}],jets:[{x:-145,z:-430,yaw:-Math.PI/2},{x:-105,z:-430,yaw:-Math.PI/2}],helis:[{x:205,z:-372,yaw:0}],tanks:[{x:-205,z:-366,yaw:-Math.PI/2},{x:-160,z:-366,yaw:-Math.PI/2}],apcs:[{x:-105,z:-366,yaw:-Math.PI/2}],trucks:[{x:-45,z:-366,yaw:-Math.PI/2},{x:10,z:-366,yaw:-Math.PI/2}],buggies:[{x:65,z:-366,yaw:-Math.PI/2}],boats:[]},_n(r,-930,108,.1),_n(r,-898,104,-.05),_n(r,-862,108,.08),_n(r,-828,112,-.1),_n(r,-906,172,.2),_n(r,-862,176,-.2),yn(r,-956,188,.2),yn(r,-798,188,-.2),Nr(r,-802,94,.4,.75),bs(r,-952,138,.65),ws(r,-812,200),nn(r,-936,138,.5),nn(r,-860,142,-.3),wi(r,-960,222,-820,222,2,!1),wi(r,-944,70,-912,70,2,!1),Ja(r,-948,240,.3),Ja(r,-820,240,-.4),Za(r,-900,246,.2),Za(r,-860,250,.6);const i=Kn(-880,220,Math.PI/2,3,300),n=Kn(-930,230,Math.PI/2,3,300);t.B={infantry:[{x:-900,z:145},{x:-870,z:150},{x:-840,z:140},{x:-920,z:130},{x:-880,z:190},{x:-940,z:165},{x:-820,z:160},{x:-900,z:60},{x:-850,z:62}],jets:[],helis:[{x:-812,z:200,yaw:.4}],tanks:[{x:-900,z:68,yaw:0}],apcs:[{x:-940,z:80,yaw:0}],trucks:[{x:-870,z:200,yaw:Math.PI},{x:-915,z:196,yaw:Math.PI}],buggies:[{x:-840,z:196,yaw:Math.PI}],boats:[i,{x:n.x-22,z:n.z+12,yaw:n.yaw}]},ih(r,318,356,0),ih(r,326,425,0),Dr(r,182,350,Math.PI),nh(r,208,476,.5),nh(r,296,480,-.4),sh(r,250,560,170,20,0,5.5),sh(r,320,566,100,12,.35,5.5),bs(r,160,450,.8),nn(r,300,318,.3),nn(r,340,470,-.2),wi(r,214,470,214,500,2,!1),yn(r,160,410,.2),ws(r,180,470);const s=$a();s.position.set(336,7,320),s.rotation.y=.1,r.scene.add(s);const a=$a();a.position.set(336,7,314),a.rotation.y=.1,r.scene.add(a);const o=$a();o.position.set(330,9.5,317),o.rotation.y=.1,r.scene.add(o),r.addCollider(333,317,4,6,.1);const l=Kn(250,620,Math.PI/2,3.5,500),c=Kn(320,640,Math.PI/2,3.5,500);t.C={infantry:[{x:245,z:452},{x:280,z:440},{x:306,z:420},{x:220,z:400},{x:250,z:360},{x:275,z:500},{x:190,z:380},{x:340,z:440},{x:230,z:380}],jets:[],helis:[{x:180,z:470,yaw:0}],tanks:[{x:150,z:330,yaw:Math.PI/2}],apcs:[{x:190,z:318,yaw:Math.PI/2}],trucks:[{x:228,z:330,yaw:Math.PI/2},{x:260,z:322,yaw:Math.PI/2}],buggies:[{x:290,z:325,yaw:Math.PI/2}],boats:[l,{x:c.x+18,z:c.z+8,yaw:c.yaw}]},Dr(r,418,118,0),Dr(r,502,120,0),yn(r,372,4,0),yn(r,532,4,0),yn(r,372,154,Math.PI),yn(r,532,154,Math.PI),Nr(r,468,20,0,.9),bs(r,512,68,.75),ws(r,380,148),wi(r,400,4,400,40,2,!1),wi(r,400,40,380,58,2,!1),wi(r,510,150,510,120,2,!1),nn(r,450,40,.2),nn(r,482,44,-.4),r1(r,452,80,40,16,2.2),t.D={infantry:[{x:430,z:86},{x:462,z:96},{x:476,z:62},{x:408,z:92},{x:505,z:84},{x:440,z:46},{x:490,z:142},{x:420,z:140},{x:460,z:120}],jets:[],helis:[{x:380,z:148,yaw:.3}],tanks:[{x:482,z:138,yaw:Math.PI},{x:518,z:96,yaw:Math.PI}],apcs:[{x:446,z:140,yaw:Math.PI}],trucks:[{x:424,z:150,yaw:Math.PI},{x:398,z:120,yaw:Math.PI}],buggies:[{x:392,z:98,yaw:Math.PI}],boats:[]},c1(r,430,812,.3),Nr(r,466,786,.8,.55),_n(r,394,852,.1,.8),nn(r,452,844,.6),wi(r,404,838,404,820,2,!1),ws(r,382,806),h1(r,490,872,.5);const h=Kn(430,880,Math.PI/2,3,400),u=Kn(370,900,Math.PI/2,3,400);t.E={infantry:[{x:420,z:838},{x:446,z:830},{x:400,z:822},{x:454,z:812},{x:410,z:860},{x:438,z:865},{x:470,z:820},{x:390,z:838}],jets:[],helis:[{x:382,z:806,yaw:.2}],tanks:[],apcs:[],trucks:[],buggies:[],boats:[h,{x:u.x-10,z:u.z+6,yaw:u.yaw}]};const f=m1(r);t.F={infantry:f.spawns.infantry.map(x=>({x:x.x,z:x.z})),jets:f.spawns.jets.map(x=>({...x})),helis:f.spawns.helis.map(x=>({...x})),tanks:[],apcs:[],trucks:[],buggies:[],boats:[]},r.carrier=f,a1(r,300,560,402,752,4.8);const d=[{x:250,z:440},{x:282,z:510},{x:300,z:560},{x:350,z:660},{x:402,z:752},{x:428,z:806}];r.roadPaths.push({name:"reef-bridge",points:d,bridge:!0}),d1(r,-290,220),Ja(r,-150,330,.4),Za(r,-170,340,.2);for(const x of r.capturePoints)o1(r,x);const p=bu("blue");p.group.position.set(355,0,620),p.group.rotation.y=-2.2,p.group.scale.setScalar(.9),r.scene.add(p.group);for(const x of Object.keys(t)){const m=t[x];for(const g of["infantry","jets","helis","tanks","apcs","trucks","buggies","boats"])m[g]||(m[g]=[]),m[g]=g1(m[g])}r.spawns=t,r.carrierDeck=f.deckY}const Wi=Qt/2;function v1(r=512){const t=document.createElement("canvas");t.width=t.height=r;const e=t.getContext("2d"),i=e.createImageData(r,r),n=i.data;for(let a=0;a<r;a++)for(let o=0;o<r;o++){const l=o/r*Qt-Wi,c=a/r*Qt-Wi,h=ct((Se(l,c)+24)/64,0,1)*255,u=(a*r+o)*4;n[u]=h,n[u+1]=h,n[u+2]=h,n[u+3]=255}e.putImageData(i,0,0);const s=new Yi(t);return s.wrapS=s.wrapT=Pi,s.minFilter=ii,s.magFilter=ii,{texture:s,canvas:t}}function _1(r,t){const e=document.createElement("canvas");e.width=e.height=r;const i=e.getContext("2d"),n=i.createImageData(r,r),s=n.data;for(let o=0;o<r;o++)for(let l=0;l<r;l++){const c=l/r*Qt-Wi,h=o/r*Qt-Wi,u=Se(c,h);let f,d,p;if(u<-.8){const m=ct(-u/24,0,1);f=St(48,8,m),d=St(136,36,m),p=St(142,55,m);const g=1-wn(.3,5,-u);f=St(f,86,g*.22),d=St(d,196,g*.3),p=St(p,194,g*.3)}else{const m=Ks(c*.012,h*.012,2,9),g=1-ct((Se(c+5,h+5)-u)*.028,-.18,.18);u<2.4?(f=208,d=192,p=148):u<40?(f=St(76,62,m),d=St(104,86,m),p=St(58,49,m)):u<62?(f=91,d=93,p=70):(f=112,d=107,p=90),f*=g,d*=g,p*=g,u>3&&u<9&&(f=St(f,190,.25),d=St(d,178,.25),p=St(p,140,.25));const y=Qt/r,M=Se(c-y,h),_=Se(c,h-y);for(let E=10;E<70;E+=10)if(u>=E&&(M<E||_<E)||u<E&&(M>=E||_>=E)){f=St(f,228,.2),d=St(d,220,.2),p=St(p,188,.2);break}u>2.4&&u<7&&Ks(c*.03+11,h*.03-7,2,5)>.58&&(f=St(f,116,.35),d=St(d,150,.35),p=St(p,112,.35))}const x=(o*r+l)*4;s[x]=f,s[x+1]=d,s[x+2]=p,s[x+3]=255}i.putImageData(n,0,0);const a=(o,l)=>[(o+Wi)/Qt*r,(l+Wi)/Qt*r];for(const o of t)i.beginPath(),o.points.forEach((l,c)=>{const h=a(l.x,l.z);c?i.lineTo(h[0],h[1]):i.moveTo(h[0],h[1])}),i.strokeStyle=o.bridge?"rgba(200,190,160,.6)":"rgba(206,196,160,.5)",i.lineWidth=o.bridge?2:1.4,i.stroke();try{const l=i.getImageData(0,0,r,r).data,c=i.createImageData(r,r),h=c.data;for(let u=1;u<r-1;u++)for(let f=1;f<r-1;f++){const d=(u*r+f)*4;if(l[d]+l[d+1]+l[d+2]<250){const x=l[d+4]+l[d+5]+l[d+6],m=l[d+r*4]+l[d+r*4+1]+l[d+r*4+2];x>300||m>300?(h[d]=150,h[d+1]=210,h[d+2]=205,h[d+3]=255):(h[d]=30,h[d+1]=70,h[d+2]=80,h[d+3]=255)}else h[d]=l[d],h[d+1]=l[d+1],h[d+2]=l[d+2],h[d+3]=255}i.putImageData(c,0,0)}catch{}return e}const y1=`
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
}`,M1=`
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
  col = mix(col, uFogColor, smoothstep(900.0, 2600.0, length(cameraPosition - vWorld))*0.85);
  gl_FragColor = vec4(col, 1.0);
}`,S1="varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",b1=`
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
}`;class w1{constructor(t,e,i="high",n=()=>{}){this.scene=t,this.renderer=e,this.quality=i,this.colliders=[],this.surfaces=[],this.buildings=[],this.capturePoints=$c.map(s=>({...s,owner:s.start,progress:s.start==="neutral"?0:100,contested:!1})),this.spawns={},this.roadPaths=[],this.timeOfDay=8.2,this.weather="clear",this.rain=null,this.waterUniforms=null,this.sunDir=new C(.5,.7,.3).normalize(),this.tmp=new C,this.extraLights=[],this.onProgress=n,this.flakCooldown=0,this.ready=this.build(t)}async build(t){const e=this.onProgress;e(.08,"SHAPING TERRAIN"),this.buildSky(),await Zn(),e(.16,"FLOODING OCEAN"),this.buildTerrain(),this.buildWater(),await Zn(),e(.3,"CONNECTING ROADS"),this.buildRoads(),await Zn(),e(.42,"PLANTING VEGETATION"),this.buildVegetation(),await Zn(),e(.52,"CONSTRUCTING BASES"),x1(this),await Zn(),e(.72,"PREPARING TACTICAL MAP"),this.buildMap(),await Zn(),e(.86,"CALIBRATING WEATHER"),this.buildWeather(),this.setTime(8.2),this.setWeather("clear"),e(.95,"SYSTEMS READY")}buildSky(){const t=this.scene;this.skyUniforms={uTop:{value:new Lt(1789299)},uHorizon:{value:new Lt(12176850)},uSun:{value:new C(.5,.6,.3)},uSunColor:{value:new Lt(16773327)},uNight:{value:0},uStorm:{value:0}};const e=new Oi({uniforms:this.skyUniforms,vertexShader:S1,fragmentShader:b1,side:li,depthWrite:!1});this.sky=new Kt(new ze(2600,32,16),e),this.sky.renderOrder=-10,t.add(this.sky);const i=eh(256,256,(a,o,l)=>{a.clearRect(0,0,o,l);for(let c=0;c<90;c++){const h=Math.random()*o,u=Math.random()*l,f=10+Math.random()*34,d=a.createRadialGradient(h,u,0,h,u,f);d.addColorStop(0,"rgba(255,255,255,0.16)"),d.addColorStop(.6,"rgba(255,255,255,0.06)"),d.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=d,a.beginPath(),a.arc(h,u,f,0,7),a.fill()}});i.wrapS=i.wrapT=rs,this.cloudMat=new Be({map:i,transparent:!0,depthWrite:!1,opacity:.85,side:ei,color:16777215});const n=new ci(5600,5600);this.clouds=new Kt(n,this.cloudMat),this.clouds.rotation.x=-Math.PI/2,this.clouds.position.y=520,this.clouds.renderOrder=-8,this.cloudTex=i,t.add(this.clouds),this.hemi=new Bf(12375782,6971461,.85),t.add(this.hemi),this.sun=new Hf(16770751,2.3),this.sun.castShadow=!0;const s=this.quality;this.sun.shadow.mapSize.set(s==="low"?1024:2048,s==="low"?1024:2048),this.sun.shadow.camera.left=-95,this.sun.shadow.camera.right=95,this.sun.shadow.camera.top=95,this.sun.shadow.camera.bottom=-95,this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=460,this.sun.shadow.bias=-45e-5,this.sun.shadow.normalBias=.05,t.add(this.sun),t.add(this.sun.target),this.ambient=new Wf(6058886,.22),t.add(this.ambient),t.fog=new ll(11059400,85e-5),this.fogColor=new Lt(11059400)}setTime(t){this.timeOfDay=(t%24+24)%24;const e=(this.timeOfDay-6)/12*Math.PI,i=Math.sin(e)*1.05,n=new C(Math.cos(e)*.92,Math.max(i,-.15),.32+Math.sin(e)*.15).normalize();this.sunDir.copy(n),this.sun.position.copy(n).multiplyScalar(260),this.sun.target.position.set(0,0,0);const s=wn(-.12,.18,n.y),a=1-s;wn(0,.45,1-Math.abs(n.y-.1)*4);const o=new Lt().setHSL(St(.09,.13,wn(.05,.5,n.y)),St(.75,.42,s),St(.58,.92,s));this.sun.color.copy(o),this.sun.intensity=2.5*s+.05,this.hemi.intensity=.85*s+.12,this.hemi.color.setHSL(.57,.25,St(.18,.72,s)),this.ambient.intensity=.1+.16*s;const l=new Lt().setHSL(.58,.48,St(.03,.3,s)),c=new Lt().setHSL(St(.08,.52,s),St(.55,.22,s),St(.11,.73,s));this.skyUniforms.uTop.value.copy(l),this.skyUniforms.uHorizon.value.copy(c),this.skyUniforms.uSun.value.copy(n),this.skyUniforms.uSunColor.value.copy(o),this.skyUniforms.uNight.value=a,this.fogColor.copy(c).lerp(new Lt(10467522),.5),this.scene.fog.color.copy(this.fogColor),this.cloudMat&&(this.cloudMat.color.copy(new Lt(16777215)).multiplyScalar(.3+.7*s),this.cloudMat.opacity=.2+.6*s),this.waterUniforms&&(this.waterUniforms.uSunDir.value.copy(n),this.waterUniforms.uSunColor.value.copy(o),this.waterUniforms.uNight.value=a,this.waterUniforms.uSky.value.copy(c).lerp(l,.5),this.waterUniforms.uFogColor.value.copy(this.fogColor)),this.hemi&&(this.scene.background=null),this.night=a,this.runwayLights&&(this.runwayLights.visible=a>.25),this.carrierLights&&(this.carrierLights.visible=a>.2)}buildTerrain(){const t=this.quality,e=t==="low"?150:t==="medium"?200:t==="ultra"?300:250,i=new ci(Qt,Qt,e,e);i.rotateX(-Math.PI/2);const n=i.attributes.position,s=new Float32Array(n.count*3),a=new Lt,o=3;for(let h=0;h<n.count;h++){const u=n.getX(h),f=n.getZ(h),d=Se(u,f);n.setY(h,d);const p=Se(u-o,f),x=Se(u+o,f),m=Se(u,f-o),g=Se(u,f+o),y=Math.min(1,Math.hypot(x-p,g-m)/(2*o)*1.2);a.copy(Yx(d,y,u,f)),s[h*3]=a.r,s[h*3+1]=a.g,s[h*3+2]=a.b}i.setAttribute("color",new Fe(s,3)),i.computeVertexNormals();const l=eh(128,128,(h,u,f)=>{for(let d=0;d<f;d++)for(let p=0;p<u;p++){const x=205+Math.random()*50;h.fillStyle=`rgb(${x},${x},${x})`,h.fillRect(p,d,1,1)}},150),c=new Oe({vertexColors:!0,map:l,roughness:.95,metalness:.02});this.terrain=new Kt(i,c),this.terrain.receiveShadow=!0,this.terrain.name="terrain",this.scene.add(this.terrain)}buildWater(){const t=v1(512);this.depthMap=t;const e=new ci(7200,7200,this.quality==="low"?80:180,this.quality==="low"?80:180);e.rotateX(-Math.PI/2);const i={uTime:{value:0},uSunDir:{value:this.sunDir.clone()},uSunColor:{value:new Lt(16770751)},uDeep:{value:new Lt(403252)},uShallow:{value:new Lt(1802112)},uSky:{value:new Lt(12176850)},uFogColor:{value:this.fogColor.clone()},uDepth:{value:t.texture},uNight:{value:0},uStorm:{value:0}};this.waterUniforms=i;const n=new Oi({uniforms:i,vertexShader:y1,fragmentShader:M1});this.water=new Kt(e,n),this.water.position.y=.15,this.water.renderOrder=1,this.scene.add(this.water)}buildRoads(){const t=[{name:"north-east",pts:[[0,-370],[60,-310],[120,-250],[180,-190],[280,-110],[370,-25],[450,70]]},{name:"east-south",pts:[[450,70],[438,150],[400,240],[340,330],[275,405]]},{name:"central",pts:[[0,-360],[-25,-270],[-5,-160],[15,-40],[55,90],[115,220],[180,330],[245,415]]},{name:"landing",pts:[[-880,130],[-820,170],[-800,230]]}];this.roadPaths=[];const e=new Oe({color:4145208,roughness:.94,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-2}),i=new Be({color:11052170,transparent:!0,opacity:.55});for(const n of t){const s=new Jh(n.pts.map(x=>new C(x[0],0,x[1]))),a=100,o=3.8,l=[],c=[],h=[],u=[];for(let x=0;x<=a;x++){const m=x/a,g=s.getPoint(m),y=s.getTangent(m),M=-y.z,_=y.x,E=Se(g.x+M*o,g.z+_*o)+.16,T=Se(g.x-M*o,g.z-_*o)+.16,v=(E+T)/2;if(l.push(g.x+M*o,E,g.z+_*o,g.x-M*o,T,g.z-_*o),c.push(0,m*24,1,m*24),u.push({x:g.x,z:g.z,y:v}),x<a){const S=x*2;h.push(S,S+1,S+2,S+1,S+3,S+2)}}const f=new Pe;f.setAttribute("position",new xe(l,3)),f.setAttribute("uv",new xe(c,2)),f.setIndex(h),f.computeVertexNormals();const d=new Kt(f,e);d.receiveShadow=!0,this.scene.add(d);const p=[];for(let x=0;x<u.length-2;x+=3){const m=u[x],g=u[x+1],y=g.x-m.x,M=g.z-m.z,_=Math.hypot(y,M)||1;if(_<.5)continue;const E=-M/_*.12,T=y/_*.12;p.push(m.x-E,m.y+.04,m.z-T,m.x+E,m.y+.04,m.z+T,g.x+E,g.y+.04,g.z+T,g.x-E,g.y+.04,g.z-T)}if(p.length){const x=new Pe;x.setAttribute("position",new xe(p,3)),x.setIndex(p.length/3>65535?[]:Array.from({length:p.length/12},(m,g)=>[g*4,g*4+1,g*4+2,g*4,g*4+2,g*4+3]).flat()),x.computeVertexNormals(),this.scene.add(new Kt(x,i))}this.roadPaths.push({name:n.name,points:s.getPoints(150).map(x=>({x:x.x,z:x.z}))})}}buildVegetation(){const t=(()=>{let S=4242;return()=>(S=S*16807%2147483647,S/2147483647)})(),e=i1(),i=this.quality==="low"?300:520,n=new Oe({color:6967863,roughness:1,vertexColors:!1}),s=new Oe({color:4747063,roughness:.9,side:ei}),a=new bn(e.trunk,n,i),o=new bn(e.leaves,s,i),l=new de,c=new vi,h=new C,u=new C,f=new C(0,1,0);let d=0,p=0;for(;d<i&&p++<8e3;){const S=(t()-.5)*2250,P=(t()-.5)*2250,R=Se(S,P);if(R<2.5||R>52||this.nearRoad(S,P,7)||this.nearBase(S,P,46))continue;const L=.68+t()*.85;u.set(S,R-.1,P),c.setFromAxisAngle(f,t()*6.28),h.set(L,L*(.9+t()*.25),L),l.compose(u,c,h),a.setMatrixAt(d,l),o.setMatrixAt(d,l),d++}a.count=d,o.count=d,a.instanceMatrix.needsUpdate=!0,o.instanceMatrix.needsUpdate=!0,a.castShadow=this.quality!=="low",o.castShadow=this.quality==="ultra",this.scene.add(a),this.scene.add(o),this.palms={trunks:a,leaves:o};const x=n1(),m=new Oe({color:7171168,roughness:1,vertexColors:!1}),g=new bn(x,m,260);for(d=0,p=0;d<260&&p++<5e3;){const S=(t()-.5)*2350,P=(t()-.5)*2350,R=Se(S,P);if(R<.5||R>66)continue;const L=.7+t()*2.8;u.set(S,R,P),c.setFromAxisAngle(f,t()*6.28),h.set(L,L*(.5+t()*.6),L*(.8+t()*.5)),l.compose(u,c,h),g.setMatrixAt(d++,l)}g.count=d,g.instanceMatrix.needsUpdate=!0,g.castShadow=!1,g.receiveShadow=!0,this.scene.add(g);const y=new pl(.6,0),M=new Oe({color:4875830,roughness:1,flatShading:!0}),_=new bn(y,M,800);for(d=0,p=0;d<800&&p++<1e4;){const S=(t()-.5)*2250,P=(t()-.5)*2250,R=Se(S,P);if(R<2||R>45||this.nearRoad(S,P,3))continue;const L=.5+t()*1.2;u.set(S,R+.2,P),c.setFromAxisAngle(f,t()*6.28),h.set(L,L*(.6+t()*.8),L),l.compose(u,c,h),_.setMatrixAt(d++,l)}_.count=d,_.instanceMatrix.needsUpdate=!0,this.scene.add(_);const E=new Oe({color:11889247,roughness:.9,flatShading:!0}),T=new la(.6,1.8,5),v=new bn(T,E,200);for(d=0,p=0;d<200&&p++<6e3;){const S=430+(t()-.5)*420,P=820+(t()-.5)*330,R=Se(S,P);if(R>-.8||R<-8)continue;const L=.6+t()*2;u.set(S,R+.6,P),c.setFromAxisAngle(f,t()*6.28),h.set(L,L,L),l.compose(u,c,h),v.setMatrixAt(d++,l)}v.count=d,v.instanceMatrix.needsUpdate=!0,this.scene.add(v)}buildMap(){this.mapCanvas=_1(640,this.roadPaths),this.mapTexture=new Yi(this.mapCanvas),this.mapTexture.colorSpace=qe}buildWeather(){const e=new Pe,i=new Float32Array(2200*3);for(let s=0;s<2200;s++)i[s*3]=(Math.random()-.5)*90,i[s*3+1]=Math.random()*50,i[s*3+2]=(Math.random()-.5)*90;e.setAttribute("position",new Fe(i,3));const n=new qh({color:10468810,size:.32,transparent:!0,opacity:.5,depthWrite:!1,sizeAttenuation:!0});this.rain=new Yh(e,n),this.rain.frustumCulled=!1,this.rain.visible=!1,this.scene.add(this.rain),this.wind=0}setWeather(t){this.weather=t;const e=this.scene.fog,o=t==="rain"?{fog:.0016,sun:.55,hemi:.75,rain:1,storm:0,wind:3}:t==="fog"?{fog:.0045,sun:.5,hemi:.85,rain:0,storm:.2,wind:1}:t==="storm"?{fog:.003,sun:.26,hemi:.55,rain:2,storm:1,wind:8}:{fog:85e-5,sun:1,hemi:1,rain:0,storm:0,wind:0};e.density=o.fog,this.weatherSun=o.sun,this.weatherHemi=o.hemi,this.rain&&(this.rain.visible=o.rain>0,this.rain.material.opacity=o.rain===2?.7:.42,this.rain.material.size=o.rain===2?.24:.3),this.skyUniforms&&(this.skyUniforms.uStorm.value=o.storm),this.waterUniforms&&(this.waterUniforms.uStorm.value=o.storm),this.cloudMat&&(this.cloudMat.opacity=(this.cloudMat.opacity||.5)*(t==="clear"?1:1.25)),this.stormLevel=o.storm,this.wind=o.wind,this.applyWeatherLight()}applyWeatherLight(){this.sun&&(this.sun.intensity*=this.weatherSun||1),this.hemi&&(this.hemi.intensity*=this.weatherHemi||1)}addCollider(t,e,i,n,s=0){this.colliders.push({x:t,z:e,hw:i,hd:n,rot:s,cos:Math.cos(-s),sin:Math.sin(-s)})}addSurface(t,e,i,n,s,a=0){this.surfaces.push({x:t,z:e,hw:i,hd:n,y:s,rot:a,cos:Math.cos(-a),sin:Math.sin(-a)})}surfaceAt(t,e){for(const i of this.surfaces){const n=t-i.x,s=e-i.z,a=n*i.cos-s*i.sin,o=n*i.sin+s*i.cos;if(Math.abs(a)<i.hw&&Math.abs(o)<i.hd)return i.y}return null}groundAt(t,e){const i=Se(t,e),n=this.surfaceAt(t,e);return n!==null?Math.max(i,n):i}resolveCollision(t,e){for(const i of this.colliders){const n=t.x-i.x,s=t.z-i.z,a=n*i.cos-s*i.sin,o=n*i.sin+s*i.cos,l=ct(a,-i.hw,i.hw),c=ct(o,-i.hd,i.hd);let h=a-l,u=o-c,f=Math.hypot(h,u);if(f<e){f<.001&&(h=1,u=0,f=1);const d=(e-f)/f,p=h*i.cos+u*i.sin,x=-h*i.sin+u*i.cos;t.x+=p*d,t.z+=x*d}}return t}nearBase(t,e,i){for(const n of $c)if(Math.hypot(t-n.x,e-n.z)<n.r+i)return!0;return!1}nearRoad(t,e,i){for(const n of this.roadPaths)for(let s=0;s<n.points.length;s+=2){const a=n.points[s];if(Math.abs(t-a.x)<i+2&&Math.abs(e-a.z)<i+2&&Math.hypot(t-a.x,e-a.z)<i)return!0}return!1}addBuilding(t,e={}){if(t.position.y===0&&e.ground!==!1){const n=e.x??t.position.x,s=e.z??t.position.z;t.position.y=this.groundAt(n,s)}const i={group:t,hp:e.hp||500,maxHp:e.hp||500,destroyed:!1,x:e.x||0,z:e.z||0,radius:e.radius||14,name:e.name||"STRUCTURE",materials:[],fire:null};return t.traverse(n=>{n.isMesh&&n.material&&i.materials.push(n.material)}),this.buildings.push(i),e.collide!==!1&&this.addCollider(e.x,e.z,e.hw||6,e.hd||6,e.rot||0),this.scene.add(t),i}damageBuilding(t,e){if(t.destroyed)return!1;t.hp-=e;const i=ct(t.hp/t.maxHp,0,1);for(const n of t.materials)n.color&&n.color.setScalar(.35+.65*i);if(t.hp<=0){t.destroyed=!0,t.hp=0,t.group.rotation.z+=(Math.random()-.5)*.06,t.group.position.y-=.4;for(const n of t.materials)n.color&&n.color.setHex(2302752);return!0}return!1}nearestBuilding(t,e,i=30){let n=null,s=i*i;for(const a of this.buildings){if(a.destroyed)continue;const o=(a.x-t)**2+(a.z-e)**2;o<s&&(s=o,n=a)}return n}update(t,e,i,n){if(this.sky&&n&&this.sky.position.copy(n.position),this.clouds&&n&&(this.clouds.position.x=n.position.x,this.clouds.position.z=n.position.z),this.waterUniforms&&(this.waterUniforms.uTime.value=e),this.cloudTex&&(this.cloudTex.offset.x=e*9e-4%1,this.cloudTex.offset.y=e*4e-4%1),i&&this.sun&&(this.sun.position.copy(i).addScaledVector(this.sunDir,210),this.sun.target.position.copy(i),this.sun.target.updateMatrixWorld()),this.rain&&this.rain.visible&&n){const s=this.rain.geometry.attributes.position.array,a=s.length/3,o=this.weather==="storm"?65:40;for(let l=0;l<a;l++)s[l*3+1]-=t*o,s[l*3]+=t*(this.wind||0)*.4,s[l*3+1]<-4&&(s[l*3]=(Math.random()-.5)*90,s[l*3+1]=42+Math.random()*20,s[l*3+2]=(Math.random()-.5)*90);this.rain.geometry.attributes.position.needsUpdate=!0,this.rain.position.set(n.position.x,0,n.position.z)}if(this.dynamicLights)for(const s of this.dynamicLights)s.userData.blink&&(s.material.opacity=Math.sin(e*3+s.userData.phase)>.4?1:.15)}setQuality(t){if(this.quality=t,this.sun){const e=t==="low"?1024:2048;this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.sun.castShadow=t!=="low"}}mapPoint(t,e,i){return[(t+Wi)/Qt*i,(e+Wi)/Qt*i]}}function Zn(){return new Promise(r=>setTimeout(r,0))}const T1=new C;function Tu(){const r=document.createElement("canvas");r.width=r.height=64;const t=r.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Yi(r)}const E1=`
attribute float size; attribute vec3 pcolor; attribute float alpha;
varying vec3 vColor; varying float vAlpha;
void main(){
  vColor = pcolor; vAlpha = alpha;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = size * (420.0 / max(1.0, -mv.z));
  gl_Position = projectionMatrix * mv;
}`,A1=`
uniform sampler2D map;
varying vec3 vColor; varying float vAlpha;
void main(){
  vec4 t = texture2D(map, gl_PointCoord);
  if(t.a < .01) discard;
  gl_FragColor = vec4(vColor, t.a * vAlpha);
}`;class oh{constructor(t,e,i=!1){this.max=e,this.items=[],this.geo=new Pe,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.siz=new Float32Array(e),this.alp=new Float32Array(e),this.geo.setAttribute("position",new Fe(this.pos,3).setUsage(jn)),this.geo.setAttribute("pcolor",new Fe(this.col,3).setUsage(jn)),this.geo.setAttribute("size",new Fe(this.siz,1).setUsage(jn)),this.geo.setAttribute("alpha",new Fe(this.alp,1).setUsage(jn));const n=new Oi({uniforms:{map:{value:Tu()}},vertexShader:E1,fragmentShader:A1,transparent:!0,depthWrite:!1,blending:i?an:is});this.points=new Yh(this.geo,n),this.points.frustumCulled=!1,this.points.renderOrder=6,t.add(this.points)}spawn(t,e,i,n,s,a,o,l,c,h=0,u=.98){this.items.length>=this.max&&this.items.shift(),this.items.push({x:t,y:e,z:i,vx:n,vy:s,vz:a,size:o,color:l,life:c,maxLife:c,grow:h,drag:u})}update(t){const e=this.items;for(let n=e.length-1;n>=0;n--){const s=e[n];if(s.life-=t,s.life<=0){e.splice(n,1);continue}s.vy+=s.grow*.35*t,s.vx*=s.drag,s.vy*=s.drag,s.vz*=s.drag,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.size+=s.grow*t}const i=e.length;for(let n=0;n<i;n++){const s=e[n];this.pos[n*3]=s.x,this.pos[n*3+1]=s.y,this.pos[n*3+2]=s.z,this.col[n*3]=s.color.r,this.col[n*3+1]=s.color.g,this.col[n*3+2]=s.color.b,this.siz[n]=Math.max(.05,s.size),this.alp[n]=Math.max(0,Math.min(1,s.life/s.maxLife*.85))}this.geo.setDrawRange(0,i),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.pcolor.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0,this.geo.attributes.alpha.needsUpdate=!0}}class R1{constructor(t){this.scene=t,this.smokePool=new oh(t,420,!1),this.firePool=new oh(t,320,!0),this.tracers=[];const e=new Pe;this.tracerPos=new Float32Array(320*3),this.tracerCol=new Float32Array(320*3),e.setAttribute("position",new Fe(this.tracerPos,3).setUsage(jn)),e.setAttribute("color",new Fe(this.tracerCol,3).setUsage(jn)),this.tracerGeo=e,this.tracerLines=new jd(e,new Xh({vertexColors:!0,transparent:!0,opacity:.9,blending:an,depthWrite:!1})),this.tracerLines.frustumCulled=!1,t.add(this.tracerLines),this.flashes=[];const i=Tu();for(let s=0;s<10;s++){const a=new Hs({map:i,color:16761962,transparent:!0,blending:an,depthWrite:!1,opacity:0}),o=new Jr(a);o.scale.setScalar(1),o.visible=!1,t.add(o),this.flashes.push({sp:o,life:0})}this.bulletPool=[],this.skids=[];const n=new ci(1,1);n.rotateX(-Math.PI/2);for(let s=0;s<64;s++){const a=new Be({color:1907480,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),o=new Kt(n,a);o.visible=!1,o.renderOrder=2,t.add(o),this.skids.push({mesh:o,life:0,max:1})}this.skidIdx=0,this.bloodMarks=[];for(let s=0;s<48;s++){const a=new Be({color:7155494,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),o=new Kt(n,a);o.visible=!1,o.renderOrder=3,t.add(o),this.bloodMarks.push({mesh:o,life:0,max:1})}this.bloodIdx=0;for(let s=0;s<90;s++){const a=new Hs({map:i,color:16773296,transparent:!0,blending:an,depthWrite:!1,opacity:0}),o=new Jr(a);o.scale.setScalar(.16),o.visible=!1,o.renderOrder=7,t.add(o),this.bulletPool.push({sp:o,busy:!1})}this.bulletCursor=0,this.waves=[];for(let s=0;s<6;s++){const a=new Kt(new ml(.6,1,28),new Be({color:16764565,transparent:!0,opacity:0,side:ei,depthWrite:!1,blending:an}));a.rotation.x=-Math.PI/2,a.visible=!1,t.add(a),this.waves.push({mesh:a,life:0,max:1,scale:1})}this.lights=[];for(let s=0;s<4;s++){const a=new cu(16751178,0,60,2);t.add(a),this.lights.push({light:a,life:0,max:1})}this.decals=[];for(let s=0;s<40;s++){const a=new Kt(new ci(.45,.45),new Be({color:1118481,transparent:!0,opacity:0,depthWrite:!1}));a.visible=!1,t.add(a),this.decals.push({mesh:a,life:0})}this.decalIndex=0}tracer(t,e,i=16764040){const n=T1.copy(e).sub(t),s=n.length();if(s<.01)return;n.multiplyScalar(1/s);let a=this.bulletPool.find(l=>!l.busy);if(!a){const l=this.tracers.shift();l?.head&&(l.head.sp.visible=!1,l.head.busy=!1,a=l.head)}if(!a)return;a.busy=!0,a.sp.visible=!0,a.sp.material.color.setHex(i),a.sp.material.opacity=1,a.sp.position.copy(t),a.sp.scale.setScalar(.18);const o=ct(s*16,160,760);this.tracers.push({a:t.clone(),b:e.clone(),dir:n.clone(),dist:s,travelled:0,speed:o,life:Math.min(1.2,s/o+.075),color:new Lt(i),head:a})}muzzle(t,e,i=1){const n=this.flashes.find(s=>s.life<=0)||this.flashes[0];n.life=.06,n.max=.06,n.sp.position.copy(t),n.sp.visible=!0,n.sp.scale.setScalar(.9*i),n.sp.material.opacity=1}smoke(t,e=1,i=1.4,n=9145220){const s=new Lt(n);s.offsetHSL(0,0,(Math.random()-.5)*.1),this.smokePool.spawn(t.x+J(-.3,.3),t.y,t.z+J(-.3,.3),J(-.4,.4),J(.4,1.2),J(-.4,.4),e*1.4,s,i*J(.8,1.3),e*1.1,.97)}fire(t,e=1){const i=new Lt().setHSL(J(.03,.1),1,J(.5,.66));this.firePool.spawn(t.x,t.y,t.z,J(-.6,.6),J(1.4,3),J(-.6,.6),e*.8,i,J(.25,.55),e*1.4,.96)}dust(t,e=1,i=11114354){const n=new Lt(i);this.smokePool.spawn(t.x,t.y+.1,t.z,J(-1.4,1.4),J(.6,2.4),J(-1.4,1.4),e*.7,n,J(.5,1.1),e*1.4,.94)}sparks(t,e=8,i=16759654){for(let n=0;n<e;n++){const s=new Lt(i);this.firePool.spawn(t.x,t.y,t.z,J(-5,5),J(1,6),J(-5,5),J(.08,.2),s,J(.2,.5),-.2,.96)}}blood(t,e=null){const i=e==="blue"?new Lt(4157352):e==="red"?new Lt(10236712):new Lt(7557192);for(let n=0;n<4;n++)this.smokePool.spawn(t.x+J(-.18,.18),t.y+J(-.15,.15),t.z+J(-.18,.18),J(-.5,.5),J(.2,1.1),J(-.5,.5),J(.16,.3),i,J(.7,1.4),J(.3,.6),.985)}skid(t,e=0,i=.55,n=3.2){const s=this.skids[this.skidIdx%this.skids.length];this.skidIdx++,s&&(s.life=26,s.max=26,s.mesh.visible=!0,s.mesh.position.set(t.x,t.y+.03,t.z),s.mesh.rotation.set(0,e,0),s.mesh.scale.set(i,1,n),s.mesh.material.opacity=.62)}bloodMark(t,e=null,i=1){const n=this.bloodMarks[this.bloodIdx%this.bloodMarks.length];this.bloodIdx++,n&&(n.life=34,n.max=34,n.mesh.visible=!0,n.mesh.position.set(t.x,t.y+.04,t.z),n.mesh.rotation.set(0,J(0,6.28),0),n.mesh.scale.setScalar(J(.7,1.5)*i),n.mesh.material.color.setHex(e==="blue"?3104140:e==="red"?9054754:7155494),n.mesh.material.opacity=.72)}explosion(t,e=1,i=!1){const n=Math.floor(14*e);for(let o=0;o<n;o++){const l=new Lt().setHSL(J(.02,.12),1,J(.5,.7));this.firePool.spawn(t.x+J(-1,1)*e,t.y+J(0,1.4)*e,t.z+J(-1,1)*e,J(-4,4)*e,J(2,9)*e,J(-4,4)*e,J(.6,1.6)*e,l,J(.3,.8),e*1.5,.93)}for(let o=0;o<n;o++)this.smokePool.spawn(t.x+J(-1.5,1.5)*e,t.y+J(.2,2)*e,t.z+J(-1.5,1.5)*e,J(-1.5,1.5),J(1.6,4),J(-1.5,1.5),J(1.2,2.4)*e,new Lt(i?14148834:4012854),J(1.4,3),e*1.2,.96);this.sparks(t,Math.floor(10*e));const s=this.waves.find(o=>o.life<=0)||this.waves[0];s.life=.55,s.max=.55,s.scale=e*10,s.mesh.position.copy(t),s.mesh.position.y+=.2,s.mesh.visible=!0;const a=this.lights.find(o=>o.life<=0)||this.lights[0];a.life=.4,a.max=.4,a.light.position.copy(t),a.light.position.y+=2,a.light.intensity=40*e,this.shake=Math.min(1,(this.shake||0)+.25*e)}impact(t,e,i="ground"){i==="ground"?this.dust(t,.6):i==="metal"?this.sparks(t,5,16769184):this.dust(t,.4,10197132)}decal(t,e){const i=this.decals[this.decalIndex++%this.decals.length];i.life=14,i.mesh.visible=!0,i.mesh.material.opacity=.75,i.mesh.position.copy(t).addScaledVector(e,.05),i.mesh.lookAt(t.clone().add(e))}update(t){this.smokePool.update(t),this.firePool.update(t);for(const i of this.skids)i.life<=0||(i.life-=t,i.mesh.material.opacity=Math.max(0,i.life/i.max*.62),i.life<=0&&(i.mesh.visible=!1));for(const i of this.bloodMarks)i.life<=0||(i.life-=t,i.mesh.material.opacity=Math.max(0,i.life/i.max*.72),i.life<=0&&(i.mesh.visible=!1));for(let i=this.tracers.length-1;i>=0;i--){const n=this.tracers[i];n.life-=t,n.travelled=Math.min(n.dist,n.travelled+n.speed*t),n.head&&n.travelled<n.dist+1&&(n.head.sp.position.copy(n.a).addScaledVector(n.dir,n.travelled),n.head.sp.scale.setScalar(.14+.1*Math.min(1,n.speed/760))),n.life<=0&&(n.head&&(n.head.busy=!1,n.head.sp.visible=!1),this.tracers.splice(i,1))}const e=Math.min(this.tracers.length,160);for(let i=0;i<e;i++){const n=this.tracers[i],s=i*6,a=n.travelled,o=Math.max(0,a-7);this.tracerPos[s]=n.a.x+n.dir.x*o,this.tracerPos[s+1]=n.a.y+n.dir.y*o,this.tracerPos[s+2]=n.a.z+n.dir.z*o,this.tracerPos[s+3]=n.a.x+n.dir.x*a,this.tracerPos[s+4]=n.a.y+n.dir.y*a,this.tracerPos[s+5]=n.a.z+n.dir.z*a,this.tracerCol[s]=n.color.r,this.tracerCol[s+1]=n.color.g,this.tracerCol[s+2]=n.color.b,this.tracerCol[s+3]=n.color.r*1.5,this.tracerCol[s+4]=n.color.g*1.5,this.tracerCol[s+5]=n.color.b*1.5}this.tracerGeo.setDrawRange(0,e*2),this.tracerGeo.attributes.position.needsUpdate=!0,this.tracerGeo.attributes.color.needsUpdate=!0;for(const i of this.flashes)i.life>0&&(i.life-=t,i.sp.material.opacity=Math.max(0,i.life/i.max),i.sp.scale.setScalar(.8+(1-i.life/i.max)*1.2),i.life<=0&&(i.sp.visible=!1));for(const i of this.waves)if(i.life>0){i.life-=t;const n=1-i.life/i.max;i.mesh.scale.setScalar(.4+n*i.scale),i.mesh.material.opacity=(1-n)*.55,i.life<=0&&(i.mesh.visible=!1)}for(const i of this.lights)i.life>0&&(i.life-=t,i.light.intensity=Math.max(0,i.life/i.max)*45,i.life<=0&&(i.light.intensity=0));for(const i of this.decals)i.life>0&&(i.life-=t,i.life<2&&(i.mesh.material.opacity=i.life/2*.75),i.life<=0&&(i.mesh.visible=!1));this.shake=Math.max(0,(this.shake||0)-t*2.2)}}class C1{constructor(){this.ctx=null,this.ready=!1,this.master=null,this.musicGain=null,this.sfx=null,this.vol=.8,this.musicVol=.35,this.radioOn=!0,this.engine=null,this.rotor=null,this.ambience=null,this.lastFoot=0,this.lastRadio=0,this.phrases=["Вижу противника, квадрат два-семь.","Цель захвачена. Держим позицию.","Нужна поддержка у гавани.","Танк противника на восточном направлении.","Вертушка заходит с юга.","Перезарядка, прикройте меня!","Авианосец на связи, курс прежний.","Раненый боец, нужен медик.","Противник на точке Чарли.","Огонь по готовности.","Отходим к побережью."],this.phraseIdx=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.vol,this.master.connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.gain.value=1,this.sfx.connect(this.master),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicVol*.55,this.musicGain.connect(this.master),this.ready=!0,this.makeNoise(),this.startAmbience(),this.startMusic(),this.setVolumes(this.vol,this.musicVol)}catch(t){console.warn("audio init failed",t)}}setVolumes(t,e){this.vol=t,this.musicVol=e,this.master&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05),this.musicGain&&this.musicGain.gain.setTargetAtTime(e*.5,this.ctx.currentTime,.1)}makeNoise(){const t=this.ctx.sampleRate*2,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=e.getChannelData(0);for(let n=0;n<t;n++)i[n]=Math.random()*2-1;this.noise=e}noiseSource(t=!0){const e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=t,e}startAmbience(){if(!this.ctx)return;const t=this.noiseSource(),e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=380;const i=this.ctx.createGain();i.gain.value=.06;const n=this.ctx.createOscillator();n.frequency.value=.11;const s=this.ctx.createGain();s.gain.value=.035,n.connect(s),s.connect(i.gain),t.connect(e),e.connect(i),i.connect(this.master),t.start(),n.start();const a=this.noiseSource(),o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=520,o.Q.value=.4;const l=this.ctx.createGain();l.gain.value=.018,a.connect(o),o.connect(l),l.connect(this.master),a.start(),this.ambience={ocean:i,wind:l}}startMusic(){if(!this.ctx)return;const t=this.ctx.createOscillator();t.type="sine",t.frequency.value=55;const e=this.ctx.createOscillator();e.type="sine",e.frequency.value=82.5;const i=this.ctx.createOscillator();i.type="triangle",i.frequency.value=110,i.detune.value=7;const n=this.ctx.createGain();n.gain.value=.045;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=420,t.connect(s),e.connect(s),i.connect(s),s.connect(n),n.connect(this.musicGain),t.start(),e.start(),i.start();const a=this.ctx.createOscillator();a.frequency.value=.07;const o=this.ctx.createGain();o.gain.value=.02,a.connect(o),o.connect(n.gain),a.start(),this.musicNodes={o1:t,o2:e,o3:i,g:n}}setMusicDuck(t){this.musicGain&&this.musicGain.gain.setTargetAtTime(this.musicVol*.5*t,this.ctx.currentTime,.5)}gun(t,e=1,i=!1){if(!this.ready)return;const n=this.ctx.currentTime,s=this.noiseSource(!1),a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=i?500:1200,a.Q.value=i?1.5:.7;const o=this.ctx.createGain();if(o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(.22*e,n+.004),o.gain.exponentialRampToValueAtTime(.001,n+(i?.35:.12)),s.connect(a),a.connect(o),o.connect(this.sfx),s.start(n),s.stop(n+.4),!i){const l=this.ctx.createOscillator();l.type="square",l.frequency.setValueAtTime(140,n),l.frequency.exponentialRampToValueAtTime(50,n+.07);const c=this.ctx.createGain();c.gain.setValueAtTime(.08*e,n),c.gain.exponentialRampToValueAtTime(.001,n+.08),l.connect(c),c.connect(this.sfx),l.start(n),l.stop(n+.09)}}boom(t,e=1){if(!this.ready)return;const i=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(90,i),n.frequency.exponentialRampToValueAtTime(24,i+.8);const s=this.ctx.createGain();s.gain.setValueAtTime(.5*e,i),s.gain.exponentialRampToValueAtTime(.001,i+1.2),n.connect(s),s.connect(this.sfx),n.start(i),n.stop(i+1.2);const a=this.noiseSource(!1),o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=900;const l=this.ctx.createGain();l.gain.setValueAtTime(.5*e,i),l.gain.exponentialRampToValueAtTime(.001,i+1.4),a.connect(o),o.connect(l),l.connect(this.sfx),a.start(i),a.stop(i+1.5)}explosion(t=0){const e=Math.max(.05,Math.min(1,1-t/500));this.boom(null,e)}footstep(){if(!this.ready)return;const t=this.ctx.currentTime;if(t-this.lastFoot<.25)return;this.lastFoot=t;const e=this.noiseSource(!1),i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=260+Math.random()*140;const n=this.ctx.createGain();n.gain.setValueAtTime(.12,t),n.gain.exponentialRampToValueAtTime(.001,t+.09),e.connect(i),i.connect(n),n.connect(this.sfx),e.start(t),e.stop(t+.12)}click(){if(!this.ready)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="square",e.frequency.value=780;const i=this.ctx.createGain();i.gain.setValueAtTime(.03,t),i.gain.exponentialRampToValueAtTime(.001,t+.04),e.connect(i),i.connect(this.sfx),e.start(t),e.stop(t+.05)}reload(){if(!this.ready)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const i=this.ctx.createOscillator();i.type="square",i.frequency.value=220+e*90;const n=this.ctx.createGain();n.gain.setValueAtTime(.04,t+e*.16),n.gain.exponentialRampToValueAtTime(.001,t+e*.16+.07),i.connect(n),n.connect(this.sfx),i.start(t+e*.16),i.stop(t+e*.16+.08)}}hit(t=!1){if(!this.ready)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="sine",i.frequency.value=t?880:520;const n=this.ctx.createGain();n.gain.setValueAtTime(.07,e),n.gain.exponentialRampToValueAtTime(.001,e+.12),i.connect(n),n.connect(this.sfx),i.start(e),i.stop(e+.13)}alarm(){if(!this.ready)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=620;const n=this.ctx.createGain();n.gain.setValueAtTime(.05,t+e*.18),n.gain.exponentialRampToValueAtTime(.001,t+e*.18+.14),i.connect(n),n.connect(this.sfx),i.start(t+e*.18),i.stop(t+e*.18+.15)}}setEngine(t,e,i){if(!this.ready)return;if(!this.engine){const a=this.ctx.createOscillator();a.type="sawtooth",a.frequency.value=40;const o=this.ctx.createOscillator();o.type="square",o.frequency.value=20;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=240;const c=this.ctx.createGain();c.gain.value=0,a.connect(l),o.connect(l),l.connect(c),c.connect(this.sfx),a.start(),o.start(),this.engine={o:a,o2:o,lp:l,g:c,kind:null}}if(!t){this.engine.g.gain.setTargetAtTime(0,this.ctx.currentTime,.15),this.engine.kind=null;return}if(this.engine.kind!==t){this.engine.kind=t;const a=t==="tank"?34:t==="truck"?52:t==="jet"?180:t==="heli"?70:60;this.engine.o.frequency.setTargetAtTime(a,this.ctx.currentTime,.2),this.engine.o2.frequency.setTargetAtTime(a/2,this.ctx.currentTime,.2)}const n=this.ctx.currentTime,s=.045+Math.abs(e)*.07+i*.03;this.engine.g.gain.setTargetAtTime(s,n,.12),this.engine.o.frequency.setTargetAtTime((this.engine.kind==="jet"?160:45)+i*(this.engine.kind==="jet"?260:70),n,.2),this.engine.lp.frequency.setTargetAtTime(220+i*500,n,.2)}stopEngine(){this.engine&&(this.engine.g.gain.setTargetAtTime(0,this.ctx.currentTime,.2),this.engine.kind=null)}setRotor(t,e=1){if(this.ready){if(t&&!this.rotor){const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.value=11;const n=this.ctx.createOscillator();n.type="sine",n.frequency.value=22;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=300;const a=this.ctx.createGain();a.gain.value=0,i.connect(s),n.connect(s),s.connect(a),a.connect(this.sfx),i.start(),n.start(),this.rotor={o:i,o2:n,g:a}}this.rotor&&(this.rotor.g.gain.setTargetAtTime(t?.06*e:0,this.ctx.currentTime,.2),this.rotor.o.frequency.setTargetAtTime(9+e*5,this.ctx.currentTime,.3))}}radio(t=!1){if(!this.ready||!this.radioOn)return;const e=this.ctx.currentTime;if(!t&&e-this.lastRadio<9)return;this.lastRadio=e;const i=this.noiseSource(!1),n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1800,n.Q.value=2;const s=this.ctx.createGain();if(s.gain.setValueAtTime(.03,e),s.gain.exponentialRampToValueAtTime(.001,e+.25),i.connect(n),n.connect(s),s.connect(this.sfx),i.start(e),i.stop(e+.3),"speechSynthesis"in window)try{const a=new SpeechSynthesisUtterance(this.phrases[this.phraseIdx++%this.phrases.length]);a.lang="ru-RU",a.volume=Math.min(.4,this.vol*.45),a.rate=1.15,a.pitch=.75,speechSynthesis.speak(a)}catch{}}radioText(){return this.phrases[this.phraseIdx%this.phrases.length]}}const Qa=r=>document.getElementById(r),Ts={blue:"#4b9fe8",red:"#e8614f",neutral:"#9aa6a6"};class P1{constructor(t){this.game=t,this.el={};for(const e of["blue-tickets","red-tickets","blue-flags","red-flags","blue-fill","red-fill","match-timer","match-mode","capture-hud","cap-name","cap-fill","cap-status","cap-blue","cap-red","killfeed","objective-text","objective-sub","radio-feed","hp-fill","hp-val","stam-fill","weapon-block","w-name","w-mag","w-reserve","w-mode","vehicle-block","v-name","v-speed","v-hp","v-alt","v-alt-wrap","v-hint","interact","interact-text","notify","capture-toast","toast-title","toast-sub","spectate","replay-banner","replay-time","perf-fps","perf-ms","perf-dev","crosshair","vehicle-reticle","hud-team","hud-name","hud-role","squad-size","role-tag","mini-grid","minimap","tac-map","tac-objectives","tac-blue","tac-red","tac-vehicle-count","tac-selected","perf","lock-target","lock-name","igla-hud","igla-ammo","igla-state","v-cm"])this.el[e]=Qa(e);this.mini=this.el.minimap.getContext("2d"),this.tac=this.el["tac-map"].getContext("2d"),this.tacZoom=1,this.hudT=0,this.miniT=0,this.tacT=0,this.kills=[],this.radios=[],this.toastT=0,this.notifyT=0,this.hitT=0,this.objectiveRows=""}setPerf(t,e,i){this.el["perf-fps"].textContent=t,this.el["perf-fps"].style.color=t>=50?"#65c88a":t>=30?"#e9b95a":"#e8614f",this.el["perf-ms"].textContent=e,this.el["perf-dev"].textContent=i||"AUTO"}kill(t,e,i,n,s,a){const o=`<b class="${e}">${t}</b>`,l=`<b class="${n}">${i}</b>`,c=`<div class="kf" ${a?'style="border-left-color:#e9b95a"':""}>${o} <span style="color:#5d7078">▸ ${s}</span> ${l}</div>`;this.kills.unshift({html:c,t:this.game.time}),this.kills.length>6&&this.kills.pop(),this.el.killfeed.innerHTML=this.kills.map(h=>h.html).join("")}radio(t){this.radios.unshift({text:t,t:this.game.time}),this.radios.length>4&&this.radios.pop(),this.el["radio-feed"].innerHTML=this.radios.map(e=>`<div class="radio-msg">${e.text}</div>`).join("")}notify(t,e=2.2){this.el.notify.textContent=t,this.el.notify.classList.add("show"),this.notifyT=e}toast(t,e){this.el["toast-title"].textContent=`${t} ${e==="neutral"?"NEUTRALIZED":"CAPTURED"}`,this.el["toast-sub"].textContent=e==="neutral"?"CAPTURE POINT CONTESTED":e==="blue"?"BLUE FEDERATION":"RED COALITION",this.el["toast-sub"].style.color=Ts[e]||"#e9b95a",this.el["capture-toast"].classList.remove("hidden"),this.toastT=3}hit(t=!1){const e=Qa("hitmarker");if(!e)return;e.classList.add(t?"kill":"hit");const i=Qa("crosshair-hit");i&&(i.style.opacity="1",setTimeout(()=>i.style.opacity="0",90)),setTimeout(()=>e.classList.remove("hit","kill"),130)}update(t){const e=this.game,i=e.player,n=e.match;if(this.hudT-=t,this.miniT-=t,this.tacT-=t,this.toastT>0&&(this.toastT-=t,this.toastT<=0&&this.el["capture-toast"].classList.add("hidden")),this.notifyT>0&&(this.notifyT-=t,this.notifyT<=0&&this.el.notify.classList.remove("show")),this.hudT>0){this.drawMinimap(t);return}if(this.hudT=.1,n){this.el["blue-tickets"].textContent=Math.max(0,Math.ceil(n.blueTickets)),this.el["red-tickets"].textContent=Math.max(0,Math.ceil(n.redTickets));const a=e.capturePoints.filter(l=>e.captureState[l.id].owner==="blue").length,o=e.capturePoints.filter(l=>e.captureState[l.id].owner==="red").length;this.el["blue-flags"].textContent=a,this.el["red-flags"].textContent=o,this.el["blue-fill"].style.width=ct(n.blueTickets/n.startTickets*100,0,100)+"%",this.el["red-fill"].style.width=ct(n.redTickets/n.startTickets*100,0,100)+"%",this.el["match-timer"].textContent=Fs(e.matchTime),this.el["match-mode"].textContent=n.mode==="sandbox"?"SANDBOX":n.mode==="testing"?"TEST RANGE":"CONQUEST"}if(i){const a=i.health<35;this.el["hp-fill"].style.width=ct(i.health,0,100)+"%",this.el["hp-fill"].parentElement.classList.toggle("low",a),this.el["hp-val"].textContent=Math.max(0,Math.ceil(i.health)),this.el["stam-fill"].style.width=ct(i.stamina,0,100)+"%",this.el["hud-team"].className="dot-mini "+(i.team==="red"?"red":""),this.el["hud-name"].textContent=i.name,this.el["hud-role"].textContent=(i.role||"rifleman").toUpperCase(),this.el["squad-size"].textContent="SQUAD "+(i.squadSize||1),this.el["role-tag"].textContent=(i.role||"rifleman").toUpperCase();const o=(d=>d.charAt(0).toUpperCase()+d.slice(1))(i.role||"rifleman");this.el["hud-role"].textContent=o,this.el["role-tag"].textContent=o;const l=i.inVehicle;if(this.el["weapon-block"].classList.toggle("hidden",!!l),this.el["vehicle-block"].classList.toggle("hidden",!l),this.el.crosshair.style.opacity=l?"0":"1",this.el["vehicle-reticle"].classList.toggle("hidden",!l||i.inVehicle.type==="jet"||i.inVehicle.type==="heli"||i.inVehicle.type==="boat"),!l)this.el["w-name"].textContent=i.weaponName||"AR-14 CARBINE",this.el["w-mag"].textContent=i.ammo??0,this.el["w-reserve"].textContent=i.reserve??0,this.el["w-mode"].textContent=i.reloading?"RELOADING":i.aiming?"SEMI · ADS":"AUTO",this.el["weapon-block"].classList.toggle("reloading",!!i.reloading),this.el.crosshair.classList.toggle("ads",!!i.aiming);else{const d=l;this.el["v-name"].textContent=d.name,this.el["v-speed"].textContent=Math.round(Math.abs(d.speed)*3.6),this.el["v-hp"].textContent=Math.max(0,Math.ceil(d.hp/d.maxHp*100));const p=Math.max(0,Math.round(d.pos.y));this.el["v-alt"].textContent=p,this.el["v-alt-wrap"].style.display=d.type==="jet"||d.type==="heli"?"flex":"none",this.el["v-hint"].textContent=e.touchEnabled?d.type==="jet"?"STICK PITCH/ROLL · THR UP/DOWN · GEAR":d.type==="heli"?"THR UP/DOWN · STICK STEER · CAM":d.type==="boat"?"STICK THROTTLE · FIRE BUTTON":"STICK THROTTLE · FIRE BUTTON · CAM":d.type==="jet"?"W/S PITCH · A/D ROLL · SHIFT THROTTLE · L GEAR":d.type==="heli"?"SPACE/CTRL COLLECTIVE · W/S FORWARD · A/D TURN":d.type==="boat"?"W/S THROTTLE · A/D STEER · LMB FIRE":"W/S THROTTLE · A/D STEER · MOUSE AIM · LMB FIRE";const x=d.type==="jet"||d.type==="heli";if(this.el["v-cm"].classList.toggle("hidden",!x),x){const m=d.flareCd>0;this.el["v-cm"].textContent=m?`FLARES RECHARGING ${d.flareCd.toFixed(1)}s`:`FLARES ×${d.flares} · X`,this.el["v-cm"].classList.toggle("empty",d.flares<=0)}}const c=e.playerCtrl;if(this.el["igla-hud"].classList.toggle("hidden",!!l),!l&&c){this.el["igla-ammo"].textContent="×"+c.iglaAmmo;const d=!!e.lockTarget;this.el["igla-state"].textContent=c.iglaAmmo<=0?"EMPTY":c.iglaCd>0?"RELOADING":d?"LOCK":"NO LOCK",this.el["igla-hud"].classList.toggle("locked",d),this.el["igla-hud"].classList.toggle("empty",c.iglaAmmo<=0)}const h=!l&&!!e.lockTarget;if(this.el["lock-target"].classList.toggle("hidden",!h),h){const d=e.lockTarget;this.el["lock-name"].textContent=(d.name||"AIRCRAFT")+" · "+Math.round(e.camera.position.distanceTo(d.pos))+"m"}this.el.spectate.classList.toggle("hidden",!i.dead&&!e.spectating),e.replay?(this.el["replay-banner"].classList.remove("hidden"),this.el["replay-time"].textContent=e.replay.t.toFixed(1)+"s",this.el["replay-banner"].querySelector("span:last-child").textContent="CRASH REPLAY · "+Math.max(0,5-e.replay.t).toFixed(1)+"s"):this.el["replay-banner"].classList.add("hidden");const u=this.el.interact.querySelector("kbd");if(u){const d=e.touchEnabled?"USE":"E";u.textContent!==d&&(u.textContent=d)}e.interactVehicle&&!l?(this.el.interact.classList.remove("hidden"),this.el["interact-text"].textContent=`ENTER ${e.interactVehicle.name}`):l?(this.el.interact.classList.remove("hidden"),this.el["interact-text"].textContent="EXIT VEHICLE"):this.el.interact.classList.add("hidden");const f=e.currentObjective();f&&(this.el["objective-text"].textContent=f.title,this.el["objective-sub"].textContent=f.sub)}const s=e.zoneNearPlayer();if(s){this.el["capture-hud"].classList.remove("hidden"),this.el["cap-name"].textContent=s.name;const a=e.captureState[s.id],o=e.zoneCounts[s.id]||{blue:0,red:0};let l=a.progress,c=Ts[a.captureTeam||a.owner];a.contested&&(c="#e9b95a"),this.el["cap-fill"].style.width=ct(l,0,100)+"%",this.el["cap-fill"].style.background=`linear-gradient(90deg,rgba(255,255,255,.15),${c})`,this.el["cap-status"].textContent=a.contested?"CONTESTED":a.owner==="neutral"?"NEUTRAL":`${a.owner.toUpperCase()} HELD`,this.el["cap-blue"].textContent=`${o.blue} BLUE`,this.el["cap-red"].textContent=`${o.red} RED`}else this.el["capture-hud"].classList.add("hidden");this.drawMinimap(t),e.mapOpen&&this.drawTactical()}drawMinimap(){if(this.miniT>0)return;this.miniT=.12;const t=this.game;if(!t.player||!t.world.mapCanvas)return;const e=this.mini,i=240,n=i/2,s=720,a=t.world.mapCanvas,o=a.width/Qt,l=s*o,c=t.player,h=((c.inVehicle?c.inVehicle.pos.x:c.pos.x)+Qt/2)/Qt*a.width,u=((c.inVehicle?c.inVehicle.pos.z:c.pos.z)+Qt/2)/Qt*a.height;e.clearRect(0,0,i,i),e.save(),e.beginPath(),e.arc(n,n,n-2,0,7),e.clip(),e.fillStyle="#061014",e.fillRect(0,0,i,i),e.drawImage(a,h-l/2,u-l/2,l,l,0,0,i,i);const f=i/s,d=(y,M)=>[n+(y-(c.inVehicle?c.inVehicle.pos.x:c.pos.x))*f,n+(M-(c.inVehicle?c.inVehicle.pos.z:c.pos.z))*f];for(const y of t.capturePoints){const[M,_]=d(y.x,y.z);if(M<-40||M>i+40||_<-40||_>i+40)continue;const E=Ts[t.captureState[y.id].owner];e.beginPath(),e.arc(M,_,y.r*f,0,7),e.fillStyle=E+"26",e.fill(),e.strokeStyle=E,e.lineWidth=1.5,e.stroke(),e.beginPath(),e.arc(M,_,4,0,7),e.fillStyle=E,e.fill(),e.font='bold 8px "Courier New"',e.fillStyle="#eaf2f4",e.textAlign="center",e.fillText(y.id,M,_-y.r*f-3)}for(const y of t.vehicles){if(y.destroyed||y.team!==t.player.team&&Math.hypot(y.pos.x-(c.inVehicle?c.inVehicle.pos.x:c.pos.x),y.pos.z-(c.inVehicle?c.inVehicle.pos.z:c.pos.z))>420)continue;const[M,_]=d(y.pos.x,y.pos.z);M<0||M>i||_<0||_>i||(e.save(),e.translate(M,_),e.rotate(-y.yaw),e.fillStyle=y.team==="blue"?"#6fc0ff":"#ff7a63",e.fillRect(-2.5,-2.5,5,5),e.restore())}for(const y of t.soldiers){if(y.dead||y.hidden||y.team!==t.player.team&&Math.hypot(y.pos.x-c.pos.x,y.pos.z-c.pos.z)>150)continue;const[M,_]=d(y.pos.x,y.pos.z);M<0||M>i||_<0||_>i||(e.beginPath(),e.arc(M,_,y.isPlayer?3.5:1.6,0,7),e.fillStyle=y.team==="blue"?"#9fd8ff":"#ff9a86",e.fill())}const[p,x]=d(c.inVehicle?c.inVehicle.pos.x:c.pos.x,c.inVehicle?c.inVehicle.pos.z:c.pos.z);e.save(),e.translate(p,x),e.rotate(-(c.inVehicle?c.inVehicle.yaw:c.yaw)),e.beginPath(),e.moveTo(0,-7),e.lineTo(5,5),e.lineTo(0,2),e.lineTo(-5,5),e.closePath(),e.fillStyle="#ffffff",e.fill(),e.strokeStyle="#0a1418",e.lineWidth=1,e.stroke(),e.restore(),e.restore(),c.inVehicle&&d(c.inVehicle.pos.x,c.inVehicle.pos.z),e.strokeStyle="rgba(160,200,215,.25)",e.lineWidth=1;for(let y=0;y<24;y++){const M=y/24*6.283;e.beginPath(),e.moveTo(n+Math.cos(M)*(n-6),n+Math.sin(M)*(n-6)),e.lineTo(n+Math.cos(M)*(n-2),n+Math.sin(M)*(n-2)),e.stroke()}const m=Math.floor((c.pos.x+Qt/2)/170),g=Math.floor((c.pos.z+Qt/2)/170);this.el["mini-grid"].textContent=`GRID ${m}.${String.fromCharCode(65+g%26)}`}drawTactical(){if(this.tacT>0)return;this.tacT=.1;const t=this.game,e=this.tac,i=this.el["tac-map"],n=i.width,s=i.height;e.clearRect(0,0,n,s),e.fillStyle="#04090c",e.fillRect(0,0,n,s);const a=t.world.mapCanvas,o=Math.min(n,s)*.92*this.tacZoom,l=(n-o)/2,c=(s-o)/2;e.imageSmoothingEnabled=!0,e.drawImage(a,l,c,o,o),e.strokeStyle="rgba(120,180,200,.1)",e.lineWidth=1;for(let M=1;M<10;M++)e.beginPath(),e.moveTo(l+o*M/10,c),e.lineTo(l+o*M/10,c+o),e.stroke(),e.beginPath(),e.moveTo(l,c+o*M/10),e.lineTo(l+o,c+o*M/10),e.stroke();const h=(M,_)=>[l+(M+Qt/2)/Qt*o,c+(_+Qt/2)/Qt*o];for(const M of t.capturePoints){const _=t.captureState[M.id],[E,T]=h(M.x,M.z),v=Ts[_.owner],S=M.r/Qt*o;e.beginPath(),e.arc(E,T,Math.max(10,S),0,7),e.fillStyle=v+"20",e.fill(),e.strokeStyle=v,e.lineWidth=2,e.stroke(),e.beginPath(),e.arc(E,T,Math.max(10,S),-Math.PI/2,-Math.PI/2+Math.PI*2*_.progress/100),e.strokeStyle=v,e.lineWidth=3,e.stroke(),e.fillStyle=v,e.fillRect(E-4,T-15,8,8),e.strokeStyle="#071014",e.strokeRect(E-4,T-15,8,8),e.font='bold 9px "Courier New"',e.fillStyle="#dce8ec",e.textAlign="center",e.fillText(M.id,E,T-18),e.font='8px "Courier New"',e.fillStyle="rgba(210,228,235,.85)",e.fillText(M.name,E,T+Math.max(10,S)+12),_.contested&&(e.fillStyle="#e9b95a",e.font='bold 7px "Courier New"',e.fillText("CONTESTED",E,T+Math.max(10,S)+21))}for(const M of t.vehicles){if(M.destroyed)continue;const[_,E]=h(M.pos.x,M.pos.z);e.fillStyle=M.team==="blue"?"#72c5ff":"#ff8a70",e.save(),e.translate(_,E),e.rotate(-M.yaw),e.fillRect(-3,-3,6,6),e.restore()}for(const M of t.soldiers){if(M.dead||M.hidden)continue;const[_,E]=h(M.pos.x,M.pos.z);M.isPlayer||(e.beginPath(),e.arc(_,E,M.team===t.player.team?2:2.4,0,7),e.fillStyle=M.team==="blue"?"#9fd8ff":"#ff9a86",e.fill())}const u=t.world.carrier;if(u){const[M,_]=h(u.center.x,u.center.z);e.save(),e.translate(M,_),e.fillStyle="#e9b95a",e.fillRect(-9,-22,18,44),e.strokeStyle="#071014",e.lineWidth=2,e.strokeRect(-9,-22,18,44),e.fillStyle="#071014",e.fillRect(-2,-18,4,20),e.restore()}if(t.player&&!t.player.inVehicle){const[M,_]=h(t.player.pos.x,t.player.pos.z);e.save(),e.translate(M,_),e.rotate(-t.player.yaw),e.beginPath(),e.moveTo(0,-9),e.lineTo(6,6),e.lineTo(0,3),e.lineTo(-6,6),e.closePath(),e.fillStyle="#fff",e.fill(),e.strokeStyle="#071014",e.lineWidth=1.5,e.stroke(),e.restore()}else if(t.player?.inVehicle){const M=t.player.inVehicle,[_,E]=h(M.pos.x,M.pos.z);e.save(),e.translate(_,E),e.rotate(-M.yaw),e.beginPath(),e.moveTo(0,-10),e.lineTo(7,7),e.lineTo(0,3),e.lineTo(-7,7),e.closePath(),e.fillStyle="#fff",e.fill(),e.strokeStyle="#071014",e.lineWidth=1.5,e.stroke(),e.restore()}e.font='9px "Courier New"',e.fillStyle="rgba(150,180,190,.6)",e.textAlign="left",e.fillText("N ↑   RAVEN ARCHIPELAGO   //   SCALE 1:"+Math.round(9e3/this.tacZoom),16,s-14);const f=t.soldiers.filter(M=>M.team==="blue"&&!M.dead).length,d=t.soldiers.filter(M=>M.team==="red"&&!M.dead).length;this.el["tac-blue"].textContent=f,this.el["tac-red"].textContent=d;const p=t.vehicles.filter(M=>M.team==="blue"&&!M.destroyed).length,x=t.vehicles.filter(M=>M.team==="red"&&!M.destroyed).length;this.el["tac-vehicle-count"].textContent=`VEHICLES ${p} / ${x}`;const m=t.selectedSpawnId||"NONE";this.el["tac-selected"].textContent="NEXT DEPLOY: "+(m==="NONE"?"AUTO":m);const g=t.playerCtrl?.team||"blue",y=t.capturePoints.map(M=>{const _=t.captureState[M.id],E=_.owner===g;return`<div class="tac-obj ${t.selectedSpawnId===M.id?"active":""}" data-tacspawn="${M.id}"><i class="sdot" style="background:${Ts[_.owner]}"></i><span class="tac-obj-name">${M.name}</span><b>${_.owner==="neutral"?"NEUTRAL":_.owner.toUpperCase()} ${Math.round(_.progress)}%</b>`+(E?`<button class="tac-deploy" data-tacdeploy="${M.id}">DEPLOY</button>`:'<small class="tac-locked">LOCKED</small>')+"</div>"}).join("");y!==this.objectiveRows&&(this.objectiveRows=y,this.el["tac-objectives"].innerHTML=y)}tacWorldFromPixel(t,e){const i=this.el["tac-map"],n=Math.min(i.width,i.height)*.92*this.tacZoom,s=(i.width-n)/2,a=(i.height-n)/2;return{x:(t-s)/n*Qt-Qt/2,z:(e-a)/n*Qt-Qt/2,bx:s,by:a,base:n}}}const L1=["KANE","VOSS","MERCER","HALE","ROURKE","DRAKE","FINCH","SLOAN","BRIGGS","TALBOT","WARD","KOVAC","REYES","MORROW","STONE","BLAKE","PRIOR","MASON","COLE","HART","NASH","PARKER","DUNN","FROST","GRAY","HOLT","IVES","KELSO","LOWE","MACK"],I1=["PVT.","CPL.","SGT.","SSGT.","LT.","SPC."];class D1{constructor(t,e,i,n,s,a={}){if(this.game=t,this.team=e,this.role=i,this.isPlayer=!!a.isPlayer,this.name=a.name||`${fi(I1)} ${fi(L1)}`,this.model=wu(e,i),this.group=this.model.group,this.pos=new C(n,0,s),this.pos.y=t.world.groundAt(n,s),this.group.position.copy(this.pos),this.yaw=a.yaw||J(0,6.28),this.group.rotation.y=this.yaw,this.health=100,this.maxHealth=100,this.dead=!1,this.crouch=!1,this.aiming=!1,this.running=!1,this.phase=J(0,20),this.speedVis=0,this.thinkT=J(0,.5),this.target=null,this.fireT=0,this.targetPoint=a.targetPoint||null,this.squad=a.squad||0,this.squadLeader=a.squadLeader||!1,this.inVehicle=null,this.hidden=!!a.hidden,this.vehicleTime=0,this.lastShot=0,this.swimming=!1,this.stamina=100,this.deployedAt=t.time,this.knocked=!1,this.knockT=0,this.knockRagdoll=null,this.bailing=!1,this.bailVel=0,this.bailChute=!1,this.marker=null,a.marker!==!1&&t.markerTex){const o=new Hs({map:t.markerTex,color:e==="blue"?7521791:16743268,transparent:!0,opacity:.72,depthWrite:!1,depthTest:!0,sizeAttenuation:!0}),l=new Jr(o);l.scale.set(.55,.55,1),l.position.y=2.32,this.group.add(l),this.marker=l}t.scene.add(this.group),this.isPlayer&&(this.group.visible=t.camPref!=="first",this.name="SGT. RAVEN")}get headPos(){return new C(this.pos.x,this.pos.y+(this.crouch?1.1:1.55),this.pos.z)}get aimPos(){return new C(this.pos.x,this.pos.y+(this.crouch?1.05:1.45),this.pos.z)}setVisible(t){this.group.visible=t}animate(t){const e=this.model,i=this.speedVis>.4;this.phase+=t*(this.running?10.5:7)*(i?1:.35);const n=this.running?.72:.45,s=i?Math.sin(this.phase):0,a=this.aiming?1.48:i?-.25*Math.sin(this.phase):.12,o=this.crouch?.3:0;e.torso.position.y=St(e.torso.position.y,.95-o,Math.min(1,t*10)),e.armL.position.y=e.armR.position.y=St(e.armL.position.y,1.47-o,Math.min(1,t*10)),e.legL.position.y=e.legR.position.y=St(e.legL.position.y,.95-o*.55,Math.min(1,t*10)),this.aiming?(e.armR.rotation.x=St(e.armR.rotation.x,1.52,Math.min(1,t*12)),e.armL.rotation.x=St(e.armL.rotation.x,1.38,Math.min(1,t*12)),e.armL.rotation.z=St(e.armL.rotation.z,-.48,Math.min(1,t*12)),e.armR.rotation.z=St(e.armR.rotation.z,.05,Math.min(1,t*12))):(e.armL.rotation.z=St(e.armL.rotation.z,0,Math.min(1,t*10)),e.armR.rotation.z=St(e.armR.rotation.z,0,Math.min(1,t*10)),e.armR.rotation.x=St(e.armR.rotation.x,a+s*.14,Math.min(1,t*10)),e.armL.rotation.x=St(e.armL.rotation.x,-s*.5+.05,Math.min(1,t*10))),this.swimming?(e.torso.rotation.x=St(e.torso.rotation.x,.52,Math.min(1,t*8)),e.torso.rotation.z=Math.sin(this.phase*.7)*.08,e.legL.rotation.x=Math.sin(this.phase*1.4)*.55,e.legR.rotation.x=-Math.sin(this.phase*1.4)*.55,e.armL.rotation.x=-1.2+Math.sin(this.phase*1.4)*.5,e.armR.rotation.x=1.2+Math.sin(this.phase*1.4)*.5,e.armL.rotation.z=-.35,e.armR.rotation.z=.35):i?(e.legL.rotation.x=s*n,e.legR.rotation.x=-s*n,e.torso.rotation.z=Math.sin(this.phase)*.03,e.torso.rotation.x=this.running?.08:.02):(e.legL.rotation.x=St(e.legL.rotation.x,this.crouch?.65:0,Math.min(1,t*8)),e.legR.rotation.x=St(e.legR.rotation.x,this.crouch?-.2:0,Math.min(1,t*8)),e.torso.rotation.z=0,e.torso.rotation.x=0),this.crouch&&(e.torso.rotation.x=.14),e.group.position.y=this.pos.y+(i&&!this.swimming?Math.abs(Math.sin(this.phase))*.035:0),e.group.rotation.y=St(e.group.rotation.y,this.yaw,Math.min(1,t*12)),e.group.visible=!this.hidden&&this.group.visible!==!1}takeDamage(t,e,i=!1){if(!this.dead){if(this.knocked){this.health-=t*1.4,this.health<=0&&this.die(e);return}this.health-=t,i||this.game.fx.blood(this.headPos,this.team),this.isPlayer&&this.game.onPlayerHit(t,e),this.health<=0?this.die(e):!this.isPlayer&&t>=26&&Math.random()<ct(t/120,.08,.4)?this.knockDown(e):!this.isPlayer&&this.game.time-this.lastShot<1.2&&(this.aiming=!0)}}knockDown(t){if(this.knocked||this.dead)return;this.knocked=!0,this.knockT=J(2.2,3.4),this.health=Math.max(this.health,10),this.group.visible=!1,this.marker&&(this.marker.visible=!1);const e=this.pos.clone().sub(t?.pos||this.pos).normalize().multiplyScalar(3);e.y+=2.2,this.knockRagdoll=this.game.spawnRagdoll(this.pos.clone(),this.team,this.role,e),this.game.fx.blood(this.headPos,this.team);const i=this.game.world.groundAt(this.pos.x,this.pos.z);this.game.fx.bloodMark(new C(this.pos.x,i,this.pos.z),this.team,.7),this.game.audio?.hit?.(.5)}updateKnock(t){this.knocked&&(this.knockT-=t,!(this.knockT>0)&&(this.knocked=!1,this.knockRagdoll&&(this.knockRagdoll.dead=!0,this.game.scene.remove(this.knockRagdoll.group),this.knockRagdoll=null),!this.dead&&(this.health=Math.max(18,this.health),this.group.visible=!this.hidden,this.marker&&(this.marker.visible=!0),this.group.position.copy(this.pos),this.aiState=null,this.crouch=!1)))}die(t){if(this.dead)return;this.dead=!0,this.health=0,this.knockRagdoll&&(this.knockRagdoll.dead=!0,this.game.scene.remove(this.knockRagdoll.group),this.knockRagdoll=null),this.knocked=!1,this.group.visible=!1,this.hidden&&(this.hidden=!1);const e=t?.pos?this.pos.clone().sub(t.pos).normalize().multiplyScalar(2.4):new C(0,2,0);this.game.spawnRagdoll(this.pos.clone(),this.team,this.role,e);const i=this.game.world.groundAt(this.pos.x,this.pos.z);this.game.fx.bloodMark(new C(this.pos.x,i,this.pos.z),this.team,1),this.game.onSoldierDeath(this,t),this.marker&&(this.marker.visible=!1)}dispose(){this.game.scene.remove(this.group)}}class N1{constructor(t,e,i,n,s,a,o){const l=p1(s,a,e,i,n,o);this.game=t,this.group=l.group,this.parts=l.parts,this.time=0,this.life=13,t.scene.add(this.group)}update(t){this.time+=t;const e=this.game.world;for(const i of this.parts){if(i.userData.settled)continue;const n=i.userData.vel;n.y-=13*t,i.position.addScaledVector(n,t);const s=e.groundAt(i.position.x,i.position.z)+i.userData.radius*.45;i.position.y<s&&(i.position.y=s,n.y<-1.5?(n.y*=-.22,n.x*=.55,n.z*=.55):(n.set(0,0,0),i.userData.settled=!0)),e.surfaceAt(i.position.x,i.position.z)===null&&i.position.y<.1&&(i.userData.settled=!0,this.splash=!0);const a=i.userData.rotVel;i.rotation.x+=a.x*t,i.rotation.y+=a.y*t,i.rotation.z+=a.z*t,i.userData.settled&&(i.rotation.x=St(i.rotation.x,Math.round(i.rotation.x/(Math.PI/2))*Math.PI/2,t*3),i.rotation.z=St(i.rotation.z,Math.round(i.rotation.z/(Math.PI/2))*Math.PI/2,t*3))}this.time>this.life&&(this.dead=!0,this.game.scene.remove(this.group))}}const U1=new C(0,1,0),lh=new C,ch=new C;new de;const O1={tank:Jx,apc:Qx,truck:jx,buggy:t1,jet:na,heli:Su,boat:bu};class Ur{constructor(t,e,i,n={}){this.game=t,this.type=e,this.team=i;const s=e==="jet"?n.variant||(Math.random()<.4?"attack":"fighter"):e==="boat"?n.variant||(n.landing?"landing":"patrol"):"default",a=O1[e](i,s);this.def=a,this.group=a.group,this.group.position.set(n.x||0,0,n.z||0),this.yaw=n.yaw||0,this.group.rotation.y=this.yaw,this.pos=new C(n.x||0,0,n.z||0),this.basePos=this.pos.clone(),this.hp=a.hp,this.maxHp=a.hp,this.name=a.name,this.role=a.role,this.seats=a.seats,this.markerY=a.markerY||3,this.speed=0,this.vertVel=0,this.onGround=!0,this.pitch=0,this.roll=0,this.engineOn=!0,this.turretYaw=0,this.barrelPitch=0,this.cooldown=0,this.ammo=a.weapon?a.weapon.ammo:0,this.controlled=!1,this.ai=!!n.ai,this.destroyed=!1,this.occupants=[],this.passengers=[],this.lastDamage=0,this.smokeT=0,this.fireT=0,this.aiScan=0,this.aiTarget=null,this.aiEnemy=null,this.gearDown=!0,this.rotorAngle=0,this.rotorSpeed=0,this.flares=e==="jet"||e==="heli"?4:0,this.flareCd=0,this.wheelSpin=0,this.trackOffset=0,this.transport=n.transport||null,this.landedForDrop=!1,this.y=0,this.state="idle",this.warp=0,this.isPlayerVehicle=!1,this.tracerColor=i==="blue"?9425151:16751226,this.targetPoint=n.targetPoint||null,this.patrol=0,this.marker=null,this.wheelMeshes=a.wheels||[],this.variant=a.variant||s,this.amphibious=!!a.amphibious,this.isLanding=!!a.landing,this.swimming=!1,this.parts=a.parts||{},this.detachables=(a.detachables||[]).map(l=>({...l,detached:!1})),this.maneuver=null,this.maneuverCd=J(5,12),this.specialEvade=i==="blue",this.wreckMode=null,this.wreckSpeed=0,this.wreckVert=0,this.wreckPitch=0,this.wreckRoll=0,this.wreckYaw=0,this.wreckGrounded=!1,this.wreckSpin=0,this.detachT=0,this.lastSkid=0,this.wreckT=0,this.missileCd=J(4,9),this.aiAirTarget=null,this.airScan=0,this.cargo=[],this.cargoMax=a.cargoMax||0,this.inTransport=null,this.boarding=!1,this.ejectPending=!1,this.beached=!1,this.transportPhase="load",this.transportT=0;const o=this.groundY(n.x||0,n.z||0);e==="jet"?this.y=o+1.45:e==="heli"?this.y=o+1.4:e==="boat"?this.y=0:this.y=o,this.pos.y=this.y,this.group.position.y=this.y,this.group.rotation.order="YXZ",t.scene.add(this.group),n.hidden&&(this.group.visible=!1)}groundY(t,e){return this.game.world.groundAt(t,e)}addMarker(t){if(!t)return;const e=new Hs({map:t,color:this.team==="blue"?7323903:16743011,transparent:!0,opacity:.75,depthWrite:!1}),i=new Jr(e);i.scale.set(1.6,1.6,1),i.position.y=this.markerY+1.2,this.group.add(i),this.marker=i}get forward(){return lh.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}update(t,e=0,i=0){if(this.flareCd=Math.max(0,this.flareCd-t),this.missileCd=Math.max(0,(this.missileCd||0)-t),this.maneuverCd=Math.max(0,(this.maneuverCd||0)-t),this.inTransport){this.updateCargo(t);return}if(this.destroyed){this.updateWreck(t);return}this.cooldown-=t;const n=this.controlled?this.game.input:null,s=this.type;if(s==="jet"?this.updateJet(t,n):s==="heli"?this.updateHeli(t,n):s==="boat"?this.updateBoat(t,n):this.updateGround(t,n),this.def.turret){let o=this.turretYaw,l=0;if(this.controlled)o=e-this.yaw,l=i;else if(this.aiEnemy&&this.aiEnemy.pos){const h=this.aiEnemy.pos.x-this.pos.x,u=this.aiEnemy.pos.z-this.pos.z,f=(this.aiEnemy.pos.y||this.y+1)-(this.y+2);o=Math.atan2(-h,-u)-this.yaw,l=Math.atan2(f,Math.hypot(h,u)),this.cooldown<=0&&this.fire()}let c=(o-this.turretYaw+Math.PI*3)%(Math.PI*2)-Math.PI;this.turretYaw+=ct(c,-t*1.8,t*1.8),this.def.turret&&(this.def.turret.rotation.y=this.turretYaw),this.barrelPitch=St(this.barrelPitch,ct(l,-.18,.32),t*4),this.def.barrel&&(this.def.barrel.rotation.x=this.barrelPitch),this.controlled&&this.game.input.fire&&this.cooldown<=0&&this.fire(),this.controlled&&this.type==="tank"&&this.game.input.firePrimary&&this.cooldown<=0&&this.fire()}const a=this.hp/this.maxHp;a<.45&&(this.smokeT-=t,this.smokeT<=0&&(this.smokeT=a<.2?.06:.17,this.game.fx.smoke(this.getSmokePos(),a<.2?.9:.55,a<.2?2.2:1.4))),a<.22&&(this.fireT-=t,this.fireT<=0&&(this.fireT=.07,this.game.fx.fire(this.pos.clone().add(new C(J(-.8,.8),2,J(-.8,.8))),.8))),this.marker&&(this.marker.visible=this.game.showMarkers&&!this.controlled)}updateGround(t,e){const i=this.type==="tank",n=this.def.speed;let s=0,a=0,o=!1;if(e)s=e.forward||0,a=e.strafe||0,o=!!e.brake,!e.forward&&!e.back&&(s=0),e.back&&(s=-1);else if(this.ai){const S=this.aiDrive(t);s=S.throttle,a=S.steer}const l=this.def.accel*(i?.55:.8);s>0?this.speed+=l*s*t:s<0?this.speed-=l*.7*t:this.speed*=1-t*(o?2.2:.55),o&&(this.speed*=1-t*2.5),this.speed=ct(this.speed,-this.def.reverse,n);const c=i?.42:.78;this.yaw+=a*c*t*ct(Math.abs(this.speed)/6,.18,1)*(this.speed<0?-1:1);const h=this.forward,u=this.pos.x+h.x*this.speed*t,f=this.pos.z+h.z*this.speed*t,d=this.groundY(u,f),p=this.groundY(this.pos.x,this.pos.z);d<Ue+.35&&p>Ue+.2&&!this.amphibious?this.speed*=.4:d-p>2.4?this.speed*=.5:(this.pos.x=u,this.pos.z=f);const m=this.pos.clone();this.game.world.resolveCollision(this.pos,i?2.6:1.9),this.pos.distanceToSquared(m)>.01&&(this.speed*=.35);const g=this.groundY(this.pos.x,this.pos.z),y=this.amphibious&&g<Ue-.3;if(this.swimming=y,y){this.speed*=1-t*.34;const S=this.game.time,P=Ue+.42+Math.sin(S*1.5+this.pos.x*.03)*.16+Math.sin(S*.9+this.pos.z*.025)*.1;this.y=St(this.y,P,Math.min(1,t*4)),this.pos.y=this.y,this.group.position.copy(this.pos);const R=Math.sin(S*1.2+this.pos.z*.02)*.035,L=Math.sin(S*1.7+this.pos.x*.02)*.05;if(this.group.rotation.set(R,this.yaw,L,"YXZ"),this.def.wheels)for(const F of this.def.wheels)F.rotation.x+=this.speed*t*.7;this.ai&&this.def.weapon&&this.aiEnemy&&this.cooldown<=0&&this.pos.distanceTo(this.aiEnemy.pos)<180&&this.fire();return}this.y=St(this.y,g+(this.type==="truck"?.1:.05),Math.min(1,t*12)),this.pos.y=this.y;const M=qx(this.pos.x,this.pos.z),_=new C(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),E=new C(Math.cos(this.yaw),0,-Math.sin(this.yaw)),T=-Math.asin(ct(M.dot(_),-1,1)),v=Math.asin(ct(M.dot(E),-1,1));if(this.group.position.copy(this.pos),this.group.rotation.set(T,this.yaw,v,"YXZ"),this.def.tracks){this.trackOffset+=this.speed*t*.55;for(const S of this.def.tracks)S.material.map.offset.y=this.trackOffset%1}if(this.def.wheels)for(const S of this.def.wheels)S.rotation.x+=this.speed*t*1.2;this.ai&&this.def.weapon&&this.aiEnemy&&this.cooldown<=0&&this.pos.distanceTo(this.aiEnemy.pos)<180&&this.fire()}updateJet(t,e){const i=this.def.maxSpeed||110,n=this.def.stall||34,s=this.aiAirTarget&&!this.aiAirTarget.destroyed?this.aiAirTarget:null;let a=0,o=0,l=0,c=0,h=!1;if(this.maneuver){const u=this.maneuver;u.t-=t,h=!0,u.type==="cobra"?(this.pitch=St(this.pitch,1.12,t*3.3),this.roll=St(this.roll,-.6,t*2),this.speed=Math.max(16,this.speed*(1-t*.68)),l=0):(this.pitch=St(this.pitch,-.16,t*2.7),this.roll=St(this.roll,0,t*2.5),this.speed=Math.min(i,this.speed+30*t),l=1),u.t<=0&&(u.type==="cobra"?(this.maneuver={type:"recover",t:1},this.speed=Math.max(this.speed,30)):(this.maneuver=null,this.maneuverCd=J(9,15)))}if(e)a=e.pitch||0,o=e.roll||0,l=Math.max(e.throttle||0,e.forward>0?1:0,this.onGround?0:.3),c=e.yaw||0,this.onGround&&(l=e.forward||0,o=0,c=e.strafe||0,this.speed>42&&e.forward>.5&&(this.onGround=!1,this.pitch=.16,this.vertVel=4.5)),e.gearToggle&&(this.gearDown=!this.gearDown,e.gearToggle=!1,this.def.gear&&(this.def.gear.visible=this.gearDown));else if(this.ai){if(this.onGround)l=1,this.speed>50&&(this.onGround=!1,this.pitch=.14,this.vertVel=3);else if(!h){const u=this.aiFly(t);a=u.pitch,o=u.roll,l=u.throttle,c=u.yaw}}if(this.onGround){this.speed+=(l>0?22:l<0?-10:0)*t,this.speed*=1-t*.2,this.speed=ct(this.speed,0,i),this.yaw+=c*t*.6*ct(this.speed/20,0,1),this.pos.x+=-Math.sin(this.yaw)*this.speed*t,this.pos.z+=-Math.cos(this.yaw)*this.speed*t;const u=this.groundY(this.pos.x,this.pos.z);u<.3&&(this.pos.x-=-Math.sin(this.yaw)*this.speed*t,this.pos.z-=-Math.cos(this.yaw)*this.speed*t,this.speed=0),this.y=u+1.45,this.pos.y=this.y,this.group.position.copy(this.pos),this.group.rotation.set(0,this.yaw,0,"YXZ"),this.vertVel=0}else{this.speed+=(l>0?this.def.accel:l<0?-this.def.accel*.8:0)*t,this.speed*=1-t*.08;const u=h?10:12;this.speed=ct(this.speed,u,i);const f=ct(this.speed/n,.18,1.3);h||(this.ai&&!this.controlled?(this.roll=St(this.roll,ct(o,-1.2,1.2),t*2.7),this.pitch=St(this.pitch,ct(a,-.85,.9),t*2.5)):(this.roll+=o*t*1.7*f,this.roll=ct(this.roll,-1.55,1.55),!e&&!this.ai&&(this.roll*=1-t*.5),this.pitch+=a*t*1.15*f,this.pitch=ct(this.pitch,-1.25,1.25)));const d=-Math.sin(this.roll)*1.15*f;this.yaw+=(d+c*.55)*t;const p=this.speed<n;p&&!h&&(this.pitch-=t*.55*(1-this.speed/n),this.vertVel-=t*11*(1-this.speed/n));const x=new C(0,0,-1).applyEuler(new oi(this.pitch,this.yaw,0,"YXZ"));this.pos.x+=x.x*this.speed*t,this.pos.z+=x.z*this.speed*t,this.pos.y+=(x.y*this.speed+this.vertVel)*t,this.vertVel=St(this.vertVel,0,t*(p?.4:1.4)),h||(this.roll=St(this.roll,ct(this.roll,-.6,.6),t*.25)),this.group.position.copy(this.pos),this.group.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");const m=this.groundY(this.pos.x,this.pos.z);this.pos.y<m+1&&(Math.max(0,-(x.y*this.speed+this.vertVel))>24||this.speed>82||this.hp<this.maxHp*.22?this.crash():(this.onGround=!0,this.y=m+1.45,this.pos.y=this.y,this.pitch=0,this.roll=0,this.speed*=.62,this.vertVel=0)),this.pos.y<.35&&m<.2&&this.crash(),this.pos.y>600&&(this.pos.y=600)}if(this.def.gear&&(this.def.gear.visible=this.gearDown),this.def.navL&&this.def.navL.material.color.setHex(Math.sin(this.game.time*3)>0?16724770:5574928),this.ai&&this.def.weapon&&this.cooldown<=0){const u=s||this.aiEnemy;if(u){const f=this.leadPoint(u),d=ch.copy(f).sub(this.pos).normalize(),p=new C(0,0,-1).applyEuler(new oi(this.pitch,this.yaw,0,"YXZ")),x=this.pos.distanceTo(u.pos);d.dot(p)>(s?.955:.985)&&x<950&&this.fire(s?f:null)}}if(this.ai&&s&&this.missileCd<=0&&this.game.aa){const u=this.pos.distanceTo(s.pos),f=ch.copy(s.pos).sub(this.pos).normalize(),d=new C(0,0,-1).applyEuler(new oi(this.pitch,this.yaw,0,"YXZ"));u>90&&u<950&&f.dot(d)>.6&&(this.game.aa.launch(this.getMuzzleWorld(),s,this.team,this,!1),this.missileCd=J(10,17))}e&&e.fire&&this.cooldown<=0&&this.fire()}leadPoint(t){const e=t.pos.clone();if(t.type==="jet"||t.type==="heli"){const i=new C(0,0,-1).applyEuler(new oi(t.pitch||0,t.yaw||0,0,"YXZ")),s=this.pos.distanceTo(e)/Math.max(40,this.speed||80);e.addScaledVector(i,(t.speed||0)*s)}return e}updateHeli(t,e){const i=this.aiAirTarget&&!this.aiAirTarget.destroyed?this.aiAirTarget:null,n=1;this.rotorSpeed=St(this.rotorSpeed,n,t*1.4),this.rotorAngle+=this.rotorSpeed*t*34,this.def.rotor&&(this.def.rotor.rotation.y=this.rotorAngle),this.def.tailRotor&&(this.def.tailRotor.rotation.x+=this.rotorSpeed*t*48);let s=0,a=0,o=0,l=0,c=0;if(e)s=(e.up?1:0)-(e.down?1:0),a=e.pitch||0,o=e.roll||0,l=e.strafe||0,c=(e.forward||0)-(e.back||0);else if(this.ai){const h=this.aiFly(t,!0);s=h.lift,a=h.pitch,o=h.roll,l=h.yaw,c=h.forward}if(this.onGround&&(s>.05?(this.vertVel+=s*9*t,this.onGround=!1):this.vertVel=0),this.onGround){const h=this.groundY(this.pos.x,this.pos.z);this.pos.y=h+1.4,this.yaw+=l*t*.4,this.group.position.copy(this.pos),this.group.rotation.set(0,this.yaw,0,"YXZ")}else{this.vertVel+=s*8*t,this.vertVel-=2*t,this.vertVel*=1-t*1.3,this.controlled&&!e.up&&!e.down&&(this.vertVel=St(this.vertVel,0,t*2.2)),this.pitch=St(this.pitch,ct(a,-.55,.7),t*2.6),this.roll=St(this.roll,ct(o,-.6,.6),t*2.6),this.yaw+=l*t*.9,this.speed=St(this.speed,c*34+Math.abs(a)*14,t*1.4);const h=new C(0,0,-1).applyEuler(new oi(this.pitch,this.yaw,this.roll,"YXZ"));this.pos.x+=h.x*this.speed*t,this.pos.z+=h.z*this.speed*t,this.pos.y+=this.vertVel*t,this.group.position.copy(this.pos),this.group.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");const u=this.groundY(this.pos.x,this.pos.z);this.pos.y<u+1.4&&(this.vertVel<-10||this.hp<this.maxHp*.22?this.crash():(this.pos.y=u+1.4,this.vertVel=0,this.onGround=!0,this.pitch=0,this.roll=0,this.speed=0)),this.pos.y<.3&&this.crash()}if(this.y=this.pos.y,this.def.beacon&&(this.def.beacon.visible=Math.sin(this.game.time*4)>0),this.ai&&this.def.weapon&&this.cooldown<=0){const h=i||this.aiEnemy;if(h){const u=this.pos.distanceTo(h.pos);(i?u<520:u<200)&&this.fire(i?this.leadPoint(i):null)}}e&&e.fire&&this.cooldown<=0&&this.fire()}updateBoat(t,e){let i=0,n=0;if(e)i=(e.forward||0)-(e.back||0),n=e.strafe||0;else if(this.ai){const u=this.aiBoat(t);i=u.throttle,n=u.steer}i>0?this.speed+=this.def.accel*i*t:i<0?this.speed-=this.def.accel*.8*t:this.speed*=1-t*.5,this.speed=ct(this.speed,-8,this.def.speed),this.yaw+=n*t*.55*ct(Math.abs(this.speed)/8,.2,1);const s=this.forward,a=this.pos.x+s.x*this.speed*t,o=this.pos.z+s.z*this.speed*t,l=Se(a,o),c=this.isLanding?1.8:-.6;l<c?(this.pos.x=a,this.pos.z=o):this.speed*=-.2,this.beached=this.isLanding&&this.transportPhase!=="return"&&Se(this.pos.x,this.pos.z)>-1.4&&Math.abs(this.speed)<9,this.beached&&(this.speed*=1-t*3.4,(!this.isLanding||this.transportPhase==="assault")&&(this.cargo.length||this.passengers.length)&&this.unloadAtShore());const h=this.game.time;if(this.pos.y=Math.sin(h*1.4+this.pos.x*.01)*.35+Math.sin(h*.8+this.pos.z*.02)*.2,this.group.position.copy(this.pos),this.group.rotation.set(Math.sin(h*1.1)*.025,this.yaw,Math.sin(h*1.5)*.03,"YXZ"),this.swimming=!0,Math.abs(this.speed)>5&&Math.random()<t*12){const u=this.pos.clone().addScaledVector(s,this.def.seats>8?-8:-4);this.game.fx.dust(u,.5,14216427)}this.ai&&this.def.weapon&&this.cooldown<=0&&this.aiEnemy&&this.pos.distanceTo(this.aiEnemy.pos)<170&&this.fire(),e&&e.fire&&this.cooldown<=0&&this.fire()}aiDrive(t){const e=this.aiTarget;let i=0,n=0;if(e){const s=e.x-this.pos.x,a=e.z-this.pos.z;if(Math.hypot(s,a)>18){let c=(Math.atan2(-s,-a)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;n=ct(c*2.2,-1,1),i=Math.abs(c)>.9?.25:1;const h=this.pos.x-Math.sin(this.yaw)*14,u=this.pos.z-Math.cos(this.yaw)*14;this.groundY(h,u)<.4&&!this.amphibious&&(i=-.5,n=1)}else i=0,n=.3}return Math.abs(this.speed)<.2?this.stuckT=(this.stuckT||0)+t:this.stuckT=0,this.stuckT>3&&(i=-1,n=1,this.stuckT=0),{throttle:i,steer:n}}aiFly(t,e=!1){const i=this.aiAirTarget&&!this.aiAirTarget.destroyed?this.aiAirTarget:null,n=this.aiEnemy&&!this.aiEnemy.dead?this.aiEnemy:null,s=i?i.pos:n?n.pos:this.aiTarget;if(!s)return e?{lift:.15,pitch:0,roll:0,yaw:0,forward:0}:{pitch:0,roll:0,throttle:.5,yaw:0};const a=s.x-this.pos.x,o=s.z-this.pos.z,l=Math.hypot(a,o);let h=(Math.atan2(-a,-o)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(e){let m=30+Math.sin(this.game.time*.5+this.warp)*6,g=0;if(i){m=Math.max(i.pos.y+8,this.groundY(this.pos.x,this.pos.z)+22);const T=i.pos.y-this.pos.y;g=ct(Math.atan2(T,Math.max(8,l))*.8,-.5,.7)}else n&&(m=24,g=ct((n.pos.y-this.pos.y)*.01,-.25,.12));(this.cargo.length||this.passengers.length)&&l<32&&(m=this.groundY(this.pos.x,this.pos.z)+4.5);const y=m-this.pos.y;let M=ct(y*.07,-.8,1);const _=ct(h,-.7,.7),E=i||l>34?1:0;return l<30&&!i&&(M=ct((this.groundY(this.pos.x,this.pos.z)+1.5-this.pos.y)*.12,-1,.35)),{lift:M,pitch:E*.42+g,roll:i?ct(h*.8,-.55,.55):0,yaw:_,forward:E}}const u=this.groundY(this.pos.x,this.pos.z);let f,d,p=0;if(i){if(this.specialEvade&&!this.maneuver&&this.maneuverCd<=0&&l<330){const M=new C(-Math.sin(i.yaw),0,-Math.cos(i.yaw)),_=lh.set(this.pos.x-i.pos.x,0,this.pos.z-i.pos.z).normalize();M.dot(_)>.48&&Math.random()<t*6&&(this.maneuver={type:"cobra",t:1.7},this.maneuverCd=15)}const m=this.leadPoint(i);h=(Math.atan2(-(m.x-this.pos.x),-(m.z-this.pos.z))-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;const y=m.y-this.pos.y;f=ct(Math.atan2(y,Math.max(20,l))*1.1,-.65,.8),d=ct(h*-1.3,-1.15,1.15),p=ct(h*.35,-.45,.45)}else if(n)if(this.pos.distanceTo(n.pos)<420&&n.pos.y>this.pos.y-40&&!this.onGround)h=(Math.atan2(-(n.pos.x-this.pos.x),-(n.pos.z-this.pos.z))-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI,d=ct(h*-1.2,-1,1),f=ct((n.pos.y-this.pos.y)*.008-.06,-.32,.28);else{const g=Math.max(u+75,95);f=ct((g-this.pos.y)*.02,-.2,.4),d=ct(h*-.8,-1,1)}else{const m=Math.max(u+70,90+Math.sin(this.game.time*.7+this.warp)*18);f=ct((m-this.pos.y)*.02,-.35,.45),d=ct(h*-.9,-1,1),l<140&&(d=ct(h,-.8,.8),f=ct((m-this.pos.y)*.015,-.2,.3))}const x=u+38;return this.pos.y<x?f=Math.max(f,.38):this.pos.y<x+20&&(f=Math.max(f,.14)),{pitch:f,roll:d,throttle:1,yaw:p}}aiBoat(t){const e=this.aiTarget;if(!e)return{throttle:0,steer:0};const i=e.x-this.pos.x,n=e.z-this.pos.z,s=Math.hypot(i,n);let o=(Math.atan2(-i,-n)-this.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(this.isLanding&&this.beached&&Math.abs(o)>1.5)return{throttle:-.7,steer:ct(-o*1.2,-1,1)};if(this.isLanding&&s<80)return{throttle:s>12?.8:.25,steer:ct(o*1.4,-1,1)};const l=-Math.sin(this.yaw),c=-Math.cos(this.yaw);if(!this.isLanding&&this.groundY(this.pos.x+l*24,this.pos.z+c*24)>-1.2){const h=this.yaw+1.1,u=this.yaw-1.1,f=this.groundY(this.pos.x-Math.sin(h)*28,this.pos.z-Math.cos(h)*28),d=this.groundY(this.pos.x-Math.sin(u)*28,this.pos.z-Math.cos(u)*28);return{throttle:.55,steer:f>d?-1:1}}return{throttle:s>30?1:0,steer:ct(o*1.6,-1,1)}}fire(t=null){if(this.destroyed||!this.def.weapon)return;const e=this.def.weapon;if(this.cooldown>0)return;if(this.ammo<=0){this.cooldown=1;return}this.cooldown=e.cooldown,e.cal!=="cannon"&&this.ammo--;const i=this.getMuzzleWorld();let n;t?n=t.clone().sub(i).normalize():this.def.barrel?(this.def.barrel.updateMatrixWorld(!0),n=new C(0,0,-1).applyQuaternion(this.def.barrel.getWorldQuaternion(new vi))):this.def.turret?(this.def.turret.updateMatrixWorld(!0),n=new C(0,0,-1).applyQuaternion(this.def.turret.getWorldQuaternion(new vi))):n=new C(0,0,-1).applyQuaternion(this.group.getWorldQuaternion(new vi)),!t&&(this.type==="jet"||this.type==="heli")&&(n.y+=this.ai?this.aiEnemy?.004:-.01:0);const s=t?.004:e.cal==="cannon"?.002:.013;n.x+=(Math.random()-.5)*s,n.y+=(Math.random()-.5)*s,n.z+=(Math.random()-.5)*s,n.normalize(),this.game.hitscan(i,n,{dmg:e.dmg,team:this.team,range:e.cal==="cannon"?900:700,tracer:e.cal!=="cannon",color:this.tracerColor,splash:e.splash||0,source:this,caliber:e.cal}),this.game.fx.muzzle(i,n,e.cal==="cannon"?2.2:.9),e.cal==="cannon"?(this.game.shakeAt(this.pos,.4),this.def.muzzle,this.def.barrel&&(this.barrelPitch-=.06),this.game.audio.boom(this.pos,.35)):this.game.audio.gun(this.pos,.18),this.ammo<=0&&e.cal!=="cannon"&&(this.ammo=e.ammo)}getMuzzleWorld(){let t=new C(0,1.4,-4);return this.def.barrel?(this.def.barrel.updateMatrixWorld(!0),t.set(0,0,-3.8),this.def.barrel.localToWorld(t)):this.def.turret?(this.def.turret.updateMatrixWorld(!0),t.set(0,.4,-1.4),this.def.turret.localToWorld(t)):(t.set(0,1.2,-2.5),this.group.localToWorld(t)),t}getSmokePos(){return this.pos.clone().add(new C(J(-1,1),2.2,J(-1,1)))}takeDamage(t,e,i=null){if(!this.destroyed){if(this.hp-=t,this.lastDamage=this.game.time,this.controlled&&this.game.damageFlash(Math.min(.7,t/160)),(this.type==="jet"||this.type==="heli")&&this.hp>0){const n=this.hp/this.maxHp;if(this.detachables.filter(a=>!a.detached&&n<a.threshold).length&&Math.random()<ct(t/52,.1,.7)){let a=null;if(i){this.group.updateMatrixWorld(!0);const o=this.group.worldToLocal(i.clone());this.type==="heli"?o.y>1.6?a="rotor":o.z>1.8&&(a="tailRotor"):o.z>1.6?a="tail":o.x>1.4?a="wingR":o.x<-1.4&&(a="wingL")}this.detachPart(a)}else t>30&&Math.random()<.22&&this.detachPart()}this.hp<=0&&this.destroy(e)}}crash(){this.destroyed||(this.destroy(null,!0),this.controlled&&this.game.playerVehicleCrash(this))}destroy(t,e=!1){if(this.destroyed)return;this.destroyed=!0,this.engineOn=!1,e1(this.group),this.wreckT=0,this.wreckSpeed=Math.max(this.speed||0,this.type==="jet"?42:this.type==="heli"?16:0),this.wreckVert=this.vertVel||0,this.wreckPitch=this.pitch||0,this.wreckRoll=this.roll||0,this.wreckYaw=this.yaw,this.wreckGrounded=e||this.type!=="jet"&&this.type!=="heli";const i=this.type==="jet"||this.type==="heli";if(this.type==="heli")this.wreckMode="heli-spin";else if(this.type==="jet")if(e)this.wreckMode="ground";else{const n=Math.random();this.wreckMode=n<.34?"spin":n<.66?"dive":"glide"}else this.wreckMode="ground";this.group.rotation.z+=J(-.25,.25),this.marker&&(this.marker.visible=!1),this.game.explode(this.pos.clone(),e?13:8.5,e?150:105,"none",this,!0),this.game.onVehicleDestroyed(this),i&&!e&&(this.game.onVehicleDisabled?.(this),!this.controlled&&(this.passengers.length||Math.random()<.6)&&this.game.bailOutCrew?.(this))}detachPart(t=null){const e=this.detachables.filter(o=>!o.detached&&o.obj&&o.obj.parent);if(!e.length)return!1;const i=t&&e.find(o=>o.name===t)||e[Math.floor(Math.random()*e.length)];i.detached=!0;const n=i.obj;n.updateMatrixWorld(!0);const s=new C;n.getWorldPosition(s),this.game.scene.attach(n);const a=new C(J(-9,9),J(-3,6),J(-9,9)).addScaledVector(this.forward,Math.max(4,this.wreckSpeed||this.speed)*.35);return this.game.addDebris(n,a,new C(J(-7,7),J(-7,7),J(-7,7)),16),this.game.fx.sparks(s,16,16765850),this.game.fx.smoke(s,.7,2,3091753),(i.name==="tail"||i.name==="tailRotor")&&(this.wreckSpin+=2.5),!0}updateWreck(t){const e=this.type==="jet"||this.type==="heli";this.wreckT=(this.wreckT||0)+t,this.detachT=(this.detachT||0)-t,this.fireT=(this.fireT||0)-t;const i=this.groundY(this.pos.x,this.pos.z);if(e&&!this.wreckGrounded){this.wreckMode==="glide"?(this.wreckPitch=St(this.wreckPitch,-.13,t*.55),this.wreckSpeed*=1-t*.035,this.wreckVert=St(this.wreckVert,-3.5,t*.4)):this.wreckMode==="dive"?(this.wreckPitch=St(this.wreckPitch,-.92,t*.9),this.wreckSpeed+=t*9,this.wreckVert-=t*14):(this.wreckRoll+=t*(this.wreckMode==="heli-spin"?2.6:3.4),this.wreckYaw+=t*(this.wreckMode==="heli-spin"?4:1.8),this.wreckPitch=St(this.wreckPitch,this.wreckMode==="heli-spin"?-.22:-.55,t*.7),this.wreckVert-=t*(this.wreckMode==="heli-spin"?15:21),this.wreckSpeed*=1-t*.12);const n=new C(0,0,-1).applyEuler(new oi(this.wreckPitch,this.wreckYaw,this.wreckRoll,"YXZ"));this.pos.x+=n.x*this.wreckSpeed*t,this.pos.z+=n.z*this.wreckSpeed*t,this.pos.y+=(n.y*this.wreckSpeed+this.wreckVert)*t,this.group.position.copy(this.pos),this.group.rotation.set(this.wreckPitch,this.wreckYaw,this.wreckRoll,"YXZ"),this.detachT<=0&&this.wreckT<8&&(this.detachT=J(1.1,2.6),this.detachPart()),this.pos.y<i+.8&&(this.pos.y=i+.8,this.wreckGrounded=!0,this.wreckSpeed*=.55,this.wreckVert=0,this.game.explode(this.pos.clone(),9,70,"none",this,!0),this.detachPart()),this.pos.y>650&&(this.pos.y=650)}else if(e){this.wreckSpeed*=1-t*1.25,this.wreckYaw+=(this.wreckSpin||0)*t,this.pos.x+=-Math.sin(this.wreckYaw)*this.wreckSpeed*t,this.pos.z+=-Math.cos(this.wreckYaw)*this.wreckSpeed*t;const n=this.groundY(this.pos.x,this.pos.z);if(this.pos.y=St(this.pos.y,n+.35,Math.min(1,t*9)),this.group.position.copy(this.pos),this.group.rotation.set(this.wreckPitch*.25,this.wreckYaw,this.wreckRoll*.25,"YXZ"),this.lastSkid=(this.lastSkid||0)-t,Math.abs(this.wreckSpeed)>3&&this.lastSkid<=0){this.lastSkid=.08;const s=this.pos.clone();s.y=n+.06,this.game.fx.skid?.(s,this.wreckYaw),Math.abs(this.wreckSpeed)>14&&this.game.fx.sparks(s,3,16763274)}Math.abs(this.wreckSpeed)<.8&&(this.wreckSpeed=0)}this.smokeT-=t,this.smokeT<=0&&(this.smokeT=e&&!this.wreckGrounded?.09:.22,this.game.fx.smoke(this.pos.clone().add(new C(J(-2,2),1.5,J(-2,2))),e?.9:.6,2.2)),this.fireT<=0&&this.wreckT<20&&(this.fireT=.1,this.game.fx.fire(this.pos.clone().add(new C(J(-1.5,1.5),.8,J(-1.5,1.5))),.8)),this.beached&&(this.cargo.length||this.passengers.length)&&(!this.isLanding||this.transportPhase==="assault")&&this.unloadAtShore()}addPassenger(t){return!t||t.inVehicle||this.destroyed||this.passengers.length>=this.seats?!1:(this.passengers.push(t),t.inVehicle=this,t.hidden=!0,t.group.visible=!1,!0)}removePassengers(){const t=[];for(const e of this.passengers)e.inVehicle=null,e.hidden=!1,e.group.visible=!0,t.push(e);return this.passengers.length=0,t}embarkCargo(t){return!t||t===this||this.cargoMax<=0||this.cargo.length>=this.cargoMax||t.inTransport||t.destroyed?!1:(this.cargo.push(t),t.inTransport=this,t.group.visible=!1,!0)}cargoSpace(){return Math.max(0,this.cargoMax-this.cargo.length)}passengerSpace(){return Math.max(0,this.seats-this.passengers.length)}updateCargo(t){this.group.parent,this.group.visible=!1}unloadAtShore(){const t=this.game,e=this.cargo.length,i=this.forward,n=(a,o)=>{for(let l=0;l<14;l++){const c=this.pos.x+i.x*a+Math.cos(this.yaw)*o+J(-4,4),h=this.pos.z+i.z*a-Math.sin(this.yaw)*o+J(-4,4);if(t.world.groundAt(c,h)>.45)return{x:c,z:h};a+=2.5}return null};for(let a=0;a<this.cargo.length;a++){const o=this.cargo[a],l=n(9+a*6,(a-(this.cargo.length-1)/2)*6)||{x:this.pos.x+i.x*10,z:this.pos.z+i.z*10};if(o.inTransport=null,o.pos.set(l.x,t.world.groundAt(l.x,l.z),l.z),o.y=o.pos.y,o.group.visible=!0,o.group.position.copy(o.pos),o.ai=!0,o.speed=0,t.ai){const c=t.capturePoints.filter(h=>t.captureState[h.id].owner!==o.team);o.aiTarget=c.length?fi(c):fi(t.capturePoints)}}this.cargo.length=0;const s=this.removePassengers();s.forEach((a,o)=>{const l=n(5+o%4*3,(o%5-2)*3.2)||{x:this.pos.x,z:this.pos.z};a.pos.set(l.x,t.world.groundAt(l.x,l.z),l.z),a.group.position.copy(a.pos),a.aiState=null,a.swimming=!1}),e+s.length!==0&&(t.hud?.notify("LANDING CRAFT — TROOPS AND VEHICLES ASHORE",2.4),this.beached=!1,this.isLanding&&(this.transportPhase="return",this.transportT=0,this.aiTarget=this.basePos))}syncCargoVisuals(){}cameraLocal(t="third"){if(t==="cockpit")return new C(...this.def.cockpit||[0,2,0]);const e=this.def.camOffset||[0,4,10];return this.type==="jet"?new C(e[0],e[1],e[2]+4):new C(e[0],e[1],e[2])}getExitPosition(){const t=this.def.exit||[2,1,0],e=new C(t[0],0,t[2]);return e.applyAxisAngle(U1,this.yaw),new C(this.pos.x+e.x,0,this.pos.z+e.z)}dispose(){this.game.scene.remove(this.group),this.group.traverse(t=>{t.geometry&&t.geometry.dispose()})}}const F1=new C(0,1,0),mi=new C,bi=new C,Mn=new C,Es={rifleman:{name:"AR-14 CARBINE",mag:30,reserve:210,dmg:28,rpm:640,spread:.012},medic:{name:"AR-14 CARBINE",mag:30,reserve:210,dmg:28,rpm:640,spread:.012},engineer:{name:"SG-9 BREACHER",mag:8,reserve:72,dmg:62,rpm:180,spread:.026},support:{name:"LMG-240 SAW",mag:80,reserve:320,dmg:24,rpm:750,spread:.019},scout:{name:"DMR-7 SCOUT",mag:12,reserve:96,dmg:52,rpm:240,spread:.006}};function z1(r,t){const e=r==="blue"?4956136:15229263,i=new Xt,n=new Vt,s=3883332,a=2238506,o=t==="scout"?4864552:2962224,l=t==="support"||t==="scout";n.box(.115,.12,.46,a,[0,0,0]),n.box(.095,.1,.4,s,[0,.01,-.4]);for(let f=0;f<4;f++)n.box(.105,.025,.035,1514268,[0,.05,-.24-f*.08]);n.cyl(.022,.022,l?.62:.5,8,s,[0,.015,l?-.88:-.8],[Math.PI/2,0,0]),n.cyl(.036,.036,.08,8,a,[0,.015,l?-1.19:-1.06],[Math.PI/2,0,0]),n.box(.085,.22,.12,a,[0,-.14,-.03],[.18,0,0]),n.box(.075,.17,.09,1909284,[0,-.12,.2],[-.32,0,0]),n.box(.09,.13,.28,o,[0,-.03,.36]),n.box(.05,.065,.2,1382426,[0,.105,-.1]),n.cyl(.028,.032,.17,8,987667,[0,.13,-.1],[Math.PI/2,0,0]),n.box(.118,.022,.12,e,[0,.005,-.18]);const c=new Oe({color:2764326,roughness:.9}),h=new Kt(new Le(.1,.09,.14),c);h.position.set(.015,-.075,-.38),h.rotation.x=.12;const u=new Kt(new Le(.09,.1,.13),c);return u.position.set(.01,-.1,.18),u.rotation.x=-.25,i.add(n.mesh(Yt()),h,u),i.position.set(.22,-.27,-.6),i.rotation.set(.02,-.08,0),i.scale.setScalar(.7),i.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,f.renderOrder=999,f.frustumCulled=!1)}),i}class k1{constructor(t){this.game=t,this.s=null,this.lookYaw=0,this.lookPitch=0,this.vy=0,this.onGround=!0,this.stamina=100,this.sprinting=!1,this.aiming=!1,this.fireCd=0,this.reloading=!1,this.reloadT=0,this.grenades=[],this.nades=3,this.touchMove={x:0,y:0},this.touchThrottle=0,this.touchFire=!1,this.touchUp=!1,this.touchDown=!1,this.touchBrake=!1,this.aimHeld=!1,this.jumpQueued=!1,this.kills=0,this.deaths=0,this.captures=0,this.vehicleTime=0,this.lastDamage=-20,this.respawnT=0,this.dead=!1,this.hoverAssist=!0,this.stepClock=0,this.recoil=0,this.swimming=!1,this.iglaAmmo=2,this.iglaCd=0,this.safePos=new C,this._grenadeGeo=new ze(.09,6,5),this._grenadeMat=new Oe({color:2896679,roughness:.8}),this._muzzleLight=null,this.weaponView=null,this.weaponRole=null,this._bob=0}buildWeaponView(t,e){const i=this.game.camera;return this.weaponView&&(i.remove(this.weaponView),this.weaponView.traverse(n=>{n.isMesh&&n.geometry?.dispose?.()})),this.weaponRole=e,this.weaponView=z1(t,e),i.add(this.weaponView),this.weaponView}get inVehicle(){return this.s?this.s.inVehicle:null}get team(){return this.s?this.s.team:"blue"}spawn(t,e,i,n="rifleman"){const s=this.game;return this.s&&s.scene.remove(this.s.group),this.s=s.spawnSoldier(t,n,e,i,{isPlayer:!0,yaw:this.lookYaw+Math.PI,marker:!1}),this.s.weaponName=Es[n]?.name||"AR-14 CARBINE",this.s.ammo=Es[n]?.mag||30,this.s.reserve=Es[n]?.reserve||210,this.s.reloading=!1,this.s.squadSize=4,this.s.hidden=!0,this.s.group.visible=!1,this.weapon=Es[n]||Es.rifleman,this.magSize=this.weapon.mag,this.dead=!1,this.respawnT=0,this.vy=0,this.onGround=!0,this.stamina=100,this.aiming=!1,this.reloading=!1,this.reloadT=0,this.fireCd=0,this.iglaAmmo=2,this.iglaCd=0,this.swimming=!1,this.s&&(this.s.swimming=!1),this.nades=3,this.grenades.forEach(a=>s.scene.remove(a.mesh)),this.grenades.length=0,this.vehicleTime=0,this.game.scene.add(s.camera),(!this.weaponView||this.weaponRole!==n)&&this.buildWeaponView(t,n),this.weaponView&&(this.weaponView.visible=!0),this.placeCameraBehind(),this.s}placeCameraBehind(){const t=this.s;if(!t)return;let e=null,i=1e9;for(const n of this.game.capturePoints){if(this.game.captureState[n.id].owner!==t.team)continue;const s=(n.x-t.pos.x)**2+(n.z-t.pos.z)**2;s<i&&(i=s,e=n)}e||(e=this.game.capturePoints[0]),this.lookYaw=Math.atan2(-(e.x-t.pos.x),-(e.z-t.pos.z)),this.lookPitch=-.04,this.updateCamera(1,!0)}look(t,e){if(this.dead)return;const i=(this.game.settings.sensitivity||1)*(this.inVehicle?.9:1);this.lookYaw-=t*.0024*i;const n=this.game.settings.invertY?-1:1;this.lookPitch-=e*.002*i*n,this.lookPitch=ct(this.lookPitch,-1.2,1.15),this.lookYaw>Math.PI&&(this.lookYaw-=Math.PI*2),this.lookYaw<-Math.PI&&(this.lookYaw+=Math.PI*2)}key(...t){const e=this.game.keys;for(const i of t)if(e[i])return!0;return!1}handleInput(t){const e=this.game,i=this.s;if(!i)return;this.fireCd-=t,this.iglaCd=Math.max(0,this.iglaCd-t);const n=!i.dead,s=n?(this.key("KeyW","ArrowUp")?1:0)-(this.key("KeyS","ArrowDown")?1:0)+-this.touchMove.y:0,a=n?(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+this.touchMove.x:0;if(e.input.forward=ct(s,-1,1),e.input.back=Math.max(0,-e.input.forward),e.input.back>0&&(e.input.forward=0),e.input.strafe=ct(a,-1,1),e.input.brake=(this.key("Space")||this.touchBrake)&&!this.inVehicle,e.input.fire=!!e.mouseDown||!!this.touchFire||!!this.inVehicle&&this.key("KeyF"),e.input.firePrimary=e.input.fire,e.input.aim=!!this.aimHeld,e.input.up=this.key("Space")||this.touchUp,e.input.down=this.key("ControlLeft","ControlRight")||this.touchDown,e.input.throttle=this.key("ShiftLeft","ShiftRight")?1:0,this.inVehicle){const o=this.inVehicle;o.type==="jet"?(e.input.pitch=(this.key("KeyW","ArrowUp")?1:0)-(this.key("KeyS","ArrowDown")?1:0)+(this.touchUp?1:0)-(this.touchDown?1:0),e.input.roll=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.yaw=0):o.type==="heli"?(e.input.strafe=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.pitch=0,e.input.roll=0,e.input.forward=(this.key("KeyW","ArrowUp")?1:0)+Math.max(0,-this.touchMove.y),e.input.back=(this.key("KeyS","ArrowDown")?1:0)+Math.max(0,this.touchMove.y),e.input.up=this.key("Space")||this.touchUp,e.input.down=this.key("ControlLeft","ControlRight")||this.touchDown):(e.input.forward=(this.key("KeyW","ArrowUp")?1:0)+this.touchUp,e.input.back=(this.key("KeyS","ArrowDown")?1:0)+this.touchDown,e.input.strafe=(this.key("KeyD","ArrowRight")?1:0)-(this.key("KeyA","ArrowLeft")?1:0)+(this.touchMove.x||0),e.input.brake=this.key("Space")||this.touchBrake),this.vehicleTime+=t}}updateMovement(t){const e=this.game,i=this.s;if(!i||i.dead)return;const n=e.input.forward,s=e.input.strafe;let a=Math.min(1,Math.hypot(n,s));const o=e.world.groundAt(i.pos.x,i.pos.z),l=o<Ue-.75;this.swimming=l,i.swimming=l,this.sprinting=!l&&this.key("ShiftLeft","ShiftRight")&&n>.45&&!this.aiming&&this.stamina>3,this.aiming=!!e.input.aim&&!this.sprinting&&!l;let c=6.3;i.crouch&&(c=2.9),this.aiming&&(c=Math.min(c,4.1)),this.sprinting&&(c=10.4),l?c=3.15:o<.55&&(c*=.55),l?this.stamina=Math.max(0,this.stamina-t*3.5):this.sprinting?this.stamina=Math.max(0,this.stamina-t*17):this.stamina=Math.min(100,this.stamina+t*(a>.1?7:15));const h=Math.sin(this.lookYaw),u=Math.cos(this.lookYaw);let f=(-h*n+u*s)*c*a,d=(-u*n-h*s)*c*a;this.aiming&&(f*=.75,d*=.75);const p=Qt/2-36;a>.05&&(i.pos.x=ct(i.pos.x+f*t,-p,p),i.pos.z=ct(i.pos.z+d*t,-p,p),l||(e.world.resolveCollision(i.pos,.55),e.world.resolveCollision(i.pos,0)));const x=e.world.groundAt(i.pos.x,i.pos.z),m=x<Ue-.75;if(this.swimming=m,i.swimming=m,m){const g=Ue+.46;this.vy=0,this.onGround=!1,i.pos.y=St(i.pos.y,Math.max(x+.2,g),Math.min(1,t*6))}else(this.key("Space")||this.jumpQueued)&&this.onGround&&!this.inVehicle&&(this.vy=5.9,this.onGround=!1),this.jumpQueued=!1,this.onGround?(i.pos.y=St(i.pos.y,x,Math.min(1,t*22)),Math.abs(i.pos.y-x)>1.2&&(this.onGround=!1,this.vy=0)):(this.vy-=19*t,i.pos.y+=this.vy*t,i.pos.y<=x&&(i.pos.y=x,this.vy=0,this.onGround=!0)),i.pos.y>=Ue-.2&&this.safePos.copy(i.pos);if(!Number.isFinite(i.pos.x)||!Number.isFinite(i.pos.z)||!Number.isFinite(i.pos.y)||i.pos.y<Math.min(x,Ue)-9){const g=i.team,y=e.capturePoints.find(M=>e.captureState[M.id]?.owner===g)||e.capturePoints[0];i.pos.set(y.x,e.world.groundAt(y.x,y.z),y.z),this.vy=0,this.onGround=!0}i.pos.x=ct(i.pos.x,-p,p),i.pos.z=ct(i.pos.z,-p,p),i.group.position.copy(i.pos),i.yaw=this.lookYaw,i.running=this.sprinting,i.aiming=this.aiming,i.crouch=!!e.crouch&&!this.swimming,i.speedVis=a*c,i.animate(t),this.sprinting&&this.onGround&&(this.stepClock+=t*9,this.stepClock>1&&(this.stepClock=0,e.audio.footstep())),e.time-this.lastDamage>6.5&&i.health<100&&(i.health=Math.min(100,i.health+t*7))}updateWeapons(t){const e=this.game,i=this.s;if(!(!i||i.dead||this.inVehicle)){if(this.reloading&&(this.reloadT-=t,i.reloading=!0,this.reloadT<=0)){const n=this.magSize-i.ammo,s=Math.min(n,i.reserve);i.ammo+=s,i.reserve-=s,this.reloading=!1,i.reloading=!1}i.aiming=this.aiming,this.recoil=Math.max(0,this.recoil-t*4.5),e.input.fire&&!this.reloading&&this.fireCd<=0&&i.ammo>0&&this.fire(),this.updateGrenades(t),this.updateWeaponView(t)}}updateWeaponView(t){const e=this.weaponView;if(!e)return;const i=this.s,n=!!i&&!i.dead&&!i.inVehicle&&!this.swimming;if(e.visible=n,!n)return;const s=Math.hypot(this.game.input.forward,this.game.input.strafe);this._bob+=t*(s>.1?8.5:2.2);const a=Math.sin(this._bob)*(s>.1?.011:.0025),o=Math.abs(Math.cos(this._bob))*(s>.1?.009:.002),l=this.aiming?1:0;e.position.x=St(.22,0,l)+a,e.position.y=St(-.27,-.15,l)+o-this.recoil*.55,e.position.z=St(-.6,-.46,l)+this.recoil*.5,e.rotation.x=.02+this.recoil*2.4,e.rotation.y=-.06*(1-l)+a*1.5,e.rotation.z=o*.8}fire(){const t=this.game,e=this.s,i=t.camera;i.getWorldDirection(bi);const n=this.aiming?this.weapon.spread*.35:this.weapon.spread*(1.5+Math.abs(t.input.strafe)*.8+Math.abs(t.input.forward)*.8);bi.x+=J(-n,n),bi.y+=J(-n,n),bi.z+=J(-n,n),bi.normalize();const s=new C(i.position.x,i.position.y,i.position.z);e.ammo--,this.fireCd=60/this.weapon.rpm,this.recoil=Math.min(.09,this.recoil+.012),this.lookPitch=ct(this.lookPitch+J(.003,.008)*(this.aiming?.45:1),-1.2,1.15),this.lookYaw+=J(-.0025,.0025);const a=e.aimPos.addScaledVector(bi,.55);t.fx.muzzle(a,bi,this.aiming?.55:.7),t.audio.gun(null,.7),t.hitscan(s,bi,{dmg:this.weapon.dmg,team:e.team,range:420,tracer:!0,color:e.team==="blue"?10475775:16756890,source:e,fromPlayer:!0,weapon:this.weapon.name}),e.ammo<=0&&this.startReload()}startReload(){const t=this.s;!t||t.dead||this.reloading||t.reserve<=0||t.ammo>=this.magSize||(this.reloading=!0,this.reloadT=1.85,this.game.audio.reload())}throwGrenade(){const t=this.game,e=this.s;if(!e||e.dead||this.inVehicle||this.nades<=0)return;this.nades--,t.camera.getWorldDirection(bi);const i=new Kt(this._grenadeGeo,this._grenadeMat);i.position.copy(t.camera.position).addScaledVector(bi,.8),i.castShadow=!0,t.scene.add(i),this.grenades.push({mesh:i,vel:bi.clone().multiplyScalar(19).add(new C(0,4,0)),fuse:2.4,team:e.team}),t.audio.click()}updateGrenades(t){const e=this.game;for(let i=this.grenades.length-1;i>=0;i--){const n=this.grenades[i];n.fuse-=t,n.vel.y-=17*t,n.mesh.position.addScaledVector(n.vel,t);const s=e.world.groundAt(n.mesh.position.x,n.mesh.position.z);n.mesh.position.y<s+.12&&(n.mesh.position.y=s+.12,n.vel.y<-2?(n.vel.y*=-.32,n.vel.x*=.6,n.vel.z*=.6):n.vel.set(n.vel.x*.82,0,n.vel.z*.82)),n.fuse<=0&&(e.explode(n.mesh.position.clone(),9.5,120,n.team,this.s),e.scene.remove(n.mesh),this.grenades.splice(i,1))}}toggleVehicle(){const t=this.game;if(!this.s||this.s.dead)return;if(this.s.inVehicle){this.exitVehicle();return}const e=t.interactVehicle;e&&this.enterVehicle(e)}enterVehicle(t){const e=this.game,i=this.s;!t||t.destroyed||(i.inVehicle=t,t.controlled=!0,t.isPlayerVehicle=!0,i.hidden=!0,i.group.visible=!1,this.aiming=!1,e.interactVehicle=null,e.audio.click(),e.hud.notify(t.name+" — "+(t.type==="jet"?"FLIGHT CONTROL ACTIVE":"SYSTEMS ONLINE")))}exitVehicle(){const t=this.game,e=this.s,i=e.inVehicle;if(!i)return;const n=i.getExitPosition();e.pos.set(n.x,Math.max(t.world.groundAt(n.x,n.z),i.pos.y-.4),n.z),e.inVehicle=null,i.controlled=!1,i.isPlayerVehicle=!1,e.hidden=!0,e.group.visible=!1,e.group.position.copy(e.pos),this.onGround=!0,this.vy=0,!i.onGround&&(i.type==="jet"||i.type==="heli")&&(e.pos.y=i.pos.y,this.vy=-2,this.onGround=!1),t.audio.click()}updateCamera(t,e=!1){const i=this.game,n=this.s;if(!n)return;const s=i.camera,a=e?1:Math.min(1,t*16);let o=72;const l=n.inVehicle;if(i.replay){const h=i.replay.t,u=i.replay.pos,f=i.replay.yaw+1.2+h*.4;s.position.set(u.x+Math.sin(f)*26,u.y+9+h*1.5,u.z+Math.cos(f)*26),s.lookAt(u.x,u.y+1.8,u.z)}else if(l){const h=l;if(o=h.type==="jet"?78:72,i.camPref==="first"){const u=h.cameraLocal("cockpit");h.group.updateMatrixWorld(!0),mi.copy(u),h.group.localToWorld(mi),s.position.lerp(mi,a);const f=h.forward;Mn.copy(s.position).addScaledVector(f,45),Mn.y+=Math.tan(this.lookPitch)*40,s.lookAt(Mn),s.rotateZ(0)}else{const u=h.cameraLocal("third");mi.copy(u).applyAxisAngle(F1,h.yaw),Mn.copy(h.pos),Mn.y+=h.type==="jet"?4:2.2,mi.add(h.pos),mi.y<i.world.groundAt(mi.x,mi.z)+1.2&&(mi.y=i.world.groundAt(mi.x,mi.z)+1.2),s.position.lerp(mi,a),Mn.addScaledVector(h.forward,10),s.lookAt(Mn),(h.type==="jet"||h.type==="heli")&&s.rotateZ(-h.roll*.25)}s.up.set(0,1,0)}else{const h=n.crouch,u=n.pos.y+(this.swimming?.78:h?1.12:1.62),f=Ue+.58;s.position.set(n.pos.x,Math.max(u,f),n.pos.z),s.rotation.order="YXZ",s.rotation.set(this.lookPitch,this.lookYaw,0),o=this.swimming?74:this.aiming?55:72}const c=i.fx.shake||0;if(c>.01&&(s.position.x+=(Math.random()-.5)*c*.5,s.position.y+=(Math.random()-.5)*c*.35,s.position.z+=(Math.random()-.5)*c*.5,s.rotation.z+=(Math.random()-.5)*c*.03),!e){const h=St(s.fov,o,Math.min(1,t*10));Math.abs(h-s.fov)>.05&&(s.fov=h,s.updateProjectionMatrix())}}toggleCamera(){const t=this.game;if(!this.s?.inVehicle){t.camPref="first",t.settings.camera="first",t.hud?.notify("ON FOOT — FIRST-PERSON VIEW",1.6);return}t.camPref=t.camPref==="first"?"third":"first",t.settings.camera=t.camPref,t.saveSettings(),t.hud.notify(t.camPref==="first"?"FIRST PERSON":"THIRD PERSON")}fireIgla(){const t=this.game;if(!this.s||this.s.dead||this.inVehicle||this.dead)return;if(this.iglaAmmo<=0){t.hud?.notify("IGLA — NO MISSILES REMAINING",1.6);return}if(this.iglaCd>0)return;t.aa?.playerLaunch(this)||t.hud?.notify("IGLA — LAUNCH FAILED",1.2)}dropFlares(){const t=this.game,e=this.inVehicle;if(e){if(e.type!=="jet"&&e.type!=="heli"){t.hud?.notify("NO COUNTERMEASURES ON THIS VEHICLE",1.6);return}if(e.flares<=0){t.hud?.notify("FLARES DEPLETED",1.4);return}if(e.flareCd>0){t.hud?.notify("COUNTERMEASURES RECHARGING",1.1);return}t.aa?.spawnFlares(e)&&t.audio.click()}}toggleCrouch(){this.game.crouch=!this.game.crouch,this.s&&(this.s.crouch=this.game.crouch)}tryJump(){this.jumpQueued=!0}onDamaged(t,e){this.lastDamage=this.game.time;const i=this.s;i&&i.health<30&&this.game.audio.alarm()}die(t){this.deaths++,this.dead=!0,this.aiming=!1,this.reloading=!1,this.s.reloading=!1,this.respawnT=this.game.replay?5:5.5,this.game.spectating=!0,this.game.interactVehicle=null,this.game.exitPointerLock()}respawn(t,e){const i=this.game,n=this.s;this.dead=!1,this.respawnT=0,this.reloading=!1,this.reloadT=0,this.fireCd=0,this.vy=0,this.onGround=!0,this.stamina=100,this.iglaAmmo=2,this.iglaCd=0,this.swimming=!1,n.swimming=!1,this.grenades.forEach(s=>i.scene.remove(s.mesh)),this.grenades.length=0,this.nades=3,n.inVehicle&&(n.inVehicle.controlled=!1,n.inVehicle=null),n.dead=!1,n.health=100,n.pos.set(t,i.world.groundAt(t,e),e),n.group.position.copy(n.pos),n.hidden=!0,n.group.visible=!1,n.marker&&(n.marker.visible=!1),n.ammo=this.magSize,n.reserve=this.weapon.reserve,n.weaponName=this.weapon.name,this.lastDamage=i.time-20,i.spectating=!1,i.replay=null,this.placeCameraBehind(),i.hud.notify("REDEPLOYED")}dispose(){this.grenades.forEach(t=>this.game.scene.remove(t.mesh)),this.grenades.length=0,this.s&&(this.game.scene.remove(this.s.group),this.s=null)}}const B1={recruit:.65,regular:1,veteran:1.4},Jn=new C,Or=new C;class V1{constructor(t){this.game=t,this.respawnT=2,this.objectiveT=0,this.squadTarget={blue:[],red:[]},this.cleanupT=0,this.vehicleScanT=0,this.deployT=0,this.boardT=0,this.transportT=0,this.landingPickT=0}beginDeployment(){this.deployT=7,this.boardT=.4,this.transportT=.2,this.pickSquadTargets();const t=this.game;for(const e of t.soldiers)e.isPlayer||e.dead||e.aiState||(e.aiSquad=e.aiSquad??Math.floor(Math.random()*8),e.aiState={scanT:J(0,.5),target:null,targetVehicle:!1,move:null,stuckT:0,stuckCount:0,lastX:e.pos.x,lastZ:e.pos.z,strafe:Math.random()<.5?1:-1,hold:J(0,1.2),speed:J(4.4,5.4),rally:{x:e.pos.x+J(-6,6),z:e.pos.z+J(-6,6)}});for(const e of["blue","red"]){const i=t.vehicles.filter(a=>a.isLanding&&a.team===e&&!a.destroyed);if(!i.length)continue;const n=i[0],s=t.soldiers.filter(a=>!a.isPlayer&&!a.dead&&a.team===e).sort((a,o)=>he(a.pos.x,a.pos.z,n.pos.x,n.pos.z)-he(o.pos.x,o.pos.z,n.pos.x,n.pos.z)).slice(0,Math.min(14,n.seats));for(const a of s)a.boardCraft=n,a.aiState&&(a.aiState.rally={x:n.pos.x,z:n.pos.z})}}pickSquadTargets(){const t=this.game;for(const e of["blue","red"]){const i=t.capturePoints.filter(o=>t.captureState[o.id].owner!==e).sort((o,l)=>{const c=Math.min(...t.capturePoints.filter(u=>t.captureState[u.id].owner===e).map(u=>he(o.x,o.z,u.x,u.z))),h=Math.min(...t.capturePoints.filter(u=>t.captureState[u.id].owner===e).map(u=>he(l.x,l.z,u.x,u.z)));return c-h}),s=t.capturePoints.filter(o=>t.captureState[o.id].owner===e)[0]||t.capturePoints[0],a=[];for(let o=0;o<8;o++){let l=i.length?i[o%i.length]:s;a.push(l)}this.squadTarget[e]=a}}objectiveFor(t){const e=this.squadTarget[t.team]||[],i=t.aiSquad??0;return e[i%Math.max(1,e.length)]||this.game.capturePoints[0]}los(t,e){const i=e.x-t.x,n=e.z-t.z,s=e.y-t.y,a=Math.hypot(i,n),o=Math.min(20,Math.ceil(a/8));for(let l=1;l<o;l++){const c=l/o,h=t.x+i*c,u=t.z+n*c,f=t.y+s*c;if(Se(h,u)>f+.35)return!1}return!0}findTarget(t){const e=this.game;let i=null,n=190;const s=t.pos.x,a=t.pos.z;for(const o of e.soldiers){if(o.dead||o===t||o.team===t.team)continue;const l=o.inVehicle?o.inVehicle.pos.x:o.pos.x,c=o.inVehicle?o.inVehicle.pos.z:o.pos.z,h=he(s,a,l,c);if(h<n){const u=o.inVehicle?Or.set(l,o.inVehicle.pos.y+2,c):o.headPos;this.los(t.aimPos,u)&&(n=h,i=o)}}if(!i)for(const o of e.vehicles){if(o.destroyed||o.team===t.team)continue;const l=he(s,a,o.pos.x,o.pos.z);if(l<150&&l<n&&this.los(t.aimPos,Or.set(o.pos.x,o.pos.y+2,o.pos.z)))return n=l,i=o,{target:o,isVehicle:!0,dist:l}}return i?{target:i,isVehicle:!1,dist:n}:null}updateSoldiers(t){const e=this.game,i=B1[e.settings.difficulty]||1,n=Qt/2-48;this.objectiveT-=t,this.objectiveT<=0&&(this.objectiveT=9,this.pickSquadTargets()),this.deployT=Math.max(0,this.deployT-t),this.boardT-=t,this.boardT<=0&&(this.boardT=.75,this.tryBoarding());for(const s of e.soldiers){if(s.isPlayer||s.dead||s.inVehicle||s.knocked||s.bailing)continue;s.aiState||(s.aiSquad=Math.floor(Math.random()*8),s.aiState={scanT:J(0,.5),target:null,targetVehicle:!1,move:null,stuckT:0,stuckCount:0,lastX:s.pos.x,lastZ:s.pos.z,strafe:Math.random()<.5?1:-1,hold:J(0,1.5),speed:J(4.4,5.4)});const a=s.aiState;if(a.scanT-=t,a.hold-=t,a.scanT<=0){a.scanT=J(.3,.55);const p=this.findTarget(s);a.target=p?p.target:null,a.targetVehicle=p?p.isVehicle:!1,a.dist=p?p.dist:0}a.target&&(a.target.dead||a.target.destroyed)&&(a.target=null);let o=0,l=0;const c=this.deployT>0?null:a.target,h=s.boardCraft&&!s.boardCraft.destroyed&&!s.boardCraft.inTransport?s.boardCraft:null;if(h)he(s.pos.x,s.pos.z,h.pos.x,h.pos.z)>3&&(o=h.pos.x-s.pos.x,l=h.pos.z-s.pos.z),s.aiming=!1;else if(this.deployT>0){const p=a.rally||s.pos;he(s.pos.x,s.pos.z,p.x,p.z)>4.5&&(o=p.x-s.pos.x,l=p.z-s.pos.z),s.aiming=!1}else if(c){const p=c.pos||c.pos===0?c.pos:null,x=c.inVehicle?c.inVehicle.pos.x:p?p.x:c.pos.x,m=c.inVehicle?c.inVehicle.pos.z:p?p.z:c.pos.z,g=he(s.pos.x,s.pos.z,x,m);g>55?(o=x-s.pos.x,l=m-s.pos.z):g<14?(o=s.pos.x-x,l=s.pos.z-m):(o=-(m-s.pos.z)*a.strafe,l=(x-s.pos.x)*a.strafe),s.aiming=!0,s.yaw=Math.atan2(-(x-s.pos.x),-(m-s.pos.z))}else{const p=this.objectiveFor(s);if(!a.move||!a.targetObj||a.targetObj.id!==p.id||he(s.pos.x,s.pos.z,a.move.x,a.move.z)<6){a.targetObj=p;const m=Math.random()*6.283,g=p.r*.7*Math.sqrt(Math.random());let y=p.x+Math.cos(m)*g,M=p.z+Math.sin(m)*g;for(let _=0;_<5&&e.world.groundAt(y,M)<-.5;_++){const E=Math.random()*6.283,T=p.r*.7*Math.sqrt(Math.random());y=p.x+Math.cos(E)*T,M=p.z+Math.sin(E)*T}a.move={x:y,z:M}}he(s.pos.x,s.pos.z,a.move.x,a.move.z)>4?(o=a.move.x-s.pos.x,l=a.move.z-s.pos.z):a.hold=1,s.aiming=!1}let u=!1;const f=Math.hypot(o,l);if(f>.6&&a.hold<=0){let p=o/f,x=l/f;const m=a.strafe,g=-x*m,y=p*m,M=e.world.groundAt(s.pos.x+p*6,s.pos.z+x*6);M<Ue-1.2&&M>-4.5&&e.world.groundAt(s.pos.x+g*7,s.pos.z+y*7)>Ue-.5&&(p=g,x=y);const E=e.world.groundAt(s.pos.x,s.pos.z)<Ue-.75;let T=c?a.dist>55?a.speed*1.25:a.speed*.8:a.speed*(f>40?1.3:1);E&&(T*=.42);const v=ct(s.pos.x+p*T*t,-n,n),S=ct(s.pos.z+x*T*t,-n,n);s.pos.x=v,s.pos.z=S,E||e.world.resolveCollision(s.pos,.5);const P=e.world.groundAt(s.pos.x,s.pos.z),R=P<Ue-.75;s.swimming=R;const L=R?Math.max(P+.2,Ue+.46):P;s.pos.y=kl.lerp(s.pos.y,L,Math.min(1,t*(R?5:18))),s.yaw=Math.atan2(-p,-x),u=!0}else{const p=e.world.groundAt(s.pos.x,s.pos.z),x=p<Ue-.75;s.swimming=x,s.pos.y=kl.lerp(s.pos.y,x?Math.max(p+.2,Ue+.46):p,Math.min(1,t*(x?5:14)))}const d=e.world.groundAt(s.pos.x,s.pos.z);if(!Number.isFinite(s.pos.x)||!Number.isFinite(s.pos.z)||!Number.isFinite(s.pos.y)||s.pos.y<Math.min(d,Ue)-6){const p=e.capturePoints.find(m=>e.captureState[m.id]?.owner===s.team)||e.capturePoints[0],x=e.pickSpawn(p,"infantry")||{x:p.x,z:p.z};s.pos.set(x.x,e.world.groundAt(x.x,x.z),x.z),s.swimming=!1}if(s.pos.x=ct(s.pos.x,-n,n),s.pos.z=ct(s.pos.z,-n,n),s.animate(t),s.speedVis=u?s.swimming?3:5:0,s.running=u&&!s.swimming&&(c?a.dist>55:f>50),s.crouch=!1,s.fireT=(s.fireT||0)-t,c&&!s.swimming&&s.fireT<=0){const p=c.inVehicle?c.inVehicle.pos:c.pos,x=c.inVehicle?Or.set(p.x,p.y+1.6,p.z):a.targetVehicle?Or.set(c.pos.x,c.pos.y+1.8,c.pos.z):c.aimPos,m=he(s.pos.x,s.pos.z,p.x,p.z);if(m<175&&this.los(s.aimPos,x)){s.fireT=J(.32,.62)*(s.role==="support"?.7:1),Jn.copy(x),Jn.x+=J(-1.4,1.4),Jn.y+=J(-1.2,1.2),Jn.z+=J(-1.4,1.4);const g=s.aimPos.clone();e.fx.muzzle(g,Jn.clone().sub(g).normalize(),.55),e.fx.tracer(g,Jn,s.team==="blue"?10475775:16756890),he(e.camera.position.x,e.camera.position.z,s.pos.x,s.pos.z)<120&&e.audio.gun(null,.3);const y=ct(.46-m*.0024,.08,.4)*i;if(Math.random()<y){const M=(s.role==="support"?J(11,17):s.role==="scout"?J(16,24):J(9,15))*(.75+i*.25);c.takeDamage(M,s)}}}if(a.stuckT+=t,a.stuckT>2.2){const p=he(a.lastX,a.lastZ,s.pos.x,s.pos.z);if(p<.55&&!c){if(a.stuckCount=(a.stuckCount||0)+1,a.move=null,a.strafe*=-1,a.hold=0,a.stuckCount>=3){const x=a.targetObj||this.objectiveFor(s),m=Math.random()*6.283;let g=x.x+Math.cos(m)*x.r*.5,y=x.z+Math.sin(m)*x.r*.5;e.world.groundAt(g,y)<-.5&&(g=x.x,y=x.z),s.pos.set(g,e.world.groundAt(g,y),y),a.stuckCount=0,a.lastX=g,a.lastZ=y}}else p>=.55&&(a.stuckCount=0);a.lastX=s.pos.x,a.lastZ=s.pos.z,a.stuckT=0}}}tryBoarding(){const t=this.game;for(const e of t.soldiers){if(e.isPlayer||e.dead||e.inVehicle||e.knocked||e.bailing)continue;const i=this.objectiveFor(e),n=i&&he(e.pos.x,e.pos.z,i.x,i.z)>165,s=t.world.groundAt(e.pos.x,e.pos.z)<1.2;if(!n&&!s)continue;let a=null,o=999;for(const l of t.vehicles){if(l.destroyed||l.controlled||l.inTransport||l.team!==e.team||!(l.isLanding||l.type==="truck"||l.type==="apc"||l.type==="heli"||l.type==="boat")||l.passengerSpace()<=0)continue;const c=he(l.pos.x,l.pos.z,e.pos.x,e.pos.z);c>32||!l.isLanding&&c>12&&Math.abs(l.speed)>5||c<o&&(o=c,a=l)}a&&a.addPassenger(e)&&(e.aiState=null,e.swimming=!1)}}unloadVehicle(t){const e=this.game,i=t.removePassengers();i.forEach((n,s)=>{const a=s/Math.max(1,i.length)*6.283,o=4+s%3*1.6;let l=t.pos.x+Math.cos(a)*o,c=t.pos.z+Math.sin(a)*o;e.world.groundAt(l,c)<.4&&(l=t.pos.x,c=t.pos.z),n.pos.set(l,e.world.groundAt(l,c),c),n.group.position.copy(n.pos),n.hidden=!1,n.group.visible=!0,n.swimming=!1,n.aiState=null}),t.aiTarget=null}manageTransports(){const t=this.game;for(const e of t.vehicles){if(!e.isLanding||e.destroyed||!e.ai||e.inTransport)continue;const i=e.transportPhase==="load",n=e.beached?70:58;if(i&&e.cargoSpace()>0){const s=t.vehicles.filter(a=>a!==e&&!a.destroyed&&!a.controlled&&!a.inTransport&&a.team===e.team&&a.type!=="jet"&&a.type!=="heli"&&a.type!=="boat").sort((a,o)=>he(e.pos.x,e.pos.z,a.pos.x,a.pos.z)-he(e.pos.x,e.pos.z,o.pos.x,o.pos.z)).slice(0,e.cargoSpace());for(const a of s)he(e.pos.x,e.pos.z,a.pos.x,a.pos.z)>190||(a.aiTarget={x:e.pos.x,z:e.pos.z})}if(e.cargoSpace()>0)for(const s of t.vehicles)s===e||s.destroyed||s.controlled||s.inTransport||s.type==="jet"||s.type==="heli"||s.type==="boat"||s.team!==e.team||he(e.pos.x,e.pos.z,s.pos.x,s.pos.z)>n||e.embarkCargo(s)&&(s.speed=0);if(e.passengerSpace()>0)for(const s of t.soldiers)s.isPlayer||s.dead||s.inVehicle||s.knocked||s.bailing||s.team!==e.team||he(e.pos.x,e.pos.z,s.pos.x,s.pos.z)>n||e.addPassenger(s)}for(const e of t.vehicles){if(e.isLanding||e.destroyed||e.inTransport||!e.ai||!e.passengers.length||!e.aiTarget)continue;he(e.pos.x,e.pos.z,e.aiTarget.x,e.aiTarget.z)<(e.type==="heli"?42:34)&&this.unloadVehicle(e)}}updateVehicleTargets(t){const e=this.game;if(this.transportT-=t,this.transportT<=0&&(this.transportT=.55,this.manageTransports()),this.vehicleScanT-=t,!(this.vehicleScanT>0)){this.vehicleScanT=1.2;for(const i of e.vehicles){if(i.controlled||i.destroyed||i.inTransport)continue;let n=null,s=380;for(const o of e.soldiers){if(o.dead||o.team===i.team)continue;const l=he(i.pos.x,i.pos.z,o.pos.x,o.pos.z);l<s&&(s=l,n=o)}if(i.aiEnemy=n,i.type==="jet"||i.type==="heli"){let o=null,l=1200;for(const c of e.vehicles){if(c===i||c.team===i.team||c.destroyed||c.type!=="jet"&&c.type!=="heli"||c.onGround&&c.pos.y<22)continue;const h=he(i.pos.x,i.pos.z,c.pos.x,c.pos.z);h<l&&(l=h,o=c)}i.aiAirTarget=o}if(!i.ai)continue;const a=i.aiTarget&&he(i.pos.x,i.pos.z,i.aiTarget.x,i.aiTarget.z)<(i.type==="boat"?55:30);if(i.isLanding){const o=i.cargo.length||i.passengers.length;if(i.transportT=(i.transportT||0)+1.2,i.transportPhase==="load")i.aiTarget=i.basePos,(o>=4||i.cargo.length>=1||i.transportT>42)&&i.transportT>6&&(i.transportPhase="assault",i.transportT=0);else if(i.transportPhase==="assault"){if(!i.aiTarget||a||i.aiTarget.owner===i.team||Math.random()<.05){const l=e.capturePoints.filter(h=>h.type!=="carrier"&&h.id!=="B"&&e.captureState[h.id].owner!==i.team),c=e.capturePoints.filter(h=>h.type!=="carrier"&&h.id!=="B");i.aiTarget=l.length?fi(l):c.length?fi(c):null}}else i.aiTarget=i.basePos,(he(i.pos.x,i.pos.z,i.basePos.x,i.basePos.z)<45||i.transportT>90)&&(i.transportPhase="load",i.transportT=0,i.beached=!1)}else if(!i.aiTarget||a||Math.random()<.06)if(i.type==="boat"){let o=null;for(let l=0;l<12;l++){const c=Math.random()*6.283,h=60+Math.random()*160,u=i.basePos.x+Math.cos(c)*h,f=i.basePos.z+Math.sin(c)*h;if(Se(u,f)<-2.5){o={x:u,z:f};break}}i.aiTarget=o||{x:i.basePos.x,z:i.basePos.z}}else{const o=e.capturePoints.filter(l=>e.captureState[l.id].owner!==i.team);i.aiTarget=o.length?fi(o):fi(e.capturePoints)}}}}maintain(t){const e=this.game,i=e.match;if(!(!i||!i.active||i.over)){if(this.cleanupT-=t,this.respawnT-=t,this.cleanupT<=0){this.cleanupT=1.5;for(let n=e.soldiers.length-1;n>=0;n--){const s=e.soldiers[n];!s.isPlayer&&s.dead&&e.time-(s.deathTime||0)>12&&(s.dispose(),e.soldiers.splice(n,1))}}if(!(this.respawnT>0)){this.respawnT=2.4;for(const n of["blue","red"]){const s=e.botTarget?.[n]||0,a=e.soldiers.filter(c=>c.team===n&&!c.dead&&!c.isPlayer).length;if(a>=s||i[n+"Tickets"]<=0)continue;const o=e.capturePoints.filter(c=>e.captureState[c.id].owner===n);if(!o.length)continue;const l=Math.min(3,s-a);for(let c=0;c<l;c++){const h=fi(o),u=e.pickSpawn(h,"infantry");u&&e.spawnBot(n,u.x+J(-4,4),u.z+J(-4,4))}}}}}}const G1=new C(0,0,-1),Sn=new C,As=new C,hh=new vi;function H1(){const r=new Vt;r.cyl(.075,.11,1.9,7,14276294,[0,0,0],[Math.PI/2,0,0]),r.cone(.11,.38,7,10436403,[0,0,-1.13],[-Math.PI/2,0,0]);for(let t=0;t<4;t++){const e=t*Math.PI/2;r.box(.22,.018,.34,4936532,[Math.sin(e)*.16,Math.cos(e)*.16,.72],[0,0,e])}return r.merge()}const Eu=H1(),W1=new ze(.19,6,4);function X1(){const r=new Xt,t=new Vt;t.cyl(.7,.95,.24,10,5068110,[0,.12,0]),t.cyl(.11,.13,1.55,7,5002066,[0,.95,0]);for(let o=0;o<3;o++){const l=o/3*Math.PI*2;t.box(.09,1.35,.09,5857630,[Math.cos(l)*.56,.7,Math.sin(l)*.56],[Math.sin(l)*.27,0,-Math.cos(l)*.27])}t.box(.34,.25,.42,2963255,[0,1.55,0]),t.box(.5,.16,.5,3950664,[0,1.32,0]),t.box(.3,.18,.16,1910568,[0,1.72,.24]),t.sphere(.06,8312319,[0,1.74,.32],6);const e=t.mesh(Yt());r.add(e);const i=new Xt;i.position.set(0,1.55,0);const n=new Vt;n.cyl(.19,.22,1.35,9,4872771,[0,.05,0],[Math.PI/2,0,0]),n.cyl(.25,.25,.11,9,2436393,[0,.05,-.71],[Math.PI/2,0,0]),n.cyl(.24,.24,.1,9,2436393,[0,.05,.7],[Math.PI/2,0,0]),n.box(.22,.2,.35,3555898,[0,-.2,-.2]),n.box(.08,.25,.08,2765358,[.24,-.05,.1]),n.sphere(.055,8312319,[.18,.23,-.58],6);const s=n.mesh(Yt());i.add(s);const a=new Kt(Eu,new Oe({color:14276294,roughness:.55,metalness:.25}));return a.position.set(0,.05,-.95),i.add(a),r.add(i),{group:r,pivot:i,loaded:a}}class q1{constructor(t){this.game=t,this.sites=[],this.missiles=[],this.decoys=[],this.trailT=0,this.buildSites()}buildSites(){const t=this.game.capturePoints||[];for(const e of t){const i=(e.x+e.z)*.0017,n=e.x+Math.cos(i)*15,s=e.z+Math.sin(i)*15,a=X1(),o=e.type==="carrier"?(e.alt||13)+1.2:this.game.world.groundAt(n,s),l=Math.atan2(-(0-n),-(0-s));a.group.position.set(n,o,s),a.group.rotation.y=l,a.group.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),this.game.scene.add(a.group),this.sites.push({base:e.id,x:n,z:s,y:o+1.7,group:a.group,pivot:a.pivot,owner:"neutral",cooldown:J(1,4),aimYaw:l,target:null})}}clear(){for(const t of this.missiles)this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.();for(const t of this.decoys)this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.();this.missiles.length=0,this.decoys.length=0;for(const t of this.sites)t.target=null,t.cooldown=J(1,4),t.owner="neutral";this.game.lockTarget=null}dispose(){this.clear();for(const t of this.sites)this.game.scene.remove(t.group);this.sites.length=0}isAir(t){return!!(t&&!t.destroyed&&(t.type==="jet"||t.type==="heli"))}isFlying(t){return this.isAir(t)&&(!t.onGround||t.pos.y>Ue+8)}findAirTarget(t,e,i,n,s=760,a=null,o=-.2){let l=null,c=-1e9;for(const h of this.game.vehicles){if(h.team===t||!this.isFlying(h))continue;const u=Math.hypot(h.pos.x-e,h.pos.z-n);if(u>s||a&&(Sn.set(h.pos.x-e,h.pos.y-i,h.pos.z-n).normalize(),Sn.dot(a)<o))continue;const f=s-u+(h.pos.y>12?110:0);f>c&&(c=f,l=h)}return l}update(t){const e=this.game;this.trailT-=t;for(const n of this.sites){const s=e.captureState[n.base];if(n.owner=s?s.owner:"neutral",n.cooldown-=t,n.owner==="neutral"){n.target=null;continue}if((!n.target||n.target.destroyed)&&(n.target=this.findAirTarget(n.owner,n.x,n.y,n.z,720)),!n.target)continue;const a=n.target.pos.x-n.x,o=n.target.pos.z-n.z,l=n.target.pos.y+1.2-n.y;let h=(Math.atan2(-a,-o)-n.aimYaw+Math.PI*3)%(Math.PI*2)-Math.PI;if(n.aimYaw+=ct(h,-t*1.8,t*1.8),n.pivot.rotation.y=n.aimYaw-n.group.rotation.y,n.pivot.rotation.x=ct(-Math.atan2(l,Math.hypot(a,o))*.7,-.6,.45),n.cooldown<=0&&Math.abs(h)<.55){const u=new C(n.x,n.y+.1,n.z);this.launch(u,n.target,n.owner,null,!0),n.cooldown=J(7.5,11.5)}}for(const n of e.vehicles){if(!this.isAir(n)||n.controlled||n.flares<=0||n.flareCd>0)continue;let s=!1;for(const a of this.missiles)if(a.team!==n.team&&a.pos.distanceToSquared(n.pos)<340*340){s=!0;break}s&&Math.random()<t*2.4&&this.spawnFlares(n)}for(let n=this.decoys.length-1;n>=0;n--){const s=this.decoys[n];s.life-=t,s.vel.y-=5.5*t,s.pos.addScaledVector(s.vel,t),s.mesh.position.copy(s.pos),Math.random()<t*18&&(e.fx.fire(s.pos,.22),e.fx.smoke(s.pos,.18,.55,11053728)),s.life<=0&&(e.scene.remove(s.mesh),s.mesh.material?.dispose?.(),this.decoys.splice(n,1))}for(let n=this.missiles.length-1;n>=0;n--){const s=this.missiles[n];s.life-=t;let a=s.target;if(a&&a.destroyed&&(a=null),a&&a.team&&a.team===s.team&&(a=null),!s.onDecoy&&a){let c=null,h=75;for(const u of this.decoys){if(u.team===s.team)continue;const f=u.pos.distanceTo(s.pos);f<h&&(h=f,c=u)}c&&Math.random()<t*3.8&&(s.target=c,s.onDecoy=!0,a=c)}a||(s.onDecoy=!1,a=this.findAirTarget(s.team,s.pos.x,s.pos.y,s.pos.z,850,s.vel.clone().normalize(),-.55),s.target=a);const o=a?a.pos||a.mesh?.position:null;if(o){if(Sn.copy(o),s.onDecoy||(Sn.y+=1.4),As.copy(Sn).sub(s.pos),As.length()<7.5||s.life<=0){this.detonate(s),this.missiles.splice(n,1);continue}As.normalize().multiplyScalar(s.speed),s.vel.lerp(As,ct(t*4.2,0,1)),s.vel.lengthSq()<1&&s.vel.copy(As)}else s.vel.y-=4*t;s.pos.addScaledVector(s.vel,t),s.mesh.position.copy(s.pos),hh.setFromUnitVectors(G1,s.vel.clone().normalize()),s.mesh.quaternion.copy(hh),this.trailT<=0&&(e.fx.smoke(s.pos.clone(),.16,.8,12171438),e.fx.fire(s.pos.clone(),.12));const l=e.world.groundAt(s.pos.x,s.pos.z);(s.pos.y<l+.3||s.pos.y<Ue-.5)&&(this.detonate(s),this.missiles.splice(n,1))}this.trailT<=0&&(this.trailT=.035);const i=e.playerCtrl;if(i&&i.s&&!i.s.inVehicle&&!i.s.dead&&i.iglaAmmo>0){const n=e.camera;n.getWorldDirection(Sn),e.lockTarget=this.findAirTarget(i.team,n.position.x,n.position.y,n.position.z,980,Sn,.55)}else e.lockTarget=null}launch(t,e,i,n=null,s=!1){const a=new Kt(Eu,new Oe({color:14276294,roughness:.5,metalness:.3,emissive:3805963,emissiveIntensity:.35}));a.position.copy(t),a.castShadow=!0,this.game.scene.add(a);const o=e?new C().copy(e.pos).sub(t).normalize():new C(0,.2,-1).normalize(),l={mesh:a,pos:t.clone(),vel:o.multiplyScalar(52),speed:58,target:e,team:i,source:n,life:12,onDecoy:!1,fromSite:s};return this.missiles.push(l),this.game.audio.boom(t,.18),l}playerLaunch(t,e=null){const i=this.game,n=t.s;if(!n||n.dead||t.iglaAmmo<=0||t.iglaCd>0)return!1;const s=i.camera,a=s.getWorldDirection(new C),o=s.position.clone().addScaledVector(a,1.2);return o.y-=.18,e||(e=this.findAirTarget(n.team,o.x,o.y,o.z,1100,a,.42)),this.launch(o,e,n.team,n,!1),t.iglaAmmo--,t.iglaCd=1.4,i.hud.notify(e?"IGLA LAUNCHED — LOCK ACQUIRED":"IGLA LAUNCHED — SEEKING TARGET",2.1),i.audio.boom(o,.13),!0}spawnFlares(t){if(!t||t.destroyed||t.flareCd>0||t.flares<=0)return!1;t.flares--,t.flareCd=5.5;const e=t.pos.clone(),i=new C(Math.cos(t.yaw),0,-Math.sin(t.yaw)),n=new C(-Math.sin(t.yaw),0,-Math.cos(t.yaw));for(let s=0;s<6;s++){const a=new Be({color:s%2?16773296:16738869,transparent:!0,opacity:1,blending:an,depthWrite:!1}),o=new Kt(W1,a),l=e.clone().addScaledVector(n,3+J(0,2)).addScaledVector(i,J(-2.4,2.4));l.y+=J(-.3,.3),o.position.copy(l),this.game.scene.add(o),this.decoys.push({mesh:o,pos:l,life:J(3.4,5.2),team:t.team,vel:new C(J(-7,7),J(-2,3),J(-7,7)).addScaledVector(n,8)})}return this.game.audio.launch?.(t.pos),this.game.hud?.notify("FLARES DEPLOYED — "+t.flares+" SALVO LEFT",2),!0}detonate(t){const e=t.pos.clone();this.game.explode(e,t.onDecoy?3.5:7.5,t.onDecoy?20:95,t.team,t.source,!1),t.mesh.parent&&this.game.scene.remove(t.mesh),t.mesh.material?.dispose?.()}}const uh={blue:4956136,red:15229263,neutral:10135206};class Y1{constructor(t){this.game=t,this.match=null,this.rallyT=0}reset(t,e,i={}){const n=this.game,s=i.tickets||350;this.match={mode:e,playerTeam:t,startTickets:s,blueTickets:s,redTickets:s,active:!0,over:!1,noEnd:e==="sandbox"||e==="testing",startedAt:n.time,endAt:n.time+900,blueDeaths:0,redDeaths:0},n.match=this.match,n.matchTime=0,n.captureTime={};for(const a of n.capturePoints){n.captureTime[a.id]=0;const o=n.captureState[a.id];o.owner=a.start,o.progress=a.start==="neutral"?0:100,o.captureTeam=null,o.contested=!1,this.paintFlag(a.id,o.owner)}return n.zoneCounts={},this.match}paintFlag(t,e){const i=this.game.world.flags&&this.game.world.flags[t];i&&i.clothMat&&i.clothMat.color.setHex(uh[e]||uh.neutral)}onDeath(t){const e=this.match;!e||e.over||(t==="blue"?(e.blueTickets=Math.max(0,e.blueTickets-.45),e.blueDeaths++):t==="red"&&(e.redTickets=Math.max(0,e.redTickets-.45),e.redDeaths++))}capturePointNear(t,e,i=0){for(const n of this.game.capturePoints)if(he(t,e,n.x,n.z)<n.r+i)return n;return null}update(t){const e=this.game,i=this.match;if(!i||!i.active||i.over)return;e.matchTime+=t;let n=0,s=0;const a={};for(const l of e.capturePoints){let c=0,h=0;for(const d of e.soldiers){if(d.dead)continue;const p=d.inVehicle?d.inVehicle.pos.x:d.pos.x,x=d.inVehicle?d.inVehicle.pos.z:d.pos.z;he(p,x,l.x,l.z)>l.r||(d.team==="blue"?c++:h++)}a[l.id]={blue:c,red:h};const u=e.captureState[l.id],f=u.owner;if(c>0&&h>0)u.contested=!0,u.captureTeam=null;else if(c>0||h>0){u.contested=!1;const d=c>0?"blue":"red",p=c>0?c:h;if(u.owner===d)u.progress=100,u.captureTeam=null;else{u.captureTeam!==d&&(u.captureTeam=d,u.progress=0);const x=100/7.5*ct(.55+p*.32,.55,2.4);u.progress=Math.min(100,u.progress+t*x),u.progress>=100&&(u.owner=d,u.progress=100,u.captureTeam=null,e.captureTime[l.id]=e.matchTime,this.onCaptured(l,d,c,h))}}else u.contested=!1,u.captureTeam&&u.owner!==u.captureTeam?(u.progress=Math.max(0,u.progress-t*8),u.progress<=0&&(u.captureTeam=null)):u.owner!=="neutral"&&(u.progress=100);u.owner==="blue"?n++:u.owner==="red"&&s++,f!==u.owner&&this.paintFlag(l.id,u.owner)}if(e.zoneCounts=a,e.blueFlags=n,e.redFlags=s,!i.noEnd){const l=n-s;if(l>0?i.redTickets=Math.max(0,i.redTickets-t*(.16+.11*(l-1))):l<0&&(i.blueTickets=Math.max(0,i.blueTickets-t*(.16+.11*(-l-1)))),i.redTickets<=0||i.blueTickets<=0){this.finish(i.blueTickets<=0?"red":"blue");return}if(e.time>i.endAt){const c=i.blueTickets===i.redTickets?n===s?"draw":n>s?"blue":"red":i.blueTickets>i.redTickets?"blue":"red";this.finish(c);return}}const o=e.playerCtrl;o&&o.dead&&o.respawnT>0&&(o.respawnT-=t,o.respawnT<=0&&e.respawnPlayer()),this.rallyT-=t,this.rallyT<=0&&(this.rallyT=15+Math.random()*12,e.audio.radio(),e.hud.radio(e.audio.radioText()))}onCaptured(t,e,i,n){const s=this.game;this.match,s.hud.toast(t.name,e),s.audio.alarm(),this.paintFlag(t.id,e);const a=t.start==="neutral"?"SECURED":"CAPTURED";s.hud.radio(`<b class="${e}">${t.name}</b> ${a} — ${i} BLUE / ${n} RED`);const o=s.playerCtrl,l=s.captureState[t.id];o&&o.s&&!o.s.dead&&l.owner===o.team&&he(o.s.inVehicle?o.s.inVehicle.pos.x:o.s.pos.x,o.s.inVehicle?o.s.inVehicle.pos.z:o.s.pos.z,t.x,t.z)<t.r&&e===o.team&&(o.captures++,s.hud.notify(`CAPTURE CREDIT +1 — ${t.name}`,2.6),s.audio.hit(!0)),e===s.playerCtrl?.team&&l.owner===e&&s.hud.notify(`OBJECTIVE ${t.name} SECURED`,2.2)}finish(t){const e=this.game,i=this.match;!i||i.over||(i.over=!0,i.active=!1,i.winner=t,e.onMatchEnd(t))}}const et=r=>document.getElementById(r),Rs={blue:"#4b9fe8",red:"#e8614f",neutral:"#9aa6a6"},$1=["loading","menu","deploy","settings","controlsScreen","about","results","mapScreen"],dh=["TIP // Capture points bleed enemy tickets. Hold more flags than the enemy to win.","TIP // Vehicles spawn at friendly capture points. Lose the flag, lose the armour.","TIP // Helicopters need collective input. SPACE lifts, CTRL settles.","TIP // A tank round carries splash damage. Aim for clustered infantry.","TIP // First person is tighter; third person shows more of the battlefield.","TIP // Enter any vehicle with E. Touch players use the USE button.","TIP // The carrier is a mobile airbase. Jets launch from its deck."];function ja(r){const t=Math.min(r.width,r.height)*.94;return{size:t,x:(r.width-t)/2,y:(r.height-t)/2}}function Fr(r,t,e){return[e.x+(r+Qt/2)/Qt*e.size,e.y+(t+Qt/2)/Qt*e.size]}function fh(r,t,e){return{x:(r-e.x)/e.size*Qt-Qt/2,z:(t-e.y)/e.size*Qt-Qt/2}}class K1{constructor(t){this.game=t,this.team="blue",this.selectedSpawn=null,this.pendingMode="play",this.returnTo="menu",this.tipIdx=0,this.loadT=0,this._bind(),this._buildSpawnPanel(),this._applyDeviceLabels(),this.renderSpawnList(),this.drawMenuMap(),this.drawLoadMap(),this._setTips(),setInterval(()=>this._setTips(),5200),window.addEventListener("resize",()=>{this.drawMenuMap(),this.drawDeployMap(),this.updateRotateWarn()}),this.updateRotateWarn()}$(t){return et(t)}qsa(t){return Array.from(document.querySelectorAll(t))}showScreen(t){for(const e of $1){const i=et(e);i&&i.classList.toggle("hidden",e!==t)}this.game.mapOpen=t==="mapScreen"}hideScreens(){this.showScreen(null)}showMenu(){this.showScreen("menu"),this.game.paused=!0,this.selectedSpawn=this._firstOwned(this.team),this.drawMenuMap()}_firstOwned(t){const e=this.game,i=e.capturePoints.filter(s=>e.captureState[s.id].owner===t);return(i.find(s=>s.key==="landing"||s.key==="airstrip")||i[0]||e.capturePoints[0]).id}openDeploy(t="play"){this.pendingMode=t,this.team=this.game.playerTeamPref||"blue",this.selectedSpawn=this._firstOwned(this.team),this.showScreen("deploy"),this.syncDeploy(),this.game.paused=!0,et("condition-readout").textContent=t==="play"?"CONQUEST":t==="sandbox"?"SANDBOX":"CONQUEST"}syncDeploy(){const t=this.game;this.qsa(".team-btn").forEach(e=>e.classList.toggle("active",e.dataset.team===this.team)),et("spawn-owner").textContent=this.team.toUpperCase()+" HELD",et("spawn-owner").className="owner "+this.team,et("bots-val").textContent=t.settings.botCount,et("bots-range").value=t.settings.botCount,this.qsa("#difficulty button").forEach(e=>e.classList.toggle("active",e.dataset.diff===t.settings.difficulty)),this.qsa("#tickets button").forEach(e=>e.classList.toggle("active",+e.dataset.tick===t.settings.tickets)),this.renderSpawnList(),this.drawDeployMap()}renderSpawnList(){const t=this.game,e=et("spawn-list");if(e){e.innerHTML="";for(const i of t.capturePoints){const n=t.captureState[i.id],s=n.owner===this.team,a=document.createElement("div");a.className="spawn-row"+(this.selectedSpawn===i.id?" active":"")+(s?"":" unavailable"),a.dataset.spawn=i.id,a.innerHTML=`<i class="sdot" style="background:${Rs[n.owner]}"></i><span class="sname">${i.name}</span><small>${i.id}</small><b class="sgo">${s?"DEPLOY":"LOCKED"}</b>`,a.title=s?`Deploy at ${i.name}`:`${i.name} is held by ${n.owner}`,a.addEventListener("click",()=>{if(!s){et("spawn-note").textContent="That point is not under your control. Choose another insertion point.";return}this.selectedSpawn=i.id,this.game.selectedSpawnId=i.id,this.renderSpawnList(),this.drawDeployMap(),et("spawn-note").textContent=`${i.name} — safe infantry insertion. Vehicles available at this point: ${this._vehicleSummary(i.id)}.`}),a.querySelector(".sgo").addEventListener("click",l=>{if(l.stopPropagation(),!s){et("spawn-note").textContent="That point is not under your control. Choose another insertion point.";return}this.selectedSpawn=i.id,this.game.selectedSpawnId=i.id,this._deployNow()}),e.appendChild(a)}if(this.selectedSpawn){const i=t.capturePoints.find(n=>n.id===this.selectedSpawn);i&&(et("spawn-note").textContent=`${i.name} — safe infantry insertion. Vehicles available at this point: ${this._vehicleSummary(i.id)}.`)}}}_deployNow(){this.game.deploy({mode:this.pendingMode,team:this.team,spawnId:this.selectedSpawn,bots:this.game.settings.botCount,tickets:this.game.settings.tickets,difficulty:this.game.settings.difficulty})}_vehicleSummary(t){const e=this.game.world.spawns[t];if(!e)return"none";const i=[];for(const n of["tanks","apcs","trucks","buggies","helis","jets","boats"])e[n]&&e[n].length&&i.push(`${e[n].length} ${n}`);return i.length?i.join(", "):"infantry only"}drawMenuMap(){const t=et("menu-map");if(!t)return;const e=t.getContext("2d"),i=t.width,n=t.height;e.clearRect(0,0,i,n);const s=this.game.world?.mapCanvas;if(s){e.drawImage(s,0,0,i,n),e.fillStyle="rgba(3,9,12,.42)",e.fillRect(0,0,i,n),e.strokeStyle="rgba(120,180,200,.16)",e.lineWidth=1;for(let l=1;l<8;l++)e.beginPath(),e.moveTo(i*l/8,0),e.lineTo(i*l/8,n),e.stroke(),e.beginPath(),e.moveTo(0,n*l/8),e.lineTo(i,n*l/8),e.stroke();for(const l of this.game.capturePoints){const c=this.game.captureState[l.id],[h,u]=Fr(l.x,l.z,{size:i,x:0,y:0});e.beginPath(),e.arc(h,u,8,0,7),e.fillStyle=Rs[c.owner],e.fill(),e.strokeStyle="rgba(0,0,0,.5)",e.stroke(),e.font='bold 9px "Courier New"',e.fillStyle="#eaf2f4",e.textAlign="center",e.fillText(l.id,h,u-12)}const o=this.game.world.carrier;if(o){const[l,c]=Fr(o.center.x,o.center.z,{size:i,x:0,y:0});e.save(),e.translate(l,c),e.fillStyle="#e9b95a",e.fillRect(-5,-12,10,24),e.strokeStyle="#071014",e.strokeRect(-5,-12,10,24),e.restore()}}else{e.fillStyle="#071014",e.fillRect(0,0,i,n),e.strokeStyle="rgba(120,180,200,.15)";for(let o=1;o<12;o++)e.beginPath(),e.moveTo(i*o/12,0),e.lineTo(i*o/12,n),e.stroke(),e.beginPath(),e.moveTo(0,n*o/12),e.lineTo(i,n*o/12),e.stroke()}e.save(),e.globalCompositeOperation="lighter";const a=e.createLinearGradient(0,0,i,0);a.addColorStop(0,"rgba(80,180,220,0)"),a.addColorStop(1,"rgba(80,180,220,.12)"),e.fillStyle=a,e.fillRect(0,0,i,n),e.restore(),this.menuTime=performance.now()}drawDeployMap(){const t=et("deploy-map");if(!t)return;const e=t.getBoundingClientRect();if(e.width>20&&e.height>20){const h=Math.min(2,window.devicePixelRatio||1),u=Math.round(e.width*h),f=Math.round(e.height*h);(t.width!==u||t.height!==f)&&(t.width=u,t.height=f)}const i=this.game,n=t.getContext("2d"),s=t.width,a=t.height;n.clearRect(0,0,s,a),n.fillStyle="#04090c",n.fillRect(0,0,s,a);const o=ja(t),l=i.world?.mapCanvas;l&&(n.imageSmoothingEnabled=!0,n.drawImage(l,o.x,o.y,o.size,o.size),n.fillStyle="rgba(2,8,11,.36)",n.fillRect(o.x,o.y,o.size,o.size)),n.strokeStyle="rgba(120,180,200,.14)",n.lineWidth=1;for(let h=1;h<12;h++)n.beginPath(),n.moveTo(o.x+o.size*h/12,o.y),n.lineTo(o.x+o.size*h/12,o.y+o.size),n.stroke(),n.beginPath(),n.moveTo(o.x,o.y+o.size*h/12),n.lineTo(o.x+o.size,o.y+o.size*h/12),n.stroke();for(const h of i.capturePoints){const u=i.captureState[h.id],[f,d]=Fr(h.x,h.z,o),p=h.r/Qt*o.size,x=u.owner===this.team;if(n.beginPath(),n.arc(f,d,Math.max(16,p),0,7),n.fillStyle=Rs[u.owner]+"22",n.fill(),n.strokeStyle=Rs[u.owner],n.lineWidth=x?2.4:1.4,n.stroke(),n.beginPath(),n.arc(f,d,5,0,7),n.fillStyle=Rs[u.owner],n.fill(),n.font='bold 16px "Courier New"',n.fillStyle="#eef5f7",n.textAlign="center",n.fillText(h.id,f,d-Math.max(16,p)-8),n.font='10px "Courier New"',n.fillStyle="rgba(215,232,238,.82)",n.fillText(h.name,f,d+Math.max(16,p)+15),n.font='bold 8px "Courier New"',n.fillStyle=x?"#e9b95a":"rgba(160,180,190,.7)",n.fillText(x?"DEPLOYABLE":u.owner.toUpperCase(),f,d+Math.max(16,p)+27),this.selectedSpawn===h.id){const m=performance.now()/400;n.beginPath(),n.arc(f,d,Math.max(16,p)+7+Math.sin(m)*3,0,7),n.strokeStyle="#e9b95a",n.lineWidth=2,n.setLineDash([7,7]),n.stroke(),n.setLineDash([]),n.beginPath(),n.moveTo(f,d-Math.max(16,p)-24),n.lineTo(f-5,d-Math.max(16,p)-33),n.lineTo(f+5,d-Math.max(16,p)-33),n.closePath(),n.fillStyle="#e9b95a",n.fill()}}const c=i.world?.carrier;if(c){const[h,u]=Fr(c.center.x,c.center.z,o);n.save(),n.translate(h,u),n.fillStyle="#e9b95a",n.fillRect(-8,-26,16,52),n.strokeStyle="#071014",n.lineWidth=2,n.strokeRect(-8,-26,16,52),n.fillStyle="#071014",n.fillRect(-2,-22,4,24),n.restore()}n.font='9px "Courier New"',n.fillStyle="rgba(150,180,190,.55)",n.textAlign="left",n.fillText("RAVEN ARCHIPELAGO // TACTICAL OVERVIEW",o.x+10,o.y+18),n.textAlign="right",n.fillText("CLICK A FRIENDLY FLAG TO SELECT",o.x+o.size-10,o.y+o.size-10)}drawLoadMap(){const t=et("load-map");if(!t)return;const e=t.getContext("2d"),i=t.width,n=t.height;e.fillStyle="#05090c",e.fillRect(0,0,i,n),e.strokeStyle="rgba(90,150,170,.22)",e.lineWidth=1;for(let s=1;s<8;s++)e.beginPath(),e.moveTo(i*s/8,0),e.lineTo(i*s/8,n),e.stroke(),e.beginPath(),e.moveTo(0,n*s/8),e.lineTo(i,n*s/8),e.stroke();e.fillStyle="rgba(75,159,232,.24)";for(let s=0;s<14;s++){const a=Math.random()*i,o=Math.random()*n,l=1+Math.random()*3;e.beginPath(),e.arc(a,o,l,0,7),e.fill()}e.strokeStyle="rgba(75,159,232,.5)",e.beginPath(),e.arc(i/2,n/2,i*.34,0,7),e.stroke(),e.font='9px "Courier New"',e.fillStyle="rgba(160,200,215,.65)",e.textAlign="center",e.fillText("SCANNING THEATRE",i/2,n-18)}setLoading(t,e){const i=et("load-bar"),n=et("load-pct"),s=et("load-status");i&&(i.style.width=Math.round(t*100)+"%"),n&&(n.textContent=Math.round(t*100)+"%"),s&&e&&(s.textContent=e),this.game.world&&t>.6&&this.drawLoadMap()}_setTips(){const t=et("load-tip");t&&(t.textContent=dh[this.tipIdx++%dh.length])}_applyDeviceLabels(){const t=this.game,e=t.device,i=e.mobile?e.isAndroid?"ANDROID":e.isIOS?"APPLE":"MOBILE":"DESKTOP";et("btn-device").textContent="DEVICE: "+i,et("device-foot").textContent=`${e.platform} · ${e.cores} CORES · ${(e.gpu||"").slice(0,40)}`,et("settings-device").textContent=e.platform,et("controls-device").textContent=(e.touch?"TOUCH + ":"")+"KEYBOARD/MOUSE",et("dev-platform").textContent=e.platform,et("dev-class").textContent=e.mobile?e.coarse?"TOUCH MOBILE":"MOBILE BROWSER":"DESKTOP CLASS",et("dev-gpu").textContent=e.gpu||"—",et("dev-input").textContent=e.touch?"TOUCH / GESTURE":"MOUSE + KEYBOARD",et("dev-preset").textContent=(t.settings.quality||e.preset).toUpperCase()}updateRotateWarn(){const t=et("rotate-warn");if(!t)return;const e=this.game.device.mobile&&window.innerHeight>window.innerWidth&&this.game.inMatch;t.classList.toggle("hidden",!e)}_setTimeWeather(){const t=this.game.world;if(!t)return;const e=Math.floor(t.timeOfDay),i=Math.floor(t.timeOfDay%1*60);et("menu-time").textContent=String(e).padStart(2,"0")+":"+String(i).padStart(2,"0"),et("menu-weather").textContent=(t.weather||"clear").toUpperCase(),et("settings-device").textContent=this.game.device.platform}_bind(){this.qsa("[data-menu]").forEach(e=>e.addEventListener("click",()=>{const i=e.dataset.menu;this.game.audioInit(),i==="play"?this.openDeploy("play"):i==="instant"?this.game.startQuick("instant"):i==="sandbox"?this.game.startQuick("sandbox"):i==="testing"?this.game.startQuick("testing"):i==="settings"?(this.returnTo="menu",this.showScreen("settings"),this.syncSettings()):i==="controls"?this.showScreen("controlsScreen"):i==="about"&&this.showScreen("about")})),et("btn-device").addEventListener("click",()=>{this.returnTo="menu",this.showScreen("settings"),this.syncSettings()}),et("btn-sound").addEventListener("click",()=>this.toggleSound()),this.qsa("[data-back]").forEach(e=>e.addEventListener("click",()=>{this.game.audio.click(),this.returnTo==="pause"?(this.returnTo="menu",this.showScreen(null),this.showPause(!0)):this.showMenu()})),this.qsa(".team-btn").forEach(e=>e.addEventListener("click",()=>{this.team=e.dataset.team,this.game.playerTeamPref=this.team,this.game.capturePoints.some(i=>i.id===this.selectedSpawn&&this.game.captureState[i.id].owner===this.team)||(this.selectedSpawn=this._firstOwned(this.team)),this.game.selectedSpawnId=this.selectedSpawn,this.game.audio.click(),this.syncDeploy()})),et("bots-range").addEventListener("input",e=>{this.game.settings.botCount=+e.target.value,et("bots-val").textContent=e.target.value,this.game.saveSettings()}),this.qsa("#difficulty button").forEach(e=>e.addEventListener("click",()=>{this.game.settings.difficulty=e.dataset.diff,this.qsa("#difficulty button").forEach(i=>i.classList.toggle("active",i===e)),this.game.saveSettings(),this.game.audio.click()})),this.qsa("#tickets button").forEach(e=>e.addEventListener("click",()=>{this.game.settings.tickets=+e.dataset.tick,this.qsa("#tickets button").forEach(i=>i.classList.toggle("active",i===e)),this.game.saveSettings(),this.game.audio.click()})),et("deploy-go").addEventListener("click",()=>this._deployNow()),et("deploy-map").addEventListener("mousemove",e=>{const i=e.currentTarget,n=i.getBoundingClientRect(),s=(e.clientX-n.left)/n.width*i.width,a=(e.clientY-n.top)/n.height*i.height,o=fh(s,a,ja(i));et("deploy-coords").textContent=`GRID ${Math.round((o.x+Qt/2)/10)} / ${Math.round((o.z+Qt/2)/10)}`}),et("deploy-map").addEventListener("click",e=>{const i=e.currentTarget,n=i.getBoundingClientRect(),s=(e.clientX-n.left)/n.width*i.width,a=(e.clientY-n.top)/n.height*i.height,o=fh(s,a,ja(i));let l=null,c=1e9;for(const h of this.game.capturePoints){const u=Math.hypot(h.x-o.x,h.z-o.z);u<c&&(c=u,l=h)}l&&c<120&&this.game.captureState[l.id].owner===this.team&&(this.selectedSpawn=l.id,this.game.selectedSpawnId=l.id,this.renderSpawnList(),this.drawDeployMap(),this.game.audio.click())});const t=(e,i,n)=>{this.qsa(`#${e} button`).forEach(s=>s.addEventListener("click",()=>{this.qsa(`#${e} button`).forEach(a=>a.classList.toggle("active",a===s)),n(s.dataset[i]),this.game.saveSettings(),this.game.audio.click()}))};t("quality","q",e=>this.game.applyQuality(e)),t("shadows","sh",e=>{this.game.settings.shadows=e,this.game.applyRendererSettings()}),t("fpslimit","fps",e=>{this.game.settings.fpsLimit=+e}),t("weather","w",e=>{this.game.settings.weather=e,this.game.world.setWeather(e),this._setTimeWeather()}),t("cameraPref","cam",e=>{this.game.camPref=e,this.game.settings.camera=e,this.game.refreshPlayerVisibility()}),t("layout","lay",e=>{this.game.settings.layout=e,this.game.updateInputMode()}),et("adaptive").addEventListener("change",e=>{this.game.settings.adaptive=e.target.checked,this.game.applyRendererSettings()}),et("scale").addEventListener("input",e=>{this.game.settings.resolutionScale=+e.target.value/100,et("scale-val").textContent=e.target.value+"%",this.game.applyRendererSettings()}),et("draw").addEventListener("input",e=>{this.game.settings.drawScale=+e.target.value/100,et("draw-val").textContent=e.target.value+"%",this.game.applyRendererSettings()}),et("perfToggle").addEventListener("change",e=>{this.game.settings.perf=e.target.checked,et("perf").classList.toggle("hidden",!e.target.checked)}),et("replayToggle").addEventListener("change",e=>{this.game.settings.replayCamera=e.target.checked}),et("markersToggle").addEventListener("change",e=>{this.game.settings.markers=e.target.checked,this.game.showMarkers=e.target.checked}),et("volume").addEventListener("input",e=>{this.game.settings.volume=+e.target.value/100,et("vol-val").textContent=e.target.value+"%",this.game.audio.setVolumes(this.game.settings.volume,this.game.settings.music)}),et("music").addEventListener("input",e=>{this.game.settings.music=+e.target.value/100,et("mus-val").textContent=e.target.value+"%",this.game.audio.setVolumes(this.game.settings.volume,this.game.settings.music)}),et("radioToggle").addEventListener("change",e=>{this.game.settings.radio=e.target.checked,this.game.audio.radioOn=e.target.checked}),et("sensitivity").addEventListener("input",e=>{this.game.settings.sensitivity=+e.target.value/100,et("sens-val").textContent=this.game.settings.sensitivity.toFixed(1)+"x"}),et("stickSize").addEventListener("input",e=>{this.game.settings.stickScale=+e.target.value/100,et("stick-val").textContent=e.target.value+"%",this.game.applyInputLayout()}),et("invertY").addEventListener("change",e=>{this.game.settings.invertY=e.target.checked}),et("reset-settings").addEventListener("click",()=>{this.game.resetSettings(),this.syncSettings()}),et("map-close").addEventListener("click",()=>this.game.closeMap()),et("map-zoom-in").addEventListener("click",()=>{this.game.hud.tacZoom=ct(this.game.hud.tacZoom+.2,.7,2.2)}),et("map-zoom-out").addEventListener("click",()=>{this.game.hud.tacZoom=ct(this.game.hud.tacZoom-.2,.7,2.2)}),et("tac-objectives").addEventListener("click",e=>{const i=e.target.closest("[data-tacdeploy]");if(i){e.stopPropagation(),this.game.requestDeploy(i.dataset.tacdeploy);return}const n=e.target.closest("[data-tacspawn]");if(!n)return;const s=n.dataset.tacspawn;this.game.captureState[s].owner===this.game.player.team&&this.game.setSelectedSpawn(s)}),et("pause-resume").addEventListener("click",()=>this.game.resume()),et("pause-settings").addEventListener("click",()=>{this.returnTo="pause",this.showPause(!1),this.showScreen("settings"),this.syncSettings()}),et("pause-map").addEventListener("click",()=>{this.showPause(!1),this.game.openMap()}),et("pause-camera").addEventListener("click",()=>{this.game.playerCtrl?.toggleCamera(),this.showPause(!1),this.game.resume()}),et("pause-restart").addEventListener("click",()=>{this.showPause(!1),this.game.restartMatch()}),et("pause-quit").addEventListener("click",()=>{this.showPause(!1),this.game.quitToMenu()}),et("res-menu").addEventListener("click",()=>this.game.quitToMenu()),et("res-again").addEventListener("click",()=>this.game.restartMatch()),et("sp-close").addEventListener("click",()=>et("spawnPanel").classList.add("hidden")),et("spawnPanelBtn").addEventListener("click",()=>et("spawnPanel").classList.toggle("hidden")),this.syncSettings()}_buildSpawnPanel(){const t=et("sp-grid");if(!t)return;const e=[["tank","MBT"],["apc","APC"],["truck","TRANSPORT"],["buggy","RECON"],["heli","HELICOPTER"],["jet","FIGHTER"],["boat","PATROL BOAT"]];for(const[n,s]of e){const a=document.createElement("button");a.textContent="+ "+s,a.addEventListener("click",()=>this.game.spawnSandboxVehicle(n)),t.appendChild(a)}for(const[n,s]of[["blue","BLUE SQUAD"],["red","RED SQUAD"]]){const a=document.createElement("button");a.textContent="+ "+s,a.addEventListener("click",()=>this.game.spawnSandboxSquad(n)),t.appendChild(a)}const i=document.createElement("button");i.textContent="+ AMMO / HEALTH",i.addEventListener("click",()=>this.game.sandboxResupply()),t.appendChild(i)}toggleSound(){const t=this.game;t.soundOn=!t.soundOn,t.settings.sound=t.soundOn,t.saveSettings(),et("btn-sound").textContent=t.soundOn?"AUDIO ON":"AUDIO OFF",t.soundOn&&t.audioInit(),t.audio.setVolumes(t.soundOn?t.settings.volume:0,t.soundOn?t.settings.music:0)}syncSettings(){const t=this.game.settings,e=(i,n,s)=>this.qsa(`#${i} button`).forEach(a=>a.classList.toggle("active",a.dataset[n]===String(s)));e("quality","q",t.quality),e("shadows","sh",t.shadows),e("fpslimit","fps",t.fpsLimit),e("weather","w",t.weather),e("cameraPref","cam",t.camera),e("layout","lay",t.layout),et("adaptive").checked=!!t.adaptive,et("scale").value=Math.round(t.resolutionScale*100),et("scale-val").textContent=Math.round(t.resolutionScale*100)+"%",et("draw").value=Math.round(t.drawScale*100),et("draw-val").textContent=Math.round(t.drawScale*100)+"%",et("perfToggle").checked=!!t.perf,et("replayToggle").checked=!!t.replayCamera,et("markersToggle").checked=!!t.markers,et("volume").value=Math.round(t.volume*100),et("vol-val").textContent=Math.round(t.volume*100)+"%",et("music").value=Math.round(t.music*100),et("mus-val").textContent=Math.round(t.music*100)+"%",et("radioToggle").checked=!!t.radio,et("sensitivity").value=Math.round(t.sensitivity*100),et("sens-val").textContent=t.sensitivity.toFixed(1)+"x",et("stickSize").value=Math.round(t.stickScale*100),et("stick-val").textContent=Math.round(t.stickScale*100)+"%",et("invertY").checked=!!t.invertY,et("perf").classList.toggle("hidden",!t.perf),this._applyDeviceLabels(),this._setTimeWeather()}showPause(t){const e=et("pause");if(e&&(e.classList.toggle("hidden",!t),t)){const i=this.game,n=i.capturePoints.filter(a=>i.captureState[a.id].owner==="blue").length,s=i.capturePoints.filter(a=>i.captureState[a.id].owner==="red").length;et("pause-stats").textContent=`BLUE ${n} — ${s} RED · ${Fs(i.matchTime)} · ${Math.ceil(i.match?.blueTickets||0)} / ${Math.ceil(i.match?.redTickets||0)} TICKETS`}}showResults(t){const e=this.game;this.showPause(!1),this.showScreen("results");const i=t===e.playerCtrl.team,n=t==="draw";et("results").classList.toggle("defeat",!i&&!n),et("res-title").textContent=n?"STALEMATE":i?"VICTORY":"DEFEAT",et("res-sub").textContent=n?"OPERATION ENDS IN A DRAW — NO SIDE CONTROLS THE ARCHIPELAGO":i?`${e.playerCtrl.team.toUpperCase()} FEDERATION HOLDS THE ARCHIPELAGO`:"THE ISLAND CHAIN HAS FALLEN";const s=e.match;et("res-time").textContent=Fs(e.matchTime),et("res-tickets").textContent=`${Math.ceil(s.blueTickets)} — ${Math.ceil(s.redTickets)}`,et("res-flags").textContent=`${e.blueFlags} — ${e.redFlags}`,et("res-bots").textContent=e.soldiers.filter(o=>!o.isPlayer&&!o.dead).length;const a=e.playerCtrl;et("res-kills").textContent=a.kills,et("res-deaths").textContent=a.deaths,et("res-caps").textContent=a.captures,et("res-vehicle").textContent=Fs(a.vehicleTime),et("res-report").textContent=n?"Both fleets exhausted their reserves. The archipelago remains contested; a new operation will decide its fate.":i?`Blue forces broke the Red Coalition's hold on the island chain. ${e.blueFlags} of ${e.capturePoints.length} flags were held at the close of the operation.`:`Red Coastal Defence outlasted the naval expeditionary force. Blue held ${e.blueFlags} flags when tickets ran dry.`,et("hud").classList.add("hidden"),et("touch-controls").classList.add("hidden"),et("spawnPanelBtn").classList.add("hidden"),et("spawnPanel").classList.add("hidden"),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),e.exitPointerLock()}}const $o=r=>document.getElementById(r);function Z1(r){const t=r.canvas;window.addEventListener("keydown",e=>{if(e.repeat){r.keys[e.code]=!0;return}if(r.keys[e.code]=!0,["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),r.audioInit(),!r.inMatch)return;if(e.code==="Escape"){r.mapOpen?r.closeMap():r.resultsShown||r.togglePause();return}if(r.resultsShown||r.match?.over)return;if(e.code==="Tab"||e.code==="KeyM"){e.preventDefault(),(!r.paused||r.mapOpen)&&r.toggleMap();return}if(r.paused)return;const i=r.playerCtrl;switch(e.code){case"KeyV":i?.toggleCamera();break;case"KeyR":i?.startReload();break;case"KeyG":i?.throwGrenade();break;case"KeyE":i?.toggleVehicle();break;case"KeyC":i?.toggleCrouch();break;case"KeyX":case"KeyQ":i?.inVehicle?i.dropFlares():i?.fireIgla();break;case"KeyF":i?.inVehicle||i?.startReload();break;case"KeyL":i?.inVehicle&&i.inVehicle.type==="jet"&&(r.input.gearToggle=!0);break;case"KeyH":i?.inVehicle&&i.inVehicle.type==="heli"&&(i.hoverAssist=!i.hoverAssist,r.hud.notify("HOVER ASSIST "+(i.hoverAssist?"ON":"OFF")));break;case"KeyP":r.settings.perf=!r.settings.perf,$o("perf")?.classList.toggle("hidden",!r.settings.perf),r.saveSettings();break;case"KeyI":i?.toggleCamera();break}}),window.addEventListener("keyup",e=>{r.keys[e.code]=!1}),window.addEventListener("blur",()=>{r.keys={},r.mouseDown=!1}),t.addEventListener("mousedown",e=>{if(r.audioInit(),!(!r.inMatch||r.paused||r.resultsShown)){if(e.button===0&&(r.mouseDown=!0,!r.touchEnabled&&document.pointerLockElement!==t)){r.requestPointerLock();return}e.button===2&&r.playerCtrl&&(r.playerCtrl.aimHeld=!0)}}),window.addEventListener("mouseup",e=>{e.button===0&&(r.mouseDown=!1),e.button===2&&r.playerCtrl&&(r.playerCtrl.aimHeld=!1)}),t.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("mousemove",e=>{document.pointerLockElement===t&&r.inMatch&&!r.paused&&r.playerCtrl&&r.playerCtrl.look(e.movementX||0,e.movementY||0)}),document.addEventListener("wheel",e=>{!r.inMatch||r.paused||!r.playerCtrl?.s?.inVehicle||(r.camera.fov=Math.max(35,Math.min(85,r.camera.fov+Math.sign(e.deltaY)*3)),r.camera.updateProjectionMatrix())},{passive:!0}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===t){r.pointerLocked=!0;return}r.pointerLocked=!1,r.inMatch&&!r.paused&&!r.resultsShown&&!r.mapOpen&&!r.touchEnabled&&!r.playerCtrl?.dead&&!r.spectating&&r.openPause()}),document.addEventListener("pointerdown",()=>r.audioInit(),{once:!0}),J1(r)}function J1(r){const t=$o("stick-zone"),e=t?.querySelector(".stick-knob"),i=$o("look-zone");let n=null,s=null,a=60,o=null,l=0,c=0;if(t){t.addEventListener("pointerdown",f=>{if(n!==null)return;n=f.pointerId;const d=t.getBoundingClientRect();a=Math.max(1,d.width*.36),s={x:d.left+d.width/2,y:d.top+d.height/2};try{t.setPointerCapture(f.pointerId)}catch{}h(f)});const h=f=>{if(f.pointerId!==n||!s)return;let d=(f.clientX-s.x)/a,p=(f.clientY-s.y)/a;const x=Math.hypot(d,p);x>1&&(d/=x,p/=x),r.playerCtrl.touchMove.x=d,r.playerCtrl.touchMove.y=p,e&&(e.style.transform=`translate(calc(-50% + ${d*a*.7}px), calc(-50% + ${p*a*.7}px))`)};t.addEventListener("pointermove",h);const u=f=>{f.pointerId===n&&(n=null,r.playerCtrl.touchMove.x=0,r.playerCtrl.touchMove.y=0,e&&(e.style.transform="translate(-50%,-50%)"))};t.addEventListener("pointerup",u),t.addEventListener("pointercancel",u)}if(i){i.addEventListener("pointerdown",u=>{if(o===null){o=u.pointerId,l=u.clientX,c=u.clientY;try{i.setPointerCapture(u.pointerId)}catch{}}}),i.addEventListener("pointermove",u=>{if(u.pointerId!==o)return;const f=u.clientX-l,d=u.clientY-c;l=u.clientX,c=u.clientY,r.playerCtrl.look(f*1.6,d*1.6)});const h=u=>{u.pointerId===o&&(o=null)};i.addEventListener("pointerup",h),i.addEventListener("pointercancel",h)}document.querySelectorAll(".tbtn").forEach(h=>{const u=h.dataset.touch,f=()=>r.playerCtrl,d=x=>{if(x.preventDefault(),x.stopPropagation(),r.audioInit(),!(!r.inMatch||r.paused))switch(h.classList.add("on"),u){case"fire":f().touchFire=!0;break;case"aim":f().aimHeld=!f().aimHeld,h.classList.toggle("on",f().aimHeld);break;case"reload":f().startReload();break;case"jump":f().tryJump();break;case"crouch":f().toggleCrouch();break;case"use":f().toggleVehicle();break;case"grenade":f().throwGrenade();break;case"igla":f().fireIgla();break;case"flare":f().dropFlares();break;case"thrUp":f().touchUp=!0;break;case"thrDown":f().touchDown=!0;break;case"brake":f().touchBrake=!0;break;case"gear":f().inVehicle&&(r.input.gearToggle=!0);break;case"camera":f().toggleCamera();break;case"hover":f().hoverAssist=!f().hoverAssist,r.hud.notify("HOVER ASSIST "+(f().hoverAssist?"ON":"OFF"));break}},p=x=>{switch(h.classList.remove("on"),u){case"fire":f().touchFire=!1;break;case"thrUp":f().touchUp=!1;break;case"thrDown":f().touchDown=!1;break;case"brake":f().touchBrake=!1;break}u==="aim"&&h.classList.toggle("on",f().aimHeld)};h.addEventListener("pointerdown",d),h.addEventListener("pointerup",p),h.addEventListener("pointercancel",p),h.addEventListener("pointerleave",p)})}const $e=r=>document.getElementById(r),ph={quality:"high",adaptive:!0,resolutionScale:1,drawScale:1,shadows:"high",fpsLimit:60,weather:"clear",camera:"third",layout:"auto",perf:!0,replayCamera:!0,markers:!0,volume:.8,music:.35,radio:!0,sensitivity:1,stickScale:1,invertY:!1,botCount:80,difficulty:"regular",tickets:350,sound:!0},Q1=[["tanks","tank"],["apcs","apc"],["trucks","truck"],["buggies","buggy"],["helis","heli"],["jets","jet"],["boats","boat"]];function j1(){const r=document.createElement("canvas");r.width=r.height=48;const t=r.getContext("2d"),e=t.createRadialGradient(24,24,2,24,24,22);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.arc(24,24,22,0,7),t.fill();const i=new Yi(r);return i.colorSpace=qe,i}class tv{constructor(t){this.canvas=t,this.settings=this.loadSettings(),this.soundOn=this.settings.sound!==!1,this.playerTeamPref="blue",this.selectedSpawnId="B",this.camPref=this.settings.camera||"third",this.showMarkers=this.settings.markers!==!1,this.keys={},this.mouseDown=!1,this.pointerLocked=!1,this.input={forward:0,back:0,strafe:0,brake:!1,fire:!1,firePrimary:!1,aim:!1,up:!1,down:!1,pitch:0,roll:0,yaw:0,throttle:0,gearToggle:!1},this.soldiers=[],this.vehicles=[],this.ragdolls=[],this.debris=[],this.captureState={},this.captureTime={},this.zoneCounts={},this.blueFlags=0,this.redFlags=0,this.match=null,this.matchTime=0,this.inMatch=!1,this.resultsShown=!1,this.paused=!0,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.crouch=!1,this.interactVehicle=null,this.botTarget={blue:0,red:0},this.time=0,this.menuAngle=.7,this.dynScale=1,this.fps=60,this.lastRender=0,this.lastTime=0,this.frameCount=0,this.fpsClock=0,this.adaptClock=0,this.respawnT=0,this.lastConfig=null;try{this.renderer=new kx({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(e){throw $e("fatal").classList.remove("hidden"),$e("fatal-msg").textContent="WebGL2 is required to run this simulation. "+(e?.message||""),e}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=qe,this.renderer.toneMapping=Zo,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=to,this.scene=new Vd,this.camera=new gi(70,window.innerWidth/window.innerHeight,.08,5200),this.camera.position.set(900,260,1050),this.camera.lookAt(0,20,0),this.scene.add(this.camera),this.device=$x(this.renderer),this._hadSaved||(this.settings.quality=this.device.preset,this.settings.adaptive=!!this.device.mobile,this.settings.resolutionScale=this.device.mobile?.88:1,this.settings.shadows=this.device.preset==="low"?"off":"high",this.settings.fpsLimit=(this.device.mobile,60),this.settings.botCount=this.device.mobile?50:80),this.quality=this.settings.quality,this.fx=new R1(this.scene),this.audio=new C1,this.audio.radioOn=this.settings.radio!==!1,this.markerTex=j1(),this.capturePoints=[],this.playerCtrl=null,this.player=null,this.ai=null,this.aa=null,this.lockTarget=null,this.matchMgr=null,this.hud=null,this.ui=null,this._resize=()=>this.onResize(),window.addEventListener("resize",this._resize)}loadSettings(){let t=null;try{t=JSON.parse(localStorage.getItem("ravenfield.settings")||"null")}catch{}return this._hadSaved=!!t,{...ph,...t||{}}}saveSettings(){try{localStorage.setItem("ravenfield.settings",JSON.stringify(this.settings))}catch{}}resetSettings(){this.settings={...ph},this.device&&(this.settings.quality=this.device.preset,this.settings.adaptive=!!this.device.mobile,this.settings.resolutionScale=this.device.mobile?.88:1,this.settings.shadows=this.device.preset==="low"?"off":"high"),this.camPref=this.settings.camera,this.showMarkers=this.settings.markers,this.applyRendererSettings(!0),this.applyInputLayout(),this.world?.setQuality(this.settings.quality),this.world?.setWeather(this.settings.weather),this.saveSettings(),this.hud?.notify("SETTINGS RESET TO HARDWARE DEFAULT")}applyRendererSettings(t=!1){if(!this.renderer)return;const e=this.settings.quality,i=window.devicePixelRatio||1,n=e==="low"?1:e==="medium"?1.4:2,s=(this.settings.adaptive?this.dynScale:1)*this.settings.resolutionScale;this.renderer.setPixelRatio(ct(Math.min(i,n)*s,.5,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1);const a=this.settings.shadows;this.renderer.shadowMap.enabled=a!=="off",this.renderer.shadowMap.type=a==="high"?to:Is,this.world?.setQuality(e),this.world?.sun&&(this.world.sun.castShadow=a!=="off"),this.camera.far=ct(4300*(this.settings.drawScale||1),3e3,5600),this.camera.updateProjectionMatrix(),$e("perf")?.classList.toggle("hidden",!this.settings.perf),t&&this.saveSettings()}applyQuality(t){this.settings.quality=t;const e={low:"off",medium:"low",high:"high",ultra:"high"}[t];e&&(this.settings.shadows=e),this.world?.setQuality(t),this.applyRendererSettings(!0),this.ui?._applyDeviceLabels(),this.ui?.syncSettings(),this.inMatch&&this.hud?.notify("GRAPHICS PRESET — "+t.toUpperCase())}applyInputLayout(){const t=this.settings.layout,e=t==="desktop"?!1:t==="touch"?!0:!!this.device?.touch;this.touchEnabled=e,document.body.classList.toggle("touch-device",e),document.body.classList.toggle("no-touch",!e);const i=$e("stick-zone"),n=document.querySelector(".touch-buttons");i&&(i.style.transform=`scale(${this.settings.stickScale||1})`),n&&(n.style.transform=`scale(${this.settings.stickScale||1})`),this.updateTouchVisibility(),this.saveSettings()}updateInputMode(){this.applyInputLayout()}updateTouchVisibility(){const t=this.inMatch&&this.touchEnabled&&!this.resultsShown;if($e("touch-controls")?.classList.toggle("hidden",!t),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),!this.inMatch)return;const e=this.playerCtrl;!e||!e.s||e.dead||e.dead&&this.spectating?document.body.classList.add("mode-spectator"):e.s.inVehicle?document.body.classList.add("mode-vehicle"):document.body.classList.add("mode-infantry")}audioInit(){if(this.audio.ready){this.soundOn&&this.audio.setVolumes(this.settings.volume,this.settings.music);return}if(this.settings.sound===!1){this.soundOn=!1;return}this.audio.init(),this.audio.setVolumes(this.settings.volume,this.settings.music),this.audio.radioOn=this.settings.radio!==!1}async init(){this.updateLoading(.03,"INITIALIZING SYSTEMS"),this.world=new w1(this.scene,this.renderer,this.settings.quality,(t,e)=>this.updateLoading(t,e)),await this.world.ready,this.capturePoints=this.world.capturePoints;for(const t of this.capturePoints)this.captureState[t.id]={owner:t.start,progress:t.start==="neutral"?0:100,captureTeam:null,contested:!1},this.captureTime[t.id]=0;this.blueFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="blue").length,this.redFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="red").length,this.hud=new P1(this),this.matchMgr=new Y1(this),this.playerCtrl=new k1(this),this.ai=new V1(this),this.aa=new q1(this),this.applyRendererSettings(),this.applyInputLayout(),this.world.setWeather(this.settings.weather),this.settings.weather,this.ui=new K1(this),Z1(this),this.updateLoading(1,"SYSTEMS READY"),this.audio.setVolumes(this.soundOn?this.settings.volume:0,this.soundOn?this.settings.music:0),await new Promise(t=>setTimeout(t,260)),$e("loading").classList.add("hidden"),this.inMatch=!1,this.paused=!0,this.ui.showMenu(),this.camera.position.set(930,265,1080),this.camera.lookAt(0,24,0),this.camera.fov=58,this.camera.updateProjectionMatrix(),this.lastTime=performance.now(),this.lastRender=this.lastTime,requestAnimationFrame(t=>this.loop(t))}updateLoading(t,e){const i=$e("load-bar"),n=$e("load-pct"),s=$e("load-status");i&&(i.style.width=Math.round(t*100)+"%"),n&&(n.textContent=Math.round(t*100)+"%"),s&&e&&(s.textContent=e)}onResize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.applyRendererSettings(),this.ui?.updateRotateWarn()}loop(t){requestAnimationFrame(n=>this.loop(n)),this.lastTime||(this.lastTime=t),Math.min(.06,Math.max(0,(t-this.lastTime)/1e3)),this.lastTime=t;const e=this.settings.fpsLimit||60;if(e<120){const n=1e3/e-1.5;if(t-this.lastRender<n)return}const i=Math.min(.06,Math.max(1e-4,(t-this.lastRender)/1e3));this.lastRender=t,this.time+=i,this.inMatch?(!this.paused&&this.match&&!this.match.over?this.updateGame(i):this.idleMatch(i),(this.mapOpen||this.paused)&&this.hud?.update(i)):this.updateMenu(i),this.renderer.render(this.scene,this.camera),this.trackPerf(t,i)}updateMenu(t){this.menuAngle+=t*.035;const e=this.menuAngle;this.camera.position.set(Math.cos(e)*1080,250+Math.sin(e*.7)*26,Math.sin(e)*880+120),this.camera.lookAt(0,22,-40),this.camera.fov=56,this.camera.updateProjectionMatrix(),this.world?.update(t,this.time,null,this.camera),this.fx.update(t)}idleMatch(t){const e=this.playerCtrl?.s?this.playerCtrl.s.pos:this.camera.position;this.world?.update(t,this.time,e,this.camera),this.replay&&(this.replay.t+=t,this.replay.t>5&&(this.replay=null)),this.paused||this.fx.update(t)}updateGame(t){const e=this.playerCtrl;if(!e||!e.s)return;e.handleInput(t),e.s.inVehicle||e.updateMovement(t),this.ai.updateVehicleTargets(t);for(const n of this.vehicles)n.update(t,e.lookYaw,e.lookPitch);this.aa?.update(t),this.constrainUnits(),e.updateCamera(t),e.updateWeapons(t),this.replay&&(this.replay.t+=t,this.replay.t>5&&(this.replay=null)),this.ai.updateSoldiers(t),this.ai.maintain(t),this.matchMgr.update(t),this.updateInteract(),this.cleanup(t);const i=e.s.pos;if(this.world.update(t,this.time,i,this.camera),this.fx.update(t),this.hud.update(t),this.updateTouchVisibility(),e.s.inVehicle&&e.inVehicle?.type==="heli")this.audio.setRotor(!0,.8);else if(e.s.inVehicle){this.audio.setRotor(!1);const n=e.inVehicle;this.audio.setEngine(n.type,this.input.forward-this.input.back,ct(Math.abs(n.speed)/40,0,1))}else this.audio.stopEngine(),this.audio.setRotor(!1)}cleanup(t){for(let e=this.ragdolls.length-1;e>=0;e--){const i=this.ragdolls[e];i.update(t),i.dead&&this.ragdolls.splice(e,1)}if(this.ragdolls.length>40){const e=this.ragdolls.shift();this.scene.remove(e.group)}for(let e=this.debris.length-1;e>=0;e--){const i=this.debris[e];if(i.life-=t,i.life<=0){this.scene.remove(i.obj),i.obj.traverse?.(s=>{s.isMesh&&s.geometry?.dispose?.()}),this.debris.splice(e,1);continue}i.vel.y-=18*t,i.obj.position.addScaledVector(i.vel,t),i.obj.rotation.x+=i.spin.x*t,i.obj.rotation.y+=i.spin.y*t,i.obj.rotation.z+=i.spin.z*t;const n=this.world.groundAt(i.obj.position.x,i.obj.position.z);i.obj.position.y<n+.2&&(i.obj.position.y=n+.2,i.vel.y<-2?(i.vel.y*=-.28,i.vel.x*=.6,i.vel.z*=.6,i.spin.multiplyScalar(.62),i.vel.lengthSq()>9&&this.fx.dust(i.obj.position,.5)):(i.vel.set(0,0,0),i.spin.multiplyScalar(.9)))}for(const e of this.soldiers)e.knocked&&e.updateKnock(t);this.updateBailout(t)}addDebris(t,e,i,n=14){t&&this.debris.push({obj:t,vel:e?e.clone():new C,spin:i?i.clone():new C,life:n})}constrainUnits(){const t=Qt/2-24;for(const e of this.soldiers){if(!e||e.isPlayer)continue;if(!Number.isFinite(e.pos.x)||!Number.isFinite(e.pos.z)||!Number.isFinite(e.pos.y)||Math.abs(e.pos.x)>t||Math.abs(e.pos.z)>t||e.pos.y<-70){const n=this.capturePoints.find(a=>this.captureState[a.id]?.owner===e.team)||this.capturePoints[0],s=this.pickSpawn(n,"infantry")||{x:n.x,z:n.z};e.pos.set(s.x,this.world.groundAt(s.x,s.z),s.z),e.swimming=!1}}for(const e of this.vehicles)!e||e.destroyed||(!Number.isFinite(e.pos.x)||!Number.isFinite(e.pos.z)||!Number.isFinite(e.pos.y))&&(e.pos.copy(e.basePos),e.pos.y=this.world.groundAt(e.basePos.x,e.basePos.z),e.group.position.copy(e.pos))}trackPerf(t,e){if(this.frameCount++,this.fpsClock+=e,this.adaptClock+=e,this.fpsClock>=.5&&(this.fps=Math.round(this.frameCount/this.fpsClock),this.frameCount=0,this.fpsClock=0,this.hud?.setPerf(this.fps,Math.round(1e3/Math.max(1,this.fps)),`${this.settings.quality.toUpperCase()} ${Math.round(this.renderer.getPixelRatio()*100)}%`)),this.adaptClock>2&&this.settings.adaptive&&this.inMatch&&!this.paused){this.adaptClock=0;let i=!1;this.fps<42&&this.dynScale>.6?(this.dynScale=Math.max(.6,this.dynScale-.06),i=!0):this.fps>57&&this.dynScale<1&&(this.dynScale=Math.min(1,this.dynScale+.04),i=!0),i&&this.applyRendererSettings()}}startQuick(t){const e="blue";let n=this.capturePoints.filter(o=>this.captureState[o.id].owner===e)[0]?.id||"B";const s=t==="instant"?this.device.mobile?50:64:t==="sandbox"?12:0,a=t==="instant"?220:999;t==="testing"&&(n="A"),this.deploy({mode:t,team:e,spawnId:n,bots:s,tickets:a,difficulty:this.settings.difficulty})}deploy(t){const e={...t};if(e.mode=e.mode||"play",e.team=e.team||"blue",e.bots=Number.isFinite(e.bots)?e.bots:this.settings.botCount,e.tickets=Number.isFinite(e.tickets)?e.tickets:this.settings.tickets,e.difficulty=e.difficulty||this.settings.difficulty,this.settings.difficulty=e.difficulty,this.audioInit(),this.clearBattlefield(),this.lastConfig=e,this.inMatch=!0,this.resultsShown=!1,this.paused=!1,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.matchTime=0,this.crouch=!1,this.playerTeamPref=e.team,this.selectedSpawnId=e.spawnId,this.matchMgr.reset(e.team,e.mode,{tickets:e.tickets}),this.match.difficulty=e.difficulty,e.mode==="testing"){const n=this.captureState.A;n&&(n.owner=e.team,n.progress=100,this.matchMgr.paintFlag("A",e.team))}const i=e.team==="blue"?"red":"blue";if(e.mode==="play"||e.mode==="instant"){const n=Math.floor(e.bots/2),s=e.bots-n;e.team==="blue"?this.botTarget={blue:s,red:n}:this.botTarget={blue:n,red:s}}else e.mode==="sandbox"?this.botTarget={[e.team]:e.bots,[i]:0}:this.botTarget={blue:0,red:0};this.spawnInitialBots(),e.mode==="testing"?this.spawnVehiclesForTeam(e.team,{only:"A",all:!0}):e.mode==="sandbox"?this.spawnVehiclesForTeam(e.team,{ai:!1}):(this.spawnVehiclesForTeam("blue"),this.spawnVehiclesForTeam("red")),this.ai?.beginDeployment?.(),this.spawnPlayer(e.team,e.spawnId,e.mode),this.ui.showScreen(null),this.ui.showPause(!1),$e("hud").classList.remove("hidden"),$e("spawnPanelBtn").classList.toggle("hidden",e.mode!=="sandbox"&&e.mode!=="testing"),$e("spawnPanel").classList.add("hidden"),this.updateTouchVisibility(),this.updateInputMode(),this.hud.tacZoom=1,this.hud.radio(`<b class="${e.team}">${e.mode==="sandbox"?"SANDBOX":e.mode==="testing"?"TEST RANGE":"OPERATION LIVE"}</b> — ${e.bots} AI UNITS DEPLOYED`),this.hud.notify(e.mode==="testing"?"VEHICLE TEST RANGE — ARMORY AVAILABLE":e.mode==="sandbox"?"SANDBOX — ARMORY AVAILABLE":"DEPLOYED — CAPTURE THE FLAGS",3),this.audio.radio(!0),setTimeout(()=>this.requestPointerLock(),60)}clearBattlefield(){for(const t of this.soldiers)t.dispose();this.soldiers.length=0;for(const t of this.vehicles)t.dispose();this.vehicles.length=0;for(const t of this.ragdolls)this.scene.remove(t.group);this.ragdolls.length=0;for(const t of this.debris)this.scene.remove(t.obj);this.debris.length=0,this.playerCtrl?.dispose(),this.player=null,this.interactVehicle=null,this.lockTarget=null,this.aa?.clear(),this.replay=null,this.spectating=!1,this.crouch=!1,this.mouseDown=!1,this.keys={},this.audio.stopEngine(),this.audio.setRotor(!1)}spawnPlayer(t,e,i){let n=this.capturePoints.find(a=>a.id===e&&this.captureState[a.id].owner===t);n||(n=this.capturePoints.find(a=>a.id===e)),n||(n=this.capturePoints.find(a=>this.captureState[a.id].owner===t)),n||(n=this.capturePoints.find(a=>a.id===(t==="blue"?"B":"A")));const s=this.pickSpawn(n,"infantry")||{x:n.x,z:n.z};this.playerCtrl.spawn(t,s.x+J(-2,2),s.z+J(-2,2),"rifleman"),this.player=this.playerCtrl.s,this.player.squadSize=4,this.player.hidden=!0,this.player.group.visible=!1,this.selectedSpawnId=n.id,this.lastSpawnBase=n.id}spawnInitialBots(){for(const t of["blue","red"]){const e=this.botTarget[t]||0,i=this.capturePoints.filter(o=>this.captureState[o.id].owner===t),n=i.length?i:[this.capturePoints.find(o=>o.id===(t==="blue"?"B":"A"))].filter(Boolean);let s=0,a=0;for(;s<e;){const o=fi(n),l=this.pickSpawn(o,"infantry");if(!l)break;const c=Math.min(4,e-s);for(let h=0;h<c;h++,s++)this.spawnBot(t,l.x+J(-3.2,3.2),l.z+J(-3.2,3.2),null,a);a++}}}pickSpawn(t,e="infantry"){const i=this.world.spawns?.[t.id]?.[e]||[];return i.length?fi(i):{x:t.x+J(-8,8),z:t.z+J(-8,8)}}spawnBot(t,e,i,n,s=null){if(this.world.groundAt(e,i)<.35){const l=this.capturePoints.find(h=>this.captureState[h.id].owner===t)||this.capturePoints.find(h=>h.id===(t==="blue"?"B":"A")),c=this.pickSpawn(l,"infantry");e=c.x,i=c.z}const a=n||fi(["rifleman","rifleman","rifleman","medic","support","scout","engineer"]),o=this.spawnSoldier(t,a,e,i,{yaw:J(0,6.283)});return o.aiSquad=s??Vx(0,7),o.squad=o.aiSquad,o}spawnSoldier(t,e,i,n,s={}){const a=new D1(this,t,e,i,n,s);return this.soldiers.push(a),a}spawnVehiclesForTeam(t,e={}){const i=e.only?this.capturePoints.filter(s=>s.id===e.only):this.capturePoints.filter(s=>this.captureState[s.id].owner===t),n=e.ai!==!1;for(const s of i){const a=this.world.spawns?.[s.id];if(a)for(const[o,l]of Q1){const c=a[o]||[];for(const h of c){const u=l==="boat"&&s.type==="beach",f=new Ur(this,l,t,{x:h.x,z:h.z,yaw:h.yaw||0,ai:n,landing:u});f.addMarker(this.markerTex),f.basePos.set(h.x,this.world.groundAt(h.x,h.z),h.z),this.vehicles.push(f)}}}if(e.all){const s=this.capturePoints.find(a=>a.id==="A");if(!this.vehicles.some(a=>a.team===t&&a.type==="boat")){const a=new Ur(this,"boat",t,{x:352,z:622,yaw:-2.2,ai:!1});a.addMarker(this.markerTex),this.vehicles.push(a)}if(s&&!this.vehicles.some(a=>a.type==="tank"&&a.team===t)){const a=new Ur(this,"tank",t,{x:s.x-70,z:s.z+45,yaw:0,ai:!1});a.addMarker(this.markerTex),this.vehicles.push(a)}}}requestPointerLock(){if(!this.touchEnabled)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}exitPointerLock(){if(document.pointerLockElement)try{document.exitPointerLock()}catch{}this.pointerLocked=!1}togglePause(){if(!(!this.inMatch||this.resultsShown)){if(this.mapOpen){this.closeMap();return}this.paused?this.resume():this.openPause()}}openPause(){!this.inMatch||this.resultsShown||(this.paused=!0,this.ui?.showPause(!0),this.exitPointerLock())}resume(){!this.inMatch||this.resultsShown||(this.paused=!1,this.ui?.showPause(!1),this.ui?.showScreen(null),this.requestPointerLock(),this.updateTouchVisibility())}openMap(){!this.inMatch||this.resultsShown||(this.mapOpen=!0,this.paused=!0,this.ui?.showPause(!1),this.ui?.showScreen("mapScreen"),this.hud.tacZoom=1,this.exitPointerLock())}closeMap(){this.mapOpen&&(this.mapOpen=!1,this.ui?.showScreen(null),this.inMatch&&!this.resultsShown&&(this.paused=!1,this.requestPointerLock()),this.updateTouchVisibility())}toggleMap(){this.mapOpen?this.closeMap():this.openMap()}setSelectedSpawn(t){this.selectedSpawnId=t,this.hud.notify("NEXT DEPLOY — "+t)}requestDeploy(t){const e=this.playerCtrl;if(!e?.s)return;const i=this.capturePoints.find(n=>n.id===t);if(i){if(this.captureState[t].owner!==e.team){this.hud.notify(`${i.name} IS NOT UNDER ${e.team.toUpperCase()} CONTROL`,2);return}if(this.selectedSpawnId=t,e.dead){this.respawnPlayer(),this.closeMap();return}if(this.lastConfig?.mode==="sandbox"||this.lastConfig?.mode==="testing"){this.respawnPlayer(),this.closeMap();return}this.hud.notify("INSERTION POINT SET — "+i.name,1.8)}}respawnPlayer(){const t=this.playerCtrl;if(!t||!t.s)return;const e=t.team;let i=this.capturePoints.filter(a=>this.captureState[a.id].owner===e);i.length||(i=[this.capturePoints.find(a=>a.id===(e==="blue"?"B":"A"))]);let n=this.capturePoints.find(a=>a.id===this.selectedSpawnId&&this.captureState[a.id].owner===e);n||(n=fi(i.filter(Boolean))),n||(n=this.capturePoints[0]);const s=this.pickSpawn(n,"infantry")||{x:n.x,z:n.z};t.respawn(s.x+J(-3,3),s.z+J(-3,3)),this.crouch=!1,this.player=t.s,this.updateTouchVisibility(),this.updateInputMode(),this.requestPointerLock()}refreshPlayerVisibility(){const t=this.playerCtrl;!t||!t.s||t.s.inVehicle||(t.s.hidden=!0,t.s.group.visible=!1)}onPlayerHit(t,e){this.playerCtrl?.onDamaged(t,e);const i=this.playerCtrl?.s,n=i?ct(t/Math.max(20,i.health+t),.12,.7):.2;this.damageFlash(n),this.playerCtrl?.s&&this.playerCtrl.s.health>0&&this.playerCtrl.s.health<30&&this.audio.alarm()}damageFlash(t){const e=$e("damage-vignette");e&&(e.style.opacity=String(ct(t,.12,.8)),clearTimeout(this._flashTo),this._flashTo=setTimeout(()=>{e.style.opacity="0"},190))}shakeAt(t,e){const i=this.playerCtrl?.s?.pos;if(!i||!t){this.fx.shake=Math.min(1,(this.fx.shake||0)+e);return}const n=Math.hypot(t.x-i.x,t.z-i.z);n<140&&(this.fx.shake=Math.min(1,(this.fx.shake||0)+e*(1-n/140)))}explode(t,e=8,i=100,n="none",s=null,a=!1){this.fx.explosion(t,e/7,t.y<.4),this.audio.explosion(Math.hypot(t.x-this.camera.position.x,t.z-this.camera.position.z)),this.shakeAt(t,ct(e/16,.15,.9));for(const o of this.soldiers){if(o.dead||n!=="none"&&o.team===n&&o!==s)continue;const l=o.inVehicle?o.inVehicle.pos.x:o.pos.x,c=o.inVehicle?o.inVehicle.pos.z:o.pos.z,h=he(t.x,t.z,l,c);if(h<e){const u=ct(1-Math.abs(o.pos.y+1-t.y)/(e*2),.25,1);o.takeDamage(i*(1-h/e)*u,s)}}for(const o of this.vehicles){if(o.destroyed||o===s||n!=="none"&&o.team===n)continue;const l=o.pos.distanceTo(t);l<e*1.3&&o.takeDamage(i*(1-l/(e*1.3))*.9,s,t)}for(const o of this.world.buildings)o.destroyed||he(t.x,t.z,o.x,o.z)<e+(o.radius||8)*.4&&this.world.damageBuilding(o,i*.55)&&this.fx.dust(new C(o.x,this.world.groundAt(o.x,o.z)+4,o.z),2)}hitscan(t,e,i={}){const n=i.range||600,s=i.dmg||20,a=i.team||"none",o=i.source||null,l=t.x,c=t.y,h=t.z,u=e.x,f=e.y,d=e.z;let p=n,x=null,m=null,g=null,y=null,M=!1;const _=3.5;for(let P=2;P<n;P+=_){const R=l+u*P,L=c+f*P,F=h+d*P,D=this.world.groundAt(R,F);if(L<=D+.05){p=P,x="ground";break}if(L<=.2&&D<=.05){p=P,x="water",M=!0;break}}for(const P of this.soldiers){if(P.dead||P===o||a!=="none"&&P.team===a)continue;const R=P.aimPos,L=R.x-l,F=R.y-c,D=R.z-h,I=L*u+F*f+D*d;if(I<=0||I>=p)continue;const z=l+u*I,X=c+f*I,k=h+d*I;(R.x-z)**2+(R.y-X)**2+(R.z-k)**2<.55&&(p=I,x="soldier",m=P,g=null,y=null)}for(const P of this.vehicles){if(P.destroyed||P===o||a!=="none"&&P.team===a)continue;const R=P.type==="tank"?3.2:P.type==="jet"?3.8:P.type==="heli"?3:P.type==="boat"?4.2:2.5,L=P.pos.x,F=P.pos.y+1.4,D=P.pos.z,I=L-l,z=F-c,X=D-h,k=I*u+z*f+X*d;if(k<=0||k>=p)continue;const st=l+u*k,W=c+f*k,j=h+d*k;(L-st)**2+(F-W)**2+(D-j)**2<R*R&&(p=k,x="vehicle",g=P,m=null,y=null)}for(const P of this.world.buildings){if(P.destroyed)continue;const R=this.world.groundAt(P.x,P.z),L=P.x,F=R+4,D=P.z,I=Math.max(4,P.radius||8)*.75,z=L-l,X=F-c,k=D-h,st=z*u+X*f+k*d;if(st<=0||st>=p)continue;const W=l+u*st,j=c+f*st,nt=h+d*st;(L-W)**2+(F-j)**2+(D-nt)**2<I*I&&(p=st,x="building",y=P,m=null,g=null)}const E=new C(l+u*p,c+f*p,h+d*p),T=new C(l+u*1.1,c+f*1.1,h+d*1.1),v=i.color||16764040;i.tracer!==!1&&this.fx.tracer(T,E,v);let S=!1;if(x==="soldier"&&m){const P=ct(1-p/(n*1.6),.65,1),R=m.dead;m.takeDamage(s*P,o),S=!R&&m.dead,this.fx.blood(E,m.team),i.fromPlayer&&(this.hud.hit(S),this.audio.hit(S))}else if(x==="vehicle"&&g){const P=g.destroyed;g.takeDamage(s*ct(1-p/(n*2),.5,1),o,E),S=!P&&g.destroyed,this.fx.sparks(E,6,16765578),i.fromPlayer&&(this.hud.hit(S),this.audio.hit(S))}else x==="building"&&y?(this.world.damageBuilding(y,s*.7),this.fx.impact(E,new C(0,1,0),"metal")):x==="water"||M?this.fx.dust(E,.7,13624547):x==="ground"&&this.fx.impact(E,new C(0,1,0),"ground");return i.splash&&x&&x!=="water"&&this.explode(E.clone(),i.splash,s*.4,a,o),{hit:!!x,point:E,type:x,soldier:m,vehicle:g,building:y,killed:S}}spawnRagdoll(t,e,i,n){const s=new N1(this,t.x,t.y,t.z,e,i,n);return this.ragdolls.push(s),s}onSoldierDeath(t,e){t.deathTime=this.time,this.matchMgr.onDeath(t.team);const i=e?e.name||"UNKNOWN":"EXPLOSION",n=e?.team||"neutral",s=e?.type||e?.weapon?.name||"EXPLOSION",a=!!t.isPlayer||!!e?.isPlayer||!!e?.controlled;if(this.hud.kill(i,n,t.name,t.team,s,a),t.isPlayer)this.playerCtrl.die(e),this.hud.notify("KILLED IN ACTION — REDEPLOYING",3),this.audio.alarm();else if((e?.isPlayer||e?.controlled)&&!t.isPlayer){this.playerCtrl.kills++;const o=this.playerCtrl.s;o&&!o.inVehicle&&(o.reserve=Math.min(300,o.reserve+20))}}onVehicleDestroyed(t){t.team===this.playerCtrl?.team&&this.hud.notify(t.name+" DESTROYED",2)}playerVehicleCrash(t){if(this.resultsShown)return;this.settings.replayCamera&&(this.replay={t:0,pos:t.pos.clone(),yaw:t.yaw});const e=this.playerCtrl.s;e&&(e.inVehicle=null),e&&!e.dead?e.die(t):(this.playerCtrl.dead=!0,this.playerCtrl.deaths++,this.playerCtrl.respawnT=5,this.spectating=!0,this.exitPointerLock()),this.hud.notify("AIRFRAME LOST — CRASH REPLAY",3),this.hud.toast(t.name,t.team==="blue"?"red":"blue")}onVehicleDisabled(t){t.team===this.playerCtrl?.team&&this.hud?.notify(t.name+" — AIRFRAME CRITICAL",2)}bailOutCrew(t){if(!t||t.destroyed)return;const e=t.removePassengers();if(e.length){for(const i of e)!i||i.dead||(i.inVehicle=null,i.hidden=!1,i.group.visible=!0,i.pos.copy(t.pos),i.pos.x+=J(-2.5,2.5),i.pos.z+=J(-2.5,2.5),i.pos.y=Math.max(t.pos.y+1.5,this.world.groundAt(i.pos.x,i.pos.z)+1.5),i.group.position.copy(i.pos),i.swimming=!1,i.bailing=!0,i.bailVel=-2,i.bailChute=t.pos.y-this.world.groundAt(i.pos.x,i.pos.z)>22,i.aiState=null,i.knocked=!1);this.hud?.notify(t.name+" — CREW BAILED OUT",2.2)}}updateBailout(t){for(const e of this.soldiers){if(!e.bailing||e.dead)continue;const i=this.world.groundAt(e.pos.x,e.pos.z);e.bailChute?e.bailVel=St(e.bailVel,-4.2,t*2):e.bailVel-=16*t,e.pos.y+=e.bailVel*t,e.pos.x+=Math.sin(this.time*1.7+e.phase)*1.6*t,e.pos.z+=Math.cos(this.time*1.3+e.phase)*1.6*t,e.group.position.copy(e.pos),e.group.rotation.y=e.yaw,e.bailChute&&Math.random()<t*14&&this.fx.smoke(e.pos.clone().add(new C(0,2.2,0)),.35,.5,14212576),e.pos.y<=i+.05&&(e.pos.y=i,e.bailing=!1,e.health=Math.max(e.health,55),e.aiState=null)}}onMatchEnd(t){this.resultsShown||(this.resultsShown=!0,this.paused=!0,this.exitPointerLock(),this.ui?.showResults(t),this.hud?.radio(`<b class="${t==="draw"?"neutral":t}">OPERATION COMPLETE</b> — ${Fs(this.matchTime)}`))}quitToMenu(){this.inMatch=!1,this.paused=!0,this.resultsShown=!1,this.mapOpen=!1,this.spectating=!1,this.replay=null,this.clearBattlefield(),this.match=null,this.matchTime=0,this.hud?.el&&$e("hud").classList.add("hidden"),$e("touch-controls").classList.add("hidden"),$e("spawnPanelBtn").classList.add("hidden"),$e("spawnPanel").classList.add("hidden"),document.body.classList.remove("mode-infantry","mode-vehicle","mode-spectator"),this.exitPointerLock();for(const t of this.capturePoints){const e=this.captureState[t.id];e.owner=t.start,e.progress=t.start==="neutral"?0:100,e.captureTeam=null,e.contested=!1,this.matchMgr?.paintFlag(t.id,t.start)}this.blueFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="blue").length,this.redFlags=this.capturePoints.filter(t=>this.captureState[t.id].owner==="red").length,this.ui?.showMenu(),this.camera.position.set(930,265,1080),this.camera.lookAt(0,24,0),this.camera.fov=58,this.camera.updateProjectionMatrix()}restartMatch(){this.lastConfig?this.deploy(this.lastConfig):this.startQuick("instant")}spawnSandboxVehicle(t){if(!this.inMatch||!this.playerCtrl?.s)return;const e=this.playerCtrl.s,i=e.team;this.camera.getWorldDirection(new C);const n=this.camera.getWorldDirection(new C);let s=e.pos.x+n.x*16,a=e.pos.z+n.z*16;if(t==="boat"){let l=null;for(let c=20;c<220&&!l;c+=10)for(let h=0;h<14;h++){const u=h/14*6.283,f=e.pos.x+Math.cos(u)*c,d=e.pos.z+Math.sin(u)*c;if(Se(f,d)<-2.2){l={x:f,z:d};break}}l&&(s=l.x,a=l.z)}this.world.groundAt(s,a)<.2&&t!=="boat"&&(s=e.pos.x-n.x*8,a=e.pos.z-n.z*8);const o=new Ur(this,t,i,{x:s,z:a,yaw:this.playerCtrl.lookYaw,ai:!1});o.addMarker(this.markerTex),this.vehicles.push(o),this.hud.notify(o.name+" DEPLOYED"),this.audio.click()}spawnSandboxSquad(t){if(!this.inMatch||!this.playerCtrl?.s)return;const e=this.playerCtrl.s.pos;for(let i=0;i<7;i++){const n=i/7*6.283,s=e.x+Math.cos(n)*(10+Math.random()*6),a=e.z+Math.sin(n)*(10+Math.random()*6);this.world.groundAt(s,a)<.4||this.spawnBot(t,s,a)}this.hud.notify((t==="blue"?"BLUE":"RED")+" SQUAD DEPLOYED")}sandboxResupply(){const t=this.playerCtrl;t?.s&&(t.s.health=100,t.s.ammo=t.magSize,t.s.reserve=t.weapon.reserve,t.nades=3,this.hud.notify("RESUPPLIED — AMMO AND HEALTH RESTORED"),this.audio.reload())}updateInteract(){const t=this.playerCtrl;if(!t||!t.s||t.s.dead||t.s.inVehicle){this.interactVehicle=null;return}const e=t.s;let i=null,n=8;for(const s of this.vehicles){if(s.destroyed||s.controlled)continue;const a=Math.hypot(s.pos.x-e.pos.x,s.pos.z-e.pos.z);a<n&&(n=a,i=s)}this.interactVehicle=i}zoneNearPlayer(){const t=this.playerCtrl;if(!t?.s)return null;const e=t.s.inVehicle?t.s.inVehicle.pos:t.s.pos;for(const i of this.capturePoints)if(he(e.x,e.z,i.x,i.z)<i.r+12)return i;return null}currentObjective(){const t=this.playerCtrl;if(!t?.s)return{title:"Deploy to the battlefield",sub:"Select an insertion point"};const e=t.s.inVehicle?t.s.inVehicle.pos:t.s.pos,i=t.team,n=this.capturePoints.filter(l=>this.captureState[l.id].owner!==i);if(!n.length)return{title:"Hold the archipelago",sub:"All capture points secured — defend the flags"};n.sort((l,c)=>he(e.x,e.z,l.x,l.z)-he(e.x,e.z,c.x,c.z));const s=n[0],a=this.captureState[s.id],o=Math.round(he(e.x,e.z,s.x,s.z));return{title:`Capture the ${s.name}`,sub:`${o}m — ${s.id} // ${a.owner==="neutral"?"NEUTRAL":a.owner.toUpperCase()} HELD`}}}const mh=document.getElementById("game");function ev(r){const t=document.getElementById("fatal"),e=document.getElementById("fatal-msg");t&&t.classList.remove("hidden"),e&&(e.textContent="The simulation failed to start. "+(r?.message||r||"Unknown error")),console.error("[RAVENFIELD] boot failure",r)}async function iv(){if(!mh)throw new Error("Game canvas not found.");const r=new tv(mh);window.game=r,await r.init()}iv().catch(ev);
