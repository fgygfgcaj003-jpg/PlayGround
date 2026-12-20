(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const yo="187",Xh=0,il=1,qh=2,dr=1,Yh=2,fs=3,gi=0,We=1,He=2,Gi=0,ms=1,sl=2,rl=3,al=4,Kh=5,ki=100,$h=101,Zh=102,Jh=103,Qh=104,jh=200,tu=201,eu=202,nu=203,Nc=204,Uc=205,iu=206,su=207,ru=208,au=209,ou=210,lu=211,cu=212,hu=213,uu=214,Pa=0,La=1,Ia=2,xs=3,Da=4,Na=5,Ua=6,Fa=7,Fc=0,du=1,fu=2,Un=0,Oc=1,Bc=2,zc=3,bo=4,kc=5,Gc=6,Hc=7,Vc=300,Wi=301,_s=302,Yr=303,Kr=304,vs=1e3,Nn=1001,Oa=1002,Le=1003,pu=1004,Ps=1005,$e=1006,$r=1007,Zn=1008,Qe=1009,Wc=1010,Xc=1011,Ms=1012,wo=1013,bn=1014,pn=1015,wn=1016,Eo=1017,To=1018,Xi=1020,qc=35902,Yc=35899,Kc=1021,$c=1022,Sn=1023,Qn=1026,Jn=1027,Ao=1028,Ro=1029,xi=1030,Co=1031,Po=1033,fr=33776,pr=33777,mr=33778,gr=33779,Ba=35840,za=35841,ka=35842,Ga=35843,Ha=36196,Va=37492,Wa=37496,Xa=37488,qa=37489,Sr=37490,Ya=37491,Ka=37808,$a=37809,Za=37810,Ja=37811,Qa=37812,ja=37813,to=37814,eo=37815,no=37816,io=37817,so=37818,ro=37819,ao=37820,oo=37821,lo=36492,co=36494,ho=36495,uo=36283,fo=36284,yr=36285,po=36286,mu=3200,mo=0,gu=1,$n="",Ce="srgb",br="srgb-linear",wr="linear",re="srgb",Zr=7680,xu=519,_u=512,vu=513,Mu=514,Zc=515,Su=516,yu=517,Jc=518,Qc=519,jc=35044,qi=35048,ol="300 es",mn=2e3,Ss=2001;function bu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Er(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function wu(){const r=Er("canvas");return r.style.display="block",r}const ll={};function Tr(...r){const t="THREE."+r.shift();console.log(t,...r)}function th(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Nt(...r){r=th(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function jt(...r){r=th(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Hi(...r){const t=r.join(" ");t in ll||(ll[t]=!0,Nt(...r))}function Eu(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Tu={[Pa]:Pa,[Ia]:Ua,[Da]:Da,[xs]:Na,[La]:La,[Ua]:Ia,[Fa]:Fa,[Na]:xs};class _i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jr=Math.PI/180,Ar=180/Math.PI;function vi(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[r&255]+Ue[r>>8&255]+Ue[r>>16&255]+Ue[r>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Kt(r,t,e){return Math.max(t,Math.min(e,r))}function Au(r,t){return(r%t+t)%t}function Qr(r,t,e){return(1-e)*r+e*t}function Ru(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Fr(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eh(r,t){if(t.constructor===Float32Array)return r;const e=Fr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function nh(r,t){if(t.constructor===Float32Array)return r;const e=Fr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}const Go=class Go{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Go.prototype.isVector2=!0;let Ut=Go;class ti{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],m=s[a+2],_=s[a+3];if(u!==_||c!==d||l!==f||h!==m){let g=c*d+l*f+h*m+u*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){const v=Math.acos(g),T=Math.sin(v);p=Math.sin(p*v)/T,o=Math.sin(o*v)/T,c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+_*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+_*o;const v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return t[e]=o*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-o*f,t[e+2]=l*m+h*f+o*d-c*u,t[e+3]=h*m-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),f=c(i/2),m=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ho=class Ho{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jr.copy(this).projectOnVector(t),this.sub(jr)}reflect(t){return this.sub(jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ho.prototype.isVector3=!0;let U=Ho;const jr=new U,cl=new ti,Vo=class Vo{constructor(t,e,n,i,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l)}set(t,e,n,i,s,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],v=i[1],T=i[4],S=i[7],y=i[2],E=i[5],x=i[8];return s[0]=a*_+o*v+c*y,s[3]=a*g+o*T+c*E,s[6]=a*p+o*S+c*x,s[1]=l*_+h*v+u*y,s[4]=l*g+h*T+u*E,s[7]=l*p+h*S+u*x,s[2]=d*_+f*v+m*y,s[5]=d*g+f*T+m*E,s[8]=d*p+f*S+m*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*c)*_,t[5]=(i*s-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ta.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ta.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vo.prototype.isMatrix3=!0;let Bt=Vo;const ta=new Bt,hl=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ul=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cu(){const r={enabled:!0,workingColorSpace:br,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===re&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?wr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[br]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:hl,fromXYZ:ul,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:re,toXYZ:hl,fromXYZ:ul,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),r}const Zt=Cu();function Fn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Vi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let bi;class Pu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bi===void 0&&(bi=Er("canvas")),bi.width=t.width,bi.height=t.height;const i=bi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Er("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Fn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lu=0;class Lo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ea(i[a].image)):s.push(ea(i[a]))}else s=ea(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function ea(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Pu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}let Iu=0;const na=new U;class Be extends _i{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=Nn,i=Nn,s=$e,a=Zn,o=Sn,c=Qe,l=Be.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=vi(),this.name="",this.source=new Lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(na).x}get height(){return this.source.getSize(na).y}get depth(){return this.source.getSize(na).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vs:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vs:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Vc;Be.DEFAULT_ANISOTROPY=1;const Wo=class Wo{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(l+1)/2,S=(f+1)/2,y=(p+1)/2,E=(h+d)/4,x=(u+_)/4,M=(m+g)/4;return T>S&&T>y?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=E/n,s=x/n):S>y?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=E/i,s=M/i):y<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(y),n=x/s,i=M/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wo.prototype.isVector4=!0;let xe=Wo;class Du extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Be({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Lo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends Du{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ih extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nu extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ur=class Ur{constructor(t,e,n,i,s,a,o,c,l,h,u,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l,h,u,d,f,m,_,g)}set(t,e,n,i,s,a,o,c,l,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ur().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/wi.setFromMatrixColumn(t,0).length(),s=1/wi.setFromMatrixColumn(t,1).length(),a=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,m=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d+_*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,m=o*h,_=o*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uu,t,Fu)}lookAt(t,e,n){const i=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Gn.crossVectors(n,Ze),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Gn.crossVectors(n,Ze)),Gn.normalize(),Ls.crossVectors(Ze,Gn),i[0]=Gn.x,i[4]=Ls.x,i[8]=Ze.x,i[1]=Gn.y,i[5]=Ls.y,i[9]=Ze.y,i[2]=Gn.z,i[6]=Ls.z,i[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],T=n[7],S=n[11],y=n[15],E=i[0],x=i[4],M=i[8],A=i[12],C=i[1],P=i[5],D=i[9],z=i[13],L=i[2],B=i[6],q=i[10],k=i[14],it=i[3],G=i[7],O=i[11],K=i[15];return s[0]=a*E+o*C+c*L+l*it,s[4]=a*x+o*P+c*B+l*G,s[8]=a*M+o*D+c*q+l*O,s[12]=a*A+o*z+c*k+l*K,s[1]=h*E+u*C+d*L+f*it,s[5]=h*x+u*P+d*B+f*G,s[9]=h*M+u*D+d*q+f*O,s[13]=h*A+u*z+d*k+f*K,s[2]=m*E+_*C+g*L+p*it,s[6]=m*x+_*P+g*B+p*G,s[10]=m*M+_*D+g*q+p*O,s[14]=m*A+_*z+g*k+p*K,s[3]=v*E+T*C+S*L+y*it,s[7]=v*x+T*P+S*B+y*G,s[11]=v*M+T*D+S*q+y*O,s[15]=v*A+T*z+S*k+y*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15],v=c*f-l*d,T=o*f-l*u,S=o*d-c*u,y=a*f-l*h,E=a*d-c*h,x=a*u-o*h;return e*(_*v-g*T+p*S)-n*(m*v-g*y+p*E)+i*(m*T-_*y+p*x)-s*(m*S-_*E+g*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(s*h-o*c)+i*(s*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],v=e*o-n*a,T=e*c-i*a,S=e*l-s*a,y=n*c-i*o,E=n*l-s*o,x=i*l-s*c,M=h*_-u*m,A=h*g-d*m,C=h*p-f*m,P=u*g-d*_,D=u*p-f*_,z=d*p-f*g,L=v*z-T*D+S*P+y*C-E*A+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/L;return t[0]=(o*z-c*D+l*P)*B,t[1]=(i*D-n*z-s*P)*B,t[2]=(_*x-g*E+p*y)*B,t[3]=(d*E-u*x-f*y)*B,t[4]=(c*C-a*z-l*A)*B,t[5]=(e*z-i*C+s*A)*B,t[6]=(g*S-m*x-p*T)*B,t[7]=(h*x-d*S+f*T)*B,t[8]=(a*D-o*C+l*M)*B,t[9]=(n*C-e*D-s*M)*B,t[10]=(m*E-_*S+p*v)*B,t[11]=(u*S-h*E-f*v)*B,t[12]=(o*A-a*P-c*M)*B,t[13]=(e*P-n*A+i*M)*B,t[14]=(_*T-m*y-g*v)*B,t[15]=(h*y-u*T+d*v)*B,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,m=s*u,_=a*h,g=a*u,p=o*u,v=c*l,T=c*h,S=c*u,y=n.x,E=n.y,x=n.z;return i[0]=(1-(_+p))*y,i[1]=(f+S)*y,i[2]=(m-T)*y,i[3]=0,i[4]=(f-S)*E,i[5]=(1-(d+p))*E,i[6]=(g+v)*E,i[7]=0,i[8]=(m+T)*x,i[9]=(g-v)*x,i[10]=(1-(d+_))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=wi.set(i[0],i[1],i[2]).length();const o=wi.set(i[4],i[5],i[6]).length(),c=wi.set(i[8],i[9],i[10]).length();s<0&&(a=-a),hn.copy(this);const l=1/a,h=1/o,u=1/c;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,i,s,a,o=mn,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let m,_;if(c)m=s/(a-s),_=a*s/(a-s);else if(o===mn)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Ss)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=mn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let m,_;if(c)m=1/(a-s),_=a/(a-s);else if(o===mn)m=-2/(a-s),_=-(a+s)/(a-s);else if(o===Ss)m=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ur.prototype.isMatrix4=!0;let te=Ur;const wi=new U,hn=new te,Uu=new U(0,0,0),Fu=new U(1,1,1),Gn=new U,Ls=new U,Ze=new U,dl=new te,fl=new ti;class En{constructor(t=0,e=0,n=0,i=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fl.setFromEuler(this),this.setFromQuaternion(fl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Io{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ou=0;const pl=new U,Ei=new ti,An=new te,Is=new U,Qi=new U,Bu=new U,zu=new ti,ml=new U(1,0,0),gl=new U(0,1,0),xl=new U(0,0,1),_l={type:"added"},ku={type:"removed"},Ti={type:"childadded",child:null},ia={type:"childremoved",child:null};class de extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new U,e=new En,n=new ti,i=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Bt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(ml,t)}rotateY(t){return this.rotateOnAxis(gl,t)}rotateZ(t){return this.rotateOnAxis(xl,t)}translateOnAxis(t,e){return pl.copy(t).applyQuaternion(this.quaternion),this.position.add(pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ml,t)}translateY(t){return this.translateOnAxis(gl,t)}translateZ(t){return this.translateOnAxis(xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Is.copy(t):Is.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Qi,Is,this.up):An.lookAt(Is,Qi,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),Ei.setFromRotationMatrix(An),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_l),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),ia.child=t,this.dispatchEvent(ia),ia.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_l),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}de.DEFAULT_UP=new U(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jt extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gu={type:"move"};class sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gu)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function ra(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=Au(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ra(a,s,t+1/3),this.g=ra(a,s,t),this.b=ra(a,s,t-1/3)}return Zt.colorSpaceToWorking(this,i),this}setStyle(t,e=Ce){function n(s){s!==void 0&&parseFloat(s)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=sh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Zt.workingToColorSpace(Fe.copy(this),t),Math.round(Kt(Fe.r*255,0,255))*65536+Math.round(Kt(Fe.g*255,0,255))*256+Math.round(Kt(Fe.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(Fe.copy(this),e);const n=Fe.r,i=Fe.g,s=Fe.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Ce){Zt.workingToColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,i=Fe.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(Ds);const n=Qr(Hn.h,Ds.h,e),i=Qr(Hn.s,Ds.s,e),s=Qr(Hn.l,Ds.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new bt;bt.NAMES=sh;class Do{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new Do(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class No{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new No(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class go extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const un=new U,Rn=new U,aa=new U,Cn=new U,Ai=new U,Ri=new U,vl=new U,oa=new U,la=new U,ca=new U,ha=new xe,ua=new xe,da=new xe;class an{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){un.subVectors(i,e),Rn.subVectors(n,e),aa.subVectors(t,e);const a=un.dot(un),o=un.dot(Rn),c=un.dot(aa),l=Rn.dot(Rn),h=Rn.dot(aa),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return s.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,i,s,a,o,c){return this.getBarycoord(t,e,n,i,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Cn.x),c.addScaledVector(a,Cn.y),c.addScaledVector(o,Cn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,a){return ha.setScalar(0),ua.setScalar(0),da.setScalar(0),ha.fromBufferAttribute(t,e),ua.fromBufferAttribute(t,n),da.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ha,s.x),a.addScaledVector(ua,s.y),a.addScaledVector(da,s.z),a}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),Rn.subVectors(t,e),un.cross(Rn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),un.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return an.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Ai.subVectors(i,n),Ri.subVectors(s,n),oa.subVectors(t,n);const c=Ai.dot(oa),l=Ri.dot(oa);if(c<=0&&l<=0)return e.copy(n);la.subVectors(t,i);const h=Ai.dot(la),u=Ri.dot(la);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Ai,a);ca.subVectors(t,s);const f=Ai.dot(ca),m=Ri.dot(ca);if(m>=0&&f<=m)return e.copy(s);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Ri,o);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return vl.subVectors(s,i),o=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(vl,o);const p=1/(g+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Ai,a).addScaledVector(Ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Mi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ns.copy(n.boundingBox)),Ns.applyMatrix4(t.matrixWorld),this.union(Ns)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ji),Us.subVectors(this.max,ji),Ci.subVectors(t.a,ji),Pi.subVectors(t.b,ji),Li.subVectors(t.c,ji),Vn.subVectors(Pi,Ci),Wn.subVectors(Li,Pi),ri.subVectors(Ci,Li);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ri.z,ri.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ri.z,0,-ri.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ri.y,ri.x,0];return!fa(e,Ci,Pi,Li,Us)||(e=[1,0,0,0,1,0,0,0,1],!fa(e,Ci,Pi,Li,Us))?!1:(Fs.crossVectors(Vn,Wn),e=[Fs.x,Fs.y,Fs.z],fa(e,Ci,Pi,Li,Us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Pn=[new U,new U,new U,new U,new U,new U,new U,new U],dn=new U,Ns=new Mi,Ci=new U,Pi=new U,Li=new U,Vn=new U,Wn=new U,ri=new U,ji=new U,Us=new U,Fs=new U,ai=new U;function fa(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ai.fromArray(r,s);const o=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),c=t.dot(ai),l=e.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Se=new U,Os=new Ut;let Hu=0;class je extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jc,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?Fr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Os.fromBufferAttribute(this,e),Os.applyMatrix3(t),this.setXY(e,Os.x,Os.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):nh(t,this.array)}}class rh extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ah extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Vu=new Mi,ts=new U,pa=new U;class Si{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Vu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);const e=ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ts,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(pa)),this.expandByPoint(ts.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Wu=0;const rn=new te,ma=new de,Ii=new U,Je=new Mi,es=new Mi,Re=new U;class _e extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?ah:rh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Bt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return ma.lookAt(t),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Je.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(Je.min,es.min),Je.expandByPoint(Re),Re.addVectors(Je.max,es.max),Je.expandByPoint(Re)):(Je.expandByPoint(es.min),Je.expandByPoint(es.max))}Je.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Re.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Re.fromBufferAttribute(o,l),c&&(Ii.fromBufferAttribute(t,l),Re.add(Ii)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new U,c[A]=new U;const h=new U,u=new U,d=new U,f=new Ut,m=new Ut,_=new Ut,g=new U,p=new U;function v(A,C,P){l[A]=l[C]=l[P]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,P),f.fromBufferAttribute(s,A),m.fromBufferAttribute(s,C),_.fromBufferAttribute(s,P),u.sub(h),d.sub(h),m.sub(f),_.sub(f);const D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(D),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(D),o[A].add(g),o[C].add(g),o[P].add(g),c[A].add(p),c[C].add(p),c[P].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let A=0,C=T.length;A<C;++A){const P=T[A],D=P.start,z=P.count;for(let L=D,B=D+z;L<B;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const S=new U,y=new U,E=new U,x=new U;function M(A){E.fromBufferAttribute(i,A),x.copy(E);const C=o[A];S.copy(C),S.sub(E.multiplyScalar(E.dot(C))).normalize(),y.crossVectors(x,C);const D=y.dot(c[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,D)}for(let A=0,C=n.count;A<C;++A)l[A]&&M(A);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new U,s=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new je(d,h,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ml(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Ml(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ml(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=vi()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const ke=new U;class Rr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Fr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Tr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Rr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Tr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):nh(t,this.data.array)}}const ga=new U,qu=new U,Yu=new Bt;class Kn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ga.subVectors(n,e).cross(qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(ga),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yu.getNormalMatrix(t),i=this.coplanarPoint(ga).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Ku=0;class ei extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=ms,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Uc,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class oh extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Di;const ns=new U,Ni=new U,Ui=new U,Fi=new Ut,is=new Ut,lh=new te,Bs=new U,ss=new U,zs=new U,Sl=new Ut,xa=new Ut,yl=new Ut;class $u extends de{constructor(t=new oh){if(super(),this.isSprite=!0,this.type="Sprite",Di===void 0){Di=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xu(e,5);Di.setIndex([0,1,2,0,2,3]),Di.setAttribute("position",new Rr(n,3,0,!1)),Di.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=Di,this.material=t,this.center=new Ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),lh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ui.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Ui.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;ks(Bs.set(-.5,-.5,0),Ui,a,Ni,i,s),ks(ss.set(.5,-.5,0),Ui,a,Ni,i,s),ks(zs.set(.5,.5,0),Ui,a,Ni,i,s),Sl.set(0,0),xa.set(1,0),yl.set(1,1);let o=t.ray.intersectTriangle(Bs,ss,zs,!1,ns);if(o===null&&(ks(ss.set(-.5,.5,0),Ui,a,Ni,i,s),xa.set(0,1),o=t.ray.intersectTriangle(Bs,zs,ss,!1,ns),o===null))return;const c=t.ray.origin.distanceTo(ns);c<t.near||c>t.far||e.push({distance:c,point:ns.clone(),uv:an.getInterpolation(ns,Bs,ss,zs,Sl,xa,yl,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function ks(r,t,e,n,i,s){Fi.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(is.x=s*Fi.x-i*Fi.y,is.y=i*Fi.x+s*Fi.y):is.copy(Fi),r.copy(t),r.x+=is.x,r.y+=is.y,r.applyMatrix4(lh)}const Ln=new U,_a=new U,Gs=new U,Hs=new U;class Or{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){_a.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),Hs.copy(this.origin).sub(_a);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Gs),o=Hs.dot(this.direction),c=-Hs.dot(Gs),l=Hs.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=s*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(_a).addScaledVector(Gs,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ln.subVectors(t.center,this.origin);const n=Ln.dot(this.direction),i=Ln.dot(Ln)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,i,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,g=e.z-a.z,p=n.x-a.x,v=n.y-a.y,T=n.z-a.z,S=Math.abs(c),y=Math.abs(l),E=Math.abs(h);let x,M,A,C,P,D,z,L,B,q,k,it;if(S>=y&&S>=E?(A=c,D=u,B=m,it=p,c>=0?(x=l,M=h,C=d,P=f,z=_,L=g,q=v,k=T):(x=h,M=l,C=f,P=d,z=g,L=_,q=T,k=v)):y>=E?(A=l,D=d,B=_,it=v,l>=0?(x=h,M=c,C=f,P=u,z=g,L=m,q=T,k=p):(x=c,M=h,C=u,P=f,z=m,L=g,q=p,k=T)):(A=h,D=f,B=g,it=T,h>=0?(x=c,M=l,C=u,P=d,z=m,L=_,q=p,k=v):(x=l,M=c,C=d,P=u,z=_,L=m,q=v,k=p)),A===0)return null;const G=x/A,O=M/A,K=1/A,st=C-G*D,St=P-O*D,X=z-G*B,tt=L-O*B,xt=q-G*it,Z=k-O*it,nt=xt*tt-Z*X,_t=st*Z-St*xt,$t=X*St-tt*st;if(i){if(nt<0||_t<0||$t<0)return null}else if((nt<0||_t<0||$t<0)&&(nt>0||_t>0||$t>0))return null;const wt=nt+_t+$t;if(wt===0)return null;const Ht=K*(nt*D+_t*B+$t*it);return(wt>0?Ht<0:Ht>0)?null:this.at(Ht/wt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const bl=new te,oi=new Or,Vs=new Si,wl=new U,Ws=new U,Xs=new U,qs=new U,va=new U,Ys=new U,El=new U,Ks=new U;class Pt extends de{constructor(t=new _e,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Ys.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],u=s[c];h!==0&&(va.fromBufferAttribute(u,t),a?Ys.addScaledVector(va,h):Ys.addScaledVector(va.sub(e),h))}e.add(Ys)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(s),oi.copy(t.ray).recast(t.near),!(Vs.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Vs,wl)===null||oi.origin.distanceToSquared(wl)>(t.far-t.near)**2))&&(bl.copy(s).invert(),oi.copy(t.ray).applyMatrix4(bl),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,y=T;S<y;S+=3){const E=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);i=$s(this,p,t,n,l,h,u,E,x,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=o.getX(g),T=o.getX(g+1),S=o.getX(g+2);i=$s(this,a,t,n,l,h,u,v,T,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,y=T;S<y;S+=3){const E=S,x=S+1,M=S+2;i=$s(this,p,t,n,l,h,u,E,x,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=g,T=g+1,S=g+2;i=$s(this,a,t,n,l,h,u,v,T,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Zu(r,t,e,n,i,s,a,o){let c;if(t.side===We?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,t.side===gi,o),c===null)return null;Ks.copy(o),Ks.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Ks);return l<e.near||l>e.far?null:{distance:l,point:Ks.clone(),object:r}}function $s(r,t,e,n,i,s,a,o,c,l){r.getVertexPosition(o,Ws),r.getVertexPosition(c,Xs),r.getVertexPosition(l,qs);const h=Zu(r,t,e,n,Ws,Xs,qs,El);if(h){const u=new U;an.getBarycoord(El,Ws,Xs,qs,u),i&&(h.uv=an.getInterpolatedAttribute(i,o,c,l,u,new Ut)),s&&(h.uv1=an.getInterpolatedAttribute(s,o,c,l,u,new Ut)),a&&(h.normal=an.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new U,materialIndex:0};an.getNormal(Ws,Xs,qs,d.normal),h.face=d,h.barycoord=u}return h}class ch extends Be{constructor(t=null,e=1,n=1,i,s,a,o,c,l=Le,h=Le,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tl extends je{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Oi=new te,Al=new te,Zs=[],Rl=new Mi,Ju=new te,rs=new Pt,as=new Si;class On extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ju)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),Rl.copy(t.boundingBox).applyMatrix4(Oi),this.boundingBox.union(Rl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),as.copy(t.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(as)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(n),t.ray.intersectsSphere(as)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Oi),Al.multiplyMatrices(n,Oi),rs.matrixWorld=Al,rs.raycast(t,Zs);for(let a=0,o=Zs.length;a<o;a++){const c=Zs[a];c.instanceId=s,c.object=this,e.push(c)}Zs.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ch(new Float32Array(i*this.count),i,this.count,Ao,pn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const li=new Si,Qu=new Ut(.5,.5),Js=new U;class ys{constructor(t=new Kn,e=new Kn,n=new Kn,i=new Kn,s=new Kn,a=new Kn){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],_=s[9],g=s[10],p=s[11],v=s[12],T=s[13],S=s[14],y=s[15];if(i[0].setComponents(l-a,f-h,p-m,y-v).normalize(),i[1].setComponents(l+a,f+h,p+m,y+v).normalize(),i[2].setComponents(l+o,f+u,p+_,y+T).normalize(),i[3].setComponents(l-o,f-u,p-_,y-T).normalize(),n)i[4].setComponents(c,d,g,S).normalize(),i[5].setComponents(l-c,f-d,p-g,y-S).normalize();else if(i[4].setComponents(l-c,f-d,p-g,y-S).normalize(),e===mn)i[5].setComponents(l+c,f+d,p+g,y+S).normalize();else if(e===Ss)i[5].setComponents(c,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){li.center.set(0,0,0);const e=Qu.distanceTo(t.center);return li.radius=.7071067811865476+e,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Js.x=i.normal.x>0?t.max.x:t.min.x,Js.y=i.normal.y>0?t.max.y:t.min.y,Js.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Cl=new te;class Uo{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const s=e[i];Cl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new ys),n[i].setFromProjectionMatrix(Cl,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ys),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Uo().copy(this)}}class hh extends ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Cr=new U,Pr=new U,Pl=new te,os=new Or,Qs=new Si,Ma=new U,Ll=new U;let ju=class extends de{constructor(t=new _e,e=new hh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Cr.fromBufferAttribute(e,i-1),Pr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Cr.distanceTo(Pr);t.setAttribute("lineDistance",new ie(n,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(i),Qs.radius+=s,t.ray.intersectsSphere(Qs)===!1)return;Pl.copy(i).invert(),os.copy(t.ray).applyMatrix4(Pl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){const p=h.getX(_),v=h.getX(_+1),T=js(this,t,os,c,p,v,_);T&&e.push(T)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=js(this,t,os,c,_,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){const p=js(this,t,os,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=js(this,t,os,c,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function js(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if(Cr.fromBufferAttribute(o,i),Pr.fromBufferAttribute(o,s),e.distanceSqToSegment(Cr,Pr,Ma,Ll)>n)return;Ma.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Ma);if(!(l<t.near||l>t.far))return{distance:l,point:Ll.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Il=new U,Dl=new U;class td extends ju{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Il.fromBufferAttribute(e,i),Dl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Il.distanceTo(Dl);t.setAttribute("lineDistance",new ie(n,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uh extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nl=new te,xo=new Or,tr=new Si,er=new U;class ed extends de{constructor(t=new _e,e=new uh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(i),tr.radius+=s,t.ray.intersectsSphere(tr)===!1)return;Nl.copy(i).invert(),xo.copy(t.ray).applyMatrix4(Nl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,_=f;m<_;m++){const g=l.getX(m);er.fromBufferAttribute(u,g),Ul(er,g,c,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)er.fromBufferAttribute(u,m),Ul(er,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ul(r,t,e,n,i,s,a){const o=xo.distanceSqToPoint(r);if(o<e){const c=new U;xo.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class dh extends Be{constructor(t=[],e=Wi,n,i,s,a,o,c,l,h){super(t,e,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yi extends Be{constructor(t,e,n,i,s,a,o,c,l){super(t,e,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yi extends Be{constructor(t,e,n=bn,i,s,a,o=Le,c=Le,l,h=Qn,u=1){if(h!==Qn&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class fh extends Yi{constructor(t,e=bn,n=Wi,i,s,a=Le,o=Le,c,l=Qn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ph extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ae extends _e{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,s,0),m("z","y","x",1,-1,n,e,-t,a,s,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function m(_,g,p,v,T,S,y,E,x,M,A){const C=S/x,P=y/M,D=S/2,z=y/2,L=E/2,B=x+1,q=M+1;let k=0,it=0;const G=new U;for(let O=0;O<q;O++){const K=O*P-z;for(let st=0;st<B;st++){const St=st*C-D;G[_]=St*v,G[g]=K*T,G[p]=L,l.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[p]=E>0?1:-1,h.push(G.x,G.y,G.z),u.push(st/x),u.push(1-O/M),k+=1}}for(let O=0;O<M;O++)for(let K=0;K<x;K++){const st=d+K+B*O,St=d+K+B*(O+1),X=d+(K+1)+B*(O+1),tt=d+(K+1)+B*O;c.push(st,St,tt),c.push(St,X,tt),it+=6}o.addGroup(f,it,A),f+=it,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ws extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],c=[],l=new U,h=new Ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ws(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Xe extends _e{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(f,2));function v(){const S=new U,y=new U;let E=0;const x=(e-t)/n;for(let M=0;M<=s;M++){const A=[],C=M/s,P=C*(e-t)+t;for(let D=0;D<=i;D++){const z=D/i,L=z*c+o,B=Math.sin(L),q=Math.cos(L);y.x=P*B,y.y=-C*n+g,y.z=P*q,u.push(y.x,y.y,y.z),S.set(B,x,q).normalize(),d.push(S.x,S.y,S.z),f.push(z,1-C),A.push(m++)}_.push(A)}for(let M=0;M<i;M++)for(let A=0;A<s;A++){const C=_[A][M],P=_[A+1][M],D=_[A+1][M+1],z=_[A][M+1];(t>0||A!==0)&&(h.push(C,P,z),E+=3),(e>0||A!==s-1)&&(h.push(P,D,z),E+=3)}l.addGroup(p,E,0),p+=E}function T(S){const y=m,E=new Ut,x=new U;let M=0;const A=S===!0?t:e,C=S===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),m++;const P=m;for(let D=0;D<=i;D++){const L=D/i*c+o,B=Math.cos(L),q=Math.sin(L);x.x=A*q,x.y=g*C,x.z=A*B,u.push(x.x,x.y,x.z),d.push(0,C,0),E.x=B*.5+.5,E.y=q*.5*C+.5,f.push(E.x,E.y),m++}for(let D=0;D<i;D++){const z=y+D,L=P+D;S===!0?h.push(L,L+1,z):h.push(L+1,L,z),M+=3}l.addGroup(p,M,S===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lr extends Xe{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Lr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fo extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),l(n),h(),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(s.slice(),3)),this.setAttribute("uv",new ie(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const T=new U,S=new U,y=new U;for(let E=0;E<e.length;E+=3)f(e[E+0],T),f(e[E+1],S),f(e[E+2],y),c(T,S,y,v)}function c(v,T,S,y){const E=y+1,x=[];for(let M=0;M<=E;M++){x[M]=[];const A=v.clone().lerp(S,M/E),C=T.clone().lerp(S,M/E),P=E-M;for(let D=0;D<=P;D++)D===0&&M===E?x[M][D]=A:x[M][D]=A.clone().lerp(C,D/P)}for(let M=0;M<E;M++)for(let A=0;A<2*(E-M)-1;A++){const C=Math.floor(A/2);A%2===0?(d(x[M][C+1]),d(x[M+1][C]),d(x[M][C])):(d(x[M][C+1]),d(x[M+1][C+1]),d(x[M+1][C]))}}function l(v){const T=new U;for(let S=0;S<s.length;S+=3)T.x=s[S+0],T.y=s[S+1],T.z=s[S+2],T.normalize().multiplyScalar(v),s[S+0]=T.x,s[S+1]=T.y,s[S+2]=T.z}function h(){const v=new U;for(let T=0;T<s.length;T+=3){v.x=s[T+0],v.y=s[T+1],v.z=s[T+2];const S=g(v)/2/Math.PI+.5,y=p(v)/Math.PI+.5;a.push(S,1-y)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){const T=a[v+0],S=a[v+2],y=a[v+4],E=Math.max(T,S,y),x=Math.min(T,S,y);E>.9&&x<.1&&(T<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),y<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,T){const S=v*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function m(){const v=new U,T=new U,S=new U,y=new U,E=new Ut,x=new Ut,M=new Ut;for(let A=0,C=0;A<s.length;A+=9,C+=6){v.set(s[A+0],s[A+1],s[A+2]),T.set(s[A+3],s[A+4],s[A+5]),S.set(s[A+6],s[A+7],s[A+8]),E.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),y.copy(v).add(T).add(S).divideScalar(3);const P=g(y);_(E,C+0,v,P),_(x,C+2,T,P),_(M,C+4,S,P)}}function _(v,T,S,y){y<0&&v.x===1&&(a[T]=v.x-1),S.x===0&&S.z===0&&(a[T]=y/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.vertices,t.indices,t.radius,t.detail)}}class Oo extends Fo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oo(t.radius,t.detail)}}class Oe extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const v=p*d-a;for(let T=0;T<l;T++){const S=T*u-s;m.push(S,-v,0),_.push(0,0,1),g.push(T/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const T=v+l*p,S=v+l*(p+1),y=v+1+l*(p+1),E=v+1+l*p;f.push(T,S,E),f.push(S,y,E)}this.setIndex(f),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Es extends _e{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new U,d=new U,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const v=[],T=p/n,S=a+T*o,y=t*Math.cos(S),E=Math.sqrt(t*t-y*y);let x=0;p===0&&a===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){const A=M/e,C=i+A*s;u.x=-E*Math.cos(C),u.y=y,u.z=E*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(A+x,1-T),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const T=h[p][v+1],S=h[p][v],y=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&f.push(T,S,E),(p!==n-1||c<Math.PI)&&f.push(S,y,E)}this.setIndex(f),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Es(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Br extends _e{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],h=[],u=[],d=new U,f=new U,m=new U;for(let _=0;_<=n;_++){const g=a+_/n*o;for(let p=0;p<=i;p++){const v=p/i*s;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){const p=(i+1)*_+g-1,v=(i+1)*(_-1)+g-1,T=(i+1)*(_-1)+g,S=(i+1)*_+g;c.push(p,v,S),c.push(v,T,S)}this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Ki(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];if(Fl(i))i.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Fl(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ge(r){const t={};for(let e=0;e<r.length;e++){const n=Ki(r[e]);for(const i in n)t[i]=n[i]}return t}function Fl(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function nd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function mh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const id={clone:Ki,merge:Ge};var sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=nd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new te().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class ad extends Bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ft extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class od extends Ft{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ld extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cd extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class zr extends de{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class gh extends zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Sa=new te,Ol=new U,Bl=new U;class Bo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ol),Bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Sa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Sa,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,c=i?i.x/s.x:0,l=i?i.y/s.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Sa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const nr=new U,ir=new ti,xn=new U;class xh extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nr,ir,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nr,ir,xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(nr,ir,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nr,ir,xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new U,zl=new Ut,kl=new Ut;class Ke extends xh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,zl,kl),e.subVectors(kl,zl)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class hd extends Bo{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ar*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class kr extends zr{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new hd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class ud extends Bo{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0}}class gs extends zr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ud}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class _h extends xh{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class dd extends Bo{constructor(){super(new _h(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xr extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new dd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Bi=-90,zi=1;class _o extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ke(Bi,zi,t,e);i.layers=this.layers,this.add(i);const s=new Ke(Bi,zi,t,e);s.layers=this.layers,this.add(s);const a=new Ke(Bi,zi,t,e);a.layers=this.layers,this.add(a);const o=new Ke(Bi,zi,t,e);o.layers=this.layers,this.add(o);const c=new Ke(Bi,zi,t,e);c.layers=this.layers,this.add(c);const l=new Ke(Bi,zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class fd extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Gl=new te;class pd{constructor(t,e,n=0,i=1/0){this.ray=new Or(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gl),this}intersectObject(t,e=!0,n=[]){return vo(t,this,n,e),n.sort(Hl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)vo(t[i],this,n,e);return n.sort(Hl),n}}function Hl(r,t){return r.distance-t.distance}function vo(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)vo(s[a],t,e,!0)}}class md{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Nt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Xo=class Xo{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};Xo.prototype.isMatrix2=!0;let Vl=Xo;function Wl(r,t,e,n){const i=gd(n);switch(e){case Kc:return r*t;case Ao:return r*t/i.components*i.byteLength;case Ro:return r*t/i.components*i.byteLength;case xi:return r*t*2/i.components*i.byteLength;case Co:return r*t*2/i.components*i.byteLength;case $c:return r*t*3/i.components*i.byteLength;case Sn:return r*t*4/i.components*i.byteLength;case Po:return r*t*4/i.components*i.byteLength;case fr:case pr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case za:case Ga:return Math.max(r,16)*Math.max(t,8)/4;case Ba:case ka:return Math.max(r,8)*Math.max(t,8)/2;case Ha:case Va:case Xa:case qa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Sr:case Ya:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case to:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case eo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case no:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case io:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case so:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ro:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ao:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case oo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case lo:case co:case ho:return Math.ceil(r/4)*Math.ceil(t/4)*16;case uo:case fo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case yr:case po:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gd(r){switch(r){case Qe:case Wc:return{byteLength:1,components:1};case Ms:case Xc:case wn:return{byteLength:2,components:1};case Eo:case To:return{byteLength:2,components:4};case bn:case wo:case pn:return{byteLength:4,components:1};case qc:case Yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yo}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yo);function vh(){let r=null,t=!1,e=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function xd(r){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];r.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(r.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}var _d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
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
#endif`,Ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Td=`#ifdef USE_BATCHING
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
#endif`,Ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gd=`#define PI 3.141592653589793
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
} // validated`,Hd=`vec3 transformedNormal = objectNormal;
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
#endif`,Vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$d=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rf=`#ifdef USE_GRADIENTMAP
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
}`,af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ff=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mf=`PhysicalMaterial material;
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
#endif`,gf=`uniform sampler2D dfgLUT;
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
}`,xf=`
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Af=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rf=`#if defined( USE_POINTS_UV )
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
#endif`,Cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,If=`#if defined( USE_MORPHCOLORS )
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
#endif`,Df=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nf=`#ifdef USE_MORPHTARGETS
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
#endif`,Uf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Of=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gf=`#ifdef USE_NORMALMAP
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
#endif`,Hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ip=`float getShadowMask() {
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
}`,sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform float backgroundBlurriness;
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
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
}`,Ep=`#if DEPTH_PACKING == 3200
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
}`,Tp=`#define DISTANCE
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
}`,Ap=`#define DISTANCE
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`uniform float scale;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Np=`#define LAMBERT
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
}`,Up=`#define LAMBERT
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
}`,Fp=`#define MATCAP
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
}`,Op=`#define MATCAP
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
}`,Bp=`#define NORMAL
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
}`,zp=`#define NORMAL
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
}`,kp=`#define PHONG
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
}`,Gp=`#define PHONG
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
}`,Hp=`#define STANDARD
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
}`,Vp=`#define STANDARD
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
}`,Wp=`#define TOON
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
}`,Xp=`#define TOON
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
}`,qp=`uniform float size;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,$p=`uniform vec3 color;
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
}`,Zp=`uniform float rotation;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:_d,alphahash_pars_fragment:vd,alphamap_fragment:Md,alphamap_pars_fragment:Sd,alphatest_fragment:yd,alphatest_pars_fragment:bd,aomap_fragment:wd,aomap_pars_fragment:Ed,batching_pars_vertex:Td,batching_vertex:Ad,begin_vertex:Rd,beginnormal_vertex:Cd,bsdfs:Pd,iridescence_fragment:Ld,bumpmap_pars_fragment:Id,clipping_planes_fragment:Dd,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:Ud,clipping_planes_vertex:Fd,color_fragment:Od,color_pars_fragment:Bd,color_pars_vertex:zd,color_vertex:kd,common:Gd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:Vd,displacementmap_vertex:Wd,emissivemap_fragment:Xd,emissivemap_pars_fragment:qd,colorspace_fragment:Yd,colorspace_pars_fragment:Kd,envmap_fragment:$d,envmap_common_pars_fragment:Zd,envmap_pars_fragment:Jd,envmap_pars_vertex:Qd,envmap_physical_pars_fragment:hf,envmap_vertex:jd,fog_vertex:tf,fog_pars_vertex:ef,fog_fragment:nf,fog_pars_fragment:sf,gradientmap_pars_fragment:rf,lightmap_pars_fragment:af,lights_lambert_fragment:of,lights_lambert_pars_fragment:lf,lights_pars_begin:cf,lights_toon_fragment:uf,lights_toon_pars_fragment:df,lights_phong_fragment:ff,lights_phong_pars_fragment:pf,lights_physical_fragment:mf,lights_physical_pars_fragment:gf,lights_fragment_begin:xf,lights_fragment_maps:_f,lights_fragment_end:vf,lightprobes_pars_fragment:Mf,logdepthbuf_fragment:Sf,logdepthbuf_pars_fragment:yf,logdepthbuf_pars_vertex:bf,logdepthbuf_vertex:wf,map_fragment:Ef,map_pars_fragment:Tf,map_particle_fragment:Af,map_particle_pars_fragment:Rf,metalnessmap_fragment:Cf,metalnessmap_pars_fragment:Pf,morphinstance_vertex:Lf,morphcolor_vertex:If,morphnormal_vertex:Df,morphtarget_pars_vertex:Nf,morphtarget_vertex:Uf,normal_fragment_begin:Ff,normal_fragment_maps:Of,normal_pars_fragment:Bf,normal_pars_vertex:zf,normal_vertex:kf,normalmap_pars_fragment:Gf,clearcoat_normal_fragment_begin:Hf,clearcoat_normal_fragment_maps:Vf,clearcoat_pars_fragment:Wf,iridescence_pars_fragment:Xf,opaque_fragment:qf,packing:Yf,premultiplied_alpha_fragment:Kf,project_vertex:$f,dithering_fragment:Zf,dithering_pars_fragment:Jf,roughnessmap_fragment:Qf,roughnessmap_pars_fragment:jf,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:ep,shadowmap_vertex:np,shadowmask_pars_fragment:ip,skinbase_vertex:sp,skinning_pars_vertex:rp,skinning_vertex:ap,skinnormal_vertex:op,specularmap_fragment:lp,specularmap_pars_fragment:cp,tonemapping_fragment:hp,tonemapping_pars_fragment:up,transmission_fragment:dp,transmission_pars_fragment:fp,uv_pars_fragment:pp,uv_pars_vertex:mp,uv_vertex:gp,worldpos_vertex:xp,background_vert:_p,background_frag:vp,backgroundCube_vert:Mp,backgroundCube_frag:Sp,cube_vert:yp,cube_frag:bp,depth_vert:wp,depth_frag:Ep,distance_vert:Tp,distance_frag:Ap,equirect_vert:Rp,equirect_frag:Cp,linedashed_vert:Pp,linedashed_frag:Lp,meshbasic_vert:Ip,meshbasic_frag:Dp,meshlambert_vert:Np,meshlambert_frag:Up,meshmatcap_vert:Fp,meshmatcap_frag:Op,meshnormal_vert:Bp,meshnormal_frag:zp,meshphong_vert:kp,meshphong_frag:Gp,meshphysical_vert:Hp,meshphysical_frag:Vp,meshtoon_vert:Wp,meshtoon_frag:Xp,points_vert:qp,points_frag:Yp,shadow_vert:Kp,shadow_frag:$p,sprite_vert:Zp,sprite_frag:Jp},Mt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Mn={basic:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ge([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ge([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ge([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ge([Mt.points,Mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ge([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ge([Mt.common,Mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ge([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ge([Mt.sprite,Mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Ge([Mt.common,Mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Ge([Mt.lights,Mt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Mn.physical={uniforms:Ge([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const sr={r:0,b:0,g:0},Qp=new te,Mh=new Bt;Mh.set(-1,0,0,0,1,0,0,0,1);function jp(r,t,e,n,i,s){const a=new bt(0);let o=i===!0?0:1,c,l,h=null,u=0,d=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){const S=v.backgroundBlurriness>0;T=t.get(T,S)}return T}function m(v){let T=!1;const S=f(v);S===null?g(a,o):S&&S.isColor&&(g(S,1),T=!0);const y=r.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(v,T){const S=f(T);S&&S.isCubeTexture?(l===void 0&&(l=new Pt(new ae(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Ki(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mh),l.material.toneMapped=Zt.getTransfer(S.colorSpace)!==re,(h!==S||u!==S.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Pt(new Oe(2,2),new Bn({name:"BackgroundMaterial",uniforms:Ki(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(S.colorSpace)!==re,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,T){v.getRGB(sr,mh(r)),e.buffers.color.setClear(sr.r,sr.g,sr.b,T,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:_,dispose:p}}function t0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(P,D,z,L,B){let q=!1;const k=u(P,L,z,D);s!==k&&(s=k,l(s.object)),q=f(P,L,z,B),q&&m(P,L,z,B),B!==null&&t.update(B,r.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(P,D,z,L),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return r.createVertexArray()}function l(P){return r.bindVertexArray(P)}function h(P){return r.deleteVertexArray(P)}function u(P,D,z,L){const B=L.wireframe===!0;let q=n[D.id];q===void 0&&(q={},n[D.id]=q);const k=P.isInstancedMesh===!0?P.id:0;let it=q[k];it===void 0&&(it={},q[k]=it);let G=it[z.id];G===void 0&&(G={},it[z.id]=G);let O=G[B];return O===void 0&&(O=d(c()),G[B]=O),O}function d(P){const D=[],z=[],L=[];for(let B=0;B<e;B++)D[B]=0,z[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,D,z,L){const B=s.attributes,q=D.attributes;let k=0;const it=z.getAttributes();for(const G in it)if(it[G].location>=0){const K=B[G];let st=q[G];if(st===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(st=P.instanceColor)),K===void 0||K.attribute!==st||st&&K.data!==st.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function m(P,D,z,L){const B={},q=D.attributes;let k=0;const it=z.getAttributes();for(const G in it)if(it[G].location>=0){let K=q[G];K===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));const st={};st.attribute=K,K&&K.data&&(st.data=K.data),B[G]=st,k++}s.attributes=B,s.attributesNum=k,s.index=L}function _(){const P=s.newAttributes;for(let D=0,z=P.length;D<z;D++)P[D]=0}function g(P){p(P,0)}function p(P,D){const z=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;z[P]=1,L[P]===0&&(r.enableVertexAttribArray(P),L[P]=1),B[P]!==D&&(r.vertexAttribDivisor(P,D),B[P]=D)}function v(){const P=s.newAttributes,D=s.enabledAttributes;for(let z=0,L=D.length;z<L;z++)D[z]!==P[z]&&(r.disableVertexAttribArray(z),D[z]=0)}function T(P,D,z,L,B,q,k){k===!0?r.vertexAttribIPointer(P,D,z,B,q):r.vertexAttribPointer(P,D,z,L,B,q)}function S(P,D,z,L){_();const B=L.attributes,q=z.getAttributes(),k=D.defaultAttributeValues;for(const it in q){const G=q[it];if(G.location>=0){let O=B[it];if(O===void 0&&(it==="instanceMatrix"&&P.instanceMatrix&&(O=P.instanceMatrix),it==="instanceColor"&&P.instanceColor&&(O=P.instanceColor)),O!==void 0){const K=O.normalized,st=O.itemSize,St=t.get(O);if(St===void 0)continue;const X=St.buffer,tt=St.type,xt=St.bytesPerElement,Z=tt===r.INT||tt===r.UNSIGNED_INT||O.gpuType===wo;if(O.isInterleavedBufferAttribute){const nt=O.data,_t=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,$t=O.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let wt=0;wt<G.locationSize;wt++)p(G.location+wt,nt.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let wt=0;wt<G.locationSize;wt++)g(G.location+wt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let wt=0;wt<G.locationSize;wt++)T(G.location+wt,st/G.locationSize,tt,K,_t*xt,($t+st/G.locationSize*wt)*xt,Z)}else{if(O.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)p(G.location+nt,O.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let nt=0;nt<G.locationSize;nt++)g(G.location+nt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let nt=0;nt<G.locationSize;nt++)T(G.location+nt,st/G.locationSize,tt,K,st*xt,st/G.locationSize*nt*xt,Z)}}else if(k!==void 0){const K=k[it];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(G.location,K);break;case 3:r.vertexAttrib3fv(G.location,K);break;case 4:r.vertexAttrib4fv(G.location,K);break;default:r.vertexAttrib1fv(G.location,K)}}}}v()}function y(){A();for(const P in n){const D=n[P];for(const z in D){const L=D[z];for(const B in L){const q=L[B];for(const k in q)h(q[k].object),delete q[k];delete L[B]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;const D=n[P.id];for(const z in D){const L=D[z];for(const B in L){const q=L[B];for(const k in q)h(q[k].object),delete q[k];delete L[B]}}delete n[P.id]}function x(P){for(const D in n){const z=n[D];for(const L in z){const B=z[L];if(B[P.id]===void 0)continue;const q=B[P.id];for(const k in q)h(q[k].object),delete q[k];delete B[P.id]}}}function M(P){for(const D in n){const z=n[D],L=P.isInstancedMesh===!0?P.id:0,B=z[L];if(B!==void 0){for(const q in B){const k=B[q];for(const it in k)h(k[it].object),delete k[it];delete B[q]}delete z[L],Object.keys(z).length===0&&delete n[D]}}}function A(){C(),a=!0,s!==i&&(s=i,l(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:C,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function e0(r,t,e){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(r.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function n0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==Sn&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const M=x===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Qe&&x!==pn&&!M&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Nt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),y=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,maxSamples:y,samples:E}}function i0(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new Kn,o=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{const v=s?0:n,T=v*4;let S=p.clippingState||null;c.value=S,S=h(m,d,T,f);for(let y=0;y!==T;++y)S[y]=e[y];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,S=f;T!==_;++T,S+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}class zo extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new dh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ae(5,5,5),s=new Bn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Gi});s.uniforms.tEquirect.value=e;const a=new Pt(i,s),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=$e),new _o(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const Xl=256,s0=3,r0=20,Sh=256,yh=16,a0=3,o0=new U,l0=new bt;class Ir{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _o(1,10,null),this._boxMesh=new Pt(new ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=o0}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(l0));const g=new _o(n,i,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xl,Ru(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===_s?this._setSize(t.image.length===0?Xl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=ql(t,!1,!1),n=Math.log2(t)-s0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ql(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Wi||t.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yl()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c0(),this._integrationMaterial=h0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/yh);for(let a=0;a<=n;a++){const o=Ir.lodToRoughness(a,n);if(a>n-a0)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(Sh*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=u0());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}}function ql(r,t,e){return new zo(r,{minFilter:Zn,generateMipmaps:t,type:wn,colorSpace:br,depthBuffer:e})}function Ts(r,t,e){return new Bn({name:r,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:We,blending:Gi,depthTest:!1,depthWrite:!1})}function c0(){return Ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sh}u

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
	`)}function h0(){return Ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yh}},`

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
	`)}function u0(){return Ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r0}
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
	`)}function Yl(){return Ts("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kl(){return Ts("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function d0(r){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===Yr||f===Kr)if(t.has(d)){const m=t.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new zo(m.height);return _.fromEquirectangularTexture(r,d),t.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===Yr||f===Kr,_=f===Wi||f===_s;if(m||_){let g=e.get(d);const p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Ir(r)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const v=d.image;return m&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new Ir(r)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Yr?d.mapping=Wi:f===Kr&&(d.mapping=_s),d}function c(d){let f=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function l(d){const f=d.target;f.removeEventListener("dispose",l);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function f0(r){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Hi("WebGLRenderer: "+n+" extension not supported."),i}}}function p0(r,t,e,n){const i={},s=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(const g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);const _=s.get(m);_&&(t.remove(_),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){const _=m.attributes;for(const g in _)t.update(_[g],r.ARRAY_BUFFER)}function u(m){const _=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const v=_!==null?_.array.length:g.array.length/3-1,T=g.count>=65535?ah:rh,S=new T(Math.ceil(v/3)*6,1),y=S.array;if(_!==null){const x=_.array;p=_.version;for(let M=0,A=0;M<v;M+=3){const C=x[M+0],P=x[M+1],D=x[M+2];y[A++]=C,y[A++]=P,y[A++]=P,y[A++]=D,y[A++]=D,y[A++]=C}}else{p=g.version;for(let x=0,M=0;x<v;x+=3){const A=x+0,C=x+1,P=x+2;y[M++]=A,y[M++]=C,y[M++]=C,y[M++]=P,y[M++]=P,y[M++]=A}}S.version=p;const E=s.get(m);E&&t.remove(E),s.set(m,S)}function d(m){const _=s.get(m);if(_){const g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return s.get(m)}function f(){for(const m in i){const _=i[m].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function m0(r,t,e){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,d){r.drawElements(n,d,s,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function g0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function x0(r,t,e){const n=new WeakMap,i=new xe;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let C=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var f=C;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let S=0;m===!0&&(S=1),_===!0&&(S=2),g===!0&&(S=3);let y=o.attributes.position.count*S,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const x=new Float32Array(y*E*4*u),M=new ih(x,y,E,u);M.type=pn,M.needsUpdate=!0;const A=S*4;for(let P=0;P<u;P++){const D=p[P],z=v[P],L=T[P],B=y*E*4*P;for(let q=0;q<D.count;q++){const k=q*A;m===!0&&(i.fromBufferAttribute(D,q),x[B+k+0]=i.x,x[B+k+1]=i.y,x[B+k+2]=i.z,x[B+k+3]=0),_===!0&&(i.fromBufferAttribute(z,q),x[B+k+4]=i.x,x[B+k+5]=i.y,x[B+k+6]=i.z,x[B+k+7]=0),g===!0&&(i.fromBufferAttribute(L,q),x[B+k+8]=i.x,x[B+k+9]=i.y,x[B+k+10]=i.z,x[B+k+11]=L.itemSize===4?i.w:1)}}d={count:u,texture:M,size:new Ut(y,E)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(r,"morphTargetBaseInfluence",_),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function _0(r,t,e,n,i){let s=new WeakMap;function a(l){const h=i.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const v0={[Oc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[bo]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function M0(r,t,e,n,i,s){const a=new yn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new _e;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));const u=new ad({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pt(h,u),f=new _h(-1,1,1,-1,0,1);let m=null,_=null,g=!1,p,v=null,T=[],S=!1;this.setSize=function(y,E){a.setSize(y,E),o!==null&&o.setSize(y,E),c!==null&&c.setSize(y,E);for(let x=0;x<T.length;x++){const M=T[x];M.setSize&&M.setSize(y,E)}},this.setEffects=function(y){T=y,S=T.length>0&&T[0].isRenderPass===!0;const E=a.width,x=a.height;T.length>0&&o===null&&(o=new yn(E,x,{type:wn,depthBuffer:!1,stencilBuffer:!1}),c=new yn(E,x,{type:wn,depthBuffer:!1,stencilBuffer:!1}));const M=i===!0&&T.some(A=>A.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Yi(E,x),s===!0&&(l.format=Jn,l.type=Xi)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let A=0;A<T.length;A++){const C=T[A];C.setSize&&C.setSize(E,x),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(y,E){if(g||y.toneMapping===Un&&T.length===0)return!1;if(v=E,E!==null){const x=E.width,M=E.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return S===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=Un,!0},this.hasRenderPass=function(){return S},this.end=function(y,E){y.toneMapping=p,g=!0;let x=a,M=o;for(let A=0;A<T.length;A++){const C=T[A];C.enabled!==!1&&(C.render(y,M,x,E),C.needsSwap!==!1&&(x=M,M=M===o?c:o))}if(m!==y.outputColorSpace||_!==y.toneMapping){m=y.outputColorSpace,_=y.toneMapping,u.defines={},Zt.getTransfer(m)===re&&(u.defines.SRGB_TRANSFER="");const A=v0[_];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,y.setRenderTarget(v),y.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const bh=new Be,wh=new Yi(1,1),Eh=new fh(1),Th=new ih,Ah=new Nu,Rh=new dh,$l=[],Zl=[],Jl=new Float32Array(16),Ql=new Float32Array(9),jl=new Float32Array(4);function $i(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=$l[i];if(s===void 0&&(s=new Float32Array(i),$l[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function be(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function we(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Gr(r,t){let e=Zl[t];e===void 0&&(e=new Int32Array(t),Zl[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function S0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function y0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;r.uniform2fv(this.addr,t),we(e,t)}}function b0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;r.uniform3fv(this.addr,t),we(e,t)}}function w0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;r.uniform4fv(this.addr,t),we(e,t)}}function E0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;jl.set(n),r.uniformMatrix2fv(this.addr,!1,jl),we(e,n)}}function T0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;Ql.set(n),r.uniformMatrix3fv(this.addr,!1,Ql),we(e,n)}}function A0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;Jl.set(n),r.uniformMatrix4fv(this.addr,!1,Jl),we(e,n)}}function R0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function C0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;r.uniform2iv(this.addr,t),we(e,t)}}function P0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;r.uniform3iv(this.addr,t),we(e,t)}}function L0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;r.uniform4iv(this.addr,t),we(e,t)}}function I0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function D0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;r.uniform2uiv(this.addr,t),we(e,t)}}function N0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;r.uniform3uiv(this.addr,t),we(e,t)}}function U0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;r.uniform4uiv(this.addr,t),we(e,t)}}function Hr(r){return r.version===0&&(r.compareFunction=Qc,r.needsUpdate=!0),r}function F0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Hr(wh):s=bh,e.setTexture2D(t||s,i)}function O0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ah,i)}function B0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Hr(Eh):s=Rh,e.setTextureCube(t||s,i)}function z0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Th,i)}function k0(r){switch(r){case 5126:return S0;case 35664:return y0;case 35665:return b0;case 35666:return w0;case 35674:return E0;case 35675:return T0;case 35676:return A0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return I0;case 36294:return D0;case 36295:return N0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return z0}}function G0(r,t){r.uniform1fv(this.addr,t)}function H0(r,t){const e=$i(t,this.size,2);r.uniform2fv(this.addr,e)}function V0(r,t){const e=$i(t,this.size,3);r.uniform3fv(this.addr,e)}function W0(r,t){const e=$i(t,this.size,4);r.uniform4fv(this.addr,e)}function X0(r,t){const e=$i(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function q0(r,t){const e=$i(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Y0(r,t){const e=$i(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function K0(r,t){r.uniform1iv(this.addr,t)}function $0(r,t){r.uniform2iv(this.addr,t)}function Z0(r,t){r.uniform3iv(this.addr,t)}function J0(r,t){r.uniform4iv(this.addr,t)}function Q0(r,t){r.uniform1uiv(this.addr,t)}function j0(r,t){r.uniform2uiv(this.addr,t)}function tm(r,t){r.uniform3uiv(this.addr,t)}function em(r,t){r.uniform4uiv(this.addr,t)}function nm(r,t,e){const n=this.cache,i=t.length,s=Gr(e,i);be(n,s)||(r.uniform1iv(this.addr,s),we(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Hr(wh):a=bh;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function im(r,t,e){const n=this.cache,i=t.length,s=Gr(e,i);be(n,s)||(r.uniform1iv(this.addr,s),we(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ah,s[a])}function sm(r,t,e){const n=this.cache,i=t.length,s=Gr(e,i);be(n,s)||(r.uniform1iv(this.addr,s),we(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Hr(Eh):a=Rh;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,s[o])}function rm(r,t,e){const n=this.cache,i=t.length,s=Gr(e,i);be(n,s)||(r.uniform1iv(this.addr,s),we(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Th,s[a])}function am(r){switch(r){case 5126:return G0;case 35664:return H0;case 35665:return V0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return K0;case 35667:case 35671:return $0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return Q0;case 36294:return j0;case 36295:return tm;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return rm}}class om{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k0(e.type)}}class lm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=am(e.type)}}class cm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const ya=/(\w+)(\])?(\[|\.)?/g;function tc(r,t){r.seq.push(t),r.map[t.id]=t}function hm(r,t,e){const n=r.name,i=n.length;for(ya.lastIndex=0;;){const s=ya.exec(n),a=ya.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){tc(e,l===void 0?new om(o,r,t):new lm(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new cm(o),tc(e,u)),e=u}}}class _r{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);hm(o,c,this)}const i=[],s=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function ec(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const um=37297;let dm=0;function fm(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const nc=new Bt;function pm(r){Zt._getMatrix(nc,Zt.workingColorSpace,r);const t=`mat3( ${nc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(r)){case wr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ic(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+fm(r.getShaderSource(t),o)}else return s}function mm(r,t){const e=pm(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const gm={[Oc]:"Linear",[Bc]:"Reinhard",[zc]:"Cineon",[bo]:"ACESFilmic",[Gc]:"AgX",[Hc]:"Neutral",[kc]:"Custom"};function xm(r,t){const e=gm[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const rr=new U;function _m(){Zt.getLuminanceCoefficients(rr);const r=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vm(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function Mm(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sm(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function ps(r){return r!==""}function sc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mo(r){return r.replace(ym,bm)}function bm(r,t){const e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mo(e)}const wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ac(r){return r.replace(wm,Em)}function Em(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function oc(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}const Tm={[dr]:"SHADOWMAP_TYPE_PCF",[fs]:"SHADOWMAP_TYPE_VSM"};function Am(r){return Tm[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Rm={[_s]:"ENVMAP_MODE_REFRACTION"};function Cm(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Rm[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Pm={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[du]:"ENVMAP_BLENDING_MIX",[fu]:"ENVMAP_BLENDING_ADD"};function Lm(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Pm[r.combine]||"ENVMAP_BLENDING_NONE"}function Im(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Am(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cm(e),u=Lm(e),d=vm(e),f=Mm(s),m=i.createProgram();let _,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ps).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ps).join(`
`),g.length>0&&(g+=`
`)):(_=[oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),g=[oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Un?xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,mm("linearToOutputTexel",e.outputColorSpace),_m(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),a=Mo(a),a=sc(a,e),a=rc(a,e),o=Mo(o),o=sc(o,e),o=rc(o,e),a=ac(a),o=ac(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=p+_+a,T=p+g+o,S=ec(i,i.VERTEX_SHADER,v),y=ec(i,i.FRAGMENT_SHADER,T);i.attachShader(m,S),i.attachShader(m,y),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(C){if(r.debug.checkShaderErrors){const P=i.getProgramInfoLog(m)||"",D=i.getShaderInfoLog(S)||"",z=i.getShaderInfoLog(y)||"",L=P.trim(),B=D.trim(),q=z.trim();let k=!0,it=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,S,y);else{const G=ic(i,S,"vertex"),O=ic(i,y,"fragment");jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+G+`
`+O)}else L!==""?Nt("WebGLProgram: Program Info Log:",L):(B===""||q==="")&&(it=!1);it&&(C.diagnostics={runnable:k,programLog:L,vertexShader:{log:B,prefix:_},fragmentShader:{log:q,prefix:g}})}i.deleteShader(S),i.deleteShader(y),x=new _r(i,m),M=Sm(i,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(m,um)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=y,this}let Dm=0;class Nm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Um(t),e.set(t,n)),n}}class Um{constructor(t){this.id=Dm++,this.code=t,this.usedTimes=0}}function Fm(r){return r===xi||r===Sr||r===yr}function Om(r,t,e,n,i,s){const a=new Io,o=new Nm,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,A,C,P,D){const z=C.fog,L=P.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||B,q),it=d[x.type];let G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Nt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));const O=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,K=O!==void 0?O.length:0;let st=0;L.morphAttributes.position!==void 0&&(st=1),L.morphAttributes.normal!==void 0&&(st=2),L.morphAttributes.color!==void 0&&(st=3);let St,X,tt,xt;if(it){const vt=Mn[it];St=vt.vertexShader,X=vt.fragmentShader}else{St=x.vertexShader,X=x.fragmentShader;const vt=o.getVertexShaderStage(x),se=o.getFragmentShaderStage(x);o.update(x,vt,se),tt=vt.id,xt=se.id}const Z=r.getRenderTarget(),nt=r.state.buffers.depth.getReversed(),_t=P.isInstancedMesh===!0,$t=P.isBatchedMesh===!0,wt=!!x.map,Ht=!!x.matcap,zt=!!k,Gt=zt&&k.isPMREMTexture===!0,ve=!!x.aoMap,ue=!!x.lightMap,Ie=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,gn=!!x.displacementMap,Ee=!!x.emissiveMap,tn=!!x.metalnessMap,en=!!x.roughnessMap,nn=x.anisotropy>0,F=x.clearcoat>0,sn=x.diffuseRoughness>0,fe=x.dispersion>0,pe=x.retroreflectivity>0,gt=x.iridescence>0,ye=x.sheen>0,Dt=x.transmission>0,Ot=nn&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,b=F&&!!x.clearcoatNormalMap,V=F&&!!x.clearcoatRoughnessMap,rt=sn&&!!x.diffuseRoughnessMap,et=gt&&!!x.iridescenceMap,ct=gt&&!!x.iridescenceThicknessMap,pt=ye&&!!x.sheenColorMap,J=ye&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ut=!!x.specularColorMap,I=!!x.specularIntensityMap,j=Dt&&!!x.transmissionMap,$=Dt&&!!x.thicknessMap,dt=!!x.gradientMap,ot=!!x.alphaMap,ht=x.alphaTest>0,Ct=!!x.alphaHash,Wt=!!x.extensions;let at=Un;x.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(at=r.toneMapping);const Lt=Gt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Vt={shaderID:it,shaderType:x.type,shaderName:x.name,vertexShader:St,fragmentShader:X,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:$t,batchingColor:$t&&P._colorsTexture!==null,instancing:_t,instancingColor:_t&&P.instanceColor!==null,instancingMorph:_t&&P.morphTexture!==null,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:wt,matcap:Ht,envMap:zt,envMapMode:zt&&k.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Lt.length-1:null,envMapSize:Gt?Lt[0].width:null,aoMap:ve,lightMap:ue,bumpMap:Ie,normalMap:me,displacementMap:gn,emissiveMap:Ee,normalMapObjectSpace:me&&x.normalMapType===gu,normalMapTangentSpace:me&&x.normalMapType===mo,packedNormalMap:me&&x.normalMapType===mo&&Fm(x.normalMap.format),metalnessMap:tn,roughnessMap:en,anisotropy:nn,anisotropyMap:Ot,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:sn,diffuseRoughnessMap:rt,dispersion:fe,retroreflection:pe,iridescence:gt,iridescenceMap:et,iridescenceThicknessMap:ct,sheen:ye,sheenColorMap:pt,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ut,specularIntensityMap:I,transmission:Dt,transmissionMap:j,thicknessMap:$,gradientMap:dt,opaque:x.transparent===!1&&x.blending===ms&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:Ct,combine:x.combine,mapUv:wt&&f(x.map.channel),aoMapUv:ve&&f(x.aoMap.channel),lightMapUv:ue&&f(x.lightMap.channel),bumpMapUv:Ie&&f(x.bumpMap.channel),normalMapUv:me&&f(x.normalMap.channel),displacementMapUv:gn&&f(x.displacementMap.channel),emissiveMapUv:Ee&&f(x.emissiveMap.channel),metalnessMapUv:tn&&f(x.metalnessMap.channel),roughnessMapUv:en&&f(x.roughnessMap.channel),anisotropyMapUv:Ot&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:ut&&f(x.specularColorMap.channel),specularIntensityMapUv:I&&f(x.specularIntensityMap.channel),transmissionMapUv:j&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(me||nn),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(wt||ot),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:st,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:at,decodeVideoTexture:wt&&x.map.isVideoTexture===!0&&Zt.getTransfer(x.map.colorSpace)===re,decodeVideoTextureEmissive:Ee&&x.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(x.emissiveMap.colorSpace)===re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===He,flipSided:x.side===We,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&x.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function _(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const A in x.defines)M.push(A),M.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(M,x),p(M,x),M.push(r.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const M=d[x.type];let A;if(M){const C=Mn[M];A=id.clone(C.uniforms)}else A=x.uniforms;return A}function T(x,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new Im(r,M,x,i),l.push(A),h.set(M,A)),A}function S(x){if(--x.usedTimes===0){const M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function y(x){o.remove(x)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:y,programs:l,dispose:E}}function Bm(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function zm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function lc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function cc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,_,g,p){let v=r[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},r[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=p),t++,v}function c(d,f,m,_,g,p,v){v.reversedDepth===!0&&(g=-g);const T=o(d,f,m,_,g,p);m.transmission>0?n.push(T):m.transparent===!0?i.push(T):e.push(T)}function l(d,f,m,_,g,p){const v=o(d,f,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||zm),n.length>1&&n.sort(f||lc),i.length>1&&i.sort(f||lc)}function u(){for(let d=t,f=r.length;d<f;d++){const m=r[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:u,sort:h}}function km(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new cc,r.set(n,[a])):i>=s.length?(a=new cc,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Gm(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new bt};break;case"SpotLight":e={position:new U,direction:new U,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function Hm(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Vm=0;function Wm(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Xm(r){const t=new Gm,e=Hm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const i=new U,s=new te,a=new te;function o(l){let h=0,u=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,v=0,T=0,S=0,y=0,E=0,x=0,M=0,A=0,C=0;l.sort(Wm);for(let D=0,z=l.length;D<z;D++){const L=l[D],B=L.color,q=L.intensity,k=L.distance;let it=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===xi?it=L.shadow.map.texture:it=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*q,u+=B.g*q,d+=B.b*q;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],q);C++}else if(L.isSunLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const O=L.shadow,K=e.get(L);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=it;const st=O.getViewportCount();for(let St=0;St<st;St++)n.sunShadowMatrix[_+St]=O.getMatrix(St),n.sunShadowCascade[_+St]=O._cascadeData[St];_+=st,m++}n.sun[f]=G,f++}else if(L.isDirectionalLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const O=L.shadow,K=e.get(L);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=it,n.directionalShadowMatrix[g]=L.shadow.matrix,y++}n.directional[g]=G,g++}else if(L.isSpotLight){const G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(B).multiplyScalar(q),G.distance=k,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[v]=G;const O=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,O.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[v]=O.matrix,L.castShadow){const K=e.get(L);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=it,x++}v++}else if(L.isRectAreaLight){const G=t.get(L);G.color.copy(B).multiplyScalar(q),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=G,T++}else if(L.isPointLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const O=L.shadow,K=e.get(L);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,K.shadowCameraNear=O.camera.near,K.shadowCameraFar=O.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=it,n.pointShadowMatrix[p]=L.shadow.matrix,E++}n.point[p]=G,p++}else if(L.isHemisphereLight){const G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(q),G.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[S]=G,S++}}T>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==T||P.hemiLength!==S||P.numSunShadows!==m||P.numDirectionalShadows!==y||P.numPointShadows!==E||P.numSpotShadows!==x||P.numSpotMaps!==M||P.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=T,n.point.length=p,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,P.sunLength=f,P.directionalLength=g,P.pointLength=p,P.spotLength=v,P.rectAreaLength=T,P.hemiLength=S,P.numSunShadows=m,P.numDirectionalShadows=y,P.numPointShadows=E,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=C,n.version=Vm++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0,g=0;const p=h.matrixWorldInverse;for(let v=0,T=l.length;v<T;v++){const S=l[v];if(S.isSunLight){const y=n.sun[u];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(p),u++}else if(S.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),d++}else if(S.isSpotLight){const y=n.spot[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const y=n.rectArea[_];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),a.identity(),s.copy(S.matrixWorld),s.premultiply(p),a.extractRotation(s),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function hc(r){const t=new Xm(r),e=[],n=[],i=[];function s(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function qm(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new hc(r),t.set(i,[o])):s>=a.length?(o=new hc(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Km=`uniform sampler2D shadow_pass;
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
}`,$m=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Zm=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],uc=new te,ls=new U,ba=new U;function Jm(r,t,e){let n=new ys;const i=new Ut,s=new Ut,a=new xe,o=new ld,c=new cd,l={},h=e.maxTextureSize,u={[gi]:We,[We]:gi,[He]:He},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:Ym,fragmentShader:Km}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new _e;m.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Pt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let p=this.type;this.render=function(E,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Yh&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);const A=r.getRenderTarget(),C=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Gi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=p!==this.type;z&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=E.length;L<B;L++){const q=E[L],k=q.shadow;if(k===void 0){Nt("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const it=k.getFrameExtents();i.multiply(it),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/it.x),i.x=s.x*it.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/it.y),i.y=s.y*it.y,k.mapSize.y=s.y));const G=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||z===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===fs){if(q.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new yn(i.x,i.y,{format:xi,type:wn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new Yi(i.x,i.y,pn),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=Qn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le}else q.isPointLight?(k.map=new zo(i.x),k.map.depthTexture=new fh(i.x,bn)):(k.map=new yn(i.x,i.y),k.map.depthTexture=new Yi(i.x,i.y,bn)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=Qn,this.type===dr?(k.map.depthTexture.compareFunction=G?Jc:Zc,k.map.depthTexture.minFilter=$e,k.map.depthTexture.magFilter=$e):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);const O=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,M);const K=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let st=0;st<O;st++){const St=k.getCamera(st);if(q.isPointLight){const X=k.camera,tt=k.matrix,xt=q.distance||X.far;xt!==X.far&&(X.far=xt,X.updateProjectionMatrix()),ls.setFromMatrixPosition(q.matrixWorld),X.position.copy(ls),ba.copy(X.position),ba.add($m[st]),X.up.copy(Zm[st]),X.lookAt(ba),X.updateMatrixWorld(),tt.makeTranslation(-ls.x,-ls.y,-ls.z),uc.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),k._frustum.setFromProjectionMatrix(uc,X.coordinateSystem,X.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,st),r.clear();else{st===0&&(r.setRenderTarget(k.map),r.clear());const X=k.getViewport(st);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),D.viewport(a)}n=k.getFrustum(st),S(x,M,St,q,K,this.type)}k.isPointLightShadow!==!0&&this.type===fs&&v(k,M),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(A,C,P)};function v(E,x){const M=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new yn(i.x,i.y,{format:xi,type:wn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(x,null,M,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(x,null,M,f,_,null)}function T(E,x,M,A){let C=null;const P=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)C=P;else if(C=M.isPointLight===!0?c:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const D=C.uuid,z=x.uuid;let L=l[D];L===void 0&&(L={},l[D]=L);let B=L[z];B===void 0&&(B=C.clone(),L[z]=B,x.addEventListener("dispose",y)),C=B}if(C.visible=x.visible,C.wireframe=x.wireframe,A===fs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const D=r.properties.get(C);D.light=M}return C}function S(E,x,M,A,C,P){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===fs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);const L=t.update(E),B=E.material;if(Array.isArray(B)){const q=L.groups;for(let k=0,it=q.length;k<it;k++){const G=q[k],O=B[G.materialIndex];if(O&&O.visible){const K=T(E,O,A,P);E.onBeforeShadow(r,E,x,M,L,K,G),r.renderBufferDirect(M,null,L,K,E,G),E.onAfterShadow(r,E,x,M,L,K,G)}}}else if(B.visible){const q=T(E,B,A,P);E.onBeforeShadow(r,E,x,M,L,q,null),r.renderBufferDirect(M,null,L,q,E,null),E.onAfterShadow(r,E,x,M,L,q,null)}}const z=E.children;for(let L=0,B=z.length;L<B;L++)S(z[L],x,M,A,C,P)}function y(E){E.target.removeEventListener("dispose",y);for(const M in l){const A=l[M],C=E.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function Qm(r,t){function e(){let I=!1;const j=new xe;let $=null;const dt=new xe(0,0,0,0);return{setMask:function(ot){$!==ot&&!I&&(r.colorMask(ot,ot,ot,ot),$=ot)},setLocked:function(ot){I=ot},setClear:function(ot,ht,Ct,Wt,at){at===!0&&(ot*=Wt,ht*=Wt,Ct*=Wt),j.set(ot,ht,Ct,Wt),dt.equals(j)===!1&&(r.clearColor(ot,ht,Ct,Wt),dt.copy(j))},reset:function(){I=!1,$=null,dt.set(-1,0,0,0)}}}function n(){let I=!1,j=!1,$=null,dt=null,ot=null;return{setReversed:function(ht){if(j!==ht){const Ct=t.get("EXT_clip_control");ht?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),j=ht;const Wt=ot;ot=null,this.setClear(Wt)}},getReversed:function(){return j},setTest:function(ht){ht?nt(r.DEPTH_TEST):_t(r.DEPTH_TEST)},setMask:function(ht){$!==ht&&!I&&(r.depthMask(ht),$=ht)},setFunc:function(ht){if(j&&(ht=Tu[ht]),dt!==ht){switch(ht){case Pa:r.depthFunc(r.NEVER);break;case La:r.depthFunc(r.ALWAYS);break;case Ia:r.depthFunc(r.LESS);break;case xs:r.depthFunc(r.LEQUAL);break;case Da:r.depthFunc(r.EQUAL);break;case Na:r.depthFunc(r.GEQUAL);break;case Ua:r.depthFunc(r.GREATER);break;case Fa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}dt=ht}},setLocked:function(ht){I=ht},setClear:function(ht){ot!==ht&&(ot=ht,j&&(ht=1-ht),r.clearDepth(ht))},reset:function(){I=!1,$=null,dt=null,ot=null,j=!1}}}function i(){let I=!1,j=null,$=null,dt=null,ot=null,ht=null,Ct=null,Wt=null,at=null;return{setTest:function(Lt){I||(Lt?nt(r.STENCIL_TEST):_t(r.STENCIL_TEST))},setMask:function(Lt){j!==Lt&&!I&&(r.stencilMask(Lt),j=Lt)},setFunc:function(Lt,Vt,vt){($!==Lt||dt!==Vt||ot!==vt)&&(r.stencilFunc(Lt,Vt,vt),$=Lt,dt=Vt,ot=vt)},setOp:function(Lt,Vt,vt){(ht!==Lt||Ct!==Vt||Wt!==vt)&&(r.stencilOp(Lt,Vt,vt),ht=Lt,Ct=Vt,Wt=vt)},setLocked:function(Lt){I=Lt},setClear:function(Lt){at!==Lt&&(r.clearStencil(Lt),at=Lt)},reset:function(){I=!1,j=null,$=null,dt=null,ot=null,ht=null,Ct=null,Wt=null,at=null}}}const s=new e,a=new n,o=new i;let c={};const l=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,T=null,S=null,y=null,E=null,x=null,M=new bt(0,0,0),A=0,C=!1,P=null,D=null,z=null,L=null,B=null;const q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,it=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=it>=1):G.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=it>=2);let O=null,K={};const st=r.getParameter(r.SCISSOR_BOX),St=r.getParameter(r.VIEWPORT),X=new xe().fromArray(st),tt=new xe().fromArray(St);function xt(I,j,$,dt){const ot=new Uint8Array(4),ht=r.createTexture();r.bindTexture(I,ht),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ct=0;Ct<$;Ct++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,dt,0,r.RGBA,r.UNSIGNED_BYTE,ot):r.texImage2D(j+Ct,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ot);return ht}const Z={};Z[r.TEXTURE_2D]=xt(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=xt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=xt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=xt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(r.DEPTH_TEST),a.setFunc(xs),Ie(!1),me(il),nt(r.CULL_FACE),ve(Gi);function nt(I){h[I]!==!0&&(r.enable(I),h[I]=!0)}function _t(I){h[I]!==!1&&(r.disable(I),h[I]=!1)}function $t(I,j){return d[I]!==j?(r.bindFramebuffer(I,j),d[I]=j,I===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=j),I===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=j),!0):!1}function wt(I,j){let $=m,dt=!1;if(I){$=f.get(j),$===void 0&&($=[],f.set(j,$));const ot=I.textures;if($.length!==ot.length||$[0]!==r.COLOR_ATTACHMENT0){for(let ht=0,Ct=ot.length;ht<Ct;ht++)$[ht]=r.COLOR_ATTACHMENT0+ht;$.length=ot.length,dt=!0}}else $[0]!==r.BACK&&($[0]=r.BACK,dt=!0);dt&&r.drawBuffers($)}function Ht(I){return _!==I?(r.useProgram(I),_=I,!0):!1}const zt={[ki]:r.FUNC_ADD,[$h]:r.FUNC_SUBTRACT,[Zh]:r.FUNC_REVERSE_SUBTRACT};zt[Jh]=r.MIN,zt[Qh]=r.MAX;const Gt={[jh]:r.ZERO,[tu]:r.ONE,[eu]:r.SRC_COLOR,[Nc]:r.SRC_ALPHA,[ou]:r.SRC_ALPHA_SATURATE,[ru]:r.DST_COLOR,[iu]:r.DST_ALPHA,[nu]:r.ONE_MINUS_SRC_COLOR,[Uc]:r.ONE_MINUS_SRC_ALPHA,[au]:r.ONE_MINUS_DST_COLOR,[su]:r.ONE_MINUS_DST_ALPHA,[lu]:r.CONSTANT_COLOR,[cu]:r.ONE_MINUS_CONSTANT_COLOR,[hu]:r.CONSTANT_ALPHA,[uu]:r.ONE_MINUS_CONSTANT_ALPHA};function ve(I,j,$,dt,ot,ht,Ct,Wt,at,Lt){if(I===Gi){g===!0&&(_t(r.BLEND),g=!1);return}if(g===!1&&(nt(r.BLEND),g=!0),I!==Kh){if(I!==p||Lt!==C){if((v!==ki||y!==ki)&&(r.blendEquation(r.FUNC_ADD),v=ki,y=ki),Lt)switch(I){case ms:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case sl:r.blendFunc(r.ONE,r.ONE);break;case rl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case al:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:jt("WebGLState: Invalid blending: ",I);break}else switch(I){case ms:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case sl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case rl:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case al:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",I);break}T=null,S=null,E=null,x=null,M.set(0,0,0),A=0,p=I,C=Lt}return}ot=ot||j,ht=ht||$,Ct=Ct||dt,(j!==v||ot!==y)&&(r.blendEquationSeparate(zt[j],zt[ot]),v=j,y=ot),($!==T||dt!==S||ht!==E||Ct!==x)&&(r.blendFuncSeparate(Gt[$],Gt[dt],Gt[ht],Gt[Ct]),T=$,S=dt,E=ht,x=Ct),(Wt.equals(M)===!1||at!==A)&&(r.blendColor(Wt.r,Wt.g,Wt.b,at),M.copy(Wt),A=at),p=I,C=!1}function ue(I,j){I.side===He?_t(r.CULL_FACE):nt(r.CULL_FACE);let $=I.side===We;j&&($=!$),Ie($),I.blending===ms&&I.transparent===!1?ve(Gi):ve(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const dt=I.stencilWrite;o.setTest(dt),dt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ee(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?nt(r.SAMPLE_ALPHA_TO_COVERAGE):_t(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(I){P!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),P=I)}function me(I){I!==Xh?(nt(r.CULL_FACE),I!==D&&(I===il?r.cullFace(r.BACK):I===qh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):_t(r.CULL_FACE),D=I}function gn(I){I!==z&&(k&&r.lineWidth(I),z=I)}function Ee(I,j,$){I?(nt(r.POLYGON_OFFSET_FILL),(L!==j||B!==$)&&(L=j,B=$,a.getReversed()&&(j=-j,$=-$),r.polygonOffset(j,$))):_t(r.POLYGON_OFFSET_FILL)}function tn(I){I?nt(r.SCISSOR_TEST):_t(r.SCISSOR_TEST)}function en(I){I===void 0&&(I=r.TEXTURE0+q-1),O!==I&&(r.activeTexture(I),O=I)}function nn(I,j,$){$===void 0&&(O===null?$=r.TEXTURE0+q-1:$=O);let dt=K[$];dt===void 0&&(dt={type:void 0,texture:void 0},K[$]=dt),(dt.type!==I||dt.texture!==j)&&(O!==$&&(r.activeTexture($),O=$),r.bindTexture(I,j||Z[I]),dt.type=I,dt.texture=j)}function F(){const I=K[O];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function sn(){try{r.compressedTexImage2D(...arguments)}catch(I){jt("WebGLState:",I)}}function fe(){try{r.compressedTexImage3D(...arguments)}catch(I){jt("WebGLState:",I)}}function pe(){try{r.texSubImage2D(...arguments)}catch(I){jt("WebGLState:",I)}}function gt(){try{r.texSubImage3D(...arguments)}catch(I){jt("WebGLState:",I)}}function ye(){try{r.compressedTexSubImage2D(...arguments)}catch(I){jt("WebGLState:",I)}}function Dt(){try{r.compressedTexSubImage3D(...arguments)}catch(I){jt("WebGLState:",I)}}function Ot(){try{r.texStorage2D(...arguments)}catch(I){jt("WebGLState:",I)}}function R(){try{r.texStorage3D(...arguments)}catch(I){jt("WebGLState:",I)}}function b(){try{r.texImage2D(...arguments)}catch(I){jt("WebGLState:",I)}}function V(){try{r.texImage3D(...arguments)}catch(I){jt("WebGLState:",I)}}function rt(I){return u[I]!==void 0?u[I]:r.getParameter(I)}function et(I,j){u[I]!==j&&(r.pixelStorei(I,j),u[I]=j)}function ct(I){X.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),X.copy(I))}function pt(I){tt.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),tt.copy(I))}function J(I,j){let $=l.get(j);$===void 0&&($=new WeakMap,l.set(j,$));let dt=$.get(I);dt===void 0&&(dt=r.getUniformBlockIndex(j,I.name),r.uniformBlockBinding(j,dt,dt),$.set(I,dt))}function Q(I,j,$){const ot=l.get(j).get(I);c[ot]!==$&&(r.bindBufferBase(r.UNIFORM_BUFFER,ot,$),c[ot]=$)}function ut(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,K={},d={},c={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,T=null,S=null,y=null,E=null,x=null,M=new bt(0,0,0),A=0,C=!1,P=null,D=null,z=null,L=null,B=null,X.set(0,0,r.canvas.width,r.canvas.height),tt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:nt,disable:_t,bindFramebuffer:$t,drawBuffers:wt,useProgram:Ht,setBlending:ve,setMaterial:ue,setFlipSided:Ie,setCullFace:me,setLineWidth:gn,setPolygonOffset:Ee,setScissorTest:tn,activeTexture:en,bindTexture:nn,unbindTexture:F,compressedTexImage2D:sn,compressedTexImage3D:fe,texImage2D:b,texImage3D:V,pixelStorei:et,getParameter:rt,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Ot,texStorage3D:R,texSubImage2D:pe,texSubImage3D:gt,compressedTexSubImage2D:ye,compressedTexSubImage3D:Dt,scissor:ct,viewport:pt,reset:ut}}function jm(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return g?new OffscreenCanvas(R,b):Er("canvas")}function v(R,b,V){let rt=1;const et=Ot(R);if((et.width>V||et.height>V)&&(rt=V/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ct=Math.floor(rt*et.width),pt=Math.floor(rt*et.height);d===void 0&&(d=p(ct,pt));const J=b?p(ct,pt):d;return J.width=ct,J.height=pt,J.getContext("2d").drawImage(R,0,0,ct,pt),Nt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ct+"x"+pt+")."),J}else return"data"in R&&Nt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function T(R){return R.generateMipmaps}function S(R){r.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(R,b,V,rt,et,ct=!1){if(R!==null){if(r[R]!==void 0)return r[R];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;rt&&(pt=t.get("EXT_texture_norm16"),pt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===r.RED&&(V===r.FLOAT&&(J=r.R32F),V===r.HALF_FLOAT&&(J=r.R16F),V===r.UNSIGNED_BYTE&&(J=r.R8),V===r.UNSIGNED_SHORT&&pt&&(J=pt.R16_EXT),V===r.SHORT&&pt&&(J=pt.R16_SNORM_EXT)),b===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.R8UI),V===r.UNSIGNED_SHORT&&(J=r.R16UI),V===r.UNSIGNED_INT&&(J=r.R32UI),V===r.BYTE&&(J=r.R8I),V===r.SHORT&&(J=r.R16I),V===r.INT&&(J=r.R32I)),b===r.RG&&(V===r.FLOAT&&(J=r.RG32F),V===r.HALF_FLOAT&&(J=r.RG16F),V===r.UNSIGNED_BYTE&&(J=r.RG8),V===r.UNSIGNED_SHORT&&pt&&(J=pt.RG16_EXT),V===r.SHORT&&pt&&(J=pt.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RG8UI),V===r.UNSIGNED_SHORT&&(J=r.RG16UI),V===r.UNSIGNED_INT&&(J=r.RG32UI),V===r.BYTE&&(J=r.RG8I),V===r.SHORT&&(J=r.RG16I),V===r.INT&&(J=r.RG32I)),b===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RGB8UI),V===r.UNSIGNED_SHORT&&(J=r.RGB16UI),V===r.UNSIGNED_INT&&(J=r.RGB32UI),V===r.BYTE&&(J=r.RGB8I),V===r.SHORT&&(J=r.RGB16I),V===r.INT&&(J=r.RGB32I)),b===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),V===r.UNSIGNED_INT&&(J=r.RGBA32UI),V===r.BYTE&&(J=r.RGBA8I),V===r.SHORT&&(J=r.RGBA16I),V===r.INT&&(J=r.RGBA32I)),b===r.RGB&&(V===r.UNSIGNED_SHORT&&pt&&(J=pt.RGB16_EXT),V===r.SHORT&&pt&&(J=pt.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),b===r.RGBA){const Q=ct?wr:Zt.getTransfer(et);V===r.FLOAT&&(J=r.RGBA32F),V===r.HALF_FLOAT&&(J=r.RGBA16F),V===r.UNSIGNED_BYTE&&(J=Q===re?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&pt&&(J=pt.RGBA16_EXT),V===r.SHORT&&pt&&(J=pt.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(R,b){let V;return R?b===null||b===bn||b===Xi?V=r.DEPTH24_STENCIL8:b===pn?V=r.DEPTH32F_STENCIL8:b===Ms&&(V=r.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===bn||b===Xi?V=r.DEPTH_COMPONENT24:b===pn?V=r.DEPTH_COMPONENT32F:b===Ms&&(V=r.DEPTH_COMPONENT16),V}function M(R,b){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Le&&R.minFilter!==$e?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){const b=new WeakRef(R);n.get(R).__ref=b,m.add(b),_.register(R,b,b)}function C(R){const b=n.get(R).__ref;b!==void 0&&(m.delete(b),_.unregister(b))}function P(R){z(R.target)}function D(R){L(R.target)}function z(R){R.removeEventListener("dispose",P),C(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function L(R){R.removeEventListener("dispose",D),C(R),it(R)}function B(){for(const R of m){const b=R.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):z(b))}m.clear(),u.clear()}function q(R){const b=n.get(R);if(b.__webglInit===void 0)return;const V=R.source,rt=f.get(V);if(rt){const et=rt[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&k(R),Object.keys(rt).length===0&&f.delete(V)}n.remove(R)}function k(R){const b=n.get(R);r.deleteTexture(b.__webglTexture);const V=R.source,rt=f.get(V);delete rt[b.__cacheKey],a.memory.textures--}function it(R){const b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();const V=R.depthTexture;if(V&&V.renderTarget===R&&z(V),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let ct=0;ct<b.__webglFramebuffer[et].length;ct++)r.deleteFramebuffer(b.__webglFramebuffer[et][ct]);else r.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)r.deleteFramebuffer(b.__webglFramebuffer[et]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const rt=R.textures;for(let et=0,ct=rt.length;et<ct;et++){const pt=n.get(rt[et]);pt.__webglTexture&&(r.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(rt[et])}n.remove(R)}let G=0;function O(){G=0}function K(){return G}function st(R){G=R}function St(){const R=G;return R>=i.maxTextures&&Nt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,R}function X(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function tt(R,b){const V=n.get(R);if(R.isVideoTexture&&ye(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const rt=R.image;if(rt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(V,R,b);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+b)}function xt(R,b){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ue(V,R,b);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+b)}function Z(R,b){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ue(V,R,b);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+b)}function nt(R,b){const V=n.get(R);if(R.version>0&&V.__version!==R.version){Ie(V,R,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+b)}const _t={[vs]:r.REPEAT,[Nn]:r.CLAMP_TO_EDGE,[Oa]:r.MIRRORED_REPEAT},$t={[Le]:r.NEAREST,[pu]:r.NEAREST_MIPMAP_NEAREST,[Ps]:r.NEAREST_MIPMAP_LINEAR,[$e]:r.LINEAR,[$r]:r.LINEAR_MIPMAP_NEAREST,[Zn]:r.LINEAR_MIPMAP_LINEAR},wt={[_u]:r.NEVER,[Qc]:r.ALWAYS,[vu]:r.LESS,[Zc]:r.LEQUAL,[Mu]:r.EQUAL,[Jc]:r.GEQUAL,[Su]:r.GREATER,[yu]:r.NOTEQUAL};function Ht(R,b){if(b.type===pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===$e||b.magFilter===$r||b.magFilter===Ps||b.magFilter===Zn||b.minFilter===$e||b.minFilter===$r||b.minFilter===Ps||b.minFilter===Zn)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,_t[b.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,_t[b.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,_t[b.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,$t[b.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,$t[b.minFilter]),b.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,wt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Le||b.minFilter!==Ps&&b.minFilter!==Zn||b.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function zt(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",P),A(b));const rt=b.source;let et=f.get(rt);et===void 0&&(et={},f.set(rt,et));const ct=X(b);if(ct!==R.__cacheKey){et[ct]===void 0&&(et[ct]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[ct].usedTimes++;const pt=et[R.__cacheKey];pt!==void 0&&(et[R.__cacheKey].usedTimes--,pt.usedTimes===0&&k(b)),R.__cacheKey=ct,R.__webglTexture=et[ct].texture}return V}function Gt(R,b,V){return Math.floor(Math.floor(R/V)/b)}function ve(R,b,V,rt){const ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,V,rt,b.data);else{ct.sort((I,j)=>I.start-j.start);let pt=0;for(let I=1;I<ct.length;I++){const j=ct[pt],$=ct[I],dt=j.start+j.count,ot=Gt($.start,b.width,4),ht=Gt(j.start,b.width,4);$.start<=dt+1&&ot===ht&&Gt($.start+$.count-1,b.width,4)===ot?j.count=Math.max(j.count,$.start+$.count-j.start):(++pt,ct[pt]=$)}ct.length=pt+1;const J=e.getParameter(r.UNPACK_ROW_LENGTH),Q=e.getParameter(r.UNPACK_SKIP_PIXELS),ut=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let I=0,j=ct.length;I<j;I++){const $=ct[I],dt=Math.floor($.start/4),ot=Math.ceil($.count/4),ht=dt%b.width,Ct=Math.floor(dt/b.width),Wt=ot,at=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(r.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(r.TEXTURE_2D,0,ht,Ct,Wt,at,V,rt,b.data)}R.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,J),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(r.UNPACK_SKIP_ROWS,ut)}}function ue(R,b,V){let rt=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=r.TEXTURE_3D);const et=zt(R,b),ct=b.source;e.bindTexture(rt,R.__webglTexture,r.TEXTURE0+V);const pt=n.get(ct);if(ct.version!==pt.__version||et===!0){if(e.activeTexture(r.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const at=Zt.getPrimaries(Zt.workingColorSpace),Lt=b.colorSpace===$n?null:Zt.getPrimaries(b.colorSpace),Vt=b.colorSpace===$n||at===Lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=v(b.image,!1,i.maxTextureSize);Q=Dt(b,Q);const ut=s.convert(b.format,b.colorSpace),I=s.convert(b.type);let j=E(b.internalFormat,ut,I,b.normalized,b.colorSpace,b.isVideoTexture);Ht(rt,b);let $;const dt=b.mipmaps,ot=b.isVideoTexture!==!0,ht=pt.__version===void 0||et===!0,Ct=ct.dataReady,Wt=M(b,Q);if(b.isDepthTexture)j=x(b.format===Jn,b.type),ht&&(ot?e.texStorage2D(r.TEXTURE_2D,1,j,Q.width,Q.height):e.texImage2D(r.TEXTURE_2D,0,j,Q.width,Q.height,0,ut,I,null));else if(b.isDataTexture)if(dt.length>0){ot&&ht&&e.texStorage2D(r.TEXTURE_2D,Wt,j,dt[0].width,dt[0].height);for(let at=0,Lt=dt.length;at<Lt;at++)$=dt[at],ot?Ct&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,$.width,$.height,ut,I,$.data):e.texImage2D(r.TEXTURE_2D,at,j,$.width,$.height,0,ut,I,$.data);b.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(r.TEXTURE_2D,Wt,j,Q.width,Q.height),Ct&&ve(b,Q,ut,I)):e.texImage2D(r.TEXTURE_2D,0,j,Q.width,Q.height,0,ut,I,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Wt,j,dt[0].width,dt[0].height,Q.depth);for(let at=0,Lt=dt.length;at<Lt;at++)if($=dt[at],b.format!==Sn)if(ut!==null)if(ot){if(Ct)if(b.layerUpdates.size>0){const Vt=Wl($.width,$.height,b.format,b.type);for(const vt of b.layerUpdates){const se=$.data.subarray(vt*Vt/$.data.BYTES_PER_ELEMENT,(vt+1)*Vt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,vt,$.width,$.height,1,ut,se)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,Q.depth,ut,$.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,at,j,$.width,$.height,Q.depth,0,$.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ct&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,Q.depth,ut,I,$.data):e.texImage3D(r.TEXTURE_2D_ARRAY,at,j,$.width,$.height,Q.depth,0,ut,I,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(r.TEXTURE_2D,Wt,j,dt[0].width,dt[0].height);for(let at=0,Lt=dt.length;at<Lt;at++)$=dt[at],b.format!==Sn?ut!==null?ot?Ct&&e.compressedTexSubImage2D(r.TEXTURE_2D,at,0,0,$.width,$.height,ut,$.data):e.compressedTexImage2D(r.TEXTURE_2D,at,j,$.width,$.height,0,$.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ct&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,$.width,$.height,ut,I,$.data):e.texImage2D(r.TEXTURE_2D,at,j,$.width,$.height,0,ut,I,$.data)}else if(b.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Wt,j,Q.width,Q.height,Q.depth),Ct)if(b.layerUpdates.size>0){const at=Wl(Q.width,Q.height,b.format,b.type);for(const Lt of b.layerUpdates){const Vt=Q.data.subarray(Lt*at/Q.data.BYTES_PER_ELEMENT,(Lt+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Lt,Q.width,Q.height,1,ut,I,Vt)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ut,I,Q.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,ut,I,Q.data);else if(b.isData3DTexture)ot?(ht&&e.texStorage3D(r.TEXTURE_3D,Wt,j,Q.width,Q.height,Q.depth),Ct&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ut,I,Q.data)):e.texImage3D(r.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,ut,I,Q.data);else if(b.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(r.TEXTURE_2D,Wt,j,Q.width,Q.height);else{let at=Q.width,Lt=Q.height;for(let Vt=0;Vt<Wt;Vt++)e.texImage2D(r.TEXTURE_2D,Vt,j,at,Lt,0,ut,I,null),at>>=1,Lt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in r){const at=r.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),Q.parentNode!==at){at.appendChild(Q),u.add(b),at.onpaint=Lt=>{const Vt=Lt.changedElements;for(const vt of u)Vt.includes(vt.image)&&(vt.needsUpdate=!0)},at.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Q);else{const Vt=r.RGBA,vt=r.RGBA,se=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Vt,vt,se,Q)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(dt.length>0){if(ot&&ht){const at=Ot(dt[0]);e.texStorage2D(r.TEXTURE_2D,Wt,j,at.width,at.height)}for(let at=0,Lt=dt.length;at<Lt;at++)$=dt[at],ot?Ct&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,ut,I,$):e.texImage2D(r.TEXTURE_2D,at,j,ut,I,$);b.generateMipmaps=!1}else if(ot){if(ht){const at=Ot(Q);e.texStorage2D(r.TEXTURE_2D,Wt,j,at.width,at.height)}Ct&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ut,I,Q)}else e.texImage2D(r.TEXTURE_2D,0,j,ut,I,Q);T(b)&&b.mipmapsAutoUpdate===!0&&S(rt),pt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ie(R,b,V){if(b.image.length!==6)return;const rt=zt(R,b),et=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+V);const ct=n.get(et);if(et.version!==ct.__version||rt===!0){e.activeTexture(r.TEXTURE0+V);const pt=Zt.getPrimaries(Zt.workingColorSpace),J=b.colorSpace===$n?null:Zt.getPrimaries(b.colorSpace),Q=b.colorSpace===$n||pt===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ut=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,j=[];for(let vt=0;vt<6;vt++)!ut&&!I?j[vt]=v(b.image[vt],!0,i.maxCubemapSize):j[vt]=I?b.image[vt].image:b.image[vt],j[vt]=Dt(b,j[vt]);const $=j[0],dt=s.convert(b.format,b.colorSpace),ot=s.convert(b.type);let ht=E(b.internalFormat,dt,ot,b.normalized,b.colorSpace);const Ct=b.isVideoTexture!==!0,Wt=ct.__version===void 0||rt===!0,at=et.dataReady;let Lt=M(b,$);Ht(r.TEXTURE_CUBE_MAP,b);let Vt;if(b.isDepthTexture){if(ht=x(b.format===Jn,b.type),Wt)if(Ct)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,ht,$.width,$.height);else for(let vt=0;vt<6;vt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,$.width,$.height,0,dt,ot,null)}else if(ut){Ct&&Wt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Lt,ht,$.width,$.height);for(let vt=0;vt<6;vt++){Vt=j[vt].mipmaps;for(let se=0;se<Vt.length;se++){const Te=Vt[se];b.format!==Sn?dt!==null?Ct?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,0,0,Te.width,Te.height,dt,Te.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,ht,Te.width,Te.height,0,Te.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,0,0,Te.width,Te.height,dt,ot,Te.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,ht,Te.width,Te.height,0,dt,ot,Te.data)}}}else{if(Vt=b.mipmaps,Ct&&Wt){Vt.length>0&&Lt++;const vt=Ot(j[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Lt,ht,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(I){Ct?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,j[vt].width,j[vt].height,dt,ot,j[vt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,j[vt].width,j[vt].height,0,dt,ot,j[vt].data);for(let se=0;se<Vt.length;se++){const zn=Vt[se].image[vt].image;Ct?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,0,0,zn.width,zn.height,dt,ot,zn.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,ht,zn.width,zn.height,0,dt,ot,zn.data)}}else{Ct?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,dt,ot,j[vt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,dt,ot,j[vt]);for(let se=0;se<Vt.length;se++){const Te=Vt[se];Ct?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,0,0,dt,ot,Te.image[vt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,ht,dt,ot,Te.image[vt])}}}T(b)&&b.mipmapsAutoUpdate===!0&&S(r.TEXTURE_CUBE_MAP),ct.__version=et.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function me(R,b,V,rt,et,ct){const pt=s.convert(V.format,V.colorSpace),J=s.convert(V.type),Q=E(V.internalFormat,pt,J,V.normalized,V.colorSpace),ut=n.get(b),I=n.get(V);if(I.__renderTarget=b,!ut.__hasExternalTextures){const j=Math.max(1,b.width>>ct),$=Math.max(1,b.height>>ct);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,ct,Q,j,$,b.depth,0,pt,J,null):e.texImage2D(et,ct,Q,j,$,0,pt,J,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),gt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,rt,et,I.__webglTexture,0,pe(b)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,rt,et,I.__webglTexture,ct),e.bindFramebuffer(r.FRAMEBUFFER,null)}function gn(R,b,V){if(r.bindRenderbuffer(r.RENDERBUFFER,R),b.depthBuffer){const rt=b.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,ct=x(b.stencilBuffer,et),pt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;gt(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pe(b),ct,b.width,b.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,pe(b),ct,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ct,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,pt,r.RENDERBUFFER,R)}else{const rt=b.textures;for(let et=0;et<rt.length;et++){const ct=rt[et],pt=s.convert(ct.format,ct.colorSpace),J=s.convert(ct.type),Q=E(ct.internalFormat,pt,J,ct.normalized,ct.colorSpace);gt(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pe(b),Q,b.width,b.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,pe(b),Q,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Q,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ee(R,b,V){const rt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=n.get(b.depthTexture);et.__renderTarget=b;const ct=rt?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||ct.width!==b.width||ct.height!==b.height)&&(ct.width=b.width,ct.height=b.height,b.depthTexture.needsUpdate=!0),rt?nt(b.depthTexture,0):tt(b.depthTexture,0);const pt=et.__webglTexture,J=pe(b),Q=rt?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,ut=b.depthTexture.format===Jn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===Qn)gt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,Q,pt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ut,Q,pt,0);else if(b.depthTexture.format===Jn)gt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,Q,pt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ut,Q,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tn(R){const b=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const rt=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),rt){const et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=rt}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let rt=0;rt<6;rt++)Ee(b.__webglFramebuffer[rt],R,rt);else R.texture.mipmaps.length>0?Ee(b.__webglFramebuffer[0],R,0):Ee(b.__webglFramebuffer,R,0);else if(V){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]===void 0)b.__webglDepthbuffer[rt]=r.createRenderbuffer(),gn(b.__webglDepthbuffer[rt],R,!1);else{const et=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer[rt];r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),gn(b.__webglDepthbuffer,R,!1);else{const et=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,ct)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function en(R,b,V){const rt=n.get(R);b!==void 0&&me(rt.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&tn(R)}function nn(R){const b=R.texture,V=n.get(R),rt=n.get(b);R.addEventListener("dispose",D),A(R);const et=R.textures,ct=R.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(rt.__webglTexture===void 0&&(rt.__webglTexture=r.createTexture()),rt.__version=b.version,a.memory.textures++),ct){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let Q=0;Q<b.mipmaps.length;Q++)V.__webglFramebuffer[J][Q]=r.createFramebuffer()}else V.__webglFramebuffer[J]=r.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)V.__webglFramebuffer[J]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(pt)for(let J=0,Q=et.length;J<Q;J++){const ut=n.get(et[J]);ut.__webglTexture===void 0&&(ut.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){const Q=et[J];V.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[J]);const ut=s.convert(Q.format,Q.colorSpace),I=s.convert(Q.type),j=E(Q.internalFormat,ut,I,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),$=pe(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,$,j,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,V.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),gn(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ct){e.bindTexture(r.TEXTURE_CUBE_MAP,rt.__webglTexture),Ht(r.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)me(V.__webglFramebuffer[J][Q],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else me(V.__webglFramebuffer[J],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(b)?S(r.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let J=0,Q=et.length;J<Q;J++){const ut=et[J],I=n.get(ut);let j=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(j,I.__webglTexture),Ht(j,ut),me(V.__webglFramebuffer,R,ut,r.COLOR_ATTACHMENT0+J,j,0),T(ut)&&S(j)}e.unbindTexture()}else{let J=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),Ht(J,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)me(V.__webglFramebuffer[Q],R,b,r.COLOR_ATTACHMENT0,J,Q);else me(V.__webglFramebuffer,R,b,r.COLOR_ATTACHMENT0,J,0);T(b)?S(J):b.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&tn(R)}function F(R){const b=R.textures;for(let V=0,rt=b.length;V<rt;V++){const et=b[V];if(T(et)&&et.mipmapsAutoUpdate===!0){const ct=y(R),pt=n.get(et).__webglTexture;e.bindTexture(ct,pt),S(ct),e.unbindTexture()}}}const sn=[];function fe(R){if(R.samples>0){if(gt(R)===!1){const b=R.textures,V=R.width,rt=R.height;let et=r.COLOR_BUFFER_BIT;const ct=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=n.get(R),J=b.length>1;if(J)for(let ut=0;ut<b.length;ut++)e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ut=0;ut<b.length;ut++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);const I=n.get(b[ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,I,0)}r.blitFramebuffer(0,0,V,rt,0,0,V,rt,et,r.NEAREST),c===!0&&(sn.length=0,sn.push(r.COLOR_ATTACHMENT0+ut),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&sn.push(ct),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,sn))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let ut=0;ut<b.length;ut++){e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);const I=n.get(b[ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,I,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function pe(R){return Math.min(i.maxSamples,R.samples)}function gt(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ye(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Dt(R,b){const V=R.colorSpace,rt=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==br&&V!==$n&&(Zt.getTransfer(V)===re?(rt!==Sn||et!==Qe)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",V)),b}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=St,this.resetTextureUnits=O,this.getTextureUnits=K,this.setTextureUnits=st,this.setTexture2D=tt,this.setTexture2DArray=xt,this.setTexture3D=Z,this.setTextureCube=nt,this.rebindTextures=en,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=tn,this.setupFrameBufferTexture=me,this.useMultisampledRTT=gt,this.dispose=B}function tg(r,t){function e(n,i=$n){let s;const a=Zt.getTransfer(i);if(n===Qe)return r.UNSIGNED_BYTE;if(n===Eo)return r.UNSIGNED_SHORT_4_4_4_4;if(n===To)return r.UNSIGNED_SHORT_5_5_5_1;if(n===qc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Yc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wc)return r.BYTE;if(n===Xc)return r.SHORT;if(n===Ms)return r.UNSIGNED_SHORT;if(n===wo)return r.INT;if(n===bn)return r.UNSIGNED_INT;if(n===pn)return r.FLOAT;if(n===wn)return r.HALF_FLOAT;if(n===Kc)return r.ALPHA;if(n===$c)return r.RGB;if(n===Sn)return r.RGBA;if(n===Qn)return r.DEPTH_COMPONENT;if(n===Jn)return r.DEPTH_STENCIL;if(n===Ao)return r.RED;if(n===Ro)return r.RED_INTEGER;if(n===xi)return r.RG;if(n===Co)return r.RG_INTEGER;if(n===Po)return r.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(a===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===fr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===fr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===za||n===ka||n===Ga)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ba)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===Sr||n===Ya)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ha||n===Va)return a===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wa)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xa)return s.COMPRESSED_R11_EAC;if(n===qa)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Sr)return s.COMPRESSED_RG11_EAC;if(n===Ya)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ka||n===$a||n===Za||n===Ja||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ka)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===to)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eo)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===no)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===io)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===so)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ao)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oo)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lo||n===co||n===ho)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===lo)return a===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===co)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ho)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uo||n===fo||n===yr||n===po)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===uo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`;class ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ph(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Bn({vertexShader:eg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new Oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sg extends _i{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",g=new ig,p={},v=e.getContextAttributes();let T=null,S=null;const y=[],E=[],x=new Ut;let M=null,A=null;const C=new Ke;C.viewport=new xe;const P=new Ke;P.viewport=new xe;const D=[C,P],z=new fd;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=y[X];return tt===void 0&&(tt=new sa,y[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=y[X];return tt===void 0&&(tt=new sa,y[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=y[X];return tt===void 0&&(tt=new sa,y[X]=tt),tt.getHandSpace()};function q(X){const tt=E.indexOf(X.inputSource);if(tt===-1)return;const xt=y[tt];xt!==void 0&&(xt.update(X.inputSource,X.frame,l||a),xt.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",it);for(let X=0;X<y.length;X++){const tt=E[X];tt!==null&&(E[X]=null,y[X].disconnect(tt))}L=null,B=null,g.reset();for(const X in p)delete p[X];if(t.setRenderTarget(T),f=null,d=null,u=null,i=null,S=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),A!==null){const X=A.camera;X.fov=A.fov,X.zoom=A.zoom,X.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",k),i.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Z=null,nt=null;v.depth&&(nt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=v.stencil?Jn:Qn,Z=v.stencil?Xi:bn);const _t={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(_t),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new yn(d.textureWidth,d.textureHeight,{format:Sn,type:Qe,depthTexture:new Yi(d.textureWidth,d.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new yn(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),St.setContext(i),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(X){for(let tt=0;tt<X.removed.length;tt++){const xt=X.removed[tt],Z=E.indexOf(xt);Z>=0&&(E[Z]=null,y[Z].disconnect(xt))}for(let tt=0;tt<X.added.length;tt++){const xt=X.added[tt];let Z=E.indexOf(xt);if(Z===-1){for(let _t=0;_t<y.length;_t++)if(_t>=E.length){E.push(xt),Z=_t;break}else if(E[_t]===null){E[_t]=xt,Z=_t;break}if(Z===-1)break}const nt=y[Z];nt&&nt.connect(xt)}}function G(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let tt=X.near,xt=X.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),z.near=P.near=C.near=tt,z.far=P.far=C.far=xt,(L!==z.near||B!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,B=z.far),z.layers.mask=X.layers.mask|6,C.layers.mask=z.layers.mask&-5,P.layers.mask=z.layers.mask&-3;const Z=X.parent,nt=z.cameras;G(z,Z);for(let _t=0;_t<nt.length;_t++)G(nt[_t],Z);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&X.isPerspectiveCamera&&(A={camera:X,fov:X.fov,zoom:X.zoom}),O(X,z,Z)};function O(X,tt,xt){xt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(xt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ar*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(X){return p[X]};let K=null;function st(X,tt){if(h=tt.getViewerPose(l||a),m=tt,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Z=!1;xt.length!==z.cameras.length&&(z.cameras.length=0,Z=!0);for(let wt=0;wt<xt.length;wt++){const Ht=xt[wt];let zt=null;if(f!==null)zt=f.getViewport(Ht);else{const ve=u.getViewSubImage(d,Ht);zt=ve.viewport,wt===0&&(t.setRenderTargetTextures(S,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(S))}let Gt=D[wt];Gt===void 0&&(Gt=new Ke,Gt.layers.enable(wt),Gt.viewport=new xe,D[wt]=Gt),Gt.matrix.fromArray(Ht.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ht.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(zt.x,zt.y,zt.width,zt.height),wt===0&&(z.matrix.copy(Gt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Z===!0&&z.cameras.push(Gt)}const nt=i.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const wt=u.getDepthInformation(xt[0]);wt&&wt.isValid&&wt.texture&&g.init(wt,i.renderState)}if(nt&&nt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let wt=0;wt<xt.length;wt++){const Ht=xt[wt].camera;if(Ht){let zt=p[Ht];zt||(zt=new ph,p[Ht]=zt);const Gt=u.getCameraImage(Ht);zt.sourceTexture=Gt}}}}for(let xt=0;xt<y.length;xt++){const Z=E[xt],nt=y[xt];Z!==null&&nt!==void 0&&nt.update(Z,tt,l||a)}K&&K(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}const St=new vh;St.setAnimationLoop(st),this.setAnimationLoop=function(X){K=X},this.dispose=function(){}}}const rg=new te,Ch=new Bt;Ch.set(-1,0,0,0,1,0,0,0,1);function ag(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,mh(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,T,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,S)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,T):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===We&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===We&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=t.get(p),T=v.envMap,S=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ch),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=T*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function og(r,t,e,n){let i={},s={};function a(v,T){const S=T.program;n.uniformBlockBinding(v,S,i[v.id])}function o(v,T){let S=i[v.id];S===void 0&&(m(v),S=c(v),i[v.id]=S,v.addEventListener("dispose",g));const y=T.program;n.updateUBOMapping(v,y);const E=t.render.frame;s[v.id]!==E&&(l(v),s[v.id]=E)}function c(v){const T=r.createBuffer(),S=v.__size,y=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,S,y),r.bindBuffer(r.UNIFORM_BUFFER,null),T}function l(v){const T=i[v.id],S=v.uniforms,y=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let E=0,x=S.length;E<x;E++){const M=S[E];if(Array.isArray(M))for(let A=0,C=M.length;A<C;A++)h(M[A],E,A,y);else h(M,E,0,y)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,T,S,y){if(d(v,T,S,y)===!0){const E=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let A=0;A<x.length;A++){const C=x[A],P=_(C,!0);u(C,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,v.__data)}}function u(v,T,S){typeof v=="number"||typeof v=="boolean"?T[S]=v:v.isMatrix3?(T[S]=v.elements[0],T[S+1]=v.elements[1],T[S+2]=v.elements[2],T[S+3]=0,T[S+4]=v.elements[3],T[S+5]=v.elements[4],T[S+6]=v.elements[5],T[S+7]=0,T[S+8]=v.elements[6],T[S+9]=v.elements[7],T[S+10]=v.elements[8],T[S+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-S),S):v.toArray(T,S)}function d(v,T,S,y){const E=v.value,x=T+"_"+S;if(Array.isArray(E)){y[x]===void 0&&(y[x]=[]);const M=y[x];let A=!1;for(let C=0;C<E.length;C++)f(E[C],M,C)===!0&&(A=!0);return A}return f(E,y,x)}function f(v,T,S){if(T[S]===void 0)return typeof v=="number"||typeof v=="boolean"?T[S]=v:ArrayBuffer.isView(v)?T[S]=v.slice():T[S]=v.clone(),!0;{const y=T[S];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return T[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(y.equals(v)===!1)return y.copy(v),!0}}return!1}function m(v){const T=v.uniforms;let S=0;const y=16;for(let x=0,M=T.length;x<M;x++){const A=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,P=A.length;C<P;C++){const D=A[C],z=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(T[x])||Array.isArray(D.value);let B=S;for(let k=0,it=z.length;k<it;k++){const G=z[k],O=_(G,L),K=S%y,st=K%O.boundary,St=K+st;S+=st,St!==0&&y-St<O.storage&&(S+=y-St),k===0&&(B=S),S+=O.storage}const q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((S-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}const E=S%y;return E>0&&(S+=y-E),v.__size=S,v.__cache={},this}function _(v,T){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){const T=v.target;T.removeEventListener("dispose",g),r.deleteBuffer(i[T.id]),delete i[T.id],delete s[T.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:a,update:o,dispose:p}}const lg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let _n=null;function cg(){return _n===null&&(_n=new ch(lg,16,16,xi,wn),_n.name="DFG_LUT",_n.minFilter=$e,_n.magFilter=$e,_n.wrapS=Nn,_n.wrapT=Nn,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}class hg{constructor(t={}){const{canvas:e=wu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qe}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=f,g=new Set([Po,Co,Ro]),p=new Set([Qe,bn,Ms,Xi,Eo,To]),v=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let y=null,E=null;const x=[],M=[];let A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,D=null,z=null,L=null,B=null;this._outputColorSpace=Ce;let q=0,k=0,it=null,G=-1,O=null;const K=new xe,st=new xe;let St=null;const X=new bt(0);let tt=0,xt=e.width,Z=e.height,nt=1,_t=null,$t=null;const wt=new xe(0,0,xt,Z),Ht=new xe(0,0,xt,Z);let zt=!1;const Gt=new ys,ve=new Uo;let ue=!1,Ie=!1;const me=new te,gn=new U,Ee=new xe,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let en=!1;function nn(){return it===null?nt:1}let F=n;function sn(w,N){return e.getContext(w,N)}let fe,pe,gt,ye,Dt,Ot,R,b,V,rt,et,ct,pt,J,Q,ut,I,j,$,dt,ot,ht,Ct;try{const w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yo}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),F===null){const N="webgl2";if(F=sn(N,w),F===null)throw sn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(w){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),jt("WebGLRenderer: "+w.message),w}function Wt(){fe=new f0(F),fe.init(),ot=new tg(F,fe),pe=new n0(F,fe,t,ot),gt=new Qm(F,fe),pe.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),z=F.createFramebuffer(),L=F.createFramebuffer(),B=F.createFramebuffer(),ye=new g0(F),Dt=new Bm,Ot=new jm(F,fe,gt,Dt,pe,ot,ye),R=new d0(C),b=new xd(F),ht=new t0(F,b),V=new p0(F,b,ye,ht),rt=new _0(F,V,b,ht,ye),j=new x0(F,pe,Ot),Q=new i0(Dt),et=new Om(C,R,fe,pe,ht,Q),ct=new ag(C,Dt),pt=new km,J=new qm(fe),I=new jp(C,R,gt,rt,m,c),ut=new Jm(C,rt,pe),Ct=new og(F,ye,pe,gt),$=new e0(F,fe,ye),dt=new m0(F,fe,ye),ye.programs=et.programs,C.capabilities=pe,C.extensions=fe,C.properties=Dt,C.renderLists=pt,C.shadowMap=ut,C.state=gt,C.info=ye}_!==Qe&&(A=new M0(_,e.width,e.height,o,i,s));const at=new sg(C,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=fe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=fe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(w){w!==void 0&&(nt=w,this.setSize(xt,Z,!1))},this.getSize=function(w){return w.set(xt,Z)},this.setSize=function(w,N,Y=!0){if(at.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=w,Z=N,e.width=Math.floor(w*nt),e.height=Math.floor(N*nt),Y===!0&&(e.style.width=w+"px",e.style.height=N+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(xt*nt,Z*nt).floor()},this.setDrawingBufferSize=function(w,N,Y){xt=w,Z=N,nt=Y,e.width=Math.floor(w*Y),e.height=Math.floor(N*Y),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(_===Qe){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(K)},this.getViewport=function(w){return w.copy(wt)},this.setViewport=function(w,N,Y,H){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,N,Y,H),gt.viewport(K.copy(wt).multiplyScalar(nn()).round())},this.getScissor=function(w){return w.copy(Ht)},this.setScissor=function(w,N,Y,H){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,N,Y,H),gt.scissor(st.copy(Ht).multiplyScalar(nn()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(w){gt.setScissorTest(zt=w)},this.setOpaqueSort=function(w){_t=w},this.setTransparentSort=function(w){$t=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,Y=!0){let H=0;if(w){let W=!1;if(it!==null){const mt=it.texture.format;W=g.has(mt)}if(W){const mt=it.texture.type,Et=p.has(mt),ft=I.getClearColor(),yt=I.getClearAlpha(),Rt=ft.r,kt=ft.g,qt=ft.b;Et?(v[0]=Rt,v[1]=kt,v[2]=qt,v[3]=yt,F.clearBufferuiv(F.COLOR,0,v)):(T[0]=Rt,T[1]=kt,T[2]=qt,T[3]=yt,F.clearBufferiv(F.COLOR,0,T))}else H|=F.COLOR_BUFFER_BIT}N&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),I.dispose(),pt.dispose(),J.dispose(),Ot.dispose(),Dt.dispose(),R.dispose(),rt.dispose(),V.dispose(),ht.dispose(),Ct.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",Yo),at.removeEventListener("sessionend",Ko),ni.stop()};function Lt(w){w.preventDefault(),Tr("WebGLRenderer: Context Lost."),P=!0}function Vt(){Tr("WebGLRenderer: Context Restored."),P=!1;const w=ye.autoReset,N=ut.enabled,Y=ut.autoUpdate,H=ut.needsUpdate,W=ut.type;Wt(),ye.autoReset=w,ut.enabled=N,ut.autoUpdate=Y,ut.needsUpdate=H,ut.type=W}function vt(w){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){const N=w.target;N.removeEventListener("dispose",se),Te(N)}function Te(w){zn(w),Dt.remove(w)}function zn(w){const N=Dt.get(w).programs;N!==void 0&&(N.forEach(function(Y){et.releaseProgram(Y)}),w.isShaderMaterial&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,Y,H,W,mt){N===null&&(N=tn);const Et=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=Hh(w,N,Y,H,W);gt.setMaterial(H,Et);let yt=Y.index,Rt=1;if(H.wireframe===!0){if(yt=V.getWireframeAttribute(Y),yt===void 0)return;Rt=2}const kt=Y.drawRange,qt=Y.attributes.position;let Tt=kt.start*Rt,Yt=(kt.start+kt.count)*Rt;mt!==null&&(Tt=Math.max(Tt,mt.start*Rt),Yt=Math.min(Yt,(mt.start+mt.count)*Rt)),yt!==null?(Tt=Math.max(Tt,0),Yt=Math.min(Yt,yt.count)):qt!=null&&(Tt=Math.max(Tt,0),Yt=Math.min(Yt,qt.count));const Me=Yt-Tt;if(Me<0||Me===1/0)return;ht.setup(W,H,ft,Y,yt);let ce,le=$;if(yt!==null&&(ce=b.get(yt),le=dt,le.setIndex(ce)),W.isMesh)H.wireframe===!0?(gt.setLineWidth(H.wireframeLinewidth*nn()),le.setMode(F.LINES)):le.setMode(F.TRIANGLES);else if(W.isLine){let De=H.linewidth;De===void 0&&(De=1),gt.setLineWidth(De*nn()),W.isLineSegments?le.setMode(F.LINES):W.isLineLoop?le.setMode(F.LINE_LOOP):le.setMode(F.LINE_STRIP)}else W.isPoints?le.setMode(F.POINTS):W.isSprite&&le.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))le.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const De=W._multiDrawStarts,At=W._multiDrawCounts,ze=W._multiDrawCount,ne=yt?b.get(yt).bytesPerElement:1,ii=Dt.get(H).currentProgram.getUniforms();for(let Ne=0;Ne<ze;Ne++)ii.setValue(F,"_gl_DrawID",Ne),le.render(De[Ne]/ne,At[Ne])}else if(W.isInstancedMesh)le.renderInstances(Tt,Me,W.count);else if(Y.isInstancedBufferGeometry){const De=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,At=Math.min(Y.instanceCount,De);le.renderInstances(Tt,Me,At)}else le.render(Tt,Me)};function qo(w,N,Y,H){D!==null&&w.isNodeMaterial&&D.setObject(H,w),ue===!0&&Q.setState(w,Y,!1),w.transparent===!0&&w.side===He&&w.forceSinglePass===!1?(w.side=We,w.needsUpdate=!0,Ji(w,N,H),w.side=gi,w.needsUpdate=!0,Ji(w,N,H),w.side=He):Ji(w,N,H)}this.compile=function(w,N,Y=null){Y===null&&(Y=w),D!==null&&D.renderStart(w,N,Y),E=J.get(Y),E.init(N),M.push(E),Y.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),w!==Y&&w.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Ie=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,Ie),ue===!0&&Q.setGlobalState(this.clippingPlanes,N),D!==null&&ut.render(E.state.shadowsArray,Y,N);const H=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const mt=W.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){const ft=mt[Et];qo(ft,Y,N,W),H.add(ft)}else qo(mt,Y,N,W),H.add(mt)}),E=M.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(w,N,Y=null){const H=this.compile(w,N,Y);return new Promise(W=>{function mt(){if(H.forEach(function(Et){const yt=Dt.get(Et).currentProgram;(yt===void 0||yt.isReady())&&H.delete(Et)}),H.size===0){W(w);return}setTimeout(mt,10)}fe.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Xr=null;function kh(w){Xr&&Xr(w)}function Yo(){ni.stop()}function Ko(){ni.start()}const ni=new vh;ni.setAnimationLoop(kh),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(w){Xr=w,at.setAnimationLoop(w),w===null?ni.stop():ni.start()},at.addEventListener("sessionstart",Yo),at.addEventListener("sessionend",Ko),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(w,N);const Y=at.enabled===!0&&at.isPresenting===!0,H=A!==null&&(it===null||Y)&&A.begin(C,it);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,N,it),E=J.get(w,M.length),E.init(N),E.state.textureUnits=Ot.getTextureUnits(),M.push(E),me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ve.setFromArrayCamera(N):Gt.setFromProjectionMatrix(me,mn,N.reversedDepth),Ie=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,Ie),y=pt.get(w,x.length),y.init(),x.push(y),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const Et=C.xr.getDepthSensingMesh();Et!==null&&qr(Et,N,-1/0,C.sortObjects)}qr(w,N,0,C.sortObjects),y.finish(),D!==null&&D.updateLights(E.state.lightsArray),C.sortObjects===!0&&y.sort(_t,$t),en=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,en&&I.addToRenderList(y,w),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Q.beginShadows();const W=E.state.shadowsArray;if(ut.render(W,w,N),ue===!0&&Q.endShadows(),(H&&A.hasRenderPass())===!1){const Et=y.opaque,ft=y.transmissive;if(E.setupLights(),N.isArrayCamera){const yt=N.cameras;if(ft.length>0)for(let Rt=0,kt=yt.length;Rt<kt;Rt++){const qt=yt[Rt];Zo(Et,ft,w,qt)}en&&I.render(w);for(let Rt=0,kt=yt.length;Rt<kt;Rt++){const qt=yt[Rt];$o(y,w,qt,qt.viewport)}}else ft.length>0&&Zo(Et,ft,w,N),en&&I.render(w),$o(y,w,N)}it!==null&&k===0&&(Ot.updateMultisampleRenderTarget(it),Ot.updateRenderTargetMipmap(it)),H&&A.end(C),w.isScene===!0&&w.onAfterRender(C,w,N),ht.resetDefaultState(),G=-1,O=null,M.pop(),M.length>0?(E=M[M.length-1],Ot.setTextureUnits(E.state.textureUnits),ue===!0&&Q.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?y=x[x.length-1]:y=null,D!==null&&D.renderEnd()};function qr(w,N,Y,H){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){const Et=N.isArrayCamera?ve:Gt;if(!w.frustumCulled||w.intersectsFrustum(Et)){H&&Ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(me);const ft=rt.update(w),yt=w.material;yt.visible&&y.push(w,ft,yt,Y,Ee.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){const Et=N.isArrayCamera?ve:Gt;if(!w.frustumCulled||w.intersectsFrustum(Et)){const ft=rt.update(w),yt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ee.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ee.copy(ft.boundingSphere.center)),Ee.applyMatrix4(w.matrixWorld).applyMatrix4(me)),Array.isArray(yt)){const Rt=ft.groups;for(let kt=0,qt=Rt.length;kt<qt;kt++){const Tt=Rt[kt],Yt=yt[Tt.materialIndex];Yt&&Yt.visible&&y.push(w,ft,Yt,Y,Ee.z,Tt,N)}}else yt.visible&&y.push(w,ft,yt,Y,Ee.z,null,N)}}}const mt=w.children;for(let Et=0,ft=mt.length;Et<ft;Et++)qr(mt[Et],N,Y,H)}function $o(w,N,Y,H){const{opaque:W,transmissive:mt,transparent:Et}=w;E.setupLightsView(Y),ue===!0&&Q.setGlobalState(C.clippingPlanes,Y),H&&gt.viewport(K.copy(H)),W.length>0&&Rs(W,N,Y),mt.length>0&&Rs(mt,N,Y),Et.length>0&&Rs(Et,N,Y),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Zo(w,N,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){const Tt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new yn(1,1,{generateMipmaps:!0,type:Tt?wn:Qe,minFilter:Zn,samples:Math.max(4,pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}const mt=E.state.transmissionRenderTarget[H.id],Et=H.viewport||K;mt.setSize(Et.z*C.transmissionResolutionScale,Et.w*C.transmissionResolutionScale);const ft=C.getRenderTarget(),yt=C.getActiveCubeFace(),Rt=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(X),tt=C.getClearAlpha(),tt<1&&C.setClearColor(16777215,.5),C.clear(),en&&I.render(Y);const kt=C.toneMapping;C.toneMapping=Un;const qt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),ue===!0&&Q.setGlobalState(C.clippingPlanes,H),Rs(w,Y,H),Ot.updateMultisampleRenderTarget(mt),Ot.updateRenderTargetMipmap(mt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Yt=0,Me=N.length;Yt<Me;Yt++){const ce=N[Yt],{object:le,geometry:De,material:At,group:ze}=ce;if(At.side===He&&le.layers.test(H.layers)){const ne=At.side;At.side=We,At.needsUpdate=!0,Jo(le,Y,H,De,At,ze),At.side=ne,At.needsUpdate=!0,Tt=!0}}Tt===!0&&(Ot.updateMultisampleRenderTarget(mt),Ot.updateRenderTargetMipmap(mt))}C.setRenderTarget(ft,yt,Rt),C.setClearColor(X,tt),qt!==void 0&&(H.viewport=qt),C.toneMapping=kt}function Rs(w,N,Y){const H=N.isScene===!0?N.overrideMaterial:null;for(let W=0,mt=w.length;W<mt;W++){const Et=w[W],{object:ft,geometry:yt,group:Rt}=Et;let kt=Et.material;kt.allowOverride===!0&&H!==null&&(kt=H),ft.layers.test(Y.layers)&&Jo(ft,N,Y,yt,kt,Rt)}}function Jo(w,N,Y,H,W,mt){D!==null&&W.isNodeMaterial&&D.setObject(w,W),w.onBeforeRender(C,N,Y,H,W,mt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(C,N,Y,H,w,mt),W.transparent===!0&&W.side===He&&W.forceSinglePass===!1?(W.side=We,W.needsUpdate=!0,C.renderBufferDirect(Y,N,H,W,w,mt),W.side=gi,W.needsUpdate=!0,C.renderBufferDirect(Y,N,H,W,w,mt),W.side=He):C.renderBufferDirect(Y,N,H,W,w,mt),w.onAfterRender(C,N,Y,H,W,mt)}function Qo(w){let N=0;for(const Y of w)Y.texture!==null&&N++;return N}function Ji(w,N,Y){N.isScene!==!0&&(N=tn);const H=Dt.get(w),W=E.state.lights,mt=E.state.shadowsArray,Et=W.state.version,ft=et.getParameters(w,W.state,mt,N,Y,E.state.lightProbeGridArray),yt=et.getProgramCacheKey(ft);let Rt=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;const kt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=R.get(w.envMap||H.environment,kt),H.envMapRotation=H.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Rt===void 0&&(w.addEventListener("dispose",se),Rt=new Map,H.programs=Rt,H.programVariants=new Map);let qt=Rt.get(yt);if(qt!==void 0){if(H.currentProgram===qt&&H.lightsStateVersion===Et)return tl(w,ft),qt}else ft.uniforms=et.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,Y,ft),w.onBeforeCompile(ft,C),qt=et.acquireProgram(ft,yt),Rt.set(yt,qt),H.uniforms=ft.uniforms;const Tt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Tt.clippingPlanes=Q.uniform),tl(w,ft),H.needsLights=Wh(w),H.lightsStateVersion=Et,H.needsLights&&(Tt.ambientLightColor.value=W.state.ambient,Tt.lightProbe.value=W.state.probe,Tt.sunLights.value=W.state.sun,Tt.sunLightShadows.value=W.state.sunShadow,Tt.directionalLights.value=W.state.directional,Tt.directionalLightShadows.value=W.state.directionalShadow,Tt.spotLights.value=W.state.spot,Tt.spotLightShadows.value=W.state.spotShadow,Tt.rectAreaLights.value=W.state.rectArea,Tt.ltc_1.value=W.state.rectAreaLTC1,Tt.ltc_2.value=W.state.rectAreaLTC2,Tt.pointLights.value=W.state.point,Tt.pointLightShadows.value=W.state.pointShadow,Tt.hemisphereLights.value=W.state.hemi,Tt.sunShadowMatrix.value=W.state.sunShadowMatrix,Tt.sunShadowCascade.value=W.state.sunShadowCascade,Tt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Tt.spotLightMatrix.value=W.state.spotLightMatrix,Tt.spotLightMap.value=W.state.spotLightMap,Tt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Qo(E.state.lightProbeGridArray),H.currentProgram=qt,H.uniformsList=null,qt}function Gh(w,N,Y,H,W){const mt=Dt.get(w),Et=mt.currentProgram.id+","+H+","+W;let ft=mt.programVariants.get(Et);return ft===void 0?(ft=Ji(w,N,Y),mt.programVariants.set(Et,ft)):(mt.currentProgram=ft,mt.uniformsList=null,mt.outputColorSpace=H,mt.toneMapping=W),ft}function jo(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=_r.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function tl(w,N){const Y=Dt.get(w);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function Hh(w,N,Y,H,W){N.isScene!==!0&&(N=tn),Ot.resetTextureUnits();const mt=N.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,ft=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Zt.workingColorSpace,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Rt=R.get(H.envMap||Et,yt),kt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Tt=!!Y.morphAttributes.position,Yt=!!Y.morphAttributes.normal,Me=!!Y.morphAttributes.color;let ce=Un;H.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ce=C.toneMapping);const le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,De=le!==void 0?le.length:0,At=Dt.get(H),ze=E.state.lights;if(ue===!0&&(Ie===!0||w!==O)){const ge=w===O&&H.id===G;Q.setState(H,w,ge)}let ne=!1,ii=!1;H.version===At.__version?At.needsLights&&At.lightsStateVersion!==ze.state.version||W.isBatchedMesh&&At.batching===!1||!W.isBatchedMesh&&At.batching===!0||W.isBatchedMesh&&At.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&At.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&At.instancing===!1||!W.isInstancedMesh&&At.instancing===!0||W.isSkinnedMesh&&At.skinning===!1||!W.isSkinnedMesh&&At.skinning===!0||W.isInstancedMesh&&At.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&At.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&At.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&At.instancingMorph===!1&&W.morphTexture!==null||At.envMap!==Rt||H.fog===!0&&At.fog!==mt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Q.numPlanes||At.numIntersection!==Q.numIntersection)||At.vertexAlphas!==kt||At.vertexTangents!==qt||At.morphTargets!==Tt||At.morphNormals!==Yt||At.morphColors!==Me||At.morphTargetsCount!==De||At.numLightProbeGrids!==Qo(E.state.lightProbeGridArray)?ne=!0:(At.outputColorSpace!==ft||At.toneMapping!==ce)&&(ii=!0):(ne=!0,At.__version=H.version);let Ne=At.currentProgram;(ne===!0||ii===!0)&&(Ne=ii===!0?Gh(H,N,W,ft,ce):Ji(H,N,W),D&&H.isNodeMaterial&&D.onUpdateProgram(H,Ne,At));let Cs=!1,kn=!1,si=!1;const Qt=Ne.getUniforms(),Pe=At.uniforms;if(gt.useProgram(Ne.program)&&(Cs=!0,kn=!0,si=!0),H.id!==G&&(G=H.id,kn=!0),Cs||O!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Qt.setValue(F,"projectionMatrix",w.projectionMatrix),Qt.setValue(F,"viewMatrix",w.matrixWorldInverse);const Ae=Qt.map.cameraPosition;Ae!==void 0&&Ae.setValue(F,gn.setFromMatrixPosition(w.matrixWorld)),pe.logarithmicDepthBuffer&&Qt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Qt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),O!==w&&(O=w,kn=!0,si=!0)}if(At.needsLights&&(ze.state.sunShadowMap.length>0&&Qt.setValue(F,"sunShadowMap",ze.state.sunShadowMap,Ot),ze.state.directionalShadowMap.length>0&&Qt.setValue(F,"directionalShadowMap",ze.state.directionalShadowMap,Ot),ze.state.spotShadowMap.length>0&&Qt.setValue(F,"spotShadowMap",ze.state.spotShadowMap,Ot),ze.state.pointShadowMap.length>0&&Qt.setValue(F,"pointShadowMap",ze.state.pointShadowMap,Ot)),W.isSkinnedMesh){Qt.setOptional(F,W,"bindMatrix"),Qt.setOptional(F,W,"bindMatrixInverse");const ge=W.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),Qt.setValue(F,"boneTexture",ge.boneTexture,Ot))}W.isBatchedMesh&&(Qt.setOptional(F,W,"batchingTexture"),Qt.setValue(F,"batchingTexture",W._matricesTexture,Ot),Qt.setOptional(F,W,"batchingIdTexture"),Qt.setValue(F,"batchingIdTexture",W._indirectTexture,Ot),Qt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Qt.setValue(F,"batchingColorTexture",W._colorsTexture,Ot));const cn=Y.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&j.update(W,Y,Ne),(kn||At.receiveShadow!==W.receiveShadow)&&(At.receiveShadow=W.receiveShadow,Qt.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Pe.envMapIntensity.value=N.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=cg()),kn){if(Qt.setValue(F,"toneMappingExposure",C.toneMappingExposure),At.needsLights&&Vh(Pe,si),mt&&H.fog===!0&&ct.refreshFogUniforms(Pe,mt),ct.refreshMaterialUniforms(Pe,H,nt,Z,E.state.transmissionRenderTarget[w.id]),At.needsLights&&At.numLightProbeGrids>0){const ge=S;let Ae=0;for(const Tn of E.state.lightProbeGridArray)Tn.texture!==null&&(ge.textures[Ae]=Tn.texture,ge.min[Ae]=Tn.boundingBox.min,ge.max[Ae]=Tn.boundingBox.max,ge.resolution[Ae]=Tn.resolution,Ae++);for(const Tn in ge)ge[Tn].length=Ae;Pe.probesSH.value=ge.textures,Pe.probesMin.value=ge.min,Pe.probesMax.value=ge.max,Pe.probesResolution.value=ge.resolution}_r.upload(F,jo(At),Pe,Ot)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(_r.upload(F,jo(At),Pe,Ot),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Qt.setValue(F,"center",W.center),Qt.setValue(F,"modelViewMatrix",W.modelViewMatrix),Qt.setValue(F,"normalMatrix",W.normalMatrix),Qt.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const ge=H.uniformsGroups;for(let Ae=0,Tn=ge.length;Ae<Tn;Ae++){const nl=ge[Ae];Ct.update(nl,Ne),Ct.bind(nl,Ne)}}return Ne}function Vh(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Wh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(w,N,Y){const H=Dt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Dt.get(w.texture).__webglTexture=N,Dt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const Y=Dt.get(w);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,Y=0){it=w,q=N,k=Y;let H=null,W=!1,mt=!1;if(w){const ft=Dt.get(w);if(ft.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),K.copy(w.viewport),st.copy(w.scissor),St=w.scissorTest,gt.viewport(K),gt.scissor(st),gt.setScissorTest(St),G=-1;return}else if(ft.__webglFramebuffer===void 0)Ot.setupRenderTarget(w);else if(ft.__hasExternalTextures)Ot.rebindTextures(w,Dt.get(w.texture).__webglTexture,Dt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const kt=w.depthTexture;if(ft.__boundDepthTexture!==kt){if(kt!==null&&Dt.has(kt)&&(w.width!==kt.image.width||w.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(w)}}const yt=w.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(mt=!0);const Rt=Dt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Rt[N])?H=Rt[N][Y]:H=Rt[N],W=!0):w.samples>0&&Ot.useMultisampledRTT(w)===!1?H=Dt.get(w).__webglMultisampledFramebuffer:Array.isArray(Rt)?H=Rt[Y]:H=Rt,K.copy(w.viewport),st.copy(w.scissor),St=w.scissorTest}else K.copy(wt).multiplyScalar(nt).floor(),st.copy(Ht).multiplyScalar(nt).floor(),St=zt;if(Y!==0&&(H=z),gt.bindFramebuffer(F.FRAMEBUFFER,H)&&gt.drawBuffers(w,H),gt.viewport(K),gt.scissor(st),gt.setScissorTest(St),W){const ft=Dt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,Y)}else if(mt){const ft=N;for(let yt=0;yt<w.textures.length;yt++){const Rt=Dt.get(w.textures[yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+yt,Rt.__webglTexture,Y,ft)}}else if(w!==null&&Y!==0){const ft=Dt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,Y)}G=-1};function el(w){const N=Dt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=pe.textureFormatReadable(w.format),N.__typeReadable=pe.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,Y,H,W,mt,Et,ft=0){if(!(w&&w.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et],Array.isArray(yt)&&(yt=yt[0])),yt){gt.bindFramebuffer(F.FRAMEBUFFER,yt);try{const Rt=w.textures[ft],kt=Rt.format,qt=Rt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);const Tt=el(Rt);if(Tt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-H&&Y>=0&&Y<=w.height-W&&F.readPixels(N,Y,H,W,ot.convert(kt),ot.convert(qt),mt)}finally{const Rt=it!==null?Dt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(F.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(w,N,Y,H,W,mt,Et,ft=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et],Array.isArray(yt)&&(yt=yt[0])),yt)if(N>=0&&N<=w.width-H&&Y>=0&&Y<=w.height-W){gt.bindFramebuffer(F.FRAMEBUFFER,yt);const Rt=w.textures[ft],kt=Rt.format,qt=Rt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);const Tt=el(Rt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Yt),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(N,Y,H,W,ot.convert(kt),ot.convert(qt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Me=it!==null?Dt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(F.FRAMEBUFFER,Me);const ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Eu(F,ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Yt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Yt),F.deleteSync(ce),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,Y=0){const H=Math.pow(2,-Y),W=Math.floor(w.image.width*H),mt=Math.floor(w.image.height*H),Et=N!==null?N.x:0,ft=N!==null?N.y:0;Ot.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Et,ft,W,mt),gt.unbindTexture()},this.copyTextureToTexture=function(w,N,Y=null,H=null,W=0,mt=0){let Et,ft,yt,Rt,kt,qt,Tt,Yt,Me;const ce=w.isCompressedTexture?w.mipmaps[mt]:w.image;if(Y!==null)Et=Y.max.x-Y.min.x,ft=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,Rt=Y.min.x,kt=Y.min.y,qt=Y.isBox3?Y.min.z:0;else{const Qt=Math.pow(2,-W);Et=Math.floor(ce.width*Qt),ft=Math.floor(ce.height*Qt),w.isDataArrayTexture?yt=ce.depth:w.isData3DTexture?yt=Math.floor(ce.depth*Qt):yt=1,Rt=0,kt=0,qt=0}H!==null?(Tt=H.x,Yt=H.y,Me=H.z):(Tt=0,Yt=0,Me=0);const le=ot.convert(N.format),De=ot.convert(N.type);let At;N.isData3DTexture?(Ot.setTexture3D(N,0),At=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ot.setTexture2DArray(N,0),At=F.TEXTURE_2D_ARRAY):(Ot.setTexture2D(N,0),At=F.TEXTURE_2D),gt.activeTexture(F.TEXTURE0),gt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),gt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),gt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);const ze=gt.getParameter(F.UNPACK_ROW_LENGTH),ne=gt.getParameter(F.UNPACK_IMAGE_HEIGHT),ii=gt.getParameter(F.UNPACK_SKIP_PIXELS),Ne=gt.getParameter(F.UNPACK_SKIP_ROWS),Cs=gt.getParameter(F.UNPACK_SKIP_IMAGES);gt.pixelStorei(F.UNPACK_ROW_LENGTH,ce.width),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce.height),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,Rt),gt.pixelStorei(F.UNPACK_SKIP_ROWS,kt),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,qt);const kn=w.isDataArrayTexture||w.isData3DTexture,si=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const Qt=Dt.get(w),Pe=Dt.get(N),cn=Dt.get(Qt.__renderTarget),ge=Dt.get(Pe.__renderTarget);gt.bindFramebuffer(F.READ_FRAMEBUFFER,cn.__webglFramebuffer),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ae=0;Ae<yt;Ae++)kn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(w).__webglTexture,W,qt+Ae),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,mt,Me+Ae)),F.blitFramebuffer(Rt,kt,Rt+Et,kt+ft,Tt,Yt,Tt+Et,Yt+ft,F.DEPTH_BUFFER_BIT,F.NEAREST);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Dt.has(w)){const Qt=Dt.get(w),Pe=Dt.get(N);gt.bindFramebuffer(F.READ_FRAMEBUFFER,L),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let cn=0;cn<yt;cn++)kn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qt.__webglTexture,W,qt+cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qt.__webglTexture,W),si?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.__webglTexture,mt,Me+cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pe.__webglTexture,mt),W!==0?F.blitFramebuffer(Rt,kt,Rt+Et,kt+ft,Tt,Yt,Tt+Et,Yt+ft,F.COLOR_BUFFER_BIT,F.NEAREST):si?F.copyTexSubImage3D(At,mt,Tt,Yt,Me+cn,Rt,kt,Et,ft):F.copyTexSubImage2D(At,mt,Tt,Yt,Rt,kt,Et,ft);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else si?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(At,mt,Tt,Yt,Me,Et,ft,yt,le,De,ce.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(At,mt,Tt,Yt,Me,Et,ft,yt,le,ce.data):F.texSubImage3D(At,mt,Tt,Yt,Me,Et,ft,yt,le,De,ce):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,Tt,Yt,Et,ft,le,De,ce.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,Tt,Yt,ce.width,ce.height,le,ce.data):F.texSubImage2D(F.TEXTURE_2D,mt,Tt,Yt,Et,ft,le,De,ce);gt.pixelStorei(F.UNPACK_ROW_LENGTH,ze),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ne),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,ii),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Ne),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,Cs),mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(At),gt.unbindTexture()},this.initRenderTarget=function(w){Dt.get(w).__webglFramebuffer===void 0&&Ot.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ot.setTextureCube(w,0):w.isData3DTexture?Ot.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ot.setTexture2DArray(w,0):Ot.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){q=0,k=0,it=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}const Ve=[{id:"murmansk",name:"Мурманск",lat:68.9706,lon:33.0746,elev:33,tier:1,dwell:20,platforms:3,region:"Мурманская область",founded:1916,desc:"Крупнейший заполярный вокзал России. Тупиковая станция на берегу Кольского залива, конечный пункт Октябрьской магистрали."},{id:"kola",name:"Кола",lat:68.8783,lon:33.0167,elev:18,tier:3,dwell:3,platforms:1,region:"Мурманская область",founded:1917,desc:"Старейший город Кольского полуострова, узел у слияния рек Кола и Тулома."},{id:"vykhodnoy",name:"Выходной",lat:68.8036,lon:32.9967,elev:55,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1920,desc:"Небольшой разъезд на подъёме от Кольского залива в тундру."},{id:"magnetity",name:"Магнетиты",lat:68.7167,lon:33.1833,elev:92,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1930,desc:"Станция у месторождений железной руды, окружённая сопками."},{id:"loparskaya",name:"Лопарская",lat:68.6333,lon:33.2333,elev:128,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1920,desc:"Остановочный пункт среди лесотундры, название связано с саамским населением края."},{id:"olenegorsk",name:"Оленегорск",lat:68.15,lon:33.2833,elev:160,tier:3,dwell:4,platforms:2,region:"Мурманская область",founded:1949,desc:"Город горняков, центр добычи железной руды. Станция обслуживает Оленегорский ГОК."},{id:"apatity",name:"Апатиты",lat:67.5667,lon:33.4,elev:143,tier:2,dwell:8,platforms:3,region:"Мурманская область",founded:1916,desc:"Научный центр Заполярья, станция у подножия Хибин. Крупный пассажирский узел."},{id:"polyarnye_zori",name:"Полярные Зори",lat:67.3667,lon:32.5,elev:92,tier:3,dwell:3,platforms:2,region:"Мурманская область",founded:1968,desc:"Город энергетиков Кольской АЭС на берегу озера Имандра."},{id:"kandalaksha",name:"Кандалакша",lat:67.15,lon:32.4167,elev:24,tier:2,dwell:10,platforms:3,region:"Мурманская область",founded:1913,desc:"Конечная пригородного маршрута ЭД9М. Станция на берегу Кандалакшского залива Белого моря."},{id:"zelenoborsky",name:"Зеленоборский",lat:66.85,lon:32.6167,elev:60,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1950,desc:"Посёлок лесозаготовителей у озёр Карельского перешейка."},{id:"poyakonda",name:"Поляконда",lat:66.35,lon:32.85,elev:55,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1920,desc:"Станция на берегу Полякондского озера, окружённая скалами."},{id:"chupa",name:"Чупа",lat:66.1667,lon:33.05,elev:40,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1920,desc:"Посёлок у Чупинского залива, бывший центр слюдяных промыслов."},{id:"loukhi",name:"Лоухи",lat:66.0667,lon:33.0333,elev:88,tier:3,dwell:4,platforms:2,region:"Республика Карелия",founded:1913,desc:"Узловая станция на севере Карелии, ворота к Белому морю."},{id:"engozero",name:"Энгозеро",lat:65.7833,lon:33.15,elev:72,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1920,desc:"Станция у системы Энгозер, край лесов и гранитных сельг."},{id:"kem",name:"Кемь",lat:64.95,lon:34.5833,elev:16,tier:2,dwell:6,platforms:2,region:"Республика Карелия",founded:1913,desc:"Исторический город у впадения реки Кемь в Белое море. Крупная узловая станция."},{id:"belomorsk",name:"Беломорск",lat:64.5167,lon:34.7667,elev:12,tier:2,dwell:6,platforms:2,region:"Республика Карелия",founded:1913,desc:"Порт на Белом море, начало Беломорско-Балтийского канала."},{id:"nadvoitsy",name:"Надвоицы",lat:63.8833,lon:34.25,elev:80,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1930,desc:"Посёлок алюминиевого завода у Выгозерского водохранилища."},{id:"segezha",name:"Сегежа",lat:63.7333,lon:34.3167,elev:86,tier:2,dwell:5,platforms:2,region:"Республика Карелия",founded:1914,desc:"Крупный лесопромышленный центр Карелии. Станция с большим грузовым парком."},{id:"medvezhyegorsk",name:"Медвежьегорск",lat:62.9167,lon:34.45,elev:42,tier:3,dwell:4,platforms:2,region:"Республика Карелия",founded:1916,desc:"Город на берегу Онежского озера, узел у Повенецкого залива."},{id:"pindushi",name:"Пиндуши",lat:62.88,lon:34.6,elev:36,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1920,desc:"Пристань на Онежском озере, лесопильный посёлок."},{id:"shala",name:"Шала",lat:61.9167,lon:34.55,elev:42,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1920,desc:"Разъезд среди карельских сосновых боров."},{id:"petrozavodsk",name:"Петрозаводск",lat:61.7833,lon:34.35,elev:34,tier:1,dwell:12,platforms:4,region:"Республика Карелия",founded:1916,desc:"Столица Карелии. Большой вокзал с несколькими платформами и грузовым парком."},{id:"podporozhye",name:"Подпорожье",lat:60.9167,lon:34.1,elev:30,tier:4,dwell:1,platforms:1,region:"Ленинградская область",founded:1930,desc:"Станция у Верхнесвирской ГЭС."},{id:"lodeynoye_pole",name:"Лодейное Поле",lat:60.7333,lon:33.55,elev:18,tier:3,dwell:4,platforms:2,region:"Ленинградская область",founded:1916,desc:"Город на реке Свирь, старинный судостроительный центр."},{id:"volkhov",name:"Волховстрой",lat:59.9167,lon:32.3333,elev:28,tier:2,dwell:6,platforms:3,region:"Ленинградская область",founded:1904,desc:"Крупный железнодорожный узел у Волховской ГЭС, ворота к Ладоге."},{id:"chudovo",name:"Чудово",lat:59.1167,lon:31.6667,elev:32,tier:3,dwell:4,platforms:2,region:"Новгородская область",founded:1851,desc:"Узел на пересечении линии Москва — Санкт-Петербург и ветки на Новгород."},{id:"malaya_vishera",name:"Малая Вишера",lat:58.85,lon:32.2167,elev:48,tier:3,dwell:3,platforms:2,region:"Новгородская область",founded:1851,desc:"Станция на реке Вишера, окружённая болотами и лесами."},{id:"bologoye",name:"Бологое",lat:57.8833,lon:34.05,elev:178,tier:2,dwell:8,platforms:4,region:"Тверская область",founded:1851,desc:"Крупнейший узел на Валдайской возвышенности, знаменитое «Бологое» между двумя столицами."},{id:"vyshny_volochyok",name:"Вышний Волочёк",lat:57.5833,lon:34.5667,elev:160,tier:4,dwell:2,platforms:1,region:"Тверская область",founded:1851,desc:"Город каналов и шлюзов на Вышневолоцкой водной системе."},{id:"tver",name:"Тверь",lat:56.85,lon:35.9,elev:128,tier:2,dwell:6,platforms:3,region:"Тверская область",founded:1851,desc:"Областной центр на Волге. Большая станция с несколькими платформами."},{id:"klin",name:"Клин",lat:56.3333,lon:36.7,elev:158,tier:3,dwell:2,platforms:2,region:"Московская область",founded:1851,desc:"Город на пути к Москве, известный стекольным промыслом."},{id:"solnechnogorsk",name:"Солнечногорск",lat:56.1833,lon:36.9833,elev:186,tier:4,dwell:1,platforms:1,region:"Московская область",founded:1851,desc:"Подмосковная станция у Истринского водохранилища."},{id:"moscow",name:"Москва",lat:55.7761,lon:37.655,elev:152,tier:1,dwell:20,platforms:6,region:"Москва",founded:1851,desc:"Ленинградский вокзал — конечный пункт магистрали. Шесть платформ, крупнейший пассажирский узел."}],ar=Object.fromEntries(Ve.map(r=>[r.id,r])),fn=Object.fromEntries(Ve.map((r,t)=>[r.id,t])),ug=[{id:"kola",name:"Мост через Тулону",lat:68.905,lon:33.03,width:110,height:16,type:"truss"},{id:"niva",name:"Мост через Ниву",lat:67.3412,lon:32.4934,width:90,height:14,type:"beam"},{id:"kem",name:"Мост через Кемь",lat:64.955,lon:34.56,width:130,height:17,type:"truss"},{id:"vyg",name:"Мост через Выг",lat:64.44,lon:34.7,width:120,height:15,type:"truss"},{id:"svir",name:"Мост через Свирь",lat:60.735,lon:33.56,width:160,height:20,type:"truss"},{id:"volkhov_r",name:"Мост через Волхов",lat:59.901,lon:32.3222,width:150,height:18,type:"arch"},{id:"msta",name:"Мост через Мсту",lat:58.3323,lon:33.195,width:100,height:12,type:"beam"},{id:"tvertsa",name:"Мост через Тверцу",lat:56.87,lon:35.88,width:95,height:12,type:"beam"}],dg=[{name:"Мурманск",lat:68.955,lon:33.1,radius:1500,density:1,type:"city"},{name:"Кола",lat:68.88,lon:33.02,radius:900,density:.7,type:"town"},{name:"Оленегорск",lat:68.145,lon:33.29,radius:1e3,density:.8,type:"city"},{name:"Апатиты",lat:67.57,lon:33.4,radius:1100,density:.9,type:"city"},{name:"Кировск",lat:67.61,lon:33.67,radius:700,density:.6,type:"town"},{name:"Полярные Зори",lat:67.37,lon:32.5,radius:700,density:.6,type:"town"},{name:"Кандалакша",lat:67.15,lon:32.42,radius:1e3,density:.8,type:"city"},{name:"Лоухи",lat:66.07,lon:33.04,radius:600,density:.5,type:"town"},{name:"Кемь",lat:64.95,lon:34.58,radius:800,density:.6,type:"town"},{name:"Беломорск",lat:64.52,lon:34.77,radius:700,density:.6,type:"town"},{name:"Сегежа",lat:63.74,lon:34.32,radius:800,density:.6,type:"town"},{name:"Медвежьегорск",lat:62.92,lon:34.45,radius:600,density:.5,type:"town"},{name:"Петрозаводск",lat:61.78,lon:34.35,radius:1600,density:1,type:"city"},{name:"Лодейное Поле",lat:60.73,lon:33.55,radius:700,density:.5,type:"town"},{name:"Волхов",lat:59.92,lon:32.34,radius:800,density:.6,type:"town"},{name:"Чудово",lat:59.12,lon:31.67,radius:500,density:.4,type:"town"},{name:"Малая Вишера",lat:58.85,lon:32.22,radius:450,density:.4,type:"town"},{name:"Бологое",lat:57.88,lon:34.05,radius:700,density:.5,type:"town"},{name:"Тверь",lat:56.86,lon:35.9,radius:1300,density:.9,type:"city"},{name:"Клин",lat:56.33,lon:36.7,radius:600,density:.5,type:"town"},{name:"Москва",lat:55.79,lon:37.62,radius:2200,density:1,type:"city"}],fg=["murmansk","kandalaksha","petrozavodsk","volkhov","moscow"],vr={free:{name:"СВОБОДНАЯ ПОЕЗДКА",hint:"Свободное путешествие по всей магистрали без обязательств."},passenger:{name:"ПАССАЖИРСКИЕ ПЕРЕВОЗКИ",hint:"Ведите пассажирский поезд по расписанию, останавливайтесь у платформ."},freight:{name:"ГРУЗОВЫЕ ПЕРЕВОЗКИ",hint:"Доставьте грузовой состав на станцию назначения в срок."},suburban:{name:"ПРИГОРОДНОЕ ДВИЖЕНИЕ",hint:"ЭД9М: все остановки Мурманск — Кандалакша, короткие стоянки."},realistic:{name:"РЕАЛИСТИЧНЫЙ РЕЖИМ",hint:"Расписание, ограничения скорости, сигналы и строгая проверка."}},In={ep1m:{name:"ЭП20",full:"ЭП20-002",type:"passenger",power:7200,mass:129e3,length:20,maxSpeed:160,axles:6,desc:"Пассажирский электровоз двойного питания",livery:"rzd"},vl80:{name:"ВЛ80",full:"ВЛ80С-2214",type:"freight",power:6520,mass:184e3,length:33,maxSpeed:110,axles:12,desc:"Двухсекционный грузовой электровоз",livery:"green"},es5k:{name:"2ЭС5К",full:"2ЭС5К-018",type:"freight",power:6560,mass:192e3,length:34,maxSpeed:120,axles:12,desc:"Современный грузовой электровоз «Ермак»",livery:"grey"},ed9m:{name:"ЭД9М",full:"ЭД9М-0031",type:"emu",power:4e3,mass:26e4,length:24.5,maxSpeed:120,axles:4,desc:"Пригородный электропоезд",livery:"emu"}},fi={rzd:{name:"РЖД",body:10134187,accent:14164783,stripe:14164783},red:{name:"Красная",body:11541026,accent:16777215,stripe:16777215},green:{name:"Зелёная",body:3107654,accent:14275256,stripe:14275256},grey:{name:"Серо-красная",body:7305088,accent:13116203,stripe:13116203},blue:{name:"Синяя",body:3100024,accent:14212579,stripe:14212579},emu:{name:"ЭД9М",body:9278620,accent:13116203,stripe:13116203}},pg={plackart:{name:"Плацкарт",mass:58e3,length:24.5,windows:9},coupe:{name:"Купе",mass:56e3,length:24.5,windows:9},sv:{name:"СВ",mass:6e4,length:24.5,windows:8},double:{name:"Двухэтажный",mass:64e3,length:26,windows:10},restaurant:{name:"Вагон-ресторан",mass:6e4,length:24.5,windows:7},baggage:{name:"Багажный",mass:54e3,length:24.5,windows:3},gondola:{name:"Полувагон",mass:44e3,length:13.9},tank:{name:"Цистерна",mass:4e4,length:12},platform:{name:"Платформа",mass:42e3,length:13.9},container:{name:"Контейнерный",mass:46e3,length:13.9},boxcar:{name:"Крытый вагон",mass:45e3,length:14.2},timber:{name:"Лес",mass:43e3,length:13.9}},It=(r,t,e)=>r<t?t:r>e?e:r,ee=(r,t,e)=>r+(t-r)*e,Dn=(r,t,e)=>{const n=It((e-r)/(t-r),0,1);return n*n*(3-2*n)},dc=(r,t)=>(r%t+t)%t;function Vr(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function pi(r,t,e=0){let n=Math.imul(r|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1442695041);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function So(r,t,e=0){const n=Math.floor(r),i=Math.floor(t),s=r-n,a=t-i,o=s*s*(3-2*s),c=a*a*(3-2*a),l=pi(n,i,e),h=pi(n+1,i,e),u=pi(n,i+1,e),d=pi(n+1,i+1,e);return ee(ee(l,h,o),ee(u,d,o),c)}function ci(r,t,e=4,n=0,i=2.03,s=.5){let a=.5,o=1,c=0,l=0;for(let h=0;h<e;h++)c+=a*So(r*o,t*o,n+h*31),l+=a,a*=s,o*=i;return c/l}function mg(r,t=0){const e=Math.floor(r),n=r-e,i=n*n*(3-2*n);return ee(pi(e,0,t),pi(e+1,0,t),i)}function gg(r,t=4,e=0){let n=.5,i=1,s=0,a=0;for(let o=0;o<t;o++)s+=n*mg(r*i,e+o*17),a+=n,n*=.5,i*=2.1;return s/a}function xg(r,t,e,n,i,s){const a=i*i,o=a*i,c=(l,h,u,d)=>.5*(2*h+(-l+u)*i+(2*l-5*h+4*u-d)*a+(-l+3*h-3*u+d)*o);return s.x=c(r.x,t.x,e.x,n.x),s.y=c(r.y,t.y,e.y,n.y),s.z=c(r.z,t.z,e.z,n.z),s}const _g=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"];function cs(r){const t=Math.floor(dc(r,24)),e=Math.floor((dc(r,24)-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function hi(r){const t=r/1e3;return t<10?t.toFixed(1):Math.round(t).toLocaleString("ru-RU").replace(/,/g," ")}function hs(r){const t=Math.abs(r)/1e3;return t<1?`${Math.round(Math.abs(r))} м`:`${t.toFixed(t<10?1:0)} км`}const Ph=62.6,vg=34.4,Mg=110574,Sg=111320*Math.cos(Ph*Math.PI/180);function us(r,t){return{x:(t-vg)*Sg,z:-(r-Ph)*Mg}}class yg{constructor(t=20240607){this.seed=t,this.rnd=Vr(t),this._buildControlPoints(),this._sample(),this._buildSpatialIndex(),this._placeObjects(),this._tmp={x:0,y:0,z:0,tx:0,ty:0,tz:0,s:0}}_buildControlPoints(){const t=[],e=[],n=this.rnd,i=(s,a,o,c=-1)=>{const l=us(s,a),h={x:l.x,y:o,z:l.z,station:c};return t.push(h),c>=0&&(e[c]=t.length-1),h};for(let s=0;s<Ve.length;s++){const a=Ve[s];s===0&&i(a.lat,a.lon,a.elev,s);const o=Ve[s+1];if(!o)continue;const c=us(a.lat,a.lon),l=us(o.lat,o.lon),h=l.x-c.x,u=l.z-c.z,d=Math.hypot(h,u),f=-u/d,m=h/d,_=Math.max(1,Math.round(d/1100)),g=Math.min(1,d/15e3),p=(220+n()*420)*g,v=(70+n()*170)*g,T=1+Math.floor(n()*2),S=2+Math.floor(n()*3),y=n()*Math.PI*2,E=n()*Math.PI*2,x=Math.floor(n()*9999);for(let M=1;M<_;M++){const A=M/_,C=Math.pow(Math.sin(Math.PI*A),2),P=C*(p*Math.sin(A*Math.PI*T+y)+v*Math.sin(A*Math.PI*S+E)),D=ee(c.x,l.x,A)+f*P,z=ee(c.z,l.z,A)+m*P,L=ee(a.elev,o.elev,A)+(gg(A*6+x*.01,3,x)-.5)*34*C;t.push({x:D,y:L,z,station:-1})}i(o.lat,o.lon,o.elev,s+1)}for(let s=0;s<2;s++)for(let a=1;a<t.length-1;a++)t[a].station>=0||(t[a].y=(t[a-1].y+t[a].y*2+t[a+1].y)/4);for(let s=1;s<t.length;s++){const o=(Math.hypot(t[s].x-t[s-1].x,t[s].z-t[s-1].z)||1)*.014,c=t[s].y-t[s-1].y;Math.abs(c)>o&&(t[s].station<0?t[s].y=t[s-1].y+Math.sign(c)*o:t[s-1].y=t[s].y-Math.sign(c)*o)}for(const s of t)s.y=Math.max(s.y,12);this.controlPoints=t,this.stationControl=e}_sample(){const t=this.controlPoints,e=10,n=[],i=[],s=[],a=[],o=[],c=new U;let l=0,h=0,u=0,d=0;for(let m=0;m<t.length-1;m++){const _=t[m-1]||t[m],g=t[m],p=t[m+1],v=t[m+2]||t[m+1],T=Math.hypot(p.x-g.x,p.z-g.z),S=Math.max(2,Math.ceil(T/e));for(let y=0;y<S;y++){const E=y/S;xg(_,g,p,v,E,c),n.length>0&&(l+=Math.hypot(c.x-h,c.y-u,c.z-d)),y===0&&g.station>=0&&(o[g.station]=n.length),n.push(c.x),i.push(c.y),s.push(c.z),a.push(l),h=c.x,u=c.y,d=c.z}}const f=t[t.length-1];l+=Math.hypot(f.x-h,f.y-u,f.z-d),n.push(f.x),i.push(f.y),s.push(f.z),a.push(l),f.station>=0&&(o[f.station]=n.length-1),this.n=n.length,this.px=new Float32Array(n),this.py=new Float32Array(i),this.pz=new Float32Array(s),this.ps=new Float32Array(a),this.stationSample=o,this.totalLength=l,this.tx=new Float32Array(this.n),this.ty=new Float32Array(this.n),this.tz=new Float32Array(this.n),this.curv=new Float32Array(this.n);for(let m=0;m<this.n;m++){const _=Math.max(0,m-2),g=Math.min(this.n-1,m+2);let p=this.px[g]-this.px[_],v=this.py[g]-this.py[_],T=this.pz[g]-this.pz[_];const S=Math.hypot(p,v,T)||1;this.tx[m]=p/S,this.ty[m]=v/S,this.tz[m]=T/S}for(let m=1;m<this.n-1;m++){const _=this.tx[m-1]*this.tx[m+1]+this.tz[m-1]*this.tz[m+1],g=Math.acos(It(_,-1,1)),p=this.ps[m+1]-this.ps[m-1]||1;this.curv[m]=g/p}this.curv[0]=this.curv[1]||0,this.curv[this.n-1]=this.curv[this.n-2]||0}_buildSpatialIndex(){this.cellSize=500,this.hash=new Map;const t=5;for(let e=0;e<this.n;e+=t){const n=Math.floor(this.px[e]/this.cellSize),i=Math.floor(this.pz[e]/this.cellSize),s=n+","+i;let a=this.hash.get(s);a||this.hash.set(s,a=[]),a.push(e)}}_placeObjects(){this.stations=Ve.map((t,e)=>{const n=this.stationSample[e],i=this.ps[n];return{def:t,index:e,s:i,sampleIndex:n,km:i/1e3,x:this.px[n],z:this.pz[n],y:this.py[n]}}),this.bridges=ug.map(t=>{const e=us(t.lat,t.lon),n=this.nearest(e.x,e.z,10);return{...t,s:n.s,x:this.px[n.index],z:this.pz[n.index],y:this.py[n.index],tx:this.tx[n.index],tz:this.tz[n.index]}}).sort((t,e)=>t.s-e.s),this.settlements=dg.map(t=>{const e=us(t.lat,t.lon),n=this.nearest(e.x,e.z,10);return{...t,s:n.s,wx:e.x,wz:e.z}}),this.depots=fg.map(t=>this.stations.find(e=>e.def.id===t)).filter(Boolean)}nearest(t,e,n=3){const i=this.cellSize,s=Math.floor(t/i),a=Math.floor(e/i);let o=1/0,c=0;for(let u=0;u<=n;u++){for(let d=-u;d<=u;d++)for(let f=-u;f<=u;f++){if(u>0&&Math.abs(d)!==u&&Math.abs(f)!==u)continue;const m=this.hash.get(s+d+","+(a+f));if(m)for(const _ of m){const g=(this.px[_]-t)**2+(this.pz[_]-e)**2;g<o&&(o=g,c=_)}}if(o<(u*i)**2)break}const l=Math.max(0,c-8),h=Math.min(this.n-1,c+8);for(let u=l;u<=h;u++){const d=(this.px[u]-t)**2+(this.pz[u]-e)**2;d<o&&(o=d,c=u)}return{s:this.ps[c],index:c,dist:Math.sqrt(o)}}indexAtS(t){t=It(t,0,this.totalLength);let e=0,n=this.n-1;for(;e<n-1;){const i=e+n>>1;this.ps[i]<=t?e=i:n=i}return e}sample(t,e={}){t=It(t,0,this.totalLength);const n=this.indexAtS(t),i=Math.min(this.n-1,n+1),s=this.ps[n],a=this.ps[i],o=a>s?(t-s)/(a-s):0;e.x=ee(this.px[n],this.px[i],o),e.y=ee(this.py[n],this.py[i],o),e.z=ee(this.pz[n],this.pz[i],o);let c=ee(this.tx[n],this.tx[i],o),l=ee(this.ty[n],this.ty[i],o),h=ee(this.tz[n],this.tz[i],o);const u=Math.hypot(c,l,h)||1;return e.tx=c/u,e.ty=l/u,e.tz=h/u,e.s=t,e.curv=ee(this.curv[n],this.curv[i],o),e.index=n,e}heightAt(t){return this.sample(t,this._tmp).y}gradeAt(t){const e=this.sample(t-15,{});return(this.sample(t+15,{}).y-e.y)/30}stationAtS(t,e=500){let n=null,i=e;for(const s of this.stations){const a=Math.abs(s.s-t);a<i&&(i=a,n=s)}return n}stationIndexAhead(t,e=1){let n=null;for(const i of this.stations)e>0&&i.s>t+1&&(!n||i.s<n.s)&&(n=i),e<0&&i.s<t-1&&(!n||i.s>n.s)&&(n=i);return n}stationIndexBehind(t,e=1){let n=null;for(const i of this.stations)e>0&&i.s<t-1&&(!n||i.s>n.s)&&(n=i),e<0&&i.s>t+1&&(!n||i.s<n.s)&&(n=i);return n}getPosition(t,e=0,n=new U){const i=this.sample(t,this._tmp),s=-i.tz,a=i.tx;return n.set(i.x+s*e,i.y,i.z+a*e),n}getHeading(t){const e=this.sample(t,this._tmp);return Math.atan2(e.tx,e.tz)}speedLimitAt(t){const e=this.sample(t,this._tmp);let n=120;const i=e.curv>1e-6?1/e.curv:1e6;i<2e3&&(n=Math.min(n,Math.max(45,Math.sqrt(i*.55)*3.6*.55)));for(const s of this.stations){const a=Math.abs(s.s-t);a<900?n=Math.min(n,40+a/900*60):a<2e3&&(n=Math.min(n,100))}for(const s of this.bridges){const a=Math.abs(s.s-t);a<400&&(n=Math.min(n,60+a/400*40))}return Math.round(n/5)*5}regionAt(t){const e=this.stationAtS(t,1e9);return e?e.def.region:"Республика Карелия"}}function ko(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,c=new _e;c.morphTargetsRelative=o;let l=0;for(let h=0;h<r.length;++h){const u=r[h];let d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==r[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0;const u=[];for(let d=0;d<r.length;++d){const f=r[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=r[d].attributes.position.count}c.setIndex(u)}for(const h in s){const u=fc(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const m=fc(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function fc(r){let t,e,n,i=-1,s=0;for(let l=0;l<r.length;++l){const h=r[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new je(a,e,n);let c=0;for(let l=0;l<r.length;++l){const h=r[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){const _=h.getComponent(d,m);o.setComponent(d+u,m,_)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const qe=1e3,wa=r=>r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4),pc=24;function bg(){const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d"),e=t.createImageData(128,128);for(let i=0;i<16384;i++){const s=200+Math.random()*55;e.data[i*4]=s,e.data[i*4+1]=s,e.data[i*4+2]=s,e.data[i*4+3]=255}t.putImageData(e,0,0);const n=new yi(r);return n.wrapS=n.wrapT=vs,n.repeat.set(90,90),n}function wg(){const r=document.createElement("canvas");r.width=r.height=256;const t=r.getContext("2d");t.fillStyle="#16323f",t.fillRect(0,0,256,256);for(let n=0;n<900;n++){const i=Math.random()*256,s=Math.random()*256,a=.02+Math.random()*.08;t.strokeStyle=`rgba(150,200,220,${a})`,t.lineWidth=1,t.beginPath(),t.arc(i,s,4+Math.random()*22,.2,1.4),t.stroke()}const e=new yi(r);return e.wrapS=e.wrapT=vs,e.repeat.set(30,30),e}function Ea(r){const t=[];if(r==="spruce"){const n=new Xe(.22,.34,4,6);n.translate(0,2,0),t.push(n);for(let i=0;i<3;i++){const s=2.6-i*.6,a=new Lr(s,5.2-i*.7,7);a.translate(0,4.2+i*2.6,0),t.push(a)}}else if(r==="pine"){const n=new Xe(.18,.3,6,5);n.translate(0,3,0),t.push(n);for(let i=0;i<2;i++){const s=new Lr(2.2-i*.5,3.2,6);s.translate(0,7+i*2.2,0),t.push(s)}}else{const n=new Xe(.16,.28,5,5);n.translate(0,2.5,0),t.push(n);for(let i=0;i<3;i++){const s=new Oo(2.1-i*.25,0);s.scale(1,.8,1),s.translate((i-1)*.9,5.4+i*.8,i%2*.7),t.push(s)}}const e=ko(t.map(n=>n.toNonIndexed()),!1);for(const n of t)n.dispose();return e}class Eg{constructor(t,e,n="medium",i="summer"){this.scene=t,this.line=e,this.season=i,this.tiles=new Map,this.quality=n,this.viewDist={low:1900,medium:2700,high:3400,ultra:4200}[n]||2700,this.maxBuilds={low:1,medium:2,high:2,ultra:3}[n]||2,this.noiseTex=bg(),this.waterTex=wg(),this.tileGroup=new Jt,this.scene.add(this.tileGroup);const s=4;this.routeSamples=[];for(let l=0;l<e.n;l+=s)this.routeSamples.push({x:e.px[l],z:e.pz[l],y:e.py[l],tx:e.tx[l],tz:e.tz[l],s:e.ps[l]});this.sampleGrid=new Map,this.gridCell=250,this.routeSamples.forEach((l,h)=>{const u=Math.floor(l.x/this.gridCell)+","+Math.floor(l.z/this.gridCell);let d=this.sampleGrid.get(u);d||this.sampleGrid.set(u,d=[]),d.push(h)}),this.water=new Pt(new Oe(16e3,16e3,1,1),new Ft({color:1519933,roughness:.08,metalness:.55,transparent:!0,opacity:.94,map:this.waterTex})),this.water.rotation.x=-Math.PI/2,this.water.position.y=0,this.water.receiveShadow=!1,this.scene.add(this.water),this.riverGroup=new Jt,this.scene.add(this.riverGroup);for(const l of e.bridges){const h=l.y-11.5,u=new Oe(l.width+140,1100),d=new Pt(u,new Ft({color:1784647,roughness:.1,metalness:.5,transparent:!0,opacity:.95,map:this.waterTex}));d.rotation.x=-Math.PI/2,d.rotation.z=Math.atan2(-e.sample(l.s,{}).tx,e.sample(l.s,{}).tz)+Math.PI/2,d.position.set(l.x,h,l.z),this.riverGroup.add(d)}this.forestGroup=new Jt,this.scene.add(this.forestGroup);const a=new Ft({color:3099187,roughness:.92,metalness:0}),o=new Ft({color:5073726,roughness:.9,metalness:0}),c=new Ft({color:3626042,roughness:.92});this.spruceGeo=Ea("spruce"),this.birchGeo=Ea("birch"),this.pineGeo=Ea("pine"),this.treeMeshes={spruce:new On(this.spruceGeo,a,3400),birch:new On(this.birchGeo,o,2200),pine:new On(this.pineGeo,c,2200)};for(const l of Object.values(this.treeMeshes))l.instanceMatrix.setUsage(qi),l.count=0,l.frustumCulled=!1,l.castShadow=!1,this.forestGroup.add(l);this.lastForestX=1e9,this.lastForestZ=1e9,i==="winter"&&(a.color.setHex(14674152),o.color.setHex(14279394),c.color.setHex(14082788))}regionAt(t,e){const i=this.line.nearest(t,e,14).s;return i<25e4?"kola":i<9e5?"karelia":i<14e5?"northwest":"central"}baseHeight(t,e,n="karelia"){const i=n==="kola"?1.3:n==="karelia"?.9:n==="northwest"?.5:.72,s=ci(t*33e-5,e*33e-5,4,11),a=ci(t*.0013,e*.0013,3,23),o=ci(t*7e-4+40,e*7e-4,3,37),c=1-Math.abs(o*2-1);let l=10+s*78*i+a*15*i+c*26*i;n==="kola"&&(l+=Math.max(0,ci(t*5e-4,e*5e-4,3,91)-.52)*210);const h=ci(t*75e-5+120,e*75e-5-60,4,51),u=Dn(.58,.7,h);l=ee(l,-4.5,u*.98);const d=Math.abs(ci(t*.0011+50,e*.0011,3,71)-.5),f=1-Dn(.004,.02,d);return l=ee(l,-3,f*.85),n==="central"&&(l=ee(l,120+s*40,.18)),l}samplesNear(t,e,n){const i=this.gridCell,s=Math.ceil(n/i),a=Math.floor(t/i),o=Math.floor(e/i),c=[];for(let l=-s;l<=s;l++)for(let h=-s;h<=s;h++){const u=this.sampleGrid.get(a+l+","+(o+h));if(u)for(const d of u)c.push(this.routeSamples[d])}return c}heightAt(t,e,n=null){const i=this.regionAt(t,e);let s=this.baseHeight(t,e,i);const a=n||this.samplesNear(t,e,420);let o=1/0,c=0,l=0;for(const d of a){const f=(d.x-t)**2+(d.z-e)**2;f<o&&(o=f,c=d.y,l=d.s)}let h=30,u=330;if(l&&this.line.stationAtS(l,900)&&(h=95,u=420),o<u*u){const d=Math.sqrt(o),f=1-Dn(h,u,d);s=ee(s,c-.95,f*.99)}for(const d of this.line.bridges){const f=t-d.x,m=e-d.z,_=f*(d.tx||0)+m*(d.tz||1),g=f*-(d.tz||1)+m*(d.tx||0),p=(1-Dn(d.width*.42,d.width*.72,Math.abs(_)))*(1-Dn(160,520,Math.abs(g)));p>.001&&(s=ee(s,Math.min(s,d.y-16),p))}return s}isWater(t,e){return this.heightAt(t,e)<1.2}colorAt(t,e,n,i){const s=So(t*.004,e*.004,3),a=So(t*.02,e*.02,5);let o,c,l;if(this.season==="winter"){const h=Dn(.35,.7,s)*.85+.15;o=ee(.32,.92,h),c=ee(.34,.95,h),l=ee(.34,.98,h),a>.72&&(o*=.78,c*=.8,l*=.82)}else if(this.season==="autumn"){const h=[[.33,.34,.19],[.42,.32,.16],[.38,.36,.2],[.3,.3,.18]][Math.floor(s*4)%4];o=h[0],c=h[1],l=h[2],a>.7&&(o*=.82,c*=.85,l*=.9)}else{const h=i==="kola"?.32:.29;o=.17+s*.1,c=h+s*.11,l=.13+s*.07,a>.68&&(o*=.72,c*=.78,l*=.72),i==="kola"&&a<.28&&(o=.38,c=.37,l=.34),n<2.2&&(o=.24,c=.26,l=.18)}return n<1&&(o=.15,c=.2,l=.17),[o,c,l]}buildTile(t,e){const n=t*qe+qe/2,i=e*qe+qe/2,s=this.regionAt(n,i),a=this.samplesNear(n,i,1e3),o=new Oe(qe,qe,pc,pc);o.rotateX(-Math.PI/2);const c=o.attributes.position,l=new Float32Array(c.count*3);for(let d=0;d<c.count;d++){const f=c.getX(d)+n,m=c.getZ(d)+i,_=this.heightAt(f,m,a);c.setY(d,_);const g=this.colorAt(f,m,_,s);l[d*3]=wa(g[0]),l[d*3+1]=wa(g[1]),l[d*3+2]=wa(g[2])}o.setAttribute("color",new je(l,3)),o.computeVertexNormals();const h=new Ft({vertexColors:!0,roughness:.97,metalness:0,map:this.noiseTex}),u=new Pt(o,h);return u.position.set(n,0,i),u.receiveShadow=!0,u.matrixAutoUpdate=!1,u.updateMatrix(),this.tileGroup.add(u),u}update(t,e,n=!1){const i=this.viewDist,s=Math.ceil(i/qe)+1,a=Math.floor(t/qe),o=Math.floor(e/qe);let c=0;for(const[h,u]of this.tiles){const[d,f]=h.split(",").map(Number);Math.hypot((d-a)*qe,(f-o)*qe)>i+qe*2.2&&(this.tileGroup.remove(u),u.geometry.dispose(),u.material.dispose(),this.tiles.delete(h))}const l=[];for(let h=-s;h<=s;h++)for(let u=-s;u<=s;u++){const d=a+h,f=o+u,m=Math.hypot(h*qe,u*qe);if(m>i)continue;const _=d+","+f;this.tiles.has(_)||l.push({tx:d,tz:f,d:m})}l.sort((h,u)=>h.d-u.d);for(const h of l){if(c>=(n?6:this.maxBuilds))break;const u=h.tx+","+h.tz;this.tiles.set(u,this.buildTile(h.tx,h.tz)),c++}return this.water.position.x=Math.round(t/500)*500,this.water.position.z=Math.round(e/500)*500,this.waterTex.offset.x+=12e-5,this.waterTex.offset.y+=7e-5,(n||Math.hypot(t-this.lastForestX,e-this.lastForestZ)>170)&&(this.rebuildForest(t,e),this.lastForestX=t,this.lastForestZ=e),c}rebuildForest(t,e){const n={spruce:0,birch:0,pine:0},i={spruce:3400,birch:2200,pine:2200},s=1450,a=26,o=this.regionAt(t,e),c=this.season==="winter",l=new de,h=(_,g,p)=>pi(_,g,p),u=Math.floor((t-s)/a),d=Math.ceil((t+s)/a),f=Math.floor((e-s)/a),m=Math.ceil((e+s)/a);for(let _=u;_<=d;_++)for(let g=f;g<=m;g++){const p=_*a+h(_,g,1)*a,v=g*a+h(_,g,2)*a,T=p-t,S=v-e;if(T*T+S*S>s*s)continue;const E=ci(p*.0016,v*.0016,3,401)*(o==="kola"?.7:.95);if(h(_,g,3)>E*.85)continue;const x=this.line.nearest(p,v,2);if(x.dist<24)continue;const M=this.heightAt(p,v);if(M<1.6||this.line.stationAtS(x.s,300)&&x.dist<120)continue;const C=h(_,g,4),P=C<.5?"spruce":C<.78?"pine":"birch";if(n[P]>=i[P])continue;const D=.65+h(_,g,5)*.9;l.position.set(p,M-.15,v),l.rotation.set(0,h(_,g,6)*Math.PI*2,0),l.scale.set(D*(c?.9:1),D,D*(c?.9:1)),l.updateMatrix(),this.treeMeshes[P].setMatrixAt(n[P]++,l.matrix)}for(const[_,g]of Object.entries(this.treeMeshes))g.count=n[_],g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere()}setSeason(t){this.season=t;for(const[n,i]of this.tiles)this.tileGroup.remove(i),i.geometry.dispose(),i.material.dispose(),this.tiles.delete(n);const e=t==="winter";this.treeMeshes.spruce.material.color.setHex(e?14674152:3099187),this.treeMeshes.pine.material.color.setHex(e?14082788:3626042),this.treeMeshes.birch.material.color.setHex(e?14279394:5073726),this.lastForestX=1e9}}const Tg=new te,mc=new ti,gc=new En,xc=new U,Ag=new U(1,1,1),qn=new bt,di={uSunDir:{value:new U(.3,.7,.2)},uSunColor:{value:new bt(16773588)},uSkyTop:{value:new bt(3108792)},uSkyHor:{value:new bt(12178150)},uNight:{value:0},uWet:{value:0}};function Rg(){const r=new od({vertexColors:!0,roughness:.36,metalness:.42,clearcoat:.65,clearcoatRoughness:.2});return r.onBeforeCompile=t=>{t.uniforms.uWet=di.uWet,t.uniforms.uSkyTop=di.uSkyTop,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vObjPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObjPos = position;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vObjPos;
        uniform float uWet;
        uniform vec3 uSkyTop;`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          // dark grime creeping up from the underframe + vertical rain streaks
          float low = smoothstep(2.05, 0.85, vObjPos.y);
          float streak = 0.5 + 0.5 * sin(vObjPos.z * 2.9 + sin(vObjPos.x * 9.0) * 1.7);
          float grime = low * 0.2 + smoothstep(2.9, 1.2, vObjPos.y) * streak * (0.05 + uWet * 0.1);
          diffuseColor.rgb *= 1.0 - grime;
        }`).replace("#include <opaque_fragment>",`{
          // cool sky-coloured fresnel rim, stronger when the body is wet
          vec3 vn = normalize(vNormal);
          vec3 vv = normalize(vViewPosition);
          float fres = pow(1.0 - clamp(dot(vn, vv), 0.0, 1.0), 3.0);
          outgoingLight += mix(vec3(0.55, 0.68, 0.88), uSkyTop, 0.5) * fres * (0.32 + uWet * 0.45);
        }
        #include <opaque_fragment>`)},r.customProgramCacheKey=()=>"rzd-train-paint-v1",r}function Cg(){return new Bn({uniforms:{uSunDir:di.uSunDir,uSunColor:di.uSunColor,uSkyTop:di.uSkyTop,uSkyHor:di.uSkyHor,uNight:di.uNight},transparent:!0,depthWrite:!1,side:He,vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = mat3(modelMatrix) * normal;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      uniform vec3 uSunDir, uSunColor, uSkyTop, uSkyHor;
      uniform float uNight;
      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        if (dot(N, V) < 0.0) N = -N;
        vec3 R = reflect(-V, N);
        float up = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 sky = mix(uSkyHor, uSkyTop, pow(up, 0.65));
        float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);
        float spec = pow(max(dot(R, normalize(uSunDir)), 0.0), 180.0) * 3.0;
        vec3 col = mix(vec3(0.016, 0.03, 0.045), sky, 0.32 + fres * 0.68);
        col += uSunColor * spec;
        col += vec3(1.0, 0.72, 0.4) * uNight * (0.1 + fres * 0.35);
        gl_FragColor = vec4(col, 0.74 + fres * 0.24);
      }`})}const oe={body:Rg(),matte:new Ft({vertexColors:!0,roughness:.86,metalness:.06}),glass:Cg(),darkGlass:new Ft({color:396564,roughness:.12,metalness:.7}),steel:new Ft({color:3817285,roughness:.5,metalness:.8}),wheel:new Ft({color:2369580,roughness:.62,metalness:.55}),rail:new Ft({color:10134445,roughness:.28,metalness:.92}),lamp:new Ft({color:16774872,emissive:16773824,emissiveIntensity:3}),redLamp:new Ft({color:3802887,emissive:16718362,emissiveIntensity:.4}),concrete:new Ft({color:10197910,roughness:.95,metalness:0}),wood:new Ft({color:5916210,roughness:.9})};class he{constructor(){this.geos=[]}add(t,e,n){let i=t.index?t.toNonIndexed():t;n&&i.applyMatrix4(n);const s=i.attributes.position.count,a=new Float32Array(s*3);if(typeof e=="function"){const o=i.attributes.position;for(let c=0;c<s;c++){const l=e(o.getX(c),o.getY(c),o.getZ(c));qn.set(l),a[c*3]=qn.r,a[c*3+1]=qn.g,a[c*3+2]=qn.b}}else{qn.set(e);for(let o=0;o<s;o++)a[o*3]=qn.r,a[o*3+1]=qn.g,a[o*3+2]=qn.b}return i.setAttribute("color",new je(a,3)),i.deleteAttribute("uv"),i.deleteAttribute("uv1"),i.deleteAttribute("tangent"),this.geos.push(i),this}loft(t,e,n,i=1.1){const s=t.length,a=e.length,o=[],c=[];for(let h=0;h<a;h++){const u=e[h],d=u.sx??1,f=u.sy??1,m=u.dy??0;for(let _=0;_<s;_++){const[g,p]=t[_];o.push(g*d,i+(p-i)*f+m,u.z)}}for(let h=0;h<a-1;h++)for(let u=0;u<s;u++){const d=h*s+u,f=h*s+(u+1)%s,m=(h+1)*s+u,_=(h+1)*s+(u+1)%s;c.push(d,f,m,f,_,m)}for(const h of[0,a-1]){let u=0,d=0;for(let m=0;m<s;m++)u+=o[(h*s+m)*3],d+=o[(h*s+m)*3+1];u/=s,d/=s;const f=o.length/3;o.push(u,d,e[h].z);for(let m=0;m<s;m++){const _=h*s+m,g=h*s+(m+1)%s;h===0?c.push(f,g,_):c.push(f,_,g)}}const l=new _e;return l.setAttribute("position",new ie(o,3)),l.setIndex(c),l.computeVertexNormals(),l.index&&l.attributes.normal,this.add(l,n)}static bodySection(t,e=1.08,n=3.45,i=4.26,s=.55){const a=t/2,o=[];o.push([a*.94,e]),o.push([a,e+.25]),o.push([a,n]);const c=6;for(let l=1;l<=c;l++){const h=l/c*Math.PI*.5,u=a*(1-Math.pow(Math.sin(h),1.35)*.94),d=n+(i-n)*Math.pow(Math.sin(h),.85);o.push([u,d])}for(let l=o.length-2;l>=0;l--)o.push([-o[l][0],o[l][1]]);return o}_mat(t=0,e=0,n=0,i=0,s=0,a=0){return gc.set(i,s,a),mc.setFromEuler(gc),xc.set(t,e,n),Tg.compose(xc,mc,Ag)}box(t,e,n,i,s,a,o,c=0,l=0,h=0){const u=new ae(t,e,n);return this.add(u,o,this._mat(i,s,a,c,l,h))}cyl(t,e,n,i,s,a,o,c,l=0,h=0,u=0,d=!1){const f=new Xe(t,e,n,i,1,d);return this.add(f,c,this._mat(s,a,o,l,h,u))}sphere(t,e,n,i,s,a=1,o=1,c=1,l=10){const h=new Es(t,l,Math.max(6,l-2));return h.scale(a,o,c),this.add(h,s,this._mat(e,n,i))}profile(t,e,n,i=0,s=0,a=0,o=0){const c=t.length,l=[],h=e/2,u=(f,m,_,g,p,v,T,S,y)=>{l.push(f,m,_,g,p,v,T,S,y)};for(let f=0;f<c;f++){const m=(f+1)%c,_=t[f][0],g=t[f][1],p=t[m][0],v=t[m][1];u(-h,g,_,h,v,p,h,g,_),u(-h,g,_,-h,v,p,h,v,p)}for(let f=1;f<c-1;f++){const m=t[f][0],_=t[f][1],g=t[f+1][0],p=t[f+1][1];u(-h,t[0][1],t[0][0],-h,p,g,-h,_,m),u(h,t[0][1],t[0][0],h,_,m,h,p,g)}const d=new _e;return d.setAttribute("position",new ie(l,3)),d.computeVertexNormals(),this.add(d,n,this._mat(i,s,a,0,o,0))}static roofProfile(t,e,n,i,s=1.5){const a=[];a.push([t,n]);for(let c=0;c<=7;c++)a.push([t+(e-t)*0,n]);return a.length=0,a.push([t,n]),a.push([t,i-s*.3]),a.push([t+s*.5,i]),a.push([e-s*.5,i]),a.push([e,i-s*.3]),a.push([e,n]),a}build(t=oe.body,e=!1){if(!this.geos.length)return null;const n=ko(this.geos,!1);for(const s of this.geos)s.dispose();this.geos=[],n.computeBoundingSphere();const i=new Pt(n,t);return i.castShadow=e,i.receiveShadow=e,i}}function Pg(r=.46,t=.14){const e=[],n=new Xe(r,r,t,18,1);n.rotateZ(Math.PI/2),e.push(n);const i=new Xe(r+.045,r+.045,.035,18,1);i.rotateZ(Math.PI/2),i.translate(t/2,0,0),e.push(i);const s=new Xe(r*.36,r*.36,t+.03,10,1);s.rotateZ(Math.PI/2),e.push(s);const a=ko(e.map(o=>o.toNonIndexed()),!1);for(const o of e)o.dispose();return a}const Lg=Pg(.46,.13);function bs(r=2830390,t=1){const e=new Jt,n=new Ft({color:r,roughness:.55,metalness:.6}),i=new Ft({color:7035723,roughness:.8});for(const h of[-.62,.62])for(const u of[-.55,.55]){const d=new Pt(new Xe(.07,.09,.3,8),i);d.position.set(h,.15,u),e.add(d)}const s=new Pt(new ae(1.5,.08,1.3),n);s.position.y=.32,e.add(s);const a=new Jt;a.position.y=.34,e.add(a);for(const h of[-.55,.55]){const u=new Pt(new ae(.07,1.55*t,.07),n);u.position.set(h,.75*t,.18),u.rotation.x=-.32,a.add(u)}const o=new Jt;o.position.set(0,1.42*t,-.36),a.add(o);for(const h of[-.55,.55]){const u=new Pt(new ae(.055,1.3*t,.055),n);u.position.set(h,.62*t,-.12),u.rotation.x=.42,o.add(u)}const c=new Pt(new ae(1.7,.05,.16),new Ft({color:9080724,metalness:.9,roughness:.3}));c.position.set(0,1.25*t,-.55),o.add(c);const l=new Pt(new ae(1.7,.03,.06),n);return l.position.set(0,1.32*t,-.55),o.add(l),e.userData.setRaise=h=>{const u=.04+h*.96;a.rotation.x=-.32+u*.42,a.scale.y=.35+u*.65,o.rotation.x=.42-u*.36,o.scale.y=.35+u*.65},e.userData.setRaise(0),e}function jn(r,t,e=.46,n=[-1.9,0,1.9],i=2303787){r.box(2.3,.42,3.1,0,.78,t,i),r.box(2.5,.2,.6,0,.95,t-.9,1777443),r.box(2.5,.2,.6,0,.95,t+.9,1777443);for(const s of n)r.cyl(.09,.09,1.9,6,0,e,t+s,3159612,0,0,Math.PI/2),r.box(.28,.42,.5,-.98,e+.22,t+s,i),r.box(.28,.42,.5,.98,e+.22,t+s,i)}function Lh(r,t,e){const n=document.createElement("canvas");n.width=r,n.height=t;const i=n.getContext("2d");e(i,r,t);const s=new yi(n);return s.colorSpace=Ce,s.anisotropy=8,s}function Ih(r,t={}){const{color:e="#e01b24",font:n="italic 900 150px Arial",w:i=512,h:s=256,size:a=1.6,italic:o=.18}=t,c=Lh(i,s,u=>{u.clearRect(0,0,i,s),u.save(),u.translate(i/2,s/2),u.transform(1,0,-o,1,0,0),u.fillStyle=e,u.font=n,u.textAlign="center",u.textBaseline="middle",u.fillText(r,0,8),u.restore()}),l=new on({map:c,transparent:!0,depthWrite:!1,side:He,toneMapped:!0}),h=new Pt(new Oe(a,a*(s/i)),l);return h.renderOrder=2,h}function Dh(r=2.5){const t=Lh(512,256,(i,s,a)=>{i.clearRect(0,0,s,a),i.save(),i.translate(s/2,a/2-4),i.transform(1,0,-.2,1,0,0),i.fillStyle="#e3222b",i.font="italic 900 150px Arial, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("РЖД",0,0),i.beginPath(),i.moveTo(-196,78),i.bezierCurveTo(-70,52,80,52,198,22),i.lineTo(198,44),i.bezierCurveTo(80,76,-70,84,-196,104),i.closePath(),i.fill(),i.restore()}),e=new on({map:t,transparent:!0,depthWrite:!1,side:He,toneMapped:!0}),n=new Pt(new Oe(r,r*.5),e);return n.renderOrder=2,n}const vn=500;function or(r,t,e,n,i){r.push(t.x,t.y,t.z,e.x,e.y,e.z,n.x,n.y,n.z),r.push(t.x,t.y,t.z,n.x,n.y,n.z,i.x,i.y,i.z)}function Ig(r,t,e,n=10){const i=[];for(let s=t;s<=e+.01;s+=n){const a=r.sample(Math.min(s,r.totalLength),{});i.push({x:a.x,y:a.y,z:a.z,rx:-a.tz,rz:a.tx,tx:a.tx,tz:a.tz,s:Math.min(s,r.totalLength)})}return i}function _c(r,t,e,n){const i=Ig(r,t,e,8),s=[],a=[],o=[-5.4,-4.4,-2.45,2.45,4.4,5.4],c=[-.95,-.42,-.22,-.22,-.42,-.95],l=S=>n.some(y=>Math.abs(S-y.s)<y.width*.5+2);for(let S=0;S<i.length-1;S++){const y=i[S],E=i[S+1];for(let x=0;x<o.length-1;x++){const M=o[x],A=o[x+1],C=c[x],P=c[x+1],D={x:y.x+y.rx*M,y:y.y+C,z:y.z+y.rz*M},z={x:y.x+y.rx*A,y:y.y+P,z:y.z+y.rz*A},L={x:E.x+E.rx*A,y:E.y+P,z:E.z+E.rz*A},B={x:E.x+E.rx*M,y:E.y+C,z:E.z+E.rz*M};or(s,D,z,L,B)}}const h=[-2.05-.76,-2.05+.76,2.05-.76,2.05+.76],u=.045,d=.16;for(let S=0;S<i.length-1;S++){const y=i[S],E=i[S+1];if(!l((y.s+E.s)/2))for(const x of h){const M=P=>[{x:P.x+P.rx*(x-u),y:P.y,z:P.z+P.rz*(x-u)},{x:P.x+P.rx*(x+u),y:P.y,z:P.z+P.rz*(x+u)},{x:P.x+P.rx*(x+u),y:P.y-d,z:P.z+P.rz*(x+u)},{x:P.x+P.rx*(x-u),y:P.y-d,z:P.z+P.rz*(x-u)}],A=M(y),C=M(E);or(a,A[0],A[1],C[1],C[0]),or(a,A[0],C[0],C[3],A[3]),or(a,A[1],A[2],C[2],C[1])}}const f=new Jt;if(s.length){const S=new _e;S.setAttribute("position",new ie(s,3)),S.computeVertexNormals();const y=new Pt(S,oe.matte.clone());y.material.color.setHex(12103842),y.material.vertexColors=!1,y.receiveShadow=!0,f.add(y)}if(a.length){const S=new _e;S.setAttribute("position",new ie(a,3)),S.computeVertexNormals();const y=new Pt(S,new Ft({color:11187133,roughness:.25,metalness:.95}));f.add(y)}const m=[],_=6,g=7.15,p=[-2.05,2.05];for(let S=0;S<i.length-1;S++){const y=i[S],E=i[S+1];for(const x of p){const M=y.x+y.rx*x,A=y.z+y.rz*x,C=E.x+E.rx*x,P=E.z+E.rz*x;m.push(M,y.y+_,A,C,E.y+_,P),m.push(M,y.y+g,A,C,E.y+g,P),S%2===0&&m.push(M,y.y+_,A,M,y.y+g,A)}}const v=new _e;v.setAttribute("position",new ie(m,3));const T=new td(v,new hh({color:2830906,transparent:!0,opacity:.85}));return f.add(T),f}function Dg(r,t){const e=new Jt,n=new he,i=r.width/2,s=r.type||"truss",a=s==="truss"?5530475:s==="arch"?6976636:9409688,o=11.2;n.box(o,.55,r.width+6,0,-.42,0,4869973),n.box(o-.6,.18,r.width+4,0,-.08,0,6120555);for(const l of[-i,0,i])n.box(o-1.6,26,2.4,0,-13.5,l,8092792),n.box(o-.4,.8,3.2,0,.2,l,7040104);if(s==="beam"){n.box(o+.2,1.1,r.width+4,0,.2,0,9080724);for(const l of[-1,1]){n.box(.16,1,r.width+4,l*(o/2),1.2,0,6975607);for(let h=0;h<8;h++)n.box(.12,.9,.12,l*(o/2),.75,-r.width/2+h*(r.width/7),6975607)}}else if(s==="arch"){for(const l of[-1,1]){const h=new Br(r.width*.52,.34,6,22,Math.PI),u=new Pt(h,new Ft({color:a,roughness:.55,metalness:.55}));u.position.set(l*(o/2-.2),.4,0),u.rotation.y=Math.PI/2,e.add(u);for(let d=0;d<=6;d++){const f=-r.width*.42+d*(r.width*.14),m=Math.abs(f)/(r.width*.52),_=Math.sqrt(Math.max(0,1-m*m))*r.width*.52;n.box(.14,_+.3,.14,l*(o/2-.2),.4+_/2,f,a)}n.box(.2,.95,r.width+4,l*(o/2),1.15,0,6975607)}for(let l=0;l<7;l++){const h=-r.width*.42+l*(r.width*.14),u=Math.abs(h)/(r.width*.52),d=Math.sqrt(Math.max(0,1-u*u))*r.width*.52+.7;n.box(o-.4,.18,.22,0,d,h,a)}}else{for(const u of[-1,1]){const d=u*(o/2+.1);n.box(.35,.4,r.width+4,d,.35,0,a),n.box(.35,.4,r.width+4,d,8.6,0,a);const f=Math.max(6,Math.round(r.width/8));for(let m=0;m<=f;m++){const _=-r.width/2+m*(r.width/f);if(n.box(.22,8.6,.22,d,8.6/2+.3,_,a),m<f){const g=-r.width/2+(m+1)*(r.width/f),p=Math.hypot(8.6,g-_),v=Math.atan2(8.6,g-_)*(m%2===0?1:-1);n.box(.16,.16,p,d,8.6/2+.3,(_+g)/2,a,v,0,0)}}n.box(.08,.08,r.width+4,u*(o/2-.25),1.3,0,9081497)}const h=Math.max(6,Math.round(r.width/8));for(let u=0;u<=h;u+=2){const d=-r.width/2+u*(r.width/h);if(n.box(o+.6,.22,.22,0,8.6+.2,d,a),u+2<=h){const f=-r.width/2+Math.min(h,u+2)*(r.width/h),m=Math.hypot(o,f-d);n.box(m,.14,.14,0,8.6+.2,(d+f)/2,a,0,Math.atan2(o,f-d),0),n.box(m,.14,.14,0,8.6+.2,(d+f)/2,a,0,-Math.atan2(o,f-d),0)}}}const c=n.build(oe.matte.clone());return c.material.vertexColors=!0,c.material.color.setHex(16777215),c.material.metalness=.35,c.material.roughness=.6,e.add(c),e}class Ng{constructor(t,e,n,i="medium"){this.scene=t,this.line=e,this.terrain=n,this.quality=i,this.chunks=new Map,this.group=new Jt,this.scene.add(this.group),this.chunkBack=1300,this.chunkAhead=2600,this.maxChunkBuilds=i==="low"?1:2,this.sleeperGeo=new ae(2.65,.16,.26),this.sleeperMat=new Ft({color:9144703,roughness:.95}),this.sleepers=new On(this.sleeperGeo,this.sleeperMat,3600),this.sleepers.instanceMatrix.setUsage(qi),this.sleepers.count=0,this.sleepers.frustumCulled=!1,this.scene.add(this.sleepers);const s=new he;s.cyl(.12,.19,8.2,7,5.8,4.1,0,7041400),s.box(.16,.16,4.2,3.75,6.7,0,7041400),s.box(.1,.1,3.2,4.7,6,0,7041400,0,0,.55),s.box(.3,.5,.3,5.8,.25,0,8291208),s.box(.09,.09,1.6,4.9,6.7,0,8291208),this.poleGeo=s.build(oe.matte).geometry,this.poles=new On(this.poleGeo,new Ft({vertexColors:!0,roughness:.7,metalness:.4}),120),this.poles.instanceMatrix.setUsage(qi),this.poles.count=0,this.poles.frustumCulled=!1,this.scene.add(this.poles),this.bridgeGroup=new Jt,this.scene.add(this.bridgeGroup);for(const a of e.bridges){const o=Dg(a),c=e.sample(a.s,{});o.position.set(c.x,c.y,c.z),o.rotation.y=Math.atan2(c.tx,c.tz),this.bridgeGroup.add(o)}this.signalSpacing=2e3,this.signalList=[];for(let a=600;a<e.totalLength-300;a+=this.signalSpacing)this.signalList.push(a);for(const a of e.stations)if(a.def.tier<=3){const o=a.s-550;o>300&&this.signalList.push(o),a.index<e.stations.length-1&&this.signalList.push(a.s+350)}this.signalList=[...new Set(this.signalList.map(a=>Math.round(a/50)*50))].sort((a,o)=>a-o),this.signalPool=[],this.signalActive=new Map,this.signalGroup=new Jt,this.scene.add(this.signalGroup);for(let a=0;a<10;a++)this.signalPool.push(this._makeSignal());this._lastSleeperS=1e9,this.getAspect=()=>"green",this.templates={rail:_c(e,0,0,e.bridges)}}_makeSignal(){const t=new Jt,e=new he;e.box(.28,.28,.28,0,.4,0,5001816),e.cyl(.09,.12,4.6,7,0,2.5,0,8094344),e.box(.52,1.35,.32,0,5.3,0,1514271),e.box(.7,.08,.5,0,6,0,2106666),e.box(.03,4.4,.03,-.2,2.5,.06,5594211),e.box(.03,4.4,.03,-.2,2.5,-.06,5594211),e.box(.9,1.75,.05,0,5.3,-.18,14211280);const n=e.build(oe.matte.clone());n.material.vertexColors=!0,n.material.color.setHex(16777215),t.add(n);const i=[],s=[16722474,16757802,2817914];for(let o=0;o<3;o++){const c=new Ft({color:1382427,emissive:s[o],emissiveIntensity:.05,roughness:.4}),l=new Pt(new ws(.15,14),c);l.position.set(0,5.72-o*.42,.165),t.add(l),i.push(c)}const a=new gs(2817914,0,16,2);return a.position.set(0,5.4,.5),a.visible=!1,t.add(a),t.userData={lights:i,glow:a},this.signalGroup.add(t),t.visible=!1,t}_setSignalAspect(t,e){const{lights:n,glow:i}=t.userData,s={red:[1,0,0],yellow:[0,1,0],green:[0,0,1]}[e]||[0,0,1];for(let a=0;a<3;a++)n[a].emissiveIntensity=s[a]?4.5:.03,n[a].color.setHex(s[a]?[16722474,16757802,2817914][a]:1382427);i.color.setHex(e==="red"?16722474:e==="yellow"?16757802:2817914),i.intensity=0,i.visible=!1}_buildChunk(t){const e=t*vn,n=Math.min(this.line.totalLength,e+vn),i=_c(this.line,e,n,this.line.bridges);return this.group.add(i),i}rebuildFurniture(t){const e=this.line,n=new de,i=560;let s=0;const a=.58,o=Math.max(0,Math.floor((t-i)/a)*a),c=Math.min(e.totalLength,t+i);for(let d=o;d<=c&&s<3590;d+=a){const f=e.sample(d,{}),m=Math.atan2(f.tx,f.tz);for(const _ of[-2.05,2.05])n.position.set(f.x+-f.tz*_,f.y-.2,f.z+f.tx*_),n.rotation.set(0,m,0),n.scale.set(1,1,1),n.updateMatrix(),this.sleepers.setMatrixAt(s++,n.matrix)}this.sleepers.count=s,this.sleepers.instanceMatrix.needsUpdate=!0;let l=0;const h=55,u=Math.floor((t-700)/h)*h;for(let d=Math.max(0,u);d<=Math.min(e.totalLength,t+800)&&l<118;d+=h){const f=e.sample(d,{}),m=Math.atan2(f.tx,f.tz);for(const _ of[0,Math.PI])n.position.set(f.x,f.y-.2,f.z),n.rotation.set(0,m+_,0),n.scale.set(1,1,1),n.updateMatrix(),this.poles.setMatrixAt(l++,n.matrix)}this.poles.count=l,this.poles.instanceMatrix.needsUpdate=!0,this._lastSleeperS=t}update(t,e){for(const[l,h]of this.chunks){const u=l*vn;if(u+vn<t-this.chunkBack||u>t+this.chunkAhead){this.group.remove(h);for(const d of h.children)d.geometry?.dispose(),d.material&&(d.material.map?.dispose?.(),d.material.dispose?.());this.chunks.delete(l)}}const n=Math.max(0,Math.floor((t-this.chunkBack)/vn)),i=Math.floor(Math.min(this.line.totalLength-1,t+this.chunkAhead)/vn);let s=0;const a=[];for(let l=n;l<=i;l++)this.chunks.has(l)||a.push(l);a.sort((l,h)=>Math.abs(l*vn+vn/2-t)-Math.abs(h*vn+vn/2-t));for(const l of a){if(s>=this.maxChunkBuilds)break;this.chunks.set(l,this._buildChunk(l)),s++}Math.abs(t-this._lastSleeperS)>70&&this.rebuildFurniture(t);const o=this.signalList.filter(l=>Math.abs(l-t)<2400),c=o.join(",");if(c!==this._signalKey){this._signalKey=c;for(const[,h]of this.signalActive)h.visible=!1;this.signalActive.clear();let l=0;for(const h of o){if(l>=this.signalPool.length)break;const u=this.line.sample(h,{}),d=this.signalPool[l++];d.position.set(u.x+-u.tz*4.3,u.y,u.z+u.tx*4.3),d.rotation.y=Math.atan2(u.tx,u.tz),d.visible=!0,this.signalActive.set(h,d)}}for(const[l,h]of this.signalActive){const u=this.getAspect(l);h.userData.aspect!==u&&(h.userData.aspect=u,this._setSignalAspect(h,u))}}}function lr(r,t={}){const e=t.w||512,n=t.h||128,i=document.createElement("canvas");i.width=e,i.height=n;const s=i.getContext("2d");s.fillStyle=t.bg||"#10233a",s.fillRect(0,0,e,n),t.border!==!1&&(s.strokeStyle=t.borderColor||"rgba(255,255,255,0.55)",s.lineWidth=Math.max(3,n*.045),s.strokeRect(4,4,e-8,n-8)),s.fillStyle=t.color||"#f2f5f8";const a=Math.floor(n*(t.fontScale||.56));s.font=`${t.weight||"bold"} ${a}px Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(r,e/2,n/2+(t.dy||0)),t.sub&&(s.font=`bold ${Math.floor(n*.17)}px Arial`,s.fillStyle=t.subColor||"#f2c65a",s.fillText(t.sub,e/2,n*.86));const o=new yi(i);return o.colorSpace=Ce,o.anisotropy=4,o}function vc(r){const t=new he;return t.box(.17,.78,.2,-.11,.39,0,2501429),t.box(.17,.78,.2,.11,.39,0,2501429),t.box(.47,.64,.28,0,1.08,0,r),t.box(.12,.56,.17,-.31,1.04,0,r),t.box(.12,.56,.17,.31,1.04,0,r),t.box(.2,.12,.22,0,1.42,0,14264711),t.sphere(.145,0,1.6,0,14725264),t.box(.3,.09,.32,0,1.71,0,2830136),t.build(oe.matte).geometry}function Ug(r,t,e,n){const i=new Jt,s=new he,a=new he,o=[],c=[],l=r.tier===1?520:r.tier===2?380:r.tier===3?260:160,h=l/2,u=r.tier,d=u<=2?14209732:13617594,f=u===1?8006186:u===2?5663608:7827562,m=5.4,_=4.95+m/2;s.box(m,.32,l,_,.16,0,10132116),s.box(m-.2,.08,l-.4,_,.34,0,11119010),s.box(.28,.02,l-2,5.35,.39,0,15254074);for(const O of[-1,1])s.box(m,.32,6,_,.02,O*(h+2.8),9408393,O*.12,0,0);if(u<=2&&(s.box(m,.32,l,-7.65,.16,0,10132116),s.box(m-.2,.08,l-.4,-7.65,.34,0,11119010),s.box(.28,.02,l-2,-5.35,.39,0,15254074)),u<=2){const O=l*(u===1?.62:.42),K=Math.max(3,Math.round(O/26));for(let St=0;St<=K;St++){const X=-O/2+St/K*O;s.cyl(.14,.16,3.9,8,_+1.2,2.3,X,7041656),s.box(.12,.12,2.4,_+.2,4.1,X,7041656)}s.box(m+.4,.16,O+2,_,4.28,0,8094602),s.box(m+.45,.1,O+2.1,_,4.2,0,3752780);const st=Math.max(2,Math.round(O/24));for(let St=0;St<st;St++){const X=-O/2+(St+.5)*(O/st),tt=new Ft({color:16774876,emissive:16772804,emissiveIntensity:1.6}),xt=new Pt(new ae(.9,.06,.24),tt);xt.position.set(_,4.1,X),i.add(xt),c.push(tt)}}const g=u<=2?42:60;for(let O=-h+14;O<=h-14;O+=g){s.cyl(.08,.11,7.2,6,_+2.1,3.6,O,7107449),s.box(.1,.1,1.4,_+1.5,7.1,O,7107449);const K=new Ft({color:16774876,emissive:16772804,emissiveIntensity:1.4}),st=new Pt(new ae(.7,.1,.3),K);st.position.set(_+.85,7.05,O),i.add(st),c.push(K)}const p=u===1?27:u===2?23:u===3?19:15.5;let v=u===4?0:18,T,S,y;if(u===1?(T=18,S=84,y=15,v=22):u===2?(T=14,S=46,y=11,v=14):u===3?(T=10,S=22,y=7,v=6):(T=6,S=11,y=4,v=0),s.box(T,y,S,p+T/2,y/2,v,d),s.box(T+.5,.8,S+.5,p+T/2,.4,v,9078656),u<=2){const O=new he;O.box(T+1.2,.5,S+1.2,p+T/2,y+.25,v,f),O.box(T*.72,.9,S*.72,p+T/2,y+.7,v,f);const K=O.build(oe.matte);i.add(K)}else s.box(T+1.1,.45,S+1.1,p+T/2,y+.22,v,f);const E=u===1?[4.2,8,11.6]:u===2?[4,7.6]:[4],x=Math.max(2,Math.floor(S/6));for(const O of E){for(let K=0;K<x;K++){const st=v-S/2+3+K*((S-6)/Math.max(1,x-1));Math.abs(st-v)<3.2&&O<5||(a.box(.1,2.2,2.8,p-.02,O,st,661024),s.box(.16,2.5,3.1,p+.02,O,st,9407361))}for(const K of[-1,1])for(let st=0;st<Math.max(1,Math.floor(T/5));st++){const St=p+T/2-3+st*((T-4)/Math.max(1,Math.floor(T/5)-1));a.box(.08,2,2.2,St,O,v+K*(S/2+.02),661024)}}if(u<=3){s.box(.5,4.2,6.2,p-.2,2.1,v,3094591),a.box(.1,3.2,4,p-.5,1.9,v,859175),s.box(3.6,.22,8,p-1.6,4.5,v,f);for(const O of[-1,1])s.cyl(.13,.13,4.1,8,p-3,2.05,v+O*3.4,7041656)}const M=lr(r.name.toUpperCase(),{w:1024,h:160,bg:"#132b44",fontScale:.6}),A=new on({map:M});o.push(A);const C=new Pt(new Oe(Math.min(S*.62,16),Math.min(S*.62,16)*.156),A);C.position.set(p-.08,y-2,v),C.rotation.y=-Math.PI/2,i.add(C);const P=new on({map:lr("12:00",{w:256,h:256,bg:"#0e151c",fontScale:.44,borderColor:"#d8c27a"})}),D=new Pt(new ws(1.3,24),P);D.position.set(p-.1,y-4.6,v),D.rotation.y=-Math.PI/2,i.add(D),i.userData.clockMat=P;const z=(O,K)=>{const st=lr(r.name.toUpperCase(),{w:1024,h:120,bg:"#0f2740",sub:K,fontScale:.56}),St=new on({map:st});o.push(St);const X=new Pt(new Oe(4,.47),St);X.position.set(_+1.5,2.6,O),X.rotation.y=0,i.add(X);const tt=new Pt(new Oe(4,.47),St);tt.position.set(_+1.5,2.6,O-.02),tt.rotation.y=Math.PI,i.add(tt),s.cyl(.05,.05,2.4,6,_-.35,1.5,O,5923176),s.cyl(.05,.05,2.4,6,_+3.35,1.5,O,5923176)};if(z(-h*.55,null),z(h*.55,null),u<=3){const O=new on({map:lr("РАСПИСАНИЕ",{w:512,h:320,bg:"#08131c",color:"#9fe0ff",fontScale:.12,borderColor:"#2a6a8a",sub:"МОСКВА · МУРМАНСК"})}),K=new Pt(new Oe(2.2,1.4),O);K.position.set(_+1.3,2,v+8),K.rotation.y=-.4,i.add(K),s.box(2.4,1.5,.12,_+1.1,2,v+8.1,1712166,0,-.4,0),s.cyl(.06,.06,2.2,6,_+1.5,1.1,v+8.3,5594211)}for(let O=-h*.7;O<=h*.7;O+=48)s.box(.5,.1,2,_+2.2,.85,O,5916212),s.box(.1,.55,2,_+2.42,1.13,O,5916212),s.box(.08,.45,.08,_+2.2,.62,O-.8,3093560),s.box(.08,.45,.08,_+2.2,.62,O+.8,3093560);if(u===1){const O=-l*.22;s.box(28,.3,3.2,0,7.4,O,7305086);for(const K of[-1,1])s.box(28,.95,.08,0,8,O+K*1.55,9081497);for(let K=0;K<12;K++)s.box(3,.2,.45,8.2,7.35-K*.58,O+2+K*.42,7831430);s.box(3.4,.25,3.6,8.2,7.35,O,7305086)}const L=[];let B=null,q=null;if(u<=3){const O=vc(3889798),K=vc(8010555),st=u===1?18:u===2?12:7,St=u===1?12:u===2?8:5;B=new On(O,oe.matte,st),q=new On(K,oe.matte,St),B.frustumCulled=!1,q.frustumCulled=!1,B.instanceMatrix.setUsage(qi),q.instanceMatrix.setUsage(qi);const X=Vr(1e3+t*37),tt=(Z,nt)=>{for(let _t=0;_t<nt;_t++){const $t=(X()*2-1)*(h-22);_+(X()*2-1)*1.9;const wt={x:_+(X()*2-1)*2.2,z:$t,tx:_+(X()*2-1)*2.2,tz:$t,speed:.5+X()*.7,phase:X()*6.28,wait:X()*4,walk:X()>.35,visible:!0,scale:.9+X()*.18};L.push({inst:Z,i:_t,p:wt})}};tt(B,st),tt(q,St),i.add(B,q);const xt=new bt;for(let Z=0;Z<st;Z++)xt.setHSL(.55+X()*.12,.25+X()*.25,.45+X()*.3),B.setColorAt(Z,xt);for(let Z=0;Z<St;Z++)xt.setHSL(.02+X()*.1,.25+X()*.25,.42+X()*.3),q.setColorAt(Z,xt);B.instanceColor&&(B.instanceColor.needsUpdate=!0),q.instanceColor&&(q.instanceColor.needsUpdate=!0)}const k=s.build(oe.matte);i.add(k);const it=a.build(new Ft({vertexColors:!0,roughness:.1,metalness:.4,emissive:1454666,emissiveIntensity:.6}));i.add(it);let G=null;return u<=2&&(G=new gs(16771e3,0,70,1.5),G.position.set(_,6.5,0),G.visible=!1,i.add(G)),i.userData={def:r,index:t,length:l,people:L,lights:c,pointLight:G,canvasMats:o,clockMat:P,tier:u,platformX:_,platformHalf:h,updatePeople(O,K){if(!L.length)return;const st=new de;for(const{inst:St,i:X,p:tt}of L){if(!tt.visible){st.scale.set(.001,.001,.001),st.position.set(0,-50,0),st.updateMatrix(),St.setMatrixAt(X,st.matrix);continue}const xt=tt.tx-tt.x,Z=tt.tz-tt.z,nt=Math.hypot(xt,Z);if(nt<.25){if(tt.wait-=O,tt.wait<=0){const _t=h-18;K&&Math.random()<.55?(tt.tx=5.5,tt.tz=It(tt.z+(Math.random()*2-1)*40,-_t,_t),tt.boarding=!0):(tt.tx=_+(Math.random()*2-1)*2,tt.tz=It(tt.z+(Math.random()*2-1)*60,-_t,_t),tt.boarding=!1),tt.walk=Math.random()>.3,tt.wait=tt.walk?0:2+Math.random()*5,tt.speed=.5+Math.random()*.8}}else if(tt.walk){const _t=tt.speed*O;tt.x+=xt/nt*_t,tt.z+=Z/nt*_t,tt.phase+=O*tt.speed*5.5,tt.boarding&&nt<.5&&(tt.visible=!1,tt.wait=4+Math.random()*12)}st.position.set(tt.x,.4+Math.abs(Math.sin(tt.phase))*.035,tt.z),st.rotation.set(0,nt>.1?Math.atan2(xt,Z):0,Math.sin(tt.phase)*.025),st.scale.setScalar(tt.scale),st.updateMatrix(),St.setMatrixAt(X,st.matrix)}for(const St of[B,q])St&&(St.instanceMatrix.needsUpdate=!0)}},i}function Fg(r,t,e,n){const i=new Jt,s=new he,a=new he,o=Vr(Math.abs(r.name.split("").reduce((m,_)=>m*31+_.charCodeAt(0),7))%1e5+13),c={low:10,medium:20,high:30,ultra:42}[n]||20,l=Math.round(c*(r.type==="city"?1.6:1)*r.density+4),h=r.radius,u=t.nearest(r.wx,r.wz,12),d=t.sample(u.s,{});-d.tz,d.tx;for(let m=0;m<l;m++){const _=o()*Math.PI*2,g=70+Math.pow(o(),.6)*h,p=r.wx+Math.cos(_)*g,v=r.wz+Math.sin(_)*g;if(t.nearest(p,v,3).dist<70)continue;const S=e.heightAt(p,v);if(S<2)continue;const y=o(),E=o()*Math.PI*2,x=Math.cos(E),M=Math.sin(E),A=(P,D,z,L,B,q,k)=>{s.box(P,D,z,p+(L*x+B*M),S+q+D/2,v+(-L*M+B*x),k,0,E,0)},C=(P,D,z,L,B,q,k)=>{const it=S+q+D;s.box(P+.6,.18,z*.56,p+(L*x+B*M)-M*0+x*0,it+.9,v,k,0,E,0);const G=(P+.6)/4;s.box(P*.56,.18,z+.6,p+(L*x+B*M)+x*G,it+.8,v+(-L*M+B*x)-M*G,k,0,E,.5),s.box(P*.56,.18,z+.6,p+(L*x+B*M)-x*G,it+.8,v+(-L*M+B*x)+M*G,k,0,E,-.5)};if(r.type==="city"&&y<.32){const P=5+Math.floor(o()*4),D=2.9,z=14+o()*8,L=34+o()*14,B=P*D,q=[10986394,12104616,10133668,12167320][Math.floor(o()*4)];A(z,B,L,0,0,0,q),A(z+.3,.5,L+.3,0,0,B,6120038);const k=P,it=Math.floor(L/3.4);for(let G=0;G<k;G++)for(let O=0;O<it;O++){const K=-L/2+2+O*((L-4)/Math.max(1,it-1)),st=S+1.9+G*D;for(const St of[-1,1]){const X=St*(z/2+.03);a.box(.08,1.25,1.35,p+(X*x+K*M),st,v+(-X*M+K*x),660765,0,E,0)}}}else if(r.type==="city"&&y<.52){const P=8+Math.floor(o()*9),D=3,z=18+o()*8,L=22+o()*12,B=P*D,q=[9410462,10792372,8226447,11712184][Math.floor(o()*4)];A(z,B,L,0,0,0,q),A(z+.4,.6,L+.4,0,0,B,4870230);for(let k=0;k<P;k++)for(const it of[-1,1])a.box(.08,1.7,L-2.4,p+it*(z/2+.03)*x,S+2+k*D,v+-it*(z/2+.03)*M,793124,0,E,0)}else if(y<.82){const P=7+o()*4,D=8+o()*5,z=2.8+o()*1.2,L=[8019008,9071178,7032888,9599580,8219221][Math.floor(o()*5)];A(P,z,D,0,0,0,L),C(P,z,D,0,0,0,[5913391,4866104,7027506,4937056][Math.floor(o()*4)]);for(const B of[-1,1]){const q=B*(P/2+.03);a.box(.08,1.1,1.2,p+(q*x+0*M),S+1.7,v+-q*M,2240570,0,E,0)}}else if(r.type==="city"&&y<.92){const P=20+o()*16,D=34+o()*20,z=9+o()*5;A(P,z,D,0,0,0,9146258),A(P+.5,.7,D+.5,0,0,z,5923176);for(let L=-1;L<=1;L++)A(P*.5,1.4,3,L*P*.28,0,z+.4,6975606);s.cyl(1,1.5,26,10,p+6,S+13,v+5,10132116)}else{const P=4+o()*3,D=6+o()*3,z=2.4+o()*.6;A(P,z,D,0,0,0,[8025710,6975347,9075304][Math.floor(o()*3)]),A(P+.4,.2,D+.4,0,0,z,4869973)}}const f=s.build(oe.matte);if(i.add(f),a.geos.length){const m=a.build(new Ft({vertexColors:!0,roughness:.15,metalness:.5,emissive:926259,emissiveIntensity:.35}));i.add(m)}return i}class Og{constructor(t,e,n,i="medium"){this.scene=t,this.line=e,this.terrain=n,this.quality=i,this.stations=new Map,this.settlements=new Map,this.group=new Jt,this.scene.add(this.group),this.lastUpdateS=1e9,this.night=!1}setNight(t){this.night=t;for(const e of this.stations.values()){const n=e.userData;for(const i of n.lights)i.emissiveIntensity=t?3.6:.8;n.pointLight&&(n.pointLight.visible=!!t,n.pointLight.intensity=t?40:0),n.glassMat&&(n.glassMat.emissiveIntensity=t?.9:.25)}}_makeStationGroup(t){const e=Ug(t.def,t.index,this.line,this.quality),n=this.line.sample(t.s,{});e.position.set(n.x,n.y,n.z),e.rotation.y=Math.atan2(n.tx,n.tz),e.updateMatrixWorld(!0),e.userData.station=t;const i=e.children.find(s=>s.material&&s.material.emissive&&s.material.vertexColors&&s.material.roughness===.1);return i&&(e.userData.glassMat=i.material),e}_makeSettlementGroup(t){const e=Fg(t,this.line,this.terrain,this.quality);return e.userData.settlement=t,e}update(t,e,n=null){for(const[i,s]of this.stations){const a=s.userData.station;Math.abs(a.s-t)>3200&&(this.group.remove(s),s.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.map&&(o.material.map.dispose(),o.material.dispose())}),this.stations.delete(i))}for(const i of this.line.stations)if(Math.abs(i.s-t)<3e3&&!this.stations.has(i.def.id)){const s=this._makeStationGroup(i);if(this.group.add(s),this.stations.set(i.def.id,s),this.night){const a=s.userData;for(const o of a.lights)o.emissiveIntensity=3.6;a.pointLight&&(a.pointLight.visible=!0,a.pointLight.intensity=40),a.glassMat&&(a.glassMat.emissiveIntensity=.9)}}for(const[i,s]of this.stations){const a=s.userData.station,o=Math.abs(a.s-t);o<900&&s.userData.people?(s.userData.updatePeople(e,n===i),s.visible=!0):s.visible=o<3e3}for(const[i,s]of this.settlements){const a=s.userData.settlement;Math.abs(a.s-t)>4200&&(this.group.remove(s),s.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()}),this.settlements.delete(i))}for(const i of this.line.settlements)if(Math.abs(i.s-t)<3800&&!this.settlements.has(i.name)){const s=this._makeSettlementGroup(i);this.group.add(s),this.settlements.set(i.name,s)}}}const Ye={clear:{cloud:0,fog:55e-6,rain:0,snow:0,wind:.2,light:1,name:"Ясно",icon:"☀",tempShift:0},cloudy:{cloud:.72,fog:1e-4,rain:0,snow:0,wind:.4,light:.62,name:"Облачно",icon:"☁",tempShift:-2},rain:{cloud:.9,fog:24e-5,rain:.6,snow:0,wind:.6,light:.42,name:"Дождь",icon:"🌧",tempShift:-2},storm:{cloud:1,fog:36e-5,rain:1,snow:0,wind:1.1,light:.3,name:"Ливень",icon:"⛈",tempShift:-1},fog:{cloud:.85,fog:75e-5,rain:0,snow:0,wind:.1,light:.48,name:"Туман",icon:"🌫",tempShift:-1},snow:{cloud:.85,fog:28e-5,rain:0,snow:.6,wind:.5,light:.5,name:"Снегопад",icon:"🌨",tempShift:-4},blizzard:{cloud:1,fog:5e-4,rain:0,snow:1,wind:1.5,light:.35,name:"Метель",icon:"❄",tempShift:-6}},cr={winter:{sunrise:9,sunset:16.6,maxElev:10,baseTemp:-14,precip:"snow"},spring:{sunrise:6,sunset:20,maxElev:38,baseTemp:6,precip:"rain"},summer:{sunrise:4.2,sunset:22.4,maxElev:48,baseTemp:19,precip:"rain"},autumn:{sunrise:6.8,sunset:18.8,maxElev:24,baseTemp:4,precip:"rain"}};class Bg{constructor(t,e,n="medium",i="summer",s="cloudy",a=14){this.scene=t,this.renderer=e,this.quality=n,this.season=i,this.weatherKey=s,this.weather={...Ye[s]},this.hour=a,this.isNight=!1,this.wetness=0,this.snowing=0,this.uniforms={topColor:{value:new bt(2906762)},horizonColor:{value:new bt(11125464)},sunColor:{value:new bt(16773584)},sunDir:{value:new U(.3,.7,.2)},starAlpha:{value:0}};const o=new Es(1,32,18),c=new Bn({uniforms:this.uniforms,side:We,depthWrite:!1,fog:!1,vertexShader:`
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
        }`});this.sky=new Pt(o,c),this.sky.scale.setScalar(12e3),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky),this.hemi=new gh(11125464,3356716,.9),t.add(this.hemi),this.sun=new xr(16773584,2.4),this.sun.position.set(100,200,50),t.add(this.sun),t.add(this.sun.target);const l=n==="low"?700:n==="medium"?1200:1800;this.precipCount=l,this.precipPos=new Float32Array(l*3),this.precipVel=new Float32Array(l*3);for(let d=0;d<l;d++)this.precipPos[d*3]=(Math.random()-.5)*70,this.precipPos[d*3+1]=Math.random()*36,this.precipPos[d*3+2]=(Math.random()-.5)*70;const h=new _e;h.setAttribute("position",new je(this.precipPos,3)),this.precipMat=new uh({color:14674160,size:.12,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,fog:!1}),this.precip=new ed(h,this.precipMat),this.precip.frustumCulled=!1,this.precip.visible=!1,t.add(this.precip);const u=new oh({color:14674175,transparent:!0,opacity:0,fog:!1,depthWrite:!1});this.moon=new $u(u),this.moon.scale.setScalar(260),t.add(this.moon),this.seasonCfg=cr[i]||cr.summer,t.fog=new Do(11125464,1e-4),this.update(0,new U)}setWeather(t){Ye[t]&&(this.weatherKey=t,this.weather.target={...Ye[t]},this.weather.cloud||Object.assign(this.weather,{cloud:Ye[t].cloud,fog:Ye[t].fog,rain:Ye[t].rain,snow:Ye[t].snow,wind:Ye[t].wind,light:Ye[t].light,tempShift:Ye[t].tempShift}),this.weather={...Ye[t],target:Ye[t]})}setSeason(t){this.season=t,this.seasonCfg=cr[t]||cr.summer,t==="winter"&&["clear","cloudy"].includes(this.weatherKey)&&(this.weatherKey="snow",this.weather={...Ye.snow})}getWeatherInfo(){const t=Ye[this.weatherKey],e=Math.round(this.seasonCfg.baseTemp+t.tempShift+(this.isNight?-3:2));return{name:t.name,icon:t.icon,temp:`${e>0?"+":e<0?"−":""}${Math.abs(e)}°`,tempVal:e}}update(t,e){const n=this.seasonCfg,i=this.weather;if(i.target){for(const D of["cloud","fog","rain","snow","wind","light","tempShift"])i[D]=ee(i[D],i.target[D],It(t*.5,0,1));i.target.snow>.01&&(i.rain=ee(i.rain,0,It(t*.5,0,1))),i.target.rain>.01&&(i.snow=ee(i.snow,0,It(t*.5,0,1)))}const s=(this.hour%24+24)%24,a=n.sunset-n.sunrise,o=(s-n.sunrise)/a;Math.sin(Math.PI*It(o,-.3,1.3))*n.maxElev*Math.PI/180*(o>-.3&&o<1.3?1:-.5);const c=o>0&&o<1,l=c?Math.sin(Math.PI*o)*n.maxElev:-6,h=ee(-115,115,It(o,0,1))*Math.PI/180,u=Math.max(l,-4)*Math.PI/180,d=new U(Math.sin(h)*Math.cos(u),Math.sin(u),Math.cos(h)*Math.cos(u)*-.55+.25).normalize();this.uniforms.sunDir.value.copy(d);const f=Dn(-.12,.1,o)*(1-Dn(.9,1.12,o));this.isNight=!c||l<.5;const m=c?Dn(0,14,l):0;this.sunStrength=m;const _=It(i.cloud,0,1),g=new bt(330262),p=new bt(1186862),v=new bt(2899302),T=new bt(14715476),S=new bt(3108792),y=new bt(12178150),E=new bt(6122360),x=new bt(10135216),M=new bt,A=new bt;M.copy(S).lerp(v,1-f).lerp(g,this.isNight?.94:0),A.copy(y).lerp(T,(1-f)*(c?1:.3)).lerp(p,this.isNight?.92:0),c?(M.lerp(E,_*.85),A.lerp(x,_*.8)):(M.lerp(new bt(659480),_*.7),A.lerp(new bt(1712684),_*.6)),this.uniforms.topColor.value.copy(M),this.uniforms.horizonColor.value.copy(A),this.uniforms.sunColor.value.setHex(16773332).lerp(new bt(16751189),It((1-f)*(c?1:0),0,1)*.85),this.uniforms.starAlpha.value=this.isNight?(1-_*.6)*.9:0,this.scene.fog.color.copy(A);const C=i.fog+(this.quality==="low"?3e-5:0);this.scene.fog.density=C,(.25+.75*m)*ee(1,i.light,.8),this.sun.position.copy(e).addScaledVector(d,400),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld(),this.sun.intensity=(c?3.5:.05)*m*i.light+(c?.45:0)*m,this.sun.color.setHex(16773592).lerp(new bt(16753514),It(1-f,0,1)*.8),this.hemi.intensity=ee(.12,1.05,m)*ee(1,.8,_)+.08,this.hemi.color.copy(A).lerp(new bt(12374242),.35),this.hemi.groundColor.setHex(2764586).multiplyScalar(c?.8:.35),this.sky.position.copy(e),this.sky.scale.setScalar(12e3),this.moon.position.copy(e).add(new U(-d.x*.6+.2,Math.abs(d.y)*.5+.5,-d.z*.6).multiplyScalar(7e3)),this.moon.material.opacity=this.isNight?(1-_*.7)*.9:0;const P=Math.max(i.rain,i.snow);if(this.precip.visible=P>.02,this.wetness=ee(this.wetness,i.rain>.05?Math.min(1,i.rain+.25):0,It(t*.4,0,1)),this.snowing=i.snow,this.precip.visible){const D=i.snow>i.rain;this.precipMat.opacity=Math.min(1,P*1.2),this.precipMat.size=D?.17:.09,this.precipMat.color.setHex(D?15922943:11452368);const z=Math.floor(this.precipCount*It(P+.1,0,1));this.precip.geometry.setDrawRange(0,z);const L=i.wind,B=D?3.2:26,q=e.x,k=e.y,it=e.z;for(let G=0;G<z;G++){let O=this.precipPos[G*3],K=this.precipPos[G*3+1],st=this.precipPos[G*3+2];K-=B*(D?.7+G%5*.12:1)*t,O+=(D?Math.sin(this.hour*4+G)*1.2+L*3:L*2)*t,st+=(D?Math.cos(this.hour*3+G)*1:-1.5)*t,K<0&&(K+=36,O=(Math.random()-.5)*70,st=(Math.random()-.5)*70),O>35?O-=70:O<-35&&(O+=70),st>35?st-=70:st<-35&&(st+=70),this.precipPos[G*3]=O,this.precipPos[G*3+1]=K,this.precipPos[G*3+2]=st}this.precip.position.set(q,k-14,it),this.precip.geometry.attributes.position.needsUpdate=!0}}nightFactor(){return this.sunStrength}}new bt;const Dr=new te,Mc=new ti,Sc=new En,yc=new U,zg=new U(1,1,1);function Zi(r,t=.46){const e=new On(Lg,oe.wheel,Math.max(1,r.length));e.instanceMatrix.setUsage(qi),e.userData.data=r,e.userData.radius=t,e.castShadow=!1;for(let n=0;n<r.length;n++){const i=r[n];Dr.makeTranslation(i.x,i.y,i.z),e.setMatrixAt(n,Dr)}return e.count=r.length,e.instanceMatrix.needsUpdate=!0,e}function ln(r,t,e,n=.76,i=.46){for(const s of e)r.push({x:-n,y:i,z:t+s,radius:i}),r.push({x:n,y:i,z:t+s,radius:i})}function Wr(r,t,e=16773828){const n=[];for(const i of t){const s=new Ft({color:16775654,emissive:e,emissiveIntensity:3.2,roughness:.3}),a=new Pt(new Xe(i.r||.15,i.r||.15,.09,12),s);a.rotation.x=Math.PI/2,a.position.set(i.x,i.y,i.z),r.add(a),n.push(s)}return n}function kg(r,t){for(const e of t){const n=new Ft({color:3343621,emissive:16715792,emissiveIntensity:.35}),i=new Pt(new Xe(.09,.09,.07,10),n);i.rotation.x=Math.PI/2,i.position.set(e.x,e.y,e.z),r.add(i)}}function As(r,t,e=3.1,n=1.12){r.cyl(.24,.24,.34,12,-.86,n,t,3159098,Math.PI/2,0,0),r.cyl(.24,.24,.34,12,.86,n,t,3159098,Math.PI/2,0,0),r.box(.3,.28,.6,0,.92,t+Math.sign(t)*.1,1974822),r.box(e*.82,.14,.2,0,.62,t,1711650)}function mi(r,t,e,n,i,s,a=2830647){r.box(.035,s,i,t,e,n,a);const o=Math.floor(i/.16);for(let c=0;c<o;c++){const l=n-i/2+.08+c*.16;r.box(.045,s*.82,.045,t+Math.sign(t)*.012,e,l,4870746)}}function Gg(r,t,e,n=3.55,i=3.1,s=0){const a=i*.37;for(const o of[-1,1])t.box(a,.82,.05,o*(a*.56),n,e,727074,s,0,0);for(const o of[-1,1])r.box(.035,.035,.8,o*(a*.5),n-.36,e+.03,1316892,0,o*.5,0)}const ui={grey:10133928,red:14032682,roof:5528161,roofDark:3817285,dark:2040616};function Nh(r,t,e,n=1909030,i=.76,s=.46,a=.84){const o=e[e.length-1]-e[0];for(const c of[-1,1]){r.box(.2,.3,o+1.9,c*1.02,a+.06,t,n),r.box(.12,.14,o+1.6,c*1.1,a-.12,t,3422527);for(const l of e)r.box(.3,.44,.5,c*1.02,s+.18,t+l,2501425),r.cyl(.11,.11,.36,8,c*1.02,s+.52,t+l,5331040,0,0,0);r.box(.08,.5,.44,c*1.14,a+.18,t,3488320)}r.box(1.42,.25,1.7,0,.58,t,1580064),r.box(1.9,.14,.6,0,a+.24,t,n)}function Nr(r,t,e,n,i,s){return t.position.set(e*n,i,s),t.rotation.y=e*Math.PI/2,r.add(t),t}function bc(r){const t=new Jt,e=new he,n=new he,i=new Jt,s=r&&r.body&&r.body!==ui.red&&r.body!==11541026?r.body:ui.grey,a=r&&r.accent&&r.accent!==16777215?r.accent:ui.red,o=20,c=o/2,l=3.16,h=l/2,u=1.12,d=he.bodySection(l,u,3.42,4.2),f=[{z:-c,sx:.82,sy:.87,dy:-.02},{z:-c+.22,sx:.92,sy:.95},{z:-c+.62,sx:.98,sy:.995},{z:-c+1.35,sx:1,sy:1},{z:-6.4,sx:1,sy:1},{z:-3.2,sx:1,sy:1},{z:0,sx:1,sy:1},{z:3.2,sx:1,sy:1},{z:6.4,sx:1,sy:1},{z:c-1.35,sx:1,sy:1},{z:c-.62,sx:.98,sy:.995},{z:c-.22,sx:.92,sy:.95},{z:c,sx:.82,sy:.87,dy:-.02}],m=(x,M,A)=>{const C=Math.abs(A);return M>3.94&&C<c-1.4?ui.roof:C>c-.75&&M>1.9||M>2.2&&M<2.7||M>3.6&&M<3.74&&C>c-7.6&&C<c-1.1?a:M<1.45?ui.dark:s};e.loft(d,f,m,u),e.box(l-.24,.4,o-1.6,0,.94,0,2106409),e.box(2.2,.52,3.6,0,.78,-1.6,2764597),e.box(1.9,.42,2.2,0,.76,2.2,2764597);for(const x of[-1,1])e.box(.42,.5,2.6,x*1.02,.74,-3.9,2501424),e.box(.34,.34,1.5,x*.98,.72,.4,3159612);e.cyl(.3,.3,1.5,10,0,.68,4.4,3817542,0,0,Math.PI/2),e.cyl(.28,.28,1.4,10,0,.68,-4.6,3817542,0,0,Math.PI/2);for(const x of[-1,1]){for(const M of[1.62,1.84,2.94,3.2])e.box(.028,.1,o-3.6,x*(h+.006),M,0,9081240);mi(e,x*(h+.012),3.06,-3.7,2.9,.56,5067867),mi(e,x*(h+.012),3.06,3.7,2.9,.56,5067867),mi(e,x*(h+.012),1.9,0,1.6,.34,5067867);for(const M of[c-2.35,-c+2.35])e.box(.05,.86,1.12,x*(h-.01),3.26,M,1843494),n.box(.05,.7,.96,x*(h+.012),3.26,M,727588);for(const M of[-1,1]){const A=M*(c-3.6);e.box(.035,2.25,.07,x*(h+.008),2.48,A-.55,5002074),e.box(.035,2.25,.07,x*(h+.008),2.48,A+.55,5002074),e.box(.035,.07,1.1,x*(h+.008),3.6,A,5002074),e.box(.05,.07,.28,x*(h+.03),2.5,A+M*.32,13159890),e.box(.5,.07,.95,x*(h-.28),1,A,2830390);for(const C of[-.62,.62])e.cyl(.025,.025,1.9,6,x*(h+.07),2.5,A+C,12041668)}Nr(i,Dh(2.3),x,h+.02,2.78,2.7),Nr(i,Ih("ЭП20-002",{color:"#e9edf0",font:"italic 900 96px Arial",size:1.5}),x,h+.02,3.3,-4.2)}for(const x of[-1,1]){const M=x*c;e.box(2.36,.86,.07,0,3.18,M+x*.035,1448736);for(const A of[-.58,.58])n.box(1.08,.72,.05,A,3.2,M+x*.075,661538,-.12*x,0,0);e.box(.075,.82,.09,0,3.2,M+x*.08,1448736);for(const A of[-.7,.7])e.box(.035,.72,.035,A,2.95,M+x*.12,1053720,0,0,A>0?.5:-.5);e.box(2.28,.56,.08,0,1.98,M+x*.035,1711908),e.box(2,.06,.1,0,2.3,M+x*.05,3356991),e.box(.7,.14,.12,0,3.82,M-x*.14,1711908),e.box(l*.86,.28,.26,0,.98,M+x*.04,2237995),As(e,M+x*.13,l*.86,1.08),e.box(.34,.32,.72,0,.82,M+x*.26,1777443),e.box(.5,.16,.2,0,.82,M+x*.56,2237995);for(const A of[-.38,.38])e.cyl(.05,.05,.55,6,A,.98,M+x*.24,1119255,.5,0,0);e.box(.72,.16,.03,0,2.46,M+x*.085,15001836)}e.box(1.5,.14,o-4.4,0,4.22,0,ui.roofDark),e.box(1.15,.3,2,0,4.38,0,4212301),e.box(1.05,.26,1.6,0,4.36,1.75,4212301),e.box(1.05,.24,1.5,0,4.35,-1.7,4212301);for(const x of[-4.3,-2.6,2.5,4.2])for(const M of[-1,1])e.cyl(.075,.1,.3,8,M*1.02,4.32,x,7035723);for(const x of[-1,1])e.cyl(.08,.12,.42,8,x*.62,4.24,6.7,3554370,Math.PI/2,0,0),e.cyl(.08,.12,.42,8,x*.62,4.24,-6.7,3554370,Math.PI/2,0,0);for(const x of[6.15,-6.15])Nh(e,x,[-1.9,0,1.9]);const _=[];ln(_,6.15,[-1.9,0,1.9]),ln(_,-6.15,[-1.9,0,1.9]);const g=e.build(oe.body),p=n.build(oe.glass);t.add(g,p,i);const v=Zi(_);t.add(v);const T=bs(3093819,1.12);T.position.set(0,4.28,-3.4);const S=bs(3093819,1.12);S.position.set(0,4.28,3.4),t.add(T,S);const y=Wr(t,[{x:-.86,y:1.98,z:c+.085,r:.145},{x:.86,y:1.98,z:c+.085,r:.145},{x:0,y:3.82,z:c-.07,r:.09}],16773840);kg(t,[{x:-.86,y:1.98,z:-c-.085},{x:.86,y:1.98,z:-c-.085}]);for(const x of[-1,1]){const M=new Pt(new ae(.5,.035,.05),new Ft({color:16777215,emissive:16054527,emissiveIntensity:1.4,roughness:.3}));M.position.set(x*.86,2.17,c+.085),t.add(M)}const E=new kr(16773583,0,460,.42,.55,1.2);return E.position.set(0,3.4,c-.5),E.target.position.set(0,.4,c+90),t.add(E,E.target),t.userData={length:o,wheels:v,pantographs:[T,S],headLights:y,tailLights:[],spotLights:[E],cabZ:c-2.2,cabType:"ep1m",axles:6,mass:129e3,power:7200,maxSpeed:160,bodyMesh:g,glassMesh:p,decals:i},t}function wc(r,t=!1){const e=new Jt,n=new he,i=new he,s=r.body,a=r.accent,o=3.12,c=16.2,l=c/2,h=[[-l,1.05],[-l,3.5],[-l+.3,3.98],[-l+.8,4.28],[l-.8,4.28],[l-.3,3.98],[l,3.5],[l,1.05]];n.profile(h,o,s),n.box(o-.1,.55,c-1.2,0,.9,0,2106666);for(const p of[-1,1])n.box(.035,.34,c-.4,p*(o/2+.012),2.62,0,a),n.box(.03,.08,c-.4,p*(o/2+.014),2.4,0,2764596);n.box(2.3,.09,c-1.4,0,4.31,0,6252141),n.box(1,.36,2.6,0,4.5,-3.2,3554370),n.box(1,.3,2,0,4.47,2.9,3554370);for(const p of[-5.2,-2,1.2,4.2])n.box(.14,.5,.14,-1.2,4.45,p,7035723),n.box(.14,.5,.14,1.2,4.45,p,7035723);for(const p of[-1,1])mi(n,p*(o/2+.01),3.25,-2.2,4.2,.8),mi(n,p*(o/2+.01),2,-1,3.2,.5),i.box(.03,.7,1.1,p*(o/2+.012),3.42,l-2.1,727074),n.box(.05,.95,1.35,p*(o/2+.005),3.42,l-2.1,1843494),n.box(.5,.06,.9,p*(o/2-.18),1.05,l-1.4,2764596);Gg(n,i,l+.01,3.5,o,-.04),n.box(2.1,.5,.06,0,1.9,l+.02,1711650),As(n,l+.12,o),n.box(.5,.35,.6,0,1.05,-l-.15,2764596),n.box(.9,.16,.3,0,.7,-l-.2,1711650),jn(n,5,.46,[-1.9,0,1.9],2040873),jn(n,-5,.46,[-1.9,0,1.9],2040873);const u=n.build(oe.body),d=i.build(oe.glass);e.add(u),e.add(d);const f=[];ln(f,5,[-1.9,0,1.9]),ln(f,-5,[-1.9,0,1.9]);const m=Zi(f);e.add(m);const _=bs(2830390,1.05);_.position.set(0,4.35,1.2),e.add(_);const g=Wr(e,[{x:-.9,y:1.92,z:l+.05,r:.15},{x:.9,y:1.92,z:l+.05,r:.15},{x:0,y:4.02,z:l+.05,r:.12}]);return e.userData={length:c,wheels:m,pantographs:[_],headLights:g,cabZ:l-1.85,bodyMesh:u,glassMesh:d},e}function Hg(r){const t=new Jt,e=wc(r,!1);e.position.set(0,0,8.55);const n=wc(r,!0);n.position.set(0,0,-8.55),n.rotation.y=Math.PI,t.add(e,n);const i=new Pt(new ae(.7,.3,1.2),oe.steel);i.position.set(0,1,0),t.add(i);const s=new kr(16773583,0,380,.45,.55,1.2);return s.position.set(0,3.9,16.3),s.target.position.set(0,.4,80),t.add(s),t.add(s.target),t.userData={length:33.8,wheels:[e.userData.wheels,n.userData.wheels],pantographs:[...e.userData.pantographs,...n.userData.pantographs],headLights:[...e.userData.headLights],spotLights:[s],cabZ:8.55+e.userData.cabZ,cabType:"vl80",axles:12,mass:184e3,power:6520,maxSpeed:110,bodyMesh:e.userData.bodyMesh,glassMesh:e.userData.glassMesh},t}function Ec(r,t=!1){const e=new Jt,n=new he,i=new he,s=r.body,a=r.accent,o=3.14,c=17,l=c/2,h=[[-l,1.05],[-l,3.55],[-l+.28,4.02],[-l+.75,4.3],[l-1.25,4.3],[l-.45,4.14],[l-.05,3.6],[l,2.9],[l,1.05]];n.profile(h,o,s),n.box(o-.08,.55,c-1.2,0,.9,0,2106666);for(const p of[-1,1])n.box(.04,.26,c-.5,p*(o/2+.014),2.6,0,a),n.box(.035,.06,c-.5,p*(o/2+.016),2.42,0,1975080),i.box(.05,.9,2.4,p*(o/2+.016),3.5,l-2,463386),mi(n,p*(o/2+.01),3.28,-2,4,.78,3356992),mi(n,p*(o/2+.01),2,-1,3,.48,3356992),n.box(.5,.06,.9,p*(o/2-.18),1.05,l-1.6,2764596);i.box(2.72,.98,.06,0,3.56,l+.01,463386,-.14,0,0),n.box(2.9,.1,.2,0,4.1,l-.28,2106666),n.box(2.5,.35,.1,0,2.55,l+.02,2106666),n.box(2.9,.14,.12,0,3.02,l+.02,2106666);for(const p of[-1,1])n.box(.7,.12,.06,p*.75,2.05,l+.02,2764596),n.box(.7,.1,.06,p*.75,3.86,l-.2,2764596);As(n,l+.12,o),n.box(.5,.35,.6,0,1.05,-l-.15,2764596),jn(n,5.4,.48,[-1.95,0,1.95],2040873),jn(n,-5.4,.48,[-1.95,0,1.95],2040873);const u=n.build(oe.body),d=i.build(oe.glass);e.add(u,d);const f=[];ln(f,5.4,[-1.95,0,1.95],.76,.48),ln(f,-5.4,[-1.95,0,1.95],.76,.48);const m=Zi(f,.48);e.add(m);const _=bs(3422784,1.1);_.position.set(0,4.34,2),e.add(_);const g=Wr(e,[{x:-.75,y:2.05,z:l+.06,r:.1},{x:.75,y:2.05,z:l+.06,r:.1}],15922943);return e.userData={length:c,wheels:m,pantographs:[_],headLights:g,cabZ:l-2.2,bodyMesh:u,glassMesh:d},e}function Vg(r){const t=new Jt,e=Ec(r,!1);e.position.set(0,0,8.9);const n=Ec(r,!0);n.position.set(0,0,-8.9),n.rotation.y=Math.PI,t.add(e,n);const i=new Pt(new ae(.75,.32,1.4),oe.steel);i.position.set(0,1,0),t.add(i);const s=new kr(15266559,0,420,.42,.5,1.2);return s.position.set(0,3.5,17),s.target.position.set(0,.4,85),t.add(s,s.target),t.userData={length:35,wheels:[e.userData.wheels,n.userData.wheels],pantographs:[...e.userData.pantographs,...n.userData.pantographs],headLights:[...e.userData.headLights],spotLights:[s],cabZ:8.9+e.userData.cabZ,cabType:"es5k",axles:12,mass:192e3,power:6560,maxSpeed:120,bodyMesh:e.userData.bodyMesh,glassMesh:e.userData.glassMesh},t}function Wg(r,t){const e=new Jt,n=new he,i=new he,s=new Jt,a={plackart:{L:24.5,win:9,doors:[-10.3,10.3],kind:"std"},coupe:{L:24.5,win:9,doors:[-10.3,10.3],kind:"std"},sv:{L:24.5,win:8,doors:[-10.3,10.3],kind:"std"},double:{L:26,win:10,doors:[-10.7,10.7],kind:"double"},restaurant:{L:24.5,win:6,doors:[-10.3,10.3],kind:"restaurant"},baggage:{L:24.5,win:3,doors:[-10.3,10.3],kind:"baggage"}}[r]||{L:24.5,win:9,doors:[-10.3,10.3],kind:"std"},o=a.L,c=o/2,l=3.1,h=l/2,u=1.05,d=10002342,f=ui.red,m=he.bodySection(l,u,3.56,4.3),_=[{z:-c,sx:.92,sy:.95},{z:-c+.28,sx:.98,sy:.988},{z:-c+.72,sx:1,sy:1},{z:c-.72,sx:1,sy:1},{z:c-.28,sx:.98,sy:.988},{z:c,sx:.92,sy:.95}],g=(y,E,x)=>{const M=Math.abs(x);if(E>4.1)return 5922919;if(M>c-.62&&E>1.5)return f;if(a.kind==="double"){if(E>2.78&&E<3.02||E>4.02&&E<4.12)return f}else if(E>2.88&&E<3.22)return f;return E>3.98&&E<4.07&&M<c-.72?f:E<1.42?2501424:d};n.loft(m,_,g,u),n.box(l-.3,.44,o-1.4,0,.9,0,2106409),n.box(2.1,.55,3.4,0,.72,-2.2,2830389),n.box(1.8,.45,2.2,0,.7,1.9,2830389),n.cyl(.28,.28,1.6,10,1.05,.64,4.2,3422784,0,0,0),n.box(.9,.42,1.8,-.9,.68,4.3,3159612);for(const y of[-1,1]){for(const M of[1.58,1.78,2.58])n.box(.024,.09,o-2,y*(h+.004),M,0,8686482);const E=-c+2.1,x=c-2.1;if(a.kind==="double")for(let M=0;M<a.win;M++){const A=E+.5+M*((x-E-1)/(a.win-1));for(const C of[3.66,2.24])n.box(.05,.7,.98,y*(h-.012),C,A,3028026),i.box(.045,.58,.86,y*(h+.014),C,A,661024)}else if(a.kind==="restaurant")for(let M=0;M<a.win;M++){const A=-c+3.3+M*((o-6.6)/(a.win-1));n.box(.05,1.04,1.72,y*(h-.012),3.4,A,3028026),i.box(.045,.9,1.58,y*(h+.014),3.4,A,661024)}else if(a.kind==="baggage")for(let M=0;M<a.win;M++){const A=-3.2+M*3.2;n.box(.05,.72,1.1,y*(h-.012),3.62,A,3028026),i.box(.045,.58,.96,y*(h+.014),3.62,A,661024)}else for(let M=0;M<a.win;M++){const A=-c+3+M*((o-6)/Math.max(1,a.win-1));n.box(.05,.78,1.14,y*(h-.012),3.62,A,3028026),i.box(.045,.64,1,y*(h+.014),3.62,A,661024)}for(const M of a.doors)n.box(.06,2.3,1.2,y*(h+.004),2.42,M,8686482),n.box(.075,2.36,.07,y*(h+.008),2.42,M-.63,4870488),n.box(.075,2.36,.07,y*(h+.008),2.42,M+.63,4870488),n.box(.075,.07,1.33,y*(h+.008),3.6,M,4870488),n.box(.085,.7,.78,y*(h+.01),3.24,M,3028026),i.box(.08,.56,.64,y*(h+.016),3.24,M,661024),n.box(.08,.07,.26,y*(h+.03),2.45,M+(M>0?-.42:.42),13159890),n.box(.55,.08,1.16,y*(h-.34),1,M,2567217),n.box(.03,.24,1.16,y*(h+.045),1.66,M,f);Nr(s,Dh(1.55),y,h+.018,2.24,-5.8),Nr(s,Ih("001",{color:"#f0f2f4",font:"bold 150px Arial",size:.8,italic:0}),y,h+.018,1.72,c-3.4)}for(const y of[-1,1]){const E=y*c;n.box(1.55,2.45,.5,0,2.5,E+y*.16,1777443);for(let x=0;x<4;x++)n.box(1.62,2.5,.08,0,2.5,E+y*(.02+x*.12),2764853);n.box(1.9,.34,.3,0,.94,E-y*.04,2106409),As(n,E+y*.1,l*.84,1.06),n.box(.32,.3,.55,0,.78,E+y*.22,1711650),n.box(2.2,.34,.05,0,3.05,E+y*.014,f)}n.box(1.6,.16,o-3.4,0,4.3,0,5002074),n.box(1.15,.34,2.4,0,4.46,-3.6,6975864),n.box(1.05,.3,1.8,0,4.44,3.1,6975864),n.cyl(.16,.16,.22,10,0,4.46,0,4870488);for(const y of[-6.2,6.2])n.box(.8,.12,.8,0,4.32,y,4409937);for(const y of[c-3.5,-c+3.5])Nh(n,y,[-1.25,1.25],2237995,.76,.46,.82);const p=[];ln(p,c-3.5,[-1.25,1.25]),ln(p,-c+3.5,[-1.25,1.25]);const v=n.build(oe.body),T=i.build(oe.glass);e.add(v,T,s);const S=Zi(p);return e.add(S),e.userData={length:o,wheels:S,pantographs:[],doors:[],type:r,bodyMesh:v,glassMesh:T,decals:s},e}function Xg(r){const t=new Jt,e=new he,n=new he,i=3;let s=13.9;const a=4.6,o=u=>{e.box(i-.2,.35,u-.6,0,.95,0,2369580),jn(e,a,.46,[-.95,.95],1975079),jn(e,-a,.46,[-.95,.95],1975079)};if(r==="gondola"){s=13.9,o(s),e.box(i,2.4,s-.5,0,2.2,0,6048314),e.box(i-.1,.12,s-.6,0,1.02,0,3813157);for(let d=0;d<12;d++){const f=-s/2+.6+d*((s-1.2)/11);for(const m of[-1,1])e.box(.08,2.2,.16,m*(i/2+.02),2.2,f,4864556)}e.box(i-.2,.16,s-.7,0,3.35,0,2763304)}else if(r==="tank"){s=12,o(s),e.cyl(1.45,1.45,s-.6,16,0,2.45,0,9146518,Math.PI/2,0,0),e.cyl(.55,.55,.4,10,0,3.85,0,7304571),e.cyl(.22,.22,.5,8,0,4.15,0,5593696);for(const d of[-3.6,3.6])e.box(2.4,.5,.5,0,1.15,d,2764339);e.box(.6,.14,s-1.2,0,3,0,7172985);for(const d of[-1,1])e.cyl(.03,.03,2,5,d*1.1,2.2,s/2-.5,4870230)}else if(r==="platform"||r==="container")if(s=13.9,o(s),e.box(i,.28,s-.4,0,1.28,0,4866104),e.box(i-.2,.1,s-.6,0,1.16,0,3813931),r==="container"){const u=[11553338,3107727,4160074,12618286];for(let d=0;d<3;d++){const f=-4.4+d*4.4;e.box(2.5,2.5,4.1,0,2.6,f,u[d%u.length]),e.box(2.54,.08,4.14,0,3.85,f,2764596);for(let m=0;m<5;m++)e.box(2.56,2.4,.04,0,2.6,f-2+m*1,0)}}else e.box(2.6,.3,8,0,1.55,0,5917242);else if(r==="timber"){s=13.9,o(s),e.box(i,.3,s-.4,0,1.3,0,4866104);for(const u of[-1,1])e.box(.12,1.6,s-.6,u*(i/2-.1),2.2,0,3813416);for(let u=0;u<3;u++)for(let d=0;d<5;d++){const f=-s/2+1.2+d*((s-2.4)/4);e.cyl(.22,.22,12,7,-.75+u*.5,1.65+u*.42,f,9071176,Math.PI/2,0,0)}}else if(r==="boxcar"){s=14.2,o(s),e.box(i,2.8,s-.5,0,2.4,0,6965818),e.box(i-.05,.12,s-.6,0,3.82,0,3813416);for(const u of[-1,1])e.box(.06,2.5,3.2,u*(i/2+.02),2.35,0,5914418),e.box(.06,.08,3,u*(i/2+.03),2.35,0,9071189)}const c=e.build(oe.body);t.add(c),n.geos.length&&t.add(n.build(oe.glass));const l=[];ln(l,a,[-.95,.95]),ln(l,-a,[-.95,.95]);const h=Zi(l);return t.add(h),t.userData={length:s,wheels:h,pantographs:[],type:r},t}function Mr(r,t){const e=new Jt,n=new he,i=new he,s=t.body,a=t.accent,o=24.5,c=o/2,l=3.08,h=r==="head",u=r==="motor",d=h?[[-c,1],[-c,3.6],[-c+.25,4],[-c+.9,4.2],[c-2.2,4.2],[c-1,4.1],[c-.25,3.75],[c,2.75],[c,1]]:[[-c,1],[-c,3.6],[-c+.25,4],[-c+.9,4.2],[c-.9,4.2],[c-.25,4],[c,3.6],[c,1]];n.profile(d,l,s),n.box(l-.1,.5,o-1,0,.86,0,2304045);for(const S of[-1,1])n.box(.04,.22,o-.4,S*(l/2+.014),2.38,0,a),n.box(.035,.07,o-.4,S*(l/2+.016),2.2,0,3027768);for(const S of[-1,1]){for(let y=0;y<8;y++){const E=-c+3+y*((o-6.2)/7);i.box(.035,.78,1.2,S*(l/2+.016),3.42,E,661024),n.box(.05,.94,1.36,S*(l/2+.004),3.42,E,2567218)}for(const y of[-c+2,c-2])n.box(.06,2.3,1.4,S*(l/2+.01),2.2,y,2896183),i.box(.04,.62,1,S*(l/2+.02),3.25,y,661024),n.box(.07,.1,.3,S*(l/2+.03),2.2,y+.45,12173511)}if(h){i.box(2.5,.95,.06,0,3.5,c-.2,529437,-.28,0,0),n.box(2.7,.1,.3,0,4.06,c-.55,2238252),n.box(2.4,.32,.1,0,2.78,c+.01,2238252),n.box(1.5,.26,.08,0,3.98,c-.64,1053720);for(const S of[-1,1])n.box(.55,.12,.08,S*.75,2.05,c+.02,1711650);As(n,c+.1,l)}n.box(1.1,2.1,.4,0,2.4,-c-.1,1711650),n.box(1.9,.12,o-3,0,4.22,0,7304571),n.box(.9,.3,2,0,4.32,-3,5528160),u&&n.box(1,.28,2,0,4.31,3,5528160),jn(n,c-4.2,.46,[-1.3,1.3],2238252),jn(n,-c+4.2,.46,[-1.3,1.3],2238252);const f=n.build(oe.body),m=i.build(oe.glass);e.add(f,m);const _=[];for(const S of[-1,1])for(const y of[-c+2,c-2]){const E=new he;E.box(.07,2.24,1.34,0,0,0,2896183),E.box(.02,.6,.95,S*.045,.92,0,529437),E.box(.03,.05,.26,S*.05,-.02,.38,12173511);const x=E.build(oe.body);x.position.set(S*(l/2+.035),2.18,y),e.add(x),_.push({mesh:x,baseZ:y,dir:y>0?1:-1})}const g=[];ln(g,c-4.2,[-1.3,1.3]),ln(g,-c+4.2,[-1.3,1.3]);const p=Zi(g);e.add(p);let v=null;if(u&&(v=bs(3159612,1),v.position.set(0,4.25,3),e.add(v)),h){const S=new kr(16773583,0,360,.44,.55,1.2);S.position.set(0,3.6,c-.2),S.target.position.set(0,.4,c+70),e.add(S,S.target),e.userData.spotLights=[S]}let T=[];return h&&(T=Wr(e,[{x:-.8,y:2.05,z:c+.06,r:.12},{x:.8,y:2.05,z:c+.06,r:.12}])),e.userData={length:o,wheels:p,pantographs:v?[v]:[],cabZ:c-2.2,cabType:h?"ed9m":null,axles:4,type:r,doors:_,headLights:T,bodyMesh:f,glassMesh:m},e}function Uh(r,t){switch(r){case"ep1m":return bc(t);case"vl80":return Hg(t);case"es5k":return Vg(t);case"ed9m":return Mr("head",t);default:return bc(t)}}function Fh(r,t){return r==="head"?Mr("head",t):r==="motor"?Mr("motor",t):r==="trailer"?Mr("trailer",t):["plackart","coupe","sv","double","restaurant","baggage"].includes(r)?Wg(r):Xg(r)}function Ta(r,t,e=!1){const n=r.userData;for(const i of n.headLights||[])i.emissiveIntensity=t?e?5:2.6:0;for(const i of n.spotLights||[]){const s=!!(t&&e);i.visible=s,i.intensity=s?2.2:0}}function Tc(r,t){const e=r.userData.data;if(!(!e||!e.length)){Sc.set(t,0,0),Mc.setFromEuler(Sc);for(let n=0;n<e.length;n++){const i=e[n];yc.set(i.x,i.y,i.z),Dr.compose(yc,Mc,zg),r.setMatrixAt(n,Dr)}r.instanceMatrix.needsUpdate=!0}}function Oh(r,t){const e=r.userData.wheels;if(e){if(e.isInstancedMesh)Tc(e,t);else if(Array.isArray(e))for(const n of e)n.isInstancedMesh?Tc(n,t):n&&n.userData&&Oh(n,t)}}const hr=160;function qg(r,t,e,n="#e8eef4",i="#e01f2d"){const s=document.createElement("canvas");s.width=s.height=hr;const a=s.getContext("2d"),o=new yi(s);o.colorSpace=Ce,o.anisotropy=4;const c=new on({map:o,transparent:!1}),l=new Pt(new ws(.135,24),c);let h=null;function u(d){if(d=Math.max(0,Math.min(t,d)),h!==null&&Math.abs(d-h)<t*.002)return;h=d;const f=hr/2,m=f-12;a.clearRect(0,0,hr,hr),a.fillStyle="#0c1116",a.beginPath(),a.arc(f,f,m+9,0,Math.PI*2),a.fill(),a.strokeStyle="#39424c",a.lineWidth=3,a.stroke(),a.beginPath(),a.arc(f,f,m,0,Math.PI*2),a.fillStyle="#12181f",a.fill();for(let g=0;g<=10;g++){const p=Math.PI*.75+g/10*Math.PI*1.5,v=g%5===0?m-18:m-11;a.strokeStyle=g>=8?i:"#9aa5b0",a.lineWidth=g%5===0?4:2,a.beginPath(),a.moveTo(f+Math.cos(p)*v,f+Math.sin(p)*v),a.lineTo(f+Math.cos(p)*(m-2),f+Math.sin(p)*(m-2)),a.stroke()}a.fillStyle="#c9d3dc",a.font="bold 14px Arial",a.textAlign="center",a.textBaseline="middle";for(let g=2;g<=8;g+=2){const p=Math.PI*.75+g/10*Math.PI*1.5;a.fillText(String(Math.round(t*g/10)),f+Math.cos(p)*(m-32),f+Math.sin(p)*(m-32))}const _=Math.PI*.75+d/t*Math.PI*1.5;a.strokeStyle="#ff5a4a",a.lineWidth=3,a.shadowColor="#ff5a4a",a.shadowBlur=8,a.beginPath(),a.moveTo(f-Math.cos(_)*8,f-Math.sin(_)*8),a.lineTo(f+Math.cos(_)*(m-22),f+Math.sin(_)*(m-22)),a.stroke(),a.shadowBlur=0,a.beginPath(),a.arc(f,f,7,0,Math.PI*2),a.fillStyle="#d8e0e8",a.fill(),a.fillStyle=n,a.font="bold 12px Arial",a.fillText(r,f,f+26),a.fillStyle="#f2c65a",a.font="bold 19px Arial",a.fillText(String(Math.round(d)),f,f+46),a.fillStyle="#7b8794",a.font="bold 10px Arial",a.fillText(e,f,f+61),o.needsUpdate=!0}return u(0),{mesh:l,draw:u}}function Aa(r=512,t=256){const e=document.createElement("canvas");e.width=r,e.height=t;const n=e.getContext("2d"),i=new yi(e);i.colorSpace=Ce;const s=new on({map:i}),a=new Pt(new Oe(.56,.28),s);let o="";function c(l){const h=JSON.stringify(l);h!==o&&(o=h,n.fillStyle="#050b10",n.fillRect(0,0,r,t),n.strokeStyle="#1e3b4a",n.lineWidth=3,n.strokeRect(3,3,r-6,t-6),n.fillStyle="#7fd7ff",n.font="bold 22px monospace",n.fillText("МАШИНИСТ · "+(l.loco||""),22,38),n.fillStyle="#dff3ff",n.font="bold 78px monospace",n.fillText(String(Math.round(l.speed||0)).padStart(3," "),22,128),n.fillStyle="#7fd7ff",n.font="bold 20px monospace",n.fillText("км/ч",200,124),n.font="18px monospace",n.fillStyle=l.signal==="red"?"#ff5a5a":l.signal==="yellow"?"#ffc94a":"#5aff9a",n.fillText("СИГНАЛ: "+(l.signal==="red"?"КРАСНЫЙ":l.signal==="yellow"?"ЖЁЛТЫЙ":"ЗЕЛЁНЫЙ"),300,58),n.fillStyle="#9fb4c4",n.fillText("СЛЕД.: "+(l.next||"—"),22,178),n.fillText("ДО СТ.: "+(l.dist||"—"),22,208),n.fillStyle="#f2c65a",n.fillText("ТЯГА "+Math.round((l.throttle||0)*100)+"%",300,178),n.fillText("ТОРМ "+Math.round((l.brake||0)*100)+"%",300,208),n.fillStyle="#55707f",n.font="16px monospace",n.fillText(l.clock||"",22,238),n.textAlign="right",n.fillText(l.km||"",r-22,238),n.textAlign="left",i.needsUpdate=!0)}return{mesh:a,draw:c}}function Yg(r,t=256,e=64,n="#e8eef4",i="transparent"){const s=document.createElement("canvas");s.width=t,s.height=e;const a=s.getContext("2d");i!=="transparent"&&(a.fillStyle=i,a.fillRect(0,0,t,e)),a.fillStyle=n,a.font=`bold ${Math.floor(e*.55)}px Arial`,a.textAlign="center",a.textBaseline="middle",a.fillText(r,t/2,e/2);const o=new yi(s);return o.colorSpace=Ce,o}const Ac={ep1m:{wall:3813162,console:2367003,dash:3156004,floor:2038553,seat:3154718,trim:6181443,lever:14275268},vl80:{wall:9408641,console:3422512,dash:4474427,floor:2829094,seat:4864556,trim:9078388,lever:14735560},es5k:{wall:3949129,console:2238252,dash:2764854,floor:1843236,seat:2764856,trim:5923693,lever:14212578},ed9m:{wall:8420724,console:3093560,dash:3817541,floor:2369322,seat:3814448,trim:8486515,lever:14212578}};function Kg(r="ep1m",t=null){const e=Ac[r]||Ac.ep1m,n=new Jt,i=new he,s=new he,a=[],o=[],c=[],l=2.94,h=2.06,u=4.24,d=1.82,f=-1.55;i.box(l,.12,d-f,0,h,(d+f)/2,e.floor),i.box(l,.1,d-f,0,u,(d+f)/2,e.wall),i.box(l+.1,.5,.16,0,2.4,d,e.wall),i.box(l+.1,.14,.16,0,4.12,d,2761760),i.box(l,2.2,.14,0,3.2,f,e.wall),i.box(.9,1.9,.05,.7,3.05,f+.06,1843236);for(const Z of[-1,1]){const nt=Z*l/2;i.box(.16,.98,d-f,nt,2.55,(d+f)/2,e.wall),i.box(.16,.18,d-f,nt,4.15,(d+f)/2,e.wall),i.box(.16,1.02,1.2,nt,3.55,-.95,e.wall),i.box(.16,1.02,.67,nt,3.55,1.485,e.wall);const _t=Z*(l/2+.01);i.box(.06,.07,1.62,_t,4.06,.4,e.trim),i.box(.06,.07,1.62,_t,3.03,.4,e.trim),i.box(.06,1.1,.07,_t,3.55,-.35,e.trim),i.box(.06,1.1,.07,_t,3.55,1.15,e.trim),s.box(.035,.96,1.45,Z*(l/2+.01),3.55,.4,9418956)}i.box(l-.06,.18,.62,0,3.02,d-.35,e.dash),i.box(l-.1,.55,.75,0,2.75,d-.45,e.console),i.box(l-.16,.4,.5,0,2.45,d-.7,e.console),i.box(l-.2,.12,.4,0,2.24,.4,e.dash),i.box(.7,.8,1.1,0,2.5,.55,e.console),i.box(l-.1,.06,.1,0,4.02,d-.02,e.trim),i.box(.05,1,.08,0,3.54,d-.02,1973275);for(const Z of[-1,1])s.box(1.26,.96,.025,Z*.69,3.55,d-.03,9418956);i.box(l-.32,.25,.07,0,3.215,d-.045,1316892),i.box(l-.28,.035,.12,0,3.355,d-.05,856083),i.box(2.3,.035,.2,0,4.035,d-.15,1843236,-.25,0,0);const m=r==="es5k"?[["U КС",4e3,"В"],["I ТЯГИ",1500,"А"],["ТМ",10,"кгс/см²"]]:r==="ed9m"?[["СКОРОСТЬ",160,"км/ч"],["ТМ",10,"кгс/см²"],["U КС",4e3,"В"]]:[["СКОРОСТЬ",160,"км/ч"],["ТМ",10,"кгс/см²"],["РК",12,"кгс/см²"],["I ТЯГИ",1500,"А"],["U КС",4e3,"В"],["U ТЭД",2e3,"В"]],_=m.length,g=.38,p=_>3?.74:.88,v=_>3?[.17,-.51,-.17,.51,.85,-.85]:[.5,0,-.5];if(m.forEach(([Z,nt,_t],$t)=>{const wt=qg(Z,nt,_t);wt.mesh.position.set(g+v[$t],3.22,d-.1),wt.mesh.rotation.y=Math.PI,wt.mesh.scale.setScalar(p),n.add(wt.mesh),o.push(wt)}),r==="es5k"||r==="ed9m"){const Z=Aa();Z.mesh.position.set(1.16,3.25,1.7),Z.mesh.rotation.order="YXZ",Z.mesh.rotation.set(-.22,Math.PI,0),Z.mesh.scale.setScalar(.46),n.add(Z.mesh),c.push(Z);const nt=Aa(512,256);nt.mesh.position.set(-.38,3.25,1.7),nt.mesh.rotation.order="YXZ",nt.mesh.rotation.set(-.22,Math.PI,0),nt.mesh.scale.setScalar(.46),n.add(nt.mesh),c.push(nt)}function T(Z,nt,_t,$t,wt,Ht=.22){const zt=new Jt;zt.position.set(Z,3.11,nt);const Gt=new Pt(new ae(.034,Ht,.034),new Ft({color:10134445,metalness:.8,roughness:.3}));Gt.position.y=Ht/2;const ve=new Pt(new Es(.036,12,10),new Ft({color:_t,metalness:.25,roughness:.4}));ve.position.y=Ht,zt.add(Gt,ve),zt.rotation.x=-.45,n.add(zt);const ue=new Pt(new ae(.15,Ht+.12,.15),new on({visible:!1}));return ue.position.y=Ht/2,zt.add(ue),ue.userData.interactive={action:$t,name:wt,type:"lever"},a.push(ue),{pivot:zt,knob:ve,hit:ue,set(Ie){zt.rotation.x=-.7+Ie*1.1}}}const S=T(1.08,1.48,2829099,"throttle","Контроллер тяги"),y=T(.8,1.48,14170682,"brake","Кран машиниста");S.set(0),y.set(0);const E=new Jt;E.position.set(.5,3.135,1.45);const x=new Pt(new Br(.08,.014,8,20),new Ft({color:3159612,metalness:.8,roughness:.3}));x.rotation.x=Math.PI/2,E.add(x);for(let Z=0;Z<3;Z++){const nt=new Pt(new ae(.016,.012,.15),new Ft({color:5660004}));nt.rotation.y=Z*Math.PI/3,nt.position.y=.012,E.add(nt)}const M=new Pt(new Xe(.022,.022,.03,10),new Ft({color:1843236,metalness:.7,roughness:.35}));E.add(M),n.add(E);const A=new Pt(new Xe(.14,.14,.1,12),new on({visible:!1}));A.position.copy(E.position),n.add(A),A.userData.interactive={action:"reverser",name:"Реверсор",type:"wheel"},a.push(A);const C=[["ФАРА","lights",.24,3.155,1.36,3111498],["ГУДОК","horn",.06,3.155,1.36,11553327],["ДВОРНИКИ","wipers",-.12,3.155,1.36,3103354],["ПАНТОГРАФ","pantograph",.24,3.155,1.54,8022575],["СВЕТ КАБ.","cablight",.06,3.155,1.54,6969914],["РАДИО","radio",-.12,3.155,1.54,4868698]],P={};for(const[Z,nt,_t,$t,wt,Ht]of C){const zt=new Pt(new ae(.16,.05,.1),new Ft({color:Ht,emissive:Ht,emissiveIntensity:.15,roughness:.5,side:He}));zt.position.set(_t,$t,wt),zt.rotation.x=-.55,zt.userData.interactive={action:nt,name:Z,type:"button"},n.add(zt),a.push(zt),P[nt]=zt;const Gt=new Pt(new Oe(.13,.032),new on({map:Yg(Z,128,32,"#ffffff","rgba(0,0,0,0.35)"),transparent:!0,side:He}));Gt.position.set(_t,$t+.023,wt-.014),Gt.rotation.set(-Math.PI/2-.55,0,Math.PI),n.add(Gt)}i.box(.16,.32,.52,-1.36,3.34,.5,2830390),i.box(.02,.12,.34,-1.27,3.36,.5,1714738);const D=Aa(256,128);D.mesh.scale.setScalar(.42),D.mesh.rotation.order="YXZ",D.mesh.rotation.set(0,Math.PI/2,0),D.mesh.position.set(-1.268,3.34,.5),n.add(D.mesh);function z(Z){i.box(.55,.12,.5,Z,2.42,-.3,e.seat),i.box(.55,.6,.12,Z,2.72,-.55,e.seat,-.12,0,0),i.box(.36,.2,.12,Z,3.1,-.6,e.seat,-.12,0,0),i.box(.08,.35,.5,Z,2.22,-.3,2764339)}z(.55),z(-.75);const L=new Ft({color:16774872,emissive:16773312,emissiveIntensity:1.2}),B=new Pt(new ae(.7,.04,.35),L);B.position.set(0,4.19,.1),n.add(B);const q=new gs(16770744,0,5.5,1.6);q.position.set(0,4.1,0),q.visible=!1,n.add(q);const k=new gs(16770758,6,8,1.4);k.position.set(0,4.02,.25),n.add(k);const it=new gs(10471144,2.4,4,1.5);it.position.set(0,3.35,1.2),n.add(it);const G=[];for(const Z of[-1,1]){const nt=new Jt;nt.position.set(Z*.35,3.08,d-.01);const _t=new Pt(new ae(.025,.02,.85),new Ft({color:1185048}));_t.position.z=.42,nt.add(_t);const $t=new Pt(new ae(.02,.06,.7),new Ft({color:658446}));$t.position.set(0,0,.42),nt.add($t),nt.rotation.y=Z*.5,n.add(nt),G.push(nt)}i.box(.1,.24,.1,-1.3,2.95,1.3,1975080),i.cyl(.03,.03,.5,6,-1.32,3.2,1.35,5594211),i.box(.14,.05,.14,-1.32,3.45,1.35,1975080);const O=i.build(oe.matte);n.add(O);const K=s.build(new Ft({color:1714741,roughness:.05,metalness:.6,transparent:!0,opacity:.18,side:He}));n.add(K);const st=new U(.38,3.6,.5);let St=!1,X=0,tt=!1;return{group:n,eye:st,interactables:a,gauges:o,throttle:S,brake:y,buttons:P,radioScreen:D,setWipers(Z){St=Z},setCabLight(Z){tt=Z,L.emissiveIntensity=Z?2.2:.15,q.visible=!!Z,q.intensity=Z?22:0},setButton(Z,nt){const _t=P[Z];_t&&(_t.material.emissiveIntensity=nt?1.6:.15)},setThrottle(Z){S.set(Z)},setBrake(Z){y.set(Z)},setReverser(Z){E.rotation.y=Z*.9},update(Z,nt){X+=nt*(St?4.5:0);const _t=Math.sin(X)*.85;G[0].rotation.y=.55+_t,G[1].rotation.y=-.55-_t;const $t=[Z.speed,Z.brakePipe,Z.mainRes,Z.current,Z.voltage,Z.motorVoltage];o.forEach((Ht,zt)=>Ht.draw($t[zt]??0));const wt={speed:Z.speed,next:Z.next,dist:Z.dist,signal:Z.signal,throttle:Z.throttle,brake:Z.brake,clock:Z.clock,km:Z.km,loco:Z.loco};for(const Ht of c)Ht.draw(wt);D.draw({...wt,loco:"РАДИО"})},get cabLightOn(){return tt}}}const $g=new U;function Zg(r){const t=r.locoKind,e=In[t],n=fi[r.livery]||fi.rzd;let i=r.cars||[];return i.length||(t==="ed9m"?i=["motor","trailer","trailer","motor","head"]:t==="ep1m"?i=["plackart","coupe","coupe","plackart","sv","restaurant","coupe","plackart","plackart","coupe","plackart","plackart"]:i=["gondola","gondola","tank","platform","gondola","boxcar","container","gondola","timber","gondola"]),{locoKind:t,locoDef:e,livery:n,cars:i}}class Bh{constructor(t,e,n={}){this.line=t,this.config=e,this.isPlayer=!!n.isPlayer;const{locoKind:i,locoDef:s,livery:a,cars:o}=Zg(e);this.locoKind=i,this.locoDef=s,this.livery=a,this.carKinds=o,this.dir=e.dir??1,this.s=e.s??0,this.side=n.side??1,this.speed=0,this.throttle=0,this.brake=0,this.brakeApplied=0,this.reverser=1,this.pantograph=1,this.pantographT=1,this.lightsOn=n.lightsOn??!0,this.doorsOpen=0,this.doorsTarget=0,this.wheelAngle=0,this.swayT=Math.random()*10,this.odometer=0,this.cab=null,this.removed=!1,this.group=new Jt,this.group.matrixAutoUpdate=!1,this.cars=[],this.locoGroup=Uh(i,a),this.locoLen=this.locoGroup.userData.length,this.group.add(this.locoGroup),this.cars.push({group:this.locoGroup,len:this.locoLen,flip:!1,offset:0,roll:0,isLoco:!0,index:0});let c=this.locoLen,l=s.mass,h=1;for(const u of o){const d=["plackart","coupe","sv","double","restaurant","baggage"].includes(u),f=Fh(u,d?fi.rzd:a),m=f.userData.length,_=i==="ed9m"&&u==="head";this.group.add(f),this.cars.push({group:f,len:m,flip:_,offset:c,roll:0,isLoco:!1,index:h++,kind:u}),c+=m,l+=u==="head"||u==="motor"||u==="trailer"?44e3:pg[u]?.mass||55e3,(u==="gondola"||u==="tank"||u==="boxcar"||u==="platform"||u==="container"||u==="timber")&&(l+=6e4)}if(this.totalLength=c,this.carCount=o.length,this.mass=l,this.driveAxles=i==="ed9m"?8:s.axles,this.maxSpeed=s.maxSpeed/3.6,this.power=s.power*1e3,this.maxTractive=i==="ep1m"?24e4:i==="ed9m"?18e4:42e4,this.brakeCoef=.105,this.isPlayer){const u=this.locoGroup.userData.cabType||"ep1m";this.cab=Kg(u,a),this.cab.group.position.z=this.locoGroup.userData.cabZ,this.locoGroup.add(this.cab.group),this.cab.setPantographUI?.(this.pantograph)}this.wheelGroups=[this.locoGroup,...this.cars.slice(1).map(u=>u.group)],this.pantographGroups=[];for(const u of this.wheelGroups)u.userData.pantographs&&u.userData.pantographs.length&&this.pantographGroups.push({group:u,pantos:u.userData.pantographs}),Array.isArray(u.userData.wheels);this.pantos=[];for(const u of this.wheelGroups)if(u.userData.pantographs)for(const d of u.userData.pantographs)this.pantos.push(d);Ta(this.locoGroup,this.lightsOn,!1),this.setPantograph(this.pantograph),this._tmpP={}}get speedKmh(){return Math.abs(this.speed)*3.6}updatePhysics(t,e,n,i=!1){const s=Math.abs(this.speed),a=It(this.throttle,0,1),o=It(this.brake,0,1),c=.45+this.totalLength/420,l=.75+this.totalLength/300;this.brakeApplied<o?this.brakeApplied=Math.min(o,this.brakeApplied+t/c):this.brakeApplied=Math.max(o,this.brakeApplied-t/l);let h=0;if(a>.01&&o<.04&&this.cab?.pantographOff!==!0){const T=this.maxTractive*(.35+.65*a),S=this.power*a/Math.max(s,2.2);h=Math.min(T,S)*this.reverser}const u=1.6+.035*s+55e-5*s*s;let d=this.mass*9.81*u/1e3;d+=this.mass*9.81*.004*Math.min(1,n*600);let f=-this.mass*9.81*e;const m=this.brakeApplied*this.mass*9.81*this.brakeCoef;Math.sign(this.speed)||this.reverser;let _=h-d*Math.sign(this.speed||this.reverser)+f;m>0&&Math.abs(this.speed)>.02&&(_-=m*Math.sign(this.speed));const g=(o>.02||i)&&Math.abs(this.speed)<.3;let p=_/this.mass;Math.abs(this.speed)<.05&&Math.abs(h)<d*.9+Math.abs(f)*.95&&o<.02&&(p=0);let v=this.speed+p*t;return Math.sign(v)!==Math.sign(this.speed)&&this.speed!==0&&(o>.02||i||Math.abs(h)<1)&&(v=0),Math.abs(v)>this.maxSpeed&&(v=Math.sign(v)*this.maxSpeed),g&&(v=0),this.speed=v,this.s+=this.dir*this.speed*t,this.s=It(this.s,0,this.line.totalLength),this.odometer+=Math.abs(this.speed)*t,this.tractionForce=h,{traction:h,res:d,gradeF:f,brakeF:m}}setPantograph(t){this.pantograph=t,this._pantoTarget=t}setDoors(t){this.doorsTarget=t?1:0}updateVisual(t,e,n,i=null){const s=this.line;if(this.pantographT!==this._pantoTarget){this.pantographT=ee(this.pantographT,this._pantoTarget,It(t*1.6,0,1));for(const h of this.pantos)h.userData.setRaise(this.pantographT)}this.doorsOpen=ee(this.doorsOpen,this.doorsTarget,It(t*4,0,1));for(const h of this.cars)if(h.group.userData.doors)for(const u of h.group.userData.doors)u.mesh.position.z=u.baseZ+u.dir*this.doorsOpen*1.15;this.wheelAngle+=this.speed*t/.46;for(const h of this.wheelGroups)Oh(h,this.wheelAngle);this._lightsDirty&&(this._lightsDirty=!1,Ta(this.locoGroup,this.lightsOn,n)),this._lightsNight!==n&&this.lightsOn&&(this._lightsNight=n,Ta(this.locoGroup,this.lightsOn,n));const a=this.dir,o=2.05*a*this.side,c=this._tmpP,l=Math.abs(this.speed);this.swayT+=t;for(const h of this.cars){const u=this.s-a*(h.offset+h.len/2),d=s.sample(It(u,0,s.totalLength),c),f=-d.tz,m=d.tx,_=h.group;_.position.set(d.x+f*o,d.y,d.z+m*o);const g=Math.atan2(d.tx*a,d.tz*a);It(-l*l*(d.tx*c.tx+0)*0,-.03,.03);const p=It(d.curv*l*l*.018*a,-.045,.045)+Math.sin(this.swayT*2.2+h.index*.7)*.0022*Math.min(1,l/15);_.rotation.set(0,g+(h.flip?Math.PI:0),-p*1,"YXZ"),_.updateMatrix(),_.position.y+=Math.sin(this.swayT*3.1+h.index)*.006*Math.min(1,l/20)}this.group.updateMatrixWorld(!0)}getCabEye(t=$g){return this.cab?(t.copy(this.cab.eye),this.cab.group.localToWorld(t),t):t.set(0,0,0)}getHeading(){const t=this.line.sample(this.s,this._tmpP);return Math.atan2(t.tx*this.dir,t.tz*this.dir)}headPosition(t=new U){const e=this.line.sample(this.s,this._tmpP),n=2.05*this.dir*this.side;return t.set(e.x+-e.tz*n,e.y,e.z+e.tx*n)}dispose(t){t.remove(this.group),this.group.traverse(e=>{e.geometry&&e.geometry.dispose()}),this.removed=!0}}const Rc=["rzd","red","grey","blue","green"];class Jg{constructor(t,e,n={}){this.scene=t,this.line=e,this.quality=n.quality||"medium",this.rnd=Vr(424242+(n.seed||0)),this.ais=[],this.maxAI={low:3,medium:4,high:5,ultra:6}[this.quality]||4,this.oncomingTimer=2,this.sameDirTimer=12,this.emu=null,this.emuEnabled=n.emuEnabled!==!1,this.audio=n.audio||null,this.onHorn=n.onHorn||null,this.stations=e.stations,this.emuStations=this.stations.filter(i=>i.s>=this.stations[0].s-1&&i.def.id!=="vykhodnoy"&&i.def.id!=="magnetity"&&i.def.id!=="loparskaya"&&i.s<=this.stations[fn.kandalaksha].s+5),this.emuMinS=this.stations[0].s,this.emuMaxS=this.stations[fn.kandalaksha].s,this.hornCooldown=0,this.emuHomeDir=1}_carSet(t){const e=this.rnd;if(t==="freight"){const a={low:8,medium:12,high:16,ultra:20}[this.quality]||12,o=["gondola","gondola","gondola","tank","tank","platform","container","boxcar","timber","gondola"],c=[];for(let l=0;l<a;l++)c.push(o[Math.floor(e()*o.length)]);return{loco:e()<.5?"vl80":"es5k",livery:e()<.5?"green":"grey",cars:c}}const n=Math.max(4,Math.min(12,Math.round(({low:6,medium:8,high:10,ultra:12}[this.quality]||8)+(e()-.5)*2))),i=["plackart","plackart","plackart","coupe","coupe","sv","restaurant","plackart","double"],s=[];for(let a=0;a<n;a++)a===Math.floor(n/2)&&e()<.6?s.push("restaurant"):s.push(i[Math.floor(e()*i.length)]);return{loco:"ep1m",livery:e()<.6?"rzd":e()<.5?"red":Rc[Math.floor(e()*Rc.length)],cars:s}}_stopsFor(t,e,n,i=9e4){const s=[];for(const a of this.stations){const o=(a.s-t)*e;o<400||o>i||n==="passenger"&&a.def.tier>2||s.push(a)}return s.sort((a,o)=>(a.s-t)*e-(o.s-t)*e),s}_createAI({kind:t,s:e,dir:n,cruise:i,livery:s,loco:a,cars:o,stops:c,emu:l=!1,maxDist:h=9e4,isPlayerDir:u=1}){const d=this.line,f=l?{locoKind:"ed9m",livery:s||"emu",cars:o||null,dir:n,s:e}:{locoKind:a,livery:s||"red",cars:o,dir:n,s:e},m=new Bh(d,f,{isPlayer:!1,side:1,lightsOn:!0});this.scene.add(m.group);const _={train:m,kind:t,dir:n,cruise:i||22,stops:c||[],stopIdx:0,state:"moving",dwell:0,speed:0,emu:l,age:0,hornDone:!1,lastHorn:0,name:"",active:!0,routeMin:0,routeMax:d.totalLength,reversing:!1};return c&&c.length&&(_.stopIdx=0),m.s=It(e,0,d.totalLength),this.ais.push(_),_}_spawnOncoming(t,e){const n=this.line,i=t+e*(2500+this.rnd()*1400);if(i<300||i>n.totalLength-300)return null;const s=-e;for(const c of this.ais)if(Math.abs(c.train.s-i)<500&&c.dir===s)return null;const a=this.rnd();if(i>this.emuMinS+100&&i<this.emuMaxS-100&&a<.22&&this.emuEnabled)return null;if(a<.48){const c=this._carSet("passenger"),l=this._stopsFor(i,s,"passenger");return this._createAI({kind:"passenger",s:i,dir:s,cruise:21+this.rnd()*6,livery:c.livery,loco:c.loco,cars:c.cars,stops:l,isPlayerDir:e})}else{const c=this._carSet("freight");return this._createAI({kind:"freight",s:i,dir:s,cruise:14+this.rnd()*6,livery:c.livery,loco:c.loco,cars:c.cars,stops:[],isPlayerDir:e})}}_spawnSameDir(t,e){const n=this.line,i=t+e*(1700+this.rnd()*1600);if(i<300||i>n.totalLength-300)return null;for(const a of this.ais)if(Math.abs(a.train.s-i)<600&&a.dir===e)return null;if(this.rnd()<.55){const a=this._carSet("passenger"),o=this._stopsFor(i,e,"passenger");return this._createAI({kind:"passenger",s:i,dir:e,cruise:18+this.rnd()*5,livery:a.livery,loco:a.loco,cars:a.cars,stops:o})}else{const a=this._carSet("freight");return this._createAI({kind:"freight",s:i,dir:e,cruise:13+this.rnd()*6,livery:a.livery,loco:a.loco,cars:a.cars,stops:[]})}}_createEMU(t,e){if(!this.emuEnabled)return;this.line;const i=({low:4,medium:6,high:6,ultra:6}[this.quality]||4)>=6?["motor","trailer","trailer","motor","head"]:["motor","motor","head"];let s,a;const o=this.emuMinS+300,c=this.emuMaxS-300;t>c-1e3?(s=-1,a=c-200):e>0?(s=-1,a=Math.min(c,Math.max(o,t+3200)),a-t<500&&(s=1,a=Math.min(c,t+3600))):(s=1,a=Math.max(o,Math.min(c,t-3200)),t-a<500&&(s=-1,a=Math.max(o,t-3600)));const l=this.emuStations.filter(m=>(m.s-a)*s>150).sort((m,_)=>(m.s-a)*s-(_.s-a)*s),h=this._createAI({kind:"emu",s:a,dir:s,cruise:19+this.rnd()*3,cars:i,stops:l,emu:!0,livery:"emu"});if(!h)return;h.routeMin=this.emuMinS,h.routeMax=this.emuMaxS,h.name="ЭД9М",h.dwellBase=9;const u=this.emuStations[this.emuStations.length-1],d=this.emuStations[0],f=s>0?u:d;return(f.s-a)*s>0&&!h.stops.includes(f)&&h.stops.push(f),this.emu=h,h}_emuReverse(t){this.line;const e=t.train,n=t.dir,i=e.s-n*e.totalLength;e.s=It(i,t.routeMin,t.routeMax),e.dir=-n,e.dir=-n,t.dir=-n,t.state="moving",t.dwell=0;let s=this.emuStations.filter(o=>(o.s-e.s)*t.dir>200);s.sort((o,c)=>(o.s-e.s)*t.dir-(c.s-e.s)*t.dir);const a=t.dir>0?this.emuStations[this.emuStations.length-1]:this.emuStations[0];s=s.filter(o=>o.def.id!==a.def.id),s.push(a),t.stops=s,t.stopIdx=0,t.dwellBase=9}update(t,e,n,i,s){const a=this.line;if(this.emuEnabled){const l=e>this.emuMinS-3e3&&e<this.emuMaxS+4500,h=i&&i.locoKind==="ed9m"&&e<this.emuMaxS+2e3;if(this.emu===null&&l&&!h&&s>4&&this._createEMU(e,n),this.emu){const u=this.emu,d=Math.abs(u.train.s-e);(!l||d>35e3||h&&d<800)&&(this._removeAI(u),this.emu=null)}}this.oncomingTimer-=t,this.sameDirTimer-=t;const o=this.ais.filter(l=>l.dir===n&&!l.emu).length,c=this.ais.filter(l=>!l.emu).length;if(this.oncomingTimer<=0&&c<this.maxAI){const l=this._spawnOncoming(e,n);this.oncomingTimer=l?16+this.rnd()*22:5}if(this.sameDirTimer<=0&&o<1&&c<this.maxAI){const l=this._spawnSameDir(e,n);this.sameDirTimer=l?35+this.rnd()*40:10}for(let l=this.ais.length-1;l>=0;l--){const h=this.ais[l],u=h.train;h.age+=t;const d=(u.s-e)*n;let f=!1;if(h.emu||((d<-2600||d>6500||h.age>420)&&(f=!0),h.dir===-n&&d<-2200&&(f=!0)),f){this._removeAI(h);continue}if(h.state==="dwelling")h.dwell-=t,h.speed=0,h.dwell<=.1&&(u.setDoors(!1),h.state="moving",h.stopIdx<h.stops.length&&Math.abs(h.stops[h.stopIdx].s-u.s)<12&&h.stopIdx++,h.emu&&(Math.abs(u.s-h.routeMin)<20||Math.abs(u.s-h.routeMax)<20)&&h.dwell<=.09&&this._emuReverse(h));else{const m=h.stopIdx<h.stops.length?h.stops[h.stopIdx]:null;let _=1/0;m&&(_=(m.s-u.s)*h.dir),m&&_<-80&&h.stopIdx++;const g=a.speedLimitAt(u.s)/3.6;let p=Math.min(h.cruise,g*.92);h.kind==="freight"&&(p=Math.min(p,g*.8));let v=p;const T=h.kind==="freight"?.32:.5;if(m&&_<900&&_>0){const y=Math.sqrt(2*T*Math.max(0,_-1.5));v=Math.min(v,y)}Number.isFinite(_)||(v=p);let S=1/0;h.dir===n&&d>0&&(S=Math.min(S,900));for(const y of this.ais){if(y===h||y.dir!==h.dir)continue;const E=(y.train.s-u.s)*h.dir;E>0&&E<1200&&(S=Math.min(S,E))}if(S<1/0){const y=Math.sqrt(1*Math.max(0,S-320));y<v&&(v=Math.max(0,y))}if(u.s<=a.totalLength-10&&u.s>=10){const y=h.kind==="freight"?.26:.42;u.speed<v?h.speed=Math.min(v,h.speed+y*t):h.speed=Math.max(v,h.speed-T*1.35*t)}else h.speed=0;if(u.s+=h.dir*h.speed*t,u.s=It(u.s,0,a.totalLength),u.speed=h.speed,m&&_<=2.2&&h.speed<.45){h.state="dwelling",h.speed=0,u.speed=0,u.s=m.s;const y=m.def.tier<=2;h.dwell=h.emu?m.def.id==="kandalaksha"||m.def.id==="murmansk"?28:(h.dwellBase||9)+this.rnd()*5:(y?22:12)+this.rnd()*12,h.dwell<1&&(h.dwell=1),u.setDoors(!0)}!h.hornDone&&h.dir===-n&&d<700&&d>250&&h.kind!=="freight"&&(h.hornDone=!0,this.onHorn&&this.onHorn(h))}}for(const l of this.ais)l.train.dir!==l.dir&&(l.train.dir=l.dir)}_removeAI(t){const e=this.ais.indexOf(t);e>=0&&this.ais.splice(e,1),t.train.dispose(this.scene),this.emu===t&&(this.emu=null)}getAspect(t,e){let n="green";for(const s of this.ais){if(s.dir!==e)continue;const a=(s.train.s-t)*e,o=s.train.totalLength;a+o>30&&a<2200&&(n="red")}if(n==="green"){const s=t+e*(2200-t%2200||2200);for(const a of this.ais){if(a.dir!==e)continue;const o=(a.train.s-s)*e;if(o+a.train.totalLength>0&&o<2200){n="yellow";break}}}return n}nearestTrainInfo(t,e){let n=null,i=1/0;for(const s of this.ais){const a=s.train.s-t,o=Math.abs(a);o<i&&(i=o,n={ai:s,rel:a,relSpeed:s.speed*s.dir-0})}return n?{dist:i,ai:n.ai,rel:n.rel}:null}}class Qg{constructor(){this.ctx=null,this.ready=!1,this.volume=.8,this.running=!1,this.hornNodes=null,this.speech=typeof speechSynthesis<"u",this.lastJoint=0,this.distance=0,this.engineGain=0,this.wiperT=0}init(){if(this.ctx)return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.volume,this.master.connect(e.destination);const n=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,n,e.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let s=0;s<n;s++)i[s]=Math.random()*2-1;this.motorGain=e.createGain(),this.motorGain.gain.value=0,this.motorFilter=e.createBiquadFilter(),this.motorFilter.type="lowpass",this.motorFilter.frequency.value=600,this.motorGain.connect(this.motorFilter).connect(this.master),this.osc1=e.createOscillator(),this.osc1.type="sawtooth",this.osc1.frequency.value=55,this.osc1G=e.createGain(),this.osc1G.gain.value=.5,this.osc1.connect(this.osc1G).connect(this.motorGain),this.osc2=e.createOscillator(),this.osc2.type="triangle",this.osc2.frequency.value=82,this.osc2G=e.createGain(),this.osc2G.gain.value=.4,this.osc2.connect(this.osc2G).connect(this.motorGain),this.osc1.start(),this.osc2.start(),this.whine=e.createOscillator(),this.whine.type="sine",this.whine.frequency.value=140,this.whineG=e.createGain(),this.whineG.gain.value=0,this.whine.connect(this.whineG).connect(this.master),this.whine.start(),this.rumble=this._noiseLoop("lowpass",150,0),this.rumbleGain=this.rumble.gain,this.rumbleGain.gain.value=0,this.squeal=this._noiseLoop("bandpass",2400,0),this.ambient=this._noiseLoop("bandpass",900,0),this.hiss=this._noiseLoop("highpass",2600,0),this.pass=this._noiseLoop("bandpass",500,0),this.passFilter=this.pass.filter,this.cabinBus=e.createGain(),this.cabinBus.gain.value=1,this.cabinFilter=e.createBiquadFilter(),this.cabinFilter.type="lowpass",this.cabinFilter.frequency.value=16e3,this.cabinBus.connect(this.cabinFilter).connect(this.master),this.ready=!0}_noiseLoop(t,e,n){const i=this.ctx,s=i.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;const a=i.createBiquadFilter();a.type=t,a.frequency.value=e,a.Q.value=.8;const o=i.createGain();return o.gain.value=n,s.connect(a).connect(o).connect(this.master),s.start(),{src:s,filter:a,gain:o}}resume(){this.init(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}setPaused(t){this.master&&(this.master.gain.value=t?this.volume*.25:this.volume)}setCabin(t){this.ready&&(this.cabinFilter.frequency.value=t?3600:16e3,this.cabinBus.gain.value=t?.85:1)}_burst(t,e,n,i,s=0,a="bandpass"){if(!this.ready||!this.running)return;const o=this.ctx,c=o.createBufferSource();c.buffer=this.noiseBuf,c.playbackRate.value=.8+Math.random()*.4;const l=o.createBiquadFilter();l.type=a,l.frequency.value=t,l.Q.value=e;const h=o.createGain(),u=o.currentTime;h.gain.setValueAtTime(0,u),h.gain.linearRampToValueAtTime(i,u+.005),h.gain.exponentialRampToValueAtTime(8e-4,u+n);const d=o.createStereoPanner?o.createStereoPanner():null;c.connect(l).connect(h),d?(d.pan.value=s,h.connect(d).connect(this.cabinBus)):h.connect(this.cabinBus),c.start(u,Math.random()),c.stop(u+n+.05)}clack(t=1){if(!this.ready||!this.running)return;const e=(Math.random()-.5)*.5;this._burst(1500,1.2,.07,.35*t,e),this._burst(220,1,.11,.5*t,e,"lowpass"),setTimeout(()=>this._burst(1300,1.2,.07,.28*t,-e),95),setTimeout(()=>this._burst(200,1,.1,.4*t,-e,"lowpass"),95)}relay(){this._burst(3800,3,.03,.12,0,"bandpass")}chime(){if(!this.ready)return;const t=this.ctx,e=t.currentTime;[523.25,659.25,783.99].forEach((n,i)=>{const s=t.createOscillator();s.type="sine",s.frequency.value=n;const a=t.createGain();a.gain.setValueAtTime(0,e+i*.22),a.gain.linearRampToValueAtTime(.18,e+i*.22+.02),a.gain.exponentialRampToValueAtTime(5e-4,e+i*.22+1),s.connect(a).connect(this.master),s.start(e+i*.22),s.stop(e+i*.22+1.1)})}startHorn(t="ep1m"){if(!this.ready||this.hornNodes)return;const e=this.ctx,n=e.currentTime,i=t==="vl80"?[233,311,370]:t==="es5k"?[262,330,392]:t==="ed9m"?[415,523]:[330,415,494],s=e.createGain();s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(.42,n+.06);const a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=620,a.Q.value=.7;const o=[];i.forEach((h,u)=>{const d=e.createOscillator();d.type=u===0?"sawtooth":"square",d.frequency.setValueAtTime(h,n),d.frequency.linearRampToValueAtTime(h*.995,n+.5);const f=e.createGain();f.gain.value=.28/(u+1),d.connect(f).connect(a),d.start(n),o.push(d)}),a.connect(s).connect(this.cabinBus);const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=140;const l=e.createGain();l.gain.value=.35,s.connect(c).connect(l).connect(this.master),this.hornNodes={g:s,oscs:o}}stopHorn(){if(!this.hornNodes)return;const{g:t,oscs:e}=this.hornNodes,n=this.ctx.currentTime;t.gain.cancelScheduledValues(n),t.gain.setValueAtTime(t.gain.value,n),t.gain.linearRampToValueAtTime(0,n+.18),e.forEach(i=>i.stop(n+.25)),this.hornNodes=null}playHorn(t,e=.6){e<=2?(this.startHorn(t),setTimeout(()=>this.stopHorn(),e*1e3)):this.startHorn(t)}farHorn(t,e=.16){if(!this.ready||!this.running)return;const n=this.ctx,i=n.currentTime,s=t==="vl80"?[233,311]:t==="es5k"?[262,330]:[330,415],a=n.createGain();a.gain.setValueAtTime(0,i),a.gain.linearRampToValueAtTime(e,i+.1),a.gain.setValueAtTime(e,i+.7),a.gain.linearRampToValueAtTime(0,i+1.2);const o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=900,s.forEach(c=>{const l=n.createOscillator();l.type="sawtooth",l.frequency.value=c,l.connect(o),l.start(i),l.stop(i+1.3)}),o.connect(a).connect(this.master)}speak(t){if(this.speech)try{const e=new SpeechSynthesisUtterance(t);e.lang="ru-RU",e.rate=.95,e.pitch=.9;const i=speechSynthesis.getVoices().find(s=>s.lang&&s.lang.startsWith("ru"));i&&(e.voice=i),speechSynthesis.cancel(),speechSynthesis.speak(e)}catch{}}update(t,e){if(!this.ready)return;this.running=e.running;const n=Math.abs(e.speed);this.distance+=n*t;const i=Math.floor(this.distance/25);if(i!==this.lastJoint){if(n>1.5){const _=Math.min(1,.25+n/35)*(e.bridge?1.6:1)*(e.tunnel?1.4:1);this.clack(_)}this.lastJoint=i}const s=this.ctx.currentTime,a=e.throttle||0,o=e.running?.025+a*.16+Math.min(.08,n*.004):0;this.motorGain.gain.setTargetAtTime(o,s,.15);const c=45+Math.min(60,n*1.6)+a*55;this.osc1.frequency.setTargetAtTime(c,s,.2),this.osc2.frequency.setTargetAtTime(c*1.5,s,.2),this.motorFilter.frequency.setTargetAtTime(300+n*22+a*700,s,.2);const l=e.running?Math.min(.06,n*.0012+a*.03):0;this.whineG.gain.setTargetAtTime(l,s,.2),this.whine.frequency.setTargetAtTime(120+n*9+a*240,s,.2),this.rumbleGain.gain.setTargetAtTime(Math.min(.35,n*.012),s,.25),this.rumble.gain.gain.value=Math.min(.35,n*.012),this.rumble.filter.frequency.setTargetAtTime(90+n*5,s,.2);const h=Math.min(.08,Math.abs(e.curvature||0)*n*n*.9);this.squeal.gain.gain.setTargetAtTime(h,s,.2);const u=e.running?(e.brake||0)*.12*Math.min(1,n*.2+.3):0;this.hiss.gain.gain.setTargetAtTime(u,s,.12);const d=(e.rain||0)*.2+(e.snow||0)*.07+(e.wind||0)*.04;this.ambient.gain.gain.setTargetAtTime(d,s,.4),this.ambient.filter.frequency.setTargetAtTime(800+(e.wind||0)*900,s,.3);let f=0,m=500;if(e.nearestTrainDist!==null&&e.nearestTrainDist<140){const _=1-e.nearestTrainDist/140;f=_*_*.55*Math.min(1,.4+Math.abs(e.nearestRel)/25),m=260+_*900}this.pass.gain.gain.setTargetAtTime(f,s,.12),this.passFilter.frequency.setTargetAtTime(m,s,.15),e.wipers&&(this.wiperT+=t,this.wiperT>1.35&&(this.wiperT=0,this._burst(320,1.5,.09,.06,0,"lowpass"))),e.running&&(this.compT=(this.compT||0)+t,this.compT>17&&(this.compT=0,this._compressor()))}_compressor(){if(!this.ready||!this.running)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=180,i.Q.value=1.5;const s=t.createGain();s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.07,e+.3),s.gain.setValueAtTime(.07,e+2.2),s.gain.linearRampToValueAtTime(0,e+2.8),n.connect(i).connect(s).connect(this.master),n.start(e),n.stop(e+3)}radio(){if(this.ready)for(let t=0;t<4;t++)setTimeout(()=>this._burst(1400+Math.random()*600,2.5,.09,.08,(Math.random()-.5)*.4),t*130)}dispose(){if(this.ctx)try{this.ctx.close()}catch{}this.ctx=null,this.ready=!1}}const jg=["ep1m","vl80","es5k","ed9m"],tx={ep1m:"ПАССАЖИРСКИЙ",vl80:"ГРУЗОВОЙ",es5k:"ГРУЗОВОЙ",ed9m:"ЭЛЕКТРОПОЕЗД"},ex={ep1m:[["mixed","Смешанный"],["plackart","Плацкарт"],["coupe","Купе"],["sv","СВ"],["double","Двухэтажный"],["restaurant","Ресторан"],["baggage","Багажный"]],vl80:[["mixed","Смешанный"],["gondola","Полувагон"],["tank","Цистерна"],["platform","Платформа"],["container","Контейнеры"],["boxcar","Крытый"],["timber","Лес"]],es5k:[["mixed","Смешанный"],["gondola","Полувагон"],["tank","Цистерна"],["platform","Платформа"],["container","Контейнеры"],["boxcar","Крытый"],["timber","Лес"]],ed9m:[["emu","Электропоезд"]]};function Ra(r,t,e){if(r==="ed9m")return t<=4?["motor","motor","head"]:t<=6?["motor","trailer","trailer","motor","head"]:["motor","trailer","motor","motor","trailer","motor","head"];const i=r!=="ep1m"?["gondola","gondola","tank","platform","gondola","boxcar","container","gondola","timber","gondola"]:["plackart","plackart","coupe","coupe","sv","plackart","restaurant","plackart","coupe","plackart","double","plackart"],s=[],a=t;for(let o=0;o<a;o++)e&&e!=="mixed"?s.push(e):s.push(i[o%i.length]);return s}class nx{constructor(t){this.app=t,this.el={menu:document.getElementById("menu"),panel:document.getElementById("setup-panel"),locoSelect:document.getElementById("loco-select"),carTypes:document.getElementById("car-type-select"),carsRange:document.getElementById("cars-range"),carsBadge:document.getElementById("cars-badge"),livery:document.getElementById("livery-select"),number:document.getElementById("loco-number"),from:document.getElementById("from-station"),to:document.getElementById("to-station"),season:document.getElementById("season-select"),weather:document.getElementById("weather-select"),time:document.getElementById("time-select"),quality:document.getElementById("quality-select"),summary:document.getElementById("train-summary"),modeSelect:document.getElementById("mode-select"),modeHint:document.getElementById("mode-hint"),consistField:document.getElementById("consist-field"),btnStart:document.getElementById("btn-start"),btnPlay:document.getElementById("btn-play"),btnContinue:document.getElementById("btn-continue"),btnAbout:document.getElementById("btn-about"),about:document.getElementById("about-modal"),btnAboutClose:document.getElementById("btn-about-close")},this.state={mode:"free",locoKind:"ep1m",livery:"rzd",carType:"mixed",carCount:10,from:"murmansk",to:"moscow",season:"summer",weather:"cloudy",hour:14,quality:"medium"};for(const e of Ve){const n=document.createElement("option");n.value=e.id,n.textContent=e.name,this.el.from.appendChild(n);const i=document.createElement("option");i.value=e.id,i.textContent=e.name,this.el.to.appendChild(i)}this.el.from.value="murmansk",this.el.to.value="moscow",this.initPreview(),this.bind(),this.renderLocoCards(),this.refresh(!0)}initPreview(){const t=new go;t.background=new bt(461327),t.fog=new No(461327,34,115),this.preview={scene:t,camera:new Ke(34,1,.1,400),trainGroup:new Jt,rotY:0,dragging:!1,lastX:0,t:0,currentKey:""},t.add(this.preview.trainGroup);const e=new gh(12441328,2501166,1.15);t.add(e);const n=new xr(16773336,2.6);n.position.set(16,22,20),t.add(n);const i=new xr(6989567,1.7);i.position.set(-18,10,-16),t.add(i);const s=new xr(16747114,.7);s.position.set(6,3,-22),t.add(s);const a=new Pt(new Oe(600,600),new Ft({color:1317151,roughness:.95}));a.rotation.x=-Math.PI/2,a.position.y=-.02,t.add(a);const o=new Pt(new ae(5.2,.45,180),new Ft({color:5000006,roughness:.95}));o.position.y=-.2,t.add(o);for(const u of[-.76,.76]){const d=new Pt(new ae(.09,.17,180),new Ft({color:11976906,roughness:.22,metalness:.95}));d.position.set(u,.02,0),t.add(d)}const c=new ae(2.7,.14,.26),l=new On(c,new Ft({color:7828846,roughness:.95}),240),h=new te;for(let u=0;u<240;u++)h.makeTranslation(0,-.14,-72+u*.6),l.setMatrixAt(u,h);t.add(l);for(let u=0;u<6;u++){const d=new Pt(new ae(.22,7,.22),new Ft({color:2764856}));d.position.set(3.4,3.4,-45+u*18),t.add(d)}this.preview.ground=a,this.preview.group=this.preview.trainGroup}rebuildPreview(){const t=this.state,e=`${t.locoKind}|${t.carType}|${t.carCount}|${t.livery}`;if(e===this.preview.currentKey)return;this.preview.currentKey=e;const n=this.preview.trainGroup;for(;n.children.length;)n.children.pop().traverse(f=>{f.geometry&&f.geometry.dispose()});const i=fi[t.livery]||fi.rzd,s=Uh(t.locoKind,i),a=s.userData.length,o=Ra(t.locoKind,t.locoKind==="ed9m"?6:Math.min(4,t.carCount),t.carType),c=[s];let l=a,h=a/2;const u=fi.rzd;for(const d of o){const f=["plackart","coupe","sv","double","restaurant","baggage"].includes(d),m=Fh(d,f?u:i),_=m.userData.length;m.position.z=-(h+_/2),h+=_,l+=_,c.push(m)}n.add(s);for(const d of c.slice(1))n.add(d);for(const d of c)d.userData.wheels;n.position.z=l/2,this.preview.length=l,this.preview.camera.position.set(l*.42+10,7.2,l*.55+16),this.preview.camera.lookAt(0,2.4,0)}renderPreview(t){const e=this.preview;e.t+=t,e.dragging||(e.rotY+=t*.12),e.trainGroup.rotation.y=.45+Math.sin(e.t*.13)*.55}resizePreview(t,e){const n=this.preview.camera;n.aspect=t/e,t>1100?n.setViewOffset(t,e,-t*.06,-e*.03,t,e):t>820?n.setViewOffset(t,e,-t*.08,0,t,e):n.clearViewOffset(),n.updateProjectionMatrix()}bind(){const t=this.el,e=this.state;t.modeSelect.addEventListener("click",a=>{const o=a.target.closest("button");o&&(e.mode=o.dataset.mode,this.applyMode(e.mode),this.refresh())}),t.locoSelect.addEventListener("click",a=>{const o=a.target.closest(".loco-card");if(!o)return;e.locoKind=o.dataset.loco;const c=In[e.locoKind];e.livery=c.livery,e.carType="mixed",e.carCount=e.locoKind==="ed9m"?6:e.locoKind==="ep1m"?10:14,e.locoKind==="ed9m"?(e.from="murmansk",e.to="kandalaksha",e.mode="suburban"):["vl80","es5k"].includes(e.locoKind)&&["suburban"].includes(e.mode)&&(e.mode="free"),e.locoKind==="ep1m"&&e.mode==="freight"&&(e.mode="passenger"),e.locoKind!=="ep1m"&&e.mode==="passenger"&&(e.mode="free"),t.from.value=e.from,t.to.value=e.to,this.refresh()}),t.carTypes.addEventListener("click",a=>{const o=a.target.closest("button");o&&(e.carType=o.dataset.type,this.refresh())}),t.carsRange.addEventListener("input",()=>{e.carCount=Number(t.carsRange.value),this.refresh()}),t.livery.addEventListener("click",a=>{const o=a.target.closest(".livery-swatch");o&&(e.livery=o.dataset.livery,this.refresh())}),t.number.addEventListener("input",()=>{this.refresh(!1,!1)}),t.from.addEventListener("change",()=>{e.from=t.from.value,this.fixRoute(),this.refresh()}),t.to.addEventListener("change",()=>{e.to=t.to.value,this.fixRoute(),this.refresh()}),t.season.addEventListener("change",()=>{e.season=t.season.value,this.autoWeather(),this.refresh()}),t.weather.addEventListener("change",()=>{e.weather=t.weather.value,this.refresh()}),t.time.addEventListener("change",()=>{e.hour=Number(t.time.value),this.refresh()}),t.quality.addEventListener("change",()=>{e.quality=t.quality.value,this.refresh()}),t.btnPlay.addEventListener("click",()=>{t.panel.classList.remove("hidden"),t.panel.scrollIntoView({behavior:"smooth",block:"nearest"}),t.btnStart.classList.remove("pulse"),t.btnStart.offsetWidth,t.btnStart.classList.add("pulse")}),t.btnStart.addEventListener("click",()=>{this.app.startGame(this.getConfig())}),t.btnAbout.addEventListener("click",()=>t.about.classList.remove("hidden")),t.btnAboutClose.addEventListener("click",()=>t.about.classList.add("hidden")),t.about.addEventListener("click",a=>{a.target===t.about&&t.about.classList.add("hidden")}),t.btnContinue.addEventListener("click",()=>{this.app.hasSave()?this.app.continueGame():this.app.toastMenu("Сохранение не найдено")}),this.app.hasSave()||(t.btnContinue.classList.add("disabled"),t.btnContinue.title="Нет сохранённой поездки");const n=this.app.canvas;let i=!1,s=0;n.addEventListener("pointerdown",a=>{this.app.state==="menu"&&a.target===n&&(i=!0,s=a.clientX)}),window.addEventListener("pointermove",a=>{!i||this.app.state!=="menu"||(this.preview.trainGroup.rotation.y+=(a.clientX-s)*.008,s=a.clientX)}),window.addEventListener("pointerup",()=>{i=!1})}applyMode(t){const e=this.state;t==="passenger"?(e.locoKind="ep1m",e.livery="rzd",e.carType="mixed",e.carCount=Math.max(6,Math.min(e.carCount,16))):t==="freight"?((e.locoKind==="ep1m"||e.locoKind==="ed9m")&&(e.locoKind="vl80",e.livery="green"),e.carType="mixed",e.carCount=Math.max(8,Math.min(e.carCount,24))):t==="suburban"?(e.locoKind="ed9m",e.livery="emu",e.from="murmansk",e.to="kandalaksha",e.carCount=6,e.carType="emu"):t==="free"&&e.locoKind;const n=In[e.locoKind];e.livery=n.livery,this.el.from.value=e.from,this.el.to.value=e.to}fixRoute(){const t=this.state;if(t.from===t.to){const e=fn[t.from];t.to=Ve[e+1]?.id||Ve[e-1].id,this.el.to.value=t.to}}autoWeather(){const t=this.state;t.season==="winter"&&(t.weather=["snow","clear","blizzard","cloudy"].includes(t.weather)?t.weather:"snow",["snow","blizzard","clear","cloudy"].includes(t.weather)||(t.weather="snow"),(t.hour>16||t.hour<9)&&(this.el.time.value="14")),this.el.weather.value=t.weather}renderLocoCards(){const t=this.el.locoSelect;t.innerHTML="";for(const e of jg){const n=In[e],i=document.createElement("button");i.className="loco-card",i.dataset.loco=e,i.innerHTML=`<b>${n.name}</b><span>${n.desc}</span><i>${tx[e]}</i>`,t.appendChild(i)}}refresh(t=!0,e=!0){const n=this.state,i=this.el;for(const _ of i.modeSelect.querySelectorAll("button"))_.classList.toggle("active",_.dataset.mode===n.mode);i.modeHint.textContent=vr[n.mode].hint;for(const _ of i.locoSelect.querySelectorAll(".loco-card"))_.classList.toggle("active",_.dataset.loco===n.locoKind);const s=ex[n.locoKind];s.find(([_])=>_===n.carType)||(n.carType=s[0][0]),i.carTypes.innerHTML="";for(const[_,g]of s){const p=document.createElement("button");p.dataset.type=_,p.textContent=g,p.className=n.carType===_?"active":"",i.carTypes.appendChild(p)}const a=n.locoKind==="ed9m";i.carsRange.min=a?4:n.locoKind==="ep1m"?2:4,i.carsRange.max=a?8:n.locoKind==="ep1m"?20:24,i.carsRange.step=a?2:1,a&&(n.carCount=It(Math.round(n.carCount/2)*2,4,8)),n.carCount=It(n.carCount,Number(i.carsRange.min),Number(i.carsRange.max)),i.carsRange.value=n.carCount;const o=Ra(n.locoKind,n.carCount,n.carType);i.carsBadge.textContent=a?`${o.length+1} вагонов (ЭД9М)`:`${n.carCount} ${ix(n.carCount)}`,i.livery.innerHTML="";for(const[_,g]of Object.entries(fi)){if(n.locoKind==="ed9m"&&_!=="emu"&&_!=="red"&&_!=="blue")continue;const p=document.createElement("button");p.className="livery-swatch"+(_===n.livery?" active":""),p.dataset.livery=_,p.title=g.name,p.style.background=`linear-gradient(135deg, #${g.body.toString(16).padStart(6,"0")} 55%, #${g.accent.toString(16).padStart(6,"0")} 55%)`,i.livery.appendChild(p)}t&&(i.from.value=n.from,i.to.value=n.to,i.season.value=n.season,i.weather.value=n.weather,i.quality.value=n.quality),e&&(i.number.value=`№ ${In[n.locoKind].full}`);const c=Ve[fn[n.from]],l=Ve[fn[n.to]],h=a?o.length+1:n.carCount+1,u=In[n.locoKind],d=n.locoKind==="ep1m"?82:n.locoKind==="ed9m"?58:52,m=Math.abs(Cc(n.to)-Cc(n.from))/d;i.summary.innerHTML=`<span>${u.name} + ${h-1} ваг. · ${c.name} → ${l.name}</span><span><b>~${m<1?Math.round(m*60)+" мин":m.toFixed(1)+" ч"}</b> в пути</span>`,this.rebuildPreview()}getConfig(){const t=this.state,e=Ra(t.locoKind,t.carCount,t.carType),n=fn[t.from],s=fn[t.to]>=n?1:-1,a=this.el.number.value.replace(/^№\s*/,"").trim()||In[t.locoKind].full;return{mode:t.mode,locoKind:t.locoKind,livery:t.livery,cars:e,locoNumber:a,from:t.from,to:t.to,dir:s,season:t.season,weather:t.weather,hour:t.hour,quality:t.quality,timeScale:1}}}function ix(r){const t=r%10,e=r%100;return t===1&&e!==11?"вагон":t>=2&&t<=4&&(e<12||e>14)?"вагона":"вагонов"}const zh={};(function(){let r=0;for(let t=0;t<Ve.length;t++){if(t>0){const e=Ve[t-1],n=Ve[t],i=(e.lat-n.lat)*110.6,s=(e.lon-n.lon)*111.3*Math.cos((e.lat+n.lat)*.0087);r+=Math.hypot(s,i)*1.06}zh[Ve[t].id]=r}})();function Cc(r){return zh[r]||0}const ur="rzd3d.save.v2",Pc="rzd3d.settings.v1",ds=["cab","nose","side","chase","free"],Ca={low:1,medium:1.35,high:1.75,ultra:2},sx={low:1900,medium:2700,high:3400,ultra:4200},Yn=()=>new Promise(r=>requestAnimationFrame(()=>r())),Lc=r=>new Promise(t=>setTimeout(t,r));function lt(r){return document.getElementById(r)}class rx{constructor(){this.canvas=lt("view"),this.state="menu",this.world=null,this.paused=!1,this.camMode="cab",this.lookYaw=0,this.lookPitch=0,this.freeYaw=0,this.freePitch=.34,this.freeDist=52,this.joyX=0,this.joyY=0,this.keys=new Set,this.settings={volume:.8,quality:"medium",camSensitivity:1,timeScale:1},this._camPos=new U,this._camInit=!1,this._hudT=0,this._mapT=0,this._scheduleT=0,this._toastTimer=0,this._announceTimer=0,this._subtitleTimer=0,this._limitWarn=0,this._autosave=0,this._night=null,this._pointer=null,this._pointerMoved=0,this.loadSettings(),this.renderer=new hg({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.outputColorSpace=Ce,this.renderer.toneMapping=bo,this.renderer.toneMappingExposure=1.14,this.renderer.shadowMap.enabled=!1,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,Ca[this.settings.quality]||1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.scene=new go,this.scene.background=new bt(659222),this.camera=new Ke(64,window.innerWidth/window.innerHeight,.05,22e3),this.audio=new Qg,this.audio.setVolume(this.settings.volume),this.menu=new nx(this),this.menu.state.quality=this.settings.quality,this.menu.el.quality&&(this.menu.el.quality.value=this.settings.quality),this.menu.resizePreview(window.innerWidth,window.innerHeight),this.bindGlobalInput(),this.bindHud(),this.bindMenuExtras(),this.updateMenuSaveInfo(),this.onResize(),this.clock=new md,this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}loadSettings(){try{const t=localStorage.getItem(Pc);t&&Object.assign(this.settings,JSON.parse(t))}catch{}}saveSettings(){try{localStorage.setItem(Pc,JSON.stringify(this.settings))}catch{}}hasSave(){try{return!!localStorage.getItem(ur)}catch{return!1}}readSave(){try{const t=localStorage.getItem(ur);return t?JSON.parse(t):null}catch{return null}}updateMenuSaveInfo(){const t=lt("menu-save-info"),e=lt("btn-continue"),n=this.readSave();if(!n||!n.config){t&&(t.textContent="нет"),e&&e.classList.add("disabled");return}const i=ar[n.config.from],s=ar[n.config.to];if(t){const a=Number.isFinite(n.s)?` · ${hi(n.s)} км`:"";t.textContent=`${i?i.name:"—"} → ${s?s.name:"—"}${a}`}e&&e.classList.remove("disabled")}saveGame(t=!1){const e=this.world;if(!e||this.state!=="game")return!1;const n=e.player,i={version:2,savedAt:Date.now(),config:e.config,s:n.s,speed:n.speed,throttle:n.throttle,brake:n.brake,lightsOn:n.lightsOn,doors:n.doorsTarget,hours:e.hours,elapsedHours:e.elapsedHours,odometer:e.odometer,camMode:this.camMode,timeScale:this.settings.timeScale,finished:e.finished};try{return localStorage.setItem(ur,JSON.stringify(i)),this.updateMenuSaveInfo(),t||this.toast("Поездка сохранена"),!0}catch{return t||this.toast("Не удалось сохранить поездку"),!1}}clearSave(){try{localStorage.removeItem(ur)}catch{}this.updateMenuSaveInfo(),this.toast("Сохранение удалено")}continueGame(){const t=this.readSave();if(!t||!t.config){this.toastMenu("Сохранение не найдено");return}this.audio.resume(),this.startGame(t.config,t)}onResize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.menu&&this.menu.resizePreview(t,e)}loop(){requestAnimationFrame(this.loop);const t=Math.min(.05,this.clock.getDelta());if(this.state==="menu"||!this.world){this.menu&&this.menu.preview&&(this.menu.renderPreview(t),this.renderer.render(this.menu.preview.scene,this.menu.preview.camera));return}try{this.updateGame(t),this.renderer.render(this.world.scene,this.camera)}catch(e){console.error("Game loop error",e),this.toast("Ошибка рендеринга: "+(e&&e.message?e.message:e))}}async startGame(t,e=null){if(this.state==="loading")return;this.state="loading",this.paused=!1,this.audio.resume(),this.audio.setPaused(!1),this.audio.setCabin(!0),this.closePanels(),lt("finish-modal").classList.add("hidden"),this.menu.el.menu.classList.add("hidden"),lt("game").classList.add("hidden"),lt("loading").classList.remove("hidden"),this.setLoading(.02,"Формирование маршрута…");try{await this.initWorld(t,e)}catch(s){console.error("Failed to start game",s),this.setLoading(.02,"Ошибка запуска: "+(s&&s.message?s.message:s)),await Lc(2200),this.state="menu",lt("loading").classList.add("hidden"),this.menu.el.menu.classList.remove("hidden"),this.world=null;return}this.state="game",this.paused=!1,lt("loading").classList.add("hidden"),lt("game").classList.remove("hidden"),lt("finish-modal").classList.add("hidden"),this._camInit=!1,this.lookYaw=0,this.lookPitch=0,this.camMode==="cab"&&this.showCabHint(),this.toast(`${vr[t.mode]?.name||"ПОЕЗДКА"} · ${In[t.locoKind]?.name||""}`);const n=ar[t.from],i=ar[t.to];n&&i&&(this.showAnnounce(`Маршрут ${n.name} → ${i.name}. Отправление готово.`,5200),this.audio.speak(`Поезд ${In[t.locoKind]?.name||""} следует по маршруту ${n.name} — ${i.name}`)),this.audio.setPaused(!1),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,Ca[t.quality]||1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1)}setLoading(t,e){const n=lt("loader-fill"),i=lt("loader-text");n&&(n.style.width=Math.round(It(t,0,1)*100)+"%"),i&&e&&(i.textContent=e)}async initWorld(t,e){this.disposeWorld();const n=t.quality||"medium";this.setLoading(.05,"Построение магистрали…"),await Yn();const i=new yg;this.setLoading(.2,"Создание неба и погоды…"),await Yn();const s=new go;s.background=new bt(659222);const a=new Bg(s,this.renderer,n,t.season,t.weather,t.hour),o=new Eg(s,i,n,t.season);o.maxBuilds=n==="low"||n==="medium"?1:2,this.setLoading(.34,"Прокладка рельсов…"),await Yn();const c=new Ng(s,i,o,n),l=new Og(s,i,o,n);this.setLoading(.48,"Формирование состава…"),await Yn();const h=new Jg(s,i,{quality:n,audio:this.audio,onHorn:y=>{y&&y.kind!=="freight"&&this.audio.farHorn(y.train.locoKind,.14)}}),u=fn[t.from]??0,d=fn[t.to]??i.stations.length-1,f=i.stations[u]||i.stations[0],m=i.stations[d]||i.stations[i.stations.length-1],_=t.dir||(d>=u?1:-1),g=Number.isFinite(e?.s)?e.s:It(f.s+_*40,10,i.totalLength-10),p=new Bh(i,{locoKind:t.locoKind,livery:t.livery,cars:t.cars,dir:_,s:g},{isPlayer:!0,side:1,lightsOn:!0});p.dir=_,p.s=g,s.add(p.group),this.setLoading(.6,"Загрузка окружения…"),await Yn();const v={scene:s,line:i,terrain:o,track:c,stations:l,traffic:h,sky:a,player:p,config:t,fromSt:f,toSt:m,toS:m.s,startS:g,dir:_,startHour:t.hour,hours:t.hour,elapsedHours:0,odometer:0,finished:!1,lastDwell:0,stationsPassed:0};this.world=v,this.camMode=e?.camMode&&ds.includes(e.camMode)?e.camMode:"cab",this.settings.timeScale=e?.timeScale||t.timeScale||this.settings.timeScale||1;const T=lt("time-scale-select");T&&(T.value=String(this.settings.timeScale)),c.getAspect=y=>h.getAspect(y,p.dir),e&&(p.s=It(e.s,5,i.totalLength-5),p.speed=e.speed||0,p.throttle=It(e.throttle||0,0,1),p.brake=It(e.brake||0,0,1),p.brakeApplied=p.brake,p.lightsOn=e.lightsOn!==!1,p.doorsTarget=e.doors||0,p.doorsOpen=p.doorsTarget,v.hours=Number.isFinite(e.hours)?e.hours:t.hour,v.elapsedHours=e.elapsedHours||0,v.odometer=e.odometer||0,v.finished=!!e.finished,v.startS=e.startS??g);const S=p.headPosition(new U);p.updateVisual(.016,0,a.isNight),p.group.updateMatrixWorld(!0),this.setLoading(.72,"Подготовка рельефа…"),await Yn(),o.update(S.x,S.z,!0),c.rebuildFurniture(p.s),c.update(p.s,.016),this.setLoading(.86,"Расстановка станций…"),await Yn(),l.update(p.s,.016,null),l.setNight(a.isNight),this._night=a.isNight,this.setLoading(.93,"Расчёт расписания…"),await Yn(),this.buildSchedule(),this.computeMapBounds(),this.updateCamera(.016),a.update(.016,this.camera.position),this._lastHud=0,this._autosave=0,this.currentStationId=null,this.dwellEnd=0,this._dwellAnnounced=!1,this._limitWarn=0,this.updateHud(.016,!0),this.setLoading(1,"Готово"),await Lc(260)}disposeWorld(){const t=this.world;if(t){try{for(const e of t.traffic.ais.slice())t.traffic._removeAI(e)}catch{}try{t.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose&&e.dispose()})}catch{}this.world=null}}buildSchedule(){const t=this.world,e=fn[t.config.from]??0,n=fn[t.config.to]??t.line.stations.length-1,i=t.dir,s=t.player.locoKind==="ep1m"?82:t.player.locoKind==="ed9m"?58:54,a=[];let o=t.startHour*3600,c=t.fromSt.s;for(let l=e;;l+=i){const h=t.line.stations[l];if(!h)break;const u=Math.abs(h.s-c);a.length&&(o+=u/(s/3.6));const d=(h.def.dwell||1)*60;if(a.push({station:h,arr:o,dep:o+(a.length?d:0),dwell:d}),o+=a.length?d:0,c=h.s,l===n||l<0||l>=t.line.stations.length)break}this.schedule=a}computeMapBounds(){const t=this.world,e=t.line;let n=1/0,i=-1/0,s=1/0,a=-1/0;for(let o=0;o<e.n;o+=12)e.px[o]<n&&(n=e.px[o]),e.px[o]>i&&(i=e.px[o]),e.pz[o]<s&&(s=e.pz[o]),e.pz[o]>a&&(a=e.pz[o]);t.mapBounds={minX:n,maxX:i,minZ:s,maxZ:a}}updateGame(t){const e=this.world;if(e){if(!this.paused){this.applyKeyInput(t);const n=e.player,i=e.line.sample(n.s,{}),s=e.line.gradeAt(n.s);n.updatePhysics(t,s,i.curv),(n.s<=.6&&n.speed<0||n.s>=e.line.totalLength-.6&&n.speed>0)&&(n.speed=0),e.elapsedHours+=t*this.settings.timeScale/3600,e.hours=e.startHour+e.elapsedHours,e.odometer+=Math.abs(n.speed)*t,n.updateVisual(t,e.elapsedHours*3600,e.sky.isNight),n.group.updateMatrixWorld(!0),e.traffic.update(t,n.s,n.dir,n,e.elapsedHours*3600);for(const c of e.traffic.ais)c.train.updateVisual(t,e.elapsedHours*3600,e.sky.isNight);const a=n.headPosition(new U);e.terrain.update(a.x,a.z),e.track.update(n.s,t);const o=this.boardingStation?this.boardingStation.def.id:null;e.stations.update(n.s,t,o),e.sky.isNight!==this._night&&(this._night=e.sky.isNight,e.stations.setNight(this._night)),this.updateStationLogic(t),this.checkCompletion(),this._autosave+=t,this._autosave>30&&(this._autosave=0,this.saveGame(!0))}this.updateCamera(t),e.sky.update(t,this.camera.position),this.updateAudio(t),this.updateHud(t),this._scheduleT>0&&(this._scheduleT-=t,this._scheduleT<=0&&!lt("schedule-panel").classList.contains("hidden")&&this.renderSchedule())}}applyKeyInput(t){const e=this.world;if(!e)return;const n=e.player,i=this.keys,s=i.has("ShiftLeft")||i.has("ShiftRight")?1.15:.55;(i.has("KeyW")||i.has("ArrowUp"))&&(n.throttle=It(n.throttle+t*s,0,1)),(i.has("KeyQ")||i.has("ArrowDown"))&&(n.throttle=It(n.throttle-t*.7,0,1)),i.has("KeyS")&&(n.brake=It(n.brake+t*.7,0,1)),i.has("KeyZ")&&(n.brake=It(n.brake-t*.7,0,1)),i.has("Space")&&(n.brake=1)}bindGlobalInput(){this.raycaster=new pd;const t=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"]),e=s=>s&&(s.tagName==="INPUT"||s.tagName==="SELECT"||s.tagName==="TEXTAREA");window.addEventListener("keydown",s=>{if(t.has(s.code)&&s.preventDefault(),!(e(s.target)&&s.code!=="Tab")){if(this.state!=="game"){s.code==="Escape"&&this.closePanels();return}this.keys.add(s.code),!s.repeat&&this.handleActionKey(s.code)}}),window.addEventListener("keyup",s=>{this.keys.delete(s.code),s.code==="KeyH"&&this.hornStop()}),window.addEventListener("blur",()=>{this.keys.clear(),this.hornStop()}),this.canvas.addEventListener("pointerdown",s=>{if(this.state==="game"){this._pointer={x:s.clientX,y:s.clientY,id:s.pointerId},this._pointerMoved=0;try{this.canvas.setPointerCapture(s.pointerId)}catch{}}}),window.addEventListener("pointermove",s=>{if(!this._pointer){this.camMode==="cab"&&this.state==="game"&&this.updateCabTooltip(s);return}const a=s.clientX-this._pointer.x,o=s.clientY-this._pointer.y;this._pointerMoved+=Math.abs(a)+Math.abs(o),this._pointer.x=s.clientX,this._pointer.y=s.clientY;const c=this.settings.camSensitivity||1;this.camMode==="free"?(this.freeYaw-=a*.004*c,this.freePitch=It(this.freePitch+o*.003*c,.04,1.4)):(this.lookYaw=It(this.lookYaw-a*.0035*c,-1.45,1.45),this.lookPitch=It(this.lookPitch-o*.0025*c,-.55,.55)),this.camMode==="cab"&&this.updateCabTooltip(s)}),window.addEventListener("pointerup",s=>{if(!this._pointer)return;const a=this._pointerMoved<7;this._pointer=null,a&&this.camMode==="cab"&&this.state==="game"&&this.handleCabClick(s);const o=lt("cab-tooltip");o&&o.classList.remove("show")}),this.canvas.addEventListener("wheel",s=>{this.state==="game"&&this.camMode==="free"&&(s.preventDefault(),this.freeDist=It(this.freeDist*Math.exp(s.deltaY*.0012),12,320))},{passive:!1});const n=lt("touch-joystick"),i=lt("stick");if(n&&i){let s=null;const a=c=>{const l=n.getBoundingClientRect();let h=c.clientX-(l.left+l.width/2),u=c.clientY-(l.top+l.height/2);const d=l.width*.32,f=Math.hypot(h,u);f>d&&(h=h/f*d,u=u/f*d),this.joyX=h/d,this.joyY=u/d,i.style.transform=`translate(${h}px, ${u}px)`},o=()=>{s=null,this.joyX=0,this.joyY=0,i.style.transform=""};n.addEventListener("pointerdown",c=>{c.stopPropagation(),s=c.pointerId;try{n.setPointerCapture(c.pointerId)}catch{}a(c)}),n.addEventListener("pointermove",c=>{s===c.pointerId&&a(c)}),n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o)}window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.onResize(),200)),window.addEventListener("pointerdown",()=>this.audio.resume(),{once:!0})}handleActionKey(t){switch(t){case"KeyC":this.cycleCamera();break;case"KeyH":this.hornStart();break;case"KeyL":this.toggleLights();break;case"KeyN":this.toggleWipers();break;case"KeyT":this.toggleDoors();break;case"KeyM":this.togglePanel("map-panel");break;case"Tab":this.togglePanel("schedule-panel");break;case"KeyP":case"Escape":this.togglePanel("pause-panel");break;case"KeyA":this.setDirection(-1);break;case"KeyD":this.setDirection(1);break;case"KeyB":case"Space":this.playerEmergencyBrake();break}}setDirection(t){const e=this.world;if(e){if(Math.abs(e.player.speed)>.6){this.toast("Реверс возможен только на стоянке");return}e.player.dir!==t&&(e.player.dir=t,e.player.reverser=t,e.dir=t,e.player.speed=0,this.toast(t>0?"Реверс: вперёд":"Реверс: назад"),this.audio.relay())}}playerEmergencyBrake(){const t=this.world;t&&(t.player.brake=1,t.player.throttle=0,this.toast("Экстренное торможение"),this.audio.relay())}cycleCamera(){const t=ds.indexOf(this.camMode);this.setCameraMode(ds[(t+1)%ds.length])}setCameraMode(t){if(!ds.includes(t))return;if(this.camMode=t,this.lookYaw=0,this.lookPitch=0,this._camInit=!1,t==="cab")this.showCabHint();else{const i=lt("interact-hint");i&&i.classList.remove("show"),clearTimeout(this._cabHintTimer)}const e=this.world;t==="free"&&e&&(this.freeYaw=e.player.getHeading()+Math.PI);const n={cab:"Кабина",nose:"Локомотив",side:"Сбоку",chase:"Снаружи",free:"Свободная камера"};this.toast("Камера: "+n[t]);for(const i of document.querySelectorAll("#cam-modes button"))i.classList.toggle("active",i.dataset.cam===t);this.audio.setCabin(t==="cab")}toggleLights(){const t=this.world;if(!t)return;const e=t.player;e.lightsOn=!e.lightsOn,e._lightsDirty=!0,e._lightsNight=null,e.cab&&e.cab.setButton("lights",e.lightsOn),lt("btn-lights").classList.toggle("on",e.lightsOn),this.audio.relay(),this.toast(e.lightsOn?"Прожектор включён":"Прожектор выключен")}toggleWipers(){const t=this.world;t&&(this.wipersOn=!this.wipersOn,t.player.cab?.setWipers(this.wipersOn),t.player.cab?.setButton("wipers",this.wipersOn),lt("btn-wipers").classList.toggle("on",this.wipersOn),this.toast(this.wipersOn?"Стеклоочистители включены":"Стеклоочистители выключены"))}toggleDoors(){const t=this.world;if(!t)return;const e=t.player,n=t.line.stationAtS(e.s,220);if(e.doorsTarget<.5){if(!n||Math.abs(n.s-e.s)>210||Math.abs(e.speed)>.4){this.toast("Двери открываются только на стоянке у платформы");return}e.setDoors(!0),this.audio.chime(),this.showSubtitle("Двери открыты. Посадка пассажиров.")}else e.setDoors(!1),this.showSubtitle("Двери закрыты. Поезд готов к отправлению.");lt("btn-doors").classList.toggle("on",e.doorsTarget>.5)}hornStart(){this.world&&(this.audio.startHorn(this.world.player.locoKind),lt("btn-horn").classList.add("on"))}hornStop(){this.audio.stopHorn();const t=lt("btn-horn");t&&t.classList.remove("on")}updateCamera(t){const e=this.world;if(!e)return;const n=e.player;n.group.updateMatrixWorld(!0);const i=n.locoGroup.userData,s=this.camMode==="cab";i.bodyMesh&&(i.bodyMesh.visible=!s),i.glassMesh&&(i.glassMesh.visible=!s);const a=n.headPosition(new U),o=n.getHeading(),c=new U(Math.sin(o),0,Math.cos(o)),l=new U(Math.cos(o),0,-Math.sin(o)),h=Math.abs(n.speed),u=performance.now()*.001,d=this.settings.camSensitivity||1;(this.joyX||this.joyY)&&(this.camMode==="free"?(this.freeYaw-=this.joyX*t*1.8*d,this.freePitch=It(this.freePitch-this.joyY*t*1.1*d,.04,1.4)):(this.lookYaw=It(this.lookYaw-this.joyX*t*1.5*d,-1.45,1.45),this.lookPitch=It(this.lookPitch-this.joyY*t*1*d,-.55,.55)));let f=62;const m=this.camera.aspect||1,_=m<1?It(.62/m,1,1.38):1;if(this.camMode==="cab"){const g=n.getCabEye(new U),p=Math.min(1,h/34);g.x+=Math.sin(u*4.3)*.0022*p,g.y+=Math.sin(u*7.1)*.0018*p,this.camera.position.copy(g);const v=o+Math.PI+this.lookYaw,T=-.035+this.lookPitch+Math.sin(u*3.1)*.0014*p;this.camera.rotation.set(T,v,Math.sin(u*2.3)*.0016*p,"YXZ"),f=70*_}else if(this.camMode==="nose")this.camera.position.copy(a).addScaledVector(c,1.3).add(new U(0,4.1,0)),this.camera.up.set(0,1,0),this.camera.lookAt(a.clone().addScaledVector(c,240).add(new U(0,3.1,0))),this.camera.rotateY(this.lookYaw),this.camera.rotateX(this.lookPitch),f=64*_;else{let g;const p=a.clone().add(new U(0,2.6,0));if(this.camMode==="chase")g=a.clone().addScaledVector(c,36).addScaledVector(l,15).add(new U(0,10,0)),p.addScaledVector(c,-3),p.y=a.y+2.2;else if(this.camMode==="side")g=a.clone().addScaledVector(c,-10).addScaledVector(l,15).add(new U(0,6.5,0)),p.addScaledVector(c,-6);else{const v=Math.cos(this.freePitch);g=a.clone().add(new U(Math.sin(this.freeYaw)*v,Math.sin(this.freePitch),Math.cos(this.freeYaw)*v).multiplyScalar(this.freeDist)).add(new U(0,2.4,0)),p.addScaledVector(c,-this.freeDist*.25)}this._camInit||this._camPos.copy(g),this._camPos.lerp(g,1-Math.exp(-t*5.5)),this.camera.position.copy(this._camPos),this.camera.up.set(0,1,0),this.camera.lookAt(p),f=52*_}this._camInit=!0,Math.abs(this.camera.fov-f)>.1&&(this.camera.fov=f,this.camera.updateProjectionMatrix())}showCabHint(){const t=lt("interact-hint");t&&(t.classList.add("show"),clearTimeout(this._cabHintTimer),this._cabHintTimer=setTimeout(()=>t.classList.remove("show"),6500))}updateCabTooltip(t){const e=this.world,n=lt("cab-tooltip");if(!e||!e.player.cab||!n)return;const i=this.canvas.getBoundingClientRect(),s=new Ut((t.clientX-i.left)/i.width*2-1,-((t.clientY-i.top)/i.height)*2+1);this.raycaster.setFromCamera(s,this.camera);const a=this.raycaster.intersectObjects(e.player.cab.interactables,!0);a.length&&a[0].object.userData.interactive?(n.textContent=a[0].object.userData.interactive.name,n.style.left=t.clientX+"px",n.style.top=t.clientY+"px",n.classList.add("show")):n.classList.remove("show")}handleCabClick(t){const e=this.world;if(!e||!e.player.cab)return;const n=this.canvas.getBoundingClientRect(),i=new Ut((t.clientX-n.left)/n.width*2-1,-((t.clientY-n.top)/n.height)*2+1);this.raycaster.setFromCamera(i,this.camera);const s=this.raycaster.intersectObjects(e.player.cab.interactables,!0);if(!s.length)return;const a=s[0].object.userData.interactive?.action;a&&this.cabAction(a)}cabAction(t){const e=this.world;if(!e)return;const n=e.player,i=n.cab;switch(t){case"throttle":n.throttle=n.throttle>=.99?0:It(n.throttle+.25,0,1),i?.setThrottle(n.throttle),this.audio.relay();break;case"brake":n.brake=n.brake>=.99?0:It(n.brake+.25,0,1),i?.setBrake(n.brake),this.audio.relay();break;case"reverser":this.setDirection(n.dir>0?-1:1),i?.setReverser(n.dir);break;case"lights":this.toggleLights();break;case"horn":this.hornStart(),setTimeout(()=>this.hornStop(),700);break;case"wipers":this.toggleWipers();break;case"pantograph":{const s=n.pantograph>.5?0:1;n.setPantograph(s),i?.setButton("pantograph",s>.5),this.audio.relay(),this.toast(s>.5?"Пантограф поднят":"Пантограф опущен");break}case"cablight":i&&(i.setCabLight(!i.cabLightOn),this.toast(i.cabLightOn?"Свет кабины включён":"Свет кабины выключен"));break;case"radio":this.audio.radio(),i?.setButton("radio",!0),setTimeout(()=>i?.setButton("radio",!1),900);break}}updateStationLogic(t){const e=this.world,n=e.player,i=e.line.stationAtS(n.s,260),s=Math.abs(n.speed)<.35;this.boardingStation=s&&i&&Math.abs(i.s-n.s)<175?i:null,i&&Math.abs(i.s-n.s)<260?this.currentStationId!==i.def.id&&(this.currentStationId=i.def.id,this.onStationEnter(i)):i||(this.currentStationId=null);const a=e.line.speedLimitAt(n.s);Math.abs(n.speed)*3.6>a+4&&!this.paused&&(this._limitWarn-=t,this._limitWarn<=0&&(this._limitWarn=9,this.toast(`Превышение скорости: ${Math.round(Math.abs(n.speed)*3.6)} км/ч при ограничении ${a} км/ч`))),this.boardingStation&&this.dwellEnd>0&&e.hours>=this.dwellEnd&&!this._dwellAnnounced&&(this._dwellAnnounced=!0,this.showAnnounce(`Стоянка на станции ${this.boardingStation.def.name} завершена. Можно отправляться.`,4200),this.audio.chime()),Math.abs(n.speed)>1.5&&(this._dwellAnnounced=!1)}onStationEnter(t){const e=this.world;this.dwellEnd=e.hours+(t.def.dwell||1)/60,this._dwellAnnounced=!1,e.stationsPassed++,this.audio.chime();let n=t.def.tier===1?"Конечная станция маршрута":t.def.tier===2?"Крупный узел":"Станция";t.def.id===e.fromSt.def.id?n="Начальная станция маршрута":t.def.id===e.toSt.def.id&&(n="Конечная станция маршрута"),this.showAnnounce(`${t.def.name}. ${n}. Стоянка ${t.def.dwell||1} мин.`,6e3),this.audio.speak(`Станция ${t.def.name}. Стоянка ${t.def.dwell||1} минут`),this._scheduleT=.5,this.schedulePanelOpen()||this.renderSchedule()}checkCompletion(){const t=this.world;if(t.finished||t.config.from===t.config.to||Math.abs(t.player.s-t.startS)<300)return;const n=t.dir*(t.player.s-t.toS);n>=-2.5&&(Math.abs(t.player.speed)<1.6||n>140)&&this.finishTrip()}finishTrip(){const t=this.world;if(!t||t.finished)return;t.finished=!0,this.paused=!0,this.audio.setPaused(!0),this.saveGame(!0);const e=t.odometer/1e3,n=t.elapsedHours,i=n>.002?e/n:0;lt("finish-title").textContent=`${t.fromSt.def.name.toUpperCase()} — ${t.toSt.def.name.toUpperCase()}`,lt("finish-text").textContent=`Поезд ${t.player.locoDef.name} прибыл на станцию ${t.toSt.def.name}. Рейс выполнен.`,lt("finish-stats").innerHTML=`
      <div><b>${hi(t.odometer)} км</b><span>Пройдено</span></div>
      <div><b>${Ic(n)}</b><span>В пути</span></div>
      <div><b>${Math.round(i)} км/ч</b><span>Средняя скорость</span></div>
      <div><b>${t.stationsPassed}</b><span>Станций</span></div>`,lt("finish-modal").classList.remove("hidden"),this.showAnnounce("Рейс завершён. Поезд прибыл на конечную станцию.",6e3),this.audio.chime()}finishContinue(){const t=this.world;lt("finish-modal").classList.add("hidden"),this.paused=!1,this.audio.setPaused(!1),t&&(t.finished=!0,this.toast("Свободное движение после прибытия"))}updateAudio(t){const e=this.world;if(!e)return;const n=e.player,i=e.traffic.nearestTrainInfo(n.s,n.dir),s=e.line.sample(n.s,{});this.audio.update(t,{running:!this.paused&&!e.finished,speed:n.speed,throttle:n.throttle,brake:n.brakeApplied,curvature:s.curv,bridge:e.line.bridges.some(a=>Math.abs(a.s-n.s)<a.width),rain:e.sky.weather.rain||0,snow:e.sky.weather.snow||0,wind:e.sky.weather.wind||0,nearestTrainDist:i?i.dist:null,nearestRel:i?i.rel:0,wipers:!!this.wipersOn})}updateHud(t,e=!1){const n=this.world;if(!n||(this._hudT+=t,!e&&this._hudT<.1))return;const i=this._hudT;this._hudT=0;const s=n.player,a=Math.abs(s.speed)*3.6,o=n.line.speedLimitAt(s.s),c=n.traffic.getAspect(s.s,s.dir);lt("speed-value").textContent=String(Math.round(a));const l=lt("speed-limit");l.textContent=String(o),l.classList.toggle("over",a>o+2);let h="СТОЯНКА";a>1&&(h=s.brakeApplied>.06?"ТОРМОЖЕНИЕ":s.throttle>.03?"ТЯГА":"ВЫБЕГ"),a>o+2&&(h="ПРЕВЫШЕНИЕ"),lt("speed-state").textContent=h;const u=document.querySelectorAll(".signal-lights i");u.length===3&&(u[0].classList.toggle("on",c==="red"),u[1].classList.toggle("on",c==="yellow"),u[2].classList.toggle("on",c==="green")),lt("signal-label").textContent=c==="red"?"КРАСНЫЙ":c==="yellow"?"ЖЁЛТЫЙ":"ЗЕЛЁНЫЙ";const d=n.fromSt.s,f=n.toSt.s-d;lt("route-from").textContent=n.fromSt.def.name,lt("route-to").textContent=n.toSt.def.name;const m=It(f!==0?(s.s-d)/f:s.s/n.line.totalLength,0,1);lt("route-progress").style.width=(m*100).toFixed(2)+"%",lt("route-marker").style.left=(m*100).toFixed(2)+"%";const _=Math.abs(f)||n.line.totalLength;lt("route-km").textContent=`${hi(It(Math.abs(s.s-d),0,_))} / ${hi(_)} км`;const g=Math.abs(n.toS-s.s),p=n.line.stationIndexAhead(s.s,s.dir)||n.toSt,v=n.player.locoKind==="ep1m"?82:n.player.locoKind==="ed9m"?58:54;lt("route-eta").textContent=g<300?"ПРИБЫТИЕ":`~${Ic(g/(v/3.6)/3600)}`,lt("clock-time").textContent=cs(n.hours%24);const T=Math.floor(n.hours/24),S=new Date(2026,11,19+T);lt("clock-date").textContent=`${S.getDate()} ${_g[S.getMonth()]}`;const y=n.sky.getWeatherInfo();lt("weather-icon").textContent=y.icon,lt("weather-temp").textContent=y.temp;const E=vr[n.config.mode]||vr.free;lt("objective-title").textContent=E.name;let x=`Следуйте по маршруту ${n.fromSt.def.name} — ${n.toSt.def.name}`;p&&(x=`Следующая остановка: ${p.def.name} · ${hs(Math.abs(p.s-s.s))}`),n.config.mode==="freight"&&(x=`Доставить состав: ${n.toSt.def.name} · ${hs(g)}`),n.config.mode==="suburban"&&(x=`Пригородный рейс · ${p?p.def.name:n.toSt.def.name}`),lt("objective-text").textContent=x;const M=lt("next-stop");if(this.boardingStation&&a<1.2){const A=Math.max(0,(this.dwellEnd-n.hours)*60);M.innerHTML=`СТОЯНКА · <b>${this.boardingStation.def.name}</b> · ${Math.ceil(A)} МИН`}else p&&(M.innerHTML=`СЛЕДУЮЩАЯ · <b>${p.def.name}</b> · ${hs(Math.abs(p.s-s.s))}`);lt("throttle-fill").style.height=(s.throttle*100).toFixed(1)+"%",lt("throttle-knob").style.bottom=(s.throttle*100).toFixed(1)+"%",lt("throttle-value").textContent=String(Math.round(s.throttle*100)),lt("brake-fill").style.height=(s.brake*100).toFixed(1)+"%",lt("brake-knob").style.bottom=(s.brake*100).toFixed(1)+"%",lt("brake-value").textContent=String(Math.round(s.brake*100)),lt("btn-lights").classList.toggle("on",s.lightsOn),lt("btn-doors").classList.toggle("on",s.doorsTarget>.5),lt("btn-wipers").classList.toggle("on",!!this.wipersOn),s.cab&&(s.cab.setThrottle(s.throttle),s.cab.setBrake(s.brake),s.cab.setReverser(s.dir),s.cab.update({speed:a,brakePipe:5+s.brakeApplied*3.6,mainRes:8.6,current:s.throttle*1100,voltage:3e3,motorVoltage:s.throttle*1900,next:p?p.def.name:"—",dist:p?hs(Math.abs(p.s-s.s)):"—",signal:c,throttle:s.throttle,brake:s.brake,clock:cs(n.hours%24),km:hi(s.s)+" км",loco:s.locoDef.name},i))}schedulePanelOpen(){return!lt("schedule-panel").classList.contains("hidden")}closePanels(){for(const t of["map-panel","schedule-panel","pause-panel","settings-panel"]){const e=lt(t);e&&e.classList.add("hidden")}this.paused=!1,this.audio.setPaused(!1)}togglePanel(t){const e=lt(t);if(!e)return;const n=e.classList.contains("hidden");if(this.closePanels(),!!n){if(e.classList.remove("hidden"),(t==="pause-panel"||t==="settings-panel")&&(this.paused=!0,this.audio.setPaused(!0),this.audio.stopHorn()),t==="map-panel"){this.drawMap();const i=lt("map-info");i&&(i.textContent="Нажмите на станцию, чтобы увидеть информацию")}t==="schedule-panel"&&this.renderSchedule()}}renderSchedule(){const t=this.world,e=lt("schedule-list");if(!t||!e||!this.schedule)return;let n=-1;for(let s=0;s<this.schedule.length;s++)if(t.dir*(t.player.s-this.schedule[s].station.s)<0){n=s;break}const i=t.hours*3600;e.innerHTML=this.schedule.map((s,a)=>{const o=t.dir*(t.player.s-s.station.s)>0,c=!o&&i>s.arr+90,l=["schedule-row"];o&&l.push("passed"),a===n&&l.push("next");const h=Math.round(s.dwell/60);return`<div class="${l.join(" ")}">
        <div class="st-name"><i></i><b>${s.station.def.name}</b></div>
        <span class="${c?"late":""}">${cs(s.arr/3600)}</span>
        <span>${cs(s.dep/3600)}</span>
        <span>${h?h+" мин":"—"}</span>
      </div>`}).join("")}drawMap(){const t=this.world,e=lt("map-canvas");if(!t||!e||!t.mapBounds)return;const n=e.getBoundingClientRect();if(n.width<10||n.height<10)return;const i=Math.min(window.devicePixelRatio||1,2);(e.width!==Math.round(n.width*i)||e.height!==Math.round(n.height*i))&&(e.width=Math.round(n.width*i),e.height=Math.round(n.height*i));const s=e.getContext("2d");s.setTransform(i,0,0,i,0,0);const a=n.width,o=n.height;s.clearRect(0,0,a,o),s.fillStyle="#070b10",s.fillRect(0,0,a,o);const c=t.mapBounds,l=28,h=Math.max(1,c.maxX-c.minX),u=Math.max(1,c.maxZ-c.minZ),d=Math.min((a-l*2)/h,(o-l*2)/u),f=(a-h*d)/2-c.minX*d,m=(o-u*d)/2-c.minZ*d,_=A=>f+A*d,g=A=>m+A*d;this._mapTransform={scale:d,ox:f,oy:m},s.strokeStyle="rgba(255,255,255,0.035)",s.lineWidth=1;for(let A=0;A<a;A+=42)s.beginPath(),s.moveTo(A,0),s.lineTo(A,o),s.stroke();for(let A=0;A<o;A+=42)s.beginPath(),s.moveTo(0,A),s.lineTo(a,A),s.stroke();const p=t.line;s.lineWidth=2.2,s.strokeStyle="#566575",s.beginPath();for(let A=0;A<p.n;A+=10){const C=_(p.px[A]),P=g(p.pz[A]);A===0?s.moveTo(C,P):s.lineTo(C,P)}s.stroke();const v=p.indexAtS(t.startS),T=p.indexAtS(t.player.s),S=Math.min(v,T),y=Math.max(v,T);s.strokeStyle="#e0364a",s.lineWidth=2.6,s.beginPath();for(let A=S;A<=y;A+=6){const C=_(p.px[A]),P=g(p.pz[A]);A===S?s.moveTo(C,P):s.lineTo(C,P)}s.stroke();for(const A of p.stations){const C=_(A.x),P=g(A.z),D=A.def.tier===1?4.6:A.def.tier===2?3.4:2.2;s.beginPath(),s.arc(C,P,D,0,Math.PI*2),s.fillStyle="#f4c65a",s.fill(),A.def.tier<=2&&(s.fillStyle="rgba(220,228,236,0.82)",s.font="9px Inter, Arial, sans-serif",s.textAlign="left",s.fillText(A.def.name,C+7,P+3))}for(const A of t.traffic.ais){const C=p.sample(A.train.s,{});s.beginPath(),s.arc(_(C.x),g(C.z),2.6,0,Math.PI*2),s.fillStyle="#5aa9ff",s.fill()}const E=p.sample(t.player.s,{}),x=_(E.x),M=g(E.z);s.beginPath(),s.arc(x,M,8,0,Math.PI*2),s.fillStyle="rgba(255,59,59,0.22)",s.fill(),s.beginPath(),s.arc(x,M,4.2,0,Math.PI*2),s.fillStyle="#ff3b3b",s.fill()}bindMapClick(){const t=lt("map-canvas");t&&t.addEventListener("pointerdown",e=>{const n=this.world;if(!n||!this._mapTransform)return;const i=t.getBoundingClientRect(),s=e.clientX-i.left,a=e.clientY-i.top,o=this._mapTransform;let c=null,l=22;for(const h of n.line.stations){const u=o.ox+h.x*o.scale,d=o.oy+h.z*o.scale,f=Math.hypot(u-s,d-a);f<l&&(l=f,c=h)}if(c){const h=lt("map-info"),u=Math.abs(c.s-n.player.s);h.innerHTML=`<b>${c.def.name}</b> · ${c.def.region} · ${hi(c.s)} км от Мурманска · ${hs(u)} от поезда<br><span style="color:#8d97a4">${c.def.desc}</span>`}})}bindHud(){const t=(o,c,l)=>{const h=lt(o);h&&h.addEventListener(c,l)};t("btn-map","click",()=>this.togglePanel("map-panel")),t("btn-schedule","click",()=>this.togglePanel("schedule-panel")),t("btn-pause","click",()=>this.togglePanel("pause-panel")),t("btn-resume","click",()=>this.closePanels()),t("btn-save","click",()=>{this.saveGame(!1);const o=lt("pause-info");o&&(o.textContent=`Сохранено · ${hi(this.world?.player.s||0)} км · ${cs((this.world?.hours||0)%24)}`)}),t("btn-settings","click",()=>this.togglePanel("settings-panel")),t("btn-quit","click",()=>{this.saveGame(!0),this.toMenu()}),t("btn-cam","click",()=>this.cycleCamera());for(const o of document.querySelectorAll("#cam-modes button"))o.addEventListener("click",()=>this.setCameraMode(o.dataset.cam));const e=lt("btn-horn");e&&(e.addEventListener("pointerdown",o=>{o.stopPropagation(),this.hornStart()}),e.addEventListener("pointerup",()=>this.hornStop()),e.addEventListener("pointerleave",()=>this.hornStop()),e.addEventListener("pointercancel",()=>this.hornStop())),t("btn-lights","click",()=>this.toggleLights()),t("btn-wipers","click",()=>this.toggleWipers()),t("btn-doors","click",()=>this.toggleDoors()),t("btn-finish-menu","click",()=>this.toMenu()),t("btn-finish-continue","click",()=>this.finishContinue());for(const o of document.querySelectorAll("[data-close]"))o.addEventListener("click",()=>this.closePanels());t("time-scale-select","change",o=>{this.settings.timeScale=Number(o.target.value)||1,this.saveSettings(),this.toast(`Скорость времени ×${this.settings.timeScale}`)}),t("game-quality-select","change",o=>{this.settings.quality=o.target.value,this.saveSettings(),this.applyQuality(),this.toast("Графика: "+o.target.value)}),t("cam-sensitivity","input",o=>{this.settings.camSensitivity=Number(o.target.value)||1,this.saveSettings()}),t("volume-range","input",o=>{this.settings.volume=Number(o.target.value),this.audio.setVolume(this.settings.volume),this.saveSettings()}),t("btn-reset-layout","click",()=>{this.lookYaw=0,this.lookPitch=0,this.freePitch=.34,this.freeDist=52,this.toast("Расположение камеры и кнопок сброшено")});const n=lt("cam-sensitivity");n&&(n.value=String(this.settings.camSensitivity));const i=lt("volume-range");i&&(i.value=String(this.settings.volume));const s=lt("game-quality-select");s&&(s.value=this.settings.quality);const a=(o,c)=>{const l=document.querySelector(`#${o} .lever-track`);if(!l)return;let h=!1;const u=f=>{const m=l.getBoundingClientRect(),_=It(1-(f.clientY-m.top)/m.height,0,1);c(_)};l.addEventListener("pointerdown",f=>{f.stopPropagation(),h=!0;try{l.setPointerCapture(f.pointerId)}catch{}u(f)}),l.addEventListener("pointermove",f=>{h&&(f.stopPropagation(),u(f))});const d=()=>{h=!1};l.addEventListener("pointerup",d),l.addEventListener("pointercancel",d)};a("throttle-column",o=>{this.world&&(this.world.player.throttle=o,this.world.player.cab?.setThrottle(o))}),a("brake-column",o=>{this.world&&(this.world.player.brake=o,this.world.player.cab?.setBrake(o))}),this.bindMapClick()}bindMenuExtras(){const t=lt("menu-settings-modal"),e=lt("btn-menu-settings"),n=lt("btn-menu-settings-close");e&&e.addEventListener("click",()=>t.classList.remove("hidden")),n&&n.addEventListener("click",()=>t.classList.add("hidden")),t&&t.addEventListener("click",c=>{c.target===t&&t.classList.add("hidden")});const i=lt("menu-volume-range");i&&(i.value=String(this.settings.volume),i.addEventListener("input",()=>{this.settings.volume=Number(i.value),this.audio.setVolume(this.settings.volume),this.saveSettings()}));const s=lt("menu-quality-select");s&&(s.value=this.settings.quality,s.addEventListener("change",()=>{this.settings.quality=s.value,this.menu.state.quality=s.value,this.menu.el.quality&&(this.menu.el.quality.value=s.value),this.saveSettings(),this.toastMenu("Графика по умолчанию: "+s.value)}));const a=lt("btn-menu-clear-save");a&&a.addEventListener("click",()=>this.clearSave());const o=lt("btn-setup-close");o&&o.addEventListener("click",()=>{const c=lt("setup-panel");c&&c.classList.add("hidden")})}applyQuality(){const t=this.settings.quality;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,Ca[t]||1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1);const e=this.world;e&&(e.terrain.viewDist=sx[t]||2700,e.terrain.maxBuilds=t==="low"||t==="medium"?1:2,e.track.maxChunkBuilds=t==="low"?1:2,e.traffic.maxAI={low:3,medium:4,high:5,ultra:6}[t]||4)}toMenu(){this.state="menu",this.keys.clear(),this.hornStop(),this.closePanels(),this.paused=!1,this.audio.setPaused(!0),this.disposeWorld(),lt("game").classList.add("hidden"),lt("finish-modal").classList.add("hidden"),lt("loading").classList.add("hidden"),this.menu.el.menu.classList.remove("hidden"),this.menu.preview.currentKey="",this.menu.rebuildPreview(),this.menu.resizePreview(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.updateMenuSaveInfo(),this.camMode="cab",this._camInit=!1}toast(t,e=3200){const n=lt("toast");n&&(n.textContent=t,n.classList.add("show"),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>n.classList.remove("show"),e))}toastMenu(t,e=2800){let n=lt("menu-toast");n||(n=document.createElement("div"),n.id="menu-toast",n.style.cssText="position:fixed;left:50%;bottom:34px;transform:translateX(-50%) translateY(8px);background:rgba(8,12,17,.94);border:1px solid rgba(255,255,255,.16);border-left:3px solid #f4c65a;padding:10px 18px;border-radius:8px;font-size:12px;color:#eef1f4;opacity:0;transition:.25s;z-index:80;pointer-events:none",document.getElementById("app").appendChild(n)),n.textContent=t,n.style.opacity="1",n.style.transform="translateX(-50%) translateY(0)",clearTimeout(this._menuToastTimer),this._menuToastTimer=setTimeout(()=>{n.style.opacity="0",n.style.transform="translateX(-50%) translateY(8px)"},e)}showAnnounce(t,e=5e3){const n=lt("announce"),i=lt("announce-text");!n||!i||(i.textContent=t,n.classList.add("show"),clearTimeout(this._announceTimer),this._announceTimer=setTimeout(()=>n.classList.remove("show"),e))}showSubtitle(t,e=3600){const n=lt("subtitle");n&&(n.textContent=t,n.classList.add("show"),clearTimeout(this._subtitleTimer),this._subtitleTimer=setTimeout(()=>n.classList.remove("show"),e))}}function Ic(r){const t=Math.max(0,Math.round(r*60)),e=Math.floor(t/60),n=t%60;return e<=0?`${n} мин`:`${e} ч ${n} мин`}function Dc(){try{window.__rzd=new rx}catch(r){console.error("RZD simulator failed to boot",r);const t=document.getElementById("loader-text");t&&(t.textContent="Не удалось запустить WebGL: "+(r&&r.message?r.message:r));const e=document.getElementById("loading");e&&e.classList.remove("hidden");const n=document.getElementById("menu");n&&n.classList.add("hidden")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Dc):Dc();
