(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const ha="180",Jl=0,Ba=1,Ql=2,cl=1,ll=2,Dn=3,qn=0,Ke=1,Re=2,Wn=0,Oi=1,Ha=2,Ga=3,Va=4,th=5,ri=100,eh=101,nh=102,ih=103,sh=104,rh=200,oh=201,ah=202,ch=203,xo=204,Mo=205,lh=206,hh=207,dh=208,uh=209,fh=210,ph=211,mh=212,gh=213,_h=214,yo=0,So=1,bo=2,Hi=3,wo=4,Eo=5,To=6,Ao=7,hl=0,vh=1,xh=2,Xn=0,Mh=1,yh=2,Sh=3,dl=4,bh=5,wh=6,Eh=7,ul=300,Gi=301,Vi=302,Ro=303,Co=304,yr=306,li=1e3,Gn=1001,Po=1002,nn=1003,Th=1004,Ts=1005,xn=1006,Cr=1007,ai=1008,Sn=1009,fl=1010,pl=1011,fs=1012,da=1013,hi=1014,Mn=1015,Ss=1016,ua=1017,fa=1018,ps=1020,ml=35902,gl=35899,_l=1021,vl=1022,pn=1023,ms=1026,gs=1027,pa=1028,ma=1029,xl=1030,ga=1031,_a=1033,or=33776,ar=33777,cr=33778,lr=33779,Do=35840,Io=35841,Lo=35842,Uo=35843,No=36196,Fo=37492,ko=37496,Oo=37808,zo=37809,Bo=37810,Ho=37811,Go=37812,Vo=37813,Wo=37814,Xo=37815,qo=37816,Yo=37817,$o=37818,jo=37819,Ko=37820,Zo=37821,Jo=36492,Qo=36494,ta=36495,ea=36283,na=36284,ia=36285,sa=36286,Ah=3200,Rh=3201,Ml=0,Ch=1,Hn="",Oe="srgb",Wi="srgb-linear",ur="linear",ae="srgb",vi=7680,Wa=519,Ph=512,Dh=513,Ih=514,yl=515,Lh=516,Uh=517,Nh=518,Fh=519,Xa=35044,qa="300 es",yn=2e3,fr=2001;class Ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ya=1234567;const ds=Math.PI/180,_s=180/Math.PI;function Zi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function va(s,t){return(s%t+t)%t}function kh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Oh(s,t,e){return s!==t?(e-s)/(t-s):0}function us(s,t,e){return(1-e)*s+e*t}function zh(s,t,e,n){return us(s,t,1-Math.exp(-e*n))}function Bh(s,t=1){return t-Math.abs(va(s,t*2)-t)}function Hh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Gh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Vh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Wh(s,t){return s+Math.random()*(t-s)}function Xh(s){return s*(.5-Math.random())}function qh(s){s!==void 0&&(Ya=s);let t=Ya+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yh(s){return s*ds}function $h(s){return s*_s}function jh(s){return(s&s-1)===0&&s!==0}function Kh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jh(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),p=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*d,c*p,a*l);break;case"YZY":s.set(c*p,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*p,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*u,a*l);break;case"YXY":s.set(c*u,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ni(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function qe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Qh={DEG2RAD:ds,RAD2DEG:_s,generateUUID:Zi,clamp:Kt,euclideanModulo:va,mapLinear:kh,inverseLerp:Oh,lerp:us,damp:zh,pingpong:Bh,smoothstep:Hh,smootherstep:Gh,randInt:Vh,randFloat:Wh,randFloatSpread:Xh,seededRandom:qh,degToRad:Yh,radToDeg:$h,isPowerOfTwo:jh,ceilPowerOfTwo:Kh,floorPowerOfTwo:Zh,setQuaternionFromProperEuler:Jh,normalize:qe,denormalize:Ni};class jt{constructor(t=0,e=0){jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const p=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==p||l!==u||h!==g){let m=1-a;const f=c*p+l*u+h*g+d*_,v=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const w=Math.sqrt(x),E=Math.atan2(w,f*v);m=Math.sin(m*E)/w,a=Math.sin(a*E)/w}const M=a*v;if(c=c*m+p*M,l=l*m+u*M,h=h*m+g*M,d=d*m+_*M,m===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=w,l*=w,h*=w,d*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],p=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*u-l*p,t[e+1]=c*g+h*p+l*d-a*u,t[e+2]=l*g+h*u+a*p-c*d,t[e+3]=h*g-a*d-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),p=c(n/2),u=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=p*h*d+l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d-p*u*g;break;case"YXZ":this._x=p*h*d+l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d+p*u*g;break;case"ZXY":this._x=p*h*d-l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d-p*u*g;break;case"ZYX":this._x=p*h*d-l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d+p*u*g;break;case"YZX":this._x=p*h*d+l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d-p*u*g;break;case"XZY":this._x=p*h*d-l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-i)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(r-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($a.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($a.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pr.copy(this).projectOnVector(t),this.sub(Pr)}reflect(t){return this.sub(Pr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pr=new I,$a=new fi;class Xt{constructor(t,e,n,i,r,o,a,c,l){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],u=n[5],g=n[8],_=i[0],m=i[3],f=i[6],v=i[1],x=i[4],M=i[7],w=i[2],E=i[5],A=i[8];return r[0]=o*_+a*v+c*w,r[3]=o*m+a*x+c*E,r[6]=o*f+a*M+c*A,r[1]=l*_+h*v+d*w,r[4]=l*m+h*x+d*E,r[7]=l*f+h*M+d*A,r[2]=p*_+u*v+g*w,r[5]=p*m+u*x+g*E,r[8]=p*f+u*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,p=a*c-h*r,u=l*r-o*c,g=e*d+n*p+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=p*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-a*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dr.makeScale(t,e)),this}rotate(t){return this.premultiply(Dr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Dr=new Xt;function Sl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function td(){const s=pr("canvas");return s.style.display="block",s}const ja={};function vs(s){s in ja||(ja[s]=!0,console.warn(s))}function ed(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ka=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Za=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nd(){const s={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?ur:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Wi]:{primaries:t,whitePoint:n,transfer:ur,toXYZ:Ka,fromXYZ:Za,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Ka,fromXYZ:Za,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),s}const ne=nd();function Ln(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let xi;class id{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xi===void 0&&(xi=pr("canvas")),xi.width=t.width,xi.height=t.height;const i=xi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=pr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ln(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ln(e[n]/255)*255):e[n]=Ln(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sd=0;class xa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ir(i[o].image)):r.push(Ir(i[o]))}else r=Ir(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ir(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?id.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rd=0;const Lr=new I;class We extends Ki{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Gn,i=Gn,r=xn,o=ai,a=pn,c=Sn,l=We.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Zi(),this.name="",this.source=new xa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lr).x}get height(){return this.source.getSize(Lr).y}get depth(){return this.source.getSize(Lr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case li:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case li:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=ul;We.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,i=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],u=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,M=(u+1)/2,w=(f+1)/2,E=(h+p)/4,A=(d+_)/4,P=(g+m)/4;return x>M&&x>w?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=E/n,r=A/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=P/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=A/r,i=P/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(p-h)/v,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class od extends Ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new We(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new xa(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends od{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bl extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ad extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(es),Rs.subVectors(this.max,es),Mi.subVectors(t.a,es),yi.subVectors(t.b,es),Si.subVectors(t.c,es),Nn.subVectors(yi,Mi),Fn.subVectors(Si,yi),jn.subVectors(Mi,Si);let e=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-jn.z,jn.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,jn.z,0,-jn.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-jn.y,jn.x,0];return!Ur(e,Mi,yi,Si,Rs)||(e=[1,0,0,0,1,0,0,0,1],!Ur(e,Mi,yi,Si,Rs))?!1:(Cs.crossVectors(Nn,Fn),e=[Cs.x,Cs.y,Cs.z],Ur(e,Mi,yi,Si,Rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Tn=[new I,new I,new I,new I,new I,new I,new I,new I],hn=new I,As=new pi,Mi=new I,yi=new I,Si=new I,Nn=new I,Fn=new I,jn=new I,es=new I,Rs=new I,Cs=new I,Kn=new I;function Ur(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Kn.fromArray(s,r);const a=i.x*Math.abs(Kn.x)+i.y*Math.abs(Kn.y)+i.z*Math.abs(Kn.z),c=t.dot(Kn),l=e.dot(Kn),h=n.dot(Kn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const cd=new pi,ns=new I,Nr=new I;class mi{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ns.subVectors(t,this.center);const e=ns.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ns,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ns.copy(t.center).add(Nr)),this.expandByPoint(ns.copy(t.center).sub(Nr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const An=new I,Fr=new I,Ps=new I,kn=new I,kr=new I,Ds=new I,Or=new I;class Ma{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fr.copy(t).add(e).multiplyScalar(.5),Ps.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Fr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ps),a=kn.dot(this.direction),c=-kn.dot(Ps),l=kn.lengthSq(),h=Math.abs(1-o*o);let d,p,u,g;if(h>0)if(d=o*c-a,p=o*a-c,g=r*h,d>=0)if(p>=-g)if(p<=g){const _=1/h;d*=_,p*=_,u=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-r,-c),r),u=p*(p+2*c)+l):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+p*(p+2*c)+l);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Fr).addScaledVector(Ps,p),u}intersectSphere(t,e){An.subVectors(t.center,this.origin);const n=An.dot(this.direction),i=An.dot(An)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,i=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,i=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,n,i,r){kr.subVectors(e,t),Ds.subVectors(n,t),Or.crossVectors(kr,Ds);let o=this.direction.dot(Or),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,t);const c=a*this.direction.dot(Ds.crossVectors(kn,Ds));if(c<0)return null;const l=a*this.direction.dot(kr.cross(kn));if(l<0||c+l>o)return null;const h=-a*kn.dot(Or);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,i,r,o,a,c,l,h,d,p,u,g,_,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,p,u,g,_,m)}set(t,e,n,i,r,o,a,c,l,h,d,p,u,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=p,f[3]=u,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/bi.setFromMatrixColumn(t,0).length(),r=1/bi.setFromMatrixColumn(t,1).length(),o=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const p=o*h,u=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=p-_*l,e[9]=-a*c,e[2]=_-p*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){const p=c*h,u=c*d,g=l*h,_=l*d;e[0]=p+_*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=_+p*a,e[10]=o*c}else if(t.order==="ZXY"){const p=c*h,u=c*d,g=l*h,_=l*d;e[0]=p-_*a,e[4]=-o*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=_-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const p=o*h,u=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-u,e[8]=p*l+_,e[1]=c*d,e[5]=_*l+p,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const p=o*c,u=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-p*d,e[8]=g*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+g,e[10]=p-_*d}else if(t.order==="XZY"){const p=o*c,u=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+_,e[5]=o*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ld,t,hd)}lookAt(t,e,n){const i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),On.crossVectors(n,tn),On.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),On.crossVectors(n,tn)),On.normalize(),Is.crossVectors(tn,On),i[0]=On.x,i[4]=Is.x,i[8]=tn.x,i[1]=On.y,i[5]=Is.y,i[9]=tn.y,i[2]=On.z,i[6]=Is.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],u=n[13],g=n[2],_=n[6],m=n[10],f=n[14],v=n[3],x=n[7],M=n[11],w=n[15],E=i[0],A=i[4],P=i[8],S=i[12],y=i[1],R=i[5],D=i[9],k=i[13],W=i[2],U=i[6],z=i[10],X=i[14],B=i[3],J=i[7],ct=i[11],vt=i[15];return r[0]=o*E+a*y+c*W+l*B,r[4]=o*A+a*R+c*U+l*J,r[8]=o*P+a*D+c*z+l*ct,r[12]=o*S+a*k+c*X+l*vt,r[1]=h*E+d*y+p*W+u*B,r[5]=h*A+d*R+p*U+u*J,r[9]=h*P+d*D+p*z+u*ct,r[13]=h*S+d*k+p*X+u*vt,r[2]=g*E+_*y+m*W+f*B,r[6]=g*A+_*R+m*U+f*J,r[10]=g*P+_*D+m*z+f*ct,r[14]=g*S+_*k+m*X+f*vt,r[3]=v*E+x*y+M*W+w*B,r[7]=v*A+x*R+M*U+w*J,r[11]=v*P+x*D+M*z+w*ct,r[15]=v*S+x*k+M*X+w*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],u=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*d-i*l*d-r*a*p+n*l*p+i*a*u-n*c*u)+_*(+e*c*u-e*l*p+r*o*p-i*o*u+i*l*h-r*c*h)+m*(+e*l*d-e*a*u-r*o*d+n*o*u+r*a*h-n*l*h)+f*(-i*a*h-e*c*d+e*a*p+i*o*d-n*o*p+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],u=t[11],g=t[12],_=t[13],m=t[14],f=t[15],v=d*m*l-_*p*l+_*c*u-a*m*u-d*c*f+a*p*f,x=g*p*l-h*m*l-g*c*u+o*m*u+h*c*f-o*p*f,M=h*_*l-g*d*l+g*a*u-o*_*u-h*a*f+o*d*f,w=g*d*c-h*_*c-g*a*p+o*_*p+h*a*m-o*d*m,E=e*v+n*x+i*M+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=v*A,t[1]=(_*p*r-d*m*r-_*i*u+n*m*u+d*i*f-n*p*f)*A,t[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*f+n*c*f)*A,t[3]=(d*c*r-a*p*r-d*i*l+n*p*l+a*i*u-n*c*u)*A,t[4]=x*A,t[5]=(h*m*r-g*p*r+g*i*u-e*m*u-h*i*f+e*p*f)*A,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*f-e*c*f)*A,t[7]=(o*p*r-h*c*r+h*i*l-e*p*l-o*i*u+e*c*u)*A,t[8]=M*A,t[9]=(g*d*r-h*_*r-g*n*u+e*_*u+h*n*f-e*d*f)*A,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*f+e*a*f)*A,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*u-e*a*u)*A,t[12]=w*A,t[13]=(h*_*i-g*d*i+g*n*p-e*_*p-h*n*m+e*d*m)*A,t[14]=(g*a*i-o*_*i-g*n*c+e*_*c+o*n*m-e*a*m)*A,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*p+e*a*p)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,p=r*l,u=r*h,g=r*d,_=o*h,m=o*d,f=a*d,v=c*l,x=c*h,M=c*d,w=n.x,E=n.y,A=n.z;return i[0]=(1-(_+f))*w,i[1]=(u+M)*w,i[2]=(g-x)*w,i[3]=0,i[4]=(u-M)*E,i[5]=(1-(p+f))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(g+x)*A,i[9]=(m-v)*A,i[10]=(1-(p+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=bi.set(i[0],i[1],i[2]).length();const o=bi.set(i[4],i[5],i[6]).length(),a=bi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],dn.copy(this);const l=1/r,h=1/o,d=1/a;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,e.setFromRotationMatrix(dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=yn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(n-i),p=(e+t)/(e-t),u=(n+i)/(n-i);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===yn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===fr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=yn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-i),p=-(e+t)/(e-t),u=-(n+i)/(n-i);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===yn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===fr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bi=new I,dn=new he,ld=new I(0,0,0),hd=new I(1,1,1),On=new I,Is=new I,tn=new I,Ja=new he,Qa=new fi;class bn{constructor(t=0,e=0,n=0,i=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ja.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ja,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qa.setFromEuler(this),this.setFromQuaternion(Qa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class wl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let dd=0;const tc=new I,wi=new fi,Rn=new he,Ls=new I,is=new I,ud=new I,fd=new fi,ec=new I(1,0,0),nc=new I(0,1,0),ic=new I(0,0,1),sc={type:"added"},pd={type:"removed"},Ei={type:"childadded",child:null},zr={type:"childremoved",child:null};class Se extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new I,e=new bn,n=new fi,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new Xt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(ec,t)}rotateY(t){return this.rotateOnAxis(nc,t)}rotateZ(t){return this.rotateOnAxis(ic,t)}translateOnAxis(t,e){return tc.copy(t).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ec,t)}translateY(t){return this.translateOnAxis(nc,t)}translateZ(t){return this.translateOnAxis(ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ls.copy(t):Ls.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(is,Ls,this.up):Rn.lookAt(Ls,is,this.up),this.quaternion.setFromRotationMatrix(Rn),i&&(Rn.extractRotation(i.matrixWorld),wi.setFromRotationMatrix(Rn),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sc),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),zr.child=t,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sc),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,t,ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Se.DEFAULT_UP=new I(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new I,Cn=new I,Br=new I,Pn=new I,Ti=new I,Ai=new I,rc=new I,Hr=new I,Gr=new I,Vr=new I,Wr=new we,Xr=new we,qr=new we;class fn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){un.subVectors(i,e),Cn.subVectors(n,e),Br.subVectors(t,e);const o=un.dot(un),a=un.dot(Cn),c=un.dot(Br),l=Cn.dot(Cn),h=Cn.dot(Br),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const p=1/d,u=(l*c-a*h)*p,g=(o*h-a*c)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pn.x),c.addScaledVector(o,Pn.y),c.addScaledVector(a,Pn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Wr.setScalar(0),Xr.setScalar(0),qr.setScalar(0),Wr.fromBufferAttribute(t,e),Xr.fromBufferAttribute(t,n),qr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Wr,r.x),o.addScaledVector(Xr,r.y),o.addScaledVector(qr,r.z),o}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),Cn.subVectors(t,e),un.cross(Cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),un.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return fn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Ti.subVectors(i,n),Ai.subVectors(r,n),Hr.subVectors(t,n);const c=Ti.dot(Hr),l=Ai.dot(Hr);if(c<=0&&l<=0)return e.copy(n);Gr.subVectors(t,i);const h=Ti.dot(Gr),d=Ai.dot(Gr);if(h>=0&&d<=h)return e.copy(i);const p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ti,o);Vr.subVectors(t,r);const u=Ti.dot(Vr),g=Ai.dot(Vr);if(g>=0&&u<=g)return e.copy(r);const _=u*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ai,a);const m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return rc.subVectors(r,i),a=(d-h)/(d-h+(u-g)),e.copy(i).addScaledVector(rc,a);const f=1/(m+_+p);return o=_*f,a=p*f,e.copy(n).addScaledVector(Ti,o).addScaledVector(Ai,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const El={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Yr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class st{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=va(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yr(o,r,t+1/3),this.g=Yr(o,r,t),this.b=Yr(o,r,t-1/3)}return ne.colorSpaceToWorking(this,i),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=El[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ne.workingToColorSpace(He.copy(this),t),Math.round(Kt(He.r*255,0,255))*65536+Math.round(Kt(He.g*255,0,255))*256+Math.round(Kt(He.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(He.copy(this),e);const n=He.r,i=He.g,r=He.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Oe){ne.workingToColorSpace(He.copy(this),t);const e=He.r,n=He.g,i=He.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(Us);const n=us(zn.h,Us.h,e),i=us(zn.s,Us.s,e),r=us(zn.l,Us.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new st;st.NAMES=El;let md=0;class gi extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Oi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xo,this.blendDst=Mo,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xo&&(n.blendSrc=this.blendSrc),this.blendDst!==Mo&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ln extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new I,Ns=new jt;let gd=0;class Ce{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xa,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ns.fromBufferAttribute(this,e),Ns.applyMatrix3(t),this.setXY(e,Ns.x,Ns.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),i=qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),i=qe(i,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xa&&(t.usage=this.usage),t}}class Tl extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Al extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}}let _d=0;const on=new he,$r=new Se,Ri=new I,en=new pi,ss=new pi,Le=new I;class ve extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sl(t)?Al:Tl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return $r.lookAt(t),$r.updateMatrix(),this.applyMatrix4($r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(en.min,ss.min),en.expandByPoint(Le),Le.addVectors(en.max,ss.max),en.expandByPoint(Le)):(en.expandByPoint(ss.min),en.expandByPoint(ss.max))}en.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Le.fromBufferAttribute(a,l),c&&(Ri.fromBufferAttribute(t,l),Le.add(Ri)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new I,c[P]=new I;const l=new I,h=new I,d=new I,p=new jt,u=new jt,g=new jt,_=new I,m=new I;function f(P,S,y){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),p.fromBufferAttribute(r,P),u.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),u.sub(p),g.sub(p);const R=1/(u.x*g.y-g.x*u.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(R),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(R),a[P].add(_),a[S].add(_),a[y].add(_),c[P].add(m),c[S].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,S=v.length;P<S;++P){const y=v[P],R=y.start,D=y.count;for(let k=R,W=R+D;k<W;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new I,M=new I,w=new I,E=new I;function A(P){w.fromBufferAttribute(i,P),E.copy(w);const S=a[P];x.copy(S),x.sub(w.multiplyScalar(w.dot(S))).normalize(),M.crossVectors(E,S);const R=M.dot(c[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,R)}for(let P=0,S=v.length;P<S;++P){const y=v[P],R=y.start,D=y.count;for(let k=R,W=R+D;k<W;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);const i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,d=new I;if(t)for(let p=0,u=t.count;p<u;p+=3){const g=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,p=new l.constructor(c.length*h);let u=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*h;for(let f=0;f<h;f++)p[g++]=l[u++]}return new Ce(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const p=l[h],u=t(p,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oc=new he,Zn=new Ma,Fs=new mi,ac=new I,ks=new I,Os=new I,zs=new I,jr=new I,Bs=new I,cc=new I,Hs=new I;class at extends Se{constructor(t=new ve,e=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Bs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(jr.fromBufferAttribute(d,t),o?Bs.addScaledVector(jr,h):Bs.addScaledVector(jr.sub(e),h))}e.add(Bs)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(r),Zn.copy(t.ray).recast(t.near),!(Fs.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Fs,ac)===null||Zn.origin.distanceToSquared(ac)>(t.far-t.near)**2))&&(oc.copy(r).invert(),Zn.copy(t.ray).applyMatrix4(oc),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const m=p[g],f=o[m.materialIndex],v=Math.max(m.start,u.start),x=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,w=x;M<w;M+=3){const E=a.getX(M),A=a.getX(M+1),P=a.getX(M+2);i=Gs(this,f,t,n,l,h,d,E,A,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){const v=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);i=Gs(this,o,t,n,l,h,d,v,x,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const m=p[g],f=o[m.materialIndex],v=Math.max(m.start,u.start),x=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,w=x;M<w;M+=3){const E=M,A=M+1,P=M+2;i=Gs(this,f,t,n,l,h,d,E,A,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){const v=m,x=m+1,M=m+2;i=Gs(this,o,t,n,l,h,d,v,x,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function vd(s,t,e,n,i,r,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===qn,a),c===null)return null;Hs.copy(a),Hs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Hs);return l<e.near||l>e.far?null:{distance:l,point:Hs.clone(),object:s}}function Gs(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,ks),s.getVertexPosition(c,Os),s.getVertexPosition(l,zs);const h=vd(s,t,e,n,ks,Os,zs,cc);if(h){const d=new I;fn.getBarycoord(cc,ks,Os,zs,d),i&&(h.uv=fn.getInterpolatedAttribute(i,a,c,l,d,new jt)),r&&(h.uv1=fn.getInterpolatedAttribute(r,a,c,l,d,new jt)),o&&(h.normal=fn.getInterpolatedAttribute(o,a,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new I,materialIndex:0};fn.getNormal(ks,Os,zs,p.normal),h.face=p,h.barycoord=d}return h}class Mt extends ve{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let p=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function g(_,m,f,v,x,M,w,E,A,P,S){const y=M/A,R=w/P,D=M/2,k=w/2,W=E/2,U=A+1,z=P+1;let X=0,B=0;const J=new I;for(let ct=0;ct<z;ct++){const vt=ct*R-k;for(let Lt=0;Lt<U;Lt++){const Vt=Lt*y-D;J[_]=Vt*v,J[m]=vt*x,J[f]=W,l.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[f]=E>0?1:-1,h.push(J.x,J.y,J.z),d.push(Lt/A),d.push(1-ct/P),X+=1}}for(let ct=0;ct<P;ct++)for(let vt=0;vt<A;vt++){const Lt=p+vt+U*ct,Vt=p+vt+U*(ct+1),Nt=p+(vt+1)+U*(ct+1),It=p+(vt+1)+U*ct;c.push(Lt,Vt,It),c.push(Vt,Nt,It),B+=6}a.addGroup(u,B,S),u+=B,p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(s){const t={};for(let e=0;e<s.length;e++){const n=Xi(s[e]);for(const i in n)t[i]=n[i]}return t}function xd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Rl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Md={clone:Xi,merge:Ye};var yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wn extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cl extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bn=new I,lc=new jt,hc=new jt;class cn extends Cl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,lc,hc),e.subVectors(hc,lc)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ds*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ci=-90,Pi=1;class bd extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new cn(Ci,Pi,t,e);i.layers=this.layers,this.add(i);const r=new cn(Ci,Pi,t,e);r.layers=this.layers,this.add(r);const o=new cn(Ci,Pi,t,e);o.layers=this.layers,this.add(o);const a=new cn(Ci,Pi,t,e);a.layers=this.layers,this.add(a);const c=new cn(Ci,Pi,t,e);c.layers=this.layers,this.add(c);const l=new cn(Ci,Pi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Pl extends We{constructor(t=[],e=Gi,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wd extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Pl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mt(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Wn});r.uniforms.tEquirect.value=e;const o=new at(i,r),a=e.minFilter;return e.minFilter===ai&&(e.minFilter=xn),new bd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class $t extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ed={type:"move"};class Kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&p>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ya{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new st(t),this.density=e}clone(){return new ya(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Td extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ad extends We{constructor(t=null,e=1,n=1,i,r,o,a,c,l=nn,h=nn,d,p){super(null,o,a,c,l,h,i,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dc extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Di=new he,uc=new he,Vs=[],fc=new pi,Rd=new he,rs=new at,os=new mi;class hr extends at{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),fc.copy(t.boundingBox).applyMatrix4(Di),this.boundingBox.union(fc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),os.copy(t.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),t.ray.intersectsSphere(os)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Di),uc.multiplyMatrices(n,Di),rs.matrixWorld=uc,rs.raycast(t,Vs);for(let o=0,a=Vs.length;o<a;o++){const c=Vs[o];c.instanceId=r,c.object=this,e.push(c)}Vs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ad(new Float32Array(i*this.count),i,this.count,pa,Mn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zr=new I,Cd=new I,Pd=new Xt;class ni{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Zr.subVectors(n,e).cross(Cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Zr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pd.getNormalMatrix(t),i=this.coplanarPoint(Zr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new mi,Dd=new jt(.5,.5),Ws=new I;class Sa{constructor(t=new ni,e=new ni,n=new ni,i=new ni,r=new ni,o=new ni){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],p=r[6],u=r[7],g=r[8],_=r[9],m=r[10],f=r[11],v=r[12],x=r[13],M=r[14],w=r[15];if(i[0].setComponents(l-o,u-h,f-g,w-v).normalize(),i[1].setComponents(l+o,u+h,f+g,w+v).normalize(),i[2].setComponents(l+a,u+d,f+_,w+x).normalize(),i[3].setComponents(l-a,u-d,f-_,w-x).normalize(),n)i[4].setComponents(c,p,m,M).normalize(),i[5].setComponents(l-c,u-p,f-m,w-M).normalize();else if(i[4].setComponents(l-c,u-p,f-m,w-M).normalize(),e===yn)i[5].setComponents(l+c,u+p,f+m,w+M).normalize();else if(e===fr)i[5].setComponents(c,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){Jn.center.set(0,0,0);const e=Dd.distanceTo(t.center);return Jn.radius=.7071067811865476+e,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ws.x=i.normal.x>0?t.max.x:t.min.x,Ws.y=i.normal.y>0?t.max.y:t.min.y,Ws.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ba extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const mr=new I,gr=new I,pc=new he,as=new Ma,Xs=new mi,Jr=new I,mc=new I;class Dl extends Se{constructor(t=new ve,e=new ba){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)mr.fromBufferAttribute(e,i-1),gr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=mr.distanceTo(gr);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(i),Xs.radius+=r,t.ray.intersectsSphere(Xs)===!1)return;pc.copy(i).invert(),as.copy(t.ray).applyMatrix4(pc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=u,m=g-1;_<m;_+=l){const f=h.getX(_),v=h.getX(_+1),x=qs(this,t,as,c,f,v,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(u),f=qs(this,t,as,c,_,m,g-1);f&&e.push(f)}}else{const u=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let _=u,m=g-1;_<m;_+=l){const f=qs(this,t,as,c,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){const _=qs(this,t,as,c,g-1,u,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function qs(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(mr.fromBufferAttribute(a,i),gr.fromBufferAttribute(a,r),e.distanceSqToSegment(mr,gr,Jr,mc)>n)return;Jr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Jr);if(!(l<t.near||l>t.far))return{distance:l,point:mc.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const gc=new I,_c=new I;class Id extends Dl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)gc.fromBufferAttribute(e,i),_c.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gc.distanceTo(_c);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wa extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vc=new he,ra=new Ma,Ys=new mi,$s=new I;class Il extends Se{constructor(t=new ve,e=new wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(i),Ys.radius+=r,t.ray.intersectsSphere(Ys)===!1)return;vc.copy(i).invert(),ra.copy(t.ray).applyMatrix4(vc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const p=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=p,_=u;g<_;g++){const m=l.getX(g);$s.fromBufferAttribute(d,m),xc($s,m,c,i,t,e,this)}}else{const p=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=p,_=u;g<_;g++)$s.fromBufferAttribute(d,g),xc($s,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xc(s,t,e,n,i,r,o){const a=ra.distanceSqToPoint(s);if(a<e){const c=new I;ra.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class xs extends We{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ll extends We{constructor(t,e,n=hi,i,r,o,a=nn,c=nn,l,h=ms,d=1){if(h!==ms&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:d};super(p,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ul extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ea extends ve{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=e/2,d=Math.PI/2*t,p=e,u=2*d+p,g=n*2+r,_=i+1,m=new I,f=new I;for(let v=0;v<=g;v++){let x=0,M=0,w=0,E=0;if(v<=n){const S=v/n,y=S*Math.PI/2;M=-h-t*Math.cos(y),w=t*Math.sin(y),E=-t*Math.cos(y),x=S*d}else if(v<=n+r){const S=(v-n)/r;M=-h+S*e,w=t,E=0,x=d+S*p}else{const S=(v-n-r)/n,y=S*Math.PI/2;M=h+t*Math.sin(y),w=t*Math.cos(y),E=t*Math.sin(y),x=d+p+S*d}const A=Math.max(0,Math.min(1,x/u));let P=0;v===0?P=.5/i:v===g&&(P=-.5/i);for(let S=0;S<=i;S++){const y=S/i,R=y*Math.PI*2,D=Math.sin(R),k=Math.cos(R);f.x=-w*k,f.y=M,f.z=w*D,a.push(f.x,f.y,f.z),m.set(-w*k,E,w*D),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+P,A)}if(v>0){const S=(v-1)*_;for(let y=0;y<i;y++){const R=S+y,D=S+y+1,k=v*_+y,W=v*_+y+1;o.push(R,D,k),o.push(D,W,k)}}}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ea(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ta extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,h=new jt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const u=n+d/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class mn extends ve{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],p=[],u=[];let g=0;const _=[],m=n/2;let f=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(p,3)),this.setAttribute("uv",new te(u,2));function v(){const M=new I,w=new I;let E=0;const A=(e-t)/n;for(let P=0;P<=r;P++){const S=[],y=P/r,R=y*(e-t)+t;for(let D=0;D<=i;D++){const k=D/i,W=k*c+a,U=Math.sin(W),z=Math.cos(W);w.x=R*U,w.y=-y*n+m,w.z=R*z,d.push(w.x,w.y,w.z),M.set(U,A,z).normalize(),p.push(M.x,M.y,M.z),u.push(k,1-y),S.push(g++)}_.push(S)}for(let P=0;P<i;P++)for(let S=0;S<r;S++){const y=_[S][P],R=_[S+1][P],D=_[S+1][P+1],k=_[S][P+1];(t>0||S!==0)&&(h.push(y,R,k),E+=3),(e>0||S!==r-1)&&(h.push(R,D,k),E+=3)}l.addGroup(f,E,0),f+=E}function x(M){const w=g,E=new jt,A=new I;let P=0;const S=M===!0?t:e,y=M===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,m*y,0),p.push(0,y,0),u.push(.5,.5),g++;const R=g;for(let D=0;D<=i;D++){const W=D/i*c+a,U=Math.cos(W),z=Math.sin(W);A.x=S*z,A.y=m*y,A.z=S*U,d.push(A.x,A.y,A.z),p.push(0,y,0),E.x=U*.5+.5,E.y=z*.5*y+.5,u.push(E.x,E.y),g++}for(let D=0;D<i;D++){const k=w+D,W=R+D;M===!0?h.push(W,W+1,k):h.push(W+1,W,k),P+=3}l.addGroup(f,P,M===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bs extends mn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new bs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sr extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new I,M=new I,w=new I;for(let E=0;E<e.length;E+=3)u(e[E+0],x),u(e[E+1],M),u(e[E+2],w),c(x,M,w,v)}function c(v,x,M,w){const E=w+1,A=[];for(let P=0;P<=E;P++){A[P]=[];const S=v.clone().lerp(M,P/E),y=x.clone().lerp(M,P/E),R=E-P;for(let D=0;D<=R;D++)D===0&&P===E?A[P][D]=S:A[P][D]=S.clone().lerp(y,D/R)}for(let P=0;P<E;P++)for(let S=0;S<2*(E-P)-1;S++){const y=Math.floor(S/2);S%2===0?(p(A[P][y+1]),p(A[P+1][y]),p(A[P][y])):(p(A[P][y+1]),p(A[P+1][y+1]),p(A[P+1][y]))}}function l(v){const x=new I;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(v),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){const v=new I;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const M=m(v)/2/Math.PI+.5,w=f(v)/Math.PI+.5;o.push(M,1-w)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){const x=o[v+0],M=o[v+2],w=o[v+4],E=Math.max(x,M,w),A=Math.min(x,M,w);E>.9&&A<.1&&(x<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function u(v,x){const M=v*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){const v=new I,x=new I,M=new I,w=new I,E=new jt,A=new jt,P=new jt;for(let S=0,y=0;S<r.length;S+=9,y+=6){v.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),E.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),P.set(o[y+4],o[y+5]),w.copy(v).add(x).add(M).divideScalar(3);const R=m(w);_(E,y+0,v,R),_(A,y+2,x,R),_(P,y+4,M,R)}}function _(v,x,M,w){w<0&&v.x===1&&(o[x]=v.x-1),M.x===0&&M.z===0&&(o[x]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.vertices,t.indices,t.radius,t.details)}}class Aa extends Sr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Aa(t.radius,t.detail)}}class Ld{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],p=n[i+1]-h,u=(o-h)/p;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new jt:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,i=[],r=[],o=[],a=new I,c=new he;for(let u=0;u<=t;u++){const g=u/t;i[u]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Kt(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],u*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Ra(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+d)+(c-a)/d;p*=h,u*=h,i(o,a,p,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const js=new I,Qr=new Ra,to=new Ra,eo=new Ra;class no extends Ld{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(js.subVectors(i[0],i[1]).add(i[0]),l=js);const d=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(js.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=js),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Qr.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,g,_,m),to.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,g,_,m),eo.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Qr.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),to.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),eo.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return n.set(Qr.calc(c),to.calc(c),eo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class br extends Sr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new br(t.radius,t.detail)}}class je extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,p=e/c,u=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const v=f*p-o;for(let x=0;x<l;x++){const M=x*d-r;g.push(M,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){const x=v+l*f,M=v+l*(f+1),w=v+1+l*(f+1),E=v+1+l*f;u.push(x,M,E),u.push(M,w,E)}this.setIndex(u),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.width,t.height,t.widthSegments,t.heightSegments)}}class Vn extends ve{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new I,p=new I,u=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const v=[],x=f/n;let M=0;f===0&&o===0?M=.5/e:f===n&&c===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){const E=w/e;d.x=-t*Math.cos(i+E*r)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(i+E*r)*Math.sin(o+x*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(E+M,1-x),v.push(l++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){const x=h[f][v+1],M=h[f][v],w=h[f+1][v],E=h[f+1][v+1];(f!==0||o>0)&&u.push(x,M,E),(f!==n-1||c<Math.PI)&&u.push(M,w,E)}this.setIndex(u),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gt extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ud extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Nd extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ca extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new st(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fd extends Ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const io=new he,Mc=new I,yc=new I;class kd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sa,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Mc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mc),yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yc),e.updateMatrixWorld(),io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Nl extends Cl{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Od extends kd{constructor(){super(new Nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zd extends Ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Od}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Bd extends Ca{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Hd extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Sc(s,t,e,n){const i=Gd(n);switch(e){case _l:return s*t;case pa:return s*t/i.components*i.byteLength;case ma:return s*t/i.components*i.byteLength;case xl:return s*t*2/i.components*i.byteLength;case ga:return s*t*2/i.components*i.byteLength;case vl:return s*t*3/i.components*i.byteLength;case pn:return s*t*4/i.components*i.byteLength;case _a:return s*t*4/i.components*i.byteLength;case or:case ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cr:case lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:case Uo:return Math.max(s,16)*Math.max(t,8)/4;case Do:case Lo:return Math.max(s,8)*Math.max(t,8)/2;case No:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case jo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Qo:case ta:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ea:case na:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ia:case sa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gd(s){switch(s){case Sn:case fl:return{byteLength:1,components:1};case fs:case pl:case Ss:return{byteLength:2,components:1};case ua:case fa:return{byteLength:2,components:4};case hi:case da:case Mn:return{byteLength:4,components:1};case ml:case gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ha}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ha);function Fl(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Vd(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=s.SHORT;else if(l instanceof Uint32Array)u=s.UNSIGNED_INT;else if(l instanceof Int32Array)u=s.INT;else if(l instanceof Int8Array)u=s.BYTE;else if(l instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<d.length;u++){const g=d[p],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let u=0,g=d.length;u<g;u++){const _=d[u];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,Zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iu=`#ifdef USE_IRIDESCENCE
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
#endif`,su=`#ifdef USE_BUMPMAP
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
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,du=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fu=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,pu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mu=`vec3 transformedNormal = objectNormal;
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
#endif`,gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_u=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mu="gl_FragColor = linearToOutputTexel( gl_FragColor );",yu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Su=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wu=`#ifdef USE_ENVMAP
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
#endif`,Eu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ru=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Du=`#ifdef USE_GRADIENTMAP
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
}`,Iu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nu=`uniform bool receiveShadow;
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
#endif`,Fu=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,ku=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Gu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vu=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,Wu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Xu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$u=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ju=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ku=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ju=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qu=`#if defined( USE_POINTS_UV )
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
#endif`,tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,of=`#ifdef USE_MORPHTARGETS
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
#endif`,af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ff=`#ifdef USE_NORMALMAP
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
#endif`,pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cf=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Pf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Df=`#ifdef USE_SKINNING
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
#endif`,If=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lf=`#ifdef USE_SKINNING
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
#endif`,Uf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Of=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xf=`uniform sampler2D t2D;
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kf=`#include <common>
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
}`,Zf=`#if DEPTH_PACKING == 3200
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
}`,Jf=`#define DISTANCE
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
}`,Qf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`uniform float scale;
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
}`,ip=`uniform vec3 diffuse;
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
}`,sp=`#include <common>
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
}`,rp=`uniform vec3 diffuse;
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
}`,op=`#define LAMBERT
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
}`,ap=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cp=`#define MATCAP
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
}`,lp=`#define MATCAP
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
}`,hp=`#define NORMAL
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
}`,dp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,up=`#define PHONG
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
}`,fp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pp=`#define STANDARD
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
}`,mp=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,gp=`#define TOON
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
}`,_p=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,vp=`uniform float size;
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
}`,xp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,yp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sp=`uniform float rotation;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Wd,alphahash_pars_fragment:Xd,alphamap_fragment:qd,alphamap_pars_fragment:Yd,alphatest_fragment:$d,alphatest_pars_fragment:jd,aomap_fragment:Kd,aomap_pars_fragment:Zd,batching_pars_vertex:Jd,batching_vertex:Qd,begin_vertex:tu,beginnormal_vertex:eu,bsdfs:nu,iridescence_fragment:iu,bumpmap_pars_fragment:su,clipping_planes_fragment:ru,clipping_planes_pars_fragment:ou,clipping_planes_pars_vertex:au,clipping_planes_vertex:cu,color_fragment:lu,color_pars_fragment:hu,color_pars_vertex:du,color_vertex:uu,common:fu,cube_uv_reflection_fragment:pu,defaultnormal_vertex:mu,displacementmap_pars_vertex:gu,displacementmap_vertex:_u,emissivemap_fragment:vu,emissivemap_pars_fragment:xu,colorspace_fragment:Mu,colorspace_pars_fragment:yu,envmap_fragment:Su,envmap_common_pars_fragment:bu,envmap_pars_fragment:wu,envmap_pars_vertex:Eu,envmap_physical_pars_fragment:Fu,envmap_vertex:Tu,fog_vertex:Au,fog_pars_vertex:Ru,fog_fragment:Cu,fog_pars_fragment:Pu,gradientmap_pars_fragment:Du,lightmap_pars_fragment:Iu,lights_lambert_fragment:Lu,lights_lambert_pars_fragment:Uu,lights_pars_begin:Nu,lights_toon_fragment:ku,lights_toon_pars_fragment:Ou,lights_phong_fragment:zu,lights_phong_pars_fragment:Bu,lights_physical_fragment:Hu,lights_physical_pars_fragment:Gu,lights_fragment_begin:Vu,lights_fragment_maps:Wu,lights_fragment_end:Xu,logdepthbuf_fragment:qu,logdepthbuf_pars_fragment:Yu,logdepthbuf_pars_vertex:$u,logdepthbuf_vertex:ju,map_fragment:Ku,map_pars_fragment:Zu,map_particle_fragment:Ju,map_particle_pars_fragment:Qu,metalnessmap_fragment:tf,metalnessmap_pars_fragment:ef,morphinstance_vertex:nf,morphcolor_vertex:sf,morphnormal_vertex:rf,morphtarget_pars_vertex:of,morphtarget_vertex:af,normal_fragment_begin:cf,normal_fragment_maps:lf,normal_pars_fragment:hf,normal_pars_vertex:df,normal_vertex:uf,normalmap_pars_fragment:ff,clearcoat_normal_fragment_begin:pf,clearcoat_normal_fragment_maps:mf,clearcoat_pars_fragment:gf,iridescence_pars_fragment:_f,opaque_fragment:vf,packing:xf,premultiplied_alpha_fragment:Mf,project_vertex:yf,dithering_fragment:Sf,dithering_pars_fragment:bf,roughnessmap_fragment:wf,roughnessmap_pars_fragment:Ef,shadowmap_pars_fragment:Tf,shadowmap_pars_vertex:Af,shadowmap_vertex:Rf,shadowmask_pars_fragment:Cf,skinbase_vertex:Pf,skinning_pars_vertex:Df,skinning_vertex:If,skinnormal_vertex:Lf,specularmap_fragment:Uf,specularmap_pars_fragment:Nf,tonemapping_fragment:Ff,tonemapping_pars_fragment:kf,transmission_fragment:Of,transmission_pars_fragment:zf,uv_pars_fragment:Bf,uv_pars_vertex:Hf,uv_vertex:Gf,worldpos_vertex:Vf,background_vert:Wf,background_frag:Xf,backgroundCube_vert:qf,backgroundCube_frag:Yf,cube_vert:$f,cube_frag:jf,depth_vert:Kf,depth_frag:Zf,distanceRGBA_vert:Jf,distanceRGBA_frag:Qf,equirect_vert:tp,equirect_frag:ep,linedashed_vert:np,linedashed_frag:ip,meshbasic_vert:sp,meshbasic_frag:rp,meshlambert_vert:op,meshlambert_frag:ap,meshmatcap_vert:cp,meshmatcap_frag:lp,meshnormal_vert:hp,meshnormal_frag:dp,meshphong_vert:up,meshphong_frag:fp,meshphysical_vert:pp,meshphysical_frag:mp,meshtoon_vert:gp,meshtoon_frag:_p,points_vert:vp,points_frag:xp,shadow_vert:Mp,shadow_frag:yp,sprite_vert:Sp,sprite_frag:bp},ut={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},vn={basic:{uniforms:Ye([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ye([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new st(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ye([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ye([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ye([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new st(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ye([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ye([ut.points,ut.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ye([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ye([ut.common,ut.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ye([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ye([ut.sprite,ut.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ye([ut.common,ut.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ye([ut.lights,ut.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};vn.physical={uniforms:Ye([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Ks={r:0,b:0,g:0},Qn=new bn,wp=new he;function Ep(s,t,e,n,i,r,o){const a=new st(0);let c=r===!0?0:1,l,h,d=null,p=0,u=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const w=g(x);w===null?f(a,c):w&&w.isColor&&(f(w,1),M=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,M){const w=g(M);w&&(w.isCubeTexture||w.mapping===yr)?(h===void 0&&(h=new at(new Mt(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Xi(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Qn.copy(M.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wp.makeRotationFromEuler(Qn)),h.material.toneMapped=ne.getTransfer(w.colorSpace)!==ae,(d!==w||p!==w.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=w,p=w.version,u=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new at(new je(2,2),new wn({name:"BackgroundMaterial",uniforms:Xi(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ne.getTransfer(w.colorSpace)!==ae,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||p!==w.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,d=w,p=w.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,M){x.getRGB(Ks,Rl(s)),n.buffers.color.setClear(Ks.r,Ks.g,Ks.b,M,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),c=M,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,f(a,c)},render:_,addToRenderList:m,dispose:v}}function Tp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let r=i,o=!1;function a(y,R,D,k,W){let U=!1;const z=d(k,D,R);r!==z&&(r=z,l(r.object)),U=u(y,k,D,W),U&&g(y,k,D,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,M(y,R,D,k),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function d(y,R,D){const k=D.wireframe===!0;let W=n[y.id];W===void 0&&(W={},n[y.id]=W);let U=W[R.id];U===void 0&&(U={},W[R.id]=U);let z=U[k];return z===void 0&&(z=p(c()),U[k]=z),z}function p(y){const R=[],D=[],k=[];for(let W=0;W<e;W++)R[W]=0,D[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:k,object:y,attributes:{},index:null}}function u(y,R,D,k){const W=r.attributes,U=R.attributes;let z=0;const X=D.getAttributes();for(const B in X)if(X[B].location>=0){const ct=W[B];let vt=U[B];if(vt===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor)),ct===void 0||ct.attribute!==vt||vt&&ct.data!==vt.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function g(y,R,D,k){const W={},U=R.attributes;let z=0;const X=D.getAttributes();for(const B in X)if(X[B].location>=0){let ct=U[B];ct===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));const vt={};vt.attribute=ct,ct&&ct.data&&(vt.data=ct.data),W[B]=vt,z++}r.attributes=W,r.attributesNum=z,r.index=k}function _(){const y=r.newAttributes;for(let R=0,D=y.length;R<D;R++)y[R]=0}function m(y){f(y,0)}function f(y,R){const D=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;D[y]=1,k[y]===0&&(s.enableVertexAttribArray(y),k[y]=1),W[y]!==R&&(s.vertexAttribDivisor(y,R),W[y]=R)}function v(){const y=r.newAttributes,R=r.enabledAttributes;for(let D=0,k=R.length;D<k;D++)R[D]!==y[D]&&(s.disableVertexAttribArray(D),R[D]=0)}function x(y,R,D,k,W,U,z){z===!0?s.vertexAttribIPointer(y,R,D,W,U):s.vertexAttribPointer(y,R,D,k,W,U)}function M(y,R,D,k){_();const W=k.attributes,U=D.getAttributes(),z=R.defaultAttributeValues;for(const X in U){const B=U[X];if(B.location>=0){let J=W[X];if(J===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const ct=J.normalized,vt=J.itemSize,Lt=t.get(J);if(Lt===void 0)continue;const Vt=Lt.buffer,Nt=Lt.type,It=Lt.bytesPerElement,Y=Nt===s.INT||Nt===s.UNSIGNED_INT||J.gpuType===da;if(J.isInterleavedBufferAttribute){const Z=J.data,lt=Z.stride,rt=J.offset;if(Z.isInstancedInterleavedBuffer){for(let _t=0;_t<B.locationSize;_t++)f(B.location+_t,Z.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _t=0;_t<B.locationSize;_t++)m(B.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Vt);for(let _t=0;_t<B.locationSize;_t++)x(B.location+_t,vt/B.locationSize,Nt,ct,lt*It,(rt+vt/B.locationSize*_t)*It,Y)}else{if(J.isInstancedBufferAttribute){for(let Z=0;Z<B.locationSize;Z++)f(B.location+Z,J.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Z=0;Z<B.locationSize;Z++)m(B.location+Z);s.bindBuffer(s.ARRAY_BUFFER,Vt);for(let Z=0;Z<B.locationSize;Z++)x(B.location+Z,vt/B.locationSize,Nt,ct,vt*It,vt/B.locationSize*Z*It,Y)}}else if(z!==void 0){const ct=z[X];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(B.location,ct);break;case 3:s.vertexAttrib3fv(B.location,ct);break;case 4:s.vertexAttrib4fv(B.location,ct);break;default:s.vertexAttrib1fv(B.location,ct)}}}}v()}function w(){P();for(const y in n){const R=n[y];for(const D in R){const k=R[D];for(const W in k)h(k[W].object),delete k[W];delete R[D]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const D in R){const k=R[D];for(const W in k)h(k[W].object),delete k[W];delete R[D]}delete n[y.id]}function A(y){for(const R in n){const D=n[R];if(D[y.id]===void 0)continue;const k=D[y.id];for(const W in k)h(k[W].object),delete k[W];delete D[y.id]}}function P(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Ap(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function c(l,h,d,p){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*p[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==pn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const P=A===Ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Sn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Mn&&!P)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:w,maxSamples:E}}function Cp(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new ni,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const u=d.length!==0||p||n!==0||i;return i=p,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,x=v*4;let M=f.clippingState||null;c.value=M,M=h(g,p,x,u);for(let w=0;w!==x;++w)M[w]=e[w];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,u,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=u+_*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,M=u;x!==_;++x,M+=4)o.copy(d[x]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Pp(s){let t=new WeakMap;function e(o,a){return a===Ro?o.mapping=Gi:a===Co&&(o.mapping=Vi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ro||a===Co)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new wd(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ki=4,bc=[.125,.215,.35,.446,.526,.582],oi=20,so=new Nl,wc=new st;let ro=null,oo=0,ao=0,co=!1;const ii=(1+Math.sqrt(5))/2,Ii=1/ii,Ec=[new I(-ii,Ii,0),new I(ii,Ii,0),new I(-Ii,0,ii),new I(Ii,0,ii),new I(0,ii,-Ii),new I(0,ii,Ii),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Dp=new I;class Tc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Dp}=r;ro=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ro,oo,ao),this._renderer.xr.enabled=co,t.scissorTest=!1,Zs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ro=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Ss,format:pn,colorSpace:Wi,depthBuffer:!1},i=Ac(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ac(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ip(r)),this._blurMaterial=Lp(r,t,e)}return i}_compileMaterial(t){const e=new at(this._lodPlanes[0],t);this._renderer.compile(e,so)}_sceneToCubeUV(t,e,n,i,r){const c=new cn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,u=d.toneMapping;d.getClearColor(wc),d.toneMapping=Xn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const _=new ln({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),m=new at(new Mt,_);let f=!1;const v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,f=!0):(_.color.copy(wc),f=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):M===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const w=this._cubeSize;Zs(i,M*w,x>2?w:0,w,w),d.setRenderTarget(i),f&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=p,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Gi||t.mapping===Vi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new at(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Zs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,so)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ec[(i-r-1)%Ec.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new at(this._lodPlanes[i],l),p=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*oi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):oi;m>oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oi}`);const f=[];let v=0;for(let A=0;A<oi;++A){const P=A/_,S=Math.exp(-P*P/2);f.push(S),A===0?v+=S:A<m&&(v+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/v;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-n;const M=this._sizeLods[i],w=3*M*(i>x-ki?i-x+ki:0),E=4*(this._cubeSize-M);Zs(e,w,E,3*M,2*M),c.setRenderTarget(e),c.render(d,so)}}function Ip(s){const t=[],e=[],n=[];let i=s;const r=s-ki+1+bc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-ki?c=bc[o-s+ki-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,_=3,m=2,f=1,v=new Float32Array(_*g*u),x=new Float32Array(m*g*u),M=new Float32Array(f*g*u);for(let E=0;E<u;E++){const A=E%3*2/3-1,P=E>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];v.set(S,_*g*E),x.set(p,m*g*E);const y=[E,E,E,E,E,E];M.set(y,f*g*E)}const w=new ve;w.setAttribute("position",new Ce(v,_)),w.setAttribute("uv",new Ce(x,m)),w.setAttribute("faceIndex",new Ce(M,f)),t.push(w),i>ki&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ac(s,t,e){const n=new di(s,t,e);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Lp(s,t,e){const n=new Float32Array(oi),i=new I(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Pa(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Rc(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pa(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Cc(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Pa(){return`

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
	`}function Up(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ro||c===Co,h=c===Gi||c===Vi;if(l||h){let d=t.get(a);const p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Tc(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new Tc(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Np(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fp(s,t,e,n){const i={},r=new WeakMap;function o(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id];const u=r.get(p);u&&(t.remove(u),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,e.memory.geometries++),p}function c(d){const p=d.attributes;for(const u in p)t.update(p[u],s.ARRAY_BUFFER)}function l(d){const p=[],u=d.index,g=d.attributes.position;let _=0;if(u!==null){const v=u.array;_=u.version;for(let x=0,M=v.length;x<M;x+=3){const w=v[x+0],E=v[x+1],A=v[x+2];p.push(w,E,E,A,A,w)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const w=x+0,E=x+1,A=x+2;p.push(w,E,E,A,A,w)}}else return;const m=new(Sl(p)?Al:Tl)(p,1);m.version=_;const f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){const p=r.get(d);if(p){const u=d.index;u!==null&&p.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function kp(s,t,e){let n;function i(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,u){s.drawElements(n,u,r,p*o),e.update(u,n,1)}function l(p,u,g){g!==0&&(s.drawElementsInstanced(n,u,r,p*o,g),e.update(u,n,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=u[f];e.update(m,n,1)}function d(p,u,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/o,u[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,p,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=u[v]*_[v];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Op(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function zp(s,t,e){const n=new WeakMap,i=new we;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==d){let y=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var u=y;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let w=a.attributes.position.count*M,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const A=new Float32Array(w*E*4*d),P=new bl(A,w,E,d);P.type=Mn,P.needsUpdate=!0;const S=M*4;for(let R=0;R<d;R++){const D=f[R],k=v[R],W=x[R],U=w*E*4*R;for(let z=0;z<D.count;z++){const X=z*S;g===!0&&(i.fromBufferAttribute(D,z),A[U+X+0]=i.x,A[U+X+1]=i.y,A[U+X+2]=i.z,A[U+X+3]=0),_===!0&&(i.fromBufferAttribute(k,z),A[U+X+4]=i.x,A[U+X+5]=i.y,A[U+X+6]=i.z,A[U+X+7]=0),m===!0&&(i.fromBufferAttribute(W,z),A[U+X+8]=i.x,A[U+X+9]=i.y,A[U+X+10]=i.z,A[U+X+11]=W.itemSize===4?i.w:1)}}p={count:d,texture:P,size:new jt(w,E)},n.set(a,p),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Bp(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const kl=new We,Pc=new Ll(1,1),Ol=new bl,zl=new ad,Bl=new Pl,Dc=[],Ic=[],Lc=new Float32Array(16),Uc=new Float32Array(9),Nc=new Float32Array(4);function Ji(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Dc[i];if(r===void 0&&(r=new Float32Array(i),Dc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function wr(s,t){let e=Ic[t];e===void 0&&(e=new Int32Array(t),Ic[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Hp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),De(e,t)}}function Vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),De(e,t)}}function Wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),De(e,t)}}function Xp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;Nc.set(n),s.uniformMatrix2fv(this.addr,!1,Nc),De(e,n)}}function qp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;Uc.set(n),s.uniformMatrix3fv(this.addr,!1,Uc),De(e,n)}}function Yp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;Lc.set(n),s.uniformMatrix4fv(this.addr,!1,Lc),De(e,n)}}function $p(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),De(e,t)}}function Kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),De(e,t)}}function Zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),De(e,t)}}function Jp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Qp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),De(e,t)}}function t0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),De(e,t)}}function e0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),De(e,t)}}function n0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Pc.compareFunction=yl,r=Pc):r=kl,e.setTexture2D(t||r,i)}function i0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zl,i)}function s0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Bl,i)}function r0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ol,i)}function o0(s){switch(s){case 5126:return Hp;case 35664:return Gp;case 35665:return Vp;case 35666:return Wp;case 35674:return Xp;case 35675:return qp;case 35676:return Yp;case 5124:case 35670:return $p;case 35667:case 35671:return jp;case 35668:case 35672:return Kp;case 35669:case 35673:return Zp;case 5125:return Jp;case 36294:return Qp;case 36295:return t0;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}function a0(s,t){s.uniform1fv(this.addr,t)}function c0(s,t){const e=Ji(t,this.size,2);s.uniform2fv(this.addr,e)}function l0(s,t){const e=Ji(t,this.size,3);s.uniform3fv(this.addr,e)}function h0(s,t){const e=Ji(t,this.size,4);s.uniform4fv(this.addr,e)}function d0(s,t){const e=Ji(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function u0(s,t){const e=Ji(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function f0(s,t){const e=Ji(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function p0(s,t){s.uniform1iv(this.addr,t)}function m0(s,t){s.uniform2iv(this.addr,t)}function g0(s,t){s.uniform3iv(this.addr,t)}function _0(s,t){s.uniform4iv(this.addr,t)}function v0(s,t){s.uniform1uiv(this.addr,t)}function x0(s,t){s.uniform2uiv(this.addr,t)}function M0(s,t){s.uniform3uiv(this.addr,t)}function y0(s,t){s.uniform4uiv(this.addr,t)}function S0(s,t,e){const n=this.cache,i=t.length,r=wr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||kl,r[o])}function b0(s,t,e){const n=this.cache,i=t.length,r=wr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||zl,r[o])}function w0(s,t,e){const n=this.cache,i=t.length,r=wr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Bl,r[o])}function E0(s,t,e){const n=this.cache,i=t.length,r=wr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ol,r[o])}function T0(s){switch(s){case 5126:return a0;case 35664:return c0;case 35665:return l0;case 35666:return h0;case 35674:return d0;case 35675:return u0;case 35676:return f0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return x0;case 36295:return M0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return E0}}class A0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o0(e.type)}}class R0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T0(e.type)}}class C0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function Fc(s,t){s.seq.push(t),s.map[t.id]=t}function P0(s,t,e){const n=s.name,i=n.length;for(lo.lastIndex=0;;){const r=lo.exec(n),o=lo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Fc(e,l===void 0?new A0(a,s,t):new R0(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new C0(a),Fc(e,d)),e=d}}}class dr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);P0(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function kc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const D0=37297;let I0=0;function L0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Oc=new Xt;function U0(s){ne._getMatrix(Oc,ne.workingColorSpace,s);const t=`mat3( ${Oc.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case ur:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function zc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+L0(s.getShaderSource(t),a)}else return r}function N0(s,t){const e=U0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F0(s,t){let e;switch(t){case Mh:e="Linear";break;case yh:e="Reinhard";break;case Sh:e="Cineon";break;case dl:e="ACESFilmic";break;case wh:e="AgX";break;case Eh:e="Neutral";break;case bh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Js=new I;function k0(){ne.getLuminanceCoefficients(Js);const s=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function z0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function hs(s){return s!==""}function Bc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const H0=/^[ \t]*#include +<([\w\d./]+)>/gm;function oa(s){return s.replace(H0,V0)}const G0=new Map;function V0(s,t){let e=Yt[t];if(e===void 0){const n=G0.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oa(e)}const W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(s){return s.replace(W0,X0)}function X0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function q0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ll?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function Y0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gi:case Vi:t="ENVMAP_TYPE_CUBE";break;case yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Vi&&(t="ENVMAP_MODE_REFRACTION"),t}function j0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case hl:t="ENVMAP_BLENDING_MULTIPLY";break;case vh:t="ENVMAP_BLENDING_MIX";break;case xh:t="ENVMAP_BLENDING_ADD";break}return t}function K0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Z0(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=q0(e),l=Y0(e),h=$0(e),d=j0(e),p=K0(e),u=O0(e),g=z0(r),_=i.createProgram();let m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hs).join(`
`),f.length>0&&(f+=`
`)):(m=[Vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),f=[Vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?F0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,N0("linearToOutputTexel",e.outputColorSpace),k0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),o=oa(o),o=Bc(o,e),o=Hc(o,e),a=oa(a),a=Bc(a,e),a=Hc(a,e),o=Gc(o),a=Gc(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===qa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=v+m+o,M=v+f+a,w=kc(i,i.VERTEX_SHADER,x),E=kc(i,i.FRAGMENT_SHADER,M);i.attachShader(_,w),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(R){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(_)||"",k=i.getShaderInfoLog(w)||"",W=i.getShaderInfoLog(E)||"",U=D.trim(),z=k.trim(),X=W.trim();let B=!0,J=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,w,E);else{const ct=zc(i,w,"vertex"),vt=zc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+ct+`
`+vt)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||X==="")&&(J=!1);J&&(R.diagnostics={runnable:B,programLog:U,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:f}})}i.deleteShader(w),i.deleteShader(E),P=new dr(i,_),S=B0(i,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,D0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=E,this}let J0=0;class Q0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tm(t),e.set(t,n)),n}}class tm{constructor(t){this.id=J0++,this.code=t,this.usedTimes=0}}function em(s,t,e,n,i,r,o){const a=new wl,c=new Q0,l=new Set,h=[],d=i.logarithmicDepthBuffer,p=i.vertexTextures;let u=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,R,D,k){const W=D.fog,U=k.geometry,z=S.isMeshStandardMaterial?D.environment:null,X=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),B=X&&X.mapping===yr?X.image.height:null,J=g[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const ct=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,vt=ct!==void 0?ct.length:0;let Lt=0;U.morphAttributes.position!==void 0&&(Lt=1),U.morphAttributes.normal!==void 0&&(Lt=2),U.morphAttributes.color!==void 0&&(Lt=3);let Vt,Nt,It,Y;if(J){const se=vn[J];Vt=se.vertexShader,Nt=se.fragmentShader}else Vt=S.vertexShader,Nt=S.fragmentShader,c.update(S),It=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);const Z=s.getRenderTarget(),lt=s.state.buffers.depth.getReversed(),rt=k.isInstancedMesh===!0,_t=k.isBatchedMesh===!0,Zt=!!S.map,ze=!!S.matcap,L=!!X,me=!!S.aoMap,Gt=!!S.lightMap,zt=!!S.bumpMap,Et=!!S.normalMap,ge=!!S.displacementMap,Tt=!!S.emissiveMap,qt=!!S.metalnessMap,Ie=!!S.roughnessMap,Ee=S.anisotropy>0,C=S.clearcoat>0,b=S.dispersion>0,H=S.iridescence>0,$=S.sheen>0,Q=S.transmission>0,q=Ee&&!!S.anisotropyMap,Pt=C&&!!S.clearcoatMap,ht=C&&!!S.clearcoatNormalMap,At=C&&!!S.clearcoatRoughnessMap,Rt=H&&!!S.iridescenceMap,nt=H&&!!S.iridescenceThicknessMap,mt=$&&!!S.sheenColorMap,Ot=$&&!!S.sheenRoughnessMap,Ct=!!S.specularMap,ft=!!S.specularColorMap,Wt=!!S.specularIntensityMap,N=Q&&!!S.transmissionMap,it=Q&&!!S.thicknessMap,dt=!!S.gradientMap,yt=!!S.alphaMap,tt=S.alphaTest>0,K=!!S.alphaHash,bt=!!S.extensions;let Ht=Xn;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ht=s.toneMapping);const de={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:Vt,fragmentShader:Nt,defines:S.defines,customVertexShaderID:It,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:_t,batchingColor:_t&&k._colorsTexture!==null,instancing:rt,instancingColor:rt&&k.instanceColor!==null,instancingMorph:rt&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Wi,alphaToCoverage:!!S.alphaToCoverage,map:Zt,matcap:ze,envMap:L,envMapMode:L&&X.mapping,envMapCubeUVHeight:B,aoMap:me,lightMap:Gt,bumpMap:zt,normalMap:Et,displacementMap:p&&ge,emissiveMap:Tt,normalMapObjectSpace:Et&&S.normalMapType===Ch,normalMapTangentSpace:Et&&S.normalMapType===Ml,metalnessMap:qt,roughnessMap:Ie,anisotropy:Ee,anisotropyMap:q,clearcoat:C,clearcoatMap:Pt,clearcoatNormalMap:ht,clearcoatRoughnessMap:At,dispersion:b,iridescence:H,iridescenceMap:Rt,iridescenceThicknessMap:nt,sheen:$,sheenColorMap:mt,sheenRoughnessMap:Ot,specularMap:Ct,specularColorMap:ft,specularIntensityMap:Wt,transmission:Q,transmissionMap:N,thicknessMap:it,gradientMap:dt,opaque:S.transparent===!1&&S.blending===Oi&&S.alphaToCoverage===!1,alphaMap:yt,alphaTest:tt,alphaHash:K,combine:S.combine,mapUv:Zt&&_(S.map.channel),aoMapUv:me&&_(S.aoMap.channel),lightMapUv:Gt&&_(S.lightMap.channel),bumpMapUv:zt&&_(S.bumpMap.channel),normalMapUv:Et&&_(S.normalMap.channel),displacementMapUv:ge&&_(S.displacementMap.channel),emissiveMapUv:Tt&&_(S.emissiveMap.channel),metalnessMapUv:qt&&_(S.metalnessMap.channel),roughnessMapUv:Ie&&_(S.roughnessMap.channel),anisotropyMapUv:q&&_(S.anisotropyMap.channel),clearcoatMapUv:Pt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ht&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&_(S.sheenRoughnessMap.channel),specularMapUv:Ct&&_(S.specularMap.channel),specularColorMapUv:ft&&_(S.specularColorMap.channel),specularIntensityMapUv:Wt&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:it&&_(S.thicknessMap.channel),alphaMapUv:yt&&_(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Et||Ee),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(Zt||yt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:lt,skinning:k.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Zt&&S.map.isVideoTexture===!0&&ne.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:Tt&&S.emissiveMap.isVideoTexture===!0&&ne.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Re,flipSided:S.side===Ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&S.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)y.push(R),y.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(v(y,S),x(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function v(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function x(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){const y=g[S.type];let R;if(y){const D=vn[y];R=Md.clone(D.uniforms)}else R=S.uniforms;return R}function w(S,y){let R;for(let D=0,k=h.length;D<k;D++){const W=h[D];if(W.cacheKey===y){R=W,++R.usedTimes;break}}return R===void 0&&(R=new Z0(s,y,S,r),h.push(R)),R}function E(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:P}}function nm(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function im(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Wc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Xc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,p,u,g,_,m){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),t++,f}function a(d,p,u,g,_,m){const f=o(d,p,u,g,_,m);u.transmission>0?n.push(f):u.transparent===!0?i.push(f):e.push(f)}function c(d,p,u,g,_,m){const f=o(d,p,u,g,_,m);u.transmission>0?n.unshift(f):u.transparent===!0?i.unshift(f):e.unshift(f)}function l(d,p){e.length>1&&e.sort(d||im),n.length>1&&n.sort(p||Wc),i.length>1&&i.sort(p||Wc)}function h(){for(let d=t,p=s.length;d<p;d++){const u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function sm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Xc,s.set(n,[o])):i>=r.length?(o=new Xc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function rm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new st};break;case"SpotLight":e={position:new I,direction:new I,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new st,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new st,groundColor:new st};break;case"RectAreaLight":e={color:new st,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function om(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let am=0;function cm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function lm(s){const t=new rm,e=om(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,r=new he,o=new he;function a(l){let h=0,d=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,g=0,_=0,m=0,f=0,v=0,x=0,M=0,w=0,E=0,A=0;l.sort(cm);for(let S=0,y=l.length;S<y;S++){const R=l[S],D=R.color,k=R.intensity,W=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*k,d+=D.g*k,p+=D.b*k;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],k);A++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const X=R.shadow,B=e.get(R);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[u]=B,n.directionalShadowMap[u]=U,n.directionalShadowMatrix[u]=R.shadow.matrix,v++}n.directional[u]=z,u++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(D).multiplyScalar(k),z.distance=W,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[_]=z;const X=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,X.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[_]=X.matrix,R.castShadow){const B=e.get(R);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=U,M++}_++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(D).multiplyScalar(k),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const X=R.shadow,B=e.get(R);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=z,g++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(k),z.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[f]=z,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;const P=n.hash;(P.directionalLength!==u||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==v||P.numPointShadows!==x||P.numSpotShadows!==M||P.numSpotMaps!==w||P.numLightProbes!==A)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,P.directionalLength=u,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=v,P.numPointShadows=x,P.numSpotShadows=M,P.numSpotMaps=w,P.numLightProbes=A,n.version=am++)}function c(l,h){let d=0,p=0,u=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){const x=l[f];if(x.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(x.isSpotLight){const M=n.spot[u];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(x.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=n.point[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function qc(s){const t=new lm(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function hm(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new qc(s),t.set(i,[a])):r>=o.length?(a=new qc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,um=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function fm(s,t,e){let n=new Sa;const i=new jt,r=new jt,o=new we,a=new Ud({depthPacking:Rh}),c=new Nd,l={},h=e.maxTextureSize,d={[qn]:Ke,[Ke]:qn,[Re]:Re},p=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:dm,fragmentShader:um}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const g=new ve;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new at(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let f=this.type;this.render=function(E,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Wn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const k=f!==Dn&&this.type===Dn,W=f===Dn&&this.type!==Dn;for(let U=0,z=E.length;U<z;U++){const X=E[U],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const J=B.getFrameExtents();if(i.multiply(J),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,B.mapSize.y=r.y)),B.map===null||k===!0||W===!0){const vt=this.type!==Dn?{minFilter:nn,magFilter:nn}:{};B.map!==null&&B.map.dispose(),B.map=new di(i.x,i.y,vt),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const ct=B.getViewportCount();for(let vt=0;vt<ct;vt++){const Lt=B.getViewport(vt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),D.viewport(o),B.updateMatrices(X,vt),n=B.getFrustum(),M(A,P,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===Dn&&v(B,P),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(S,y,R)};function v(E,A){const P=t.update(_);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new di(i.x,i.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,P,p,_,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,P,u,_,null)}function x(E,A,P,S){let y=null;const R=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)y=R;else if(y=P.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const D=y.uuid,k=A.uuid;let W=l[D];W===void 0&&(W={},l[D]=W);let U=W[k];U===void 0&&(U=y.clone(),W[k]=U,A.addEventListener("dispose",w)),y=U}if(y.visible=A.visible,y.wireframe=A.wireframe,S===Dn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:d[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=s.properties.get(y);D.light=P}return y}function M(E,A,P,S,y){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Dn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const k=t.update(E),W=E.material;if(Array.isArray(W)){const U=k.groups;for(let z=0,X=U.length;z<X;z++){const B=U[z],J=W[B.materialIndex];if(J&&J.visible){const ct=x(E,J,S,y);E.onBeforeShadow(s,E,A,P,k,ct,B),s.renderBufferDirect(P,null,k,ct,E,B),E.onAfterShadow(s,E,A,P,k,ct,B)}}}else if(W.visible){const U=x(E,W,S,y);E.onBeforeShadow(s,E,A,P,k,U,null),s.renderBufferDirect(P,null,k,U,E,null),E.onAfterShadow(s,E,A,P,k,U,null)}}const D=E.children;for(let k=0,W=D.length;k<W;k++)M(D[k],A,P,S,y)}function w(E){E.target.removeEventListener("dispose",w);for(const P in l){const S=l[P],y=E.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const pm={[yo]:So,[bo]:To,[wo]:Ao,[Hi]:Eo,[So]:yo,[To]:bo,[Ao]:wo,[Eo]:Hi};function mm(s,t){function e(){let N=!1;const it=new we;let dt=null;const yt=new we(0,0,0,0);return{setMask:function(tt){dt!==tt&&!N&&(s.colorMask(tt,tt,tt,tt),dt=tt)},setLocked:function(tt){N=tt},setClear:function(tt,K,bt,Ht,de){de===!0&&(tt*=Ht,K*=Ht,bt*=Ht),it.set(tt,K,bt,Ht),yt.equals(it)===!1&&(s.clearColor(tt,K,bt,Ht),yt.copy(it))},reset:function(){N=!1,dt=null,yt.set(-1,0,0,0)}}}function n(){let N=!1,it=!1,dt=null,yt=null,tt=null;return{setReversed:function(K){if(it!==K){const bt=t.get("EXT_clip_control");K?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),it=K;const Ht=tt;tt=null,this.setClear(Ht)}},getReversed:function(){return it},setTest:function(K){K?Z(s.DEPTH_TEST):lt(s.DEPTH_TEST)},setMask:function(K){dt!==K&&!N&&(s.depthMask(K),dt=K)},setFunc:function(K){if(it&&(K=pm[K]),yt!==K){switch(K){case yo:s.depthFunc(s.NEVER);break;case So:s.depthFunc(s.ALWAYS);break;case bo:s.depthFunc(s.LESS);break;case Hi:s.depthFunc(s.LEQUAL);break;case wo:s.depthFunc(s.EQUAL);break;case Eo:s.depthFunc(s.GEQUAL);break;case To:s.depthFunc(s.GREATER);break;case Ao:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=K}},setLocked:function(K){N=K},setClear:function(K){tt!==K&&(it&&(K=1-K),s.clearDepth(K),tt=K)},reset:function(){N=!1,dt=null,yt=null,tt=null,it=!1}}}function i(){let N=!1,it=null,dt=null,yt=null,tt=null,K=null,bt=null,Ht=null,de=null;return{setTest:function(se){N||(se?Z(s.STENCIL_TEST):lt(s.STENCIL_TEST))},setMask:function(se){it!==se&&!N&&(s.stencilMask(se),it=se)},setFunc:function(se,En,gn){(dt!==se||yt!==En||tt!==gn)&&(s.stencilFunc(se,En,gn),dt=se,yt=En,tt=gn)},setOp:function(se,En,gn){(K!==se||bt!==En||Ht!==gn)&&(s.stencilOp(se,En,gn),K=se,bt=En,Ht=gn)},setLocked:function(se){N=se},setClear:function(se){de!==se&&(s.clearStencil(se),de=se)},reset:function(){N=!1,it=null,dt=null,yt=null,tt=null,K=null,bt=null,Ht=null,de=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},p=new WeakMap,u=[],g=null,_=!1,m=null,f=null,v=null,x=null,M=null,w=null,E=null,A=new st(0,0,0),P=0,S=!1,y=null,R=null,D=null,k=null,W=null;const U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,X=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=X>=2);let J=null,ct={};const vt=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),Vt=new we().fromArray(vt),Nt=new we().fromArray(Lt);function It(N,it,dt,yt){const tt=new Uint8Array(4),K=s.createTexture();s.bindTexture(N,K),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let bt=0;bt<dt;bt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,tt):s.texImage2D(it+bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,tt);return K}const Y={};Y[s.TEXTURE_2D]=It(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=It(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=It(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=It(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),o.setFunc(Hi),zt(!1),Et(Ba),Z(s.CULL_FACE),me(Wn);function Z(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function lt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function rt(N,it){return d[N]!==it?(s.bindFramebuffer(N,it),d[N]=it,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=it),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=it),!0):!1}function _t(N,it){let dt=u,yt=!1;if(N){dt=p.get(it),dt===void 0&&(dt=[],p.set(it,dt));const tt=N.textures;if(dt.length!==tt.length||dt[0]!==s.COLOR_ATTACHMENT0){for(let K=0,bt=tt.length;K<bt;K++)dt[K]=s.COLOR_ATTACHMENT0+K;dt.length=tt.length,yt=!0}}else dt[0]!==s.BACK&&(dt[0]=s.BACK,yt=!0);yt&&s.drawBuffers(dt)}function Zt(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const ze={[ri]:s.FUNC_ADD,[eh]:s.FUNC_SUBTRACT,[nh]:s.FUNC_REVERSE_SUBTRACT};ze[ih]=s.MIN,ze[sh]=s.MAX;const L={[rh]:s.ZERO,[oh]:s.ONE,[ah]:s.SRC_COLOR,[xo]:s.SRC_ALPHA,[fh]:s.SRC_ALPHA_SATURATE,[dh]:s.DST_COLOR,[lh]:s.DST_ALPHA,[ch]:s.ONE_MINUS_SRC_COLOR,[Mo]:s.ONE_MINUS_SRC_ALPHA,[uh]:s.ONE_MINUS_DST_COLOR,[hh]:s.ONE_MINUS_DST_ALPHA,[ph]:s.CONSTANT_COLOR,[mh]:s.ONE_MINUS_CONSTANT_COLOR,[gh]:s.CONSTANT_ALPHA,[_h]:s.ONE_MINUS_CONSTANT_ALPHA};function me(N,it,dt,yt,tt,K,bt,Ht,de,se){if(N===Wn){_===!0&&(lt(s.BLEND),_=!1);return}if(_===!1&&(Z(s.BLEND),_=!0),N!==th){if(N!==m||se!==S){if((f!==ri||M!==ri)&&(s.blendEquation(s.FUNC_ADD),f=ri,M=ri),se)switch(N){case Oi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ha:s.blendFunc(s.ONE,s.ONE);break;case Ga:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Va:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ha:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ga:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Va:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,x=null,w=null,E=null,A.set(0,0,0),P=0,m=N,S=se}return}tt=tt||it,K=K||dt,bt=bt||yt,(it!==f||tt!==M)&&(s.blendEquationSeparate(ze[it],ze[tt]),f=it,M=tt),(dt!==v||yt!==x||K!==w||bt!==E)&&(s.blendFuncSeparate(L[dt],L[yt],L[K],L[bt]),v=dt,x=yt,w=K,E=bt),(Ht.equals(A)===!1||de!==P)&&(s.blendColor(Ht.r,Ht.g,Ht.b,de),A.copy(Ht),P=de),m=N,S=!1}function Gt(N,it){N.side===Re?lt(s.CULL_FACE):Z(s.CULL_FACE);let dt=N.side===Ke;it&&(dt=!dt),zt(dt),N.blending===Oi&&N.transparent===!1?me(Wn):me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const yt=N.stencilWrite;a.setTest(yt),yt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Tt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(N){y!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),y=N)}function Et(N){N!==Jl?(Z(s.CULL_FACE),N!==R&&(N===Ba?s.cullFace(s.BACK):N===Ql?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):lt(s.CULL_FACE),R=N}function ge(N){N!==D&&(z&&s.lineWidth(N),D=N)}function Tt(N,it,dt){N?(Z(s.POLYGON_OFFSET_FILL),(k!==it||W!==dt)&&(s.polygonOffset(it,dt),k=it,W=dt)):lt(s.POLYGON_OFFSET_FILL)}function qt(N){N?Z(s.SCISSOR_TEST):lt(s.SCISSOR_TEST)}function Ie(N){N===void 0&&(N=s.TEXTURE0+U-1),J!==N&&(s.activeTexture(N),J=N)}function Ee(N,it,dt){dt===void 0&&(J===null?dt=s.TEXTURE0+U-1:dt=J);let yt=ct[dt];yt===void 0&&(yt={type:void 0,texture:void 0},ct[dt]=yt),(yt.type!==N||yt.texture!==it)&&(J!==dt&&(s.activeTexture(dt),J=dt),s.bindTexture(N,it||Y[N]),yt.type=N,yt.texture=it)}function C(){const N=ct[J];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{s.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{s.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{s.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{s.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{s.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{s.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{s.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(N){Vt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Vt.copy(N))}function Ot(N){Nt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Nt.copy(N))}function Ct(N,it){let dt=l.get(it);dt===void 0&&(dt=new WeakMap,l.set(it,dt));let yt=dt.get(N);yt===void 0&&(yt=s.getUniformBlockIndex(it,N.name),dt.set(N,yt))}function ft(N,it){const yt=l.get(it).get(N);c.get(it)!==yt&&(s.uniformBlockBinding(it,yt,N.__bindingPointIndex),c.set(it,yt))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},J=null,ct={},d={},p=new WeakMap,u=[],g=null,_=!1,m=null,f=null,v=null,x=null,M=null,w=null,E=null,A=new st(0,0,0),P=0,S=!1,y=null,R=null,D=null,k=null,W=null,Vt.set(0,0,s.canvas.width,s.canvas.height),Nt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:lt,bindFramebuffer:rt,drawBuffers:_t,useProgram:Zt,setBlending:me,setMaterial:Gt,setFlipSided:zt,setCullFace:Et,setLineWidth:ge,setPolygonOffset:Tt,setScissorTest:qt,activeTexture:Ie,bindTexture:Ee,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:H,texImage2D:Rt,texImage3D:nt,updateUBOMapping:Ct,uniformBlockBinding:ft,texStorage2D:ht,texStorage3D:At,texSubImage2D:$,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:Pt,scissor:mt,viewport:Ot,reset:Wt}}function gm(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new jt,h=new WeakMap;let d;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return u?new OffscreenCanvas(C,b):pr("canvas")}function _(C,b,H){let $=1;const Q=Ee(C);if((Q.width>H||Q.height>H)&&($=H/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor($*Q.width),Pt=Math.floor($*Q.height);d===void 0&&(d=g(q,Pt));const ht=b?g(q,Pt):d;return ht.width=q,ht.height=Pt,ht.getContext("2d").drawImage(C,0,0,q,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Pt+")."),ht}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){s.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,b,H,$,Q=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=b;if(b===s.RED&&(H===s.FLOAT&&(q=s.R32F),H===s.HALF_FLOAT&&(q=s.R16F),H===s.UNSIGNED_BYTE&&(q=s.R8)),b===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(q=s.R8UI),H===s.UNSIGNED_SHORT&&(q=s.R16UI),H===s.UNSIGNED_INT&&(q=s.R32UI),H===s.BYTE&&(q=s.R8I),H===s.SHORT&&(q=s.R16I),H===s.INT&&(q=s.R32I)),b===s.RG&&(H===s.FLOAT&&(q=s.RG32F),H===s.HALF_FLOAT&&(q=s.RG16F),H===s.UNSIGNED_BYTE&&(q=s.RG8)),b===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(q=s.RG8UI),H===s.UNSIGNED_SHORT&&(q=s.RG16UI),H===s.UNSIGNED_INT&&(q=s.RG32UI),H===s.BYTE&&(q=s.RG8I),H===s.SHORT&&(q=s.RG16I),H===s.INT&&(q=s.RG32I)),b===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(q=s.RGB8UI),H===s.UNSIGNED_SHORT&&(q=s.RGB16UI),H===s.UNSIGNED_INT&&(q=s.RGB32UI),H===s.BYTE&&(q=s.RGB8I),H===s.SHORT&&(q=s.RGB16I),H===s.INT&&(q=s.RGB32I)),b===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),H===s.UNSIGNED_INT&&(q=s.RGBA32UI),H===s.BYTE&&(q=s.RGBA8I),H===s.SHORT&&(q=s.RGBA16I),H===s.INT&&(q=s.RGBA32I)),b===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),b===s.RGBA){const Pt=Q?ur:ne.getTransfer($);H===s.FLOAT&&(q=s.RGBA32F),H===s.HALF_FLOAT&&(q=s.RGBA16F),H===s.UNSIGNED_BYTE&&(q=Pt===ae?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(C,b){let H;return C?b===null||b===hi||b===ps?H=s.DEPTH24_STENCIL8:b===Mn?H=s.DEPTH32F_STENCIL8:b===fs&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hi||b===ps?H=s.DEPTH_COMPONENT24:b===Mn?H=s.DEPTH_COMPONENT32F:b===fs&&(H=s.DEPTH_COMPONENT16),H}function w(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==nn&&C.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function E(C){const b=C.target;b.removeEventListener("dispose",E),P(b),b.isVideoTexture&&h.delete(b)}function A(C){const b=C.target;b.removeEventListener("dispose",A),y(b)}function P(C){const b=n.get(C);if(b.__webglInit===void 0)return;const H=C.source,$=p.get(H);if($){const Q=$[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(C),Object.keys($).length===0&&p.delete(H)}n.remove(C)}function S(C){const b=n.get(C);s.deleteTexture(b.__webglTexture);const H=C.source,$=p.get(H);delete $[b.__cacheKey],o.memory.textures--}function y(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let Q=0;Q<b.__webglFramebuffer[$].length;Q++)s.deleteFramebuffer(b.__webglFramebuffer[$][Q]);else s.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)s.deleteFramebuffer(b.__webglFramebuffer[$]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=C.textures;for(let $=0,Q=H.length;$<Q;$++){const q=n.get(H[$]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(H[$])}n.remove(C)}let R=0;function D(){R=0}function k(){const C=R;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C}function W(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function U(C,b){const H=n.get(C);if(C.isVideoTexture&&qt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,C,b);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+b)}function z(C,b){const H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Y(H,C,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+b)}function X(C,b){const H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Y(H,C,b);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+b)}function B(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){Z(H,C,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+b)}const J={[li]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[Po]:s.MIRRORED_REPEAT},ct={[nn]:s.NEAREST,[Th]:s.NEAREST_MIPMAP_NEAREST,[Ts]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[Cr]:s.LINEAR_MIPMAP_NEAREST,[ai]:s.LINEAR_MIPMAP_LINEAR},vt={[Ph]:s.NEVER,[Fh]:s.ALWAYS,[Dh]:s.LESS,[yl]:s.LEQUAL,[Ih]:s.EQUAL,[Nh]:s.GEQUAL,[Lh]:s.GREATER,[Uh]:s.NOTEQUAL};function Lt(C,b){if(b.type===Mn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===xn||b.magFilter===Cr||b.magFilter===Ts||b.magFilter===ai||b.minFilter===xn||b.minFilter===Cr||b.minFilter===Ts||b.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,J[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,J[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,J[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ct[b.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ct[b.minFilter]),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,vt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==Ts&&b.minFilter!==ai||b.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Vt(C,b){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",E));const $=b.source;let Q=p.get($);Q===void 0&&(Q={},p.set($,Q));const q=W(b);if(q!==C.__cacheKey){Q[q]===void 0&&(Q[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[q].usedTimes++;const Pt=Q[C.__cacheKey];Pt!==void 0&&(Q[C.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(b)),C.__cacheKey=q,C.__webglTexture=Q[q].texture}return H}function Nt(C,b,H){return Math.floor(Math.floor(C/H)/b)}function It(C,b,H,$){const q=C.updateRanges;if(q.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,H,$,b.data);else{q.sort((nt,mt)=>nt.start-mt.start);let Pt=0;for(let nt=1;nt<q.length;nt++){const mt=q[Pt],Ot=q[nt],Ct=mt.start+mt.count,ft=Nt(Ot.start,b.width,4),Wt=Nt(mt.start,b.width,4);Ot.start<=Ct+1&&ft===Wt&&Nt(Ot.start+Ot.count-1,b.width,4)===ft?mt.count=Math.max(mt.count,Ot.start+Ot.count-mt.start):(++Pt,q[Pt]=Ot)}q.length=Pt+1;const ht=s.getParameter(s.UNPACK_ROW_LENGTH),At=s.getParameter(s.UNPACK_SKIP_PIXELS),Rt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let nt=0,mt=q.length;nt<mt;nt++){const Ot=q[nt],Ct=Math.floor(Ot.start/4),ft=Math.ceil(Ot.count/4),Wt=Ct%b.width,N=Math.floor(Ct/b.width),it=ft,dt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,N),e.texSubImage2D(s.TEXTURE_2D,0,Wt,N,it,dt,H,$,b.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ht),s.pixelStorei(s.UNPACK_SKIP_PIXELS,At),s.pixelStorei(s.UNPACK_SKIP_ROWS,Rt)}}function Y(C,b,H){let $=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=s.TEXTURE_3D);const Q=Vt(C,b),q=b.source;e.bindTexture($,C.__webglTexture,s.TEXTURE0+H);const Pt=n.get(q);if(q.version!==Pt.__version||Q===!0){e.activeTexture(s.TEXTURE0+H);const ht=ne.getPrimaries(ne.workingColorSpace),At=b.colorSpace===Hn?null:ne.getPrimaries(b.colorSpace),Rt=b.colorSpace===Hn||ht===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let nt=_(b.image,!1,i.maxTextureSize);nt=Ie(b,nt);const mt=r.convert(b.format,b.colorSpace),Ot=r.convert(b.type);let Ct=x(b.internalFormat,mt,Ot,b.colorSpace,b.isVideoTexture);Lt($,b);let ft;const Wt=b.mipmaps,N=b.isVideoTexture!==!0,it=Pt.__version===void 0||Q===!0,dt=q.dataReady,yt=w(b,nt);if(b.isDepthTexture)Ct=M(b.format===gs,b.type),it&&(N?e.texStorage2D(s.TEXTURE_2D,1,Ct,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,Ct,nt.width,nt.height,0,mt,Ot,null));else if(b.isDataTexture)if(Wt.length>0){N&&it&&e.texStorage2D(s.TEXTURE_2D,yt,Ct,Wt[0].width,Wt[0].height);for(let tt=0,K=Wt.length;tt<K;tt++)ft=Wt[tt],N?dt&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,ft.width,ft.height,mt,Ot,ft.data):e.texImage2D(s.TEXTURE_2D,tt,Ct,ft.width,ft.height,0,mt,Ot,ft.data);b.generateMipmaps=!1}else N?(it&&e.texStorage2D(s.TEXTURE_2D,yt,Ct,nt.width,nt.height),dt&&It(b,nt,mt,Ot)):e.texImage2D(s.TEXTURE_2D,0,Ct,nt.width,nt.height,0,mt,Ot,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Ct,Wt[0].width,Wt[0].height,nt.depth);for(let tt=0,K=Wt.length;tt<K;tt++)if(ft=Wt[tt],b.format!==pn)if(mt!==null)if(N){if(dt)if(b.layerUpdates.size>0){const bt=Sc(ft.width,ft.height,b.format,b.type);for(const Ht of b.layerUpdates){const de=ft.data.subarray(Ht*bt/ft.data.BYTES_PER_ELEMENT,(Ht+1)*bt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,Ht,ft.width,ft.height,1,mt,de)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,ft.width,ft.height,nt.depth,mt,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,tt,Ct,ft.width,ft.height,nt.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,ft.width,ft.height,nt.depth,mt,Ot,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,tt,Ct,ft.width,ft.height,nt.depth,0,mt,Ot,ft.data)}else{N&&it&&e.texStorage2D(s.TEXTURE_2D,yt,Ct,Wt[0].width,Wt[0].height);for(let tt=0,K=Wt.length;tt<K;tt++)ft=Wt[tt],b.format!==pn?mt!==null?N?dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,tt,0,0,ft.width,ft.height,mt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,tt,Ct,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?dt&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,ft.width,ft.height,mt,Ot,ft.data):e.texImage2D(s.TEXTURE_2D,tt,Ct,ft.width,ft.height,0,mt,Ot,ft.data)}else if(b.isDataArrayTexture)if(N){if(it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Ct,nt.width,nt.height,nt.depth),dt)if(b.layerUpdates.size>0){const tt=Sc(nt.width,nt.height,b.format,b.type);for(const K of b.layerUpdates){const bt=nt.data.subarray(K*tt/nt.data.BYTES_PER_ELEMENT,(K+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,mt,Ot,bt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,Ot,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,nt.width,nt.height,nt.depth,0,mt,Ot,nt.data);else if(b.isData3DTexture)N?(it&&e.texStorage3D(s.TEXTURE_3D,yt,Ct,nt.width,nt.height,nt.depth),dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,Ot,nt.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,nt.width,nt.height,nt.depth,0,mt,Ot,nt.data);else if(b.isFramebufferTexture){if(it)if(N)e.texStorage2D(s.TEXTURE_2D,yt,Ct,nt.width,nt.height);else{let tt=nt.width,K=nt.height;for(let bt=0;bt<yt;bt++)e.texImage2D(s.TEXTURE_2D,bt,Ct,tt,K,0,mt,Ot,null),tt>>=1,K>>=1}}else if(Wt.length>0){if(N&&it){const tt=Ee(Wt[0]);e.texStorage2D(s.TEXTURE_2D,yt,Ct,tt.width,tt.height)}for(let tt=0,K=Wt.length;tt<K;tt++)ft=Wt[tt],N?dt&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,mt,Ot,ft):e.texImage2D(s.TEXTURE_2D,tt,Ct,mt,Ot,ft);b.generateMipmaps=!1}else if(N){if(it){const tt=Ee(nt);e.texStorage2D(s.TEXTURE_2D,yt,Ct,tt.width,tt.height)}dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,Ot,nt)}else e.texImage2D(s.TEXTURE_2D,0,Ct,mt,Ot,nt);m(b)&&f($),Pt.__version=q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Z(C,b,H){if(b.image.length!==6)return;const $=Vt(C,b),Q=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);const q=n.get(Q);if(Q.version!==q.__version||$===!0){e.activeTexture(s.TEXTURE0+H);const Pt=ne.getPrimaries(ne.workingColorSpace),ht=b.colorSpace===Hn?null:ne.getPrimaries(b.colorSpace),At=b.colorSpace===Hn||Pt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Rt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let K=0;K<6;K++)!Rt&&!nt?mt[K]=_(b.image[K],!0,i.maxCubemapSize):mt[K]=nt?b.image[K].image:b.image[K],mt[K]=Ie(b,mt[K]);const Ot=mt[0],Ct=r.convert(b.format,b.colorSpace),ft=r.convert(b.type),Wt=x(b.internalFormat,Ct,ft,b.colorSpace),N=b.isVideoTexture!==!0,it=q.__version===void 0||$===!0,dt=Q.dataReady;let yt=w(b,Ot);Lt(s.TEXTURE_CUBE_MAP,b);let tt;if(Rt){N&&it&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Wt,Ot.width,Ot.height);for(let K=0;K<6;K++){tt=mt[K].mipmaps;for(let bt=0;bt<tt.length;bt++){const Ht=tt[bt];b.format!==pn?Ct!==null?N?dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt,0,0,Ht.width,Ht.height,Ct,Ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt,Wt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt,0,0,Ht.width,Ht.height,Ct,ft,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt,Wt,Ht.width,Ht.height,0,Ct,ft,Ht.data)}}}else{if(tt=b.mipmaps,N&&it){tt.length>0&&yt++;const K=Ee(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Wt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){N?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,mt[K].width,mt[K].height,Ct,ft,mt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Wt,mt[K].width,mt[K].height,0,Ct,ft,mt[K].data);for(let bt=0;bt<tt.length;bt++){const de=tt[bt].image[K].image;N?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt+1,0,0,de.width,de.height,Ct,ft,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt+1,Wt,de.width,de.height,0,Ct,ft,de.data)}}else{N?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ct,ft,mt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Wt,Ct,ft,mt[K]);for(let bt=0;bt<tt.length;bt++){const Ht=tt[bt];N?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt+1,0,0,Ct,ft,Ht.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,bt+1,Wt,Ct,ft,Ht.image[K])}}}m(b)&&f(s.TEXTURE_CUBE_MAP),q.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function lt(C,b,H,$,Q,q){const Pt=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),At=x(H.internalFormat,Pt,ht,H.colorSpace),Rt=n.get(b),nt=n.get(H);if(nt.__renderTarget=b,!Rt.__hasExternalTextures){const mt=Math.max(1,b.width>>q),Ot=Math.max(1,b.height>>q);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,At,mt,Ot,b.depth,0,Pt,ht,null):e.texImage2D(Q,q,At,mt,Ot,0,Pt,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),Tt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,Q,nt.__webglTexture,0,ge(b)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,Q,nt.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(C,b,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer){const $=b.depthTexture,Q=$&&$.isDepthTexture?$.type:null,q=M(b.stencilBuffer,Q),Pt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=ge(b);Tt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,q,b.width,b.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,q,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,q,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pt,s.RENDERBUFFER,C)}else{const $=b.textures;for(let Q=0;Q<$.length;Q++){const q=$[Q],Pt=r.convert(q.format,q.colorSpace),ht=r.convert(q.type),At=x(q.internalFormat,Pt,ht,q.colorSpace),Rt=ge(b);H&&Tt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,At,b.width,b.height):Tt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt,At,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,At,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _t(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),U(b.depthTexture,0);const Q=$.__webglTexture,q=ge(b);if(b.depthTexture.format===ms)Tt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(b.depthTexture.format===gs)Tt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Zt(C){const b=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const $=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=$}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const $=C.texture.mipmaps;$&&$.length>0?_t(b.__webglFramebuffer[0],C):_t(b.__webglFramebuffer,C)}else if(H){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=s.createRenderbuffer(),rt(b.__webglDepthbuffer[$],C,!1);else{const Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,q)}}else{const $=C.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),rt(b.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,q)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(C,b,H){const $=n.get(C);b!==void 0&&lt($.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Zt(C)}function L(C){const b=C.texture,H=n.get(C),$=n.get(b);C.addEventListener("dispose",A);const Q=C.textures,q=C.isWebGLCubeRenderTarget===!0,Pt=Q.length>1;if(Pt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=b.version,o.memory.textures++),q){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let At=0;At<b.mipmaps.length;At++)H.__webglFramebuffer[ht][At]=s.createFramebuffer()}else H.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)H.__webglFramebuffer[ht]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Pt)for(let ht=0,At=Q.length;ht<At;ht++){const Rt=n.get(Q[ht]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&Tt(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){const At=Q[ht];H.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);const Rt=r.convert(At.format,At.colorSpace),nt=r.convert(At.type),mt=x(At.internalFormat,Rt,nt,At.colorSpace,C.isXRRenderTarget===!0),Ot=ge(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,mt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Lt(s.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)lt(H.__webglFramebuffer[ht][At],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At);else lt(H.__webglFramebuffer[ht],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(b)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ht=0,At=Q.length;ht<At;ht++){const Rt=Q[ht],nt=n.get(Rt);let mt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,nt.__webglTexture),Lt(mt,Rt),lt(H.__webglFramebuffer,C,Rt,s.COLOR_ATTACHMENT0+ht,mt,0),m(Rt)&&f(mt)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,$.__webglTexture),Lt(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)lt(H.__webglFramebuffer[At],C,b,s.COLOR_ATTACHMENT0,ht,At);else lt(H.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,ht,0);m(b)&&f(ht),e.unbindTexture()}C.depthBuffer&&Zt(C)}function me(C){const b=C.textures;for(let H=0,$=b.length;H<$;H++){const Q=b[H];if(m(Q)){const q=v(C),Pt=n.get(Q).__webglTexture;e.bindTexture(q,Pt),f(q),e.unbindTexture()}}}const Gt=[],zt=[];function Et(C){if(C.samples>0){if(Tt(C)===!1){const b=C.textures,H=C.width,$=C.height;let Q=s.COLOR_BUFFER_BIT;const q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=n.get(C),ht=b.length>1;if(ht)for(let Rt=0;Rt<b.length;Rt++)e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const At=C.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<b.length;Rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const nt=n.get(b[Rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,H,$,0,0,H,$,Q,s.NEAREST),c===!0&&(Gt.length=0,zt.length=0,Gt.push(s.COLOR_ATTACHMENT0+Rt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Gt.push(q),zt.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,zt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let Rt=0;Rt<b.length;Rt++){e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const nt=n.get(b[Rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ge(C){return Math.min(i.maxSamples,C.samples)}function Tt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function qt(C){const b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Ie(C,b){const H=C.colorSpace,$=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Wi&&H!==Hn&&(ne.getTransfer(H)===ae?($!==pn||Q!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=ze,this.setupRenderTarget=L,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Tt}function _m(s,t){function e(n,i=Hn){let r;const o=ne.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===ua)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ml)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===gl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===fl)return s.BYTE;if(n===pl)return s.SHORT;if(n===fs)return s.UNSIGNED_SHORT;if(n===da)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===Mn)return s.FLOAT;if(n===Ss)return s.HALF_FLOAT;if(n===_l)return s.ALPHA;if(n===vl)return s.RGB;if(n===pn)return s.RGBA;if(n===ms)return s.DEPTH_COMPONENT;if(n===gs)return s.DEPTH_STENCIL;if(n===pa)return s.RED;if(n===ma)return s.RED_INTEGER;if(n===xl)return s.RG;if(n===ga)return s.RG_INTEGER;if(n===_a)return s.RGBA_INTEGER;if(n===or||n===ar||n===cr||n===lr)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Do||n===Io||n===Lo||n===Uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Fo||n===ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Fo)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ko)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oo||n===zo||n===Bo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===jo||n===Ko||n===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ho)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$o)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Qo||n===ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ea||n===na||n===ia||n===sa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ea)return r.COMPRESSED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const vm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xm=`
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

}`;class Mm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ul(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new wn({vertexShader:vm,fragmentShader:xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new at(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ym extends Ki{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,p=null,u=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Mm,f={},v=e.getContextAttributes();let x=null,M=null;const w=[],E=[],A=new jt;let P=null;const S=new cn;S.viewport=new we;const y=new cn;y.viewport=new we;const R=[S,y],D=new Hd;let k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=w[Y];return Z===void 0&&(Z=new Kr,w[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=w[Y];return Z===void 0&&(Z=new Kr,w[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=w[Y];return Z===void 0&&(Z=new Kr,w[Y]=Z),Z.getHandSpace()};function U(Y){const Z=E.indexOf(Y.inputSource);if(Z===-1)return;const lt=w[Z];lt!==void 0&&(lt.update(Y.inputSource,Y.frame,l||o),lt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",X);for(let Y=0;Y<w.length;Y++){const Z=E[Y];Z!==null&&(E[Y]=null,w[Y].disconnect(Z))}k=null,W=null,m.reset();for(const Y in f)delete f[Y];t.setRenderTarget(x),u=null,p=null,d=null,i=null,M=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",z),i.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,rt=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=v.stencil?gs:ms,rt=v.stencil?ps:hi);const Zt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Zt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new di(p.textureWidth,p.textureHeight,{format:pn,type:Sn,depthTexture:new Ll(p.textureWidth,p.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,lt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new di(u.framebufferWidth,u.framebufferHeight,{format:pn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),It.setContext(i),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Y){for(let Z=0;Z<Y.removed.length;Z++){const lt=Y.removed[Z],rt=E.indexOf(lt);rt>=0&&(E[rt]=null,w[rt].disconnect(lt))}for(let Z=0;Z<Y.added.length;Z++){const lt=Y.added[Z];let rt=E.indexOf(lt);if(rt===-1){for(let Zt=0;Zt<w.length;Zt++)if(Zt>=E.length){E.push(lt),rt=Zt;break}else if(E[Zt]===null){E[Zt]=lt,rt=Zt;break}if(rt===-1)break}const _t=w[rt];_t&&_t.connect(lt)}}const B=new I,J=new I;function ct(Y,Z,lt){B.setFromMatrixPosition(Z.matrixWorld),J.setFromMatrixPosition(lt.matrixWorld);const rt=B.distanceTo(J),_t=Z.projectionMatrix.elements,Zt=lt.projectionMatrix.elements,ze=_t[14]/(_t[10]-1),L=_t[14]/(_t[10]+1),me=(_t[9]+1)/_t[5],Gt=(_t[9]-1)/_t[5],zt=(_t[8]-1)/_t[0],Et=(Zt[8]+1)/Zt[0],ge=ze*zt,Tt=ze*Et,qt=rt/(-zt+Et),Ie=qt*-zt;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ie),Y.translateZ(qt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),_t[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Ee=ze+qt,C=L+qt,b=ge-Ie,H=Tt+(rt-Ie),$=me*L/C*Ee,Q=Gt*L/C*Ee;Y.projectionMatrix.makePerspective(b,H,$,Q,Ee,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function vt(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Z=Y.near,lt=Y.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),D.near=y.near=S.near=Z,D.far=y.far=S.far=lt,(k!==D.near||W!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,W=D.far),D.layers.mask=Y.layers.mask|6,S.layers.mask=D.layers.mask&3,y.layers.mask=D.layers.mask&5;const rt=Y.parent,_t=D.cameras;vt(D,rt);for(let Zt=0;Zt<_t.length;Zt++)vt(_t[Zt],rt);_t.length===2?ct(D,S,y):D.projectionMatrix.copy(S.projectionMatrix),Lt(Y,D,rt)};function Lt(Y,Z,lt){lt===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(lt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=_s*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(Y){c=Y,p!==null&&(p.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Y){return f[Y]};let Vt=null;function Nt(Y,Z){if(h=Z.getViewerPose(l||o),g=Z,h!==null){const lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let rt=!1;lt.length!==D.cameras.length&&(D.cameras.length=0,rt=!0);for(let L=0;L<lt.length;L++){const me=lt[L];let Gt=null;if(u!==null)Gt=u.getViewport(me);else{const Et=d.getViewSubImage(p,me);Gt=Et.viewport,L===0&&(t.setRenderTargetTextures(M,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(M))}let zt=R[L];zt===void 0&&(zt=new cn,zt.layers.enable(L),zt.viewport=new we,R[L]=zt),zt.matrix.fromArray(me.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(me.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),L===0&&(D.matrix.copy(zt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),rt===!0&&D.cameras.push(zt)}const _t=i.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const L=d.getDepthInformation(lt[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let L=0;L<lt.length;L++){const me=lt[L].camera;if(me){let Gt=f[me];Gt||(Gt=new Ul,f[me]=Gt);const zt=d.getCameraImage(me);Gt.sourceTexture=zt}}}}for(let lt=0;lt<w.length;lt++){const rt=E[lt],_t=w[lt];rt!==null&&_t!==void 0&&_t.update(rt,Z,l||o)}Vt&&Vt(Y,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const It=new Fl;It.setAnimationLoop(Nt),this.setAnimationLoop=function(Y){Vt=Y},this.dispose=function(){}}}const ti=new bn,Sm=new he;function bm(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Rl(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,v,x,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&u(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,v,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ke&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ke&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=t.get(f),x=v.envMap,M=v.envMapRotation;x&&(m.envMap.value=x,ti.copy(M),ti.x*=-1,ti.y*=-1,ti.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),m.envMapRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(ti)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ke&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wm(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const M=x.program;n.uniformBlockBinding(v,M)}function l(v,x){let M=i[v.id];M===void 0&&(g(v),M=h(v),i[v.id]=M,v.addEventListener("dispose",m));const w=x.program;n.updateUBOMapping(v,w);const E=t.render.frame;r[v.id]!==E&&(p(v),r[v.id]=E)}function h(v){const x=d();v.__bindingPointIndex=x;const M=s.createBuffer(),w=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,w,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,M),M}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const x=i[v.id],M=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let E=0,A=M.length;E<A;E++){const P=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,y=P.length;S<y;S++){const R=P[S];if(u(R,E,S,w)===!0){const D=R.__offset,k=Array.isArray(R.value)?R.value:[R.value];let W=0;for(let U=0;U<k.length;U++){const z=k[U],X=_(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,D+W,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,W),W+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,x,M,w){const E=v.value,A=x+"_"+M;if(w[A]===void 0)return typeof E=="number"||typeof E=="boolean"?w[A]=E:w[A]=E.clone(),!0;{const P=w[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return w[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(v){const x=v.uniforms;let M=0;const w=16;for(let A=0,P=x.length;A<P;A++){const S=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,R=S.length;y<R;y++){const D=S[y],k=Array.isArray(D.value)?D.value:[D.value];for(let W=0,U=k.length;W<U;W++){const z=k[W],X=_(z),B=M%w,J=B%X.boundary,ct=B+J;M+=J,ct!==0&&w-ct<X.storage&&(M+=w-ct),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=X.storage}}}const E=M%w;return E>0&&(M+=w-E),v.__size=M,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function f(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:f}}class Em{constructor(t={}){const{canvas:e=td(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let w=!1;this._outputColorSpace=Oe;let E=0,A=0,P=null,S=-1,y=null;const R=new we,D=new we;let k=null;const W=new st(0);let U=0,z=e.width,X=e.height,B=1,J=null,ct=null;const vt=new we(0,0,z,X),Lt=new we(0,0,z,X);let Vt=!1;const Nt=new Sa;let It=!1,Y=!1;const Z=new he,lt=new I,rt=new we,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function ze(){return P===null?B:1}let L=n;function me(T,F){return e.getContext(T,F)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ha}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),L===null){const F="webgl2";if(L=me(F,T),L===null)throw me(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Gt,zt,Et,ge,Tt,qt,Ie,Ee,C,b,H,$,Q,q,Pt,ht,At,Rt,nt,mt,Ot,Ct,ft,Wt;function N(){Gt=new Np(L),Gt.init(),Ct=new _m(L,Gt),zt=new Rp(L,Gt,t,Ct),Et=new mm(L,Gt),zt.reversedDepthBuffer&&p&&Et.buffers.depth.setReversed(!0),ge=new Op(L),Tt=new nm,qt=new gm(L,Gt,Et,Tt,zt,Ct,ge),Ie=new Pp(M),Ee=new Up(M),C=new Vd(L),ft=new Tp(L,C),b=new Fp(L,C,ge,ft),H=new Bp(L,b,C,ge),nt=new zp(L,zt,qt),ht=new Cp(Tt),$=new em(M,Ie,Ee,Gt,zt,ft,ht),Q=new bm(M,Tt),q=new sm,Pt=new hm(Gt),Rt=new Ep(M,Ie,Ee,Et,H,u,c),At=new fm(M,H,zt),Wt=new wm(L,ge,zt,Et),mt=new Ap(L,Gt,ge),Ot=new kp(L,Gt,ge),ge.programs=$.programs,M.capabilities=zt,M.extensions=Gt,M.properties=Tt,M.renderLists=q,M.shadowMap=At,M.state=Et,M.info=ge}N();const it=new ym(M,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=Gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(z,X,!1))},this.getSize=function(T){return T.set(z,X)},this.setSize=function(T,F,G=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,X=F,e.width=Math.floor(T*B),e.height=Math.floor(F*B),G===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(z*B,X*B).floor()},this.setDrawingBufferSize=function(T,F,G){z=T,X=F,B=G,e.width=Math.floor(T*G),e.height=Math.floor(F*G),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(vt)},this.setViewport=function(T,F,G,V){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,F,G,V),Et.viewport(R.copy(vt).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(Lt)},this.setScissor=function(T,F,G,V){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,F,G,V),Et.scissor(D.copy(Lt).multiplyScalar(B).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(T){Et.setScissorTest(Vt=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){ct=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,G=!0){let V=0;if(T){let O=!1;if(P!==null){const et=P.texture.format;O=et===_a||et===ga||et===ma}if(O){const et=P.texture.type,pt=et===Sn||et===hi||et===fs||et===ps||et===ua||et===fa,St=Rt.getClearColor(),xt=Rt.getClearAlpha(),kt=St.r,Bt=St.g,Ut=St.b;pt?(g[0]=kt,g[1]=Bt,g[2]=Ut,g[3]=xt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=kt,_[1]=Bt,_[2]=Ut,_[3]=xt,L.clearBufferiv(L.COLOR,0,_))}else V|=L.COLOR_BUFFER_BIT}F&&(V|=L.DEPTH_BUFFER_BIT),G&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),Rt.dispose(),q.dispose(),Pt.dispose(),Tt.dispose(),Ie.dispose(),Ee.dispose(),H.dispose(),ft.dispose(),Wt.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",gn),it.removeEventListener("sessionend",Ua),Yn.stop()};function dt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=ge.autoReset,F=At.enabled,G=At.autoUpdate,V=At.needsUpdate,O=At.type;N(),ge.autoReset=T,At.enabled=F,At.autoUpdate=G,At.needsUpdate=V,At.type=O}function tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function K(T){const F=T.target;F.removeEventListener("dispose",K),bt(F)}function bt(T){Ht(T),Tt.remove(T)}function Ht(T){const F=Tt.get(T).programs;F!==void 0&&(F.forEach(function(G){$.releaseProgram(G)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,G,V,O,et){F===null&&(F=_t);const pt=O.isMesh&&O.matrixWorld.determinant()<0,St=ql(T,F,G,V,O);Et.setMaterial(V,pt);let xt=G.index,kt=1;if(V.wireframe===!0){if(xt=b.getWireframeAttribute(G),xt===void 0)return;kt=2}const Bt=G.drawRange,Ut=G.attributes.position;let Jt=Bt.start*kt,oe=(Bt.start+Bt.count)*kt;et!==null&&(Jt=Math.max(Jt,et.start*kt),oe=Math.min(oe,(et.start+et.count)*kt)),xt!==null?(Jt=Math.max(Jt,0),oe=Math.min(oe,xt.count)):Ut!=null&&(Jt=Math.max(Jt,0),oe=Math.min(oe,Ut.count));const be=oe-Jt;if(be<0||be===1/0)return;ft.setup(O,V,St,G,xt);let fe,ce=mt;if(xt!==null&&(fe=C.get(xt),ce=Ot,ce.setIndex(fe)),O.isMesh)V.wireframe===!0?(Et.setLineWidth(V.wireframeLinewidth*ze()),ce.setMode(L.LINES)):ce.setMode(L.TRIANGLES);else if(O.isLine){let Ft=V.linewidth;Ft===void 0&&(Ft=1),Et.setLineWidth(Ft*ze()),O.isLineSegments?ce.setMode(L.LINES):O.isLineLoop?ce.setMode(L.LINE_LOOP):ce.setMode(L.LINE_STRIP)}else O.isPoints?ce.setMode(L.POINTS):O.isSprite&&ce.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))ce.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ft=O._multiDrawStarts,xe=O._multiDrawCounts,ee=O._multiDrawCount,Je=xt?C.get(xt).bytesPerElement:1,_i=Tt.get(V).currentProgram.getUniforms();for(let Qe=0;Qe<ee;Qe++)_i.setValue(L,"_gl_DrawID",Qe),ce.render(Ft[Qe]/Je,xe[Qe])}else if(O.isInstancedMesh)ce.renderInstances(Jt,be,O.count);else if(G.isInstancedBufferGeometry){const Ft=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,xe=Math.min(G.instanceCount,Ft);ce.renderInstances(Jt,be,xe)}else ce.render(Jt,be)};function de(T,F,G){T.transparent===!0&&T.side===Re&&T.forceSinglePass===!1?(T.side=Ke,T.needsUpdate=!0,Es(T,F,G),T.side=qn,T.needsUpdate=!0,Es(T,F,G),T.side=Re):Es(T,F,G)}this.compile=function(T,F,G=null){G===null&&(G=T),f=Pt.get(G),f.init(F),x.push(f),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),T!==G&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const V=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const et=O.material;if(et)if(Array.isArray(et))for(let pt=0;pt<et.length;pt++){const St=et[pt];de(St,G,O),V.add(St)}else de(et,G,O),V.add(et)}),f=x.pop(),V},this.compileAsync=function(T,F,G=null){const V=this.compile(T,F,G);return new Promise(O=>{function et(){if(V.forEach(function(pt){Tt.get(pt).currentProgram.isReady()&&V.delete(pt)}),V.size===0){O(T);return}setTimeout(et,10)}Gt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let se=null;function En(T){se&&se(T)}function gn(){Yn.stop()}function Ua(){Yn.start()}const Yn=new Fl;Yn.setAnimationLoop(En),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(T){se=T,it.setAnimationLoop(T),T===null?Yn.stop():Yn.start()},it.addEventListener("sessionstart",gn),it.addEventListener("sessionend",Ua),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,F,P),f=Pt.get(T,x.length),f.init(F),x.push(f),Z.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Nt.setFromProjectionMatrix(Z,yn,F.reversedDepth),Y=this.localClippingEnabled,It=ht.init(this.clippingPlanes,Y),m=q.get(T,v.length),m.init(),v.push(m),it.enabled===!0&&it.isPresenting===!0){const et=M.xr.getDepthSensingMesh();et!==null&&Ar(et,F,-1/0,M.sortObjects)}Ar(T,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(J,ct),Zt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Zt&&Rt.addToRenderList(m,T),this.info.render.frame++,It===!0&&ht.beginShadows();const G=f.state.shadowsArray;At.render(G,T,F),It===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,O=m.transmissive;if(f.setupLights(),F.isArrayCamera){const et=F.cameras;if(O.length>0)for(let pt=0,St=et.length;pt<St;pt++){const xt=et[pt];Fa(V,O,T,xt)}Zt&&Rt.render(T);for(let pt=0,St=et.length;pt<St;pt++){const xt=et[pt];Na(m,T,xt,xt.viewport)}}else O.length>0&&Fa(V,O,T,F),Zt&&Rt.render(T),Na(m,T,F);P!==null&&A===0&&(qt.updateMultisampleRenderTarget(P),qt.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(M,T,F),ft.resetDefaultState(),S=-1,y=null,x.pop(),x.length>0?(f=x[x.length-1],It===!0&&ht.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ar(T,F,G,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Nt.intersectsSprite(T)){V&&rt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Z);const pt=H.update(T),St=T.material;St.visible&&m.push(T,pt,St,G,rt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Nt.intersectsObject(T))){const pt=H.update(T),St=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),rt.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),rt.copy(pt.boundingSphere.center)),rt.applyMatrix4(T.matrixWorld).applyMatrix4(Z)),Array.isArray(St)){const xt=pt.groups;for(let kt=0,Bt=xt.length;kt<Bt;kt++){const Ut=xt[kt],Jt=St[Ut.materialIndex];Jt&&Jt.visible&&m.push(T,pt,Jt,G,rt.z,Ut)}}else St.visible&&m.push(T,pt,St,G,rt.z,null)}}const et=T.children;for(let pt=0,St=et.length;pt<St;pt++)Ar(et[pt],F,G,V)}function Na(T,F,G,V){const O=T.opaque,et=T.transmissive,pt=T.transparent;f.setupLightsView(G),It===!0&&ht.setGlobalState(M.clippingPlanes,G),V&&Et.viewport(R.copy(V)),O.length>0&&ws(O,F,G),et.length>0&&ws(et,F,G),pt.length>0&&ws(pt,F,G),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Fa(T,F,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new di(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Ss:Sn,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const et=f.state.transmissionRenderTarget[V.id],pt=V.viewport||R;et.setSize(pt.z*M.transmissionResolutionScale,pt.w*M.transmissionResolutionScale);const St=M.getRenderTarget(),xt=M.getActiveCubeFace(),kt=M.getActiveMipmapLevel();M.setRenderTarget(et),M.getClearColor(W),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),Zt&&Rt.render(G);const Bt=M.toneMapping;M.toneMapping=Xn;const Ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),It===!0&&ht.setGlobalState(M.clippingPlanes,V),ws(T,G,V),qt.updateMultisampleRenderTarget(et),qt.updateRenderTargetMipmap(et),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let oe=0,be=F.length;oe<be;oe++){const fe=F[oe],ce=fe.object,Ft=fe.geometry,xe=fe.material,ee=fe.group;if(xe.side===Re&&ce.layers.test(V.layers)){const Je=xe.side;xe.side=Ke,xe.needsUpdate=!0,ka(ce,G,V,Ft,xe,ee),xe.side=Je,xe.needsUpdate=!0,Jt=!0}}Jt===!0&&(qt.updateMultisampleRenderTarget(et),qt.updateRenderTargetMipmap(et))}M.setRenderTarget(St,xt,kt),M.setClearColor(W,U),Ut!==void 0&&(V.viewport=Ut),M.toneMapping=Bt}function ws(T,F,G){const V=F.isScene===!0?F.overrideMaterial:null;for(let O=0,et=T.length;O<et;O++){const pt=T[O],St=pt.object,xt=pt.geometry,kt=pt.group;let Bt=pt.material;Bt.allowOverride===!0&&V!==null&&(Bt=V),St.layers.test(G.layers)&&ka(St,F,G,xt,Bt,kt)}}function ka(T,F,G,V,O,et){T.onBeforeRender(M,F,G,V,O,et),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(M,F,G,V,T,et),O.transparent===!0&&O.side===Re&&O.forceSinglePass===!1?(O.side=Ke,O.needsUpdate=!0,M.renderBufferDirect(G,F,V,O,T,et),O.side=qn,O.needsUpdate=!0,M.renderBufferDirect(G,F,V,O,T,et),O.side=Re):M.renderBufferDirect(G,F,V,O,T,et),T.onAfterRender(M,F,G,V,O,et)}function Es(T,F,G){F.isScene!==!0&&(F=_t);const V=Tt.get(T),O=f.state.lights,et=f.state.shadowsArray,pt=O.state.version,St=$.getParameters(T,O.state,et,F,G),xt=$.getProgramCacheKey(St);let kt=V.programs;V.environment=T.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(T.isMeshStandardMaterial?Ee:Ie).get(T.envMap||V.environment),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",K),kt=new Map,V.programs=kt);let Bt=kt.get(xt);if(Bt!==void 0){if(V.currentProgram===Bt&&V.lightsStateVersion===pt)return za(T,St),Bt}else St.uniforms=$.getUniforms(T),T.onBeforeCompile(St,M),Bt=$.acquireProgram(St,xt),kt.set(xt,Bt),V.uniforms=St.uniforms;const Ut=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=ht.uniform),za(T,St),V.needsLights=$l(T),V.lightsStateVersion=pt,V.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Bt,V.uniformsList=null,Bt}function Oa(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=dr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function za(T,F){const G=Tt.get(T);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function ql(T,F,G,V,O){F.isScene!==!0&&(F=_t),qt.resetTextureUnits();const et=F.fog,pt=V.isMeshStandardMaterial?F.environment:null,St=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Wi,xt=(V.isMeshStandardMaterial?Ee:Ie).get(V.envMap||pt),kt=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Bt=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ut=!!G.morphAttributes.position,Jt=!!G.morphAttributes.normal,oe=!!G.morphAttributes.color;let be=Xn;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(be=M.toneMapping);const fe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ce=fe!==void 0?fe.length:0,Ft=Tt.get(V),xe=f.state.lights;if(It===!0&&(Y===!0||T!==y)){const Xe=T===y&&V.id===S;ht.setState(V,T,Xe)}let ee=!1;V.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==xe.state.version||Ft.outputColorSpace!==St||O.isBatchedMesh&&Ft.batching===!1||!O.isBatchedMesh&&Ft.batching===!0||O.isBatchedMesh&&Ft.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ft.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ft.instancing===!1||!O.isInstancedMesh&&Ft.instancing===!0||O.isSkinnedMesh&&Ft.skinning===!1||!O.isSkinnedMesh&&Ft.skinning===!0||O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ft.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ft.instancingMorph===!1&&O.morphTexture!==null||Ft.envMap!==xt||V.fog===!0&&Ft.fog!==et||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ht.numPlanes||Ft.numIntersection!==ht.numIntersection)||Ft.vertexAlphas!==kt||Ft.vertexTangents!==Bt||Ft.morphTargets!==Ut||Ft.morphNormals!==Jt||Ft.morphColors!==oe||Ft.toneMapping!==be||Ft.morphTargetsCount!==ce)&&(ee=!0):(ee=!0,Ft.__version=V.version);let Je=Ft.currentProgram;ee===!0&&(Je=Es(V,F,O));let _i=!1,Qe=!1,ts=!1;const Me=Je.getUniforms(),sn=Ft.uniforms;if(Et.useProgram(Je.program)&&(_i=!0,Qe=!0,ts=!0),V.id!==S&&(S=V.id,Qe=!0),_i||y!==T){Et.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Me.setValue(L,"projectionMatrix",T.projectionMatrix),Me.setValue(L,"viewMatrix",T.matrixWorldInverse);const Ze=Me.map.cameraPosition;Ze!==void 0&&Ze.setValue(L,lt.setFromMatrixPosition(T.matrixWorld)),zt.logarithmicDepthBuffer&&Me.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Me.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Qe=!0,ts=!0)}if(O.isSkinnedMesh){Me.setOptional(L,O,"bindMatrix"),Me.setOptional(L,O,"bindMatrixInverse");const Xe=O.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Me.setValue(L,"boneTexture",Xe.boneTexture,qt))}O.isBatchedMesh&&(Me.setOptional(L,O,"batchingTexture"),Me.setValue(L,"batchingTexture",O._matricesTexture,qt),Me.setOptional(L,O,"batchingIdTexture"),Me.setValue(L,"batchingIdTexture",O._indirectTexture,qt),Me.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Me.setValue(L,"batchingColorTexture",O._colorsTexture,qt));const rn=G.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&nt.update(O,G,Je),(Qe||Ft.receiveShadow!==O.receiveShadow)&&(Ft.receiveShadow=O.receiveShadow,Me.setValue(L,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(sn.envMap.value=xt,sn.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(sn.envMapIntensity.value=F.environmentIntensity),Qe&&(Me.setValue(L,"toneMappingExposure",M.toneMappingExposure),Ft.needsLights&&Yl(sn,ts),et&&V.fog===!0&&Q.refreshFogUniforms(sn,et),Q.refreshMaterialUniforms(sn,V,B,X,f.state.transmissionRenderTarget[T.id]),dr.upload(L,Oa(Ft),sn,qt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(dr.upload(L,Oa(Ft),sn,qt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Me.setValue(L,"center",O.center),Me.setValue(L,"modelViewMatrix",O.modelViewMatrix),Me.setValue(L,"normalMatrix",O.normalMatrix),Me.setValue(L,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Xe=V.uniformsGroups;for(let Ze=0,Rr=Xe.length;Ze<Rr;Ze++){const $n=Xe[Ze];Wt.update($n,Je),Wt.bind($n,Je)}}return Je}function Yl(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function $l(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,F,G){const V=Tt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Tt.get(T.texture).__webglTexture=F,Tt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:G,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const G=Tt.get(T);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};const jl=L.createFramebuffer();this.setRenderTarget=function(T,F=0,G=0){P=T,E=F,A=G;let V=!0,O=null,et=!1,pt=!1;if(T){const xt=Tt.get(T);if(xt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(xt.__webglFramebuffer===void 0)qt.setupRenderTarget(T);else if(xt.__hasExternalTextures)qt.rebindTextures(T,Tt.get(T.texture).__webglTexture,Tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ut=T.depthTexture;if(xt.__boundDepthTexture!==Ut){if(Ut!==null&&Tt.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(T)}}const kt=T.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(pt=!0);const Bt=Tt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[F])?O=Bt[F][G]:O=Bt[F],et=!0):T.samples>0&&qt.useMultisampledRTT(T)===!1?O=Tt.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?O=Bt[G]:O=Bt,R.copy(T.viewport),D.copy(T.scissor),k=T.scissorTest}else R.copy(vt).multiplyScalar(B).floor(),D.copy(Lt).multiplyScalar(B).floor(),k=Vt;if(G!==0&&(O=jl),Et.bindFramebuffer(L.FRAMEBUFFER,O)&&V&&Et.drawBuffers(T,O),Et.viewport(R),Et.scissor(D),Et.setScissorTest(k),et){const xt=Tt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,G)}else if(pt){const xt=F;for(let kt=0;kt<T.textures.length;kt++){const Bt=Tt.get(T.textures[kt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+kt,Bt.__webglTexture,G,xt)}}else if(T!==null&&G!==0){const xt=Tt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(T,F,G,V,O,et,pt,St=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(xt=xt[pt]),xt){Et.bindFramebuffer(L.FRAMEBUFFER,xt);try{const kt=T.textures[St],Bt=kt.format,Ut=kt.type;if(!zt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&G>=0&&G<=T.height-O&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+St),L.readPixels(F,G,V,O,Ct.convert(Bt),Ct.convert(Ut),et))}finally{const kt=P!==null?Tt.get(P).__webglFramebuffer:null;Et.bindFramebuffer(L.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,F,G,V,O,et,pt,St=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(xt=xt[pt]),xt)if(F>=0&&F<=T.width-V&&G>=0&&G<=T.height-O){Et.bindFramebuffer(L.FRAMEBUFFER,xt);const kt=T.textures[St],Bt=kt.format,Ut=kt.type;if(!zt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Jt),L.bufferData(L.PIXEL_PACK_BUFFER,et.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+St),L.readPixels(F,G,V,O,Ct.convert(Bt),Ct.convert(Ut),0);const oe=P!==null?Tt.get(P).__webglFramebuffer:null;Et.bindFramebuffer(L.FRAMEBUFFER,oe);const be=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ed(L,be,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Jt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,et),L.deleteBuffer(Jt),L.deleteSync(be),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,G=0){const V=Math.pow(2,-G),O=Math.floor(T.image.width*V),et=Math.floor(T.image.height*V),pt=F!==null?F.x:0,St=F!==null?F.y:0;qt.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,pt,St,O,et),Et.unbindTexture()};const Kl=L.createFramebuffer(),Zl=L.createFramebuffer();this.copyTextureToTexture=function(T,F,G=null,V=null,O=0,et=null){et===null&&(O!==0?(vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=O,O=0):et=0);let pt,St,xt,kt,Bt,Ut,Jt,oe,be;const fe=T.isCompressedTexture?T.mipmaps[et]:T.image;if(G!==null)pt=G.max.x-G.min.x,St=G.max.y-G.min.y,xt=G.isBox3?G.max.z-G.min.z:1,kt=G.min.x,Bt=G.min.y,Ut=G.isBox3?G.min.z:0;else{const rn=Math.pow(2,-O);pt=Math.floor(fe.width*rn),St=Math.floor(fe.height*rn),T.isDataArrayTexture?xt=fe.depth:T.isData3DTexture?xt=Math.floor(fe.depth*rn):xt=1,kt=0,Bt=0,Ut=0}V!==null?(Jt=V.x,oe=V.y,be=V.z):(Jt=0,oe=0,be=0);const ce=Ct.convert(F.format),Ft=Ct.convert(F.type);let xe;F.isData3DTexture?(qt.setTexture3D(F,0),xe=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(qt.setTexture2DArray(F,0),xe=L.TEXTURE_2D_ARRAY):(qt.setTexture2D(F,0),xe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const ee=L.getParameter(L.UNPACK_ROW_LENGTH),Je=L.getParameter(L.UNPACK_IMAGE_HEIGHT),_i=L.getParameter(L.UNPACK_SKIP_PIXELS),Qe=L.getParameter(L.UNPACK_SKIP_ROWS),ts=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,fe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,kt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ut);const Me=T.isDataArrayTexture||T.isData3DTexture,sn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const rn=Tt.get(T),Xe=Tt.get(F),Ze=Tt.get(rn.__renderTarget),Rr=Tt.get(Xe.__renderTarget);Et.bindFramebuffer(L.READ_FRAMEBUFFER,Ze.__webglFramebuffer),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,Rr.__webglFramebuffer);for(let $n=0;$n<xt;$n++)Me&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(T).__webglTexture,O,Ut+$n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,et,be+$n)),L.blitFramebuffer(kt,Bt,pt,St,Jt,oe,pt,St,L.DEPTH_BUFFER_BIT,L.NEAREST);Et.bindFramebuffer(L.READ_FRAMEBUFFER,null),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||Tt.has(T)){const rn=Tt.get(T),Xe=Tt.get(F);Et.bindFramebuffer(L.READ_FRAMEBUFFER,Kl),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,Zl);for(let Ze=0;Ze<xt;Ze++)Me?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rn.__webglTexture,O,Ut+Ze):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rn.__webglTexture,O),sn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.__webglTexture,et,be+Ze):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xe.__webglTexture,et),O!==0?L.blitFramebuffer(kt,Bt,pt,St,Jt,oe,pt,St,L.COLOR_BUFFER_BIT,L.NEAREST):sn?L.copyTexSubImage3D(xe,et,Jt,oe,be+Ze,kt,Bt,pt,St):L.copyTexSubImage2D(xe,et,Jt,oe,kt,Bt,pt,St);Et.bindFramebuffer(L.READ_FRAMEBUFFER,null),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else sn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(xe,et,Jt,oe,be,pt,St,xt,ce,Ft,fe.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(xe,et,Jt,oe,be,pt,St,xt,ce,fe.data):L.texSubImage3D(xe,et,Jt,oe,be,pt,St,xt,ce,Ft,fe):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,et,Jt,oe,pt,St,ce,Ft,fe.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,et,Jt,oe,fe.width,fe.height,ce,fe.data):L.texSubImage2D(L.TEXTURE_2D,et,Jt,oe,pt,St,ce,Ft,fe);L.pixelStorei(L.UNPACK_ROW_LENGTH,ee),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Je),L.pixelStorei(L.UNPACK_SKIP_PIXELS,_i),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ts),et===0&&F.generateMipmaps&&L.generateMipmap(xe),Et.unbindTexture()},this.initRenderTarget=function(T){Tt.get(T).__webglFramebuffer===void 0&&qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qt.setTextureCube(T,0):T.isData3DTexture?qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qt.setTexture2DArray(T,0):qt.setTexture2D(T,0),Et.unbindTexture()},this.resetState=function(){E=0,A=0,P=null,Et.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}const ye=(s,t,e)=>Math.min(e,Math.max(t,s)),Ve=(s,t,e)=>s+(t-s)*e,_e=(s,t,e)=>{const n=ye((e-s)/(t-s),0,1);return n*n*(3-2*n)};function qi(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Qs(s,t){let e=Math.imul(s|0,374761393)^Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}const In=new Uint8Array(512);(()=>{const s=new Uint8Array(256);for(let e=0;e<256;e++)s[e]=e;const t=qi(2654435769);for(let e=255;e>0;e--){const n=Math.floor(t()*(e+1)),i=s[e];s[e]=s[n],s[n]=i}for(let e=0;e<512;e++)In[e]=s[e&255]})();const tr=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];function _r(s){return s*s*s*(s*(s*6-15)+10)}function Hl(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=e&255,a=n&255,c=_r(i),l=_r(r),h=tr[In[o+In[a]]&7],d=tr[In[o+1+In[a]]&7],p=tr[In[o+In[a+1]]&7],u=tr[In[o+1+In[a+1]]&7],g=h[0]*i+h[1]*r,_=d[0]*(i-1)+d[1]*r,m=p[0]*i+p[1]*(r-1),f=u[0]*(i-1)+u[1]*(r-1);return Ve(Ve(g,_,c),Ve(m,f,c),l)}function ke(s,t,e=4,n=2.03,i=.5){let r=1,o=1,a=0,c=0;for(let l=0;l<e;l++)a+=Hl(s*o,t*o)*r,c+=r,r*=i,o*=n;return a/c}function cs(s,t,e=4,n=2.1,i=.52){let r=.55,o=1,a=0,c=0,l=1;for(let h=0;h<e;h++){let d=1-Math.abs(Hl(s*o,t*o));d*=d,d*=l,l=ye(d*1.9,0,1),a+=d*r,c+=r,r*=i,o*=n}return a/c}function Tm(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=_r(i),a=_r(r),c=Qs(e,n),l=Qs(e+1,n),h=Qs(e,n+1),d=Qs(e+1,n+1);return Ve(Ve(c,l,o),Ve(h,d,o),a)*2-1}function Da(s,t,e=4,n=2,i=.5){let r=1,o=1,a=0,c=0;for(let l=0;l<e;l++)a+=Tm(s*o,t*o)*r,c+=r,r*=i,o*=n;return a/c}function Am(s,t,e,n,i,r){const o=(s-e)/i,a=(t-n)/r;return Math.exp(-(o*o+a*a))}const ci=2094,Rm=ci*1e3,ei=260,Yc=[[68.97,33.08],[68.878,33.018],[68.56,33.22],[68.15,33.283],[67.93,33.06],[67.78,32.86],[67.567,33.406],[67.4,32.85],[67.156,32.412],[66.8,32.4],[66.5,32.95],[66.076,33.038],[65.7,33.8],[65.2,34.2],[64.955,34.577],[64.7,34.7],[64.53,34.766],[64.2,34.45],[63.743,34.322],[63.3,34.38],[62.917,34.457],[62.3,34.65],[61.786,34.346],[61.3,34],[60.73,33.553],[60.3,33.05],[59.921,32.339],[59.75,31.7],[59.5,31.3],[59.929,30.362],[59.5,31.4],[59.1,31.85],[58.5,32.5],[57.879,34.049],[57.3,34.7],[56.858,35.911],[56.4,36.6],[56,37.15],[55.756,37.62]],Cm=[{name:"Мурманск",short:"Мурманск",km:0,lat:68.97,lon:33.08,type:"terminal",region:"Кольский Север",platformSide:1,city:!0,subtitle:"Полярный рассвет · отправление",description:"Начало маршрута. Портовый город за Кольским заливом, сопки и первый километр Северного хода."},{name:"Кола",short:"Кола",km:12,lat:68.878,lon:33.018,type:"stop",region:"Кольский Север",platformSide:1,city:!0},{name:"Оленегорск",short:"Оленегорск",km:115,lat:68.15,lon:33.283,type:"major",region:"Кольский Север",platformSide:1,city:!0,subtitle:"Горняцкий край"},{name:"Имандра",short:"Имандра",km:180,lat:67.78,lon:32.86,type:"stop",region:"Хибины",platformSide:-1,subtitle:"Берег Имандры"},{name:"Апатиты",short:"Апатиты",km:210,lat:67.567,lon:33.406,type:"major",region:"Хибины",platformSide:1,city:!0,subtitle:"У подножия Хибин"},{name:"Полярные Зори",short:"Полярные Зори",km:255,lat:67.366,lon:32.498,type:"stop",region:"Хибины",platformSide:1,city:!0},{name:"Кандалакша",short:"Кандалакша",km:273,lat:67.156,lon:32.412,type:"major",region:"Белое море",platformSide:1,city:!0,subtitle:"Белое море · Кандалакшский залив"},{name:"Лоухи",short:"Лоухи",km:443,lat:66.076,lon:33.038,type:"stop",region:"Карелия",platformSide:-1,city:!0},{name:"Кемь",short:"Кемь",km:573,lat:64.955,lon:34.577,type:"major",region:"Белое море",platformSide:1,city:!0,subtitle:"Поморский город на Кеми"},{name:"Беломорск",short:"Беломорск",km:610,lat:64.53,lon:34.766,type:"stop",region:"Белое море",platformSide:1,city:!0},{name:"Сегежа",short:"Сегежа",km:720,lat:63.743,lon:34.322,type:"major",region:"Карелия",platformSide:-1,city:!0,subtitle:"Лесной край"},{name:"Медвежьегорск",short:"Медвежьегорск",km:810,lat:62.917,lon:34.457,type:"stop",region:"Карелия",platformSide:1,city:!0},{name:"Петрозаводск",short:"Петрозаводск",km:1030,lat:61.786,lon:34.346,type:"major",region:"Онего",platformSide:-1,city:!0,subtitle:"Онежское озеро"},{name:"Лодейное Поле",short:"Лодейное Поле",km:1180,lat:60.73,lon:33.553,type:"stop",region:"Приладожье",platformSide:1,city:!0},{name:"Волховстрой",short:"Волховстрой",km:1300,lat:59.921,lon:32.339,type:"major",region:"Приладожье",platformSide:1,city:!0,subtitle:"Волхов и Ладога"},{name:"Санкт-Петербург",short:"Санкт-Петербург",km:1444,lat:59.929,lon:30.362,type:"major",region:"Нева",platformSide:1,city:!0,subtitle:"Северная столица"},{name:"Бологое",short:"Бологое",km:1750,lat:57.879,lon:34.049,type:"stop",region:"Валдай",platformSide:1,city:!0},{name:"Тверь",short:"Тверь",km:1900,lat:56.858,lon:35.911,type:"major",region:"Верхняя Волга",platformSide:1,city:!0,subtitle:"Волга и Тверца"},{name:"Москва",short:"Москва",km:2094,lat:55.756,lon:37.62,type:"terminal",region:"Москва",platformSide:1,city:!0,subtitle:"Ленинградский вокзал"}],Pm=[{name:"Мурмаши",km:24,d:120,size:12,kind:"town"},{name:"Кильдинстрой",km:48,d:-140,size:8,kind:"village"},{name:"Магнетиты",km:88,d:180,size:7,kind:"village"},{name:"Лапландия",km:142,d:-160,size:8,kind:"village"},{name:"Куна",km:165,d:150,size:5,kind:"halt"},{name:"Нивский",km:286,d:210,size:12,kind:"town"},{name:"Княжая",km:325,d:-130,size:7,kind:"village"},{name:"Полярный Круг",km:386,d:150,size:8,kind:"halt"},{name:"Ковда",km:430,d:-220,size:9,kind:"village"},{name:"Кереть",km:500,d:170,size:7,kind:"village"},{name:"Чупа",km:525,d:160,size:11,kind:"town"},{name:"Поньгома",km:615,d:-160,size:8,kind:"village"},{name:"Кузема",km:665,d:190,size:6,kind:"village"},{name:"Энгозеро",km:700,d:-230,size:7,kind:"village"},{name:"Надвоицы",km:760,d:220,size:16,kind:"town"},{name:"Пиндуши",km:870,d:200,size:11,kind:"town"},{name:"Повенец",km:905,d:-210,size:13,kind:"town"},{name:"Кондопога",km:995,d:180,size:18,kind:"town"},{name:"Свирьстрой",km:1130,d:-170,size:8,kind:"village"},{name:"Подпорожье",km:1170,d:190,size:15,kind:"town"},{name:"Кириши",km:1260,d:210,size:14,kind:"town"},{name:"Тосно",km:1370,d:-190,size:17,kind:"town"},{name:"Любань",km:1485,d:160,size:10,kind:"town"},{name:"Чудово",km:1540,d:140,size:14,kind:"town"},{name:"Малая Вишера",km:1610,d:-180,size:12,kind:"town"},{name:"Окуловка",km:1670,d:170,size:9,kind:"town"},{name:"Угловка",km:1725,d:-160,size:8,kind:"village"},{name:"Вышний Волочёк",km:1800,d:180,size:16,kind:"town"},{name:"Клин",km:1970,d:190,size:18,kind:"town"},{name:"Химки",km:2030,d:-170,size:22,kind:"city"}],Dm=[{km:8.5,name:"Кольский мост",river:"Кола",length:120,width:55,type:"plate",water:9},{km:287,name:"Нивский мост",river:"Нива",length:150,width:48,type:"plate",water:7},{km:420,name:"Ковдский мост",river:"Ковда",length:110,width:42,type:"truss",water:6},{km:570,name:"Кемский мост",river:"Кемь",length:190,width:75,type:"truss",water:8},{km:718,name:"Сегежский мост",river:"Сегежа",length:105,width:38,type:"plate",water:6},{km:1008,name:"Шуйский мост",river:"Шуя",length:90,width:35,type:"plate",water:5},{km:1280,name:"Свирский мост",river:"Свирь",length:240,width:110,type:"truss",water:10},{km:1338,name:"Волховский мост",river:"Волхов",length:220,width:100,type:"arch",water:9},{km:1582,name:"Мстинский мост",river:"Мста",length:150,width:60,type:"plate",water:7},{km:1850,name:"Тверца",river:"Тверца",length:120,width:50,type:"plate",water:6}],Im=[{name:"Имандра",km:190,d:-2400,rx:1600,rz:1150,depth:24},{name:"Умбозеро",km:250,d:3e3,rx:1800,rz:2200,depth:32},{name:"Ковдозеро",km:435,d:-2300,rx:1200,rz:1e3,depth:18},{name:"Кереть",km:505,d:1400,rx:850,rz:650,depth:14},{name:"Энгозеро",km:700,d:-2100,rx:900,rz:700,depth:14},{name:"Выгозеро",km:755,d:2600,rx:1500,rz:1050,depth:20},{name:"Сегозеро",km:850,d:-3e3,rx:1500,rz:1100,depth:24},{name:"Онежское озеро",km:1015,d:3200,rx:2600,rz:2100,depth:38},{name:"Ладожское озеро",km:1360,d:3500,rx:2600,rz:2600,depth:44},{name:"Сямозеро",km:1080,d:-2e3,rx:1e3,rz:700,depth:16},{name:"Валдайское",km:1690,d:-2200,rx:800,rz:600,depth:13},{name:"Селигер",km:1760,d:2900,rx:1e3,rz:800,depth:16}],Lm=[{km:18,name:"Северный переезд"},{km:63,name:"Кольский переезд"},{km:132,name:"Оленегорский переезд"},{km:226,name:"Апатитский переезд"},{km:318,name:"Нивский переезд"},{km:408,name:"Ковдский переезд"},{km:560,name:"Кемский переезд"},{km:702,name:"Сегежский переезд"},{km:874,name:"Пиндушский переезд"},{km:988,name:"Кондопожский переезд"},{km:1152,name:"Свирский переезд"},{km:1322,name:"Волховский переезд"},{km:1458,name:"Тосненский переезд"},{km:1568,name:"Чудовский переезд"},{km:1736,name:"Валдайский переезд"},{km:1838,name:"Вышневолоцкий переезд"},{km:1985,name:"Клинский переезд"}],ho=[{until:330,key:"tundra",name:"Кольский Север",ground:"#677052",fog:"#aebdc4",tree:.35,snow:.35},{until:600,key:"karelia",name:"Беломорская Карелия",ground:"#526b4b",fog:"#b6c3c5",tree:.78,snow:.08},{until:1180,key:"lakes",name:"Озёрная Карелия",ground:"#4d6549",fog:"#b9c8c8",tree:.86,snow:.02},{until:1480,key:"ladoga",name:"Приладожье",ground:"#5c6e50",fog:"#c3ccca",tree:.7,snow:0},{until:1780,key:"valdai",name:"Валдайская возвышенность",ground:"#6d7752",fog:"#c3ceca",tree:.6,snow:.02},{until:2095,key:"plains",name:"Верхняя Волга",ground:"#7a8055",fog:"#c9d0c7",tree:.48,snow:.03}];function Um(s){for(const t of ho)if(s<=t.until)return t;return ho[ho.length-1]}function Nm(s,t){const i=111320*Math.cos(Qh.degToRad(62.5));return new jt((t-33)*i,-(s-69)*111.32*1e3)}class Fm{constructor(){const t=Yc.map(([g,_])=>{const m=Nm(g,_);return new I(m.x,0,m.y)}),e=new no(t,!1,"centripetal",.5);e.arcLengthDivisions=2e3;const n=420,i=e.getSpacedPoints(n);for(let g=1;g<i.length-1;g++){const _=i[g],m=i[g-1],f=i[g+1],v=f.x-m.x,x=f.z-m.z,M=Math.hypot(v,x)||1,w=-x/M,E=v/M,A=Math.sin(g/i.length*Math.PI),P=(ke(g*.035,8.71,4)*1250+Math.sin(g*.061)*420)*A;i[g]=new I(_.x+w*P,0,_.z+E*P)}const r=new no(i,!1,"centripetal",.5);r.arcLengthDivisions=6e3,r.needsUpdate=!0;const o=r.getLength(),a=Rm+ei,c=a/o,l=r.getSpacedPoints(n).map(g=>new I(g.x*c,0,g.z*c)),h=new no(l,!1,"centripetal",.5);h.arcLengthDivisions=14e3,h.needsUpdate=!0;const p=Math.ceil(a/30),u=h.getSpacedPoints(p);this.length=a,this.step=this.length/(u.length-1),this.count=u.length,this.x=new Float64Array(u.length),this.z=new Float64Array(u.length),this.tx=new Float32Array(u.length),this.tz=new Float32Array(u.length),this.heading=new Float32Array(u.length),this.curve=new Float32Array(u.length);for(let g=0;g<u.length;g++)this.x[g]=u[g].x,this.z[g]=u[g].z;for(let g=0;g<u.length;g++){const _=Math.max(0,g-1),m=Math.min(u.length-1,g+1);let f=this.x[m]-this.x[_],v=this.z[m]-this.z[_];const x=Math.hypot(f,v)||1;f/=x,v/=x,this.tx[g]=f,this.tz[g]=v,this.heading[g]=Math.atan2(f,v)}for(let g=1;g<u.length-1;g++){const _=this.heading[g-1];let f=this.heading[g+1]-_;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;this.curve[g]=Math.abs(f)}this.stations=Cm.map(g=>({...g,s:g.km*1e3+ei})),this.majorStations=this.stations.filter(g=>g.type==="terminal"||g.type==="major"),this.bridges=Dm.map(g=>({...g,s:g.km*1e3+ei})),this.crossings=Lm.map(g=>({...g,s:g.km*1e3+ei})),this.lakes=Im.map(g=>{const _=g.km*1e3+ei,m=this.pointAt(_);return{...g,s:_,cx:m.x,cz:m.z}}),this.villages=Pm.map(g=>({...g,s:g.km*1e3+ei})),this.mapGeo=Yc}pointAt(t){const e=ye(t/this.step,0,this.count-1.000001),n=Math.floor(e),i=e-n,r=Math.min(this.count-1,n+1);return{x:Ve(this.x[n],this.x[r],i),z:Ve(this.z[n],this.z[r],i),heading:this.heading[n]+this.shortestAngle(this.heading[n],this.heading[r])*i,tx:this.tx[n],tz:this.tz[n],curve:this.curve[n]}}shortestAngle(t,e){let n=e-t;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}lateralAt(t,e){const n=this.pointAt(t),i=Math.cos(n.heading),r=-Math.sin(n.heading);return{x:n.x+i*e,z:n.z+r*e,heading:n.heading}}stationAt(t,e=350){let n=null,i=1/0;for(const r of this.stations){const o=Math.abs(r.s-t);o<e&&o<i&&(n=r,i=o)}return n}nextMajor(t){for(const e of this.majorStations)if(e.s>t+40)return e;return this.majorStations[this.majorStations.length-1]}previousMajor(t){let e=this.majorStations[0];for(const n of this.majorStations)n.s<=t+10&&(e=n);return e}bridgeAt(t,e=30){for(const n of this.bridges)if(Math.abs(t-n.s)<n.length/2+e)return n;return null}crossingAt(t,e=30){for(const n of this.crossings)if(Math.abs(t-n.s)<e)return n;return null}stationDistanceLabel(t){return`${t.km.toLocaleString("ru-RU")} км`}fraction(t){return ye(t/this.length,0,1)}kmAt(t){return ye((t-ei)/1e3,0,ci)}findNearestS(t,e){let n=0,i=1/0;for(let a=0;a<this.count;a+=12){const c=this.x[a]-t,l=this.z[a]-e,h=c*c+l*l;h<i&&(i=h,n=a)}const r=Math.max(0,n-16),o=Math.min(this.count-1,n+16);for(let a=r;a<=o;a++){const c=this.x[a]-t,l=this.z[a]-e,h=c*c+l*l;h<i&&(i=h,n=a)}return n*this.step}region(t){return Um(this.kmAt(t))}}const Dt=new Fm,pe=600,Fi=-4.6,Bi=74,km=1.52,uo=[-4e3,-3250,-2650,-2150,-1750,-1420,-1140,-900,-710,-560,-440,-345,-268,-205,-152,-110,-78,-54,-36,-23,-13,-6,0,6,13,23,36,54,78,110,152,205,268,345,440,560,710,900,1140,1420,1750,2150,2650,3250,4e3],Ue={tundra:new st("#77765a"),tundraMoss:new st("#5e6848"),tundraDry:new st("#8d8765"),taiga:new st("#4d6448"),taigaDark:new st("#334936"),lakes:new st("#526a4d"),ladoga:new st("#5f7053"),valdai:new st("#747a57"),plains:new st("#81825d"),fieldA:new st("#8b8757"),fieldB:new st("#6f794b"),fieldC:new st("#9a8d63"),rock:new st("#76766d"),rockDark:new st("#545750"),snow:new st("#eef1ed"),sand:new st("#a49b7f"),mud:new st("#5f5a4a")};function Om(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=e.createImageData(512,512),i=new Float32Array(512*512),r=(p,u,g,_)=>Da(p*_,u*_,g,2.02,.52);for(let p=0;p<512;p++)for(let u=0;u<512;u++){const g=(p*512+u)*4,_=u/512,m=p/512,f=r(_,m,5,13),v=r(_+.37,m+.71,3,41),x=r(_+.11,m+.29,2,127),M=.78+f*.13+v*.055+x*.035,w=ye(M+v*.02,.45,1),E=ye(M+f*.015,.45,1),A=ye(M-v*.02,.45,1);n.data[g]=Math.round(w*255),n.data[g+1]=Math.round(E*255),n.data[g+2]=Math.round(A*255),n.data[g+3]=255,i[p*512+u]=f*.65+v*.25+x*.1}e.putImageData(n,0,0);const o=new xs(t);o.colorSpace=Oe,o.wrapS=o.wrapT=li,o.anisotropy=4;const a=document.createElement("canvas");a.width=512,a.height=512;const c=a.getContext("2d"),l=c.createImageData(512,512),h=2.7;for(let p=0;p<512;p++)for(let u=0;u<512;u++){const g=(u-1+512)%512,_=(u+1)%512,m=(p-1+512)%512,f=(p+1)%512,v=(i[p*512+_]-i[p*512+g])*h,x=(i[f*512+u]-i[m*512+u])*h,M=-v,w=x,E=1,A=Math.hypot(M,w,E),P=(p*512+u)*4;l.data[P]=Math.round((M/A*.5+.5)*255),l.data[P+1]=Math.round((w/A*.5+.5)*255),l.data[P+2]=Math.round((E/A*.5+.5)*255),l.data[P+3]=255}c.putImageData(l,0,0);const d=new xs(a);return d.wrapS=d.wrapT=li,d.anisotropy=4,{color:o,normal:d}}class zm{constructor(t){this.route=t,this.step=t.step,this.count=t.count,this.trackY=new Float32Array(this.count),this.roadY=new Float32Array(this.count),this.lakes=t.lakes.map(e=>({...e})),this.bridges=t.bridges.map(e=>({...e})),this.crossings=t.crossings.map(e=>({...e})),this.detail=Om(),this.material=new gt({vertexColors:!0,map:this.detail.color,normalMap:this.detail.normal,normalScale:new jt(.42,.42),roughness:.98,metalness:0,dithering:!0}),this.prefault=0,this._buildProfiles(),this._waterLevels()}_rawBase(t,e){const n=this.route.lateralAt(t,e),i=t/1e3,r=n.x,o=n.z;let a=32+ke(r*11e-5,o*11e-5,4)*25+ke(r*43e-5,o*43e-5,3)*7;const c=Math.abs(e);if(i<330){a+=22+ke(r*32e-5,o*32e-5,4)*42+cs(r*55e-5,o*55e-5,3)*34,a+=_e(250,2100,c)*(40+ke(r*26e-5,o*26e-5,3)*55);const l=Math.exp(-Math.pow((i-228)/105,2)),h=_e(800,3700,e),d=_e(-900,-3500,e);a+=l*h*(330+560*cs(r*7e-4+4,o*7e-4-2,4)),a+=l*d*(170+250*cs(r*8e-4-1,o*8e-4+5,3)),a+=Am(i,e,45,1600,75,1100)*120}else i<600?(a+=10+ke(r*26e-5,o*26e-5,4)*32+cs(r*8e-4,o*8e-4,3)*12,a+=_e(500,2300,c)*ke(r*2e-4+2,o*2e-4,3)*38):i<1180?(a+=8+ke(r*22e-5,o*22e-5,4)*27+cs(r*75e-5,o*75e-5,3)*15,a+=_e(800,2800,c)*22):i<1480?a+=3+ke(r*25e-5,o*25e-5,4)*20:i<1780?a+=25+ke(r*24e-5,o*24e-5,4)*35+_e(1e3,3e3,c)*18:a+=30+ke(r*2e-4,o*2e-4,4)*27;return a}_buildProfiles(){const t=new Float32Array(this.count),e=new Float32Array(this.count);for(let r=0;r<this.count;r++){const o=r*this.step;t[r]=this._rawBase(o,0),e[r]=this._rawBase(o,Bi)}let n=t;for(let r=0;r<4;r++){const o=new Float32Array(this.count),a=r===0?18:8;for(let c=0;c<this.count;c++){let l=0,h=0;for(let d=-a;d<=a;d++){const p=ye(c+d,0,this.count-1);l+=n[p],h++}o[c]=l/h}n=o}const i=.0115;for(let r=1;r<this.count;r++){const o=this.step*i;n[r]=ye(n[r],n[r-1]-o,n[r-1]+o)}for(let r=this.count-2;r>=0;r--){const o=this.step*i;n[r]=ye(n[r],n[r+1]-o,n[r+1]+o)}for(let r=0;r<this.count;r++)this.trackY[r]=n[r]+1.4,this.roadY[r]=e[r];for(let r=0;r<3;r++){const o=new Float32Array(this.count);for(let a=0;a<this.count;a++){let c=0,l=0;for(let h=-8;h<=8;h++){const d=ye(a+h,0,this.count-1);c+=this.roadY[d],l++}o[a]=c/l}this.roadY.set(o)}}_waterLevels(){for(const t of this.lakes)t.waterY=this._rawBase(t.s,t.d)-2.2,t.cx=this.route.lateralAt(t.s,t.d).x,t.cz=this.route.lateralAt(t.s,t.d).z;for(const t of this.bridges)t.waterY=this._rawBase(t.s,0)-9.5}_lakeMask(t,e,n){const i=this.route.lateralAt(t,e),r=1+.12*ke(i.x*9e-4+8,i.z*9e-4-3,3),o=(i.x-n.cx)/(n.rx*r),a=(i.z-n.cz)/(n.rz*r);return Math.sqrt(o*o+a*a)}_applyWater(t,e,n){let i=n;for(const r of this.lakes){if(Math.abs(t-r.s)>r.rx+2400||Math.abs(e-r.d)>r.rz+2400)continue;const o=this._lakeMask(t,e,r);if(o<1.3){const a=_e(1.28,.56,o),c=r.waterY-r.depth*_e(.85,.12,o);i=Ve(i,Math.min(i,c),a*.97)}}for(const r of this.bridges){const o=Math.abs(t-r.s);if(o<r.width*.8){const a=_e(r.width*.78,r.width*.18,o),c=r.waterY-3.2;i=Ve(i,Math.min(i,c),a)}}return i}trackHeightAt(t){const e=ye(t/this.step,0,this.count-1.000001),n=Math.floor(e),i=e-n,r=Math.min(this.count-1,n+1);return Ve(this.trackY[n],this.trackY[r],i)}roadHeightAt(t){const e=ye(t/this.step,0,this.count-1.000001),n=Math.floor(e),i=e-n,r=Math.min(this.count-1,n+1);return Ve(this.roadY[n],this.roadY[r],i)}heightAt(t,e){let n=this._rawBase(t,e);n=this._applyWater(t,e,n);const i=Math.abs(e);if(!this.route.bridgeAt(t,8)){const a=this.trackHeightAt(t);if(i<5.2)n=a-.72;else if(i<28){const c=a-.72-(i-5.2)*.62,l=_e(13,31,i);n=Ve(c,n,l),n-=.6*Math.exp(-Math.pow((i-12.5)/3.2,2))*(1-l)}}const o=Math.abs(e-Bi);if(o<16){const a=this.roadHeightAt(t)-.1;n=Ve(n,a,_e(16,5,o)*.94)}return n}colorAt(t,e,n,i,r=new st){const o=t/1e3,a=this.route.region(t),c=this.route.lateralAt(t,e),l=c.x,h=c.z,d=Math.sqrt(Math.max(0,1-i*i))/Math.max(.08,i),p=ke(l*.0011+12,h*.0011-8,4),u=ke(l*.0042,h*.0042,3),g=ke(l*31e-5,h*31e-5,3);if(a.key==="tundra")r.copy(Ue.tundra).lerp(Ue.tundraMoss,.45+p*.3),r.lerp(Ue.tundraDry,_e(.1,.8,u)*.32);else if(a.key==="karelia"||a.key==="lakes")r.copy(a.key==="lakes"?Ue.lakes:Ue.taiga),r.lerp(Ue.taigaDark,.18+_e(-.1,.7,p)*.35);else if(a.key==="ladoga")r.copy(Ue.ladoga),r.lerp(Ue.taigaDark,.18+p*.2);else if(a.key==="valdai")r.copy(Ue.valdai),r.lerp(Ue.taiga,.2+p*.18);else{r.copy(Ue.plains),r.lerp(Ue.fieldB,_e(-.3,.7,p)*.26);const w=Math.sin(l*.0045+h*.0021)*Math.sin(h*.0052-l*.0018);w>.18?r.lerp(Ue.fieldA,.24):w<-.22&&r.lerp(Ue.fieldC,.2)}const _=ke(l*.0018+7,h*.0018-4,3);_>.02&&r.multiplyScalar(1-_e(.02,.6,_)*.12*a.tree);let m=!1;for(const w of this.lakes){if(Math.abs(t-w.s)>w.rx+1800||Math.abs(e-w.d)>w.rz+1800)continue;if(this._lakeMask(t,e,w)<1.14&&n<w.waterY+5.5){m=!0;break}}m&&r.lerp(Ue.sand,.52*_e(1.16,.98,.99));const f=_e(.46,1.15,d)*(.6+.4*_e(.25,.8,u));if(f>.02){const w=new st().copy(Ue.rock).lerp(Ue.rockDark,_e(-.3,.8,u)*.6);r.lerp(w,f)}const v=330+90*g+(o<330?40:160);let x=_e(v,v+210,n)*_e(1.35,.6,d);o<330&&(x+=_e(.18,.65,u)*.28*_e(.9,.2,d)),x>.02&&r.lerp(Ue.snow,ye(x,0,.92));const M=.9+u*.06+g*.04;return r.multiplyScalar(M),r}buildChunkGeometry(t){const e=t*pe,n=e+pe/2,i=this.route.pointAt(n),r=Math.cos(i.heading),o=Math.sin(i.heading),a=35,c=uo.length,l=new Float32Array(a*c*3),h=new Float32Array(a*c*2),d=[],p=new Float32Array(a*c);let u=0;for(let v=0;v<a;v++){const x=e-20+(pe+40)*(v/(a-1));this.route.pointAt(x);for(let M=0;M<c;M++){const w=uo[M],E=this.route.lateralAt(x,w),A=E.x-i.x,P=E.z-i.z,S=A*r-P*o,y=A*o+P*r,R=this.heightAt(x,w);p[u/3]=R,l[u]=S,l[u+1]=R,l[u+2]=y,h[u/3*2]=E.x/46,h[u/3*2+1]=E.z/46,u+=3}}for(let v=0;v<a-1;v++)for(let x=0;x<c-1;x++){const M=v*c+x,w=M+1,E=M+c,A=E+1;d.push(M,E,w,w,E,A)}const g=new ve;g.setAttribute("position",new Ce(l,3)),g.setAttribute("uv",new Ce(h,2)),g.setIndex(d),g.computeVertexNormals();const _=g.getAttribute("normal"),m=new Float32Array(a*c*3),f=new st;for(let v=0;v<a;v++){const x=e-20+(pe+40)*(v/(a-1));for(let M=0;M<c;M++){const w=v*c+M,E=uo[M];this.colorAt(x,E,p[w],_.getY(w),f),m[w*3]=f.r,m[w*3+1]=f.g,m[w*3+2]=f.b}}return g.setAttribute("color",new Ce(m,3)),g.computeBoundingSphere(),{geometry:g,centerS:n,center:i}}buildChunk(t){const{geometry:e,centerS:n,center:i}=this.buildChunkGeometry(t),r=new at(e,this.material);r.receiveShadow=!0,r.castShadow=!1,r.userData.chunk=t;const o=new $t;return o.add(r),o.userData.chunkIndex=t,o.userData.centerS=n,o.userData.anchor=i,o}groundHeightWorld(t,e){return this.heightAt(t,e)}nearestWater(t,e){for(const n of this.lakes){if(Math.abs(t-n.s)>n.rx+2200||Math.abs(e-n.d)>n.rz+2200)continue;const i=this._lakeMask(t,e,n);if(i<1.12)return{lake:n,dist:i}}return null}}function Bm(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ve;let l=0;for(let h=0;h<s.length;++h){const d=s[h];let p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const d=[];for(let p=0;p<s.length;++p){const u=s[p].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=s[p].attributes.position.count}c.setIndex(d)}for(const h in r){const d=$c(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){const u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][p]);const g=$c(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function $c(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ce(o,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<e;g++){const _=h.getComponent(p,g);a.setComponent(p+d,g,_)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Un(s,t=!1){const e=(s||[]).filter(Boolean);if(!e.length)return null;const n=e.some(o=>o.getAttribute("color")),i=[];for(const o of e){let a=o;if(a.index?a=a.toNonIndexed():a=a.clone(),a.getAttribute("normal")||a.computeVertexNormals(),!a.getAttribute("uv")){const c=a.getAttribute("position").count;a.setAttribute("uv",new te(new Float32Array(c*2),2))}if(n&&!a.getAttribute("color")){const c=a.getAttribute("position").count,l=new Float32Array(c*3).fill(1);a.setAttribute("color",new te(l,3))}else!n&&a.getAttribute("color")&&a.deleteAttribute("color");for(const c of Object.keys(a.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&c!=="color"&&a.deleteAttribute(c);i.push(a)}let r=null;try{r=Bm(i,t)}catch(o){console.warn("mergeSafe: не удалось объединить геометрию",o)}for(const o of i)e.includes(o)||o.dispose();return r||console.warn("mergeSafe: пакет геометрии пропущен"),r}function Qi(s,{srgb:t=!0,repeat:e=!0}={}){const n=new xs(s);return t&&(n.colorSpace=Oe),e&&(n.wrapS=li,n.wrapT=li),n.anisotropy=4,n}function Hm(s=256,t=!1){const e=document.createElement("canvas");e.width=e.height=s;const n=e.getContext("2d"),i=n.createImageData(s,s),r=qi(t?466706:387601);for(let o=0;o<s;o++)for(let a=0;a<s;a++){const c=(o*s+a)*4,l=Da(a/s*19,o/s*19,4,2.01,.52)*.5+.5,h=r();let d=(t?.29:.48)+l*.18+(h-.5)*.16;h>.93&&(d+=.12),d=ye(d,.1,.85),i.data[c]=Math.round(d*255),i.data[c+1]=Math.round(d*.96*255),i.data[c+2]=Math.round(d*.87*255),i.data[c+3]=255}return n.putImageData(i,0,0),Qi(e)}function Gm(s=256){const t=document.createElement("canvas");t.width=t.height=s;const e=t.getContext("2d"),n=e.createImageData(s,s),i=qi(10877463);for(let r=0;r<s;r++)for(let o=0;o<s;o++){const a=(r*s+o)*4,c=Da(o/s*28,r/s*28,3,2,.55)*.5+.5,l=i();let h=.25+c*.08+(l-.5)*.08;l>.96&&(h+=.11),h=ye(h,.1,.48),n.data[a]=Math.round(h*255),n.data[a+1]=Math.round(h*255),n.data[a+2]=Math.round(h*255),n.data[a+3]=255}return e.putImageData(n,0,0),Qi(t)}function vr(s,{width:t=1024,height:e=256,background:n="#10252b",color:i="#f4f2e8",accent:r="#d8202a",fontSize:o=120,subtext:a="",border:c=!0}={}){const l=document.createElement("canvas");l.width=t,l.height=e;const h=l.getContext("2d");h.fillStyle=n,h.fillRect(0,0,t,e),c&&(h.strokeStyle="rgba(255,255,255,.75)",h.lineWidth=Math.max(4,e*.025),h.strokeRect(e*.06,e*.06,t-e*.12,e-e*.12)),h.fillStyle=r,h.fillRect(0,0,t,e*.035),h.fillStyle=i,h.textAlign="center",h.textBaseline="middle",h.font=`700 ${o}px "Russo One", "Arial Narrow", sans-serif`;const d=a?e*.47:e*.53;return h.fillText(s.toUpperCase(),t/2,d),a&&(h.fillStyle="rgba(255,255,255,.72)",h.font=`600 ${Math.round(o*.28)}px "Manrope", sans-serif`,h.fillText(a.toUpperCase(),t/2,e*.76)),Qi(l,{repeat:!1})}function Vm(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");return t.clearRect(0,0,512,512),t.save(),t.translate(256,256),t.strokeStyle="#f1eee2",t.lineWidth=38,t.beginPath(),t.moveTo(-190,-190),t.lineTo(190,190),t.moveTo(190,-190),t.lineTo(-190,190),t.stroke(),t.restore(),Qi(s,{repeat:!1})}function fo(s="#b6ada0",t=.1,e=3){const n=document.createElement("canvas");n.width=256,n.height=512;const i=n.getContext("2d"),r=qi(e*1009+17);i.fillStyle=s,i.fillRect(0,0,256,512),i.strokeStyle="rgba(40,42,40,.18)",i.lineWidth=3;for(let l=40;l<512;l+=48)i.beginPath(),i.moveTo(0,l),i.lineTo(256,l),i.stroke();const o=5,a=10;for(let l=0;l<a;l++)for(let h=0;h<o;h++){const d=16+h*47,p=17+l*48,u=r()<t;i.fillStyle=u?"rgba(255,214,142,.9)":"rgba(34,48,50,.85)",i.fillRect(d,p,25,24),i.fillStyle="rgba(255,255,255,.2)",i.fillRect(d+2,p+2,7,20)}const c=Qi(n);return c.wrapS=c.wrapT=Gn,c}function Wm(s="#5c5750"){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle=s,e.fillRect(0,0,256,256),e.strokeStyle="rgba(0,0,0,.22)",e.lineWidth=2;for(let n=0;n<256;n+=16)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke();e.strokeStyle="rgba(255,255,255,.06)";for(let n=0;n<256;n+=22)e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();return Qi(t)}new I(0,1,0);function _n(s,t,e,n){const i=s.pointAt(t),r=s.lateralAt(e,n),o=r.x-i.x,a=r.z-i.z,c=Math.cos(i.heading),l=Math.sin(i.heading);return{x:o*c-a*l,z:o*l+a*c,heading:r.heading-i.heading}}function ie(s,t,e,n,i,r,o,a=0){const c=new Mt(t,e,n);return a&&c.rotateY(a),c.translate(i,r,o),s.push(c),c}function er(s,t,e,n,i,r,o,a=8,c=0,l=0){const h=new mn(t,e,n,a);return c&&h.rotateZ(c),l&&h.rotateX(l),h.translate(i,r,o),s.push(h),h}function Ge(s,t,e=!0,n=!0){if(!s.length)return null;const i=Un(s,!1);if(!i)return null;const r=new at(i,t);return r.castShadow=e,r.receiveShadow=n,r}function jc(s,t,e,n,i=null){const r=new I().subVectors(e,t),o=r.length();if(o<.001)return;const a=new Mt(n,n,o),c=new I().addVectors(t,e).multiplyScalar(.5),l=new fi().setFromUnitVectors(new I(0,0,1),r.normalize());a.applyQuaternion(l),a.translate(c.x,c.y,c.z),s.push(a)}class Xm{constructor(t,e){this.route=t,this.terrain=e,this.materials=this._materials(),this.staticGroups=[],this.waterMeshes=[],this._buildStatic()}_materials(){const t=Hm(256,!1);t.repeat.set(5,1);const e=Gm(256);e.repeat.set(9,1);const n=Wm("#5c5147");n.repeat.set(4,2);const i=fo("#a8a093",.1,2),r=fo("#8e918d",.08,5),o=fo("#b6aa99",.12,8);return{ballast:new gt({map:t,color:"#8c8577",roughness:1}),rail:new gt({color:"#8d8a7d",roughness:.34,metalness:.85}),sleeper:new gt({color:"#49443b",roughness:1}),steel:new gt({color:"#364a3e",roughness:.75,metalness:.22}),steelLight:new gt({color:"#5e6d63",roughness:.6,metalness:.3}),concrete:new gt({color:"#8b897f",roughness:.95}),concreteDark:new gt({color:"#64655f",roughness:.95}),asphalt:new gt({map:e,color:"#5b5d5a",roughness:.96}),white:new gt({color:"#e8e6dc",roughness:.8}),red:new gt({color:"#b72d2c",roughness:.7}),yellow:new gt({color:"#d7ad3e",roughness:.72}),dark:new gt({color:"#20282a",roughness:.9}),glass:new gt({color:"#1b3038",roughness:.18,metalness:.5,transparent:!0,opacity:.78}),warmGlass:new gt({color:"#5d4a31",emissive:"#e0a85e",emissiveIntensity:.4,roughness:.35}),lamp:new gt({color:"#fff2ce",emissive:"#ffd18a",emissiveIntensity:2.6,roughness:.3}),lampRed:new gt({color:"#ff5b4d",emissive:"#ff2518",emissiveIntensity:2.2,roughness:.3}),lampGreen:new gt({color:"#68ff96",emissive:"#21ff72",emissiveIntensity:2.1,roughness:.3}),wallA:new gt({color:"#d8d1c1",roughness:.94}),wallB:new gt({color:"#b7b3a8",roughness:.94}),wallWood:new gt({color:"#8b6e4f",roughness:.98}),roof:new gt({map:n,color:"#675a4d",roughness:.95}),canopy:new gt({color:"#a9a294",roughness:.82,metalness:.12}),facadeA:new gt({map:i,roughness:.9}),facadeB:new gt({map:r,roughness:.9}),facadeC:new gt({map:o,roughness:.9}),fence:new gt({color:"#6c675b",roughness:1}),people:[new gt({color:"#30465d",roughness:.9}),new gt({color:"#6d3f3c",roughness:.9}),new gt({color:"#3f5141",roughness:.9}),new gt({color:"#a39b8a",roughness:.9}),new gt({color:"#2f2f34",roughness:.9})],crossingSign:new ln({map:Vm(),transparent:!0,side:Re}),barrier:new gt({color:"#d9d5c8",roughness:.7}),barrierRed:new gt({color:"#c3292d",roughness:.7})}}_buildStatic(){this.stations=this.route.stations.map(t=>this.buildStation(t)),this.bridges=this.route.bridges.map(t=>this.buildBridge(t)),this.crossings=this.route.crossings.map(t=>this.buildCrossing(t)),this.staticGroups.push(...this.stations,...this.bridges,...this.crossings),this.buildWater()}buildTrackChunk(t){const e=t*pe+pe/2,n=e-pe/2-8,i=e+pe/2+8,r=new $t;r.userData.centerS=e;const o=[];for(const u of[0,Fi]){const g=[{d:u-3.15,y:this.terrain.trackHeightAt(e)-.75},{d:u-2.35,y:this.terrain.trackHeightAt(e)-.24},{d:u+2.35,y:this.terrain.trackHeightAt(e)-.24},{d:u+3.15,y:this.terrain.trackHeightAt(e)-.75}],_=Math.ceil((i-n)/7)+1,m=[],f=[],v=[];for(let M=0;M<_;M++){const w=n+(i-n)*(M/(_-1)),E=this.terrain.trackHeightAt(w);for(let A=0;A<g.length;A++){const P=_n(this.route,e,w,u+[-3.15,-2.35,2.35,3.15][A]);m.push(P.x,E+[-.75,-.24,-.24,-.75][A],P.z),f.push(w*.15,A/3)}}for(let M=0;M<_-1;M++)for(let w=0;w<3;w++){const E=M*4+w;v.push(E,E+4,E+1,E+1,E+4,E+5)}const x=new ve;x.setAttribute("position",new te(m,3)),x.setAttribute("uv",new te(f,2)),x.setIndex(v),x.computeVertexNormals(),o.push(x)}const a=Un(o,!1);if(a){const u=new at(a,this.materials.ballast);u.receiveShadow=!0,r.add(u)}for(const u of[0,Fi])for(const g of[-1,1]){const _=u+g*km/2,m=this._railStrip(e,n,i,_);r.add(m)}const c=new Mt(2.65,.15,.25),l=Math.floor((i-n)/.72)*2,h=new hr(c,this.materials.sleeper,l);h.receiveShadow=!0;const d=new Se;let p=0;for(const u of[0,Fi])for(let g=n+.4;g<i;g+=.72){const _=_n(this.route,e,g,u);d.position.set(_.x,this.terrain.trackHeightAt(g)-.21,_.z),d.rotation.set(0,_.heading,0),d.updateMatrix(),h.setMatrixAt(p++,d.matrix)}return h.count=p,r.add(h),r.add(this._catenary(e,n,i)),r.add(this._signals(e,n,i)),r}buildRoadChunk(t){const e=t*pe+pe/2,n=e-pe/2-8,i=e+pe/2+8,r=new $t,o=Math.ceil((i-n)/9)+1,a=[],c=[],l=[],h=[-3.7,-3.25,3.25,3.7];for(let f=0;f<o;f++){const v=n+(i-n)*(f/(o-1)),x=this.terrain.roadHeightAt(v)+.06;for(let M=0;M<h.length;M++){const w=_n(this.route,e,v,Bi+h[M]);a.push(w.x,x,w.z),c.push(M===1||M===2?0:1,v*.13)}}for(let f=0;f<o-1;f++)for(let v=0;v<3;v++){const x=f*4+v;l.push(x,x+4,x+1,x+1,x+4,x+5)}const d=new ve;d.setAttribute("position",new te(a,3)),d.setAttribute("uv",new te(c,2)),d.setIndex(l),d.computeVertexNormals();const p=new at(d,this.materials.asphalt);p.receiveShadow=!0,r.add(p);const u=[],g=[];for(let f=n;f<i;f+=9){const v=this.terrain.roadHeightAt(f)+.085,x=_n(this.route,e,f+1.5,Bi);ie(u,.13,.015,3.2,x.x,v,x.z,x.heading)}for(let f=n;f<i;f+=24)for(const v of[-1,1]){const x=_n(this.route,e,f,Bi+v*4.35);ie(g,.09,.75,.09,x.x,this.terrain.roadHeightAt(f)+.38,x.z,x.heading)}const _=Ge(u,this.materials.white,!1,!1);_&&r.add(_);const m=Ge(g,this.materials.white,!1,!1);return m&&r.add(m),r}_railStrip(t,e,n,i){const r=Math.ceil((n-e)/5)+1,o=[],a=[],c=[];for(let d=0;d<r;d++){const p=e+(n-e)*(d/(r-1)),u=this.terrain.trackHeightAt(p);for(const g of[-.045,.045]){const _=_n(this.route,t,p,i+g);o.push(_.x,u+.01,_.z),a.push(p*.8,g>0?1:0)}}for(let d=0;d<r-1;d++){const p=d*2;c.push(p,p+2,p+1,p+1,p+2,p+3)}const l=new ve;l.setAttribute("position",new te(o,3)),l.setAttribute("uv",new te(a,2)),l.setIndex(c),l.computeVertexNormals();const h=new at(l,this.materials.rail);return h.receiveShadow=!0,h}_catenary(t,e,n){const i=new $t,r=[];for(const h of[-1,1]){const d=h>0?3.55:-8.15,p=h>0?0:Fi;for(let u=e+18;u<n;u+=54){const g=_n(this.route,t,u,d),_=this.terrain.trackHeightAt(u);ie(r,.22,7.2,.22,g.x,_+3.3,g.z,g.heading);const m=_n(this.route,t,u,(d+p)/2);ie(r,Math.abs(d-p),.13,.13,m.x,_+6.45,m.z,g.heading),er(r,.16,.22,.28,m.x,_+6.24,m.z,6)}}const o=Ge(r,this.materials.steel,!0,!0);o&&i.add(o);const a=[];for(const h of[0,Fi]){let d=null,p=null;for(let u=e;u<=n;u+=12){const g=_n(this.route,t,u,h),_=this.terrain.trackHeightAt(u),m=new I(g.x,_+5.8,g.z),f=new I(g.x,_+6.55+Math.sin(u*.02)*.06,g.z);d&&(a.push(d.x,d.y,d.z,m.x,m.y,m.z),a.push(p.x,p.y,p.z,f.x,f.y,f.z),a.push(m.x,m.y,m.z,f.x,f.y,f.z)),d=m,p=f}}const c=new ve;c.setAttribute("position",new te(a,3));const l=new Id(c,new ba({color:"#303633",transparent:!0,opacity:.72}));return i.add(l),i}_signals(t,e,n){const i=new $t,r=Math.ceil(e/1400)*1400;for(let o=r;o<n;o+=1400){if(o<20)continue;const a=_n(this.route,t,o,3.35),c=this.terrain.trackHeightAt(o),l=[];er(l,.08,.11,3.5,a.x,c+1.75,a.z,6),ie(l,.42,1.15,.28,a.x,c+3.6,a.z,a.heading);const h=Ge(l,this.materials.dark,!0,!0);h&&i.add(h);const d=new at(new Vn(.12,8,6),this.materials.lampGreen);d.position.set(a.x,c+3.9,a.z),i.add(d);const p=new at(new Vn(.1,8,6),this.materials.lampRed);p.position.set(a.x,c+3.55,a.z),p.visible=!1,i.add(p)}return i}buildStation(t){const e=t.s,n=this.route.pointAt(e),i=this.terrain.trackHeightAt(e),r=t.platformSide||1,o=new $t;o.userData.anchorS=e,o.userData.kind="station",o.userData.station=t;const a=t.type==="major"||t.type==="terminal",c=a?330:170,l=a?9.2:7.4,h=r*(2.6+l/2),d=new at(new Mt(l,1.25,c),this.materials.concrete);d.position.set(h,.62,0),d.receiveShadow=!0,d.castShadow=!0,o.add(d);const p=new at(new Mt(.42,.035,c),this.materials.yellow);p.position.set(r*2.8,1.26,0),o.add(p);const u=new at(new Mt(.35,.12,c),this.materials.white);u.position.set(r*2.55,1.23,0),o.add(u);const g=a?190:80,_=new at(new Mt(l+1.1,.22,g),this.materials.canopy);_.position.set(h+r*.35,4.95,0),_.castShadow=!0,_.receiveShadow=!0,o.add(_);const m=new at(new Mt(.16,.42,g),this.materials.steel);m.position.set(h+r*(l/2-.05),4.72,0),o.add(m);const f=[];for(let rt=-g/2+10;rt<=g/2-10;rt+=20)ie(f,.38,.05,3.2,h+r*.9,4.79,rt);const v=Ge(f,this.materials.lamp,!1,!1);v&&o.add(v);const x=[];for(let rt=-g/2+8;rt<=g/2-8;rt+=22)for(const _t of[h-r*1.4,h+r*1.4])ie(x,.22,3.62,.22,_t,3,rt),ie(x,.36,.12,.36,_t,1.32,rt);const M=Ge(x,this.materials.steelLight,!0,!0);M&&o.add(M);const w=a?21:12,E=a?13:8,A=a?8.8:6.2,P=r*(2.6+l+2.6+w/2),S=new at(new Mt(w,A,E),this.materials.wallA);S.position.set(P,A/2+.2,0),S.castShadow=!0,S.receiveShadow=!0,o.add(S);const y=new bs(w*.74,3.2,4);y.rotateY(Math.PI/4);const R=new at(y,this.materials.roof);R.position.set(P,A+1.8,0),R.scale.z=E/w*.98,R.castShadow=!0,o.add(R);const D=this.materials.warmGlass;for(let rt=-E*.32;rt<=E*.32;rt+=2.1)for(let _t=2.6;_t<A-1;_t+=2){const Zt=new at(new Mt(.08,1.25,1.15),D);Zt.position.set(P-r*w/2-r*.01,_t,rt),o.add(Zt)}const k=new at(new Mt(.1,2.7,2.1),this.materials.dark);k.position.set(P-r*w/2-r*.02,1.55,0),o.add(k);const W=vr(t.name,{width:1024,height:220,fontSize:108,subtext:t.subtitle||"ОКТЯБРЬСКАЯ ЖЕЛЕЗНАЯ ДОРОГА",background:"#153037"}),U=new ln({map:W,side:Re,toneMapped:!1}),z=new at(new je(9.6,2.1),U);z.position.set(r*3.3,3,-c*.27),z.rotation.y=r>0?-Math.PI/2:Math.PI/2,o.add(z);const X=z.clone();X.position.z=c*.27,o.add(X);const B=[];for(const rt of[-c*.27,c*.27])ie(B,.14,2.7,.14,r*3.3,1.35,rt);const J=Ge(B,this.materials.dark,!0,!0);J&&o.add(J);const ct=[],vt=[],Lt=[];for(let rt=-c/2+18;rt<=c/2-12;rt+=32)er(ct,.08,.13,4.6,h+r*2.8,2.4,rt,6),ie(ct,.65,.08,.08,h+r*1.8,4.6,rt),er(vt,.22,.22,.22,h+r*1.35,4.45,rt,8),ie(Lt,.55,.1,2.4,h-r*2.2,1.85,rt+8),ie(Lt,.1,.6,2.4,h-r*2.48,1.55,rt+8),ie(Lt,.1,.6,.1,h-r*2.2,1.55,rt+6.9),ie(Lt,.1,.6,.1,h-r*2.2,1.55,rt+9.1);const Vt=Ge(ct,this.materials.steelLight,!0,!0);Vt&&o.add(Vt);const Nt=Ge(vt,this.materials.lamp,!1,!1);Nt&&o.add(Nt);const It=Ge(Lt,this.materials.wallWood,!0,!0);It&&o.add(It);const Y=this._people(h,c,r,t.name.length);if(o.add(Y),t.city){const rt=this._city(e,r,a?9:4,t);o.add(rt)}const Z=[];for(let rt=-c/2;rt<=c/2;rt+=2.4)ie(Z,.08,1.1,.08,h+r*(l/2+1.2),1.8,rt);ie(Z,.06,.06,c,h+r*(l/2+1.2),2.25,0);const lt=Ge(Z,this.materials.fence,!1,!0);return lt&&o.add(lt),o.userData.anchor={x:n.x,z:n.z,y:i,heading:n.heading},o}_people(t,e,n,i){const r=new $t,o=6+i%9;let a=i*9301+49297;const c=()=>(a=(a*9301+49297)%233280,a/233280);for(let l=0;l<o;l++){const h=-e/2+15+c()*(e-30),d=t-n*(1.3+c()*3.4),p=new at(new Ea(.2,.72,3,6),this.materials.people[l%this.materials.people.length]);p.position.set(d,1.83,h),p.castShadow=!0,r.add(p);const u=new at(new Vn(.17,8,6),new gt({color:"#b99478",roughness:1}));u.position.set(d,2.55,h),r.add(u)}return r}_city(t,e,n,i){const r=new $t;let o=Math.floor(t/1e3)*31337+71;const a=()=>(o=o*16807%2147483647,(o-1)/2147483646),c=[this.materials.facadeA,this.materials.facadeB,this.materials.facadeC];for(let l=0;l<n;l++){const h=(l-n/2)*(26+a()*24)+(a()-.5)*20,d=e*(42+a()*80),p=15+a()*22,u=(i.type==="terminal"?18:13)+a()*26,g=13+a()*18,_=new at(new Mt(p,u,g),c[Math.floor(a()*c.length)]);_.position.set(d,u/2+.2,h),_.castShadow=!0,_.receiveShadow=!0,r.add(_);const m=new at(new Mt(p+.4,.4,g+.4),this.materials.dark);m.position.set(d,u+.4,h),r.add(m)}return r}buildBridge(t){const e=t.s,n=this.route.pointAt(e),i=this.terrain.trackHeightAt(e),r=new $t;r.userData.kind="bridge",r.userData.bridge=t;const o=t.length,a=this.terrain.bridges.find(v=>v.km===t.km||Math.abs(v.s-t.s)<.5),c=t.waterY??a?.waterY??i-9.5,l=[],h=[],d=[];ie(d,13,.75,o,0,-.72,0),ie(l,.55,2,o,-6,.45,0),ie(l,.55,2,o,6,.45,0);for(const v of[-6.4,6.4]){ie(h,.55,.18,o,v,1.5,0);for(let x=-o/2;x<=o/2;x+=2.6)ie(l,.08,1.15,.08,v,2.1,x);ie(l,.07,.07,o,v,2.66,0),ie(l,.07,.07,o,v,2.2,0)}const p=Math.max(2,Math.round(o/40));for(let v=1;v<p;v++){const x=-o/2+o/p*v,M=-1,w=c-i-4.5,E=M-w;ie(h,2.3,E,2.5,-4.8,w+E/2,x),ie(h,2.3,E,2.5,4.8,w+E/2,x),ie(h,12,.7,3.4,0,M-.4,x)}if(t.type==="truss"||t.type==="arch"){const v=t.type==="arch"?7:8.2;for(const x of[-6.15,6.15]){for(let M=-o/2+8;M<=o/2-8;M+=20){ie(l,.32,v,.32,x,1.4+v/2,M);const w=Math.min(o/2-8,M+20);jc(l,new I(x,1.4,M),new I(x,1.4+v,w),.18),jc(l,new I(x,1.4+v,M),new I(x,1.4,w),.18)}ie(l,.34,.34,o,x,1.4+v,0)}for(let x=-o/2+8;x<=o/2-8;x+=20)ie(l,12.6,.22,.22,0,1.4+v,x)}const u=Ge(d,this.materials.concreteDark,!0,!0);u&&r.add(u);const g=Ge(l,this.materials.steel,!0,!0);g&&r.add(g);const _=Ge(h,this.materials.concrete,!0,!0);_&&r.add(_);const m=vr(t.name,{width:768,height:180,fontSize:82,subtext:`РЕКА ${t.river.toUpperCase()} · ${t.km.toLocaleString("ru-RU")} КМ`,background:"#20332f",accent:"#b5a35f"}),f=new at(new je(7,1.65),new ln({map:m,side:Re,toneMapped:!1}));return f.position.set(0,4.3,-o/2-.15),r.add(f),r.userData.anchor={x:n.x,z:n.z,y:i,heading:n.heading},r}buildCrossing(t){const e=t.s,n=this.route.pointAt(e),i=this.terrain.trackHeightAt(e),r=new $t;r.userData.kind="crossing",r.userData.crossing=t;const o=new at(new Mt(78,.1,7.2),this.materials.asphalt);o.position.set(0,.02,0),o.receiveShadow=!0,r.add(o);const a=[];for(const u of[-27,27])ie(a,.35,.02,6.2,u,.09,0);const c=Ge(a,this.materials.white,!1,!1);c&&r.add(c);const l=[];for(const u of[-2,0,2])ie(l,12,.04,1.4,0,.08,u);const h=Ge(l,this.materials.dark,!1,!0);h&&r.add(h);const d=[],p=[];for(const u of[-1,1]){const g=new $t;g.position.set(u*8.2,0,0);const _=new at(new mn(.09,.12,3.2,8),this.materials.steelLight);_.position.y=1.6,g.add(_);const m=new at(new Mt(.5,1.2,.28),this.materials.dark);m.position.set(0,3.1,0),g.add(m);const f=new gt({color:"#ff5544",emissive:"#ff2010",emissiveIntensity:.4,roughness:.35});p.push(f);for(const E of[3.4,2.8]){const A=new at(new Vn(.12,8,6),f);A.position.set(0,E,.16),g.add(A)}const v=new at(new je(1.5,1.5),this.materials.crossingSign);v.position.set(0,4.4,.1),v.rotation.y=u>0?-Math.PI/2:Math.PI/2,g.add(v),r.add(g);const x=new $t;x.position.set(u*7.2,1.25,0);const M=new $t,w=new at(new Mt(4.8,.13,.13),this.materials.barrier);w.position.x=-u*2.4,M.add(w);for(let E=0;E<4;E++){const A=new at(new Mt(.65,.145,.145),this.materials.barrierRed);A.position.x=-u*(.6+E*1.1),M.add(A)}x.add(M),x.rotation.z=u*1.28,r.add(x),d.push({side:u,pivot:x})}return r.userData.pivots=d,r.userData.lampMaterials=p,r.userData.barrierOpen=!0,r.userData.anchor={x:n.x,z:n.z,y:i,heading:n.heading},r}buildWater(){const t=this._waterMaterial();for(const e of this.terrain.lakes){const n=new Ta(1,64);n.rotateX(-Math.PI/2);const i=new at(n,t);i.scale.set(e.rx,1,e.rz),i.userData.waterType="lake",i.userData.lake=e,i.userData.anchor={x:e.cx,z:e.cz,y:e.waterY,heading:0},i.renderOrder=2,this.waterMeshes.push(i)}for(const e of this.terrain.bridges){const n=new je(160,e.width*.9,1,1);n.rotateX(-Math.PI/2);const i=new at(n,t);i.position.y=0,i.userData.waterType="river",i.userData.anchor={x:this.route.pointAt(e.s).x,z:this.route.pointAt(e.s).z,y:e.waterY,heading:this.route.pointAt(e.s).heading},i.renderOrder=2,this.waterMeshes.push(i)}}_waterMaterial(){return new wn({uniforms:{uTime:{value:0},uSunDir:{value:new I(.4,.6,.2)},uSunColor:{value:new st("#ffe6b0")},uSkyColor:{value:new st("#9bb3bf")},uDeepColor:{value:new st("#1d3940")},uShallowColor:{value:new st("#567a76")},uFogColor:{value:new st("#aebdc4")},uFogDensity:{value:16e-5}},vertexShader:`
        varying vec3 vWorld;
        varying vec3 vView;
        void main() {
          vec4 world = modelMatrix * vec4(position, 1.0);
          vWorld = world.xyz;
          vView = cameraPosition - world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform vec3 uSkyColor;
        uniform vec3 uDeepColor;
        uniform vec3 uShallowColor;
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        varying vec3 vWorld;
        varying vec3 vView;
        #include <common>
        void main() {
          vec3 view = normalize(vView);
          float wave = sin(vWorld.x * 0.09 + uTime * 0.55) * 0.026
                     + sin(vWorld.z * 0.13 - uTime * 0.38) * 0.022
                     + sin((vWorld.x + vWorld.z) * 0.031 + uTime * 0.22) * 0.02;
          vec3 n = normalize(vec3(wave, 1.0, wave * 0.8));
          float fres = pow(1.0 - max(dot(view, n), 0.0), 3.0);
          vec3 col = mix(uDeepColor, uShallowColor, 0.28 + 0.22 * sin(vWorld.z * 0.002 + uTime * 0.03));
          vec3 reflected = mix(uSkyColor, uSunColor, pow(max(dot(reflect(-uSunDir, n), view), 0.0), 22.0));
          col = mix(col, reflected, clamp(fres * 0.72, 0.0, 0.6));
          float spec = pow(max(dot(reflect(-uSunDir, n), view), 0.0), 190.0);
          col += uSunColor * spec * 0.7;
          float depth = length(vView);
          float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * depth * depth);
          col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));
          gl_FragColor = vec4(col, 0.94);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!0,fog:!1})}updateWater(t,e,n,i,r,o){for(const a of this.waterMeshes){const c=a.material;c.uniforms&&(c.uniforms.uTime.value=t,c.uniforms.uSunDir.value.copy(e),c.uniforms.uSunColor.value.copy(n),c.uniforms.uSkyColor.value.copy(i),c.uniforms.uFogColor.value.copy(r),c.uniforms.uFogDensity.value=o)}}}function ui(s,t){const e=s.getAttribute("position").count,n=new Float32Array(e*3),i=new st(t);for(let r=0;r<e;r++)n[r*3]=i.r,n[r*3+1]=i.g,n[r*3+2]=i.b;return s.setAttribute("color",new Ce(n,3)),s}function qm(){const s=[],t=new mn(.16,.34,3,5);t.translate(0,1.5,0),s.push(ui(t,"#4a3a29"));const e=[[2.9,5.4,4.3,"#263f2f"],[2.25,4.6,5.7,"#2c4934"],[1.55,3.6,7,"#315039"]];for(const[n,i,r,o]of e){const a=new bs(n,i,7,1);a.translate(0,r,0),s.push(ui(a,o))}return Un(s,!1)}function Ym(){const s=[],t=new mn(.14,.32,5.2,5);t.translate(0,2.6,0),s.push(ui(t,"#513d2a"));const e=[[2.6,4.2,6.1,"#2f4b31"],[2,3.7,7.7,"#365435"],[1.35,3,9.2,"#3c5b38"]];for(const[n,i,r,o]of e){const a=new bs(n,i,6,1);a.translate(0,r,0),s.push(ui(a,o))}return Un(s,!1)}function $m(){const s=[],t=new mn(.12,.26,6.2,5);t.translate(0,3.1,0),s.push(ui(t,"#cfc7b0"));const e=[[0,6.6,0,2.3,2,2.1,"#5b6d3b"],[-1.1,5.7,.4,1.6,1.5,1.6,"#65783e"],[.9,5.9,-.4,1.5,1.4,1.4,"#536632"],[.1,7.7,.1,1.5,1.3,1.5,"#6e7d45"]];for(const[n,i,r,o,a,c,l]of e){const h=new br(1,0);h.scale(o,a,c),h.translate(n,i,r),s.push(ui(h,l))}return Un(s,!1)}function jm(){const s=[];for(let t=0;t<3;t++){const e=new br(.8,0);e.scale(1.1,.7,1.1),e.translate((t-1)*.6,.45+t%2*.2,t%2*.35),s.push(ui(e,t%2?"#4b5b37":"#59633d"))}return Un(s,!1)}function Km(s,t,e){const n=s/2,i=t/2,r=new Float32Array([-n,0,-i,n,0,-i,0,e,-i,-n,0,i,n,0,i,0,e,i,-n,0,-i,0,e,-i,0,e,i,-n,0,-i,0,e,i,-n,0,i,n,0,-i,n,0,i,0,e,i,n,0,-i,0,e,i,0,e,-i]),o=new ve;return o.setAttribute("position",new Ce(r,3)),o.computeVertexNormals(),o}function nr(s,t,e,n){const i=s.pointAt(t),r=s.lateralAt(e,n),o=r.x-i.x,a=r.z-i.z,c=Math.cos(i.heading),l=Math.sin(i.heading);return{x:o*c-a*l,z:o*l+a*c,heading:r.heading-i.heading}}class Zm{constructor(t,e){this.route=t,this.terrain=e,this.materials={tree:new gt({vertexColors:!0,roughness:1,metalness:0,flatShading:!0}),rock:new gt({color:"#777870",roughness:1,flatShading:!0}),rockDark:new gt({color:"#555950",roughness:1,flatShading:!0}),wall:new gt({color:"#b7aa96",roughness:.96}),wallWood:new gt({color:"#876a4d",roughness:1}),wallPale:new gt({color:"#d2c8b5",roughness:.96}),roof:new gt({color:"#5b5148",roughness:.95}),roofRed:new gt({color:"#7a4036",roughness:.95}),roofGreen:new gt({color:"#465749",roughness:.95}),dark:new gt({color:"#2a302f",roughness:.9}),window:new gt({color:"#24363a",emissive:"#d1a15e",emissiveIntensity:.08,roughness:.3}),fence:new gt({color:"#6d6556",roughness:1}),asphalt:new gt({color:"#555954",roughness:.98}),dirt:new gt({color:"#736b56",roughness:1}),steel:new gt({color:"#5c635d",roughness:.7,metalness:.2}),lamp:new gt({color:"#fff0c7",emissive:"#ffc978",emissiveIntensity:1.4})},this.spruce=qm(),this.pine=Ym(),this.birch=$m(),this.shrub=jm(),this.rockGeo=new Aa(1,0),this.staticGroups=this._buildVillages()}_buildVillages(){const t=[];for(const e of this.route.villages)t.push(this.buildVillage(e));return t}_seeded(t,e=0){return qi(Math.floor(t/1e3)*7919+e*3313+17)}buildChunk(t){const e=t*pe+pe/2,n=new $t,i=this._seeded(e,5),r=this.route.region(e*1e3),o=r.key==="tundra",a=Math.round((o?50:180)+r.tree*(o?100:330)),c=[];for(let m=0;m<a*2&&c.length<a;m++){const f=e+(i()-.5)*pe,v=(i()*2-1)*1750;if(Math.abs(v)<13||Math.abs(v-Bi)<10||Math.abs(v-Fi)<7||this.route.stationAt(f,240)&&v>0&&v<32||this.terrain.nearestWater(f,v))continue;const M=this.terrain.heightAt(f,v);if(M<4||ke(f*.0016+13,v*.0016-7,3)<(o?-.42:-.2)&&i()>.2)continue;const E=this.terrain.heightAt(f,v+7)-M;Math.abs(E)>4.5&&i()>.2||c.push({s:f,d:v,h:M,rng:i()})}const l=[],h=[],d=[];for(const m of c){const f=nr(this.route,e,m.s,m.d),v=o?.1:.28,x=m.rng<v?"birch":m.rng<.68?"spruce":"pine",M=(o?.55:.72)+m.rng*(o?.55:.78),w={x:f.x,z:f.z,y:m.h,scale:M,rot:m.rng*Math.PI*2,tint:.82+m.rng*.25};x==="birch"?d.push(w):x==="pine"?h.push(w):l.push(w)}const p=(m,f,v=!1)=>{if(!f.length||!m)return;const x=new hr(m,this.materials.tree,f.length),M=new Se,w=new st;f.forEach((E,A)=>{M.position.set(E.x,E.y,E.z),M.rotation.set(0,E.rot,0),M.scale.setScalar(E.scale),M.updateMatrix(),x.setMatrixAt(A,M.matrix),w.setRGB(E.tint,E.tint,E.tint),x.setColorAt(A,w)}),x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),x.castShadow=v,x.receiveShadow=!1,n.add(x)};if(p(this.spruce,l),p(this.pine,h),p(this.birch,d),o||i()>.62){const m=o?80:22,f=new hr(this.shrub,this.materials.tree,m),v=new Se;for(let x=0;x<m;x++){const M=e+(i()-.5)*pe,w=(i()*2-1)*1700;if(Math.abs(w)<12)continue;const E=this.terrain.heightAt(M,w),A=nr(this.route,e,M,w);v.position.set(A.x,E,A.z),v.rotation.set(0,i()*6.28,0),v.scale.setScalar(.5+i()*1.3),v.updateMatrix(),f.setMatrixAt(x,v.matrix)}f.count=m,f.instanceMatrix.needsUpdate=!0,n.add(f)}const u=o?45:16,g=new hr(this.rockGeo,this.materials.rock,u),_=new Se;for(let m=0;m<u;m++){const f=e+(i()-.5)*pe,v=(i()*2-1)*1850,x=this.terrain.heightAt(f,v),M=nr(this.route,e,f,v),w=.35+i()*(o?2.4:1.1);_.position.set(M.x,x+w*.25,M.z),_.rotation.set(i()*.4,i()*6.28,i()*.3),_.scale.set(w*(.8+i()*.6),w,w*(.8+i()*.6)),_.updateMatrix(),g.setMatrixAt(m,_.matrix)}return g.instanceMatrix.needsUpdate=!0,n.add(g),n}buildVillage(t){const e=new $t,n=this.route.pointAt(t.s),i=this.terrain.heightAt(t.s,t.d);e.userData.kind="village",e.userData.village=t,e.userData.anchor={x:n.x,z:n.z,y:i,heading:n.heading};const r=qi(Math.floor(t.s)*17+t.name.length*977+3),o=t.kind==="city",a=t.kind==="town",c=Math.round(t.size*(o?1.4:1)),l=[],h=[],d=[],p=[],u=[],g=[],_=[],m=[],f=[],v=Math.min(480,120+c*12),x=v/2,M=new at(new Mt(6.2,.08,v+80),this.materials.dirt);M.position.set(0,.02,0),M.receiveShadow=!0,e.add(M);for(let D=0;D<c;D++){const k=D%2?1:-1,W=-x+D/Math.max(1,c-1)*x*2+(r()-.5)*22,U=k*(13+r()*(a?55:34)),z=t.s+W,X=t.d+U,B=nr(this.route,t.s,z,X),J=this.terrain.heightAt(z,X)-i,ct=(r()-.5)*.35+(r()>.8?Math.PI/2:0),vt=5.4+r()*(o?5:3.8),Lt=5.8+r()*(o?7:4.2),Vt=o?8+r()*18:2.7+r()*2.2,Nt=o||r()<.42?"brick":r()<.55?"wood":"pale",It=new Mt(vt,Vt,Lt);if(It.rotateY(ct),It.translate(B.x,J+Vt/2,B.z),Nt==="brick"?l.push(It):Nt==="wood"?d.push(It):h.push(It),o&&Vt>12){const lt=new Mt(vt*.72,Vt*.5,Lt*.7);lt.rotateY(ct),lt.translate(B.x,J+Vt+Vt*.25,B.z),l.push(lt)}else{const lt=Km(vt+1.1,Lt+1,1.8+r()*1.4);lt.rotateY(ct),lt.translate(B.x,J+Vt,B.z);const rt=r();rt<.35?u.push(lt):rt<.7?g.push(lt):p.push(lt);const _t=new Mt(.55,1.4,.55);_t.translate(B.x+vt*.22,J+Vt+1.6,B.z+Lt*.16),_.push(_t)}const Y=B.x+Math.cos(ct)*(vt/2+.03);for(let lt=0;lt<(o?4:2);lt++){const rt=new Mt(.06,1.05,.85);rt.translate(Y,J+1.65+lt*1.7,B.z+(lt-1)*Lt*.25),m.push(rt)}const Z=new Mt(.08,2,.95);if(Z.translate(Y,J+1,B.z+Lt*.27),_.push(Z),r()>.35){const lt=vt+4+r()*5;for(let rt=0;rt<4;rt++){const _t=new Mt(.09,.9,.09);_t.translate(Y+1.5,J+.45,B.z-lt/2+rt*lt/3),f.push(_t)}}}const w=(D,k,W=!0)=>{if(!D.length)return;const U=Un(D,!1);if(!U)return;const z=new at(U,k);z.castShadow=W,z.receiveShadow=!0,e.add(z)};w(l,this.materials.wall),w(h,this.materials.wallPale),w(d,this.materials.wallWood),w(p,this.materials.roof),w(u,this.materials.roofRed),w(g,this.materials.roofGreen),w(_,this.materials.dark),w(m,this.materials.window,!1),w(f,this.materials.fence,!1);const E=vr(t.name,{width:640,height:200,fontSize:96,background:"#23302e",accent:"#b49a58"}),A=new at(new je(4.2,1.3),new ln({map:E,side:Re,toneMapped:!1}));A.position.set(0,3,x+20),e.add(A);const P=[];for(const D of[-1.8,1.8]){const k=new Mt(.12,2.5,.12);k.translate(D,1.25,x+20),P.push(k)}w(P,this.materials.dark,!1);const S=[];for(let D=-x;D<=x;D+=48)for(const k of[-1,1]){const W=new mn(.08,.12,4.2,6);W.translate(k*4,2.1,D),S.push(W)}w(S,this.materials.steel,!1);const y=new Mt(4.5,2.6,2.2);y.translate(-5.2,1.3,x-12);const R=new at(y,this.materials.window);return R.castShadow=!0,e.add(R),e}}function po(s,t,e){const n=Math.cos(e),i=Math.sin(e);return{x:s*n-t*i,z:s*i+t*n}}class Jm{constructor(t,e,n,i,r){this.scene=t,this.route=e,this.terrain=n,this.infrastructure=i,this.nature=r,this.chunks=new Map,this.staticGroups=[...i.staticGroups,...r.staticGroups],this.waterMeshes=i.waterMeshes,this.range=8,this.maxChunks=16,this.trainS=0,this.trainYaw=0,this.trackY=0,this.trainPoint=null,this.root=new $t,this.root.name="world",t.add(this.root),this.staticRoot=new $t,this.staticRoot.name="static-world",this.root.add(this.staticRoot),this.chunkRoot=new $t,this.chunkRoot.name="route-chunks",this.root.add(this.chunkRoot);for(const o of this.staticGroups)this.staticRoot.add(o);for(const o of this.waterMeshes)this.staticRoot.add(o)}_chunkRange(t){const e=Math.floor(t/pe);return{min:e-this.range,max:e+this.range}}async preload(t,e,n,i=null){const r=this.route.pointAt(t);this.trainPoint=r,this.trainYaw=e,this.trackY=n;const o=Math.floor(t/pe),a=[];for(let l=o-2;l<=o+2;l++)l>=0&&l*pe<this.route.length&&a.push(l);let c=0;for(const l of a)this.chunks.has(l)||this._createChunk(l),c++,i&&i(c/a.length),await new Promise(h=>requestAnimationFrame(h));this.update(t,e,n)}_createChunk(t){if(this.chunks.has(t))return;const e=new $t;e.name=`chunk-${t}`,e.userData.chunkIndex=t;const n=this.terrain.buildChunk(t);e.add(n);const i=this.infrastructure.buildTrackChunk(t);e.add(i);const r=this.infrastructure.buildRoadChunk(t);e.add(r);const o=this.nature.buildChunk(t);e.add(o);const a=t*pe+pe/2,c=this.route.pointAt(a);e.userData.centerS=a,e.userData.anchor=c,e.userData.terrain=n,e.userData.track=i,this.chunkRoot.add(e),this.chunks.set(t,e)}_disposeChunk(t){t.traverse(e=>{e.geometry&&e.geometry.dispose()}),this.chunkRoot.remove(t)}update(t,e,n,i=!0){const r=this.route.pointAt(t);this.trainS=t,this.trainYaw=e,this.trackY=n,this.trainPoint=r;const{min:o,max:a}=this._chunkRange(t),c=Math.floor(t/pe);for(const[l,h]of this.chunks)(l<o-1||l>a+1)&&(this._disposeChunk(h),this.chunks.delete(l));for(let l=c-1;l<=c+1;l++)l<0||l*pe>=this.route.length||this.chunks.has(l)||this._createChunk(l);if(i){let l=!1;for(let h=2;h<=this.range&&!l;h++)for(const d of[c-h,c+h])if(!(d<0||d*pe>=this.route.length)&&!this.chunks.has(d)){this._createChunk(d),l=!0;break}}for(const l of this.chunks.values()){const h=l.userData.anchor,d=po(h.x-r.x,h.z-r.z,e);l.position.set(d.x,-n,d.z),l.rotation.y=h.heading-e,l.visible=!0}for(const l of this.staticGroups){const h=l.userData.anchor;if(!h)continue;const d=h.x-r.x,p=h.z-r.z,g=d*d+p*p<6500*6500;if(l.visible=g,!g)continue;const _=po(d,p,e);l.position.set(_.x,h.y-n,_.z),l.rotation.y=h.heading-e}for(const l of this.waterMeshes){const h=l.userData.anchor;if(!h)continue;const d=h.x-r.x,p=h.z-r.z,g=d*d+p*p<7e3*7e3;if(l.visible=g,!g)continue;const _=po(d,p,e);l.position.set(_.x,h.y-n,_.z),l.rotation.y=h.heading-e}}setAtmosphere(t,e,n,i,r,o){this.infrastructure.updateWater(t,e,n,i,r,o)}stationGroup(t){return this.infrastructure.stations.find(e=>e.userData.station===t)}crossingGroup(t){return this.infrastructure.crossings.find(e=>e.userData.crossing===t)}setCrossingState(t,e,n){if(t){for(const{side:i,pivot:r}of t.userData.pivots||[])r.rotation.z=e?0:i*1.28;for(const i of t.userData.lampMaterials||[])i.emissiveIntensity=e&&n?3.2:.25;t.userData.barrierOpen=!e}}}const aa={morning:{label:"Полярное утро",short:"Утро",sunDir:new I(-.58,.24,.62).normalize(),moonDir:new I(.4,.5,-.4).normalize(),top:"#345f8e",horizon:"#eecba7",bottom:"#9aa6ab",sun:"#ffd6a1",sunIntensity:3.3,sunVisible:1,hemiSky:"#b6d0ea",hemiGround:"#6a6a5c",hemiIntensity:2.7,ambient:"#8ea4bd",ambientIntensity:1.35,cloudLight:"#f6d7b6",cloudShadow:"#8b8d99",cloudCover:.42,stars:0,moon:0,exposure:1.12,fog:"#c8c1b4",fogDensity:27e-5},day:{label:"Северный день",short:"День",sunDir:new I(.3,.72,.46).normalize(),moonDir:new I(-.4,.5,.3).normalize(),top:"#3f7ebf",horizon:"#cddfe9",bottom:"#9aa9ae",sun:"#fff1d8",sunIntensity:3.5,sunVisible:1,hemiSky:"#c4dcf2",hemiGround:"#777463",hemiIntensity:3,ambient:"#a7bdd4",ambientIntensity:1.5,cloudLight:"#ffffff",cloudShadow:"#99a4b1",cloudCover:.4,stars:0,moon:0,exposure:1.02,fog:"#c5d3da",fogDensity:22e-5},sunset:{label:"Закат над Волховом",short:"Закат",sunDir:new I(.76,.11,-.48).normalize(),moonDir:new I(-.4,.5,.3).normalize(),top:"#2f4f7d",horizon:"#ffb57e",bottom:"#877a75",sun:"#ffad6b",sunIntensity:3,sunVisible:1,hemiSky:"#93a8cb",hemiGround:"#6d5a4e",hemiIntensity:2.3,ambient:"#8d8fa8",ambientIntensity:1.15,cloudLight:"#ffc391",cloudShadow:"#6c6680",cloudCover:.55,stars:.1,moon:0,exposure:1.16,fog:"#d4b39c",fogDensity:28e-5},night:{label:"Полярная ночь",short:"Ночь",sunDir:new I(.7,-.35,-.5).normalize(),moonDir:new I(.32,.55,-.38).normalize(),top:"#06101e",horizon:"#223a56",bottom:"#0d1620",sun:"#9fb6df",sunIntensity:.75,sunVisible:0,hemiSky:"#3f5984",hemiGround:"#2b3438",hemiIntensity:1.35,ambient:"#354c73",ambientIntensity:.55,cloudLight:"#5f779c",cloudShadow:"#1a263a",cloudCover:.3,stars:1,moon:1,exposure:1.25,fog:"#17273a",fogDensity:33e-5}},Kc={clear:{label:"Ясно",cloudAdd:-.12,sunMul:1.08,fogMul:.8,precip:0,snowOnlyNorth:!1},cloudy:{label:"Переменная облачность",cloudAdd:.2,sunMul:.82,fogMul:1.08,precip:0,snowOnlyNorth:!1},snow:{label:"Лёгкий снег",cloudAdd:.18,sunMul:.78,fogMul:1.25,precip:.55,snowOnlyNorth:!0},overcast:{label:"Пасмурно",cloudAdd:.42,sunMul:.5,fogMul:1.35,precip:0,snowOnlyNorth:!1},fog:{label:"Туман",cloudAdd:.2,sunMul:.55,fogMul:3.6,precip:0,snowOnlyNorth:!1}},Qm=`
  varying vec3 vDir;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vDir = world.xyz - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,tg=`
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uBottom;
  uniform vec3 uSunDir;
  uniform vec3 uMoonDir;
  uniform vec3 uSunColor;
  uniform vec3 uCloudLight;
  uniform vec3 uCloudShadow;
  uniform float uCloudCover;
  uniform float uTime;
  uniform float uStars;
  uniform float uMoon;
  uniform float uSunVisible;
  varying vec3 vDir;
  #include <common>

  float skyHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float skyNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = skyHash(i);
    float b = skyHash(i + vec2(1.0, 0.0));
    float c = skyHash(i + vec2(0.0, 1.0));
    float d = skyHash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float skyFbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 5; i++) {
      v += a * skyNoise(p);
      p = p * 2.03 + vec2(13.1, 7.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y;
    vec3 col = mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.52));
    if (h < 0.0) col = mix(uHorizon, uBottom, clamp(-h * 3.0, 0.0, 1.0));

    // Warm scattering around the sun, even through thin cloud.
    float sd = max(dot(dir, uSunDir), 0.0);
    float sunAmount = clamp(uSunDir.y * 7.0 + 0.35, 0.0, 1.0) * uSunVisible;
    col += uSunColor * (pow(sd, 8.0) * 0.18 + pow(sd, 90.0) * 0.38) * sunAmount;
    col += uSunColor * pow(sd, 4200.0) * 28.0 * uSunVisible;
    col += uSunColor * pow(sd, 900.0) * 2.2 * uSunVisible;

    // Stars and moon for the polar night.
    if (uStars > 0.01 && h > 0.02) {
      vec3 grid = dir * 240.0;
      vec3 cell = floor(grid);
      float star = step(0.9972, fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))) * 43758.5453));
      float twinkle = 0.75 + 0.25 * sin(uTime * 2.0 + cell.x * 3.0 + cell.z * 7.0);
      col += vec3(0.72, 0.83, 1.0) * star * uStars * twinkle * smoothstep(0.02, 0.2, h) * (1.0 - uCloudCover * 0.8) * 0.9;
    }
    float md = max(dot(dir, uMoonDir), 0.0);
    if (uMoon > 0.01) {
      col += vec3(0.72, 0.82, 0.97) * (smoothstep(0.99955, 0.99978, md) * 2.8 + pow(md, 160.0) * 0.22) * uMoon;
    }

    // Layered procedural clouds projected onto the sky dome.
    if (h > 0.012) {
      vec2 p = dir.xz / (h + 0.13);
      vec2 wind = vec2(uTime * 0.0035, uTime * 0.0018);
      vec2 warp = vec2(skyFbm(p * 0.55 + 4.1), skyFbm(p * 0.55 - 7.3));
      float f = skyFbm(p * 0.82 + warp * 0.7 + wind);
      f = f * 1.12 - 0.08;
      float cover = smoothstep(1.0 - uCloudCover, 1.0 - uCloudCover + 0.27, f);
      cover *= smoothstep(0.012, 0.13, h);
      // Darker undersides, bright sun-facing rims.
      float light = smoothstep(0.2, 0.85, skyFbm(p * 1.22 + wind * 1.3 + 11.0));
      vec3 cloud = mix(uCloudShadow, uCloudLight, clamp(light * 0.75 + sd * 0.35, 0.0, 1.0));
      cloud += uSunColor * pow(sd, 5.0) * 0.28 * sunAmount;
      col = mix(col, cloud, clamp(cover, 0.0, 0.95));
    }

    // Dusty horizon band.
    col = mix(col, uHorizon, exp(-abs(h) * 14.0) * 0.28);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class eg{constructor(t,e){this.scene=t,this.renderer=e,this.timePreset="morning",this.weatherPreset="snow",this.time=0,this._target=null,this._current=null,this.colors={top:new st,horizon:new st,bottom:new st,sun:new st,hemiSky:new st,hemiGround:new st,ambient:new st,cloudLight:new st,cloudShadow:new st,fog:new st},this.uniforms={uTop:{value:new st},uHorizon:{value:new st},uBottom:{value:new st},uSunDir:{value:new I(0,1,0)},uMoonDir:{value:new I(0,1,0)},uSunColor:{value:new st},uCloudLight:{value:new st},uCloudShadow:{value:new st},uCloudCover:{value:.5},uTime:{value:0},uStars:{value:0},uMoon:{value:0},uSunVisible:{value:1}},this.sky=new at(new Vn(6500,40,20),new wn({uniforms:this.uniforms,vertexShader:Qm,fragmentShader:tg,side:Ke,depthWrite:!1,depthTest:!1,fog:!1})),this.sky.renderOrder=-100,this.sky.frustumCulled=!1,t.add(this.sky),this.fog=new ya("#c8c1b4",2e-4),t.fog=this.fog,this.sun=new zd("#ffd6a1",3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.left=-105,this.sun.shadow.camera.right=105,this.sun.shadow.camera.top=105,this.sun.shadow.camera.bottom=-105,this.sun.shadow.camera.near=20,this.sun.shadow.camera.far=520,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.45,t.add(this.sun),t.add(this.sun.target),this.hemi=new Fd("#b6d0ea","#6a6a5c",2.7),t.add(this.hemi),this.ambient=new Bd("#8ea4bd",1.35),t.add(this.ambient),this.sunDir=new I(-.58,.24,.62).normalize(),this.moonDir=new I(.4,.5,-.4).normalize(),this.fogDensity=19e-5,this.exposure=1.12;const n=1800;this.snowCount=n,this.snowBox={x:70,y:45,z:70};const i=new Float32Array(n*3);for(let o=0;o<n;o++)i[o*3]=(Math.random()-.5)*this.snowBox.x,i[o*3+1]=Math.random()*this.snowBox.y,i[o*3+2]=(Math.random()-.5)*this.snowBox.z;const r=new ve;r.setAttribute("position",new Ce(i,3)),this.snow=new Il(r,new wa({color:"#f4f7fb",size:.115,transparent:!0,opacity:.72,depthWrite:!1,sizeAttenuation:!0,fog:!1})),this.snow.frustumCulled=!1,this.snow.renderOrder=50,this.snow.visible=!1,t.add(this.snow),this._apply(),this._writeUniforms()}_targetState(){const t=aa[this.timePreset],e=Kc[this.weatherPreset];return{top:new st(t.top),horizon:new st(t.horizon),bottom:new st(t.bottom),sun:new st(t.sun),hemiSky:new st(t.hemiSky),hemiGround:new st(t.hemiGround),ambient:new st(t.ambient),cloudLight:new st(t.cloudLight),cloudShadow:new st(t.cloudShadow),fog:new st(t.fog),sunDir:t.sunDir.clone(),moonDir:t.moonDir.clone(),sunIntensity:t.sunIntensity*e.sunMul,sunVisible:t.sunVisible,hemiIntensity:t.hemiIntensity*(.78+.22*Math.min(1,e.sunMul+.2)),ambientIntensity:t.ambientIntensity*(.8+.2*Math.min(1,e.sunMul+.25)),cloudCover:ye(t.cloudCover+e.cloudAdd,.02,.98),stars:t.stars,moon:t.moon,exposure:t.exposure,fogDensity:t.fogDensity*e.fogMul,precip:e.precip,snowOnlyNorth:e.snowOnlyNorth}}setTime(t){aa[t]&&(this.timePreset=t,this._apply())}setWeather(t){Kc[t]&&(this.weatherPreset=t,this._apply())}_apply(){const t=this._targetState();this._current=t,this.sunDir.copy(t.sunDir),this.moonDir.copy(t.moonDir),this.sun.intensity=t.sunIntensity,this.sun.color.copy(t.sun),this.hemi.intensity=t.hemiIntensity,this.hemi.color.copy(t.hemiSky),this.hemi.groundColor.copy(t.hemiGround),this.ambient.intensity=t.ambientIntensity,this.ambient.color.copy(t.ambient),this.fog.color.copy(t.fog),this.fog.density=t.fogDensity,this.fogDensity=t.fogDensity,this.exposure=t.exposure,this.renderer.toneMappingExposure=t.exposure,this._writeUniforms()}_writeUniforms(){const t=this._current,e=this.uniforms;e.uTop.value.copy(t.top),e.uHorizon.value.copy(t.horizon),e.uBottom.value.copy(t.bottom),e.uSunDir.value.copy(t.sunDir),e.uMoonDir.value.copy(t.moonDir),e.uSunColor.value.copy(t.sun),e.uCloudLight.value.copy(t.cloudLight),e.uCloudShadow.value.copy(t.cloudShadow),e.uCloudCover.value=t.cloudCover,e.uStars.value=t.stars,e.uMoon.value=t.moon,e.uSunVisible.value=t.sunVisible,this.snow.material.opacity=.3+.5*t.precip}update(t,e,n=0){const i=this._current;this.time+=t,this.uniforms.uTime.value=this.time,this.sky.position.copy(e.position);const r=i.sunVisible>.5?i.sunDir:i.moonDir;this.sun.position.copy(r).multiplyScalar(280),this.sun.target.position.set(0,2,0),this.sun.target.updateMatrixWorld(),this.sun.shadow.camera.updateProjectionMatrix();const o=i.precip>.01&&(!i.snowOnlyNorth||n<380);if(this.snow.visible=o,o){const a=this.snow.geometry.attributes.position,c=a.array,l=2.2+1.6*Math.sin(this.time*.17);for(let h=0;h<this.snowCount;h++){const d=h*3;c[d]+=(l+Math.sin(this.time*.9+h*.17)*.55)*t,c[d+1]-=(1.7+h%9*.11)*t*(.6+i.precip),c[d+2]+=Math.cos(this.time*.7+h*.11)*.4*t,c[d+1]<-16&&(c[d]=(Math.random()-.5)*this.snowBox.x,c[d+1]=this.snowBox.y,c[d+2]=(Math.random()-.5)*this.snowBox.z),c[d]>this.snowBox.x/2&&(c[d]-=this.snowBox.x),c[d]<-this.snowBox.x/2&&(c[d]+=this.snowBox.x),c[d+2]>this.snowBox.z/2&&(c[d+2]-=this.snowBox.z),c[d+2]<-this.snowBox.z/2&&(c[d+2]+=this.snowBox.z)}a.needsUpdate=!0,this.snow.position.set(e.position.x,e.position.y-8,e.position.z)}}fogUniforms(){const t=this._current,e=t.sun.clone().multiplyScalar(t.sunIntensity/3.2);return{sunDir:e&&(t.sunVisible>.5?t.sunDir:t.moonDir),sunColor:e,skyColor:t.horizon.clone().lerp(t.top,.35),fogColor:t.fog,fogDensity:t.fogDensity}}}const ls=new I;function an(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;ls.copy(t),ls[n]=0,ls.normalize();const l=.5*o/(o+a),h=1-ls.angleTo(s)/c;return Math.sign(ls[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Ia extends Mt{constructor(t=1,e=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new I,l=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,_=new I,m=.5/o;for(let f=0,v=0;f<d.length;f+=3,v+=2)switch(c.fromArray(d,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[f+0]=h.x*Math.sign(c.x)+l.x*r,d[f+1]=h.y*Math.sign(c.y)+l.y*r,d[f+2]=h.z*Math.sign(c.z)+l.z*r,p[f+0]=l.x,p[f+1]=l.y,p[f+2]=l.z,Math.floor(f/g)){case 0:_.set(1,0,0),u[v+0]=an(_,l,"z","y",r,n),u[v+1]=1-an(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),u[v+0]=1-an(_,l,"z","y",r,n),u[v+1]=1-an(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),u[v+0]=1-an(_,l,"x","z",r,t),u[v+1]=an(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),u[v+0]=1-an(_,l,"x","z",r,t),u[v+1]=1-an(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),u[v+0]=1-an(_,l,"x","y",r,t),u[v+1]=1-an(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),u[v+0]=an(_,l,"x","y",r,t),u[v+1]=1-an(_,l,"y","x",r,e);break}}static fromJSON(t){return new Ia(t.width,t.height,t.depth,t.segments,t.radius)}}const Yi=Math.PI,xr={vl80:{id:"vl80",name:"ВЛ80С",subtitle:"Электровоз переменного тока · 2 секции",description:"Рабочая лошадка Октябрьской железной дороги. Две секции, восемь осей, зелёная ливрея и пассажирский состав из восьми вагонов.",specs:["8 вагонов","до 110 км/ч","25 кВ · 50 Гц"],cars:8,color:"#3d6a4f",leadLength:19,maxSpeed:110,mass:184,power:6520},ep20:{id:"ep20",name:"ЭП20",subtitle:"Пассажирский электровоз · 1 секция",description:"Современный скоростной электровоз с асинхронным приводом. Белый корпус, красная полоса и восемь пассажирских вагонов.",specs:["8 вагонов","до 160 км/ч","25 кВ · 50 Гц"],cars:8,color:"#d9d7d1",leadLength:22,maxSpeed:160,mass:135,power:7200},lastochka:{id:"lastochka",name:"Ласточка",subtitle:"Электропоезд ЭС2Г · 5 вагонов",description:"Скоростной электропоезд «Ласточка». Аэродинамичный нос, просторный салон и плавный ход — идеален для северного экспресса.",specs:["5 вагонов","до 160 км/ч","25 кВ · 50 Гц"],cars:5,color:"#e8e5df",leadLength:24.5,maxSpeed:160,mass:270,power:6800}};function Qt(s,t=.5,e=.05,n={}){return new gt({color:s,roughness:t,metalness:e,...n})}function ng(s){const t={dark:Qt("#202628",.75,.15),darkSoft:Qt("#32393b",.9,.05),steel:Qt("#767b78",.35,.75),wheel:Qt("#2b2e2e",.65,.35),glass:Qt("#2f4d55",.14,.3,{transparent:!0,opacity:.34}),cabGlass:Qt("#b7d2d8",.08,.1,{transparent:!0,opacity:.08}),glassLight:Qt("#20383f",.12,.35,{transparent:!0,opacity:.55}),red:Qt("#b92a32",.48,.08),redDark:Qt("#7e1c23",.6,.08),cream:Qt("#e8dfc7",.62,.02),white:Qt("#e9e7e1",.4,.04),roof:Qt("#777b78",.75,.08),roofDark:Qt("#3e4443",.8,.1),headlight:new gt({color:"#fff4d5",emissive:"#ffd794",emissiveIntensity:3.2,roughness:.2}),taillight:new gt({color:"#ff4438",emissive:"#ff180d",emissiveIntensity:2.4,roughness:.2}),interiorWall:Qt("#c9bda7",.9,0),interiorWallLight:Qt("#ded5c2",.9,0),floor:Qt("#5c4f43",.95,0),seat:Qt("#30485a",.92,0),seatHead:Qt("#e6e1d7",.92,0),wood:Qt("#7d5d40",.8,0),screen:new gt({color:"#0d262b",emissive:"#3b9aa4",emissiveIntensity:1.3,roughness:.3}),warm:new gt({color:"#fff0c7",emissive:"#ffd18a",emissiveIntensity:1.4,roughness:.4}),cab:Qt("#aeb3ad",.65,.04)};return s==="vl80"?(t.body=Qt("#37654d",.45,.08),t.bodyDark=Qt("#274b39",.6,.06),t.stripe=Qt("#e3d9bc",.58,.02),t.accent=Qt("#b12d2e",.5,.05),t.skirt=Qt("#2a2e2c",.8,.1)):s==="ep20"?(t.body=Qt("#e4e3df",.32,.06),t.bodyDark=Qt("#bfc0bb",.55,.06),t.stripe=Qt("#bd2932",.4,.04),t.accent=Qt("#31383a",.55,.15),t.skirt=Qt("#4a4f50",.7,.15)):(t.body=Qt("#e8e6e0",.28,.05),t.bodyDark=Qt("#c5c7c3",.55,.05),t.stripe=Qt("#d21f2b",.35,.03),t.accent=Qt("#282f31",.5,.2),t.skirt=Qt("#5a5f5e",.7,.15)),t}function j(s,t,e,n,i,r,o,a=0,c=0,l=0){const h=new Mt(t,e,n);return a&&h.rotateX(a),c&&h.rotateY(c),l&&h.rotateZ(l),h.translate(i,r,o),s.push(h),h}function Ne(s,t,e,n,i,r,o,a="y",c=10,l=null){const h=new mn(t,e,n,c);return a==="x"&&h.rotateZ(Yi/2),a==="z"&&h.rotateX(Yi/2),h.translate(i,r,o),s.push(h),h}function Er(s,t,e,n,i,r,o,a,c=2){const l=new Ia(t,e,n,c,i);return l.translate(r,o,a),s.push(l),l}function Zc(s,t,e,n){const i=new I().subVectors(e,t),r=i.length();if(r<.001)return;const o=new Mt(n,n,r),a=new I().addVectors(t,e).multiplyScalar(.5),c=new fi().setFromUnitVectors(new I(0,0,1),i.normalize());o.applyQuaternion(c),o.translate(a.x,a.y,a.z),s.push(o)}function wt(s,t,e=!0,n=!0){if(!s.length)return null;const i=Un(s,!1);if(!i)return null;const r=new at(i,t);return r.castShadow=e,r.receiveShadow=n,r}function Tr(s,t,e=.46,n=2){const i=new $t,r=[],o=[],a=[],c=[-(t/2-3.1),t/2-3.1];for(const p of c){j(r,2.55,.35,3.1,0,.78,p),j(r,2.15,.45,.5,0,.92,p-1),j(r,2.15,.45,.5,0,.92,p+1);for(const u of[-1,1]){j(o,.12,.65,2.9,u*1.18,.7,p);for(let g=0;g<n;g++){const _=p+(g-(n-1)/2)*2.05;Ne(a,e,e,.16,u*.8,e,_,"x",14),Ne(o,e*.56,e*.56,.17,u*.8,e,_,"x",12),Ne(o,.1,.1,2,0,e,_,"x",8)}}}const l=wt(r,s.darkSoft,!0,!0),h=wt(o,s.steel,!0,!0),d=wt(a,s.wheel,!0,!0);return l&&i.add(l),h&&i.add(h),d&&i.add(d),i}function Ms(s,t,e,n,i=1){const r=new $t,o=[],a=[];j(o,1.5,.1,.9,t,e+.05,n);for(const h of[-1,1])j(o,.1,.45,.35,t+h*.55,e+.28,n-.2*i),Zc(a,new I(t+h*.48,e+.32,n-.15*i),new I(t+h*.28,e+1.55,n+.25*i),.065),Zc(a,new I(t+h*.28,e+1.55,n+.25*i),new I(t+h*.42,e+2.75,n-.1*i),.055);j(a,1.45,.055,.12,t,e+2.78,n-.1*i),j(a,1.9,.04,.08,t,e+2.9,n-.1*i);const c=wt(o,s.dark,!0,!1),l=wt(a,s.steel,!0,!1);return c&&r.add(c),l&&r.add(l),r}function Mr(s,t,e,n,i,r=1.05,o=2,a=3.2){const c=Math.max(2,Math.floor((e-a*2)/o)),l=o*.68;for(let h=0;h<c;h++){const d=-e/2+a+(h+.5)*o;j(s,.035,r,l,i,n,d)}}function La(s,t=""){return vr(s,{width:768,height:180,fontSize:92,subtext:t,background:"#142b31",accent:"#c8a24c",color:"#f3f0e6"})}function ig(s,t,e,n,i,r,o,a=0,c=2.4,l=.55){const h=La(e,n),d=new at(new je(c,l),new ln({map:h,side:Re,toneMapped:!1}));return d.position.set(i,r,o),d.rotation.y=a,s.add(d),d}function $i(s,t,e,n=1.65,i=1,r=3){for(let o=0;o<r;o++){const a=r===3?(o-1)*i:(o-.5)*i;Ne(s,.13,.13,.07,a,n+(o===1&&r===3?.5:0),e,"z",12)}}function Jc({caption:s,value:t,unit:e,sub:n="",accent:i="#6fe6dd"}){const r=document.createElement("canvas");r.width=512,r.height=256;const o=r.getContext("2d"),a=o.createLinearGradient(0,0,0,256);a.addColorStop(0,"#0d2228"),a.addColorStop(1,"#061116"),o.fillStyle=a,o.fillRect(0,0,512,256),o.strokeStyle="rgba(111,230,221,.28)",o.lineWidth=6,o.strokeRect(10,10,492,236),o.fillStyle="rgba(111,230,221,.75)",o.font='600 25px "Manrope", sans-serif',o.textAlign="left",o.textBaseline="middle",o.fillText(s.toUpperCase(),30,42),o.fillStyle=i,o.font='700 112px "JetBrains Mono", monospace',o.textAlign="center",o.fillText(t,232,128),o.font='600 34px "Manrope", sans-serif',o.textAlign="left",o.fillStyle="rgba(217,245,242,.8)",o.fillText(e,362,150),o.strokeStyle="rgba(111,230,221,.22)",o.lineWidth=3,o.beginPath(),o.moveTo(28,196),o.lineTo(484,196),o.stroke(),o.fillStyle="rgba(217,245,242,.72)",o.font='600 24px "Manrope", sans-serif',o.textAlign="left",o.fillText(n.toUpperCase(),30,224);const c=new xs(r);return c.colorSpace=Oe,c.anisotropy=4,c}function sg(s,t,e,n){for(let i=-e/2+4;i<=e/2-4;i+=4.2){const r=new at(new Mt(.5,.03,1.6),t.warm);r.position.set(0,n-.06,i),s.add(r)}}function Gl(s,t,e,n,i){const c=new at(new Mt(2.85,.08,e-.6),t.floor);c.position.y=1.1,c.receiveShadow=!0,s.add(c);const l=new at(new Mt(2.85,.08,e-.6),t.interiorWallLight);l.position.y=3.75,s.add(l);const h=[],d=[];for(const y of[-1,1])j(h,.08,1,e-.8,y*2.85/2,1.1+.55,0),j(d,.08,.45,e-.8,y*2.85/2,3.75-.3,0);const p=wt(h,t.interiorWall,!1,!0),u=wt(d,t.interiorWallLight,!1,!0);p&&s.add(p),u&&s.add(u);for(const y of[-1,1]){const R=new at(new Mt(.02,1.05,e-5.2),t.glassLight);R.position.set(y*(2.85/2-.02),2.75,0),s.add(R);for(let D=-e/2+3.3;D<=e/2-3.3;D+=2.1){const k=new at(new Mt(.05,1.12,.07),t.dark);k.position.set(y*(2.85/2-.01),2.75,D),s.add(k)}}const g=[],_=[],m=Math.floor((e-6)/1.45);for(let y=0;y<m;y++){const R=-e/2+3.2+y*1.45;for(const D of[-1,1]){const k=D*1.02;j(g,.72,.15,.62,k,1.52,R),j(g,.72,.75,.16,k,1.88,R-.24,-.1),j(g,.12,.45,.12,k-D*.25,1.32,R+.22),j(_,.5,.34,.1,k,2.22,R-.27,-.1)}}const f=wt(g,t.seat,!0,!0),v=wt(_,t.seatHead,!1,!0);f&&s.add(f),v&&s.add(v);const x=[];for(const y of[-1,1])j(x,.45,.05,e-7.5,y*1.15,3.35,0),j(x,.04,.45,.04,y*1.3,3.12,-e/2+4),j(x,.04,.45,.04,y*1.3,3.12,e/2-4);const M=wt(x,t.darkSoft,!1,!0);M&&s.add(M);const w=[];for(const y of[-1,1])j(w,2.1,2.65,.08,.36,2.42,y*(e/2-2.8)),j(w,.08,2.65,.08,-.7,2.42,y*(e/2-2.8)),j(w,.75,2.1,.06,.85,2.1,y*(e/2-2.75));const E=wt(w,t.interiorWall,!1,!0);E&&s.add(E);const A=new at(new Mt(1,2.4,1.6),t.interiorWall);A.position.set(-1,2.3,-e/2+2.2),s.add(A);const P=new at(new Mt(.04,1.9,.7),t.wood);P.position.set(-.48,2.1,-e/2+2.2),s.add(P),sg(s,t,e,3.75);const S=new at(new Mt(.82,.02,e-6),t.redDark);S.position.set(0,1.1+.05,0),s.add(S)}function ji(s,t,e,n,i=1){const r=i*(e/2-.35),o=i,a=new $t,c=1.12,l=3.86,h=2.8,d=Nt=>r-o*Nt,p=new I(.3,2.99,d(2.3)),u=new at(new Mt(h,.08,4.1),t.floor);u.position.set(0,c,d(2.05)),u.receiveShadow=!0,a.add(u);const g=new at(new Mt(h,.07,4.1),t.interiorWallLight);g.position.set(0,l,d(2.05)),a.add(g);const _=[],m=[];for(const Nt of[-1,1]){const It=Nt*(h/2);j(_,.08,1.38,4.1,It,1.81,d(2.05)),j(_,.08,.3,4.1,It,3.71,d(2.05)),j(_,.08,2.74,.42,It,2.51,d(.21)),j(_,.08,2.74,.2,It,2.51,d(2.52)),j(_,.08,2.74,1.18,It,2.51,d(3.21)),j(_,.08,2.74,.3,It,2.51,d(3.95)),j(m,.12,.07,2.02,Nt*(h/2-.02),2.48,d(1.42)),j(m,.12,.07,2.02,Nt*(h/2-.02),3.58,d(1.42)),j(m,.12,1.1,.07,Nt*(h/2-.02),3.03,d(.42)),j(m,.12,1.1,.07,Nt*(h/2-.02),3.03,d(2.42)),j(m,.06,.22,.1,Nt*(h/2-.07),2.4,d(3.2)),j(m,.045,.04,.4,Nt*(h/2-.08),2.34,d(3.24))}for(const Nt of[-1,1]){const It=new at(new Mt(.025,1.04,1.94),t.cabGlass);It.position.set(Nt*(h/2-.01),3.03,d(1.42)),a.add(It)}const f=wt(_,t.cab,!1,!0);f&&a.add(f);const v=wt(m,t.darkSoft,!1,!0);v&&a.add(v);const x=[];j(x,h,.24,.14,0,3.72,d(.04)),j(x,h,.2,.14,0,2.44,d(.04)),j(x,.2,2.72,.14,-1.3,2.51,d(.04)),j(x,.2,2.72,.14,1.3,2.51,d(.04)),j(x,.055,1.12,.1,0,3.12,d(.015));const M=wt(x,t.cab,!1,!0);M&&a.add(M);const w=new at(new Mt(2.34,.11,.34),t.darkSoft);w.position.set(0,3.58,d(.24)),w.rotation.x=-o*.16,a.add(w);const E=new at(new Mt(2.36,1.08,.025),t.cabGlass);E.position.set(0,3.08,d(0)),a.add(E);const A=new at(new Mt(2.56,.46,.78),t.darkSoft);A.position.set(0,2.17,d(.56)),A.rotation.x=o*.06,a.add(A);const P=new at(new Mt(2.42,.075,.55),t.dark);P.position.set(0,2.385,d(.68)),a.add(P);const S=new at(new Mt(2.5,.78,.34),t.cab);S.position.set(0,1.66,d(.18)),a.add(S);for(const Nt of[-1,1]){const It=new at(new Mt(.34,.12,.04),t.dark);It.position.set(Nt*.94,2.26,d(.93)),a.add(It)}const y=[];j(y,.9,.44,.26,.3,2.59,d(.9),0,0,0),j(y,.62,.36,.24,-.56,2.57,d(.92));const R=wt(y,t.dark,!1,!0);R&&a.add(R);const D=Jc({caption:"КЛУБ-У · СКОРОСТЬ",value:"0",unit:"КМ/Ч",sub:"25 КВ · 50 ГЦ · ПИТАНИЕ НОРМА",accent:"#7af2e4"}),k=new at(new je(.72,.36),new ln({map:D,toneMapped:!1,side:Re}));k.position.set(.3,2.66,d(.75)),k.lookAt(p),a.add(k);const W=Jc({caption:"СИГНАЛЫ · МАРШРУТ",value:"0",unit:"КМ/Ч",sub:"ВПЕРЁД · ХОЛОСТОЙ ХОД",accent:"#ffd07c"}),U=new at(new je(.5,.27),new ln({map:W,toneMapped:!1,side:Re}));U.position.set(-.56,2.64,d(.79)),U.lookAt(p),a.add(U);const z=[];for(let Nt=0;Nt<6;Nt++)Ne(z,.022,.022,.025,.72+Nt*.075,2.43,d(.95),"z",8);const X=wt(z,t.headlight,!1,!1);X&&a.add(X);const B=[],J=[];Ne(B,.03,.045,.52,-.93,2.54,d(1.02),"y",8),Ne(B,.022,.035,.42,-.72,2.5,d(1.05),"y",8),Ne(B,.024,.036,.36,.99,2.48,d(1.04),"y",8),j(J,.085,.085,.3,-.93,2.8,d(1.2)),j(J,.075,.075,.26,-.72,2.72,d(1.19)),j(J,.08,.08,.22,.99,2.66,d(1.17));const ct=wt(B,t.steel,!1,!1);ct&&a.add(ct);const vt=wt(J,t.dark,!1,!1);vt&&a.add(vt);for(const Nt of[.3,-.72]){const It=new at(new Mt(.58,.13,.62),t.seat);It.position.set(Nt,1.64,d(3.05)),a.add(It);const Y=new at(new Mt(.6,.86,.14),t.seat);Y.position.set(Nt,2.02,d(3.36)),Y.rotation.x=-.12*o,a.add(Y);const Z=new at(new Mt(.34,.26,.12),t.seat);Z.position.set(Nt,2.52,d(3.45)),a.add(Z)}const Lt=new at(new Mt(.9,.035,.34),t.warm);Lt.position.set(.1,l-.055,d(1.75)),a.add(Lt);const Vt=new at(new Mt(.34,.03,.44),t.warm);return Vt.position.set(0,l-.055,d(.55)),a.add(Vt),a.userData.cabPosition=p.clone(),a.userData.frontZ=r,a.userData.interiorRoot=!0,s.add(a),a}function Vl(s,t,e){const r=new at(new Mt(2.5,.07,e-4.5),t.darkSoft);r.position.set(0,1.08,0),s.add(r);const o=new at(new Mt(2.5,.06,e-4.5),t.darkSoft);o.position.set(0,3.78,0),s.add(o);const a=[];for(const l of[-1,1]){j(a,.42,2.2,e-6.5,l*1.12,2.2,0),j(a,.46,.12,e-6.5,l*1.12,3.25,0);for(let h=-e/2+4;h<e/2-3;h+=1.5)j(a,.03,.55,.5,l*.9,2.8,h)}const c=wt(a,t.cab,!1,!0);c&&s.add(c);for(let l=-e/2+5;l<=e/2-4;l+=4.5){const h=new at(new Mt(.35,.03,1.2),t.warm);h.position.set(0,3.78-.05,l),s.add(h)}}function Qc(s,t,e,n,i=!0){const r=new $t,o=[],a=[],c=[],l=[],h=[],d=[],p=[],u=[],g=[],_=[],m=[],f=t/2;Er(o,3.04,2.72,t-.7,.16,0,2.55,0),j(a,3.02,.55,t-.9,0,1.2,0),j(c,3.06,.52,t-1.1,0,3.45,0),j(u,2.86,.22,t-1.1,0,3.98,0),j(l,2.8,.42,t-1,0,1.05,0),j(p,2.6,.16,t-1,0,.9,0),j(o,3,2.7,.25,0,2.55,f-.22),j(o,3,2.7,.25,0,2.55,-f+.22),j(c,3.02,.5,.28,0,3.45,f-.22),j(c,3.02,.5,.28,0,3.45,-f+.22),j(p,2.4,.3,.4,0,1.05,f+.04),j(p,2.4,.3,.4,0,1.05,-f-.04);for(const U of[-1,1]){for(const z of[-.66,.66])j(h,.95,.88,.04,z,3.24,U*(f+.015),0,0,0);j(h,.03,.7,.9,-1.5,3,U*(f-.85)),j(h,.03,.7,.9,1.5,3,U*(f-.85))}Mr(h,s,t,3.28,1.535,.72,2.3,3);for(const U of[-1,1])for(let z=-t/2+4;z<t/2-4;z+=2.1)j(p,.035,.58,1.15,U*1.536,2.45,z);for(const U of[-1,1])j(d,.02,.3,1.6,U*1.55,2.92,-1),j(d,.02,.3,1.6,U*1.55,2.92,3.8);for(const U of[-1,1]){j(g,2.9,.3,.2,0,.92,U*(f+.12));for(const z of[-.85,.85])Ne(d,.18,.18,.3,z,.98,U*(f+.32),"z",10),Ne(p,.24,.24,.12,z,.98,U*(f+.43),"z",10);j(d,.18,.18,.7,0,.8,U*(f+.35))}$i(_,s,f+.3,1.7,1,3),$i(m,s,-f-.3,1.7,1,3);for(const U of[-1.02,1.02])Ne(p,.18,.18,.1,U,3.28,f+.1,"z",10);for(let U=-t/2+4;U<=t/2-4;U+=3.1)j(p,.8,.16,1.1,0,4.14,U);for(const U of[-.7,.7])Ne(d,.1,.13,.55,U,4.38,-t/2+4.2,"y",8);const v=wt(o,s.body),x=wt(a,s.bodyDark),M=wt(c,s.stripe),w=wt(l,s.skirt),E=wt(h,s.glass,!1,!1),A=wt(d,s.steel),P=wt(p,s.dark),S=wt(u,s.roof),y=wt(g,s.accent),R=wt(_,s.headlight,!1,!1),D=wt(m,s.taillight,!1,!1);[v,x,M,w,E,A,P,S,y,R,D].forEach(U=>U&&r.add(U)),r.add(Tr(s,t,.625,2)),r.add(Ms(s,0,4.22,3.8,1)),e&&(ji(r,s,t,"vl80",1),ji(r,s,t,"vl80",-1),Vl(r,s,t));const k=La("ВЛ80С-1247","ОКТЯБРЬСКАЯ ЖЕЛЕЗНАЯ ДОРОГА"),W=new ln({map:k,side:Re,toneMapped:!1});for(const U of[-1,1]){const z=new at(new je(2.2,.5),W);z.position.set(U*1.56,2.3,-t/2+2.4),z.rotation.y=U>0?Yi/2:-Yi/2,r.add(z)}return r}function rg(s,t,e){const n=new $t,i=[],r=[],o=[],a=[],c=[],l=[],h=[],d=[],p=[],u=[],g=[],_=t/2;Er(i,3.06,2.8,t-.8,.28,0,2.55,0),j(r,3.02,.5,t-1,0,1.2,0),j(o,3.08,.28,t-1.1,0,2.1,0),j(o,3.08,.16,t-1.1,0,3.4,0),j(d,2.9,.22,t-1.2,0,4.02,0),j(a,2.85,.4,t-1,0,1.05,0);for(const R of[-1,1]){j(i,2.98,2.4,.2,0,2.35,R*(_-.22)),j(i,2.92,1,.3,0,3,R*(_+.02)),j(h,2.55,.34,.35,0,1,R*(_+.12));for(const D of[-.68,.68])j(c,.98,.82,.035,D,3.28,R*(_+.17),0,0,0);j(c,.03,.6,.8,-1.5,3,R*(_-.95)),j(c,.03,.6,.8,1.5,3,R*(_-.95)),j(p,2.9,.3,.2,0,.9,R*(_+.18));for(const D of[-.86,.86])Ne(l,.17,.17,.28,D,.95,R*(_+.35),"z",10),Ne(h,.22,.22,.1,D,.95,R*(_+.46),"z",10);j(l,.17,.17,.65,0,.78,R*(_+.38))}Mr(c,s,t,3.3,1.54,.7,2.4,3.6),$i(u,s,_+.38,1.7,1,3),$i(g,s,-_-.38,1.7,1,3);for(const R of[-1,1])for(let D=-t/2+5;D<t/2-4;D+=2.8)j(h,.03,.36,1.5,R*1.545,2.55,D);for(let R=-t/2+5;R<=t/2-5;R+=3)j(h,.7,.13,.9,0,4.15,R);n.add(Tr(s,t,.625,2)),n.add(Ms(s,0,4.24,1.5,1)),n.add(Ms(s,0,4.24,-3.5,-1));const m=wt(i,s.body),f=wt(r,s.bodyDark),v=wt(o,s.stripe),x=wt(a,s.skirt),M=wt(c,s.glass,!1,!1),w=wt(l,s.steel),E=wt(h,s.dark),A=wt(d,s.roof),P=wt(p,s.accent),S=wt(u,s.headlight,!1,!1),y=wt(g,s.taillight,!1,!1);return[m,f,v,x,M,w,E,A,P,S,y].forEach(R=>R&&n.add(R)),e&&(ji(n,s,t,"ep20",1),ji(n,s,t,"ep20",-1),Vl(n,s,t)),n}function og(s,t,e,n,i){const r=new $t,o=[],a=[],c=[],l=[],h=[],d=[],p=[],u=[],g=[],_=[],m=t/2;Er(o,3.1,2.9,t-.7,.36,0,2.58,0),j(a,3.06,.52,t-.9,0,1.22,0),j(l,2.9,.42,t-1,0,1.02,0),j(u,2.85,.2,t-1.1,0,4.08,0),j(c,3.12,.14,t-1.1,0,2.26,0);for(const D of[-1,1])j(p,.04,.78,t-5.4,D*1.555,3.18,0),j(h,.03,.62,t-6.2,D*1.57,3.2,0);Mr(h,s,t,3.2,1.555,.62,2,3),Mr(c,s,t,1.62,1.556,.2,2,3);for(const D of[-1,1])for(const k of[-1,1])j(p,.03,1.9,.95,k*1.56,2.2,D*(m-2.4)),j(h,.02,.7,.62,k*1.575,2.75,D*(m-2.4));if(n||i){const D=n?1:-1,k=new Vn(1,20,10);k.scale(1.52,1.38,2.8),k.translate(0,2.65,D*(m-.55)),o.push(k),j(p,2.75,.72,.3,0,3.18,D*(m+1.2)),j(h,2.4,.78,.06,0,3.2,D*(m+1.48)),j(c,2.4,.16,.12,0,2.25,D*(m+1.5)),j(red,2.6,.26,.2,0,.9,D*(m+1.45));for(const W of[-.78,.78])Ne(d,.16,.16,.3,W,.95,D*(m+1.62),"z",10),Ne(p,.22,.22,.1,W,.95,D*(m+1.73),"z",10);j(d,.16,.16,.6,0,.78,D*(m+1.65)),$i(g,s,D*(m+1.73),1.7,.9,2),$i(_,s,D*(m+1.73),1.2,.9,2),n&&ig(r,s,"МОСКВА","ЛАСТОЧКА · 816",0,2.65,m+1.51,0,2.6,.52)}r.add(Tr(s,t,.43,2)),!n&&!i?r.add(Ms(s,0,4.27,.5,1)):!n&&i&&r.add(Ms(s,0,4.27,-2.5,-1));const f=wt(o,s.body),v=wt(a,s.bodyDark),x=wt(c,s.stripe),M=wt(l,s.skirt),w=wt(h,s.glass,!1,!1),E=wt(d,s.steel),A=wt(p,s.dark),P=wt(u,s.roof),S=wt(red,s.accent),y=wt(g,s.headlight,!1,!1),R=wt(_,s.taillight,!1,!1);return[f,v,x,M,w,E,A,P,S,y,R].forEach(D=>D&&r.add(D)),e&&(Gl(r,s,t),n&&ji(r,s,t,"lastochka",1),i&&ji(r,s,t,"lastochka",-1)),r}function tl(s,t,e,n,i){const r=new $t,o=[],a=[],c=[],l=[],h=[],d=[],p=[],u=[],g=t/2;Er(o,3.05,2.8,t-.55,.2,0,2.58,0),j(a,3.02,.55,t-.9,0,1.2,0),j(c,3.08,.2,t-1,0,2.28,0),j(c,3.08,.08,t-1,0,3.48,0),j(u,2.85,.23,t-1.2,0,4.03,0),j(l,2.9,.42,t-1,0,1.04,0),j(p,2.75,.12,t-1,0,.88,0);for(const A of[-1,1]){j(h,.03,1,t-6.4,A*1.545,3,0);for(let P=-t/2+4;P<=t/2-4;P+=2)j(p,.035,1.1,.07,A*1.55,3,P)}for(const A of[-1,1]){for(const P of[-1,1])j(a,.04,2,1.05,P*1.55,2.22,A*(g-2.35)),j(h,.02,.72,.68,P*1.57,2.72,A*(g-2.35)),j(d,.05,.9,.05,P*1.58,1.75,A*(g-2.9));j(p,1.6,2.4,.55,0,2.2,A*(g+.18)),j(p,.65,.7,.12,0,1.2,A*(g+.5)),j(d,.16,.16,.6,0,.8,A*(g+.5)),Ne(d,.17,.17,.26,-.82,.96,A*(g+.4),"z",8),Ne(d,.17,.17,.26,.82,.96,A*(g+.4),"z",8)}for(let A=-t/2+4;A<=t/2-4;A+=3)j(p,.75,.12,.9,0,4.18,A);const _=wt(o,s.body),m=wt(a,s.bodyDark),f=wt(c,s.stripe),v=wt(l,s.skirt),x=wt(h,s.glass,!1,!1),M=wt(d,s.steel),w=wt(p,s.dark),E=wt(u,s.roof);if([_,m,f,v,x,M,w,E].forEach(A=>A&&r.add(A)),r.add(Tr(s,t,.46,2)),e&&Gl(r,s,t),i!=null){const A=La(`ВАГОН ${String(i+1).padStart(2,"0")}`,"МУРМАНСК — МОСКВА"),P=new ln({map:A,side:Re,toneMapped:!1});for(const S of[-1,1]){const y=new at(new je(1.7,.4),P);y.position.set(S*1.56,2.05,-t/2+4),y.rotation.y=S>0?Yi/2:-Yi/2,r.add(y)}}return r}function mo(s,t,e,n){const i=[];for(const r of[-1,1])for(const o of[-1,1]){const a=o*(e/2-2.35),c=new $t,l=new at(new Mt(.06,2.1,1.05),t.bodyDark);l.position.y=2.2,c.add(l);const h=new at(new Mt(.02,.7,.68),t.glass);h.position.set(r*.04,2.7,0),c.add(h);const d=new at(new Mt(.05,.05,1.2),t.steel);d.position.set(r*.06,3.3,0),c.add(d),c.position.set(r*1.56,0,a),s.add(c);const p=new at(new je(1.02,2.06),new ln({color:"#080d0e",side:Re}));p.position.set(r*1.545,2.2,a),p.rotation.y=r>0?Math.PI/2:-Math.PI/2,s.add(p),i.push({group:c,side:r,end:o,z:a,carIndex:n,closedX:r*1.56,closedZ:a,openZ:a-o*1.04,open:!1})}return i}function ag(s,{player:t=!0}={}){const e=xr[s],n=ng(s),i=new $t,r=[],o=[];let a=0,c=null,l=null;const h=(p,u,g,_={})=>{const m={group:p,length:u,kind:g,index:r.length,offset:a+u/2,interior:!!_.interior,cab:_.cab||null,..._};return p.userData.car=m,p.position.z=-m.offset,p.position.y=0,i.add(p),r.push(m),a+=u+.55,m};if(s==="vl80"){const u=Qc(n,19,t,0,!0);c=h(u,19,"loco",{interior:t,cab:u.children.find(f=>f.userData.cabPosition)?.userData.cabPosition||new I(.3,2.99,19/2-2.65)});const _=Qc(n,19,t,1,!1);l=h(_,19,"loco",{interior:t,cab:_.children.find(f=>f.userData.cabPosition)?.userData.cabPosition||new I(.3,2.99,19/2-2.65)});for(let f=0;f<e.cars;f++){const v=tl(n,24.5,t,s,f);if(t){const x=mo(v,n,24.5,r.length);o.push(...x)}h(v,24.5,"coach",{interior:t})}}else if(s==="ep20"){const u=rg(n,22,t),g=u.children.find(m=>m.userData.cabPosition)?.userData.cabPosition||new I(.3,2.99,22/2-2.65),_=h(u,22,"loco",{interior:t,cab:g});c=_,l=_;for(let m=0;m<e.cars;m++){const f=tl(n,24.5,t,s,m);t&&o.push(...mo(f,n,24.5,r.length)),h(f,24.5,"coach",{interior:t})}}else for(let u=0;u<e.cars;u++){const g=u===0,_=u===e.cars-1,m=og(n,24.5,t,g,_);t&&o.push(...mo(m,n,24.5,r.length));const f=g?new I(.3,2.99,24.5/2-2.65):null,v=h(m,24.5,g||_?"emuCab":"emu",{interior:t,cab:f});g&&(c=v),_&&(l=v)}const d=a;return i.userData.train={typeId:s,type:e,cars:r,doors:o,leadCar:c,tailCar:l,totalLength:d,maxSpeed:e.maxSpeed,mass:e.mass,power:e.power},i.userData.materials=n,{root:i,cars:r,doors:o,leadCar:c,tailCar:l,totalLength:d,type:e,materials:n}}const ca=Math.PI;function $e(s,t=.7,e=.05,n={}){return new gt({color:s,roughness:t,metalness:e,...n})}function ot(s,t,e,n,i,r,o,a=0,c=0,l=0){const h=new Mt(t,e,n);return a&&h.rotateX(a),c&&h.rotateY(c),l&&h.rotateZ(l),h.translate(i,r,o),s.push(h),h}function ys(s,t,e,n,i,r,o,a="y",c=12){const l=new mn(t,e,n,c);return a==="x"&&l.rotateZ(ca/2),a==="z"&&l.rotateX(ca/2),l.translate(i,r,o),s.push(l),l}function le(s,t,e=!0,n=!0){if(!s.length)return null;const i=Un(s,!1);if(!i)return null;const r=new at(i,t);return r.castShadow=e,r.receiveShadow=n,r}function Wl(s,t,e,n,i=5){const r=new $t,o=[];ys(o,s,s,t,0,0,0,"z",18);const a=le(o,e);a&&r.add(a);const c=[];ys(c,s*.58,s*.58,t+.015,0,0,0,"z",14);for(let h=0;h<i;h++){const d=h/i*ca*2;ot(c,s*.11,s*.92,t+.03,0,0,0,0,0,d)}const l=le(c,n);return l&&r.add(l),r}function cg(){const s={body:$e("#c9d1d4",.34,.42),bodyDark:$e("#8f9a9f",.5,.3),trim:$e("#22292c",.72,.15),glass:$e("#13242d",.12,.35,{transparent:!0,opacity:.86}),tire:$e("#1c1f21",.92,.02),rim:$e("#9aa2a6",.32,.75),chrome:$e("#c4c9cb",.22,.85),head:new gt({color:"#fff6dd",emissive:"#ffd99b",emissiveIntensity:1.6,roughness:.25}),tail:new gt({color:"#b7231f",emissive:"#e2221a",emissiveIntensity:.5,roughness:.3}),hazard:new gt({color:"#ffb03a",emissive:"#ff8a12",emissiveIntensity:.4,roughness:.3}),plate:new gt({color:"#e9e8e2",roughness:.5})},t=new $t;t.name="stalled-car";const e=new $t;t.add(e);const n=[];ot(n,4,.56,1.72,0,.68,0),ot(n,3.9,.2,1.78,0,.46,0),ot(n,1.15,.16,1.62,1.42,.99,0),ot(n,1.35,.16,1.62,-1.3,.99,0);for(const S of[1.28,-1.28])for(const y of[-.86,.86])ot(n,.92,.34,.12,S,.62,y*.97);ot(n,1.95,.08,1.5,-.18,1.58,0);for(const S of[-.77,.77])ot(n,.11,.62,.09,.82,1.28,S,0,0,.32),ot(n,.13,.6,.1,-.42,1.27,S),ot(n,.09,.58,.1,-1.14,1.27,S,0,0,-.3);ot(n,.09,.58,.1,.2,1.27,-.78),ot(n,.09,.58,.1,.2,1.27,.78);for(const S of[-.96,.96])ot(n,.2,.12,.14,.62,1.05,S);for(const S of[-.875,.875])ot(n,.16,.045,.05,.15,.86,S),ot(n,.16,.045,.05,-.62,.86,S),ot(n,3.4,.09,.06,0,.4,S);const i=le(n,s.body);i&&e.add(i);const r=new at(new Mt(1.06,.1,1.6),s.body);r.geometry.translate(.53,0,0),r.position.set(.86,1.01,0),r.castShadow=!0,r.receiveShadow=!0,e.add(r);const o=[];ot(o,.16,.2,1.76,2.03,.52,0),ot(o,.16,.2,1.76,-2.03,.52,0),ot(o,.06,.16,1,2.06,.74,0);for(const S of[-.86,.86])ot(o,1,.1,.08,.02,.34,S);ot(o,.06,.06,1.5,-1.94,.62,0);const a=le(o,s.trim);a&&e.add(a);const c=[];ot(c,.04,.56,1.38,.87,1.29,0,0,0,.3),ot(c,.04,.54,1.36,-1.07,1.28,0,0,0,-.3);for(const S of[-.795,.795])ot(c,.62,.5,.03,.38,1.28,S),ot(c,.56,.5,.03,-.24,1.28,S),ot(c,.52,.5,.03,-.86,1.28,S);const l=le(c,s.glass,!1,!1);l&&e.add(l);const h=[];ot(h,.05,.14,.68,2.055,.82,0),ot(h,.05,.05,.72,2.06,.9,0),ot(h,.05,.05,.72,2.06,.76,0),ot(h,.04,.14,.5,.2,1.02,.79);const d=le(h,s.chrome);d&&e.add(d);const p=[];for(const S of[-.62,.62])ot(p,.07,.18,.34,2.03,.84,S);const u=le(p,s.head,!1,!1);u&&e.add(u);const g=[];for(const S of[-.7,.7])ot(g,.07,.24,.26,-2.03,.86,S);const _=le(g,s.tail,!1,!1);_&&e.add(_);const m=[];for(const S of[2.01,-2.01])for(const y of[-.84,.84])ot(m,.1,.1,.14,S,.68,y);ot(m,.05,.08,.85,0,1.63,0);const f=le(m,s.hazard,!1,!1);f&&e.add(f);const v=[];ot(v,.02,.13,.46,2.09,.54,0),ot(v,.02,.13,.46,-2.09,.62,0);const x=le(v,s.plate,!1,!1);x&&e.add(x);const M=[];for(const S of[-.62,.62])ot(M,1.5,.04,.04,-.2,1.69,S);for(const S of[-.85,-.2,.45])ot(M,.04,.1,1.28,S,1.64,0);ys(M,.012,.02,.7,-1.35,1.98,-.55,"y",6);const w=le(M,s.trim);w&&e.add(w);const E=[];for(const S of[1.28,-1.28])for(const y of[-.82,.82]){const R=Wl(.32,.22,s.tire,s.rim,5);R.position.set(S,.32,y),t.add(R),E.push(R)}const A=[];ot(A,.55,.3,1.45,1.85,.84,0,0,0,-.35),ot(A,.4,.24,1.1,2.05,.66,.05,.2,.15,-.5),ot(A,.5,.2,1.3,1.35,1.12,0,0,0,.55);const P=le(A,s.bodyDark);return P.visible=!1,e.add(P),{group:t,mats:s,wheels:E,deform(S=1){const y=Math.min(1,Math.max(0,S));P.visible=y>.15,r.rotation.z=.36*y,r.position.y=1.01+.06*y,r.position.x=.86-.12*y,r.scale.set(1-.22*y,1,1-.06*y),a.position.x=-.18*y,a.rotation.z=.025*y,l.position.x=-.04*y,l.rotation.y=.03*y,e.rotation.z=-.035*y,e.position.y=-.05*y,E[0].rotation.y=.34*y,E[1].rotation.y=-.28*y},setHazard(S){s.hazard.emissiveIntensity=S?3.4:.4,s.head.emissiveIntensity=S?1.6:.9,s.tail.emissiveIntensity=S?2.2:.4},setBrakeLights(S){s.tail.emissiveIntensity=S?2.6:.4}}}function lg(){const s={white:$e("#e6e4dc",.42,.15),orange:$e("#d97a1f",.5,.12),orangeBright:$e("#f09a2a",.42,.15),dark:$e("#242b2e",.78,.2),steel:$e("#6f7779",.42,.62),glass:$e("#14262e",.12,.4,{transparent:!0,opacity:.86}),tire:$e("#1b1e20",.92,.02),rim:$e("#8f979a",.36,.7),head:new gt({color:"#fff5da",emissive:"#ffe0a4",emissiveIntensity:1.5,roughness:.3}),beacon:new gt({color:"#ffc247",emissive:"#ff9412",emissiveIntensity:.5,roughness:.3})},t=new $t;t.name="tow-truck";const e=[];ot(e,6.1,.32,1.7,0,.78,0),ot(e,.16,.3,2,3.06,.62,0),ot(e,.1,.35,1.4,3.1,.86,0),ot(e,4.15,.16,2.2,-1.05,1.26,0);for(const f of[-1.08,1.08])ot(e,4,.34,.08,-1.08,1.5,f);ot(e,.08,.34,2.2,-3.1,1.5,0);const n=le(e,s.dark),i=[];ot(i,2.05,1.42,2.12,1.92,1.72,0),ot(i,1.72,.56,2.06,1.72,2.6,0),ot(i,1.2,.2,2.1,1.48,2.94,0),ot(i,.34,.92,2.06,3,1.36,0);for(const f of[-1.07,1.07])ot(i,1.25,.94,.05,1.78,1.9,f),ot(i,.95,.42,.06,1.66,2.72,f);const r=le(i,s.white),o=[];for(const f of[-1.075,1.075])ot(o,2.3,.34,.06,1.74,1.18,f),ot(o,1.1,.1,.07,1.72,2.4,f);ot(o,.08,.3,2.1,3.18,1.05,0);for(const f of[-1.14,1.14])for(let v=0;v<6;v++)ot(o,.3,.3,.04,-2.85+v*.68,1.5,f+(f>0?.02:-.02),0,0,v%2?.5:-.5);const a=le(o,s.orangeBright),c=[];ot(c,.05,.68,1.82,2.96,2.28,0,0,0,-.16);for(const f of[-1.085,1.085])ot(c,.86,.54,.03,1.95,2.3,f);ot(c,.05,.5,1.8,.86,2.3,0);const l=le(c,s.glass,!1,!1),h=[];ot(h,.34,1.55,.34,-.35,2,0),ot(h,.22,.22,.22,-.35,2.8,0),ot(h,2.6,.2,.26,-1.35,2.72,0,0,0,.22),ot(h,.2,.5,.7,-2.64,2.44,0);for(const f of[-1.12,1.12])ot(h,.16,.75,.16,-2.55,.72,f),ot(h,.5,.08,.5,-2.55,.36,f);for(const f of[2.35,-2.05])ot(h,1.1,.2,.18,f,1,1.02),ot(h,1.1,.2,.18,f,1,-1.02);const d=le(h,s.steel),p=[];for(const f of[-.72,.72])ot(p,.06,.26,.38,3.19,1.12,f);const u=le(p,s.head,!1,!1),g=[];ot(g,1.1,.17,.3,1.5,3.12,0);const _=le(g,s.beacon,!1,!1);n&&t.add(n),r&&t.add(r),a&&t.add(a),l&&t.add(l),d&&t.add(d),u&&t.add(u),_&&t.add(_);const m=[];for(const f of[2.25,-1.9])for(const v of[-.98,.98]){const x=Wl(.45,.3,s.tire,s.rim,6);x.position.set(f,.45,v),t.add(x),m.push(x)}return{group:t,mats:s,wheels:m,setBeacon(f){s.beacon.emissiveIntensity=f?4.2:.5}}}function hg(){const s=new $t,t=new gt({color:"#ef8a22",roughness:.85,emissive:"#6b3207",emissiveIntensity:.25}),e=new gt({color:"#e9e7df",roughness:.6,emissive:"#83817a",emissiveIntensity:.35}),n=new gt({color:"#2e3a45",roughness:.95}),i=new gt({color:"#d6a487",roughness:.9}),r=new gt({color:"#f2f0e8",roughness:.6}),o=[];ot(o,.2,.8,.24,-.13,.42,0),ot(o,.2,.8,.24,.13,.42,0),ot(o,.22,.16,.34,-.13,.08,.04),ot(o,.22,.16,.34,.13,.08,.04);const a=le(o,n);a&&s.add(a);const c=[];ot(c,.52,.62,.3,0,1.16,0),ot(c,.12,.88,.33,.24,1.16,0),ot(c,.12,.88,.33,-.24,1.16,0);const l=le(c,t);l&&s.add(l);const h=[];ot(h,.54,.07,.025,0,1.02,.16),ot(h,.54,.07,.025,0,1.3,.16),ot(h,.54,.07,.025,0,1.02,-.16),ot(h,.54,.07,.025,0,1.3,-.16);const d=le(h,e,!1,!1);d&&s.add(d);const p=[];ys(p,.135,.15,.3,0,1.68,0,"y",10);const u=le(p,i);u&&s.add(u);const g=[];ys(g,.15,.16,.13,0,1.86,0,"y",10),ot(g,.34,.03,.38,0,1.8,.06);const _=le(g,r);_&&s.add(_);const m=[];ot(m,.15,.62,.17,-.34,1.2,0,0,0,.12);const f=le(m,n);f&&s.add(f);const v=new $t;v.position.set(.3,1.42,0);const x=[];ot(x,.14,.62,.16,.06,.3,0,0,0,-.25),ot(x,.12,.16,.13,.16,.66,0);const M=le(x,n);M&&v.add(M);const w=[];ot(w,.11,.16,.12,.2,.78,0);const E=le(w,i);return E&&v.add(E),v.rotation.z=-.4,s.add(v),{group:s,arm:v,setVisible(A){s.visible=A}}}const dg=[18,408,874,1458,1985],ug=1050,si=.9,la=9.4,ir=-43,el=si-la,go=-27;function fg(){const s=document.createElement("canvas");s.width=64,s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);e.addColorStop(0,"rgba(190,195,198,0.85)"),e.addColorStop(.55,"rgba(120,126,130,0.45)"),e.addColorStop(1,"rgba(90,95,100,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new xs(s);return n.colorSpace=Oe,n}class pg{constructor(t,e,n,i,r={}){this.scene=t,this.route=e,this.terrain=n,this.world=i,this.hooks=r,this.active=null,this.nextIndex=0,this.pending=[],this.cleared=new Set,this.bell={active:!1,level:0,crossing:null},this.container=new $t,this.container.name="incident",this.container.visible=!1,t.add(this.container),this.car=null,this.tow=null,this.person=null,this.cable=null,this.smoke=null,this._buildProps()}_buildProps(){this.car=cg(),this.car.group.visible=!1,this.container.add(this.car.group),this.tow=lg(),this.tow.group.visible=!1,this.container.add(this.tow.group),this.person=hg(),this.person.group.visible=!1,this.container.add(this.person.group);const t=new ve;t.setAttribute("position",new te([0,.8,0,0,.8,0],3)),this.cable=new Dl(t,new ba({color:"#2c3133"})),this.cable.frustumCulled=!1,this.cable.visible=!1,this.container.add(this.cable);const e=22,n=new Float32Array(e*3),i=[];for(let o=0;o<e;o++)i.push({phase:Math.random(),side:(Math.random()-.5)*1.1,drift:.3+Math.random()*.6});const r=new ve;r.setAttribute("position",new Ce(n,3)),this.smoke=new Il(r,new wa({map:fg(),color:"#5a6064",size:1.5,transparent:!0,opacity:.55,depthWrite:!1,sizeAttenuation:!0})),this.smoke.frustumCulled=!1,this.smoke.visible=!1,this.smokeSeeds=i,this.container.add(this.smoke)}reset(t){this.active=null,this.cleared.clear(),this.bell={active:!1,level:0,crossing:null},this.pending=dg.map(e=>this.route.crossings.find(n=>Math.abs(n.km-e)<.01)).filter(Boolean).sort((e,n)=>e.s-n.s),this.nextIndex=this.pending.findIndex(e=>e.s>t+80),this.nextIndex<0&&(this.nextIndex=this.pending.length),this.container.visible=!1,this.car.group.visible=!1,this.tow.group.visible=!1,this.person.group.visible=!1,this.cable.visible=!1,this.smoke.visible=!1,this.hideTimer=0,this._resetCar()}_resetCar(){for(const t of this.car.wheels)t.rotation.set(0,0,0);this.car.group.position.set(si,0,0),this.car.group.rotation.set(0,0,0),this.tow.group.position.set(ir,0,0),this.tow.group.rotation.set(0,0,0),this.person.group.position.set(-.34,0,-2.65),this.person.group.rotation.y=-.5}get activeCrossing(){return this.active?this.active.crossing:null}get isBlocked(){return!!(this.active&&(this.active.state==="stalled"||this.active.state==="collision"))}get blockingS(){return this.active?this.active.crossing.s:null}_start(t){this._resetCar(),this.active={crossing:t,state:"stalled",t:0,stationary:0,collisionT:0,damaged:0,cleared:!1,towProgress:0},this.container.visible=!0,this.tow.group.visible=!1,this.person.group.visible=!0,this.cable.visible=!1,this.smoke.visible=!1,this.car.group.visible=!0,this.car.deform(0),this.car.setHazard(!0),this.hooks.onRadio?.("ДСП",`Переезд ${t.km}-й км! Автомобиль заглох на путях. Остановите поезд!`,"alert"),this.hooks.onToast?.("Впереди переезд: автомобиль на путях","danger"),this.hooks.onIncidentStart?.(t)}_collide(t){const e=this.active;!e||e.state!=="stalled"||(e.state="collision",e.collisionT=0,e.damaged=t,this.car.deform(.55+.42*t),this.car.setHazard(!0),this.person.group.visible=!1,this.smoke.visible=!0,this.hooks.onCollision?.(t,e.crossing))}_startTow(){const t=this.active;t&&(t.state="towIn",t.t=0,t.towProgress=0,this.tow.group.visible=!0,this.person.group.visible=!1,this.tow.setBeacon(!0),this.tow.group.position.x=ir,this.cable.visible=!1,this.hooks.onRadio?.("ДСП","Эвакуатор уже в пути. Ожидайте на переезде.","info"),this.hooks.onToast?.("Вызван эвакуатор","info"))}_clear(){const t=this.active;t&&(t.state="cleared",t.t=0,this.cleared.add(t.crossing.s),this.cable.visible=!1,this.smoke.visible=!1,this.tow.setBeacon(!1),this.hooks.onCleared?.(t.crossing))}update(t,e){const{headS:n,speed:i,trackY:r,yaw:o}=e,a=this.route.pointAt(n),c=Math.cos(o),l=Math.sin(o),h=Math.floor(performance.now()/430)%2===0;let d=null,p=1/0;for(const x of this.route.crossings){const M=x.s-n,w=this.active&&this.active.crossing===x,E=this.cleared.has(x.s);let A=!1;w?A=!0:E||(A=M>-12&&M<180);const P=this.world.crossingGroup(x);if(this.world.setCrossingState(P,A,h),A){const S=Math.abs(M);S<p&&(p=S,d=x)}}if(this.bell={active:!1,level:0,crossing:null},d&&p<300&&(this.bell={active:!0,level:ye(1-p/330,.1,1),crossing:d}),!this.active){const x=this.pending[this.nextIndex];x&&(n>x.s+40?this.nextIndex++:n<x.s-2&&x.s-n<ug&&this._start(x))}if(!this.active){this.container.visible&&(this.hideTimer-=t,this.hideTimer<=0&&(this.container.visible=!1));return}const u=this.active,g=u.crossing;u.t+=t;const _=this.route.pointAt(g.s),m=_.x-a.x,f=_.z-a.z;this.container.position.set(m*c-f*l,this.terrain.trackHeightAt(g.s)-r,m*l+f*c),this.container.rotation.y=_.heading-o;const v=Math.floor(u.t*2.6)%2===0;if(this.car.setHazard(v),this.car.setBrakeLights(u.state==="collision"),u.state==="stalled"){this.person.arm.rotation.z=-.45+Math.sin(u.t*7.5)*.55,this.person.arm.rotation.x=Math.sin(u.t*3.1)*.18,this.car.group.position.x=si+Math.sin(u.t*23)*.006;const x=g.s-n;if(x<=3.25&&x>-6&&(Math.abs(i)>.05||x<=2.7)){const w=ye(Math.abs(i)/14,.32,1.25);this._collide(w),u.headSOnHit=n}else Math.abs(i)<.18&&x>2.9&&x<190?(u.stationary+=t,u.stationary>1.7&&this._startTow()):u.stationary=Math.max(0,u.stationary-t*.5)}else if(u.state==="collision")u.collisionT+=t,this.car.group.position.x=si-.35*_e(0,.35,u.collisionT),this.tow.setBeacon(!1),u.collisionT>2.1&&this._startTow();else if(u.state==="towIn"){const M=ye((u.t-.3)/4.4,0,1),w=1-Math.pow(1-M,2.4);this.tow.group.position.x=Ve(ir,el,w),this.tow.setBeacon(Math.floor(u.t*5)%2===0);const E=(el-ir)/24;for(const A of this.tow.wheels)A.rotation.z=-M*E*8;M>=1&&(u.state="hooking",u.t=0)}else if(u.state==="hooking"){const x=ye(u.t/1.5,0,1);this.cable.visible=!0,this._updateCable(this.tow.group.position.x+3.1,.86,si-2.08,.64,1-x*.15),this.tow.setBeacon(Math.floor(u.t*5)%2===0),x>=1&&(u.state="towing",u.t=0)}else if(u.state==="towing"){const M=ye(u.t/4.8,0,1),w=M*M*(3-2*M),E=Ve(si,go,w),A=E-la;this.tow.group.position.x=A,this.car.group.position.x=E;const P=(E-si)/.32;for(const S of this.car.wheels)S.rotation.z=-P;this.cable.visible=!0,this._updateCable(A+3.1,.86,E-2.08,.64,1-M*.18),this.tow.setBeacon(Math.floor(u.t*5)%2===0),this.smoke.visible=!1,M>=1&&this._clear()}else u.state==="cleared"&&(this.tow.group.position.x=go-la,this.car.group.position.x=go,u.t>.8&&(this.active=null,this.nextIndex++,this.hideTimer=.4,this.car.group.visible=!1,this.tow.group.visible=!1));if(this.smoke.visible){const x=this.smoke.geometry.attributes.position,M=x.array,w=this.car.group.position.x+1.45;for(let E=0;E<this.smokeSeeds.length;E++){const A=this.smokeSeeds[E],P=(performance.now()/1e3*.32*A.drift+A.phase)%1;M[E*3]=w+A.side*(.3+P*.9)-P*1.6,M[E*3+1]=.95+P*4.2,M[E*3+2]=-.2+A.side*P*1.1}x.needsUpdate=!0,this.smoke.material.opacity=.5}}_updateCable(t,e,n,i,r=1){const o=this.cable.geometry.attributes.position,a=o.array;a[0]=t,a[1]=e,a[2]=0,a[3]=n,a[4]=i-.08*r,a[5]=0,o.needsUpdate=!0}}class mg{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.bellTimer=0,this.bellActive=!1,this.bellLevel=0,this.hornActive=!1,this.engineOn=!1}ensure(){if(this.ready){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.muted?0:.55,this.master.connect(e.destination);const n=e.sampleRate*2,i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0);let o=0;for(let a=0;a<n;a++){const c=Math.random()*2-1;o=(o+.045*c)/1.045,r[a]=o*3.2+c*.25}this.noiseBuffer=i,this.engineGain=e.createGain(),this.engineGain.gain.value=0,this.engineFilter=e.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=320,this.engineFilter.Q.value=.9,this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.master),this.osc1=e.createOscillator(),this.osc1.type="sawtooth",this.osc1.frequency.value=48,this.osc2=e.createOscillator(),this.osc2.type="triangle",this.osc2.frequency.value=96,this.osc1.connect(this.engineFilter),this.osc2.connect(this.engineFilter),this.osc1.start(),this.osc2.start(),this.rollSrc=e.createBufferSource(),this.rollSrc.buffer=i,this.rollSrc.loop=!0,this.rollFilter=e.createBiquadFilter(),this.rollFilter.type="bandpass",this.rollFilter.frequency.value=380,this.rollFilter.Q.value=.7,this.rollGain=e.createGain(),this.rollGain.gain.value=0,this.rollSrc.connect(this.rollFilter),this.rollFilter.connect(this.rollGain),this.rollGain.connect(this.master),this.rollSrc.start(),this.windSrc=e.createBufferSource(),this.windSrc.buffer=i,this.windSrc.loop=!0,this.windSrc.playbackRate.value=.6,this.windFilter=e.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=620,this.windGain=e.createGain(),this.windGain.gain.value=.02,this.windSrc.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.master),this.windSrc.start(),this.ready=!0,e.state==="suspended"&&e.resume().catch(()=>{})}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.55,this.ctx.currentTime,.05)}setEngine(t){this.engineOn=t}update(t,{speed:e=0,throttle:n=0,powered:i=!0,bell:r=!1,bellLevel:o=0}={}){if(!this.ready)return;const a=this.ctx,c=Math.abs(e)/27.8,l=a.currentTime,h=this.engineOn&&i,d=44+Math.min(c,1.6)*62+n*18;this.osc1.frequency.setTargetAtTime(d,l,.12),this.osc2.frequency.setTargetAtTime(d*2.02,l,.12),this.engineFilter.frequency.setTargetAtTime(260+Math.min(c,1.6)*260+n*520,l,.15),this.engineGain.gain.setTargetAtTime(h?.022+n*.07+Math.min(c,1.5)*.03:0,l,.18),this.rollGain.gain.setTargetAtTime(Math.min(c,1.7)*.12,l,.2),this.rollFilter.frequency.setTargetAtTime(300+c*260,l,.2),this.windGain.gain.setTargetAtTime(.012+Math.min(c,1.7)*.035,l,.3),this.bellActive=r,this.bellLevel=o,r?(this.bellTimer-=t,this.bellTimer<=0&&(this.bellTimer=.52,this._bell(o))):this.bellTimer=Math.min(this.bellTimer,.12)}_bell(t=1){const e=this.ctx,n=e.currentTime,i=e.createGain();i.gain.setValueAtTime(1e-4,n),i.gain.exponentialRampToValueAtTime(Math.max(.004,.065*t),n+.012),i.gain.exponentialRampToValueAtTime(1e-4,n+.34);const r=e.createOscillator();r.type="square",r.frequency.setValueAtTime(720,n),r.frequency.exponentialRampToValueAtTime(520,n+.3);const o=e.createBiquadFilter();o.type="bandpass",o.frequency.value=760,o.Q.value=1.1,r.connect(o),o.connect(i),i.connect(this.master),r.start(n),r.stop(n+.36)}horn(t){if(!this.ready)return;const e=this.ctx;if(t!==this.hornActive){if(this.hornActive=t,t){const n=e.currentTime,i=e.createGain();i.gain.setValueAtTime(1e-4,n),i.gain.exponentialRampToValueAtTime(.17,n+.05);const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=1600,r.connect(i),i.connect(this.master);const o=[];for(const[a,c,l]of[[311,"sawtooth",.5],[370,"sawtooth",.4],[622,"triangle",.25]]){const h=e.createOscillator();h.type=c,h.frequency.value=a;const d=e.createGain();d.gain.value=l,h.connect(d),d.connect(r),h.start(n),o.push(h)}this.hornNodes={g:i,oscs:o}}else if(this.hornNodes){const{g:n,oscs:i}=this.hornNodes,r=e.currentTime;n.gain.cancelScheduledValues(r),n.gain.setTargetAtTime(1e-4,r,.04);for(const o of i)o.stop(r+.25);this.hornNodes=null}}}impact(t=1){if(!this.ready)return;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuffer;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(2200,n),r.frequency.exponentialRampToValueAtTime(260,n+.35);const o=e.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.5*Math.min(1.2,t),n+.01),o.gain.exponentialRampToValueAtTime(1e-4,n+.55),i.connect(r),r.connect(o),o.connect(this.master),i.start(n),i.stop(n+.6);const a=e.createOscillator();a.type="sine",a.frequency.setValueAtTime(84,n),a.frequency.exponentialRampToValueAtTime(34,n+.4);const c=e.createGain();c.gain.setValueAtTime(.55*Math.min(1.2,t),n),c.gain.exponentialRampToValueAtTime(1e-4,n+.5),a.connect(c),c.connect(this.master),a.start(n),a.stop(n+.55)}click(t="soft"){if(!this.ready)return;const e=this.ctx,n=e.currentTime;(t==="ok"?[523,784,1046]:t==="warn"?[440,440]:[660]).forEach((r,o)=>{const a=e.createOscillator();a.type="sine",a.frequency.value=r;const c=e.createGain(),l=n+o*.08;c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(t==="warn"?.07:.045,l+.012),c.gain.exponentialRampToValueAtTime(1e-4,l+.22),a.connect(c),c.connect(this.master),a.start(l),a.stop(l+.25)})}dispose(){try{this.horn(!1),this.ctx&&this.ctx.close()}catch{}this.ready=!1,this.ctx=null}}const re=(s,t,e)=>Math.max(t,Math.min(e,s)),nl=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},gg=(s,t,e,n)=>s+re(t-s,-e*n,e*n),sr=()=>new Promise(s=>requestAnimationFrame(()=>s())),_g=[0,273,1030,1444,1900];class vg{constructor(t){this.canvas=t,this.renderer=new Em({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Oe,this.renderer.toneMapping=dl,this.renderer.toneMappingExposure=1.1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ll,this.scene=new Td,this.camera=new cn(64,1,.08,9e3),this.audio=new mg,this.cb={},this.state="idle",this.mode="cab",this.gear=1,this.held=new Set,this.joy={x:0,y:0},this.look={yaw:0,pitch:0},this.chase={orbit:0,height:0},this.foot={inside:!0,x:0,z:0,s:0,d:0,walk:0},this.v=0,this.headS=0,this.throttle=0,this.brake=0,this.shake=0,this._incidentHitSpeed=0,this.speedLimit=110,this.prompt=null,this.promptDoor=null,this.elapsed=0,this.trainYaw=0,this.trackY=0,this.radioQueue=[],this.hints=[],this.opts={quality:"high",trainType:"vl80",time:"morning",weather:"snow",startKm:0},this.stats={distance:0,driveTime:0,collisions:0,cleared:0,maxSpeed:0,startHeadS:0},this._lastFov=64,this._resize(),window.addEventListener("resize",()=>this._resize()),this._bindPointer()}on(t){Object.assign(this.cb,t)}_resize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}_applyQuality(){const t=this.opts.quality||"high",e=window.devicePixelRatio||1;if(this.renderer.setPixelRatio(Math.min(e,t==="high"?2:t==="medium"?1.5:1.05)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.shadowMap.enabled=t!=="low",this.atmosphere){const n=this.atmosphere.sun;n.castShadow=t!=="low";const i=t==="high"?2048:1024;n.shadow.mapSize.x!==i&&(n.shadow.mapSize.set(i,i),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null)),n.shadow.camera.left=t==="high"?-105:-75,n.shadow.camera.right=t==="high"?105:75,n.shadow.camera.top=t==="high"?105:75,n.shadow.camera.bottom=t==="high"?-105:-75,n.shadow.camera.updateProjectionMatrix(),this.scene.traverse(r=>{r.isMesh&&r.material&&r.material.isMeshStandardMaterial&&r.userData.noShadow})}}applySettings({time:t,weather:e,quality:n}){n&&n!==this.opts.quality&&(this.opts.quality=n,this._applyQuality()),t&&this.atmosphere&&(this.opts.time=t,this.atmosphere.setTime(t)),e&&this.atmosphere&&(this.opts.weather=e,this.atmosphere.setWeather(e))}async _buildWorld(t){const e=async(n,i)=>{t?.(n,i),await sr(),await sr()};await e(.06,"Размечаем маршрут Мурманск — Москва…"),this.terrain=new zm(Dt),await e(.28,"Поднимаем рельеф Кольского Севера и Карелии…"),this.infrastructure=new Xm(Dt,this.terrain),await e(.46,"Строим станции, мосты и переезды…"),this.nature=new Zm(Dt,this.terrain),await e(.56,"Высаживаем северные леса…"),this.world=new Jm(this.scene,Dt,this.terrain,this.infrastructure,this.nature),this.atmosphere=new eg(this.scene,this.renderer),this.incidents=new pg(this.scene,Dt,this.terrain,this.world,{onRadio:(n,i,r)=>this.queueRadio(0,n,i,r),onToast:(n,i)=>this.cb.onToast?.(n,i),onCollision:(n,i)=>this._onCollision(n,i),onCleared:n=>this._onCleared(n),onIncidentStart:n=>{this.incidentStarted=n}}),this._applyQuality()}_setupTrain(t){this.trainRoot&&(this.scene.remove(this.trainRoot),this.trainRoot.traverse(n=>{n.geometry&&n.geometry.dispose()})),this.train=ag(t,{player:!0}),this.trainRoot=this.train.root,this.trainRoot.position.set(0,0,0),this.trainRoot.rotation.set(0,0,0),this.scene.add(this.trainRoot),this.typeId=t,this.trainType=xr[t],this.cars=this.train.cars,this.doors=this.train.doors;for(const n of this.doors)n.open=!1,n.group.position.x=n.closedX,n.group.position.z=n.closedZ;this.totalLength=this.train.totalLength;const e=this.trainType;this.effMassT=e.mass+e.cars*52}async start(t={},e=()=>{}){this.state="loading",this.opts={...this.opts,...t},this.audio.ensure(),this.world?this._applyQuality():await this._buildWorld(e),e(.62,"Готовим локомотив к рейсу…"),await sr(),this._setupTrain(this.opts.trainType||"vl80"),this.atmosphere.setTime(this.opts.time||"morning"),this.atmosphere.setWeather(this.opts.weather||"snow");const n=_g.includes(this.opts.startKm)?this.opts.startKm:0,i=Dt.stations.find(a=>Math.abs(a.km-n)<.5)||Dt.stations[0],r=re(i.s+45,this.totalLength+14,Dt.length-40);this._resetState(r,i);const o=Dt.pointAt(this.headS);return this.trainYaw=o.heading,this.trackY=this.terrain.trackHeightAt(this.headS),this._layoutTrain(.016),await this.world.preload(this.headS,this.trainYaw,this.trackY,a=>{e(.66+a*.3,"Загружаем участок пути и окрестности…")}),this._updatePrompt(),this._updateCamera(.016,!0),this.world.update(this.headS,this.trainYaw,this.trackY,!1),this._syncAtmosphere(.016),e(1,"В путь!"),await sr(),this.state="playing",this.lastTime=performance.now(),this._startMessages(i),!0}_resetState(t,e){this.headS=t,this.startStation=e,this.v=0,this.throttle=0,this.brake=0,this.gear=1,this.mode="cab",this.look.yaw=0,this.look.pitch=0,this.chase.orbit=0,this.chase.height=0,this.foot={inside:!0,x:0,z:0,s:t,d:0,walk:0},this.shake=0,this._incidentHitSpeed=0,this.elapsed=0,this.completed=!1,this.resultSent=!1,this.overTimer=0,this.overCooldown=0,this.prompt=null,this.promptDoor=null,this.held.clear(),this.joy.x=0,this.joy.y=0,this.radioQueue=[],this.hints=[],this.stats={distance:0,driveTime:0,collisions:0,cleared:0,maxSpeed:0,startHeadS:t},this.incidentStarted=null,this.incidents.reset(t);for(const n of this.doors)n.open=!1,n.group.position.z=n.closedZ;this.stationToastIndex=Dt.stations.findIndex(n=>n.s>t+8),this.stationToastIndex<0&&(this.stationToastIndex=Dt.stations.length),this._updateSpeedLimit()}_startMessages(t){const e=t.km===0?"Мурманск":t.name;this.queueRadio(.7,"ДСП",`Станция ${e}. Отправление разрешено. Счастливого пути!`,"ok"),this.hints.push({delay:1.4,text:"W / S — тяга, Пробел — тормоз, C — внешний вид",kind:"info"}),this.hints.push({delay:11,text:"Остановите поезд и нажмите E, чтобы выйти из кабины",kind:"info"}),this.hints.push({delay:24,text:"Впереди 18-й километр — будьте внимательны на переезде",kind:"info"})}queueRadio(t,e,n,i="info"){this.radioQueue.push({delay:t,speaker:e,text:n,kind:i})}_emitRadio(t,e,n){this.cb.onRadio?.(t,e,n)}_onCollision(t,e){const n=e.s-3;this.headS>n&&this.headS<e.s+6&&(this.headS=n),this.v=0,this.throttle=0,this.brake=0,this.stats.collisions++,this.shake=1+t*.55,this.audio.impact(t),this.cb.onToast?.("Столкновение с автомобилем на переезде!","danger"),this.cb.onFlash?.("collision"),this.queueRadio(1,"Машинист","Столкновение с автомобилем. Пострадавших нет, вызываю эвакуатор.","alert")}_onCleared(t){this.stats.cleared++,this.cb.onToast?.("Путь свободен — можно продолжать движение","success"),this.queueRadio(.2,"ДСП",`Переезд ${t.km}-го км свободен. Продолжайте движение!`,"ok"),this.audio.click("ok")}setHeld(t,e){e?this.held.add(t):this.held.delete(t),t==="horn"&&this.audio.horn(e&&this.state==="playing"&&this.mode!=="foot")}clearHeld(){this.held.clear(),this.audio.horn(!1),this.joy.x=0,this.joy.y=0}action(t){this.state==="playing"&&(t==="interact"?this._interact():t==="camera"?this._toggleCamera():t==="reverse"?this._reverse():t==="returnTrain"?this._returnToTrain():t==="honk"&&(this.audio.horn(!0),setTimeout(()=>this.audio.horn(!1),650)))}pause(){return this.state!=="playing"?!1:(this.state="paused",this.clearHeld(),this.audio.horn(!1),!0)}resume(){return this.state!=="paused"?!1:(this.state="playing",this.lastTime=performance.now(),!0)}goIdle(){this.state="idle",this.clearHeld(),this.audio.horn(!1)}_toggleCamera(){if(this.mode==="foot"){this.cb.onToast?.("Вернитесь в кабину, чтобы сменить вид","info");return}this.mode=this.mode==="cab"?"chase":"cab",this.look.yaw=0,this.look.pitch=0,this.chase.orbit=0,this.chase.height=0,this.audio.click()}_reverse(){if(this.mode==="foot"){this.cb.onToast?.("Реверс переключается из кабины","info");return}if(Math.abs(this.v)>.15){this.cb.onToast?.("Остановите поезд для смены направления","info");return}this.gear=-this.gear,this.throttle=0,this.look.yaw=0,this.look.pitch=0,this.audio.click(),this.cb.onToast?.(this.gear>0?"Реверс: вперёд":"Реверс: назад (камера в хвостовой кабине)","info")}_bindPointer(){let t=null,e=0,n=0;this.canvas.addEventListener("pointerdown",r=>{if(this.state==="playing"&&!(r.pointerType==="mouse"&&r.button!==0)){t=r.pointerId,e=r.clientX,n=r.clientY;try{this.canvas.setPointerCapture(r.pointerId)}catch{}}}),this.canvas.addEventListener("pointermove",r=>{if(t!==r.pointerId||this.state!=="playing")return;const o=r.clientX-e,a=r.clientY-n;e=r.clientX,n=r.clientY,this.lookBy(o,a,r.pointerType==="touch")});const i=r=>{t===r.pointerId&&(t=null)};this.canvas.addEventListener("pointerup",i),this.canvas.addEventListener("pointercancel",i)}lookBy(t,e,n=!1){if(this.mode==="chase"){this.chase.orbit=re(this.chase.orbit-t*.004,-2.6,2.6),this.chase.height=re(this.chase.height+e*.025,-3.6,9);return}const i=n?.0046:.0031;this.mode==="cab"?(this.look.yaw=re(this.look.yaw-t*i,-1.45,1.45),this.look.pitch=re(this.look.pitch-e*i,-.62,.5)):(this.look.yaw=nl(this.look.yaw-t*i),this.look.pitch=re(this.look.pitch-e*i,-1.02,1.02))}_layoutTrain(t){const e=Dt.pointAt(this.headS),n=e.heading,i=this.terrain.trackHeightAt(this.headS);this.trainYaw=n,this.trackY=i;const r=Math.cos(n),o=Math.sin(n);for(const a of this.cars){const c=this.headS-a.offset,l=Dt.pointAt(c),h=l.x-e.x,d=l.z-e.z,p=h*r-d*o,u=h*o+d*r,g=nl(l.heading-n),_=this.terrain.trackHeightAt(c)-i;a.group.position.set(p,_,u),a.group.rotation.set(0,g,0),a.scene={x:p,y:_,z:u,rot:g,s:c,heading:l.heading}}for(const a of this.doors){const c=a.open?a.openZ:a.closedZ;a.group.position.z=gg(a.group.position.z,c,2.6,t||.016),a.group.position.x=a.closedX}}_cabInfo(t=this.gear){const e=this.cars;if(t>0){const a=e[0],l=a.length/2-2.65;return{carIndex:0,yaw:0,straightX:.3,straightZ:-a.offset+l,local:new I(.3,2.99,l)}}let n=e.length-1;this.typeId==="vl80"?n=Math.min(1,e.length-1):this.typeId==="ep20"&&(n=0);const i=e[n],o=-i.length/2+2.65;return{carIndex:n,yaw:Math.PI,straightX:.3,straightZ:-i.offset+o,local:new I(.3,2.99,o)}}_carToScene(t,e,n,i){const r=Math.cos(t.rot),o=Math.sin(t.rot);return{x:t.x+e*r+i*o,y:t.y+n,z:t.z-e*o+i*r}}_rotateScene(t,e){const n=Math.cos(e),i=Math.sin(e);return{x:t.x*n+t.z*i,y:t.y,z:-t.x*i+t.z*n}}_sceneToRoute(t,e){return{s:this.headS+e,d:t}}_carAtStraight(t){let e=this.cars[0],n=1/0;for(const i of this.cars){const r=-i.offset,o=Math.abs(t-r);if(t>=r-i.length/2&&t<=r+i.length/2)return i;o<n&&(n=o,e=i)}return e}_groundAbs(t,e){const n=Math.abs(e);for(const r of Dt.stations){const o=r.type==="major"||r.type==="terminal",a=o?330:170,c=o?9.2:7.4,l=r.platformSide||1;if(Math.abs(t-r.s)<a/2&&e*l>2.45&&e*l<2.6+c)return{y:this.terrain.trackHeightAt(r.s)+1.25,platform:!0}}const i=Dt.bridgeAt(t,4);return i&&n<6.25?{y:this.terrain.trackHeightAt(t)-.15,platform:!1}:!i&&n<4.9?{y:this.terrain.trackHeightAt(t)+(n<2.3?-.15:-.33),platform:!1}:{y:this.terrain.heightAt(t,re(e,-130,130)),platform:!1}}_updateSpeedLimit(){const t=Math.min(Dt.length,this.headS+100),e=Dt.pointAt(t).curve,n=this.trainType?this.trainType.maxSpeed:110;this.speedLimit=Math.min(n,Math.round(re(2.55*Math.sqrt(120/Math.max(e,.0025)),40,n)))}_updatePhysics(t){const e=Math.max(1,Math.min(4,Math.ceil(t/.02))),n=t/e;for(let i=0;i<e;i++)this._physicsStep(n)}_physicsStep(t){const e=this.trainType,n=this.mode!=="foot",i=this.isHeld("up"),r=this.isHeld("down"),o=this.isHeld("brake");n?(i&&this.brake<.06&&(this.throttle=Math.min(1,this.throttle+t*.62)),r&&(this.throttle=Math.max(0,this.throttle-t*.95)),o?this.brake=Math.min(1,this.brake+t*2.6):this.brake=Math.max(0,this.brake-t*2.5)):(this.throttle=Math.max(0,this.throttle-t*2.2),this.brake=1);const a=this.doors.some(m=>m.open);a&&this.brake<.3&&(this.brake=Math.min(1,this.brake+t*4));const c=n&&!a&&this.brake<.05;this.brake>.14&&this.throttle>0&&(this.throttle=Math.max(0,this.throttle-t*1.3));const l=e.maxSpeed/3.6,h=Math.abs(this.v);let d=0;if(c&&this.throttle>.003){let m=.82;const f=Math.max(0,h-l*.9);m*=re(1-f/(l*.2),0,1);const v=this.throttle*e.power*1e3*m,x=this.effMassT*1e3;d=Math.min(x*1.12,v/Math.max(h,1.4))/x*this.gear}if(h>1e-4){let f=.0062+28e-5*h+12e-6*h*h+this.brake*1.34;h>l&&(f+=.2+(h-l)*.5);const v=f*t;v>=h?this.v=0:this.v-=Math.sign(this.v)*v}d!==0&&(this.v+=d*t),this.v=re(this.v,-l*1.07,l*1.08),!c&&Math.abs(this.v)<.035&&(this.v=0),this.brake>.02&&Math.abs(this.v)<.045&&(this.v=0);const p=this.headS;this.headS+=this.v*t;const u=this.totalLength+10,g=Dt.length-12;this.headS<=u&&(this.headS=u,this.v<0&&(this.v=0)),this.headS>=g&&(this.headS=g,this.v>0&&(this.v=0));const _=this.incidents.blockingS;if(_!=null){const m=_-3;p<=m+1.5&&this.headS>m&&(this.headS=m,this.v>0&&(this._incidentHitSpeed=Math.max(this._incidentHitSpeed||0,this.v),this.v=0))}this.stats.distance+=Math.abs(this.v)*t,this.stats.maxSpeed=Math.max(this.stats.maxSpeed,Math.abs(this.v)*3.6)}isHeld(t){return this.held.has(t)}_stepMessages(t){for(const n of this.radioQueue)n.delay-=t;for(;this.radioQueue.length&&this.radioQueue[0].delay<=0;){const n=this.radioQueue.shift();this._emitRadio(n.speaker,n.text,n.kind)}for(const n of this.hints)n.delay-=t;for(;this.hints.length&&this.hints[0].delay<=0;){const n=this.hints.shift();this.cb.onToast?.(n.text,n.kind)}this.overCooldown=Math.max(0,this.overCooldown-t);const e=Math.abs(this.v)*3.6;this.mode!=="foot"&&e>this.speedLimit+6?(this.overTimer+=t,this.overTimer>1.1&&this.overCooldown<=0&&(this.overTimer=0,this.overCooldown=8,this.queueRadio(0,"ДСП",`Машинист, превышение скорости! Ограничение ${this.speedLimit} км/ч.`,"alert"),this.cb.onToast?.("Превышение скорости","danger"),this.audio.click("warn"))):this.overTimer=Math.max(0,this.overTimer-t*2)}_updateFoot(t){const e=this.foot;let n=(this.isHeld("up")?1:0)-(this.isHeld("down")?1:0)+(this.joy?.y||0),i=(this.isHeld("right")?1:0)-(this.isHeld("left")?1:0)+(this.joy?.x||0);n=re(n,-1,1),i=re(i,-1,1);const r=Math.hypot(n,i);r>1&&(n/=r,i/=r);const o=r>.04,a=this.isHeld("run"),c=a?5.2:2.9,l=this.look.yaw;if(o){const h=Math.sin(l)*n-Math.cos(l)*i,d=Math.cos(l)*n+Math.sin(l)*i;if(e.inside)e.x=re(e.x+h*c*t,-.62,.62),e.z=re(e.z+d*c*t,-(this.totalLength-1.05),-.65);else{const p=Dt.pointAt(this.headS),u=Math.cos(p.heading),g=Math.sin(p.heading);e.d=re(e.d+(h*u+d*g)*c*t,-165,165),e.s=re(e.s+(-h*g+d*u)*c*t,14,Dt.length-14)}e.walk+=t*(a?11.5:7.6)}else e.walk+=t*.6}_nearestDoorInside(){let t=null;for(const e of this.doors){const n=this.cars[e.carIndex];if(!n)continue;const i=-n.offset+e.z,r=this.foot.x-e.side*1.56,o=this.foot.z-i,a=Math.hypot(r,o);(!t||a<t.dist)&&(t={door:e,car:n,straightZ:i,dist:a})}return t}_nearestDoorOutside(t){let e=null;const n=t.x,i=t.z;for(const r of this.doors){const o=this.cars[r.carIndex];if(!o||!o.scene)continue;const a=this._carToScene(o.scene,r.side*2.75,0,r.z),c=Math.hypot(a.x-n,a.z-i);(!e||c<e.dist)&&(e={door:r,car:o,scene:a,dist:c})}return e}_updatePrompt(){if(this.prompt=null,this.promptDoor=null,this.mode==="cab"){Math.abs(this.v)<.15&&(this.prompt={label:"Выйти из кабины",key:"E",action:"exitCab"});return}if(this.mode==="chase")return;const t=Math.abs(this.v)<.2,e=this.foot;if(e.inside){const n=this._cabInfo(this.gear),i=Math.abs(e.z-n.straightZ),r=i<1.45,o=this._nearestDoorInside();o&&o.dist<2.15&&Math.abs(e.z-o.straightZ)<1.15&&(!r||Math.abs(e.z-o.straightZ)<=i+.18)?(this.promptDoor=o.door,t?o.door.open?this.prompt={label:"Выйти наружу",key:"E",action:"exitDoor"}:this.prompt={label:"Открыть дверь",key:"E",action:"openDoor"}:this.prompt={label:"Остановите поезд, чтобы открыть двери",key:"",action:null,disabled:!0}):r?this.prompt={label:"Сесть за пульт управления",key:"E",action:"enterCab"}:o&&o.dist<2.15&&(this.promptDoor=o.door,t?o.door.open?this.prompt={label:"Выйти наружу",key:"E",action:"exitDoor"}:this.prompt={label:"Открыть дверь",key:"E",action:"openDoor"}:this.prompt={label:"Остановите поезд, чтобы открыть двери",key:"",action:null,disabled:!0})}else{const n=Dt.pointAt(this.headS),i=Dt.lateralAt(e.s,e.d),r=i.x-n.x,o=i.z-n.z,a=Math.cos(n.heading),c=Math.sin(n.heading),l={x:r*a-o*c,z:r*c+o*a},h=this._nearestDoorOutside(l);h&&h.dist<3&&(this.promptDoor=h.door,t?this.prompt={label:h.door.open?"Войти в вагон":"Открыть дверь и войти",key:"E",action:"enterTrain"}:this.prompt={label:"Остановите поезд, чтобы войти в вагон",key:"",action:null,disabled:!0})}}_interact(){const t=this.prompt;if(!(!t||!t.action))if(t.action==="exitCab")this._exitCab();else if(t.action==="enterCab")this._enterCab();else if(t.action==="openDoor"&&this.promptDoor){if(Math.abs(this.v)>=.2)return;this.promptDoor.open=!0,this.audio.click()}else t.action==="exitDoor"&&this.promptDoor?this._exitTrain(this.promptDoor):t.action==="enterTrain"&&this.promptDoor&&this._enterTrain(this.promptDoor)}_exitCab(){if(this.mode!=="cab"||Math.abs(this.v)>=.15)return;const t=this._cabInfo(this.gear);this.mode="foot",this.foot.inside=!0,this.foot.x=.2,this.foot.z=re(t.straightZ+(t.yaw===0?-1:1),-(this.totalLength-1.05),-.65),this.look.yaw=t.yaw,this.look.pitch=.04,this.throttle=0,this.brake=0,this.audio.click(),this.cb.onToast?.("Вы в вагоне. Идите по составу или откройте дверь (E)","info")}_enterCab(){this.mode!=="foot"||!this.foot.inside||(this.mode="cab",this.look.yaw=0,this.look.pitch=0,this.brake=0,this.audio.click())}_exitTrain(t){if(Math.abs(this.v)>=.2)return;const e=this.cars[t.carIndex];if(!e||!e.scene)return;const n=this._carToScene(e.scene,t.side*2.8,0,t.z),i=this._sceneToRoute(n.x,n.z);this.foot.inside=!1,this.foot.s=re(i.s,12,Dt.length-12),this.foot.d=re(i.d,-165,165),this.look.yaw=t.side>0?Math.PI/2:-Math.PI/2,this.look.pitch=0,this.audio.click(),this.cb.onToast?.("Вы вышли из вагона. E — вернуться, T — перенестись к составу","info")}_enterTrain(t){if(Math.abs(this.v)>=.2)return;const e=this.cars[t.carIndex];e&&(t.open=!1,this.foot.inside=!0,this.foot.x=t.side*.4,this.foot.z=re(-e.offset+t.z+(t.end>0?-1:1),-(this.totalLength-1.05),-.65),this.look.yaw=t.end>0?Math.PI:0,this.look.pitch=0,this.brake=0,this.audio.click(),this.cb.onToast?.("Вы вошли в вагон","info"))}_returnToTrain(){if(this.mode!=="foot"||this.foot.inside)return;const t=this.doors[0];if(!t)return;const e=this.cars[t.carIndex];if(!e||!e.scene)return;const n=this._carToScene(e.scene,t.side*2.9,0,t.z),i=this._sceneToRoute(n.x,n.z);this.foot.s=re(i.s,12,Dt.length-12),this.foot.d=re(i.d,-165,165),this.look.yaw=t.side>0?-Math.PI/2:Math.PI/2,this.look.pitch=0,this.audio.click(),this.cb.onToast?.("Вы у вагона. Нажмите E, чтобы войти","info")}_cabCarIndex(){const t=this.cars;return this.gear>0?0:this.typeId==="vl80"?Math.min(1,t.length-1):this.typeId==="ep20"?0:t.length-1}_updatePlayerShell(){if(!this.cars||!this.train)return;const t=this.mode==="cab"?this._cabCarIndex():-1;for(let e=0;e<this.cars.length;e++){const n=e===t;for(const i of this.cars[e].group.children)n?i.visible=i.userData?.interiorRoot===!0:i.visible=!0}}_updateCamera(t,e=!1){const n=this.camera;this._updatePlayerShell();const i=this.look.pitch,r=Math.cos(i);let o=64;if(this.mode==="cab"){const a=this._cabInfo(this.gear),l=this.cars[a.carIndex].scene||{x:0,y:0,z:0,rot:0},h=a.local,d=this._carToScene(l,h.x,h.y,h.z),p=re(Math.abs(this.v)/28,0,1.4),u=p*(Math.sin(this.elapsed*17)*.011+Math.sin(this.elapsed*26+1.1)*.006);n.position.set(d.x,d.y+u,d.z);const g=a.yaw+this.look.yaw,_={x:Math.sin(g)*r,y:Math.sin(i),z:Math.cos(g)*r},m=this._rotateScene(_,l.rot);n.lookAt(n.position.x+m.x,n.position.y+m.y,n.position.z+m.z),o=64+Math.min(p,1)*1.8}else if(this.mode==="chase"){const a=-this.totalLength*.42,c=Math.PI+.5+this.chase.orbit+Math.sin(this.elapsed*.11)*.1,l=25+Math.sin(this.elapsed*.07)*2.2,h=7.4+this.chase.height+Math.sin(this.elapsed*.09)*.65;n.position.set(Math.sin(c)*l,Math.max(2.6,h),a+Math.cos(c)*l),n.lookAt(0,2.5,a+16),o=54}else if(this.foot.inside){const a=this.foot,c=this._carAtStraight(a.z),l=c.scene||{x:0,y:0,z:0,rot:0},h=re(a.z+c.offset,-c.length/2+.35,c.length/2-.35),d=Math.sin(a.walk*1.6)*.032,p=this._carToScene(l,a.x,1.1+1.65+d,h);n.position.set(p.x,p.y,p.z);const u=Math.sin(this.look.yaw)*r,g=Math.sin(i),_=Math.cos(this.look.yaw)*r,m=this._rotateScene({x:u,y:g,z:_},l.rot);n.lookAt(n.position.x+m.x,n.position.y+m.y,n.position.z+m.z),o=70}else{const a=this.foot,c=Dt.pointAt(this.headS),l=Dt.lateralAt(a.s,a.d),h=Math.cos(c.heading),d=Math.sin(c.heading),p=l.x-c.x,u=l.z-c.z,g=p*h-u*d,_=p*d+u*h,m=this._groundAbs(a.s,a.d).y-this.trackY,f=Math.sin(a.walk*1.6)*.04;n.position.set(g,m+1.68+f,_);const v={x:Math.sin(this.look.yaw)*r,y:Math.sin(i),z:Math.cos(this.look.yaw)*r};n.lookAt(g+v.x,n.position.y+v.y,_+v.z),o=70}if(n.aspect<1.1&&(o=Math.min(86,o+(1.1-n.aspect)*34)),e?n.fov=o:n.fov+=(o-n.fov)*Math.min(1,t*4),Math.abs(n.fov-this._lastFov)>.008&&(this._lastFov=n.fov,n.updateProjectionMatrix()),this.shake>.002){const a=this.shake;n.position.x+=(Math.random()-.5)*.24*a,n.position.y+=(Math.random()-.5)*.18*a,n.position.z+=(Math.random()-.5)*.16*a,n.rotation.z+=(Math.random()-.5)*.028*a,this.shake=Math.max(0,this.shake-t*(.85+this.shake*1.15))}}_syncAtmosphere(t){const e=Dt.kmAt(this.headS);this.atmosphere.update(t,this.camera,e);const n=this.atmosphere.fogUniforms();this.world.setAtmosphere(this.elapsed,n.sunDir,n.sunColor,n.skyColor,n.fogColor,n.fogDensity)}_objective(){const t=this.incidents.active;if(t){const n=t.crossing,i=Math.max(0,Math.round(n.s-this.headS-3)),r=`${n.name} · ${n.km} км`;return t.state==="stalled"?{title:"Остановите поезд перед переездом",detail:`До автомобиля ${i} м · ${r}`,progress:re(1-(n.s-this.headS)/1050,0,1),tone:"danger"}:t.state==="collision"?{title:"Столкновение на переезде",detail:"Ожидайте эвакуатор · не начинайте движение",progress:.6,tone:"danger"}:t.state==="towIn"?{title:"Эвакуатор прибывает к переезду",detail:`${r} · ожидайте`,progress:.72,tone:"warn"}:t.state==="hooking"||t.state==="towing"?{title:"Автомобиль убирают с путей",detail:`${r} · ещё немного`,progress:.85,tone:"warn"}:{title:"Путь свободен",detail:"Можно продолжать движение",progress:1,tone:"ok"}}if(this.completed)return{title:"Москва — Ленинградский вокзал",detail:"Маршрут пройден",progress:1,tone:"ok"};const e=Dt.majorStations.find(n=>n.s>this.headS+20);if(e){const n=Math.max(0,(e.s-this.headS)/1e3),i=n>=10?`${Math.round(n)} км`:`${n.toFixed(1)} км`;return{title:`Следующая станция — ${e.name}`,detail:`${i} · ${e.region}`,progress:re((this.headS+260)/(Dt.length+260),0,1),tone:"normal"}}return{title:"Москва — Ленинградский вокзал",detail:"Вы прибыли в пункт назначения",progress:1,tone:"ok"}}getHudState(){if(!this.trainType)return null;const t=this.trainType,e=Dt.kmAt(this.headS),n=Dt.region(this.headS),i=Math.abs(this.v)*3.6,r=this.incidents.active,o=this.doors.some(h=>h.open),a=this.mode!=="foot"&&this.throttle>.02&&this.brake<.05&&!o,c=Dt.stations.find(h=>h.s>this.headS+15)||null,l=this._objective();return{state:this.state,mode:this.mode,gear:this.gear,speed:i,limit:this.speedLimit,throttle:this.mode==="foot"?0:this.throttle,brake:this.mode==="foot"?1:this.brake,powered:a,trainName:t.name,trainSub:t.subtitle,trainColor:t.color,km:e,region:n.name,progress:re(e/ci,0,1),objective:l,prompt:this.prompt,doorsOpen:o,overspeed:i>this.speedLimit+4,inside:this.foot.inside,incident:r?r.state:null,nextStop:c?{name:c.name,km:c.km,dist:(c.s-this.headS)/1e3}:null,distance:this.stats.distance,tripTime:this.stats.driveTime,collisions:this.stats.collisions,completed:this.completed,canReverse:Math.abs(this.v)<.15&&this.mode!=="foot",halted:Math.abs(this.v)<.2}}render(){this.renderer.render(this.scene,this.camera)}tick(t=performance.now()){if(this.state==="paused"||this.state==="result"||this.state==="idle"||this.state==="loading"){this.lastTime=t;return}let e=(t-this.lastTime)/1e3;if(this.lastTime=t,Number.isFinite(e)||(e=.016),e=re(e,0,.05),this.state!=="playing")return;this.elapsed+=e,this.stats.driveTime+=e,this._updatePhysics(e),this._updateSpeedLimit(),this._layoutTrain(e);const n=this._incidentHitSpeed>0?this._incidentHitSpeed:this.v;for(this._incidentHitSpeed=0,this.incidents.update(e,{headS:this.headS,speed:n,trackY:this.trackY,yaw:this.trainYaw}),this.mode==="foot"&&this._updateFoot(e),this._updatePrompt(),this._updateCamera(e),this.world.update(this.headS,this.trainYaw,this.trackY),this._syncAtmosphere(e),this.audio.setEngine(this.mode!=="foot"),this.audio.update(e,{speed:this.v,throttle:this.mode==="foot"?0:this.throttle,powered:this.mode!=="foot"&&this.throttle>.01,bell:this.incidents.bell.active,bellLevel:this.incidents.bell.level}),this._stepMessages(e);this.stationToastIndex<Dt.stations.length;){const i=Dt.stations[this.stationToastIndex];if(this.headS>=i.s)this.stats.driveTime>1&&Math.abs(this.v)>.2&&this.cb.onToast?.(`Станция ${i.name} · ${i.km} км`,"station"),this.stationToastIndex++;else break}if(!this.completed){const i=Dt.stations[Dt.stations.length-1];this.headS>=i.s-10&&(this.completed=!0,this.state="result",this.clearHeld(),this.audio.horn(!1),this.cb.onResult?.({distance:this.stats.distance,tripTime:this.stats.driveTime,collisions:this.stats.collisions,cleared:this.stats.cleared,maxSpeed:this.stats.maxSpeed,trainName:this.trainType.name}))}this.render()}}const Li=(s,t,e)=>Math.max(t,Math.min(e,s)),Fe={logo:'<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="21" stroke="currentColor" stroke-width="2.2"/><path d="M12 30c5-11 19-11 24 0" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M16 34h16M20 22l4-6 4 6M24 16v18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',map:'<svg viewBox="0 0 24 24" fill="none"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',pause:'<svg viewBox="0 0 24 24" fill="none"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',arrow:'<svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',train:'<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="3.5" width="14" height="14" rx="4" stroke="currentColor" stroke-width="1.8"/><path d="M5 11h14M8.5 17.5 6 21m9.5-3.5L18 21M9 14.5h.01M15 14.5h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',sandbox:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 18h16M6 18V9l6-4 6 4v9M9 18v-5h6v5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',horn:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 10v4h4l6 4V6l-6 4H4Zm14-1c1.2 1 1.2 5 0 6m2.5-8.5c2.5 2.3 2.5 8.7 0 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none"><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.8" stroke="currentColor" stroke-width="1.8"/></svg>',swap:'<svg viewBox="0 0 24 24" fill="none"><path d="M7 4 3 8l4 4M3 8h14m0 12 4-4-4-4m4 4H7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',door:'<svg viewBox="0 0 24 24" fill="none"><path d="M5 21h14M7 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M14 12h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',minus:'<svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'},_o=[{km:0,name:"Мурманск"},{km:273,name:"Кандалакша"},{km:1030,name:"Петрозаводск"},{km:1444,name:"Санкт-Петербург"},{km:1900,name:"Тверь"}],il={vl80:{cars:"2 секции · 8 вагонов",art:"vl80"},ep20:{cars:"1 секция · 8 вагонов",art:"ep20"},lastochka:{cars:"5 вагонов · ЭС2Г",art:"lastochka"}},rr=["Совет: на переезде при закрытом шлагбауме машинист обязан снизить скорость и быть готовым остановиться.","Совет: реверс переключается только на полностью остановленном составе.","Совет: выйдите из кабины (E), пройдите по вагонам и откройте дверь, чтобы осмотреть станцию.","Совет: внешний вид (C) позволяет обойти состав и увидеть, как поезд вписывается в повороты.","Совет: ограничение скорости на кривых ниже — следите за знаком в нижней панели."];function xg(s){return s==="vl80"?`<svg viewBox="0 0 240 74" class="train-art-svg">
      <rect x="8" y="22" width="224" height="30" rx="7" fill="#35634b"/>
      <rect x="8" y="44" width="224" height="8" fill="#233d31"/>
      <rect x="8" y="27" width="224" height="5" fill="#e2d8bb" opacity=".9"/>
      <rect x="8" y="16" width="224" height="7" rx="3" fill="#5b6160"/>
      <g fill="#11232a" opacity=".85"><rect x="24" y="31" width="15" height="9" rx="2"/><rect x="46" y="31" width="15" height="9" rx="2"/><rect x="180" y="31" width="15" height="9" rx="2"/><rect x="202" y="31" width="15" height="9" rx="2"/></g>
      <g stroke="#2a2f2f" stroke-width="1.3"><path d="M60 22 78 10h26l8 12M138 22l8-12h26l8 12" fill="none"/></g>
      <g fill="#282d2d"><circle cx="48" cy="54" r="8"/><circle cx="72" cy="54" r="8"/><circle cx="104" cy="54" r="8"/><circle cx="146" cy="54" r="8"/><circle cx="170" cy="54" r="8"/><circle cx="196" cy="54" r="8"/></g>
      <g fill="#8e9594"><circle cx="48" cy="54" r="3.4"/><circle cx="72" cy="54" r="3.4"/><circle cx="104" cy="54" r="3.4"/><circle cx="146" cy="54" r="3.4"/><circle cx="170" cy="54" r="3.4"/><circle cx="196" cy="54" r="3.4"/></g>
      <circle cx="228" cy="36" r="3.2" fill="#ffe2a1"/>
    </svg>`:s==="ep20"?`<svg viewBox="0 0 240 74" class="train-art-svg">
      <path d="M14 26 26 17h200l10 9v20c0 4-3 6-7 6H18c-5 0-9-3-9-8V31c0-2 2-4 5-5Z" fill="#e6e4de"/>
      <path d="M20 42h214v6c0 2-2 4-5 4H22c-3 0-6-2-6-5v-5Z" fill="#c3c4bf"/>
      <rect x="16" y="34" width="218" height="4" fill="#bf2b32"/>
      <path d="M14 26 26 17h10l-16 12Z" fill="#b82a31"/>
      <g fill="#13272f" opacity=".86"><rect x="48" y="25" width="26" height="8" rx="2"/><rect x="86" y="25" width="26" height="8" rx="2"/><rect x="128" y="25" width="26" height="8" rx="2"/><rect x="170" y="25" width="26" height="8" rx="2"/></g>
      <rect x="16" y="22" width="34" height="9" rx="3" fill="#0e1d24"/>
      <g stroke="#3a4142" stroke-width="1.3" fill="none"><path d="M84 17l12-9h14l6 9M148 17l6-9h14l12 9"/></g>
      <g fill="#272c2c"><circle cx="52" cy="54" r="8"/><circle cx="76" cy="54" r="8"/><circle cx="108" cy="54" r="8"/><circle cx="146" cy="54" r="8"/><circle cx="170" cy="54" r="8"/><circle cx="194" cy="54" r="8"/></g>
      <g fill="#919899"><circle cx="52" cy="54" r="3.4"/><circle cx="76" cy="54" r="3.4"/><circle cx="108" cy="54" r="3.4"/><circle cx="146" cy="54" r="3.4"/><circle cx="170" cy="54" r="3.4"/><circle cx="194" cy="54" r="3.4"/></g>
      <circle cx="228" cy="36" r="3.4" fill="#ffe4a8"/>
    </svg>`:`<svg viewBox="0 0 240 74" class="train-art-svg">
      <path d="M28 20C40 13 214 13 222 25c5 7 4 20 0 25-5 6-18 7-30 7H36c-9-1-14-6-14-15V30c0-4 2-8 6-10Z" fill="#eceae4"/>
      <path d="M14 24c9-10 38-12 54-3l-10 9H20c-5 0-8-2-6-6Z" fill="#d7d8d3"/>
      <path d="M20 46h200" stroke="#cf2d33" stroke-width="3.4"/>
      <g fill="#14272f" opacity=".86"><rect x="78" y="24" width="21" height="8" rx="2"/><rect x="106" y="24" width="21" height="8" rx="2"/><rect x="134" y="24" width="21" height="8" rx="2"/><rect x="162" y="24" width="21" height="8" rx="2"/><rect x="190" y="24" width="19" height="8" rx="2"/></g>
      <path d="M22 33c9-13 30-13 44-4l-6 7H26c-3 0-5-1-4-3Z" fill="#12252d" opacity=".9"/>
      <path d="M60 15c20-4 120-5 150 1" stroke="#6b7172" stroke-width="2.4" fill="none"/>
      <g fill="#272c2c"><circle cx="76" cy="54" r="7.5"/><circle cx="100" cy="54" r="7.5"/><circle cx="150" cy="54" r="7.5"/><circle cx="176" cy="54" r="7.5"/><circle cx="202" cy="54" r="7.5"/></g>
      <g fill="#919899"><circle cx="76" cy="54" r="3.2"/><circle cx="100" cy="54" r="3.2"/><circle cx="150" cy="54" r="3.2"/><circle cx="176" cy="54" r="3.2"/><circle cx="202" cy="54" r="3.2"/></g>
      <circle cx="20" cy="39" r="3.2" fill="#ffe4a8"/>
    </svg>`}function Ui(s,t,e){return t.map(n=>`<button type="button" class="chip${n.value===e?" is-active":""}" data-group="${s}" data-value="${n.value}">${n.label}</button>`).join("")}const sl=Object.entries(aa).map(([s,t])=>({value:s,label:t.short})),rl=[{value:"clear",label:"Ясно"},{value:"cloudy",label:"Облачно"},{value:"snow",label:"Снег"},{value:"overcast",label:"Пасмурно"},{value:"fog",label:"Туман"}],ol=[{value:"high",label:"Высокое"},{value:"medium",label:"Среднее"},{value:"low",label:"Эконом"}],Mg=`
<svg class="menu-landscape" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#24435a"/><stop offset="1" stop-color="#132a39"/></linearGradient>
    <linearGradient id="hillMid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#122a36"/><stop offset="1" stop-color="#08161e"/></linearGradient>
    <linearGradient id="groundG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1d25"/><stop offset="1" stop-color="#050c11"/></linearGradient>
    <linearGradient id="trainG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c5c47"/><stop offset="0.55" stop-color="#1c3e31"/><stop offset="1" stop-color="#0d1e19"/></linearGradient>
    <linearGradient id="glowG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffcf8b" stop-opacity="0"/><stop offset="1" stop-color="#ffd695" stop-opacity=".85"/></linearGradient>
    <radialGradient id="headG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff1cd" stop-opacity=".95"/><stop offset="0.35" stop-color="#ffc873" stop-opacity=".45"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
    <pattern id="pines" width="46" height="80" patternUnits="userSpaceOnUse">
      <path d="M8 80 20 26l12 54H8Zm18 0L38 44l12 36H26Z" fill="#07141b"/>
    </pattern>
  </defs>
  <path d="M0 330 150 268l140 44 150-86 170 74 150-56 160 62 170-92 190 80 160-54v180H0Z" fill="url(#hillFar)" opacity=".72"/>
  <path d="M0 388 130 342l170 38 160-54 170 56 150-34 190 52 170-42 150 38 160-30v120H0Z" fill="url(#hillMid)"/>
  <rect x="0" y="432" width="1440" height="128" fill="url(#groundG)"/>
  <path d="M0 452c180-8 340-2 520 2 230 6 410-12 620-6 120 4 210 8 300 2v110H0Z" fill="url(#pines)" opacity=".78"/>
  <path d="M0 470c260-10 470 4 700 0 250-4 470-12 740-2v92H0Z" fill="#050d12" opacity=".86"/>
  <!-- catenary masts -->
  <g stroke="#0a161d" stroke-width="5" opacity=".9">
    <path d="M110 500V236M110 262h64M110 282l52-20"/>
    <path d="M470 462V222M470 246h56M470 268l46-20"/>
    <path d="M860 452V210M860 236h54M860 258l44-22"/>
    <path d="M1250 468V228M1250 252h56M1250 276l46-22"/>
  </g>
  <g stroke="#0a161d" stroke-width="2.2" fill="none" opacity=".85">
    <path d="M0 252c160 18 300 24 470 4M470 246c150 16 260 10 390-8M860 236c150 14 250 12 390-4M1250 252c80 8 140 6 190-8"/>
    <path d="M470 270c100 16 250 12 390-10M860 266c110 12 220 10 390-16"/>
  </g>
  <!-- rails -->
  <g stroke="#23343b" stroke-width="4" opacity=".9">
    <path d="M330 560 706 452M1180 560 772 452"/>
  </g>
  <g stroke="#141f25" stroke-width="10" opacity=".85">
    <path d="M288 560 696 452M1224 560 782 452"/>
  </g>
  <!-- VL80 inspired silhouette -->
  <g transform="translate(770 366)">
    <ellipse cx="120" cy="108" rx="270" ry="16" fill="#020608" opacity=".7"/>
    <rect x="0" y="30" width="420" height="52" rx="10" fill="url(#trainG)"/>
    <rect x="0" y="70" width="420" height="13" fill="#0a1814"/>
    <rect x="0" y="39" width="420" height="7" fill="#d9cfb1" opacity=".78"/>
    <rect x="0" y="22" width="420" height="10" rx="4" fill="#46504e"/>
    <rect x="424" y="48" width="40" height="32" rx="5" fill="#244a3a"/>
    <rect x="454" y="38" width="8" height="42" rx="3" fill="#0e1c18"/>
    <g fill="#0f2229"><rect x="428" y="38" width="28" height="16" rx="3"/></g>
    <g fill="#ffdd9c" opacity=".94">
      <rect x="22" y="44" width="20" height="12" rx="2"/><rect x="50" y="44" width="20" height="12" rx="2"/>
      <rect x="368" y="44" width="20" height="12" rx="2"/><rect x="396" y="44" width="20" height="12" rx="2"/>
    </g>
    <g stroke="#101b1e" stroke-width="4" fill="none" opacity=".9">
      <path d="M162 30 150 8h44l6 22M258 30l6-22h44l-12 22M150 12h120"/>
    </g>
    <g fill="#0d1214">
      <circle cx="56" cy="90" r="17"/><circle cx="92" cy="90" r="17"/><circle cx="136" cy="90" r="17"/>
      <circle cx="290" cy="90" r="17"/><circle cx="334" cy="90" r="17"/><circle cx="374" cy="90" r="17"/>
    </g>
    <g fill="#7a8482"><circle cx="56" cy="90" r="7"/><circle cx="92" cy="90" r="7"/><circle cx="136" cy="90" r="7"/><circle cx="290" cy="90" r="7"/><circle cx="334" cy="90" r="7"/><circle cx="374" cy="90" r="7"/></g>
  </g>
  <circle cx="502" cy="404" r="86" fill="url(#headG)"/>
  <path d="M500 398 140 520h-40Z" fill="url(#glowG)" opacity=".38"/>
</svg>`;class yg{constructor(t,e){this.root=t,this.game=e,this.settings={trainType:"vl80",startKm:0,time:"morning",weather:"snow",quality:"high"},this.overlay=null,this.radioItems=[],this.radioBusy=!1,this.hudState=null,this.lastHud=null,this.isTouch=window.matchMedia("(pointer: coarse)").matches,this.onStart=null,this.onGoMenu=null,this._build(),this._bind()}_build(){const t=Array.from({length:38},(e,n)=>{const i=(n*37.7+11)%100,r=9+n*13%11,o=-(n*7%r),a=2+n*5%4,c=.25+n*3%7/12;return`<i style="left:${i}%;width:${a}px;height:${a}px;opacity:${c};animation-duration:${r}s;animation-delay:${o}s"></i>`}).join("");this.root.insertAdjacentHTML("beforeend",`
      <section class="screen menu" id="menuScreen">
        <div class="menu-scene" aria-hidden="true">
          <div class="sky-glow"></div>
          <div class="aurora"></div>
          <div class="snowfall">${t}</div>
          ${Mg}
          <div class="menu-vignette"></div>
        </div>
        <div class="menu-wrap">
          <header class="menu-head">
            <div class="menu-eyebrow">
              <span class="rail-badge"><i class="live-dot"></i> ОКТЯБРЬСКАЯ ЖЕЛЕЗНАЯ ДОРОГА</span>
              <span>СЕВЕРНЫЙ ХОД · 3D-СИМУЛЯТОР</span>
            </div>
            <h1>МУРМАНСК <em>—</em> МОСКВА</h1>
            <p class="menu-lead">2094 километра по Кольскому Северу, Карелии и Валдаю. Кабина электровоза, пассажирские вагоны и живой мир за окном.</p>
          </header>
          <div class="menu-grid">
            <section class="glass panel mode-panel">
              <h2><span>01</span> Режим игры</h2>
              <div class="modes">
                <button type="button" class="mode-card is-active" data-mode="normal">
                  <span class="mode-icon">${Fe.train}</span>
                  <span class="mode-body">
                    <strong>Обычный маршрут</strong>
                    <small>Полное погружение: ведение состава, остановки, происшествия на переездах и эвакуация.</small>
                  </span>
                  <span class="mode-tag">Доступен</span>
                </button>
                <button type="button" class="mode-card is-disabled" disabled aria-disabled="true">
                  <span class="mode-icon">${Fe.sandbox}</span>
                  <span class="mode-body">
                    <strong>Песочница</strong>
                    <small>Свободная езда и переходы по маршруту. Появится в следующем обновлении.</small>
                  </span>
                  <span class="mode-tag soon">Скоро</span>
                </button>
              </div>
              <h2><span>02</span> Локомотив</h2>
              <div class="train-grid" id="trainGrid">
                ${Object.values(xr).map(e=>`
                  <button type="button" class="train-card${e.id===this.settings.trainType?" is-active":""}" data-train="${e.id}" style="--livery:${e.color}">
                    <span class="train-art">${xg(il[e.id].art)}</span>
                    <strong>${e.name}</strong>
                    <small>${il[e.id].cars}</small>
                    <em>до ${e.maxSpeed} км/ч</em>
                  </button>`).join("")}
              </div>
            </section>
            <section class="glass panel settings-panel">
              <h2><span>03</span> Поездка</h2>
              <div class="field">
                <label for="startSelect">Старт маршрута</label>
                <select id="startSelect">
                  ${_o.map(e=>`<option value="${e.km}"${e.km===this.settings.startKm?" selected":""}>${e.name} · ${e.km} км</option>`).join("")}
                </select>
              </div>
              <div class="field">
                <span>Время суток</span>
                <div class="chips" data-group="time">${Ui("time",sl,this.settings.time)}</div>
              </div>
              <div class="field">
                <span>Погода</span>
                <div class="chips" data-group="weather">${Ui("weather",rl,this.settings.weather)}</div>
              </div>
              <div class="field">
                <span>Графика</span>
                <div class="chips" data-group="quality">${Ui("quality",ol,this.settings.quality)}</div>
              </div>
              <button type="button" class="start-btn" id="startBtn">
                <span class="start-btn-copy">
                  <strong>Начать поездку</strong>
                  <small id="startSummary">Мурманск → Москва · ВЛ80С</small>
                </span>
                <span class="start-btn-arrow">${Fe.arrow}</span>
              </button>
              <p class="menu-hint"><kbd>W</kbd><kbd>S</kbd> тяга · <kbd>Пробел</kbd> тормоз · <kbd>E</kbd> выйти · <kbd>C</kbd> вид · <kbd>M</kbd> карта</p>
            </section>
          </div>
          <footer class="menu-foot">
            <span>© Северный ход · процедурная реконструкция маршрута</span>
            <span>Мурманск · Кола · Кандалакша · Петрозаводск · Санкт-Петербург · Тверь · Москва</span>
          </footer>
        </div>
      </section>

      <section class="screen loading" id="loadingScreen" hidden>
        <div class="load-inner">
          <div class="load-emblem">${Fe.logo}</div>
          <span class="load-kicker">СЕВЕРНЫЙ ХОД</span>
          <h2>Готовим поездку</h2>
          <p class="load-label" id="loadLabel">Размечаем маршрут…</p>
          <div class="load-bar"><i id="loadFill"></i></div>
          <div class="load-meta"><span id="loadPercent">0%</span><span>Мурманск — Москва · 2094 км</span></div>
          <p class="load-tip" id="loadTip"></p>
        </div>
      </section>

      <section class="hud" id="hud" hidden>
        <div class="hud-top">
          <div class="hud-brand glass">
            <span class="hud-logo">${Fe.logo}</span>
            <div class="hud-brand-copy">
              <span class="hud-eyebrow">СЕВЕРНЫЙ ХОД · <b id="hudRegion">Кольский Север</b></span>
              <strong>Мурманск — Москва</strong>
            </div>
            <div class="route-mini">
              <div class="route-line">
                <i id="routeFill"></i>
                <div class="route-ticks" id="routeTicks"></div>
                <b id="routeMarker"></b>
              </div>
              <div class="route-labels"><span>Мурманск</span><span class="mono" id="hudKm">0 км</span><span>Москва</span></div>
            </div>
          </div>
          <div class="hud-objective glass" id="objChip">
            <span class="obj-kicker">ЗАДАЧА</span>
            <strong id="objTitle">Следующая станция</strong>
            <div class="obj-row">
              <span id="objDetail"></span>
              <i class="obj-progress"><b id="objFill"></b></i>
            </div>
          </div>
          <div class="hud-actions">
            <button type="button" class="icon-btn glass" id="btnMap" title="Карта (M)">${Fe.map}<span>Карта</span></button>
            <button type="button" class="icon-btn glass" id="btnPause" title="Пауза (Esc)">${Fe.pause}<span>Пауза</span></button>
          </div>
        </div>

        <div class="hud-center">
          <div class="prompt" id="prompt" hidden><span class="prompt-key" id="promptKey">E</span><span id="promptLabel">Выйти из кабины</span></div>
          <div class="radio" id="radio" hidden>
            <span class="radio-wave"><i></i><i></i><i></i><i></i></span>
            <div class="radio-copy"><b id="radioSpeaker">ДСП</b><p id="radioText"></p></div>
          </div>
          <div class="toasts" id="toasts"></div>
          <div class="over-alert" id="overAlert" hidden>ПРЕВЫШЕНИЕ СКОРОСТИ</div>
        </div>

        <div class="hud-bottom">
          <section class="drive-panel glass" id="drivePanel">
            <div class="speedo">
              <svg viewBox="0 0 200 132" class="speedo-svg" aria-hidden="true">
                <path class="speedo-track" d="M24 116a76 76 0 0 1 152 0" pathLength="100"/>
                <path class="speedo-value" id="speedoValue" d="M24 116a76 76 0 0 1 152 0" pathLength="100"/>
                <g class="speedo-ticks">
                  <path d="M38 116V106M62 92l-7-8M100 78V66M138 92l7-8M162 116V106"/>
                </g>
              </svg>
              <div class="speedo-read">
                <span id="speedVal">0</span>
                <small>км/ч</small>
              </div>
              <div class="limit-sign" id="limitSign"><small>ОГР.</small><b id="limitVal">110</b></div>
            </div>
            <div class="drive-info">
              <div class="drive-train">
                <span class="livery-dot" id="liveryDot"></span>
                <div><strong id="hudTrainName">ВЛ80С</strong><small id="hudTrainSub">Электровоз переменного тока</small></div>
              </div>
              <div class="lever-row">
                <span>ТЯГА</span>
                <div class="bar"><i id="throttleBar"></i></div>
                <b class="mono" id="throttleVal">0%</b>
              </div>
              <div class="lever-row brake">
                <span>ТОРМОЗ</span>
                <div class="bar"><i id="brakeBar"></i></div>
                <b class="mono" id="brakeVal">0%</b>
              </div>
              <div class="drive-meta">
                <span class="chip-state" id="gearChip">ВПЕРЁД</span>
                <span class="chip-state" id="powerChip">ХОЛОСТОЙ ХОД</span>
              </div>
            </div>
          </section>

          <section class="control-panel glass" id="cabControls">
            <button type="button" class="ctrl ctrl-blue" data-hold="up"><span class="ctrl-top"><span class="ctrl-ico">${Fe.plus}</span><kbd>W</kbd></span><strong>Тяга +</strong></button>
            <button type="button" class="ctrl ctrl-red" data-hold="brake"><span class="ctrl-top"><span class="ctrl-ico">${Fe.minus}</span><kbd>Пробел</kbd></span><strong>Тормоз</strong></button>
            <button type="button" class="ctrl" data-hold="down"><span class="ctrl-top"><span class="ctrl-ico">${Fe.minus}</span><kbd>S</kbd></span><strong>Тяга −</strong></button>
            <button type="button" class="ctrl" data-hold="horn"><span class="ctrl-top"><span class="ctrl-ico">${Fe.horn}</span><kbd>H</kbd></span><strong>Тифон</strong></button>
            <button type="button" class="ctrl" data-action="camera"><span class="ctrl-top"><span class="ctrl-ico">${Fe.eye}</span><kbd>C</kbd></span><strong>Вид</strong></button>
            <button type="button" class="ctrl" data-action="reverse"><span class="ctrl-top"><span class="ctrl-ico">${Fe.swap}</span><kbd>R</kbd></span><strong>Реверс</strong></button>
            <button type="button" class="ctrl ctrl-wide ctrl-amber" data-action="interact" id="btnInteract"><span class="ctrl-top"><span class="ctrl-ico">${Fe.door}</span><kbd>E</kbd></span><strong id="btnInteractLabel">Выйти из кабины</strong></button>
          </section>

          <section class="foot-panel" id="footPanel" hidden>
            <div class="walk-hint glass" id="walkHint">
              <strong>Прогулка по составу</strong>
              <span>${this.isTouch?"Джойстик — идти · свайп по экрану — осмотреться":"WASD — идти · Shift — бежать · зажмите мышь и ведите, чтобы осмотреться"}</span>
            </div>
            <div class="joystick glass" id="joystick">
              <div class="joy-base"><div class="joy-knob" id="joyKnob"></div></div>
              <span>ХОДЬБА</span>
            </div>
            <div class="foot-buttons glass">
              <button type="button" class="ctrl ctrl-amber" data-action="interact" id="footInteract"><span class="ctrl-top"><span class="ctrl-ico">${Fe.door}</span><kbd>E</kbd></span><strong id="footInteractLabel">Взаимодействие</strong></button>
              <button type="button" class="ctrl" data-action="returnTrain" id="btnReturn"><span class="ctrl-top"><span class="ctrl-ico">${Fe.train}</span><kbd>T</kbd></span><strong>К составу</strong></button>
            </div>
          </section>
        </div>
        <div class="flash" id="flash"></div>
      </section>

      <section class="screen overlay" id="pauseScreen" hidden>
        <div class="glass modal pause-modal">
          <div class="modal-head">
            <span class="eyebrow">ПАУЗА</span>
            <h2>Поездка приостановлена</h2>
            <p id="pauseSummary">Мурманск — Москва</p>
          </div>
          <div class="pause-grid">
            <div class="pause-section"><h3>Время суток</h3><div class="chips" data-group="time" data-live="1">${Ui("time",sl,this.settings.time)}</div></div>
            <div class="pause-section"><h3>Погода</h3><div class="chips" data-group="weather" data-live="1">${Ui("weather",rl,this.settings.weather)}</div></div>
            <div class="pause-section"><h3>Графика</h3><div class="chips" data-group="quality" data-live="1">${Ui("quality",ol,this.settings.quality)}</div></div>
          </div>
          <div class="controls-help">
            <div>
              <h3>В кабине</h3>
              <p><kbd>W</kbd> / <kbd>S</kbd> — тяга и сброс</p>
              <p><kbd>Пробел</kbd> — тормоз (удерживайте)</p>
              <p><kbd>R</kbd> — реверс (на остановке)</p>
              <p><kbd>C</kbd> — вид из кабины / снаружи</p>
              <p><kbd>H</kbd> — тифон · <kbd>E</kbd> — выйти из кабины</p>
            </div>
            <div>
              <h3>Пешком</h3>
              <p><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> — идти · <kbd>Shift</kbd> — бежать</p>
              <p>Мышь / свайп — осмотреться</p>
              <p><kbd>E</kbd> — дверь, вход и выход</p>
              <p><kbd>T</kbd> — вернуться к составу</p>
              <p><kbd>M</kbd> — карта · <kbd>Esc</kbd> — пауза</p>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn primary" id="resumeBtn">Продолжить поездку</button>
            <button type="button" class="btn" id="muteBtn">Звук: вкл</button>
            <button type="button" class="btn ghost" id="toMenuBtn">В главное меню</button>
          </div>
        </div>
      </section>

      <section class="screen overlay" id="mapScreen" hidden>
        <div class="glass modal map-modal">
          <div class="map-head">
            <div><span class="eyebrow">КАРТА МАРШРУТА</span><h2>Мурманск — Москва · 2094 км</h2></div>
            <button type="button" class="icon-btn" id="mapClose" title="Закрыть">${Fe.close}</button>
          </div>
          <div class="map-body">
            <div class="map-canvas-wrap"><canvas id="mapCanvas"></canvas></div>
            <aside class="map-info" id="mapInfo"></aside>
          </div>
          <div class="map-legend">
            <span><i class="lg lg-station"></i> станции</span>
            <span><i class="lg lg-major"></i> крупные узлы</span>
            <span><i class="lg lg-train"></i> ваш поезд</span>
            <span><i class="lg lg-danger"></i> переезд с происшествием</span>
          </div>
        </div>
      </section>

      <section class="screen overlay" id="resultScreen" hidden>
        <div class="glass modal result-modal">
          <span class="eyebrow">МАРШРУТ ПРОЙДЕН</span>
          <h2>Москва · Ленинградский вокзал</h2>
          <p class="result-lead" id="resultLead">Состав прибыл в пункт назначения. Северный ход остался позади.</p>
          <div class="result-grid" id="resultGrid"></div>
          <div class="modal-actions">
            <button type="button" class="btn primary" id="resultContinue">Продолжить осмотр</button>
            <button type="button" class="btn ghost" id="resultMenu">В главное меню</button>
          </div>
        </div>
      </section>
    `),this.el={menu:document.getElementById("menuScreen"),loading:document.getElementById("loadingScreen"),hud:document.getElementById("hud"),pause:document.getElementById("pauseScreen"),map:document.getElementById("mapScreen"),result:document.getElementById("resultScreen"),loadFill:document.getElementById("loadFill"),loadLabel:document.getElementById("loadLabel"),loadPercent:document.getElementById("loadPercent"),loadTip:document.getElementById("loadTip"),startSummary:document.getElementById("startSummary"),startSelect:document.getElementById("startSelect"),prompt:document.getElementById("prompt"),promptKey:document.getElementById("promptKey"),promptLabel:document.getElementById("promptLabel"),radio:document.getElementById("radio"),radioSpeaker:document.getElementById("radioSpeaker"),radioText:document.getElementById("radioText"),toasts:document.getElementById("toasts"),overAlert:document.getElementById("overAlert"),flash:document.getElementById("flash"),speedoValue:document.getElementById("speedoValue"),speedVal:document.getElementById("speedVal"),limitVal:document.getElementById("limitVal"),limitSign:document.getElementById("limitSign"),throttleBar:document.getElementById("throttleBar"),brakeBar:document.getElementById("brakeBar"),throttleVal:document.getElementById("throttleVal"),brakeVal:document.getElementById("brakeVal"),gearChip:document.getElementById("gearChip"),powerChip:document.getElementById("powerChip"),drivePanel:document.getElementById("drivePanel"),cabControls:document.getElementById("cabControls"),footPanel:document.getElementById("footPanel"),btnInteractLabel:document.getElementById("btnInteractLabel"),btnInteract:document.getElementById("btnInteract"),footInteract:document.getElementById("footInteract"),footInteractLabel:document.getElementById("footInteractLabel"),btnReturn:document.getElementById("btnReturn"),walkHint:document.getElementById("walkHint"),joystick:document.getElementById("joystick"),joyKnob:document.getElementById("joyKnob"),hudRegion:document.getElementById("hudRegion"),hudKm:document.getElementById("hudKm"),routeFill:document.getElementById("routeFill"),routeMarker:document.getElementById("routeMarker"),routeTicks:document.getElementById("routeTicks"),objChip:document.getElementById("objChip"),objTitle:document.getElementById("objTitle"),objDetail:document.getElementById("objDetail"),objFill:document.getElementById("objFill"),hudTrainName:document.getElementById("hudTrainName"),hudTrainSub:document.getElementById("hudTrainSub"),liveryDot:document.getElementById("liveryDot"),muteBtn:document.getElementById("muteBtn"),pauseSummary:document.getElementById("pauseSummary"),mapInfo:document.getElementById("mapInfo"),mapCanvas:document.getElementById("mapCanvas"),resultGrid:document.getElementById("resultGrid"),resultLead:document.getElementById("resultLead")},this.el.routeTicks.innerHTML=Dt.majorStations.filter(e=>e.km>0&&e.km<ci).map(e=>`<i style="left:${e.km/ci*100}%" title="${e.name}"></i>`).join(""),this.el.loadTip.textContent=rr[Math.floor(Math.random()*rr.length)],this.isTouch&&document.body.classList.add("is-touch"),this._updateStartSummary(),this._bindHeldButtons(),this._bindJoystick()}_bind(){this.root.addEventListener("click",t=>{const e=t.target.closest(".chip[data-group]");if(e){const o=e.dataset.group,a=e.dataset.value;this.settings[o]=a,this._syncChips(o),e.closest("#pauseScreen")&&(this.game.applySettings({[o]:a}),this._syncChips(o)),this._updateStartSummary();return}const n=t.target.closest(".train-card[data-train]");if(n){this.settings.trainType=n.dataset.train,this.root.querySelectorAll(".train-card").forEach(o=>o.classList.toggle("is-active",o===n)),this._updateStartSummary(),this.game.trainType&&this.game.state;return}const i=t.target.closest("[data-action]");if(i){i.blur(),this.game.action(i.dataset.action);return}const r=t.target.closest("button");r&&r.blur()}),this.el.startSelect.addEventListener("change",()=>{this.settings.startKm=Number(this.el.startSelect.value)||0,this._updateStartSummary()}),document.getElementById("startBtn").addEventListener("click",()=>{this.onStart&&this.onStart({...this.settings})}),document.getElementById("btnPause").addEventListener("click",()=>this.openPause()),document.getElementById("btnMap").addEventListener("click",()=>this.openMap()),document.getElementById("mapClose").addEventListener("click",()=>this.closeMap()),document.getElementById("resumeBtn").addEventListener("click",()=>this.closePause()),document.getElementById("toMenuBtn").addEventListener("click",()=>{this.hidePause(),this._goMenu()}),document.getElementById("muteBtn").addEventListener("click",()=>{this.game.audio.setMuted(!this.game.audio.muted),this.el.muteBtn.textContent=this.game.audio.muted?"Звук: выкл":"Звук: вкл"}),document.getElementById("resultMenu").addEventListener("click",()=>{this.el.result.hidden=!0,this._goMenu()}),document.getElementById("resultContinue").addEventListener("click",()=>{this.el.result.hidden=!0,this.overlay=null,this.game.state="playing",this.game.resultSent=!0,this.game.lastTime=performance.now()})}_bindHeldButtons(){const t=this.root.querySelectorAll("[data-hold]");for(const e of t){const n=e.dataset.hold;let i=null;const r=o=>{i!==null&&o.pointerId!==i||(i=null,e.classList.remove("is-held"),this.game.setHeld(n,!1))};e.addEventListener("pointerdown",o=>{if(this.game.state==="playing"){o.preventDefault(),i=o.pointerId;try{e.setPointerCapture(o.pointerId)}catch{}e.classList.add("is-held"),this.game.setHeld(n,!0)}}),e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("lostpointercapture",r),e.addEventListener("contextmenu",o=>o.preventDefault())}}_bindJoystick(){const t=this.el.joystick,e=t.querySelector(".joy-base"),n=this.el.joyKnob;let i=null;const r=a=>{const c=e.getBoundingClientRect(),l=c.left+c.width/2,h=c.top+c.height/2,d=c.width*.34;let p=a.clientX-l,u=a.clientY-h;const g=Math.hypot(p,u);g>d&&(p=p/g*d,u=u/g*d),n.style.transform=`translate(${p}px, ${u}px)`,this.game.joy.x=p/d,this.game.joy.y=-u/d},o=()=>{i=null,n.style.transform="translate(0px, 0px)",this.game.joy.x=0,this.game.joy.y=0,t.classList.remove("is-active")};t.addEventListener("pointerdown",a=>{if(this.game.state==="playing"){a.preventDefault(),i=a.pointerId,t.classList.add("is-active");try{t.setPointerCapture(a.pointerId)}catch{}r(a)}}),t.addEventListener("pointermove",a=>{i===a.pointerId&&r(a)}),t.addEventListener("pointerup",a=>{i===a.pointerId&&o()}),t.addEventListener("pointercancel",o)}_goMenu(){this.onGoMenu&&this.onGoMenu()}_syncChips(t){this.root.querySelectorAll(`.chip[data-group="${t}"]`).forEach(e=>{e.classList.toggle("is-active",e.dataset.value===this.settings[t])})}_updateStartSummary(){const t=_o.find(i=>i.km===this.settings.startKm)||_o[0],e=xr[this.settings.trainType],n=(this.settings.startKm===0,"Москва");this.el.startSummary.textContent=`${t.name} → ${n} · ${e.name}`}showLoading(t=0,e=""){this.el.menu.hidden=!0,this.el.hud.hidden=!0,this.el.pause.hidden=!0,this.el.map.hidden=!0,this.el.result.hidden=!0,this.el.loading.hidden=!1,this.overlay=null,this.el.loadTip.textContent=rr[Math.floor(Math.random()*rr.length)],this.setLoading(t,e)}setLoading(t,e){const n=Li(t,0,1);this.el.loadFill.style.width=`${Math.round(n*100)}%`,this.el.loadPercent.textContent=`${Math.round(n*100)}%`,e&&(this.el.loadLabel.textContent=e)}loadingError(t){this.el.loadLabel.textContent="Не удалось запустить 3D-сцену. Обновите страницу или включите WebGL.",this.el.loadPercent.textContent="Ошибка",console.error(t)}showMenu(){this.el.loading.hidden=!0,this.el.hud.hidden=!0,this.el.pause.hidden=!0,this.el.map.hidden=!0,this.el.result.hidden=!0,this.el.menu.hidden=!1,this.overlay=null,this.radioItems=[],this.el.radio.hidden=!0,this._syncChips("time"),this._syncChips("weather"),this._syncChips("quality"),this._updateStartSummary()}showHUD(){this.el.menu.hidden=!0,this.el.loading.hidden=!0,this.el.pause.hidden=!0,this.el.map.hidden=!0,this.el.result.hidden=!0,this.el.hud.hidden=!1,this.overlay=null,this.radioItems=[],this.radioBusy=!1,this.lastHud=null,this.el.toasts.innerHTML="",this.el.prompt.hidden=!0,this.el.radio.hidden=!0}handleEscape(){if(!this.el.map.hidden){this.closeMap();return}if(!(this.el.result&&!this.el.result.hidden)){if(!this.el.pause.hidden){this.closePause();return}this.game.state==="playing"&&this.openPause()}}openPause(){if(this.game.state!=="playing")return;this.game.pause();const t=this.hudState;if(t){const e=Math.floor(t.tripTime/60),n=Math.floor(t.tripTime%60);this.el.pauseSummary.textContent=`${this.el.hudTrainName.textContent} · ${t.km.toFixed(1)} км из ${ci} км · в пути ${e}:${String(n).padStart(2,"0")}`}this._syncChips("time"),this._syncChips("weather"),this._syncChips("quality"),this.el.muteBtn.textContent=this.game.audio.muted?"Звук: выкл":"Звук: вкл",this.el.pause.hidden=!1,this.overlay="pause"}hidePause(){this.el.pause.hidden=!0,this.overlay==="pause"&&(this.overlay=null)}closePause(){this.hidePause(),this.game.resume()}openMap(){this.game.state==="playing"&&(this.game.pause(),this.overlay="map",this.el.map.hidden=!1,this._drawMap())}closeMap(){this.el.map.hidden||(this.el.map.hidden=!0,this.overlay=null,this.game.state==="paused"&&this.game.resume())}toggleMap(){this.el.map.hidden?this.openMap():this.closeMap()}showResult(t){const e=Math.floor(t.tripTime/60),n=Math.floor(t.tripTime%60);this.el.resultGrid.innerHTML=`
      <div><span>Пройдено</span><strong>${(t.distance/1e3).toFixed(1)} км</strong></div>
      <div><span>В пути</span><strong>${e}:${String(n).padStart(2,"0")}</strong></div>
      <div><span>Максимальная скорость</span><strong>${Math.round(t.maxSpeed)} км/ч</strong></div>
      <div><span>Происшествий</span><strong>${t.cleared}</strong></div>
      <div><span>Столкновений</span><strong>${t.collisions}</strong></div>
      <div><span>Локомотив</span><strong>${t.trainName}</strong></div>`,this.el.resultLead.textContent=t.collisions>0?"Состав прибыл в Москву. На переездах не обошлось без происшествий — но путь пройден до конца.":"Состав прибыл в Москву без столкновений. Северный ход остался позади.",this.el.result.hidden=!1,this.overlay="result"}showRadio(t,e,n="info"){this.radioItems.push({speaker:t,text:e,kind:n}),this._pumpRadio()}_pumpRadio(){if(this.radioBusy||!this.radioItems.length)return;if(this.el.hud.hidden){this.radioItems=[];return}const t=this.radioItems.shift();this.radioBusy=!0,this.el.radioSpeaker.textContent=t.speaker,this.el.radioText.textContent=t.text,this.el.radio.dataset.kind=t.kind,this.el.radio.hidden=!1,this.el.radio.classList.remove("is-in"),this.el.radio.offsetWidth,this.el.radio.classList.add("is-in");const e=Li(2600+t.text.length*42,3400,7200);setTimeout(()=>{this.el.radio.classList.remove("is-in"),setTimeout(()=>{this.radioBusy=!1,this.radioItems.length?this._pumpRadio():this.el.radio.hidden=!0},260)},e)}toast(t,e="info"){if(this.el.hud.hidden)return;const n=document.createElement("div");n.className=`toast toast-${e}`;const i={danger:"!",success:"✓",info:"i",station:"◆",warn:"!"};for(n.innerHTML=`<span class="toast-ico">${i[e]||"i"}</span><span>${t}</span>`,this.el.toasts.appendChild(n);this.el.toasts.children.length>4;)this.el.toasts.firstElementChild.remove();setTimeout(()=>n.classList.add("is-out"),3600),setTimeout(()=>n.remove(),4100)}flash(t="collision"){if(t==="collision"&&(this.el.flash.classList.remove("is-active"),this.el.flash.offsetWidth,this.el.flash.classList.add("is-active"),navigator.vibrate))try{navigator.vibrate([70,40,90])}catch{}}_setText(t,e){t&&t.textContent!==e&&(t.textContent=e)}updateHUD(t){if(!t)return;this.hudState=t;const e=this.lastHud||{},n=t.mode==="foot";(e.mode!==t.mode||e.inside!==t.inside)&&(this.el.hud.classList.toggle("mode-foot",n),this.el.drivePanel.hidden=n,this.el.cabControls.hidden=n,this.el.footPanel.hidden=!n,this.el.btnReturn.hidden=!(n&&!t.inside),this.el.joystick.hidden=!(n&&!this.isTouch),this.el.walkHint.hidden=n&&this.isTouch&&t.inside&&!1),(e.speed===void 0||Math.abs(e.speed-t.speed)>.05||e.limit!==t.limit)&&(this._setText(this.el.speedVal,String(Math.round(t.speed))),this.el.speedoValue.style.strokeDashoffset=String(100-Li(t.speed/180,0,1)*100),this._setText(this.el.limitVal,String(t.limit)),this.el.drivePanel.classList.toggle("is-overspeed",t.overspeed||t.speed>t.limit+2),this.el.overAlert.hidden=!t.overspeed);const i=Math.round(t.throttle*100),r=Math.round(t.brake*100);e.throttle!==t.throttle&&(this.el.throttleBar.style.width=`${i}%`,this._setText(this.el.throttleVal,`${i}%`)),e.brake!==t.brake&&(this.el.brakeBar.style.width=`${r}%`,this._setText(this.el.brakeVal,`${r}%`));const o=t.gear>0?"ВПЕРЁД":"НАЗАД";e.gear!==t.gear&&(this._setText(this.el.gearChip,o),this.el.gearChip.classList.toggle("reverse",t.gear<0));let a="ХОЛОСТОЙ ХОД",c="idle";n?(a="ПЕШИЙ РЕЖИМ",c="foot"):t.brake>.04?(a="ТОРМОЖЕНИЕ",c="brake"):t.doorsOpen?(a="ДВЕРИ ОТКРЫТЫ",c="warn"):t.powered&&(a=`ТЯГА · ${i}%`,c="traction");const l=a.replace(/\d+/g,"");if(e._powerKey!==l&&(this._setText(this.el.powerChip,a),this.el.powerChip.dataset.mode=c,e._powerKey=l),e.km===void 0||Math.abs(e.km-t.km)>.02||e.region!==t.region){this._setText(this.el.hudRegion,t.region),this._setText(this.el.hudKm,`${t.km.toFixed(1)} км`);const g=Li(t.progress*100,0,100);this.el.routeFill.style.width=`${g}%`,this.el.routeMarker.style.left=`${g}%`}const h=t.objective.title+"|"+t.objective.detail+"|"+t.objective.tone;e._objKey!==h&&(this._setText(this.el.objTitle,t.objective.title),this._setText(this.el.objDetail,t.objective.detail),this.el.objChip.dataset.tone=t.objective.tone||"normal",e._objKey=h);const d=Math.round(t.objective.progress*100);e._objProgress!==d&&(this.el.objFill.style.width=`${Li(d,0,100)}%`,e._objProgress=d);const p=t.trainName+t.mode;e._trainKey!==p&&(this._setText(this.el.hudTrainName,t.trainName),this._setText(this.el.hudTrainSub,t.trainSub),this.el.liveryDot.style.background=t.trainColor,e._trainKey=p);const u=t.prompt?`${t.prompt.label}|${t.prompt.key}|${t.prompt.disabled?1:0}`:"";if(e._promptKey!==u)if(e._promptKey=u,t.prompt?(this.el.prompt.hidden=!1,this.el.prompt.classList.toggle("is-disabled",!!t.prompt.disabled),this.el.promptKey.hidden=!t.prompt.key,t.prompt.key&&this._setText(this.el.promptKey,t.prompt.key),this._setText(this.el.promptLabel,t.prompt.label)):this.el.prompt.hidden=!0,n){const g=t.prompt&&!t.prompt.disabled?t.prompt.label:t.inside?"Подойдите к двери или кабине":"Подойдите к вагону";this._setText(this.el.footInteractLabel,g),this.el.footInteract.disabled=!(t.prompt&&t.prompt.action)}else if(t.mode==="cab"){const g=t.prompt&&t.prompt.action?t.prompt.label:"Остановите поезд";this._setText(this.el.btnInteractLabel,g),this.el.btnInteract.disabled=!(t.prompt&&t.prompt.action)}else this._setText(this.el.btnInteractLabel,"Сядьте в кабину (C)"),this.el.btnInteract.disabled=!0;this.lastHud={...t}}_drawMap(){const t=this.el.mapCanvas,e=this.hudState,n=this.game.headS,i=t.parentElement,r=Math.max(260,i.clientWidth),o=Math.max(360,i.clientHeight),a=Math.min(window.devicePixelRatio||1,2);t.width=Math.round(r*a),t.height=Math.round(o*a),t.style.width=`${r}px`,t.style.height=`${o}px`;const c=t.getContext("2d");c.setTransform(a,0,0,a,0,0),c.clearRect(0,0,r,o),c.fillStyle="rgba(7,18,24,0.72)",c.fillRect(0,0,r,o),c.strokeStyle="rgba(255,255,255,0.05)",c.lineWidth=1;for(let U=0;U<r;U+=34)c.beginPath(),c.moveTo(U,0),c.lineTo(U,o),c.stroke();for(let U=0;U<o;U+=34)c.beginPath(),c.moveTo(0,U),c.lineTo(r,U),c.stroke();let l=1/0,h=-1/0,d=1/0,p=-1/0;for(let U=0;U<Dt.count;U+=30){const z=Dt.x[U],X=Dt.z[U];z<l&&(l=z),z>h&&(h=z),X<d&&(d=X),X>p&&(p=X)}const _=Math.min((r-46*2)/(h-l),(o-34*2)/(p-d)),m=(r-(h-l)*_)/2-l*_,f=(o-(p-d)*_)/2-d*_,v=(U,z)=>[U*_+m,z*_+f];c.lineJoin="round",c.lineCap="round";const x=(U,z)=>{c.beginPath();for(let X=0;X<Dt.count;X+=24){const[B,J]=v(Dt.x[X],Dt.z[X]);X===0?c.moveTo(B,J):c.lineTo(B,J)}c.strokeStyle=z,c.lineWidth=U,c.stroke()};x(9,"rgba(79,179,165,0.14)"),x(3.2,"#4fb3a5");const M=Dt.pointAt(n),[w,E]=v(M.x,M.z);c.beginPath();for(let U=0;U<Dt.count&&!(U*Dt.step>n);U+=24){const[z,X]=v(Dt.x[U],Dt.z[U]);U===0?c.moveTo(z,X):c.lineTo(z,X)}c.lineTo(w,E),c.strokeStyle="#e0a84e",c.lineWidth=4.2,c.stroke();for(const U of Dt.lakes){const[z,X]=v(U.cx,U.cz);c.beginPath(),c.ellipse(z,X,6+U.rx*_*.9,5+U.rz*_*.9,0,0,Math.PI*2),c.fillStyle="rgba(76,132,162,0.28)",c.fill()}c.font="600 10.5px Manrope, system-ui, sans-serif";for(const U of Dt.stations){const z=Dt.pointAt(U.s),[X,B]=v(z.x,z.z),J=U.type==="major"||U.type==="terminal";if(c.beginPath(),c.arc(X,B,J?4:2.2,0,Math.PI*2),c.fillStyle=J?"#f3efe4":"#9fb0ad",c.fill(),J){c.strokeStyle="rgba(8,16,20,0.9)",c.lineWidth=1.4,c.stroke();const ct=U.km>1e3&&U.km<1700;c.textAlign=ct?"right":"left",c.fillStyle="#e9ede8",c.fillText(U.short,X+(ct?-9:9),B-5),c.fillStyle="rgba(193,208,204,0.7)",c.font='500 9px "JetBrains Mono", monospace',c.fillText(`${U.km} км`,X+(ct?-9:9),B+8),c.font="600 10.5px Manrope, system-ui, sans-serif"}}const A=this.game.incidents;if(A){const U=A.pending.slice(A.nextIndex,A.nextIndex+2);for(const z of U){const X=Dt.pointAt(z.s),[B,J]=v(X.x,X.z);c.beginPath(),c.arc(B,J,5.5,0,Math.PI*2),c.fillStyle="rgba(224,82,74,0.28)",c.fill(),c.beginPath(),c.arc(B,J,2.6,0,Math.PI*2),c.fillStyle="#ff6b5f",c.fill()}}const P=9+Math.sin(performance.now()/260)*2.2;c.beginPath(),c.arc(w,E,P,0,Math.PI*2),c.fillStyle="rgba(224,168,78,0.24)",c.fill(),c.beginPath(),c.arc(w,E,5,0,Math.PI*2),c.fillStyle="#0b1518",c.fill(),c.lineWidth=2.4,c.strokeStyle="#f0b75c",c.stroke(),c.beginPath(),c.arc(w,E,2,0,Math.PI*2),c.fillStyle="#ffe1a4",c.fill();const S=Dt.kmAt(n),y=Dt.majorStations.find(U=>U.s>n+20),R=Dt.stations.find(U=>U.s>n+15),D=Dt.region(n),k=Math.round(e?e.speed:Math.abs(this.game.v)*3.6),W=y?Math.max(0,Math.round((y.s-n)/1e3)):0;this.el.mapInfo.innerHTML=`
      <div class="map-km"><span>ТЕКУЩАЯ ПОЗИЦИЯ</span><strong>${S.toFixed(1)} <small>км</small></strong></div>
      <div class="map-progress"><i style="width:${Li(S/ci*100,0,100)}%"></i></div>
      <dl>
        <div><dt>Регион</dt><dd>${D.name}</dd></div>
        <div><dt>Скорость</dt><dd>${k} км/ч</dd></div>
        <div><dt>Ближайшая станция</dt><dd>${R?`${R.name} · ${Math.max(0,(R.s-n)/1e3).toFixed(1)} км`:"Москва"}</dd></div>
        <div><dt>Следующий узел</dt><dd>${y?`${y.name} · ${W} км`:"Москва"}</dd></div>
        <div><dt>Время в пути</dt><dd>${e?`${Math.floor(e.tripTime/60)}:${String(Math.floor(e.tripTime%60)).padStart(2,"0")}`:"—"}</dd></div>
      </dl>`}}const Xl=document.getElementById("app"),vo=document.getElementById("scene");let ue=null,Ae=null;function Sg(s,t){console.error(s,t);const e=document.createElement("div");e.className="fatal-screen",e.innerHTML=`
    <div class="fatal-card">
      <span class="eyebrow">СЕВЕРНЫЙ ХОД</span>
      <h2>Не удалось запустить симулятор</h2>
      <p>${s}</p>
      <button type="button" class="btn primary" onclick="location.reload()">Обновить страницу</button>
    </div>`,Xl.appendChild(e)}function al(){try{ue=new vg(vo)}catch(c){Sg("Похоже, браузер не поддерживает WebGL или аппаратное ускорение отключено. Включите WebGL и попробуйте снова.",c);return}Ae=new yg(Xl,ue),ue.on({onToast:(c,l)=>Ae.toast(c,l),onFlash:c=>Ae.flash(c),onRadio:(c,l,h)=>Ae.showRadio(c,l,h),onResult:c=>Ae.showResult(c)});let s=!1,t=!1;Ae.onStart=async c=>{if(!s){s=!0,Ae.showLoading(.02,"Размечаем маршрут Мурманск — Москва…");try{await ue.start(c,(h,d)=>Ae.setLoading(h,d)),t=!0,Ae.showHUD();const l=ue.getHudState();l&&Ae.updateHUD(l)}catch(l){console.error(l),Ae.loadingError(l)}finally{s=!1}}},Ae.onGoMenu=()=>{ue.goIdle(),Ae.showMenu()};const e={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"brake",ShiftLeft:"run",ShiftRight:"run"},n=new Map,i=c=>{const l=n.get(c);if(l){n.delete(c);for(const h of n.values())if(h===l)return;ue.setHeld(l,!1)}},r=()=>{n.clear(),ue.clearHeld()};window.addEventListener("keydown",c=>{if(c.metaKey||c.ctrlKey||c.altKey)return;const l=c.target,h=l&&l.closest&&l.closest("input, select, textarea");if(c.code==="Escape"){c.repeat||Ae.handleEscape(),c.preventDefault();return}if(ue.state!=="playing")return void 0;if(h)return;if(c.code==="KeyM"){c.repeat||Ae.toggleMap(),c.preventDefault();return}const d=e[c.code];if(d){if(c.preventDefault(),c.repeat||n.has(c.code))return;n.set(c.code,d),ue.setHeld(d,!0);return}if(!c.repeat)switch(c.code){case"KeyE":c.preventDefault(),ue.action("interact");break;case"KeyC":c.preventDefault(),ue.action("camera");break;case"KeyR":c.preventDefault(),ue.action("reverse");break;case"KeyT":c.preventDefault(),ue.action("returnTrain");break;case"KeyH":c.preventDefault(),n.set(c.code,"horn"),ue.setHeld("horn",!0);break}}),window.addEventListener("keyup",c=>{const l=n.get(c.code);l&&(l==="horn"?(n.delete(c.code),ue.setHeld("horn",!1)):i(c.code))}),window.addEventListener("blur",()=>{r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(r(),ue.state==="playing"&&Ae.openPause())});const o=()=>{ue.audio&&ue.audio.ensure&&ue.audio.ensure()};window.addEventListener("pointerdown",o,{passive:!0}),window.addEventListener("touchend",o,{passive:!0}),vo.addEventListener("contextmenu",c=>c.preventDefault()),vo.addEventListener("wheel",c=>c.preventDefault(),{passive:!1}),document.addEventListener("gesturestart",c=>c.preventDefault()),performance.now();function a(c){if(requestAnimationFrame(a),ue.tick(c),ue.state==="playing"||ue.state==="paused"&&Ae.overlay||ue.state==="result"){const l=ue.getHudState();l&&Ae.updateHUD(l)}}Ae.showMenu(),requestAnimationFrame(a),window.__rzd={game:ue,ui:Ae}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",al,{once:!0}):al();
