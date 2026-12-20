(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Mo="187",Oh=0,tl=1,Bh=2,cr=1,zh=2,ls=3,ui=0,He=1,rn=2,Ui=0,hs=1,el=2,nl=3,il=4,kh=5,Ni=100,Gh=101,Hh=102,Vh=103,Wh=104,Xh=200,qh=201,Yh=202,Kh=203,Pc=204,Lc=205,$h=206,Zh=207,Jh=208,Qh=209,jh=210,tu=211,eu=212,nu=213,iu=214,Aa=0,Ra=1,Ca=2,fs=3,Pa=4,La=5,Ia=6,Da=7,Ic=0,su=1,ru=2,Fn=0,Dc=1,Nc=2,Uc=3,So=4,Fc=5,Oc=6,Bc=7,zc=300,Oi=301,ps=302,Wr=303,Xr=304,ms=1e3,Un=1001,Na=1002,Le=1003,au=1004,Ts=1005,qe=1006,qr=1007,$n=1008,Je=1009,kc=1010,Gc=1011,gs=1012,yo=1013,wn=1014,pn=1015,En=1016,bo=1017,wo=1018,Bi=1020,Hc=35902,Vc=35899,Wc=1021,Xc=1022,Sn=1023,Jn=1026,Zn=1027,Eo=1028,To=1029,di=1030,Ao=1031,Ro=1033,hr=33776,ur=33777,dr=33778,fr=33779,Ua=35840,Fa=35841,Oa=35842,Ba=35843,za=36196,ka=37492,Ga=37496,Ha=37488,Va=37489,vr=37490,Wa=37491,Xa=37808,qa=37809,Ya=37810,Ka=37811,$a=37812,Za=37813,Ja=37814,Qa=37815,ja=37816,to=37817,eo=37818,no=37819,io=37820,so=37821,ro=36492,ao=36494,oo=36495,lo=36283,co=36284,Mr=36285,ho=36286,ou=3200,uo=0,lu=1,Kn="",Pe="srgb",Sr="srgb-linear",yr="linear",re="srgb",Yr=7680,cu=519,hu=512,uu=513,du=514,qc=515,fu=516,pu=517,Yc=518,Kc=519,$c=35044,zi=35048,sl="300 es",mn=2e3,xs=2001;function mu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gu(){const s=br("canvas");return s.style.display="block",s}const rl={};function wr(...s){const t="THREE."+s.shift();console.log(t,...s)}function Zc(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Nt(...s){s=Zc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=Zc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function pr(...s){const t=s.join(" ");t in rl||(rl[t]=!0,Nt(...s))}function xu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const _u={[Aa]:Aa,[Ca]:Ia,[Pa]:Pa,[fs]:La,[Ra]:Ra,[Ia]:Ca,[Da]:Da,[La]:fs};class fi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kr=Math.PI/180,Er=180/Math.PI;function pi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[s&255]+Ue[s>>8&255]+Ue[s>>16&255]+Ue[s>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function vu(s,t){return(s%t+t)%t}function $r(s,t,e){return(1-e)*s+e*t}function Mu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Dr(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jc(s,t){if(t.constructor===Float32Array)return s;const e=Dr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Qc(s,t){if(t.constructor===Float32Array)return s;const e=Dr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const zo=class zo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zo.prototype.isVector2=!0;let Ut=zo;class jn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==p||h!==g){let m=c*d+l*p+h*g+u*x;m<0&&(d=-d,p=-p,g=-g,x=-x,m=-m);let f=1-o;if(m<.9995){const v=Math.acos(m),T=Math.sin(v);f=Math.sin(f*v)/T,o=Math.sin(o*v)/T,c=c*f+d*o,l=l*f+p*o,h=h*f+g*o,u=u*f+x*o}else{c=c*f+d*o,l=l*f+p*o,h=h*f+g*o,u=u*f+x*o;const v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-o*p,t[e+2]=l*g+h*p+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),p=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ko=class ko{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(al.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zr.copy(this).projectOnVector(t),this.sub(Zr)}reflect(t){return this.sub(Zr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ko.prototype.isVector3=!0;let U=ko;const Zr=new U,al=new jn,Go=class Go{constructor(t,e,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=i[0],m=i[3],f=i[6],v=i[1],T=i[4],M=i[7],w=i[2],E=i[5],_=i[8];return r[0]=a*x+o*v+c*w,r[3]=a*m+o*T+c*E,r[6]=a*f+o*M+c*_,r[1]=l*x+h*v+u*w,r[4]=l*m+h*T+u*E,r[7]=l*f+h*M+u*_,r[2]=d*x+p*v+g*w,r[5]=d*m+p*T+g*E,r[8]=d*f+p*M+g*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jr.makeScale(t,e)),this}rotate(t){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jr.makeRotation(-t)),this}translate(t,e){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Go.prototype.isMatrix3=!0;let Ot=Go;const Jr=new Ot,ol=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Su(){const s={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?yr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Sr]:{primaries:t,whitePoint:n,transfer:yr,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:re,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),s}const $t=Su();function On(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let xi;class yu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xi===void 0&&(xi=br("canvas")),xi.width=t.width,xi.height=t.height;const i=xi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=br("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bu=0;class Co{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Qr(i[a].image)):r.push(Qr(i[a]))}else r=Qr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Qr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}let wu=0;const jr=new U;class Oe extends fi{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=Un,i=Un,r=qe,a=$n,o=Sn,c=Je,l=Oe.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=pi(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jr).x}get height(){return this.source.getSize(jr).y}get depth(){return this.source.getSize(jr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=zc;Oe.DEFAULT_ANISOTROPY=1;const Ho=class Ho{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(l+1)/2,M=(p+1)/2,w=(f+1)/2,E=(h+d)/4,_=(u+x)/4,y=(g+m)/4;return T>M&&T>w?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=E/n,r=_/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=y/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=_/r,i=y/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ho.prototype.isVector4=!0;let xe=Ho;class Eu extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Co(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends Eu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jc extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tu extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ir=class Ir{constructor(t,e,n,i,r,a,o,c,l,h,u,d,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,d,p,g,x,m)}set(t,e,n,i,r,a,o,c,l,h,u,d,p,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ir().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/_i.setFromMatrixColumn(t,0).length(),r=1/_i.setFromMatrixColumn(t,1).length(),a=1/_i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,g=l*h,x=l*u;e[0]=d+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,g=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Au,t,Ru)}lookAt(t,e,n){const i=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Gn.crossVectors(n,$e),Gn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Gn.crossVectors(n,$e)),Gn.normalize(),As.crossVectors($e,Gn),i[0]=Gn.x,i[4]=As.x,i[8]=$e.x,i[1]=Gn.y,i[5]=As.y,i[9]=$e.y,i[2]=Gn.z,i[6]=As.z,i[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],v=n[3],T=n[7],M=n[11],w=n[15],E=i[0],_=i[4],y=i[8],R=i[12],P=i[1],C=i[5],D=i[9],z=i[13],L=i[2],B=i[6],q=i[10],k=i[14],it=i[3],G=i[7],O=i[11],K=i[15];return r[0]=a*E+o*P+c*L+l*it,r[4]=a*_+o*C+c*B+l*G,r[8]=a*y+o*D+c*q+l*O,r[12]=a*R+o*z+c*k+l*K,r[1]=h*E+u*P+d*L+p*it,r[5]=h*_+u*C+d*B+p*G,r[9]=h*y+u*D+d*q+p*O,r[13]=h*R+u*z+d*k+p*K,r[2]=g*E+x*P+m*L+f*it,r[6]=g*_+x*C+m*B+f*G,r[10]=g*y+x*D+m*q+f*O,r[14]=g*R+x*z+m*k+f*K,r[3]=v*E+T*P+M*L+w*it,r[7]=v*_+T*C+M*B+w*G,r[11]=v*y+T*D+M*q+w*O,r[15]=v*R+T*z+M*k+w*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15],v=c*p-l*d,T=o*p-l*u,M=o*d-c*u,w=a*p-l*h,E=a*d-c*h,_=a*u-o*h;return e*(x*v-m*T+f*M)-n*(g*v-m*w+f*E)+i*(g*T-x*w+f*_)-r*(g*M-x*E+m*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+i*(r*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],v=e*o-n*a,T=e*c-i*a,M=e*l-r*a,w=n*c-i*o,E=n*l-r*o,_=i*l-r*c,y=h*x-u*g,R=h*m-d*g,P=h*f-p*g,C=u*m-d*x,D=u*f-p*x,z=d*f-p*m,L=v*z-T*D+M*C+w*P-E*R+_*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/L;return t[0]=(o*z-c*D+l*C)*B,t[1]=(i*D-n*z-r*C)*B,t[2]=(x*_-m*E+f*w)*B,t[3]=(d*E-u*_-p*w)*B,t[4]=(c*P-a*z-l*R)*B,t[5]=(e*z-i*P+r*R)*B,t[6]=(m*M-g*_-f*T)*B,t[7]=(h*_-d*M+p*T)*B,t[8]=(a*D-o*P+l*y)*B,t[9]=(n*P-e*D-r*y)*B,t[10]=(g*E-x*M+f*v)*B,t[11]=(u*M-h*E-p*v)*B,t[12]=(o*R-a*C-c*y)*B,t[13]=(e*C-n*R+i*y)*B,t[14]=(x*T-g*w-m*v)*B,t[15]=(h*w-u*T+d*v)*B,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,v=c*l,T=c*h,M=c*u,w=n.x,E=n.y,_=n.z;return i[0]=(1-(x+f))*w,i[1]=(p+M)*w,i[2]=(g-T)*w,i[3]=0,i[4]=(p-M)*E,i[5]=(1-(d+f))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(g+T)*_,i[9]=(m-v)*_,i[10]=(1-(d+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_i.set(i[0],i[1],i[2]).length();const o=_i.set(i[4],i[5],i[6]).length(),c=_i.set(i[8],i[9],i[10]).length();r<0&&(a=-a),hn.copy(this);const l=1/a,h=1/o,u=1/c;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,i,r,a,o=mn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i);let g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===mn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===xs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=mn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),p=-(n+i)/(n-i);let g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===mn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===xs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ir.prototype.isMatrix4=!0;let te=Ir;const _i=new U,hn=new te,Au=new U(0,0,0),Ru=new U(1,1,1),Gn=new U,As=new U,$e=new U,cl=new te,hl=new jn;class Tn{constructor(t=0,e=0,n=0,i=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hl.setFromEuler(this),this.setFromQuaternion(hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class Po{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cu=0;const ul=new U,vi=new jn,Rn=new te,Rs=new U,Yi=new U,Pu=new U,Lu=new jn,dl=new U(1,0,0),fl=new U(0,1,0),pl=new U(0,0,1),ml={type:"added"},Iu={type:"removed"},Mi={type:"childadded",child:null},ta={type:"childremoved",child:null};class ue extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ue.DEFAULT_UP.clone();const t=new U,e=new Tn,n=new jn,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Ot}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.multiply(vi),this}rotateOnWorldAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.premultiply(vi),this}rotateX(t){return this.rotateOnAxis(dl,t)}rotateY(t){return this.rotateOnAxis(fl,t)}rotateZ(t){return this.rotateOnAxis(pl,t)}translateOnAxis(t,e){return ul.copy(t).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dl,t)}translateY(t){return this.translateOnAxis(fl,t)}translateZ(t){return this.translateOnAxis(pl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rs.copy(t):Rs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Yi,Rs,this.up):Rn.lookAt(Rs,Yi,this.up),this.quaternion.setFromRotationMatrix(Rn),i&&(Rn.extractRotation(i.matrixWorld),vi.setFromRotationMatrix(Rn),this.quaternion.premultiply(vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ml),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Iu),ta.child=t,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ml),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,t,Pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,Lu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ue.DEFAULT_UP=new U(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class jt extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Du={type:"move"};class ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Du)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function na(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class At{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=$t.workingColorSpace){if(t=vu(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=na(a,r,t+1/3),this.g=na(a,r,t),this.b=na(a,r,t-1/3)}return $t.colorSpaceToWorking(this,i),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return $t.workingToColorSpace(Fe.copy(this),t),Math.round(Zt(Fe.r*255,0,255))*65536+Math.round(Zt(Fe.g*255,0,255))*256+Math.round(Zt(Fe.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Fe.copy(this),e);const n=Fe.r,i=Fe.g,r=Fe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Pe){$t.workingToColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,i=Fe.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(Cs);const n=$r(Hn.h,Cs.h,e),i=$r(Hn.s,Cs.s,e),r=$r(Hn.l,Cs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new At;At.NAMES=th;class Lo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new Lo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Io{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=n}clone(){return new Io(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fo extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const un=new U,Cn=new U,ia=new U,Pn=new U,Si=new U,yi=new U,gl=new U,sa=new U,ra=new U,aa=new U,oa=new xe,la=new xe,ca=new xe;class an{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){un.subVectors(i,e),Cn.subVectors(n,e),ia.subVectors(t,e);const a=un.dot(un),o=un.dot(Cn),c=un.dot(ia),l=Cn.dot(Cn),h=Cn.dot(ia),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pn.x),c.addScaledVector(a,Pn.y),c.addScaledVector(o,Pn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return oa.setScalar(0),la.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(t,e),la.fromBufferAttribute(t,n),ca.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(oa,r.x),a.addScaledVector(la,r.y),a.addScaledVector(ca,r.z),a}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),Cn.subVectors(t,e),un.cross(Cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),un.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return an.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Si.subVectors(i,n),yi.subVectors(r,n),sa.subVectors(t,n);const c=Si.dot(sa),l=yi.dot(sa);if(c<=0&&l<=0)return e.copy(n);ra.subVectors(t,i);const h=Si.dot(ra),u=yi.dot(ra);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Si,a);aa.subVectors(t,r);const p=Si.dot(aa),g=yi.dot(aa);if(g>=0&&p<=g)return e.copy(r);const x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(yi,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return gl.subVectors(r,i),o=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(gl,o);const f=1/(m+x+d);return a=x*f,o=d*f,e.copy(n).addScaledVector(Si,a).addScaledVector(yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class mi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ps.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ps.copy(n.boundingBox)),Ps.applyMatrix4(t.matrixWorld),this.union(Ps)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ki),Ls.subVectors(this.max,Ki),bi.subVectors(t.a,Ki),wi.subVectors(t.b,Ki),Ei.subVectors(t.c,Ki),Vn.subVectors(wi,bi),Wn.subVectors(Ei,wi),si.subVectors(bi,Ei);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-si.z,si.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,si.z,0,-si.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-si.y,si.x,0];return!ha(e,bi,wi,Ei,Ls)||(e=[1,0,0,0,1,0,0,0,1],!ha(e,bi,wi,Ei,Ls))?!1:(Is.crossVectors(Vn,Wn),e=[Is.x,Is.y,Is.z],ha(e,bi,wi,Ei,Ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ln=[new U,new U,new U,new U,new U,new U,new U,new U],dn=new U,Ps=new mi,bi=new U,wi=new U,Ei=new U,Vn=new U,Wn=new U,si=new U,Ki=new U,Ls=new U,Is=new U,ri=new U;function ha(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ri.fromArray(s,r);const o=i.x*Math.abs(ri.x)+i.y*Math.abs(ri.y)+i.z*Math.abs(ri.z),c=t.dot(ri),l=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Se=new U,Ds=new Ut;let Nu=0;class Qe extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?Dr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ds.fromBufferAttribute(this,e),Ds.applyMatrix3(t),this.setXY(e,Ds.x,Ds.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qc(t,this.array)}}class eh extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nh extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Uu=new mi,$i=new U,ua=new U;class gi{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Uu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$i.subVectors(t,this.center);const e=$i.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector($i,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($i.copy(t.center).add(ua)),this.expandByPoint($i.copy(t.center).sub(ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Fu=0;const sn=new te,da=new ue,Ti=new U,Ze=new mi,Zi=new mi,Re=new U;class ve extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mu(t)?nh:eh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return da.lookAt(t),da.updateMatrix(),this.applyMatrix4(da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Zi.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(Ze.min,Zi.min),Ze.expandByPoint(Re),Re.addVectors(Ze.max,Zi.max),Ze.expandByPoint(Re)):(Ze.expandByPoint(Zi.min),Ze.expandByPoint(Zi.max))}Ze.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Re.fromBufferAttribute(o,l),c&&(Ti.fromBufferAttribute(t,l),Re.add(Ti)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new U,c[R]=new U;const h=new U,u=new U,d=new U,p=new Ut,g=new Ut,x=new Ut,m=new U,f=new U;function v(R,P,C){l[R]=l[P]=l[C]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,C),u.sub(h),d.sub(h),g.sub(p),x.sub(p);const D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(D),f.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(D),o[R].add(m),o[P].add(m),o[C].add(m),c[R].add(f),c[P].add(f),c[C].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,P=T.length;R<P;++R){const C=T[R],D=C.start,z=C.count;for(let L=D,B=D+z;L<B;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new U,w=new U,E=new U,_=new U;function y(R){E.fromBufferAttribute(i,R),_.copy(E);const P=o[R];M.copy(P),M.sub(E.multiplyScalar(E.dot(P))).normalize(),w.crossVectors(_,P);const D=w.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,P=n.count;R<P;++R)l[R]&&y(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Qe(d,h,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ou{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=xl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=xl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function xl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=pi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const ze=new U;class Tr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Dr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Tr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jc(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qc(t,this.data.array)}}const fa=new U,Bu=new U,zu=new Ot;class Yn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=fa.subVectors(n,e).cross(Bu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(fa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zu.getNormalMatrix(t),i=this.coplanarPoint(fa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ku=0;class ti extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=hs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Lc,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ih extends ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ai;const Ji=new U,Ri=new U,Ci=new U,Pi=new Ut,Qi=new Ut,sh=new te,Ns=new U,ji=new U,Us=new U,_l=new Ut,pa=new Ut,vl=new Ut;class Gu extends ue{constructor(t=new ih){if(super(),this.isSprite=!0,this.type="Sprite",Ai===void 0){Ai=new ve;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ou(e,5);Ai.setIndex([0,1,2,0,2,3]),Ai.setAttribute("position",new Tr(n,3,0,!1)),Ai.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=Ai,this.material=t,this.center=new Ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ri.setFromMatrixScale(this.matrixWorld),sh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ci.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ri.multiplyScalar(-Ci.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Fs(Ns.set(-.5,-.5,0),Ci,a,Ri,i,r),Fs(ji.set(.5,-.5,0),Ci,a,Ri,i,r),Fs(Us.set(.5,.5,0),Ci,a,Ri,i,r),_l.set(0,0),pa.set(1,0),vl.set(1,1);let o=t.ray.intersectTriangle(Ns,ji,Us,!1,Ji);if(o===null&&(Fs(ji.set(-.5,.5,0),Ci,a,Ri,i,r),pa.set(0,1),o=t.ray.intersectTriangle(Ns,Us,ji,!1,Ji),o===null))return;const c=t.ray.origin.distanceTo(Ji);c<t.near||c>t.far||e.push({distance:c,point:Ji.clone(),uv:an.getInterpolation(Ji,Ns,ji,Us,_l,pa,vl,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Fs(s,t,e,n,i,r){Pi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Qi.x=r*Pi.x-i*Pi.y,Qi.y=i*Pi.x+r*Pi.y):Qi.copy(Pi),s.copy(t),s.x+=Qi.x,s.y+=Qi.y,s.applyMatrix4(sh)}const In=new U,ma=new U,Os=new U,Bs=new U;class Nr{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ma.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),Bs.copy(this.origin).sub(ma);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Os),o=Bs.dot(this.direction),c=-Bs.dot(Os),l=Bs.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ma).addScaledVector(Os,d),p}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);const n=In.dot(this.direction),i=In.dot(In)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,i,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,f=n.x-a.x,v=n.y-a.y,T=n.z-a.z,M=Math.abs(c),w=Math.abs(l),E=Math.abs(h);let _,y,R,P,C,D,z,L,B,q,k,it;if(M>=w&&M>=E?(R=c,D=u,B=g,it=f,c>=0?(_=l,y=h,P=d,C=p,z=x,L=m,q=v,k=T):(_=h,y=l,P=p,C=d,z=m,L=x,q=T,k=v)):w>=E?(R=l,D=d,B=x,it=v,l>=0?(_=h,y=c,P=p,C=u,z=m,L=g,q=T,k=f):(_=c,y=h,P=u,C=p,z=g,L=m,q=f,k=T)):(R=h,D=p,B=m,it=T,h>=0?(_=c,y=l,P=u,C=d,z=g,L=x,q=f,k=v):(_=l,y=c,P=d,C=u,z=x,L=g,q=v,k=f)),R===0)return null;const G=_/R,O=y/R,K=1/R,st=P-G*D,St=C-O*D,X=z-G*B,tt=L-O*B,xt=q-G*it,Z=k-O*it,nt=xt*tt-Z*X,_t=st*Z-St*xt,Kt=X*St-tt*st;if(i){if(nt<0||_t<0||Kt<0)return null}else if((nt<0||_t<0||Kt<0)&&(nt>0||_t>0||Kt>0))return null;const bt=nt+_t+Kt;if(bt===0)return null;const Ht=K*(nt*D+_t*B+Kt*it);return(bt>0?Ht<0:Ht>0)?null:this.at(Ht/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yn extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ml=new te,ai=new Nr,zs=new gi,Sl=new U,ks=new U,Gs=new U,Hs=new U,ga=new U,Vs=new U,yl=new U,Ws=new U;class It extends ue{constructor(t=new ve,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Vs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(ga.fromBufferAttribute(u,t),a?Vs.addScaledVector(ga,h):Vs.addScaledVector(ga.sub(e),h))}e.add(Vs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(r),ai.copy(t.ray).recast(t.near),!(zs.containsPoint(ai.origin)===!1&&(ai.intersectSphere(zs,Sl)===null||ai.origin.distanceToSquared(Sl)>(t.far-t.near)**2))&&(Ml.copy(r).invert(),ai.copy(t.ray).applyMatrix4(Ml),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,w=T;M<w;M+=3){const E=o.getX(M),_=o.getX(M+1),y=o.getX(M+2);i=Xs(this,f,t,n,l,h,u,E,_,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const v=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);i=Xs(this,a,t,n,l,h,u,v,T,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,w=T;M<w;M+=3){const E=M,_=M+1,y=M+2;i=Xs(this,f,t,n,l,h,u,E,_,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const v=m,T=m+1,M=m+2;i=Xs(this,a,t,n,l,h,u,v,T,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Hu(s,t,e,n,i,r,a,o){let c;if(t.side===He?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===ui,o),c===null)return null;Ws.copy(o),Ws.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ws);return l<e.near||l>e.far?null:{distance:l,point:Ws.clone(),object:s}}function Xs(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,ks),s.getVertexPosition(c,Gs),s.getVertexPosition(l,Hs);const h=Hu(s,t,e,n,ks,Gs,Hs,yl);if(h){const u=new U;an.getBarycoord(yl,ks,Gs,Hs,u),i&&(h.uv=an.getInterpolatedAttribute(i,o,c,l,u,new Ut)),r&&(h.uv1=an.getInterpolatedAttribute(r,o,c,l,u,new Ut)),a&&(h.normal=an.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new U,materialIndex:0};an.getNormal(ks,Gs,Hs,d.normal),h.face=d,h.barycoord=u}return h}class rh extends Oe{constructor(t=null,e=1,n=1,i,r,a,o,c,l=Le,h=Le,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl extends Qe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Li=new te,wl=new te,qs=[],El=new mi,Vu=new te,ts=new It,es=new gi;class Bn extends It{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),El.copy(t.boundingBox).applyMatrix4(Li),this.boundingBox.union(El)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),es.copy(t.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ts.geometry=this.geometry,ts.material=this.material,ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),es.copy(this.boundingSphere),es.applyMatrix4(n),t.ray.intersectsSphere(es)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Li),wl.multiplyMatrices(n,Li),ts.matrixWorld=wl,ts.raycast(t,qs);for(let a=0,o=qs.length;a<o;a++){const c=qs[a];c.instanceId=r,c.object=this,e.push(c)}qs.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new rh(new Float32Array(i*this.count),i,this.count,Eo,pn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const oi=new gi,Wu=new Ut(.5,.5),Ys=new U;class _s{constructor(t=new Yn,e=new Yn,n=new Yn,i=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],v=r[12],T=r[13],M=r[14],w=r[15];if(i[0].setComponents(l-a,p-h,f-g,w-v).normalize(),i[1].setComponents(l+a,p+h,f+g,w+v).normalize(),i[2].setComponents(l+o,p+u,f+x,w+T).normalize(),i[3].setComponents(l-o,p-u,f-x,w-T).normalize(),n)i[4].setComponents(c,d,m,M).normalize(),i[5].setComponents(l-c,p-d,f-m,w-M).normalize();else if(i[4].setComponents(l-c,p-d,f-m,w-M).normalize(),e===mn)i[5].setComponents(l+c,p+d,f+m,w+M).normalize();else if(e===xs)i[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){oi.center.set(0,0,0);const e=Wu.distanceTo(t.center);return oi.radius=.7071067811865476+e,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ys.x=i.normal.x>0?t.max.x:t.min.x,Ys.y=i.normal.y>0?t.max.y:t.min.y,Ys.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Tl=new te;class Do{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];Tl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new _s),n[i].setFromProjectionMatrix(Tl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new _s),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Do().copy(this)}}class ah extends ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ar=new U,Rr=new U,Al=new te,ns=new Nr,Ks=new gi,xa=new U,Rl=new U;let Xu=class extends ue{constructor(t=new ve,e=new ah){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ar.fromBufferAttribute(e,i-1),Rr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ar.distanceTo(Rr);t.setAttribute("lineDistance",new ie(n,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(i),Ks.radius+=r,t.ray.intersectsSphere(Ks)===!1)return;Al.copy(i).invert(),ns.copy(t.ray).applyMatrix4(Al);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=l){const f=h.getX(x),v=h.getX(x+1),T=$s(this,t,ns,c,f,v,x);T&&e.push(T)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(p),f=$s(this,t,ns,c,x,m,g-1);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=l){const f=$s(this,t,ns,c,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){const x=$s(this,t,ns,c,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $s(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(Ar.fromBufferAttribute(o,i),Rr.fromBufferAttribute(o,r),e.distanceSqToSegment(Ar,Rr,xa,Rl)>n)return;xa.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(xa);if(!(l<t.near||l>t.far))return{distance:l,point:Rl.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Cl=new U,Pl=new U;class qu extends Xu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Cl.fromBufferAttribute(e,i),Pl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cl.distanceTo(Pl);t.setAttribute("lineDistance",new ie(n,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class oh extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ll=new te,po=new Nr,Zs=new gi,Js=new U;class Yu extends ue{constructor(t=new ve,e=new oh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(i),Zs.radius+=r,t.ray.intersectsSphere(Zs)===!1)return;Ll.copy(i).invert(),po.copy(t.ray).applyMatrix4(Ll);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,x=p;g<x;g++){const m=l.getX(g);Js.fromBufferAttribute(u,m),Il(Js,m,c,i,t,e,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,x=p;g<x;g++)Js.fromBufferAttribute(u,g),Il(Js,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Il(s,t,e,n,i,r,a){const o=po.distanceSqToPoint(s);if(o<e){const c=new U;po.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class lh extends Oe{constructor(t=[],e=Oi,n,i,r,a,o,c,l,h){super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vi extends Oe{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ki extends Oe{constructor(t,e,n=wn,i,r,a,o=Le,c=Le,l,h=Jn,u=1){if(h!==Jn&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ch extends ki{constructor(t,e=wn,n=Oi,i,r,a=Le,o=Le,c,l=Jn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class hh extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class le extends ve{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(x,m,f,v,T,M,w,E,_,y,R){const P=M/_,C=w/y,D=M/2,z=w/2,L=E/2,B=_+1,q=y+1;let k=0,it=0;const G=new U;for(let O=0;O<q;O++){const K=O*C-z;for(let st=0;st<B;st++){const St=st*P-D;G[x]=St*v,G[m]=K*T,G[f]=L,l.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[f]=E>0?1:-1,h.push(G.x,G.y,G.z),u.push(st/_),u.push(1-O/y),k+=1}}for(let O=0;O<y;O++)for(let K=0;K<_;K++){const st=d+K+B*O,St=d+K+B*(O+1),X=d+(K+1)+B*(O+1),tt=d+(K+1)+B*O;c.push(st,St,tt),c.push(St,X,tt),it+=6}o.addGroup(p,it,R),p+=it,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ss extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new U,h=new Ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*i;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ke extends ve{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const x=[],m=n/2;let f=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(p,2));function v(){const M=new U,w=new U;let E=0;const _=(e-t)/n;for(let y=0;y<=r;y++){const R=[],P=y/r,C=P*(e-t)+t;for(let D=0;D<=i;D++){const z=D/i,L=z*c+o,B=Math.sin(L),q=Math.cos(L);w.x=C*B,w.y=-P*n+m,w.z=C*q,u.push(w.x,w.y,w.z),M.set(B,_,q).normalize(),d.push(M.x,M.y,M.z),p.push(z,1-P),R.push(g++)}x.push(R)}for(let y=0;y<i;y++)for(let R=0;R<r;R++){const P=x[R][y],C=x[R+1][y],D=x[R+1][y+1],z=x[R][y+1];(t>0||R!==0)&&(h.push(P,C,z),E+=3),(e>0||R!==r-1)&&(h.push(C,D,z),E+=3)}l.addGroup(f,E,0),f+=E}function T(M){const w=g,E=new Ut,_=new U;let y=0;const R=M===!0?t:e,P=M===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*P,0),d.push(0,P,0),p.push(.5,.5),g++;const C=g;for(let D=0;D<=i;D++){const L=D/i*c+o,B=Math.cos(L),q=Math.sin(L);_.x=R*q,_.y=m*P,_.z=R*B,u.push(_.x,_.y,_.z),d.push(0,P,0),E.x=B*.5+.5,E.y=q*.5*P+.5,p.push(E.x,E.y),g++}for(let D=0;D<i;D++){const z=w+D,L=C+D;M===!0?h.push(L,L+1,z):h.push(L+1,L,z),y+=3}l.addGroup(f,y,M===!0?1:2),f+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cr extends Ke{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Cr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class No extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const T=new U,M=new U,w=new U;for(let E=0;E<e.length;E+=3)p(e[E+0],T),p(e[E+1],M),p(e[E+2],w),c(T,M,w,v)}function c(v,T,M,w){const E=w+1,_=[];for(let y=0;y<=E;y++){_[y]=[];const R=v.clone().lerp(M,y/E),P=T.clone().lerp(M,y/E),C=E-y;for(let D=0;D<=C;D++)D===0&&y===E?_[y][D]=R:_[y][D]=R.clone().lerp(P,D/C)}for(let y=0;y<E;y++)for(let R=0;R<2*(E-y)-1;R++){const P=Math.floor(R/2);R%2===0?(d(_[y][P+1]),d(_[y+1][P]),d(_[y][P])):(d(_[y][P+1]),d(_[y+1][P+1]),d(_[y+1][P]))}}function l(v){const T=new U;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(v),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){const v=new U;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];const M=m(v)/2/Math.PI+.5,w=f(v)/Math.PI+.5;a.push(M,1-w)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const T=a[v+0],M=a[v+2],w=a[v+4],E=Math.max(T,M,w),_=Math.min(T,M,w);E>.9&&_<.1&&(T<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,T){const M=v*3;T.x=t[M+0],T.y=t[M+1],T.z=t[M+2]}function g(){const v=new U,T=new U,M=new U,w=new U,E=new Ut,_=new Ut,y=new Ut;for(let R=0,P=0;R<r.length;R+=9,P+=6){v.set(r[R+0],r[R+1],r[R+2]),T.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),E.set(a[P+0],a[P+1]),_.set(a[P+2],a[P+3]),y.set(a[P+4],a[P+5]),w.copy(v).add(T).add(M).divideScalar(3);const C=m(w);x(E,P+0,v,C),x(_,P+2,T,C),x(y,P+4,M,C)}}function x(v,T,M,w){w<0&&v.x===1&&(a[T]=v.x-1),M.x===0&&M.z===0&&(a[T]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.vertices,t.indices,t.radius,t.detail)}}class Uo extends No{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Uo(t.radius,t.detail)}}class Ye extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){const v=f*d-a;for(let T=0;T<l;T++){const M=T*u-r;g.push(M,-v,0),x.push(0,0,1),m.push(T/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){const T=v+l*f,M=v+l*(f+1),w=v+1+l*(f+1),E=v+1+l*f;p.push(T,M,E),p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.widthSegments,t.heightSegments)}}class ys extends ve{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new U,d=new U,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){const v=[],T=f/n,M=a+T*o,w=t*Math.cos(M),E=Math.sqrt(t*t-w*w);let _=0;f===0&&a===0?_=.5/e:f===n&&c===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){const R=y/e,P=i+R*r;u.x=-E*Math.cos(P),u.y=w,u.z=E*Math.sin(P),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+_,1-T),v.push(l++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){const T=h[f][v+1],M=h[f][v],w=h[f+1][v],E=h[f+1][v+1];(f!==0||a>0)&&p.push(T,M,E),(f!==n-1||c<Math.PI)&&p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ys(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ur extends ve{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],h=[],u=[],d=new U,p=new U,g=new U;for(let x=0;x<=n;x++){const m=a+x/n*o;for(let f=0;f<=i;f++){const v=f/i*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),l.push(p.x,p.y,p.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(p,d).normalize(),h.push(g.x,g.y,g.z),u.push(f/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){const f=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,T=(i+1)*(x-1)+m,M=(i+1)*x+m;c.push(f,v,M),c.push(v,T,M)}this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ur(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Gi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Dl(i))i.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Dl(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ke(s){const t={};for(let e=0;e<s.length;e++){const n=Gi(s[e]);for(const i in n)t[i]=n[i]}return t}function Dl(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ku(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function uh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const $u={clone:Gi,merge:ke};var Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=Ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=Ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new At().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(i.value);break;case"m4":this.uniforms[n].value=new te().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Qu extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bt extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ju extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class td extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Fr extends ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class dh extends Fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const _a=new te,Nl=new U,Ul=new U;class Fo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Je,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Nl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nl),Ul.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ul),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){_a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(_a,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;t.coordinateSystem===xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Qs=new U,js=new jn,xn=new U;class fh extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qs,js,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qs,js,xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Qs,js,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qs,js,xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new U,Fl=new Ut,Ol=new Ut;class Xe extends fh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,Fl,Ol),e.subVectors(Ol,Fl)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ed extends Fo{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Er*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Or extends Fr{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ed}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class nd extends Fo{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0}}class us extends Fr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class ph extends fh{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class id extends Fo{constructor(){super(new ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mr extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new id}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ii=-90,Di=1;class mo extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xe(Ii,Di,t,e);i.layers=this.layers,this.add(i);const r=new Xe(Ii,Di,t,e);r.layers=this.layers,this.add(r);const a=new Xe(Ii,Di,t,e);a.layers=this.layers,this.add(a);const o=new Xe(Ii,Di,t,e);o.layers=this.layers,this.add(o);const c=new Xe(Ii,Di,t,e);c.layers=this.layers,this.add(c);const l=new Xe(Ii,Di,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class sd extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Bl=new te;class rd{constructor(t,e,n=0,i=1/0){this.ray=new Nr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bl),this}intersectObject(t,e=!0,n=[]){return go(t,this,n,e),n.sort(zl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)go(t[i],this,n,e);return n.sort(zl),n}}function zl(s,t){return s.distance-t.distance}function go(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)go(r[a],t,e,!0)}}class ad{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Nt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function kl(s,t,e,n){const i=od(n);switch(e){case Wc:return s*t;case Eo:return s*t/i.components*i.byteLength;case To:return s*t/i.components*i.byteLength;case di:return s*t*2/i.components*i.byteLength;case Ao:return s*t*2/i.components*i.byteLength;case Xc:return s*t*3/i.components*i.byteLength;case Sn:return s*t*4/i.components*i.byteLength;case Ro:return s*t*4/i.components*i.byteLength;case hr:case ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fa:case Ba:return Math.max(s,16)*Math.max(t,8)/4;case Ua:case Oa:return Math.max(s,8)*Math.max(t,8)/2;case za:case ka:case Ha:case Va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ga:case vr:case Wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case $a:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Za:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case to:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case eo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case no:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case io:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case so:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ro:case ao:case oo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case lo:case co:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Mr:case ho:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function od(s){switch(s){case Je:case kc:return{byteLength:1,components:1};case gs:case Gc:case En:return{byteLength:2,components:1};case bo:case wo:return{byteLength:2,components:4};case wn:case yo:case pn:return{byteLength:4,components:1};case Hc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mo}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mo);function mh(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ld(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xd=`#ifdef USE_BATCHING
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
#endif`,_d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Id=`#define PI 3.141592653589793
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
} // validated`,Dd=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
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
#endif`,of=`uniform sampler2D dfgLUT;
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
}`,lf=`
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vf=`#if defined( USE_POINTS_UV )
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
#endif`,Mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bf=`#if defined( USE_MORPHCOLORS )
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
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`#ifdef USE_MORPHTARGETS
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
#endif`,Tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,If=`#ifdef USE_NORMALMAP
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
#endif`,Df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kf=`float getShadowMask() {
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
}`,$f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,Jf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform float backgroundBlurriness;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,xp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ep=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Ip=`#define PHONG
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
}`,Dp=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,Up=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,kp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:xd,batching_vertex:_d,begin_vertex:vd,beginnormal_vertex:Md,bsdfs:Sd,iridescence_fragment:yd,bumpmap_pars_fragment:bd,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ad,color_fragment:Rd,color_pars_fragment:Cd,color_pars_vertex:Pd,color_vertex:Ld,common:Id,defaultnormal_vertex:Dd,displacementmap_pars_vertex:Nd,displacementmap_vertex:Ud,emissivemap_fragment:Fd,emissivemap_pars_fragment:Od,colorspace_fragment:Bd,colorspace_pars_fragment:zd,envmap_fragment:kd,envmap_common_pars_fragment:Gd,envmap_pars_fragment:Hd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:tf,envmap_vertex:Wd,fog_vertex:Xd,fog_pars_vertex:qd,fog_fragment:Yd,fog_pars_fragment:Kd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:Zd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Qd,lights_pars_begin:jd,lights_toon_fragment:ef,lights_toon_pars_fragment:nf,lights_phong_fragment:sf,lights_phong_pars_fragment:rf,lights_physical_fragment:af,lights_physical_pars_fragment:of,lights_fragment_begin:lf,lights_fragment_maps:cf,lights_fragment_end:hf,lightprobes_pars_fragment:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:xf,map_particle_fragment:_f,map_particle_pars_fragment:vf,metalnessmap_fragment:Mf,metalnessmap_pars_fragment:Sf,morphinstance_vertex:yf,morphcolor_vertex:bf,morphnormal_vertex:wf,morphtarget_pars_vertex:Ef,morphtarget_vertex:Tf,normal_fragment_begin:Af,normal_fragment_maps:Rf,normal_pars_fragment:Cf,normal_pars_vertex:Pf,normal_vertex:Lf,normalmap_pars_fragment:If,clearcoat_normal_fragment_begin:Df,clearcoat_normal_fragment_maps:Nf,clearcoat_pars_fragment:Uf,iridescence_pars_fragment:Ff,opaque_fragment:Of,packing:Bf,premultiplied_alpha_fragment:zf,project_vertex:kf,dithering_fragment:Gf,dithering_pars_fragment:Hf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:qf,shadowmap_vertex:Yf,shadowmask_pars_fragment:Kf,skinbase_vertex:$f,skinning_pars_vertex:Zf,skinning_vertex:Jf,skinnormal_vertex:Qf,specularmap_fragment:jf,specularmap_pars_fragment:tp,tonemapping_fragment:ep,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:ap,uv_vertex:op,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distance_vert:xp,distance_frag:_p,equirect_vert:vp,equirect_frag:Mp,linedashed_vert:Sp,linedashed_frag:yp,meshbasic_vert:bp,meshbasic_frag:wp,meshlambert_vert:Ep,meshlambert_frag:Tp,meshmatcap_vert:Ap,meshmatcap_frag:Rp,meshnormal_vert:Cp,meshnormal_frag:Pp,meshphong_vert:Lp,meshphong_frag:Ip,meshphysical_vert:Dp,meshphysical_frag:Np,meshtoon_vert:Up,meshtoon_frag:Fp,points_vert:Op,points_frag:Bp,shadow_vert:zp,shadow_frag:kp,sprite_vert:Gp,sprite_frag:Hp},Mt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Mn={basic:{uniforms:ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:ke([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:ke([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new At(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:ke([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:ke([Mt.points,Mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:ke([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:ke([Mt.common,Mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:ke([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:ke([Mt.sprite,Mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:ke([Mt.common,Mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:ke([Mt.lights,Mt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Mn.physical={uniforms:ke([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const tr={r:0,b:0,g:0},Vp=new te,gh=new Ot;gh.set(-1,0,0,0,1,0,0,0,1);function Wp(s,t,e,n,i,r){const a=new At(0);let o=i===!0?0:1,c,l,h=null,u=0,d=null;function p(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){const M=v.backgroundBlurriness>0;T=t.get(T,M)}return T}function g(v){let T=!1;const M=p(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),T=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,T){const M=p(T);M&&M.isCubeTexture?(l===void 0&&(l=new It(new le(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Gi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gh),l.material.toneMapped=$t.getTransfer(M.colorSpace)!==re,(h!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new It(new Ye(2,2),new Qn({name:"BackgroundMaterial",uniforms:Gi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=$t.getTransfer(M.colorSpace)!==re,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,T){v.getRGB(tr,uh(s)),e.buffers.color.setClear(tr.r,tr.g,tr.b,T,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:x,dispose:f}}function Xp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(C,D,z,L,B){let q=!1;const k=u(C,L,z,D);r!==k&&(r=k,l(r.object)),q=p(C,L,z,B),q&&g(C,L,z,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(C,D,z,L),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return s.createVertexArray()}function l(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function u(C,D,z,L){const B=L.wireframe===!0;let q=n[D.id];q===void 0&&(q={},n[D.id]=q);const k=C.isInstancedMesh===!0?C.id:0;let it=q[k];it===void 0&&(it={},q[k]=it);let G=it[z.id];G===void 0&&(G={},it[z.id]=G);let O=G[B];return O===void 0&&(O=d(c()),G[B]=O),O}function d(C){const D=[],z=[],L=[];for(let B=0;B<e;B++)D[B]=0,z[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:L,object:C,attributes:{},index:null}}function p(C,D,z,L){const B=r.attributes,q=D.attributes;let k=0;const it=z.getAttributes();for(const G in it)if(it[G].location>=0){const K=B[G];let st=q[G];if(st===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(st=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(st=C.instanceColor)),K===void 0||K.attribute!==st||st&&K.data!==st.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function g(C,D,z,L){const B={},q=D.attributes;let k=0;const it=z.getAttributes();for(const G in it)if(it[G].location>=0){let K=q[G];K===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(K=C.instanceColor));const st={};st.attribute=K,K&&K.data&&(st.data=K.data),B[G]=st,k++}r.attributes=B,r.attributesNum=k,r.index=L}function x(){const C=r.newAttributes;for(let D=0,z=C.length;D<z;D++)C[D]=0}function m(C){f(C,0)}function f(C,D){const z=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;z[C]=1,L[C]===0&&(s.enableVertexAttribArray(C),L[C]=1),B[C]!==D&&(s.vertexAttribDivisor(C,D),B[C]=D)}function v(){const C=r.newAttributes,D=r.enabledAttributes;for(let z=0,L=D.length;z<L;z++)D[z]!==C[z]&&(s.disableVertexAttribArray(z),D[z]=0)}function T(C,D,z,L,B,q,k){k===!0?s.vertexAttribIPointer(C,D,z,B,q):s.vertexAttribPointer(C,D,z,L,B,q)}function M(C,D,z,L){x();const B=L.attributes,q=z.getAttributes(),k=D.defaultAttributeValues;for(const it in q){const G=q[it];if(G.location>=0){let O=B[it];if(O===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(O=C.instanceColor)),O!==void 0){const K=O.normalized,st=O.itemSize,St=t.get(O);if(St===void 0)continue;const X=St.buffer,tt=St.type,xt=St.bytesPerElement,Z=tt===s.INT||tt===s.UNSIGNED_INT||O.gpuType===yo;if(O.isInterleavedBufferAttribute){const nt=O.data,_t=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,Kt=O.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let bt=0;bt<G.locationSize;bt++)f(G.location+bt,nt.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let bt=0;bt<G.locationSize;bt++)m(G.location+bt);s.bindBuffer(s.ARRAY_BUFFER,X);for(let bt=0;bt<G.locationSize;bt++)T(G.location+bt,st/G.locationSize,tt,K,_t*xt,(Kt+st/G.locationSize*bt)*xt,Z)}else{if(O.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)f(G.location+nt,O.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let nt=0;nt<G.locationSize;nt++)m(G.location+nt);s.bindBuffer(s.ARRAY_BUFFER,X);for(let nt=0;nt<G.locationSize;nt++)T(G.location+nt,st/G.locationSize,tt,K,st*xt,st/G.locationSize*nt*xt,Z)}}else if(k!==void 0){const K=k[it];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(G.location,K);break;case 3:s.vertexAttrib3fv(G.location,K);break;case 4:s.vertexAttrib4fv(G.location,K);break;default:s.vertexAttrib1fv(G.location,K)}}}}v()}function w(){R();for(const C in n){const D=n[C];for(const z in D){const L=D[z];for(const B in L){const q=L[B];for(const k in q)h(q[k].object),delete q[k];delete L[B]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;const D=n[C.id];for(const z in D){const L=D[z];for(const B in L){const q=L[B];for(const k in q)h(q[k].object),delete q[k];delete L[B]}}delete n[C.id]}function _(C){for(const D in n){const z=n[D];for(const L in z){const B=z[L];if(B[C.id]===void 0)continue;const q=B[C.id];for(const k in q)h(q[k].object),delete q[k];delete B[C.id]}}}function y(C){for(const D in n){const z=n[D],L=C.isInstancedMesh===!0?C.id:0,B=z[L];if(B!==void 0){for(const q in B){const k=B[q];for(const it in k)h(k[it].object),delete k[it];delete B[q]}delete z[L],Object.keys(z).length===0&&delete n[D]}}}function R(){P(),a=!0,r!==i&&(r=i,l(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function qp(s,t,e){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Sn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const y=_===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Je&&_!==pn&&!y&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Nt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:w,samples:E}}function Kp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Yn,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,T=v*4;let M=f.clippingState||null;c.value=M,M=h(g,d,T,p);for(let w=0;w!==T;++w)M[w]=e[w];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const f=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,M=p;T!==x;++T,M+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class Oo extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new lh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new le(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Ui});r.uniforms.tEquirect.value=e;const a=new It(i,r),o=e.minFilter;return e.minFilter===$n&&(e.minFilter=qe),new mo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const Gl=256,$p=3,Zp=20,xh=256,_h=16,Jp=3,Qp=new U,jp=new At;class Pr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new It(new le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=Qp}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(jp));const m=new mo(n,i,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gl,Mu(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===ps?this._setSize(t.image.length===0?Gl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Hl(t,!1,!1),n=Math.log2(t)-$p;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hl(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Oi||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wl()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vl()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t0(),this._integrationMaterial=e0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_h);for(let a=0;a<=n;a++){const o=Pr.lodToRoughness(a,n);if(a>n-Jp)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(xh*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=n0());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}}function Hl(s,t,e){return new Oo(s,{minFilter:$n,generateMipmaps:t,type:En,colorSpace:Sr,depthBuffer:e})}function bs(s,t,e){return new Qn({name:s,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:He,blending:Ui,depthTest:!1,depthWrite:!1})}function t0(){return bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xh}u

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
	`)}function e0(){return bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_h}},`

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
	`)}function n0(){return bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zp}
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
	`)}function Vl(){return bs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wl(){return bs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function i0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===Wr||p===Xr)if(t.has(d)){const g=t.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const x=new Oo(g.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===Wr||p===Xr,x=p===Oi||p===ps;if(g||x){let m=e.get(d);const f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new Pr(s)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const v=d.image;return g&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new Pr(s)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===Wr?d.mapping=Oi:p===Xr&&(d.mapping=ps),d}function c(d){let p=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&p++;return p===g}function l(d){const p=d.target;p.removeEventListener("dispose",l);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(d){const p=d.target;p.removeEventListener("dispose",h);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function s0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&pr("WebGLRenderer: "+n+" extension not supported."),i}}}function r0(s,t,e,n){const i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(const m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);const x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){const x=g.attributes;for(const m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(g){const x=g.index,m=g.attributes.position;let f=0;if(m===void 0)return;const v=x!==null?x.array.length:m.array.length/3-1,T=m.count>=65535?nh:eh,M=new T(Math.ceil(v/3)*6,1),w=M.array;if(x!==null){const _=x.array;f=x.version;for(let y=0,R=0;y<v;y+=3){const P=_[y+0],C=_[y+1],D=_[y+2];w[R++]=P,w[R++]=C,w[R++]=C,w[R++]=D,w[R++]=D,w[R++]=P}}else{f=m.version;for(let _=0,y=0;_<v;_+=3){const R=_+0,P=_+1,C=_+2;w[y++]=R,w[y++]=P,w[y++]=P,w[y++]=C,w[y++]=C,w[y++]=R}}M.version=f;const E=r.get(g);E&&t.remove(E),r.set(g,M)}function d(g){const x=r.get(g);if(x){const m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return r.get(g)}function p(){for(const g in i){const x=i[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function a0(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function o0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function l0(s,t,e){const n=new WeakMap,i=new xe;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let P=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",P)};var p=P;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let w=o.attributes.position.count*M,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const _=new Float32Array(w*E*4*u),y=new jc(_,w,E,u);y.type=pn,y.needsUpdate=!0;const R=M*4;for(let C=0;C<u;C++){const D=f[C],z=v[C],L=T[C],B=w*E*4*C;for(let q=0;q<D.count;q++){const k=q*R;g===!0&&(i.fromBufferAttribute(D,q),_[B+k+0]=i.x,_[B+k+1]=i.y,_[B+k+2]=i.z,_[B+k+3]=0),x===!0&&(i.fromBufferAttribute(z,q),_[B+k+4]=i.x,_[B+k+5]=i.y,_[B+k+6]=i.z,_[B+k+7]=0),m===!0&&(i.fromBufferAttribute(L,q),_[B+k+8]=i.x,_[B+k+9]=i.y,_[B+k+10]=i.z,_[B+k+11]=L.itemSize===4?i.w:1)}}d={count:u,texture:y,size:new Ut(w,E)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function c0(s,t,e,n,i){let r=new WeakMap;function a(l){const h=i.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const h0={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[So]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function u0(s,t,e,n,i,r){const a=new bn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new ve;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));const u=new Qu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new It(h,u),p=new ph(-1,1,1,-1,0,1);let g=null,x=null,m=!1,f,v=null,T=[],M=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),c!==null&&c.setSize(w,E);for(let _=0;_<T.length;_++){const y=T[_];y.setSize&&y.setSize(w,E)}},this.setEffects=function(w){T=w,M=T.length>0&&T[0].isRenderPass===!0;const E=a.width,_=a.height;T.length>0&&o===null&&(o=new bn(E,_,{type:En,depthBuffer:!1,stencilBuffer:!1}),c=new bn(E,_,{type:En,depthBuffer:!1,stencilBuffer:!1}));const y=i===!0&&T.some(R=>R.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&l===null&&(l=new ki(E,_),r===!0&&(l.format=Zn,l.type=Bi)),a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let R=0;R<T.length;R++){const P=T[R];P.setSize&&P.setSize(E,_),y&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(w,E){if(m||w.toneMapping===Fn&&T.length===0)return!1;if(v=E,E!==null){const _=E.width,y=E.height;(a.width!==_||a.height!==y)&&this.setSize(_,y)}return M===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=Fn,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=f,m=!0;let _=a,y=o;for(let R=0;R<T.length;R++){const P=T[R];P.enabled!==!1&&(P.render(w,y,_,E),P.needsSwap!==!1&&(_=y,y=y===o?c:o))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,u.defines={},$t.getTransfer(g)===re&&(u.defines.SRGB_TRANSFER="");const R=h0[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(v),w.render(d,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const vh=new Oe,Mh=new ki(1,1),Sh=new ch(1),yh=new jc,bh=new Tu,wh=new lh,Xl=[],ql=[],Yl=new Float32Array(16),Kl=new Float32Array(9),$l=new Float32Array(4);function Wi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Xl[i];if(r===void 0&&(r=new Float32Array(i),Xl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function we(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Br(s,t){let e=ql[t];e===void 0&&(e=new Int32Array(t),ql[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function d0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function f0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),we(e,t)}}function p0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),we(e,t)}}function m0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),we(e,t)}}function g0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;$l.set(n),s.uniformMatrix2fv(this.addr,!1,$l),we(e,n)}}function x0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;Kl.set(n),s.uniformMatrix3fv(this.addr,!1,Kl),we(e,n)}}function _0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;Yl.set(n),s.uniformMatrix4fv(this.addr,!1,Yl),we(e,n)}}function v0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function M0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),we(e,t)}}function S0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),we(e,t)}}function y0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),we(e,t)}}function b0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function w0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),we(e,t)}}function E0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),we(e,t)}}function T0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),we(e,t)}}function zr(s){return s.version===0&&(s.compareFunction=Kc,s.needsUpdate=!0),s}function A0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=zr(Mh):r=vh,e.setTexture2D(t||r,i)}function R0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bh,i)}function C0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=zr(Sh):r=wh,e.setTextureCube(t||r,i)}function P0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yh,i)}function L0(s){switch(s){case 5126:return d0;case 35664:return f0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return x0;case 35676:return _0;case 5124:case 35670:return v0;case 35667:case 35671:return M0;case 35668:case 35672:return S0;case 35669:case 35673:return y0;case 5125:return b0;case 36294:return w0;case 36295:return E0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return P0}}function I0(s,t){s.uniform1fv(this.addr,t)}function D0(s,t){const e=Wi(t,this.size,2);s.uniform2fv(this.addr,e)}function N0(s,t){const e=Wi(t,this.size,3);s.uniform3fv(this.addr,e)}function U0(s,t){const e=Wi(t,this.size,4);s.uniform4fv(this.addr,e)}function F0(s,t){const e=Wi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function O0(s,t){const e=Wi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function B0(s,t){const e=Wi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function z0(s,t){s.uniform1iv(this.addr,t)}function k0(s,t){s.uniform2iv(this.addr,t)}function G0(s,t){s.uniform3iv(this.addr,t)}function H0(s,t){s.uniform4iv(this.addr,t)}function V0(s,t){s.uniform1uiv(this.addr,t)}function W0(s,t){s.uniform2uiv(this.addr,t)}function X0(s,t){s.uniform3uiv(this.addr,t)}function q0(s,t){s.uniform4uiv(this.addr,t)}function Y0(s,t,e){const n=this.cache,i=t.length,r=Br(e,i);be(n,r)||(s.uniform1iv(this.addr,r),we(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=zr(Mh):a=vh;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function K0(s,t,e){const n=this.cache,i=t.length,r=Br(e,i);be(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||bh,r[a])}function $0(s,t,e){const n=this.cache,i=t.length,r=Br(e,i);be(n,r)||(s.uniform1iv(this.addr,r),we(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=zr(Sh):a=wh;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Z0(s,t,e){const n=this.cache,i=t.length,r=Br(e,i);be(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||yh,r[a])}function J0(s){switch(s){case 5126:return I0;case 35664:return D0;case 35665:return N0;case 35666:return U0;case 35674:return F0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return G0;case 35669:case 35673:return H0;case 5125:return V0;case 36294:return W0;case 36295:return X0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return Z0}}class Q0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L0(e.type)}}class j0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J0(e.type)}}class tm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const va=/(\w+)(\])?(\[|\.)?/g;function Zl(s,t){s.seq.push(t),s.map[t.id]=t}function em(s,t,e){const n=s.name,i=n.length;for(va.lastIndex=0;;){const r=va.exec(n),a=va.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Zl(e,l===void 0?new Q0(o,s,t):new j0(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new tm(o),Zl(e,u)),e=u}}}class gr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);em(o,c,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Jl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const nm=37297;let im=0;function sm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ql=new Ot;function rm(s){$t._getMatrix(Ql,$t.workingColorSpace,s);const t=`mat3( ${Ql.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(s)){case yr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function jl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sm(s.getShaderSource(t),o)}else return r}function am(s,t){const e=rm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const om={[Dc]:"Linear",[Nc]:"Reinhard",[Uc]:"Cineon",[So]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};function lm(s,t){const e=om[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const er=new U;function cm(){$t.getLuminanceCoefficients(er);const s=er.x.toFixed(4),t=er.y.toFixed(4),e=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function um(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function cs(s){return s!==""}function tc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ec(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function xo(s){return s.replace(fm,pm)}function pm(s,t){const e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xo(e)}const mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nc(s){return s.replace(mm,gm)}function gm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ic(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const xm={[cr]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function _m(s){return xm[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vm={[ps]:"ENVMAP_MODE_REFRACTION"};function Mm(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":vm[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sm={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[su]:"ENVMAP_BLENDING_MIX",[ru]:"ENVMAP_BLENDING_ADD"};function ym(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Sm[s.combine]||"ENVMAP_BLENDING_NONE"}function bm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=_m(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Mm(e),u=ym(e),d=hm(e),p=um(r),g=i.createProgram();let x,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(cs).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(cs).join(`
`),m.length>0&&(m+=`
`)):(x=[ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),m=[ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?lm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,am("linearToOutputTexel",e.outputColorSpace),cm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cs).join(`
`)),a=xo(a),a=tc(a,e),a=ec(a,e),o=xo(o),o=tc(o,e),o=ec(o,e),a=nc(a),o=nc(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=f+x+a,T=f+m+o,M=Jl(i,i.VERTEX_SHADER,v),w=Jl(i,i.FRAGMENT_SHADER,T);i.attachShader(g,M),i.attachShader(g,w),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(P){if(s.debug.checkShaderErrors){const C=i.getProgramInfoLog(g)||"",D=i.getShaderInfoLog(M)||"",z=i.getShaderInfoLog(w)||"",L=C.trim(),B=D.trim(),q=z.trim();let k=!0,it=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,w);else{const G=jl(i,M,"vertex"),O=jl(i,w,"fragment");Qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+G+`
`+O)}else L!==""?Nt("WebGLProgram: Program Info Log:",L):(B===""||q==="")&&(it=!1);it&&(P.diagnostics={runnable:k,programLog:L,vertexShader:{log:B,prefix:x},fragmentShader:{log:q,prefix:m}})}i.deleteShader(M),i.deleteShader(w),_=new gr(i,g),y=dm(i,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(g,nm)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=im++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}let wm=0;class Em{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Tm(t),e.set(t,n)),n}}class Tm{constructor(t){this.id=wm++,this.code=t,this.usedTimes=0}}function Am(s){return s===di||s===vr||s===Mr}function Rm(s,t,e,n,i,r){const a=new Po,o=new Em,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,y,R,P,C,D){const z=P.fog,L=C.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||B,q),it=d[_.type];let G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&Nt("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));const O=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,K=O!==void 0?O.length:0;let st=0;L.morphAttributes.position!==void 0&&(st=1),L.morphAttributes.normal!==void 0&&(st=2),L.morphAttributes.color!==void 0&&(st=3);let St,X,tt,xt;if(it){const vt=Mn[it];St=vt.vertexShader,X=vt.fragmentShader}else{St=_.vertexShader,X=_.fragmentShader;const vt=o.getVertexShaderStage(_),se=o.getFragmentShaderStage(_);o.update(_,vt,se),tt=vt.id,xt=se.id}const Z=s.getRenderTarget(),nt=s.state.buffers.depth.getReversed(),_t=C.isInstancedMesh===!0,Kt=C.isBatchedMesh===!0,bt=!!_.map,Ht=!!_.matcap,zt=!!k,Gt=zt&&k.isPMREMTexture===!0,_e=!!_.aoMap,he=!!_.lightMap,Ie=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,gn=!!_.displacementMap,Ee=!!_.emissiveMap,je=!!_.metalnessMap,tn=!!_.roughnessMap,en=_.anisotropy>0,F=_.clearcoat>0,nn=_.diffuseRoughness>0,de=_.dispersion>0,fe=_.retroreflectivity>0,gt=_.iridescence>0,ye=_.sheen>0,Dt=_.transmission>0,Ft=en&&!!_.anisotropyMap,A=F&&!!_.clearcoatMap,S=F&&!!_.clearcoatNormalMap,V=F&&!!_.clearcoatRoughnessMap,rt=nn&&!!_.diffuseRoughnessMap,et=gt&&!!_.iridescenceMap,ct=gt&&!!_.iridescenceThicknessMap,pt=ye&&!!_.sheenColorMap,J=ye&&!!_.sheenRoughnessMap,Q=!!_.specularMap,ut=!!_.specularColorMap,I=!!_.specularIntensityMap,j=Dt&&!!_.transmissionMap,$=Dt&&!!_.thicknessMap,dt=!!_.gradientMap,ot=!!_.alphaMap,ht=_.alphaTest>0,Ct=!!_.alphaHash,Wt=!!_.extensions;let at=Fn;_.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(at=s.toneMapping);const Pt=Gt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Vt={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:St,fragmentShader:X,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:xt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Kt,batchingColor:Kt&&C._colorsTexture!==null,instancing:_t,instancingColor:_t&&C.instanceColor!==null,instancingMorph:_t&&C.morphTexture!==null,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:bt,matcap:Ht,envMap:zt,envMapMode:zt&&k.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Pt.length-1:null,envMapSize:Gt?Pt[0].width:null,aoMap:_e,lightMap:he,bumpMap:Ie,normalMap:me,displacementMap:gn,emissiveMap:Ee,normalMapObjectSpace:me&&_.normalMapType===lu,normalMapTangentSpace:me&&_.normalMapType===uo,packedNormalMap:me&&_.normalMapType===uo&&Am(_.normalMap.format),metalnessMap:je,roughnessMap:tn,anisotropy:en,anisotropyMap:Ft,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:nn,diffuseRoughnessMap:rt,dispersion:de,retroreflection:fe,iridescence:gt,iridescenceMap:et,iridescenceThicknessMap:ct,sheen:ye,sheenColorMap:pt,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ut,specularIntensityMap:I,transmission:Dt,transmissionMap:j,thicknessMap:$,gradientMap:dt,opaque:_.transparent===!1&&_.blending===hs&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:Ct,combine:_.combine,mapUv:bt&&p(_.map.channel),aoMapUv:_e&&p(_.aoMap.channel),lightMapUv:he&&p(_.lightMap.channel),bumpMapUv:Ie&&p(_.bumpMap.channel),normalMapUv:me&&p(_.normalMap.channel),displacementMapUv:gn&&p(_.displacementMap.channel),emissiveMapUv:Ee&&p(_.emissiveMap.channel),metalnessMapUv:je&&p(_.metalnessMap.channel),roughnessMapUv:tn&&p(_.roughnessMap.channel),anisotropyMapUv:Ft&&p(_.anisotropyMap.channel),clearcoatMapUv:A&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(_.sheenRoughnessMap.channel),specularMapUv:Q&&p(_.specularMap.channel),specularColorMapUv:ut&&p(_.specularColorMap.channel),specularIntensityMapUv:I&&p(_.specularIntensityMap.channel),transmissionMapUv:j&&p(_.transmissionMap.channel),thicknessMapUv:$&&p(_.thicknessMap.channel),alphaMapUv:ot&&p(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(me||en),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(bt||ot),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:st,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:bt&&_.map.isVideoTexture===!0&&$t.getTransfer(_.map.colorSpace)===re,decodeVideoTextureEmissive:Ee&&_.emissiveMap.isVideoTexture===!0&&$t.getTransfer(_.emissiveMap.colorSpace)===re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===rn,flipSided:_.side===He,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Wt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&_.extensions.multiDraw===!0||Kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function x(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)y.push(R),y.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(y,_),f(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function m(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function f(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const y=d[_.type];let R;if(y){const P=Mn[y];R=$u.clone(P.uniforms)}else R=_.uniforms;return R}function T(_,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new bm(s,y,_,i),l.push(R),h.set(y,R)),R}function M(_){if(--_.usedTimes===0){const y=l.indexOf(_);l[y]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:E}}function Cm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Pm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function sc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function rc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,x,m,f){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:f},s[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=g,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=f),t++,v}function c(d,p,g,x,m,f,v){v.reversedDepth===!0&&(m=-m);const T=o(d,p,g,x,m,f);g.transmission>0?n.push(T):g.transparent===!0?i.push(T):e.push(T)}function l(d,p,g,x,m,f){const v=o(d,p,g,x,m,f);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,p){e.length>1&&e.sort(d||Pm),n.length>1&&n.sort(p||sc),i.length>1&&i.sort(p||sc)}function u(){for(let d=t,p=s.length;d<p;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:u,sort:h}}function Lm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new rc,s.set(n,[a])):i>=r.length?(a=new rc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Im(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new At};break;case"SpotLight":e={position:new U,direction:new U,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Dm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Nm=0;function Um(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Fm(s){const t=new Im,e=Dm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const i=new U,r=new te,a=new te;function o(l){let h=0,u=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,v=0,T=0,M=0,w=0,E=0,_=0,y=0,R=0,P=0;l.sort(Um);for(let D=0,z=l.length;D<z;D++){const L=l[D],B=L.color,q=L.intensity,k=L.distance;let it=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===di?it=L.shadow.map.texture:it=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*q,u+=B.g*q,d+=B.b*q;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],q);P++}else if(L.isSunLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const O=L.shadow,K=e.get(L);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=K,n.sunShadowMap[g]=it;const st=O.getViewportCount();for(let St=0;St<st;St++)n.sunShadowMatrix[x+St]=O.getMatrix(St),n.sunShadowCascade[x+St]=O._cascadeData[St];x+=st,g++}n.sun[p]=G,p++}else if(L.isDirectionalLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const O=L.shadow,K=e.get(L);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=it,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=G,m++}else if(L.isSpotLight){const G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(B).multiplyScalar(q),G.distance=k,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[v]=G;const O=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,O.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=O.matrix,L.castShadow){const K=e.get(L);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=it,_++}v++}else if(L.isRectAreaLight){const G=t.get(L);G.color.copy(B).multiplyScalar(q),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=G,T++}else if(L.isPointLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const O=L.shadow,K=e.get(L);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,K.shadowCameraNear=O.camera.near,K.shadowCameraFar=O.camera.far,n.pointShadow[f]=K,n.pointShadowMap[f]=it,n.pointShadowMatrix[f]=L.shadow.matrix,E++}n.point[f]=G,f++}else if(L.isHemisphereLight){const G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(q),G.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[M]=G,M++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==f||C.spotLength!==v||C.rectAreaLength!==T||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==w||C.numPointShadows!==E||C.numSpotShadows!==_||C.numSpotMaps!==y||C.numLightProbes!==P)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=f,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,C.sunLength=p,C.directionalLength=m,C.pointLength=f,C.spotLength=v,C.rectAreaLength=T,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=w,C.numPointShadows=E,C.numSpotShadows=_,C.numSpotMaps=y,C.numLightProbes=P,n.version=Nm++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=0;const f=h.matrixWorldInverse;for(let v=0,T=l.length;v<T;v++){const M=l[v];if(M.isSunLight){const w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),u++}else if(M.isDirectionalLight){const w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(f),d++}else if(M.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(f),g++}else if(M.isRectAreaLight){const w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),m++}}}return{setup:o,setupView:c,state:n}}function ac(s){const t=new Fm(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Om(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new ac(s),t.set(i,[o])):r>=a.length?(o=new ac(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Bm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zm=`uniform sampler2D shadow_pass;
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
}`,km=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Gm=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],oc=new te,is=new U,Ma=new U;function Hm(s,t,e){let n=new _s;const i=new Ut,r=new Ut,a=new xe,o=new ju,c=new td,l={},h=e.maxTextureSize,u={[ui]:He,[He]:ui,[rn]:rn},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:Bm,fragmentShader:zm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new ve;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new It(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let f=this.type;this.render=function(E,_,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===zh&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);const R=s.getRenderTarget(),P=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Ui),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=f!==this.type;z&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=E.length;L<B;L++){const q=E[L],k=q.shadow;if(k===void 0){Nt("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const it=k.getFrameExtents();i.multiply(it),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/it.x),i.x=r.x*it.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/it.y),i.y=r.y*it.y,k.mapSize.y=r.y));const G=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||z===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ls){if(q.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new bn(i.x,i.y,{format:di,type:En,minFilter:qe,magFilter:qe,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new ki(i.x,i.y,pn),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=Jn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le}else q.isPointLight?(k.map=new Oo(i.x),k.map.depthTexture=new ch(i.x,wn)):(k.map=new bn(i.x,i.y),k.map.depthTexture=new ki(i.x,i.y,wn)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=Jn,this.type===cr?(k.map.depthTexture.compareFunction=G?Yc:qc,k.map.depthTexture.minFilter=qe,k.map.depthTexture.magFilter=qe):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);const O=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,y);const K=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let st=0;st<O;st++){const St=k.getCamera(st);if(q.isPointLight){const X=k.camera,tt=k.matrix,xt=q.distance||X.far;xt!==X.far&&(X.far=xt,X.updateProjectionMatrix()),is.setFromMatrixPosition(q.matrixWorld),X.position.copy(is),Ma.copy(X.position),Ma.add(km[st]),X.up.copy(Gm[st]),X.lookAt(Ma),X.updateMatrixWorld(),tt.makeTranslation(-is.x,-is.y,-is.z),oc.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),k._frustum.setFromProjectionMatrix(oc,X.coordinateSystem,X.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,st),s.clear();else{st===0&&(s.setRenderTarget(k.map),s.clear());const X=k.getViewport(st);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),D.viewport(a)}n=k.getFrustum(st),M(_,y,St,q,K,this.type)}k.isPointLightShadow!==!0&&this.type===ls&&v(k,y),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(R,P,C)};function v(E,_){const y=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new bn(i.x,i.y,{format:di,type:En}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,y,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,y,p,x,null)}function T(E,_,y,R){let P=null;const C=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)P=C;else if(P=y.isPointLight===!0?c:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const D=P.uuid,z=_.uuid;let L=l[D];L===void 0&&(L={},l[D]=L);let B=L[z];B===void 0&&(B=P.clone(),L[z]=B,_.addEventListener("dispose",w)),P=B}if(P.visible=_.visible,P.wireframe=_.wireframe,R===ls?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const D=s.properties.get(P);D.light=y}return P}function M(E,_,y,R,P,C){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===ls)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);const L=t.update(E),B=E.material;if(Array.isArray(B)){const q=L.groups;for(let k=0,it=q.length;k<it;k++){const G=q[k],O=B[G.materialIndex];if(O&&O.visible){const K=T(E,O,R,C);E.onBeforeShadow(s,E,_,y,L,K,G),s.renderBufferDirect(y,null,L,K,E,G),E.onAfterShadow(s,E,_,y,L,K,G)}}}else if(B.visible){const q=T(E,B,R,C);E.onBeforeShadow(s,E,_,y,L,q,null),s.renderBufferDirect(y,null,L,q,E,null),E.onAfterShadow(s,E,_,y,L,q,null)}}const z=E.children;for(let L=0,B=z.length;L<B;L++)M(z[L],_,y,R,P,C)}function w(E){E.target.removeEventListener("dispose",w);for(const y in l){const R=l[y],P=E.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function Vm(s,t){function e(){let I=!1;const j=new xe;let $=null;const dt=new xe(0,0,0,0);return{setMask:function(ot){$!==ot&&!I&&(s.colorMask(ot,ot,ot,ot),$=ot)},setLocked:function(ot){I=ot},setClear:function(ot,ht,Ct,Wt,at){at===!0&&(ot*=Wt,ht*=Wt,Ct*=Wt),j.set(ot,ht,Ct,Wt),dt.equals(j)===!1&&(s.clearColor(ot,ht,Ct,Wt),dt.copy(j))},reset:function(){I=!1,$=null,dt.set(-1,0,0,0)}}}function n(){let I=!1,j=!1,$=null,dt=null,ot=null;return{setReversed:function(ht){if(j!==ht){const Ct=t.get("EXT_clip_control");ht?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),j=ht;const Wt=ot;ot=null,this.setClear(Wt)}},getReversed:function(){return j},setTest:function(ht){ht?nt(s.DEPTH_TEST):_t(s.DEPTH_TEST)},setMask:function(ht){$!==ht&&!I&&(s.depthMask(ht),$=ht)},setFunc:function(ht){if(j&&(ht=_u[ht]),dt!==ht){switch(ht){case Aa:s.depthFunc(s.NEVER);break;case Ra:s.depthFunc(s.ALWAYS);break;case Ca:s.depthFunc(s.LESS);break;case fs:s.depthFunc(s.LEQUAL);break;case Pa:s.depthFunc(s.EQUAL);break;case La:s.depthFunc(s.GEQUAL);break;case Ia:s.depthFunc(s.GREATER);break;case Da:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}dt=ht}},setLocked:function(ht){I=ht},setClear:function(ht){ot!==ht&&(ot=ht,j&&(ht=1-ht),s.clearDepth(ht))},reset:function(){I=!1,$=null,dt=null,ot=null,j=!1}}}function i(){let I=!1,j=null,$=null,dt=null,ot=null,ht=null,Ct=null,Wt=null,at=null;return{setTest:function(Pt){I||(Pt?nt(s.STENCIL_TEST):_t(s.STENCIL_TEST))},setMask:function(Pt){j!==Pt&&!I&&(s.stencilMask(Pt),j=Pt)},setFunc:function(Pt,Vt,vt){($!==Pt||dt!==Vt||ot!==vt)&&(s.stencilFunc(Pt,Vt,vt),$=Pt,dt=Vt,ot=vt)},setOp:function(Pt,Vt,vt){(ht!==Pt||Ct!==Vt||Wt!==vt)&&(s.stencilOp(Pt,Vt,vt),ht=Pt,Ct=Vt,Wt=vt)},setLocked:function(Pt){I=Pt},setClear:function(Pt){at!==Pt&&(s.clearStencil(Pt),at=Pt)},reset:function(){I=!1,j=null,$=null,dt=null,ot=null,ht=null,Ct=null,Wt=null,at=null}}}const r=new e,a=new n,o=new i;let c={};const l=new WeakMap;let h={},u={},d={},p=new WeakMap,g=[],x=null,m=!1,f=null,v=null,T=null,M=null,w=null,E=null,_=null,y=new At(0,0,0),R=0,P=!1,C=null,D=null,z=null,L=null,B=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,it=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=it>=1):G.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=it>=2);let O=null,K={};const st=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),X=new xe().fromArray(st),tt=new xe().fromArray(St);function xt(I,j,$,dt){const ot=new Uint8Array(4),ht=s.createTexture();s.bindTexture(I,ht),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ct=0;Ct<$;Ct++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,dt,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(j+Ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return ht}const Z={};Z[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(s.DEPTH_TEST),a.setFunc(fs),Ie(!1),me(tl),nt(s.CULL_FACE),_e(Ui);function nt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function _t(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Kt(I,j){return d[I]!==j?(s.bindFramebuffer(I,j),d[I]=j,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=j),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=j),!0):!1}function bt(I,j){let $=g,dt=!1;if(I){$=p.get(j),$===void 0&&($=[],p.set(j,$));const ot=I.textures;if($.length!==ot.length||$[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Ct=ot.length;ht<Ct;ht++)$[ht]=s.COLOR_ATTACHMENT0+ht;$.length=ot.length,dt=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,dt=!0);dt&&s.drawBuffers($)}function Ht(I){return x!==I?(s.useProgram(I),x=I,!0):!1}const zt={[Ni]:s.FUNC_ADD,[Gh]:s.FUNC_SUBTRACT,[Hh]:s.FUNC_REVERSE_SUBTRACT};zt[Vh]=s.MIN,zt[Wh]=s.MAX;const Gt={[Xh]:s.ZERO,[qh]:s.ONE,[Yh]:s.SRC_COLOR,[Pc]:s.SRC_ALPHA,[jh]:s.SRC_ALPHA_SATURATE,[Jh]:s.DST_COLOR,[$h]:s.DST_ALPHA,[Kh]:s.ONE_MINUS_SRC_COLOR,[Lc]:s.ONE_MINUS_SRC_ALPHA,[Qh]:s.ONE_MINUS_DST_COLOR,[Zh]:s.ONE_MINUS_DST_ALPHA,[tu]:s.CONSTANT_COLOR,[eu]:s.ONE_MINUS_CONSTANT_COLOR,[nu]:s.CONSTANT_ALPHA,[iu]:s.ONE_MINUS_CONSTANT_ALPHA};function _e(I,j,$,dt,ot,ht,Ct,Wt,at,Pt){if(I===Ui){m===!0&&(_t(s.BLEND),m=!1);return}if(m===!1&&(nt(s.BLEND),m=!0),I!==kh){if(I!==f||Pt!==P){if((v!==Ni||w!==Ni)&&(s.blendEquation(s.FUNC_ADD),v=Ni,w=Ni),Pt)switch(I){case hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case el:s.blendFunc(s.ONE,s.ONE);break;case nl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case il:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qt("WebGLState: Invalid blending: ",I);break}else switch(I){case hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case el:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case nl:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case il:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",I);break}T=null,M=null,E=null,_=null,y.set(0,0,0),R=0,f=I,P=Pt}return}ot=ot||j,ht=ht||$,Ct=Ct||dt,(j!==v||ot!==w)&&(s.blendEquationSeparate(zt[j],zt[ot]),v=j,w=ot),($!==T||dt!==M||ht!==E||Ct!==_)&&(s.blendFuncSeparate(Gt[$],Gt[dt],Gt[ht],Gt[Ct]),T=$,M=dt,E=ht,_=Ct),(Wt.equals(y)===!1||at!==R)&&(s.blendColor(Wt.r,Wt.g,Wt.b,at),y.copy(Wt),R=at),f=I,P=!1}function he(I,j){I.side===rn?_t(s.CULL_FACE):nt(s.CULL_FACE);let $=I.side===He;j&&($=!$),Ie($),I.blending===hs&&I.transparent===!1?_e(Ui):_e(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const dt=I.stencilWrite;o.setTest(dt),dt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ee(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):_t(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(I){C!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),C=I)}function me(I){I!==Oh?(nt(s.CULL_FACE),I!==D&&(I===tl?s.cullFace(s.BACK):I===Bh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_t(s.CULL_FACE),D=I}function gn(I){I!==z&&(k&&s.lineWidth(I),z=I)}function Ee(I,j,$){I?(nt(s.POLYGON_OFFSET_FILL),(L!==j||B!==$)&&(L=j,B=$,a.getReversed()&&(j=-j,$=-$),s.polygonOffset(j,$))):_t(s.POLYGON_OFFSET_FILL)}function je(I){I?nt(s.SCISSOR_TEST):_t(s.SCISSOR_TEST)}function tn(I){I===void 0&&(I=s.TEXTURE0+q-1),O!==I&&(s.activeTexture(I),O=I)}function en(I,j,$){$===void 0&&(O===null?$=s.TEXTURE0+q-1:$=O);let dt=K[$];dt===void 0&&(dt={type:void 0,texture:void 0},K[$]=dt),(dt.type!==I||dt.texture!==j)&&(O!==$&&(s.activeTexture($),O=$),s.bindTexture(I,j||Z[I]),dt.type=I,dt.texture=j)}function F(){const I=K[O];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function nn(){try{s.compressedTexImage2D(...arguments)}catch(I){Qt("WebGLState:",I)}}function de(){try{s.compressedTexImage3D(...arguments)}catch(I){Qt("WebGLState:",I)}}function fe(){try{s.texSubImage2D(...arguments)}catch(I){Qt("WebGLState:",I)}}function gt(){try{s.texSubImage3D(...arguments)}catch(I){Qt("WebGLState:",I)}}function ye(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Qt("WebGLState:",I)}}function Dt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Qt("WebGLState:",I)}}function Ft(){try{s.texStorage2D(...arguments)}catch(I){Qt("WebGLState:",I)}}function A(){try{s.texStorage3D(...arguments)}catch(I){Qt("WebGLState:",I)}}function S(){try{s.texImage2D(...arguments)}catch(I){Qt("WebGLState:",I)}}function V(){try{s.texImage3D(...arguments)}catch(I){Qt("WebGLState:",I)}}function rt(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function et(I,j){u[I]!==j&&(s.pixelStorei(I,j),u[I]=j)}function ct(I){X.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),X.copy(I))}function pt(I){tt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),tt.copy(I))}function J(I,j){let $=l.get(j);$===void 0&&($=new WeakMap,l.set(j,$));let dt=$.get(I);dt===void 0&&(dt=s.getUniformBlockIndex(j,I.name),s.uniformBlockBinding(j,dt,dt),$.set(I,dt))}function Q(I,j,$){const ot=l.get(j).get(I);c[ot]!==$&&(s.bindBufferBase(s.UNIFORM_BUFFER,ot,$),c[ot]=$)}function ut(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,K={},d={},c={},p=new WeakMap,g=[],x=null,m=!1,f=null,v=null,T=null,M=null,w=null,E=null,_=null,y=new At(0,0,0),R=0,P=!1,C=null,D=null,z=null,L=null,B=null,X.set(0,0,s.canvas.width,s.canvas.height),tt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:_t,bindFramebuffer:Kt,drawBuffers:bt,useProgram:Ht,setBlending:_e,setMaterial:he,setFlipSided:Ie,setCullFace:me,setLineWidth:gn,setPolygonOffset:Ee,setScissorTest:je,activeTexture:tn,bindTexture:en,unbindTexture:F,compressedTexImage2D:nn,compressedTexImage3D:de,texImage2D:S,texImage3D:V,pixelStorei:et,getParameter:rt,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Ft,texStorage3D:A,texSubImage2D:fe,texSubImage3D:gt,compressedTexSubImage2D:ye,compressedTexSubImage3D:Dt,scissor:ct,viewport:pt,reset:ut}}function Wm(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,h=new WeakMap,u=new Set;let d;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,S){return m?new OffscreenCanvas(A,S):br("canvas")}function v(A,S,V){let rt=1;const et=Ft(A);if((et.width>V||et.height>V)&&(rt=V/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ct=Math.floor(rt*et.width),pt=Math.floor(rt*et.height);d===void 0&&(d=f(ct,pt));const J=S?f(ct,pt):d;return J.width=ct,J.height=pt,J.getContext("2d").drawImage(A,0,0,ct,pt),Nt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ct+"x"+pt+")."),J}else return"data"in A&&Nt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function T(A){return A.generateMipmaps}function M(A){s.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(A,S,V,rt,et,ct=!1){if(A!==null){if(s[A]!==void 0)return s[A];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pt;rt&&(pt=t.get("EXT_texture_norm16"),pt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===s.RED&&(V===s.FLOAT&&(J=s.R32F),V===s.HALF_FLOAT&&(J=s.R16F),V===s.UNSIGNED_BYTE&&(J=s.R8),V===s.UNSIGNED_SHORT&&pt&&(J=pt.R16_EXT),V===s.SHORT&&pt&&(J=pt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.R8UI),V===s.UNSIGNED_SHORT&&(J=s.R16UI),V===s.UNSIGNED_INT&&(J=s.R32UI),V===s.BYTE&&(J=s.R8I),V===s.SHORT&&(J=s.R16I),V===s.INT&&(J=s.R32I)),S===s.RG&&(V===s.FLOAT&&(J=s.RG32F),V===s.HALF_FLOAT&&(J=s.RG16F),V===s.UNSIGNED_BYTE&&(J=s.RG8),V===s.UNSIGNED_SHORT&&pt&&(J=pt.RG16_EXT),V===s.SHORT&&pt&&(J=pt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RG8UI),V===s.UNSIGNED_SHORT&&(J=s.RG16UI),V===s.UNSIGNED_INT&&(J=s.RG32UI),V===s.BYTE&&(J=s.RG8I),V===s.SHORT&&(J=s.RG16I),V===s.INT&&(J=s.RG32I)),S===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGB8UI),V===s.UNSIGNED_SHORT&&(J=s.RGB16UI),V===s.UNSIGNED_INT&&(J=s.RGB32UI),V===s.BYTE&&(J=s.RGB8I),V===s.SHORT&&(J=s.RGB16I),V===s.INT&&(J=s.RGB32I)),S===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),V===s.UNSIGNED_INT&&(J=s.RGBA32UI),V===s.BYTE&&(J=s.RGBA8I),V===s.SHORT&&(J=s.RGBA16I),V===s.INT&&(J=s.RGBA32I)),S===s.RGB&&(V===s.UNSIGNED_SHORT&&pt&&(J=pt.RGB16_EXT),V===s.SHORT&&pt&&(J=pt.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),S===s.RGBA){const Q=ct?yr:$t.getTransfer(et);V===s.FLOAT&&(J=s.RGBA32F),V===s.HALF_FLOAT&&(J=s.RGBA16F),V===s.UNSIGNED_BYTE&&(J=Q===re?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&pt&&(J=pt.RGBA16_EXT),V===s.SHORT&&pt&&(J=pt.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(A,S){let V;return A?S===null||S===wn||S===Bi?V=s.DEPTH24_STENCIL8:S===pn?V=s.DEPTH32F_STENCIL8:S===gs&&(V=s.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===wn||S===Bi?V=s.DEPTH_COMPONENT24:S===pn?V=s.DEPTH_COMPONENT32F:S===gs&&(V=s.DEPTH_COMPONENT16),V}function y(A,S){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==Le&&A.minFilter!==qe?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function R(A){const S=new WeakRef(A);n.get(A).__ref=S,g.add(S),x.register(A,S,S)}function P(A){const S=n.get(A).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function C(A){z(A.target)}function D(A){L(A.target)}function z(A){A.removeEventListener("dispose",C),P(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function L(A){A.removeEventListener("dispose",D),P(A),it(A)}function B(){for(const A of g){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):z(S))}g.clear(),u.clear()}function q(A){const S=n.get(A);if(S.__webglInit===void 0)return;const V=A.source,rt=p.get(V);if(rt){const et=rt[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&k(A),Object.keys(rt).length===0&&p.delete(V)}n.remove(A)}function k(A){const S=n.get(A);s.deleteTexture(S.__webglTexture);const V=A.source,rt=p.get(V);delete rt[S.__cacheKey],a.memory.textures--}function it(A){const S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const V=A.depthTexture;if(V&&V.renderTarget===A&&z(V),A.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let ct=0;ct<S.__webglFramebuffer[et].length;ct++)s.deleteFramebuffer(S.__webglFramebuffer[et][ct]);else s.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)s.deleteFramebuffer(S.__webglFramebuffer[et]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const rt=A.textures;for(let et=0,ct=rt.length;et<ct;et++){const pt=n.get(rt[et]);pt.__webglTexture&&(s.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(rt[et])}n.remove(A)}let G=0;function O(){G=0}function K(){return G}function st(A){G=A}function St(){const A=G;return A>=i.maxTextures&&Nt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,A}function X(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function tt(A,S){const V=n.get(A);if(A.isVideoTexture&&ye(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){const rt=A.image;if(rt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{he(V,A,S);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+S)}function xt(A,S){const V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){he(V,A,S);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+S)}function Z(A,S){const V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){he(V,A,S);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+S)}function nt(A,S){const V=n.get(A);if(A.version>0&&V.__version!==A.version){Ie(V,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+S)}const _t={[ms]:s.REPEAT,[Un]:s.CLAMP_TO_EDGE,[Na]:s.MIRRORED_REPEAT},Kt={[Le]:s.NEAREST,[au]:s.NEAREST_MIPMAP_NEAREST,[Ts]:s.NEAREST_MIPMAP_LINEAR,[qe]:s.LINEAR,[qr]:s.LINEAR_MIPMAP_NEAREST,[$n]:s.LINEAR_MIPMAP_LINEAR},bt={[hu]:s.NEVER,[Kc]:s.ALWAYS,[uu]:s.LESS,[qc]:s.LEQUAL,[du]:s.EQUAL,[Yc]:s.GEQUAL,[fu]:s.GREATER,[pu]:s.NOTEQUAL};function Ht(A,S){if(S.type===pn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===qe||S.magFilter===qr||S.magFilter===Ts||S.magFilter===$n||S.minFilter===qe||S.minFilter===qr||S.minFilter===Ts||S.minFilter===$n)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,_t[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,_t[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,_t[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Kt[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Kt[S.minFilter]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Le||S.minFilter!==Ts&&S.minFilter!==$n||S.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function zt(A,S){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",C),R(S));const rt=S.source;let et=p.get(rt);et===void 0&&(et={},p.set(rt,et));const ct=X(S);if(ct!==A.__cacheKey){et[ct]===void 0&&(et[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[ct].usedTimes++;const pt=et[A.__cacheKey];pt!==void 0&&(et[A.__cacheKey].usedTimes--,pt.usedTimes===0&&k(S)),A.__cacheKey=ct,A.__webglTexture=et[ct].texture}return V}function Gt(A,S,V){return Math.floor(Math.floor(A/V)/S)}function _e(A,S,V,rt){const ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,V,rt,S.data);else{ct.sort((I,j)=>I.start-j.start);let pt=0;for(let I=1;I<ct.length;I++){const j=ct[pt],$=ct[I],dt=j.start+j.count,ot=Gt($.start,S.width,4),ht=Gt(j.start,S.width,4);$.start<=dt+1&&ot===ht&&Gt($.start+$.count-1,S.width,4)===ot?j.count=Math.max(j.count,$.start+$.count-j.start):(++pt,ct[pt]=$)}ct.length=pt+1;const J=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),ut=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let I=0,j=ct.length;I<j;I++){const $=ct[I],dt=Math.floor($.start/4),ot=Math.ceil($.count/4),ht=dt%S.width,Ct=Math.floor(dt/S.width),Wt=ot,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(s.TEXTURE_2D,0,ht,Ct,Wt,at,V,rt,S.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut)}}function he(A,S,V){let rt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=s.TEXTURE_3D);const et=zt(A,S),ct=S.source;e.bindTexture(rt,A.__webglTexture,s.TEXTURE0+V);const pt=n.get(ct);if(ct.version!==pt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const at=$t.getPrimaries($t.workingColorSpace),Pt=S.colorSpace===Kn?null:$t.getPrimaries(S.colorSpace),Vt=S.colorSpace===Kn||at===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=v(S.image,!1,i.maxTextureSize);Q=Dt(S,Q);const ut=r.convert(S.format,S.colorSpace),I=r.convert(S.type);let j=E(S.internalFormat,ut,I,S.normalized,S.colorSpace,S.isVideoTexture);Ht(rt,S);let $;const dt=S.mipmaps,ot=S.isVideoTexture!==!0,ht=pt.__version===void 0||et===!0,Ct=ct.dataReady,Wt=y(S,Q);if(S.isDepthTexture)j=_(S.format===Zn,S.type),ht&&(ot?e.texStorage2D(s.TEXTURE_2D,1,j,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,j,Q.width,Q.height,0,ut,I,null));else if(S.isDataTexture)if(dt.length>0){ot&&ht&&e.texStorage2D(s.TEXTURE_2D,Wt,j,dt[0].width,dt[0].height);for(let at=0,Pt=dt.length;at<Pt;at++)$=dt[at],ot?Ct&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,$.width,$.height,ut,I,$.data):e.texImage2D(s.TEXTURE_2D,at,j,$.width,$.height,0,ut,I,$.data);S.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(s.TEXTURE_2D,Wt,j,Q.width,Q.height),Ct&&_e(S,Q,ut,I)):e.texImage2D(s.TEXTURE_2D,0,j,Q.width,Q.height,0,ut,I,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,j,dt[0].width,dt[0].height,Q.depth);for(let at=0,Pt=dt.length;at<Pt;at++)if($=dt[at],S.format!==Sn)if(ut!==null)if(ot){if(Ct)if(S.layerUpdates.size>0){const Vt=kl($.width,$.height,S.format,S.type);for(const vt of S.layerUpdates){const se=$.data.subarray(vt*Vt/$.data.BYTES_PER_ELEMENT,(vt+1)*Vt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,vt,$.width,$.height,1,ut,se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,Q.depth,ut,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,j,$.width,$.height,Q.depth,0,$.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,Q.depth,ut,I,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,j,$.width,$.height,Q.depth,0,ut,I,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(s.TEXTURE_2D,Wt,j,dt[0].width,dt[0].height);for(let at=0,Pt=dt.length;at<Pt;at++)$=dt[at],S.format!==Sn?ut!==null?ot?Ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,$.width,$.height,ut,$.data):e.compressedTexImage2D(s.TEXTURE_2D,at,j,$.width,$.height,0,$.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ct&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,$.width,$.height,ut,I,$.data):e.texImage2D(s.TEXTURE_2D,at,j,$.width,$.height,0,ut,I,$.data)}else if(S.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,j,Q.width,Q.height,Q.depth),Ct)if(S.layerUpdates.size>0){const at=kl(Q.width,Q.height,S.format,S.type);for(const Pt of S.layerUpdates){const Vt=Q.data.subarray(Pt*at/Q.data.BYTES_PER_ELEMENT,(Pt+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pt,Q.width,Q.height,1,ut,I,Vt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ut,I,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,ut,I,Q.data);else if(S.isData3DTexture)ot?(ht&&e.texStorage3D(s.TEXTURE_3D,Wt,j,Q.width,Q.height,Q.depth),Ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ut,I,Q.data)):e.texImage3D(s.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,ut,I,Q.data);else if(S.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(s.TEXTURE_2D,Wt,j,Q.width,Q.height);else{let at=Q.width,Pt=Q.height;for(let Vt=0;Vt<Wt;Vt++)e.texImage2D(s.TEXTURE_2D,Vt,j,at,Pt,0,ut,I,null),at>>=1,Pt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){const at=s.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),Q.parentNode!==at){at.appendChild(Q),u.add(S),at.onpaint=Pt=>{const Vt=Pt.changedElements;for(const vt of u)Vt.includes(vt.image)&&(vt.needsUpdate=!0)},at.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{const Vt=s.RGBA,vt=s.RGBA,se=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Vt,vt,se,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(dt.length>0){if(ot&&ht){const at=Ft(dt[0]);e.texStorage2D(s.TEXTURE_2D,Wt,j,at.width,at.height)}for(let at=0,Pt=dt.length;at<Pt;at++)$=dt[at],ot?Ct&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,ut,I,$):e.texImage2D(s.TEXTURE_2D,at,j,ut,I,$);S.generateMipmaps=!1}else if(ot){if(ht){const at=Ft(Q);e.texStorage2D(s.TEXTURE_2D,Wt,j,at.width,at.height)}Ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,I,Q)}else e.texImage2D(s.TEXTURE_2D,0,j,ut,I,Q);T(S)&&S.mipmapsAutoUpdate===!0&&M(rt),pt.__version=ct.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ie(A,S,V){if(S.image.length!==6)return;const rt=zt(A,S),et=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+V);const ct=n.get(et);if(et.version!==ct.__version||rt===!0){e.activeTexture(s.TEXTURE0+V);const pt=$t.getPrimaries($t.workingColorSpace),J=S.colorSpace===Kn?null:$t.getPrimaries(S.colorSpace),Q=S.colorSpace===Kn||pt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ut=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,j=[];for(let vt=0;vt<6;vt++)!ut&&!I?j[vt]=v(S.image[vt],!0,i.maxCubemapSize):j[vt]=I?S.image[vt].image:S.image[vt],j[vt]=Dt(S,j[vt]);const $=j[0],dt=r.convert(S.format,S.colorSpace),ot=r.convert(S.type);let ht=E(S.internalFormat,dt,ot,S.normalized,S.colorSpace);const Ct=S.isVideoTexture!==!0,Wt=ct.__version===void 0||rt===!0,at=et.dataReady;let Pt=y(S,$);Ht(s.TEXTURE_CUBE_MAP,S);let Vt;if(S.isDepthTexture){if(ht=_(S.format===Zn,S.type),Wt)if(Ct)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ht,$.width,$.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,$.width,$.height,0,dt,ot,null)}else if(ut){Ct&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,ht,$.width,$.height);for(let vt=0;vt<6;vt++){Vt=j[vt].mipmaps;for(let se=0;se<Vt.length;se++){const Te=Vt[se];S.format!==Sn?dt!==null?Ct?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,0,0,Te.width,Te.height,dt,Te.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,ht,Te.width,Te.height,0,Te.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,0,0,Te.width,Te.height,dt,ot,Te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,ht,Te.width,Te.height,0,dt,ot,Te.data)}}}else{if(Vt=S.mipmaps,Ct&&Wt){Vt.length>0&&Pt++;const vt=Ft(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,ht,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(I){Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,j[vt].width,j[vt].height,dt,ot,j[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,j[vt].width,j[vt].height,0,dt,ot,j[vt].data);for(let se=0;se<Vt.length;se++){const zn=Vt[se].image[vt].image;Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,0,0,zn.width,zn.height,dt,ot,zn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,ht,zn.width,zn.height,0,dt,ot,zn.data)}}else{Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,dt,ot,j[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,dt,ot,j[vt]);for(let se=0;se<Vt.length;se++){const Te=Vt[se];Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,0,0,dt,ot,Te.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,ht,dt,ot,Te.image[vt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ct.__version=et.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function me(A,S,V,rt,et,ct){const pt=r.convert(V.format,V.colorSpace),J=r.convert(V.type),Q=E(V.internalFormat,pt,J,V.normalized,V.colorSpace),ut=n.get(S),I=n.get(V);if(I.__renderTarget=S,!ut.__hasExternalTextures){const j=Math.max(1,S.width>>ct),$=Math.max(1,S.height>>ct);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,ct,Q,j,$,S.depth,0,pt,J,null):e.texImage2D(et,ct,Q,j,$,0,pt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),gt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,et,I.__webglTexture,0,fe(S)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,et,I.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function gn(A,S,V){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){const rt=S.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,ct=_(S.stencilBuffer,et),pt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(S),ct,S.width,S.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(S),ct,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ct,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,A)}else{const rt=S.textures;for(let et=0;et<rt.length;et++){const ct=rt[et],pt=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),Q=E(ct.internalFormat,pt,J,ct.normalized,ct.colorSpace);gt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(S),Q,S.width,S.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(S),Q,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Q,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ee(A,S,V){const rt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=n.get(S.depthTexture);et.__renderTarget=S;const ct=rt?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||ct.width!==S.width||ct.height!==S.height)&&(ct.width=S.width,ct.height=S.height,S.depthTexture.needsUpdate=!0),rt?nt(S.depthTexture,0):tt(S.depthTexture,0);const pt=et.__webglTexture,J=fe(S),Q=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,ut=S.depthTexture.format===Zn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===Jn)gt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,Q,pt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ut,Q,pt,0);else if(S.depthTexture.format===Zn)gt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,Q,pt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ut,Q,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(A){const S=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const rt=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){const et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=rt}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let rt=0;rt<6;rt++)Ee(S.__webglFramebuffer[rt],A,rt);else A.texture.mipmaps.length>0?Ee(S.__webglFramebuffer[0],A,0):Ee(S.__webglFramebuffer,A,0);else if(V){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=s.createRenderbuffer(),gn(S.__webglDepthbuffer[rt],A,!1);else{const et=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),gn(S.__webglDepthbuffer,A,!1);else{const et=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function tn(A,S,V){const rt=n.get(A);S!==void 0&&me(rt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&je(A)}function en(A){const S=A.texture,V=n.get(A),rt=n.get(S);A.addEventListener("dispose",D),R(A);const et=A.textures,ct=A.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=S.version,a.memory.textures++),ct){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let Q=0;Q<S.mipmaps.length;Q++)V.__webglFramebuffer[J][Q]=s.createFramebuffer()}else V.__webglFramebuffer[J]=s.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)V.__webglFramebuffer[J]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(pt)for(let J=0,Q=et.length;J<Q;J++){const ut=n.get(et[J]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&gt(A)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){const Q=et[J];V.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[J]);const ut=r.convert(Q.format,Q.colorSpace),I=r.convert(Q.type),j=E(Q.internalFormat,ut,I,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),$=fe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,j,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,V.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),gn(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)me(V.__webglFramebuffer[J][Q],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else me(V.__webglFramebuffer[J],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(S)?M(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let J=0,Q=et.length;J<Q;J++){const ut=et[J],I=n.get(ut);let j=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,I.__webglTexture),Ht(j,ut),me(V.__webglFramebuffer,A,ut,s.COLOR_ATTACHMENT0+J,j,0),T(ut)&&M(j)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),Ht(J,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)me(V.__webglFramebuffer[Q],A,S,s.COLOR_ATTACHMENT0,J,Q);else me(V.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,J,0);T(S)?M(J):S.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&je(A)}function F(A){const S=A.textures;for(let V=0,rt=S.length;V<rt;V++){const et=S[V];if(T(et)&&et.mipmapsAutoUpdate===!0){const ct=w(A),pt=n.get(et).__webglTexture;e.bindTexture(ct,pt),M(ct),e.unbindTexture()}}}const nn=[];function de(A){if(A.samples>0){if(gt(A)===!1){const S=A.textures,V=A.width,rt=A.height;let et=s.COLOR_BUFFER_BIT;const ct=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=n.get(A),J=S.length>1;if(J)for(let ut=0;ut<S.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ut=0;ut<S.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);const I=n.get(S[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,V,rt,0,0,V,rt,et,s.NEAREST),c===!0&&(nn.length=0,nn.push(s.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&nn.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ut=0;ut<S.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);const I=n.get(S[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,I,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function fe(A){return Math.min(i.maxSamples,A.samples)}function gt(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ye(A){const S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Dt(A,S){const V=A.colorSpace,rt=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Sr&&V!==Kn&&($t.getTransfer(V)===re?(rt!==Sn||et!==Je)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",V)),S}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=St,this.resetTextureUnits=O,this.getTextureUnits=K,this.setTextureUnits=st,this.setTexture2D=tt,this.setTexture2DArray=xt,this.setTexture3D=Z,this.setTextureCube=nt,this.rebindTextures=tn,this.setupRenderTarget=en,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=me,this.useMultisampledRTT=gt,this.dispose=B}function Xm(s,t){function e(n,i=Kn){let r;const a=$t.getTransfer(i);if(n===Je)return s.UNSIGNED_BYTE;if(n===bo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===kc)return s.BYTE;if(n===Gc)return s.SHORT;if(n===gs)return s.UNSIGNED_SHORT;if(n===yo)return s.INT;if(n===wn)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===En)return s.HALF_FLOAT;if(n===Wc)return s.ALPHA;if(n===Xc)return s.RGB;if(n===Sn)return s.RGBA;if(n===Jn)return s.DEPTH_COMPONENT;if(n===Zn)return s.DEPTH_STENCIL;if(n===Eo)return s.RED;if(n===To)return s.RED_INTEGER;if(n===di)return s.RG;if(n===Ao)return s.RG_INTEGER;if(n===Ro)return s.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Fa||n===Oa||n===Ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===ka||n===Ga||n===Ha||n===Va||n===vr||n===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===za||n===ka)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ga)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ha)return r.COMPRESSED_R11_EAC;if(n===Va)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vr)return r.COMPRESSED_RG11_EAC;if(n===Wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===Ka||n===$a||n===Za||n===Ja||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===to)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===no)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===io)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===so)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===ao||n===oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ro)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lo||n===co||n===Mr||n===ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const qm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ym=`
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

}`;class Km{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new hh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qn({vertexShader:qm,fragmentShader:Ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new It(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $m extends fi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Km,f={},v=e.getContextAttributes();let T=null,M=null;const w=[],E=[],_=new Ut;let y=null,R=null;const P=new Xe;P.viewport=new xe;const C=new Xe;C.viewport=new xe;const D=[P,C],z=new sd;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=w[X];return tt===void 0&&(tt=new ea,w[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=w[X];return tt===void 0&&(tt=new ea,w[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=w[X];return tt===void 0&&(tt=new ea,w[X]=tt),tt.getHandSpace()};function q(X){const tt=E.indexOf(X.inputSource);if(tt===-1)return;const xt=w[tt];xt!==void 0&&(xt.update(X.inputSource,X.frame,l||a),xt.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",it);for(let X=0;X<w.length;X++){const tt=E[X];tt!==null&&(E[X]=null,w[X].disconnect(tt))}L=null,B=null,m.reset();for(const X in f)delete f[X];if(t.setRenderTarget(T),p=null,d=null,u=null,i=null,M=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),R!==null){const X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",k),i.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Z=null,nt=null;v.depth&&(nt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=v.stencil?Zn:Jn,Z=v.stencil?Bi:wn);const _t={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(_t),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new bn(d.textureWidth,d.textureHeight,{format:Sn,type:Je,depthTexture:new ki(d.textureWidth,d.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new bn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),St.setContext(i),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(X){for(let tt=0;tt<X.removed.length;tt++){const xt=X.removed[tt],Z=E.indexOf(xt);Z>=0&&(E[Z]=null,w[Z].disconnect(xt))}for(let tt=0;tt<X.added.length;tt++){const xt=X.added[tt];let Z=E.indexOf(xt);if(Z===-1){for(let _t=0;_t<w.length;_t++)if(_t>=E.length){E.push(xt),Z=_t;break}else if(E[_t]===null){E[_t]=xt,Z=_t;break}if(Z===-1)break}const nt=w[Z];nt&&nt.connect(xt)}}function G(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let tt=X.near,xt=X.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),z.near=C.near=P.near=tt,z.far=C.far=P.far=xt,(L!==z.near||B!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,B=z.far),z.layers.mask=X.layers.mask|6,P.layers.mask=z.layers.mask&-5,C.layers.mask=z.layers.mask&-3;const Z=X.parent,nt=z.cameras;G(z,Z);for(let _t=0;_t<nt.length;_t++)G(nt[_t],Z);z.projectionMatrix.copy(P.projectionMatrix),z.projectionMatrixInverse.copy(P.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),O(X,z,Z)};function O(X,tt,xt){xt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(xt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Er*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(X){return f[X]};let K=null;function st(X,tt){if(h=tt.getViewerPose(l||a),g=tt,h!==null){const xt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Z=!1;xt.length!==z.cameras.length&&(z.cameras.length=0,Z=!0);for(let bt=0;bt<xt.length;bt++){const Ht=xt[bt];let zt=null;if(p!==null)zt=p.getViewport(Ht);else{const _e=u.getViewSubImage(d,Ht);zt=_e.viewport,bt===0&&(t.setRenderTargetTextures(M,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(M))}let Gt=D[bt];Gt===void 0&&(Gt=new Xe,Gt.layers.enable(bt),Gt.viewport=new xe,D[bt]=Gt),Gt.matrix.fromArray(Ht.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ht.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(zt.x,zt.y,zt.width,zt.height),bt===0&&(z.matrix.copy(Gt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Z===!0&&z.cameras.push(Gt)}const nt=i.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const bt=u.getDepthInformation(xt[0]);bt&&bt.isValid&&bt.texture&&m.init(bt,i.renderState)}if(nt&&nt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let bt=0;bt<xt.length;bt++){const Ht=xt[bt].camera;if(Ht){let zt=f[Ht];zt||(zt=new hh,f[Ht]=zt);const Gt=u.getCameraImage(Ht);zt.sourceTexture=Gt}}}}for(let xt=0;xt<w.length;xt++){const Z=E[xt],nt=w[xt];Z!==null&&nt!==void 0&&nt.update(Z,tt,l||a)}K&&K(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const St=new mh;St.setAnimationLoop(st),this.setAnimationLoop=function(X){K=X},this.dispose=function(){}}}const Zm=new te,Eh=new Ot;Eh.set(-1,0,0,0,1,0,0,0,1);function Jm(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,uh(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,v,T,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,v,T):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===He&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===He&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=t.get(f),T=v.envMap,M=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Eh),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=T*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===He&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Qm(s,t,e,n){let i={},r={};function a(v,T){const M=T.program;n.uniformBlockBinding(v,M,i[v.id])}function o(v,T){let M=i[v.id];M===void 0&&(g(v),M=c(v),i[v.id]=M,v.addEventListener("dispose",m));const w=T.program;n.updateUBOMapping(v,w);const E=t.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function c(v){const T=s.createBuffer(),M=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function l(v){const T=i[v.id],M=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let E=0,_=M.length;E<_;E++){const y=M[E];if(Array.isArray(y))for(let R=0,P=y.length;R<P;R++)h(y[R],E,R,w);else h(y,E,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,T,M,w){if(d(v,T,M,w)===!0){const E=v.__offset,_=v.value;if(Array.isArray(_)){let y=0;for(let R=0;R<_.length;R++){const P=_[R],C=x(P,!0);u(P,v.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,v.__data)}}function u(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function d(v,T,M,w){const E=v.value,_=T+"_"+M;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const y=w[_];let R=!1;for(let P=0;P<E.length;P++)p(E[P],y,P)===!0&&(R=!0);return R}return p(E,w,_)}function p(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{const w=T[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){const T=v.uniforms;let M=0;const w=16;for(let _=0,y=T.length;_<y;_++){const R=Array.isArray(T[_])?T[_]:[T[_]];for(let P=0,C=R.length;P<C;P++){const D=R[P],z=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(T[_])||Array.isArray(D.value);let B=M;for(let k=0,it=z.length;k<it;k++){const G=z[k],O=x(G,L),K=M%w,st=K%O.boundary,St=K+st;M+=st,St!==0&&w-St<O.storage&&(M+=w-St),k===0&&(B=M),M+=O.storage}const q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((M-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}const E=M%w;return E>0&&(M+=w-E),v.__size=M,v.__cache={},this}function x(v,T){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const T=v.target;T.removeEventListener("dispose",m),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function f(){for(const v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:f}}const jm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let _n=null;function tg(){return _n===null&&(_n=new rh(jm,16,16,di,En),_n.name="DFG_LUT",_n.minFilter=qe,_n.magFilter=qe,_n.wrapS=Un,_n.wrapT=Un,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}class eg{constructor(t={}){const{canvas:e=gu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Je}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const x=p,m=new Set([Ro,Ao,To]),f=new Set([Je,wn,gs,Bi,bo,wo]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],y=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let C=!1,D=null,z=null,L=null,B=null;this._outputColorSpace=Pe;let q=0,k=0,it=null,G=-1,O=null;const K=new xe,st=new xe;let St=null;const X=new At(0);let tt=0,xt=e.width,Z=e.height,nt=1,_t=null,Kt=null;const bt=new xe(0,0,xt,Z),Ht=new xe(0,0,xt,Z);let zt=!1;const Gt=new _s,_e=new Do;let he=!1,Ie=!1;const me=new te,gn=new U,Ee=new xe,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tn=!1;function en(){return it===null?nt:1}let F=n;function nn(b,N){return e.getContext(b,N)}let de,fe,gt,ye,Dt,Ft,A,S,V,rt,et,ct,pt,J,Q,ut,I,j,$,dt,ot,ht,Ct;try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mo}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),F===null){const N="webgl2";if(F=nn(N,b),F===null)throw nn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(b){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Qt("WebGLRenderer: "+b.message),b}function Wt(){de=new s0(F),de.init(),ot=new Xm(F,de),fe=new Yp(F,de,t,ot),gt=new Vm(F,de),fe.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),z=F.createFramebuffer(),L=F.createFramebuffer(),B=F.createFramebuffer(),ye=new o0(F),Dt=new Cm,Ft=new Wm(F,de,gt,Dt,fe,ot,ye),A=new i0(P),S=new ld(F),ht=new Xp(F,S),V=new r0(F,S,ye,ht),rt=new c0(F,V,S,ht,ye),j=new l0(F,fe,Ft),Q=new Kp(Dt),et=new Rm(P,A,de,fe,ht,Q),ct=new Jm(P,Dt),pt=new Lm,J=new Om(de),I=new Wp(P,A,gt,rt,g,c),ut=new Hm(P,rt,fe),Ct=new Qm(F,ye,fe,gt),$=new qp(F,de,ye),dt=new a0(F,de,ye),ye.programs=et.programs,P.capabilities=fe,P.extensions=de,P.properties=Dt,P.renderLists=pt,P.shadowMap=ut,P.state=gt,P.info=ye}x!==Je&&(R=new u0(x,e.width,e.height,o,i,r));const at=new $m(P,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=de.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=de.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(b){b!==void 0&&(nt=b,this.setSize(xt,Z,!1))},this.getSize=function(b){return b.set(xt,Z)},this.setSize=function(b,N,Y=!0){if(at.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=b,Z=N,e.width=Math.floor(b*nt),e.height=Math.floor(N*nt),Y===!0&&(e.style.width=b+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(xt*nt,Z*nt).floor()},this.setDrawingBufferSize=function(b,N,Y){xt=b,Z=N,nt=Y,e.width=Math.floor(b*Y),e.height=Math.floor(N*Y),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(x===Je){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(K)},this.getViewport=function(b){return b.copy(bt)},this.setViewport=function(b,N,Y,H){b.isVector4?bt.set(b.x,b.y,b.z,b.w):bt.set(b,N,Y,H),gt.viewport(K.copy(bt).multiplyScalar(en()).round())},this.getScissor=function(b){return b.copy(Ht)},this.setScissor=function(b,N,Y,H){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,N,Y,H),gt.scissor(st.copy(Ht).multiplyScalar(en()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(b){gt.setScissorTest(zt=b)},this.setOpaqueSort=function(b){_t=b},this.setTransparentSort=function(b){Kt=b},this.getClearColor=function(b){return b.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,Y=!0){let H=0;if(b){let W=!1;if(it!==null){const mt=it.texture.format;W=m.has(mt)}if(W){const mt=it.texture.type,wt=f.has(mt),ft=I.getClearColor(),yt=I.getClearAlpha(),Rt=ft.r,kt=ft.g,qt=ft.b;wt?(v[0]=Rt,v[1]=kt,v[2]=qt,v[3]=yt,F.clearBufferuiv(F.COLOR,0,v)):(T[0]=Rt,T[1]=kt,T[2]=qt,T[3]=yt,F.clearBufferiv(F.COLOR,0,T))}else H|=F.COLOR_BUFFER_BIT}N&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),I.dispose(),pt.dispose(),J.dispose(),Ft.dispose(),Dt.dispose(),A.dispose(),rt.dispose(),V.dispose(),ht.dispose(),Ct.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",Wo),at.removeEventListener("sessionend",Xo),ei.stop()};function Pt(b){b.preventDefault(),wr("WebGLRenderer: Context Lost."),C=!0}function Vt(){wr("WebGLRenderer: Context Restored."),C=!1;const b=ye.autoReset,N=ut.enabled,Y=ut.autoUpdate,H=ut.needsUpdate,W=ut.type;Wt(),ye.autoReset=b,ut.enabled=N,ut.autoUpdate=Y,ut.needsUpdate=H,ut.type=W}function vt(b){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function se(b){const N=b.target;N.removeEventListener("dispose",se),Te(N)}function Te(b){zn(b),Dt.remove(b)}function zn(b){const N=Dt.get(b).programs;N!==void 0&&(N.forEach(function(Y){et.releaseProgram(Y)}),b.isShaderMaterial&&et.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,Y,H,W,mt){N===null&&(N=je);const wt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=Nh(b,N,Y,H,W);gt.setMaterial(H,wt);let yt=Y.index,Rt=1;if(H.wireframe===!0){if(yt=V.getWireframeAttribute(Y),yt===void 0)return;Rt=2}const kt=Y.drawRange,qt=Y.attributes.position;let Et=kt.start*Rt,Yt=(kt.start+kt.count)*Rt;mt!==null&&(Et=Math.max(Et,mt.start*Rt),Yt=Math.min(Yt,(mt.start+mt.count)*Rt)),yt!==null?(Et=Math.max(Et,0),Yt=Math.min(Yt,yt.count)):qt!=null&&(Et=Math.max(Et,0),Yt=Math.min(Yt,qt.count));const Me=Yt-Et;if(Me<0||Me===1/0)return;ht.setup(W,H,ft,Y,yt);let ce,oe=$;if(yt!==null&&(ce=S.get(yt),oe=dt,oe.setIndex(ce)),W.isMesh)H.wireframe===!0?(gt.setLineWidth(H.wireframeLinewidth*en()),oe.setMode(F.LINES)):oe.setMode(F.TRIANGLES);else if(W.isLine){let De=H.linewidth;De===void 0&&(De=1),gt.setLineWidth(De*en()),W.isLineSegments?oe.setMode(F.LINES):W.isLineLoop?oe.setMode(F.LINE_LOOP):oe.setMode(F.LINE_STRIP)}else W.isPoints?oe.setMode(F.POINTS):W.isSprite&&oe.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(de.get("WEBGL_multi_draw"))oe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const De=W._multiDrawStarts,Tt=W._multiDrawCounts,Be=W._multiDrawCount,ne=yt?S.get(yt).bytesPerElement:1,ni=Dt.get(H).currentProgram.getUniforms();for(let Ne=0;Ne<Be;Ne++)ni.setValue(F,"_gl_DrawID",Ne),oe.render(De[Ne]/ne,Tt[Ne])}else if(W.isInstancedMesh)oe.renderInstances(Et,Me,W.count);else if(Y.isInstancedBufferGeometry){const De=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Tt=Math.min(Y.instanceCount,De);oe.renderInstances(Et,Me,Tt)}else oe.render(Et,Me)};function Vo(b,N,Y,H){D!==null&&b.isNodeMaterial&&D.setObject(H,b),he===!0&&Q.setState(b,Y,!1),b.transparent===!0&&b.side===rn&&b.forceSinglePass===!1?(b.side=He,b.needsUpdate=!0,qi(b,N,H),b.side=ui,b.needsUpdate=!0,qi(b,N,H),b.side=rn):qi(b,N,H)}this.compile=function(b,N,Y=null){Y===null&&(Y=b),D!==null&&D.renderStart(b,N,Y),E=J.get(Y),E.init(N),y.push(E),Y.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),b!==Y&&b.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Ie=this.localClippingEnabled,he=Q.init(this.clippingPlanes,Ie),he===!0&&Q.setGlobalState(this.clippingPlanes,N),D!==null&&ut.render(E.state.shadowsArray,Y,N);const H=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const mt=W.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){const ft=mt[wt];Vo(ft,Y,N,W),H.add(ft)}else Vo(mt,Y,N,W),H.add(mt)}),E=y.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(b,N,Y=null){const H=this.compile(b,N,Y);return new Promise(W=>{function mt(){if(H.forEach(function(wt){const yt=Dt.get(wt).currentProgram;(yt===void 0||yt.isReady())&&H.delete(wt)}),H.size===0){W(b);return}setTimeout(mt,10)}de.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Hr=null;function Ih(b){Hr&&Hr(b)}function Wo(){ei.stop()}function Xo(){ei.start()}const ei=new mh;ei.setAnimationLoop(Ih),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(b){Hr=b,at.setAnimationLoop(b),b===null?ei.stop():ei.start()},at.addEventListener("sessionstart",Wo),at.addEventListener("sessionend",Xo),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(b,N);const Y=at.enabled===!0&&at.isPresenting===!0,H=R!==null&&(it===null||Y)&&R.begin(P,it);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,N,it),E=J.get(b,y.length),E.init(N),E.state.textureUnits=Ft.getTextureUnits(),y.push(E),me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?_e.setFromArrayCamera(N):Gt.setFromProjectionMatrix(me,mn,N.reversedDepth),Ie=this.localClippingEnabled,he=Q.init(this.clippingPlanes,Ie),w=pt.get(b,_.length),w.init(),_.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const wt=P.xr.getDepthSensingMesh();wt!==null&&Vr(wt,N,-1/0,P.sortObjects)}Vr(b,N,0,P.sortObjects),w.finish(),D!==null&&D.updateLights(E.state.lightsArray),P.sortObjects===!0&&w.sort(_t,Kt),tn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,tn&&I.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),he===!0&&Q.beginShadows();const W=E.state.shadowsArray;if(ut.render(W,b,N),he===!0&&Q.endShadows(),(H&&R.hasRenderPass())===!1){const wt=w.opaque,ft=w.transmissive;if(E.setupLights(),N.isArrayCamera){const yt=N.cameras;if(ft.length>0)for(let Rt=0,kt=yt.length;Rt<kt;Rt++){const qt=yt[Rt];Yo(wt,ft,b,qt)}tn&&I.render(b);for(let Rt=0,kt=yt.length;Rt<kt;Rt++){const qt=yt[Rt];qo(w,b,qt,qt.viewport)}}else ft.length>0&&Yo(wt,ft,b,N),tn&&I.render(b),qo(w,b,N)}it!==null&&k===0&&(Ft.updateMultisampleRenderTarget(it),Ft.updateRenderTargetMipmap(it)),H&&R.end(P),b.isScene===!0&&b.onAfterRender(P,b,N),ht.resetDefaultState(),G=-1,O=null,y.pop(),y.length>0?(E=y[y.length-1],Ft.setTextureUnits(E.state.textureUnits),he===!0&&Q.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,D!==null&&D.renderEnd()};function Vr(b,N,Y,H){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const wt=N.isArrayCamera?_e:Gt;if(!b.frustumCulled||b.intersectsFrustum(wt)){H&&Ee.setFromMatrixPosition(b.matrixWorld).applyMatrix4(me);const ft=rt.update(b),yt=b.material;yt.visible&&w.push(b,ft,yt,Y,Ee.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){const wt=N.isArrayCamera?_e:Gt;if(!b.frustumCulled||b.intersectsFrustum(wt)){const ft=rt.update(b),yt=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ee.copy(b.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ee.copy(ft.boundingSphere.center)),Ee.applyMatrix4(b.matrixWorld).applyMatrix4(me)),Array.isArray(yt)){const Rt=ft.groups;for(let kt=0,qt=Rt.length;kt<qt;kt++){const Et=Rt[kt],Yt=yt[Et.materialIndex];Yt&&Yt.visible&&w.push(b,ft,Yt,Y,Ee.z,Et,N)}}else yt.visible&&w.push(b,ft,yt,Y,Ee.z,null,N)}}}const mt=b.children;for(let wt=0,ft=mt.length;wt<ft;wt++)Vr(mt[wt],N,Y,H)}function qo(b,N,Y,H){const{opaque:W,transmissive:mt,transparent:wt}=b;E.setupLightsView(Y),he===!0&&Q.setGlobalState(P.clippingPlanes,Y),H&&gt.viewport(K.copy(H)),W.length>0&&ws(W,N,Y),mt.length>0&&ws(mt,N,Y),wt.length>0&&ws(wt,N,Y),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Yo(b,N,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){const Et=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new bn(1,1,{generateMipmaps:!0,type:Et?En:Je,minFilter:$n,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}const mt=E.state.transmissionRenderTarget[H.id],wt=H.viewport||K;mt.setSize(wt.z*P.transmissionResolutionScale,wt.w*P.transmissionResolutionScale);const ft=P.getRenderTarget(),yt=P.getActiveCubeFace(),Rt=P.getActiveMipmapLevel();P.setRenderTarget(mt),P.getClearColor(X),tt=P.getClearAlpha(),tt<1&&P.setClearColor(16777215,.5),P.clear(),tn&&I.render(Y);const kt=P.toneMapping;P.toneMapping=Fn;const qt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),he===!0&&Q.setGlobalState(P.clippingPlanes,H),ws(b,Y,H),Ft.updateMultisampleRenderTarget(mt),Ft.updateRenderTargetMipmap(mt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Yt=0,Me=N.length;Yt<Me;Yt++){const ce=N[Yt],{object:oe,geometry:De,material:Tt,group:Be}=ce;if(Tt.side===rn&&oe.layers.test(H.layers)){const ne=Tt.side;Tt.side=He,Tt.needsUpdate=!0,Ko(oe,Y,H,De,Tt,Be),Tt.side=ne,Tt.needsUpdate=!0,Et=!0}}Et===!0&&(Ft.updateMultisampleRenderTarget(mt),Ft.updateRenderTargetMipmap(mt))}P.setRenderTarget(ft,yt,Rt),P.setClearColor(X,tt),qt!==void 0&&(H.viewport=qt),P.toneMapping=kt}function ws(b,N,Y){const H=N.isScene===!0?N.overrideMaterial:null;for(let W=0,mt=b.length;W<mt;W++){const wt=b[W],{object:ft,geometry:yt,group:Rt}=wt;let kt=wt.material;kt.allowOverride===!0&&H!==null&&(kt=H),ft.layers.test(Y.layers)&&Ko(ft,N,Y,yt,kt,Rt)}}function Ko(b,N,Y,H,W,mt){D!==null&&W.isNodeMaterial&&D.setObject(b,W),b.onBeforeRender(P,N,Y,H,W,mt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(P,N,Y,H,b,mt),W.transparent===!0&&W.side===rn&&W.forceSinglePass===!1?(W.side=He,W.needsUpdate=!0,P.renderBufferDirect(Y,N,H,W,b,mt),W.side=ui,W.needsUpdate=!0,P.renderBufferDirect(Y,N,H,W,b,mt),W.side=rn):P.renderBufferDirect(Y,N,H,W,b,mt),b.onAfterRender(P,N,Y,H,W,mt)}function $o(b){let N=0;for(const Y of b)Y.texture!==null&&N++;return N}function qi(b,N,Y){N.isScene!==!0&&(N=je);const H=Dt.get(b),W=E.state.lights,mt=E.state.shadowsArray,wt=W.state.version,ft=et.getParameters(b,W.state,mt,N,Y,E.state.lightProbeGridArray),yt=et.getProgramCacheKey(ft);let Rt=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;const kt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=A.get(b.envMap||H.environment,kt),H.envMapRotation=H.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Rt===void 0&&(b.addEventListener("dispose",se),Rt=new Map,H.programs=Rt,H.programVariants=new Map);let qt=Rt.get(yt);if(qt!==void 0){if(H.currentProgram===qt&&H.lightsStateVersion===wt)return Jo(b,ft),qt}else ft.uniforms=et.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,Y,ft),b.onBeforeCompile(ft,P),qt=et.acquireProgram(ft,yt),Rt.set(yt,qt),H.uniforms=ft.uniforms;const Et=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Et.clippingPlanes=Q.uniform),Jo(b,ft),H.needsLights=Fh(b),H.lightsStateVersion=wt,H.needsLights&&(Et.ambientLightColor.value=W.state.ambient,Et.lightProbe.value=W.state.probe,Et.sunLights.value=W.state.sun,Et.sunLightShadows.value=W.state.sunShadow,Et.directionalLights.value=W.state.directional,Et.directionalLightShadows.value=W.state.directionalShadow,Et.spotLights.value=W.state.spot,Et.spotLightShadows.value=W.state.spotShadow,Et.rectAreaLights.value=W.state.rectArea,Et.ltc_1.value=W.state.rectAreaLTC1,Et.ltc_2.value=W.state.rectAreaLTC2,Et.pointLights.value=W.state.point,Et.pointLightShadows.value=W.state.pointShadow,Et.hemisphereLights.value=W.state.hemi,Et.sunShadowMatrix.value=W.state.sunShadowMatrix,Et.sunShadowCascade.value=W.state.sunShadowCascade,Et.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Et.spotLightMatrix.value=W.state.spotLightMatrix,Et.spotLightMap.value=W.state.spotLightMap,Et.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=$o(E.state.lightProbeGridArray),H.currentProgram=qt,H.uniformsList=null,qt}function Dh(b,N,Y,H,W){const mt=Dt.get(b),wt=mt.currentProgram.id+","+H+","+W;let ft=mt.programVariants.get(wt);return ft===void 0?(ft=qi(b,N,Y),mt.programVariants.set(wt,ft)):(mt.currentProgram=ft,mt.uniformsList=null,mt.outputColorSpace=H,mt.toneMapping=W),ft}function Zo(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=gr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Jo(b,N){const Y=Dt.get(b);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function Nh(b,N,Y,H,W){N.isScene!==!0&&(N=je),Ft.resetTextureUnits();const mt=N.fog,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,ft=it===null?P.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:$t.workingColorSpace,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Rt=A.get(H.envMap||wt,yt),kt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Et=!!Y.morphAttributes.position,Yt=!!Y.morphAttributes.normal,Me=!!Y.morphAttributes.color;let ce=Fn;H.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ce=P.toneMapping);const oe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,De=oe!==void 0?oe.length:0,Tt=Dt.get(H),Be=E.state.lights;if(he===!0&&(Ie===!0||b!==O)){const ge=b===O&&H.id===G;Q.setState(H,b,ge)}let ne=!1,ni=!1;H.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Be.state.version||W.isBatchedMesh&&Tt.batching===!1||!W.isBatchedMesh&&Tt.batching===!0||W.isBatchedMesh&&Tt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Tt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Tt.instancing===!1||!W.isInstancedMesh&&Tt.instancing===!0||W.isSkinnedMesh&&Tt.skinning===!1||!W.isSkinnedMesh&&Tt.skinning===!0||W.isInstancedMesh&&Tt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Tt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Tt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Tt.instancingMorph===!1&&W.morphTexture!==null||Tt.envMap!==Rt||H.fog===!0&&Tt.fog!==mt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Q.numPlanes||Tt.numIntersection!==Q.numIntersection)||Tt.vertexAlphas!==kt||Tt.vertexTangents!==qt||Tt.morphTargets!==Et||Tt.morphNormals!==Yt||Tt.morphColors!==Me||Tt.morphTargetsCount!==De||Tt.numLightProbeGrids!==$o(E.state.lightProbeGridArray)?ne=!0:(Tt.outputColorSpace!==ft||Tt.toneMapping!==ce)&&(ni=!0):(ne=!0,Tt.__version=H.version);let Ne=Tt.currentProgram;(ne===!0||ni===!0)&&(Ne=ni===!0?Dh(H,N,W,ft,ce):qi(H,N,W),D&&H.isNodeMaterial&&D.onUpdateProgram(H,Ne,Tt));let Es=!1,kn=!1,ii=!1;const Jt=Ne.getUniforms(),Ce=Tt.uniforms;if(gt.useProgram(Ne.program)&&(Es=!0,kn=!0,ii=!0),H.id!==G&&(G=H.id,kn=!0),Es||O!==b){gt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Jt.setValue(F,"projectionMatrix",b.projectionMatrix),Jt.setValue(F,"viewMatrix",b.matrixWorldInverse);const Ae=Jt.map.cameraPosition;Ae!==void 0&&Ae.setValue(F,gn.setFromMatrixPosition(b.matrixWorld)),fe.logarithmicDepthBuffer&&Jt.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Jt.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),O!==b&&(O=b,kn=!0,ii=!0)}if(Tt.needsLights&&(Be.state.sunShadowMap.length>0&&Jt.setValue(F,"sunShadowMap",Be.state.sunShadowMap,Ft),Be.state.directionalShadowMap.length>0&&Jt.setValue(F,"directionalShadowMap",Be.state.directionalShadowMap,Ft),Be.state.spotShadowMap.length>0&&Jt.setValue(F,"spotShadowMap",Be.state.spotShadowMap,Ft),Be.state.pointShadowMap.length>0&&Jt.setValue(F,"pointShadowMap",Be.state.pointShadowMap,Ft)),W.isSkinnedMesh){Jt.setOptional(F,W,"bindMatrix"),Jt.setOptional(F,W,"bindMatrixInverse");const ge=W.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),Jt.setValue(F,"boneTexture",ge.boneTexture,Ft))}W.isBatchedMesh&&(Jt.setOptional(F,W,"batchingTexture"),Jt.setValue(F,"batchingTexture",W._matricesTexture,Ft),Jt.setOptional(F,W,"batchingIdTexture"),Jt.setValue(F,"batchingIdTexture",W._indirectTexture,Ft),Jt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Jt.setValue(F,"batchingColorTexture",W._colorsTexture,Ft));const cn=Y.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&j.update(W,Y,Ne),(kn||Tt.receiveShadow!==W.receiveShadow)&&(Tt.receiveShadow=W.receiveShadow,Jt.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Ce.envMapIntensity.value=N.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=tg()),kn){if(Jt.setValue(F,"toneMappingExposure",P.toneMappingExposure),Tt.needsLights&&Uh(Ce,ii),mt&&H.fog===!0&&ct.refreshFogUniforms(Ce,mt),ct.refreshMaterialUniforms(Ce,H,nt,Z,E.state.transmissionRenderTarget[b.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){const ge=M;let Ae=0;for(const An of E.state.lightProbeGridArray)An.texture!==null&&(ge.textures[Ae]=An.texture,ge.min[Ae]=An.boundingBox.min,ge.max[Ae]=An.boundingBox.max,ge.resolution[Ae]=An.resolution,Ae++);for(const An in ge)ge[An].length=Ae;Ce.probesSH.value=ge.textures,Ce.probesMin.value=ge.min,Ce.probesMax.value=ge.max,Ce.probesResolution.value=ge.resolution}gr.upload(F,Zo(Tt),Ce,Ft)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(gr.upload(F,Zo(Tt),Ce,Ft),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Jt.setValue(F,"center",W.center),Jt.setValue(F,"modelViewMatrix",W.modelViewMatrix),Jt.setValue(F,"normalMatrix",W.normalMatrix),Jt.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const ge=H.uniformsGroups;for(let Ae=0,An=ge.length;Ae<An;Ae++){const jo=ge[Ae];Ct.update(jo,Ne),Ct.bind(jo,Ne)}}return Ne}function Uh(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Fh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(b,N,Y){const H=Dt.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Dt.get(b.texture).__webglTexture=N,Dt.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const Y=Dt.get(b);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,Y=0){it=b,q=N,k=Y;let H=null,W=!1,mt=!1;if(b){const ft=Dt.get(b);if(ft.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),K.copy(b.viewport),st.copy(b.scissor),St=b.scissorTest,gt.viewport(K),gt.scissor(st),gt.setScissorTest(St),G=-1;return}else if(ft.__webglFramebuffer===void 0)Ft.setupRenderTarget(b);else if(ft.__hasExternalTextures)Ft.rebindTextures(b,Dt.get(b.texture).__webglTexture,Dt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const kt=b.depthTexture;if(ft.__boundDepthTexture!==kt){if(kt!==null&&Dt.has(kt)&&(b.width!==kt.image.width||b.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(b)}}const yt=b.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(mt=!0);const Rt=Dt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Rt[N])?H=Rt[N][Y]:H=Rt[N],W=!0):b.samples>0&&Ft.useMultisampledRTT(b)===!1?H=Dt.get(b).__webglMultisampledFramebuffer:Array.isArray(Rt)?H=Rt[Y]:H=Rt,K.copy(b.viewport),st.copy(b.scissor),St=b.scissorTest}else K.copy(bt).multiplyScalar(nt).floor(),st.copy(Ht).multiplyScalar(nt).floor(),St=zt;if(Y!==0&&(H=z),gt.bindFramebuffer(F.FRAMEBUFFER,H)&&gt.drawBuffers(b,H),gt.viewport(K),gt.scissor(st),gt.setScissorTest(St),W){const ft=Dt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,Y)}else if(mt){const ft=N;for(let yt=0;yt<b.textures.length;yt++){const Rt=Dt.get(b.textures[yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+yt,Rt.__webglTexture,Y,ft)}}else if(b!==null&&Y!==0){const ft=Dt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,Y)}G=-1};function Qo(b){const N=Dt.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=fe.textureFormatReadable(b.format),N.__typeReadable=fe.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,Y,H,W,mt,wt,ft=0){if(!(b&&b.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&wt!==void 0&&(yt=yt[wt],Array.isArray(yt)&&(yt=yt[0])),yt){gt.bindFramebuffer(F.FRAMEBUFFER,yt);try{const Rt=b.textures[ft],kt=Rt.format,qt=Rt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);const Et=Qo(Rt);if(Et.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-H&&Y>=0&&Y<=b.height-W&&F.readPixels(N,Y,H,W,ot.convert(kt),ot.convert(qt),mt)}finally{const Rt=it!==null?Dt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(F.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(b,N,Y,H,W,mt,wt,ft=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&wt!==void 0&&(yt=yt[wt],Array.isArray(yt)&&(yt=yt[0])),yt)if(N>=0&&N<=b.width-H&&Y>=0&&Y<=b.height-W){gt.bindFramebuffer(F.FRAMEBUFFER,yt);const Rt=b.textures[ft],kt=Rt.format,qt=Rt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);const Et=Qo(Rt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Yt),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(N,Y,H,W,ot.convert(kt),ot.convert(qt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Me=it!==null?Dt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(F.FRAMEBUFFER,Me);const ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await xu(F,ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Yt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Yt),F.deleteSync(ce),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,Y=0){const H=Math.pow(2,-Y),W=Math.floor(b.image.width*H),mt=Math.floor(b.image.height*H),wt=N!==null?N.x:0,ft=N!==null?N.y:0;Ft.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,wt,ft,W,mt),gt.unbindTexture()},this.copyTextureToTexture=function(b,N,Y=null,H=null,W=0,mt=0){let wt,ft,yt,Rt,kt,qt,Et,Yt,Me;const ce=b.isCompressedTexture?b.mipmaps[mt]:b.image;if(Y!==null)wt=Y.max.x-Y.min.x,ft=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,Rt=Y.min.x,kt=Y.min.y,qt=Y.isBox3?Y.min.z:0;else{const Jt=Math.pow(2,-W);wt=Math.floor(ce.width*Jt),ft=Math.floor(ce.height*Jt),b.isDataArrayTexture?yt=ce.depth:b.isData3DTexture?yt=Math.floor(ce.depth*Jt):yt=1,Rt=0,kt=0,qt=0}H!==null?(Et=H.x,Yt=H.y,Me=H.z):(Et=0,Yt=0,Me=0);const oe=ot.convert(N.format),De=ot.convert(N.type);let Tt;N.isData3DTexture?(Ft.setTexture3D(N,0),Tt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ft.setTexture2DArray(N,0),Tt=F.TEXTURE_2D_ARRAY):(Ft.setTexture2D(N,0),Tt=F.TEXTURE_2D),gt.activeTexture(F.TEXTURE0),gt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),gt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),gt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);const Be=gt.getParameter(F.UNPACK_ROW_LENGTH),ne=gt.getParameter(F.UNPACK_IMAGE_HEIGHT),ni=gt.getParameter(F.UNPACK_SKIP_PIXELS),Ne=gt.getParameter(F.UNPACK_SKIP_ROWS),Es=gt.getParameter(F.UNPACK_SKIP_IMAGES);gt.pixelStorei(F.UNPACK_ROW_LENGTH,ce.width),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce.height),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,Rt),gt.pixelStorei(F.UNPACK_SKIP_ROWS,kt),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,qt);const kn=b.isDataArrayTexture||b.isData3DTexture,ii=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const Jt=Dt.get(b),Ce=Dt.get(N),cn=Dt.get(Jt.__renderTarget),ge=Dt.get(Ce.__renderTarget);gt.bindFramebuffer(F.READ_FRAMEBUFFER,cn.__webglFramebuffer),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ae=0;Ae<yt;Ae++)kn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(b).__webglTexture,W,qt+Ae),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,mt,Me+Ae)),F.blitFramebuffer(Rt,kt,Rt+wt,kt+ft,Et,Yt,Et+wt,Yt+ft,F.DEPTH_BUFFER_BIT,F.NEAREST);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Dt.has(b)){const Jt=Dt.get(b),Ce=Dt.get(N);gt.bindFramebuffer(F.READ_FRAMEBUFFER,L),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let cn=0;cn<yt;cn++)kn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.__webglTexture,W,qt+cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Jt.__webglTexture,W),ii?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.__webglTexture,mt,Me+cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ce.__webglTexture,mt),W!==0?F.blitFramebuffer(Rt,kt,Rt+wt,kt+ft,Et,Yt,Et+wt,Yt+ft,F.COLOR_BUFFER_BIT,F.NEAREST):ii?F.copyTexSubImage3D(Tt,mt,Et,Yt,Me+cn,Rt,kt,wt,ft):F.copyTexSubImage2D(Tt,mt,Et,Yt,Rt,kt,wt,ft);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ii?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Tt,mt,Et,Yt,Me,wt,ft,yt,oe,De,ce.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Tt,mt,Et,Yt,Me,wt,ft,yt,oe,ce.data):F.texSubImage3D(Tt,mt,Et,Yt,Me,wt,ft,yt,oe,De,ce):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,Et,Yt,wt,ft,oe,De,ce.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,Et,Yt,ce.width,ce.height,oe,ce.data):F.texSubImage2D(F.TEXTURE_2D,mt,Et,Yt,wt,ft,oe,De,ce);gt.pixelStorei(F.UNPACK_ROW_LENGTH,Be),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ne),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,ni),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Ne),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,Es),mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Tt),gt.unbindTexture()},this.initRenderTarget=function(b){Dt.get(b).__webglFramebuffer===void 0&&Ft.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ft.setTextureCube(b,0):b.isData3DTexture?Ft.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ft.setTexture2DArray(b,0):Ft.setTexture2D(b,0),gt.unbindTexture()},this.resetState=function(){q=0,k=0,it=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const Ge=[{id:"murmansk",name:"Мурманск",lat:68.9706,lon:33.0746,elev:33,tier:1,dwell:20,platforms:3,region:"Мурманская область",founded:1916,desc:"Крупнейший заполярный вокзал России. Тупиковая станция на берегу Кольского залива, конечный пункт Октябрьской магистрали."},{id:"kola",name:"Кола",lat:68.8783,lon:33.0167,elev:18,tier:3,dwell:3,platforms:1,region:"Мурманская область",founded:1917,desc:"Старейший город Кольского полуострова, узел у слияния рек Кола и Тулома."},{id:"vykhodnoy",name:"Выходной",lat:68.8036,lon:32.9967,elev:55,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1920,desc:"Небольшой разъезд на подъёме от Кольского залива в тундру."},{id:"magnetity",name:"Магнетиты",lat:68.7167,lon:33.1833,elev:92,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1930,desc:"Станция у месторождений железной руды, окружённая сопками."},{id:"loparskaya",name:"Лопарская",lat:68.6333,lon:33.2333,elev:128,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1920,desc:"Остановочный пункт среди лесотундры, название связано с саамским населением края."},{id:"olenegorsk",name:"Оленегорск",lat:68.15,lon:33.2833,elev:160,tier:3,dwell:4,platforms:2,region:"Мурманская область",founded:1949,desc:"Город горняков, центр добычи железной руды. Станция обслуживает Оленегорский ГОК."},{id:"apatity",name:"Апатиты",lat:67.5667,lon:33.4,elev:143,tier:2,dwell:8,platforms:3,region:"Мурманская область",founded:1916,desc:"Научный центр Заполярья, станция у подножия Хибин. Крупный пассажирский узел."},{id:"polyarnye_zori",name:"Полярные Зори",lat:67.3667,lon:32.5,elev:92,tier:3,dwell:3,platforms:2,region:"Мурманская область",founded:1968,desc:"Город энергетиков Кольской АЭС на берегу озера Имандра."},{id:"kandalaksha",name:"Кандалакша",lat:67.15,lon:32.4167,elev:24,tier:2,dwell:10,platforms:3,region:"Мурманская область",founded:1913,desc:"Конечная пригородного маршрута ЭД9М. Станция на берегу Кандалакшского залива Белого моря."},{id:"zelenoborsky",name:"Зеленоборский",lat:66.85,lon:32.6167,elev:60,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1950,desc:"Посёлок лесозаготовителей у озёр Карельского перешейка."},{id:"poyakonda",name:"Поляконда",lat:66.35,lon:32.85,elev:55,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1920,desc:"Станция на берегу Полякондского озера, окружённая скалами."},{id:"chupa",name:"Чупа",lat:66.1667,lon:33.05,elev:40,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1920,desc:"Посёлок у Чупинского залива, бывший центр слюдяных промыслов."},{id:"loukhi",name:"Лоухи",lat:66.0667,lon:33.0333,elev:88,tier:3,dwell:4,platforms:2,region:"Республика Карелия",founded:1913,desc:"Узловая станция на севере Карелии, ворота к Белому морю."},{id:"engozero",name:"Энгозеро",lat:65.7833,lon:33.15,elev:72,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1920,desc:"Станция у системы Энгозер, край лесов и гранитных сельг."},{id:"kem",name:"Кемь",lat:64.95,lon:34.5833,elev:16,tier:2,dwell:6,platforms:2,region:"Республика Карелия",founded:1913,desc:"Исторический город у впадения реки Кемь в Белое море. Крупная узловая станция."},{id:"belomorsk",name:"Беломорск",lat:64.5167,lon:34.7667,elev:12,tier:2,dwell:6,platforms:2,region:"Республика Карелия",founded:1913,desc:"Порт на Белом море, начало Беломорско-Балтийского канала."},{id:"nadvoitsy",name:"Надвоицы",lat:63.8833,lon:34.25,elev:80,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1930,desc:"Посёлок алюминиевого завода у Выгозерского водохранилища."},{id:"segezha",name:"Сегежа",lat:63.7333,lon:34.3167,elev:86,tier:2,dwell:5,platforms:2,region:"Республика Карелия",founded:1914,desc:"Крупный лесопромышленный центр Карелии. Станция с большим грузовым парком."},{id:"medvezhyegorsk",name:"Медвежьегорск",lat:62.9167,lon:34.45,elev:42,tier:3,dwell:4,platforms:2,region:"Республика Карелия",founded:1916,desc:"Город на берегу Онежского озера, узел у Повенецкого залива."},{id:"pindushi",name:"Пиндуши",lat:62.88,lon:34.6,elev:36,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1920,desc:"Пристань на Онежском озере, лесопильный посёлок."},{id:"shala",name:"Шала",lat:61.9167,lon:34.55,elev:42,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1920,desc:"Разъезд среди карельских сосновых боров."},{id:"petrozavodsk",name:"Петрозаводск",lat:61.7833,lon:34.35,elev:34,tier:1,dwell:12,platforms:4,region:"Республика Карелия",founded:1916,desc:"Столица Карелии. Большой вокзал с несколькими платформами и грузовым парком."},{id:"podporozhye",name:"Подпорожье",lat:60.9167,lon:34.1,elev:30,tier:4,dwell:1,platforms:1,region:"Ленинградская область",founded:1930,desc:"Станция у Верхнесвирской ГЭС."},{id:"lodeynoye_pole",name:"Лодейное Поле",lat:60.7333,lon:33.55,elev:18,tier:3,dwell:4,platforms:2,region:"Ленинградская область",founded:1916,desc:"Город на реке Свирь, старинный судостроительный центр."},{id:"volkhov",name:"Волховстрой",lat:59.9167,lon:32.3333,elev:28,tier:2,dwell:6,platforms:3,region:"Ленинградская область",founded:1904,desc:"Крупный железнодорожный узел у Волховской ГЭС, ворота к Ладоге."},{id:"chudovo",name:"Чудово",lat:59.1167,lon:31.6667,elev:32,tier:3,dwell:4,platforms:2,region:"Новгородская область",founded:1851,desc:"Узел на пересечении линии Москва — Санкт-Петербург и ветки на Новгород."},{id:"malaya_vishera",name:"Малая Вишера",lat:58.85,lon:32.2167,elev:48,tier:3,dwell:3,platforms:2,region:"Новгородская область",founded:1851,desc:"Станция на реке Вишера, окружённая болотами и лесами."},{id:"bologoye",name:"Бологое",lat:57.8833,lon:34.05,elev:178,tier:2,dwell:8,platforms:4,region:"Тверская область",founded:1851,desc:"Крупнейший узел на Валдайской возвышенности, знаменитое «Бологое» между двумя столицами."},{id:"vyshny_volochyok",name:"Вышний Волочёк",lat:57.5833,lon:34.5667,elev:160,tier:4,dwell:2,platforms:1,region:"Тверская область",founded:1851,desc:"Город каналов и шлюзов на Вышневолоцкой водной системе."},{id:"tver",name:"Тверь",lat:56.85,lon:35.9,elev:128,tier:2,dwell:6,platforms:3,region:"Тверская область",founded:1851,desc:"Областной центр на Волге. Большая станция с несколькими платформами."},{id:"klin",name:"Клин",lat:56.3333,lon:36.7,elev:158,tier:3,dwell:2,platforms:2,region:"Московская область",founded:1851,desc:"Город на пути к Москве, известный стекольным промыслом."},{id:"solnechnogorsk",name:"Солнечногорск",lat:56.1833,lon:36.9833,elev:186,tier:4,dwell:1,platforms:1,region:"Московская область",founded:1851,desc:"Подмосковная станция у Истринского водохранилища."},{id:"moscow",name:"Москва",lat:55.7761,lon:37.655,elev:152,tier:1,dwell:20,platforms:6,region:"Москва",founded:1851,desc:"Ленинградский вокзал — конечный пункт магистрали. Шесть платформ, крупнейший пассажирский узел."}],nr=Object.fromEntries(Ge.map(s=>[s.id,s])),fn=Object.fromEntries(Ge.map((s,t)=>[s.id,t])),ng=[{id:"kola",name:"Мост через Тулону",lat:68.905,lon:33.03,width:110,height:16,type:"truss"},{id:"niva",name:"Мост через Ниву",lat:67.3412,lon:32.4934,width:90,height:14,type:"beam"},{id:"kem",name:"Мост через Кемь",lat:64.955,lon:34.56,width:130,height:17,type:"truss"},{id:"vyg",name:"Мост через Выг",lat:64.44,lon:34.7,width:120,height:15,type:"truss"},{id:"svir",name:"Мост через Свирь",lat:60.735,lon:33.56,width:160,height:20,type:"truss"},{id:"volkhov_r",name:"Мост через Волхов",lat:59.901,lon:32.3222,width:150,height:18,type:"arch"},{id:"msta",name:"Мост через Мсту",lat:58.3323,lon:33.195,width:100,height:12,type:"beam"},{id:"tvertsa",name:"Мост через Тверцу",lat:56.87,lon:35.88,width:95,height:12,type:"beam"}],ig=[{name:"Мурманск",lat:68.955,lon:33.1,radius:1500,density:1,type:"city"},{name:"Кола",lat:68.88,lon:33.02,radius:900,density:.7,type:"town"},{name:"Оленегорск",lat:68.145,lon:33.29,radius:1e3,density:.8,type:"city"},{name:"Апатиты",lat:67.57,lon:33.4,radius:1100,density:.9,type:"city"},{name:"Кировск",lat:67.61,lon:33.67,radius:700,density:.6,type:"town"},{name:"Полярные Зори",lat:67.37,lon:32.5,radius:700,density:.6,type:"town"},{name:"Кандалакша",lat:67.15,lon:32.42,radius:1e3,density:.8,type:"city"},{name:"Лоухи",lat:66.07,lon:33.04,radius:600,density:.5,type:"town"},{name:"Кемь",lat:64.95,lon:34.58,radius:800,density:.6,type:"town"},{name:"Беломорск",lat:64.52,lon:34.77,radius:700,density:.6,type:"town"},{name:"Сегежа",lat:63.74,lon:34.32,radius:800,density:.6,type:"town"},{name:"Медвежьегорск",lat:62.92,lon:34.45,radius:600,density:.5,type:"town"},{name:"Петрозаводск",lat:61.78,lon:34.35,radius:1600,density:1,type:"city"},{name:"Лодейное Поле",lat:60.73,lon:33.55,radius:700,density:.5,type:"town"},{name:"Волхов",lat:59.92,lon:32.34,radius:800,density:.6,type:"town"},{name:"Чудово",lat:59.12,lon:31.67,radius:500,density:.4,type:"town"},{name:"Малая Вишера",lat:58.85,lon:32.22,radius:450,density:.4,type:"town"},{name:"Бологое",lat:57.88,lon:34.05,radius:700,density:.5,type:"town"},{name:"Тверь",lat:56.86,lon:35.9,radius:1300,density:.9,type:"city"},{name:"Клин",lat:56.33,lon:36.7,radius:600,density:.5,type:"town"},{name:"Москва",lat:55.79,lon:37.62,radius:2200,density:1,type:"city"}],sg=["murmansk","kandalaksha","petrozavodsk","volkhov","moscow"],xr={free:{name:"СВОБОДНАЯ ПОЕЗДКА",hint:"Свободное путешествие по всей магистрали без обязательств."},passenger:{name:"ПАССАЖИРСКИЕ ПЕРЕВОЗКИ",hint:"Ведите пассажирский поезд по расписанию, останавливайтесь у платформ."},freight:{name:"ГРУЗОВЫЕ ПЕРЕВОЗКИ",hint:"Доставьте грузовой состав на станцию назначения в срок."},suburban:{name:"ПРИГОРОДНОЕ ДВИЖЕНИЕ",hint:"ЭД9М: все остановки Мурманск — Кандалакша, короткие стоянки."},realistic:{name:"РЕАЛИСТИЧНЫЙ РЕЖИМ",hint:"Расписание, ограничения скорости, сигналы и строгая проверка."}},Dn={ep1m:{name:"ЭП1М",full:"ЭП1М-139",type:"passenger",power:4700,mass:1e5,length:18.6,maxSpeed:140,axles:6,desc:"Пассажирский электровоз постоянного тока",livery:"red"},vl80:{name:"ВЛ80",full:"ВЛ80С-2214",type:"freight",power:6520,mass:184e3,length:33,maxSpeed:110,axles:12,desc:"Двухсекционный грузовой электровоз",livery:"green"},es5k:{name:"2ЭС5К",full:"2ЭС5К-018",type:"freight",power:6560,mass:192e3,length:34,maxSpeed:120,axles:12,desc:"Современный грузовой электровоз «Ермак»",livery:"grey"},ed9m:{name:"ЭД9М",full:"ЭД9М-0031",type:"emu",power:4e3,mass:26e4,length:24.5,maxSpeed:120,axles:4,desc:"Пригородный электропоезд",livery:"emu"}},ds={rzd:{name:"РЖД",body:10134187,accent:14164783,stripe:14164783},red:{name:"Красная",body:11541026,accent:16777215,stripe:16777215},green:{name:"Зелёная",body:3107654,accent:14275256,stripe:14275256},grey:{name:"Серо-красная",body:7305088,accent:13116203,stripe:13116203},blue:{name:"Синяя",body:3100024,accent:14212579,stripe:14212579},emu:{name:"ЭД9М",body:9278620,accent:13116203,stripe:13116203}},rg={plackart:{name:"Плацкарт",mass:58e3,length:24.5,windows:9},coupe:{name:"Купе",mass:56e3,length:24.5,windows:9},sv:{name:"СВ",mass:6e4,length:24.5,windows:8},double:{name:"Двухэтажный",mass:64e3,length:26,windows:10},restaurant:{name:"Вагон-ресторан",mass:6e4,length:24.5,windows:7},baggage:{name:"Багажный",mass:54e3,length:24.5,windows:3},gondola:{name:"Полувагон",mass:44e3,length:13.9},tank:{name:"Цистерна",mass:4e4,length:12},platform:{name:"Платформа",mass:42e3,length:13.9},container:{name:"Контейнерный",mass:46e3,length:13.9},boxcar:{name:"Крытый вагон",mass:45e3,length:14.2},timber:{name:"Лес",mass:43e3,length:13.9}},Lt=(s,t,e)=>s<t?t:s>e?e:s,ee=(s,t,e)=>s+(t-s)*e,Nn=(s,t,e)=>{const n=Lt((e-s)/(t-s),0,1);return n*n*(3-2*n)},lc=(s,t)=>(s%t+t)%t;function kr(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function hi(s,t,e=0){let n=Math.imul(s|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1442695041);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function _o(s,t,e=0){const n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*(3-2*r),c=a*a*(3-2*a),l=hi(n,i,e),h=hi(n+1,i,e),u=hi(n,i+1,e),d=hi(n+1,i+1,e);return ee(ee(l,h,o),ee(u,d,o),c)}function li(s,t,e=4,n=0,i=2.03,r=.5){let a=.5,o=1,c=0,l=0;for(let h=0;h<e;h++)c+=a*_o(s*o,t*o,n+h*31),l+=a,a*=r,o*=i;return c/l}function ag(s,t=0){const e=Math.floor(s),n=s-e,i=n*n*(3-2*n);return ee(hi(e,0,t),hi(e+1,0,t),i)}function og(s,t=4,e=0){let n=.5,i=1,r=0,a=0;for(let o=0;o<t;o++)r+=n*ag(s*i,e+o*17),a+=n,n*=.5,i*=2.1;return r/a}function lg(s,t,e,n,i,r){const a=i*i,o=a*i,c=(l,h,u,d)=>.5*(2*h+(-l+u)*i+(2*l-5*h+4*u-d)*a+(-l+3*h-3*u+d)*o);return r.x=c(s.x,t.x,e.x,n.x),r.y=c(s.y,t.y,e.y,n.y),r.z=c(s.z,t.z,e.z,n.z),r}const cg=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"];function ss(s){const t=Math.floor(lc(s,24)),e=Math.floor((lc(s,24)-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function ci(s){const t=s/1e3;return t<10?t.toFixed(1):Math.round(t).toLocaleString("ru-RU").replace(/,/g," ")}function rs(s){const t=Math.abs(s)/1e3;return t<1?`${Math.round(Math.abs(s))} м`:`${t.toFixed(t<10?1:0)} км`}const Th=62.6,hg=34.4,ug=110574,dg=111320*Math.cos(Th*Math.PI/180);function as(s,t){return{x:(t-hg)*dg,z:-(s-Th)*ug}}class fg{constructor(t=20240607){this.seed=t,this.rnd=kr(t),this._buildControlPoints(),this._sample(),this._buildSpatialIndex(),this._placeObjects(),this._tmp={x:0,y:0,z:0,tx:0,ty:0,tz:0,s:0}}_buildControlPoints(){const t=[],e=[],n=this.rnd,i=(r,a,o,c=-1)=>{const l=as(r,a),h={x:l.x,y:o,z:l.z,station:c};return t.push(h),c>=0&&(e[c]=t.length-1),h};for(let r=0;r<Ge.length;r++){const a=Ge[r];r===0&&i(a.lat,a.lon,a.elev,r);const o=Ge[r+1];if(!o)continue;const c=as(a.lat,a.lon),l=as(o.lat,o.lon),h=l.x-c.x,u=l.z-c.z,d=Math.hypot(h,u),p=-u/d,g=h/d,x=Math.max(1,Math.round(d/1100)),m=Math.min(1,d/15e3),f=(220+n()*420)*m,v=(70+n()*170)*m,T=1+Math.floor(n()*2),M=2+Math.floor(n()*3),w=n()*Math.PI*2,E=n()*Math.PI*2,_=Math.floor(n()*9999);for(let y=1;y<x;y++){const R=y/x,P=Math.pow(Math.sin(Math.PI*R),2),C=P*(f*Math.sin(R*Math.PI*T+w)+v*Math.sin(R*Math.PI*M+E)),D=ee(c.x,l.x,R)+p*C,z=ee(c.z,l.z,R)+g*C,L=ee(a.elev,o.elev,R)+(og(R*6+_*.01,3,_)-.5)*34*P;t.push({x:D,y:L,z,station:-1})}i(o.lat,o.lon,o.elev,r+1)}for(let r=0;r<2;r++)for(let a=1;a<t.length-1;a++)t[a].station>=0||(t[a].y=(t[a-1].y+t[a].y*2+t[a+1].y)/4);for(let r=1;r<t.length;r++){const o=(Math.hypot(t[r].x-t[r-1].x,t[r].z-t[r-1].z)||1)*.014,c=t[r].y-t[r-1].y;Math.abs(c)>o&&(t[r].station<0?t[r].y=t[r-1].y+Math.sign(c)*o:t[r-1].y=t[r].y-Math.sign(c)*o)}for(const r of t)r.y=Math.max(r.y,12);this.controlPoints=t,this.stationControl=e}_sample(){const t=this.controlPoints,e=10,n=[],i=[],r=[],a=[],o=[],c=new U;let l=0,h=0,u=0,d=0;for(let g=0;g<t.length-1;g++){const x=t[g-1]||t[g],m=t[g],f=t[g+1],v=t[g+2]||t[g+1],T=Math.hypot(f.x-m.x,f.z-m.z),M=Math.max(2,Math.ceil(T/e));for(let w=0;w<M;w++){const E=w/M;lg(x,m,f,v,E,c),n.length>0&&(l+=Math.hypot(c.x-h,c.y-u,c.z-d)),w===0&&m.station>=0&&(o[m.station]=n.length),n.push(c.x),i.push(c.y),r.push(c.z),a.push(l),h=c.x,u=c.y,d=c.z}}const p=t[t.length-1];l+=Math.hypot(p.x-h,p.y-u,p.z-d),n.push(p.x),i.push(p.y),r.push(p.z),a.push(l),p.station>=0&&(o[p.station]=n.length-1),this.n=n.length,this.px=new Float32Array(n),this.py=new Float32Array(i),this.pz=new Float32Array(r),this.ps=new Float32Array(a),this.stationSample=o,this.totalLength=l,this.tx=new Float32Array(this.n),this.ty=new Float32Array(this.n),this.tz=new Float32Array(this.n),this.curv=new Float32Array(this.n);for(let g=0;g<this.n;g++){const x=Math.max(0,g-2),m=Math.min(this.n-1,g+2);let f=this.px[m]-this.px[x],v=this.py[m]-this.py[x],T=this.pz[m]-this.pz[x];const M=Math.hypot(f,v,T)||1;this.tx[g]=f/M,this.ty[g]=v/M,this.tz[g]=T/M}for(let g=1;g<this.n-1;g++){const x=this.tx[g-1]*this.tx[g+1]+this.tz[g-1]*this.tz[g+1],m=Math.acos(Lt(x,-1,1)),f=this.ps[g+1]-this.ps[g-1]||1;this.curv[g]=m/f}this.curv[0]=this.curv[1]||0,this.curv[this.n-1]=this.curv[this.n-2]||0}_buildSpatialIndex(){this.cellSize=500,this.hash=new Map;const t=5;for(let e=0;e<this.n;e+=t){const n=Math.floor(this.px[e]/this.cellSize),i=Math.floor(this.pz[e]/this.cellSize),r=n+","+i;let a=this.hash.get(r);a||this.hash.set(r,a=[]),a.push(e)}}_placeObjects(){this.stations=Ge.map((t,e)=>{const n=this.stationSample[e],i=this.ps[n];return{def:t,index:e,s:i,sampleIndex:n,km:i/1e3,x:this.px[n],z:this.pz[n],y:this.py[n]}}),this.bridges=ng.map(t=>{const e=as(t.lat,t.lon),n=this.nearest(e.x,e.z,10);return{...t,s:n.s,x:this.px[n.index],z:this.pz[n.index],y:this.py[n.index],tx:this.tx[n.index],tz:this.tz[n.index]}}).sort((t,e)=>t.s-e.s),this.settlements=ig.map(t=>{const e=as(t.lat,t.lon),n=this.nearest(e.x,e.z,10);return{...t,s:n.s,wx:e.x,wz:e.z}}),this.depots=sg.map(t=>this.stations.find(e=>e.def.id===t)).filter(Boolean)}nearest(t,e,n=3){const i=this.cellSize,r=Math.floor(t/i),a=Math.floor(e/i);let o=1/0,c=0;for(let u=0;u<=n;u++){for(let d=-u;d<=u;d++)for(let p=-u;p<=u;p++){if(u>0&&Math.abs(d)!==u&&Math.abs(p)!==u)continue;const g=this.hash.get(r+d+","+(a+p));if(g)for(const x of g){const m=(this.px[x]-t)**2+(this.pz[x]-e)**2;m<o&&(o=m,c=x)}}if(o<(u*i)**2)break}const l=Math.max(0,c-8),h=Math.min(this.n-1,c+8);for(let u=l;u<=h;u++){const d=(this.px[u]-t)**2+(this.pz[u]-e)**2;d<o&&(o=d,c=u)}return{s:this.ps[c],index:c,dist:Math.sqrt(o)}}indexAtS(t){t=Lt(t,0,this.totalLength);let e=0,n=this.n-1;for(;e<n-1;){const i=e+n>>1;this.ps[i]<=t?e=i:n=i}return e}sample(t,e={}){t=Lt(t,0,this.totalLength);const n=this.indexAtS(t),i=Math.min(this.n-1,n+1),r=this.ps[n],a=this.ps[i],o=a>r?(t-r)/(a-r):0;e.x=ee(this.px[n],this.px[i],o),e.y=ee(this.py[n],this.py[i],o),e.z=ee(this.pz[n],this.pz[i],o);let c=ee(this.tx[n],this.tx[i],o),l=ee(this.ty[n],this.ty[i],o),h=ee(this.tz[n],this.tz[i],o);const u=Math.hypot(c,l,h)||1;return e.tx=c/u,e.ty=l/u,e.tz=h/u,e.s=t,e.curv=ee(this.curv[n],this.curv[i],o),e.index=n,e}heightAt(t){return this.sample(t,this._tmp).y}gradeAt(t){const e=this.sample(t-15,{});return(this.sample(t+15,{}).y-e.y)/30}stationAtS(t,e=500){let n=null,i=e;for(const r of this.stations){const a=Math.abs(r.s-t);a<i&&(i=a,n=r)}return n}stationIndexAhead(t,e=1){let n=null;for(const i of this.stations)e>0&&i.s>t+1&&(!n||i.s<n.s)&&(n=i),e<0&&i.s<t-1&&(!n||i.s>n.s)&&(n=i);return n}stationIndexBehind(t,e=1){let n=null;for(const i of this.stations)e>0&&i.s<t-1&&(!n||i.s>n.s)&&(n=i),e<0&&i.s>t+1&&(!n||i.s<n.s)&&(n=i);return n}getPosition(t,e=0,n=new U){const i=this.sample(t,this._tmp),r=-i.tz,a=i.tx;return n.set(i.x+r*e,i.y,i.z+a*e),n}getHeading(t){const e=this.sample(t,this._tmp);return Math.atan2(e.tx,e.tz)}speedLimitAt(t){const e=this.sample(t,this._tmp);let n=120;const i=e.curv>1e-6?1/e.curv:1e6;i<2e3&&(n=Math.min(n,Math.max(45,Math.sqrt(i*.55)*3.6*.55)));for(const r of this.stations){const a=Math.abs(r.s-t);a<900?n=Math.min(n,40+a/900*60):a<2e3&&(n=Math.min(n,100))}for(const r of this.bridges){const a=Math.abs(r.s-t);a<400&&(n=Math.min(n,60+a/400*40))}return Math.round(n/5)*5}regionAt(t){const e=this.stationAtS(t,1e9);return e?e.def.region:"Республика Карелия"}}function Bo(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new ve;c.morphTargetsRelative=o;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in u.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const p=s[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=cc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][d]);const g=cc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function cc(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Qe(a,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const Ve=1e3,Sa=s=>s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4),hc=24;function pg(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createImageData(128,128);for(let i=0;i<16384;i++){const r=200+Math.random()*55;e.data[i*4]=r,e.data[i*4+1]=r,e.data[i*4+2]=r,e.data[i*4+3]=255}t.putImageData(e,0,0);const n=new Vi(s);return n.wrapS=n.wrapT=ms,n.repeat.set(90,90),n}function mg(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d");t.fillStyle="#16323f",t.fillRect(0,0,256,256);for(let n=0;n<900;n++){const i=Math.random()*256,r=Math.random()*256,a=.02+Math.random()*.08;t.strokeStyle=`rgba(150,200,220,${a})`,t.lineWidth=1,t.beginPath(),t.arc(i,r,4+Math.random()*22,.2,1.4),t.stroke()}const e=new Vi(s);return e.wrapS=e.wrapT=ms,e.repeat.set(30,30),e}function ya(s){const t=[];if(s==="spruce"){const n=new Ke(.22,.34,4,6);n.translate(0,2,0),t.push(n);for(let i=0;i<3;i++){const r=2.6-i*.6,a=new Cr(r,5.2-i*.7,7);a.translate(0,4.2+i*2.6,0),t.push(a)}}else if(s==="pine"){const n=new Ke(.18,.3,6,5);n.translate(0,3,0),t.push(n);for(let i=0;i<2;i++){const r=new Cr(2.2-i*.5,3.2,6);r.translate(0,7+i*2.2,0),t.push(r)}}else{const n=new Ke(.16,.28,5,5);n.translate(0,2.5,0),t.push(n);for(let i=0;i<3;i++){const r=new Uo(2.1-i*.25,0);r.scale(1,.8,1),r.translate((i-1)*.9,5.4+i*.8,i%2*.7),t.push(r)}}const e=Bo(t.map(n=>n.toNonIndexed()),!1);for(const n of t)n.dispose();return e}class gg{constructor(t,e,n="medium",i="summer"){this.scene=t,this.line=e,this.season=i,this.tiles=new Map,this.quality=n,this.viewDist={low:1900,medium:2700,high:3400,ultra:4200}[n]||2700,this.maxBuilds={low:1,medium:2,high:2,ultra:3}[n]||2,this.noiseTex=pg(),this.waterTex=mg(),this.tileGroup=new jt,this.scene.add(this.tileGroup);const r=4;this.routeSamples=[];for(let l=0;l<e.n;l+=r)this.routeSamples.push({x:e.px[l],z:e.pz[l],y:e.py[l],tx:e.tx[l],tz:e.tz[l],s:e.ps[l]});this.sampleGrid=new Map,this.gridCell=250,this.routeSamples.forEach((l,h)=>{const u=Math.floor(l.x/this.gridCell)+","+Math.floor(l.z/this.gridCell);let d=this.sampleGrid.get(u);d||this.sampleGrid.set(u,d=[]),d.push(h)}),this.water=new It(new Ye(16e3,16e3,1,1),new Bt({color:1519933,roughness:.08,metalness:.55,transparent:!0,opacity:.94,map:this.waterTex})),this.water.rotation.x=-Math.PI/2,this.water.position.y=0,this.water.receiveShadow=!1,this.scene.add(this.water),this.riverGroup=new jt,this.scene.add(this.riverGroup);for(const l of e.bridges){const h=l.y-11.5,u=new Ye(l.width+140,1100),d=new It(u,new Bt({color:1784647,roughness:.1,metalness:.5,transparent:!0,opacity:.95,map:this.waterTex}));d.rotation.x=-Math.PI/2,d.rotation.z=Math.atan2(-e.sample(l.s,{}).tx,e.sample(l.s,{}).tz)+Math.PI/2,d.position.set(l.x,h,l.z),this.riverGroup.add(d)}this.forestGroup=new jt,this.scene.add(this.forestGroup);const a=new Bt({color:3099187,roughness:.92,metalness:0}),o=new Bt({color:5073726,roughness:.9,metalness:0}),c=new Bt({color:3626042,roughness:.92});this.spruceGeo=ya("spruce"),this.birchGeo=ya("birch"),this.pineGeo=ya("pine"),this.treeMeshes={spruce:new Bn(this.spruceGeo,a,3400),birch:new Bn(this.birchGeo,o,2200),pine:new Bn(this.pineGeo,c,2200)};for(const l of Object.values(this.treeMeshes))l.instanceMatrix.setUsage(zi),l.count=0,l.frustumCulled=!1,l.castShadow=!1,this.forestGroup.add(l);this.lastForestX=1e9,this.lastForestZ=1e9,i==="winter"&&(a.color.setHex(14674152),o.color.setHex(14279394),c.color.setHex(14082788))}regionAt(t,e){const i=this.line.nearest(t,e,14).s;return i<25e4?"kola":i<9e5?"karelia":i<14e5?"northwest":"central"}baseHeight(t,e,n="karelia"){const i=n==="kola"?1.3:n==="karelia"?.9:n==="northwest"?.5:.72,r=li(t*33e-5,e*33e-5,4,11),a=li(t*.0013,e*.0013,3,23),o=li(t*7e-4+40,e*7e-4,3,37),c=1-Math.abs(o*2-1);let l=10+r*78*i+a*15*i+c*26*i;n==="kola"&&(l+=Math.max(0,li(t*5e-4,e*5e-4,3,91)-.52)*210);const h=li(t*75e-5+120,e*75e-5-60,4,51),u=Nn(.58,.7,h);l=ee(l,-4.5,u*.98);const d=Math.abs(li(t*.0011+50,e*.0011,3,71)-.5),p=1-Nn(.004,.02,d);return l=ee(l,-3,p*.85),n==="central"&&(l=ee(l,120+r*40,.18)),l}samplesNear(t,e,n){const i=this.gridCell,r=Math.ceil(n/i),a=Math.floor(t/i),o=Math.floor(e/i),c=[];for(let l=-r;l<=r;l++)for(let h=-r;h<=r;h++){const u=this.sampleGrid.get(a+l+","+(o+h));if(u)for(const d of u)c.push(this.routeSamples[d])}return c}heightAt(t,e,n=null){const i=this.regionAt(t,e);let r=this.baseHeight(t,e,i);const a=n||this.samplesNear(t,e,420);let o=1/0,c=0,l=0;for(const d of a){const p=(d.x-t)**2+(d.z-e)**2;p<o&&(o=p,c=d.y,l=d.s)}let h=30,u=330;if(l&&this.line.stationAtS(l,900)&&(h=95,u=420),o<u*u){const d=Math.sqrt(o),p=1-Nn(h,u,d);r=ee(r,c-.95,p*.99)}for(const d of this.line.bridges){const p=t-d.x,g=e-d.z,x=p*(d.tx||0)+g*(d.tz||1),m=p*-(d.tz||1)+g*(d.tx||0),f=(1-Nn(d.width*.42,d.width*.72,Math.abs(x)))*(1-Nn(160,520,Math.abs(m)));f>.001&&(r=ee(r,Math.min(r,d.y-16),f))}return r}isWater(t,e){return this.heightAt(t,e)<1.2}colorAt(t,e,n,i){const r=_o(t*.004,e*.004,3),a=_o(t*.02,e*.02,5);let o,c,l;if(this.season==="winter"){const h=Nn(.35,.7,r)*.85+.15;o=ee(.32,.92,h),c=ee(.34,.95,h),l=ee(.34,.98,h),a>.72&&(o*=.78,c*=.8,l*=.82)}else if(this.season==="autumn"){const h=[[.33,.34,.19],[.42,.32,.16],[.38,.36,.2],[.3,.3,.18]][Math.floor(r*4)%4];o=h[0],c=h[1],l=h[2],a>.7&&(o*=.82,c*=.85,l*=.9)}else{const h=i==="kola"?.32:.29;o=.17+r*.1,c=h+r*.11,l=.13+r*.07,a>.68&&(o*=.72,c*=.78,l*=.72),i==="kola"&&a<.28&&(o=.38,c=.37,l=.34),n<2.2&&(o=.24,c=.26,l=.18)}return n<1&&(o=.15,c=.2,l=.17),[o,c,l]}buildTile(t,e){const n=t*Ve+Ve/2,i=e*Ve+Ve/2,r=this.regionAt(n,i),a=this.samplesNear(n,i,1e3),o=new Ye(Ve,Ve,hc,hc);o.rotateX(-Math.PI/2);const c=o.attributes.position,l=new Float32Array(c.count*3);for(let d=0;d<c.count;d++){const p=c.getX(d)+n,g=c.getZ(d)+i,x=this.heightAt(p,g,a);c.setY(d,x);const m=this.colorAt(p,g,x,r);l[d*3]=Sa(m[0]),l[d*3+1]=Sa(m[1]),l[d*3+2]=Sa(m[2])}o.setAttribute("color",new Qe(l,3)),o.computeVertexNormals();const h=new Bt({vertexColors:!0,roughness:.97,metalness:0,map:this.noiseTex}),u=new It(o,h);return u.position.set(n,0,i),u.receiveShadow=!0,u.matrixAutoUpdate=!1,u.updateMatrix(),this.tileGroup.add(u),u}update(t,e,n=!1){const i=this.viewDist,r=Math.ceil(i/Ve)+1,a=Math.floor(t/Ve),o=Math.floor(e/Ve);let c=0;for(const[h,u]of this.tiles){const[d,p]=h.split(",").map(Number);Math.hypot((d-a)*Ve,(p-o)*Ve)>i+Ve*2.2&&(this.tileGroup.remove(u),u.geometry.dispose(),u.material.dispose(),this.tiles.delete(h))}const l=[];for(let h=-r;h<=r;h++)for(let u=-r;u<=r;u++){const d=a+h,p=o+u,g=Math.hypot(h*Ve,u*Ve);if(g>i)continue;const x=d+","+p;this.tiles.has(x)||l.push({tx:d,tz:p,d:g})}l.sort((h,u)=>h.d-u.d);for(const h of l){if(c>=(n?6:this.maxBuilds))break;const u=h.tx+","+h.tz;this.tiles.set(u,this.buildTile(h.tx,h.tz)),c++}return this.water.position.x=Math.round(t/500)*500,this.water.position.z=Math.round(e/500)*500,this.waterTex.offset.x+=12e-5,this.waterTex.offset.y+=7e-5,(n||Math.hypot(t-this.lastForestX,e-this.lastForestZ)>170)&&(this.rebuildForest(t,e),this.lastForestX=t,this.lastForestZ=e),c}rebuildForest(t,e){const n={spruce:0,birch:0,pine:0},i={spruce:3400,birch:2200,pine:2200},r=1450,a=26,o=this.regionAt(t,e),c=this.season==="winter",l=new ue,h=(x,m,f)=>hi(x,m,f),u=Math.floor((t-r)/a),d=Math.ceil((t+r)/a),p=Math.floor((e-r)/a),g=Math.ceil((e+r)/a);for(let x=u;x<=d;x++)for(let m=p;m<=g;m++){const f=x*a+h(x,m,1)*a,v=m*a+h(x,m,2)*a,T=f-t,M=v-e;if(T*T+M*M>r*r)continue;const E=li(f*.0016,v*.0016,3,401)*(o==="kola"?.7:.95);if(h(x,m,3)>E*.85)continue;const _=this.line.nearest(f,v,2);if(_.dist<24)continue;const y=this.heightAt(f,v);if(y<1.6||this.line.stationAtS(_.s,300)&&_.dist<120)continue;const P=h(x,m,4),C=P<.5?"spruce":P<.78?"pine":"birch";if(n[C]>=i[C])continue;const D=.65+h(x,m,5)*.9;l.position.set(f,y-.15,v),l.rotation.set(0,h(x,m,6)*Math.PI*2,0),l.scale.set(D*(c?.9:1),D,D*(c?.9:1)),l.updateMatrix(),this.treeMeshes[C].setMatrixAt(n[C]++,l.matrix)}for(const[x,m]of Object.entries(this.treeMeshes))m.count=n[x],m.instanceMatrix.needsUpdate=!0,m.computeBoundingSphere()}setSeason(t){this.season=t;for(const[n,i]of this.tiles)this.tileGroup.remove(i),i.geometry.dispose(),i.material.dispose(),this.tiles.delete(n);const e=t==="winter";this.treeMeshes.spruce.material.color.setHex(e?14674152:3099187),this.treeMeshes.pine.material.color.setHex(e?14082788:3626042),this.treeMeshes.birch.material.color.setHex(e?14279394:5073726),this.lastForestX=1e9}}const xg=new te,uc=new jn,dc=new Tn,fc=new U,_g=new U(1,1,1),ir=new At,ae={body:new Bt({vertexColors:!0,roughness:.46,metalness:.32}),matte:new Bt({vertexColors:!0,roughness:.86,metalness:.06}),glass:new Bt({color:793126,roughness:.06,metalness:.85,transparent:!0,opacity:.86}),darkGlass:new Bt({color:396564,roughness:.12,metalness:.7}),steel:new Bt({color:3817285,roughness:.5,metalness:.8}),wheel:new Bt({color:2369580,roughness:.62,metalness:.55}),rail:new Bt({color:10134445,roughness:.28,metalness:.92}),lamp:new Bt({color:16774872,emissive:16773824,emissiveIntensity:3}),redLamp:new Bt({color:3802887,emissive:16718362,emissiveIntensity:.4}),concrete:new Bt({color:10197910,roughness:.95,metalness:0}),wood:new Bt({color:5916210,roughness:.9})};class pe{constructor(){this.geos=[]}add(t,e,n){let i=t.index?t.toNonIndexed():t;n&&i.applyMatrix4(n);const r=i.attributes.position.count,a=new Float32Array(r*3);ir.set(e);for(let o=0;o<r;o++)a[o*3]=ir.r,a[o*3+1]=ir.g,a[o*3+2]=ir.b;return i.setAttribute("color",new Qe(a,3)),i.deleteAttribute("uv"),i.deleteAttribute("uv1"),i.deleteAttribute("tangent"),this.geos.push(i),this}_mat(t=0,e=0,n=0,i=0,r=0,a=0){return dc.set(i,r,a),uc.setFromEuler(dc),fc.set(t,e,n),xg.compose(fc,uc,_g)}box(t,e,n,i,r,a,o,c=0,l=0,h=0){const u=new le(t,e,n);return this.add(u,o,this._mat(i,r,a,c,l,h))}cyl(t,e,n,i,r,a,o,c,l=0,h=0,u=0,d=!1){const p=new Ke(t,e,n,i,1,d);return this.add(p,c,this._mat(r,a,o,l,h,u))}sphere(t,e,n,i,r,a=1,o=1,c=1,l=10){const h=new ys(t,l,Math.max(6,l-2));return h.scale(a,o,c),this.add(h,r,this._mat(e,n,i))}profile(t,e,n,i=0,r=0,a=0,o=0){const c=t.length,l=[],h=e/2,u=(p,g,x,m,f,v,T,M,w)=>{l.push(p,g,x,m,f,v,T,M,w)};for(let p=0;p<c;p++){const g=(p+1)%c,x=t[p][0],m=t[p][1],f=t[g][0],v=t[g][1];u(-h,m,x,h,v,f,h,m,x),u(-h,m,x,-h,v,f,h,v,f)}for(let p=1;p<c-1;p++){const g=t[p][0],x=t[p][1],m=t[p+1][0],f=t[p+1][1];u(-h,t[0][1],t[0][0],-h,f,m,-h,x,g),u(h,t[0][1],t[0][0],h,x,g,h,f,m)}const d=new ve;return d.setAttribute("position",new ie(l,3)),d.computeVertexNormals(),this.add(d,n,this._mat(i,r,a,0,o,0))}static roofProfile(t,e,n,i,r=1.5){const a=[];a.push([t,n]);for(let c=0;c<=7;c++)a.push([t+(e-t)*0,n]);return a.length=0,a.push([t,n]),a.push([t,i-r*.3]),a.push([t+r*.5,i]),a.push([e-r*.5,i]),a.push([e,i-r*.3]),a.push([e,n]),a}build(t=ae.body,e=!1){if(!this.geos.length)return null;const n=Bo(this.geos,!1);for(const r of this.geos)r.dispose();this.geos=[],n.computeBoundingSphere();const i=new It(n,t);return i.castShadow=e,i.receiveShadow=e,i}}function vg(s=.46,t=.14){const e=[],n=new Ke(s,s,t,18,1);n.rotateZ(Math.PI/2),e.push(n);const i=new Ke(s+.045,s+.045,.035,18,1);i.rotateZ(Math.PI/2),i.translate(t/2,0,0),e.push(i);const r=new Ke(s*.36,s*.36,t+.03,10,1);r.rotateZ(Math.PI/2),e.push(r);const a=Bo(e.map(o=>o.toNonIndexed()),!1);for(const o of e)o.dispose();return a}const Mg=vg(.46,.13);function Gr(s=2830390,t=1){const e=new jt,n=new Bt({color:s,roughness:.55,metalness:.6}),i=new Bt({color:7035723,roughness:.8});for(const h of[-.62,.62])for(const u of[-.55,.55]){const d=new It(new Ke(.07,.09,.3,8),i);d.position.set(h,.15,u),e.add(d)}const r=new It(new le(1.5,.08,1.3),n);r.position.y=.32,e.add(r);const a=new jt;a.position.y=.34,e.add(a);for(const h of[-.55,.55]){const u=new It(new le(.07,1.55*t,.07),n);u.position.set(h,.75*t,.18),u.rotation.x=-.32,a.add(u)}const o=new jt;o.position.set(0,1.42*t,-.36),a.add(o);for(const h of[-.55,.55]){const u=new It(new le(.055,1.3*t,.055),n);u.position.set(h,.62*t,-.12),u.rotation.x=.42,o.add(u)}const c=new It(new le(1.7,.05,.16),new Bt({color:9080724,metalness:.9,roughness:.3}));c.position.set(0,1.25*t,-.55),o.add(c);const l=new It(new le(1.7,.03,.06),n);return l.position.set(0,1.32*t,-.55),o.add(l),e.userData.setRaise=h=>{const u=.04+h*.96;a.rotation.x=-.32+u*.42,a.scale.y=.35+u*.65,o.rotation.x=.42-u*.36,o.scale.y=.35+u*.65},e.userData.setRaise(0),e}function on(s,t,e=.46,n=[-1.9,0,1.9],i=2303787){s.box(2.3,.42,3.1,0,.78,t,i),s.box(2.5,.2,.6,0,.95,t-.9,1777443),s.box(2.5,.2,.6,0,.95,t+.9,1777443);for(const r of n)s.cyl(.09,.09,1.9,6,0,e,t+r,3159612,0,0,Math.PI/2),s.box(.28,.42,.5,-.98,e+.22,t+r,i),s.box(.28,.42,.5,.98,e+.22,t+r,i)}const vn=500;function sr(s,t,e,n,i){s.push(t.x,t.y,t.z,e.x,e.y,e.z,n.x,n.y,n.z),s.push(t.x,t.y,t.z,n.x,n.y,n.z,i.x,i.y,i.z)}function Sg(s,t,e,n=10){const i=[];for(let r=t;r<=e+.01;r+=n){const a=s.sample(Math.min(r,s.totalLength),{});i.push({x:a.x,y:a.y,z:a.z,rx:-a.tz,rz:a.tx,tx:a.tx,tz:a.tz,s:Math.min(r,s.totalLength)})}return i}function pc(s,t,e,n){const i=Sg(s,t,e,8),r=[],a=[],o=[-5.4,-4.4,-2.45,2.45,4.4,5.4],c=[-.95,-.42,-.22,-.22,-.42,-.95],l=M=>n.some(w=>Math.abs(M-w.s)<w.width*.5+2);for(let M=0;M<i.length-1;M++){const w=i[M],E=i[M+1];for(let _=0;_<o.length-1;_++){const y=o[_],R=o[_+1],P=c[_],C=c[_+1],D={x:w.x+w.rx*y,y:w.y+P,z:w.z+w.rz*y},z={x:w.x+w.rx*R,y:w.y+C,z:w.z+w.rz*R},L={x:E.x+E.rx*R,y:E.y+C,z:E.z+E.rz*R},B={x:E.x+E.rx*y,y:E.y+P,z:E.z+E.rz*y};sr(r,D,z,L,B)}}const h=[-2.05-.76,-2.05+.76,2.05-.76,2.05+.76],u=.045,d=.16;for(let M=0;M<i.length-1;M++){const w=i[M],E=i[M+1];if(!l((w.s+E.s)/2))for(const _ of h){const y=C=>[{x:C.x+C.rx*(_-u),y:C.y,z:C.z+C.rz*(_-u)},{x:C.x+C.rx*(_+u),y:C.y,z:C.z+C.rz*(_+u)},{x:C.x+C.rx*(_+u),y:C.y-d,z:C.z+C.rz*(_+u)},{x:C.x+C.rx*(_-u),y:C.y-d,z:C.z+C.rz*(_-u)}],R=y(w),P=y(E);sr(a,R[0],R[1],P[1],P[0]),sr(a,R[0],P[0],P[3],R[3]),sr(a,R[1],R[2],P[2],P[1])}}const p=new jt;if(r.length){const M=new ve;M.setAttribute("position",new ie(r,3)),M.computeVertexNormals();const w=new It(M,ae.matte.clone());w.material.color.setHex(12103842),w.material.vertexColors=!1,w.receiveShadow=!0,p.add(w)}if(a.length){const M=new ve;M.setAttribute("position",new ie(a,3)),M.computeVertexNormals();const w=new It(M,new Bt({color:11187133,roughness:.25,metalness:.95}));p.add(w)}const g=[],x=6,m=7.15,f=[-2.05,2.05];for(let M=0;M<i.length-1;M++){const w=i[M],E=i[M+1];for(const _ of f){const y=w.x+w.rx*_,R=w.z+w.rz*_,P=E.x+E.rx*_,C=E.z+E.rz*_;g.push(y,w.y+x,R,P,E.y+x,C),g.push(y,w.y+m,R,P,E.y+m,C),M%2===0&&g.push(y,w.y+x,R,y,w.y+m,R)}}const v=new ve;v.setAttribute("position",new ie(g,3));const T=new qu(v,new ah({color:2830906,transparent:!0,opacity:.85}));return p.add(T),p}function yg(s,t){const e=new jt,n=new pe,i=s.width/2,r=s.type||"truss",a=r==="truss"?5530475:r==="arch"?6976636:9409688,o=11.2;n.box(o,.55,s.width+6,0,-.42,0,4869973),n.box(o-.6,.18,s.width+4,0,-.08,0,6120555);for(const l of[-i,0,i])n.box(o-1.6,26,2.4,0,-13.5,l,8092792),n.box(o-.4,.8,3.2,0,.2,l,7040104);if(r==="beam"){n.box(o+.2,1.1,s.width+4,0,.2,0,9080724);for(const l of[-1,1]){n.box(.16,1,s.width+4,l*(o/2),1.2,0,6975607);for(let h=0;h<8;h++)n.box(.12,.9,.12,l*(o/2),.75,-s.width/2+h*(s.width/7),6975607)}}else if(r==="arch"){for(const l of[-1,1]){const h=new Ur(s.width*.52,.34,6,22,Math.PI),u=new It(h,new Bt({color:a,roughness:.55,metalness:.55}));u.position.set(l*(o/2-.2),.4,0),u.rotation.y=Math.PI/2,e.add(u);for(let d=0;d<=6;d++){const p=-s.width*.42+d*(s.width*.14),g=Math.abs(p)/(s.width*.52),x=Math.sqrt(Math.max(0,1-g*g))*s.width*.52;n.box(.14,x+.3,.14,l*(o/2-.2),.4+x/2,p,a)}n.box(.2,.95,s.width+4,l*(o/2),1.15,0,6975607)}for(let l=0;l<7;l++){const h=-s.width*.42+l*(s.width*.14),u=Math.abs(h)/(s.width*.52),d=Math.sqrt(Math.max(0,1-u*u))*s.width*.52+.7;n.box(o-.4,.18,.22,0,d,h,a)}}else{for(const u of[-1,1]){const d=u*(o/2+.1);n.box(.35,.4,s.width+4,d,.35,0,a),n.box(.35,.4,s.width+4,d,8.6,0,a);const p=Math.max(6,Math.round(s.width/8));for(let g=0;g<=p;g++){const x=-s.width/2+g*(s.width/p);if(n.box(.22,8.6,.22,d,8.6/2+.3,x,a),g<p){const m=-s.width/2+(g+1)*(s.width/p),f=Math.hypot(8.6,m-x),v=Math.atan2(8.6,m-x)*(g%2===0?1:-1);n.box(.16,.16,f,d,8.6/2+.3,(x+m)/2,a,v,0,0)}}n.box(.08,.08,s.width+4,u*(o/2-.25),1.3,0,9081497)}const h=Math.max(6,Math.round(s.width/8));for(let u=0;u<=h;u+=2){const d=-s.width/2+u*(s.width/h);if(n.box(o+.6,.22,.22,0,8.6+.2,d,a),u+2<=h){const p=-s.width/2+Math.min(h,u+2)*(s.width/h),g=Math.hypot(o,p-d);n.box(g,.14,.14,0,8.6+.2,(d+p)/2,a,0,Math.atan2(o,p-d),0),n.box(g,.14,.14,0,8.6+.2,(d+p)/2,a,0,-Math.atan2(o,p-d),0)}}}const c=n.build(ae.matte.clone());return c.material.vertexColors=!0,c.material.color.setHex(16777215),c.material.metalness=.35,c.material.roughness=.6,e.add(c),e}class bg{constructor(t,e,n,i="medium"){this.scene=t,this.line=e,this.terrain=n,this.quality=i,this.chunks=new Map,this.group=new jt,this.scene.add(this.group),this.chunkBack=1300,this.chunkAhead=2600,this.maxChunkBuilds=i==="low"?1:2,this.sleeperGeo=new le(2.65,.16,.26),this.sleeperMat=new Bt({color:9144703,roughness:.95}),this.sleepers=new Bn(this.sleeperGeo,this.sleeperMat,3600),this.sleepers.instanceMatrix.setUsage(zi),this.sleepers.count=0,this.sleepers.frustumCulled=!1,this.scene.add(this.sleepers);const r=new pe;r.cyl(.12,.19,8.2,7,5.8,4.1,0,7041400),r.box(.16,.16,4.2,3.75,6.7,0,7041400),r.box(.1,.1,3.2,4.7,6,0,7041400,0,0,.55),r.box(.3,.5,.3,5.8,.25,0,8291208),r.box(.09,.09,1.6,4.9,6.7,0,8291208),this.poleGeo=r.build(ae.matte).geometry,this.poles=new Bn(this.poleGeo,new Bt({vertexColors:!0,roughness:.7,metalness:.4}),120),this.poles.instanceMatrix.setUsage(zi),this.poles.count=0,this.poles.frustumCulled=!1,this.scene.add(this.poles),this.bridgeGroup=new jt,this.scene.add(this.bridgeGroup);for(const a of e.bridges){const o=yg(a),c=e.sample(a.s,{});o.position.set(c.x,c.y,c.z),o.rotation.y=Math.atan2(c.tx,c.tz),this.bridgeGroup.add(o)}this.signalSpacing=2e3,this.signalList=[];for(let a=600;a<e.totalLength-300;a+=this.signalSpacing)this.signalList.push(a);for(const a of e.stations)if(a.def.tier<=3){const o=a.s-550;o>300&&this.signalList.push(o),a.index<e.stations.length-1&&this.signalList.push(a.s+350)}this.signalList=[...new Set(this.signalList.map(a=>Math.round(a/50)*50))].sort((a,o)=>a-o),this.signalPool=[],this.signalActive=new Map,this.signalGroup=new jt,this.scene.add(this.signalGroup);for(let a=0;a<10;a++)this.signalPool.push(this._makeSignal());this._lastSleeperS=1e9,this.getAspect=()=>"green",this.templates={rail:pc(e,0,0,e.bridges)}}_makeSignal(){const t=new jt,e=new pe;e.box(.28,.28,.28,0,.4,0,5001816),e.cyl(.09,.12,4.6,7,0,2.5,0,8094344),e.box(.52,1.35,.32,0,5.3,0,1514271),e.box(.7,.08,.5,0,6,0,2106666),e.box(.03,4.4,.03,-.2,2.5,.06,5594211),e.box(.03,4.4,.03,-.2,2.5,-.06,5594211),e.box(.9,1.75,.05,0,5.3,-.18,14211280);const n=e.build(ae.matte.clone());n.material.vertexColors=!0,n.material.color.setHex(16777215),t.add(n);const i=[],r=[16722474,16757802,2817914];for(let o=0;o<3;o++){const c=new Bt({color:1382427,emissive:r[o],emissiveIntensity:.05,roughness:.4}),l=new It(new Ss(.15,14),c);l.position.set(0,5.72-o*.42,.165),t.add(l),i.push(c)}const a=new us(2817914,0,16,2);return a.position.set(0,5.4,.5),a.visible=!1,t.add(a),t.userData={lights:i,glow:a},this.signalGroup.add(t),t.visible=!1,t}_setSignalAspect(t,e){const{lights:n,glow:i}=t.userData,r={red:[1,0,0],yellow:[0,1,0],green:[0,0,1]}[e]||[0,0,1];for(let a=0;a<3;a++)n[a].emissiveIntensity=r[a]?4.5:.03,n[a].color.setHex(r[a]?[16722474,16757802,2817914][a]:1382427);i.color.setHex(e==="red"?16722474:e==="yellow"?16757802:2817914),i.intensity=0,i.visible=!1}_buildChunk(t){const e=t*vn,n=Math.min(this.line.totalLength,e+vn),i=pc(this.line,e,n,this.line.bridges);return this.group.add(i),i}rebuildFurniture(t){const e=this.line,n=new ue,i=560;let r=0;const a=.58,o=Math.max(0,Math.floor((t-i)/a)*a),c=Math.min(e.totalLength,t+i);for(let d=o;d<=c&&r<3590;d+=a){const p=e.sample(d,{}),g=Math.atan2(p.tx,p.tz);for(const x of[-2.05,2.05])n.position.set(p.x+-p.tz*x,p.y-.2,p.z+p.tx*x),n.rotation.set(0,g,0),n.scale.set(1,1,1),n.updateMatrix(),this.sleepers.setMatrixAt(r++,n.matrix)}this.sleepers.count=r,this.sleepers.instanceMatrix.needsUpdate=!0;let l=0;const h=55,u=Math.floor((t-700)/h)*h;for(let d=Math.max(0,u);d<=Math.min(e.totalLength,t+800)&&l<118;d+=h){const p=e.sample(d,{}),g=Math.atan2(p.tx,p.tz);for(const x of[0,Math.PI])n.position.set(p.x,p.y-.2,p.z),n.rotation.set(0,g+x,0),n.scale.set(1,1,1),n.updateMatrix(),this.poles.setMatrixAt(l++,n.matrix)}this.poles.count=l,this.poles.instanceMatrix.needsUpdate=!0,this._lastSleeperS=t}update(t,e){for(const[l,h]of this.chunks){const u=l*vn;if(u+vn<t-this.chunkBack||u>t+this.chunkAhead){this.group.remove(h);for(const d of h.children)d.geometry?.dispose(),d.material&&(d.material.map?.dispose?.(),d.material.dispose?.());this.chunks.delete(l)}}const n=Math.max(0,Math.floor((t-this.chunkBack)/vn)),i=Math.floor(Math.min(this.line.totalLength-1,t+this.chunkAhead)/vn);let r=0;const a=[];for(let l=n;l<=i;l++)this.chunks.has(l)||a.push(l);a.sort((l,h)=>Math.abs(l*vn+vn/2-t)-Math.abs(h*vn+vn/2-t));for(const l of a){if(r>=this.maxChunkBuilds)break;this.chunks.set(l,this._buildChunk(l)),r++}Math.abs(t-this._lastSleeperS)>70&&this.rebuildFurniture(t);const o=this.signalList.filter(l=>Math.abs(l-t)<2400),c=o.join(",");if(c!==this._signalKey){this._signalKey=c;for(const[,h]of this.signalActive)h.visible=!1;this.signalActive.clear();let l=0;for(const h of o){if(l>=this.signalPool.length)break;const u=this.line.sample(h,{}),d=this.signalPool[l++];d.position.set(u.x+-u.tz*4.3,u.y,u.z+u.tx*4.3),d.rotation.y=Math.atan2(u.tx,u.tz),d.visible=!0,this.signalActive.set(h,d)}}for(const[l,h]of this.signalActive){const u=this.getAspect(l);h.userData.aspect!==u&&(h.userData.aspect=u,this._setSignalAspect(h,u))}}}function rr(s,t={}){const e=t.w||512,n=t.h||128,i=document.createElement("canvas");i.width=e,i.height=n;const r=i.getContext("2d");r.fillStyle=t.bg||"#10233a",r.fillRect(0,0,e,n),t.border!==!1&&(r.strokeStyle=t.borderColor||"rgba(255,255,255,0.55)",r.lineWidth=Math.max(3,n*.045),r.strokeRect(4,4,e-8,n-8)),r.fillStyle=t.color||"#f2f5f8";const a=Math.floor(n*(t.fontScale||.56));r.font=`${t.weight||"bold"} ${a}px Arial, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(s,e/2,n/2+(t.dy||0)),t.sub&&(r.font=`bold ${Math.floor(n*.17)}px Arial`,r.fillStyle=t.subColor||"#f2c65a",r.fillText(t.sub,e/2,n*.86));const o=new Vi(i);return o.colorSpace=Pe,o.anisotropy=4,o}function mc(s){const t=new pe;return t.box(.17,.78,.2,-.11,.39,0,2501429),t.box(.17,.78,.2,.11,.39,0,2501429),t.box(.47,.64,.28,0,1.08,0,s),t.box(.12,.56,.17,-.31,1.04,0,s),t.box(.12,.56,.17,.31,1.04,0,s),t.box(.2,.12,.22,0,1.42,0,14264711),t.sphere(.145,0,1.6,0,14725264),t.box(.3,.09,.32,0,1.71,0,2830136),t.build(ae.matte).geometry}function wg(s,t,e,n){const i=new jt,r=new pe,a=new pe,o=[],c=[],l=s.tier===1?520:s.tier===2?380:s.tier===3?260:160,h=l/2,u=s.tier,d=u<=2?14209732:13617594,p=u===1?8006186:u===2?5663608:7827562,g=5.4,x=4.95+g/2;r.box(g,.32,l,x,.16,0,10132116),r.box(g-.2,.08,l-.4,x,.34,0,11119010),r.box(.28,.02,l-2,5.35,.39,0,15254074);for(const O of[-1,1])r.box(g,.32,6,x,.02,O*(h+2.8),9408393,O*.12,0,0);if(u<=2&&(r.box(g,.32,l,-7.65,.16,0,10132116),r.box(g-.2,.08,l-.4,-7.65,.34,0,11119010),r.box(.28,.02,l-2,-5.35,.39,0,15254074)),u<=2){const O=l*(u===1?.62:.42),K=Math.max(3,Math.round(O/26));for(let St=0;St<=K;St++){const X=-O/2+St/K*O;r.cyl(.14,.16,3.9,8,x+1.2,2.3,X,7041656),r.box(.12,.12,2.4,x+.2,4.1,X,7041656)}r.box(g+.4,.16,O+2,x,4.28,0,8094602),r.box(g+.45,.1,O+2.1,x,4.2,0,3752780);const st=Math.max(2,Math.round(O/24));for(let St=0;St<st;St++){const X=-O/2+(St+.5)*(O/st),tt=new Bt({color:16774876,emissive:16772804,emissiveIntensity:1.6}),xt=new It(new le(.9,.06,.24),tt);xt.position.set(x,4.1,X),i.add(xt),c.push(tt)}}const m=u<=2?42:60;for(let O=-h+14;O<=h-14;O+=m){r.cyl(.08,.11,7.2,6,x+2.1,3.6,O,7107449),r.box(.1,.1,1.4,x+1.5,7.1,O,7107449);const K=new Bt({color:16774876,emissive:16772804,emissiveIntensity:1.4}),st=new It(new le(.7,.1,.3),K);st.position.set(x+.85,7.05,O),i.add(st),c.push(K)}const f=u===1?27:u===2?23:u===3?19:15.5;let v=u===4?0:18,T,M,w;if(u===1?(T=18,M=84,w=15,v=22):u===2?(T=14,M=46,w=11,v=14):u===3?(T=10,M=22,w=7,v=6):(T=6,M=11,w=4,v=0),r.box(T,w,M,f+T/2,w/2,v,d),r.box(T+.5,.8,M+.5,f+T/2,.4,v,9078656),u<=2){const O=new pe;O.box(T+1.2,.5,M+1.2,f+T/2,w+.25,v,p),O.box(T*.72,.9,M*.72,f+T/2,w+.7,v,p);const K=O.build(ae.matte);i.add(K)}else r.box(T+1.1,.45,M+1.1,f+T/2,w+.22,v,p);const E=u===1?[4.2,8,11.6]:u===2?[4,7.6]:[4],_=Math.max(2,Math.floor(M/6));for(const O of E){for(let K=0;K<_;K++){const st=v-M/2+3+K*((M-6)/Math.max(1,_-1));Math.abs(st-v)<3.2&&O<5||(a.box(.1,2.2,2.8,f-.02,O,st,661024),r.box(.16,2.5,3.1,f+.02,O,st,9407361))}for(const K of[-1,1])for(let st=0;st<Math.max(1,Math.floor(T/5));st++){const St=f+T/2-3+st*((T-4)/Math.max(1,Math.floor(T/5)-1));a.box(.08,2,2.2,St,O,v+K*(M/2+.02),661024)}}if(u<=3){r.box(.5,4.2,6.2,f-.2,2.1,v,3094591),a.box(.1,3.2,4,f-.5,1.9,v,859175),r.box(3.6,.22,8,f-1.6,4.5,v,p);for(const O of[-1,1])r.cyl(.13,.13,4.1,8,f-3,2.05,v+O*3.4,7041656)}const y=rr(s.name.toUpperCase(),{w:1024,h:160,bg:"#132b44",fontScale:.6}),R=new yn({map:y});o.push(R);const P=new It(new Ye(Math.min(M*.62,16),Math.min(M*.62,16)*.156),R);P.position.set(f-.08,w-2,v),P.rotation.y=-Math.PI/2,i.add(P);const C=new yn({map:rr("12:00",{w:256,h:256,bg:"#0e151c",fontScale:.44,borderColor:"#d8c27a"})}),D=new It(new Ss(1.3,24),C);D.position.set(f-.1,w-4.6,v),D.rotation.y=-Math.PI/2,i.add(D),i.userData.clockMat=C;const z=(O,K)=>{const st=rr(s.name.toUpperCase(),{w:1024,h:120,bg:"#0f2740",sub:K,fontScale:.56}),St=new yn({map:st});o.push(St);const X=new It(new Ye(4,.47),St);X.position.set(x+1.5,2.6,O),X.rotation.y=0,i.add(X);const tt=new It(new Ye(4,.47),St);tt.position.set(x+1.5,2.6,O-.02),tt.rotation.y=Math.PI,i.add(tt),r.cyl(.05,.05,2.4,6,x-.35,1.5,O,5923176),r.cyl(.05,.05,2.4,6,x+3.35,1.5,O,5923176)};if(z(-h*.55,null),z(h*.55,null),u<=3){const O=new yn({map:rr("РАСПИСАНИЕ",{w:512,h:320,bg:"#08131c",color:"#9fe0ff",fontScale:.12,borderColor:"#2a6a8a",sub:"МОСКВА · МУРМАНСК"})}),K=new It(new Ye(2.2,1.4),O);K.position.set(x+1.3,2,v+8),K.rotation.y=-.4,i.add(K),r.box(2.4,1.5,.12,x+1.1,2,v+8.1,1712166,0,-.4,0),r.cyl(.06,.06,2.2,6,x+1.5,1.1,v+8.3,5594211)}for(let O=-h*.7;O<=h*.7;O+=48)r.box(.5,.1,2,x+2.2,.85,O,5916212),r.box(.1,.55,2,x+2.42,1.13,O,5916212),r.box(.08,.45,.08,x+2.2,.62,O-.8,3093560),r.box(.08,.45,.08,x+2.2,.62,O+.8,3093560);if(u===1){const O=-l*.22;r.box(28,.3,3.2,0,7.4,O,7305086);for(const K of[-1,1])r.box(28,.95,.08,0,8,O+K*1.55,9081497);for(let K=0;K<12;K++)r.box(3,.2,.45,8.2,7.35-K*.58,O+2+K*.42,7831430);r.box(3.4,.25,3.6,8.2,7.35,O,7305086)}const L=[];let B=null,q=null;if(u<=3){const O=mc(3889798),K=mc(8010555),st=u===1?18:u===2?12:7,St=u===1?12:u===2?8:5;B=new Bn(O,ae.matte,st),q=new Bn(K,ae.matte,St),B.frustumCulled=!1,q.frustumCulled=!1,B.instanceMatrix.setUsage(zi),q.instanceMatrix.setUsage(zi);const X=kr(1e3+t*37),tt=(Z,nt)=>{for(let _t=0;_t<nt;_t++){const Kt=(X()*2-1)*(h-22);x+(X()*2-1)*1.9;const bt={x:x+(X()*2-1)*2.2,z:Kt,tx:x+(X()*2-1)*2.2,tz:Kt,speed:.5+X()*.7,phase:X()*6.28,wait:X()*4,walk:X()>.35,visible:!0,scale:.9+X()*.18};L.push({inst:Z,i:_t,p:bt})}};tt(B,st),tt(q,St),i.add(B,q);const xt=new At;for(let Z=0;Z<st;Z++)xt.setHSL(.55+X()*.12,.25+X()*.25,.45+X()*.3),B.setColorAt(Z,xt);for(let Z=0;Z<St;Z++)xt.setHSL(.02+X()*.1,.25+X()*.25,.42+X()*.3),q.setColorAt(Z,xt);B.instanceColor&&(B.instanceColor.needsUpdate=!0),q.instanceColor&&(q.instanceColor.needsUpdate=!0)}const k=r.build(ae.matte);i.add(k);const it=a.build(new Bt({vertexColors:!0,roughness:.1,metalness:.4,emissive:1454666,emissiveIntensity:.6}));i.add(it);let G=null;return u<=2&&(G=new us(16771e3,0,70,1.5),G.position.set(x,6.5,0),G.visible=!1,i.add(G)),i.userData={def:s,index:t,length:l,people:L,lights:c,pointLight:G,canvasMats:o,clockMat:C,tier:u,platformX:x,platformHalf:h,updatePeople(O,K){if(!L.length)return;const st=new ue;for(const{inst:St,i:X,p:tt}of L){if(!tt.visible){st.scale.set(.001,.001,.001),st.position.set(0,-50,0),st.updateMatrix(),St.setMatrixAt(X,st.matrix);continue}const xt=tt.tx-tt.x,Z=tt.tz-tt.z,nt=Math.hypot(xt,Z);if(nt<.25){if(tt.wait-=O,tt.wait<=0){const _t=h-18;K&&Math.random()<.55?(tt.tx=5.5,tt.tz=Lt(tt.z+(Math.random()*2-1)*40,-_t,_t),tt.boarding=!0):(tt.tx=x+(Math.random()*2-1)*2,tt.tz=Lt(tt.z+(Math.random()*2-1)*60,-_t,_t),tt.boarding=!1),tt.walk=Math.random()>.3,tt.wait=tt.walk?0:2+Math.random()*5,tt.speed=.5+Math.random()*.8}}else if(tt.walk){const _t=tt.speed*O;tt.x+=xt/nt*_t,tt.z+=Z/nt*_t,tt.phase+=O*tt.speed*5.5,tt.boarding&&nt<.5&&(tt.visible=!1,tt.wait=4+Math.random()*12)}st.position.set(tt.x,.4+Math.abs(Math.sin(tt.phase))*.035,tt.z),st.rotation.set(0,nt>.1?Math.atan2(xt,Z):0,Math.sin(tt.phase)*.025),st.scale.setScalar(tt.scale),st.updateMatrix(),St.setMatrixAt(X,st.matrix)}for(const St of[B,q])St&&(St.instanceMatrix.needsUpdate=!0)}},i}function Eg(s,t,e,n){const i=new jt,r=new pe,a=new pe,o=kr(Math.abs(s.name.split("").reduce((g,x)=>g*31+x.charCodeAt(0),7))%1e5+13),c={low:10,medium:20,high:30,ultra:42}[n]||20,l=Math.round(c*(s.type==="city"?1.6:1)*s.density+4),h=s.radius,u=t.nearest(s.wx,s.wz,12),d=t.sample(u.s,{});-d.tz,d.tx;for(let g=0;g<l;g++){const x=o()*Math.PI*2,m=70+Math.pow(o(),.6)*h,f=s.wx+Math.cos(x)*m,v=s.wz+Math.sin(x)*m;if(t.nearest(f,v,3).dist<70)continue;const M=e.heightAt(f,v);if(M<2)continue;const w=o(),E=o()*Math.PI*2,_=Math.cos(E),y=Math.sin(E),R=(C,D,z,L,B,q,k)=>{r.box(C,D,z,f+(L*_+B*y),M+q+D/2,v+(-L*y+B*_),k,0,E,0)},P=(C,D,z,L,B,q,k)=>{const it=M+q+D;r.box(C+.6,.18,z*.56,f+(L*_+B*y)-y*0+_*0,it+.9,v,k,0,E,0);const G=(C+.6)/4;r.box(C*.56,.18,z+.6,f+(L*_+B*y)+_*G,it+.8,v+(-L*y+B*_)-y*G,k,0,E,.5),r.box(C*.56,.18,z+.6,f+(L*_+B*y)-_*G,it+.8,v+(-L*y+B*_)+y*G,k,0,E,-.5)};if(s.type==="city"&&w<.32){const C=5+Math.floor(o()*4),D=2.9,z=14+o()*8,L=34+o()*14,B=C*D,q=[10986394,12104616,10133668,12167320][Math.floor(o()*4)];R(z,B,L,0,0,0,q),R(z+.3,.5,L+.3,0,0,B,6120038);const k=C,it=Math.floor(L/3.4);for(let G=0;G<k;G++)for(let O=0;O<it;O++){const K=-L/2+2+O*((L-4)/Math.max(1,it-1)),st=M+1.9+G*D;for(const St of[-1,1]){const X=St*(z/2+.03);a.box(.08,1.25,1.35,f+(X*_+K*y),st,v+(-X*y+K*_),660765,0,E,0)}}}else if(s.type==="city"&&w<.52){const C=8+Math.floor(o()*9),D=3,z=18+o()*8,L=22+o()*12,B=C*D,q=[9410462,10792372,8226447,11712184][Math.floor(o()*4)];R(z,B,L,0,0,0,q),R(z+.4,.6,L+.4,0,0,B,4870230);for(let k=0;k<C;k++)for(const it of[-1,1])a.box(.08,1.7,L-2.4,f+it*(z/2+.03)*_,M+2+k*D,v+-it*(z/2+.03)*y,793124,0,E,0)}else if(w<.82){const C=7+o()*4,D=8+o()*5,z=2.8+o()*1.2,L=[8019008,9071178,7032888,9599580,8219221][Math.floor(o()*5)];R(C,z,D,0,0,0,L),P(C,z,D,0,0,0,[5913391,4866104,7027506,4937056][Math.floor(o()*4)]);for(const B of[-1,1]){const q=B*(C/2+.03);a.box(.08,1.1,1.2,f+(q*_+0*y),M+1.7,v+-q*y,2240570,0,E,0)}}else if(s.type==="city"&&w<.92){const C=20+o()*16,D=34+o()*20,z=9+o()*5;R(C,z,D,0,0,0,9146258),R(C+.5,.7,D+.5,0,0,z,5923176);for(let L=-1;L<=1;L++)R(C*.5,1.4,3,L*C*.28,0,z+.4,6975606);r.cyl(1,1.5,26,10,f+6,M+13,v+5,10132116)}else{const C=4+o()*3,D=6+o()*3,z=2.4+o()*.6;R(C,z,D,0,0,0,[8025710,6975347,9075304][Math.floor(o()*3)]),R(C+.4,.2,D+.4,0,0,z,4869973)}}const p=r.build(ae.matte);if(i.add(p),a.geos.length){const g=a.build(new Bt({vertexColors:!0,roughness:.15,metalness:.5,emissive:926259,emissiveIntensity:.35}));i.add(g)}return i}class Tg{constructor(t,e,n,i="medium"){this.scene=t,this.line=e,this.terrain=n,this.quality=i,this.stations=new Map,this.settlements=new Map,this.group=new jt,this.scene.add(this.group),this.lastUpdateS=1e9,this.night=!1}setNight(t){this.night=t;for(const e of this.stations.values()){const n=e.userData;for(const i of n.lights)i.emissiveIntensity=t?3.6:.8;n.pointLight&&(n.pointLight.visible=!!t,n.pointLight.intensity=t?40:0),n.glassMat&&(n.glassMat.emissiveIntensity=t?.9:.25)}}_makeStationGroup(t){const e=wg(t.def,t.index,this.line,this.quality),n=this.line.sample(t.s,{});e.position.set(n.x,n.y,n.z),e.rotation.y=Math.atan2(n.tx,n.tz),e.updateMatrixWorld(!0),e.userData.station=t;const i=e.children.find(r=>r.material&&r.material.emissive&&r.material.vertexColors&&r.material.roughness===.1);return i&&(e.userData.glassMat=i.material),e}_makeSettlementGroup(t){const e=Eg(t,this.line,this.terrain,this.quality);return e.userData.settlement=t,e}update(t,e,n=null){for(const[i,r]of this.stations){const a=r.userData.station;Math.abs(a.s-t)>3200&&(this.group.remove(r),r.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.map&&(o.material.map.dispose(),o.material.dispose())}),this.stations.delete(i))}for(const i of this.line.stations)if(Math.abs(i.s-t)<3e3&&!this.stations.has(i.def.id)){const r=this._makeStationGroup(i);if(this.group.add(r),this.stations.set(i.def.id,r),this.night){const a=r.userData;for(const o of a.lights)o.emissiveIntensity=3.6;a.pointLight&&(a.pointLight.visible=!0,a.pointLight.intensity=40),a.glassMat&&(a.glassMat.emissiveIntensity=.9)}}for(const[i,r]of this.stations){const a=r.userData.station,o=Math.abs(a.s-t);o<900&&r.userData.people?(r.userData.updatePeople(e,n===i),r.visible=!0):r.visible=o<3e3}for(const[i,r]of this.settlements){const a=r.userData.settlement;Math.abs(a.s-t)>4200&&(this.group.remove(r),r.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()}),this.settlements.delete(i))}for(const i of this.line.settlements)if(Math.abs(i.s-t)<3800&&!this.settlements.has(i.name)){const r=this._makeSettlementGroup(i);this.group.add(r),this.settlements.set(i.name,r)}}}const We={clear:{cloud:0,fog:55e-6,rain:0,snow:0,wind:.2,light:1,name:"Ясно",icon:"☀",tempShift:0},cloudy:{cloud:.72,fog:1e-4,rain:0,snow:0,wind:.4,light:.62,name:"Облачно",icon:"☁",tempShift:-2},rain:{cloud:.9,fog:24e-5,rain:.6,snow:0,wind:.6,light:.42,name:"Дождь",icon:"🌧",tempShift:-2},storm:{cloud:1,fog:36e-5,rain:1,snow:0,wind:1.1,light:.3,name:"Ливень",icon:"⛈",tempShift:-1},fog:{cloud:.85,fog:75e-5,rain:0,snow:0,wind:.1,light:.48,name:"Туман",icon:"🌫",tempShift:-1},snow:{cloud:.85,fog:28e-5,rain:0,snow:.6,wind:.5,light:.5,name:"Снегопад",icon:"🌨",tempShift:-4},blizzard:{cloud:1,fog:5e-4,rain:0,snow:1,wind:1.5,light:.35,name:"Метель",icon:"❄",tempShift:-6}},ar={winter:{sunrise:9,sunset:16.6,maxElev:10,baseTemp:-14,precip:"snow"},spring:{sunrise:6,sunset:20,maxElev:38,baseTemp:6,precip:"rain"},summer:{sunrise:4.2,sunset:22.4,maxElev:48,baseTemp:19,precip:"rain"},autumn:{sunrise:6.8,sunset:18.8,maxElev:24,baseTemp:4,precip:"rain"}};class Ag{constructor(t,e,n="medium",i="summer",r="cloudy",a=14){this.scene=t,this.renderer=e,this.quality=n,this.season=i,this.weatherKey=r,this.weather={...We[r]},this.hour=a,this.isNight=!1,this.wetness=0,this.snowing=0,this.uniforms={topColor:{value:new At(2906762)},horizonColor:{value:new At(11125464)},sunColor:{value:new At(16773584)},sunDir:{value:new U(.3,.7,.2)},starAlpha:{value:0}};const o=new ys(1,32,18),c=new Qn({uniforms:this.uniforms,side:He,depthWrite:!1,fog:!1,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = position;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vDir;
        uniform vec3 topColor, horizonColor, sunColor, sunDir;
        uniform float starAlpha;
        float hash(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164))) * 43758.5453); }
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, -1.0, 1.0);
          vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.62));
          if (h < 0.0) col = mix(horizonColor, horizonColor * 0.55, clamp(-h * 3.0, 0.0, 1.0));
          float sd = max(dot(d, normalize(sunDir)), 0.0);
          col += sunColor * pow(sd, 900.0) * 3.0;
          col += sunColor * pow(sd, 18.0) * 0.28;
          // stars
          vec3 q = floor(d * 220.0);
          float st = hash(q);
          float star = smoothstep(0.9975, 1.0, st) * smoothstep(0.02, 0.25, h);
          col += vec3(0.9, 0.95, 1.0) * star * starAlpha;
          gl_FragColor = vec4(col, 1.0);
        }`});this.sky=new It(o,c),this.sky.scale.setScalar(12e3),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky),this.hemi=new dh(11125464,3356716,.9),t.add(this.hemi),this.sun=new mr(16773584,2.4),this.sun.position.set(100,200,50),t.add(this.sun),t.add(this.sun.target);const l=n==="low"?700:n==="medium"?1200:1800;this.precipCount=l,this.precipPos=new Float32Array(l*3),this.precipVel=new Float32Array(l*3);for(let d=0;d<l;d++)this.precipPos[d*3]=(Math.random()-.5)*70,this.precipPos[d*3+1]=Math.random()*36,this.precipPos[d*3+2]=(Math.random()-.5)*70;const h=new ve;h.setAttribute("position",new Qe(this.precipPos,3)),this.precipMat=new oh({color:14674160,size:.12,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,fog:!1}),this.precip=new Yu(h,this.precipMat),this.precip.frustumCulled=!1,this.precip.visible=!1,t.add(this.precip);const u=new ih({color:14674175,transparent:!0,opacity:0,fog:!1,depthWrite:!1});this.moon=new Gu(u),this.moon.scale.setScalar(260),t.add(this.moon),this.seasonCfg=ar[i]||ar.summer,t.fog=new Lo(11125464,1e-4),this.update(0,new U)}setWeather(t){We[t]&&(this.weatherKey=t,this.weather.target={...We[t]},this.weather.cloud||Object.assign(this.weather,{cloud:We[t].cloud,fog:We[t].fog,rain:We[t].rain,snow:We[t].snow,wind:We[t].wind,light:We[t].light,tempShift:We[t].tempShift}),this.weather={...We[t],target:We[t]})}setSeason(t){this.season=t,this.seasonCfg=ar[t]||ar.summer,t==="winter"&&["clear","cloudy"].includes(this.weatherKey)&&(this.weatherKey="snow",this.weather={...We.snow})}getWeatherInfo(){const t=We[this.weatherKey],e=Math.round(this.seasonCfg.baseTemp+t.tempShift+(this.isNight?-3:2));return{name:t.name,icon:t.icon,temp:`${e>0?"+":e<0?"−":""}${Math.abs(e)}°`,tempVal:e}}update(t,e){const n=this.seasonCfg,i=this.weather;if(i.target){for(const D of["cloud","fog","rain","snow","wind","light","tempShift"])i[D]=ee(i[D],i.target[D],Lt(t*.5,0,1));i.target.snow>.01&&(i.rain=ee(i.rain,0,Lt(t*.5,0,1))),i.target.rain>.01&&(i.snow=ee(i.snow,0,Lt(t*.5,0,1)))}const r=(this.hour%24+24)%24,a=n.sunset-n.sunrise,o=(r-n.sunrise)/a;Math.sin(Math.PI*Lt(o,-.3,1.3))*n.maxElev*Math.PI/180*(o>-.3&&o<1.3?1:-.5);const c=o>0&&o<1,l=c?Math.sin(Math.PI*o)*n.maxElev:-6,h=ee(-115,115,Lt(o,0,1))*Math.PI/180,u=Math.max(l,-4)*Math.PI/180,d=new U(Math.sin(h)*Math.cos(u),Math.sin(u),Math.cos(h)*Math.cos(u)*-.55+.25).normalize();this.uniforms.sunDir.value.copy(d);const p=Nn(-.12,.1,o)*(1-Nn(.9,1.12,o));this.isNight=!c||l<.5;const g=c?Nn(0,14,l):0;this.sunStrength=g;const x=Lt(i.cloud,0,1),m=new At(330262),f=new At(1186862),v=new At(2899302),T=new At(14715476),M=new At(3108792),w=new At(12178150),E=new At(6122360),_=new At(10135216),y=new At,R=new At;y.copy(M).lerp(v,1-p).lerp(m,this.isNight?.94:0),R.copy(w).lerp(T,(1-p)*(c?1:.3)).lerp(f,this.isNight?.92:0),c?(y.lerp(E,x*.85),R.lerp(_,x*.8)):(y.lerp(new At(659480),x*.7),R.lerp(new At(1712684),x*.6)),this.uniforms.topColor.value.copy(y),this.uniforms.horizonColor.value.copy(R),this.uniforms.sunColor.value.setHex(16773332).lerp(new At(16751189),Lt((1-p)*(c?1:0),0,1)*.85),this.uniforms.starAlpha.value=this.isNight?(1-x*.6)*.9:0,this.scene.fog.color.copy(R);const P=i.fog+(this.quality==="low"?3e-5:0);this.scene.fog.density=P,(.25+.75*g)*ee(1,i.light,.8),this.sun.position.copy(e).addScaledVector(d,400),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld(),this.sun.intensity=(c?3.5:.05)*g*i.light+(c?.45:0)*g,this.sun.color.setHex(16773592).lerp(new At(16753514),Lt(1-p,0,1)*.8),this.hemi.intensity=ee(.12,1.05,g)*ee(1,.8,x)+.08,this.hemi.color.copy(R).lerp(new At(12374242),.35),this.hemi.groundColor.setHex(2764586).multiplyScalar(c?.8:.35),this.sky.position.copy(e),this.sky.scale.setScalar(12e3),this.moon.position.copy(e).add(new U(-d.x*.6+.2,Math.abs(d.y)*.5+.5,-d.z*.6).multiplyScalar(7e3)),this.moon.material.opacity=this.isNight?(1-x*.7)*.9:0;const C=Math.max(i.rain,i.snow);if(this.precip.visible=C>.02,this.wetness=ee(this.wetness,i.rain>.05?Math.min(1,i.rain+.25):0,Lt(t*.4,0,1)),this.snowing=i.snow,this.precip.visible){const D=i.snow>i.rain;this.precipMat.opacity=Math.min(1,C*1.2),this.precipMat.size=D?.17:.09,this.precipMat.color.setHex(D?15922943:11452368);const z=Math.floor(this.precipCount*Lt(C+.1,0,1));this.precip.geometry.setDrawRange(0,z);const L=i.wind,B=D?3.2:26,q=e.x,k=e.y,it=e.z;for(let G=0;G<z;G++){let O=this.precipPos[G*3],K=this.precipPos[G*3+1],st=this.precipPos[G*3+2];K-=B*(D?.7+G%5*.12:1)*t,O+=(D?Math.sin(this.hour*4+G)*1.2+L*3:L*2)*t,st+=(D?Math.cos(this.hour*3+G)*1:-1.5)*t,K<0&&(K+=36,O=(Math.random()-.5)*70,st=(Math.random()-.5)*70),O>35?O-=70:O<-35&&(O+=70),st>35?st-=70:st<-35&&(st+=70),this.precipPos[G*3]=O,this.precipPos[G*3+1]=K,this.precipPos[G*3+2]=st}this.precip.position.set(q,k-14,it),this.precip.geometry.attributes.position.needsUpdate=!0}}nightFactor(){return this.sunStrength}}new At;const Lr=new te,gc=new jn,xc=new Tn,_c=new U,Rg=new U(1,1,1);function Xi(s,t=.46){const e=new Bn(Mg,ae.wheel,Math.max(1,s.length));e.instanceMatrix.setUsage(zi),e.userData.data=s,e.userData.radius=t,e.castShadow=!1;for(let n=0;n<s.length;n++){const i=s[n];Lr.makeTranslation(i.x,i.y,i.z),e.setMatrixAt(n,Lr)}return e.count=s.length,e.instanceMatrix.needsUpdate=!0,e}function ln(s,t,e,n=.76,i=.46){for(const r of e)s.push({x:-n,y:i,z:t+r,radius:i}),s.push({x:n,y:i,z:t+r,radius:i})}function vs(s,t,e=16773828){const n=[];for(const i of t){const r=new Bt({color:16775654,emissive:e,emissiveIntensity:3.2,roughness:.3}),a=new It(new Ke(i.r||.15,i.r||.15,.09,12),r);a.rotation.x=Math.PI/2,a.position.set(i.x,i.y,i.z),s.add(a),n.push(r)}return n}function Ms(s,t,e=3.1,n=1.12){s.cyl(.24,.24,.34,12,-.86,n,t,3159098,Math.PI/2,0,0),s.cyl(.24,.24,.34,12,.86,n,t,3159098,Math.PI/2,0,0),s.box(.3,.28,.6,0,.92,t+Math.sign(t)*.1,1974822),s.box(e*.82,.14,.2,0,.62,t,1711650)}function Hi(s,t,e,n,i,r,a=2830647){s.box(.035,r,i,t,e,n,a);const o=Math.floor(i/.16);for(let c=0;c<o;c++){const l=n-i/2+.08+c*.16;s.box(.045,r*.82,.045,t+Math.sign(t)*.012,e,l,4870746)}}function vo(s,t,e,n=3.55,i=3.1,r=0){const a=i*.37;for(const o of[-1,1])t.box(a,.82,.05,o*(a*.56),n,e,727074,r,0,0);for(const o of[-1,1])s.box(.035,.035,.8,o*(a*.5),n-.36,e+.03,1316892,0,o*.5,0)}function vc(s){const t=new jt,e=new pe,n=new pe,i=s.body,r=s.accent,a=18.6,o=a/2,c=3.08,l=[[-o,1.08],[-o,3.42],[-o+.35,3.9],[-o+.95,4.24],[o-.95,4.24],[o-.35,3.9],[o,3.42],[o,1.08]];e.profile(l,c,i),e.box(c-.06,.5,a-1.4,0,.95,0,2303788),e.box(c*.82,.34,a-2.4,0,.62,0,1514271);for(const v of[-1,1])e.box(.03,.19,a-.6,v*(c/2+.012),2.72,0,r),e.box(.028,.05,a-.6,v*(c/2+.014),2.55,0,2830132);e.box(2.2,.1,a-2.2,0,4.27,0,7041143),e.box(1.2,.24,2.2,0,4.36,-3.4,3817543),e.box(1,.2,1.6,0,4.34,1.2,3817543),e.box(.3,.5,.3,-1.1,4.4,2.9,2764596),e.box(.3,.5,.3,1.1,4.4,2.9,2764596),e.cyl(.09,.13,.4,8,-.55,4.5,-6.9,3817285,Math.PI/2,0,0),e.cyl(.09,.13,.4,8,.55,4.5,-6.9,3817285,Math.PI/2,0,0);for(const v of[-1,1]){Hi(e,v*(c/2+.01),3.3,-3.4,3.6,.75),Hi(e,v*(c/2+.01),2.05,-3.2,2.6,.5),e.box(.04,.9,.9,v*(c/2+.02),3.4,1.7,2435632),n.box(.03,.66,1.05,v*(c/2+.012),3.5,6.55,727074),e.box(.05,.9,1.3,v*(c/2+.005),3.5,6.55,1777444),n.box(.03,.66,1.05,v*(c/2+.012),3.5,-6.55,727074),e.box(.05,.9,1.3,v*(c/2+.005),3.5,-6.55,1777444);for(const T of[7.9,8.6])e.cyl(.022,.022,1.7,5,v*(c/2+.07),2.5,T,12173511,0,0,0);e.box(.5,.06,.9,v*(c/2-.18),1.05,7.7,2764596),e.box(.5,.06,.9,v*(c/2-.18),1.05,-7.7,2764596)}vo(e,n,o+.015,3.55,c,-.05),vo(e,n,-o-.015,3.55,c,.05);for(const v of[o+.02,-o-.02])e.box(2.2,.55,.06,0,1.95,v,1711650),e.box(.7,.16,.1,0,4.06,v,1711650);Ms(e,o+.12,c),Ms(e,-o-.12,c),on(e,5.7,.46,[-1.85,0,1.85],2040873),on(e,-5.7,.46,[-1.85,0,1.85],2040873);const h=e.build(ae.body),u=n.build(ae.glass);t.add(h),t.add(u);const d=[];ln(d,5.7,[-1.85,0,1.85]),ln(d,-5.7,[-1.85,0,1.85]);const p=Xi(d);t.add(p);const g=Gr(3159612,1.15);g.position.set(0,4.32,-3.4),t.add(g);const x=vs(t,[{x:-.92,y:1.95,z:o+.06,r:.16},{x:.92,y:1.95,z:o+.06,r:.16},{x:0,y:4.06,z:o+.06,r:.13}]),m=vs(t,[{x:-.92,y:1.95,z:-o-.06,r:.1},{x:.92,y:1.95,z:-o-.06,r:.1}],16718362),f=new Or(16773583,0,420,.42,.55,1.2);return f.position.set(0,3.9,o-.3),f.target.position.set(0,.4,o+60),t.add(f),t.add(f.target),t.userData={length:a,wheels:p,pantographs:[g],headLights:x,tailLights:m,spotLights:[f],cabZ:o-1.95,cabType:"ep1m",axles:6,mass:1e5,power:4700,maxSpeed:140,bodyMesh:h,glassMesh:u},t}function Mc(s,t=!1){const e=new jt,n=new pe,i=new pe,r=s.body,a=s.accent,o=3.12,c=16.2,l=c/2,h=[[-l,1.05],[-l,3.5],[-l+.3,3.98],[-l+.8,4.28],[l-.8,4.28],[l-.3,3.98],[l,3.5],[l,1.05]];n.profile(h,o,r),n.box(o-.1,.55,c-1.2,0,.9,0,2106666);for(const f of[-1,1])n.box(.035,.34,c-.4,f*(o/2+.012),2.62,0,a),n.box(.03,.08,c-.4,f*(o/2+.014),2.4,0,2764596);n.box(2.3,.09,c-1.4,0,4.31,0,6252141),n.box(1,.36,2.6,0,4.5,-3.2,3554370),n.box(1,.3,2,0,4.47,2.9,3554370);for(const f of[-5.2,-2,1.2,4.2])n.box(.14,.5,.14,-1.2,4.45,f,7035723),n.box(.14,.5,.14,1.2,4.45,f,7035723);for(const f of[-1,1])Hi(n,f*(o/2+.01),3.25,-2.2,4.2,.8),Hi(n,f*(o/2+.01),2,-1,3.2,.5),i.box(.03,.7,1.1,f*(o/2+.012),3.42,l-2.1,727074),n.box(.05,.95,1.35,f*(o/2+.005),3.42,l-2.1,1843494),n.box(.5,.06,.9,f*(o/2-.18),1.05,l-1.4,2764596);vo(n,i,l+.01,3.5,o,-.04),n.box(2.1,.5,.06,0,1.9,l+.02,1711650),Ms(n,l+.12,o),n.box(.5,.35,.6,0,1.05,-l-.15,2764596),n.box(.9,.16,.3,0,.7,-l-.2,1711650),on(n,5,.46,[-1.9,0,1.9],2040873),on(n,-5,.46,[-1.9,0,1.9],2040873);const u=n.build(ae.body),d=i.build(ae.glass);e.add(u),e.add(d);const p=[];ln(p,5,[-1.9,0,1.9]),ln(p,-5,[-1.9,0,1.9]);const g=Xi(p);e.add(g);const x=Gr(2830390,1.05);x.position.set(0,4.35,1.2),e.add(x);const m=vs(e,[{x:-.9,y:1.92,z:l+.05,r:.15},{x:.9,y:1.92,z:l+.05,r:.15},{x:0,y:4.02,z:l+.05,r:.12}]);return e.userData={length:c,wheels:g,pantographs:[x],headLights:m,cabZ:l-1.85,bodyMesh:u,glassMesh:d},e}function Cg(s){const t=new jt,e=Mc(s,!1);e.position.set(0,0,8.55);const n=Mc(s,!0);n.position.set(0,0,-8.55),n.rotation.y=Math.PI,t.add(e,n);const i=new It(new le(.7,.3,1.2),ae.steel);i.position.set(0,1,0),t.add(i);const r=new Or(16773583,0,380,.45,.55,1.2);return r.position.set(0,3.9,16.3),r.target.position.set(0,.4,80),t.add(r),t.add(r.target),t.userData={length:33.8,wheels:[e.userData.wheels,n.userData.wheels],pantographs:[...e.userData.pantographs,...n.userData.pantographs],headLights:[...e.userData.headLights],spotLights:[r],cabZ:8.55+e.userData.cabZ,cabType:"vl80",axles:12,mass:184e3,power:6520,maxSpeed:110,bodyMesh:e.userData.bodyMesh,glassMesh:e.userData.glassMesh},t}function Sc(s,t=!1){const e=new jt,n=new pe,i=new pe,r=s.body,a=s.accent,o=3.14,c=17,l=c/2,h=[[-l,1.05],[-l,3.55],[-l+.28,4.02],[-l+.75,4.3],[l-1.25,4.3],[l-.45,4.14],[l-.05,3.6],[l,2.9],[l,1.05]];n.profile(h,o,r),n.box(o-.08,.55,c-1.2,0,.9,0,2106666);for(const f of[-1,1])n.box(.04,.26,c-.5,f*(o/2+.014),2.6,0,a),n.box(.035,.06,c-.5,f*(o/2+.016),2.42,0,1975080),i.box(.05,.9,2.4,f*(o/2+.016),3.5,l-2,463386),Hi(n,f*(o/2+.01),3.28,-2,4,.78,3356992),Hi(n,f*(o/2+.01),2,-1,3,.48,3356992),n.box(.5,.06,.9,f*(o/2-.18),1.05,l-1.6,2764596);i.box(2.72,.98,.06,0,3.56,l+.01,463386,-.14,0,0),n.box(2.9,.1,.2,0,4.1,l-.28,2106666),n.box(2.5,.35,.1,0,2.55,l+.02,2106666),n.box(2.9,.14,.12,0,3.02,l+.02,2106666);for(const f of[-1,1])n.box(.7,.12,.06,f*.75,2.05,l+.02,2764596),n.box(.7,.1,.06,f*.75,3.86,l-.2,2764596);Ms(n,l+.12,o),n.box(.5,.35,.6,0,1.05,-l-.15,2764596),on(n,5.4,.48,[-1.95,0,1.95],2040873),on(n,-5.4,.48,[-1.95,0,1.95],2040873);const u=n.build(ae.body),d=i.build(ae.glass);e.add(u,d);const p=[];ln(p,5.4,[-1.95,0,1.95],.76,.48),ln(p,-5.4,[-1.95,0,1.95],.76,.48);const g=Xi(p,.48);e.add(g);const x=Gr(3422784,1.1);x.position.set(0,4.34,2),e.add(x);const m=vs(e,[{x:-.75,y:2.05,z:l+.06,r:.1},{x:.75,y:2.05,z:l+.06,r:.1}],15922943);return e.userData={length:c,wheels:g,pantographs:[x],headLights:m,cabZ:l-2.2,bodyMesh:u,glassMesh:d},e}function Pg(s){const t=new jt,e=Sc(s,!1);e.position.set(0,0,8.9);const n=Sc(s,!0);n.position.set(0,0,-8.9),n.rotation.y=Math.PI,t.add(e,n);const i=new It(new le(.75,.32,1.4),ae.steel);i.position.set(0,1,0),t.add(i);const r=new Or(15266559,0,420,.42,.5,1.2);return r.position.set(0,3.5,17),r.target.position.set(0,.4,85),t.add(r,r.target),t.userData={length:35,wheels:[e.userData.wheels,n.userData.wheels],pantographs:[...e.userData.pantographs,...n.userData.pantographs],headLights:[...e.userData.headLights],spotLights:[r],cabZ:8.9+e.userData.cabZ,cabType:"es5k",axles:12,mass:192e3,power:6560,maxSpeed:120,bodyMesh:e.userData.bodyMesh,glassMesh:e.userData.glassMesh},t}function Lg(s,t,e,n,i){for(const r of[-1,1])for(const a of n)s.box(.05,2.2,1.15,r*(e/2+.01),2.22,a,2764596),t.box(.035,.55,.7,r*(e/2+.02),3.35,a,660508),s.box(.06,.08,.22,r*(e/2+.03),2.25,a+.35,12173511),s.box(.6,.06,1,r*(e/2-.2),1.02,a,2764596)}function Ig(s,t){const e=new jt,n=new pe,i=new pe,r={plackart:{L:24.5,win:9,doors:[-9.9,9.9]},coupe:{L:24.5,win:9,doors:[-9.9,9.9]},sv:{L:24.5,win:8,doors:[-9.9,9.9]},double:{L:26,win:10,doors:[-10.6,10.6]},restaurant:{L:24.5,win:6,doors:[-9.9,9.9]},baggage:{L:24.5,win:3,doors:[-9.9,9.9]}}[s]||{L:24.5,win:9,doors:[-9.9,9.9]},a=r.L,o=a/2,c=3.1,l=t.body,h=t.accent,u=[[-o,1],[-o,3.55],[-o+.3,3.98],[-o+1,4.18],[o-1,4.18],[o-.3,3.98],[o,3.55],[o,1]];n.profile(u,c,l),n.box(c-.1,.52,a-.9,0,.88,0,2238252),n.box(c*.8,.32,a-1.6,0,.6,0,1448478);for(const x of[-1,1])n.box(.035,.2,a-.35,x*(c/2+.012),2.42,0,h),n.box(.03,.06,a-.35,x*(c/2+.014),2.26,0,3159354);if(s==="double")for(const x of[-1,1])for(let m=0;m<r.win;m++){const f=-o+2.2+m*((a-4.4)/(r.win-1));for(const v of[3.4,2.15])i.box(.035,.62,.85,x*(c/2+.016),v,f,726817),n.box(.05,.78,1,x*(c/2+.004),v,f,2435632)}else if(s==="restaurant")for(const x of[-1,1])for(let m=0;m<r.win;m++){const f=-o+3+m*((a-6)/(r.win-1));i.box(.04,1,1.55,x*(c/2+.016),3.15,f,793124),n.box(.05,1.16,1.7,x*(c/2+.004),3.15,f,2369839)}else if(s==="baggage")for(const x of[-1,1])for(let m=0;m<r.win;m++){const f=-o+4.5+m*((a-9)/Math.max(1,r.win-1));i.box(.035,.5,.8,x*(c/2+.016),3.55,f,726817),n.box(.05,.65,.95,x*(c/2+.004),3.55,f,2435632)}else for(const x of[-1,1])for(let m=0;m<r.win;m++){const f=-o+2.4+m*((a-4.8)/Math.max(1,r.win-1));i.box(.035,.68,.95,x*(c/2+.016),3.5,f,726817),n.box(.05,.84,1.1,x*(c/2+.004),3.5,f,2435632)}Lg(n,i,c,r.doors),n.box(1.7,.12,a-3,0,4.2,0,7765123),n.box(.8,.3,1.4,0,4.32,-2,6054504),n.box(.7,.24,1,0,4.3,2.5,6054504),n.box(1.8,.5,3.2,0,.66,0,1777443),n.box(.8,.4,1.2,0,.7,-3.4,2435631),on(n,o-3.4,.46,[-1.25,1.25],2238252),on(n,-o+3.4,.46,[-1.25,1.25],2238252);const d=n.build(ae.body);e.add(d,i.build(ae.glass));const p=[];ln(p,o-3.4,[-1.25,1.25]),ln(p,-o+3.4,[-1.25,1.25]);const g=Xi(p);return e.add(g),e.userData={length:a,wheels:g,pantographs:[],doors:[],type:s},e}function Dg(s){const t=new jt,e=new pe,n=new pe,i=3;let r=13.9;const a=4.6,o=u=>{e.box(i-.2,.35,u-.6,0,.95,0,2369580),on(e,a,.46,[-.95,.95],1975079),on(e,-a,.46,[-.95,.95],1975079)};if(s==="gondola"){r=13.9,o(r),e.box(i,2.4,r-.5,0,2.2,0,6048314),e.box(i-.1,.12,r-.6,0,1.02,0,3813157);for(let d=0;d<12;d++){const p=-r/2+.6+d*((r-1.2)/11);for(const g of[-1,1])e.box(.08,2.2,.16,g*(i/2+.02),2.2,p,4864556)}e.box(i-.2,.16,r-.7,0,3.35,0,2763304)}else if(s==="tank"){r=12,o(r),e.cyl(1.45,1.45,r-.6,16,0,2.45,0,9146518,Math.PI/2,0,0),e.cyl(.55,.55,.4,10,0,3.85,0,7304571),e.cyl(.22,.22,.5,8,0,4.15,0,5593696);for(const d of[-3.6,3.6])e.box(2.4,.5,.5,0,1.15,d,2764339);e.box(.6,.14,r-1.2,0,3,0,7172985);for(const d of[-1,1])e.cyl(.03,.03,2,5,d*1.1,2.2,r/2-.5,4870230)}else if(s==="platform"||s==="container")if(r=13.9,o(r),e.box(i,.28,r-.4,0,1.28,0,4866104),e.box(i-.2,.1,r-.6,0,1.16,0,3813931),s==="container"){const u=[11553338,3107727,4160074,12618286];for(let d=0;d<3;d++){const p=-4.4+d*4.4;e.box(2.5,2.5,4.1,0,2.6,p,u[d%u.length]),e.box(2.54,.08,4.14,0,3.85,p,2764596);for(let g=0;g<5;g++)e.box(2.56,2.4,.04,0,2.6,p-2+g*1,0)}}else e.box(2.6,.3,8,0,1.55,0,5917242);else if(s==="timber"){r=13.9,o(r),e.box(i,.3,r-.4,0,1.3,0,4866104);for(const u of[-1,1])e.box(.12,1.6,r-.6,u*(i/2-.1),2.2,0,3813416);for(let u=0;u<3;u++)for(let d=0;d<5;d++){const p=-r/2+1.2+d*((r-2.4)/4);e.cyl(.22,.22,12,7,-.75+u*.5,1.65+u*.42,p,9071176,Math.PI/2,0,0)}}else if(s==="boxcar"){r=14.2,o(r),e.box(i,2.8,r-.5,0,2.4,0,6965818),e.box(i-.05,.12,r-.6,0,3.82,0,3813416);for(const u of[-1,1])e.box(.06,2.5,3.2,u*(i/2+.02),2.35,0,5914418),e.box(.06,.08,3,u*(i/2+.03),2.35,0,9071189)}const c=e.build(ae.body);t.add(c),n.geos.length&&t.add(n.build(ae.glass));const l=[];ln(l,a,[-.95,.95]),ln(l,-a,[-.95,.95]);const h=Xi(l);return t.add(h),t.userData={length:r,wheels:h,pantographs:[],type:s},t}function _r(s,t){const e=new jt,n=new pe,i=new pe,r=t.body,a=t.accent,o=24.5,c=o/2,l=3.08,h=s==="head",u=s==="motor",d=h?[[-c,1],[-c,3.6],[-c+.25,4],[-c+.9,4.2],[c-2.2,4.2],[c-1,4.1],[c-.25,3.75],[c,2.75],[c,1]]:[[-c,1],[-c,3.6],[-c+.25,4],[-c+.9,4.2],[c-.9,4.2],[c-.25,4],[c,3.6],[c,1]];n.profile(d,l,r),n.box(l-.1,.5,o-1,0,.86,0,2304045);for(const M of[-1,1])n.box(.04,.22,o-.4,M*(l/2+.014),2.38,0,a),n.box(.035,.07,o-.4,M*(l/2+.016),2.2,0,3027768);for(const M of[-1,1]){for(let w=0;w<8;w++){const E=-c+3+w*((o-6.2)/7);i.box(.035,.78,1.2,M*(l/2+.016),3.42,E,661024),n.box(.05,.94,1.36,M*(l/2+.004),3.42,E,2567218)}for(const w of[-c+2,c-2])n.box(.06,2.3,1.4,M*(l/2+.01),2.2,w,2896183),i.box(.04,.62,1,M*(l/2+.02),3.25,w,661024),n.box(.07,.1,.3,M*(l/2+.03),2.2,w+.45,12173511)}if(h){i.box(2.5,.95,.06,0,3.5,c-.2,529437,-.28,0,0),n.box(2.7,.1,.3,0,4.06,c-.55,2238252),n.box(2.4,.32,.1,0,2.78,c+.01,2238252),n.box(1.5,.26,.08,0,3.98,c-.64,1053720);for(const M of[-1,1])n.box(.55,.12,.08,M*.75,2.05,c+.02,1711650);Ms(n,c+.1,l)}n.box(1.1,2.1,.4,0,2.4,-c-.1,1711650),n.box(1.9,.12,o-3,0,4.22,0,7304571),n.box(.9,.3,2,0,4.32,-3,5528160),u&&n.box(1,.28,2,0,4.31,3,5528160),on(n,c-4.2,.46,[-1.3,1.3],2238252),on(n,-c+4.2,.46,[-1.3,1.3],2238252);const p=n.build(ae.body),g=i.build(ae.glass);e.add(p,g);const x=[];for(const M of[-1,1])for(const w of[-c+2,c-2]){const E=new pe;E.box(.07,2.24,1.34,0,0,0,2896183),E.box(.02,.6,.95,M*.045,.92,0,529437),E.box(.03,.05,.26,M*.05,-.02,.38,12173511);const _=E.build(ae.body);_.position.set(M*(l/2+.035),2.18,w),e.add(_),x.push({mesh:_,baseZ:w,dir:w>0?1:-1})}const m=[];ln(m,c-4.2,[-1.3,1.3]),ln(m,-c+4.2,[-1.3,1.3]);const f=Xi(m);e.add(f);let v=null;if(u&&(v=Gr(3159612,1),v.position.set(0,4.25,3),e.add(v)),h){const M=new Or(16773583,0,360,.44,.55,1.2);M.position.set(0,3.6,c-.2),M.target.position.set(0,.4,c+70),e.add(M,M.target),e.userData.spotLights=[M]}let T=[];return h&&(T=vs(e,[{x:-.8,y:2.05,z:c+.06,r:.12},{x:.8,y:2.05,z:c+.06,r:.12}])),e.userData={length:o,wheels:f,pantographs:v?[v]:[],cabZ:c-2.2,cabType:h?"ed9m":null,axles:4,type:s,doors:x,headLights:T,bodyMesh:p,glassMesh:g},e}function Ah(s,t){switch(s){case"ep1m":return vc(t);case"vl80":return Cg(t);case"es5k":return Pg(t);case"ed9m":return _r("head",t);default:return vc(t)}}function Rh(s,t){return s==="head"?_r("head",t):s==="motor"?_r("motor",t):s==="trailer"?_r("trailer",t):["plackart","coupe","sv","double","restaurant","baggage"].includes(s)?Ig(s,t):Dg(s)}function ba(s,t,e=!1){const n=s.userData;for(const i of n.headLights||[])i.emissiveIntensity=t?e?5:2.6:0;for(const i of n.spotLights||[]){const r=!!(t&&e);i.visible=r,i.intensity=r?2.2:0}}function yc(s,t){const e=s.userData.data;if(!(!e||!e.length)){xc.set(t,0,0),gc.setFromEuler(xc);for(let n=0;n<e.length;n++){const i=e[n];_c.set(i.x,i.y,i.z),Lr.compose(_c,gc,Rg),s.setMatrixAt(n,Lr)}s.instanceMatrix.needsUpdate=!0}}function Ch(s,t){const e=s.userData.wheels;if(e){if(e.isInstancedMesh)yc(e,t);else if(Array.isArray(e))for(const n of e)n.isInstancedMesh?yc(n,t):n&&n.userData&&Ch(n,t)}}const or=160;function Ng(s,t,e,n="#e8eef4",i="#e01f2d"){const r=document.createElement("canvas");r.width=r.height=or;const a=r.getContext("2d"),o=new Vi(r);o.colorSpace=Pe,o.anisotropy=4;const c=new yn({map:o,transparent:!1}),l=new It(new Ss(.135,24),c);let h=null;function u(d){if(d=Math.max(0,Math.min(t,d)),h!==null&&Math.abs(d-h)<t*.002)return;h=d;const p=or/2,g=p-12;a.clearRect(0,0,or,or),a.fillStyle="#0c1116",a.beginPath(),a.arc(p,p,g+9,0,Math.PI*2),a.fill(),a.strokeStyle="#39424c",a.lineWidth=3,a.stroke(),a.beginPath(),a.arc(p,p,g,0,Math.PI*2),a.fillStyle="#12181f",a.fill();for(let m=0;m<=10;m++){const f=Math.PI*.75+m/10*Math.PI*1.5,v=m%5===0?g-18:g-11;a.strokeStyle=m>=8?i:"#9aa5b0",a.lineWidth=m%5===0?4:2,a.beginPath(),a.moveTo(p+Math.cos(f)*v,p+Math.sin(f)*v),a.lineTo(p+Math.cos(f)*(g-2),p+Math.sin(f)*(g-2)),a.stroke()}a.fillStyle="#c9d3dc",a.font="bold 14px Arial",a.textAlign="center",a.textBaseline="middle";for(let m=2;m<=8;m+=2){const f=Math.PI*.75+m/10*Math.PI*1.5;a.fillText(String(Math.round(t*m/10)),p+Math.cos(f)*(g-32),p+Math.sin(f)*(g-32))}const x=Math.PI*.75+d/t*Math.PI*1.5;a.strokeStyle="#ff5a4a",a.lineWidth=3,a.shadowColor="#ff5a4a",a.shadowBlur=8,a.beginPath(),a.moveTo(p-Math.cos(x)*8,p-Math.sin(x)*8),a.lineTo(p+Math.cos(x)*(g-22),p+Math.sin(x)*(g-22)),a.stroke(),a.shadowBlur=0,a.beginPath(),a.arc(p,p,7,0,Math.PI*2),a.fillStyle="#d8e0e8",a.fill(),a.fillStyle=n,a.font="bold 12px Arial",a.fillText(s,p,p+26),a.fillStyle="#f2c65a",a.font="bold 19px Arial",a.fillText(String(Math.round(d)),p,p+46),a.fillStyle="#7b8794",a.font="bold 10px Arial",a.fillText(e,p,p+61),o.needsUpdate=!0}return u(0),{mesh:l,draw:u}}function wa(s=512,t=256){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d"),i=new Vi(e);i.colorSpace=Pe;const r=new yn({map:i}),a=new It(new Ye(.56,.28),r);let o="";function c(l){const h=JSON.stringify(l);h!==o&&(o=h,n.fillStyle="#050b10",n.fillRect(0,0,s,t),n.strokeStyle="#1e3b4a",n.lineWidth=3,n.strokeRect(3,3,s-6,t-6),n.fillStyle="#7fd7ff",n.font="bold 22px monospace",n.fillText("МАШИНИСТ · "+(l.loco||""),22,38),n.fillStyle="#dff3ff",n.font="bold 78px monospace",n.fillText(String(Math.round(l.speed||0)).padStart(3," "),22,128),n.fillStyle="#7fd7ff",n.font="bold 20px monospace",n.fillText("км/ч",200,124),n.font="18px monospace",n.fillStyle=l.signal==="red"?"#ff5a5a":l.signal==="yellow"?"#ffc94a":"#5aff9a",n.fillText("СИГНАЛ: "+(l.signal==="red"?"КРАСНЫЙ":l.signal==="yellow"?"ЖЁЛТЫЙ":"ЗЕЛЁНЫЙ"),300,58),n.fillStyle="#9fb4c4",n.fillText("СЛЕД.: "+(l.next||"—"),22,178),n.fillText("ДО СТ.: "+(l.dist||"—"),22,208),n.fillStyle="#f2c65a",n.fillText("ТЯГА "+Math.round((l.throttle||0)*100)+"%",300,178),n.fillText("ТОРМ "+Math.round((l.brake||0)*100)+"%",300,208),n.fillStyle="#55707f",n.font="16px monospace",n.fillText(l.clock||"",22,238),n.textAlign="right",n.fillText(l.km||"",s-22,238),n.textAlign="left",i.needsUpdate=!0)}return{mesh:a,draw:c}}function Ug(s,t=256,e=64,n="#e8eef4",i="transparent"){const r=document.createElement("canvas");r.width=t,r.height=e;const a=r.getContext("2d");i!=="transparent"&&(a.fillStyle=i,a.fillRect(0,0,t,e)),a.fillStyle=n,a.font=`bold ${Math.floor(e*.55)}px Arial`,a.textAlign="center",a.textBaseline="middle",a.fillText(s,t/2,e/2);const o=new Vi(r);return o.colorSpace=Pe,o}const bc={ep1m:{wall:3813162,console:2367003,dash:3156004,floor:2038553,seat:3154718,trim:6181443,lever:14275268},vl80:{wall:9408641,console:3422512,dash:4474427,floor:2829094,seat:4864556,trim:9078388,lever:14735560},es5k:{wall:3949129,console:2238252,dash:2764854,floor:1843236,seat:2764856,trim:5923693,lever:14212578},ed9m:{wall:8420724,console:3093560,dash:3817541,floor:2369322,seat:3814448,trim:8486515,lever:14212578}};function Fg(s="ep1m",t=null){const e=bc[s]||bc.ep1m,n=new jt,i=new pe,r=new pe,a=[],o=[],c=[],l=2.94,h=2.06,u=4.24,d=1.82,p=-1.55;i.box(l,.12,d-p,0,h,(d+p)/2,e.floor),i.box(l,.1,d-p,0,u,(d+p)/2,e.wall),i.box(l+.1,.5,.16,0,2.4,d,e.wall),i.box(l+.1,.14,.16,0,4.12,d,2761760),i.box(l,2.2,.14,0,3.2,p,e.wall),i.box(.9,1.9,.05,.7,3.05,p+.06,1843236);for(const Z of[-1,1]){const nt=Z*l/2;i.box(.16,.98,d-p,nt,2.55,(d+p)/2,e.wall),i.box(.16,.18,d-p,nt,4.15,(d+p)/2,e.wall),i.box(.16,1.02,1.2,nt,3.55,-.95,e.wall),i.box(.16,1.02,.67,nt,3.55,1.485,e.wall);const _t=Z*(l/2+.01);i.box(.06,.07,1.62,_t,4.06,.4,e.trim),i.box(.06,.07,1.62,_t,3.03,.4,e.trim),i.box(.06,1.1,.07,_t,3.55,-.35,e.trim),i.box(.06,1.1,.07,_t,3.55,1.15,e.trim),r.box(.035,.96,1.45,Z*(l/2+.01),3.55,.4,9418956)}i.box(l-.06,.18,.62,0,3.02,d-.35,e.dash),i.box(l-.1,.55,.75,0,2.75,d-.45,e.console),i.box(l-.16,.4,.5,0,2.45,d-.7,e.console),i.box(l-.2,.12,.4,0,2.24,.4,e.dash),i.box(.7,.8,1.1,0,2.5,.55,e.console),i.box(l-.1,.06,.1,0,4.02,d-.02,e.trim),i.box(.05,1,.08,0,3.54,d-.02,1973275);for(const Z of[-1,1])r.box(1.26,.96,.025,Z*.69,3.55,d-.03,9418956);i.box(l-.32,.25,.07,0,3.215,d-.045,1316892),i.box(l-.28,.035,.12,0,3.355,d-.05,856083),i.box(2.3,.035,.2,0,4.035,d-.15,1843236,-.25,0,0);const g=s==="es5k"?[["U КС",4e3,"В"],["I ТЯГИ",1500,"А"],["ТМ",10,"кгс/см²"]]:s==="ed9m"?[["СКОРОСТЬ",160,"км/ч"],["ТМ",10,"кгс/см²"],["U КС",4e3,"В"]]:[["СКОРОСТЬ",160,"км/ч"],["ТМ",10,"кгс/см²"],["РК",12,"кгс/см²"],["I ТЯГИ",1500,"А"],["U КС",4e3,"В"],["U ТЭД",2e3,"В"]],x=g.length,m=.38,f=x>3?.74:.88,v=x>3?[.17,-.51,-.17,.51,.85,-.85]:[.5,0,-.5];if(g.forEach(([Z,nt,_t],Kt)=>{const bt=Ng(Z,nt,_t);bt.mesh.position.set(m+v[Kt],3.22,d-.1),bt.mesh.rotation.y=Math.PI,bt.mesh.scale.setScalar(f),n.add(bt.mesh),o.push(bt)}),s==="es5k"||s==="ed9m"){const Z=wa();Z.mesh.position.set(1.16,3.25,1.7),Z.mesh.rotation.order="YXZ",Z.mesh.rotation.set(-.22,Math.PI,0),Z.mesh.scale.setScalar(.46),n.add(Z.mesh),c.push(Z);const nt=wa(512,256);nt.mesh.position.set(-.38,3.25,1.7),nt.mesh.rotation.order="YXZ",nt.mesh.rotation.set(-.22,Math.PI,0),nt.mesh.scale.setScalar(.46),n.add(nt.mesh),c.push(nt)}function T(Z,nt,_t,Kt,bt,Ht=.22){const zt=new jt;zt.position.set(Z,3.11,nt);const Gt=new It(new le(.034,Ht,.034),new Bt({color:10134445,metalness:.8,roughness:.3}));Gt.position.y=Ht/2;const _e=new It(new ys(.036,12,10),new Bt({color:_t,metalness:.25,roughness:.4}));_e.position.y=Ht,zt.add(Gt,_e),zt.rotation.x=-.45,n.add(zt);const he=new It(new le(.15,Ht+.12,.15),new yn({visible:!1}));return he.position.y=Ht/2,zt.add(he),he.userData.interactive={action:Kt,name:bt,type:"lever"},a.push(he),{pivot:zt,knob:_e,hit:he,set(Ie){zt.rotation.x=-.7+Ie*1.1}}}const M=T(1.08,1.48,2829099,"throttle","Контроллер тяги"),w=T(.8,1.48,14170682,"brake","Кран машиниста");M.set(0),w.set(0);const E=new jt;E.position.set(.5,3.135,1.45);const _=new It(new Ur(.08,.014,8,20),new Bt({color:3159612,metalness:.8,roughness:.3}));_.rotation.x=Math.PI/2,E.add(_);for(let Z=0;Z<3;Z++){const nt=new It(new le(.016,.012,.15),new Bt({color:5660004}));nt.rotation.y=Z*Math.PI/3,nt.position.y=.012,E.add(nt)}const y=new It(new Ke(.022,.022,.03,10),new Bt({color:1843236,metalness:.7,roughness:.35}));E.add(y),n.add(E);const R=new It(new Ke(.14,.14,.1,12),new yn({visible:!1}));R.position.copy(E.position),n.add(R),R.userData.interactive={action:"reverser",name:"Реверсор",type:"wheel"},a.push(R);const P=[["ФАРА","lights",.24,3.155,1.36,3111498],["ГУДОК","horn",.06,3.155,1.36,11553327],["ДВОРНИКИ","wipers",-.12,3.155,1.36,3103354],["ПАНТОГРАФ","pantograph",.24,3.155,1.54,8022575],["СВЕТ КАБ.","cablight",.06,3.155,1.54,6969914],["РАДИО","radio",-.12,3.155,1.54,4868698]],C={};for(const[Z,nt,_t,Kt,bt,Ht]of P){const zt=new It(new le(.16,.05,.1),new Bt({color:Ht,emissive:Ht,emissiveIntensity:.15,roughness:.5,side:rn}));zt.position.set(_t,Kt,bt),zt.rotation.x=-.55,zt.userData.interactive={action:nt,name:Z,type:"button"},n.add(zt),a.push(zt),C[nt]=zt;const Gt=new It(new Ye(.13,.032),new yn({map:Ug(Z,128,32,"#ffffff","rgba(0,0,0,0.35)"),transparent:!0,side:rn}));Gt.position.set(_t,Kt+.023,bt-.014),Gt.rotation.set(-Math.PI/2-.55,0,Math.PI),n.add(Gt)}i.box(.16,.32,.52,-1.36,3.34,.5,2830390),i.box(.02,.12,.34,-1.27,3.36,.5,1714738);const D=wa(256,128);D.mesh.scale.setScalar(.42),D.mesh.rotation.order="YXZ",D.mesh.rotation.set(0,Math.PI/2,0),D.mesh.position.set(-1.268,3.34,.5),n.add(D.mesh);function z(Z){i.box(.55,.12,.5,Z,2.42,-.3,e.seat),i.box(.55,.6,.12,Z,2.72,-.55,e.seat,-.12,0,0),i.box(.36,.2,.12,Z,3.1,-.6,e.seat,-.12,0,0),i.box(.08,.35,.5,Z,2.22,-.3,2764339)}z(.55),z(-.75);const L=new Bt({color:16774872,emissive:16773312,emissiveIntensity:1.2}),B=new It(new le(.7,.04,.35),L);B.position.set(0,4.19,.1),n.add(B);const q=new us(16770744,0,5.5,1.6);q.position.set(0,4.1,0),q.visible=!1,n.add(q);const k=new us(16770758,6,8,1.4);k.position.set(0,4.02,.25),n.add(k);const it=new us(10471144,2.4,4,1.5);it.position.set(0,3.35,1.2),n.add(it);const G=[];for(const Z of[-1,1]){const nt=new jt;nt.position.set(Z*.35,3.08,d-.01);const _t=new It(new le(.025,.02,.85),new Bt({color:1185048}));_t.position.z=.42,nt.add(_t);const Kt=new It(new le(.02,.06,.7),new Bt({color:658446}));Kt.position.set(0,0,.42),nt.add(Kt),nt.rotation.y=Z*.5,n.add(nt),G.push(nt)}i.box(.1,.24,.1,-1.3,2.95,1.3,1975080),i.cyl(.03,.03,.5,6,-1.32,3.2,1.35,5594211),i.box(.14,.05,.14,-1.32,3.45,1.35,1975080);const O=i.build(ae.matte);n.add(O);const K=r.build(new Bt({color:1714741,roughness:.05,metalness:.6,transparent:!0,opacity:.18,side:rn}));n.add(K);const st=new U(.38,3.6,.5);let St=!1,X=0,tt=!1;return{group:n,eye:st,interactables:a,gauges:o,throttle:M,brake:w,buttons:C,radioScreen:D,setWipers(Z){St=Z},setCabLight(Z){tt=Z,L.emissiveIntensity=Z?2.2:.15,q.visible=!!Z,q.intensity=Z?22:0},setButton(Z,nt){const _t=C[Z];_t&&(_t.material.emissiveIntensity=nt?1.6:.15)},setThrottle(Z){M.set(Z)},setBrake(Z){w.set(Z)},setReverser(Z){E.rotation.y=Z*.9},update(Z,nt){X+=nt*(St?4.5:0);const _t=Math.sin(X)*.85;G[0].rotation.y=.55+_t,G[1].rotation.y=-.55-_t;const Kt=[Z.speed,Z.brakePipe,Z.mainRes,Z.current,Z.voltage,Z.motorVoltage];o.forEach((Ht,zt)=>Ht.draw(Kt[zt]??0));const bt={speed:Z.speed,next:Z.next,dist:Z.dist,signal:Z.signal,throttle:Z.throttle,brake:Z.brake,clock:Z.clock,km:Z.km,loco:Z.loco};for(const Ht of c)Ht.draw(bt);D.draw({...bt,loco:"РАДИО"})},get cabLightOn(){return tt}}}const Og=new U;function Bg(s){const t=s.locoKind,e=Dn[t],n=ds[s.livery]||ds.rzd;let i=s.cars||[];return i.length||(t==="ed9m"?i=["motor","trailer","trailer","motor","head"]:t==="ep1m"?i=["plackart","coupe","coupe","plackart","sv","restaurant","coupe","plackart","plackart","coupe","plackart","plackart"]:i=["gondola","gondola","tank","platform","gondola","boxcar","container","gondola","timber","gondola"]),{locoKind:t,locoDef:e,livery:n,cars:i}}class Ph{constructor(t,e,n={}){this.line=t,this.config=e,this.isPlayer=!!n.isPlayer;const{locoKind:i,locoDef:r,livery:a,cars:o}=Bg(e);this.locoKind=i,this.locoDef=r,this.livery=a,this.carKinds=o,this.dir=e.dir??1,this.s=e.s??0,this.side=n.side??1,this.speed=0,this.throttle=0,this.brake=0,this.brakeApplied=0,this.reverser=1,this.pantograph=1,this.pantographT=1,this.lightsOn=n.lightsOn??!0,this.doorsOpen=0,this.doorsTarget=0,this.wheelAngle=0,this.swayT=Math.random()*10,this.odometer=0,this.cab=null,this.removed=!1,this.group=new jt,this.group.matrixAutoUpdate=!1,this.cars=[],this.locoGroup=Ah(i,a),this.locoLen=this.locoGroup.userData.length,this.group.add(this.locoGroup),this.cars.push({group:this.locoGroup,len:this.locoLen,flip:!1,offset:0,roll:0,isLoco:!0,index:0});let c=this.locoLen,l=r.mass,h=1;for(const u of o){const d=Rh(u,a),p=d.userData.length,g=i==="ed9m"&&u==="head";this.group.add(d),this.cars.push({group:d,len:p,flip:g,offset:c,roll:0,isLoco:!1,index:h++,kind:u}),c+=p,l+=u==="head"||u==="motor"||u==="trailer"?44e3:rg[u]?.mass||55e3,(u==="gondola"||u==="tank"||u==="boxcar"||u==="platform"||u==="container"||u==="timber")&&(l+=6e4)}if(this.totalLength=c,this.carCount=o.length,this.mass=l,this.driveAxles=i==="ed9m"?8:r.axles,this.maxSpeed=r.maxSpeed/3.6,this.power=r.power*1e3,this.maxTractive=i==="ep1m"?24e4:i==="ed9m"?18e4:42e4,this.brakeCoef=.105,this.isPlayer){const u=this.locoGroup.userData.cabType||"ep1m";this.cab=Fg(u,a),this.cab.group.position.z=this.locoGroup.userData.cabZ,this.locoGroup.add(this.cab.group),this.cab.setPantographUI?.(this.pantograph)}this.wheelGroups=[this.locoGroup,...this.cars.slice(1).map(u=>u.group)],this.pantographGroups=[];for(const u of this.wheelGroups)u.userData.pantographs&&u.userData.pantographs.length&&this.pantographGroups.push({group:u,pantos:u.userData.pantographs}),Array.isArray(u.userData.wheels);this.pantos=[];for(const u of this.wheelGroups)if(u.userData.pantographs)for(const d of u.userData.pantographs)this.pantos.push(d);ba(this.locoGroup,this.lightsOn,!1),this.setPantograph(this.pantograph),this._tmpP={}}get speedKmh(){return Math.abs(this.speed)*3.6}updatePhysics(t,e,n,i=!1){const r=Math.abs(this.speed),a=Lt(this.throttle,0,1),o=Lt(this.brake,0,1),c=.45+this.totalLength/420,l=.75+this.totalLength/300;this.brakeApplied<o?this.brakeApplied=Math.min(o,this.brakeApplied+t/c):this.brakeApplied=Math.max(o,this.brakeApplied-t/l);let h=0;if(a>.01&&o<.04&&this.cab?.pantographOff!==!0){const T=this.maxTractive*(.35+.65*a),M=this.power*a/Math.max(r,2.2);h=Math.min(T,M)*this.reverser}const u=1.6+.035*r+55e-5*r*r;let d=this.mass*9.81*u/1e3;d+=this.mass*9.81*.004*Math.min(1,n*600);let p=-this.mass*9.81*e;const g=this.brakeApplied*this.mass*9.81*this.brakeCoef;Math.sign(this.speed)||this.reverser;let x=h-d*Math.sign(this.speed||this.reverser)+p;g>0&&Math.abs(this.speed)>.02&&(x-=g*Math.sign(this.speed));const m=(o>.02||i)&&Math.abs(this.speed)<.3;let f=x/this.mass;Math.abs(this.speed)<.05&&Math.abs(h)<d*.9+Math.abs(p)*.95&&o<.02&&(f=0);let v=this.speed+f*t;return Math.sign(v)!==Math.sign(this.speed)&&this.speed!==0&&(o>.02||i||Math.abs(h)<1)&&(v=0),Math.abs(v)>this.maxSpeed&&(v=Math.sign(v)*this.maxSpeed),m&&(v=0),this.speed=v,this.s+=this.dir*this.speed*t,this.s=Lt(this.s,0,this.line.totalLength),this.odometer+=Math.abs(this.speed)*t,this.tractionForce=h,{traction:h,res:d,gradeF:p,brakeF:g}}setPantograph(t){this.pantograph=t,this._pantoTarget=t}setDoors(t){this.doorsTarget=t?1:0}updateVisual(t,e,n,i=null){const r=this.line;if(this.pantographT!==this._pantoTarget){this.pantographT=ee(this.pantographT,this._pantoTarget,Lt(t*1.6,0,1));for(const h of this.pantos)h.userData.setRaise(this.pantographT)}this.doorsOpen=ee(this.doorsOpen,this.doorsTarget,Lt(t*4,0,1));for(const h of this.cars)if(h.group.userData.doors)for(const u of h.group.userData.doors)u.mesh.position.z=u.baseZ+u.dir*this.doorsOpen*1.15;this.wheelAngle+=this.speed*t/.46;for(const h of this.wheelGroups)Ch(h,this.wheelAngle);this._lightsDirty&&(this._lightsDirty=!1,ba(this.locoGroup,this.lightsOn,n)),this._lightsNight!==n&&this.lightsOn&&(this._lightsNight=n,ba(this.locoGroup,this.lightsOn,n));const a=this.dir,o=2.05*a*this.side,c=this._tmpP,l=Math.abs(this.speed);this.swayT+=t;for(const h of this.cars){const u=this.s-a*(h.offset+h.len/2),d=r.sample(Lt(u,0,r.totalLength),c),p=-d.tz,g=d.tx,x=h.group;x.position.set(d.x+p*o,d.y,d.z+g*o);const m=Math.atan2(d.tx*a,d.tz*a);Lt(-l*l*(d.tx*c.tx+0)*0,-.03,.03);const f=Lt(d.curv*l*l*.018*a,-.045,.045)+Math.sin(this.swayT*2.2+h.index*.7)*.0022*Math.min(1,l/15);x.rotation.set(0,m+(h.flip?Math.PI:0),-f*1,"YXZ"),x.updateMatrix(),x.position.y+=Math.sin(this.swayT*3.1+h.index)*.006*Math.min(1,l/20)}this.group.updateMatrixWorld(!0)}getCabEye(t=Og){return this.cab?(t.copy(this.cab.eye),this.cab.group.localToWorld(t),t):t.set(0,0,0)}getHeading(){const t=this.line.sample(this.s,this._tmpP);return Math.atan2(t.tx*this.dir,t.tz*this.dir)}headPosition(t=new U){const e=this.line.sample(this.s,this._tmpP),n=2.05*this.dir*this.side;return t.set(e.x+-e.tz*n,e.y,e.z+e.tx*n)}dispose(t){t.remove(this.group),this.group.traverse(e=>{e.geometry&&e.geometry.dispose()}),this.removed=!0}}const wc=["rzd","red","grey","blue","green"];class zg{constructor(t,e,n={}){this.scene=t,this.line=e,this.quality=n.quality||"medium",this.rnd=kr(424242+(n.seed||0)),this.ais=[],this.maxAI={low:3,medium:4,high:5,ultra:6}[this.quality]||4,this.oncomingTimer=2,this.sameDirTimer=12,this.emu=null,this.emuEnabled=n.emuEnabled!==!1,this.audio=n.audio||null,this.onHorn=n.onHorn||null,this.stations=e.stations,this.emuStations=this.stations.filter(i=>i.s>=this.stations[0].s-1&&i.def.id!=="vykhodnoy"&&i.def.id!=="magnetity"&&i.def.id!=="loparskaya"&&i.s<=this.stations[fn.kandalaksha].s+5),this.emuMinS=this.stations[0].s,this.emuMaxS=this.stations[fn.kandalaksha].s,this.hornCooldown=0,this.emuHomeDir=1}_carSet(t){const e=this.rnd;if(t==="freight"){const a={low:8,medium:12,high:16,ultra:20}[this.quality]||12,o=["gondola","gondola","gondola","tank","tank","platform","container","boxcar","timber","gondola"],c=[];for(let l=0;l<a;l++)c.push(o[Math.floor(e()*o.length)]);return{loco:e()<.5?"vl80":"es5k",livery:e()<.5?"green":"grey",cars:c}}const n=Math.max(4,Math.min(12,Math.round(({low:6,medium:8,high:10,ultra:12}[this.quality]||8)+(e()-.5)*2))),i=["plackart","plackart","plackart","coupe","coupe","sv","restaurant","plackart","double"],r=[];for(let a=0;a<n;a++)a===Math.floor(n/2)&&e()<.6?r.push("restaurant"):r.push(i[Math.floor(e()*i.length)]);return{loco:"ep1m",livery:e()<.7?"red":wc[Math.floor(e()*wc.length)],cars:r}}_stopsFor(t,e,n,i=9e4){const r=[];for(const a of this.stations){const o=(a.s-t)*e;o<400||o>i||n==="passenger"&&a.def.tier>2||r.push(a)}return r.sort((a,o)=>(a.s-t)*e-(o.s-t)*e),r}_createAI({kind:t,s:e,dir:n,cruise:i,livery:r,loco:a,cars:o,stops:c,emu:l=!1,maxDist:h=9e4,isPlayerDir:u=1}){const d=this.line,p=l?{locoKind:"ed9m",livery:r||"emu",cars:o||null,dir:n,s:e}:{locoKind:a,livery:r||"red",cars:o,dir:n,s:e},g=new Ph(d,p,{isPlayer:!1,side:1,lightsOn:!0});this.scene.add(g.group);const x={train:g,kind:t,dir:n,cruise:i||22,stops:c||[],stopIdx:0,state:"moving",dwell:0,speed:0,emu:l,age:0,hornDone:!1,lastHorn:0,name:"",active:!0,routeMin:0,routeMax:d.totalLength,reversing:!1};return c&&c.length&&(x.stopIdx=0),g.s=Lt(e,0,d.totalLength),this.ais.push(x),x}_spawnOncoming(t,e){const n=this.line,i=t+e*(2500+this.rnd()*1400);if(i<300||i>n.totalLength-300)return null;const r=-e;for(const c of this.ais)if(Math.abs(c.train.s-i)<500&&c.dir===r)return null;const a=this.rnd();if(i>this.emuMinS+100&&i<this.emuMaxS-100&&a<.22&&this.emuEnabled)return null;if(a<.48){const c=this._carSet("passenger"),l=this._stopsFor(i,r,"passenger");return this._createAI({kind:"passenger",s:i,dir:r,cruise:21+this.rnd()*6,livery:c.livery,loco:c.loco,cars:c.cars,stops:l,isPlayerDir:e})}else{const c=this._carSet("freight");return this._createAI({kind:"freight",s:i,dir:r,cruise:14+this.rnd()*6,livery:c.livery,loco:c.loco,cars:c.cars,stops:[],isPlayerDir:e})}}_spawnSameDir(t,e){const n=this.line,i=t+e*(1700+this.rnd()*1600);if(i<300||i>n.totalLength-300)return null;for(const a of this.ais)if(Math.abs(a.train.s-i)<600&&a.dir===e)return null;if(this.rnd()<.55){const a=this._carSet("passenger"),o=this._stopsFor(i,e,"passenger");return this._createAI({kind:"passenger",s:i,dir:e,cruise:18+this.rnd()*5,livery:a.livery,loco:a.loco,cars:a.cars,stops:o})}else{const a=this._carSet("freight");return this._createAI({kind:"freight",s:i,dir:e,cruise:13+this.rnd()*6,livery:a.livery,loco:a.loco,cars:a.cars,stops:[]})}}_createEMU(t,e){if(!this.emuEnabled)return;this.line;const i=({low:4,medium:6,high:6,ultra:6}[this.quality]||4)>=6?["motor","trailer","trailer","motor","head"]:["motor","motor","head"];let r,a;const o=this.emuMinS+300,c=this.emuMaxS-300;t>c-1e3?(r=-1,a=c-200):e>0?(r=-1,a=Math.min(c,Math.max(o,t+3200)),a-t<500&&(r=1,a=Math.min(c,t+3600))):(r=1,a=Math.max(o,Math.min(c,t-3200)),t-a<500&&(r=-1,a=Math.max(o,t-3600)));const l=this.emuStations.filter(g=>(g.s-a)*r>150).sort((g,x)=>(g.s-a)*r-(x.s-a)*r),h=this._createAI({kind:"emu",s:a,dir:r,cruise:19+this.rnd()*3,cars:i,stops:l,emu:!0,livery:"emu"});if(!h)return;h.routeMin=this.emuMinS,h.routeMax=this.emuMaxS,h.name="ЭД9М",h.dwellBase=9;const u=this.emuStations[this.emuStations.length-1],d=this.emuStations[0],p=r>0?u:d;return(p.s-a)*r>0&&!h.stops.includes(p)&&h.stops.push(p),this.emu=h,h}_emuReverse(t){this.line;const e=t.train,n=t.dir,i=e.s-n*e.totalLength;e.s=Lt(i,t.routeMin,t.routeMax),e.dir=-n,e.dir=-n,t.dir=-n,t.state="moving",t.dwell=0;let r=this.emuStations.filter(o=>(o.s-e.s)*t.dir>200);r.sort((o,c)=>(o.s-e.s)*t.dir-(c.s-e.s)*t.dir);const a=t.dir>0?this.emuStations[this.emuStations.length-1]:this.emuStations[0];r=r.filter(o=>o.def.id!==a.def.id),r.push(a),t.stops=r,t.stopIdx=0,t.dwellBase=9}update(t,e,n,i,r){const a=this.line;if(this.emuEnabled){const l=e>this.emuMinS-3e3&&e<this.emuMaxS+4500,h=i&&i.locoKind==="ed9m"&&e<this.emuMaxS+2e3;if(this.emu===null&&l&&!h&&r>4&&this._createEMU(e,n),this.emu){const u=this.emu,d=Math.abs(u.train.s-e);(!l||d>35e3||h&&d<800)&&(this._removeAI(u),this.emu=null)}}this.oncomingTimer-=t,this.sameDirTimer-=t;const o=this.ais.filter(l=>l.dir===n&&!l.emu).length,c=this.ais.filter(l=>!l.emu).length;if(this.oncomingTimer<=0&&c<this.maxAI){const l=this._spawnOncoming(e,n);this.oncomingTimer=l?16+this.rnd()*22:5}if(this.sameDirTimer<=0&&o<1&&c<this.maxAI){const l=this._spawnSameDir(e,n);this.sameDirTimer=l?35+this.rnd()*40:10}for(let l=this.ais.length-1;l>=0;l--){const h=this.ais[l],u=h.train;h.age+=t;const d=(u.s-e)*n;let p=!1;if(h.emu||((d<-2600||d>6500||h.age>420)&&(p=!0),h.dir===-n&&d<-2200&&(p=!0)),p){this._removeAI(h);continue}if(h.state==="dwelling")h.dwell-=t,h.speed=0,h.dwell<=.1&&(u.setDoors(!1),h.state="moving",h.stopIdx<h.stops.length&&Math.abs(h.stops[h.stopIdx].s-u.s)<12&&h.stopIdx++,h.emu&&(Math.abs(u.s-h.routeMin)<20||Math.abs(u.s-h.routeMax)<20)&&h.dwell<=.09&&this._emuReverse(h));else{const g=h.stopIdx<h.stops.length?h.stops[h.stopIdx]:null;let x=1/0;g&&(x=(g.s-u.s)*h.dir),g&&x<-80&&h.stopIdx++;const m=a.speedLimitAt(u.s)/3.6;let f=Math.min(h.cruise,m*.92);h.kind==="freight"&&(f=Math.min(f,m*.8));let v=f;const T=h.kind==="freight"?.32:.5;if(g&&x<900&&x>0){const w=Math.sqrt(2*T*Math.max(0,x-1.5));v=Math.min(v,w)}Number.isFinite(x)||(v=f);let M=1/0;h.dir===n&&d>0&&(M=Math.min(M,900));for(const w of this.ais){if(w===h||w.dir!==h.dir)continue;const E=(w.train.s-u.s)*h.dir;E>0&&E<1200&&(M=Math.min(M,E))}if(M<1/0){const w=Math.sqrt(1*Math.max(0,M-320));w<v&&(v=Math.max(0,w))}if(u.s<=a.totalLength-10&&u.s>=10){const w=h.kind==="freight"?.26:.42;u.speed<v?h.speed=Math.min(v,h.speed+w*t):h.speed=Math.max(v,h.speed-T*1.35*t)}else h.speed=0;if(u.s+=h.dir*h.speed*t,u.s=Lt(u.s,0,a.totalLength),u.speed=h.speed,g&&x<=2.2&&h.speed<.45){h.state="dwelling",h.speed=0,u.speed=0,u.s=g.s;const w=g.def.tier<=2;h.dwell=h.emu?g.def.id==="kandalaksha"||g.def.id==="murmansk"?28:(h.dwellBase||9)+this.rnd()*5:(w?22:12)+this.rnd()*12,h.dwell<1&&(h.dwell=1),u.setDoors(!0)}!h.hornDone&&h.dir===-n&&d<700&&d>250&&h.kind!=="freight"&&(h.hornDone=!0,this.onHorn&&this.onHorn(h))}}for(const l of this.ais)l.train.dir!==l.dir&&(l.train.dir=l.dir)}_removeAI(t){const e=this.ais.indexOf(t);e>=0&&this.ais.splice(e,1),t.train.dispose(this.scene),this.emu===t&&(this.emu=null)}getAspect(t,e){let n="green";for(const r of this.ais){if(r.dir!==e)continue;const a=(r.train.s-t)*e,o=r.train.totalLength;a+o>30&&a<2200&&(n="red")}if(n==="green"){const r=t+e*(2200-t%2200||2200);for(const a of this.ais){if(a.dir!==e)continue;const o=(a.train.s-r)*e;if(o+a.train.totalLength>0&&o<2200){n="yellow";break}}}return n}nearestTrainInfo(t,e){let n=null,i=1/0;for(const r of this.ais){const a=r.train.s-t,o=Math.abs(a);o<i&&(i=o,n={ai:r,rel:a,relSpeed:r.speed*r.dir-0})}return n?{dist:i,ai:n.ai,rel:n.rel}:null}}class kg{constructor(){this.ctx=null,this.ready=!1,this.volume=.8,this.running=!1,this.hornNodes=null,this.speech=typeof speechSynthesis<"u",this.lastJoint=0,this.distance=0,this.engineGain=0,this.wiperT=0}init(){if(this.ctx)return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.volume,this.master.connect(e.destination);const n=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,n,e.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let r=0;r<n;r++)i[r]=Math.random()*2-1;this.motorGain=e.createGain(),this.motorGain.gain.value=0,this.motorFilter=e.createBiquadFilter(),this.motorFilter.type="lowpass",this.motorFilter.frequency.value=600,this.motorGain.connect(this.motorFilter).connect(this.master),this.osc1=e.createOscillator(),this.osc1.type="sawtooth",this.osc1.frequency.value=55,this.osc1G=e.createGain(),this.osc1G.gain.value=.5,this.osc1.connect(this.osc1G).connect(this.motorGain),this.osc2=e.createOscillator(),this.osc2.type="triangle",this.osc2.frequency.value=82,this.osc2G=e.createGain(),this.osc2G.gain.value=.4,this.osc2.connect(this.osc2G).connect(this.motorGain),this.osc1.start(),this.osc2.start(),this.whine=e.createOscillator(),this.whine.type="sine",this.whine.frequency.value=140,this.whineG=e.createGain(),this.whineG.gain.value=0,this.whine.connect(this.whineG).connect(this.master),this.whine.start(),this.rumble=this._noiseLoop("lowpass",150,0),this.rumbleGain=this.rumble.gain,this.rumbleGain.gain.value=0,this.squeal=this._noiseLoop("bandpass",2400,0),this.ambient=this._noiseLoop("bandpass",900,0),this.hiss=this._noiseLoop("highpass",2600,0),this.pass=this._noiseLoop("bandpass",500,0),this.passFilter=this.pass.filter,this.cabinBus=e.createGain(),this.cabinBus.gain.value=1,this.cabinFilter=e.createBiquadFilter(),this.cabinFilter.type="lowpass",this.cabinFilter.frequency.value=16e3,this.cabinBus.connect(this.cabinFilter).connect(this.master),this.ready=!0}_noiseLoop(t,e,n){const i=this.ctx,r=i.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0;const a=i.createBiquadFilter();a.type=t,a.frequency.value=e,a.Q.value=.8;const o=i.createGain();return o.gain.value=n,r.connect(a).connect(o).connect(this.master),r.start(),{src:r,filter:a,gain:o}}resume(){this.init(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}setPaused(t){this.master&&(this.master.gain.value=t?this.volume*.25:this.volume)}setCabin(t){this.ready&&(this.cabinFilter.frequency.value=t?3600:16e3,this.cabinBus.gain.value=t?.85:1)}_burst(t,e,n,i,r=0,a="bandpass"){if(!this.ready||!this.running)return;const o=this.ctx,c=o.createBufferSource();c.buffer=this.noiseBuf,c.playbackRate.value=.8+Math.random()*.4;const l=o.createBiquadFilter();l.type=a,l.frequency.value=t,l.Q.value=e;const h=o.createGain(),u=o.currentTime;h.gain.setValueAtTime(0,u),h.gain.linearRampToValueAtTime(i,u+.005),h.gain.exponentialRampToValueAtTime(8e-4,u+n);const d=o.createStereoPanner?o.createStereoPanner():null;c.connect(l).connect(h),d?(d.pan.value=r,h.connect(d).connect(this.cabinBus)):h.connect(this.cabinBus),c.start(u,Math.random()),c.stop(u+n+.05)}clack(t=1){if(!this.ready||!this.running)return;const e=(Math.random()-.5)*.5;this._burst(1500,1.2,.07,.35*t,e),this._burst(220,1,.11,.5*t,e,"lowpass"),setTimeout(()=>this._burst(1300,1.2,.07,.28*t,-e),95),setTimeout(()=>this._burst(200,1,.1,.4*t,-e,"lowpass"),95)}relay(){this._burst(3800,3,.03,.12,0,"bandpass")}chime(){if(!this.ready)return;const t=this.ctx,e=t.currentTime;[523.25,659.25,783.99].forEach((n,i)=>{const r=t.createOscillator();r.type="sine",r.frequency.value=n;const a=t.createGain();a.gain.setValueAtTime(0,e+i*.22),a.gain.linearRampToValueAtTime(.18,e+i*.22+.02),a.gain.exponentialRampToValueAtTime(5e-4,e+i*.22+1),r.connect(a).connect(this.master),r.start(e+i*.22),r.stop(e+i*.22+1.1)})}startHorn(t="ep1m"){if(!this.ready||this.hornNodes)return;const e=this.ctx,n=e.currentTime,i=t==="vl80"?[233,311,370]:t==="es5k"?[262,330,392]:t==="ed9m"?[415,523]:[330,415,494],r=e.createGain();r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.42,n+.06);const a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=620,a.Q.value=.7;const o=[];i.forEach((h,u)=>{const d=e.createOscillator();d.type=u===0?"sawtooth":"square",d.frequency.setValueAtTime(h,n),d.frequency.linearRampToValueAtTime(h*.995,n+.5);const p=e.createGain();p.gain.value=.28/(u+1),d.connect(p).connect(a),d.start(n),o.push(d)}),a.connect(r).connect(this.cabinBus);const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=140;const l=e.createGain();l.gain.value=.35,r.connect(c).connect(l).connect(this.master),this.hornNodes={g:r,oscs:o}}stopHorn(){if(!this.hornNodes)return;const{g:t,oscs:e}=this.hornNodes,n=this.ctx.currentTime;t.gain.cancelScheduledValues(n),t.gain.setValueAtTime(t.gain.value,n),t.gain.linearRampToValueAtTime(0,n+.18),e.forEach(i=>i.stop(n+.25)),this.hornNodes=null}playHorn(t,e=.6){e<=2?(this.startHorn(t),setTimeout(()=>this.stopHorn(),e*1e3)):this.startHorn(t)}farHorn(t,e=.16){if(!this.ready||!this.running)return;const n=this.ctx,i=n.currentTime,r=t==="vl80"?[233,311]:t==="es5k"?[262,330]:[330,415],a=n.createGain();a.gain.setValueAtTime(0,i),a.gain.linearRampToValueAtTime(e,i+.1),a.gain.setValueAtTime(e,i+.7),a.gain.linearRampToValueAtTime(0,i+1.2);const o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=900,r.forEach(c=>{const l=n.createOscillator();l.type="sawtooth",l.frequency.value=c,l.connect(o),l.start(i),l.stop(i+1.3)}),o.connect(a).connect(this.master)}speak(t){if(this.speech)try{const e=new SpeechSynthesisUtterance(t);e.lang="ru-RU",e.rate=.95,e.pitch=.9;const i=speechSynthesis.getVoices().find(r=>r.lang&&r.lang.startsWith("ru"));i&&(e.voice=i),speechSynthesis.cancel(),speechSynthesis.speak(e)}catch{}}update(t,e){if(!this.ready)return;this.running=e.running;const n=Math.abs(e.speed);this.distance+=n*t;const i=Math.floor(this.distance/25);if(i!==this.lastJoint){if(n>1.5){const x=Math.min(1,.25+n/35)*(e.bridge?1.6:1)*(e.tunnel?1.4:1);this.clack(x)}this.lastJoint=i}const r=this.ctx.currentTime,a=e.throttle||0,o=e.running?.025+a*.16+Math.min(.08,n*.004):0;this.motorGain.gain.setTargetAtTime(o,r,.15);const c=45+Math.min(60,n*1.6)+a*55;this.osc1.frequency.setTargetAtTime(c,r,.2),this.osc2.frequency.setTargetAtTime(c*1.5,r,.2),this.motorFilter.frequency.setTargetAtTime(300+n*22+a*700,r,.2);const l=e.running?Math.min(.06,n*.0012+a*.03):0;this.whineG.gain.setTargetAtTime(l,r,.2),this.whine.frequency.setTargetAtTime(120+n*9+a*240,r,.2),this.rumbleGain.gain.setTargetAtTime(Math.min(.35,n*.012),r,.25),this.rumble.gain.gain.value=Math.min(.35,n*.012),this.rumble.filter.frequency.setTargetAtTime(90+n*5,r,.2);const h=Math.min(.08,Math.abs(e.curvature||0)*n*n*.9);this.squeal.gain.gain.setTargetAtTime(h,r,.2);const u=e.running?(e.brake||0)*.12*Math.min(1,n*.2+.3):0;this.hiss.gain.gain.setTargetAtTime(u,r,.12);const d=(e.rain||0)*.2+(e.snow||0)*.07+(e.wind||0)*.04;this.ambient.gain.gain.setTargetAtTime(d,r,.4),this.ambient.filter.frequency.setTargetAtTime(800+(e.wind||0)*900,r,.3);let p=0,g=500;if(e.nearestTrainDist!==null&&e.nearestTrainDist<140){const x=1-e.nearestTrainDist/140;p=x*x*.55*Math.min(1,.4+Math.abs(e.nearestRel)/25),g=260+x*900}this.pass.gain.gain.setTargetAtTime(p,r,.12),this.passFilter.frequency.setTargetAtTime(g,r,.15),e.wipers&&(this.wiperT+=t,this.wiperT>1.35&&(this.wiperT=0,this._burst(320,1.5,.09,.06,0,"lowpass"))),e.running&&(this.compT=(this.compT||0)+t,this.compT>17&&(this.compT=0,this._compressor()))}_compressor(){if(!this.ready||!this.running)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=180,i.Q.value=1.5;const r=t.createGain();r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.07,e+.3),r.gain.setValueAtTime(.07,e+2.2),r.gain.linearRampToValueAtTime(0,e+2.8),n.connect(i).connect(r).connect(this.master),n.start(e),n.stop(e+3)}radio(){if(this.ready)for(let t=0;t<4;t++)setTimeout(()=>this._burst(1400+Math.random()*600,2.5,.09,.08,(Math.random()-.5)*.4),t*130)}dispose(){if(this.ctx)try{this.ctx.close()}catch{}this.ctx=null,this.ready=!1}}const Gg=["ep1m","vl80","es5k","ed9m"],Hg={ep1m:"ПАССАЖИРСКИЙ",vl80:"ГРУЗОВОЙ",es5k:"ГРУЗОВОЙ",ed9m:"ЭЛЕКТРОПОЕЗД"},Vg={ep1m:[["mixed","Смешанный"],["plackart","Плацкарт"],["coupe","Купе"],["sv","СВ"],["double","Двухэтажный"],["restaurant","Ресторан"],["baggage","Багажный"]],vl80:[["mixed","Смешанный"],["gondola","Полувагон"],["tank","Цистерна"],["platform","Платформа"],["container","Контейнеры"],["boxcar","Крытый"],["timber","Лес"]],es5k:[["mixed","Смешанный"],["gondola","Полувагон"],["tank","Цистерна"],["platform","Платформа"],["container","Контейнеры"],["boxcar","Крытый"],["timber","Лес"]],ed9m:[["emu","Электропоезд"]]};function Ea(s,t,e){if(s==="ed9m")return t<=4?["motor","motor","head"]:t<=6?["motor","trailer","trailer","motor","head"]:["motor","trailer","motor","motor","trailer","motor","head"];const i=s!=="ep1m"?["gondola","gondola","tank","platform","gondola","boxcar","container","gondola","timber","gondola"]:["plackart","plackart","coupe","coupe","sv","plackart","restaurant","plackart","coupe","plackart","double","plackart"],r=[],a=t;for(let o=0;o<a;o++)e&&e!=="mixed"?r.push(e):r.push(i[o%i.length]);return r}class Wg{constructor(t){this.app=t,this.el={menu:document.getElementById("menu"),panel:document.getElementById("setup-panel"),locoSelect:document.getElementById("loco-select"),carTypes:document.getElementById("car-type-select"),carsRange:document.getElementById("cars-range"),carsBadge:document.getElementById("cars-badge"),livery:document.getElementById("livery-select"),number:document.getElementById("loco-number"),from:document.getElementById("from-station"),to:document.getElementById("to-station"),season:document.getElementById("season-select"),weather:document.getElementById("weather-select"),time:document.getElementById("time-select"),quality:document.getElementById("quality-select"),summary:document.getElementById("train-summary"),modeSelect:document.getElementById("mode-select"),modeHint:document.getElementById("mode-hint"),consistField:document.getElementById("consist-field"),btnStart:document.getElementById("btn-start"),btnPlay:document.getElementById("btn-play"),btnContinue:document.getElementById("btn-continue"),btnAbout:document.getElementById("btn-about"),about:document.getElementById("about-modal"),btnAboutClose:document.getElementById("btn-about-close")},this.state={mode:"free",locoKind:"ep1m",livery:"red",carType:"mixed",carCount:10,from:"murmansk",to:"moscow",season:"summer",weather:"cloudy",hour:14,quality:"medium"};for(const e of Ge){const n=document.createElement("option");n.value=e.id,n.textContent=e.name,this.el.from.appendChild(n);const i=document.createElement("option");i.value=e.id,i.textContent=e.name,this.el.to.appendChild(i)}this.el.from.value="murmansk",this.el.to.value="moscow",this.initPreview(),this.bind(),this.renderLocoCards(),this.refresh(!0)}initPreview(){const t=new fo;t.background=new At(461327),t.fog=new Io(461327,34,115),this.preview={scene:t,camera:new Xe(34,1,.1,400),trainGroup:new jt,rotY:0,dragging:!1,lastX:0,t:0,currentKey:""},t.add(this.preview.trainGroup);const e=new dh(12441328,2501166,1.15);t.add(e);const n=new mr(16773336,2.6);n.position.set(16,22,20),t.add(n);const i=new mr(6989567,1.7);i.position.set(-18,10,-16),t.add(i);const r=new mr(16747114,.7);r.position.set(6,3,-22),t.add(r);const a=new It(new Ye(600,600),new Bt({color:1317151,roughness:.95}));a.rotation.x=-Math.PI/2,a.position.y=-.02,t.add(a);const o=new It(new le(5.2,.45,180),new Bt({color:5000006,roughness:.95}));o.position.y=-.2,t.add(o);for(const u of[-.76,.76]){const d=new It(new le(.09,.17,180),new Bt({color:11976906,roughness:.22,metalness:.95}));d.position.set(u,.02,0),t.add(d)}const c=new le(2.7,.14,.26),l=new Bn(c,new Bt({color:7828846,roughness:.95}),240),h=new te;for(let u=0;u<240;u++)h.makeTranslation(0,-.14,-72+u*.6),l.setMatrixAt(u,h);t.add(l);for(let u=0;u<6;u++){const d=new It(new le(.22,7,.22),new Bt({color:2764856}));d.position.set(3.4,3.4,-45+u*18),t.add(d)}this.preview.ground=a,this.preview.group=this.preview.trainGroup}rebuildPreview(){const t=this.state,e=`${t.locoKind}|${t.carType}|${t.carCount}|${t.livery}`;if(e===this.preview.currentKey)return;this.preview.currentKey=e;const n=this.preview.trainGroup;for(;n.children.length;)n.children.pop().traverse(d=>{d.geometry&&d.geometry.dispose()});const i=ds[t.livery]||ds.rzd,r=Ah(t.locoKind,i),a=r.userData.length,o=Ea(t.locoKind,t.locoKind==="ed9m"?6:Math.min(4,t.carCount),t.carType),c=[r];let l=a,h=a/2;for(const u of o){const d=Rh(u,i),p=d.userData.length;d.position.z=-(h+p/2),h+=p,l+=p,c.push(d)}n.add(r);for(const u of c.slice(1))n.add(u);for(const u of c)u.userData.wheels;n.position.z=l/2,this.preview.length=l,this.preview.camera.position.set(l*.42+10,7.2,l*.55+16),this.preview.camera.lookAt(0,2.4,0)}renderPreview(t){const e=this.preview;e.t+=t,e.dragging||(e.rotY+=t*.12),e.trainGroup.rotation.y=.45+Math.sin(e.t*.13)*.55}resizePreview(t,e){const n=this.preview.camera;n.aspect=t/e,t>1100?n.setViewOffset(t,e,-t*.06,-e*.03,t,e):t>820?n.setViewOffset(t,e,-t*.08,0,t,e):n.clearViewOffset(),n.updateProjectionMatrix()}bind(){const t=this.el,e=this.state;t.modeSelect.addEventListener("click",a=>{const o=a.target.closest("button");o&&(e.mode=o.dataset.mode,this.applyMode(e.mode),this.refresh())}),t.locoSelect.addEventListener("click",a=>{const o=a.target.closest(".loco-card");if(!o)return;e.locoKind=o.dataset.loco;const c=Dn[e.locoKind];e.livery=c.livery,e.carType="mixed",e.carCount=e.locoKind==="ed9m"?6:e.locoKind==="ep1m"?10:14,e.locoKind==="ed9m"?(e.from="murmansk",e.to="kandalaksha",e.mode="suburban"):["vl80","es5k"].includes(e.locoKind)&&["suburban"].includes(e.mode)&&(e.mode="free"),e.locoKind==="ep1m"&&e.mode==="freight"&&(e.mode="passenger"),e.locoKind!=="ep1m"&&e.mode==="passenger"&&(e.mode="free"),t.from.value=e.from,t.to.value=e.to,this.refresh()}),t.carTypes.addEventListener("click",a=>{const o=a.target.closest("button");o&&(e.carType=o.dataset.type,this.refresh())}),t.carsRange.addEventListener("input",()=>{e.carCount=Number(t.carsRange.value),this.refresh()}),t.livery.addEventListener("click",a=>{const o=a.target.closest(".livery-swatch");o&&(e.livery=o.dataset.livery,this.refresh())}),t.number.addEventListener("input",()=>{this.refresh(!1,!1)}),t.from.addEventListener("change",()=>{e.from=t.from.value,this.fixRoute(),this.refresh()}),t.to.addEventListener("change",()=>{e.to=t.to.value,this.fixRoute(),this.refresh()}),t.season.addEventListener("change",()=>{e.season=t.season.value,this.autoWeather(),this.refresh()}),t.weather.addEventListener("change",()=>{e.weather=t.weather.value,this.refresh()}),t.time.addEventListener("change",()=>{e.hour=Number(t.time.value),this.refresh()}),t.quality.addEventListener("change",()=>{e.quality=t.quality.value,this.refresh()}),t.btnPlay.addEventListener("click",()=>{t.panel.classList.remove("hidden"),t.panel.scrollIntoView({behavior:"smooth",block:"nearest"}),t.btnStart.classList.remove("pulse"),t.btnStart.offsetWidth,t.btnStart.classList.add("pulse")}),t.btnStart.addEventListener("click",()=>{this.app.startGame(this.getConfig())}),t.btnAbout.addEventListener("click",()=>t.about.classList.remove("hidden")),t.btnAboutClose.addEventListener("click",()=>t.about.classList.add("hidden")),t.about.addEventListener("click",a=>{a.target===t.about&&t.about.classList.add("hidden")}),t.btnContinue.addEventListener("click",()=>{this.app.hasSave()?this.app.continueGame():this.app.toastMenu("Сохранение не найдено")}),this.app.hasSave()||(t.btnContinue.classList.add("disabled"),t.btnContinue.title="Нет сохранённой поездки");const n=this.app.canvas;let i=!1,r=0;n.addEventListener("pointerdown",a=>{this.app.state==="menu"&&a.target===n&&(i=!0,r=a.clientX)}),window.addEventListener("pointermove",a=>{!i||this.app.state!=="menu"||(this.preview.trainGroup.rotation.y+=(a.clientX-r)*.008,r=a.clientX)}),window.addEventListener("pointerup",()=>{i=!1})}applyMode(t){const e=this.state;t==="passenger"?(e.locoKind="ep1m",e.livery="red",e.carType="mixed",e.carCount=Math.max(6,Math.min(e.carCount,16))):t==="freight"?((e.locoKind==="ep1m"||e.locoKind==="ed9m")&&(e.locoKind="vl80",e.livery="green"),e.carType="mixed",e.carCount=Math.max(8,Math.min(e.carCount,24))):t==="suburban"?(e.locoKind="ed9m",e.livery="emu",e.from="murmansk",e.to="kandalaksha",e.carCount=6,e.carType="emu"):t==="free"&&e.locoKind;const n=Dn[e.locoKind];e.livery=n.livery,this.el.from.value=e.from,this.el.to.value=e.to}fixRoute(){const t=this.state;if(t.from===t.to){const e=fn[t.from];t.to=Ge[e+1]?.id||Ge[e-1].id,this.el.to.value=t.to}}autoWeather(){const t=this.state;t.season==="winter"&&(t.weather=["snow","clear","blizzard","cloudy"].includes(t.weather)?t.weather:"snow",["snow","blizzard","clear","cloudy"].includes(t.weather)||(t.weather="snow"),(t.hour>16||t.hour<9)&&(this.el.time.value="14")),this.el.weather.value=t.weather}renderLocoCards(){const t=this.el.locoSelect;t.innerHTML="";for(const e of Gg){const n=Dn[e],i=document.createElement("button");i.className="loco-card",i.dataset.loco=e,i.innerHTML=`<b>${n.name}</b><span>${n.desc}</span><i>${Hg[e]}</i>`,t.appendChild(i)}}refresh(t=!0,e=!0){const n=this.state,i=this.el;for(const x of i.modeSelect.querySelectorAll("button"))x.classList.toggle("active",x.dataset.mode===n.mode);i.modeHint.textContent=xr[n.mode].hint;for(const x of i.locoSelect.querySelectorAll(".loco-card"))x.classList.toggle("active",x.dataset.loco===n.locoKind);const r=Vg[n.locoKind];r.find(([x])=>x===n.carType)||(n.carType=r[0][0]),i.carTypes.innerHTML="";for(const[x,m]of r){const f=document.createElement("button");f.dataset.type=x,f.textContent=m,f.className=n.carType===x?"active":"",i.carTypes.appendChild(f)}const a=n.locoKind==="ed9m";i.carsRange.min=a?4:n.locoKind==="ep1m"?2:4,i.carsRange.max=a?8:n.locoKind==="ep1m"?20:24,i.carsRange.step=a?2:1,a&&(n.carCount=Lt(Math.round(n.carCount/2)*2,4,8)),n.carCount=Lt(n.carCount,Number(i.carsRange.min),Number(i.carsRange.max)),i.carsRange.value=n.carCount;const o=Ea(n.locoKind,n.carCount,n.carType);i.carsBadge.textContent=a?`${o.length+1} вагонов (ЭД9М)`:`${n.carCount} ${Xg(n.carCount)}`,i.livery.innerHTML="";for(const[x,m]of Object.entries(ds)){if(n.locoKind==="ed9m"&&x!=="emu"&&x!=="red"&&x!=="blue")continue;const f=document.createElement("button");f.className="livery-swatch"+(x===n.livery?" active":""),f.dataset.livery=x,f.title=m.name,f.style.background=`linear-gradient(135deg, #${m.body.toString(16).padStart(6,"0")} 55%, #${m.accent.toString(16).padStart(6,"0")} 55%)`,i.livery.appendChild(f)}t&&(i.from.value=n.from,i.to.value=n.to,i.season.value=n.season,i.weather.value=n.weather,i.quality.value=n.quality),e&&(i.number.value=`№ ${Dn[n.locoKind].full}`);const c=Ge[fn[n.from]],l=Ge[fn[n.to]],h=a?o.length+1:n.carCount+1,u=Dn[n.locoKind],d=n.locoKind==="ep1m"?82:n.locoKind==="ed9m"?58:52,g=Math.abs(Ec(n.to)-Ec(n.from))/d;i.summary.innerHTML=`<span>${u.name} + ${h-1} ваг. · ${c.name} → ${l.name}</span><span><b>~${g<1?Math.round(g*60)+" мин":g.toFixed(1)+" ч"}</b> в пути</span>`,this.rebuildPreview()}getConfig(){const t=this.state,e=Ea(t.locoKind,t.carCount,t.carType),n=fn[t.from],r=fn[t.to]>=n?1:-1,a=this.el.number.value.replace(/^№\s*/,"").trim()||Dn[t.locoKind].full;return{mode:t.mode,locoKind:t.locoKind,livery:t.livery,cars:e,locoNumber:a,from:t.from,to:t.to,dir:r,season:t.season,weather:t.weather,hour:t.hour,quality:t.quality,timeScale:1}}}function Xg(s){const t=s%10,e=s%100;return t===1&&e!==11?"вагон":t>=2&&t<=4&&(e<12||e>14)?"вагона":"вагонов"}const Lh={};(function(){let s=0;for(let t=0;t<Ge.length;t++){if(t>0){const e=Ge[t-1],n=Ge[t],i=(e.lat-n.lat)*110.6,r=(e.lon-n.lon)*111.3*Math.cos((e.lat+n.lat)*.0087);s+=Math.hypot(r,i)*1.06}Lh[Ge[t].id]=s}})();function Ec(s){return Lh[s]||0}const lr="rzd3d.save.v2",Tc="rzd3d.settings.v1",os=["cab","nose","side","chase","free"],Ta={low:1,medium:1.35,high:1.75,ultra:2},qg={low:1900,medium:2700,high:3400,ultra:4200},qn=()=>new Promise(s=>requestAnimationFrame(()=>s())),Ac=s=>new Promise(t=>setTimeout(t,s));function lt(s){return document.getElementById(s)}class Yg{constructor(){this.canvas=lt("view"),this.state="menu",this.world=null,this.paused=!1,this.camMode="cab",this.lookYaw=0,this.lookPitch=0,this.freeYaw=0,this.freePitch=.34,this.freeDist=52,this.joyX=0,this.joyY=0,this.keys=new Set,this.settings={volume:.8,quality:"medium",camSensitivity:1,timeScale:1},this._camPos=new U,this._camInit=!1,this._hudT=0,this._mapT=0,this._scheduleT=0,this._toastTimer=0,this._announceTimer=0,this._subtitleTimer=0,this._limitWarn=0,this._autosave=0,this._night=null,this._pointer=null,this._pointerMoved=0,this.loadSettings(),this.renderer=new eg({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.outputColorSpace=Pe,this.renderer.toneMapping=So,this.renderer.toneMappingExposure=1.14,this.renderer.shadowMap.enabled=!1,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,Ta[this.settings.quality]||1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.scene=new fo,this.scene.background=new At(659222),this.camera=new Xe(64,window.innerWidth/window.innerHeight,.05,22e3),this.audio=new kg,this.audio.setVolume(this.settings.volume),this.menu=new Wg(this),this.menu.state.quality=this.settings.quality,this.menu.el.quality&&(this.menu.el.quality.value=this.settings.quality),this.menu.resizePreview(window.innerWidth,window.innerHeight),this.bindGlobalInput(),this.bindHud(),this.bindMenuExtras(),this.updateMenuSaveInfo(),this.onResize(),this.clock=new ad,this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}loadSettings(){try{const t=localStorage.getItem(Tc);t&&Object.assign(this.settings,JSON.parse(t))}catch{}}saveSettings(){try{localStorage.setItem(Tc,JSON.stringify(this.settings))}catch{}}hasSave(){try{return!!localStorage.getItem(lr)}catch{return!1}}readSave(){try{const t=localStorage.getItem(lr);return t?JSON.parse(t):null}catch{return null}}updateMenuSaveInfo(){const t=lt("menu-save-info"),e=lt("btn-continue"),n=this.readSave();if(!n||!n.config){t&&(t.textContent="нет"),e&&e.classList.add("disabled");return}const i=nr[n.config.from],r=nr[n.config.to];if(t){const a=Number.isFinite(n.s)?` · ${ci(n.s)} км`:"";t.textContent=`${i?i.name:"—"} → ${r?r.name:"—"}${a}`}e&&e.classList.remove("disabled")}saveGame(t=!1){const e=this.world;if(!e||this.state!=="game")return!1;const n=e.player,i={version:2,savedAt:Date.now(),config:e.config,s:n.s,speed:n.speed,throttle:n.throttle,brake:n.brake,lightsOn:n.lightsOn,doors:n.doorsTarget,hours:e.hours,elapsedHours:e.elapsedHours,odometer:e.odometer,camMode:this.camMode,timeScale:this.settings.timeScale,finished:e.finished};try{return localStorage.setItem(lr,JSON.stringify(i)),this.updateMenuSaveInfo(),t||this.toast("Поездка сохранена"),!0}catch{return t||this.toast("Не удалось сохранить поездку"),!1}}clearSave(){try{localStorage.removeItem(lr)}catch{}this.updateMenuSaveInfo(),this.toast("Сохранение удалено")}continueGame(){const t=this.readSave();if(!t||!t.config){this.toastMenu("Сохранение не найдено");return}this.audio.resume(),this.startGame(t.config,t)}onResize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.menu&&this.menu.resizePreview(t,e)}loop(){requestAnimationFrame(this.loop);const t=Math.min(.05,this.clock.getDelta());if(this.state==="menu"||!this.world){this.menu&&this.menu.preview&&(this.menu.renderPreview(t),this.renderer.render(this.menu.preview.scene,this.menu.preview.camera));return}try{this.updateGame(t),this.renderer.render(this.world.scene,this.camera)}catch(e){console.error("Game loop error",e),this.toast("Ошибка рендеринга: "+(e&&e.message?e.message:e))}}async startGame(t,e=null){if(this.state==="loading")return;this.state="loading",this.paused=!1,this.audio.resume(),this.audio.setPaused(!1),this.audio.setCabin(!0),this.closePanels(),lt("finish-modal").classList.add("hidden"),this.menu.el.menu.classList.add("hidden"),lt("game").classList.add("hidden"),lt("loading").classList.remove("hidden"),this.setLoading(.02,"Формирование маршрута…");try{await this.initWorld(t,e)}catch(r){console.error("Failed to start game",r),this.setLoading(.02,"Ошибка запуска: "+(r&&r.message?r.message:r)),await Ac(2200),this.state="menu",lt("loading").classList.add("hidden"),this.menu.el.menu.classList.remove("hidden"),this.world=null;return}this.state="game",this.paused=!1,lt("loading").classList.add("hidden"),lt("game").classList.remove("hidden"),lt("finish-modal").classList.add("hidden"),this._camInit=!1,this.lookYaw=0,this.lookPitch=0,this.camMode==="cab"&&this.showCabHint(),this.toast(`${xr[t.mode]?.name||"ПОЕЗДКА"} · ${Dn[t.locoKind]?.name||""}`);const n=nr[t.from],i=nr[t.to];n&&i&&(this.showAnnounce(`Маршрут ${n.name} → ${i.name}. Отправление готово.`,5200),this.audio.speak(`Поезд ${Dn[t.locoKind]?.name||""} следует по маршруту ${n.name} — ${i.name}`)),this.audio.setPaused(!1),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,Ta[t.quality]||1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1)}setLoading(t,e){const n=lt("loader-fill"),i=lt("loader-text");n&&(n.style.width=Math.round(Lt(t,0,1)*100)+"%"),i&&e&&(i.textContent=e)}async initWorld(t,e){this.disposeWorld();const n=t.quality||"medium";this.setLoading(.05,"Построение магистрали…"),await qn();const i=new fg;this.setLoading(.2,"Создание неба и погоды…"),await qn();const r=new fo;r.background=new At(659222);const a=new Ag(r,this.renderer,n,t.season,t.weather,t.hour),o=new gg(r,i,n,t.season);o.maxBuilds=n==="low"||n==="medium"?1:2,this.setLoading(.34,"Прокладка рельсов…"),await qn();const c=new bg(r,i,o,n),l=new Tg(r,i,o,n);this.setLoading(.48,"Формирование состава…"),await qn();const h=new zg(r,i,{quality:n,audio:this.audio,onHorn:w=>{w&&w.kind!=="freight"&&this.audio.farHorn(w.train.locoKind,.14)}}),u=fn[t.from]??0,d=fn[t.to]??i.stations.length-1,p=i.stations[u]||i.stations[0],g=i.stations[d]||i.stations[i.stations.length-1],x=t.dir||(d>=u?1:-1),m=Number.isFinite(e?.s)?e.s:Lt(p.s+x*40,10,i.totalLength-10),f=new Ph(i,{locoKind:t.locoKind,livery:t.livery,cars:t.cars,dir:x,s:m},{isPlayer:!0,side:1,lightsOn:!0});f.dir=x,f.s=m,r.add(f.group),this.setLoading(.6,"Загрузка окружения…"),await qn();const v={scene:r,line:i,terrain:o,track:c,stations:l,traffic:h,sky:a,player:f,config:t,fromSt:p,toSt:g,toS:g.s,startS:m,dir:x,startHour:t.hour,hours:t.hour,elapsedHours:0,odometer:0,finished:!1,lastDwell:0,stationsPassed:0};this.world=v,this.camMode=e?.camMode&&os.includes(e.camMode)?e.camMode:"cab",this.settings.timeScale=e?.timeScale||t.timeScale||this.settings.timeScale||1;const T=lt("time-scale-select");T&&(T.value=String(this.settings.timeScale)),c.getAspect=w=>h.getAspect(w,f.dir),e&&(f.s=Lt(e.s,5,i.totalLength-5),f.speed=e.speed||0,f.throttle=Lt(e.throttle||0,0,1),f.brake=Lt(e.brake||0,0,1),f.brakeApplied=f.brake,f.lightsOn=e.lightsOn!==!1,f.doorsTarget=e.doors||0,f.doorsOpen=f.doorsTarget,v.hours=Number.isFinite(e.hours)?e.hours:t.hour,v.elapsedHours=e.elapsedHours||0,v.odometer=e.odometer||0,v.finished=!!e.finished,v.startS=e.startS??m);const M=f.headPosition(new U);f.updateVisual(.016,0,a.isNight),f.group.updateMatrixWorld(!0),this.setLoading(.72,"Подготовка рельефа…"),await qn(),o.update(M.x,M.z,!0),c.rebuildFurniture(f.s),c.update(f.s,.016),this.setLoading(.86,"Расстановка станций…"),await qn(),l.update(f.s,.016,null),l.setNight(a.isNight),this._night=a.isNight,this.setLoading(.93,"Расчёт расписания…"),await qn(),this.buildSchedule(),this.computeMapBounds(),this.updateCamera(.016),a.update(.016,this.camera.position),this._lastHud=0,this._autosave=0,this.currentStationId=null,this.dwellEnd=0,this._dwellAnnounced=!1,this._limitWarn=0,this.updateHud(.016,!0),this.setLoading(1,"Готово"),await Ac(260)}disposeWorld(){const t=this.world;if(t){try{for(const e of t.traffic.ais.slice())t.traffic._removeAI(e)}catch{}try{t.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose&&e.dispose()})}catch{}this.world=null}}buildSchedule(){const t=this.world,e=fn[t.config.from]??0,n=fn[t.config.to]??t.line.stations.length-1,i=t.dir,r=t.player.locoKind==="ep1m"?82:t.player.locoKind==="ed9m"?58:54,a=[];let o=t.startHour*3600,c=t.fromSt.s;for(let l=e;;l+=i){const h=t.line.stations[l];if(!h)break;const u=Math.abs(h.s-c);a.length&&(o+=u/(r/3.6));const d=(h.def.dwell||1)*60;if(a.push({station:h,arr:o,dep:o+(a.length?d:0),dwell:d}),o+=a.length?d:0,c=h.s,l===n||l<0||l>=t.line.stations.length)break}this.schedule=a}computeMapBounds(){const t=this.world,e=t.line;let n=1/0,i=-1/0,r=1/0,a=-1/0;for(let o=0;o<e.n;o+=12)e.px[o]<n&&(n=e.px[o]),e.px[o]>i&&(i=e.px[o]),e.pz[o]<r&&(r=e.pz[o]),e.pz[o]>a&&(a=e.pz[o]);t.mapBounds={minX:n,maxX:i,minZ:r,maxZ:a}}updateGame(t){const e=this.world;if(e){if(!this.paused){this.applyKeyInput(t);const n=e.player,i=e.line.sample(n.s,{}),r=e.line.gradeAt(n.s);n.updatePhysics(t,r,i.curv),(n.s<=.6&&n.speed<0||n.s>=e.line.totalLength-.6&&n.speed>0)&&(n.speed=0),e.elapsedHours+=t*this.settings.timeScale/3600,e.hours=e.startHour+e.elapsedHours,e.odometer+=Math.abs(n.speed)*t,n.updateVisual(t,e.elapsedHours*3600,e.sky.isNight),n.group.updateMatrixWorld(!0),e.traffic.update(t,n.s,n.dir,n,e.elapsedHours*3600);for(const c of e.traffic.ais)c.train.updateVisual(t,e.elapsedHours*3600,e.sky.isNight);const a=n.headPosition(new U);e.terrain.update(a.x,a.z),e.track.update(n.s,t);const o=this.boardingStation?this.boardingStation.def.id:null;e.stations.update(n.s,t,o),e.sky.isNight!==this._night&&(this._night=e.sky.isNight,e.stations.setNight(this._night)),this.updateStationLogic(t),this.checkCompletion(),this._autosave+=t,this._autosave>30&&(this._autosave=0,this.saveGame(!0))}this.updateCamera(t),e.sky.update(t,this.camera.position),this.updateAudio(t),this.updateHud(t),this._scheduleT>0&&(this._scheduleT-=t,this._scheduleT<=0&&!lt("schedule-panel").classList.contains("hidden")&&this.renderSchedule())}}applyKeyInput(t){const e=this.world;if(!e)return;const n=e.player,i=this.keys,r=i.has("ShiftLeft")||i.has("ShiftRight")?1.15:.55;(i.has("KeyW")||i.has("ArrowUp"))&&(n.throttle=Lt(n.throttle+t*r,0,1)),(i.has("KeyQ")||i.has("ArrowDown"))&&(n.throttle=Lt(n.throttle-t*.7,0,1)),i.has("KeyS")&&(n.brake=Lt(n.brake+t*.7,0,1)),i.has("KeyZ")&&(n.brake=Lt(n.brake-t*.7,0,1)),i.has("Space")&&(n.brake=1)}bindGlobalInput(){this.raycaster=new rd;const t=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"]),e=r=>r&&(r.tagName==="INPUT"||r.tagName==="SELECT"||r.tagName==="TEXTAREA");window.addEventListener("keydown",r=>{if(t.has(r.code)&&r.preventDefault(),!(e(r.target)&&r.code!=="Tab")){if(this.state!=="game"){r.code==="Escape"&&this.closePanels();return}this.keys.add(r.code),!r.repeat&&this.handleActionKey(r.code)}}),window.addEventListener("keyup",r=>{this.keys.delete(r.code),r.code==="KeyH"&&this.hornStop()}),window.addEventListener("blur",()=>{this.keys.clear(),this.hornStop()}),this.canvas.addEventListener("pointerdown",r=>{if(this.state==="game"){this._pointer={x:r.clientX,y:r.clientY,id:r.pointerId},this._pointerMoved=0;try{this.canvas.setPointerCapture(r.pointerId)}catch{}}}),window.addEventListener("pointermove",r=>{if(!this._pointer){this.camMode==="cab"&&this.state==="game"&&this.updateCabTooltip(r);return}const a=r.clientX-this._pointer.x,o=r.clientY-this._pointer.y;this._pointerMoved+=Math.abs(a)+Math.abs(o),this._pointer.x=r.clientX,this._pointer.y=r.clientY;const c=this.settings.camSensitivity||1;this.camMode==="free"?(this.freeYaw-=a*.004*c,this.freePitch=Lt(this.freePitch+o*.003*c,.04,1.4)):(this.lookYaw=Lt(this.lookYaw-a*.0035*c,-1.45,1.45),this.lookPitch=Lt(this.lookPitch-o*.0025*c,-.55,.55)),this.camMode==="cab"&&this.updateCabTooltip(r)}),window.addEventListener("pointerup",r=>{if(!this._pointer)return;const a=this._pointerMoved<7;this._pointer=null,a&&this.camMode==="cab"&&this.state==="game"&&this.handleCabClick(r);const o=lt("cab-tooltip");o&&o.classList.remove("show")}),this.canvas.addEventListener("wheel",r=>{this.state==="game"&&this.camMode==="free"&&(r.preventDefault(),this.freeDist=Lt(this.freeDist*Math.exp(r.deltaY*.0012),12,320))},{passive:!1});const n=lt("touch-joystick"),i=lt("stick");if(n&&i){let r=null;const a=c=>{const l=n.getBoundingClientRect();let h=c.clientX-(l.left+l.width/2),u=c.clientY-(l.top+l.height/2);const d=l.width*.32,p=Math.hypot(h,u);p>d&&(h=h/p*d,u=u/p*d),this.joyX=h/d,this.joyY=u/d,i.style.transform=`translate(${h}px, ${u}px)`},o=()=>{r=null,this.joyX=0,this.joyY=0,i.style.transform=""};n.addEventListener("pointerdown",c=>{c.stopPropagation(),r=c.pointerId;try{n.setPointerCapture(c.pointerId)}catch{}a(c)}),n.addEventListener("pointermove",c=>{r===c.pointerId&&a(c)}),n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o)}window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.onResize(),200)),window.addEventListener("pointerdown",()=>this.audio.resume(),{once:!0})}handleActionKey(t){switch(t){case"KeyC":this.cycleCamera();break;case"KeyH":this.hornStart();break;case"KeyL":this.toggleLights();break;case"KeyN":this.toggleWipers();break;case"KeyT":this.toggleDoors();break;case"KeyM":this.togglePanel("map-panel");break;case"Tab":this.togglePanel("schedule-panel");break;case"KeyP":case"Escape":this.togglePanel("pause-panel");break;case"KeyA":this.setDirection(-1);break;case"KeyD":this.setDirection(1);break;case"KeyB":case"Space":this.playerEmergencyBrake();break}}setDirection(t){const e=this.world;if(e){if(Math.abs(e.player.speed)>.6){this.toast("Реверс возможен только на стоянке");return}e.player.dir!==t&&(e.player.dir=t,e.player.reverser=t,e.dir=t,e.player.speed=0,this.toast(t>0?"Реверс: вперёд":"Реверс: назад"),this.audio.relay())}}playerEmergencyBrake(){const t=this.world;t&&(t.player.brake=1,t.player.throttle=0,this.toast("Экстренное торможение"),this.audio.relay())}cycleCamera(){const t=os.indexOf(this.camMode);this.setCameraMode(os[(t+1)%os.length])}setCameraMode(t){if(!os.includes(t))return;if(this.camMode=t,this.lookYaw=0,this.lookPitch=0,this._camInit=!1,t==="cab")this.showCabHint();else{const i=lt("interact-hint");i&&i.classList.remove("show"),clearTimeout(this._cabHintTimer)}const e=this.world;t==="free"&&e&&(this.freeYaw=e.player.getHeading()+Math.PI);const n={cab:"Кабина",nose:"Локомотив",side:"Сбоку",chase:"Снаружи",free:"Свободная камера"};this.toast("Камера: "+n[t]);for(const i of document.querySelectorAll("#cam-modes button"))i.classList.toggle("active",i.dataset.cam===t);this.audio.setCabin(t==="cab")}toggleLights(){const t=this.world;if(!t)return;const e=t.player;e.lightsOn=!e.lightsOn,e._lightsDirty=!0,e._lightsNight=null,e.cab&&e.cab.setButton("lights",e.lightsOn),lt("btn-lights").classList.toggle("on",e.lightsOn),this.audio.relay(),this.toast(e.lightsOn?"Прожектор включён":"Прожектор выключен")}toggleWipers(){const t=this.world;t&&(this.wipersOn=!this.wipersOn,t.player.cab?.setWipers(this.wipersOn),t.player.cab?.setButton("wipers",this.wipersOn),lt("btn-wipers").classList.toggle("on",this.wipersOn),this.toast(this.wipersOn?"Стеклоочистители включены":"Стеклоочистители выключены"))}toggleDoors(){const t=this.world;if(!t)return;const e=t.player,n=t.line.stationAtS(e.s,220);if(e.doorsTarget<.5){if(!n||Math.abs(n.s-e.s)>210||Math.abs(e.speed)>.4){this.toast("Двери открываются только на стоянке у платформы");return}e.setDoors(!0),this.audio.chime(),this.showSubtitle("Двери открыты. Посадка пассажиров.")}else e.setDoors(!1),this.showSubtitle("Двери закрыты. Поезд готов к отправлению.");lt("btn-doors").classList.toggle("on",e.doorsTarget>.5)}hornStart(){this.world&&(this.audio.startHorn(this.world.player.locoKind),lt("btn-horn").classList.add("on"))}hornStop(){this.audio.stopHorn();const t=lt("btn-horn");t&&t.classList.remove("on")}updateCamera(t){const e=this.world;if(!e)return;const n=e.player;n.group.updateMatrixWorld(!0);const i=n.locoGroup.userData,r=this.camMode==="cab";i.bodyMesh&&(i.bodyMesh.visible=!r),i.glassMesh&&(i.glassMesh.visible=!r);const a=n.headPosition(new U),o=n.getHeading(),c=new U(Math.sin(o),0,Math.cos(o)),l=new U(Math.cos(o),0,-Math.sin(o)),h=Math.abs(n.speed),u=performance.now()*.001,d=this.settings.camSensitivity||1;(this.joyX||this.joyY)&&(this.camMode==="free"?(this.freeYaw-=this.joyX*t*1.8*d,this.freePitch=Lt(this.freePitch-this.joyY*t*1.1*d,.04,1.4)):(this.lookYaw=Lt(this.lookYaw-this.joyX*t*1.5*d,-1.45,1.45),this.lookPitch=Lt(this.lookPitch-this.joyY*t*1*d,-.55,.55)));let p=62;const g=this.camera.aspect||1,x=g<1?Lt(.62/g,1,1.38):1;if(this.camMode==="cab"){const m=n.getCabEye(new U),f=Math.min(1,h/34);m.x+=Math.sin(u*4.3)*.0022*f,m.y+=Math.sin(u*7.1)*.0018*f,this.camera.position.copy(m);const v=o+Math.PI+this.lookYaw,T=-.035+this.lookPitch+Math.sin(u*3.1)*.0014*f;this.camera.rotation.set(T,v,Math.sin(u*2.3)*.0016*f,"YXZ"),p=70*x}else if(this.camMode==="nose")this.camera.position.copy(a).addScaledVector(c,1.3).add(new U(0,4.1,0)),this.camera.up.set(0,1,0),this.camera.lookAt(a.clone().addScaledVector(c,240).add(new U(0,3.1,0))),this.camera.rotateY(this.lookYaw),this.camera.rotateX(this.lookPitch),p=64*x;else{let m;const f=a.clone().add(new U(0,2.6,0));if(this.camMode==="chase")m=a.clone().addScaledVector(c,36).addScaledVector(l,15).add(new U(0,10,0)),f.addScaledVector(c,-3),f.y=a.y+2.2;else if(this.camMode==="side")m=a.clone().addScaledVector(c,-10).addScaledVector(l,15).add(new U(0,6.5,0)),f.addScaledVector(c,-6);else{const v=Math.cos(this.freePitch);m=a.clone().add(new U(Math.sin(this.freeYaw)*v,Math.sin(this.freePitch),Math.cos(this.freeYaw)*v).multiplyScalar(this.freeDist)).add(new U(0,2.4,0)),f.addScaledVector(c,-this.freeDist*.25)}this._camInit||this._camPos.copy(m),this._camPos.lerp(m,1-Math.exp(-t*5.5)),this.camera.position.copy(this._camPos),this.camera.up.set(0,1,0),this.camera.lookAt(f),p=52*x}this._camInit=!0,Math.abs(this.camera.fov-p)>.1&&(this.camera.fov=p,this.camera.updateProjectionMatrix())}showCabHint(){const t=lt("interact-hint");t&&(t.classList.add("show"),clearTimeout(this._cabHintTimer),this._cabHintTimer=setTimeout(()=>t.classList.remove("show"),6500))}updateCabTooltip(t){const e=this.world,n=lt("cab-tooltip");if(!e||!e.player.cab||!n)return;const i=this.canvas.getBoundingClientRect(),r=new Ut((t.clientX-i.left)/i.width*2-1,-((t.clientY-i.top)/i.height)*2+1);this.raycaster.setFromCamera(r,this.camera);const a=this.raycaster.intersectObjects(e.player.cab.interactables,!0);a.length&&a[0].object.userData.interactive?(n.textContent=a[0].object.userData.interactive.name,n.style.left=t.clientX+"px",n.style.top=t.clientY+"px",n.classList.add("show")):n.classList.remove("show")}handleCabClick(t){const e=this.world;if(!e||!e.player.cab)return;const n=this.canvas.getBoundingClientRect(),i=new Ut((t.clientX-n.left)/n.width*2-1,-((t.clientY-n.top)/n.height)*2+1);this.raycaster.setFromCamera(i,this.camera);const r=this.raycaster.intersectObjects(e.player.cab.interactables,!0);if(!r.length)return;const a=r[0].object.userData.interactive?.action;a&&this.cabAction(a)}cabAction(t){const e=this.world;if(!e)return;const n=e.player,i=n.cab;switch(t){case"throttle":n.throttle=n.throttle>=.99?0:Lt(n.throttle+.25,0,1),i?.setThrottle(n.throttle),this.audio.relay();break;case"brake":n.brake=n.brake>=.99?0:Lt(n.brake+.25,0,1),i?.setBrake(n.brake),this.audio.relay();break;case"reverser":this.setDirection(n.dir>0?-1:1),i?.setReverser(n.dir);break;case"lights":this.toggleLights();break;case"horn":this.hornStart(),setTimeout(()=>this.hornStop(),700);break;case"wipers":this.toggleWipers();break;case"pantograph":{const r=n.pantograph>.5?0:1;n.setPantograph(r),i?.setButton("pantograph",r>.5),this.audio.relay(),this.toast(r>.5?"Пантограф поднят":"Пантограф опущен");break}case"cablight":i&&(i.setCabLight(!i.cabLightOn),this.toast(i.cabLightOn?"Свет кабины включён":"Свет кабины выключен"));break;case"radio":this.audio.radio(),i?.setButton("radio",!0),setTimeout(()=>i?.setButton("radio",!1),900);break}}updateStationLogic(t){const e=this.world,n=e.player,i=e.line.stationAtS(n.s,260),r=Math.abs(n.speed)<.35;this.boardingStation=r&&i&&Math.abs(i.s-n.s)<175?i:null,i&&Math.abs(i.s-n.s)<260?this.currentStationId!==i.def.id&&(this.currentStationId=i.def.id,this.onStationEnter(i)):i||(this.currentStationId=null);const a=e.line.speedLimitAt(n.s);Math.abs(n.speed)*3.6>a+4&&!this.paused&&(this._limitWarn-=t,this._limitWarn<=0&&(this._limitWarn=9,this.toast(`Превышение скорости: ${Math.round(Math.abs(n.speed)*3.6)} км/ч при ограничении ${a} км/ч`))),this.boardingStation&&this.dwellEnd>0&&e.hours>=this.dwellEnd&&!this._dwellAnnounced&&(this._dwellAnnounced=!0,this.showAnnounce(`Стоянка на станции ${this.boardingStation.def.name} завершена. Можно отправляться.`,4200),this.audio.chime()),Math.abs(n.speed)>1.5&&(this._dwellAnnounced=!1)}onStationEnter(t){const e=this.world;this.dwellEnd=e.hours+(t.def.dwell||1)/60,this._dwellAnnounced=!1,e.stationsPassed++,this.audio.chime();let n=t.def.tier===1?"Конечная станция маршрута":t.def.tier===2?"Крупный узел":"Станция";t.def.id===e.fromSt.def.id?n="Начальная станция маршрута":t.def.id===e.toSt.def.id&&(n="Конечная станция маршрута"),this.showAnnounce(`${t.def.name}. ${n}. Стоянка ${t.def.dwell||1} мин.`,6e3),this.audio.speak(`Станция ${t.def.name}. Стоянка ${t.def.dwell||1} минут`),this._scheduleT=.5,this.schedulePanelOpen()||this.renderSchedule()}checkCompletion(){const t=this.world;if(t.finished||t.config.from===t.config.to||Math.abs(t.player.s-t.startS)<300)return;const n=t.dir*(t.player.s-t.toS);n>=-2.5&&(Math.abs(t.player.speed)<1.6||n>140)&&this.finishTrip()}finishTrip(){const t=this.world;if(!t||t.finished)return;t.finished=!0,this.paused=!0,this.audio.setPaused(!0),this.saveGame(!0);const e=t.odometer/1e3,n=t.elapsedHours,i=n>.002?e/n:0;lt("finish-title").textContent=`${t.fromSt.def.name.toUpperCase()} — ${t.toSt.def.name.toUpperCase()}`,lt("finish-text").textContent=`Поезд ${t.player.locoDef.name} прибыл на станцию ${t.toSt.def.name}. Рейс выполнен.`,lt("finish-stats").innerHTML=`
      <div><b>${ci(t.odometer)} км</b><span>Пройдено</span></div>
      <div><b>${Rc(n)}</b><span>В пути</span></div>
      <div><b>${Math.round(i)} км/ч</b><span>Средняя скорость</span></div>
      <div><b>${t.stationsPassed}</b><span>Станций</span></div>`,lt("finish-modal").classList.remove("hidden"),this.showAnnounce("Рейс завершён. Поезд прибыл на конечную станцию.",6e3),this.audio.chime()}finishContinue(){const t=this.world;lt("finish-modal").classList.add("hidden"),this.paused=!1,this.audio.setPaused(!1),t&&(t.finished=!0,this.toast("Свободное движение после прибытия"))}updateAudio(t){const e=this.world;if(!e)return;const n=e.player,i=e.traffic.nearestTrainInfo(n.s,n.dir),r=e.line.sample(n.s,{});this.audio.update(t,{running:!this.paused&&!e.finished,speed:n.speed,throttle:n.throttle,brake:n.brakeApplied,curvature:r.curv,bridge:e.line.bridges.some(a=>Math.abs(a.s-n.s)<a.width),rain:e.sky.weather.rain||0,snow:e.sky.weather.snow||0,wind:e.sky.weather.wind||0,nearestTrainDist:i?i.dist:null,nearestRel:i?i.rel:0,wipers:!!this.wipersOn})}updateHud(t,e=!1){const n=this.world;if(!n||(this._hudT+=t,!e&&this._hudT<.1))return;const i=this._hudT;this._hudT=0;const r=n.player,a=Math.abs(r.speed)*3.6,o=n.line.speedLimitAt(r.s),c=n.traffic.getAspect(r.s,r.dir);lt("speed-value").textContent=String(Math.round(a));const l=lt("speed-limit");l.textContent=String(o),l.classList.toggle("over",a>o+2);let h="СТОЯНКА";a>1&&(h=r.brakeApplied>.06?"ТОРМОЖЕНИЕ":r.throttle>.03?"ТЯГА":"ВЫБЕГ"),a>o+2&&(h="ПРЕВЫШЕНИЕ"),lt("speed-state").textContent=h;const u=document.querySelectorAll(".signal-lights i");u.length===3&&(u[0].classList.toggle("on",c==="red"),u[1].classList.toggle("on",c==="yellow"),u[2].classList.toggle("on",c==="green")),lt("signal-label").textContent=c==="red"?"КРАСНЫЙ":c==="yellow"?"ЖЁЛТЫЙ":"ЗЕЛЁНЫЙ";const d=n.fromSt.s,p=n.toSt.s-d;lt("route-from").textContent=n.fromSt.def.name,lt("route-to").textContent=n.toSt.def.name;const g=Lt(p!==0?(r.s-d)/p:r.s/n.line.totalLength,0,1);lt("route-progress").style.width=(g*100).toFixed(2)+"%",lt("route-marker").style.left=(g*100).toFixed(2)+"%";const x=Math.abs(p)||n.line.totalLength;lt("route-km").textContent=`${ci(Lt(Math.abs(r.s-d),0,x))} / ${ci(x)} км`;const m=Math.abs(n.toS-r.s),f=n.line.stationIndexAhead(r.s,r.dir)||n.toSt,v=n.player.locoKind==="ep1m"?82:n.player.locoKind==="ed9m"?58:54;lt("route-eta").textContent=m<300?"ПРИБЫТИЕ":`~${Rc(m/(v/3.6)/3600)}`,lt("clock-time").textContent=ss(n.hours%24);const T=Math.floor(n.hours/24),M=new Date(2026,11,19+T);lt("clock-date").textContent=`${M.getDate()} ${cg[M.getMonth()]}`;const w=n.sky.getWeatherInfo();lt("weather-icon").textContent=w.icon,lt("weather-temp").textContent=w.temp;const E=xr[n.config.mode]||xr.free;lt("objective-title").textContent=E.name;let _=`Следуйте по маршруту ${n.fromSt.def.name} — ${n.toSt.def.name}`;f&&(_=`Следующая остановка: ${f.def.name} · ${rs(Math.abs(f.s-r.s))}`),n.config.mode==="freight"&&(_=`Доставить состав: ${n.toSt.def.name} · ${rs(m)}`),n.config.mode==="suburban"&&(_=`Пригородный рейс · ${f?f.def.name:n.toSt.def.name}`),lt("objective-text").textContent=_;const y=lt("next-stop");if(this.boardingStation&&a<1.2){const R=Math.max(0,(this.dwellEnd-n.hours)*60);y.innerHTML=`СТОЯНКА · <b>${this.boardingStation.def.name}</b> · ${Math.ceil(R)} МИН`}else f&&(y.innerHTML=`СЛЕДУЮЩАЯ · <b>${f.def.name}</b> · ${rs(Math.abs(f.s-r.s))}`);lt("throttle-fill").style.height=(r.throttle*100).toFixed(1)+"%",lt("throttle-knob").style.bottom=(r.throttle*100).toFixed(1)+"%",lt("throttle-value").textContent=String(Math.round(r.throttle*100)),lt("brake-fill").style.height=(r.brake*100).toFixed(1)+"%",lt("brake-knob").style.bottom=(r.brake*100).toFixed(1)+"%",lt("brake-value").textContent=String(Math.round(r.brake*100)),lt("btn-lights").classList.toggle("on",r.lightsOn),lt("btn-doors").classList.toggle("on",r.doorsTarget>.5),lt("btn-wipers").classList.toggle("on",!!this.wipersOn),r.cab&&(r.cab.setThrottle(r.throttle),r.cab.setBrake(r.brake),r.cab.setReverser(r.dir),r.cab.update({speed:a,brakePipe:5+r.brakeApplied*3.6,mainRes:8.6,current:r.throttle*1100,voltage:3e3,motorVoltage:r.throttle*1900,next:f?f.def.name:"—",dist:f?rs(Math.abs(f.s-r.s)):"—",signal:c,throttle:r.throttle,brake:r.brake,clock:ss(n.hours%24),km:ci(r.s)+" км",loco:r.locoDef.name},i))}schedulePanelOpen(){return!lt("schedule-panel").classList.contains("hidden")}closePanels(){for(const t of["map-panel","schedule-panel","pause-panel","settings-panel"]){const e=lt(t);e&&e.classList.add("hidden")}this.paused=!1,this.audio.setPaused(!1)}togglePanel(t){const e=lt(t);if(!e)return;const n=e.classList.contains("hidden");if(this.closePanels(),!!n){if(e.classList.remove("hidden"),(t==="pause-panel"||t==="settings-panel")&&(this.paused=!0,this.audio.setPaused(!0),this.audio.stopHorn()),t==="map-panel"){this.drawMap();const i=lt("map-info");i&&(i.textContent="Нажмите на станцию, чтобы увидеть информацию")}t==="schedule-panel"&&this.renderSchedule()}}renderSchedule(){const t=this.world,e=lt("schedule-list");if(!t||!e||!this.schedule)return;let n=-1;for(let r=0;r<this.schedule.length;r++)if(t.dir*(t.player.s-this.schedule[r].station.s)<0){n=r;break}const i=t.hours*3600;e.innerHTML=this.schedule.map((r,a)=>{const o=t.dir*(t.player.s-r.station.s)>0,c=!o&&i>r.arr+90,l=["schedule-row"];o&&l.push("passed"),a===n&&l.push("next");const h=Math.round(r.dwell/60);return`<div class="${l.join(" ")}">
        <div class="st-name"><i></i><b>${r.station.def.name}</b></div>
        <span class="${c?"late":""}">${ss(r.arr/3600)}</span>
        <span>${ss(r.dep/3600)}</span>
        <span>${h?h+" мин":"—"}</span>
      </div>`}).join("")}drawMap(){const t=this.world,e=lt("map-canvas");if(!t||!e||!t.mapBounds)return;const n=e.getBoundingClientRect();if(n.width<10||n.height<10)return;const i=Math.min(window.devicePixelRatio||1,2);(e.width!==Math.round(n.width*i)||e.height!==Math.round(n.height*i))&&(e.width=Math.round(n.width*i),e.height=Math.round(n.height*i));const r=e.getContext("2d");r.setTransform(i,0,0,i,0,0);const a=n.width,o=n.height;r.clearRect(0,0,a,o),r.fillStyle="#070b10",r.fillRect(0,0,a,o);const c=t.mapBounds,l=28,h=Math.max(1,c.maxX-c.minX),u=Math.max(1,c.maxZ-c.minZ),d=Math.min((a-l*2)/h,(o-l*2)/u),p=(a-h*d)/2-c.minX*d,g=(o-u*d)/2-c.minZ*d,x=R=>p+R*d,m=R=>g+R*d;this._mapTransform={scale:d,ox:p,oy:g},r.strokeStyle="rgba(255,255,255,0.035)",r.lineWidth=1;for(let R=0;R<a;R+=42)r.beginPath(),r.moveTo(R,0),r.lineTo(R,o),r.stroke();for(let R=0;R<o;R+=42)r.beginPath(),r.moveTo(0,R),r.lineTo(a,R),r.stroke();const f=t.line;r.lineWidth=2.2,r.strokeStyle="#566575",r.beginPath();for(let R=0;R<f.n;R+=10){const P=x(f.px[R]),C=m(f.pz[R]);R===0?r.moveTo(P,C):r.lineTo(P,C)}r.stroke();const v=f.indexAtS(t.startS),T=f.indexAtS(t.player.s),M=Math.min(v,T),w=Math.max(v,T);r.strokeStyle="#e0364a",r.lineWidth=2.6,r.beginPath();for(let R=M;R<=w;R+=6){const P=x(f.px[R]),C=m(f.pz[R]);R===M?r.moveTo(P,C):r.lineTo(P,C)}r.stroke();for(const R of f.stations){const P=x(R.x),C=m(R.z),D=R.def.tier===1?4.6:R.def.tier===2?3.4:2.2;r.beginPath(),r.arc(P,C,D,0,Math.PI*2),r.fillStyle="#f4c65a",r.fill(),R.def.tier<=2&&(r.fillStyle="rgba(220,228,236,0.82)",r.font="9px Inter, Arial, sans-serif",r.textAlign="left",r.fillText(R.def.name,P+7,C+3))}for(const R of t.traffic.ais){const P=f.sample(R.train.s,{});r.beginPath(),r.arc(x(P.x),m(P.z),2.6,0,Math.PI*2),r.fillStyle="#5aa9ff",r.fill()}const E=f.sample(t.player.s,{}),_=x(E.x),y=m(E.z);r.beginPath(),r.arc(_,y,8,0,Math.PI*2),r.fillStyle="rgba(255,59,59,0.22)",r.fill(),r.beginPath(),r.arc(_,y,4.2,0,Math.PI*2),r.fillStyle="#ff3b3b",r.fill()}bindMapClick(){const t=lt("map-canvas");t&&t.addEventListener("pointerdown",e=>{const n=this.world;if(!n||!this._mapTransform)return;const i=t.getBoundingClientRect(),r=e.clientX-i.left,a=e.clientY-i.top,o=this._mapTransform;let c=null,l=22;for(const h of n.line.stations){const u=o.ox+h.x*o.scale,d=o.oy+h.z*o.scale,p=Math.hypot(u-r,d-a);p<l&&(l=p,c=h)}if(c){const h=lt("map-info"),u=Math.abs(c.s-n.player.s);h.innerHTML=`<b>${c.def.name}</b> · ${c.def.region} · ${ci(c.s)} км от Мурманска · ${rs(u)} от поезда<br><span style="color:#8d97a4">${c.def.desc}</span>`}})}bindHud(){const t=(o,c,l)=>{const h=lt(o);h&&h.addEventListener(c,l)};t("btn-map","click",()=>this.togglePanel("map-panel")),t("btn-schedule","click",()=>this.togglePanel("schedule-panel")),t("btn-pause","click",()=>this.togglePanel("pause-panel")),t("btn-resume","click",()=>this.closePanels()),t("btn-save","click",()=>{this.saveGame(!1);const o=lt("pause-info");o&&(o.textContent=`Сохранено · ${ci(this.world?.player.s||0)} км · ${ss((this.world?.hours||0)%24)}`)}),t("btn-settings","click",()=>this.togglePanel("settings-panel")),t("btn-quit","click",()=>{this.saveGame(!0),this.toMenu()}),t("btn-cam","click",()=>this.cycleCamera());for(const o of document.querySelectorAll("#cam-modes button"))o.addEventListener("click",()=>this.setCameraMode(o.dataset.cam));const e=lt("btn-horn");e&&(e.addEventListener("pointerdown",o=>{o.stopPropagation(),this.hornStart()}),e.addEventListener("pointerup",()=>this.hornStop()),e.addEventListener("pointerleave",()=>this.hornStop()),e.addEventListener("pointercancel",()=>this.hornStop())),t("btn-lights","click",()=>this.toggleLights()),t("btn-wipers","click",()=>this.toggleWipers()),t("btn-doors","click",()=>this.toggleDoors()),t("btn-finish-menu","click",()=>this.toMenu()),t("btn-finish-continue","click",()=>this.finishContinue());for(const o of document.querySelectorAll("[data-close]"))o.addEventListener("click",()=>this.closePanels());t("time-scale-select","change",o=>{this.settings.timeScale=Number(o.target.value)||1,this.saveSettings(),this.toast(`Скорость времени ×${this.settings.timeScale}`)}),t("game-quality-select","change",o=>{this.settings.quality=o.target.value,this.saveSettings(),this.applyQuality(),this.toast("Графика: "+o.target.value)}),t("cam-sensitivity","input",o=>{this.settings.camSensitivity=Number(o.target.value)||1,this.saveSettings()}),t("volume-range","input",o=>{this.settings.volume=Number(o.target.value),this.audio.setVolume(this.settings.volume),this.saveSettings()}),t("btn-reset-layout","click",()=>{this.lookYaw=0,this.lookPitch=0,this.freePitch=.34,this.freeDist=52,this.toast("Расположение камеры и кнопок сброшено")});const n=lt("cam-sensitivity");n&&(n.value=String(this.settings.camSensitivity));const i=lt("volume-range");i&&(i.value=String(this.settings.volume));const r=lt("game-quality-select");r&&(r.value=this.settings.quality);const a=(o,c)=>{const l=document.querySelector(`#${o} .lever-track`);if(!l)return;let h=!1;const u=p=>{const g=l.getBoundingClientRect(),x=Lt(1-(p.clientY-g.top)/g.height,0,1);c(x)};l.addEventListener("pointerdown",p=>{p.stopPropagation(),h=!0;try{l.setPointerCapture(p.pointerId)}catch{}u(p)}),l.addEventListener("pointermove",p=>{h&&(p.stopPropagation(),u(p))});const d=()=>{h=!1};l.addEventListener("pointerup",d),l.addEventListener("pointercancel",d)};a("throttle-column",o=>{this.world&&(this.world.player.throttle=o,this.world.player.cab?.setThrottle(o))}),a("brake-column",o=>{this.world&&(this.world.player.brake=o,this.world.player.cab?.setBrake(o))}),this.bindMapClick()}bindMenuExtras(){const t=lt("menu-settings-modal"),e=lt("btn-menu-settings"),n=lt("btn-menu-settings-close");e&&e.addEventListener("click",()=>t.classList.remove("hidden")),n&&n.addEventListener("click",()=>t.classList.add("hidden")),t&&t.addEventListener("click",c=>{c.target===t&&t.classList.add("hidden")});const i=lt("menu-volume-range");i&&(i.value=String(this.settings.volume),i.addEventListener("input",()=>{this.settings.volume=Number(i.value),this.audio.setVolume(this.settings.volume),this.saveSettings()}));const r=lt("menu-quality-select");r&&(r.value=this.settings.quality,r.addEventListener("change",()=>{this.settings.quality=r.value,this.menu.state.quality=r.value,this.menu.el.quality&&(this.menu.el.quality.value=r.value),this.saveSettings(),this.toastMenu("Графика по умолчанию: "+r.value)}));const a=lt("btn-menu-clear-save");a&&a.addEventListener("click",()=>this.clearSave());const o=lt("btn-setup-close");o&&o.addEventListener("click",()=>{const c=lt("setup-panel");c&&c.classList.add("hidden")})}applyQuality(){const t=this.settings.quality;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,Ta[t]||1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1);const e=this.world;e&&(e.terrain.viewDist=qg[t]||2700,e.terrain.maxBuilds=t==="low"||t==="medium"?1:2,e.track.maxChunkBuilds=t==="low"?1:2,e.traffic.maxAI={low:3,medium:4,high:5,ultra:6}[t]||4)}toMenu(){this.state="menu",this.keys.clear(),this.hornStop(),this.closePanels(),this.paused=!1,this.audio.setPaused(!0),this.disposeWorld(),lt("game").classList.add("hidden"),lt("finish-modal").classList.add("hidden"),lt("loading").classList.add("hidden"),this.menu.el.menu.classList.remove("hidden"),this.menu.preview.currentKey="",this.menu.rebuildPreview(),this.menu.resizePreview(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.updateMenuSaveInfo(),this.camMode="cab",this._camInit=!1}toast(t,e=3200){const n=lt("toast");n&&(n.textContent=t,n.classList.add("show"),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>n.classList.remove("show"),e))}toastMenu(t,e=2800){let n=lt("menu-toast");n||(n=document.createElement("div"),n.id="menu-toast",n.style.cssText="position:fixed;left:50%;bottom:34px;transform:translateX(-50%) translateY(8px);background:rgba(8,12,17,.94);border:1px solid rgba(255,255,255,.16);border-left:3px solid #f4c65a;padding:10px 18px;border-radius:8px;font-size:12px;color:#eef1f4;opacity:0;transition:.25s;z-index:80;pointer-events:none",document.getElementById("app").appendChild(n)),n.textContent=t,n.style.opacity="1",n.style.transform="translateX(-50%) translateY(0)",clearTimeout(this._menuToastTimer),this._menuToastTimer=setTimeout(()=>{n.style.opacity="0",n.style.transform="translateX(-50%) translateY(8px)"},e)}showAnnounce(t,e=5e3){const n=lt("announce"),i=lt("announce-text");!n||!i||(i.textContent=t,n.classList.add("show"),clearTimeout(this._announceTimer),this._announceTimer=setTimeout(()=>n.classList.remove("show"),e))}showSubtitle(t,e=3600){const n=lt("subtitle");n&&(n.textContent=t,n.classList.add("show"),clearTimeout(this._subtitleTimer),this._subtitleTimer=setTimeout(()=>n.classList.remove("show"),e))}}function Rc(s){const t=Math.max(0,Math.round(s*60)),e=Math.floor(t/60),n=t%60;return e<=0?`${n} мин`:`${e} ч ${n} мин`}function Cc(){try{window.__rzd=new Yg}catch(s){console.error("RZD simulator failed to boot",s);const t=document.getElementById("loader-text");t&&(t.textContent="Не удалось запустить WebGL: "+(s&&s.message?s.message:s));const e=document.getElementById("loading");e&&e.classList.remove("hidden");const n=document.getElementById("menu");n&&n.classList.add("hidden")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Cc):Cc();
