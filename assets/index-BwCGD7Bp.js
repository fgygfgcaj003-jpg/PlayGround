(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const Co="187",Qh=0,gl=1,jh=2,xr=1,tu=2,gs=3,xi=0,Xe=1,He=2,mi=0,_s=1,Fa=2,xl=3,_l=4,eu=5,Hi=100,nu=101,iu=102,su=103,ru=104,au=200,ou=201,lu=202,cu=203,qc=204,Yc=205,hu=206,uu=207,du=208,fu=209,pu=210,mu=211,gu=212,xu=213,_u=214,Oa=0,Ba=1,za=2,Ms=3,ka=4,Ga=5,Ha=6,Va=7,Kc=0,vu=1,Mu=2,On=0,Po=1,Lo=2,Do=3,Hr=4,Io=5,No=6,Uo=7,$c=300,Xi=301,Ss=302,ta=303,ea=304,bs=1e3,Fn=1001,Wa=1002,Le=1003,Su=1004,Ns=1005,Ze=1006,na=1007,Jn=1008,nn=1009,Zc=1010,Jc=1011,ys=1012,Fo=1013,Tn=1014,_n=1015,Je=1016,Oo=1017,Bo=1018,qi=1020,Qc=35902,jc=35899,th=1021,eh=1022,En=1023,jn=1026,Qn=1027,zo=1028,ko=1029,_i=1030,Go=1031,Ho=1033,_r=33776,vr=33777,Mr=33778,Sr=33779,Xa=35840,qa=35841,Ya=35842,Ka=35843,$a=36196,Za=37492,Ja=37496,Qa=37488,ja=37489,Ar=37490,to=37491,eo=37808,no=37809,io=37810,so=37811,ro=37812,ao=37813,oo=37814,lo=37815,co=37816,ho=37817,uo=37818,fo=37819,po=37820,mo=37821,go=36492,xo=36494,_o=36495,vo=36283,Mo=36284,Rr=36285,So=36286,bu=3200,bo=0,yu=1,Zn="",Ce="srgb",Cr="srgb-linear",Pr="linear",se="srgb",ia=7680,wu=519,Eu=512,Tu=513,Au=514,nh=515,Ru=516,Cu=517,ih=518,sh=519,rh=35044,Yi=35048,vl="300 es",vn=2e3,ws=2001;function Pu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Lr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Lu(){const r=Lr("canvas");return r.style.display="block",r}const Ml={};function Dr(...r){const t="THREE."+r.shift();console.log(t,...r)}function ah(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ut(...r){r=ah(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function jt(...r){r=ah(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Vi(...r){const t=r.join(" ");t in Ml||(Ml[t]=!0,Ut(...r))}function Du(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Iu={[Oa]:Oa,[za]:Ha,[ka]:ka,[Ms]:Ga,[Ba]:Ba,[Ha]:za,[Va]:Va,[Ga]:Ms};class vi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sa=Math.PI/180,Ir=180/Math.PI;function Mi(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[r&255]+Ue[r>>8&255]+Ue[r>>16&255]+Ue[r>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function $t(r,t,e){return Math.max(t,Math.min(e,r))}function Nu(r,t){return(r%t+t)%t}function ra(r,t,e){return(1-e)*r+e*t}function Uu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Vr(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oh(r,t){if(t.constructor===Float32Array)return r;const e=Vr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function lh(r,t){if(t.constructor===Float32Array)return r;const e=Vr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}const el=class el{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};el.prototype.isVector2=!0;let Ct=el;class ei{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],m=s[a+2],_=s[a+3];if(u!==_||c!==d||l!==f||h!==m){let g=c*d+l*f+h*m+u*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){const v=Math.acos(g),T=Math.sin(v);p=Math.sin(p*v)/T,o=Math.sin(o*v)/T,c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+_*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+m*o,u=u*p+_*o;const v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return t[e]=o*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-o*f,t[e+2]=l*m+h*f+o*d-c*u,t[e+3]=h*m-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),f=c(i/2),m=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nl=class nl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nl.prototype.isVector3=!0;let N=nl;const aa=new N,Sl=new ei,il=class il{constructor(t,e,n,i,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l)}set(t,e,n,i,s,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],v=i[1],T=i[4],S=i[7],b=i[2],E=i[5],x=i[8];return s[0]=a*_+o*v+c*b,s[3]=a*g+o*T+c*E,s[6]=a*p+o*S+c*x,s[1]=l*_+h*v+u*b,s[4]=l*g+h*T+u*E,s[7]=l*p+h*S+u*x,s[2]=d*_+f*v+m*b,s[5]=d*g+f*T+m*E,s[8]=d*p+f*S+m*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*c)*_,t[5]=(i*s-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oa.makeScale(t,e)),this}rotate(t){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oa.makeRotation(-t)),this}translate(t,e){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};il.prototype.isMatrix3=!0;let Bt=il;const oa=new Bt,bl=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){const r={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===se&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?Pr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Cr]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:bl,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:se,toXYZ:bl,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),r}const Kt=Fu();function Bn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Wi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let wi;class Ou{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{wi===void 0&&(wi=Lr("canvas")),wi.width=t.width,wi.height=t.height;const i=wi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=wi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Bn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bu=0;class Vo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(la(i[a].image)):s.push(la(i[a]))}else s=la(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function la(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ou.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}let zu=0;const ca=new N;class Be extends vi{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=Fn,i=Fn,s=Ze,a=Jn,o=En,c=nn,l=Be.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Mi(),this.name="",this.source=new Vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ca).x}get height(){return this.source.getSize(ca).y}get depth(){return this.source.getSize(ca).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=$c;Be.DEFAULT_ANISOTROPY=1;const sl=class sl{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(l+1)/2,S=(f+1)/2,b=(p+1)/2,E=(h+d)/4,x=(u+_)/4,M=(m+g)/4;return T>S&&T>b?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=E/n,s=x/n):S>b?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=E/i,s=M/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=x/s,i=M/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sl.prototype.isVector4=!0;let xe=sl;class ku extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Be({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Vo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qe extends ku{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ch extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gu extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Gr=class Gr{constructor(t,e,n,i,s,a,o,c,l,h,u,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l,h,u,d,f,m,_,g)}set(t,e,n,i,s,a,o,c,l,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Ei.setFromMatrixColumn(t,0).length(),s=1/Ei.setFromMatrixColumn(t,1).length(),a=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,m=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d+_*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,m=o*h,_=o*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hu,t,Vu)}lookAt(t,e,n){const i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Hn.crossVectors(n,je),Hn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Hn.crossVectors(n,je)),Hn.normalize(),Us.crossVectors(je,Hn),i[0]=Hn.x,i[4]=Us.x,i[8]=je.x,i[1]=Hn.y,i[5]=Us.y,i[9]=je.y,i[2]=Hn.z,i[6]=Us.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],T=n[7],S=n[11],b=n[15],E=i[0],x=i[4],M=i[8],A=i[12],C=i[1],P=i[5],I=i[9],z=i[13],L=i[2],B=i[6],q=i[10],k=i[14],it=i[3],G=i[7],O=i[11],K=i[15];return s[0]=a*E+o*C+c*L+l*it,s[4]=a*x+o*P+c*B+l*G,s[8]=a*M+o*I+c*q+l*O,s[12]=a*A+o*z+c*k+l*K,s[1]=h*E+u*C+d*L+f*it,s[5]=h*x+u*P+d*B+f*G,s[9]=h*M+u*I+d*q+f*O,s[13]=h*A+u*z+d*k+f*K,s[2]=m*E+_*C+g*L+p*it,s[6]=m*x+_*P+g*B+p*G,s[10]=m*M+_*I+g*q+p*O,s[14]=m*A+_*z+g*k+p*K,s[3]=v*E+T*C+S*L+b*it,s[7]=v*x+T*P+S*B+b*G,s[11]=v*M+T*I+S*q+b*O,s[15]=v*A+T*z+S*k+b*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15],v=c*f-l*d,T=o*f-l*u,S=o*d-c*u,b=a*f-l*h,E=a*d-c*h,x=a*u-o*h;return e*(_*v-g*T+p*S)-n*(m*v-g*b+p*E)+i*(m*T-_*b+p*x)-s*(m*S-_*E+g*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(s*h-o*c)+i*(s*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],v=e*o-n*a,T=e*c-i*a,S=e*l-s*a,b=n*c-i*o,E=n*l-s*o,x=i*l-s*c,M=h*_-u*m,A=h*g-d*m,C=h*p-f*m,P=u*g-d*_,I=u*p-f*_,z=d*p-f*g,L=v*z-T*I+S*P+b*C-E*A+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/L;return t[0]=(o*z-c*I+l*P)*B,t[1]=(i*I-n*z-s*P)*B,t[2]=(_*x-g*E+p*b)*B,t[3]=(d*E-u*x-f*b)*B,t[4]=(c*C-a*z-l*A)*B,t[5]=(e*z-i*C+s*A)*B,t[6]=(g*S-m*x-p*T)*B,t[7]=(h*x-d*S+f*T)*B,t[8]=(a*I-o*C+l*M)*B,t[9]=(n*C-e*I-s*M)*B,t[10]=(m*E-_*S+p*v)*B,t[11]=(u*S-h*E-f*v)*B,t[12]=(o*A-a*P-c*M)*B,t[13]=(e*P-n*A+i*M)*B,t[14]=(_*T-m*b-g*v)*B,t[15]=(h*b-u*T+d*v)*B,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,m=s*u,_=a*h,g=a*u,p=o*u,v=c*l,T=c*h,S=c*u,b=n.x,E=n.y,x=n.z;return i[0]=(1-(_+p))*b,i[1]=(f+S)*b,i[2]=(m-T)*b,i[3]=0,i[4]=(f-S)*E,i[5]=(1-(d+p))*E,i[6]=(g+v)*E,i[7]=0,i[8]=(m+T)*x,i[9]=(g-v)*x,i[10]=(1-(d+_))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Ei.set(i[0],i[1],i[2]).length();const o=Ei.set(i[4],i[5],i[6]).length(),c=Ei.set(i[8],i[9],i[10]).length();s<0&&(a=-a),pn.copy(this);const l=1/a,h=1/o,u=1/c;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,i,s,a,o=vn,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let m,_;if(c)m=s/(a-s),_=a*s/(a-s);else if(o===vn)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===ws)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=vn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let m,_;if(c)m=1/(a-s),_=a/(a-s);else if(o===vn)m=-2/(a-s),_=-(a+s)/(a-s);else if(o===ws)m=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Gr.prototype.isMatrix4=!0;let te=Gr;const Ei=new N,pn=new te,Hu=new N(0,0,0),Vu=new N(1,1,1),Hn=new N,Us=new N,je=new N,wl=new te,El=new ei;class An{constructor(t=0,e=0,n=0,i=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return El.setFromEuler(this),this.setFromQuaternion(El,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Wo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wu=0;const Tl=new N,Ti=new ei,Cn=new te,Fs=new N,es=new N,Xu=new N,qu=new ei,Al=new N(1,0,0),Rl=new N(0,1,0),Cl=new N(0,0,1),Pl={type:"added"},Yu={type:"removed"},Ai={type:"childadded",child:null},ha={type:"childremoved",child:null};class de extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new N,e=new An,n=new ei,i=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Bt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(Al,t)}rotateY(t){return this.rotateOnAxis(Rl,t)}rotateZ(t){return this.rotateOnAxis(Cl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Al,t)}translateY(t){return this.translateOnAxis(Rl,t)}translateZ(t){return this.translateOnAxis(Cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fs.copy(t):Fs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(es,Fs,this.up):Cn.lookAt(Fs,es,this.up),this.quaternion.setFromRotationMatrix(Cn),i&&(Cn.extractRotation(i.matrixWorld),Ti.setFromRotationMatrix(Cn),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pl),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yu),ha.child=t,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pl),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,Xu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,qu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}de.DEFAULT_UP=new N(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jt extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ku={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ku)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Os={h:0,s:0,l:0};function da(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class St{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Kt.workingColorSpace){if(t=Nu(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=da(a,s,t+1/3),this.g=da(a,s,t),this.b=da(a,s,t-1/3)}return Kt.colorSpaceToWorking(this,i),this}setStyle(t,e=Ce){function n(s){s!==void 0&&parseFloat(s)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Kt.workingToColorSpace(Fe.copy(this),t),Math.round($t(Fe.r*255,0,255))*65536+Math.round($t(Fe.g*255,0,255))*256+Math.round($t(Fe.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Fe.copy(this),e);const n=Fe.r,i=Fe.g,s=Fe.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Ce){Kt.workingToColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,i=Fe.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Os);const n=ra(Vn.h,Os.h,e),i=ra(Vn.s,Os.s,e),s=ra(Vn.l,Os.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new St;St.NAMES=hh;class Xo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new Xo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=n}clone(){return new qo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class yo extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const mn=new N,Pn=new N,fa=new N,Ln=new N,Ri=new N,Ci=new N,Ll=new N,pa=new N,ma=new N,ga=new N,xa=new xe,_a=new xe,va=new xe;class un{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mn.subVectors(t,e),i.cross(mn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){mn.subVectors(i,e),Pn.subVectors(n,e),fa.subVectors(t,e);const a=mn.dot(mn),o=mn.dot(Pn),c=mn.dot(fa),l=Pn.dot(Pn),h=Pn.dot(fa),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return s.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,i,s,a,o,c){return this.getBarycoord(t,e,n,i,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ln.x),c.addScaledVector(a,Ln.y),c.addScaledVector(o,Ln.z),c)}static getInterpolatedAttribute(t,e,n,i,s,a){return xa.setScalar(0),_a.setScalar(0),va.setScalar(0),xa.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,n),va.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(xa,s.x),a.addScaledVector(_a,s.y),a.addScaledVector(va,s.z),a}static isFrontFacing(t,e,n,i){return mn.subVectors(n,e),Pn.subVectors(t,e),mn.cross(Pn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),mn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return un.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Ri.subVectors(i,n),Ci.subVectors(s,n),pa.subVectors(t,n);const c=Ri.dot(pa),l=Ci.dot(pa);if(c<=0&&l<=0)return e.copy(n);ma.subVectors(t,i);const h=Ri.dot(ma),u=Ci.dot(ma);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Ri,a);ga.subVectors(t,s);const f=Ri.dot(ga),m=Ci.dot(ga);if(m>=0&&f<=m)return e.copy(s);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Ci,o);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Ll.subVectors(s,i),o=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(Ll,o);const p=1/(g+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Ri,a).addScaledVector(Ci,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Si{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(s,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bs.copy(n.boundingBox)),Bs.applyMatrix4(t.matrixWorld),this.union(Bs)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ns),zs.subVectors(this.max,ns),Pi.subVectors(t.a,ns),Li.subVectors(t.b,ns),Di.subVectors(t.c,ns),Wn.subVectors(Li,Pi),Xn.subVectors(Di,Li),ai.subVectors(Pi,Di);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ai.y,ai.x,0];return!Ma(e,Pi,Li,Di,zs)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,Pi,Li,Di,zs))?!1:(ks.crossVectors(Wn,Xn),e=[ks.x,ks.y,ks.z],Ma(e,Pi,Li,Di,zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Dn=[new N,new N,new N,new N,new N,new N,new N,new N],gn=new N,Bs=new Si,Pi=new N,Li=new N,Di=new N,Wn=new N,Xn=new N,ai=new N,ns=new N,zs=new N,ks=new N,oi=new N;function Ma(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){oi.fromArray(r,s);const o=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),c=t.dot(oi),l=e.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Se=new N,Gs=new Ct;let $u=0;class rn extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$u++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?Vr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):oh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):lh(t,this.array)}}class uh extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class dh extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Zu=new Si,is=new N,Sa=new N;class bi{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Zu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);const e=is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(is,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(Sa)),this.expandByPoint(is.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Ju=0;const hn=new te,ba=new de,Ii=new N,tn=new Si,ss=new Si,Re=new N;class _e extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pu(t)?dh:uh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Bt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return ba.lookAt(t),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(tn.min,ss.min),tn.expandByPoint(Re),Re.addVectors(tn.max,ss.max),tn.expandByPoint(Re)):(tn.expandByPoint(ss.min),tn.expandByPoint(ss.max))}tn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Re.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Re.fromBufferAttribute(o,l),c&&(Ii.fromBufferAttribute(t,l),Re.add(Ii)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new N,c[A]=new N;const h=new N,u=new N,d=new N,f=new Ct,m=new Ct,_=new Ct,g=new N,p=new N;function v(A,C,P){l[A]=l[C]=l[P]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,P),f.fromBufferAttribute(s,A),m.fromBufferAttribute(s,C),_.fromBufferAttribute(s,P),u.sub(h),d.sub(h),m.sub(f),_.sub(f);const I=1/(m.x*_.y-_.x*m.y);isFinite(I)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(I),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(I),o[A].add(g),o[C].add(g),o[P].add(g),c[A].add(p),c[C].add(p),c[P].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let A=0,C=T.length;A<C;++A){const P=T[A],I=P.start,z=P.count;for(let L=I,B=I+z;L<B;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const S=new N,b=new N,E=new N,x=new N;function M(A){E.fromBufferAttribute(i,A),x.copy(E);const C=o[A];S.copy(C),S.sub(E.multiplyScalar(E.dot(C))).normalize(),b.crossVectors(x,C);const I=b.dot(c[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,I)}for(let A=0,C=n.count;A<C;++A)l[A]&&M(A);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new N,s=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new rn(d,h,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rh,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Dl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Dl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Dl(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Mi()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const ke=new N;class Nr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Vr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Dr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Nr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Dr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):oh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):lh(t,this.data.array)}}const ya=new N,ju=new N,td=new Bt;class $n{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ya.subVectors(n,e).cross(ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(ya),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||td.getNormalMatrix(t),i=this.coplanarPoint(ya).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ed=0;class ni extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=_s,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fh extends ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ni;const rs=new N,Ui=new N,Fi=new N,Oi=new Ct,as=new Ct,ph=new te,Hs=new N,os=new N,Vs=new N,Il=new Ct,wa=new Ct,Nl=new Ct;class nd extends de{constructor(t=new fh){if(super(),this.isSprite=!0,this.type="Sprite",Ni===void 0){Ni=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qu(e,5);Ni.setIndex([0,1,2,0,2,3]),Ni.setAttribute("position",new Nr(n,3,0,!1)),Ni.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=Ni,this.material=t,this.center=new Ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ui.setFromMatrixScale(this.matrixWorld),ph.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ui.multiplyScalar(-Fi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Ws(Hs.set(-.5,-.5,0),Fi,a,Ui,i,s),Ws(os.set(.5,-.5,0),Fi,a,Ui,i,s),Ws(Vs.set(.5,.5,0),Fi,a,Ui,i,s),Il.set(0,0),wa.set(1,0),Nl.set(1,1);let o=t.ray.intersectTriangle(Hs,os,Vs,!1,rs);if(o===null&&(Ws(os.set(-.5,.5,0),Fi,a,Ui,i,s),wa.set(0,1),o=t.ray.intersectTriangle(Hs,Vs,os,!1,rs),o===null))return;const c=t.ray.origin.distanceTo(rs);c<t.near||c>t.far||e.push({distance:c,point:rs.clone(),uv:un.getInterpolation(rs,Hs,os,Vs,Il,wa,Nl,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Ws(r,t,e,n,i,s){Oi.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(as.x=s*Oi.x-i*Oi.y,as.y=i*Oi.x+s*Oi.y):as.copy(Oi),r.copy(t),r.x+=as.x,r.y+=as.y,r.applyMatrix4(ph)}const In=new N,Ea=new N,Xs=new N,qs=new N;class Wr{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ea.copy(t).add(e).multiplyScalar(.5),Xs.copy(e).sub(t).normalize(),qs.copy(this.origin).sub(Ea);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Xs),o=qs.dot(this.direction),c=-qs.dot(Xs),l=qs.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=s*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ea).addScaledVector(Xs,d),f}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);const n=In.dot(this.direction),i=In.dot(In)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,i,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,g=e.z-a.z,p=n.x-a.x,v=n.y-a.y,T=n.z-a.z,S=Math.abs(c),b=Math.abs(l),E=Math.abs(h);let x,M,A,C,P,I,z,L,B,q,k,it;if(S>=b&&S>=E?(A=c,I=u,B=m,it=p,c>=0?(x=l,M=h,C=d,P=f,z=_,L=g,q=v,k=T):(x=h,M=l,C=f,P=d,z=g,L=_,q=T,k=v)):b>=E?(A=l,I=d,B=_,it=v,l>=0?(x=h,M=c,C=f,P=u,z=g,L=m,q=T,k=p):(x=c,M=h,C=u,P=f,z=m,L=g,q=p,k=T)):(A=h,I=f,B=g,it=T,h>=0?(x=c,M=l,C=u,P=d,z=m,L=_,q=p,k=v):(x=l,M=c,C=d,P=u,z=_,L=m,q=v,k=p)),A===0)return null;const G=x/A,O=M/A,K=1/A,st=C-G*I,bt=P-O*I,X=z-G*B,tt=L-O*B,xt=q-G*it,Z=k-O*it,nt=xt*tt-Z*X,_t=st*Z-bt*xt,Zt=X*bt-tt*st;if(i){if(nt<0||_t<0||Zt<0)return null}else if((nt<0||_t<0||Zt<0)&&(nt>0||_t>0||Zt>0))return null;const wt=nt+_t+Zt;if(wt===0)return null;const Ht=K*(nt*I+_t*B+Zt*it);return(wt>0?Ht<0:Ht>0)?null:this.at(Ht/wt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sn extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ul=new te,li=new Wr,Ys=new bi,Fl=new N,Ks=new N,$s=new N,Zs=new N,Ta=new N,Js=new N,Ol=new N,Qs=new N;class Lt extends de{constructor(t=new _e,e=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Js.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],u=s[c];h!==0&&(Ta.fromBufferAttribute(u,t),a?Js.addScaledVector(Ta,h):Js.addScaledVector(Ta.sub(e),h))}e.add(Js)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(s),li.copy(t.ray).recast(t.near),!(Ys.containsPoint(li.origin)===!1&&(li.intersectSphere(Ys,Fl)===null||li.origin.distanceToSquared(Fl)>(t.far-t.near)**2))&&(Ul.copy(s).invert(),li.copy(t.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,b=T;S<b;S+=3){const E=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);i=js(this,p,t,n,l,h,u,E,x,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=o.getX(g),T=o.getX(g+1),S=o.getX(g+2);i=js(this,a,t,n,l,h,u,v,T,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,b=T;S<b;S+=3){const E=S,x=S+1,M=S+2;i=js(this,p,t,n,l,h,u,E,x,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=g,T=g+1,S=g+2;i=js(this,a,t,n,l,h,u,v,T,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function id(r,t,e,n,i,s,a,o){let c;if(t.side===Xe?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,t.side===xi,o),c===null)return null;Qs.copy(o),Qs.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Qs);return l<e.near||l>e.far?null:{distance:l,point:Qs.clone(),object:r}}function js(r,t,e,n,i,s,a,o,c,l){r.getVertexPosition(o,Ks),r.getVertexPosition(c,$s),r.getVertexPosition(l,Zs);const h=id(r,t,e,n,Ks,$s,Zs,Ol);if(h){const u=new N;un.getBarycoord(Ol,Ks,$s,Zs,u),i&&(h.uv=un.getInterpolatedAttribute(i,o,c,l,u,new Ct)),s&&(h.uv1=un.getInterpolatedAttribute(s,o,c,l,u,new Ct)),a&&(h.normal=un.getInterpolatedAttribute(a,o,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new N,materialIndex:0};un.getNormal(Ks,$s,Zs,d.normal),h.face=d,h.barycoord=u}return h}class mh extends Be{constructor(t=null,e=1,n=1,i,s,a,o,c,l=Le,h=Le,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bl extends rn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bi=new te,zl=new te,tr=[],kl=new Si,sd=new te,ls=new Lt,cs=new bi;class zn extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),kl.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(kl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),cs.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),t.ray.intersectsSphere(cs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Bi),zl.multiplyMatrices(n,Bi),ls.matrixWorld=zl,ls.raycast(t,tr);for(let a=0,o=tr.length;a<o;a++){const c=tr[a];c.instanceId=s,c.object=this,e.push(c)}tr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new mh(new Float32Array(i*this.count),i,this.count,zo,_n));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ci=new bi,rd=new Ct(.5,.5),er=new N;class Es{constructor(t=new $n,e=new $n,n=new $n,i=new $n,s=new $n,a=new $n){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],_=s[9],g=s[10],p=s[11],v=s[12],T=s[13],S=s[14],b=s[15];if(i[0].setComponents(l-a,f-h,p-m,b-v).normalize(),i[1].setComponents(l+a,f+h,p+m,b+v).normalize(),i[2].setComponents(l+o,f+u,p+_,b+T).normalize(),i[3].setComponents(l-o,f-u,p-_,b-T).normalize(),n)i[4].setComponents(c,d,g,S).normalize(),i[5].setComponents(l-c,f-d,p-g,b-S).normalize();else if(i[4].setComponents(l-c,f-d,p-g,b-S).normalize(),e===vn)i[5].setComponents(l+c,f+d,p+g,b+S).normalize();else if(e===ws)i[5].setComponents(c,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){ci.center.set(0,0,0);const e=rd.distanceTo(t.center);return ci.radius=.7071067811865476+e,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(er.x=i.normal.x>0?t.max.x:t.min.x,er.y=i.normal.y>0?t.max.y:t.min.y,er.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(er)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Gl=new te;class Yo{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const s=e[i];Gl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Es),n[i].setFromProjectionMatrix(Gl,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Es),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Yo().copy(this)}}class gh extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ur=new N,Fr=new N,Hl=new te,hs=new Wr,nr=new bi,Aa=new N,Vl=new N;let ad=class extends de{constructor(t=new _e,e=new gh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ur.fromBufferAttribute(e,i-1),Fr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ur.distanceTo(Fr);t.setAttribute("lineDistance",new ee(n,1))}else Ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(i),nr.radius+=s,t.ray.intersectsSphere(nr)===!1)return;Hl.copy(i).invert(),hs.copy(t.ray).applyMatrix4(Hl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){const p=h.getX(_),v=h.getX(_+1),T=ir(this,t,hs,c,p,v,_);T&&e.push(T)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=ir(this,t,hs,c,_,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){const p=ir(this,t,hs,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=ir(this,t,hs,c,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ir(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if(Ur.fromBufferAttribute(o,i),Fr.fromBufferAttribute(o,s),e.distanceSqToSegment(Ur,Fr,Aa,Vl)>n)return;Aa.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Aa);if(!(l<t.near||l>t.far))return{distance:l,point:Vl.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Wl=new N,Xl=new N;class od extends ad{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Wl.fromBufferAttribute(e,i),Xl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Wl.distanceTo(Xl);t.setAttribute("lineDistance",new ee(n,1))}else Ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xh extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ql=new te,wo=new Wr,sr=new bi,rr=new N;class ld extends de{constructor(t=new _e,e=new xh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(i),sr.radius+=s,t.ray.intersectsSphere(sr)===!1)return;ql.copy(i).invert(),wo.copy(t.ray).applyMatrix4(ql);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,_=f;m<_;m++){const g=l.getX(m);rr.fromBufferAttribute(u,g),Yl(rr,g,c,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)rr.fromBufferAttribute(u,m),Yl(rr,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Yl(r,t,e,n,i,s,a){const o=wo.distanceSqToPoint(r);if(o<e){const c=new N;wo.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class _h extends Be{constructor(t=[],e=Xi,n,i,s,a,o,c,l,h){super(t,e,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yi extends Be{constructor(t,e,n,i,s,a,o,c,l){super(t,e,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ki extends Be{constructor(t,e,n=Tn,i,s,a,o=Le,c=Le,l,h=jn,u=1){if(h!==jn&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class vh extends Ki{constructor(t,e=Tn,n=Xi,i,s,a=Le,o=Le,c,l=jn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Mh extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ae extends _e{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,s,0),m("z","y","x",1,-1,n,e,-t,a,s,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function m(_,g,p,v,T,S,b,E,x,M,A){const C=S/x,P=b/M,I=S/2,z=b/2,L=E/2,B=x+1,q=M+1;let k=0,it=0;const G=new N;for(let O=0;O<q;O++){const K=O*P-z;for(let st=0;st<B;st++){const bt=st*C-I;G[_]=bt*v,G[g]=K*T,G[p]=L,l.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[p]=E>0?1:-1,h.push(G.x,G.y,G.z),u.push(st/x),u.push(1-O/M),k+=1}}for(let O=0;O<M;O++)for(let K=0;K<x;K++){const st=d+K+B*O,bt=d+K+B*(O+1),X=d+(K+1)+B*(O+1),tt=d+(K+1)+B*O;c.push(st,bt,tt),c.push(bt,X,tt),it+=6}o.addGroup(f,it,A),f+=it,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Rs extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],c=[],l=new N,h=new Ct;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qe extends _e{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function v(){const S=new N,b=new N;let E=0;const x=(e-t)/n;for(let M=0;M<=s;M++){const A=[],C=M/s,P=C*(e-t)+t;for(let I=0;I<=i;I++){const z=I/i,L=z*c+o,B=Math.sin(L),q=Math.cos(L);b.x=P*B,b.y=-C*n+g,b.z=P*q,u.push(b.x,b.y,b.z),S.set(B,x,q).normalize(),d.push(S.x,S.y,S.z),f.push(z,1-C),A.push(m++)}_.push(A)}for(let M=0;M<i;M++)for(let A=0;A<s;A++){const C=_[A][M],P=_[A+1][M],I=_[A+1][M+1],z=_[A][M+1];(t>0||A!==0)&&(h.push(C,P,z),E+=3),(e>0||A!==s-1)&&(h.push(P,I,z),E+=3)}l.addGroup(p,E,0),p+=E}function T(S){const b=m,E=new Ct,x=new N;let M=0;const A=S===!0?t:e,C=S===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),m++;const P=m;for(let I=0;I<=i;I++){const L=I/i*c+o,B=Math.cos(L),q=Math.sin(L);x.x=A*q,x.y=g*C,x.z=A*B,u.push(x.x,x.y,x.z),d.push(0,C,0),E.x=B*.5+.5,E.y=q*.5*C+.5,f.push(E.x,E.y),m++}for(let I=0;I<i;I++){const z=b+I,L=P+I;S===!0?h.push(L,L+1,z):h.push(L+1,L,z),M+=3}l.addGroup(p,M,S===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Or extends qe{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Or(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ko extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),l(n),h(),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(s.slice(),3)),this.setAttribute("uv",new ee(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const T=new N,S=new N,b=new N;for(let E=0;E<e.length;E+=3)f(e[E+0],T),f(e[E+1],S),f(e[E+2],b),c(T,S,b,v)}function c(v,T,S,b){const E=b+1,x=[];for(let M=0;M<=E;M++){x[M]=[];const A=v.clone().lerp(S,M/E),C=T.clone().lerp(S,M/E),P=E-M;for(let I=0;I<=P;I++)I===0&&M===E?x[M][I]=A:x[M][I]=A.clone().lerp(C,I/P)}for(let M=0;M<E;M++)for(let A=0;A<2*(E-M)-1;A++){const C=Math.floor(A/2);A%2===0?(d(x[M][C+1]),d(x[M+1][C]),d(x[M][C])):(d(x[M][C+1]),d(x[M+1][C+1]),d(x[M+1][C]))}}function l(v){const T=new N;for(let S=0;S<s.length;S+=3)T.x=s[S+0],T.y=s[S+1],T.z=s[S+2],T.normalize().multiplyScalar(v),s[S+0]=T.x,s[S+1]=T.y,s[S+2]=T.z}function h(){const v=new N;for(let T=0;T<s.length;T+=3){v.x=s[T+0],v.y=s[T+1],v.z=s[T+2];const S=g(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;a.push(S,1-b)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){const T=a[v+0],S=a[v+2],b=a[v+4],E=Math.max(T,S,b),x=Math.min(T,S,b);E>.9&&x<.1&&(T<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,T){const S=v*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function m(){const v=new N,T=new N,S=new N,b=new N,E=new Ct,x=new Ct,M=new Ct;for(let A=0,C=0;A<s.length;A+=9,C+=6){v.set(s[A+0],s[A+1],s[A+2]),T.set(s[A+3],s[A+4],s[A+5]),S.set(s[A+6],s[A+7],s[A+8]),E.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),b.copy(v).add(T).add(S).divideScalar(3);const P=g(b);_(E,C+0,v,P),_(x,C+2,T,P),_(M,C+4,S,P)}}function _(v,T,S,b){b<0&&v.x===1&&(a[T]=v.x-1),S.x===0&&S.z===0&&(a[T]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.vertices,t.indices,t.radius,t.detail)}}class $o extends Ko{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $o(t.radius,t.detail)}}class Oe extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const v=p*d-a;for(let T=0;T<l;T++){const S=T*u-s;m.push(S,-v,0),_.push(0,0,1),g.push(T/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const T=v+l*p,S=v+l*(p+1),b=v+1+l*(p+1),E=v+1+l*p;f.push(T,S,E),f.push(S,b,E)}this.setIndex(f),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Cs extends _e{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new N,d=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const v=[],T=p/n,S=a+T*o,b=t*Math.cos(S),E=Math.sqrt(t*t-b*b);let x=0;p===0&&a===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){const A=M/e,C=i+A*s;u.x=-E*Math.cos(C),u.y=b,u.z=E*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(A+x,1-T),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const T=h[p][v+1],S=h[p][v],b=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&f.push(T,S,E),(p!==n-1||c<Math.PI)&&f.push(S,b,E)}this.setIndex(f),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xr extends _e{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],h=[],u=[],d=new N,f=new N,m=new N;for(let _=0;_<=n;_++){const g=a+_/n*o;for(let p=0;p<=i;p++){const v=p/i*s;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){const p=(i+1)*_+g-1,v=(i+1)*(_-1)+g-1,T=(i+1)*(_-1)+g,S=(i+1)*_+g;c.push(p,v,S),c.push(v,T,S)}this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function $i(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];if(Kl(i))i.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Kl(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ge(r){const t={};for(let e=0;e<r.length;e++){const n=$i(r[e]);for(const i in n)t[i]=n[i]}return t}function Kl(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function cd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Sh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Ts={clone:$i,merge:Ge};var hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class We extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new St().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new te().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class bh extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ft extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dd extends Ft{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class fd extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pd extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qr extends de{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class yh extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ra=new te,$l=new N,Zl=new N;class Zo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;$l.setFromMatrixPosition(t.matrixWorld),e.position.copy($l),Zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ra.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ra,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,c=i?i.x/s.x:0,l=i?i.y/s.y:0;t.coordinateSystem===ws||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Ra)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ar=new N,or=new ei,Sn=new N;class wh extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ar,or,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,or,Sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ar,or,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,or,Sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const qn=new N,Jl=new Ct,Ql=new Ct;class $e extends wh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Jl,Ql),e.subVectors(Ql,Jl)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(sa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class md extends Zo{constructor(){super(new $e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ir*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Yr extends qr{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new md}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class gd extends Zo{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0}}class vs extends qr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Jo extends wh{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class xd extends Zo{constructor(){super(new Jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class br extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new xd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const zi=-90,ki=1;class Eo extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new $e(zi,ki,t,e);i.layers=this.layers,this.add(i);const s=new $e(zi,ki,t,e);s.layers=this.layers,this.add(s);const a=new $e(zi,ki,t,e);a.layers=this.layers,this.add(a);const o=new $e(zi,ki,t,e);o.layers=this.layers,this.add(o);const c=new $e(zi,ki,t,e);c.layers=this.layers,this.add(c);const l=new $e(zi,ki,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class _d extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class vd{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Md.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Md(){this._document.hidden===!1&&this.reset()}const jl=new te;class Sd{constructor(t,e,n=0,i=1/0){this.ray=new Wr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jl),this}intersectObject(t,e=!0,n=[]){return To(t,this,n,e),n.sort(tc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)To(t[i],this,n,e);return n.sort(tc),n}}function tc(r,t){return r.distance-t.distance}function To(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)To(s[a],t,e,!0)}}class bd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ut("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ec(r,t,e,n){const i=yd(n);switch(e){case th:return r*t;case zo:return r*t/i.components*i.byteLength;case ko:return r*t/i.components*i.byteLength;case _i:return r*t*2/i.components*i.byteLength;case Go:return r*t*2/i.components*i.byteLength;case eh:return r*t*3/i.components*i.byteLength;case En:return r*t*4/i.components*i.byteLength;case Ho:return r*t*4/i.components*i.byteLength;case _r:case vr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Mr:case Sr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case qa:case Ka:return Math.max(r,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(r,8)*Math.max(t,8)/2;case $a:case Za:case Qa:case ja:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Ar:case to:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case io:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case so:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ro:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ao:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case oo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case lo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case co:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ho:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case uo:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case fo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case po:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case mo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case go:case xo:case _o:return Math.ceil(r/4)*Math.ceil(t/4)*16;case vo:case Mo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Rr:case So:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yd(r){switch(r){case nn:case Zc:return{byteLength:1,components:1};case ys:case Jc:case Je:return{byteLength:2,components:1};case Oo:case Bo:return{byteLength:2,components:4};case Tn:case Fo:case _n:return{byteLength:4,components:1};case Qc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Co}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Co);function Eh(){let r=null,t=!1,e=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function wd(r){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];r.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(r.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ld=`#ifdef USE_AOMAP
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
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,zd=`#ifdef USE_BUMPMAP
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kd=`#define PI 3.141592653589793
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
} // validated`,$d=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,df=`#ifdef USE_GRADIENTMAP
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
}`,ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xf=`#ifdef USE_ENVMAP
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
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bf=`PhysicalMaterial material;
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
#endif`,yf=`uniform sampler2D dfgLUT;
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
}`,wf=`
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uf=`#if defined( USE_POINTS_UV )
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
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zf=`#if defined( USE_MORPHCOLORS )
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
#endif`,kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kf=`#ifdef USE_NORMALMAP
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
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hp=`float getShadowMask() {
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
}`,up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tp=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform float backgroundBlurriness;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`#include <common>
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
}`,Dp=`#if DEPTH_PACKING == 3200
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
}`,Ip=`#define DISTANCE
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
}`,Np=`#define DISTANCE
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`uniform float scale;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,kp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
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
}`,Vp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,Xp=`#define NORMAL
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
}`,qp=`#define NORMAL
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
}`,Yp=`#define PHONG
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
}`,Kp=`#define PHONG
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
}`,$p=`#define STANDARD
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
}`,Zp=`#define STANDARD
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
}`,Jp=`#define TOON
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
}`,Qp=`#define TOON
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
}`,jp=`uniform float size;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,n0=`uniform vec3 color;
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
}`,i0=`uniform float rotation;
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
}`,s0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Ed,alphahash_pars_fragment:Td,alphamap_fragment:Ad,alphamap_pars_fragment:Rd,alphatest_fragment:Cd,alphatest_pars_fragment:Pd,aomap_fragment:Ld,aomap_pars_fragment:Dd,batching_pars_vertex:Id,batching_vertex:Nd,begin_vertex:Ud,beginnormal_vertex:Fd,bsdfs:Od,iridescence_fragment:Bd,bumpmap_pars_fragment:zd,clipping_planes_fragment:kd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Hd,clipping_planes_vertex:Vd,color_fragment:Wd,color_pars_fragment:Xd,color_pars_vertex:qd,color_vertex:Yd,common:Kd,defaultnormal_vertex:$d,displacementmap_pars_vertex:Zd,displacementmap_vertex:Jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:jd,colorspace_fragment:tf,colorspace_pars_fragment:ef,envmap_fragment:nf,envmap_common_pars_fragment:sf,envmap_pars_fragment:rf,envmap_pars_vertex:af,envmap_physical_pars_fragment:xf,envmap_vertex:of,fog_vertex:lf,fog_pars_vertex:cf,fog_fragment:hf,fog_pars_fragment:uf,gradientmap_pars_fragment:df,lightmap_pars_fragment:ff,lights_lambert_fragment:pf,lights_lambert_pars_fragment:mf,lights_pars_begin:gf,lights_toon_fragment:_f,lights_toon_pars_fragment:vf,lights_phong_fragment:Mf,lights_phong_pars_fragment:Sf,lights_physical_fragment:bf,lights_physical_pars_fragment:yf,lights_fragment_begin:wf,lights_fragment_maps:Ef,lights_fragment_end:Tf,lightprobes_pars_fragment:Af,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:Lf,map_fragment:Df,map_pars_fragment:If,map_particle_fragment:Nf,map_particle_pars_fragment:Uf,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:Of,morphinstance_vertex:Bf,morphcolor_vertex:zf,morphnormal_vertex:kf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Hf,normal_fragment_begin:Vf,normal_fragment_maps:Wf,normal_pars_fragment:Xf,normal_pars_vertex:qf,normal_vertex:Yf,normalmap_pars_fragment:Kf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:Qf,opaque_fragment:jf,packing:tp,premultiplied_alpha_fragment:ep,project_vertex:np,dithering_fragment:ip,dithering_pars_fragment:sp,roughnessmap_fragment:rp,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:op,shadowmap_pars_vertex:lp,shadowmap_vertex:cp,shadowmask_pars_fragment:hp,skinbase_vertex:up,skinning_pars_vertex:dp,skinning_vertex:fp,skinnormal_vertex:pp,specularmap_fragment:mp,specularmap_pars_fragment:gp,tonemapping_fragment:xp,tonemapping_pars_fragment:_p,transmission_fragment:vp,transmission_pars_fragment:Mp,uv_pars_fragment:Sp,uv_pars_vertex:bp,uv_vertex:yp,worldpos_vertex:wp,background_vert:Ep,background_frag:Tp,backgroundCube_vert:Ap,backgroundCube_frag:Rp,cube_vert:Cp,cube_frag:Pp,depth_vert:Lp,depth_frag:Dp,distance_vert:Ip,distance_frag:Np,equirect_vert:Up,equirect_frag:Fp,linedashed_vert:Op,linedashed_frag:Bp,meshbasic_vert:zp,meshbasic_frag:kp,meshlambert_vert:Gp,meshlambert_frag:Hp,meshmatcap_vert:Vp,meshmatcap_frag:Wp,meshnormal_vert:Xp,meshnormal_frag:qp,meshphong_vert:Yp,meshphong_frag:Kp,meshphysical_vert:$p,meshphysical_frag:Zp,meshtoon_vert:Jp,meshtoon_frag:Qp,points_vert:jp,points_frag:t0,shadow_vert:e0,shadow_frag:n0,sprite_vert:i0,sprite_frag:s0},Mt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},wn={basic:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ge([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ge([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ge([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new St(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ge([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ge([Mt.points,Mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ge([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ge([Mt.common,Mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ge([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ge([Mt.sprite,Mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Ge([Mt.common,Mt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Ge([Mt.lights,Mt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};wn.physical={uniforms:Ge([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const lr={r:0,b:0,g:0},r0=new te,Th=new Bt;Th.set(-1,0,0,0,1,0,0,0,1);function a0(r,t,e,n,i,s){const a=new St(0);let o=i===!0?0:1,c,l,h=null,u=0,d=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){const S=v.backgroundBlurriness>0;T=t.get(T,S)}return T}function m(v){let T=!1;const S=f(v);S===null?g(a,o):S&&S.isColor&&(g(S,1),T=!0);const b=r.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(v,T){const S=f(T);S&&S.isCubeTexture?(l===void 0&&(l=new Lt(new ae(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:$i(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(r0.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Th),l.material.toneMapped=Kt.getTransfer(S.colorSpace)!==se,(h!==S||u!==S.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Lt(new Oe(2,2),new We({name:"BackgroundMaterial",uniforms:$i(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(S.colorSpace)!==se,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,T){v.getRGB(lr,Sh(r)),e.buffers.color.setClear(lr.r,lr.g,lr.b,T,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:_,dispose:p}}function o0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(P,I,z,L,B){let q=!1;const k=u(P,L,z,I);s!==k&&(s=k,l(s.object)),q=f(P,L,z,B),q&&m(P,L,z,B),B!==null&&t.update(B,r.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(P,I,z,L),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return r.createVertexArray()}function l(P){return r.bindVertexArray(P)}function h(P){return r.deleteVertexArray(P)}function u(P,I,z,L){const B=L.wireframe===!0;let q=n[I.id];q===void 0&&(q={},n[I.id]=q);const k=P.isInstancedMesh===!0?P.id:0;let it=q[k];it===void 0&&(it={},q[k]=it);let G=it[z.id];G===void 0&&(G={},it[z.id]=G);let O=G[B];return O===void 0&&(O=d(c()),G[B]=O),O}function d(P){const I=[],z=[],L=[];for(let B=0;B<e;B++)I[B]=0,z[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,I,z,L){const B=s.attributes,q=I.attributes;let k=0;const it=z.getAttributes();for(const G in it)if(it[G].location>=0){const K=B[G];let st=q[G];if(st===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(st=P.instanceColor)),K===void 0||K.attribute!==st||st&&K.data!==st.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function m(P,I,z,L){const B={},q=I.attributes;let k=0;const it=z.getAttributes();for(const G in it)if(it[G].location>=0){let K=q[G];K===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));const st={};st.attribute=K,K&&K.data&&(st.data=K.data),B[G]=st,k++}s.attributes=B,s.attributesNum=k,s.index=L}function _(){const P=s.newAttributes;for(let I=0,z=P.length;I<z;I++)P[I]=0}function g(P){p(P,0)}function p(P,I){const z=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;z[P]=1,L[P]===0&&(r.enableVertexAttribArray(P),L[P]=1),B[P]!==I&&(r.vertexAttribDivisor(P,I),B[P]=I)}function v(){const P=s.newAttributes,I=s.enabledAttributes;for(let z=0,L=I.length;z<L;z++)I[z]!==P[z]&&(r.disableVertexAttribArray(z),I[z]=0)}function T(P,I,z,L,B,q,k){k===!0?r.vertexAttribIPointer(P,I,z,B,q):r.vertexAttribPointer(P,I,z,L,B,q)}function S(P,I,z,L){_();const B=L.attributes,q=z.getAttributes(),k=I.defaultAttributeValues;for(const it in q){const G=q[it];if(G.location>=0){let O=B[it];if(O===void 0&&(it==="instanceMatrix"&&P.instanceMatrix&&(O=P.instanceMatrix),it==="instanceColor"&&P.instanceColor&&(O=P.instanceColor)),O!==void 0){const K=O.normalized,st=O.itemSize,bt=t.get(O);if(bt===void 0)continue;const X=bt.buffer,tt=bt.type,xt=bt.bytesPerElement,Z=tt===r.INT||tt===r.UNSIGNED_INT||O.gpuType===Fo;if(O.isInterleavedBufferAttribute){const nt=O.data,_t=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,Zt=O.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let wt=0;wt<G.locationSize;wt++)p(G.location+wt,nt.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let wt=0;wt<G.locationSize;wt++)g(G.location+wt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let wt=0;wt<G.locationSize;wt++)T(G.location+wt,st/G.locationSize,tt,K,_t*xt,(Zt+st/G.locationSize*wt)*xt,Z)}else{if(O.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)p(G.location+nt,O.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let nt=0;nt<G.locationSize;nt++)g(G.location+nt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let nt=0;nt<G.locationSize;nt++)T(G.location+nt,st/G.locationSize,tt,K,st*xt,st/G.locationSize*nt*xt,Z)}}else if(k!==void 0){const K=k[it];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(G.location,K);break;case 3:r.vertexAttrib3fv(G.location,K);break;case 4:r.vertexAttrib4fv(G.location,K);break;default:r.vertexAttrib1fv(G.location,K)}}}}v()}function b(){A();for(const P in n){const I=n[P];for(const z in I){const L=I[z];for(const B in L){const q=L[B];for(const k in q)h(q[k].object),delete q[k];delete L[B]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;const I=n[P.id];for(const z in I){const L=I[z];for(const B in L){const q=L[B];for(const k in q)h(q[k].object),delete q[k];delete L[B]}}delete n[P.id]}function x(P){for(const I in n){const z=n[I];for(const L in z){const B=z[L];if(B[P.id]===void 0)continue;const q=B[P.id];for(const k in q)h(q[k].object),delete q[k];delete B[P.id]}}}function M(P){for(const I in n){const z=n[I],L=P.isInstancedMesh===!0?P.id:0,B=z[L];if(B!==void 0){for(const q in B){const k=B[q];for(const it in k)h(k[it].object),delete k[it];delete B[q]}delete z[L],Object.keys(z).length===0&&delete n[I]}}}function A(){C(),a=!0,s!==i&&(s=i,l(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function l0(r,t,e){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(r.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function c0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==En&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const M=x===Je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==nn&&x!==_n&&!M&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Ut("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,maxSamples:b,samples:E}}function h0(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new $n,o=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{const v=s?0:n,T=v*4;let S=p.clippingState||null;c.value=S,S=h(m,d,T,f);for(let b=0;b!==T;++b)S[b]=e[b];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,S=f;T!==_;++T,S+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}class Qo extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new _h(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ae(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:mi});s.uniforms.tEquirect.value=e;const a=new Lt(i,s),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=Ze),new Eo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const nc=256,u0=3,d0=20,Ah=256,Rh=16,f0=3,p0=new N,m0=new St;class Br{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Eo(1,10,null),this._boxMesh=new Lt(new ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=p0}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(m0));const g=new Eo(n,i,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nc,Uu(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===Ss?this._setSize(t.image.length===0?nc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=ic(t,!1,!1),n=Math.log2(t)-u0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ic(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Xi||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=rc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g0(),this._integrationMaterial=x0());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Rh);for(let a=0;a<=n;a++){const o=Br.lodToRoughness(a,n);if(a>n-f0)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(Ah*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_0());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}}function ic(r,t,e){return new Qo(r,{minFilter:Jn,generateMipmaps:t,type:Je,colorSpace:Cr,depthBuffer:e})}function Ps(r,t,e){return new We({name:r,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:Xe,blending:mi,depthTest:!1,depthWrite:!1})}function g0(){return Ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ah}u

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
	`)}function x0(){return Ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rh}},`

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
	`)}function _0(){return Ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d0}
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
	`)}function sc(){return Ps("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rc(){return Ps("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function v0(r){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===ta||f===ea)if(t.has(d)){const m=t.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new Qo(m.height);return _.fromEquirectangularTexture(r,d),t.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===ta||f===ea,_=f===Xi||f===Ss;if(m||_){let g=e.get(d);const p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Br(r)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const v=d.image;return m&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new Br(r)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ta?d.mapping=Xi:f===ea&&(d.mapping=Ss),d}function c(d){let f=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function l(d){const f=d.target;f.removeEventListener("dispose",l);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function M0(r){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Vi("WebGLRenderer: "+n+" extension not supported."),i}}}function S0(r,t,e,n){const i={},s=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(const g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);const _=s.get(m);_&&(t.remove(_),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){const _=m.attributes;for(const g in _)t.update(_[g],r.ARRAY_BUFFER)}function u(m){const _=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const v=_!==null?_.array.length:g.array.length/3-1,T=g.count>=65535?dh:uh,S=new T(Math.ceil(v/3)*6,1),b=S.array;if(_!==null){const x=_.array;p=_.version;for(let M=0,A=0;M<v;M+=3){const C=x[M+0],P=x[M+1],I=x[M+2];b[A++]=C,b[A++]=P,b[A++]=P,b[A++]=I,b[A++]=I,b[A++]=C}}else{p=g.version;for(let x=0,M=0;x<v;x+=3){const A=x+0,C=x+1,P=x+2;b[M++]=A,b[M++]=C,b[M++]=C,b[M++]=P,b[M++]=P,b[M++]=A}}S.version=p;const E=s.get(m);E&&t.remove(E),s.set(m,S)}function d(m){const _=s.get(m);if(_){const g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return s.get(m)}function f(){for(const m in i){const _=i[m].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function b0(r,t,e){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,d){r.drawElements(n,d,s,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function y0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function w0(r,t,e){const n=new WeakMap,i=new xe;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let C=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var f=C;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let S=0;m===!0&&(S=1),_===!0&&(S=2),g===!0&&(S=3);let b=o.attributes.position.count*S,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const x=new Float32Array(b*E*4*u),M=new ch(x,b,E,u);M.type=_n,M.needsUpdate=!0;const A=S*4;for(let P=0;P<u;P++){const I=p[P],z=v[P],L=T[P],B=b*E*4*P;for(let q=0;q<I.count;q++){const k=q*A;m===!0&&(i.fromBufferAttribute(I,q),x[B+k+0]=i.x,x[B+k+1]=i.y,x[B+k+2]=i.z,x[B+k+3]=0),_===!0&&(i.fromBufferAttribute(z,q),x[B+k+4]=i.x,x[B+k+5]=i.y,x[B+k+6]=i.z,x[B+k+7]=0),g===!0&&(i.fromBufferAttribute(L,q),x[B+k+8]=i.x,x[B+k+9]=i.y,x[B+k+10]=i.z,x[B+k+11]=L.itemSize===4?i.w:1)}}d={count:u,texture:M,size:new Ct(b,E)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(r,"morphTargetBaseInfluence",_),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function E0(r,t,e,n,i){let s=new WeakMap;function a(l){const h=i.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const T0={[Po]:"LINEAR_TONE_MAPPING",[Lo]:"REINHARD_TONE_MAPPING",[Do]:"CINEON_TONE_MAPPING",[Hr]:"ACES_FILMIC_TONE_MAPPING",[No]:"AGX_TONE_MAPPING",[Uo]:"NEUTRAL_TONE_MAPPING",[Io]:"CUSTOM_TONE_MAPPING"};function A0(r,t,e,n,i,s){const a=new Qe(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new _e;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));const u=new bh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Lt(h,u),f=new Jo(-1,1,1,-1,0,1);let m=null,_=null,g=!1,p,v=null,T=[],S=!1;this.setSize=function(b,E){a.setSize(b,E),o!==null&&o.setSize(b,E),c!==null&&c.setSize(b,E);for(let x=0;x<T.length;x++){const M=T[x];M.setSize&&M.setSize(b,E)}},this.setEffects=function(b){T=b,S=T.length>0&&T[0].isRenderPass===!0;const E=a.width,x=a.height;T.length>0&&o===null&&(o=new Qe(E,x,{type:Je,depthBuffer:!1,stencilBuffer:!1}),c=new Qe(E,x,{type:Je,depthBuffer:!1,stencilBuffer:!1}));const M=i===!0&&T.some(A=>A.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Ki(E,x),s===!0&&(l.format=Qn,l.type=qi)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let A=0;A<T.length;A++){const C=T[A];C.setSize&&C.setSize(E,x),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(b,E){if(g||b.toneMapping===On&&T.length===0)return!1;if(v=E,E!==null){const x=E.width,M=E.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return S===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=On,!0},this.hasRenderPass=function(){return S},this.end=function(b,E){b.toneMapping=p,g=!0;let x=a,M=o;for(let A=0;A<T.length;A++){const C=T[A];C.enabled!==!1&&(C.render(b,M,x,E),C.needsSwap!==!1&&(x=M,M=M===o?c:o))}if(m!==b.outputColorSpace||_!==b.toneMapping){m=b.outputColorSpace,_=b.toneMapping,u.defines={},Kt.getTransfer(m)===se&&(u.defines.SRGB_TRANSFER="");const A=T0[_];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Ch=new Be,Ph=new Ki(1,1),Lh=new vh(1),Dh=new ch,Ih=new Gu,Nh=new _h,ac=[],oc=[],lc=new Float32Array(16),cc=new Float32Array(9),hc=new Float32Array(4);function Ji(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=ac[i];if(s===void 0&&(s=new Float32Array(i),ac[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function ye(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function we(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Kr(r,t){let e=oc[t];e===void 0&&(e=new Int32Array(t),oc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function R0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function C0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2fv(this.addr,t),we(e,t)}}function P0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;r.uniform3fv(this.addr,t),we(e,t)}}function L0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4fv(this.addr,t),we(e,t)}}function D0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(ye(e,n))return;hc.set(n),r.uniformMatrix2fv(this.addr,!1,hc),we(e,n)}}function I0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(ye(e,n))return;cc.set(n),r.uniformMatrix3fv(this.addr,!1,cc),we(e,n)}}function N0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(ye(e,n))return;lc.set(n),r.uniformMatrix4fv(this.addr,!1,lc),we(e,n)}}function U0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function F0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2iv(this.addr,t),we(e,t)}}function O0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;r.uniform3iv(this.addr,t),we(e,t)}}function B0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4iv(this.addr,t),we(e,t)}}function z0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function k0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2uiv(this.addr,t),we(e,t)}}function G0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;r.uniform3uiv(this.addr,t),we(e,t)}}function H0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4uiv(this.addr,t),we(e,t)}}function $r(r){return r.version===0&&(r.compareFunction=sh,r.needsUpdate=!0),r}function V0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=$r(Ph):s=Ch,e.setTexture2D(t||s,i)}function W0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ih,i)}function X0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=$r(Lh):s=Nh,e.setTextureCube(t||s,i)}function q0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Dh,i)}function Y0(r){switch(r){case 5126:return R0;case 35664:return C0;case 35665:return P0;case 35666:return L0;case 35674:return D0;case 35675:return I0;case 35676:return N0;case 5124:case 35670:return U0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return z0;case 36294:return k0;case 36295:return G0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}function K0(r,t){r.uniform1fv(this.addr,t)}function $0(r,t){const e=Ji(t,this.size,2);r.uniform2fv(this.addr,e)}function Z0(r,t){const e=Ji(t,this.size,3);r.uniform3fv(this.addr,e)}function J0(r,t){const e=Ji(t,this.size,4);r.uniform4fv(this.addr,e)}function Q0(r,t){const e=Ji(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function j0(r,t){const e=Ji(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function tm(r,t){const e=Ji(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function em(r,t){r.uniform1iv(this.addr,t)}function nm(r,t){r.uniform2iv(this.addr,t)}function im(r,t){r.uniform3iv(this.addr,t)}function sm(r,t){r.uniform4iv(this.addr,t)}function rm(r,t){r.uniform1uiv(this.addr,t)}function am(r,t){r.uniform2uiv(this.addr,t)}function om(r,t){r.uniform3uiv(this.addr,t)}function lm(r,t){r.uniform4uiv(this.addr,t)}function cm(r,t,e){const n=this.cache,i=t.length,s=Kr(e,i);ye(n,s)||(r.uniform1iv(this.addr,s),we(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=$r(Ph):a=Ch;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function hm(r,t,e){const n=this.cache,i=t.length,s=Kr(e,i);ye(n,s)||(r.uniform1iv(this.addr,s),we(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ih,s[a])}function um(r,t,e){const n=this.cache,i=t.length,s=Kr(e,i);ye(n,s)||(r.uniform1iv(this.addr,s),we(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=$r(Lh):a=Nh;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,s[o])}function dm(r,t,e){const n=this.cache,i=t.length,s=Kr(e,i);ye(n,s)||(r.uniform1iv(this.addr,s),we(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Dh,s[a])}function fm(r){switch(r){case 5126:return K0;case 35664:return $0;case 35665:return Z0;case 35666:return J0;case 35674:return Q0;case 35675:return j0;case 35676:return tm;case 5124:case 35670:return em;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return sm;case 5125:return rm;case 36294:return am;case 36295:return om;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return dm}}class pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y0(e.type)}}class mm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fm(e.type)}}class gm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const Ca=/(\w+)(\])?(\[|\.)?/g;function uc(r,t){r.seq.push(t),r.map[t.id]=t}function xm(r,t,e){const n=r.name,i=n.length;for(Ca.lastIndex=0;;){const s=Ca.exec(n),a=Ca.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){uc(e,l===void 0?new pm(o,r,t):new mm(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new gm(o),uc(e,u)),e=u}}}class yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);xm(o,c,this)}const i=[],s=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function dc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const _m=37297;let vm=0;function Mm(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const fc=new Bt;function Sm(r){Kt._getMatrix(fc,Kt.workingColorSpace,r);const t=`mat3( ${fc.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(r)){case Pr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function pc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Mm(r.getShaderSource(t),o)}else return s}function bm(r,t){const e=Sm(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ym={[Po]:"Linear",[Lo]:"Reinhard",[Do]:"Cineon",[Hr]:"ACESFilmic",[No]:"AgX",[Uo]:"Neutral",[Io]:"Custom"};function wm(r,t){const e=ym[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const cr=new N;function Em(){Kt.getLuminanceCoefficients(cr);const r=cr.x.toFixed(4),t=cr.y.toFixed(4),e=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tm(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function Am(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rm(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function xs(r){return r!==""}function mc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ao(r){return r.replace(Cm,Pm)}function Pm(r,t){const e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ao(e)}const Lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xc(r){return r.replace(Lm,Dm)}function Dm(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function _c(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}const Im={[xr]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function Nm(r){return Im[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Um={[Ss]:"ENVMAP_MODE_REFRACTION"};function Fm(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Um[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Om={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[vu]:"ENVMAP_BLENDING_MIX",[Mu]:"ENVMAP_BLENDING_ADD"};function Bm(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Om[r.combine]||"ENVMAP_BLENDING_NONE"}function zm(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Nm(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fm(e),u=Bm(e),d=Tm(e),f=Am(s),m=i.createProgram();let _,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xs).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xs).join(`
`),g.length>0&&(g+=`
`)):(_=[_c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),g=[_c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Xt.tonemapping_pars_fragment:"",e.toneMapping!==On?wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,bm("linearToOutputTexel",e.outputColorSpace),Em(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),a=Ao(a),a=mc(a,e),a=gc(a,e),o=Ao(o),o=mc(o,e),o=gc(o,e),a=xc(a),o=xc(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=p+_+a,T=p+g+o,S=dc(i,i.VERTEX_SHADER,v),b=dc(i,i.FRAGMENT_SHADER,T);i.attachShader(m,S),i.attachShader(m,b),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(C){if(r.debug.checkShaderErrors){const P=i.getProgramInfoLog(m)||"",I=i.getShaderInfoLog(S)||"",z=i.getShaderInfoLog(b)||"",L=P.trim(),B=I.trim(),q=z.trim();let k=!0,it=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,S,b);else{const G=pc(i,S,"vertex"),O=pc(i,b,"fragment");jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+G+`
`+O)}else L!==""?Ut("WebGLProgram: Program Info Log:",L):(B===""||q==="")&&(it=!1);it&&(C.diagnostics={runnable:k,programLog:L,vertexShader:{log:B,prefix:_},fragmentShader:{log:q,prefix:g}})}i.deleteShader(S),i.deleteShader(b),x=new yr(i,m),M=Rm(i,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(m,_m)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=b,this}let km=0;class Gm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Hm(t),e.set(t,n)),n}}class Hm{constructor(t){this.id=km++,this.code=t,this.usedTimes=0}}function Vm(r){return r===_i||r===Ar||r===Rr}function Wm(r,t,e,n,i,s){const a=new Wo,o=new Gm,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,A,C,P,I){const z=C.fog,L=P.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||B,q),it=d[x.type];let G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));const O=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,K=O!==void 0?O.length:0;let st=0;L.morphAttributes.position!==void 0&&(st=1),L.morphAttributes.normal!==void 0&&(st=2),L.morphAttributes.color!==void 0&&(st=3);let bt,X,tt,xt;if(it){const vt=wn[it];bt=vt.vertexShader,X=vt.fragmentShader}else{bt=x.vertexShader,X=x.fragmentShader;const vt=o.getVertexShaderStage(x),re=o.getFragmentShaderStage(x);o.update(x,vt,re),tt=vt.id,xt=re.id}const Z=r.getRenderTarget(),nt=r.state.buffers.depth.getReversed(),_t=P.isInstancedMesh===!0,Zt=P.isBatchedMesh===!0,wt=!!x.map,Ht=!!x.matcap,zt=!!k,Gt=zt&&k.isPMREMTexture===!0,ve=!!x.aoMap,ue=!!x.lightMap,De=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,Mn=!!x.displacementMap,Ee=!!x.emissiveMap,an=!!x.metalnessMap,on=!!x.roughnessMap,ln=x.anisotropy>0,F=x.clearcoat>0,cn=x.diffuseRoughness>0,fe=x.dispersion>0,pe=x.retroreflectivity>0,gt=x.iridescence>0,be=x.sheen>0,Nt=x.transmission>0,Ot=ln&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,y=F&&!!x.clearcoatNormalMap,V=F&&!!x.clearcoatRoughnessMap,rt=cn&&!!x.diffuseRoughnessMap,et=gt&&!!x.iridescenceMap,ct=gt&&!!x.iridescenceThicknessMap,pt=be&&!!x.sheenColorMap,J=be&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ut=!!x.specularColorMap,D=!!x.specularIntensityMap,j=Nt&&!!x.transmissionMap,$=Nt&&!!x.thicknessMap,dt=!!x.gradientMap,ot=!!x.alphaMap,ht=x.alphaTest>0,Pt=!!x.alphaHash,Wt=!!x.extensions;let at=On;x.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(at=r.toneMapping);const Dt=Gt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Vt={shaderID:it,shaderType:x.type,shaderName:x.name,vertexShader:bt,fragmentShader:X,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Zt,batchingColor:Zt&&P._colorsTexture!==null,instancing:_t,instancingColor:_t&&P.instanceColor!==null,instancingMorph:_t&&P.morphTexture!==null,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:wt,matcap:Ht,envMap:zt,envMapMode:zt&&k.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Dt.length-1:null,envMapSize:Gt?Dt[0].width:null,aoMap:ve,lightMap:ue,bumpMap:De,normalMap:me,displacementMap:Mn,emissiveMap:Ee,normalMapObjectSpace:me&&x.normalMapType===yu,normalMapTangentSpace:me&&x.normalMapType===bo,packedNormalMap:me&&x.normalMapType===bo&&Vm(x.normalMap.format),metalnessMap:an,roughnessMap:on,anisotropy:ln,anisotropyMap:Ot,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:cn,diffuseRoughnessMap:rt,dispersion:fe,retroreflection:pe,iridescence:gt,iridescenceMap:et,iridescenceThicknessMap:ct,sheen:be,sheenColorMap:pt,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ut,specularIntensityMap:D,transmission:Nt,transmissionMap:j,thicknessMap:$,gradientMap:dt,opaque:x.transparent===!1&&x.blending===_s&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:Pt,combine:x.combine,mapUv:wt&&f(x.map.channel),aoMapUv:ve&&f(x.aoMap.channel),lightMapUv:ue&&f(x.lightMap.channel),bumpMapUv:De&&f(x.bumpMap.channel),normalMapUv:me&&f(x.normalMap.channel),displacementMapUv:Mn&&f(x.displacementMap.channel),emissiveMapUv:Ee&&f(x.emissiveMap.channel),metalnessMapUv:an&&f(x.metalnessMap.channel),roughnessMapUv:on&&f(x.roughnessMap.channel),anisotropyMapUv:Ot&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:ut&&f(x.specularColorMap.channel),specularIntensityMapUv:D&&f(x.specularIntensityMap.channel),transmissionMapUv:j&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(me||ln),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(wt||ot),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:st,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(vt=>vt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:at,decodeVideoTexture:wt&&x.map.isVideoTexture===!0&&Kt.getTransfer(x.map.colorSpace)===se,decodeVideoTextureEmissive:Ee&&x.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(x.emissiveMap.colorSpace)===se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===He,flipSided:x.side===Xe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&x.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function _(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const A in x.defines)M.push(A),M.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(M,x),p(M,x),M.push(r.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const M=d[x.type];let A;if(M){const C=wn[M];A=Ts.clone(C.uniforms)}else A=x.uniforms;return A}function T(x,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new zm(r,M,x,i),l.push(A),h.set(M,A)),A}function S(x){if(--x.usedTimes===0){const M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:b,programs:l,dispose:E}}function Xm(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function qm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function vc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Mc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,_,g,p){let v=r[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},r[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=p),t++,v}function c(d,f,m,_,g,p,v){v.reversedDepth===!0&&(g=-g);const T=o(d,f,m,_,g,p);m.transmission>0?n.push(T):m.transparent===!0?i.push(T):e.push(T)}function l(d,f,m,_,g,p){const v=o(d,f,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||qm),n.length>1&&n.sort(f||vc),i.length>1&&i.sort(f||vc)}function u(){for(let d=t,f=r.length;d<f;d++){const m=r[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:u,sort:h}}function Ym(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Mc,r.set(n,[a])):i>=s.length?(a=new Mc,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Km(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new St};break;case"SpotLight":e={position:new N,direction:new N,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new N,halfWidth:new N,halfHeight:new N};break}return r[t.id]=e,e}}}function $m(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Zm=0;function Jm(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Qm(r){const t=new Km,e=$m(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,s=new te,a=new te;function o(l){let h=0,u=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,v=0,T=0,S=0,b=0,E=0,x=0,M=0,A=0,C=0;l.sort(Jm);for(let I=0,z=l.length;I<z;I++){const L=l[I],B=L.color,q=L.intensity,k=L.distance;let it=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===_i?it=L.shadow.map.texture:it=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*q,u+=B.g*q,d+=B.b*q;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],q);C++}else if(L.isSunLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const O=L.shadow,K=e.get(L);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=it;const st=O.getViewportCount();for(let bt=0;bt<st;bt++)n.sunShadowMatrix[_+bt]=O.getMatrix(bt),n.sunShadowCascade[_+bt]=O._cascadeData[bt];_+=st,m++}n.sun[f]=G,f++}else if(L.isDirectionalLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const O=L.shadow,K=e.get(L);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=it,n.directionalShadowMatrix[g]=L.shadow.matrix,b++}n.directional[g]=G,g++}else if(L.isSpotLight){const G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(B).multiplyScalar(q),G.distance=k,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[v]=G;const O=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,O.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[v]=O.matrix,L.castShadow){const K=e.get(L);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=it,x++}v++}else if(L.isRectAreaLight){const G=t.get(L);G.color.copy(B).multiplyScalar(q),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=G,T++}else if(L.isPointLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const O=L.shadow,K=e.get(L);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,K.shadowCameraNear=O.camera.near,K.shadowCameraFar=O.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=it,n.pointShadowMatrix[p]=L.shadow.matrix,E++}n.point[p]=G,p++}else if(L.isHemisphereLight){const G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(q),G.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[S]=G,S++}}T>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==T||P.hemiLength!==S||P.numSunShadows!==m||P.numDirectionalShadows!==b||P.numPointShadows!==E||P.numSpotShadows!==x||P.numSpotMaps!==M||P.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=T,n.point.length=p,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,P.sunLength=f,P.directionalLength=g,P.pointLength=p,P.spotLength=v,P.rectAreaLength=T,P.hemiLength=S,P.numSunShadows=m,P.numDirectionalShadows=b,P.numPointShadows=E,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=C,n.version=Zm++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0,g=0;const p=h.matrixWorldInverse;for(let v=0,T=l.length;v<T;v++){const S=l[v];if(S.isSunLight){const b=n.sun[u];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),u++}else if(S.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),d++}else if(S.isSpotLight){const b=n.spot[m];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const b=n.rectArea[_];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),a.identity(),s.copy(S.matrixWorld),s.premultiply(p),a.extractRotation(s),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const b=n.hemi[g];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function Sc(r){const t=new Qm(r),e=[],n=[],i=[];function s(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function jm(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Sc(r),t.set(i,[o])):s>=a.length?(o=new Sc(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`,ng=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],ig=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],bc=new te,us=new N,Pa=new N;function sg(r,t,e){let n=new Es;const i=new Ct,s=new Ct,a=new xe,o=new fd,c=new pd,l={},h=e.maxTextureSize,u={[xi]:Xe,[Xe]:xi,[He]:He},d=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:tg,fragmentShader:eg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new _e;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Lt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let p=this.type;this.render=function(E,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===tu&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);const A=r.getRenderTarget(),C=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),I=r.state;I.setBlending(mi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=p!==this.type;z&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=E.length;L<B;L++){const q=E[L],k=q.shadow;if(k===void 0){Ut("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const it=k.getFrameExtents();i.multiply(it),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/it.x),i.x=s.x*it.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/it.y),i.y=s.y*it.y,k.mapSize.y=s.y));const G=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||z===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===gs){if(q.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Qe(i.x,i.y,{format:_i,type:Je,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new Ki(i.x,i.y,_n),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=jn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le}else q.isPointLight?(k.map=new Qo(i.x),k.map.depthTexture=new vh(i.x,Tn)):(k.map=new Qe(i.x,i.y),k.map.depthTexture=new Ki(i.x,i.y,Tn)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=jn,this.type===xr?(k.map.depthTexture.compareFunction=G?ih:nh,k.map.depthTexture.minFilter=Ze,k.map.depthTexture.magFilter=Ze):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Le,k.map.depthTexture.magFilter=Le);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);const O=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,M);const K=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let st=0;st<O;st++){const bt=k.getCamera(st);if(q.isPointLight){const X=k.camera,tt=k.matrix,xt=q.distance||X.far;xt!==X.far&&(X.far=xt,X.updateProjectionMatrix()),us.setFromMatrixPosition(q.matrixWorld),X.position.copy(us),Pa.copy(X.position),Pa.add(ng[st]),X.up.copy(ig[st]),X.lookAt(Pa),X.updateMatrixWorld(),tt.makeTranslation(-us.x,-us.y,-us.z),bc.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),k._frustum.setFromProjectionMatrix(bc,X.coordinateSystem,X.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,st),r.clear();else{st===0&&(r.setRenderTarget(k.map),r.clear());const X=k.getViewport(st);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),I.viewport(a)}n=k.getFrustum(st),S(x,M,bt,q,K,this.type)}k.isPointLightShadow!==!0&&this.type===gs&&v(k,M),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(A,C,P)};function v(E,x){const M=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Qe(i.x,i.y,{format:_i,type:Je}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(x,null,M,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(x,null,M,f,_,null)}function T(E,x,M,A){let C=null;const P=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)C=P;else if(C=M.isPointLight===!0?c:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const I=C.uuid,z=x.uuid;let L=l[I];L===void 0&&(L={},l[I]=L);let B=L[z];B===void 0&&(B=C.clone(),L[z]=B,x.addEventListener("dispose",b)),C=B}if(C.visible=x.visible,C.wireframe=x.wireframe,A===gs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const I=r.properties.get(C);I.light=M}return C}function S(E,x,M,A,C,P){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===gs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);const L=t.update(E),B=E.material;if(Array.isArray(B)){const q=L.groups;for(let k=0,it=q.length;k<it;k++){const G=q[k],O=B[G.materialIndex];if(O&&O.visible){const K=T(E,O,A,P);E.onBeforeShadow(r,E,x,M,L,K,G),r.renderBufferDirect(M,null,L,K,E,G),E.onAfterShadow(r,E,x,M,L,K,G)}}}else if(B.visible){const q=T(E,B,A,P);E.onBeforeShadow(r,E,x,M,L,q,null),r.renderBufferDirect(M,null,L,q,E,null),E.onAfterShadow(r,E,x,M,L,q,null)}}const z=E.children;for(let L=0,B=z.length;L<B;L++)S(z[L],x,M,A,C,P)}function b(E){E.target.removeEventListener("dispose",b);for(const M in l){const A=l[M],C=E.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function rg(r,t){function e(){let D=!1;const j=new xe;let $=null;const dt=new xe(0,0,0,0);return{setMask:function(ot){$!==ot&&!D&&(r.colorMask(ot,ot,ot,ot),$=ot)},setLocked:function(ot){D=ot},setClear:function(ot,ht,Pt,Wt,at){at===!0&&(ot*=Wt,ht*=Wt,Pt*=Wt),j.set(ot,ht,Pt,Wt),dt.equals(j)===!1&&(r.clearColor(ot,ht,Pt,Wt),dt.copy(j))},reset:function(){D=!1,$=null,dt.set(-1,0,0,0)}}}function n(){let D=!1,j=!1,$=null,dt=null,ot=null;return{setReversed:function(ht){if(j!==ht){const Pt=t.get("EXT_clip_control");ht?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),j=ht;const Wt=ot;ot=null,this.setClear(Wt)}},getReversed:function(){return j},setTest:function(ht){ht?nt(r.DEPTH_TEST):_t(r.DEPTH_TEST)},setMask:function(ht){$!==ht&&!D&&(r.depthMask(ht),$=ht)},setFunc:function(ht){if(j&&(ht=Iu[ht]),dt!==ht){switch(ht){case Oa:r.depthFunc(r.NEVER);break;case Ba:r.depthFunc(r.ALWAYS);break;case za:r.depthFunc(r.LESS);break;case Ms:r.depthFunc(r.LEQUAL);break;case ka:r.depthFunc(r.EQUAL);break;case Ga:r.depthFunc(r.GEQUAL);break;case Ha:r.depthFunc(r.GREATER);break;case Va:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}dt=ht}},setLocked:function(ht){D=ht},setClear:function(ht){ot!==ht&&(ot=ht,j&&(ht=1-ht),r.clearDepth(ht))},reset:function(){D=!1,$=null,dt=null,ot=null,j=!1}}}function i(){let D=!1,j=null,$=null,dt=null,ot=null,ht=null,Pt=null,Wt=null,at=null;return{setTest:function(Dt){D||(Dt?nt(r.STENCIL_TEST):_t(r.STENCIL_TEST))},setMask:function(Dt){j!==Dt&&!D&&(r.stencilMask(Dt),j=Dt)},setFunc:function(Dt,Vt,vt){($!==Dt||dt!==Vt||ot!==vt)&&(r.stencilFunc(Dt,Vt,vt),$=Dt,dt=Vt,ot=vt)},setOp:function(Dt,Vt,vt){(ht!==Dt||Pt!==Vt||Wt!==vt)&&(r.stencilOp(Dt,Vt,vt),ht=Dt,Pt=Vt,Wt=vt)},setLocked:function(Dt){D=Dt},setClear:function(Dt){at!==Dt&&(r.clearStencil(Dt),at=Dt)},reset:function(){D=!1,j=null,$=null,dt=null,ot=null,ht=null,Pt=null,Wt=null,at=null}}}const s=new e,a=new n,o=new i;let c={};const l=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,T=null,S=null,b=null,E=null,x=null,M=new St(0,0,0),A=0,C=!1,P=null,I=null,z=null,L=null,B=null;const q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,it=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=it>=1):G.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=it>=2);let O=null,K={};const st=r.getParameter(r.SCISSOR_BOX),bt=r.getParameter(r.VIEWPORT),X=new xe().fromArray(st),tt=new xe().fromArray(bt);function xt(D,j,$,dt){const ot=new Uint8Array(4),ht=r.createTexture();r.bindTexture(D,ht),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Pt=0;Pt<$;Pt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,dt,0,r.RGBA,r.UNSIGNED_BYTE,ot):r.texImage2D(j+Pt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ot);return ht}const Z={};Z[r.TEXTURE_2D]=xt(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=xt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=xt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=xt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(r.DEPTH_TEST),a.setFunc(Ms),De(!1),me(gl),nt(r.CULL_FACE),ve(mi);function nt(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function _t(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function Zt(D,j){return d[D]!==j?(r.bindFramebuffer(D,j),d[D]=j,D===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=j),D===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=j),!0):!1}function wt(D,j){let $=m,dt=!1;if(D){$=f.get(j),$===void 0&&($=[],f.set(j,$));const ot=D.textures;if($.length!==ot.length||$[0]!==r.COLOR_ATTACHMENT0){for(let ht=0,Pt=ot.length;ht<Pt;ht++)$[ht]=r.COLOR_ATTACHMENT0+ht;$.length=ot.length,dt=!0}}else $[0]!==r.BACK&&($[0]=r.BACK,dt=!0);dt&&r.drawBuffers($)}function Ht(D){return _!==D?(r.useProgram(D),_=D,!0):!1}const zt={[Hi]:r.FUNC_ADD,[nu]:r.FUNC_SUBTRACT,[iu]:r.FUNC_REVERSE_SUBTRACT};zt[su]=r.MIN,zt[ru]=r.MAX;const Gt={[au]:r.ZERO,[ou]:r.ONE,[lu]:r.SRC_COLOR,[qc]:r.SRC_ALPHA,[pu]:r.SRC_ALPHA_SATURATE,[du]:r.DST_COLOR,[hu]:r.DST_ALPHA,[cu]:r.ONE_MINUS_SRC_COLOR,[Yc]:r.ONE_MINUS_SRC_ALPHA,[fu]:r.ONE_MINUS_DST_COLOR,[uu]:r.ONE_MINUS_DST_ALPHA,[mu]:r.CONSTANT_COLOR,[gu]:r.ONE_MINUS_CONSTANT_COLOR,[xu]:r.CONSTANT_ALPHA,[_u]:r.ONE_MINUS_CONSTANT_ALPHA};function ve(D,j,$,dt,ot,ht,Pt,Wt,at,Dt){if(D===mi){g===!0&&(_t(r.BLEND),g=!1);return}if(g===!1&&(nt(r.BLEND),g=!0),D!==eu){if(D!==p||Dt!==C){if((v!==Hi||b!==Hi)&&(r.blendEquation(r.FUNC_ADD),v=Hi,b=Hi),Dt)switch(D){case _s:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Fa:r.blendFunc(r.ONE,r.ONE);break;case xl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _l:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:jt("WebGLState: Invalid blending: ",D);break}else switch(D){case _s:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Fa:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case xl:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _l:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",D);break}T=null,S=null,E=null,x=null,M.set(0,0,0),A=0,p=D,C=Dt}return}ot=ot||j,ht=ht||$,Pt=Pt||dt,(j!==v||ot!==b)&&(r.blendEquationSeparate(zt[j],zt[ot]),v=j,b=ot),($!==T||dt!==S||ht!==E||Pt!==x)&&(r.blendFuncSeparate(Gt[$],Gt[dt],Gt[ht],Gt[Pt]),T=$,S=dt,E=ht,x=Pt),(Wt.equals(M)===!1||at!==A)&&(r.blendColor(Wt.r,Wt.g,Wt.b,at),M.copy(Wt),A=at),p=D,C=!1}function ue(D,j){D.side===He?_t(r.CULL_FACE):nt(r.CULL_FACE);let $=D.side===Xe;j&&($=!$),De($),D.blending===_s&&D.transparent===!1?ve(mi):ve(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const dt=D.stencilWrite;o.setTest(dt),dt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ee(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?nt(r.SAMPLE_ALPHA_TO_COVERAGE):_t(r.SAMPLE_ALPHA_TO_COVERAGE)}function De(D){P!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),P=D)}function me(D){D!==Qh?(nt(r.CULL_FACE),D!==I&&(D===gl?r.cullFace(r.BACK):D===jh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):_t(r.CULL_FACE),I=D}function Mn(D){D!==z&&(k&&r.lineWidth(D),z=D)}function Ee(D,j,$){D?(nt(r.POLYGON_OFFSET_FILL),(L!==j||B!==$)&&(L=j,B=$,a.getReversed()&&(j=-j,$=-$),r.polygonOffset(j,$))):_t(r.POLYGON_OFFSET_FILL)}function an(D){D?nt(r.SCISSOR_TEST):_t(r.SCISSOR_TEST)}function on(D){D===void 0&&(D=r.TEXTURE0+q-1),O!==D&&(r.activeTexture(D),O=D)}function ln(D,j,$){$===void 0&&(O===null?$=r.TEXTURE0+q-1:$=O);let dt=K[$];dt===void 0&&(dt={type:void 0,texture:void 0},K[$]=dt),(dt.type!==D||dt.texture!==j)&&(O!==$&&(r.activeTexture($),O=$),r.bindTexture(D,j||Z[D]),dt.type=D,dt.texture=j)}function F(){const D=K[O];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function cn(){try{r.compressedTexImage2D(...arguments)}catch(D){jt("WebGLState:",D)}}function fe(){try{r.compressedTexImage3D(...arguments)}catch(D){jt("WebGLState:",D)}}function pe(){try{r.texSubImage2D(...arguments)}catch(D){jt("WebGLState:",D)}}function gt(){try{r.texSubImage3D(...arguments)}catch(D){jt("WebGLState:",D)}}function be(){try{r.compressedTexSubImage2D(...arguments)}catch(D){jt("WebGLState:",D)}}function Nt(){try{r.compressedTexSubImage3D(...arguments)}catch(D){jt("WebGLState:",D)}}function Ot(){try{r.texStorage2D(...arguments)}catch(D){jt("WebGLState:",D)}}function R(){try{r.texStorage3D(...arguments)}catch(D){jt("WebGLState:",D)}}function y(){try{r.texImage2D(...arguments)}catch(D){jt("WebGLState:",D)}}function V(){try{r.texImage3D(...arguments)}catch(D){jt("WebGLState:",D)}}function rt(D){return u[D]!==void 0?u[D]:r.getParameter(D)}function et(D,j){u[D]!==j&&(r.pixelStorei(D,j),u[D]=j)}function ct(D){X.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),X.copy(D))}function pt(D){tt.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),tt.copy(D))}function J(D,j){let $=l.get(j);$===void 0&&($=new WeakMap,l.set(j,$));let dt=$.get(D);dt===void 0&&(dt=r.getUniformBlockIndex(j,D.name),r.uniformBlockBinding(j,dt,dt),$.set(D,dt))}function Q(D,j,$){const ot=l.get(j).get(D);c[ot]!==$&&(r.bindBufferBase(r.UNIFORM_BUFFER,ot,$),c[ot]=$)}function ut(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,K={},d={},c={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,T=null,S=null,b=null,E=null,x=null,M=new St(0,0,0),A=0,C=!1,P=null,I=null,z=null,L=null,B=null,X.set(0,0,r.canvas.width,r.canvas.height),tt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:nt,disable:_t,bindFramebuffer:Zt,drawBuffers:wt,useProgram:Ht,setBlending:ve,setMaterial:ue,setFlipSided:De,setCullFace:me,setLineWidth:Mn,setPolygonOffset:Ee,setScissorTest:an,activeTexture:on,bindTexture:ln,unbindTexture:F,compressedTexImage2D:cn,compressedTexImage3D:fe,texImage2D:y,texImage3D:V,pixelStorei:et,getParameter:rt,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Ot,texStorage3D:R,texSubImage2D:pe,texSubImage3D:gt,compressedTexSubImage2D:be,compressedTexSubImage3D:Nt,scissor:ct,viewport:pt,reset:ut}}function ag(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,y){return g?new OffscreenCanvas(R,y):Lr("canvas")}function v(R,y,V){let rt=1;const et=Ot(R);if((et.width>V||et.height>V)&&(rt=V/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ct=Math.floor(rt*et.width),pt=Math.floor(rt*et.height);d===void 0&&(d=p(ct,pt));const J=y?p(ct,pt):d;return J.width=ct,J.height=pt,J.getContext("2d").drawImage(R,0,0,ct,pt),Ut("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ct+"x"+pt+")."),J}else return"data"in R&&Ut("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function T(R){return R.generateMipmaps}function S(R){r.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(R,y,V,rt,et,ct=!1){if(R!==null){if(r[R]!==void 0)return r[R];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;rt&&(pt=t.get("EXT_texture_norm16"),pt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===r.RED&&(V===r.FLOAT&&(J=r.R32F),V===r.HALF_FLOAT&&(J=r.R16F),V===r.UNSIGNED_BYTE&&(J=r.R8),V===r.UNSIGNED_SHORT&&pt&&(J=pt.R16_EXT),V===r.SHORT&&pt&&(J=pt.R16_SNORM_EXT)),y===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.R8UI),V===r.UNSIGNED_SHORT&&(J=r.R16UI),V===r.UNSIGNED_INT&&(J=r.R32UI),V===r.BYTE&&(J=r.R8I),V===r.SHORT&&(J=r.R16I),V===r.INT&&(J=r.R32I)),y===r.RG&&(V===r.FLOAT&&(J=r.RG32F),V===r.HALF_FLOAT&&(J=r.RG16F),V===r.UNSIGNED_BYTE&&(J=r.RG8),V===r.UNSIGNED_SHORT&&pt&&(J=pt.RG16_EXT),V===r.SHORT&&pt&&(J=pt.RG16_SNORM_EXT)),y===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RG8UI),V===r.UNSIGNED_SHORT&&(J=r.RG16UI),V===r.UNSIGNED_INT&&(J=r.RG32UI),V===r.BYTE&&(J=r.RG8I),V===r.SHORT&&(J=r.RG16I),V===r.INT&&(J=r.RG32I)),y===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RGB8UI),V===r.UNSIGNED_SHORT&&(J=r.RGB16UI),V===r.UNSIGNED_INT&&(J=r.RGB32UI),V===r.BYTE&&(J=r.RGB8I),V===r.SHORT&&(J=r.RGB16I),V===r.INT&&(J=r.RGB32I)),y===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),V===r.UNSIGNED_INT&&(J=r.RGBA32UI),V===r.BYTE&&(J=r.RGBA8I),V===r.SHORT&&(J=r.RGBA16I),V===r.INT&&(J=r.RGBA32I)),y===r.RGB&&(V===r.UNSIGNED_SHORT&&pt&&(J=pt.RGB16_EXT),V===r.SHORT&&pt&&(J=pt.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),y===r.RGBA){const Q=ct?Pr:Kt.getTransfer(et);V===r.FLOAT&&(J=r.RGBA32F),V===r.HALF_FLOAT&&(J=r.RGBA16F),V===r.UNSIGNED_BYTE&&(J=Q===se?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&pt&&(J=pt.RGBA16_EXT),V===r.SHORT&&pt&&(J=pt.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(R,y){let V;return R?y===null||y===Tn||y===qi?V=r.DEPTH24_STENCIL8:y===_n?V=r.DEPTH32F_STENCIL8:y===ys&&(V=r.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Tn||y===qi?V=r.DEPTH_COMPONENT24:y===_n?V=r.DEPTH_COMPONENT32F:y===ys&&(V=r.DEPTH_COMPONENT16),V}function M(R,y){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Le&&R.minFilter!==Ze?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function A(R){const y=new WeakRef(R);n.get(R).__ref=y,m.add(y),_.register(R,y,y)}function C(R){const y=n.get(R).__ref;y!==void 0&&(m.delete(y),_.unregister(y))}function P(R){z(R.target)}function I(R){L(R.target)}function z(R){R.removeEventListener("dispose",P),C(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function L(R){R.removeEventListener("dispose",I),C(R),it(R)}function B(){for(const R of m){const y=R.deref();y!==void 0&&(y.isRenderTarget===!0?L(y):z(y))}m.clear(),u.clear()}function q(R){const y=n.get(R);if(y.__webglInit===void 0)return;const V=R.source,rt=f.get(V);if(rt){const et=rt[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&k(R),Object.keys(rt).length===0&&f.delete(V)}n.remove(R)}function k(R){const y=n.get(R);r.deleteTexture(y.__webglTexture);const V=R.source,rt=f.get(V);delete rt[y.__cacheKey],a.memory.textures--}function it(R){const y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();const V=R.depthTexture;if(V&&V.renderTarget===R&&z(V),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(y.__webglFramebuffer[et]))for(let ct=0;ct<y.__webglFramebuffer[et].length;ct++)r.deleteFramebuffer(y.__webglFramebuffer[et][ct]);else r.deleteFramebuffer(y.__webglFramebuffer[et]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[et])}else{if(Array.isArray(y.__webglFramebuffer))for(let et=0;et<y.__webglFramebuffer.length;et++)r.deleteFramebuffer(y.__webglFramebuffer[et]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let et=0;et<y.__webglColorRenderbuffer.length;et++)y.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[et]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const rt=R.textures;for(let et=0,ct=rt.length;et<ct;et++){const pt=n.get(rt[et]);pt.__webglTexture&&(r.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(rt[et])}n.remove(R)}let G=0;function O(){G=0}function K(){return G}function st(R){G=R}function bt(){const R=G;return R>=i.maxTextures&&Ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,R}function X(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function tt(R,y){const V=n.get(R);if(R.isVideoTexture&&be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const rt=R.image;if(rt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(V,R,y);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+y)}function xt(R,y){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ue(V,R,y);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+y)}function Z(R,y){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ue(V,R,y);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+y)}function nt(R,y){const V=n.get(R);if(R.version>0&&V.__version!==R.version){De(V,R,y);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+y)}const _t={[bs]:r.REPEAT,[Fn]:r.CLAMP_TO_EDGE,[Wa]:r.MIRRORED_REPEAT},Zt={[Le]:r.NEAREST,[Su]:r.NEAREST_MIPMAP_NEAREST,[Ns]:r.NEAREST_MIPMAP_LINEAR,[Ze]:r.LINEAR,[na]:r.LINEAR_MIPMAP_NEAREST,[Jn]:r.LINEAR_MIPMAP_LINEAR},wt={[Eu]:r.NEVER,[sh]:r.ALWAYS,[Tu]:r.LESS,[nh]:r.LEQUAL,[Au]:r.EQUAL,[ih]:r.GEQUAL,[Ru]:r.GREATER,[Cu]:r.NOTEQUAL};function Ht(R,y){if(y.type===_n&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Ze||y.magFilter===na||y.magFilter===Ns||y.magFilter===Jn||y.minFilter===Ze||y.minFilter===na||y.minFilter===Ns||y.minFilter===Jn)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,_t[y.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,_t[y.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,_t[y.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,Zt[y.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,Zt[y.minFilter]),y.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,wt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Le||y.minFilter!==Ns&&y.minFilter!==Jn||y.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function zt(R,y){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",P),A(y));const rt=y.source;let et=f.get(rt);et===void 0&&(et={},f.set(rt,et));const ct=X(y);if(ct!==R.__cacheKey){et[ct]===void 0&&(et[ct]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[ct].usedTimes++;const pt=et[R.__cacheKey];pt!==void 0&&(et[R.__cacheKey].usedTimes--,pt.usedTimes===0&&k(y)),R.__cacheKey=ct,R.__webglTexture=et[ct].texture}return V}function Gt(R,y,V){return Math.floor(Math.floor(R/V)/y)}function ve(R,y,V,rt){const ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,V,rt,y.data);else{ct.sort((D,j)=>D.start-j.start);let pt=0;for(let D=1;D<ct.length;D++){const j=ct[pt],$=ct[D],dt=j.start+j.count,ot=Gt($.start,y.width,4),ht=Gt(j.start,y.width,4);$.start<=dt+1&&ot===ht&&Gt($.start+$.count-1,y.width,4)===ot?j.count=Math.max(j.count,$.start+$.count-j.start):(++pt,ct[pt]=$)}ct.length=pt+1;const J=e.getParameter(r.UNPACK_ROW_LENGTH),Q=e.getParameter(r.UNPACK_SKIP_PIXELS),ut=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let D=0,j=ct.length;D<j;D++){const $=ct[D],dt=Math.floor($.start/4),ot=Math.ceil($.count/4),ht=dt%y.width,Pt=Math.floor(dt/y.width),Wt=ot,at=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(r.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(r.TEXTURE_2D,0,ht,Pt,Wt,at,V,rt,y.data)}R.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,J),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(r.UNPACK_SKIP_ROWS,ut)}}function ue(R,y,V){let rt=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(rt=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(rt=r.TEXTURE_3D);const et=zt(R,y),ct=y.source;e.bindTexture(rt,R.__webglTexture,r.TEXTURE0+V);const pt=n.get(ct);if(ct.version!==pt.__version||et===!0){if(e.activeTexture(r.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const at=Kt.getPrimaries(Kt.workingColorSpace),Dt=y.colorSpace===Zn?null:Kt.getPrimaries(y.colorSpace),Vt=y.colorSpace===Zn||at===Dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=v(y.image,!1,i.maxTextureSize);Q=Nt(y,Q);const ut=s.convert(y.format,y.colorSpace),D=s.convert(y.type);let j=E(y.internalFormat,ut,D,y.normalized,y.colorSpace,y.isVideoTexture);Ht(rt,y);let $;const dt=y.mipmaps,ot=y.isVideoTexture!==!0,ht=pt.__version===void 0||et===!0,Pt=ct.dataReady,Wt=M(y,Q);if(y.isDepthTexture)j=x(y.format===Qn,y.type),ht&&(ot?e.texStorage2D(r.TEXTURE_2D,1,j,Q.width,Q.height):e.texImage2D(r.TEXTURE_2D,0,j,Q.width,Q.height,0,ut,D,null));else if(y.isDataTexture)if(dt.length>0){ot&&ht&&e.texStorage2D(r.TEXTURE_2D,Wt,j,dt[0].width,dt[0].height);for(let at=0,Dt=dt.length;at<Dt;at++)$=dt[at],ot?Pt&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,$.width,$.height,ut,D,$.data):e.texImage2D(r.TEXTURE_2D,at,j,$.width,$.height,0,ut,D,$.data);y.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(r.TEXTURE_2D,Wt,j,Q.width,Q.height),Pt&&ve(y,Q,ut,D)):e.texImage2D(r.TEXTURE_2D,0,j,Q.width,Q.height,0,ut,D,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Wt,j,dt[0].width,dt[0].height,Q.depth);for(let at=0,Dt=dt.length;at<Dt;at++)if($=dt[at],y.format!==En)if(ut!==null)if(ot){if(Pt)if(y.layerUpdates.size>0){const Vt=ec($.width,$.height,y.format,y.type);for(const vt of y.layerUpdates){const re=$.data.subarray(vt*Vt/$.data.BYTES_PER_ELEMENT,(vt+1)*Vt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,vt,$.width,$.height,1,ut,re)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,Q.depth,ut,$.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,at,j,$.width,$.height,Q.depth,0,$.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Pt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,Q.depth,ut,D,$.data):e.texImage3D(r.TEXTURE_2D_ARRAY,at,j,$.width,$.height,Q.depth,0,ut,D,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(r.TEXTURE_2D,Wt,j,dt[0].width,dt[0].height);for(let at=0,Dt=dt.length;at<Dt;at++)$=dt[at],y.format!==En?ut!==null?ot?Pt&&e.compressedTexSubImage2D(r.TEXTURE_2D,at,0,0,$.width,$.height,ut,$.data):e.compressedTexImage2D(r.TEXTURE_2D,at,j,$.width,$.height,0,$.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Pt&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,$.width,$.height,ut,D,$.data):e.texImage2D(r.TEXTURE_2D,at,j,$.width,$.height,0,ut,D,$.data)}else if(y.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Wt,j,Q.width,Q.height,Q.depth),Pt)if(y.layerUpdates.size>0){const at=ec(Q.width,Q.height,y.format,y.type);for(const Dt of y.layerUpdates){const Vt=Q.data.subarray(Dt*at/Q.data.BYTES_PER_ELEMENT,(Dt+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Dt,Q.width,Q.height,1,ut,D,Vt)}y.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ut,D,Q.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,ut,D,Q.data);else if(y.isData3DTexture)ot?(ht&&e.texStorage3D(r.TEXTURE_3D,Wt,j,Q.width,Q.height,Q.depth),Pt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ut,D,Q.data)):e.texImage3D(r.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,ut,D,Q.data);else if(y.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(r.TEXTURE_2D,Wt,j,Q.width,Q.height);else{let at=Q.width,Dt=Q.height;for(let Vt=0;Vt<Wt;Vt++)e.texImage2D(r.TEXTURE_2D,Vt,j,at,Dt,0,ut,D,null),at>>=1,Dt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in r){const at=r.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),Q.parentNode!==at){at.appendChild(Q),u.add(y),at.onpaint=Dt=>{const Vt=Dt.changedElements;for(const vt of u)Vt.includes(vt.image)&&(vt.needsUpdate=!0)},at.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Q);else{const Vt=r.RGBA,vt=r.RGBA,re=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Vt,vt,re,Q)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(dt.length>0){if(ot&&ht){const at=Ot(dt[0]);e.texStorage2D(r.TEXTURE_2D,Wt,j,at.width,at.height)}for(let at=0,Dt=dt.length;at<Dt;at++)$=dt[at],ot?Pt&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,ut,D,$):e.texImage2D(r.TEXTURE_2D,at,j,ut,D,$);y.generateMipmaps=!1}else if(ot){if(ht){const at=Ot(Q);e.texStorage2D(r.TEXTURE_2D,Wt,j,at.width,at.height)}Pt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ut,D,Q)}else e.texImage2D(r.TEXTURE_2D,0,j,ut,D,Q);T(y)&&y.mipmapsAutoUpdate===!0&&S(rt),pt.__version=ct.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function De(R,y,V){if(y.image.length!==6)return;const rt=zt(R,y),et=y.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+V);const ct=n.get(et);if(et.version!==ct.__version||rt===!0){e.activeTexture(r.TEXTURE0+V);const pt=Kt.getPrimaries(Kt.workingColorSpace),J=y.colorSpace===Zn?null:Kt.getPrimaries(y.colorSpace),Q=y.colorSpace===Zn||pt===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ut=y.isCompressedTexture||y.image[0].isCompressedTexture,D=y.image[0]&&y.image[0].isDataTexture,j=[];for(let vt=0;vt<6;vt++)!ut&&!D?j[vt]=v(y.image[vt],!0,i.maxCubemapSize):j[vt]=D?y.image[vt].image:y.image[vt],j[vt]=Nt(y,j[vt]);const $=j[0],dt=s.convert(y.format,y.colorSpace),ot=s.convert(y.type);let ht=E(y.internalFormat,dt,ot,y.normalized,y.colorSpace);const Pt=y.isVideoTexture!==!0,Wt=ct.__version===void 0||rt===!0,at=et.dataReady;let Dt=M(y,$);Ht(r.TEXTURE_CUBE_MAP,y);let Vt;if(y.isDepthTexture){if(ht=x(y.format===Qn,y.type),Wt)if(Pt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,ht,$.width,$.height);else for(let vt=0;vt<6;vt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,$.width,$.height,0,dt,ot,null)}else if(ut){Pt&&Wt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Dt,ht,$.width,$.height);for(let vt=0;vt<6;vt++){Vt=j[vt].mipmaps;for(let re=0;re<Vt.length;re++){const Te=Vt[re];y.format!==En?dt!==null?Pt?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re,0,0,Te.width,Te.height,dt,Te.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re,ht,Te.width,Te.height,0,Te.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re,0,0,Te.width,Te.height,dt,ot,Te.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re,ht,Te.width,Te.height,0,dt,ot,Te.data)}}}else{if(Vt=y.mipmaps,Pt&&Wt){Vt.length>0&&Dt++;const vt=Ot(j[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Dt,ht,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(D){Pt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,j[vt].width,j[vt].height,dt,ot,j[vt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,j[vt].width,j[vt].height,0,dt,ot,j[vt].data);for(let re=0;re<Vt.length;re++){const kn=Vt[re].image[vt].image;Pt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re+1,0,0,kn.width,kn.height,dt,ot,kn.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re+1,ht,kn.width,kn.height,0,dt,ot,kn.data)}}else{Pt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,dt,ot,j[vt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ht,dt,ot,j[vt]);for(let re=0;re<Vt.length;re++){const Te=Vt[re];Pt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re+1,0,0,dt,ot,Te.image[vt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re+1,ht,dt,ot,Te.image[vt])}}}T(y)&&y.mipmapsAutoUpdate===!0&&S(r.TEXTURE_CUBE_MAP),ct.__version=et.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function me(R,y,V,rt,et,ct){const pt=s.convert(V.format,V.colorSpace),J=s.convert(V.type),Q=E(V.internalFormat,pt,J,V.normalized,V.colorSpace),ut=n.get(y),D=n.get(V);if(D.__renderTarget=y,!ut.__hasExternalTextures){const j=Math.max(1,y.width>>ct),$=Math.max(1,y.height>>ct);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,ct,Q,j,$,y.depth,0,pt,J,null):e.texImage2D(et,ct,Q,j,$,0,pt,J,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),gt(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,rt,et,D.__webglTexture,0,pe(y)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,rt,et,D.__webglTexture,ct),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Mn(R,y,V){if(r.bindRenderbuffer(r.RENDERBUFFER,R),y.depthBuffer){const rt=y.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,ct=x(y.stencilBuffer,et),pt=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;gt(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pe(y),ct,y.width,y.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,pe(y),ct,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,ct,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,pt,r.RENDERBUFFER,R)}else{const rt=y.textures;for(let et=0;et<rt.length;et++){const ct=rt[et],pt=s.convert(ct.format,ct.colorSpace),J=s.convert(ct.type),Q=E(ct.internalFormat,pt,J,ct.normalized,ct.colorSpace);gt(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pe(y),Q,y.width,y.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,pe(y),Q,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,Q,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ee(R,y,V){const rt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=n.get(y.depthTexture);et.__renderTarget=y;const ct=rt?y.depthTexture.image[0]:y.depthTexture.image;(!et.__webglTexture||ct.width!==y.width||ct.height!==y.height)&&(ct.width=y.width,ct.height=y.height,y.depthTexture.needsUpdate=!0),rt?nt(y.depthTexture,0):tt(y.depthTexture,0);const pt=et.__webglTexture,J=pe(y),Q=rt?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,ut=y.depthTexture.format===Qn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===jn)gt(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,Q,pt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ut,Q,pt,0);else if(y.depthTexture.format===Qn)gt(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,Q,pt,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,ut,Q,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(R){const y=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const rt=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),rt){const et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=rt}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let rt=0;rt<6;rt++)Ee(y.__webglFramebuffer[rt],R,rt);else R.texture.mipmaps.length>0?Ee(y.__webglFramebuffer[0],R,0):Ee(y.__webglFramebuffer,R,0);else if(V){y.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[rt]),y.__webglDepthbuffer[rt]===void 0)y.__webglDepthbuffer[rt]=r.createRenderbuffer(),Mn(y.__webglDepthbuffer[rt],R,!1);else{const et=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=y.__webglDepthbuffer[rt];r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),Mn(y.__webglDepthbuffer,R,!1);else{const et=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,ct)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function on(R,y,V){const rt=n.get(R);y!==void 0&&me(rt.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&an(R)}function ln(R){const y=R.texture,V=n.get(R),rt=n.get(y);R.addEventListener("dispose",I),A(R);const et=R.textures,ct=R.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(rt.__webglTexture===void 0&&(rt.__webglTexture=r.createTexture()),rt.__version=y.version,a.memory.textures++),ct){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let Q=0;Q<y.mipmaps.length;Q++)V.__webglFramebuffer[J][Q]=r.createFramebuffer()}else V.__webglFramebuffer[J]=r.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)V.__webglFramebuffer[J]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(pt)for(let J=0,Q=et.length;J<Q;J++){const ut=n.get(et[J]);ut.__webglTexture===void 0&&(ut.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){const Q=et[J];V.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[J]);const ut=s.convert(Q.format,Q.colorSpace),D=s.convert(Q.type),j=E(Q.internalFormat,ut,D,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),$=pe(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,$,j,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,V.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Mn(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ct){e.bindTexture(r.TEXTURE_CUBE_MAP,rt.__webglTexture),Ht(r.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)me(V.__webglFramebuffer[J][Q],R,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else me(V.__webglFramebuffer[J],R,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(y)?S(r.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let J=0,Q=et.length;J<Q;J++){const ut=et[J],D=n.get(ut);let j=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(j,D.__webglTexture),Ht(j,ut),me(V.__webglFramebuffer,R,ut,r.COLOR_ATTACHMENT0+J,j,0),T(ut)&&S(j)}e.unbindTexture()}else{let J=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),Ht(J,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)me(V.__webglFramebuffer[Q],R,y,r.COLOR_ATTACHMENT0,J,Q);else me(V.__webglFramebuffer,R,y,r.COLOR_ATTACHMENT0,J,0);T(y)?S(J):y.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&an(R)}function F(R){const y=R.textures;for(let V=0,rt=y.length;V<rt;V++){const et=y[V];if(T(et)&&et.mipmapsAutoUpdate===!0){const ct=b(R),pt=n.get(et).__webglTexture;e.bindTexture(ct,pt),S(ct),e.unbindTexture()}}}const cn=[];function fe(R){if(R.samples>0){if(gt(R)===!1){const y=R.textures,V=R.width,rt=R.height;let et=r.COLOR_BUFFER_BIT;const ct=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=n.get(R),J=y.length>1;if(J)for(let ut=0;ut<y.length;ut++)e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ut=0;ut<y.length;ut++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);const D=n.get(y[ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,D,0)}r.blitFramebuffer(0,0,V,rt,0,0,V,rt,et,r.NEAREST),c===!0&&(cn.length=0,cn.push(r.COLOR_ATTACHMENT0+ut),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&cn.push(ct),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,cn))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let ut=0;ut<y.length;ut++){e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);const D=n.get(y[ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,D,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const y=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function pe(R){return Math.min(i.maxSamples,R.samples)}function gt(R){const y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function be(R){const y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Nt(R,y){const V=R.colorSpace,rt=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Cr&&V!==Zn&&(Kt.getTransfer(V)===se?(rt!==En||et!==nn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",V)),y}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=bt,this.resetTextureUnits=O,this.getTextureUnits=K,this.setTextureUnits=st,this.setTexture2D=tt,this.setTexture2DArray=xt,this.setTexture3D=Z,this.setTextureCube=nt,this.rebindTextures=on,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=me,this.useMultisampledRTT=gt,this.dispose=B}function og(r,t){function e(n,i=Zn){let s;const a=Kt.getTransfer(i);if(n===nn)return r.UNSIGNED_BYTE;if(n===Oo)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Bo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return r.BYTE;if(n===Jc)return r.SHORT;if(n===ys)return r.UNSIGNED_SHORT;if(n===Fo)return r.INT;if(n===Tn)return r.UNSIGNED_INT;if(n===_n)return r.FLOAT;if(n===Je)return r.HALF_FLOAT;if(n===th)return r.ALPHA;if(n===eh)return r.RGB;if(n===En)return r.RGBA;if(n===jn)return r.DEPTH_COMPONENT;if(n===Qn)return r.DEPTH_STENCIL;if(n===zo)return r.RED;if(n===ko)return r.RED_INTEGER;if(n===_i)return r.RG;if(n===Go)return r.RG_INTEGER;if(n===Ho)return r.RGBA_INTEGER;if(n===_r||n===vr||n===Mr||n===Sr)if(a===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Ka)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Za||n===Ja||n===Qa||n===ja||n===Ar||n===to)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===$a||n===Za)return a===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ja)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return s.COMPRESSED_R11_EAC;if(n===ja)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return s.COMPRESSED_RG11_EAC;if(n===to)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===eo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===no)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===io)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===so)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ao)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===co)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ho)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===po)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===xo||n===_o)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===go)return a===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_o)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vo||n===Mo||n===Rr||n===So)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===vo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Mo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===So)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cg=`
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

}`;class hg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Mh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new We({vertexShader:lg,fragmentShader:cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new Oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ug extends vi{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",g=new hg,p={},v=e.getContextAttributes();let T=null,S=null;const b=[],E=[],x=new Ct;let M=null,A=null;const C=new $e;C.viewport=new xe;const P=new $e;P.viewport=new xe;const I=[C,P],z=new _d;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=b[X];return tt===void 0&&(tt=new ua,b[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=b[X];return tt===void 0&&(tt=new ua,b[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=b[X];return tt===void 0&&(tt=new ua,b[X]=tt),tt.getHandSpace()};function q(X){const tt=E.indexOf(X.inputSource);if(tt===-1)return;const xt=b[tt];xt!==void 0&&(xt.update(X.inputSource,X.frame,l||a),xt.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",it);for(let X=0;X<b.length;X++){const tt=E[X];tt!==null&&(E[X]=null,b[X].disconnect(tt))}L=null,B=null,g.reset();for(const X in p)delete p[X];if(t.setRenderTarget(T),f=null,d=null,u=null,i=null,S=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),A!==null){const X=A.camera;X.fov=A.fov,X.zoom=A.zoom,X.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",k),i.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Z=null,nt=null;v.depth&&(nt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=v.stencil?Qn:jn,Z=v.stencil?qi:Tn);const _t={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(_t),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Qe(d.textureWidth,d.textureHeight,{format:En,type:nn,depthTexture:new Ki(d.textureWidth,d.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Qe(f.framebufferWidth,f.framebufferHeight,{format:En,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),bt.setContext(i),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(X){for(let tt=0;tt<X.removed.length;tt++){const xt=X.removed[tt],Z=E.indexOf(xt);Z>=0&&(E[Z]=null,b[Z].disconnect(xt))}for(let tt=0;tt<X.added.length;tt++){const xt=X.added[tt];let Z=E.indexOf(xt);if(Z===-1){for(let _t=0;_t<b.length;_t++)if(_t>=E.length){E.push(xt),Z=_t;break}else if(E[_t]===null){E[_t]=xt,Z=_t;break}if(Z===-1)break}const nt=b[Z];nt&&nt.connect(xt)}}function G(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let tt=X.near,xt=X.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),z.near=P.near=C.near=tt,z.far=P.far=C.far=xt,(L!==z.near||B!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,B=z.far),z.layers.mask=X.layers.mask|6,C.layers.mask=z.layers.mask&-5,P.layers.mask=z.layers.mask&-3;const Z=X.parent,nt=z.cameras;G(z,Z);for(let _t=0;_t<nt.length;_t++)G(nt[_t],Z);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&X.isPerspectiveCamera&&(A={camera:X,fov:X.fov,zoom:X.zoom}),O(X,z,Z)};function O(X,tt,xt){xt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(xt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ir*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(X){return p[X]};let K=null;function st(X,tt){if(h=tt.getViewerPose(l||a),m=tt,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Z=!1;xt.length!==z.cameras.length&&(z.cameras.length=0,Z=!0);for(let wt=0;wt<xt.length;wt++){const Ht=xt[wt];let zt=null;if(f!==null)zt=f.getViewport(Ht);else{const ve=u.getViewSubImage(d,Ht);zt=ve.viewport,wt===0&&(t.setRenderTargetTextures(S,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(S))}let Gt=I[wt];Gt===void 0&&(Gt=new $e,Gt.layers.enable(wt),Gt.viewport=new xe,I[wt]=Gt),Gt.matrix.fromArray(Ht.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ht.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(zt.x,zt.y,zt.width,zt.height),wt===0&&(z.matrix.copy(Gt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Z===!0&&z.cameras.push(Gt)}const nt=i.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const wt=u.getDepthInformation(xt[0]);wt&&wt.isValid&&wt.texture&&g.init(wt,i.renderState)}if(nt&&nt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let wt=0;wt<xt.length;wt++){const Ht=xt[wt].camera;if(Ht){let zt=p[Ht];zt||(zt=new Mh,p[Ht]=zt);const Gt=u.getCameraImage(Ht);zt.sourceTexture=Gt}}}}for(let xt=0;xt<b.length;xt++){const Z=E[xt],nt=b[xt];Z!==null&&nt!==void 0&&nt.update(Z,tt,l||a)}K&&K(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}const bt=new Eh;bt.setAnimationLoop(st),this.setAnimationLoop=function(X){K=X},this.dispose=function(){}}}const dg=new te,Uh=new Bt;Uh.set(-1,0,0,0,1,0,0,0,1);function fg(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Sh(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,T,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,S)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,T):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=t.get(p),T=v.envMap,S=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(dg.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Uh),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=T*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function pg(r,t,e,n){let i={},s={};function a(v,T){const S=T.program;n.uniformBlockBinding(v,S,i[v.id])}function o(v,T){let S=i[v.id];S===void 0&&(m(v),S=c(v),i[v.id]=S,v.addEventListener("dispose",g));const b=T.program;n.updateUBOMapping(v,b);const E=t.render.frame;s[v.id]!==E&&(l(v),s[v.id]=E)}function c(v){const T=r.createBuffer(),S=v.__size,b=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,S,b),r.bindBuffer(r.UNIFORM_BUFFER,null),T}function l(v){const T=i[v.id],S=v.uniforms,b=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let E=0,x=S.length;E<x;E++){const M=S[E];if(Array.isArray(M))for(let A=0,C=M.length;A<C;A++)h(M[A],E,A,b);else h(M,E,0,b)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,T,S,b){if(d(v,T,S,b)===!0){const E=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let A=0;A<x.length;A++){const C=x[A],P=_(C,!0);u(C,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,v.__data)}}function u(v,T,S){typeof v=="number"||typeof v=="boolean"?T[S]=v:v.isMatrix3?(T[S]=v.elements[0],T[S+1]=v.elements[1],T[S+2]=v.elements[2],T[S+3]=0,T[S+4]=v.elements[3],T[S+5]=v.elements[4],T[S+6]=v.elements[5],T[S+7]=0,T[S+8]=v.elements[6],T[S+9]=v.elements[7],T[S+10]=v.elements[8],T[S+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-S),S):v.toArray(T,S)}function d(v,T,S,b){const E=v.value,x=T+"_"+S;if(Array.isArray(E)){b[x]===void 0&&(b[x]=[]);const M=b[x];let A=!1;for(let C=0;C<E.length;C++)f(E[C],M,C)===!0&&(A=!0);return A}return f(E,b,x)}function f(v,T,S){if(T[S]===void 0)return typeof v=="number"||typeof v=="boolean"?T[S]=v:ArrayBuffer.isView(v)?T[S]=v.slice():T[S]=v.clone(),!0;{const b=T[S];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return T[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function m(v){const T=v.uniforms;let S=0;const b=16;for(let x=0,M=T.length;x<M;x++){const A=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,P=A.length;C<P;C++){const I=A[C],z=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(T[x])||Array.isArray(I.value);let B=S;for(let k=0,it=z.length;k<it;k++){const G=z[k],O=_(G,L),K=S%b,st=K%O.boundary,bt=K+st;S+=st,bt!==0&&b-bt<O.storage&&(S+=b-bt),k===0&&(B=S),S+=O.storage}const q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new q((S-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}const E=S%b;return E>0&&(S+=b-E),v.__size=S,v.__cache={},this}function _(v,T){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){const T=v.target;T.removeEventListener("dispose",g),r.deleteBuffer(i[T.id]),delete i[T.id],delete s[T.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:a,update:o,dispose:p}}const mg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bn=null;function gg(){return bn===null&&(bn=new mh(mg,16,16,_i,Je),bn.name="DFG_LUT",bn.minFilter=Ze,bn.magFilter=Ze,bn.wrapS=Fn,bn.wrapT=Fn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}class xg{constructor(t={}){const{canvas:e=Lu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=nn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=f,g=new Set([Ho,Go,ko]),p=new Set([nn,Tn,ys,qi,Oo,Bo]),v=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let b=null,E=null;const x=[],M=[];let A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,I=null,z=null,L=null,B=null;this._outputColorSpace=Ce;let q=0,k=0,it=null,G=-1,O=null;const K=new xe,st=new xe;let bt=null;const X=new St(0);let tt=0,xt=e.width,Z=e.height,nt=1,_t=null,Zt=null;const wt=new xe(0,0,xt,Z),Ht=new xe(0,0,xt,Z);let zt=!1;const Gt=new Es,ve=new Yo;let ue=!1,De=!1;const me=new te,Mn=new N,Ee=new xe,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let on=!1;function ln(){return it===null?nt:1}let F=n;function cn(w,U){return e.getContext(w,U)}let fe,pe,gt,be,Nt,Ot,R,y,V,rt,et,ct,pt,J,Q,ut,D,j,$,dt,ot,ht,Pt;try{const w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Co}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),F===null){const U="webgl2";if(F=cn(U,w),F===null)throw cn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(w){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),jt("WebGLRenderer: "+w.message),w}function Wt(){fe=new M0(F),fe.init(),ot=new og(F,fe),pe=new c0(F,fe,t,ot),gt=new rg(F,fe),pe.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),z=F.createFramebuffer(),L=F.createFramebuffer(),B=F.createFramebuffer(),be=new y0(F),Nt=new Xm,Ot=new ag(F,fe,gt,Nt,pe,ot,be),R=new v0(C),y=new wd(F),ht=new o0(F,y),V=new S0(F,y,be,ht),rt=new E0(F,V,y,ht,be),j=new w0(F,pe,Ot),Q=new h0(Nt),et=new Wm(C,R,fe,pe,ht,Q),ct=new fg(C,Nt),pt=new Ym,J=new jm(fe),D=new a0(C,R,gt,rt,m,c),ut=new sg(C,rt,pe),Pt=new pg(F,be,pe,gt),$=new l0(F,fe,be),dt=new b0(F,fe,be),be.programs=et.programs,C.capabilities=pe,C.extensions=fe,C.properties=Nt,C.renderLists=pt,C.shadowMap=ut,C.state=gt,C.info=be}_!==nn&&(A=new A0(_,e.width,e.height,o,i,s));const at=new ug(C,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=fe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=fe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(w){w!==void 0&&(nt=w,this.setSize(xt,Z,!1))},this.getSize=function(w){return w.set(xt,Z)},this.setSize=function(w,U,Y=!0){if(at.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=w,Z=U,e.width=Math.floor(w*nt),e.height=Math.floor(U*nt),Y===!0&&(e.style.width=w+"px",e.style.height=U+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(xt*nt,Z*nt).floor()},this.setDrawingBufferSize=function(w,U,Y){xt=w,Z=U,nt=Y,e.width=Math.floor(w*Y),e.height=Math.floor(U*Y),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(_===nn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(K)},this.getViewport=function(w){return w.copy(wt)},this.setViewport=function(w,U,Y,H){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,U,Y,H),gt.viewport(K.copy(wt).multiplyScalar(ln()).round())},this.getScissor=function(w){return w.copy(Ht)},this.setScissor=function(w,U,Y,H){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,U,Y,H),gt.scissor(st.copy(Ht).multiplyScalar(ln()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(w){gt.setScissorTest(zt=w)},this.setOpaqueSort=function(w){_t=w},this.setTransparentSort=function(w){Zt=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,Y=!0){let H=0;if(w){let W=!1;if(it!==null){const mt=it.texture.format;W=g.has(mt)}if(W){const mt=it.texture.type,Et=p.has(mt),ft=D.getClearColor(),yt=D.getClearAlpha(),Rt=ft.r,kt=ft.g,qt=ft.b;Et?(v[0]=Rt,v[1]=kt,v[2]=qt,v[3]=yt,F.clearBufferuiv(F.COLOR,0,v)):(T[0]=Rt,T[1]=kt,T[2]=qt,T[3]=yt,F.clearBufferiv(F.COLOR,0,T))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),D.dispose(),pt.dispose(),J.dispose(),Ot.dispose(),Nt.dispose(),R.dispose(),rt.dispose(),V.dispose(),ht.dispose(),Pt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",al),at.removeEventListener("sessionend",ol),ii.stop()};function Dt(w){w.preventDefault(),Dr("WebGLRenderer: Context Lost."),P=!0}function Vt(){Dr("WebGLRenderer: Context Restored."),P=!1;const w=be.autoReset,U=ut.enabled,Y=ut.autoUpdate,H=ut.needsUpdate,W=ut.type;Wt(),be.autoReset=w,ut.enabled=U,ut.autoUpdate=Y,ut.needsUpdate=H,ut.type=W}function vt(w){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function re(w){const U=w.target;U.removeEventListener("dispose",re),Te(U)}function Te(w){kn(w),Nt.remove(w)}function kn(w){const U=Nt.get(w).programs;U!==void 0&&(U.forEach(function(Y){et.releaseProgram(Y)}),w.isShaderMaterial&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,Y,H,W,mt){U===null&&(U=an);const Et=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=$h(w,U,Y,H,W);gt.setMaterial(H,Et);let yt=Y.index,Rt=1;if(H.wireframe===!0){if(yt=V.getWireframeAttribute(Y),yt===void 0)return;Rt=2}const kt=Y.drawRange,qt=Y.attributes.position;let Tt=kt.start*Rt,Yt=(kt.start+kt.count)*Rt;mt!==null&&(Tt=Math.max(Tt,mt.start*Rt),Yt=Math.min(Yt,(mt.start+mt.count)*Rt)),yt!==null?(Tt=Math.max(Tt,0),Yt=Math.min(Yt,yt.count)):qt!=null&&(Tt=Math.max(Tt,0),Yt=Math.min(Yt,qt.count));const Me=Yt-Tt;if(Me<0||Me===1/0)return;ht.setup(W,H,ft,Y,yt);let he,ce=$;if(yt!==null&&(he=y.get(yt),ce=dt,ce.setIndex(he)),W.isMesh)H.wireframe===!0?(gt.setLineWidth(H.wireframeLinewidth*ln()),ce.setMode(F.LINES)):ce.setMode(F.TRIANGLES);else if(W.isLine){let Ie=H.linewidth;Ie===void 0&&(Ie=1),gt.setLineWidth(Ie*ln()),W.isLineSegments?ce.setMode(F.LINES):W.isLineLoop?ce.setMode(F.LINE_LOOP):ce.setMode(F.LINE_STRIP)}else W.isPoints?ce.setMode(F.POINTS):W.isSprite&&ce.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))ce.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ie=W._multiDrawStarts,At=W._multiDrawCounts,ze=W._multiDrawCount,ie=yt?y.get(yt).bytesPerElement:1,si=Nt.get(H).currentProgram.getUniforms();for(let Ne=0;Ne<ze;Ne++)si.setValue(F,"_gl_DrawID",Ne),ce.render(Ie[Ne]/ie,At[Ne])}else if(W.isInstancedMesh)ce.renderInstances(Tt,Me,W.count);else if(Y.isInstancedBufferGeometry){const Ie=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,At=Math.min(Y.instanceCount,Ie);ce.renderInstances(Tt,Me,At)}else ce.render(Tt,Me)};function rl(w,U,Y,H){I!==null&&w.isNodeMaterial&&I.setObject(H,w),ue===!0&&Q.setState(w,Y,!1),w.transparent===!0&&w.side===He&&w.forceSinglePass===!1?(w.side=Xe,w.needsUpdate=!0,ts(w,U,H),w.side=xi,w.needsUpdate=!0,ts(w,U,H),w.side=He):ts(w,U,H)}this.compile=function(w,U,Y=null){Y===null&&(Y=w),I!==null&&I.renderStart(w,U,Y),E=J.get(Y),E.init(U),M.push(E),Y.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),w!==Y&&w.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),De=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,De),ue===!0&&Q.setGlobalState(this.clippingPlanes,U),I!==null&&ut.render(E.state.shadowsArray,Y,U);const H=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const mt=W.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){const ft=mt[Et];rl(ft,Y,U,W),H.add(ft)}else rl(mt,Y,U,W),H.add(mt)}),E=M.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(w,U,Y=null){const H=this.compile(w,U,Y);return new Promise(W=>{function mt(){if(H.forEach(function(Et){const yt=Nt.get(Et).currentProgram;(yt===void 0||yt.isReady())&&H.delete(Et)}),H.size===0){W(w);return}setTimeout(mt,10)}fe.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Qr=null;function Yh(w){Qr&&Qr(w)}function al(){ii.stop()}function ol(){ii.start()}const ii=new Eh;ii.setAnimationLoop(Yh),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(w){Qr=w,at.setAnimationLoop(w),w===null?ii.stop():ii.start()},at.addEventListener("sessionstart",al),at.addEventListener("sessionend",ol),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(w,U);const Y=at.enabled===!0&&at.isPresenting===!0,H=A!==null&&(it===null||Y)&&A.begin(C,it);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,U,it),E=J.get(w,M.length),E.init(U),E.state.textureUnits=Ot.getTextureUnits(),M.push(E),me.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ve.setFromArrayCamera(U):Gt.setFromProjectionMatrix(me,vn,U.reversedDepth),De=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,De),b=pt.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const Et=C.xr.getDepthSensingMesh();Et!==null&&jr(Et,U,-1/0,C.sortObjects)}jr(w,U,0,C.sortObjects),b.finish(),I!==null&&I.updateLights(E.state.lightsArray),C.sortObjects===!0&&b.sort(_t,Zt),on=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,on&&D.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Q.beginShadows();const W=E.state.shadowsArray;if(ut.render(W,w,U),ue===!0&&Q.endShadows(),(H&&A.hasRenderPass())===!1){const Et=b.opaque,ft=b.transmissive;if(E.setupLights(),U.isArrayCamera){const yt=U.cameras;if(ft.length>0)for(let Rt=0,kt=yt.length;Rt<kt;Rt++){const qt=yt[Rt];cl(Et,ft,w,qt)}on&&D.render(w);for(let Rt=0,kt=yt.length;Rt<kt;Rt++){const qt=yt[Rt];ll(b,w,qt,qt.viewport)}}else ft.length>0&&cl(Et,ft,w,U),on&&D.render(w),ll(b,w,U)}it!==null&&k===0&&(Ot.updateMultisampleRenderTarget(it),Ot.updateRenderTargetMipmap(it)),H&&A.end(C),w.isScene===!0&&w.onAfterRender(C,w,U),ht.resetDefaultState(),G=-1,O=null,M.pop(),M.length>0?(E=M[M.length-1],Ot.setTextureUnits(E.state.textureUnits),ue===!0&&Q.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,I!==null&&I.renderEnd()};function jr(w,U,Y,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){const Et=U.isArrayCamera?ve:Gt;if(!w.frustumCulled||w.intersectsFrustum(Et)){H&&Ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(me);const ft=rt.update(w),yt=w.material;yt.visible&&b.push(w,ft,yt,Y,Ee.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){const Et=U.isArrayCamera?ve:Gt;if(!w.frustumCulled||w.intersectsFrustum(Et)){const ft=rt.update(w),yt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ee.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ee.copy(ft.boundingSphere.center)),Ee.applyMatrix4(w.matrixWorld).applyMatrix4(me)),Array.isArray(yt)){const Rt=ft.groups;for(let kt=0,qt=Rt.length;kt<qt;kt++){const Tt=Rt[kt],Yt=yt[Tt.materialIndex];Yt&&Yt.visible&&b.push(w,ft,Yt,Y,Ee.z,Tt,U)}}else yt.visible&&b.push(w,ft,yt,Y,Ee.z,null,U)}}}const mt=w.children;for(let Et=0,ft=mt.length;Et<ft;Et++)jr(mt[Et],U,Y,H)}function ll(w,U,Y,H){const{opaque:W,transmissive:mt,transparent:Et}=w;E.setupLightsView(Y),ue===!0&&Q.setGlobalState(C.clippingPlanes,Y),H&&gt.viewport(K.copy(H)),W.length>0&&Ds(W,U,Y),mt.length>0&&Ds(mt,U,Y),Et.length>0&&Ds(Et,U,Y),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function cl(w,U,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){const Tt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Qe(1,1,{generateMipmaps:!0,type:Tt?Je:nn,minFilter:Jn,samples:Math.max(4,pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}const mt=E.state.transmissionRenderTarget[H.id],Et=H.viewport||K;mt.setSize(Et.z*C.transmissionResolutionScale,Et.w*C.transmissionResolutionScale);const ft=C.getRenderTarget(),yt=C.getActiveCubeFace(),Rt=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(X),tt=C.getClearAlpha(),tt<1&&C.setClearColor(16777215,.5),C.clear(),on&&D.render(Y);const kt=C.toneMapping;C.toneMapping=On;const qt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),ue===!0&&Q.setGlobalState(C.clippingPlanes,H),Ds(w,Y,H),Ot.updateMultisampleRenderTarget(mt),Ot.updateRenderTargetMipmap(mt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Yt=0,Me=U.length;Yt<Me;Yt++){const he=U[Yt],{object:ce,geometry:Ie,material:At,group:ze}=he;if(At.side===He&&ce.layers.test(H.layers)){const ie=At.side;At.side=Xe,At.needsUpdate=!0,hl(ce,Y,H,Ie,At,ze),At.side=ie,At.needsUpdate=!0,Tt=!0}}Tt===!0&&(Ot.updateMultisampleRenderTarget(mt),Ot.updateRenderTargetMipmap(mt))}C.setRenderTarget(ft,yt,Rt),C.setClearColor(X,tt),qt!==void 0&&(H.viewport=qt),C.toneMapping=kt}function Ds(w,U,Y){const H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,mt=w.length;W<mt;W++){const Et=w[W],{object:ft,geometry:yt,group:Rt}=Et;let kt=Et.material;kt.allowOverride===!0&&H!==null&&(kt=H),ft.layers.test(Y.layers)&&hl(ft,U,Y,yt,kt,Rt)}}function hl(w,U,Y,H,W,mt){I!==null&&W.isNodeMaterial&&I.setObject(w,W),w.onBeforeRender(C,U,Y,H,W,mt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(C,U,Y,H,w,mt),W.transparent===!0&&W.side===He&&W.forceSinglePass===!1?(W.side=Xe,W.needsUpdate=!0,C.renderBufferDirect(Y,U,H,W,w,mt),W.side=xi,W.needsUpdate=!0,C.renderBufferDirect(Y,U,H,W,w,mt),W.side=He):C.renderBufferDirect(Y,U,H,W,w,mt),w.onAfterRender(C,U,Y,H,W,mt)}function ul(w){let U=0;for(const Y of w)Y.texture!==null&&U++;return U}function ts(w,U,Y){U.isScene!==!0&&(U=an);const H=Nt.get(w),W=E.state.lights,mt=E.state.shadowsArray,Et=W.state.version,ft=et.getParameters(w,W.state,mt,U,Y,E.state.lightProbeGridArray),yt=et.getProgramCacheKey(ft);let Rt=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;const kt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=R.get(w.envMap||H.environment,kt),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Rt===void 0&&(w.addEventListener("dispose",re),Rt=new Map,H.programs=Rt,H.programVariants=new Map);let qt=Rt.get(yt);if(qt!==void 0){if(H.currentProgram===qt&&H.lightsStateVersion===Et)return fl(w,ft),qt}else ft.uniforms=et.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,Y,ft),w.onBeforeCompile(ft,C),qt=et.acquireProgram(ft,yt),Rt.set(yt,qt),H.uniforms=ft.uniforms;const Tt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Tt.clippingPlanes=Q.uniform),fl(w,ft),H.needsLights=Jh(w),H.lightsStateVersion=Et,H.needsLights&&(Tt.ambientLightColor.value=W.state.ambient,Tt.lightProbe.value=W.state.probe,Tt.sunLights.value=W.state.sun,Tt.sunLightShadows.value=W.state.sunShadow,Tt.directionalLights.value=W.state.directional,Tt.directionalLightShadows.value=W.state.directionalShadow,Tt.spotLights.value=W.state.spot,Tt.spotLightShadows.value=W.state.spotShadow,Tt.rectAreaLights.value=W.state.rectArea,Tt.ltc_1.value=W.state.rectAreaLTC1,Tt.ltc_2.value=W.state.rectAreaLTC2,Tt.pointLights.value=W.state.point,Tt.pointLightShadows.value=W.state.pointShadow,Tt.hemisphereLights.value=W.state.hemi,Tt.sunShadowMatrix.value=W.state.sunShadowMatrix,Tt.sunShadowCascade.value=W.state.sunShadowCascade,Tt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Tt.spotLightMatrix.value=W.state.spotLightMatrix,Tt.spotLightMap.value=W.state.spotLightMap,Tt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=ul(E.state.lightProbeGridArray),H.currentProgram=qt,H.uniformsList=null,qt}function Kh(w,U,Y,H,W){const mt=Nt.get(w),Et=mt.currentProgram.id+","+H+","+W;let ft=mt.programVariants.get(Et);return ft===void 0?(ft=ts(w,U,Y),mt.programVariants.set(Et,ft)):(mt.currentProgram=ft,mt.uniformsList=null,mt.outputColorSpace=H,mt.toneMapping=W),ft}function dl(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=yr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function fl(w,U){const Y=Nt.get(w);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function $h(w,U,Y,H,W){U.isScene!==!0&&(U=an),Ot.resetTextureUnits();const mt=U.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,ft=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Kt.workingColorSpace,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Rt=R.get(H.envMap||Et,yt),kt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Tt=!!Y.morphAttributes.position,Yt=!!Y.morphAttributes.normal,Me=!!Y.morphAttributes.color;let he=On;H.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(he=C.toneMapping);const ce=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ie=ce!==void 0?ce.length:0,At=Nt.get(H),ze=E.state.lights;if(ue===!0&&(De===!0||w!==O)){const ge=w===O&&H.id===G;Q.setState(H,w,ge)}let ie=!1,si=!1;H.version===At.__version?At.needsLights&&At.lightsStateVersion!==ze.state.version||W.isBatchedMesh&&At.batching===!1||!W.isBatchedMesh&&At.batching===!0||W.isBatchedMesh&&At.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&At.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&At.instancing===!1||!W.isInstancedMesh&&At.instancing===!0||W.isSkinnedMesh&&At.skinning===!1||!W.isSkinnedMesh&&At.skinning===!0||W.isInstancedMesh&&At.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&At.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&At.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&At.instancingMorph===!1&&W.morphTexture!==null||At.envMap!==Rt||H.fog===!0&&At.fog!==mt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Q.numPlanes||At.numIntersection!==Q.numIntersection)||At.vertexAlphas!==kt||At.vertexTangents!==qt||At.morphTargets!==Tt||At.morphNormals!==Yt||At.morphColors!==Me||At.morphTargetsCount!==Ie||At.numLightProbeGrids!==ul(E.state.lightProbeGridArray)?ie=!0:(At.outputColorSpace!==ft||At.toneMapping!==he)&&(si=!0):(ie=!0,At.__version=H.version);let Ne=At.currentProgram;(ie===!0||si===!0)&&(Ne=si===!0?Kh(H,U,W,ft,he):ts(H,U,W),I&&H.isNodeMaterial&&I.onUpdateProgram(H,Ne,At));let Is=!1,Gn=!1,ri=!1;const Qt=Ne.getUniforms(),Pe=At.uniforms;if(gt.useProgram(Ne.program)&&(Is=!0,Gn=!0,ri=!0),H.id!==G&&(G=H.id,Gn=!0),Is||O!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Qt.setValue(F,"projectionMatrix",w.projectionMatrix),Qt.setValue(F,"viewMatrix",w.matrixWorldInverse);const Ae=Qt.map.cameraPosition;Ae!==void 0&&Ae.setValue(F,Mn.setFromMatrixPosition(w.matrixWorld)),pe.logarithmicDepthBuffer&&Qt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Qt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),O!==w&&(O=w,Gn=!0,ri=!0)}if(At.needsLights&&(ze.state.sunShadowMap.length>0&&Qt.setValue(F,"sunShadowMap",ze.state.sunShadowMap,Ot),ze.state.directionalShadowMap.length>0&&Qt.setValue(F,"directionalShadowMap",ze.state.directionalShadowMap,Ot),ze.state.spotShadowMap.length>0&&Qt.setValue(F,"spotShadowMap",ze.state.spotShadowMap,Ot),ze.state.pointShadowMap.length>0&&Qt.setValue(F,"pointShadowMap",ze.state.pointShadowMap,Ot)),W.isSkinnedMesh){Qt.setOptional(F,W,"bindMatrix"),Qt.setOptional(F,W,"bindMatrixInverse");const ge=W.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),Qt.setValue(F,"boneTexture",ge.boneTexture,Ot))}W.isBatchedMesh&&(Qt.setOptional(F,W,"batchingTexture"),Qt.setValue(F,"batchingTexture",W._matricesTexture,Ot),Qt.setOptional(F,W,"batchingIdTexture"),Qt.setValue(F,"batchingIdTexture",W._indirectTexture,Ot),Qt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Qt.setValue(F,"batchingColorTexture",W._colorsTexture,Ot));const fn=Y.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&j.update(W,Y,Ne),(Gn||At.receiveShadow!==W.receiveShadow)&&(At.receiveShadow=W.receiveShadow,Qt.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Pe.envMapIntensity.value=U.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=gg()),Gn){if(Qt.setValue(F,"toneMappingExposure",C.toneMappingExposure),At.needsLights&&Zh(Pe,ri),mt&&H.fog===!0&&ct.refreshFogUniforms(Pe,mt),ct.refreshMaterialUniforms(Pe,H,nt,Z,E.state.transmissionRenderTarget[w.id]),At.needsLights&&At.numLightProbeGrids>0){const ge=S;let Ae=0;for(const Rn of E.state.lightProbeGridArray)Rn.texture!==null&&(ge.textures[Ae]=Rn.texture,ge.min[Ae]=Rn.boundingBox.min,ge.max[Ae]=Rn.boundingBox.max,ge.resolution[Ae]=Rn.resolution,Ae++);for(const Rn in ge)ge[Rn].length=Ae;Pe.probesSH.value=ge.textures,Pe.probesMin.value=ge.min,Pe.probesMax.value=ge.max,Pe.probesResolution.value=ge.resolution}yr.upload(F,dl(At),Pe,Ot)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(yr.upload(F,dl(At),Pe,Ot),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Qt.setValue(F,"center",W.center),Qt.setValue(F,"modelViewMatrix",W.modelViewMatrix),Qt.setValue(F,"normalMatrix",W.normalMatrix),Qt.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const ge=H.uniformsGroups;for(let Ae=0,Rn=ge.length;Ae<Rn;Ae++){const ml=ge[Ae];Pt.update(ml,Ne),Pt.bind(ml,Ne)}}return Ne}function Zh(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Jh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(w,U,Y){const H=Nt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Nt.get(w.texture).__webglTexture=U,Nt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const Y=Nt.get(w);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,Y=0){it=w,q=U,k=Y;let H=null,W=!1,mt=!1;if(w){const ft=Nt.get(w);if(ft.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),K.copy(w.viewport),st.copy(w.scissor),bt=w.scissorTest,gt.viewport(K),gt.scissor(st),gt.setScissorTest(bt),G=-1;return}else if(ft.__webglFramebuffer===void 0)Ot.setupRenderTarget(w);else if(ft.__hasExternalTextures)Ot.rebindTextures(w,Nt.get(w.texture).__webglTexture,Nt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const kt=w.depthTexture;if(ft.__boundDepthTexture!==kt){if(kt!==null&&Nt.has(kt)&&(w.width!==kt.image.width||w.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(w)}}const yt=w.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(mt=!0);const Rt=Nt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Rt[U])?H=Rt[U][Y]:H=Rt[U],W=!0):w.samples>0&&Ot.useMultisampledRTT(w)===!1?H=Nt.get(w).__webglMultisampledFramebuffer:Array.isArray(Rt)?H=Rt[Y]:H=Rt,K.copy(w.viewport),st.copy(w.scissor),bt=w.scissorTest}else K.copy(wt).multiplyScalar(nt).floor(),st.copy(Ht).multiplyScalar(nt).floor(),bt=zt;if(Y!==0&&(H=z),gt.bindFramebuffer(F.FRAMEBUFFER,H)&&gt.drawBuffers(w,H),gt.viewport(K),gt.scissor(st),gt.setScissorTest(bt),W){const ft=Nt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ft.__webglTexture,Y)}else if(mt){const ft=U;for(let yt=0;yt<w.textures.length;yt++){const Rt=Nt.get(w.textures[yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+yt,Rt.__webglTexture,Y,ft)}}else if(w!==null&&Y!==0){const ft=Nt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,Y)}G=-1};function pl(w){const U=Nt.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=pe.textureFormatReadable(w.format),U.__typeReadable=pe.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,Y,H,W,mt,Et,ft=0){if(!(w&&w.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et],Array.isArray(yt)&&(yt=yt[0])),yt){gt.bindFramebuffer(F.FRAMEBUFFER,yt);try{const Rt=w.textures[ft],kt=Rt.format,qt=Rt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);const Tt=pl(Rt);if(Tt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-H&&Y>=0&&Y<=w.height-W&&F.readPixels(U,Y,H,W,ot.convert(kt),ot.convert(qt),mt)}finally{const Rt=it!==null?Nt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(F.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(w,U,Y,H,W,mt,Et,ft=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et],Array.isArray(yt)&&(yt=yt[0])),yt)if(U>=0&&U<=w.width-H&&Y>=0&&Y<=w.height-W){gt.bindFramebuffer(F.FRAMEBUFFER,yt);const Rt=w.textures[ft],kt=Rt.format,qt=Rt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);const Tt=pl(Rt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Yt),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(U,Y,H,W,ot.convert(kt),ot.convert(qt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Me=it!==null?Nt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(F.FRAMEBUFFER,Me);const he=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Du(F,he,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Yt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Yt),F.deleteSync(he),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,Y=0){const H=Math.pow(2,-Y),W=Math.floor(w.image.width*H),mt=Math.floor(w.image.height*H),Et=U!==null?U.x:0,ft=U!==null?U.y:0;Ot.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Et,ft,W,mt),gt.unbindTexture()},this.copyTextureToTexture=function(w,U,Y=null,H=null,W=0,mt=0){let Et,ft,yt,Rt,kt,qt,Tt,Yt,Me;const he=w.isCompressedTexture?w.mipmaps[mt]:w.image;if(Y!==null)Et=Y.max.x-Y.min.x,ft=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,Rt=Y.min.x,kt=Y.min.y,qt=Y.isBox3?Y.min.z:0;else{const Qt=Math.pow(2,-W);Et=Math.floor(he.width*Qt),ft=Math.floor(he.height*Qt),w.isDataArrayTexture?yt=he.depth:w.isData3DTexture?yt=Math.floor(he.depth*Qt):yt=1,Rt=0,kt=0,qt=0}H!==null?(Tt=H.x,Yt=H.y,Me=H.z):(Tt=0,Yt=0,Me=0);const ce=ot.convert(U.format),Ie=ot.convert(U.type);let At;U.isData3DTexture?(Ot.setTexture3D(U,0),At=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ot.setTexture2DArray(U,0),At=F.TEXTURE_2D_ARRAY):(Ot.setTexture2D(U,0),At=F.TEXTURE_2D),gt.activeTexture(F.TEXTURE0),gt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),gt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),gt.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const ze=gt.getParameter(F.UNPACK_ROW_LENGTH),ie=gt.getParameter(F.UNPACK_IMAGE_HEIGHT),si=gt.getParameter(F.UNPACK_SKIP_PIXELS),Ne=gt.getParameter(F.UNPACK_SKIP_ROWS),Is=gt.getParameter(F.UNPACK_SKIP_IMAGES);gt.pixelStorei(F.UNPACK_ROW_LENGTH,he.width),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he.height),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,Rt),gt.pixelStorei(F.UNPACK_SKIP_ROWS,kt),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,qt);const Gn=w.isDataArrayTexture||w.isData3DTexture,ri=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const Qt=Nt.get(w),Pe=Nt.get(U),fn=Nt.get(Qt.__renderTarget),ge=Nt.get(Pe.__renderTarget);gt.bindFramebuffer(F.READ_FRAMEBUFFER,fn.__webglFramebuffer),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ae=0;Ae<yt;Ae++)Gn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.get(w).__webglTexture,W,qt+Ae),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.get(U).__webglTexture,mt,Me+Ae)),F.blitFramebuffer(Rt,kt,Rt+Et,kt+ft,Tt,Yt,Tt+Et,Yt+ft,F.DEPTH_BUFFER_BIT,F.NEAREST);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Nt.has(w)){const Qt=Nt.get(w),Pe=Nt.get(U);gt.bindFramebuffer(F.READ_FRAMEBUFFER,L),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let fn=0;fn<yt;fn++)Gn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qt.__webglTexture,W,qt+fn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qt.__webglTexture,W),ri?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.__webglTexture,mt,Me+fn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pe.__webglTexture,mt),W!==0?F.blitFramebuffer(Rt,kt,Rt+Et,kt+ft,Tt,Yt,Tt+Et,Yt+ft,F.COLOR_BUFFER_BIT,F.NEAREST):ri?F.copyTexSubImage3D(At,mt,Tt,Yt,Me+fn,Rt,kt,Et,ft):F.copyTexSubImage2D(At,mt,Tt,Yt,Rt,kt,Et,ft);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ri?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(At,mt,Tt,Yt,Me,Et,ft,yt,ce,Ie,he.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(At,mt,Tt,Yt,Me,Et,ft,yt,ce,he.data):F.texSubImage3D(At,mt,Tt,Yt,Me,Et,ft,yt,ce,Ie,he):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,Tt,Yt,Et,ft,ce,Ie,he.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,Tt,Yt,he.width,he.height,ce,he.data):F.texSubImage2D(F.TEXTURE_2D,mt,Tt,Yt,Et,ft,ce,Ie,he);gt.pixelStorei(F.UNPACK_ROW_LENGTH,ze),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ie),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,si),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Ne),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,Is),mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(At),gt.unbindTexture()},this.initRenderTarget=function(w){Nt.get(w).__webglFramebuffer===void 0&&Ot.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ot.setTextureCube(w,0):w.isData3DTexture?Ot.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ot.setTexture2DArray(w,0):Ot.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){q=0,k=0,it=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const Ve=[{id:"murmansk",name:"Мурманск",lat:68.9706,lon:33.0746,elev:33,tier:1,dwell:20,platforms:3,region:"Мурманская область",founded:1916,desc:"Крупнейший заполярный вокзал России. Тупиковая станция на берегу Кольского залива, конечный пункт Октябрьской магистрали."},{id:"kola",name:"Кола",lat:68.8783,lon:33.0167,elev:18,tier:3,dwell:3,platforms:1,region:"Мурманская область",founded:1917,desc:"Старейший город Кольского полуострова, узел у слияния рек Кола и Тулома."},{id:"vykhodnoy",name:"Выходной",lat:68.8036,lon:32.9967,elev:55,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1920,desc:"Небольшой разъезд на подъёме от Кольского залива в тундру."},{id:"magnetity",name:"Магнетиты",lat:68.7167,lon:33.1833,elev:92,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1930,desc:"Станция у месторождений железной руды, окружённая сопками."},{id:"loparskaya",name:"Лопарская",lat:68.6333,lon:33.2333,elev:128,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1920,desc:"Остановочный пункт среди лесотундры, название связано с саамским населением края."},{id:"olenegorsk",name:"Оленегорск",lat:68.15,lon:33.2833,elev:160,tier:3,dwell:4,platforms:2,region:"Мурманская область",founded:1949,desc:"Город горняков, центр добычи железной руды. Станция обслуживает Оленегорский ГОК."},{id:"apatity",name:"Апатиты",lat:67.5667,lon:33.4,elev:143,tier:2,dwell:8,platforms:3,region:"Мурманская область",founded:1916,desc:"Научный центр Заполярья, станция у подножия Хибин. Крупный пассажирский узел."},{id:"polyarnye_zori",name:"Полярные Зори",lat:67.3667,lon:32.5,elev:92,tier:3,dwell:3,platforms:2,region:"Мурманская область",founded:1968,desc:"Город энергетиков Кольской АЭС на берегу озера Имандра."},{id:"kandalaksha",name:"Кандалакша",lat:67.15,lon:32.4167,elev:24,tier:2,dwell:10,platforms:3,region:"Мурманская область",founded:1913,desc:"Конечная пригородного маршрута ЭД9М. Станция на берегу Кандалакшского залива Белого моря."},{id:"zelenoborsky",name:"Зеленоборский",lat:66.85,lon:32.6167,elev:60,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1950,desc:"Посёлок лесозаготовителей у озёр Карельского перешейка."},{id:"poyakonda",name:"Поляконда",lat:66.35,lon:32.85,elev:55,tier:4,dwell:1,platforms:1,region:"Мурманская область",founded:1920,desc:"Станция на берегу Полякондского озера, окружённая скалами."},{id:"chupa",name:"Чупа",lat:66.1667,lon:33.05,elev:40,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1920,desc:"Посёлок у Чупинского залива, бывший центр слюдяных промыслов."},{id:"loukhi",name:"Лоухи",lat:66.0667,lon:33.0333,elev:88,tier:3,dwell:4,platforms:2,region:"Республика Карелия",founded:1913,desc:"Узловая станция на севере Карелии, ворота к Белому морю."},{id:"engozero",name:"Энгозеро",lat:65.7833,lon:33.15,elev:72,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1920,desc:"Станция у системы Энгозер, край лесов и гранитных сельг."},{id:"kem",name:"Кемь",lat:64.95,lon:34.5833,elev:16,tier:2,dwell:6,platforms:2,region:"Республика Карелия",founded:1913,desc:"Исторический город у впадения реки Кемь в Белое море. Крупная узловая станция."},{id:"belomorsk",name:"Беломорск",lat:64.5167,lon:34.7667,elev:12,tier:2,dwell:6,platforms:2,region:"Республика Карелия",founded:1913,desc:"Порт на Белом море, начало Беломорско-Балтийского канала."},{id:"nadvoitsy",name:"Надвоицы",lat:63.8833,lon:34.25,elev:80,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1930,desc:"Посёлок алюминиевого завода у Выгозерского водохранилища."},{id:"segezha",name:"Сегежа",lat:63.7333,lon:34.3167,elev:86,tier:2,dwell:5,platforms:2,region:"Республика Карелия",founded:1914,desc:"Крупный лесопромышленный центр Карелии. Станция с большим грузовым парком."},{id:"medvezhyegorsk",name:"Медвежьегорск",lat:62.9167,lon:34.45,elev:42,tier:3,dwell:4,platforms:2,region:"Республика Карелия",founded:1916,desc:"Город на берегу Онежского озера, узел у Повенецкого залива."},{id:"pindushi",name:"Пиндуши",lat:62.88,lon:34.6,elev:36,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1920,desc:"Пристань на Онежском озере, лесопильный посёлок."},{id:"shala",name:"Шала",lat:61.9167,lon:34.55,elev:42,tier:4,dwell:1,platforms:1,region:"Республика Карелия",founded:1920,desc:"Разъезд среди карельских сосновых боров."},{id:"petrozavodsk",name:"Петрозаводск",lat:61.7833,lon:34.35,elev:34,tier:1,dwell:12,platforms:4,region:"Республика Карелия",founded:1916,desc:"Столица Карелии. Большой вокзал с несколькими платформами и грузовым парком."},{id:"podporozhye",name:"Подпорожье",lat:60.9167,lon:34.1,elev:30,tier:4,dwell:1,platforms:1,region:"Ленинградская область",founded:1930,desc:"Станция у Верхнесвирской ГЭС."},{id:"lodeynoye_pole",name:"Лодейное Поле",lat:60.7333,lon:33.55,elev:18,tier:3,dwell:4,platforms:2,region:"Ленинградская область",founded:1916,desc:"Город на реке Свирь, старинный судостроительный центр."},{id:"volkhov",name:"Волховстрой",lat:59.9167,lon:32.3333,elev:28,tier:2,dwell:6,platforms:3,region:"Ленинградская область",founded:1904,desc:"Крупный железнодорожный узел у Волховской ГЭС, ворота к Ладоге."},{id:"chudovo",name:"Чудово",lat:59.1167,lon:31.6667,elev:32,tier:3,dwell:4,platforms:2,region:"Новгородская область",founded:1851,desc:"Узел на пересечении линии Москва — Санкт-Петербург и ветки на Новгород."},{id:"malaya_vishera",name:"Малая Вишера",lat:58.85,lon:32.2167,elev:48,tier:3,dwell:3,platforms:2,region:"Новгородская область",founded:1851,desc:"Станция на реке Вишера, окружённая болотами и лесами."},{id:"bologoye",name:"Бологое",lat:57.8833,lon:34.05,elev:178,tier:2,dwell:8,platforms:4,region:"Тверская область",founded:1851,desc:"Крупнейший узел на Валдайской возвышенности, знаменитое «Бологое» между двумя столицами."},{id:"vyshny_volochyok",name:"Вышний Волочёк",lat:57.5833,lon:34.5667,elev:160,tier:4,dwell:2,platforms:1,region:"Тверская область",founded:1851,desc:"Город каналов и шлюзов на Вышневолоцкой водной системе."},{id:"tver",name:"Тверь",lat:56.85,lon:35.9,elev:128,tier:2,dwell:6,platforms:3,region:"Тверская область",founded:1851,desc:"Областной центр на Волге. Большая станция с несколькими платформами."},{id:"klin",name:"Клин",lat:56.3333,lon:36.7,elev:158,tier:3,dwell:2,platforms:2,region:"Московская область",founded:1851,desc:"Город на пути к Москве, известный стекольным промыслом."},{id:"solnechnogorsk",name:"Солнечногорск",lat:56.1833,lon:36.9833,elev:186,tier:4,dwell:1,platforms:1,region:"Московская область",founded:1851,desc:"Подмосковная станция у Истринского водохранилища."},{id:"moscow",name:"Москва",lat:55.7761,lon:37.655,elev:152,tier:1,dwell:20,platforms:6,region:"Москва",founded:1851,desc:"Ленинградский вокзал — конечный пункт магистрали. Шесть платформ, крупнейший пассажирский узел."}],hr=Object.fromEntries(Ve.map(r=>[r.id,r])),xn=Object.fromEntries(Ve.map((r,t)=>[r.id,t])),_g=[{id:"kola",name:"Мост через Тулону",lat:68.905,lon:33.03,width:110,height:16,type:"truss"},{id:"niva",name:"Мост через Ниву",lat:67.3412,lon:32.4934,width:90,height:14,type:"beam"},{id:"kem",name:"Мост через Кемь",lat:64.955,lon:34.56,width:130,height:17,type:"truss"},{id:"vyg",name:"Мост через Выг",lat:64.44,lon:34.7,width:120,height:15,type:"truss"},{id:"svir",name:"Мост через Свирь",lat:60.735,lon:33.56,width:160,height:20,type:"truss"},{id:"volkhov_r",name:"Мост через Волхов",lat:59.901,lon:32.3222,width:150,height:18,type:"arch"},{id:"msta",name:"Мост через Мсту",lat:58.3323,lon:33.195,width:100,height:12,type:"beam"},{id:"tvertsa",name:"Мост через Тверцу",lat:56.87,lon:35.88,width:95,height:12,type:"beam"}],vg=[{name:"Мурманск",lat:68.955,lon:33.1,radius:1500,density:1,type:"city"},{name:"Кола",lat:68.88,lon:33.02,radius:900,density:.7,type:"town"},{name:"Оленегорск",lat:68.145,lon:33.29,radius:1e3,density:.8,type:"city"},{name:"Апатиты",lat:67.57,lon:33.4,radius:1100,density:.9,type:"city"},{name:"Кировск",lat:67.61,lon:33.67,radius:700,density:.6,type:"town"},{name:"Полярные Зори",lat:67.37,lon:32.5,radius:700,density:.6,type:"town"},{name:"Кандалакша",lat:67.15,lon:32.42,radius:1e3,density:.8,type:"city"},{name:"Лоухи",lat:66.07,lon:33.04,radius:600,density:.5,type:"town"},{name:"Кемь",lat:64.95,lon:34.58,radius:800,density:.6,type:"town"},{name:"Беломорск",lat:64.52,lon:34.77,radius:700,density:.6,type:"town"},{name:"Сегежа",lat:63.74,lon:34.32,radius:800,density:.6,type:"town"},{name:"Медвежьегорск",lat:62.92,lon:34.45,radius:600,density:.5,type:"town"},{name:"Петрозаводск",lat:61.78,lon:34.35,radius:1600,density:1,type:"city"},{name:"Лодейное Поле",lat:60.73,lon:33.55,radius:700,density:.5,type:"town"},{name:"Волхов",lat:59.92,lon:32.34,radius:800,density:.6,type:"town"},{name:"Чудово",lat:59.12,lon:31.67,radius:500,density:.4,type:"town"},{name:"Малая Вишера",lat:58.85,lon:32.22,radius:450,density:.4,type:"town"},{name:"Бологое",lat:57.88,lon:34.05,radius:700,density:.5,type:"town"},{name:"Тверь",lat:56.86,lon:35.9,radius:1300,density:.9,type:"city"},{name:"Клин",lat:56.33,lon:36.7,radius:600,density:.5,type:"town"},{name:"Москва",lat:55.79,lon:37.62,radius:2200,density:1,type:"city"}],Mg=["murmansk","kandalaksha","petrozavodsk","volkhov","moscow"],wr={free:{name:"СВОБОДНАЯ ПОЕЗДКА",hint:"Свободное путешествие по всей магистрали без обязательств."},passenger:{name:"ПАССАЖИРСКИЕ ПЕРЕВОЗКИ",hint:"Ведите пассажирский поезд по расписанию, останавливайтесь у платформ."},freight:{name:"ГРУЗОВЫЕ ПЕРЕВОЗКИ",hint:"Доставьте грузовой состав на станцию назначения в срок."},suburban:{name:"ПРИГОРОДНОЕ ДВИЖЕНИЕ",hint:"ЭД9М: все остановки Мурманск — Кандалакша, короткие стоянки."},realistic:{name:"РЕАЛИСТИЧНЫЙ РЕЖИМ",hint:"Расписание, ограничения скорости, сигналы и строгая проверка."}},Nn={ep1m:{name:"ЭП20",full:"ЭП20-002",type:"passenger",power:7200,mass:129e3,length:20,maxSpeed:160,axles:6,desc:"Пассажирский электровоз двойного питания",livery:"rzd"},vl80:{name:"ВЛ80",full:"ВЛ80С-2214",type:"freight",power:6520,mass:184e3,length:33,maxSpeed:110,axles:12,desc:"Двухсекционный грузовой электровоз",livery:"green"},es5k:{name:"2ЭС5К",full:"2ЭС5К-018",type:"freight",power:6560,mass:192e3,length:34,maxSpeed:120,axles:12,desc:"Современный грузовой электровоз «Ермак»",livery:"grey"},ed9m:{name:"ЭД9М",full:"ЭД9М-0031",type:"emu",power:4e3,mass:26e4,length:24.5,maxSpeed:120,axles:4,desc:"Пригородный электропоезд",livery:"emu"}},fi={rzd:{name:"РЖД",body:10134187,accent:14164783,stripe:14164783},red:{name:"Красная",body:11541026,accent:16777215,stripe:16777215},green:{name:"Зелёная",body:3107654,accent:14275256,stripe:14275256},grey:{name:"Серо-красная",body:7305088,accent:13116203,stripe:13116203},blue:{name:"Синяя",body:3100024,accent:14212579,stripe:14212579},emu:{name:"ЭД9М",body:9278620,accent:13116203,stripe:13116203}},Sg={plackart:{name:"Плацкарт",mass:58e3,length:24.5,windows:9},coupe:{name:"Купе",mass:56e3,length:24.5,windows:9},sv:{name:"СВ",mass:6e4,length:24.5,windows:8},double:{name:"Двухэтажный",mass:64e3,length:26,windows:10},restaurant:{name:"Вагон-ресторан",mass:6e4,length:24.5,windows:7},baggage:{name:"Багажный",mass:54e3,length:24.5,windows:3},gondola:{name:"Полувагон",mass:44e3,length:13.9},tank:{name:"Цистерна",mass:4e4,length:12},platform:{name:"Платформа",mass:42e3,length:13.9},container:{name:"Контейнерный",mass:46e3,length:13.9},boxcar:{name:"Крытый вагон",mass:45e3,length:14.2},timber:{name:"Лес",mass:43e3,length:13.9}},It=(r,t,e)=>r<t?t:r>e?e:r,ne=(r,t,e)=>r+(t-r)*e,Un=(r,t,e)=>{const n=It((e-r)/(t-r),0,1);return n*n*(3-2*n)},yc=(r,t)=>(r%t+t)%t;function Zr(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function pi(r,t,e=0){let n=Math.imul(r|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1442695041);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Ro(r,t,e=0){const n=Math.floor(r),i=Math.floor(t),s=r-n,a=t-i,o=s*s*(3-2*s),c=a*a*(3-2*a),l=pi(n,i,e),h=pi(n+1,i,e),u=pi(n,i+1,e),d=pi(n+1,i+1,e);return ne(ne(l,h,o),ne(u,d,o),c)}function hi(r,t,e=4,n=0,i=2.03,s=.5){let a=.5,o=1,c=0,l=0;for(let h=0;h<e;h++)c+=a*Ro(r*o,t*o,n+h*31),l+=a,a*=s,o*=i;return c/l}function bg(r,t=0){const e=Math.floor(r),n=r-e,i=n*n*(3-2*n);return ne(pi(e,0,t),pi(e+1,0,t),i)}function yg(r,t=4,e=0){let n=.5,i=1,s=0,a=0;for(let o=0;o<t;o++)s+=n*bg(r*i,e+o*17),a+=n,n*=.5,i*=2.1;return s/a}function wg(r,t,e,n,i,s){const a=i*i,o=a*i,c=(l,h,u,d)=>.5*(2*h+(-l+u)*i+(2*l-5*h+4*u-d)*a+(-l+3*h-3*u+d)*o);return s.x=c(r.x,t.x,e.x,n.x),s.y=c(r.y,t.y,e.y,n.y),s.z=c(r.z,t.z,e.z,n.z),s}const Eg=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"];function ds(r){const t=Math.floor(yc(r,24)),e=Math.floor((yc(r,24)-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function ui(r){const t=r/1e3;return t<10?t.toFixed(1):Math.round(t).toLocaleString("ru-RU").replace(/,/g," ")}function fs(r){const t=Math.abs(r)/1e3;return t<1?`${Math.round(Math.abs(r))} м`:`${t.toFixed(t<10?1:0)} км`}const Fh=62.6,Tg=34.4,Ag=110574,Rg=111320*Math.cos(Fh*Math.PI/180);function ps(r,t){return{x:(t-Tg)*Rg,z:-(r-Fh)*Ag}}class Cg{constructor(t=20240607){this.seed=t,this.rnd=Zr(t),this._buildControlPoints(),this._sample(),this._buildSpatialIndex(),this._placeObjects(),this._tmp={x:0,y:0,z:0,tx:0,ty:0,tz:0,s:0}}_buildControlPoints(){const t=[],e=[],n=this.rnd,i=(s,a,o,c=-1)=>{const l=ps(s,a),h={x:l.x,y:o,z:l.z,station:c};return t.push(h),c>=0&&(e[c]=t.length-1),h};for(let s=0;s<Ve.length;s++){const a=Ve[s];s===0&&i(a.lat,a.lon,a.elev,s);const o=Ve[s+1];if(!o)continue;const c=ps(a.lat,a.lon),l=ps(o.lat,o.lon),h=l.x-c.x,u=l.z-c.z,d=Math.hypot(h,u),f=-u/d,m=h/d,_=Math.max(1,Math.round(d/1100)),g=Math.min(1,d/15e3),p=(220+n()*420)*g,v=(70+n()*170)*g,T=1+Math.floor(n()*2),S=2+Math.floor(n()*3),b=n()*Math.PI*2,E=n()*Math.PI*2,x=Math.floor(n()*9999);for(let M=1;M<_;M++){const A=M/_,C=Math.pow(Math.sin(Math.PI*A),2),P=C*(p*Math.sin(A*Math.PI*T+b)+v*Math.sin(A*Math.PI*S+E)),I=ne(c.x,l.x,A)+f*P,z=ne(c.z,l.z,A)+m*P,L=ne(a.elev,o.elev,A)+(yg(A*6+x*.01,3,x)-.5)*34*C;t.push({x:I,y:L,z,station:-1})}i(o.lat,o.lon,o.elev,s+1)}for(let s=0;s<2;s++)for(let a=1;a<t.length-1;a++)t[a].station>=0||(t[a].y=(t[a-1].y+t[a].y*2+t[a+1].y)/4);for(let s=1;s<t.length;s++){const o=(Math.hypot(t[s].x-t[s-1].x,t[s].z-t[s-1].z)||1)*.014,c=t[s].y-t[s-1].y;Math.abs(c)>o&&(t[s].station<0?t[s].y=t[s-1].y+Math.sign(c)*o:t[s-1].y=t[s].y-Math.sign(c)*o)}for(const s of t)s.y=Math.max(s.y,12);this.controlPoints=t,this.stationControl=e}_sample(){const t=this.controlPoints,e=10,n=[],i=[],s=[],a=[],o=[],c=new N;let l=0,h=0,u=0,d=0;for(let m=0;m<t.length-1;m++){const _=t[m-1]||t[m],g=t[m],p=t[m+1],v=t[m+2]||t[m+1],T=Math.hypot(p.x-g.x,p.z-g.z),S=Math.max(2,Math.ceil(T/e));for(let b=0;b<S;b++){const E=b/S;wg(_,g,p,v,E,c),n.length>0&&(l+=Math.hypot(c.x-h,c.y-u,c.z-d)),b===0&&g.station>=0&&(o[g.station]=n.length),n.push(c.x),i.push(c.y),s.push(c.z),a.push(l),h=c.x,u=c.y,d=c.z}}const f=t[t.length-1];l+=Math.hypot(f.x-h,f.y-u,f.z-d),n.push(f.x),i.push(f.y),s.push(f.z),a.push(l),f.station>=0&&(o[f.station]=n.length-1),this.n=n.length,this.px=new Float32Array(n),this.py=new Float32Array(i),this.pz=new Float32Array(s),this.ps=new Float32Array(a),this.stationSample=o,this.totalLength=l,this.tx=new Float32Array(this.n),this.ty=new Float32Array(this.n),this.tz=new Float32Array(this.n),this.curv=new Float32Array(this.n);for(let m=0;m<this.n;m++){const _=Math.max(0,m-2),g=Math.min(this.n-1,m+2);let p=this.px[g]-this.px[_],v=this.py[g]-this.py[_],T=this.pz[g]-this.pz[_];const S=Math.hypot(p,v,T)||1;this.tx[m]=p/S,this.ty[m]=v/S,this.tz[m]=T/S}for(let m=1;m<this.n-1;m++){const _=this.tx[m-1]*this.tx[m+1]+this.tz[m-1]*this.tz[m+1],g=Math.acos(It(_,-1,1)),p=this.ps[m+1]-this.ps[m-1]||1;this.curv[m]=g/p}this.curv[0]=this.curv[1]||0,this.curv[this.n-1]=this.curv[this.n-2]||0}_buildSpatialIndex(){this.cellSize=500,this.hash=new Map;const t=5;for(let e=0;e<this.n;e+=t){const n=Math.floor(this.px[e]/this.cellSize),i=Math.floor(this.pz[e]/this.cellSize),s=n+","+i;let a=this.hash.get(s);a||this.hash.set(s,a=[]),a.push(e)}}_placeObjects(){this.stations=Ve.map((t,e)=>{const n=this.stationSample[e],i=this.ps[n];return{def:t,index:e,s:i,sampleIndex:n,km:i/1e3,x:this.px[n],z:this.pz[n],y:this.py[n]}}),this.bridges=_g.map(t=>{const e=ps(t.lat,t.lon),n=this.nearest(e.x,e.z,10);return{...t,s:n.s,x:this.px[n.index],z:this.pz[n.index],y:this.py[n.index],tx:this.tx[n.index],tz:this.tz[n.index]}}).sort((t,e)=>t.s-e.s),this.settlements=vg.map(t=>{const e=ps(t.lat,t.lon),n=this.nearest(e.x,e.z,10);return{...t,s:n.s,wx:e.x,wz:e.z}}),this.depots=Mg.map(t=>this.stations.find(e=>e.def.id===t)).filter(Boolean)}nearest(t,e,n=3){const i=this.cellSize,s=Math.floor(t/i),a=Math.floor(e/i);let o=1/0,c=0;for(let u=0;u<=n;u++){for(let d=-u;d<=u;d++)for(let f=-u;f<=u;f++){if(u>0&&Math.abs(d)!==u&&Math.abs(f)!==u)continue;const m=this.hash.get(s+d+","+(a+f));if(m)for(const _ of m){const g=(this.px[_]-t)**2+(this.pz[_]-e)**2;g<o&&(o=g,c=_)}}if(o<(u*i)**2)break}const l=Math.max(0,c-8),h=Math.min(this.n-1,c+8);for(let u=l;u<=h;u++){const d=(this.px[u]-t)**2+(this.pz[u]-e)**2;d<o&&(o=d,c=u)}return{s:this.ps[c],index:c,dist:Math.sqrt(o)}}indexAtS(t){t=It(t,0,this.totalLength);let e=0,n=this.n-1;for(;e<n-1;){const i=e+n>>1;this.ps[i]<=t?e=i:n=i}return e}sample(t,e={}){t=It(t,0,this.totalLength);const n=this.indexAtS(t),i=Math.min(this.n-1,n+1),s=this.ps[n],a=this.ps[i],o=a>s?(t-s)/(a-s):0;e.x=ne(this.px[n],this.px[i],o),e.y=ne(this.py[n],this.py[i],o),e.z=ne(this.pz[n],this.pz[i],o);let c=ne(this.tx[n],this.tx[i],o),l=ne(this.ty[n],this.ty[i],o),h=ne(this.tz[n],this.tz[i],o);const u=Math.hypot(c,l,h)||1;return e.tx=c/u,e.ty=l/u,e.tz=h/u,e.s=t,e.curv=ne(this.curv[n],this.curv[i],o),e.index=n,e}heightAt(t){return this.sample(t,this._tmp).y}gradeAt(t){const e=this.sample(t-15,{});return(this.sample(t+15,{}).y-e.y)/30}stationAtS(t,e=500){let n=null,i=e;for(const s of this.stations){const a=Math.abs(s.s-t);a<i&&(i=a,n=s)}return n}stationIndexAhead(t,e=1){let n=null;for(const i of this.stations)e>0&&i.s>t+1&&(!n||i.s<n.s)&&(n=i),e<0&&i.s<t-1&&(!n||i.s>n.s)&&(n=i);return n}stationIndexBehind(t,e=1){let n=null;for(const i of this.stations)e>0&&i.s<t-1&&(!n||i.s>n.s)&&(n=i),e<0&&i.s>t+1&&(!n||i.s<n.s)&&(n=i);return n}getPosition(t,e=0,n=new N){const i=this.sample(t,this._tmp),s=-i.tz,a=i.tx;return n.set(i.x+s*e,i.y,i.z+a*e),n}getHeading(t){const e=this.sample(t,this._tmp);return Math.atan2(e.tx,e.tz)}speedLimitAt(t){const e=this.sample(t,this._tmp);let n=120;const i=e.curv>1e-6?1/e.curv:1e6;i<2e3&&(n=Math.min(n,Math.max(45,Math.sqrt(i*.55)*3.6*.55)));for(const s of this.stations){const a=Math.abs(s.s-t);a<900?n=Math.min(n,40+a/900*60):a<2e3&&(n=Math.min(n,100))}for(const s of this.bridges){const a=Math.abs(s.s-t);a<400&&(n=Math.min(n,60+a/400*40))}return Math.round(n/5)*5}regionAt(t){const e=this.stationAtS(t,1e9);return e?e.def.region:"Республика Карелия"}}function jo(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,c=new _e;c.morphTargetsRelative=o;let l=0;for(let h=0;h<r.length;++h){const u=r[h];let d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==r[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0;const u=[];for(let d=0;d<r.length;++d){const f=r[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=r[d].attributes.position.count}c.setIndex(u)}for(const h in s){const u=wc(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const m=wc(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function wc(r){let t,e,n,i=-1,s=0;for(let l=0;l<r.length;++l){const h=r[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new rn(a,e,n);let c=0;for(let l=0;l<r.length;++l){const h=r[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){const _=h.getComponent(d,m);o.setComponent(d+u,m,_)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const Ye=1e3,La=r=>r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4),Ec=24;function Pg(){const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d"),e=t.createImageData(128,128);for(let i=0;i<16384;i++){const s=200+Math.random()*55;e.data[i*4]=s,e.data[i*4+1]=s,e.data[i*4+2]=s,e.data[i*4+3]=255}t.putImageData(e,0,0);const n=new yi(r);return n.wrapS=n.wrapT=bs,n.repeat.set(90,90),n}function Lg(){const r=document.createElement("canvas");r.width=r.height=256;const t=r.getContext("2d");t.fillStyle="#16323f",t.fillRect(0,0,256,256);for(let n=0;n<900;n++){const i=Math.random()*256,s=Math.random()*256,a=.02+Math.random()*.08;t.strokeStyle=`rgba(150,200,220,${a})`,t.lineWidth=1,t.beginPath(),t.arc(i,s,4+Math.random()*22,.2,1.4),t.stroke()}const e=new yi(r);return e.wrapS=e.wrapT=bs,e.repeat.set(30,30),e}function Da(r){const t=[];if(r==="spruce"){const n=new qe(.22,.34,4,6);n.translate(0,2,0),t.push(n);for(let i=0;i<3;i++){const s=2.6-i*.6,a=new Or(s,5.2-i*.7,7);a.translate(0,4.2+i*2.6,0),t.push(a)}}else if(r==="pine"){const n=new qe(.18,.3,6,5);n.translate(0,3,0),t.push(n);for(let i=0;i<2;i++){const s=new Or(2.2-i*.5,3.2,6);s.translate(0,7+i*2.2,0),t.push(s)}}else{const n=new qe(.16,.28,5,5);n.translate(0,2.5,0),t.push(n);for(let i=0;i<3;i++){const s=new $o(2.1-i*.25,0);s.scale(1,.8,1),s.translate((i-1)*.9,5.4+i*.8,i%2*.7),t.push(s)}}const e=jo(t.map(n=>n.toNonIndexed()),!1);for(const n of t)n.dispose();return e}class Dg{constructor(t,e,n="medium",i="summer"){this.scene=t,this.line=e,this.season=i,this.tiles=new Map,this.quality=n,this.viewDist={low:1900,medium:2700,high:3400,ultra:4200}[n]||2700,this.maxBuilds={low:1,medium:2,high:2,ultra:3}[n]||2,this.noiseTex=Pg(),this.waterTex=Lg(),this.tileGroup=new Jt,this.scene.add(this.tileGroup);const s=4;this.routeSamples=[];for(let l=0;l<e.n;l+=s)this.routeSamples.push({x:e.px[l],z:e.pz[l],y:e.py[l],tx:e.tx[l],tz:e.tz[l],s:e.ps[l]});this.sampleGrid=new Map,this.gridCell=250,this.routeSamples.forEach((l,h)=>{const u=Math.floor(l.x/this.gridCell)+","+Math.floor(l.z/this.gridCell);let d=this.sampleGrid.get(u);d||this.sampleGrid.set(u,d=[]),d.push(h)}),this.water=new Lt(new Oe(16e3,16e3,1,1),new Ft({color:1519933,roughness:.08,metalness:.55,transparent:!0,opacity:.94,map:this.waterTex})),this.water.rotation.x=-Math.PI/2,this.water.position.y=0,this.water.receiveShadow=!1,this.scene.add(this.water),this.riverGroup=new Jt,this.scene.add(this.riverGroup);for(const l of e.bridges){const h=l.y-11.5,u=new Oe(l.width+140,1100),d=new Lt(u,new Ft({color:1784647,roughness:.1,metalness:.5,transparent:!0,opacity:.95,map:this.waterTex}));d.rotation.x=-Math.PI/2,d.rotation.z=Math.atan2(-e.sample(l.s,{}).tx,e.sample(l.s,{}).tz)+Math.PI/2,d.position.set(l.x,h,l.z),this.riverGroup.add(d)}this.forestGroup=new Jt,this.scene.add(this.forestGroup);const a=new Ft({color:3099187,roughness:.92,metalness:0}),o=new Ft({color:5073726,roughness:.9,metalness:0}),c=new Ft({color:3626042,roughness:.92});this.spruceGeo=Da("spruce"),this.birchGeo=Da("birch"),this.pineGeo=Da("pine"),this.treeMeshes={spruce:new zn(this.spruceGeo,a,3400),birch:new zn(this.birchGeo,o,2200),pine:new zn(this.pineGeo,c,2200)};for(const l of Object.values(this.treeMeshes))l.instanceMatrix.setUsage(Yi),l.count=0,l.frustumCulled=!1,l.castShadow=!1,this.forestGroup.add(l);this.lastForestX=1e9,this.lastForestZ=1e9,i==="winter"&&(a.color.setHex(14674152),o.color.setHex(14279394),c.color.setHex(14082788))}regionAt(t,e){const i=this.line.nearest(t,e,14).s;return i<25e4?"kola":i<9e5?"karelia":i<14e5?"northwest":"central"}baseHeight(t,e,n="karelia"){const i=n==="kola"?1.3:n==="karelia"?.9:n==="northwest"?.5:.72,s=hi(t*33e-5,e*33e-5,4,11),a=hi(t*.0013,e*.0013,3,23),o=hi(t*7e-4+40,e*7e-4,3,37),c=1-Math.abs(o*2-1);let l=10+s*78*i+a*15*i+c*26*i;n==="kola"&&(l+=Math.max(0,hi(t*5e-4,e*5e-4,3,91)-.52)*210);const h=hi(t*75e-5+120,e*75e-5-60,4,51),u=Un(.58,.7,h);l=ne(l,-4.5,u*.98);const d=Math.abs(hi(t*.0011+50,e*.0011,3,71)-.5),f=1-Un(.004,.02,d);return l=ne(l,-3,f*.85),n==="central"&&(l=ne(l,120+s*40,.18)),l}samplesNear(t,e,n){const i=this.gridCell,s=Math.ceil(n/i),a=Math.floor(t/i),o=Math.floor(e/i),c=[];for(let l=-s;l<=s;l++)for(let h=-s;h<=s;h++){const u=this.sampleGrid.get(a+l+","+(o+h));if(u)for(const d of u)c.push(this.routeSamples[d])}return c}heightAt(t,e,n=null){const i=this.regionAt(t,e);let s=this.baseHeight(t,e,i);const a=n||this.samplesNear(t,e,420);let o=1/0,c=0,l=0;for(const d of a){const f=(d.x-t)**2+(d.z-e)**2;f<o&&(o=f,c=d.y,l=d.s)}let h=30,u=330;if(l&&this.line.stationAtS(l,900)&&(h=95,u=420),o<u*u){const d=Math.sqrt(o),f=1-Un(h,u,d);s=ne(s,c-.95,f*.99)}for(const d of this.line.bridges){const f=t-d.x,m=e-d.z,_=f*(d.tx||0)+m*(d.tz||1),g=f*-(d.tz||1)+m*(d.tx||0),p=(1-Un(d.width*.42,d.width*.72,Math.abs(_)))*(1-Un(160,520,Math.abs(g)));p>.001&&(s=ne(s,Math.min(s,d.y-16),p))}return s}isWater(t,e){return this.heightAt(t,e)<1.2}colorAt(t,e,n,i){const s=Ro(t*.004,e*.004,3),a=Ro(t*.02,e*.02,5);let o,c,l;if(this.season==="winter"){const h=Un(.35,.7,s)*.85+.15;o=ne(.32,.92,h),c=ne(.34,.95,h),l=ne(.34,.98,h),a>.72&&(o*=.78,c*=.8,l*=.82)}else if(this.season==="autumn"){const h=[[.33,.34,.19],[.42,.32,.16],[.38,.36,.2],[.3,.3,.18]][Math.floor(s*4)%4];o=h[0],c=h[1],l=h[2],a>.7&&(o*=.82,c*=.85,l*=.9)}else{const h=i==="kola"?.32:.29;o=.17+s*.1,c=h+s*.11,l=.13+s*.07,a>.68&&(o*=.72,c*=.78,l*=.72),i==="kola"&&a<.28&&(o=.38,c=.37,l=.34),n<2.2&&(o=.24,c=.26,l=.18)}return n<1&&(o=.15,c=.2,l=.17),[o,c,l]}buildTile(t,e){const n=t*Ye+Ye/2,i=e*Ye+Ye/2,s=this.regionAt(n,i),a=this.samplesNear(n,i,1e3),o=new Oe(Ye,Ye,Ec,Ec);o.rotateX(-Math.PI/2);const c=o.attributes.position,l=new Float32Array(c.count*3);for(let d=0;d<c.count;d++){const f=c.getX(d)+n,m=c.getZ(d)+i,_=this.heightAt(f,m,a);c.setY(d,_);const g=this.colorAt(f,m,_,s);l[d*3]=La(g[0]),l[d*3+1]=La(g[1]),l[d*3+2]=La(g[2])}o.setAttribute("color",new rn(l,3)),o.computeVertexNormals();const h=new Ft({vertexColors:!0,roughness:.97,metalness:0,map:this.noiseTex}),u=new Lt(o,h);return u.position.set(n,0,i),u.receiveShadow=!0,u.matrixAutoUpdate=!1,u.updateMatrix(),this.tileGroup.add(u),u}update(t,e,n=!1){const i=this.viewDist,s=Math.ceil(i/Ye)+1,a=Math.floor(t/Ye),o=Math.floor(e/Ye);let c=0;for(const[h,u]of this.tiles){const[d,f]=h.split(",").map(Number);Math.hypot((d-a)*Ye,(f-o)*Ye)>i+Ye*2.2&&(this.tileGroup.remove(u),u.geometry.dispose(),u.material.dispose(),this.tiles.delete(h))}const l=[];for(let h=-s;h<=s;h++)for(let u=-s;u<=s;u++){const d=a+h,f=o+u,m=Math.hypot(h*Ye,u*Ye);if(m>i)continue;const _=d+","+f;this.tiles.has(_)||l.push({tx:d,tz:f,d:m})}l.sort((h,u)=>h.d-u.d);for(const h of l){if(c>=(n?6:this.maxBuilds))break;const u=h.tx+","+h.tz;this.tiles.set(u,this.buildTile(h.tx,h.tz)),c++}return this.water.position.x=Math.round(t/500)*500,this.water.position.z=Math.round(e/500)*500,this.waterTex.offset.x+=12e-5,this.waterTex.offset.y+=7e-5,(n||Math.hypot(t-this.lastForestX,e-this.lastForestZ)>170)&&(this.rebuildForest(t,e),this.lastForestX=t,this.lastForestZ=e),c}rebuildForest(t,e){const n={spruce:0,birch:0,pine:0},i={spruce:3400,birch:2200,pine:2200},s=1450,a=26,o=this.regionAt(t,e),c=this.season==="winter",l=new de,h=(_,g,p)=>pi(_,g,p),u=Math.floor((t-s)/a),d=Math.ceil((t+s)/a),f=Math.floor((e-s)/a),m=Math.ceil((e+s)/a);for(let _=u;_<=d;_++)for(let g=f;g<=m;g++){const p=_*a+h(_,g,1)*a,v=g*a+h(_,g,2)*a,T=p-t,S=v-e;if(T*T+S*S>s*s)continue;const E=hi(p*.0016,v*.0016,3,401)*(o==="kola"?.7:.95);if(h(_,g,3)>E*.85)continue;const x=this.line.nearest(p,v,2);if(x.dist<24)continue;const M=this.heightAt(p,v);if(M<1.6||this.line.stationAtS(x.s,300)&&x.dist<120)continue;const C=h(_,g,4),P=C<.5?"spruce":C<.78?"pine":"birch";if(n[P]>=i[P])continue;const I=.65+h(_,g,5)*.9;l.position.set(p,M-.15,v),l.rotation.set(0,h(_,g,6)*Math.PI*2,0),l.scale.set(I*(c?.9:1),I,I*(c?.9:1)),l.updateMatrix(),this.treeMeshes[P].setMatrixAt(n[P]++,l.matrix)}for(const[_,g]of Object.entries(this.treeMeshes))g.count=n[_],g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere()}setSeason(t){this.season=t;for(const[n,i]of this.tiles)this.tileGroup.remove(i),i.geometry.dispose(),i.material.dispose(),this.tiles.delete(n);const e=t==="winter";this.treeMeshes.spruce.material.color.setHex(e?14674152:3099187),this.treeMeshes.pine.material.color.setHex(e?14082788:3626042),this.treeMeshes.birch.material.color.setHex(e?14279394:5073726),this.lastForestX=1e9}}const Ig=new te,Tc=new ei,Ac=new An,Rc=new N,Ng=new N(1,1,1),Yn=new St,en={uSunDir:{value:new N(.3,.7,.2)},uSunColor:{value:new St(16773588)},uSkyTop:{value:new St(3108792)},uSkyHor:{value:new St(12178150)},uNight:{value:0},uWet:{value:0}};function Ug({sunDir:r,sunColor:t,skyTop:e,skyHor:n,night:i,wet:s}){r&&en.uSunDir.value.copy(r),t&&en.uSunColor.value.copy(t),e&&en.uSkyTop.value.copy(e),n&&en.uSkyHor.value.copy(n),i!==void 0&&(en.uNight.value=i),s!==void 0&&(en.uWet.value=s)}function Fg(){const r=new dd({vertexColors:!0,roughness:.44,metalness:.1,clearcoat:.5,clearcoatRoughness:.2});return r.onBeforeCompile=t=>{t.uniforms.uWet=en.uWet,t.uniforms.uSkyTop=en.uSkyTop,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
          outgoingLight += mix(vec3(0.45, 0.58, 0.78), uSkyTop, 0.35) * fres * (0.22 + uWet * 0.32);
        }
        #include <opaque_fragment>`)},r.customProgramCacheKey=()=>"rzd-train-paint-v1",r}function Og(){return new We({fog:!0,uniforms:{uSunDir:en.uSunDir,uSunColor:en.uSunColor,uSkyTop:en.uSkyTop,uSkyHor:en.uSkyHor,uNight:en.uNight,fogColor:{value:new St(10135216)},fogDensity:{value:1e-4},fogNear:{value:1},fogFar:{value:1e3}},transparent:!0,depthWrite:!1,side:He,vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying float vFogDepth;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = mat3(modelMatrix) * normal;
        vec4 mv = viewMatrix * wp;
        vFogDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying float vFogDepth;
      uniform vec3 uSunDir, uSunColor, uSkyTop, uSkyHor;
      uniform float uNight;
      uniform vec3 fogColor;
      uniform float fogDensity, fogNear, fogFar;
      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        if (dot(N, V) < 0.0) N = -N;
        vec3 R = reflect(-V, N);
        float up = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 sky = mix(uSkyHor, uSkyTop, pow(up, 0.65));
        float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);
        float spec = pow(max(dot(R, normalize(uSunDir)), 0.0), 180.0) * 3.0;
        vec3 col = mix(vec3(0.016, 0.03, 0.045), sky, 0.26 + fres * 0.6);
        col += uSunColor * spec;
        col += vec3(1.0, 0.72, 0.4) * uNight * (0.08 + fres * 0.3);
        #ifdef USE_FOG
          #ifdef FOG_EXP2
            float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
          #else
            float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
          #endif
          col = mix(col, fogColor, fogFactor);
        #endif
        gl_FragColor = vec4(col, 0.8 + fres * 0.2);
      }`})}const oe={body:Fg(),matte:new Ft({vertexColors:!0,roughness:.86,metalness:.06}),glass:Og(),darkGlass:new Ft({color:396564,roughness:.12,metalness:.7}),steel:new Ft({color:3817285,roughness:.5,metalness:.8}),wheel:new Ft({color:2369580,roughness:.62,metalness:.55}),rail:new Ft({color:10134445,roughness:.28,metalness:.92}),lamp:new Ft({color:16774872,emissive:16773824,emissiveIntensity:3}),redLamp:new Ft({color:3802887,emissive:16718362,emissiveIntensity:.4}),concrete:new Ft({color:10197910,roughness:.95,metalness:0}),wood:new Ft({color:5916210,roughness:.9})};class le{constructor(){this.geos=[]}add(t,e,n){let i=t.index?t.toNonIndexed():t;n&&i.applyMatrix4(n);const s=i.attributes.position.count,a=new Float32Array(s*3);if(typeof e=="function"){const o=i.attributes.position;for(let c=0;c<s;c++){const l=e(o.getX(c),o.getY(c),o.getZ(c));Yn.set(l),a[c*3]=Yn.r,a[c*3+1]=Yn.g,a[c*3+2]=Yn.b}}else{Yn.set(e);for(let o=0;o<s;o++)a[o*3]=Yn.r,a[o*3+1]=Yn.g,a[o*3+2]=Yn.b}return i.setAttribute("color",new rn(a,3)),i.deleteAttribute("uv"),i.deleteAttribute("uv1"),i.deleteAttribute("tangent"),this.geos.push(i),this}loft(t,e,n,i=1.1){const s=t.length,a=e.length,o=[],c=[];for(let h=0;h<a;h++){const u=e[h],d=u.sx??1,f=u.sy??1,m=u.dy??0;for(let _=0;_<s;_++){const[g,p]=t[_];o.push(g*d,i+(p-i)*f+m,u.z)}}for(let h=0;h<a-1;h++)for(let u=0;u<s;u++){const d=h*s+u,f=h*s+(u+1)%s,m=(h+1)*s+u,_=(h+1)*s+(u+1)%s;c.push(d,f,m,f,_,m)}for(const h of[0,a-1]){let u=0,d=0;for(let m=0;m<s;m++)u+=o[(h*s+m)*3],d+=o[(h*s+m)*3+1];u/=s,d/=s;const f=o.length/3;o.push(u,d,e[h].z);for(let m=0;m<s;m++){const _=h*s+m,g=h*s+(m+1)%s;h===0?c.push(f,g,_):c.push(f,_,g)}}const l=new _e;return l.setAttribute("position",new ee(o,3)),l.setIndex(c),l.computeVertexNormals(),l.index&&l.attributes.normal,this.add(l,n)}static bodySection(t,e=1.08,n=3.45,i=4.26,s=.55){const a=t/2,o=[];o.push([a*.94,e]),o.push([a,e+.25]),o.push([a,n]);const c=6;for(let l=1;l<=c;l++){const h=l/c*Math.PI*.5,u=a*(1-Math.pow(Math.sin(h),1.35)*.94),d=n+(i-n)*Math.pow(Math.sin(h),.85);o.push([u,d])}for(let l=o.length-2;l>=0;l--)o.push([-o[l][0],o[l][1]]);return o}_mat(t=0,e=0,n=0,i=0,s=0,a=0){return Ac.set(i,s,a),Tc.setFromEuler(Ac),Rc.set(t,e,n),Ig.compose(Rc,Tc,Ng)}box(t,e,n,i,s,a,o,c=0,l=0,h=0){const u=new ae(t,e,n);return this.add(u,o,this._mat(i,s,a,c,l,h))}cyl(t,e,n,i,s,a,o,c,l=0,h=0,u=0,d=!1){const f=new qe(t,e,n,i,1,d);return this.add(f,c,this._mat(s,a,o,l,h,u))}sphere(t,e,n,i,s,a=1,o=1,c=1,l=10){const h=new Cs(t,l,Math.max(6,l-2));return h.scale(a,o,c),this.add(h,s,this._mat(e,n,i))}profile(t,e,n,i=0,s=0,a=0,o=0){const c=t.length,l=[],h=e/2,u=(f,m,_,g,p,v,T,S,b)=>{l.push(f,m,_,g,p,v,T,S,b)};for(let f=0;f<c;f++){const m=(f+1)%c,_=t[f][0],g=t[f][1],p=t[m][0],v=t[m][1];u(-h,g,_,h,v,p,h,g,_),u(-h,g,_,-h,v,p,h,v,p)}for(let f=1;f<c-1;f++){const m=t[f][0],_=t[f][1],g=t[f+1][0],p=t[f+1][1];u(-h,t[0][1],t[0][0],-h,p,g,-h,_,m),u(h,t[0][1],t[0][0],h,_,m,h,p,g)}const d=new _e;return d.setAttribute("position",new ee(l,3)),d.computeVertexNormals(),this.add(d,n,this._mat(i,s,a,0,o,0))}static roofProfile(t,e,n,i,s=1.5){const a=[];a.push([t,n]);for(let c=0;c<=7;c++)a.push([t+(e-t)*0,n]);return a.length=0,a.push([t,n]),a.push([t,i-s*.3]),a.push([t+s*.5,i]),a.push([e-s*.5,i]),a.push([e,i-s*.3]),a.push([e,n]),a}build(t=oe.body,e=!1){if(!this.geos.length)return null;const n=jo(this.geos,!1);for(const s of this.geos)s.dispose();this.geos=[],n.computeBoundingSphere();const i=new Lt(n,t);return i.castShadow=e,i.receiveShadow=e,i}}function Bg(r=.46,t=.14){const e=[],n=new qe(r,r,t,18,1);n.rotateZ(Math.PI/2),e.push(n);const i=new qe(r+.045,r+.045,.035,18,1);i.rotateZ(Math.PI/2),i.translate(t/2,0,0),e.push(i);const s=new qe(r*.36,r*.36,t+.03,10,1);s.rotateZ(Math.PI/2),e.push(s);const a=jo(e.map(o=>o.toNonIndexed()),!1);for(const o of e)o.dispose();return a}const zg=Bg(.46,.13);function As(r=2830390,t=1){const e=new Jt,n=new Ft({color:r,roughness:.55,metalness:.6}),i=new Ft({color:7035723,roughness:.8});for(const h of[-.62,.62])for(const u of[-.55,.55]){const d=new Lt(new qe(.07,.09,.3,8),i);d.position.set(h,.15,u),e.add(d)}const s=new Lt(new ae(1.5,.08,1.3),n);s.position.y=.32,e.add(s);const a=new Jt;a.position.y=.34,e.add(a);for(const h of[-.55,.55]){const u=new Lt(new ae(.07,1.55*t,.07),n);u.position.set(h,.75*t,.18),u.rotation.x=-.32,a.add(u)}const o=new Jt;o.position.set(0,1.42*t,-.36),a.add(o);for(const h of[-.55,.55]){const u=new Lt(new ae(.055,1.3*t,.055),n);u.position.set(h,.62*t,-.12),u.rotation.x=.42,o.add(u)}const c=new Lt(new ae(1.7,.05,.16),new Ft({color:9080724,metalness:.9,roughness:.3}));c.position.set(0,1.25*t,-.55),o.add(c);const l=new Lt(new ae(1.7,.03,.06),n);return l.position.set(0,1.32*t,-.55),o.add(l),e.userData.setRaise=h=>{const u=.04+h*.96;a.rotation.x=-.32+u*.42,a.scale.y=.35+u*.65,o.rotation.x=.42-u*.36,o.scale.y=.35+u*.65},e.userData.setRaise(0),e}function ti(r,t,e=.46,n=[-1.9,0,1.9],i=2303787){r.box(2.3,.42,3.1,0,.78,t,i),r.box(2.5,.2,.6,0,.95,t-.9,1777443),r.box(2.5,.2,.6,0,.95,t+.9,1777443);for(const s of n)r.cyl(.09,.09,1.9,6,0,e,t+s,3159612,0,0,Math.PI/2),r.box(.28,.42,.5,-.98,e+.22,t+s,i),r.box(.28,.42,.5,.98,e+.22,t+s,i)}function Oh(r,t,e){const n=document.createElement("canvas");n.width=r,n.height=t;const i=n.getContext("2d");e(i,r,t);const s=new yi(n);return s.colorSpace=Ce,s.anisotropy=8,s}function Bh(r,t={}){const{color:e="#e01b24",font:n="italic 900 150px Arial",w:i=512,h:s=256,size:a=1.6,italic:o=.18}=t,c=Oh(i,s,u=>{u.clearRect(0,0,i,s),u.save(),u.translate(i/2,s/2),u.transform(1,0,-o,1,0,0),u.fillStyle=e,u.font=n,u.textAlign="center",u.textBaseline="middle",u.fillText(r,0,8),u.restore()}),l=new sn({map:c,transparent:!0,depthWrite:!1,side:He,toneMapped:!0}),h=new Lt(new Oe(a,a*(s/i)),l);return h.renderOrder=2,h}function zh(r=2.5){const t=Oh(512,256,(i,s,a)=>{i.clearRect(0,0,s,a),i.save(),i.translate(s/2,a/2-4),i.transform(1,0,-.2,1,0,0),i.fillStyle="#e3222b",i.font="italic 900 150px Arial, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("РЖД",0,0),i.beginPath(),i.moveTo(-196,78),i.bezierCurveTo(-70,52,80,52,198,22),i.lineTo(198,44),i.bezierCurveTo(80,76,-70,84,-196,104),i.closePath(),i.fill(),i.restore()}),e=new sn({map:t,transparent:!0,depthWrite:!1,side:He,toneMapped:!0}),n=new Lt(new Oe(r,r*.5),e);return n.renderOrder=2,n}const yn=500;function ur(r,t,e,n,i){r.push(t.x,t.y,t.z,e.x,e.y,e.z,n.x,n.y,n.z),r.push(t.x,t.y,t.z,n.x,n.y,n.z,i.x,i.y,i.z)}function kg(r,t,e,n=10){const i=[];for(let s=t;s<=e+.01;s+=n){const a=r.sample(Math.min(s,r.totalLength),{});i.push({x:a.x,y:a.y,z:a.z,rx:-a.tz,rz:a.tx,tx:a.tx,tz:a.tz,s:Math.min(s,r.totalLength)})}return i}function Cc(r,t,e,n){const i=kg(r,t,e,8),s=[],a=[],o=[-5.4,-4.4,-2.45,2.45,4.4,5.4],c=[-.95,-.42,-.22,-.22,-.42,-.95],l=S=>n.some(b=>Math.abs(S-b.s)<b.width*.5+2);for(let S=0;S<i.length-1;S++){const b=i[S],E=i[S+1];for(let x=0;x<o.length-1;x++){const M=o[x],A=o[x+1],C=c[x],P=c[x+1],I={x:b.x+b.rx*M,y:b.y+C,z:b.z+b.rz*M},z={x:b.x+b.rx*A,y:b.y+P,z:b.z+b.rz*A},L={x:E.x+E.rx*A,y:E.y+P,z:E.z+E.rz*A},B={x:E.x+E.rx*M,y:E.y+C,z:E.z+E.rz*M};ur(s,I,z,L,B)}}const h=[-2.05-.76,-2.05+.76,2.05-.76,2.05+.76],u=.045,d=.16;for(let S=0;S<i.length-1;S++){const b=i[S],E=i[S+1];if(!l((b.s+E.s)/2))for(const x of h){const M=P=>[{x:P.x+P.rx*(x-u),y:P.y,z:P.z+P.rz*(x-u)},{x:P.x+P.rx*(x+u),y:P.y,z:P.z+P.rz*(x+u)},{x:P.x+P.rx*(x+u),y:P.y-d,z:P.z+P.rz*(x+u)},{x:P.x+P.rx*(x-u),y:P.y-d,z:P.z+P.rz*(x-u)}],A=M(b),C=M(E);ur(a,A[0],A[1],C[1],C[0]),ur(a,A[0],C[0],C[3],A[3]),ur(a,A[1],A[2],C[2],C[1])}}const f=new Jt;if(s.length){const S=new _e;S.setAttribute("position",new ee(s,3)),S.computeVertexNormals();const b=new Lt(S,oe.matte.clone());b.material.color.setHex(12103842),b.material.vertexColors=!1,b.receiveShadow=!0,f.add(b)}if(a.length){const S=new _e;S.setAttribute("position",new ee(a,3)),S.computeVertexNormals();const b=new Lt(S,new Ft({color:11187133,roughness:.25,metalness:.95}));f.add(b)}const m=[],_=6,g=7.15,p=[-2.05,2.05];for(let S=0;S<i.length-1;S++){const b=i[S],E=i[S+1];for(const x of p){const M=b.x+b.rx*x,A=b.z+b.rz*x,C=E.x+E.rx*x,P=E.z+E.rz*x;m.push(M,b.y+_,A,C,E.y+_,P),m.push(M,b.y+g,A,C,E.y+g,P),S%2===0&&m.push(M,b.y+_,A,M,b.y+g,A)}}const v=new _e;v.setAttribute("position",new ee(m,3));const T=new od(v,new gh({color:2830906,transparent:!0,opacity:.85}));return f.add(T),f}function Gg(r,t){const e=new Jt,n=new le,i=r.width/2,s=r.type||"truss",a=s==="truss"?5530475:s==="arch"?6976636:9409688,o=11.2;n.box(o,.55,r.width+6,0,-.42,0,4869973),n.box(o-.6,.18,r.width+4,0,-.08,0,6120555);for(const l of[-i,0,i])n.box(o-1.6,26,2.4,0,-13.5,l,8092792),n.box(o-.4,.8,3.2,0,.2,l,7040104);if(s==="beam"){n.box(o+.2,1.1,r.width+4,0,.2,0,9080724);for(const l of[-1,1]){n.box(.16,1,r.width+4,l*(o/2),1.2,0,6975607);for(let h=0;h<8;h++)n.box(.12,.9,.12,l*(o/2),.75,-r.width/2+h*(r.width/7),6975607)}}else if(s==="arch"){for(const l of[-1,1]){const h=new Xr(r.width*.52,.34,6,22,Math.PI),u=new Lt(h,new Ft({color:a,roughness:.55,metalness:.55}));u.position.set(l*(o/2-.2),.4,0),u.rotation.y=Math.PI/2,e.add(u);for(let d=0;d<=6;d++){const f=-r.width*.42+d*(r.width*.14),m=Math.abs(f)/(r.width*.52),_=Math.sqrt(Math.max(0,1-m*m))*r.width*.52;n.box(.14,_+.3,.14,l*(o/2-.2),.4+_/2,f,a)}n.box(.2,.95,r.width+4,l*(o/2),1.15,0,6975607)}for(let l=0;l<7;l++){const h=-r.width*.42+l*(r.width*.14),u=Math.abs(h)/(r.width*.52),d=Math.sqrt(Math.max(0,1-u*u))*r.width*.52+.7;n.box(o-.4,.18,.22,0,d,h,a)}}else{for(const u of[-1,1]){const d=u*(o/2+.1);n.box(.35,.4,r.width+4,d,.35,0,a),n.box(.35,.4,r.width+4,d,8.6,0,a);const f=Math.max(6,Math.round(r.width/8));for(let m=0;m<=f;m++){const _=-r.width/2+m*(r.width/f);if(n.box(.22,8.6,.22,d,8.6/2+.3,_,a),m<f){const g=-r.width/2+(m+1)*(r.width/f),p=Math.hypot(8.6,g-_),v=Math.atan2(8.6,g-_)*(m%2===0?1:-1);n.box(.16,.16,p,d,8.6/2+.3,(_+g)/2,a,v,0,0)}}n.box(.08,.08,r.width+4,u*(o/2-.25),1.3,0,9081497)}const h=Math.max(6,Math.round(r.width/8));for(let u=0;u<=h;u+=2){const d=-r.width/2+u*(r.width/h);if(n.box(o+.6,.22,.22,0,8.6+.2,d,a),u+2<=h){const f=-r.width/2+Math.min(h,u+2)*(r.width/h),m=Math.hypot(o,f-d);n.box(m,.14,.14,0,8.6+.2,(d+f)/2,a,0,Math.atan2(o,f-d),0),n.box(m,.14,.14,0,8.6+.2,(d+f)/2,a,0,-Math.atan2(o,f-d),0)}}}const c=n.build(oe.matte.clone());return c.material.vertexColors=!0,c.material.color.setHex(16777215),c.material.metalness=.35,c.material.roughness=.6,e.add(c),e}class Hg{constructor(t,e,n,i="medium"){this.scene=t,this.line=e,this.terrain=n,this.quality=i,this.chunks=new Map,this.group=new Jt,this.scene.add(this.group),this.chunkBack=1300,this.chunkAhead=2600,this.maxChunkBuilds=i==="low"?1:2,this.sleeperGeo=new ae(2.65,.16,.26),this.sleeperMat=new Ft({color:9144703,roughness:.95}),this.sleepers=new zn(this.sleeperGeo,this.sleeperMat,3600),this.sleepers.instanceMatrix.setUsage(Yi),this.sleepers.count=0,this.sleepers.frustumCulled=!1,this.scene.add(this.sleepers);const s=new le;s.cyl(.12,.19,8.2,7,5.8,4.1,0,7041400),s.box(.16,.16,4.2,3.75,6.7,0,7041400),s.box(.1,.1,3.2,4.7,6,0,7041400,0,0,.55),s.box(.3,.5,.3,5.8,.25,0,8291208),s.box(.09,.09,1.6,4.9,6.7,0,8291208),this.poleGeo=s.build(oe.matte).geometry,this.poles=new zn(this.poleGeo,new Ft({vertexColors:!0,roughness:.7,metalness:.4}),120),this.poles.instanceMatrix.setUsage(Yi),this.poles.count=0,this.poles.frustumCulled=!1,this.scene.add(this.poles),this.bridgeGroup=new Jt,this.scene.add(this.bridgeGroup);for(const a of e.bridges){const o=Gg(a),c=e.sample(a.s,{});o.position.set(c.x,c.y,c.z),o.rotation.y=Math.atan2(c.tx,c.tz),this.bridgeGroup.add(o)}this.signalSpacing=2e3,this.signalList=[];for(let a=600;a<e.totalLength-300;a+=this.signalSpacing)this.signalList.push(a);for(const a of e.stations)if(a.def.tier<=3){const o=a.s-550;o>300&&this.signalList.push(o),a.index<e.stations.length-1&&this.signalList.push(a.s+350)}this.signalList=[...new Set(this.signalList.map(a=>Math.round(a/50)*50))].sort((a,o)=>a-o),this.signalPool=[],this.signalActive=new Map,this.signalGroup=new Jt,this.scene.add(this.signalGroup);for(let a=0;a<10;a++)this.signalPool.push(this._makeSignal());this._lastSleeperS=1e9,this.getAspect=()=>"green",this.templates={rail:Cc(e,0,0,e.bridges)}}_makeSignal(){const t=new Jt,e=new le;e.box(.28,.28,.28,0,.4,0,5001816),e.cyl(.09,.12,4.6,7,0,2.5,0,8094344),e.box(.52,1.35,.32,0,5.3,0,1514271),e.box(.7,.08,.5,0,6,0,2106666),e.box(.03,4.4,.03,-.2,2.5,.06,5594211),e.box(.03,4.4,.03,-.2,2.5,-.06,5594211),e.box(.9,1.75,.05,0,5.3,-.18,14211280);const n=e.build(oe.matte.clone());n.material.vertexColors=!0,n.material.color.setHex(16777215),t.add(n);const i=[],s=[16722474,16757802,2817914];for(let o=0;o<3;o++){const c=new Ft({color:1382427,emissive:s[o],emissiveIntensity:.05,roughness:.4}),l=new Lt(new Rs(.15,14),c);l.position.set(0,5.72-o*.42,.165),t.add(l),i.push(c)}const a=new vs(2817914,0,16,2);return a.position.set(0,5.4,.5),a.visible=!1,t.add(a),t.userData={lights:i,glow:a},this.signalGroup.add(t),t.visible=!1,t}_setSignalAspect(t,e){const{lights:n,glow:i}=t.userData,s={red:[1,0,0],yellow:[0,1,0],green:[0,0,1]}[e]||[0,0,1];for(let a=0;a<3;a++)n[a].emissiveIntensity=s[a]?4.5:.03,n[a].color.setHex(s[a]?[16722474,16757802,2817914][a]:1382427);i.color.setHex(e==="red"?16722474:e==="yellow"?16757802:2817914),i.intensity=0,i.visible=!1}_buildChunk(t){const e=t*yn,n=Math.min(this.line.totalLength,e+yn),i=Cc(this.line,e,n,this.line.bridges);return this.group.add(i),i}rebuildFurniture(t){const e=this.line,n=new de,i=560;let s=0;const a=.58,o=Math.max(0,Math.floor((t-i)/a)*a),c=Math.min(e.totalLength,t+i);for(let d=o;d<=c&&s<3590;d+=a){const f=e.sample(d,{}),m=Math.atan2(f.tx,f.tz);for(const _ of[-2.05,2.05])n.position.set(f.x+-f.tz*_,f.y-.2,f.z+f.tx*_),n.rotation.set(0,m,0),n.scale.set(1,1,1),n.updateMatrix(),this.sleepers.setMatrixAt(s++,n.matrix)}this.sleepers.count=s,this.sleepers.instanceMatrix.needsUpdate=!0;let l=0;const h=55,u=Math.floor((t-700)/h)*h;for(let d=Math.max(0,u);d<=Math.min(e.totalLength,t+800)&&l<118;d+=h){const f=e.sample(d,{}),m=Math.atan2(f.tx,f.tz);for(const _ of[0,Math.PI])n.position.set(f.x,f.y-.2,f.z),n.rotation.set(0,m+_,0),n.scale.set(1,1,1),n.updateMatrix(),this.poles.setMatrixAt(l++,n.matrix)}this.poles.count=l,this.poles.instanceMatrix.needsUpdate=!0,this._lastSleeperS=t}update(t,e){for(const[l,h]of this.chunks){const u=l*yn;if(u+yn<t-this.chunkBack||u>t+this.chunkAhead){this.group.remove(h);for(const d of h.children)d.geometry?.dispose(),d.material&&(d.material.map?.dispose?.(),d.material.dispose?.());this.chunks.delete(l)}}const n=Math.max(0,Math.floor((t-this.chunkBack)/yn)),i=Math.floor(Math.min(this.line.totalLength-1,t+this.chunkAhead)/yn);let s=0;const a=[];for(let l=n;l<=i;l++)this.chunks.has(l)||a.push(l);a.sort((l,h)=>Math.abs(l*yn+yn/2-t)-Math.abs(h*yn+yn/2-t));for(const l of a){if(s>=this.maxChunkBuilds)break;this.chunks.set(l,this._buildChunk(l)),s++}Math.abs(t-this._lastSleeperS)>70&&this.rebuildFurniture(t);const o=this.signalList.filter(l=>Math.abs(l-t)<2400),c=o.join(",");if(c!==this._signalKey){this._signalKey=c;for(const[,h]of this.signalActive)h.visible=!1;this.signalActive.clear();let l=0;for(const h of o){if(l>=this.signalPool.length)break;const u=this.line.sample(h,{}),d=this.signalPool[l++];d.position.set(u.x+-u.tz*4.3,u.y,u.z+u.tx*4.3),d.rotation.y=Math.atan2(u.tx,u.tz),d.visible=!0,this.signalActive.set(h,d)}}for(const[l,h]of this.signalActive){const u=this.getAspect(l);h.userData.aspect!==u&&(h.userData.aspect=u,this._setSignalAspect(h,u))}}}function dr(r,t={}){const e=t.w||512,n=t.h||128,i=document.createElement("canvas");i.width=e,i.height=n;const s=i.getContext("2d");s.fillStyle=t.bg||"#10233a",s.fillRect(0,0,e,n),t.border!==!1&&(s.strokeStyle=t.borderColor||"rgba(255,255,255,0.55)",s.lineWidth=Math.max(3,n*.045),s.strokeRect(4,4,e-8,n-8)),s.fillStyle=t.color||"#f2f5f8";const a=Math.floor(n*(t.fontScale||.56));s.font=`${t.weight||"bold"} ${a}px Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(r,e/2,n/2+(t.dy||0)),t.sub&&(s.font=`bold ${Math.floor(n*.17)}px Arial`,s.fillStyle=t.subColor||"#f2c65a",s.fillText(t.sub,e/2,n*.86));const o=new yi(i);return o.colorSpace=Ce,o.anisotropy=4,o}function Pc(r){const t=new le;return t.box(.17,.78,.2,-.11,.39,0,2501429),t.box(.17,.78,.2,.11,.39,0,2501429),t.box(.47,.64,.28,0,1.08,0,r),t.box(.12,.56,.17,-.31,1.04,0,r),t.box(.12,.56,.17,.31,1.04,0,r),t.box(.2,.12,.22,0,1.42,0,14264711),t.sphere(.145,0,1.6,0,14725264),t.box(.3,.09,.32,0,1.71,0,2830136),t.build(oe.matte).geometry}function Vg(r,t,e,n){const i=new Jt,s=new le,a=new le,o=[],c=[],l=r.tier===1?520:r.tier===2?380:r.tier===3?260:160,h=l/2,u=r.tier,d=u<=2?14209732:13617594,f=u===1?8006186:u===2?5663608:7827562,m=5.4,_=4.95+m/2;s.box(m,.32,l,_,.16,0,10132116),s.box(m-.2,.08,l-.4,_,.34,0,11119010),s.box(.28,.02,l-2,5.35,.39,0,15254074);for(const O of[-1,1])s.box(m,.32,6,_,.02,O*(h+2.8),9408393,O*.12,0,0);if(u<=2&&(s.box(m,.32,l,-7.65,.16,0,10132116),s.box(m-.2,.08,l-.4,-7.65,.34,0,11119010),s.box(.28,.02,l-2,-5.35,.39,0,15254074)),u<=2){const O=l*(u===1?.62:.42),K=Math.max(3,Math.round(O/26));for(let bt=0;bt<=K;bt++){const X=-O/2+bt/K*O;s.cyl(.14,.16,3.9,8,_+1.2,2.3,X,7041656),s.box(.12,.12,2.4,_+.2,4.1,X,7041656)}s.box(m+.4,.16,O+2,_,4.28,0,8094602),s.box(m+.45,.1,O+2.1,_,4.2,0,3752780);const st=Math.max(2,Math.round(O/24));for(let bt=0;bt<st;bt++){const X=-O/2+(bt+.5)*(O/st),tt=new Ft({color:16774876,emissive:16772804,emissiveIntensity:1.6}),xt=new Lt(new ae(.9,.06,.24),tt);xt.position.set(_,4.1,X),i.add(xt),c.push(tt)}}const g=u<=2?42:60;for(let O=-h+14;O<=h-14;O+=g){s.cyl(.08,.11,7.2,6,_+2.1,3.6,O,7107449),s.box(.1,.1,1.4,_+1.5,7.1,O,7107449);const K=new Ft({color:16774876,emissive:16772804,emissiveIntensity:1.4}),st=new Lt(new ae(.7,.1,.3),K);st.position.set(_+.85,7.05,O),i.add(st),c.push(K)}const p=u===1?27:u===2?23:u===3?19:15.5;let v=u===4?0:18,T,S,b;if(u===1?(T=18,S=84,b=15,v=22):u===2?(T=14,S=46,b=11,v=14):u===3?(T=10,S=22,b=7,v=6):(T=6,S=11,b=4,v=0),s.box(T,b,S,p+T/2,b/2,v,d),s.box(T+.5,.8,S+.5,p+T/2,.4,v,9078656),u<=2){const O=new le;O.box(T+1.2,.5,S+1.2,p+T/2,b+.25,v,f),O.box(T*.72,.9,S*.72,p+T/2,b+.7,v,f);const K=O.build(oe.matte);i.add(K)}else s.box(T+1.1,.45,S+1.1,p+T/2,b+.22,v,f);const E=u===1?[4.2,8,11.6]:u===2?[4,7.6]:[4],x=Math.max(2,Math.floor(S/6));for(const O of E){for(let K=0;K<x;K++){const st=v-S/2+3+K*((S-6)/Math.max(1,x-1));Math.abs(st-v)<3.2&&O<5||(a.box(.1,2.2,2.8,p-.02,O,st,661024),s.box(.16,2.5,3.1,p+.02,O,st,9407361))}for(const K of[-1,1])for(let st=0;st<Math.max(1,Math.floor(T/5));st++){const bt=p+T/2-3+st*((T-4)/Math.max(1,Math.floor(T/5)-1));a.box(.08,2,2.2,bt,O,v+K*(S/2+.02),661024)}}if(u<=3){s.box(.5,4.2,6.2,p-.2,2.1,v,3094591),a.box(.1,3.2,4,p-.5,1.9,v,859175),s.box(3.6,.22,8,p-1.6,4.5,v,f);for(const O of[-1,1])s.cyl(.13,.13,4.1,8,p-3,2.05,v+O*3.4,7041656)}const M=dr(r.name.toUpperCase(),{w:1024,h:160,bg:"#132b44",fontScale:.6}),A=new sn({map:M});o.push(A);const C=new Lt(new Oe(Math.min(S*.62,16),Math.min(S*.62,16)*.156),A);C.position.set(p-.08,b-2,v),C.rotation.y=-Math.PI/2,i.add(C);const P=new sn({map:dr("12:00",{w:256,h:256,bg:"#0e151c",fontScale:.44,borderColor:"#d8c27a"})}),I=new Lt(new Rs(1.3,24),P);I.position.set(p-.1,b-4.6,v),I.rotation.y=-Math.PI/2,i.add(I),i.userData.clockMat=P;const z=(O,K)=>{const st=dr(r.name.toUpperCase(),{w:1024,h:120,bg:"#0f2740",sub:K,fontScale:.56}),bt=new sn({map:st});o.push(bt);const X=new Lt(new Oe(4,.47),bt);X.position.set(_+1.5,2.6,O),X.rotation.y=0,i.add(X);const tt=new Lt(new Oe(4,.47),bt);tt.position.set(_+1.5,2.6,O-.02),tt.rotation.y=Math.PI,i.add(tt),s.cyl(.05,.05,2.4,6,_-.35,1.5,O,5923176),s.cyl(.05,.05,2.4,6,_+3.35,1.5,O,5923176)};if(z(-h*.55,null),z(h*.55,null),u<=3){const O=new sn({map:dr("РАСПИСАНИЕ",{w:512,h:320,bg:"#08131c",color:"#9fe0ff",fontScale:.12,borderColor:"#2a6a8a",sub:"МОСКВА · МУРМАНСК"})}),K=new Lt(new Oe(2.2,1.4),O);K.position.set(_+1.3,2,v+8),K.rotation.y=-.4,i.add(K),s.box(2.4,1.5,.12,_+1.1,2,v+8.1,1712166,0,-.4,0),s.cyl(.06,.06,2.2,6,_+1.5,1.1,v+8.3,5594211)}for(let O=-h*.7;O<=h*.7;O+=48)s.box(.5,.1,2,_+2.2,.85,O,5916212),s.box(.1,.55,2,_+2.42,1.13,O,5916212),s.box(.08,.45,.08,_+2.2,.62,O-.8,3093560),s.box(.08,.45,.08,_+2.2,.62,O+.8,3093560);if(u===1){const O=-l*.22;s.box(28,.3,3.2,0,7.4,O,7305086);for(const K of[-1,1])s.box(28,.95,.08,0,8,O+K*1.55,9081497);for(let K=0;K<12;K++)s.box(3,.2,.45,8.2,7.35-K*.58,O+2+K*.42,7831430);s.box(3.4,.25,3.6,8.2,7.35,O,7305086)}const L=[];let B=null,q=null;if(u<=3){const O=Pc(3889798),K=Pc(8010555),st=u===1?18:u===2?12:7,bt=u===1?12:u===2?8:5;B=new zn(O,oe.matte,st),q=new zn(K,oe.matte,bt),B.frustumCulled=!1,q.frustumCulled=!1,B.instanceMatrix.setUsage(Yi),q.instanceMatrix.setUsage(Yi);const X=Zr(1e3+t*37),tt=(Z,nt)=>{for(let _t=0;_t<nt;_t++){const Zt=(X()*2-1)*(h-22);_+(X()*2-1)*1.9;const wt={x:_+(X()*2-1)*2.2,z:Zt,tx:_+(X()*2-1)*2.2,tz:Zt,speed:.5+X()*.7,phase:X()*6.28,wait:X()*4,walk:X()>.35,visible:!0,scale:.9+X()*.18};L.push({inst:Z,i:_t,p:wt})}};tt(B,st),tt(q,bt),i.add(B,q);const xt=new St;for(let Z=0;Z<st;Z++)xt.setHSL(.55+X()*.12,.25+X()*.25,.45+X()*.3),B.setColorAt(Z,xt);for(let Z=0;Z<bt;Z++)xt.setHSL(.02+X()*.1,.25+X()*.25,.42+X()*.3),q.setColorAt(Z,xt);B.instanceColor&&(B.instanceColor.needsUpdate=!0),q.instanceColor&&(q.instanceColor.needsUpdate=!0)}const k=s.build(oe.matte);i.add(k);const it=a.build(new Ft({vertexColors:!0,roughness:.1,metalness:.4,emissive:1454666,emissiveIntensity:.6}));i.add(it);let G=null;return u<=2&&(G=new vs(16771e3,0,70,1.5),G.position.set(_,6.5,0),G.visible=!1,i.add(G)),i.userData={def:r,index:t,length:l,people:L,lights:c,pointLight:G,canvasMats:o,clockMat:P,tier:u,platformX:_,platformHalf:h,updatePeople(O,K){if(!L.length)return;const st=new de;for(const{inst:bt,i:X,p:tt}of L){if(!tt.visible){st.scale.set(.001,.001,.001),st.position.set(0,-50,0),st.updateMatrix(),bt.setMatrixAt(X,st.matrix);continue}const xt=tt.tx-tt.x,Z=tt.tz-tt.z,nt=Math.hypot(xt,Z);if(nt<.25){if(tt.wait-=O,tt.wait<=0){const _t=h-18;K&&Math.random()<.55?(tt.tx=5.5,tt.tz=It(tt.z+(Math.random()*2-1)*40,-_t,_t),tt.boarding=!0):(tt.tx=_+(Math.random()*2-1)*2,tt.tz=It(tt.z+(Math.random()*2-1)*60,-_t,_t),tt.boarding=!1),tt.walk=Math.random()>.3,tt.wait=tt.walk?0:2+Math.random()*5,tt.speed=.5+Math.random()*.8}}else if(tt.walk){const _t=tt.speed*O;tt.x+=xt/nt*_t,tt.z+=Z/nt*_t,tt.phase+=O*tt.speed*5.5,tt.boarding&&nt<.5&&(tt.visible=!1,tt.wait=4+Math.random()*12)}st.position.set(tt.x,.4+Math.abs(Math.sin(tt.phase))*.035,tt.z),st.rotation.set(0,nt>.1?Math.atan2(xt,Z):0,Math.sin(tt.phase)*.025),st.scale.setScalar(tt.scale),st.updateMatrix(),bt.setMatrixAt(X,st.matrix)}for(const bt of[B,q])bt&&(bt.instanceMatrix.needsUpdate=!0)}},i}function Wg(r,t,e,n){const i=new Jt,s=new le,a=new le,o=Zr(Math.abs(r.name.split("").reduce((m,_)=>m*31+_.charCodeAt(0),7))%1e5+13),c={low:10,medium:20,high:30,ultra:42}[n]||20,l=Math.round(c*(r.type==="city"?1.6:1)*r.density+4),h=r.radius,u=t.nearest(r.wx,r.wz,12),d=t.sample(u.s,{});-d.tz,d.tx;for(let m=0;m<l;m++){const _=o()*Math.PI*2,g=70+Math.pow(o(),.6)*h,p=r.wx+Math.cos(_)*g,v=r.wz+Math.sin(_)*g;if(t.nearest(p,v,3).dist<70)continue;const S=e.heightAt(p,v);if(S<2)continue;const b=o(),E=o()*Math.PI*2,x=Math.cos(E),M=Math.sin(E),A=(P,I,z,L,B,q,k)=>{s.box(P,I,z,p+(L*x+B*M),S+q+I/2,v+(-L*M+B*x),k,0,E,0)},C=(P,I,z,L,B,q,k)=>{const it=S+q+I;s.box(P+.6,.18,z*.56,p+(L*x+B*M)-M*0+x*0,it+.9,v,k,0,E,0);const G=(P+.6)/4;s.box(P*.56,.18,z+.6,p+(L*x+B*M)+x*G,it+.8,v+(-L*M+B*x)-M*G,k,0,E,.5),s.box(P*.56,.18,z+.6,p+(L*x+B*M)-x*G,it+.8,v+(-L*M+B*x)+M*G,k,0,E,-.5)};if(r.type==="city"&&b<.32){const P=5+Math.floor(o()*4),I=2.9,z=14+o()*8,L=34+o()*14,B=P*I,q=[10986394,12104616,10133668,12167320][Math.floor(o()*4)];A(z,B,L,0,0,0,q),A(z+.3,.5,L+.3,0,0,B,6120038);const k=P,it=Math.floor(L/3.4);for(let G=0;G<k;G++)for(let O=0;O<it;O++){const K=-L/2+2+O*((L-4)/Math.max(1,it-1)),st=S+1.9+G*I;for(const bt of[-1,1]){const X=bt*(z/2+.03);a.box(.08,1.25,1.35,p+(X*x+K*M),st,v+(-X*M+K*x),660765,0,E,0)}}}else if(r.type==="city"&&b<.52){const P=8+Math.floor(o()*9),I=3,z=18+o()*8,L=22+o()*12,B=P*I,q=[9410462,10792372,8226447,11712184][Math.floor(o()*4)];A(z,B,L,0,0,0,q),A(z+.4,.6,L+.4,0,0,B,4870230);for(let k=0;k<P;k++)for(const it of[-1,1])a.box(.08,1.7,L-2.4,p+it*(z/2+.03)*x,S+2+k*I,v+-it*(z/2+.03)*M,793124,0,E,0)}else if(b<.82){const P=7+o()*4,I=8+o()*5,z=2.8+o()*1.2,L=[8019008,9071178,7032888,9599580,8219221][Math.floor(o()*5)];A(P,z,I,0,0,0,L),C(P,z,I,0,0,0,[5913391,4866104,7027506,4937056][Math.floor(o()*4)]);for(const B of[-1,1]){const q=B*(P/2+.03);a.box(.08,1.1,1.2,p+(q*x+0*M),S+1.7,v+-q*M,2240570,0,E,0)}}else if(r.type==="city"&&b<.92){const P=20+o()*16,I=34+o()*20,z=9+o()*5;A(P,z,I,0,0,0,9146258),A(P+.5,.7,I+.5,0,0,z,5923176);for(let L=-1;L<=1;L++)A(P*.5,1.4,3,L*P*.28,0,z+.4,6975606);s.cyl(1,1.5,26,10,p+6,S+13,v+5,10132116)}else{const P=4+o()*3,I=6+o()*3,z=2.4+o()*.6;A(P,z,I,0,0,0,[8025710,6975347,9075304][Math.floor(o()*3)]),A(P+.4,.2,I+.4,0,0,z,4869973)}}const f=s.build(oe.matte);if(i.add(f),a.geos.length){const m=a.build(new Ft({vertexColors:!0,roughness:.15,metalness:.5,emissive:926259,emissiveIntensity:.35}));i.add(m)}return i}class Xg{constructor(t,e,n,i="medium"){this.scene=t,this.line=e,this.terrain=n,this.quality=i,this.stations=new Map,this.settlements=new Map,this.group=new Jt,this.scene.add(this.group),this.lastUpdateS=1e9,this.night=!1}setNight(t){this.night=t;for(const e of this.stations.values()){const n=e.userData;for(const i of n.lights)i.emissiveIntensity=t?3.6:.8;n.pointLight&&(n.pointLight.visible=!!t,n.pointLight.intensity=t?40:0),n.glassMat&&(n.glassMat.emissiveIntensity=t?.9:.25)}}_makeStationGroup(t){const e=Vg(t.def,t.index,this.line,this.quality),n=this.line.sample(t.s,{});e.position.set(n.x,n.y,n.z),e.rotation.y=Math.atan2(n.tx,n.tz),e.updateMatrixWorld(!0),e.userData.station=t;const i=e.children.find(s=>s.material&&s.material.emissive&&s.material.vertexColors&&s.material.roughness===.1);return i&&(e.userData.glassMat=i.material),e}_makeSettlementGroup(t){const e=Wg(t,this.line,this.terrain,this.quality);return e.userData.settlement=t,e}update(t,e,n=null){for(const[i,s]of this.stations){const a=s.userData.station;Math.abs(a.s-t)>3200&&(this.group.remove(s),s.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.map&&(o.material.map.dispose(),o.material.dispose())}),this.stations.delete(i))}for(const i of this.line.stations)if(Math.abs(i.s-t)<3e3&&!this.stations.has(i.def.id)){const s=this._makeStationGroup(i);if(this.group.add(s),this.stations.set(i.def.id,s),this.night){const a=s.userData;for(const o of a.lights)o.emissiveIntensity=3.6;a.pointLight&&(a.pointLight.visible=!0,a.pointLight.intensity=40),a.glassMat&&(a.glassMat.emissiveIntensity=.9)}}for(const[i,s]of this.stations){const a=s.userData.station,o=Math.abs(a.s-t);o<900&&s.userData.people?(s.userData.updatePeople(e,n===i),s.visible=!0):s.visible=o<3e3}for(const[i,s]of this.settlements){const a=s.userData.settlement;Math.abs(a.s-t)>4200&&(this.group.remove(s),s.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()}),this.settlements.delete(i))}for(const i of this.line.settlements)if(Math.abs(i.s-t)<3800&&!this.settlements.has(i.name)){const s=this._makeSettlementGroup(i);this.group.add(s),this.settlements.set(i.name,s)}}}const Ke={clear:{cloud:0,fog:55e-6,rain:0,snow:0,wind:.2,light:1,name:"Ясно",icon:"☀",tempShift:0},cloudy:{cloud:.72,fog:1e-4,rain:0,snow:0,wind:.4,light:.62,name:"Облачно",icon:"☁",tempShift:-2},rain:{cloud:.9,fog:24e-5,rain:.6,snow:0,wind:.6,light:.42,name:"Дождь",icon:"🌧",tempShift:-2},storm:{cloud:1,fog:36e-5,rain:1,snow:0,wind:1.1,light:.3,name:"Ливень",icon:"⛈",tempShift:-1},fog:{cloud:.85,fog:75e-5,rain:0,snow:0,wind:.1,light:.48,name:"Туман",icon:"🌫",tempShift:-1},snow:{cloud:.85,fog:28e-5,rain:0,snow:.6,wind:.5,light:.5,name:"Снегопад",icon:"🌨",tempShift:-4},blizzard:{cloud:1,fog:5e-4,rain:0,snow:1,wind:1.5,light:.35,name:"Метель",icon:"❄",tempShift:-6}},fr={winter:{sunrise:9,sunset:16.6,maxElev:10,baseTemp:-14,precip:"snow"},spring:{sunrise:6,sunset:20,maxElev:38,baseTemp:6,precip:"rain"},summer:{sunrise:4.2,sunset:22.4,maxElev:48,baseTemp:19,precip:"rain"},autumn:{sunrise:6.8,sunset:18.8,maxElev:24,baseTemp:4,precip:"rain"}};class qg{constructor(t,e,n="medium",i="summer",s="cloudy",a=14){this.scene=t,this.renderer=e,this.quality=n,this.season=i,this.weatherKey=s,this.weather={...Ke[s]},this.hour=a,this.isNight=!1,this.wetness=0,this.snowing=0,this.uniforms={topColor:{value:new St(2906762)},horizonColor:{value:new St(11125464)},sunColor:{value:new St(16773584)},sunDir:{value:new N(.3,.7,.2)},starAlpha:{value:0},cloudiness:{value:.5},skyTime:{value:0}};const o=new Cs(1,32,18),c=new We({uniforms:this.uniforms,side:Xe,depthWrite:!1,fog:!1,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = position;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vDir;
        uniform vec3 topColor, horizonColor, sunColor, sunDir;
        uniform float starAlpha, cloudiness, skyTime;
        float hash(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164))) * 43758.5453); }
        float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float noise(vec2 p){
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash2(i), hash2(i + vec2(1.0,0.0)), f.x),
                     mix(hash2(i + vec2(0.0,1.0)), hash2(i + vec2(1.0,1.0)), f.x), f.y);
        }
        float fbm(vec2 p){
          float v = 0.0, a = 0.5;
          for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(11.3, 7.1); a *= 0.5; }
          return v;
        }
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, -1.0, 1.0);
          vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.62));
          if (h < 0.0) col = mix(horizonColor, horizonColor * 0.55, clamp(-h * 3.0, 0.0, 1.0));
          // soft horizon haze
          col = mix(col, horizonColor * 1.04, exp(-abs(h) * 18.0) * 0.22);
          float sd = max(dot(d, normalize(sunDir)), 0.0);
          col += sunColor * pow(sd, 900.0) * 3.0;
          col += sunColor * pow(sd, 18.0) * 0.28;
          col += sunColor * pow(sd, 5.0) * 0.08;
          // drifting procedural cloud deck
          if (h > 0.005) {
            vec2 uv = d.xz / (h + 0.16) * 0.5 + vec2(skyTime * 0.0035, skyTime * 0.0016);
            float n = fbm(uv * 1.35);
            float n2 = fbm(uv * 3.1 + 4.7);
            float cover = smoothstep(0.46, 0.78, n * 0.75 + n2 * 0.25);
            float fade = smoothstep(0.0, 0.22, h);
            float lit = 0.62 + 0.38 * smoothstep(0.35, 0.95, n2);
            vec3 cloudCol = mix(vec3(0.52, 0.56, 0.62), vec3(0.96, 0.97, 1.0), lit);
            cloudCol = mix(cloudCol, sunColor * 1.05, pow(sd, 3.0) * 0.5);
            col = mix(col, cloudCol, cover * fade * cloudiness * 0.82);
          }
          // stars
          vec3 q = floor(d * 220.0);
          float st = hash(q);
          float star = smoothstep(0.9975, 1.0, st) * smoothstep(0.02, 0.25, h);
          col += vec3(0.9, 0.95, 1.0) * star * starAlpha;
          gl_FragColor = vec4(col, 1.0);
        }`});this.sky=new Lt(o,c),this.sky.scale.setScalar(12e3),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky),this.hemi=new yh(11125464,3356716,.9),t.add(this.hemi),this.sun=new br(16773584,2.4),this.sun.position.set(100,200,50),t.add(this.sun),t.add(this.sun.target);const l=n==="low"?700:n==="medium"?1200:1800;this.precipCount=l,this.precipPos=new Float32Array(l*3),this.precipVel=new Float32Array(l*3);for(let d=0;d<l;d++)this.precipPos[d*3]=(Math.random()-.5)*70,this.precipPos[d*3+1]=Math.random()*36,this.precipPos[d*3+2]=(Math.random()-.5)*70;const h=new _e;h.setAttribute("position",new rn(this.precipPos,3)),this.precipMat=new xh({color:14674160,size:.12,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,fog:!1}),this.precip=new ld(h,this.precipMat),this.precip.frustumCulled=!1,this.precip.visible=!1,t.add(this.precip);const u=new fh({color:14674175,transparent:!0,opacity:0,fog:!1,depthWrite:!1});this.moon=new nd(u),this.moon.scale.setScalar(260),t.add(this.moon),this.seasonCfg=fr[i]||fr.summer,t.fog=new Xo(11125464,1e-4),this.update(0,new N)}setWeather(t){Ke[t]&&(this.weatherKey=t,this.weather.target={...Ke[t]},this.weather.cloud||Object.assign(this.weather,{cloud:Ke[t].cloud,fog:Ke[t].fog,rain:Ke[t].rain,snow:Ke[t].snow,wind:Ke[t].wind,light:Ke[t].light,tempShift:Ke[t].tempShift}),this.weather={...Ke[t],target:Ke[t]})}setSeason(t){this.season=t,this.seasonCfg=fr[t]||fr.summer,t==="winter"&&["clear","cloudy"].includes(this.weatherKey)&&(this.weatherKey="snow",this.weather={...Ke.snow})}getWeatherInfo(){const t=Ke[this.weatherKey],e=Math.round(this.seasonCfg.baseTemp+t.tempShift+(this.isNight?-3:2));return{name:t.name,icon:t.icon,temp:`${e>0?"+":e<0?"−":""}${Math.abs(e)}°`,tempVal:e}}update(t,e){const n=this.seasonCfg,i=this.weather;if(i.target){for(const I of["cloud","fog","rain","snow","wind","light","tempShift"])i[I]=ne(i[I],i.target[I],It(t*.5,0,1));i.target.snow>.01&&(i.rain=ne(i.rain,0,It(t*.5,0,1))),i.target.rain>.01&&(i.snow=ne(i.snow,0,It(t*.5,0,1)))}const s=(this.hour%24+24)%24,a=n.sunset-n.sunrise,o=(s-n.sunrise)/a;Math.sin(Math.PI*It(o,-.3,1.3))*n.maxElev*Math.PI/180*(o>-.3&&o<1.3?1:-.5);const c=o>0&&o<1,l=c?Math.sin(Math.PI*o)*n.maxElev:-6,h=ne(-115,115,It(o,0,1))*Math.PI/180,u=Math.max(l,-4)*Math.PI/180,d=new N(Math.sin(h)*Math.cos(u),Math.sin(u),Math.cos(h)*Math.cos(u)*-.55+.25).normalize();this.uniforms.sunDir.value.copy(d);const f=Un(-.12,.1,o)*(1-Un(.9,1.12,o));this.isNight=!c||l<.5;const m=c?Un(0,14,l):0;this.sunStrength=m;const _=It(i.cloud,0,1),g=new St(330262),p=new St(1186862),v=new St(2899302),T=new St(14715476),S=new St(3108792),b=new St(12178150),E=new St(6122360),x=new St(10135216),M=new St,A=new St;M.copy(S).lerp(v,1-f).lerp(g,this.isNight?.94:0),A.copy(b).lerp(T,(1-f)*(c?1:.3)).lerp(p,this.isNight?.92:0),c?(M.lerp(E,_*.85),A.lerp(x,_*.8)):(M.lerp(new St(659480),_*.7),A.lerp(new St(1712684),_*.6)),this.uniforms.topColor.value.copy(M),this.uniforms.horizonColor.value.copy(A),this.uniforms.sunColor.value.setHex(16773332).lerp(new St(16751189),It((1-f)*(c?1:0),0,1)*.85),this.uniforms.starAlpha.value=this.isNight?(1-_*.6)*.9:0,this.uniforms.cloudiness.value=_,this.uniforms.skyTime.value+=t,Ug({sunDir:d,sunColor:this.uniforms.sunColor.value,skyTop:M,skyHor:A,night:this.isNight?It((1-f)*.9+.1,0,1):0,wet:this.wetness}),this.scene.fog.color.copy(A);const C=i.fog+(this.quality==="low"?3e-5:0);this.scene.fog.density=C,(.25+.75*m)*ne(1,i.light,.8),this.sun.position.copy(e).addScaledVector(d,400),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld(),this.sun.intensity=(c?3.5:.05)*m*i.light+(c?.45:0)*m,this.sun.color.setHex(16773592).lerp(new St(16753514),It(1-f,0,1)*.8),this.hemi.intensity=ne(.12,1.05,m)*ne(1,.8,_)+.08,this.hemi.color.copy(A).lerp(new St(12374242),.35),this.hemi.groundColor.setHex(2764586).multiplyScalar(c?.8:.35),this.sky.position.copy(e),this.sky.scale.setScalar(12e3),this.moon.position.copy(e).add(new N(-d.x*.6+.2,Math.abs(d.y)*.5+.5,-d.z*.6).multiplyScalar(7e3)),this.moon.material.opacity=this.isNight?(1-_*.7)*.9:0;const P=Math.max(i.rain,i.snow);if(this.precip.visible=P>.02,this.wetness=ne(this.wetness,i.rain>.05?Math.min(1,i.rain+.25):0,It(t*.4,0,1)),this.snowing=i.snow,this.precip.visible){const I=i.snow>i.rain;this.precipMat.opacity=Math.min(1,P*1.2),this.precipMat.size=I?.17:.09,this.precipMat.color.setHex(I?15922943:11452368);const z=Math.floor(this.precipCount*It(P+.1,0,1));this.precip.geometry.setDrawRange(0,z);const L=i.wind,B=I?3.2:26,q=e.x,k=e.y,it=e.z;for(let G=0;G<z;G++){let O=this.precipPos[G*3],K=this.precipPos[G*3+1],st=this.precipPos[G*3+2];K-=B*(I?.7+G%5*.12:1)*t,O+=(I?Math.sin(this.hour*4+G)*1.2+L*3:L*2)*t,st+=(I?Math.cos(this.hour*3+G)*1:-1.5)*t,K<0&&(K+=36,O=(Math.random()-.5)*70,st=(Math.random()-.5)*70),O>35?O-=70:O<-35&&(O+=70),st>35?st-=70:st<-35&&(st+=70),this.precipPos[G*3]=O,this.precipPos[G*3+1]=K,this.precipPos[G*3+2]=st}this.precip.position.set(q,k-14,it),this.precip.geometry.attributes.position.needsUpdate=!0}}nightFactor(){return this.sunStrength}}const Er={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Qi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Yg=new Jo(-1,1,1,-1,0,1);class Kg extends _e{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}}const $g=new Kg;class tl{constructor(t){this._mesh=new Lt($g,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Yg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class kh extends Qi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof We?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ts.clone(t.uniforms),this.material=new We({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new tl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Lc extends Qi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Zg extends Qi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Jg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Ct);this._width=n.width,this._height=n.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kh(Er),this.copyPass.material.blending=mi,this.timer=new vd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Lc!==void 0&&(a instanceof Lc?n=!0:a instanceof Zg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Qg extends Qi{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new St}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const jg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Zi extends Qi{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Ct(t.x,t.y):new Ct(256,256),this.clearColor=new St(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(s,a,{type:Je,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Qe(s,a,{type:Je,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Qe(s,a,{type:Je,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}const o=jg;this.highPassUniforms=Ts.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new We({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ct(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ts.clone(Er.uniforms),this.blendMaterial=new We({uniforms:this.copyUniforms,vertexShader:Er.vertexShader,fragmentShader:Er.fragmentShader,premultipliedAlpha:!0,blending:Fa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new St,this._oldClearAlpha=1,this._basic=new sn,this._fsQuad=new tl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Ct(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Zi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Zi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const i=[],s=[];for(let a=1;a<t;a+=2){const o=e[a],c=a+1<t?e[a+1]:0,l=o+c;i.push((a*o+(a+1)*c)/l),s.push(l)}return new We({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ct(.5,.5)},direction:{value:new Ct(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new We({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Zi.BlurDirectionX=new Ct(1,0);Zi.BlurDirectionY=new Ct(0,1);const pr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class tx extends Qi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ts.clone(pr.uniforms),this.material=new bh({name:pr.name,uniforms:this.uniforms,vertexShader:pr.vertexShader,fragmentShader:pr.fragmentShader}),this._fsQuad=new tl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Po?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===No?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Io&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}new St;const zr=new te,Dc=new ei,Ic=new An,Nc=new N,ex=new N(1,1,1);function ji(r,t=.46){const e=new zn(zg,oe.wheel,Math.max(1,r.length));e.instanceMatrix.setUsage(Yi),e.userData.data=r,e.userData.radius=t,e.castShadow=!1;for(let n=0;n<r.length;n++){const i=r[n];zr.makeTranslation(i.x,i.y,i.z),e.setMatrixAt(n,zr)}return e.count=r.length,e.instanceMatrix.needsUpdate=!0,e}function dn(r,t,e,n=.76,i=.46){for(const s of e)r.push({x:-n,y:i,z:t+s,radius:i}),r.push({x:n,y:i,z:t+s,radius:i})}function Jr(r,t,e=16773828){const n=[];for(const i of t){const s=new Ft({color:16775654,emissive:e,emissiveIntensity:2,roughness:.3}),a=new Lt(new qe(i.r||.15,i.r||.15,.09,12),s);a.rotation.x=Math.PI/2,a.position.set(i.x,i.y,i.z),r.add(a),n.push(s)}return n}function nx(r,t){for(const e of t){const n=new Ft({color:3343621,emissive:16715792,emissiveIntensity:.35}),i=new Lt(new qe(.09,.09,.07,10),n);i.rotation.x=Math.PI/2,i.position.set(e.x,e.y,e.z),r.add(i)}}function Ls(r,t,e=3.1,n=1.12){r.cyl(.24,.24,.34,12,-.86,n,t,3159098,Math.PI/2,0,0),r.cyl(.24,.24,.34,12,.86,n,t,3159098,Math.PI/2,0,0),r.box(.3,.28,.6,0,.92,t+Math.sign(t)*.1,1974822),r.box(e*.82,.14,.2,0,.62,t,1711650)}function gi(r,t,e,n,i,s,a=2830647){r.box(.035,s,i,t,e,n,a);const o=Math.floor(i/.16);for(let c=0;c<o;c++){const l=n-i/2+.08+c*.16;r.box(.045,s*.82,.045,t+Math.sign(t)*.012,e,l,4870746)}}function ix(r,t,e,n=3.55,i=3.1,s=0){const a=i*.37;for(const o of[-1,1])t.box(a,.82,.05,o*(a*.56),n,e,727074,s,0,0);for(const o of[-1,1])r.box(.035,.035,.8,o*(a*.5),n-.36,e+.03,1316892,0,o*.5,0)}const di={grey:11449788,red:14032682,roof:6186348,roofDark:4212301,dark:2040616};function Gh(r,t,e,n=1909030,i=.76,s=.46,a=.84){const o=e[e.length-1]-e[0];for(const c of[-1,1]){r.box(.2,.3,o+1.9,c*1.02,a+.06,t,n),r.box(.12,.14,o+1.6,c*1.1,a-.12,t,3422527);for(const l of e)r.box(.3,.44,.5,c*1.02,s+.18,t+l,2501425),r.cyl(.11,.11,.36,8,c*1.02,s+.52,t+l,5331040,0,0,0);r.box(.08,.5,.44,c*1.14,a+.18,t,3488320)}r.box(1.42,.25,1.7,0,.58,t,1580064),r.box(1.9,.14,.6,0,a+.24,t,n)}function kr(r,t,e,n,i,s){return t.position.set(e*n,i,s),t.rotation.y=e*Math.PI/2,r.add(t),t}function Uc(r){const t=new Jt,e=new le,n=new le,i=new Jt,s=r&&r.body&&r.body!==di.red&&r.body!==11541026?r.body:di.grey,a=r&&r.accent&&r.accent!==16777215?r.accent:di.red,o=20,c=o/2,l=3.16,h=l/2,u=1.12,d=le.bodySection(l,u,3.42,4.2),f=[{z:-c,sx:.82,sy:.87,dy:-.02},{z:-c+.22,sx:.92,sy:.95},{z:-c+.62,sx:.98,sy:.995},{z:-c+1.35,sx:1,sy:1},{z:-6.4,sx:1,sy:1},{z:-3.2,sx:1,sy:1},{z:0,sx:1,sy:1},{z:3.2,sx:1,sy:1},{z:6.4,sx:1,sy:1},{z:c-1.35,sx:1,sy:1},{z:c-.62,sx:.98,sy:.995},{z:c-.22,sx:.92,sy:.95},{z:c,sx:.82,sy:.87,dy:-.02}],m=(x,M,A)=>{const C=Math.abs(A);return M>3.94&&C<c-1.4?di.roof:C>c-.75&&M>1.9||M>2.2&&M<2.7||M>3.6&&M<3.74&&C>c-7.6&&C<c-1.1?a:M<1.45?di.dark:s};e.loft(d,f,m,u),e.box(l-.24,.4,o-1.6,0,.94,0,2106409),e.box(2.2,.52,3.6,0,.78,-1.6,2764597),e.box(1.9,.42,2.2,0,.76,2.2,2764597);for(const x of[-1,1])e.box(.42,.5,2.6,x*1.02,.74,-3.9,2501424),e.box(.34,.34,1.5,x*.98,.72,.4,3159612);e.cyl(.3,.3,1.5,10,0,.68,4.4,3817542,0,0,Math.PI/2),e.cyl(.28,.28,1.4,10,0,.68,-4.6,3817542,0,0,Math.PI/2);for(const x of[-1,1]){for(const M of[1.62,1.84,2.94,3.2])e.box(.028,.1,o-3.6,x*(h+.006),M,0,9081240);gi(e,x*(h+.012),3.06,-3.7,2.9,.56,5067867),gi(e,x*(h+.012),3.06,3.7,2.9,.56,5067867),gi(e,x*(h+.012),1.9,0,1.6,.34,5067867);for(const M of[c-2.35,-c+2.35])e.box(.05,.86,1.12,x*(h-.01),3.26,M,1843494),n.box(.05,.7,.96,x*(h+.012),3.26,M,727588);for(const M of[-1,1]){const A=M*(c-3.6);e.box(.035,2.25,.07,x*(h+.008),2.48,A-.55,5002074),e.box(.035,2.25,.07,x*(h+.008),2.48,A+.55,5002074),e.box(.035,.07,1.1,x*(h+.008),3.6,A,5002074),e.box(.05,.07,.28,x*(h+.03),2.5,A+M*.32,13159890),e.box(.5,.07,.95,x*(h-.28),1,A,2830390);for(const C of[-.62,.62])e.cyl(.025,.025,1.9,6,x*(h+.07),2.5,A+C,12041668)}kr(i,zh(2.3),x,h+.02,2.78,2.7),kr(i,Bh("ЭП20-002",{color:"#e9edf0",font:"italic 900 96px Arial",size:1.5}),x,h+.02,3.3,-4.2)}for(const x of[-1,1]){const M=x*c;e.box(2.36,.86,.07,0,3.18,M+x*.035,1448736);for(const A of[-.58,.58])n.box(1.08,.72,.05,A,3.2,M+x*.075,661538,-.12*x,0,0);e.box(.075,.82,.09,0,3.2,M+x*.08,1448736);for(const A of[-.7,.7])e.box(.035,.72,.035,A,2.95,M+x*.12,1053720,0,0,A>0?.5:-.5);e.box(2.28,.56,.08,0,1.98,M+x*.035,1711908),e.box(2,.06,.1,0,2.3,M+x*.05,3356991),e.box(.7,.14,.12,0,3.82,M-x*.14,1711908),e.box(l*.86,.28,.26,0,.98,M+x*.04,2237995),Ls(e,M+x*.13,l*.86,1.08),e.box(.34,.32,.72,0,.82,M+x*.26,1777443),e.box(.5,.16,.2,0,.82,M+x*.56,2237995);for(const A of[-.38,.38])e.cyl(.05,.05,.55,6,A,.98,M+x*.24,1119255,.5,0,0);e.box(.72,.16,.03,0,2.46,M+x*.085,15001836)}e.box(1.5,.14,o-4.4,0,4.22,0,di.roofDark),e.box(1.15,.3,2,0,4.38,0,4212301),e.box(1.05,.26,1.6,0,4.36,1.75,4212301),e.box(1.05,.24,1.5,0,4.35,-1.7,4212301);for(const x of[-4.3,-2.6,2.5,4.2])for(const M of[-1,1])e.cyl(.075,.1,.3,8,M*1.02,4.32,x,7035723);for(const x of[-1,1])e.cyl(.08,.12,.42,8,x*.62,4.24,6.7,3554370,Math.PI/2,0,0),e.cyl(.08,.12,.42,8,x*.62,4.24,-6.7,3554370,Math.PI/2,0,0);for(const x of[6.15,-6.15])Gh(e,x,[-1.9,0,1.9]);const _=[];dn(_,6.15,[-1.9,0,1.9]),dn(_,-6.15,[-1.9,0,1.9]);const g=e.build(oe.body),p=n.build(oe.glass);t.add(g,p,i);const v=ji(_);t.add(v);const T=As(3093819,1.12);T.position.set(0,4.28,-3.4);const S=As(3093819,1.12);S.position.set(0,4.28,3.4),t.add(T,S);const b=Jr(t,[{x:-.86,y:1.98,z:c+.085,r:.145},{x:.86,y:1.98,z:c+.085,r:.145},{x:0,y:3.82,z:c-.07,r:.09}],16773840);nx(t,[{x:-.86,y:1.98,z:-c-.085},{x:.86,y:1.98,z:-c-.085}]);for(const x of[-1,1]){const M=new Lt(new ae(.5,.035,.05),new Ft({color:16777215,emissive:16054527,emissiveIntensity:1.4,roughness:.3}));M.position.set(x*.86,2.17,c+.085),t.add(M)}const E=new Yr(16773583,0,460,.42,.55,1.2);return E.position.set(0,3.4,c-.5),E.target.position.set(0,.4,c+90),t.add(E,E.target),t.userData={length:o,wheels:v,pantographs:[T,S],headLights:b,tailLights:[],spotLights:[E],cabZ:c-2.2,cabType:"ep1m",axles:6,mass:129e3,power:7200,maxSpeed:160,bodyMesh:g,glassMesh:p,decals:i},t}function Fc(r,t=!1){const e=new Jt,n=new le,i=new le,s=r.body,a=r.accent,o=3.12,c=16.2,l=c/2,h=le.bodySection(o,1.05,3.5,4.3),u=[{z:-l,sx:.9,sy:.94},{z:-l+.3,sx:.97,sy:.985},{z:-l+.85,sx:1,sy:1},{z:l-.85,sx:1,sy:1},{z:l-.3,sx:.97,sy:.985},{z:l,sx:.9,sy:.94}];n.loft(h,u,(v,T,S)=>T>4.06?5133660:Math.abs(S)>l-.42&&T>2.45?a:T<1.36?2040872:s,1.05),n.box(o-.1,.55,c-1.2,0,.9,0,2106666);for(const v of[-1,1])n.box(.035,.34,c-.4,v*(o/2+.012),2.62,0,a),n.box(.03,.08,c-.4,v*(o/2+.014),2.4,0,2764596);n.box(2.3,.09,c-1.4,0,4.31,0,6252141),n.box(1,.36,2.6,0,4.5,-3.2,3554370),n.box(1,.3,2,0,4.47,2.9,3554370);for(const v of[-5.2,-2,1.2,4.2])n.box(.14,.5,.14,-1.2,4.45,v,7035723),n.box(.14,.5,.14,1.2,4.45,v,7035723);for(const v of[-1,1])gi(n,v*(o/2+.01),3.25,-2.2,4.2,.8),gi(n,v*(o/2+.01),2,-1,3.2,.5),i.box(.03,.7,1.1,v*(o/2+.012),3.42,l-2.1,727074),n.box(.05,.95,1.35,v*(o/2+.005),3.42,l-2.1,1843494),n.box(.5,.06,.9,v*(o/2-.18),1.05,l-1.4,2764596);ix(n,i,l+.01,3.5,o,-.04),n.box(2.1,.5,.06,0,1.9,l+.02,1711650),Ls(n,l+.12,o),n.box(.5,.35,.6,0,1.05,-l-.15,2764596),n.box(.9,.16,.3,0,.7,-l-.2,1711650),ti(n,5,.46,[-1.9,0,1.9],2040873),ti(n,-5,.46,[-1.9,0,1.9],2040873);const d=n.build(oe.body),f=i.build(oe.glass);e.add(d),e.add(f);const m=[];dn(m,5,[-1.9,0,1.9]),dn(m,-5,[-1.9,0,1.9]);const _=ji(m);e.add(_);const g=As(2830390,1.05);g.position.set(0,4.35,1.2),e.add(g);const p=Jr(e,[{x:-.9,y:1.92,z:l+.05,r:.15},{x:.9,y:1.92,z:l+.05,r:.15},{x:0,y:4.02,z:l+.05,r:.12}]);return e.userData={length:c,wheels:_,pantographs:[g],headLights:p,cabZ:l-1.85,bodyMesh:d,glassMesh:f},e}function sx(r){const t=new Jt,e=Fc(r,!1);e.position.set(0,0,8.55);const n=Fc(r,!0);n.position.set(0,0,-8.55),n.rotation.y=Math.PI,t.add(e,n);const i=new Lt(new ae(.7,.3,1.2),oe.steel);i.position.set(0,1,0),t.add(i);const s=new Yr(16773583,0,380,.45,.55,1.2);return s.position.set(0,3.9,16.3),s.target.position.set(0,.4,80),t.add(s),t.add(s.target),t.userData={length:33.8,wheels:[e.userData.wheels,n.userData.wheels],pantographs:[...e.userData.pantographs,...n.userData.pantographs],headLights:[...e.userData.headLights],spotLights:[s],cabZ:8.55+e.userData.cabZ,cabType:"vl80",axles:12,mass:184e3,power:6520,maxSpeed:110,bodyMesh:e.userData.bodyMesh,glassMesh:e.userData.glassMesh},t}function Oc(r,t=!1){const e=new Jt,n=new le,i=new le,s=r.body,a=r.accent,o=3.14,c=17,l=c/2,h=le.bodySection(o,1.05,3.55,4.34),u=[{z:-l,sx:.82,sy:.9},{z:-l+.3,sx:.92,sy:.965},{z:-l+.95,sx:1,sy:1},{z:l-1.15,sx:1,sy:1},{z:l-.4,sx:.92,sy:.955},{z:l,sx:.8,sy:.88}];n.loft(h,u,(v,T,S)=>{const b=Math.abs(S);return T>4.08?3949129:b>l-.62&&T>2||T>2.36&&T<2.64?a:T<1.36?2040872:s},1.05),n.box(o-.08,.55,c-1.2,0,.9,0,2106666);for(const v of[-1,1])n.box(.04,.26,c-.5,v*(o/2+.014),2.6,0,a),n.box(.035,.06,c-.5,v*(o/2+.016),2.42,0,1975080),i.box(.05,.9,2.4,v*(o/2+.016),3.5,l-2,463386),gi(n,v*(o/2+.01),3.28,-2,4,.78,3356992),gi(n,v*(o/2+.01),2,-1,3,.48,3356992),n.box(.5,.06,.9,v*(o/2-.18),1.05,l-1.6,2764596);i.box(2.72,.98,.06,0,3.56,l+.01,463386,-.14,0,0),n.box(2.9,.1,.2,0,4.1,l-.28,2106666),n.box(2.5,.35,.1,0,2.55,l+.02,2106666),n.box(2.9,.14,.12,0,3.02,l+.02,2106666);for(const v of[-1,1])n.box(.7,.12,.06,v*.75,2.05,l+.02,2764596),n.box(.7,.1,.06,v*.75,3.86,l-.2,2764596);Ls(n,l+.12,o),n.box(.5,.35,.6,0,1.05,-l-.15,2764596),ti(n,5.4,.48,[-1.95,0,1.95],2040873),ti(n,-5.4,.48,[-1.95,0,1.95],2040873);const d=n.build(oe.body),f=i.build(oe.glass);e.add(d,f);const m=[];dn(m,5.4,[-1.95,0,1.95],.76,.48),dn(m,-5.4,[-1.95,0,1.95],.76,.48);const _=ji(m,.48);e.add(_);const g=As(3422784,1.1);g.position.set(0,4.34,2),e.add(g);const p=Jr(e,[{x:-.75,y:2.05,z:l+.06,r:.1},{x:.75,y:2.05,z:l+.06,r:.1}],15922943);return e.userData={length:c,wheels:_,pantographs:[g],headLights:p,cabZ:l-2.2,bodyMesh:d,glassMesh:f},e}function rx(r){const t=new Jt,e=Oc(r,!1);e.position.set(0,0,8.9);const n=Oc(r,!0);n.position.set(0,0,-8.9),n.rotation.y=Math.PI,t.add(e,n);const i=new Lt(new ae(.75,.32,1.4),oe.steel);i.position.set(0,1,0),t.add(i);const s=new Yr(15266559,0,420,.42,.5,1.2);return s.position.set(0,3.5,17),s.target.position.set(0,.4,85),t.add(s,s.target),t.userData={length:35,wheels:[e.userData.wheels,n.userData.wheels],pantographs:[...e.userData.pantographs,...n.userData.pantographs],headLights:[...e.userData.headLights],spotLights:[s],cabZ:8.9+e.userData.cabZ,cabType:"es5k",axles:12,mass:192e3,power:6560,maxSpeed:120,bodyMesh:e.userData.bodyMesh,glassMesh:e.userData.glassMesh},t}function ax(r,t){const e=new Jt,n=new le,i=new le,s=new Jt,a={plackart:{L:24.5,win:9,doors:[-10.3,10.3],kind:"std"},coupe:{L:24.5,win:9,doors:[-10.3,10.3],kind:"std"},sv:{L:24.5,win:8,doors:[-10.3,10.3],kind:"std"},double:{L:26,win:10,doors:[-10.7,10.7],kind:"double"},restaurant:{L:24.5,win:6,doors:[-10.3,10.3],kind:"restaurant"},baggage:{L:24.5,win:3,doors:[-10.3,10.3],kind:"baggage"}}[r]||{L:24.5,win:9,doors:[-10.3,10.3],kind:"std"},o=a.L,c=o/2,l=3.1,h=l/2,u=1.05,d=11120823,f=di.red,m=le.bodySection(l,u,3.56,4.3),_=[{z:-c,sx:.92,sy:.95},{z:-c+.28,sx:.98,sy:.988},{z:-c+.72,sx:1,sy:1},{z:c-.72,sx:1,sy:1},{z:c-.28,sx:.98,sy:.988},{z:c,sx:.92,sy:.95}],g=(b,E,x)=>{const M=Math.abs(x);if(E>4.1)return 5922919;if(M>c-.62&&E>1.5)return f;if(a.kind==="double"){if(E>2.78&&E<3.02||E>4.02&&E<4.12)return f}else if(E>2.88&&E<3.22)return f;return E>3.98&&E<4.07&&M<c-.72?f:E<1.42?2501424:d};n.loft(m,_,g,u),n.box(l-.3,.44,o-1.4,0,.9,0,2106409),n.box(2.1,.55,3.4,0,.72,-2.2,2830389),n.box(1.8,.45,2.2,0,.7,1.9,2830389),n.cyl(.28,.28,1.6,10,1.05,.64,4.2,3422784,0,0,0),n.box(.9,.42,1.8,-.9,.68,4.3,3159612);for(const b of[-1,1]){for(const M of[1.58,1.78,2.58])n.box(.024,.09,o-2,b*(h+.004),M,0,8686482);const E=-c+2.1,x=c-2.1;if(a.kind==="double")for(let M=0;M<a.win;M++){const A=E+.5+M*((x-E-1)/(a.win-1));for(const C of[3.66,2.24])n.box(.05,.7,.98,b*(h-.012),C,A,3028026),i.box(.045,.58,.86,b*(h+.014),C,A,661024)}else if(a.kind==="restaurant")for(let M=0;M<a.win;M++){const A=-c+3.3+M*((o-6.6)/(a.win-1));n.box(.05,1.04,1.72,b*(h-.012),3.4,A,3028026),i.box(.045,.9,1.58,b*(h+.014),3.4,A,661024)}else if(a.kind==="baggage")for(let M=0;M<a.win;M++){const A=-3.2+M*3.2;n.box(.05,.72,1.1,b*(h-.012),3.62,A,3028026),i.box(.045,.58,.96,b*(h+.014),3.62,A,661024)}else for(let M=0;M<a.win;M++){const A=-c+3+M*((o-6)/Math.max(1,a.win-1));n.box(.05,.78,1.14,b*(h-.012),3.62,A,3028026),i.box(.045,.64,1,b*(h+.014),3.62,A,661024)}for(const M of a.doors)n.box(.06,2.3,1.2,b*(h+.004),2.42,M,8686482),n.box(.075,2.36,.07,b*(h+.008),2.42,M-.63,4870488),n.box(.075,2.36,.07,b*(h+.008),2.42,M+.63,4870488),n.box(.075,.07,1.33,b*(h+.008),3.6,M,4870488),n.box(.085,.7,.78,b*(h+.01),3.24,M,3028026),i.box(.08,.56,.64,b*(h+.016),3.24,M,661024),n.box(.08,.07,.26,b*(h+.03),2.45,M+(M>0?-.42:.42),13159890),n.box(.55,.08,1.16,b*(h-.34),1,M,2567217),n.box(.03,.24,1.16,b*(h+.045),1.66,M,f);kr(s,zh(1.55),b,h+.018,2.24,-5.8),kr(s,Bh("001",{color:"#f0f2f4",font:"bold 150px Arial",size:.8,italic:0}),b,h+.018,1.72,c-3.4)}for(const b of[-1,1]){const E=b*c;n.box(1.55,2.45,.5,0,2.5,E+b*.16,1777443);for(let x=0;x<4;x++)n.box(1.62,2.5,.08,0,2.5,E+b*(.02+x*.12),2764853);n.box(1.9,.34,.3,0,.94,E-b*.04,2106409),Ls(n,E+b*.1,l*.84,1.06),n.box(.32,.3,.55,0,.78,E+b*.22,1711650),n.box(2.2,.34,.05,0,3.05,E+b*.014,f)}n.box(1.6,.16,o-3.4,0,4.3,0,5002074),n.box(1.15,.34,2.4,0,4.46,-3.6,6975864),n.box(1.05,.3,1.8,0,4.44,3.1,6975864),n.cyl(.16,.16,.22,10,0,4.46,0,4870488);for(const b of[-6.2,6.2])n.box(.8,.12,.8,0,4.32,b,4409937);for(const b of[c-3.5,-c+3.5])Gh(n,b,[-1.25,1.25],2237995,.76,.46,.82);const p=[];dn(p,c-3.5,[-1.25,1.25]),dn(p,-c+3.5,[-1.25,1.25]);const v=n.build(oe.body),T=i.build(oe.glass);e.add(v,T,s);const S=ji(p);return e.add(S),e.userData={length:o,wheels:S,pantographs:[],doors:[],type:r,bodyMesh:v,glassMesh:T,decals:s},e}function ox(r){const t=new Jt,e=new le,n=new le,i=3;let s=13.9;const a=4.6,o=u=>{e.box(i-.2,.35,u-.6,0,.95,0,2369580),ti(e,a,.46,[-.95,.95],1975079),ti(e,-a,.46,[-.95,.95],1975079)};if(r==="gondola"){s=13.9,o(s),e.box(i,2.4,s-.5,0,2.2,0,6048314),e.box(i-.1,.12,s-.6,0,1.02,0,3813157);for(let d=0;d<12;d++){const f=-s/2+.6+d*((s-1.2)/11);for(const m of[-1,1])e.box(.08,2.2,.16,m*(i/2+.02),2.2,f,4864556)}e.box(i-.2,.16,s-.7,0,3.35,0,2763304)}else if(r==="tank"){s=12,o(s),e.cyl(1.45,1.45,s-.6,16,0,2.45,0,9146518,Math.PI/2,0,0),e.cyl(.55,.55,.4,10,0,3.85,0,7304571),e.cyl(.22,.22,.5,8,0,4.15,0,5593696);for(const d of[-3.6,3.6])e.box(2.4,.5,.5,0,1.15,d,2764339);e.box(.6,.14,s-1.2,0,3,0,7172985);for(const d of[-1,1])e.cyl(.03,.03,2,5,d*1.1,2.2,s/2-.5,4870230)}else if(r==="platform"||r==="container")if(s=13.9,o(s),e.box(i,.28,s-.4,0,1.28,0,4866104),e.box(i-.2,.1,s-.6,0,1.16,0,3813931),r==="container"){const u=[11553338,3107727,4160074,12618286];for(let d=0;d<3;d++){const f=-4.4+d*4.4;e.box(2.5,2.5,4.1,0,2.6,f,u[d%u.length]),e.box(2.54,.08,4.14,0,3.85,f,2764596);for(let m=0;m<5;m++)e.box(2.56,2.4,.04,0,2.6,f-2+m*1,0)}}else e.box(2.6,.3,8,0,1.55,0,5917242);else if(r==="timber"){s=13.9,o(s),e.box(i,.3,s-.4,0,1.3,0,4866104);for(const u of[-1,1])e.box(.12,1.6,s-.6,u*(i/2-.1),2.2,0,3813416);for(let u=0;u<3;u++)for(let d=0;d<5;d++){const f=-s/2+1.2+d*((s-2.4)/4);e.cyl(.22,.22,12,7,-.75+u*.5,1.65+u*.42,f,9071176,Math.PI/2,0,0)}}else if(r==="boxcar"){s=14.2,o(s),e.box(i,2.8,s-.5,0,2.4,0,6965818),e.box(i-.05,.12,s-.6,0,3.82,0,3813416);for(const u of[-1,1])e.box(.06,2.5,3.2,u*(i/2+.02),2.35,0,5914418),e.box(.06,.08,3,u*(i/2+.03),2.35,0,9071189)}const c=e.build(oe.body);t.add(c),n.geos.length&&t.add(n.build(oe.glass));const l=[];dn(l,a,[-.95,.95]),dn(l,-a,[-.95,.95]);const h=ji(l);return t.add(h),t.userData={length:s,wheels:h,pantographs:[],type:r},t}function Tr(r,t){const e=new Jt,n=new le,i=new le,s=t.body,a=t.accent,o=24.5,c=o/2,l=3.08,h=r==="head",u=r==="motor",d=h?[[-c,1],[-c,3.6],[-c+.25,4],[-c+.9,4.2],[c-2.2,4.2],[c-1,4.1],[c-.25,3.75],[c,2.75],[c,1]]:[[-c,1],[-c,3.6],[-c+.25,4],[-c+.9,4.2],[c-.9,4.2],[c-.25,4],[c,3.6],[c,1]];n.profile(d,l,s),n.box(l-.1,.5,o-1,0,.86,0,2304045);for(const S of[-1,1])n.box(.04,.22,o-.4,S*(l/2+.014),2.38,0,a),n.box(.035,.07,o-.4,S*(l/2+.016),2.2,0,3027768);for(const S of[-1,1]){for(let b=0;b<8;b++){const E=-c+3+b*((o-6.2)/7);i.box(.035,.78,1.2,S*(l/2+.016),3.42,E,661024),n.box(.05,.94,1.36,S*(l/2+.004),3.42,E,2567218)}for(const b of[-c+2,c-2])n.box(.06,2.3,1.4,S*(l/2+.01),2.2,b,2896183),i.box(.04,.62,1,S*(l/2+.02),3.25,b,661024),n.box(.07,.1,.3,S*(l/2+.03),2.2,b+.45,12173511)}if(h){i.box(2.5,.95,.06,0,3.5,c-.2,529437,-.28,0,0),n.box(2.7,.1,.3,0,4.06,c-.55,2238252),n.box(2.4,.32,.1,0,2.78,c+.01,2238252),n.box(1.5,.26,.08,0,3.98,c-.64,1053720);for(const S of[-1,1])n.box(.55,.12,.08,S*.75,2.05,c+.02,1711650);Ls(n,c+.1,l)}n.box(1.1,2.1,.4,0,2.4,-c-.1,1711650),n.box(1.9,.12,o-3,0,4.22,0,7304571),n.box(.9,.3,2,0,4.32,-3,5528160),u&&n.box(1,.28,2,0,4.31,3,5528160),ti(n,c-4.2,.46,[-1.3,1.3],2238252),ti(n,-c+4.2,.46,[-1.3,1.3],2238252);const f=n.build(oe.body),m=i.build(oe.glass);e.add(f,m);const _=[];for(const S of[-1,1])for(const b of[-c+2,c-2]){const E=new le;E.box(.07,2.24,1.34,0,0,0,2896183),E.box(.02,.6,.95,S*.045,.92,0,529437),E.box(.03,.05,.26,S*.05,-.02,.38,12173511);const x=E.build(oe.body);x.position.set(S*(l/2+.035),2.18,b),e.add(x),_.push({mesh:x,baseZ:b,dir:b>0?1:-1})}const g=[];dn(g,c-4.2,[-1.3,1.3]),dn(g,-c+4.2,[-1.3,1.3]);const p=ji(g);e.add(p);let v=null;if(u&&(v=As(3159612,1),v.position.set(0,4.25,3),e.add(v)),h){const S=new Yr(16773583,0,360,.44,.55,1.2);S.position.set(0,3.6,c-.2),S.target.position.set(0,.4,c+70),e.add(S,S.target),e.userData.spotLights=[S]}let T=[];return h&&(T=Jr(e,[{x:-.8,y:2.05,z:c+.06,r:.12},{x:.8,y:2.05,z:c+.06,r:.12}])),e.userData={length:o,wheels:p,pantographs:v?[v]:[],cabZ:c-2.2,cabType:h?"ed9m":null,axles:4,type:r,doors:_,headLights:T,bodyMesh:f,glassMesh:m},e}function Hh(r,t){switch(r){case"ep1m":return Uc(t);case"vl80":return sx(t);case"es5k":return rx(t);case"ed9m":return Tr("head",t);default:return Uc(t)}}function Vh(r,t){return r==="head"?Tr("head",t):r==="motor"?Tr("motor",t):r==="trailer"?Tr("trailer",t):["plackart","coupe","sv","double","restaurant","baggage"].includes(r)?ax(r):ox(r)}function Ia(r,t,e=!1){const n=r.userData;for(const i of n.headLights||[])i.emissiveIntensity=t?e?3.2:1.7:0;for(const i of n.spotLights||[]){const s=!!(t&&e);i.visible=s,i.intensity=s?2.2:0}}function Bc(r,t){const e=r.userData.data;if(!(!e||!e.length)){Ic.set(t,0,0),Dc.setFromEuler(Ic);for(let n=0;n<e.length;n++){const i=e[n];Nc.set(i.x,i.y,i.z),zr.compose(Nc,Dc,ex),r.setMatrixAt(n,zr)}r.instanceMatrix.needsUpdate=!0}}function Wh(r,t){const e=r.userData.wheels;if(e){if(e.isInstancedMesh)Bc(e,t);else if(Array.isArray(e))for(const n of e)n.isInstancedMesh?Bc(n,t):n&&n.userData&&Wh(n,t)}}const mr=160;function lx(r,t,e,n="#e8eef4",i="#e01f2d"){const s=document.createElement("canvas");s.width=s.height=mr;const a=s.getContext("2d"),o=new yi(s);o.colorSpace=Ce,o.anisotropy=4;const c=new sn({map:o,transparent:!1}),l=new Lt(new Rs(.135,24),c);let h=null;function u(d){if(d=Math.max(0,Math.min(t,d)),h!==null&&Math.abs(d-h)<t*.002)return;h=d;const f=mr/2,m=f-12;a.clearRect(0,0,mr,mr),a.fillStyle="#0c1116",a.beginPath(),a.arc(f,f,m+9,0,Math.PI*2),a.fill(),a.strokeStyle="#39424c",a.lineWidth=3,a.stroke(),a.beginPath(),a.arc(f,f,m,0,Math.PI*2),a.fillStyle="#12181f",a.fill();for(let g=0;g<=10;g++){const p=Math.PI*.75+g/10*Math.PI*1.5,v=g%5===0?m-18:m-11;a.strokeStyle=g>=8?i:"#9aa5b0",a.lineWidth=g%5===0?4:2,a.beginPath(),a.moveTo(f+Math.cos(p)*v,f+Math.sin(p)*v),a.lineTo(f+Math.cos(p)*(m-2),f+Math.sin(p)*(m-2)),a.stroke()}a.fillStyle="#c9d3dc",a.font="bold 14px Arial",a.textAlign="center",a.textBaseline="middle";for(let g=2;g<=8;g+=2){const p=Math.PI*.75+g/10*Math.PI*1.5;a.fillText(String(Math.round(t*g/10)),f+Math.cos(p)*(m-32),f+Math.sin(p)*(m-32))}const _=Math.PI*.75+d/t*Math.PI*1.5;a.strokeStyle="#ff5a4a",a.lineWidth=3,a.shadowColor="#ff5a4a",a.shadowBlur=8,a.beginPath(),a.moveTo(f-Math.cos(_)*8,f-Math.sin(_)*8),a.lineTo(f+Math.cos(_)*(m-22),f+Math.sin(_)*(m-22)),a.stroke(),a.shadowBlur=0,a.beginPath(),a.arc(f,f,7,0,Math.PI*2),a.fillStyle="#d8e0e8",a.fill(),a.fillStyle=n,a.font="bold 12px Arial",a.fillText(r,f,f+26),a.fillStyle="#f2c65a",a.font="bold 19px Arial",a.fillText(String(Math.round(d)),f,f+46),a.fillStyle="#7b8794",a.font="bold 10px Arial",a.fillText(e,f,f+61),o.needsUpdate=!0}return u(0),{mesh:l,draw:u}}function Na(r=512,t=256){const e=document.createElement("canvas");e.width=r,e.height=t;const n=e.getContext("2d"),i=new yi(e);i.colorSpace=Ce;const s=new sn({map:i}),a=new Lt(new Oe(.56,.28),s);let o="";function c(l){const h=JSON.stringify(l);h!==o&&(o=h,n.fillStyle="#050b10",n.fillRect(0,0,r,t),n.strokeStyle="#1e3b4a",n.lineWidth=3,n.strokeRect(3,3,r-6,t-6),n.fillStyle="#7fd7ff",n.font="bold 22px monospace",n.fillText("МАШИНИСТ · "+(l.loco||""),22,38),n.fillStyle="#dff3ff",n.font="bold 78px monospace",n.fillText(String(Math.round(l.speed||0)).padStart(3," "),22,128),n.fillStyle="#7fd7ff",n.font="bold 20px monospace",n.fillText("км/ч",200,124),n.font="18px monospace",n.fillStyle=l.signal==="red"?"#ff5a5a":l.signal==="yellow"?"#ffc94a":"#5aff9a",n.fillText("СИГНАЛ: "+(l.signal==="red"?"КРАСНЫЙ":l.signal==="yellow"?"ЖЁЛТЫЙ":"ЗЕЛЁНЫЙ"),300,58),n.fillStyle="#9fb4c4",n.fillText("СЛЕД.: "+(l.next||"—"),22,178),n.fillText("ДО СТ.: "+(l.dist||"—"),22,208),n.fillStyle="#f2c65a",n.fillText("ТЯГА "+Math.round((l.throttle||0)*100)+"%",300,178),n.fillText("ТОРМ "+Math.round((l.brake||0)*100)+"%",300,208),n.fillStyle="#55707f",n.font="16px monospace",n.fillText(l.clock||"",22,238),n.textAlign="right",n.fillText(l.km||"",r-22,238),n.textAlign="left",i.needsUpdate=!0)}return{mesh:a,draw:c}}function cx(r,t=256,e=64,n="#e8eef4",i="transparent"){const s=document.createElement("canvas");s.width=t,s.height=e;const a=s.getContext("2d");i!=="transparent"&&(a.fillStyle=i,a.fillRect(0,0,t,e)),a.fillStyle=n,a.font=`bold ${Math.floor(e*.55)}px Arial`,a.textAlign="center",a.textBaseline="middle",a.fillText(r,t/2,e/2);const o=new yi(s);return o.colorSpace=Ce,o}const zc={ep1m:{wall:3813162,console:2367003,dash:3156004,floor:2038553,seat:3154718,trim:6181443,lever:14275268},vl80:{wall:9408641,console:3422512,dash:4474427,floor:2829094,seat:4864556,trim:9078388,lever:14735560},es5k:{wall:3949129,console:2238252,dash:2764854,floor:1843236,seat:2764856,trim:5923693,lever:14212578},ed9m:{wall:8420724,console:3093560,dash:3817541,floor:2369322,seat:3814448,trim:8486515,lever:14212578}};function hx(r="ep1m",t=null){const e=zc[r]||zc.ep1m,n=new Jt,i=new le,s=new le,a=[],o=[],c=[],l=2.94,h=2.06,u=4.24,d=1.82,f=-1.55;i.box(l,.12,d-f,0,h,(d+f)/2,e.floor),i.box(l,.1,d-f,0,u,(d+f)/2,e.wall),i.box(l+.1,.5,.16,0,2.4,d,e.wall),i.box(l+.1,.14,.16,0,4.12,d,2761760),i.box(l,2.2,.14,0,3.2,f,e.wall),i.box(.9,1.9,.05,.7,3.05,f+.06,1843236);for(const Z of[-1,1]){const nt=Z*l/2;i.box(.16,.98,d-f,nt,2.55,(d+f)/2,e.wall),i.box(.16,.18,d-f,nt,4.15,(d+f)/2,e.wall),i.box(.16,1.02,1.2,nt,3.55,-.95,e.wall),i.box(.16,1.02,.67,nt,3.55,1.485,e.wall);const _t=Z*(l/2+.01);i.box(.06,.07,1.62,_t,4.06,.4,e.trim),i.box(.06,.07,1.62,_t,3.03,.4,e.trim),i.box(.06,1.1,.07,_t,3.55,-.35,e.trim),i.box(.06,1.1,.07,_t,3.55,1.15,e.trim),s.box(.035,.96,1.45,Z*(l/2+.01),3.55,.4,9418956)}i.box(l-.06,.18,.62,0,3.02,d-.35,e.dash),i.box(l-.1,.55,.75,0,2.75,d-.45,e.console),i.box(l-.16,.4,.5,0,2.45,d-.7,e.console),i.box(l-.2,.12,.4,0,2.24,.4,e.dash),i.box(.7,.8,1.1,0,2.5,.55,e.console),i.box(l-.1,.06,.1,0,4.02,d-.02,e.trim),i.box(.05,1,.08,0,3.54,d-.02,1973275);for(const Z of[-1,1])s.box(1.26,.96,.025,Z*.69,3.55,d-.03,9418956);i.box(l-.32,.25,.07,0,3.215,d-.045,1316892),i.box(l-.28,.035,.12,0,3.355,d-.05,856083),i.box(2.3,.035,.2,0,4.035,d-.15,1843236,-.25,0,0);const m=r==="es5k"?[["U КС",4e3,"В"],["I ТЯГИ",1500,"А"],["ТМ",10,"кгс/см²"]]:r==="ed9m"?[["СКОРОСТЬ",160,"км/ч"],["ТМ",10,"кгс/см²"],["U КС",4e3,"В"]]:[["СКОРОСТЬ",160,"км/ч"],["ТМ",10,"кгс/см²"],["РК",12,"кгс/см²"],["I ТЯГИ",1500,"А"],["U КС",4e3,"В"],["U ТЭД",2e3,"В"]],_=m.length,g=.38,p=_>3?.74:.88,v=_>3?[.17,-.51,-.17,.51,.85,-.85]:[.5,0,-.5];if(m.forEach(([Z,nt,_t],Zt)=>{const wt=lx(Z,nt,_t);wt.mesh.position.set(g+v[Zt],3.22,d-.1),wt.mesh.rotation.y=Math.PI,wt.mesh.scale.setScalar(p),n.add(wt.mesh),o.push(wt)}),r==="es5k"||r==="ed9m"){const Z=Na();Z.mesh.position.set(1.16,3.25,1.7),Z.mesh.rotation.order="YXZ",Z.mesh.rotation.set(-.22,Math.PI,0),Z.mesh.scale.setScalar(.46),n.add(Z.mesh),c.push(Z);const nt=Na(512,256);nt.mesh.position.set(-.38,3.25,1.7),nt.mesh.rotation.order="YXZ",nt.mesh.rotation.set(-.22,Math.PI,0),nt.mesh.scale.setScalar(.46),n.add(nt.mesh),c.push(nt)}function T(Z,nt,_t,Zt,wt,Ht=.22){const zt=new Jt;zt.position.set(Z,3.11,nt);const Gt=new Lt(new ae(.034,Ht,.034),new Ft({color:10134445,metalness:.8,roughness:.3}));Gt.position.y=Ht/2;const ve=new Lt(new Cs(.036,12,10),new Ft({color:_t,metalness:.25,roughness:.4}));ve.position.y=Ht,zt.add(Gt,ve),zt.rotation.x=-.45,n.add(zt);const ue=new Lt(new ae(.15,Ht+.12,.15),new sn({visible:!1}));return ue.position.y=Ht/2,zt.add(ue),ue.userData.interactive={action:Zt,name:wt,type:"lever"},a.push(ue),{pivot:zt,knob:ve,hit:ue,set(De){zt.rotation.x=-.7+De*1.1}}}const S=T(1.08,1.48,2829099,"throttle","Контроллер тяги"),b=T(.8,1.48,14170682,"brake","Кран машиниста");S.set(0),b.set(0);const E=new Jt;E.position.set(.5,3.135,1.45);const x=new Lt(new Xr(.08,.014,8,20),new Ft({color:3159612,metalness:.8,roughness:.3}));x.rotation.x=Math.PI/2,E.add(x);for(let Z=0;Z<3;Z++){const nt=new Lt(new ae(.016,.012,.15),new Ft({color:5660004}));nt.rotation.y=Z*Math.PI/3,nt.position.y=.012,E.add(nt)}const M=new Lt(new qe(.022,.022,.03,10),new Ft({color:1843236,metalness:.7,roughness:.35}));E.add(M),n.add(E);const A=new Lt(new qe(.14,.14,.1,12),new sn({visible:!1}));A.position.copy(E.position),n.add(A),A.userData.interactive={action:"reverser",name:"Реверсор",type:"wheel"},a.push(A);const C=[["ФАРА","lights",.24,3.155,1.36,3111498],["ГУДОК","horn",.06,3.155,1.36,11553327],["ДВОРНИКИ","wipers",-.12,3.155,1.36,3103354],["ПАНТОГРАФ","pantograph",.24,3.155,1.54,8022575],["СВЕТ КАБ.","cablight",.06,3.155,1.54,6969914],["РАДИО","radio",-.12,3.155,1.54,4868698]],P={};for(const[Z,nt,_t,Zt,wt,Ht]of C){const zt=new Lt(new ae(.16,.05,.1),new Ft({color:Ht,emissive:Ht,emissiveIntensity:.15,roughness:.5,side:He}));zt.position.set(_t,Zt,wt),zt.rotation.x=-.55,zt.userData.interactive={action:nt,name:Z,type:"button"},n.add(zt),a.push(zt),P[nt]=zt;const Gt=new Lt(new Oe(.13,.032),new sn({map:cx(Z,128,32,"#ffffff","rgba(0,0,0,0.35)"),transparent:!0,side:He}));Gt.position.set(_t,Zt+.023,wt-.014),Gt.rotation.set(-Math.PI/2-.55,0,Math.PI),n.add(Gt)}i.box(.16,.32,.52,-1.36,3.34,.5,2830390),i.box(.02,.12,.34,-1.27,3.36,.5,1714738);const I=Na(256,128);I.mesh.scale.setScalar(.42),I.mesh.rotation.order="YXZ",I.mesh.rotation.set(0,Math.PI/2,0),I.mesh.position.set(-1.268,3.34,.5),n.add(I.mesh);function z(Z){i.box(.55,.12,.5,Z,2.42,-.3,e.seat),i.box(.55,.6,.12,Z,2.72,-.55,e.seat,-.12,0,0),i.box(.36,.2,.12,Z,3.1,-.6,e.seat,-.12,0,0),i.box(.08,.35,.5,Z,2.22,-.3,2764339)}z(.55),z(-.75);const L=new Ft({color:16774872,emissive:16773312,emissiveIntensity:1.2}),B=new Lt(new ae(.7,.04,.35),L);B.position.set(0,4.19,.1),n.add(B);const q=new vs(16770744,0,5.5,1.6);q.position.set(0,4.1,0),q.visible=!1,n.add(q);const k=new vs(16770758,6,8,1.4);k.position.set(0,4.02,.25),n.add(k);const it=new vs(10471144,2.4,4,1.5);it.position.set(0,3.35,1.2),n.add(it);const G=[];for(const Z of[-1,1]){const nt=new Jt;nt.position.set(Z*.35,3.08,d-.01);const _t=new Lt(new ae(.025,.02,.85),new Ft({color:1185048}));_t.position.z=.42,nt.add(_t);const Zt=new Lt(new ae(.02,.06,.7),new Ft({color:658446}));Zt.position.set(0,0,.42),nt.add(Zt),nt.rotation.y=Z*.5,n.add(nt),G.push(nt)}i.box(.1,.24,.1,-1.3,2.95,1.3,1975080),i.cyl(.03,.03,.5,6,-1.32,3.2,1.35,5594211),i.box(.14,.05,.14,-1.32,3.45,1.35,1975080);const O=i.build(oe.matte);n.add(O);const K=s.build(new Ft({color:1714741,roughness:.05,metalness:.6,transparent:!0,opacity:.18,side:He}));n.add(K);const st=new N(.38,3.6,.5);let bt=!1,X=0,tt=!1;return{group:n,eye:st,interactables:a,gauges:o,throttle:S,brake:b,buttons:P,radioScreen:I,setWipers(Z){bt=Z},setCabLight(Z){tt=Z,L.emissiveIntensity=Z?2.2:.15,q.visible=!!Z,q.intensity=Z?22:0},setButton(Z,nt){const _t=P[Z];_t&&(_t.material.emissiveIntensity=nt?1.6:.15)},setThrottle(Z){S.set(Z)},setBrake(Z){b.set(Z)},setReverser(Z){E.rotation.y=Z*.9},update(Z,nt){X+=nt*(bt?4.5:0);const _t=Math.sin(X)*.85;G[0].rotation.y=.55+_t,G[1].rotation.y=-.55-_t;const Zt=[Z.speed,Z.brakePipe,Z.mainRes,Z.current,Z.voltage,Z.motorVoltage];o.forEach((Ht,zt)=>Ht.draw(Zt[zt]??0));const wt={speed:Z.speed,next:Z.next,dist:Z.dist,signal:Z.signal,throttle:Z.throttle,brake:Z.brake,clock:Z.clock,km:Z.km,loco:Z.loco};for(const Ht of c)Ht.draw(wt);I.draw({...wt,loco:"РАДИО"})},get cabLightOn(){return tt}}}const ux=new N;function dx(r){const t=r.locoKind,e=Nn[t],n=fi[r.livery]||fi.rzd;let i=r.cars||[];return i.length||(t==="ed9m"?i=["motor","trailer","trailer","motor","head"]:t==="ep1m"?i=["plackart","coupe","coupe","plackart","sv","restaurant","coupe","plackart","plackart","coupe","plackart","plackart"]:i=["gondola","gondola","tank","platform","gondola","boxcar","container","gondola","timber","gondola"]),{locoKind:t,locoDef:e,livery:n,cars:i}}class Xh{constructor(t,e,n={}){this.line=t,this.config=e,this.isPlayer=!!n.isPlayer;const{locoKind:i,locoDef:s,livery:a,cars:o}=dx(e);this.locoKind=i,this.locoDef=s,this.livery=a,this.carKinds=o,this.dir=e.dir??1,this.s=e.s??0,this.side=n.side??1,this.speed=0,this.throttle=0,this.brake=0,this.brakeApplied=0,this.reverser=1,this.pantograph=1,this.pantographT=1,this.lightsOn=n.lightsOn??!0,this.doorsOpen=0,this.doorsTarget=0,this.wheelAngle=0,this.swayT=Math.random()*10,this.odometer=0,this.cab=null,this.removed=!1,this.group=new Jt,this.group.matrixAutoUpdate=!1,this.cars=[],this.locoGroup=Hh(i,a),this.locoLen=this.locoGroup.userData.length,this.group.add(this.locoGroup),this.cars.push({group:this.locoGroup,len:this.locoLen,flip:!1,offset:0,roll:0,isLoco:!0,index:0});let c=this.locoLen,l=s.mass,h=1;for(const u of o){const d=["plackart","coupe","sv","double","restaurant","baggage"].includes(u),f=Vh(u,d?fi.rzd:a),m=f.userData.length,_=i==="ed9m"&&u==="head";this.group.add(f),this.cars.push({group:f,len:m,flip:_,offset:c,roll:0,isLoco:!1,index:h++,kind:u}),c+=m,l+=u==="head"||u==="motor"||u==="trailer"?44e3:Sg[u]?.mass||55e3,(u==="gondola"||u==="tank"||u==="boxcar"||u==="platform"||u==="container"||u==="timber")&&(l+=6e4)}if(this.totalLength=c,this.carCount=o.length,this.mass=l,this.driveAxles=i==="ed9m"?8:s.axles,this.maxSpeed=s.maxSpeed/3.6,this.power=s.power*1e3,this.maxTractive=i==="ep1m"?24e4:i==="ed9m"?18e4:42e4,this.brakeCoef=.105,this.isPlayer){const u=this.locoGroup.userData.cabType||"ep1m";this.cab=hx(u,a),this.cab.group.position.z=this.locoGroup.userData.cabZ,this.locoGroup.add(this.cab.group),this.cab.setPantographUI?.(this.pantograph)}this.wheelGroups=[this.locoGroup,...this.cars.slice(1).map(u=>u.group)],this.pantographGroups=[];for(const u of this.wheelGroups)u.userData.pantographs&&u.userData.pantographs.length&&this.pantographGroups.push({group:u,pantos:u.userData.pantographs}),Array.isArray(u.userData.wheels);this.pantos=[];for(const u of this.wheelGroups)if(u.userData.pantographs)for(const d of u.userData.pantographs)this.pantos.push(d);Ia(this.locoGroup,this.lightsOn,!1),this.setPantograph(this.pantograph),this._tmpP={}}get speedKmh(){return Math.abs(this.speed)*3.6}updatePhysics(t,e,n,i=!1){const s=Math.abs(this.speed),a=It(this.throttle,0,1),o=It(this.brake,0,1),c=.45+this.totalLength/420,l=.75+this.totalLength/300;this.brakeApplied<o?this.brakeApplied=Math.min(o,this.brakeApplied+t/c):this.brakeApplied=Math.max(o,this.brakeApplied-t/l);let h=0;if(a>.01&&o<.04&&this.cab?.pantographOff!==!0){const T=this.maxTractive*(.35+.65*a),S=this.power*a/Math.max(s,2.2);h=Math.min(T,S)*this.reverser}const u=1.6+.035*s+55e-5*s*s;let d=this.mass*9.81*u/1e3;d+=this.mass*9.81*.004*Math.min(1,n*600);let f=-this.mass*9.81*e;const m=this.brakeApplied*this.mass*9.81*this.brakeCoef;Math.sign(this.speed)||this.reverser;let _=h-d*Math.sign(this.speed||this.reverser)+f;m>0&&Math.abs(this.speed)>.02&&(_-=m*Math.sign(this.speed));const g=(o>.02||i)&&Math.abs(this.speed)<.3;let p=_/this.mass;Math.abs(this.speed)<.05&&Math.abs(h)<d*.9+Math.abs(f)*.95&&o<.02&&(p=0);let v=this.speed+p*t;return Math.sign(v)!==Math.sign(this.speed)&&this.speed!==0&&(o>.02||i||Math.abs(h)<1)&&(v=0),Math.abs(v)>this.maxSpeed&&(v=Math.sign(v)*this.maxSpeed),g&&(v=0),this.speed=v,this.s+=this.dir*this.speed*t,this.s=It(this.s,0,this.line.totalLength),this.odometer+=Math.abs(this.speed)*t,this.tractionForce=h,{traction:h,res:d,gradeF:f,brakeF:m}}setPantograph(t){this.pantograph=t,this._pantoTarget=t}setDoors(t){this.doorsTarget=t?1:0}updateVisual(t,e,n,i=null){const s=this.line;if(this.pantographT!==this._pantoTarget){this.pantographT=ne(this.pantographT,this._pantoTarget,It(t*1.6,0,1));for(const h of this.pantos)h.userData.setRaise(this.pantographT)}this.doorsOpen=ne(this.doorsOpen,this.doorsTarget,It(t*4,0,1));for(const h of this.cars)if(h.group.userData.doors)for(const u of h.group.userData.doors)u.mesh.position.z=u.baseZ+u.dir*this.doorsOpen*1.15;this.wheelAngle+=this.speed*t/.46;for(const h of this.wheelGroups)Wh(h,this.wheelAngle);this._lightsDirty&&(this._lightsDirty=!1,Ia(this.locoGroup,this.lightsOn,n)),this._lightsNight!==n&&this.lightsOn&&(this._lightsNight=n,Ia(this.locoGroup,this.lightsOn,n));const a=this.dir,o=2.05*a*this.side,c=this._tmpP,l=Math.abs(this.speed);this.swayT+=t;for(const h of this.cars){const u=this.s-a*(h.offset+h.len/2),d=s.sample(It(u,0,s.totalLength),c),f=-d.tz,m=d.tx,_=h.group;_.position.set(d.x+f*o,d.y,d.z+m*o);const g=Math.atan2(d.tx*a,d.tz*a);It(-l*l*(d.tx*c.tx+0)*0,-.03,.03);const p=It(d.curv*l*l*.018*a,-.045,.045)+Math.sin(this.swayT*2.2+h.index*.7)*.0022*Math.min(1,l/15);_.rotation.set(0,g+(h.flip?Math.PI:0),-p*1,"YXZ"),_.updateMatrix(),_.position.y+=Math.sin(this.swayT*3.1+h.index)*.006*Math.min(1,l/20)}this.group.updateMatrixWorld(!0)}getCabEye(t=ux){return this.cab?(t.copy(this.cab.eye),this.cab.group.localToWorld(t),t):t.set(0,0,0)}getHeading(){const t=this.line.sample(this.s,this._tmpP);return Math.atan2(t.tx*this.dir,t.tz*this.dir)}headPosition(t=new N){const e=this.line.sample(this.s,this._tmpP),n=2.05*this.dir*this.side;return t.set(e.x+-e.tz*n,e.y,e.z+e.tx*n)}dispose(t){t.remove(this.group),this.group.traverse(e=>{e.geometry&&e.geometry.dispose()}),this.removed=!0}}const kc=["rzd","red","grey","blue","green"];class fx{constructor(t,e,n={}){this.scene=t,this.line=e,this.quality=n.quality||"medium",this.rnd=Zr(424242+(n.seed||0)),this.ais=[],this.maxAI={low:3,medium:4,high:5,ultra:6}[this.quality]||4,this.oncomingTimer=2,this.sameDirTimer=12,this.emu=null,this.emuEnabled=n.emuEnabled!==!1,this.audio=n.audio||null,this.onHorn=n.onHorn||null,this.stations=e.stations,this.emuStations=this.stations.filter(i=>i.s>=this.stations[0].s-1&&i.def.id!=="vykhodnoy"&&i.def.id!=="magnetity"&&i.def.id!=="loparskaya"&&i.s<=this.stations[xn.kandalaksha].s+5),this.emuMinS=this.stations[0].s,this.emuMaxS=this.stations[xn.kandalaksha].s,this.hornCooldown=0,this.emuHomeDir=1}_carSet(t){const e=this.rnd;if(t==="freight"){const a={low:8,medium:12,high:16,ultra:20}[this.quality]||12,o=["gondola","gondola","gondola","tank","tank","platform","container","boxcar","timber","gondola"],c=[];for(let l=0;l<a;l++)c.push(o[Math.floor(e()*o.length)]);return{loco:e()<.5?"vl80":"es5k",livery:e()<.5?"green":"grey",cars:c}}const n=Math.max(4,Math.min(12,Math.round(({low:6,medium:8,high:10,ultra:12}[this.quality]||8)+(e()-.5)*2))),i=["plackart","plackart","plackart","coupe","coupe","sv","restaurant","plackart","double"],s=[];for(let a=0;a<n;a++)a===Math.floor(n/2)&&e()<.6?s.push("restaurant"):s.push(i[Math.floor(e()*i.length)]);return{loco:"ep1m",livery:e()<.6?"rzd":e()<.5?"red":kc[Math.floor(e()*kc.length)],cars:s}}_stopsFor(t,e,n,i=9e4){const s=[];for(const a of this.stations){const o=(a.s-t)*e;o<400||o>i||n==="passenger"&&a.def.tier>2||s.push(a)}return s.sort((a,o)=>(a.s-t)*e-(o.s-t)*e),s}_createAI({kind:t,s:e,dir:n,cruise:i,livery:s,loco:a,cars:o,stops:c,emu:l=!1,maxDist:h=9e4,isPlayerDir:u=1}){const d=this.line,f=l?{locoKind:"ed9m",livery:s||"emu",cars:o||null,dir:n,s:e}:{locoKind:a,livery:s||"red",cars:o,dir:n,s:e},m=new Xh(d,f,{isPlayer:!1,side:1,lightsOn:!0});this.scene.add(m.group);const _={train:m,kind:t,dir:n,cruise:i||22,stops:c||[],stopIdx:0,state:"moving",dwell:0,speed:0,emu:l,age:0,hornDone:!1,lastHorn:0,name:"",active:!0,routeMin:0,routeMax:d.totalLength,reversing:!1};return c&&c.length&&(_.stopIdx=0),m.s=It(e,0,d.totalLength),this.ais.push(_),_}_spawnOncoming(t,e){const n=this.line,i=t+e*(2500+this.rnd()*1400);if(i<300||i>n.totalLength-300)return null;const s=-e;for(const c of this.ais)if(Math.abs(c.train.s-i)<500&&c.dir===s)return null;const a=this.rnd();if(i>this.emuMinS+100&&i<this.emuMaxS-100&&a<.22&&this.emuEnabled)return null;if(a<.48){const c=this._carSet("passenger"),l=this._stopsFor(i,s,"passenger");return this._createAI({kind:"passenger",s:i,dir:s,cruise:21+this.rnd()*6,livery:c.livery,loco:c.loco,cars:c.cars,stops:l,isPlayerDir:e})}else{const c=this._carSet("freight");return this._createAI({kind:"freight",s:i,dir:s,cruise:14+this.rnd()*6,livery:c.livery,loco:c.loco,cars:c.cars,stops:[],isPlayerDir:e})}}_spawnSameDir(t,e){const n=this.line,i=t+e*(1700+this.rnd()*1600);if(i<300||i>n.totalLength-300)return null;for(const a of this.ais)if(Math.abs(a.train.s-i)<600&&a.dir===e)return null;if(this.rnd()<.55){const a=this._carSet("passenger"),o=this._stopsFor(i,e,"passenger");return this._createAI({kind:"passenger",s:i,dir:e,cruise:18+this.rnd()*5,livery:a.livery,loco:a.loco,cars:a.cars,stops:o})}else{const a=this._carSet("freight");return this._createAI({kind:"freight",s:i,dir:e,cruise:13+this.rnd()*6,livery:a.livery,loco:a.loco,cars:a.cars,stops:[]})}}_createEMU(t,e){if(!this.emuEnabled)return;this.line;const i=({low:4,medium:6,high:6,ultra:6}[this.quality]||4)>=6?["motor","trailer","trailer","motor","head"]:["motor","motor","head"];let s,a;const o=this.emuMinS+300,c=this.emuMaxS-300;t>c-1e3?(s=-1,a=c-200):e>0?(s=-1,a=Math.min(c,Math.max(o,t+3200)),a-t<500&&(s=1,a=Math.min(c,t+3600))):(s=1,a=Math.max(o,Math.min(c,t-3200)),t-a<500&&(s=-1,a=Math.max(o,t-3600)));const l=this.emuStations.filter(m=>(m.s-a)*s>150).sort((m,_)=>(m.s-a)*s-(_.s-a)*s),h=this._createAI({kind:"emu",s:a,dir:s,cruise:19+this.rnd()*3,cars:i,stops:l,emu:!0,livery:"emu"});if(!h)return;h.routeMin=this.emuMinS,h.routeMax=this.emuMaxS,h.name="ЭД9М",h.dwellBase=9;const u=this.emuStations[this.emuStations.length-1],d=this.emuStations[0],f=s>0?u:d;return(f.s-a)*s>0&&!h.stops.includes(f)&&h.stops.push(f),this.emu=h,h}_emuReverse(t){this.line;const e=t.train,n=t.dir,i=e.s-n*e.totalLength;e.s=It(i,t.routeMin,t.routeMax),e.dir=-n,e.dir=-n,t.dir=-n,t.state="moving",t.dwell=0;let s=this.emuStations.filter(o=>(o.s-e.s)*t.dir>200);s.sort((o,c)=>(o.s-e.s)*t.dir-(c.s-e.s)*t.dir);const a=t.dir>0?this.emuStations[this.emuStations.length-1]:this.emuStations[0];s=s.filter(o=>o.def.id!==a.def.id),s.push(a),t.stops=s,t.stopIdx=0,t.dwellBase=9}update(t,e,n,i,s){const a=this.line;if(this.emuEnabled){const l=e>this.emuMinS-3e3&&e<this.emuMaxS+4500,h=i&&i.locoKind==="ed9m"&&e<this.emuMaxS+2e3;if(this.emu===null&&l&&!h&&s>4&&this._createEMU(e,n),this.emu){const u=this.emu,d=Math.abs(u.train.s-e);(!l||d>35e3||h&&d<800)&&(this._removeAI(u),this.emu=null)}}this.oncomingTimer-=t,this.sameDirTimer-=t;const o=this.ais.filter(l=>l.dir===n&&!l.emu).length,c=this.ais.filter(l=>!l.emu).length;if(this.oncomingTimer<=0&&c<this.maxAI){const l=this._spawnOncoming(e,n);this.oncomingTimer=l?16+this.rnd()*22:5}if(this.sameDirTimer<=0&&o<1&&c<this.maxAI){const l=this._spawnSameDir(e,n);this.sameDirTimer=l?35+this.rnd()*40:10}for(let l=this.ais.length-1;l>=0;l--){const h=this.ais[l],u=h.train;h.age+=t;const d=(u.s-e)*n;let f=!1;if(h.emu||((d<-2600||d>6500||h.age>420)&&(f=!0),h.dir===-n&&d<-2200&&(f=!0)),f){this._removeAI(h);continue}if(h.state==="dwelling")h.dwell-=t,h.speed=0,h.dwell<=.1&&(u.setDoors(!1),h.state="moving",h.stopIdx<h.stops.length&&Math.abs(h.stops[h.stopIdx].s-u.s)<12&&h.stopIdx++,h.emu&&(Math.abs(u.s-h.routeMin)<20||Math.abs(u.s-h.routeMax)<20)&&h.dwell<=.09&&this._emuReverse(h));else{const m=h.stopIdx<h.stops.length?h.stops[h.stopIdx]:null;let _=1/0;m&&(_=(m.s-u.s)*h.dir),m&&_<-80&&h.stopIdx++;const g=a.speedLimitAt(u.s)/3.6;let p=Math.min(h.cruise,g*.92);h.kind==="freight"&&(p=Math.min(p,g*.8));let v=p;const T=h.kind==="freight"?.32:.5;if(m&&_<900&&_>0){const b=Math.sqrt(2*T*Math.max(0,_-1.5));v=Math.min(v,b)}Number.isFinite(_)||(v=p);let S=1/0;h.dir===n&&d>0&&(S=Math.min(S,900));for(const b of this.ais){if(b===h||b.dir!==h.dir)continue;const E=(b.train.s-u.s)*h.dir;E>0&&E<1200&&(S=Math.min(S,E))}if(S<1/0){const b=Math.sqrt(1*Math.max(0,S-320));b<v&&(v=Math.max(0,b))}if(u.s<=a.totalLength-10&&u.s>=10){const b=h.kind==="freight"?.26:.42;u.speed<v?h.speed=Math.min(v,h.speed+b*t):h.speed=Math.max(v,h.speed-T*1.35*t)}else h.speed=0;if(u.s+=h.dir*h.speed*t,u.s=It(u.s,0,a.totalLength),u.speed=h.speed,m&&_<=2.2&&h.speed<.45){h.state="dwelling",h.speed=0,u.speed=0,u.s=m.s;const b=m.def.tier<=2;h.dwell=h.emu?m.def.id==="kandalaksha"||m.def.id==="murmansk"?28:(h.dwellBase||9)+this.rnd()*5:(b?22:12)+this.rnd()*12,h.dwell<1&&(h.dwell=1),u.setDoors(!0)}!h.hornDone&&h.dir===-n&&d<700&&d>250&&h.kind!=="freight"&&(h.hornDone=!0,this.onHorn&&this.onHorn(h))}}for(const l of this.ais)l.train.dir!==l.dir&&(l.train.dir=l.dir)}_removeAI(t){const e=this.ais.indexOf(t);e>=0&&this.ais.splice(e,1),t.train.dispose(this.scene),this.emu===t&&(this.emu=null)}getAspect(t,e){let n="green";for(const s of this.ais){if(s.dir!==e)continue;const a=(s.train.s-t)*e,o=s.train.totalLength;a+o>30&&a<2200&&(n="red")}if(n==="green"){const s=t+e*(2200-t%2200||2200);for(const a of this.ais){if(a.dir!==e)continue;const o=(a.train.s-s)*e;if(o+a.train.totalLength>0&&o<2200){n="yellow";break}}}return n}nearestTrainInfo(t,e){let n=null,i=1/0;for(const s of this.ais){const a=s.train.s-t,o=Math.abs(a);o<i&&(i=o,n={ai:s,rel:a,relSpeed:s.speed*s.dir-0})}return n?{dist:i,ai:n.ai,rel:n.rel}:null}}class px{constructor(){this.ctx=null,this.ready=!1,this.volume=.8,this.running=!1,this.hornNodes=null,this.speech=typeof speechSynthesis<"u",this.lastJoint=0,this.distance=0,this.engineGain=0,this.wiperT=0}init(){if(this.ctx)return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.volume,this.master.connect(e.destination);const n=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,n,e.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let s=0;s<n;s++)i[s]=Math.random()*2-1;this.motorGain=e.createGain(),this.motorGain.gain.value=0,this.motorFilter=e.createBiquadFilter(),this.motorFilter.type="lowpass",this.motorFilter.frequency.value=600,this.motorGain.connect(this.motorFilter).connect(this.master),this.osc1=e.createOscillator(),this.osc1.type="sawtooth",this.osc1.frequency.value=55,this.osc1G=e.createGain(),this.osc1G.gain.value=.5,this.osc1.connect(this.osc1G).connect(this.motorGain),this.osc2=e.createOscillator(),this.osc2.type="triangle",this.osc2.frequency.value=82,this.osc2G=e.createGain(),this.osc2G.gain.value=.4,this.osc2.connect(this.osc2G).connect(this.motorGain),this.osc1.start(),this.osc2.start(),this.whine=e.createOscillator(),this.whine.type="sine",this.whine.frequency.value=140,this.whineG=e.createGain(),this.whineG.gain.value=0,this.whine.connect(this.whineG).connect(this.master),this.whine.start(),this.rumble=this._noiseLoop("lowpass",150,0),this.rumbleGain=this.rumble.gain,this.rumbleGain.gain.value=0,this.squeal=this._noiseLoop("bandpass",2400,0),this.ambient=this._noiseLoop("bandpass",900,0),this.hiss=this._noiseLoop("highpass",2600,0),this.pass=this._noiseLoop("bandpass",500,0),this.passFilter=this.pass.filter,this.cabinBus=e.createGain(),this.cabinBus.gain.value=1,this.cabinFilter=e.createBiquadFilter(),this.cabinFilter.type="lowpass",this.cabinFilter.frequency.value=16e3,this.cabinBus.connect(this.cabinFilter).connect(this.master),this.ready=!0}_noiseLoop(t,e,n){const i=this.ctx,s=i.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;const a=i.createBiquadFilter();a.type=t,a.frequency.value=e,a.Q.value=.8;const o=i.createGain();return o.gain.value=n,s.connect(a).connect(o).connect(this.master),s.start(),{src:s,filter:a,gain:o}}resume(){this.init(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}setPaused(t){this.master&&(this.master.gain.value=t?this.volume*.25:this.volume)}setCabin(t){this.ready&&(this.cabinFilter.frequency.value=t?3600:16e3,this.cabinBus.gain.value=t?.85:1)}_burst(t,e,n,i,s=0,a="bandpass"){if(!this.ready||!this.running)return;const o=this.ctx,c=o.createBufferSource();c.buffer=this.noiseBuf,c.playbackRate.value=.8+Math.random()*.4;const l=o.createBiquadFilter();l.type=a,l.frequency.value=t,l.Q.value=e;const h=o.createGain(),u=o.currentTime;h.gain.setValueAtTime(0,u),h.gain.linearRampToValueAtTime(i,u+.005),h.gain.exponentialRampToValueAtTime(8e-4,u+n);const d=o.createStereoPanner?o.createStereoPanner():null;c.connect(l).connect(h),d?(d.pan.value=s,h.connect(d).connect(this.cabinBus)):h.connect(this.cabinBus),c.start(u,Math.random()),c.stop(u+n+.05)}clack(t=1){if(!this.ready||!this.running)return;const e=(Math.random()-.5)*.5;this._burst(1500,1.2,.07,.35*t,e),this._burst(220,1,.11,.5*t,e,"lowpass"),setTimeout(()=>this._burst(1300,1.2,.07,.28*t,-e),95),setTimeout(()=>this._burst(200,1,.1,.4*t,-e,"lowpass"),95)}relay(){this._burst(3800,3,.03,.12,0,"bandpass")}chime(){if(!this.ready)return;const t=this.ctx,e=t.currentTime;[523.25,659.25,783.99].forEach((n,i)=>{const s=t.createOscillator();s.type="sine",s.frequency.value=n;const a=t.createGain();a.gain.setValueAtTime(0,e+i*.22),a.gain.linearRampToValueAtTime(.18,e+i*.22+.02),a.gain.exponentialRampToValueAtTime(5e-4,e+i*.22+1),s.connect(a).connect(this.master),s.start(e+i*.22),s.stop(e+i*.22+1.1)})}startHorn(t="ep1m"){if(!this.ready||this.hornNodes)return;const e=this.ctx,n=e.currentTime,i=t==="vl80"?[233,311,370]:t==="es5k"?[262,330,392]:t==="ed9m"?[415,523]:[330,415,494],s=e.createGain();s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(.42,n+.06);const a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=620,a.Q.value=.7;const o=[];i.forEach((h,u)=>{const d=e.createOscillator();d.type=u===0?"sawtooth":"square",d.frequency.setValueAtTime(h,n),d.frequency.linearRampToValueAtTime(h*.995,n+.5);const f=e.createGain();f.gain.value=.28/(u+1),d.connect(f).connect(a),d.start(n),o.push(d)}),a.connect(s).connect(this.cabinBus);const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=140;const l=e.createGain();l.gain.value=.35,s.connect(c).connect(l).connect(this.master),this.hornNodes={g:s,oscs:o}}stopHorn(){if(!this.hornNodes)return;const{g:t,oscs:e}=this.hornNodes,n=this.ctx.currentTime;t.gain.cancelScheduledValues(n),t.gain.setValueAtTime(t.gain.value,n),t.gain.linearRampToValueAtTime(0,n+.18),e.forEach(i=>i.stop(n+.25)),this.hornNodes=null}playHorn(t,e=.6){e<=2?(this.startHorn(t),setTimeout(()=>this.stopHorn(),e*1e3)):this.startHorn(t)}farHorn(t,e=.16){if(!this.ready||!this.running)return;const n=this.ctx,i=n.currentTime,s=t==="vl80"?[233,311]:t==="es5k"?[262,330]:[330,415],a=n.createGain();a.gain.setValueAtTime(0,i),a.gain.linearRampToValueAtTime(e,i+.1),a.gain.setValueAtTime(e,i+.7),a.gain.linearRampToValueAtTime(0,i+1.2);const o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=900,s.forEach(c=>{const l=n.createOscillator();l.type="sawtooth",l.frequency.value=c,l.connect(o),l.start(i),l.stop(i+1.3)}),o.connect(a).connect(this.master)}speak(t){if(this.speech)try{const e=new SpeechSynthesisUtterance(t);e.lang="ru-RU",e.rate=.95,e.pitch=.9;const i=speechSynthesis.getVoices().find(s=>s.lang&&s.lang.startsWith("ru"));i&&(e.voice=i),speechSynthesis.cancel(),speechSynthesis.speak(e)}catch{}}update(t,e){if(!this.ready)return;this.running=e.running;const n=Math.abs(e.speed);this.distance+=n*t;const i=Math.floor(this.distance/25);if(i!==this.lastJoint){if(n>1.5){const _=Math.min(1,.25+n/35)*(e.bridge?1.6:1)*(e.tunnel?1.4:1);this.clack(_)}this.lastJoint=i}const s=this.ctx.currentTime,a=e.throttle||0,o=e.running?.025+a*.16+Math.min(.08,n*.004):0;this.motorGain.gain.setTargetAtTime(o,s,.15);const c=45+Math.min(60,n*1.6)+a*55;this.osc1.frequency.setTargetAtTime(c,s,.2),this.osc2.frequency.setTargetAtTime(c*1.5,s,.2),this.motorFilter.frequency.setTargetAtTime(300+n*22+a*700,s,.2);const l=e.running?Math.min(.06,n*.0012+a*.03):0;this.whineG.gain.setTargetAtTime(l,s,.2),this.whine.frequency.setTargetAtTime(120+n*9+a*240,s,.2),this.rumbleGain.gain.setTargetAtTime(Math.min(.35,n*.012),s,.25),this.rumble.gain.gain.value=Math.min(.35,n*.012),this.rumble.filter.frequency.setTargetAtTime(90+n*5,s,.2);const h=Math.min(.08,Math.abs(e.curvature||0)*n*n*.9);this.squeal.gain.gain.setTargetAtTime(h,s,.2);const u=e.running?(e.brake||0)*.12*Math.min(1,n*.2+.3):0;this.hiss.gain.gain.setTargetAtTime(u,s,.12);const d=(e.rain||0)*.2+(e.snow||0)*.07+(e.wind||0)*.04;this.ambient.gain.gain.setTargetAtTime(d,s,.4),this.ambient.filter.frequency.setTargetAtTime(800+(e.wind||0)*900,s,.3);let f=0,m=500;if(e.nearestTrainDist!==null&&e.nearestTrainDist<140){const _=1-e.nearestTrainDist/140;f=_*_*.55*Math.min(1,.4+Math.abs(e.nearestRel)/25),m=260+_*900}this.pass.gain.gain.setTargetAtTime(f,s,.12),this.passFilter.frequency.setTargetAtTime(m,s,.15),e.wipers&&(this.wiperT+=t,this.wiperT>1.35&&(this.wiperT=0,this._burst(320,1.5,.09,.06,0,"lowpass"))),e.running&&(this.compT=(this.compT||0)+t,this.compT>17&&(this.compT=0,this._compressor()))}_compressor(){if(!this.ready||!this.running)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=180,i.Q.value=1.5;const s=t.createGain();s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.07,e+.3),s.gain.setValueAtTime(.07,e+2.2),s.gain.linearRampToValueAtTime(0,e+2.8),n.connect(i).connect(s).connect(this.master),n.start(e),n.stop(e+3)}radio(){if(this.ready)for(let t=0;t<4;t++)setTimeout(()=>this._burst(1400+Math.random()*600,2.5,.09,.08,(Math.random()-.5)*.4),t*130)}dispose(){if(this.ctx)try{this.ctx.close()}catch{}this.ctx=null,this.ready=!1}}const mx=["ep1m","vl80","es5k","ed9m"],gx={ep1m:"ПАССАЖИРСКИЙ",vl80:"ГРУЗОВОЙ",es5k:"ГРУЗОВОЙ",ed9m:"ЭЛЕКТРОПОЕЗД"},xx={ep1m:[["mixed","Смешанный"],["plackart","Плацкарт"],["coupe","Купе"],["sv","СВ"],["double","Двухэтажный"],["restaurant","Ресторан"],["baggage","Багажный"]],vl80:[["mixed","Смешанный"],["gondola","Полувагон"],["tank","Цистерна"],["platform","Платформа"],["container","Контейнеры"],["boxcar","Крытый"],["timber","Лес"]],es5k:[["mixed","Смешанный"],["gondola","Полувагон"],["tank","Цистерна"],["platform","Платформа"],["container","Контейнеры"],["boxcar","Крытый"],["timber","Лес"]],ed9m:[["emu","Электропоезд"]]};function Ua(r,t,e){if(r==="ed9m")return t<=4?["motor","motor","head"]:t<=6?["motor","trailer","trailer","motor","head"]:["motor","trailer","motor","motor","trailer","motor","head"];const i=r!=="ep1m"?["gondola","gondola","tank","platform","gondola","boxcar","container","gondola","timber","gondola"]:["plackart","plackart","coupe","coupe","sv","plackart","restaurant","plackart","coupe","plackart","double","plackart"],s=[],a=t;for(let o=0;o<a;o++)e&&e!=="mixed"?s.push(e):s.push(i[o%i.length]);return s}class _x{constructor(t){this.app=t,this.el={menu:document.getElementById("menu"),panel:document.getElementById("setup-panel"),locoSelect:document.getElementById("loco-select"),carTypes:document.getElementById("car-type-select"),carsRange:document.getElementById("cars-range"),carsBadge:document.getElementById("cars-badge"),livery:document.getElementById("livery-select"),number:document.getElementById("loco-number"),from:document.getElementById("from-station"),to:document.getElementById("to-station"),season:document.getElementById("season-select"),weather:document.getElementById("weather-select"),time:document.getElementById("time-select"),quality:document.getElementById("quality-select"),summary:document.getElementById("train-summary"),modeSelect:document.getElementById("mode-select"),modeHint:document.getElementById("mode-hint"),consistField:document.getElementById("consist-field"),btnStart:document.getElementById("btn-start"),btnPlay:document.getElementById("btn-play"),btnContinue:document.getElementById("btn-continue"),btnAbout:document.getElementById("btn-about"),about:document.getElementById("about-modal"),btnAboutClose:document.getElementById("btn-about-close")},this.state={mode:"free",locoKind:"ep1m",livery:"rzd",carType:"mixed",carCount:10,from:"murmansk",to:"moscow",season:"summer",weather:"cloudy",hour:14,quality:"medium"};for(const e of Ve){const n=document.createElement("option");n.value=e.id,n.textContent=e.name,this.el.from.appendChild(n);const i=document.createElement("option");i.value=e.id,i.textContent=e.name,this.el.to.appendChild(i)}this.el.from.value="murmansk",this.el.to.value="moscow",this.initPreview(),this.bind(),this.renderLocoCards(),this.refresh(!0)}initPreview(){const t=new yo;t.background=new St(461327),t.fog=new qo(461327,90,300),this.preview={scene:t,camera:new $e(34,1,.1,400),trainGroup:new Jt,rotY:0,dragging:!1,lastX:0,t:0,currentKey:""},t.add(this.preview.trainGroup);const e=new yh(12441328,2501166,1.15);t.add(e);const n=new br(16773336,2.6);n.position.set(16,22,20),t.add(n);const i=new br(6989567,1.7);i.position.set(-18,10,-16),t.add(i);const s=new br(16747114,.7);s.position.set(6,3,-22),t.add(s);const a=new Lt(new Oe(600,600),new Ft({color:1317151,roughness:.95}));a.rotation.x=-Math.PI/2,a.position.y=-.02,t.add(a);const o=new Lt(new ae(5.2,.45,180),new Ft({color:5000006,roughness:.95}));o.position.y=-.2,t.add(o);for(const u of[-.76,.76]){const d=new Lt(new ae(.09,.17,180),new Ft({color:11976906,roughness:.22,metalness:.95}));d.position.set(u,.02,0),t.add(d)}const c=new ae(2.7,.14,.26),l=new zn(c,new Ft({color:7828846,roughness:.95}),240),h=new te;for(let u=0;u<240;u++)h.makeTranslation(0,-.14,-72+u*.6),l.setMatrixAt(u,h);t.add(l);for(let u=0;u<6;u++){const d=new Lt(new ae(.22,7,.22),new Ft({color:2764856}));d.position.set(3.4,3.4,-45+u*18),t.add(d)}this.preview.ground=a,this.preview.group=this.preview.trainGroup}rebuildPreview(){const t=this.state,e=`${t.locoKind}|${t.carType}|${t.carCount}|${t.livery}`;if(e===this.preview.currentKey)return;this.preview.currentKey=e;const n=this.preview.trainGroup;for(;n.children.length;)n.children.pop().traverse(m=>{m.geometry&&m.geometry.dispose()});const i=fi[t.livery]||fi.rzd,s=Hh(t.locoKind,i),a=s.userData.length,o=Ua(t.locoKind,t.locoKind==="ed9m"?6:Math.min(4,t.carCount),t.carType),c=[s];let l=a,h=a/2;const u=fi.rzd;for(const f of o){const m=["plackart","coupe","sv","double","restaurant","baggage"].includes(f),_=Vh(f,m?u:i),g=_.userData.length;_.position.z=-(h+g/2),h+=g,l+=g,c.push(_)}n.add(s);for(const f of c.slice(1))n.add(f);for(const f of c)f.userData.wheels;n.position.z=l/2,this.preview.length=l;const d=17+Math.min(20,l*.16);this.preview.camera.position.set(d*.78,6,l*.5+d*.75),this.preview.camera.lookAt(0,2.8,l*.44),this.preview.camera.updateProjectionMatrix()}renderPreview(t){const e=this.preview;e.t+=t,e.dragging||(e.rotY+=t*.12),e.trainGroup.rotation.y=.45+Math.sin(e.t*.13)*.55}resizePreview(t,e){const n=this.preview.camera;n.aspect=t/e,t>1100?n.setViewOffset(t,e,-t*.17,-e*.02,t,e):t>820?n.setViewOffset(t,e,-t*.1,0,t,e):n.clearViewOffset(),n.updateProjectionMatrix()}bind(){const t=this.el,e=this.state;t.modeSelect.addEventListener("click",a=>{const o=a.target.closest("button");o&&(e.mode=o.dataset.mode,this.applyMode(e.mode),this.refresh())}),t.locoSelect.addEventListener("click",a=>{const o=a.target.closest(".loco-card");if(!o)return;e.locoKind=o.dataset.loco;const c=Nn[e.locoKind];e.livery=c.livery,e.carType="mixed",e.carCount=e.locoKind==="ed9m"?6:e.locoKind==="ep1m"?10:14,e.locoKind==="ed9m"?(e.from="murmansk",e.to="kandalaksha",e.mode="suburban"):["vl80","es5k"].includes(e.locoKind)&&["suburban"].includes(e.mode)&&(e.mode="free"),e.locoKind==="ep1m"&&e.mode==="freight"&&(e.mode="passenger"),e.locoKind!=="ep1m"&&e.mode==="passenger"&&(e.mode="free"),t.from.value=e.from,t.to.value=e.to,this.refresh()}),t.carTypes.addEventListener("click",a=>{const o=a.target.closest("button");o&&(e.carType=o.dataset.type,this.refresh())}),t.carsRange.addEventListener("input",()=>{e.carCount=Number(t.carsRange.value),this.refresh()}),t.livery.addEventListener("click",a=>{const o=a.target.closest(".livery-swatch");o&&(e.livery=o.dataset.livery,this.refresh())}),t.number.addEventListener("input",()=>{this.refresh(!1,!1)}),t.from.addEventListener("change",()=>{e.from=t.from.value,this.fixRoute(),this.refresh()}),t.to.addEventListener("change",()=>{e.to=t.to.value,this.fixRoute(),this.refresh()}),t.season.addEventListener("change",()=>{e.season=t.season.value,this.autoWeather(),this.refresh()}),t.weather.addEventListener("change",()=>{e.weather=t.weather.value,this.refresh()}),t.time.addEventListener("change",()=>{e.hour=Number(t.time.value),this.refresh()}),t.quality.addEventListener("change",()=>{e.quality=t.quality.value,this.refresh()}),t.btnPlay.addEventListener("click",()=>{t.panel.classList.remove("hidden"),t.panel.scrollIntoView({behavior:"smooth",block:"nearest"}),t.btnStart.classList.remove("pulse"),t.btnStart.offsetWidth,t.btnStart.classList.add("pulse")}),t.btnStart.addEventListener("click",()=>{this.app.startGame(this.getConfig())}),t.btnAbout.addEventListener("click",()=>t.about.classList.remove("hidden")),t.btnAboutClose.addEventListener("click",()=>t.about.classList.add("hidden")),t.about.addEventListener("click",a=>{a.target===t.about&&t.about.classList.add("hidden")}),t.btnContinue.addEventListener("click",()=>{this.app.hasSave()?this.app.continueGame():this.app.toastMenu("Сохранение не найдено")}),this.app.hasSave()||(t.btnContinue.classList.add("disabled"),t.btnContinue.title="Нет сохранённой поездки");const n=this.app.canvas;let i=!1,s=0;n.addEventListener("pointerdown",a=>{this.app.state==="menu"&&a.target===n&&(i=!0,s=a.clientX)}),window.addEventListener("pointermove",a=>{!i||this.app.state!=="menu"||(this.preview.trainGroup.rotation.y+=(a.clientX-s)*.008,s=a.clientX)}),window.addEventListener("pointerup",()=>{i=!1})}applyMode(t){const e=this.state;t==="passenger"?(e.locoKind="ep1m",e.livery="rzd",e.carType="mixed",e.carCount=Math.max(6,Math.min(e.carCount,16))):t==="freight"?((e.locoKind==="ep1m"||e.locoKind==="ed9m")&&(e.locoKind="vl80",e.livery="green"),e.carType="mixed",e.carCount=Math.max(8,Math.min(e.carCount,24))):t==="suburban"?(e.locoKind="ed9m",e.livery="emu",e.from="murmansk",e.to="kandalaksha",e.carCount=6,e.carType="emu"):t==="free"&&e.locoKind;const n=Nn[e.locoKind];e.livery=n.livery,this.el.from.value=e.from,this.el.to.value=e.to}fixRoute(){const t=this.state;if(t.from===t.to){const e=xn[t.from];t.to=Ve[e+1]?.id||Ve[e-1].id,this.el.to.value=t.to}}autoWeather(){const t=this.state;t.season==="winter"&&(t.weather=["snow","clear","blizzard","cloudy"].includes(t.weather)?t.weather:"snow",["snow","blizzard","clear","cloudy"].includes(t.weather)||(t.weather="snow"),(t.hour>16||t.hour<9)&&(this.el.time.value="14")),this.el.weather.value=t.weather}renderLocoCards(){const t=this.el.locoSelect;t.innerHTML="";for(const e of mx){const n=Nn[e],i=document.createElement("button");i.className="loco-card",i.dataset.loco=e,i.innerHTML=`<b>${n.name}</b><span>${n.desc}</span><i>${gx[e]}</i>`,t.appendChild(i)}}refresh(t=!0,e=!0){const n=this.state,i=this.el;for(const _ of i.modeSelect.querySelectorAll("button"))_.classList.toggle("active",_.dataset.mode===n.mode);i.modeHint.textContent=wr[n.mode].hint;for(const _ of i.locoSelect.querySelectorAll(".loco-card"))_.classList.toggle("active",_.dataset.loco===n.locoKind);const s=xx[n.locoKind];s.find(([_])=>_===n.carType)||(n.carType=s[0][0]),i.carTypes.innerHTML="";for(const[_,g]of s){const p=document.createElement("button");p.dataset.type=_,p.textContent=g,p.className=n.carType===_?"active":"",i.carTypes.appendChild(p)}const a=n.locoKind==="ed9m";i.carsRange.min=a?4:n.locoKind==="ep1m"?2:4,i.carsRange.max=a?8:n.locoKind==="ep1m"?20:24,i.carsRange.step=a?2:1,a&&(n.carCount=It(Math.round(n.carCount/2)*2,4,8)),n.carCount=It(n.carCount,Number(i.carsRange.min),Number(i.carsRange.max)),i.carsRange.value=n.carCount;const o=Ua(n.locoKind,n.carCount,n.carType);i.carsBadge.textContent=a?`${o.length+1} вагонов (ЭД9М)`:`${n.carCount} ${vx(n.carCount)}`,i.livery.innerHTML="";for(const[_,g]of Object.entries(fi)){if(n.locoKind==="ed9m"&&_!=="emu"&&_!=="red"&&_!=="blue")continue;const p=document.createElement("button");p.className="livery-swatch"+(_===n.livery?" active":""),p.dataset.livery=_,p.title=g.name,p.style.background=`linear-gradient(135deg, #${g.body.toString(16).padStart(6,"0")} 55%, #${g.accent.toString(16).padStart(6,"0")} 55%)`,i.livery.appendChild(p)}t&&(i.from.value=n.from,i.to.value=n.to,i.season.value=n.season,i.weather.value=n.weather,i.quality.value=n.quality),e&&(i.number.value=`№ ${Nn[n.locoKind].full}`);const c=Ve[xn[n.from]],l=Ve[xn[n.to]],h=a?o.length+1:n.carCount+1,u=Nn[n.locoKind],d=n.locoKind==="ep1m"?82:n.locoKind==="ed9m"?58:52,m=Math.abs(Gc(n.to)-Gc(n.from))/d;i.summary.innerHTML=`<span>${u.name} + ${h-1} ваг. · ${c.name} → ${l.name}</span><span><b>~${m<1?Math.round(m*60)+" мин":m.toFixed(1)+" ч"}</b> в пути</span>`,this.rebuildPreview()}getConfig(){const t=this.state,e=Ua(t.locoKind,t.carCount,t.carType),n=xn[t.from],s=xn[t.to]>=n?1:-1,a=this.el.number.value.replace(/^№\s*/,"").trim()||Nn[t.locoKind].full;return{mode:t.mode,locoKind:t.locoKind,livery:t.livery,cars:e,locoNumber:a,from:t.from,to:t.to,dir:s,season:t.season,weather:t.weather,hour:t.hour,quality:t.quality,timeScale:1}}}function vx(r){const t=r%10,e=r%100;return t===1&&e!==11?"вагон":t>=2&&t<=4&&(e<12||e>14)?"вагона":"вагонов"}const qh={};(function(){let r=0;for(let t=0;t<Ve.length;t++){if(t>0){const e=Ve[t-1],n=Ve[t],i=(e.lat-n.lat)*110.6,s=(e.lon-n.lon)*111.3*Math.cos((e.lat+n.lat)*.0087);r+=Math.hypot(s,i)*1.06}qh[Ve[t].id]=r}})();function Gc(r){return qh[r]||0}const gr="rzd3d.save.v2",Hc="rzd3d.settings.v1",ms=["cab","nose","side","chase","free"],Gi={low:1,medium:1.35,high:1.75,ultra:2},Mx={low:1900,medium:2700,high:3400,ultra:4200},Kn=()=>new Promise(r=>requestAnimationFrame(()=>r())),Vc=r=>new Promise(t=>setTimeout(t,r));function lt(r){return document.getElementById(r)}class Sx{constructor(){this.canvas=lt("view"),this.state="menu",this.world=null,this.paused=!1,this.camMode="cab",this.lookYaw=0,this.lookPitch=0,this.freeYaw=0,this.freePitch=.34,this.freeDist=52,this.joyX=0,this.joyY=0,this.keys=new Set,this.settings={volume:.8,quality:"medium",camSensitivity:1,timeScale:1},this._camPos=new N,this._camInit=!1,this._hudT=0,this._mapT=0,this._scheduleT=0,this._toastTimer=0,this._announceTimer=0,this._subtitleTimer=0,this._limitWarn=0,this._autosave=0,this._night=null,this._pointer=null,this._pointerMoved=0,this.loadSettings(),this.renderer=new xg({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.outputColorSpace=Ce,this.renderer.toneMapping=Hr,this.renderer.toneMappingExposure=1.14,this.renderer.shadowMap.enabled=!1,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,Gi[this.settings.quality]||1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.scene=new yo,this.scene.background=new St(659222),this.camera=new $e(64,window.innerWidth/window.innerHeight,.05,22e3),this.composer=new Jg(this.renderer),this.renderPass=new Qg(this.scene,this.camera),this.bloomPass=new Zi(new Ct(window.innerWidth,window.innerHeight),.24,.4,1.05),this.gradePass=new kh({uniforms:{tDiffuse:{value:null},uVignette:{value:.34},uSat:{value:1.07}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        uniform float uVignette, uSat;
        void main() {
          vec4 c = texture2D(tDiffuse, vUv);
          // gentle filmic contrast + cool shadows / warm highlights
          vec3 col = c.rgb;
          float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
          col = mix(vec3(lum), col, uSat);
          col *= mix(vec3(0.94, 0.99, 1.05), vec3(1.04, 1.01, 0.97), smoothstep(0.25, 0.9, lum));
          vec2 q = vUv - 0.5;
          float vig = smoothstep(0.95, 0.28, length(q) * 1.12);
          col *= mix(1.0, vig, uVignette);
          gl_FragColor = vec4(col, c.a);
        }`}),this.outputPass=new tx,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.gradePass),this.composer.addPass(this.outputPass),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,Gi[this.settings.quality]||1.5)),this.composer.setSize(window.innerWidth,window.innerHeight),this.audio=new px,this.audio.setVolume(this.settings.volume),this.menu=new _x(this),this.menu.state.quality=this.settings.quality,this.menu.el.quality&&(this.menu.el.quality.value=this.settings.quality),this.menu.resizePreview(window.innerWidth,window.innerHeight),this.bindGlobalInput(),this.bindHud(),this.bindMenuExtras(),this.updateMenuSaveInfo(),this.onResize(),this.clock=new bd,this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}loadSettings(){try{const t=localStorage.getItem(Hc);t&&Object.assign(this.settings,JSON.parse(t))}catch{}}saveSettings(){try{localStorage.setItem(Hc,JSON.stringify(this.settings))}catch{}}hasSave(){try{return!!localStorage.getItem(gr)}catch{return!1}}readSave(){try{const t=localStorage.getItem(gr);return t?JSON.parse(t):null}catch{return null}}updateMenuSaveInfo(){const t=lt("menu-save-info"),e=lt("btn-continue"),n=this.readSave();if(!n||!n.config){t&&(t.textContent="нет"),e&&e.classList.add("disabled");return}const i=hr[n.config.from],s=hr[n.config.to];if(t){const a=Number.isFinite(n.s)?` · ${ui(n.s)} км`:"";t.textContent=`${i?i.name:"—"} → ${s?s.name:"—"}${a}`}e&&e.classList.remove("disabled")}saveGame(t=!1){const e=this.world;if(!e||this.state!=="game")return!1;const n=e.player,i={version:2,savedAt:Date.now(),config:e.config,s:n.s,speed:n.speed,throttle:n.throttle,brake:n.brake,lightsOn:n.lightsOn,doors:n.doorsTarget,hours:e.hours,elapsedHours:e.elapsedHours,odometer:e.odometer,camMode:this.camMode,timeScale:this.settings.timeScale,finished:e.finished};try{return localStorage.setItem(gr,JSON.stringify(i)),this.updateMenuSaveInfo(),t||this.toast("Поездка сохранена"),!0}catch{return t||this.toast("Не удалось сохранить поездку"),!1}}clearSave(){try{localStorage.removeItem(gr)}catch{}this.updateMenuSaveInfo(),this.toast("Сохранение удалено")}continueGame(){const t=this.readSave();if(!t||!t.config){this.toastMenu("Сохранение не найдено");return}this.audio.resume(),this.startGame(t.config,t)}onResize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.composer&&(this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,Gi[this.settings.quality]||1.5)),this.composer.setSize(t,e)),this.menu&&this.menu.resizePreview(t,e)}loop(){requestAnimationFrame(this.loop);const t=Math.min(.05,this.clock.getDelta());if(this.state==="menu"||!this.world){this.menu&&this.menu.preview&&(this.menu.renderPreview(t),this.renderPass.scene=this.menu.preview.scene,this.renderPass.camera=this.menu.preview.camera,this.composer.render());return}try{this.updateGame(t),this.renderPass.scene=this.world.scene,this.renderPass.camera=this.camera,this.composer.render()}catch(e){console.error("Game loop error",e),this.toast("Ошибка рендеринга: "+(e&&e.message?e.message:e))}}async startGame(t,e=null){if(this.state==="loading")return;this.state="loading",this.paused=!1,this.audio.resume(),this.audio.setPaused(!1),this.audio.setCabin(!0),this.closePanels(),lt("finish-modal").classList.add("hidden"),this.menu.el.menu.classList.add("hidden"),lt("game").classList.add("hidden"),lt("loading").classList.remove("hidden"),this.setLoading(.02,"Формирование маршрута…");try{await this.initWorld(t,e)}catch(s){console.error("Failed to start game",s),this.setLoading(.02,"Ошибка запуска: "+(s&&s.message?s.message:s)),await Vc(2200),this.state="menu",lt("loading").classList.add("hidden"),this.menu.el.menu.classList.remove("hidden"),this.world=null;return}this.state="game",this.paused=!1,lt("loading").classList.add("hidden"),lt("game").classList.remove("hidden"),lt("finish-modal").classList.add("hidden"),this._camInit=!1,this.lookYaw=0,this.lookPitch=0,this.camMode==="cab"&&this.showCabHint(),this.toast(`${wr[t.mode]?.name||"ПОЕЗДКА"} · ${Nn[t.locoKind]?.name||""}`);const n=hr[t.from],i=hr[t.to];n&&i&&(this.showAnnounce(`Маршрут ${n.name} → ${i.name}. Отправление готово.`,5200),this.audio.speak(`Поезд ${Nn[t.locoKind]?.name||""} следует по маршруту ${n.name} — ${i.name}`)),this.audio.setPaused(!1),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,Gi[t.quality]||1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,Gi[t.quality]||1.5)),this.composer.setSize(window.innerWidth,window.innerHeight)}setLoading(t,e){const n=lt("loader-fill"),i=lt("loader-text");n&&(n.style.width=Math.round(It(t,0,1)*100)+"%"),i&&e&&(i.textContent=e)}async initWorld(t,e){this.disposeWorld();const n=t.quality||"medium";this.setLoading(.05,"Построение магистрали…"),await Kn();const i=new Cg;this.setLoading(.2,"Создание неба и погоды…"),await Kn();const s=new yo;s.background=new St(659222);const a=new qg(s,this.renderer,n,t.season,t.weather,t.hour),o=new Dg(s,i,n,t.season);o.maxBuilds=n==="low"||n==="medium"?1:2,this.setLoading(.34,"Прокладка рельсов…"),await Kn();const c=new Hg(s,i,o,n),l=new Xg(s,i,o,n);this.setLoading(.48,"Формирование состава…"),await Kn();const h=new fx(s,i,{quality:n,audio:this.audio,onHorn:b=>{b&&b.kind!=="freight"&&this.audio.farHorn(b.train.locoKind,.14)}}),u=xn[t.from]??0,d=xn[t.to]??i.stations.length-1,f=i.stations[u]||i.stations[0],m=i.stations[d]||i.stations[i.stations.length-1],_=t.dir||(d>=u?1:-1),g=Number.isFinite(e?.s)?e.s:It(f.s+_*40,10,i.totalLength-10),p=new Xh(i,{locoKind:t.locoKind,livery:t.livery,cars:t.cars,dir:_,s:g},{isPlayer:!0,side:1,lightsOn:!0});p.dir=_,p.s=g,s.add(p.group),this.setLoading(.6,"Загрузка окружения…"),await Kn();const v={scene:s,line:i,terrain:o,track:c,stations:l,traffic:h,sky:a,player:p,config:t,fromSt:f,toSt:m,toS:m.s,startS:g,dir:_,startHour:t.hour,hours:t.hour,elapsedHours:0,odometer:0,finished:!1,lastDwell:0,stationsPassed:0};this.world=v,this.camMode=e?.camMode&&ms.includes(e.camMode)?e.camMode:"cab",this.settings.timeScale=e?.timeScale||t.timeScale||this.settings.timeScale||1;const T=lt("time-scale-select");T&&(T.value=String(this.settings.timeScale)),c.getAspect=b=>h.getAspect(b,p.dir),e&&(p.s=It(e.s,5,i.totalLength-5),p.speed=e.speed||0,p.throttle=It(e.throttle||0,0,1),p.brake=It(e.brake||0,0,1),p.brakeApplied=p.brake,p.lightsOn=e.lightsOn!==!1,p.doorsTarget=e.doors||0,p.doorsOpen=p.doorsTarget,v.hours=Number.isFinite(e.hours)?e.hours:t.hour,v.elapsedHours=e.elapsedHours||0,v.odometer=e.odometer||0,v.finished=!!e.finished,v.startS=e.startS??g);const S=p.headPosition(new N);p.updateVisual(.016,0,a.isNight),p.group.updateMatrixWorld(!0),this.setLoading(.72,"Подготовка рельефа…"),await Kn(),o.update(S.x,S.z,!0),c.rebuildFurniture(p.s),c.update(p.s,.016),this.setLoading(.86,"Расстановка станций…"),await Kn(),l.update(p.s,.016,null),l.setNight(a.isNight),this._night=a.isNight,this.setLoading(.93,"Расчёт расписания…"),await Kn(),this.buildSchedule(),this.computeMapBounds(),this.updateCamera(.016),a.update(.016,this.camera.position),this._lastHud=0,this._autosave=0,this.currentStationId=null,this.dwellEnd=0,this._dwellAnnounced=!1,this._limitWarn=0,this.updateHud(.016,!0),this.setLoading(1,"Готово"),await Vc(260)}disposeWorld(){const t=this.world;if(t){try{for(const e of t.traffic.ais.slice())t.traffic._removeAI(e)}catch{}try{t.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose&&e.dispose()})}catch{}this.world=null}}buildSchedule(){const t=this.world,e=xn[t.config.from]??0,n=xn[t.config.to]??t.line.stations.length-1,i=t.dir,s=t.player.locoKind==="ep1m"?82:t.player.locoKind==="ed9m"?58:54,a=[];let o=t.startHour*3600,c=t.fromSt.s;for(let l=e;;l+=i){const h=t.line.stations[l];if(!h)break;const u=Math.abs(h.s-c);a.length&&(o+=u/(s/3.6));const d=(h.def.dwell||1)*60;if(a.push({station:h,arr:o,dep:o+(a.length?d:0),dwell:d}),o+=a.length?d:0,c=h.s,l===n||l<0||l>=t.line.stations.length)break}this.schedule=a}computeMapBounds(){const t=this.world,e=t.line;let n=1/0,i=-1/0,s=1/0,a=-1/0;for(let o=0;o<e.n;o+=12)e.px[o]<n&&(n=e.px[o]),e.px[o]>i&&(i=e.px[o]),e.pz[o]<s&&(s=e.pz[o]),e.pz[o]>a&&(a=e.pz[o]);t.mapBounds={minX:n,maxX:i,minZ:s,maxZ:a}}updateGame(t){const e=this.world;if(e){if(!this.paused){this.applyKeyInput(t);const n=e.player,i=e.line.sample(n.s,{}),s=e.line.gradeAt(n.s);n.updatePhysics(t,s,i.curv),(n.s<=.6&&n.speed<0||n.s>=e.line.totalLength-.6&&n.speed>0)&&(n.speed=0),e.elapsedHours+=t*this.settings.timeScale/3600,e.hours=e.startHour+e.elapsedHours,e.odometer+=Math.abs(n.speed)*t,n.updateVisual(t,e.elapsedHours*3600,e.sky.isNight),n.group.updateMatrixWorld(!0),e.traffic.update(t,n.s,n.dir,n,e.elapsedHours*3600);for(const c of e.traffic.ais)c.train.updateVisual(t,e.elapsedHours*3600,e.sky.isNight);const a=n.headPosition(new N);e.terrain.update(a.x,a.z),e.track.update(n.s,t);const o=this.boardingStation?this.boardingStation.def.id:null;e.stations.update(n.s,t,o),e.sky.isNight!==this._night&&(this._night=e.sky.isNight,e.stations.setNight(this._night)),this.updateStationLogic(t),this.checkCompletion(),this._autosave+=t,this._autosave>30&&(this._autosave=0,this.saveGame(!0))}this.updateCamera(t),e.sky.update(t,this.camera.position),this.updateAudio(t),this.updateHud(t),this._scheduleT>0&&(this._scheduleT-=t,this._scheduleT<=0&&!lt("schedule-panel").classList.contains("hidden")&&this.renderSchedule())}}applyKeyInput(t){const e=this.world;if(!e)return;const n=e.player,i=this.keys,s=i.has("ShiftLeft")||i.has("ShiftRight")?1.15:.55;(i.has("KeyW")||i.has("ArrowUp"))&&(n.throttle=It(n.throttle+t*s,0,1)),(i.has("KeyQ")||i.has("ArrowDown"))&&(n.throttle=It(n.throttle-t*.7,0,1)),i.has("KeyS")&&(n.brake=It(n.brake+t*.7,0,1)),i.has("KeyZ")&&(n.brake=It(n.brake-t*.7,0,1)),i.has("Space")&&(n.brake=1)}bindGlobalInput(){this.raycaster=new Sd;const t=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"]),e=s=>s&&(s.tagName==="INPUT"||s.tagName==="SELECT"||s.tagName==="TEXTAREA");window.addEventListener("keydown",s=>{if(t.has(s.code)&&s.preventDefault(),!(e(s.target)&&s.code!=="Tab")){if(this.state!=="game"){s.code==="Escape"&&this.closePanels();return}this.keys.add(s.code),!s.repeat&&this.handleActionKey(s.code)}}),window.addEventListener("keyup",s=>{this.keys.delete(s.code),s.code==="KeyH"&&this.hornStop()}),window.addEventListener("blur",()=>{this.keys.clear(),this.hornStop()}),this.canvas.addEventListener("pointerdown",s=>{if(this.state==="game"){this._pointer={x:s.clientX,y:s.clientY,id:s.pointerId},this._pointerMoved=0;try{this.canvas.setPointerCapture(s.pointerId)}catch{}}}),window.addEventListener("pointermove",s=>{if(!this._pointer){this.camMode==="cab"&&this.state==="game"&&this.updateCabTooltip(s);return}const a=s.clientX-this._pointer.x,o=s.clientY-this._pointer.y;this._pointerMoved+=Math.abs(a)+Math.abs(o),this._pointer.x=s.clientX,this._pointer.y=s.clientY;const c=this.settings.camSensitivity||1;this.camMode==="free"?(this.freeYaw-=a*.004*c,this.freePitch=It(this.freePitch+o*.003*c,.04,1.4)):(this.lookYaw=It(this.lookYaw-a*.0035*c,-1.45,1.45),this.lookPitch=It(this.lookPitch-o*.0025*c,-.55,.55)),this.camMode==="cab"&&this.updateCabTooltip(s)}),window.addEventListener("pointerup",s=>{if(!this._pointer)return;const a=this._pointerMoved<7;this._pointer=null,a&&this.camMode==="cab"&&this.state==="game"&&this.handleCabClick(s);const o=lt("cab-tooltip");o&&o.classList.remove("show")}),this.canvas.addEventListener("wheel",s=>{this.state==="game"&&this.camMode==="free"&&(s.preventDefault(),this.freeDist=It(this.freeDist*Math.exp(s.deltaY*.0012),12,320))},{passive:!1});const n=lt("touch-joystick"),i=lt("stick");if(n&&i){let s=null;const a=c=>{const l=n.getBoundingClientRect();let h=c.clientX-(l.left+l.width/2),u=c.clientY-(l.top+l.height/2);const d=l.width*.32,f=Math.hypot(h,u);f>d&&(h=h/f*d,u=u/f*d),this.joyX=h/d,this.joyY=u/d,i.style.transform=`translate(${h}px, ${u}px)`},o=()=>{s=null,this.joyX=0,this.joyY=0,i.style.transform=""};n.addEventListener("pointerdown",c=>{c.stopPropagation(),s=c.pointerId;try{n.setPointerCapture(c.pointerId)}catch{}a(c)}),n.addEventListener("pointermove",c=>{s===c.pointerId&&a(c)}),n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o)}window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.onResize(),200)),window.addEventListener("pointerdown",()=>this.audio.resume(),{once:!0})}handleActionKey(t){switch(t){case"KeyC":this.cycleCamera();break;case"KeyH":this.hornStart();break;case"KeyL":this.toggleLights();break;case"KeyN":this.toggleWipers();break;case"KeyT":this.toggleDoors();break;case"KeyM":this.togglePanel("map-panel");break;case"Tab":this.togglePanel("schedule-panel");break;case"KeyP":case"Escape":this.togglePanel("pause-panel");break;case"KeyA":this.setDirection(-1);break;case"KeyD":this.setDirection(1);break;case"KeyB":case"Space":this.playerEmergencyBrake();break}}setDirection(t){const e=this.world;if(e){if(Math.abs(e.player.speed)>.6){this.toast("Реверс возможен только на стоянке");return}e.player.dir!==t&&(e.player.dir=t,e.player.reverser=t,e.dir=t,e.player.speed=0,this.toast(t>0?"Реверс: вперёд":"Реверс: назад"),this.audio.relay())}}playerEmergencyBrake(){const t=this.world;t&&(t.player.brake=1,t.player.throttle=0,this.toast("Экстренное торможение"),this.audio.relay())}cycleCamera(){const t=ms.indexOf(this.camMode);this.setCameraMode(ms[(t+1)%ms.length])}setCameraMode(t){if(!ms.includes(t))return;if(this.camMode=t,this.lookYaw=0,this.lookPitch=0,this._camInit=!1,t==="cab")this.showCabHint();else{const i=lt("interact-hint");i&&i.classList.remove("show"),clearTimeout(this._cabHintTimer)}const e=this.world;t==="free"&&e&&(this.freeYaw=e.player.getHeading()+Math.PI);const n={cab:"Кабина",nose:"Локомотив",side:"Сбоку",chase:"Снаружи",free:"Свободная камера"};this.toast("Камера: "+n[t]);for(const i of document.querySelectorAll("#cam-modes button"))i.classList.toggle("active",i.dataset.cam===t);this.audio.setCabin(t==="cab")}toggleLights(){const t=this.world;if(!t)return;const e=t.player;e.lightsOn=!e.lightsOn,e._lightsDirty=!0,e._lightsNight=null,e.cab&&e.cab.setButton("lights",e.lightsOn),lt("btn-lights").classList.toggle("on",e.lightsOn),this.audio.relay(),this.toast(e.lightsOn?"Прожектор включён":"Прожектор выключен")}toggleWipers(){const t=this.world;t&&(this.wipersOn=!this.wipersOn,t.player.cab?.setWipers(this.wipersOn),t.player.cab?.setButton("wipers",this.wipersOn),lt("btn-wipers").classList.toggle("on",this.wipersOn),this.toast(this.wipersOn?"Стеклоочистители включены":"Стеклоочистители выключены"))}toggleDoors(){const t=this.world;if(!t)return;const e=t.player,n=t.line.stationAtS(e.s,220);if(e.doorsTarget<.5){if(!n||Math.abs(n.s-e.s)>210||Math.abs(e.speed)>.4){this.toast("Двери открываются только на стоянке у платформы");return}e.setDoors(!0),this.audio.chime(),this.showSubtitle("Двери открыты. Посадка пассажиров.")}else e.setDoors(!1),this.showSubtitle("Двери закрыты. Поезд готов к отправлению.");lt("btn-doors").classList.toggle("on",e.doorsTarget>.5)}hornStart(){this.world&&(this.audio.startHorn(this.world.player.locoKind),lt("btn-horn").classList.add("on"))}hornStop(){this.audio.stopHorn();const t=lt("btn-horn");t&&t.classList.remove("on")}updateCamera(t){const e=this.world;if(!e)return;const n=e.player;n.group.updateMatrixWorld(!0);const i=n.locoGroup.userData,s=this.camMode==="cab";i.bodyMesh&&(i.bodyMesh.visible=!s),i.glassMesh&&(i.glassMesh.visible=!s),i.decals&&(i.decals.visible=!s);const a=n.headPosition(new N),o=n.getHeading(),c=new N(Math.sin(o),0,Math.cos(o)),l=new N(Math.cos(o),0,-Math.sin(o)),h=Math.abs(n.speed),u=performance.now()*.001,d=this.settings.camSensitivity||1;(this.joyX||this.joyY)&&(this.camMode==="free"?(this.freeYaw-=this.joyX*t*1.8*d,this.freePitch=It(this.freePitch-this.joyY*t*1.1*d,.04,1.4)):(this.lookYaw=It(this.lookYaw-this.joyX*t*1.5*d,-1.45,1.45),this.lookPitch=It(this.lookPitch-this.joyY*t*1*d,-.55,.55)));let f=62;const m=this.camera.aspect||1,_=m<1?It(.62/m,1,1.38):1;if(this.camMode==="cab"){const g=n.getCabEye(new N),p=Math.min(1,h/34);g.x+=Math.sin(u*4.3)*.0022*p,g.y+=Math.sin(u*7.1)*.0018*p,this.camera.position.copy(g);const v=o+Math.PI+this.lookYaw,T=-.035+this.lookPitch+Math.sin(u*3.1)*.0014*p;this.camera.rotation.set(T,v,Math.sin(u*2.3)*.0016*p,"YXZ"),f=70*_}else if(this.camMode==="nose")this.camera.position.copy(a).addScaledVector(c,1.3).add(new N(0,4.1,0)),this.camera.up.set(0,1,0),this.camera.lookAt(a.clone().addScaledVector(c,240).add(new N(0,3.1,0))),this.camera.rotateY(this.lookYaw),this.camera.rotateX(this.lookPitch),f=64*_;else{let g;const p=a.clone().add(new N(0,2.6,0));if(this.camMode==="chase")g=a.clone().addScaledVector(c,36).addScaledVector(l,15).add(new N(0,10,0)),p.addScaledVector(c,-3),p.y=a.y+2.2;else if(this.camMode==="side")g=a.clone().addScaledVector(c,-10).addScaledVector(l,15).add(new N(0,6.5,0)),p.addScaledVector(c,-6);else{const v=Math.cos(this.freePitch);g=a.clone().add(new N(Math.sin(this.freeYaw)*v,Math.sin(this.freePitch),Math.cos(this.freeYaw)*v).multiplyScalar(this.freeDist)).add(new N(0,2.4,0)),p.addScaledVector(c,-this.freeDist*.25)}this._camInit||this._camPos.copy(g),this._camPos.lerp(g,1-Math.exp(-t*5.5)),this.camera.position.copy(this._camPos),this.camera.up.set(0,1,0),this.camera.lookAt(p),f=52*_}this._camInit=!0,Math.abs(this.camera.fov-f)>.1&&(this.camera.fov=f,this.camera.updateProjectionMatrix())}showCabHint(){const t=lt("interact-hint");t&&(t.classList.add("show"),clearTimeout(this._cabHintTimer),this._cabHintTimer=setTimeout(()=>t.classList.remove("show"),6500))}updateCabTooltip(t){const e=this.world,n=lt("cab-tooltip");if(!e||!e.player.cab||!n)return;const i=this.canvas.getBoundingClientRect(),s=new Ct((t.clientX-i.left)/i.width*2-1,-((t.clientY-i.top)/i.height)*2+1);this.raycaster.setFromCamera(s,this.camera);const a=this.raycaster.intersectObjects(e.player.cab.interactables,!0);a.length&&a[0].object.userData.interactive?(n.textContent=a[0].object.userData.interactive.name,n.style.left=t.clientX+"px",n.style.top=t.clientY+"px",n.classList.add("show")):n.classList.remove("show")}handleCabClick(t){const e=this.world;if(!e||!e.player.cab)return;const n=this.canvas.getBoundingClientRect(),i=new Ct((t.clientX-n.left)/n.width*2-1,-((t.clientY-n.top)/n.height)*2+1);this.raycaster.setFromCamera(i,this.camera);const s=this.raycaster.intersectObjects(e.player.cab.interactables,!0);if(!s.length)return;const a=s[0].object.userData.interactive?.action;a&&this.cabAction(a)}cabAction(t){const e=this.world;if(!e)return;const n=e.player,i=n.cab;switch(t){case"throttle":n.throttle=n.throttle>=.99?0:It(n.throttle+.25,0,1),i?.setThrottle(n.throttle),this.audio.relay();break;case"brake":n.brake=n.brake>=.99?0:It(n.brake+.25,0,1),i?.setBrake(n.brake),this.audio.relay();break;case"reverser":this.setDirection(n.dir>0?-1:1),i?.setReverser(n.dir);break;case"lights":this.toggleLights();break;case"horn":this.hornStart(),setTimeout(()=>this.hornStop(),700);break;case"wipers":this.toggleWipers();break;case"pantograph":{const s=n.pantograph>.5?0:1;n.setPantograph(s),i?.setButton("pantograph",s>.5),this.audio.relay(),this.toast(s>.5?"Пантограф поднят":"Пантограф опущен");break}case"cablight":i&&(i.setCabLight(!i.cabLightOn),this.toast(i.cabLightOn?"Свет кабины включён":"Свет кабины выключен"));break;case"radio":this.audio.radio(),i?.setButton("radio",!0),setTimeout(()=>i?.setButton("radio",!1),900);break}}updateStationLogic(t){const e=this.world,n=e.player,i=e.line.stationAtS(n.s,260),s=Math.abs(n.speed)<.35;this.boardingStation=s&&i&&Math.abs(i.s-n.s)<175?i:null,i&&Math.abs(i.s-n.s)<260?this.currentStationId!==i.def.id&&(this.currentStationId=i.def.id,this.onStationEnter(i)):i||(this.currentStationId=null);const a=e.line.speedLimitAt(n.s);Math.abs(n.speed)*3.6>a+4&&!this.paused&&(this._limitWarn-=t,this._limitWarn<=0&&(this._limitWarn=9,this.toast(`Превышение скорости: ${Math.round(Math.abs(n.speed)*3.6)} км/ч при ограничении ${a} км/ч`))),this.boardingStation&&this.dwellEnd>0&&e.hours>=this.dwellEnd&&!this._dwellAnnounced&&(this._dwellAnnounced=!0,this.showAnnounce(`Стоянка на станции ${this.boardingStation.def.name} завершена. Можно отправляться.`,4200),this.audio.chime()),Math.abs(n.speed)>1.5&&(this._dwellAnnounced=!1)}onStationEnter(t){const e=this.world;this.dwellEnd=e.hours+(t.def.dwell||1)/60,this._dwellAnnounced=!1,e.stationsPassed++,this.audio.chime();let n=t.def.tier===1?"Конечная станция маршрута":t.def.tier===2?"Крупный узел":"Станция";t.def.id===e.fromSt.def.id?n="Начальная станция маршрута":t.def.id===e.toSt.def.id&&(n="Конечная станция маршрута"),this.showAnnounce(`${t.def.name}. ${n}. Стоянка ${t.def.dwell||1} мин.`,6e3),this.audio.speak(`Станция ${t.def.name}. Стоянка ${t.def.dwell||1} минут`),this._scheduleT=.5,this.schedulePanelOpen()||this.renderSchedule()}checkCompletion(){const t=this.world;if(t.finished||t.config.from===t.config.to||Math.abs(t.player.s-t.startS)<300)return;const n=t.dir*(t.player.s-t.toS);n>=-2.5&&(Math.abs(t.player.speed)<1.6||n>140)&&this.finishTrip()}finishTrip(){const t=this.world;if(!t||t.finished)return;t.finished=!0,this.paused=!0,this.audio.setPaused(!0),this.saveGame(!0);const e=t.odometer/1e3,n=t.elapsedHours,i=n>.002?e/n:0;lt("finish-title").textContent=`${t.fromSt.def.name.toUpperCase()} — ${t.toSt.def.name.toUpperCase()}`,lt("finish-text").textContent=`Поезд ${t.player.locoDef.name} прибыл на станцию ${t.toSt.def.name}. Рейс выполнен.`,lt("finish-stats").innerHTML=`
      <div><b>${ui(t.odometer)} км</b><span>Пройдено</span></div>
      <div><b>${Wc(n)}</b><span>В пути</span></div>
      <div><b>${Math.round(i)} км/ч</b><span>Средняя скорость</span></div>
      <div><b>${t.stationsPassed}</b><span>Станций</span></div>`,lt("finish-modal").classList.remove("hidden"),this.showAnnounce("Рейс завершён. Поезд прибыл на конечную станцию.",6e3),this.audio.chime()}finishContinue(){const t=this.world;lt("finish-modal").classList.add("hidden"),this.paused=!1,this.audio.setPaused(!1),t&&(t.finished=!0,this.toast("Свободное движение после прибытия"))}updateAudio(t){const e=this.world;if(!e)return;const n=e.player,i=e.traffic.nearestTrainInfo(n.s,n.dir),s=e.line.sample(n.s,{});this.audio.update(t,{running:!this.paused&&!e.finished,speed:n.speed,throttle:n.throttle,brake:n.brakeApplied,curvature:s.curv,bridge:e.line.bridges.some(a=>Math.abs(a.s-n.s)<a.width),rain:e.sky.weather.rain||0,snow:e.sky.weather.snow||0,wind:e.sky.weather.wind||0,nearestTrainDist:i?i.dist:null,nearestRel:i?i.rel:0,wipers:!!this.wipersOn})}updateHud(t,e=!1){const n=this.world;if(!n||(this._hudT+=t,!e&&this._hudT<.1))return;const i=this._hudT;this._hudT=0;const s=n.player,a=Math.abs(s.speed)*3.6,o=n.line.speedLimitAt(s.s),c=n.traffic.getAspect(s.s,s.dir);lt("speed-value").textContent=String(Math.round(a));const l=lt("speed-limit");l.textContent=String(o),l.classList.toggle("over",a>o+2);let h="СТОЯНКА";a>1&&(h=s.brakeApplied>.06?"ТОРМОЖЕНИЕ":s.throttle>.03?"ТЯГА":"ВЫБЕГ"),a>o+2&&(h="ПРЕВЫШЕНИЕ"),lt("speed-state").textContent=h;const u=document.querySelectorAll(".signal-lights i");u.length===3&&(u[0].classList.toggle("on",c==="red"),u[1].classList.toggle("on",c==="yellow"),u[2].classList.toggle("on",c==="green")),lt("signal-label").textContent=c==="red"?"КРАСНЫЙ":c==="yellow"?"ЖЁЛТЫЙ":"ЗЕЛЁНЫЙ";const d=n.fromSt.s,f=n.toSt.s-d;lt("route-from").textContent=n.fromSt.def.name,lt("route-to").textContent=n.toSt.def.name;const m=It(f!==0?(s.s-d)/f:s.s/n.line.totalLength,0,1);lt("route-progress").style.width=(m*100).toFixed(2)+"%",lt("route-marker").style.left=(m*100).toFixed(2)+"%";const _=Math.abs(f)||n.line.totalLength;lt("route-km").textContent=`${ui(It(Math.abs(s.s-d),0,_))} / ${ui(_)} км`;const g=Math.abs(n.toS-s.s),p=n.line.stationIndexAhead(s.s,s.dir)||n.toSt,v=n.player.locoKind==="ep1m"?82:n.player.locoKind==="ed9m"?58:54;lt("route-eta").textContent=g<300?"ПРИБЫТИЕ":`~${Wc(g/(v/3.6)/3600)}`,lt("clock-time").textContent=ds(n.hours%24);const T=Math.floor(n.hours/24),S=new Date(2026,11,19+T);lt("clock-date").textContent=`${S.getDate()} ${Eg[S.getMonth()]}`;const b=n.sky.getWeatherInfo();lt("weather-icon").textContent=b.icon,lt("weather-temp").textContent=b.temp;const E=wr[n.config.mode]||wr.free;lt("objective-title").textContent=E.name;let x=`Следуйте по маршруту ${n.fromSt.def.name} — ${n.toSt.def.name}`;p&&(x=`Следующая остановка: ${p.def.name} · ${fs(Math.abs(p.s-s.s))}`),n.config.mode==="freight"&&(x=`Доставить состав: ${n.toSt.def.name} · ${fs(g)}`),n.config.mode==="suburban"&&(x=`Пригородный рейс · ${p?p.def.name:n.toSt.def.name}`),lt("objective-text").textContent=x;const M=lt("next-stop");if(this.boardingStation&&a<1.2){const A=Math.max(0,(this.dwellEnd-n.hours)*60);M.innerHTML=`СТОЯНКА · <b>${this.boardingStation.def.name}</b> · ${Math.ceil(A)} МИН`}else p&&(M.innerHTML=`СЛЕДУЮЩАЯ · <b>${p.def.name}</b> · ${fs(Math.abs(p.s-s.s))}`);lt("throttle-fill").style.height=(s.throttle*100).toFixed(1)+"%",lt("throttle-knob").style.bottom=(s.throttle*100).toFixed(1)+"%",lt("throttle-value").textContent=String(Math.round(s.throttle*100)),lt("brake-fill").style.height=(s.brake*100).toFixed(1)+"%",lt("brake-knob").style.bottom=(s.brake*100).toFixed(1)+"%",lt("brake-value").textContent=String(Math.round(s.brake*100)),lt("btn-lights").classList.toggle("on",s.lightsOn),lt("btn-doors").classList.toggle("on",s.doorsTarget>.5),lt("btn-wipers").classList.toggle("on",!!this.wipersOn),s.cab&&(s.cab.setThrottle(s.throttle),s.cab.setBrake(s.brake),s.cab.setReverser(s.dir),s.cab.update({speed:a,brakePipe:5+s.brakeApplied*3.6,mainRes:8.6,current:s.throttle*1100,voltage:3e3,motorVoltage:s.throttle*1900,next:p?p.def.name:"—",dist:p?fs(Math.abs(p.s-s.s)):"—",signal:c,throttle:s.throttle,brake:s.brake,clock:ds(n.hours%24),km:ui(s.s)+" км",loco:s.locoDef.name},i))}schedulePanelOpen(){return!lt("schedule-panel").classList.contains("hidden")}closePanels(){for(const t of["map-panel","schedule-panel","pause-panel","settings-panel"]){const e=lt(t);e&&e.classList.add("hidden")}this.paused=!1,this.audio.setPaused(!1)}togglePanel(t){const e=lt(t);if(!e)return;const n=e.classList.contains("hidden");if(this.closePanels(),!!n){if(e.classList.remove("hidden"),(t==="pause-panel"||t==="settings-panel")&&(this.paused=!0,this.audio.setPaused(!0),this.audio.stopHorn()),t==="map-panel"){this.drawMap();const i=lt("map-info");i&&(i.textContent="Нажмите на станцию, чтобы увидеть информацию")}t==="schedule-panel"&&this.renderSchedule()}}renderSchedule(){const t=this.world,e=lt("schedule-list");if(!t||!e||!this.schedule)return;let n=-1;for(let s=0;s<this.schedule.length;s++)if(t.dir*(t.player.s-this.schedule[s].station.s)<0){n=s;break}const i=t.hours*3600;e.innerHTML=this.schedule.map((s,a)=>{const o=t.dir*(t.player.s-s.station.s)>0,c=!o&&i>s.arr+90,l=["schedule-row"];o&&l.push("passed"),a===n&&l.push("next");const h=Math.round(s.dwell/60);return`<div class="${l.join(" ")}">
        <div class="st-name"><i></i><b>${s.station.def.name}</b></div>
        <span class="${c?"late":""}">${ds(s.arr/3600)}</span>
        <span>${ds(s.dep/3600)}</span>
        <span>${h?h+" мин":"—"}</span>
      </div>`}).join("")}drawMap(){const t=this.world,e=lt("map-canvas");if(!t||!e||!t.mapBounds)return;const n=e.getBoundingClientRect();if(n.width<10||n.height<10)return;const i=Math.min(window.devicePixelRatio||1,2);(e.width!==Math.round(n.width*i)||e.height!==Math.round(n.height*i))&&(e.width=Math.round(n.width*i),e.height=Math.round(n.height*i));const s=e.getContext("2d");s.setTransform(i,0,0,i,0,0);const a=n.width,o=n.height;s.clearRect(0,0,a,o),s.fillStyle="#070b10",s.fillRect(0,0,a,o);const c=t.mapBounds,l=28,h=Math.max(1,c.maxX-c.minX),u=Math.max(1,c.maxZ-c.minZ),d=Math.min((a-l*2)/h,(o-l*2)/u),f=(a-h*d)/2-c.minX*d,m=(o-u*d)/2-c.minZ*d,_=A=>f+A*d,g=A=>m+A*d;this._mapTransform={scale:d,ox:f,oy:m},s.strokeStyle="rgba(255,255,255,0.035)",s.lineWidth=1;for(let A=0;A<a;A+=42)s.beginPath(),s.moveTo(A,0),s.lineTo(A,o),s.stroke();for(let A=0;A<o;A+=42)s.beginPath(),s.moveTo(0,A),s.lineTo(a,A),s.stroke();const p=t.line;s.lineWidth=2.2,s.strokeStyle="#566575",s.beginPath();for(let A=0;A<p.n;A+=10){const C=_(p.px[A]),P=g(p.pz[A]);A===0?s.moveTo(C,P):s.lineTo(C,P)}s.stroke();const v=p.indexAtS(t.startS),T=p.indexAtS(t.player.s),S=Math.min(v,T),b=Math.max(v,T);s.strokeStyle="#e0364a",s.lineWidth=2.6,s.beginPath();for(let A=S;A<=b;A+=6){const C=_(p.px[A]),P=g(p.pz[A]);A===S?s.moveTo(C,P):s.lineTo(C,P)}s.stroke();for(const A of p.stations){const C=_(A.x),P=g(A.z),I=A.def.tier===1?4.6:A.def.tier===2?3.4:2.2;s.beginPath(),s.arc(C,P,I,0,Math.PI*2),s.fillStyle="#f4c65a",s.fill(),A.def.tier<=2&&(s.fillStyle="rgba(220,228,236,0.82)",s.font="9px Inter, Arial, sans-serif",s.textAlign="left",s.fillText(A.def.name,C+7,P+3))}for(const A of t.traffic.ais){const C=p.sample(A.train.s,{});s.beginPath(),s.arc(_(C.x),g(C.z),2.6,0,Math.PI*2),s.fillStyle="#5aa9ff",s.fill()}const E=p.sample(t.player.s,{}),x=_(E.x),M=g(E.z);s.beginPath(),s.arc(x,M,8,0,Math.PI*2),s.fillStyle="rgba(255,59,59,0.22)",s.fill(),s.beginPath(),s.arc(x,M,4.2,0,Math.PI*2),s.fillStyle="#ff3b3b",s.fill()}bindMapClick(){const t=lt("map-canvas");t&&t.addEventListener("pointerdown",e=>{const n=this.world;if(!n||!this._mapTransform)return;const i=t.getBoundingClientRect(),s=e.clientX-i.left,a=e.clientY-i.top,o=this._mapTransform;let c=null,l=22;for(const h of n.line.stations){const u=o.ox+h.x*o.scale,d=o.oy+h.z*o.scale,f=Math.hypot(u-s,d-a);f<l&&(l=f,c=h)}if(c){const h=lt("map-info"),u=Math.abs(c.s-n.player.s);h.innerHTML=`<b>${c.def.name}</b> · ${c.def.region} · ${ui(c.s)} км от Мурманска · ${fs(u)} от поезда<br><span style="color:#8d97a4">${c.def.desc}</span>`}})}bindHud(){const t=(o,c,l)=>{const h=lt(o);h&&h.addEventListener(c,l)};t("btn-map","click",()=>this.togglePanel("map-panel")),t("btn-schedule","click",()=>this.togglePanel("schedule-panel")),t("btn-pause","click",()=>this.togglePanel("pause-panel")),t("btn-resume","click",()=>this.closePanels()),t("btn-save","click",()=>{this.saveGame(!1);const o=lt("pause-info");o&&(o.textContent=`Сохранено · ${ui(this.world?.player.s||0)} км · ${ds((this.world?.hours||0)%24)}`)}),t("btn-settings","click",()=>this.togglePanel("settings-panel")),t("btn-quit","click",()=>{this.saveGame(!0),this.toMenu()}),t("btn-cam","click",()=>this.cycleCamera());for(const o of document.querySelectorAll("#cam-modes button"))o.addEventListener("click",()=>this.setCameraMode(o.dataset.cam));const e=lt("btn-horn");e&&(e.addEventListener("pointerdown",o=>{o.stopPropagation(),this.hornStart()}),e.addEventListener("pointerup",()=>this.hornStop()),e.addEventListener("pointerleave",()=>this.hornStop()),e.addEventListener("pointercancel",()=>this.hornStop())),t("btn-lights","click",()=>this.toggleLights()),t("btn-wipers","click",()=>this.toggleWipers()),t("btn-doors","click",()=>this.toggleDoors()),t("btn-finish-menu","click",()=>this.toMenu()),t("btn-finish-continue","click",()=>this.finishContinue());for(const o of document.querySelectorAll("[data-close]"))o.addEventListener("click",()=>this.closePanels());t("time-scale-select","change",o=>{this.settings.timeScale=Number(o.target.value)||1,this.saveSettings(),this.toast(`Скорость времени ×${this.settings.timeScale}`)}),t("game-quality-select","change",o=>{this.settings.quality=o.target.value,this.saveSettings(),this.applyQuality(),this.toast("Графика: "+o.target.value)}),t("cam-sensitivity","input",o=>{this.settings.camSensitivity=Number(o.target.value)||1,this.saveSettings()}),t("volume-range","input",o=>{this.settings.volume=Number(o.target.value),this.audio.setVolume(this.settings.volume),this.saveSettings()}),t("btn-reset-layout","click",()=>{this.lookYaw=0,this.lookPitch=0,this.freePitch=.34,this.freeDist=52,this.toast("Расположение камеры и кнопок сброшено")});const n=lt("cam-sensitivity");n&&(n.value=String(this.settings.camSensitivity));const i=lt("volume-range");i&&(i.value=String(this.settings.volume));const s=lt("game-quality-select");s&&(s.value=this.settings.quality);const a=(o,c)=>{const l=document.querySelector(`#${o} .lever-track`);if(!l)return;let h=!1;const u=f=>{const m=l.getBoundingClientRect(),_=It(1-(f.clientY-m.top)/m.height,0,1);c(_)};l.addEventListener("pointerdown",f=>{f.stopPropagation(),h=!0;try{l.setPointerCapture(f.pointerId)}catch{}u(f)}),l.addEventListener("pointermove",f=>{h&&(f.stopPropagation(),u(f))});const d=()=>{h=!1};l.addEventListener("pointerup",d),l.addEventListener("pointercancel",d)};a("throttle-column",o=>{this.world&&(this.world.player.throttle=o,this.world.player.cab?.setThrottle(o))}),a("brake-column",o=>{this.world&&(this.world.player.brake=o,this.world.player.cab?.setBrake(o))}),this.bindMapClick()}bindMenuExtras(){const t=lt("menu-settings-modal"),e=lt("btn-menu-settings"),n=lt("btn-menu-settings-close");e&&e.addEventListener("click",()=>t.classList.remove("hidden")),n&&n.addEventListener("click",()=>t.classList.add("hidden")),t&&t.addEventListener("click",c=>{c.target===t&&t.classList.add("hidden")});const i=lt("menu-volume-range");i&&(i.value=String(this.settings.volume),i.addEventListener("input",()=>{this.settings.volume=Number(i.value),this.audio.setVolume(this.settings.volume),this.saveSettings()}));const s=lt("menu-quality-select");s&&(s.value=this.settings.quality,s.addEventListener("change",()=>{this.settings.quality=s.value,this.menu.state.quality=s.value,this.menu.el.quality&&(this.menu.el.quality.value=s.value),this.saveSettings(),this.toastMenu("Графика по умолчанию: "+s.value)}));const a=lt("btn-menu-clear-save");a&&a.addEventListener("click",()=>this.clearSave());const o=lt("btn-setup-close");o&&o.addEventListener("click",()=>{const c=lt("setup-panel");c&&c.classList.add("hidden")})}applyQuality(){const t=this.settings.quality,e=Math.min(window.devicePixelRatio||1,Gi[t]||1.5);this.renderer.setPixelRatio(e),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.composer&&(this.composer.setPixelRatio(e),this.composer.setSize(window.innerWidth,window.innerHeight));const n=this.world;n&&(n.terrain.viewDist=Mx[t]||2700,n.terrain.maxBuilds=t==="low"||t==="medium"?1:2,n.track.maxChunkBuilds=t==="low"?1:2,n.traffic.maxAI={low:3,medium:4,high:5,ultra:6}[t]||4)}toMenu(){this.state="menu",this.keys.clear(),this.hornStop(),this.closePanels(),this.paused=!1,this.audio.setPaused(!0),this.disposeWorld(),lt("game").classList.add("hidden"),lt("finish-modal").classList.add("hidden"),lt("loading").classList.add("hidden"),this.menu.el.menu.classList.remove("hidden"),this.menu.preview.currentKey="",this.menu.rebuildPreview(),this.menu.resizePreview(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.composer&&(this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.composer.setSize(window.innerWidth,window.innerHeight)),this.updateMenuSaveInfo(),this.camMode="cab",this._camInit=!1}toast(t,e=3200){const n=lt("toast");n&&(n.textContent=t,n.classList.add("show"),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>n.classList.remove("show"),e))}toastMenu(t,e=2800){let n=lt("menu-toast");n||(n=document.createElement("div"),n.id="menu-toast",n.style.cssText="position:fixed;left:50%;bottom:34px;transform:translateX(-50%) translateY(8px);background:rgba(8,12,17,.94);border:1px solid rgba(255,255,255,.16);border-left:3px solid #f4c65a;padding:10px 18px;border-radius:8px;font-size:12px;color:#eef1f4;opacity:0;transition:.25s;z-index:80;pointer-events:none",document.getElementById("app").appendChild(n)),n.textContent=t,n.style.opacity="1",n.style.transform="translateX(-50%) translateY(0)",clearTimeout(this._menuToastTimer),this._menuToastTimer=setTimeout(()=>{n.style.opacity="0",n.style.transform="translateX(-50%) translateY(8px)"},e)}showAnnounce(t,e=5e3){const n=lt("announce"),i=lt("announce-text");!n||!i||(i.textContent=t,n.classList.add("show"),clearTimeout(this._announceTimer),this._announceTimer=setTimeout(()=>n.classList.remove("show"),e))}showSubtitle(t,e=3600){const n=lt("subtitle");n&&(n.textContent=t,n.classList.add("show"),clearTimeout(this._subtitleTimer),this._subtitleTimer=setTimeout(()=>n.classList.remove("show"),e))}}function Wc(r){const t=Math.max(0,Math.round(r*60)),e=Math.floor(t/60),n=t%60;return e<=0?`${n} мин`:`${e} ч ${n} мин`}function Xc(){try{window.__rzd=new Sx}catch(r){console.error("RZD simulator failed to boot",r);const t=document.getElementById("loader-text");t&&(t.textContent="Не удалось запустить WebGL: "+(r&&r.message?r.message:r));const e=document.getElementById("loading");e&&e.classList.remove("hidden");const n=document.getElementById("menu");n&&n.classList.add("hidden")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Xc):Xc();
