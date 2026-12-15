(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();const cl="180",Tu=0,Gl=1,wu=2,yh=1,Sh=2,Kn=3,fi=0,qe=1,sn=2,ui=0,hs=1,Hl=2,Vl=3,Wl=4,Au=5,Ci=100,Ru=101,Cu=102,Pu=103,Lu=104,Iu=200,Du=201,Uu=202,Nu=203,ha=204,ua=205,Fu=206,Ou=207,Bu=208,zu=209,ku=210,Gu=211,Hu=212,Vu=213,Wu=214,da=0,fa=1,pa=2,fs=3,ma=4,ga=5,_a=6,xa=7,bh=0,Xu=1,$u=2,di=0,qu=1,Yu=2,Ku=3,Eh=4,Zu=5,Ju=6,ju=7,Th=300,ps=301,ms=302,va=303,Ma=304,co=306,gs=1e3,Li=1001,ya=1002,rn=1003,Qu=1004,lr=1005,Nn=1006,vo=1007,Ii=1008,zn=1009,wh=1010,Ah=1011,$s=1012,hl=1013,Ni=1014,Fn=1015,nr=1016,ul=1017,dl=1018,qs=1020,Rh=35902,Ch=35899,Ph=1021,Lh=1022,En=1023,Ys=1026,Ks=1027,fl=1028,pl=1029,Ih=1030,ml=1031,gl=1033,Wr=33776,Xr=33777,$r=33778,qr=33779,Sa=35840,ba=35841,Ea=35842,Ta=35843,wa=36196,Aa=37492,Ra=37496,Ca=37808,Pa=37809,La=37810,Ia=37811,Da=37812,Ua=37813,Na=37814,Fa=37815,Oa=37816,Ba=37817,za=37818,ka=37819,Ga=37820,Ha=37821,Va=36492,Wa=36494,Xa=36495,$a=36283,qa=36284,Ya=36285,Ka=36286,td=3200,ed=3201,Dh=0,nd=1,ci="",Ze="srgb",_s="srgb-linear",jr="linear",_e="srgb",Vi=7680,Xl=519,id=512,sd=513,rd=514,Uh=515,od=516,ad=517,ld=518,cd=519,Za=35044,$l="300 es",On=2e3,Qr=2001;class ys{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const o=r.indexOf(n);o!==-1&&r.splice(o,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mo=Math.PI/180,Ja=180/Math.PI;function Ss(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[n&63|128]+ze[n>>8&255]+"-"+ze[n>>16&255]+ze[n>>24&255]+ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]).toLowerCase()}function ne(s,t,n){return Math.max(t,Math.min(n,s))}function hd(s,t){return(s%t+t)%t}function yo(s,t,n){return(1-n)*s+n*t}function As(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ke(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class _t{constructor(t=0,n=0){_t.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),r=Math.sin(n),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*r+t.x,this.y=o*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bn{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,o,a,l){let c=i[r+0],h=i[r+1],u=i[r+2],d=i[r+3];const f=o[a+0],p=o[a+1],_=o[a+2],x=o[a+3];if(l===0){t[n+0]=c,t[n+1]=h,t[n+2]=u,t[n+3]=d;return}if(l===1){t[n+0]=f,t[n+1]=p,t[n+2]=_,t[n+3]=x;return}if(d!==x||c!==f||h!==p||u!==_){let g=1-l;const m=c*f+h*p+u*_+d*x,y=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const b=Math.sqrt(M),E=Math.atan2(b,m*y);g=Math.sin(g*E)/b,l=Math.sin(l*E)/b}const v=l*y;if(c=c*g+f*v,h=h*g+p*v,u=u*g+_*v,d=d*g+x*v,g===1-l){const b=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=b,h*=b,u*=b,d*=b}}t[n]=c,t[n+1]=h,t[n+2]=u,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,r,o,a){const l=i[r],c=i[r+1],h=i[r+2],u=i[r+3],d=o[a],f=o[a+1],p=o[a+2],_=o[a+3];return t[n]=l*_+u*d+c*p-h*f,t[n+1]=c*_+u*f+h*d-l*p,t[n+2]=h*_+u*p+l*f-c*d,t[n+3]=u*_-l*d-c*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,r=t._y,o=t._z,a=t._order,l=Math.cos,c=Math.sin,h=l(i/2),u=l(r/2),d=l(o/2),f=c(i/2),p=c(r/2),_=c(o/2);switch(a){case"XYZ":this._x=f*u*d+h*p*_,this._y=h*p*d-f*u*_,this._z=h*u*_+f*p*d,this._w=h*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+h*p*_,this._y=h*p*d-f*u*_,this._z=h*u*_-f*p*d,this._w=h*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-h*p*_,this._y=h*p*d+f*u*_,this._z=h*u*_+f*p*d,this._w=h*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-h*p*_,this._y=h*p*d+f*u*_,this._z=h*u*_-f*p*d,this._w=h*u*d+f*p*_;break;case"YZX":this._x=f*u*d+h*p*_,this._y=h*p*d+f*u*_,this._z=h*u*_-f*p*d,this._w=h*u*d-f*p*_;break;case"XZY":this._x=f*u*d-h*p*_,this._y=h*p*d-f*u*_,this._z=h*u*_+f*p*d,this._w=h*u*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],r=n[4],o=n[8],a=n[1],l=n[5],c=n[9],h=n[2],u=n[6],d=n[10],f=i+l+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(o-h)*p,this._z=(a-r)*p}else if(i>l&&i>d){const p=2*Math.sqrt(1+i-l-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(o+h)/p}else if(l>d){const p=2*Math.sqrt(1+l-i-d);this._w=(o-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-i-l);this._w=(a-r)/p,this._x=(o+h)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,r=t._y,o=t._z,a=t._w,l=n._x,c=n._y,h=n._z,u=n._w;return this._x=i*u+a*l+r*h-o*c,this._y=r*u+a*c+o*l-i*h,this._z=o*u+a*h+i*c-r*l,this._w=a*u-i*l-r*c-o*h,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,r=this._y,o=this._z,a=this._w;let l=a*t._w+i*t._x+r*t._y+o*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=a,this._x=i,this._y=r,this._z=o,this;const c=1-l*l;if(c<=Number.EPSILON){const p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*o+n*this._z,this.normalize(),this}const h=Math.sqrt(c),u=Math.atan2(h,l),d=Math.sin((1-n)*u)/h,f=Math.sin(n*u)/h;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(n),o*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,n=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(ql.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(ql.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*n+o[3]*i+o[6]*r,this.y=o[1]*n+o[4]*i+o[7]*r,this.z=o[2]*n+o[5]*i+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,o=t.elements,a=1/(o[3]*n+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*r+o[12])*a,this.y=(o[1]*n+o[5]*i+o[9]*r+o[13])*a,this.z=(o[2]*n+o[6]*i+o[10]*r+o[14])*a,this}applyQuaternion(t){const n=this.x,i=this.y,r=this.z,o=t.x,a=t.y,l=t.z,c=t.w,h=2*(a*r-l*i),u=2*(l*n-o*r),d=2*(o*i-a*n);return this.x=n+c*h+a*d-l*u,this.y=i+c*u+l*h-o*d,this.z=r+c*d+o*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r,this.y=o[1]*n+o[5]*i+o[9]*r,this.z=o[2]*n+o[6]*i+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this.z=ne(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this.z=ne(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,r=t.y,o=t.z,a=n.x,l=n.y,c=n.z;return this.x=r*c-o*l,this.y=o*a-i*c,this.z=i*l-r*a,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return So.copy(this).projectOnVector(t),this.sub(So)}reflect(t){return this.sub(So.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const So=new D,ql=new Bn;class jt{constructor(t,n,i,r,o,a,l,c,h){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,o,a,l,c,h)}set(t,n,i,r,o,a,l,c,h){const u=this.elements;return u[0]=t,u[1]=r,u[2]=l,u[3]=n,u[4]=o,u[5]=c,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,o=this.elements,a=i[0],l=i[3],c=i[6],h=i[1],u=i[4],d=i[7],f=i[2],p=i[5],_=i[8],x=r[0],g=r[3],m=r[6],y=r[1],M=r[4],v=r[7],b=r[2],E=r[5],R=r[8];return o[0]=a*x+l*y+c*b,o[3]=a*g+l*M+c*E,o[6]=a*m+l*v+c*R,o[1]=h*x+u*y+d*b,o[4]=h*g+u*M+d*E,o[7]=h*m+u*v+d*R,o[2]=f*x+p*y+_*b,o[5]=f*g+p*M+_*E,o[8]=f*m+p*v+_*R,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],u=t[8];return n*a*u-n*l*h-i*o*u+i*l*c+r*o*h-r*a*c}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],u=t[8],d=u*a-l*h,f=l*c-u*o,p=h*o-a*c,_=n*d+i*f+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=d*x,t[1]=(r*h-u*i)*x,t[2]=(l*i-r*a)*x,t[3]=f*x,t[4]=(u*n-r*c)*x,t[5]=(r*o-l*n)*x,t[6]=p*x,t[7]=(i*c-h*n)*x,t[8]=(a*n-i*o)*x,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,o,a,l){const c=Math.cos(o),h=Math.sin(o);return this.set(i*c,i*h,-i*(c*a+h*l)+a+t,-r*h,r*c,-r*(-h*a+c*l)+l+n,0,0,1),this}scale(t,n){return this.premultiply(bo.makeScale(t,n)),this}rotate(t){return this.premultiply(bo.makeRotation(-t)),this}translate(t,n){return this.premultiply(bo.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const bo=new jt;function Nh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function to(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ud(){const s=to("canvas");return s.style.display="block",s}const Yl={};function Zs(s){s in Yl||(Yl[s]=!0,console.warn(s))}function dd(s,t,n){return new Promise(function(i,r){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}const Kl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){const s={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===_e&&(r.r=jn(r.r),r.g=jn(r.g),r.b=jn(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(r.r=us(r.r),r.g=us(r.g),r.b=us(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ci?jr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,o)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[_s]:{primaries:t,whitePoint:i,transfer:jr,toXYZ:Kl,fromXYZ:Zl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:Kl,fromXYZ:Zl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),s}const ce=fd();function jn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function us(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Wi;class pd{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Wi===void 0&&(Wi=to("canvas")),Wi.width=t.width,Wi.height=t.height;const r=Wi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Wi}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=to("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=jn(o[a]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(jn(n[i]/255)*255):n[i]=jn(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let md=0;class _l{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?o.push(Eo(r[a].image)):o.push(Eo(r[a]))}else o=Eo(r);i.url=o}return n||(t.images[this.uuid]=i),i}}function Eo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gd=0;const To=new D;class Ve extends ys{constructor(t=Ve.DEFAULT_IMAGE,n=Ve.DEFAULT_MAPPING,i=Li,r=Li,o=Nn,a=Ii,l=En,c=zn,h=Ve.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Ss(),this.name="",this.source=new _l(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(To).x}get height(){return this.source.getSize(To).y}get depth(){return this.source.getSize(To).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Th;Ve.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,n=0,i=0,r=1){Pe.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,o=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*o,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*o,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*o,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,o;const c=t.elements,h=c[0],u=c[4],d=c[8],f=c[1],p=c[5],_=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+g)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(h+1)/2,v=(p+1)/2,b=(m+1)/2,E=(u+f)/4,R=(d+x)/4,L=(_+g)/4;return M>v&&M>b?M<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(M),r=E/i,o=R/i):v>b?v<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(v),i=E/r,o=L/r):b<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(b),i=R/o,r=L/o),this.set(i,r,o,n),this}let y=Math.sqrt((g-_)*(g-_)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(d-x)/y,this.z=(f-u)/y,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this.z=ne(this.z,t.z,n.z),this.w=ne(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this.z=ne(this.z,t,n),this.w=ne(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _d extends ys{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Pe(0,0,t,n),this.scissorTest=!1,this.viewport=new Pe(0,0,t,n);const r={width:t,height:n,depth:i.depth},o=new Ve(r);this.textures=[];const a=i.count;for(let l=0;l<a;l++)this.textures[l]=o.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const n={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},t.textures[n].image);this.textures[n].source=new _l(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends _d{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class Fh extends Ve{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xd extends Ve{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ki{constructor(t=new D(1/0,1/0,1/0),n=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(vn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(vn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=vn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(n===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,l=o.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(o,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cr.copy(i.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}const r=t.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),hr.subVectors(this.max,Rs),Xi.subVectors(t.a,Rs),$i.subVectors(t.b,Rs),qi.subVectors(t.c,Rs),ei.subVectors($i,Xi),ni.subVectors(qi,$i),xi.subVectors(Xi,qi);let n=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-xi.z,xi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,xi.z,0,-xi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-xi.y,xi.x,0];return!wo(n,Xi,$i,qi,hr)||(n=[1,0,0,0,1,0,0,0,1],!wo(n,Xi,$i,qi,hr))?!1:(ur.crossVectors(ei,ni),n=[ur.x,ur.y,ur.z],wo(n,Xi,$i,qi,hr))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wn=[new D,new D,new D,new D,new D,new D,new D,new D],vn=new D,cr=new ki,Xi=new D,$i=new D,qi=new D,ei=new D,ni=new D,xi=new D,Rs=new D,hr=new D,ur=new D,vi=new D;function wo(s,t,n,i,r){for(let o=0,a=s.length-3;o<=a;o+=3){vi.fromArray(s,o);const l=r.x*Math.abs(vi.x)+r.y*Math.abs(vi.y)+r.z*Math.abs(vi.z),c=t.dot(vi),h=n.dot(vi),u=i.dot(vi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>l)return!1}return!0}const vd=new ki,Cs=new D,Ao=new D;class bs{constructor(t=new D,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):vd.setFromPoints(t).getCenter(i);let r=0;for(let o=0,a=t.length;o<a;o++)r=Math.max(r,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);const n=Cs.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Cs,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(Ao)),this.expandByPoint(Cs.copy(t.center).sub(Ao))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Xn=new D,Ro=new D,dr=new D,ii=new D,Co=new D,fr=new D,Po=new D;class xl{constructor(t=new D,n=new D(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=Xn.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,n),Xn.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){Ro.copy(t).add(n).multiplyScalar(.5),dr.copy(n).sub(t).normalize(),ii.copy(this.origin).sub(Ro);const o=t.distanceTo(n)*.5,a=-this.direction.dot(dr),l=ii.dot(this.direction),c=-ii.dot(dr),h=ii.lengthSq(),u=Math.abs(1-a*a);let d,f,p,_;if(u>0)if(d=a*c-l,f=a*l-c,_=o*u,d>=0)if(f>=-_)if(f<=_){const x=1/u;d*=x,f*=x,p=d*(d+a*f+2*l)+f*(a*d+f+2*c)+h}else f=o,d=Math.max(0,-(a*f+l)),p=-d*d+f*(f+2*c)+h;else f=-o,d=Math.max(0,-(a*f+l)),p=-d*d+f*(f+2*c)+h;else f<=-_?(d=Math.max(0,-(-a*o+l)),f=d>0?-o:Math.min(Math.max(-o,-c),o),p=-d*d+f*(f+2*c)+h):f<=_?(d=0,f=Math.min(Math.max(-o,-c),o),p=f*(f+2*c)+h):(d=Math.max(0,-(a*o+l)),f=d>0?o:Math.min(Math.max(-o,-c),o),p=-d*d+f*(f+2*c)+h);else f=a>0?-o:o,d=Math.max(0,-(a*f+l)),p=-d*d+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ro).addScaledVector(dr,f),p}intersectSphere(t,n){Xn.subVectors(t.center,this.origin);const i=Xn.dot(this.direction),r=Xn.dot(Xn)-i*i,o=t.radius*t.radius;if(r>o)return null;const a=Math.sqrt(o-r),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,o,a,l,c;const h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,r=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,r=(t.min.x-f.x)*h),u>=0?(o=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(o=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||o>r||((o>i||isNaN(i))&&(i=o),(a<r||isNaN(r))&&(r=a),d>=0?(l=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(l=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,n,i,r,o){Co.subVectors(n,t),fr.subVectors(i,t),Po.crossVectors(Co,fr);let a=this.direction.dot(Po),l;if(a>0){if(r)return null;l=1}else if(a<0)l=-1,a=-a;else return null;ii.subVectors(this.origin,t);const c=l*this.direction.dot(fr.crossVectors(ii,fr));if(c<0)return null;const h=l*this.direction.dot(Co.cross(ii));if(h<0||c+h>a)return null;const u=-l*ii.dot(Po);return u<0?null:this.at(u/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,n,i,r,o,a,l,c,h,u,d,f,p,_,x,g){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,o,a,l,c,h,u,d,f,p,_,x,g)}set(t,n,i,r,o,a,l,c,h,u,d,f,p,_,x,g){const m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=r,m[1]=o,m[5]=a,m[9]=l,m[13]=c,m[2]=h,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,r=1/Yi.setFromMatrixColumn(t,0).length(),o=1/Yi.setFromMatrixColumn(t,1).length(),a=1/Yi.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,r=t.y,o=t.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r),u=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const f=a*u,p=a*d,_=l*u,x=l*d;n[0]=c*u,n[4]=-c*d,n[8]=h,n[1]=p+_*h,n[5]=f-x*h,n[9]=-l*c,n[2]=x-f*h,n[6]=_+p*h,n[10]=a*c}else if(t.order==="YXZ"){const f=c*u,p=c*d,_=h*u,x=h*d;n[0]=f+x*l,n[4]=_*l-p,n[8]=a*h,n[1]=a*d,n[5]=a*u,n[9]=-l,n[2]=p*l-_,n[6]=x+f*l,n[10]=a*c}else if(t.order==="ZXY"){const f=c*u,p=c*d,_=h*u,x=h*d;n[0]=f-x*l,n[4]=-a*d,n[8]=_+p*l,n[1]=p+_*l,n[5]=a*u,n[9]=x-f*l,n[2]=-a*h,n[6]=l,n[10]=a*c}else if(t.order==="ZYX"){const f=a*u,p=a*d,_=l*u,x=l*d;n[0]=c*u,n[4]=_*h-p,n[8]=f*h+x,n[1]=c*d,n[5]=x*h+f,n[9]=p*h-_,n[2]=-h,n[6]=l*c,n[10]=a*c}else if(t.order==="YZX"){const f=a*c,p=a*h,_=l*c,x=l*h;n[0]=c*u,n[4]=x-f*d,n[8]=_*d+p,n[1]=d,n[5]=a*u,n[9]=-l*u,n[2]=-h*u,n[6]=p*d+_,n[10]=f-x*d}else if(t.order==="XZY"){const f=a*c,p=a*h,_=l*c,x=l*h;n[0]=c*u,n[4]=-d,n[8]=h*u,n[1]=f*d+x,n[5]=a*u,n[9]=p*d-_,n[2]=_*d-p,n[6]=l*u,n[10]=x*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Md,t,yd)}lookAt(t,n,i){const r=this.elements;return en.subVectors(t,n),en.lengthSq()===0&&(en.z=1),en.normalize(),si.crossVectors(i,en),si.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),si.crossVectors(i,en)),si.normalize(),pr.crossVectors(en,si),r[0]=si.x,r[4]=pr.x,r[8]=en.x,r[1]=si.y,r[5]=pr.y,r[9]=en.y,r[2]=si.z,r[6]=pr.z,r[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,o=this.elements,a=i[0],l=i[4],c=i[8],h=i[12],u=i[1],d=i[5],f=i[9],p=i[13],_=i[2],x=i[6],g=i[10],m=i[14],y=i[3],M=i[7],v=i[11],b=i[15],E=r[0],R=r[4],L=r[8],w=r[12],T=r[1],P=r[5],N=r[9],k=r[13],K=r[2],V=r[6],Y=r[10],Q=r[14],z=r[3],ot=r[7],xt=r[11],bt=r[15];return o[0]=a*E+l*T+c*K+h*z,o[4]=a*R+l*P+c*V+h*ot,o[8]=a*L+l*N+c*Y+h*xt,o[12]=a*w+l*k+c*Q+h*bt,o[1]=u*E+d*T+f*K+p*z,o[5]=u*R+d*P+f*V+p*ot,o[9]=u*L+d*N+f*Y+p*xt,o[13]=u*w+d*k+f*Q+p*bt,o[2]=_*E+x*T+g*K+m*z,o[6]=_*R+x*P+g*V+m*ot,o[10]=_*L+x*N+g*Y+m*xt,o[14]=_*w+x*k+g*Q+m*bt,o[3]=y*E+M*T+v*K+b*z,o[7]=y*R+M*P+v*V+b*ot,o[11]=y*L+M*N+v*Y+b*xt,o[15]=y*w+M*k+v*Q+b*bt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],r=t[8],o=t[12],a=t[1],l=t[5],c=t[9],h=t[13],u=t[2],d=t[6],f=t[10],p=t[14],_=t[3],x=t[7],g=t[11],m=t[15];return _*(+o*c*d-r*h*d-o*l*f+i*h*f+r*l*p-i*c*p)+x*(+n*c*p-n*h*f+o*a*f-r*a*p+r*h*u-o*c*u)+g*(+n*h*d-n*l*p-o*a*d+i*a*p+o*l*u-i*h*u)+m*(-r*l*u-n*c*d+n*l*f+r*a*d-i*a*f+i*c*u)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],u=t[8],d=t[9],f=t[10],p=t[11],_=t[12],x=t[13],g=t[14],m=t[15],y=d*g*h-x*f*h+x*c*p-l*g*p-d*c*m+l*f*m,M=_*f*h-u*g*h-_*c*p+a*g*p+u*c*m-a*f*m,v=u*x*h-_*d*h+_*l*p-a*x*p-u*l*m+a*d*m,b=_*d*c-u*x*c-_*l*f+a*x*f+u*l*g-a*d*g,E=n*y+i*M+r*v+o*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=y*R,t[1]=(x*f*o-d*g*o-x*r*p+i*g*p+d*r*m-i*f*m)*R,t[2]=(l*g*o-x*c*o+x*r*h-i*g*h-l*r*m+i*c*m)*R,t[3]=(d*c*o-l*f*o-d*r*h+i*f*h+l*r*p-i*c*p)*R,t[4]=M*R,t[5]=(u*g*o-_*f*o+_*r*p-n*g*p-u*r*m+n*f*m)*R,t[6]=(_*c*o-a*g*o-_*r*h+n*g*h+a*r*m-n*c*m)*R,t[7]=(a*f*o-u*c*o+u*r*h-n*f*h-a*r*p+n*c*p)*R,t[8]=v*R,t[9]=(_*d*o-u*x*o-_*i*p+n*x*p+u*i*m-n*d*m)*R,t[10]=(a*x*o-_*l*o+_*i*h-n*x*h-a*i*m+n*l*m)*R,t[11]=(u*l*o-a*d*o-u*i*h+n*d*h+a*i*p-n*l*p)*R,t[12]=b*R,t[13]=(u*x*r-_*d*r+_*i*f-n*x*f-u*i*g+n*d*g)*R,t[14]=(_*l*r-a*x*r-_*i*c+n*x*c+a*i*g-n*l*g)*R,t[15]=(a*d*r-u*l*r+u*i*c-n*d*c-a*i*f+n*l*f)*R,this}scale(t){const n=this.elements,i=t.x,r=t.y,o=t.z;return n[0]*=i,n[4]*=r,n[8]*=o,n[1]*=i,n[5]*=r,n[9]*=o,n[2]*=i,n[6]*=r,n[10]*=o,n[3]*=i,n[7]*=r,n[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),r=Math.sin(n),o=1-i,a=t.x,l=t.y,c=t.z,h=o*a,u=o*l;return this.set(h*a+i,h*l-r*c,h*c+r*l,0,h*l+r*c,u*l+i,u*c-r*a,0,h*c-r*l,u*c+r*a,o*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,o,a){return this.set(1,i,o,0,t,1,a,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){const r=this.elements,o=n._x,a=n._y,l=n._z,c=n._w,h=o+o,u=a+a,d=l+l,f=o*h,p=o*u,_=o*d,x=a*u,g=a*d,m=l*d,y=c*h,M=c*u,v=c*d,b=i.x,E=i.y,R=i.z;return r[0]=(1-(x+m))*b,r[1]=(p+v)*b,r[2]=(_-M)*b,r[3]=0,r[4]=(p-v)*E,r[5]=(1-(f+m))*E,r[6]=(g+y)*E,r[7]=0,r[8]=(_+M)*R,r[9]=(g-y)*R,r[10]=(1-(f+x))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){const r=this.elements;let o=Yi.set(r[0],r[1],r[2]).length();const a=Yi.set(r[4],r[5],r[6]).length(),l=Yi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),t.x=r[12],t.y=r[13],t.z=r[14],Mn.copy(this);const h=1/o,u=1/a,d=1/l;return Mn.elements[0]*=h,Mn.elements[1]*=h,Mn.elements[2]*=h,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,n.setFromRotationMatrix(Mn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,n,i,r,o,a,l=On,c=!1){const h=this.elements,u=2*o/(n-t),d=2*o/(i-r),f=(n+t)/(n-t),p=(i+r)/(i-r);let _,x;if(c)_=o/(a-o),x=a*o/(a-o);else if(l===On)_=-(a+o)/(a-o),x=-2*a*o/(a-o);else if(l===Qr)_=-a/(a-o),x=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,n,i,r,o,a,l=On,c=!1){const h=this.elements,u=2/(n-t),d=2/(i-r),f=-(n+t)/(n-t),p=-(i+r)/(i-r);let _,x;if(c)_=1/(a-o),x=a/(a-o);else if(l===On)_=-2/(a-o),x=-(a+o)/(a-o);else if(l===Qr)_=-1/(a-o),x=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=_,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const Yi=new D,Mn=new ae,Md=new D(0,0,0),yd=new D(1,1,1),si=new D,pr=new D,en=new D,Jl=new ae,jl=new Bn;class _n{constructor(t=0,n=0,i=0,r=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const r=t.elements,o=r[0],a=r[4],l=r[8],c=r[1],h=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jl,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return jl.setFromEuler(this),this.setFromQuaternion(jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class vl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Sd=0;const Ql=new D,Ki=new Bn,$n=new ae,mr=new D,Ps=new D,bd=new D,Ed=new Bn,tc=new D(1,0,0),ec=new D(0,1,0),nc=new D(0,0,1),ic={type:"added"},Td={type:"removed"},Zi={type:"childadded",child:null},Lo={type:"childremoved",child:null};class Oe extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new D,n=new _n,i=new Bn,r=new D(1,1,1);function o(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new jt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ki.setFromAxisAngle(t,n),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,n){return Ki.setFromAxisAngle(t,n),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(tc,t)}rotateY(t){return this.rotateOnAxis(ec,t)}rotateZ(t){return this.rotateOnAxis(nc,t)}translateOnAxis(t,n){return Ql.copy(t).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(tc,t)}translateY(t){return this.translateOnAxis(ec,t)}translateZ(t){return this.translateOnAxis(nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?mr.copy(t):mr.set(t,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ps,mr,this.up):$n.lookAt(mr,Ps,this.up),this.quaternion.setFromRotationMatrix($n),r&&($n.extractRotation(r.matrixWorld),Ki.setFromRotationMatrix($n),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ic),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Td),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ic),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){const d=c[h];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(o(t.materials,this.material[c]));r.material=l}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(o(t.animations,c))}}if(n){const l=a(t.geometries),c=a(t.materials),h=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),_=a(t.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(l){const c=[];for(const h in l){const u=l[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Oe.DEFAULT_UP=new D(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new D,qn=new D,Io=new D,Yn=new D,Ji=new D,ji=new D,sc=new D,Do=new D,Uo=new D,No=new D,Fo=new Pe,Oo=new Pe,Bo=new Pe;class bn{constructor(t=new D,n=new D,i=new D){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),yn.subVectors(t,n),r.cross(yn);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,n,i,r,o){yn.subVectors(r,n),qn.subVectors(i,n),Io.subVectors(t,n);const a=yn.dot(yn),l=yn.dot(qn),c=yn.dot(Io),h=qn.dot(qn),u=qn.dot(Io),d=a*h-l*l;if(d===0)return o.set(0,0,0),null;const f=1/d,p=(h*c-l*u)*f,_=(a*u-l*c)*f;return o.set(1-p-_,_,p)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,n,i,r,o,a,l,c){return this.getBarycoord(t,n,i,r,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Yn.x),c.addScaledVector(a,Yn.y),c.addScaledVector(l,Yn.z),c)}static getInterpolatedAttribute(t,n,i,r,o,a){return Fo.setScalar(0),Oo.setScalar(0),Bo.setScalar(0),Fo.fromBufferAttribute(t,n),Oo.fromBufferAttribute(t,i),Bo.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Fo,o.x),a.addScaledVector(Oo,o.y),a.addScaledVector(Bo,o.z),a}static isFrontFacing(t,n,i,r){return yn.subVectors(i,n),qn.subVectors(t,n),yn.cross(qn).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),yn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return bn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,o){return bn.getInterpolation(t,this.a,this.b,this.c,n,i,r,o)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,r=this.b,o=this.c;let a,l;Ji.subVectors(r,i),ji.subVectors(o,i),Do.subVectors(t,i);const c=Ji.dot(Do),h=ji.dot(Do);if(c<=0&&h<=0)return n.copy(i);Uo.subVectors(t,r);const u=Ji.dot(Uo),d=ji.dot(Uo);if(u>=0&&d<=u)return n.copy(r);const f=c*d-u*h;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),n.copy(i).addScaledVector(Ji,a);No.subVectors(t,o);const p=Ji.dot(No),_=ji.dot(No);if(_>=0&&p<=_)return n.copy(o);const x=p*h-c*_;if(x<=0&&h>=0&&_<=0)return l=h/(h-_),n.copy(i).addScaledVector(ji,l);const g=u*_-p*d;if(g<=0&&d-u>=0&&p-_>=0)return sc.subVectors(o,r),l=(d-u)/(d-u+(p-_)),n.copy(r).addScaledVector(sc,l);const m=1/(g+x+f);return a=x*m,l=f*m,n.copy(i).addScaledVector(Ji,a).addScaledVector(ji,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},gr={h:0,s:0,l:0};function zo(s,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(t-s)*6*n:n<1/2?t:n<2/3?s+(t-s)*6*(2/3-n):s}class Bt{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=ce.workingColorSpace){return this.r=t,this.g=n,this.b=i,ce.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=ce.workingColorSpace){if(t=hd(t,1),n=ne(n,0,1),i=ne(i,0,1),n===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+n):i+n-i*n,a=2*i-o;this.r=zo(a,o,t+1/3),this.g=zo(a,o,t),this.b=zo(a,o,t-1/3)}return ce.colorSpaceToWorking(this,r),this}setStyle(t,n=Ze){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(o,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ze){const i=Oh[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return ce.workingToColorSpace(ke.copy(this),t),Math.round(ne(ke.r*255,0,255))*65536+Math.round(ne(ke.g*255,0,255))*256+Math.round(ne(ke.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ce.workingColorSpace){ce.workingToColorSpace(ke.copy(this),n);const i=ke.r,r=ke.g,o=ke.b,a=Math.max(i,r,o),l=Math.min(i,r,o);let c,h;const u=(l+a)/2;if(l===a)c=0,h=0;else{const d=a-l;switch(h=u<=.5?d/(a+l):d/(2-a-l),a){case i:c=(r-o)/d+(r<o?6:0);break;case r:c=(o-i)/d+2;break;case o:c=(i-r)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,n=ce.workingColorSpace){return ce.workingToColorSpace(ke.copy(this),n),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Ze){ce.workingToColorSpace(ke.copy(this),t);const n=ke.r,i=ke.g,r=ke.b;return t!==Ze?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+n,ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ri),t.getHSL(gr);const i=yo(ri.h,gr.h,n),r=yo(ri.s,gr.s,n),o=yo(ri.l,gr.l,n);return this.setHSL(i,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,r=this.b,o=t.elements;return this.r=o[0]*n+o[3]*i+o[6]*r,this.g=o[1]*n+o[4]*i+o[7]*r,this.b=o[2]*n+o[5]*i+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Bt;Bt.NAMES=Oh;let wd=0;class Es extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=hs,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=ua,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ha&&(i.blendSrc=this.blendSrc),this.blendDst!==ua&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const a=[];for(const l in o){const c=o[l];delete c.metadata,a.push(c)}return a}if(n){const o=r(t.textures),a=r(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class pi extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new D,_r=new _t;let Ad=0;class mn{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ad++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Za,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)_r.fromBufferAttribute(this,n),_r.applyMatrix3(t),this.setXY(n,_r.x,_r.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Le.fromBufferAttribute(this,n),Le.applyMatrix3(t),this.setXYZ(n,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Le.fromBufferAttribute(this,n),Le.applyMatrix4(t),this.setXYZ(n,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Le.fromBufferAttribute(this,n),Le.applyNormalMatrix(t),this.setXYZ(n,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Le.fromBufferAttribute(this,n),Le.transformDirection(t),this.setXYZ(n,Le.x,Le.y,Le.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=As(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Ke(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=As(n,this.array)),n}setX(t,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=As(n,this.array)),n}setY(t,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=As(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=As(n,this.array)),n}setW(t,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Ke(n,this.array),i=Ke(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=Ke(n,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,o){return t*=this.itemSize,this.normalized&&(n=Ke(n,this.array),i=Ke(i,this.array),r=Ke(r,this.array),o=Ke(o,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Za&&(t.usage=this.usage),t}}class Bh extends mn{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class zh extends mn{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class Me extends mn{constructor(t,n,i){super(new Float32Array(t),n,i)}}let Rd=0;const hn=new ae,ko=new Oe,Qi=new D,nn=new ki,Ls=new ki,Ne=new D;class Be extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?zh:Bh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new jt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,n,i){return hn.makeTranslation(t,n,i),this.applyMatrix4(hn),this}scale(t,n,i){return hn.makeScale(t,n,i),this.applyMatrix4(hn),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(i,3))}else{const i=Math.min(t.length,n.count);for(let r=0;r<i;r++){const o=t[r];n.setXYZ(r,o.x,o.y,o.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){const o=n[i];nn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),n)for(let o=0,a=n.length;o<a;o++){const l=n[o];Ls.setFromBufferAttribute(l),this.morphTargetsRelative?(Ne.addVectors(nn.min,Ls.min),nn.expandByPoint(Ne),Ne.addVectors(nn.max,Ls.max),nn.expandByPoint(Ne)):(nn.expandByPoint(Ls.min),nn.expandByPoint(Ls.max))}nn.getCenter(i);let r=0;for(let o=0,a=t.count;o<a;o++)Ne.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(Ne));if(n)for(let o=0,a=n.length;o<a;o++){const l=n[o],c=this.morphTargetsRelative;for(let h=0,u=l.count;h<u;h++)Ne.fromBufferAttribute(l,h),c&&(Qi.fromBufferAttribute(t,h),Ne.add(Qi)),r=Math.max(r,i.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),l=[],c=[];for(let L=0;L<i.count;L++)l[L]=new D,c[L]=new D;const h=new D,u=new D,d=new D,f=new _t,p=new _t,_=new _t,x=new D,g=new D;function m(L,w,T){h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,T),f.fromBufferAttribute(o,L),p.fromBufferAttribute(o,w),_.fromBufferAttribute(o,T),u.sub(h),d.sub(h),p.sub(f),_.sub(f);const P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(P),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(P),l[L].add(x),l[w].add(x),l[T].add(x),c[L].add(g),c[w].add(g),c[T].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,w=y.length;L<w;++L){const T=y[L],P=T.start,N=T.count;for(let k=P,K=P+N;k<K;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const M=new D,v=new D,b=new D,E=new D;function R(L){b.fromBufferAttribute(r,L),E.copy(b);const w=l[L];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),v.crossVectors(E,w);const P=v.dot(c[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,P)}for(let L=0,w=y.length;L<w;++L){const T=y[L],P=T.start,N=T.count;for(let k=P,K=P+N;k<K;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D,d=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){const _=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),u.subVectors(a,o),d.subVectors(r,o),u.cross(d),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),l.add(u),c.add(u),h.add(u),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,p=n.count;f<p;f+=3)r.fromBufferAttribute(n,f+0),o.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),u.subVectors(a,o),d.subVectors(r,o),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Ne.fromBufferAttribute(t,n),Ne.normalize(),t.setXYZ(n,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(l,c){const h=l.array,u=l.itemSize,d=l.normalized,f=new h.constructor(c.length*u);let p=0,_=0;for(let x=0,g=c.length;x<g;x++){l.isInterleavedBufferAttribute?p=c[x]*l.data.stride+l.offset:p=c[x]*u;for(let m=0;m<u;m++)f[_++]=h[p++]}return new mn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Be,i=this.index.array,r=this.attributes;for(const l in r){const c=r[l],h=t(c,i);n.setAttribute(l,h)}const o=this.morphAttributes;for(const l in o){const c=[],h=o[l];for(let u=0,d=h.length;u<d;u++){const f=h[u],p=t(f,i);c.push(p)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const h=a[l];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const h=i[c];t.data.attributes[c]=h.toJSON(t.data)}const r={};let o=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],u=[];for(let d=0,f=h.length;d<f;d++){const p=h[d];u.push(p.toJSON(t.data))}u.length>0&&(r[c]=u,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const h in r){const u=r[h];this.setAttribute(h,u.clone(n))}const o=t.morphAttributes;for(const h in o){const u=[],d=o[h];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(n));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,u=a.length;h<u;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rc=new ae,Mi=new xl,xr=new bs,oc=new D,vr=new D,Mr=new D,yr=new D,Go=new D,Sr=new D,ac=new D,br=new D;class ft extends Oe{constructor(t=new Be,n=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){const l=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,n){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(o&&l){Sr.set(0,0,0);for(let c=0,h=o.length;c<h;c++){const u=l[c],d=o[c];u!==0&&(Go.fromBufferAttribute(d,t),a?Sr.addScaledVector(Go,u):Sr.addScaledVector(Go.sub(n),u))}n.add(Sr)}return n}raycast(t,n){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xr.copy(i.boundingSphere),xr.applyMatrix4(o),Mi.copy(t.ray).recast(t.near),!(xr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(xr,oc)===null||Mi.origin.distanceToSquared(oc)>(t.far-t.near)**2))&&(rc.copy(o).invert(),Mi.copy(t.ray).applyMatrix4(rc),!(i.boundingBox!==null&&Mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Mi)))}_computeIntersections(t,n,i){let r;const o=this.geometry,a=this.material,l=o.index,c=o.attributes.position,h=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,p=o.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const g=f[_],m=a[g.materialIndex],y=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=y,b=M;v<b;v+=3){const E=l.getX(v),R=l.getX(v+1),L=l.getX(v+2);r=Er(this,m,t,i,h,u,d,E,R,L),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const y=l.getX(g),M=l.getX(g+1),v=l.getX(g+2);r=Er(this,a,t,i,h,u,d,y,M,v),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const g=f[_],m=a[g.materialIndex],y=Math.max(g.start,p.start),M=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=y,b=M;v<b;v+=3){const E=v,R=v+1,L=v+2;r=Er(this,m,t,i,h,u,d,E,R,L),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const y=g,M=g+1,v=g+2;r=Er(this,a,t,i,h,u,d,y,M,v),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function Cd(s,t,n,i,r,o,a,l){let c;if(t.side===qe?c=i.intersectTriangle(a,o,r,!0,l):c=i.intersectTriangle(r,o,a,t.side===fi,l),c===null)return null;br.copy(l),br.applyMatrix4(s.matrixWorld);const h=n.ray.origin.distanceTo(br);return h<n.near||h>n.far?null:{distance:h,point:br.clone(),object:s}}function Er(s,t,n,i,r,o,a,l,c,h){s.getVertexPosition(l,vr),s.getVertexPosition(c,Mr),s.getVertexPosition(h,yr);const u=Cd(s,t,n,i,vr,Mr,yr,ac);if(u){const d=new D;bn.getBarycoord(ac,vr,Mr,yr,d),r&&(u.uv=bn.getInterpolatedAttribute(r,l,c,h,d,new _t)),o&&(u.uv1=bn.getInterpolatedAttribute(o,l,c,h,d,new _t)),a&&(u.normal=bn.getInterpolatedAttribute(a,l,c,h,d,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:l,b:c,c:h,normal:new D,materialIndex:0};bn.getNormal(vr,Mr,yr,f.normal),u.face=f,u.barycoord=d}return u}class ee extends Be{constructor(t=1,n=1,i=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:o,depthSegments:a};const l=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);const c=[],h=[],u=[],d=[];let f=0,p=0;_("z","y","x",-1,-1,i,n,t,a,o,0),_("z","y","x",1,-1,i,n,-t,a,o,1),_("x","z","y",1,1,t,i,n,r,a,2),_("x","z","y",1,-1,t,i,-n,r,a,3),_("x","y","z",1,-1,t,n,i,r,o,4),_("x","y","z",-1,-1,t,n,-i,r,o,5),this.setIndex(c),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(d,2));function _(x,g,m,y,M,v,b,E,R,L,w){const T=v/R,P=b/L,N=v/2,k=b/2,K=E/2,V=R+1,Y=L+1;let Q=0,z=0;const ot=new D;for(let xt=0;xt<Y;xt++){const bt=xt*P-k;for(let $t=0;$t<V;$t++){const re=$t*T-N;ot[x]=re*y,ot[g]=bt*M,ot[m]=K,h.push(ot.x,ot.y,ot.z),ot[x]=0,ot[g]=0,ot[m]=E>0?1:-1,u.push(ot.x,ot.y,ot.z),d.push($t/R),d.push(1-xt/L),Q+=1}}for(let xt=0;xt<L;xt++)for(let bt=0;bt<R;bt++){const $t=f+bt+V*xt,re=f+bt+V*(xt+1),de=f+(bt+1)+V*(xt+1),oe=f+(bt+1)+V*xt;c.push($t,re,oe),c.push(re,de,oe),z+=6}l.addGroup(p,z,w),p+=z,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xs(s){const t={};for(const n in s){t[n]={};for(const i in s[n]){const r=s[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function Xe(s){const t={};for(let n=0;n<s.length;n++){const i=xs(s[n]);for(const r in i)t[r]=i[r]}return t}function Pd(s){const t=[];for(let n=0;n<s.length;n++)t.push(s[n].clone());return t}function kh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Ld={clone:xs,merge:Xe};var Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Gh extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new D,lc=new _t,cc=new _t;class fn extends Gh{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,n){return this.getViewBounds(t,lc,cc),n.subVectors(cc,lc)}setViewOffset(t,n,i,r,o,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Mo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,o=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,h=a.fullHeight;o+=a.offsetX*r/c,n-=a.offsetY*i/h,r*=a.width/c,i*=a.height/h}const l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const ts=-90,es=1;class Ud extends Oe{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new fn(ts,es,t,n);r.layers=this.layers,this.add(r);const o=new fn(ts,es,t,n);o.layers=this.layers,this.add(o);const a=new fn(ts,es,t,n);a.layers=this.layers,this.add(a);const l=new fn(ts,es,t,n);l.layers=this.layers,this.add(l);const c=new fn(ts,es,t,n);c.layers=this.layers,this.add(c);const h=new fn(ts,es,t,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,r,o,a,l,c]=n;for(const h of n)this.remove(h);if(t===On)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of n)this.add(h),h.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,l,c,h,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,o),t.setRenderTarget(i,1,r),t.render(n,a),t.setRenderTarget(i,2,r),t.render(n,l),t.setRenderTarget(i,3,r),t.render(n,c),t.setRenderTarget(i,4,r),t.render(n,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(n,u),t.setRenderTarget(d,f,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Hh extends Ve{constructor(t=[],n=ps,i,r,o,a,l,c,h,u){super(t,n,i,r,o,a,l,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nd extends Fi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Hh(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ee(5,5,5),o=new kn({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:ui});o.uniforms.tEquirect.value=n;const a=new ft(r,o),l=n.minFilter;return n.minFilter===Ii&&(n.minFilter=Nn),new Ud(1,10,this).update(t,a),n.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,r);t.setRenderTarget(o)}}class fe extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fd={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,o=null,a=null;const l=this._targetRay,c=this._grip,h=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const x of t.hand.values()){const g=n.getJointPose(x,i),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;h.inputState.pinching&&f>p+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=n.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Fd)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}class Ml{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=n,this.far=i}clone(){return new Ml(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Od extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Bd extends Ve{constructor(t=null,n=1,i=1,r,o,a,l,c,h=rn,u=rn,d,f){super(null,a,l,c,h,u,r,o,d,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hc extends mn{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ns=new ae,uc=new ae,Tr=[],dc=new ki,zd=new ae,Is=new ft,Ds=new bs;class wr extends ft{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new hc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,zd)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ns),dc.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(dc)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ns),Ds.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ds)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let l=0;l<i.length;l++)i[l]=r[a+l]}raycast(t,n){const i=this.matrixWorld,r=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(i),t.ray.intersectsSphere(Ds)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,ns),uc.multiplyMatrices(i,ns),Is.matrixWorld=uc,Is.raycast(t,Tr);for(let a=0,l=Tr.length;a<l;a++){const c=Tr[a];c.instanceId=o,c.object=this,n.push(c)}Tr.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new hc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bd(new Float32Array(r*this.count),r,this.count,fl,Fn));const o=this.morphTexture.source.data.data;let a=0;for(let h=0;h<i.length;h++)a+=i[h];const l=this.geometry.morphTargetsRelative?1:1-a,c=r*t;o[c]=l,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vo=new D,kd=new D,Gd=new jt;class Ai{constructor(t=new D(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const r=Vo.subVectors(i,n).cross(kd.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(Vo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:n.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||Gd.getNormalMatrix(t),r=this.coplanarPoint(Vo).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new bs,Hd=new _t(.5,.5),Ar=new D;class yl{constructor(t=new Ai,n=new Ai,i=new Ai,r=new Ai,o=new Ai,a=new Ai){this.planes=[t,n,i,r,o,a]}set(t,n,i,r,o,a){const l=this.planes;return l[0].copy(t),l[1].copy(n),l[2].copy(i),l[3].copy(r),l[4].copy(o),l[5].copy(a),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=On,i=!1){const r=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],u=o[4],d=o[5],f=o[6],p=o[7],_=o[8],x=o[9],g=o[10],m=o[11],y=o[12],M=o[13],v=o[14],b=o[15];if(r[0].setComponents(h-a,p-u,m-_,b-y).normalize(),r[1].setComponents(h+a,p+u,m+_,b+y).normalize(),r[2].setComponents(h+l,p+d,m+x,b+M).normalize(),r[3].setComponents(h-l,p-d,m-x,b-M).normalize(),i)r[4].setComponents(c,f,g,v).normalize(),r[5].setComponents(h-c,p-f,m-g,b-v).normalize();else if(r[4].setComponents(h-c,p-f,m-g,b-v).normalize(),n===On)r[5].setComponents(h+c,p+f,m+g,b+v).normalize();else if(n===Qr)r[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),yi.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);const n=Hd.distanceTo(t.center);return yi.radius=.7071067811865476+n,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const n=this.planes,i=t.center,r=-t.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Ar.x=r.normal.x>0?t.max.x:t.min.x,Ar.y=r.normal.y>0?t.max.y:t.min.y,Ar.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vh extends Es{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const eo=new D,no=new D,fc=new ae,Us=new xl,Rr=new bs,Wo=new D,pc=new D;class Vd extends Oe{constructor(t=new Be,n=new Vh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[0];for(let r=1,o=n.count;r<o;r++)eo.fromBufferAttribute(n,r-1),no.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=eo.distanceTo(no);t.setAttribute("lineDistance",new Me(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const i=this.geometry,r=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(r),Rr.radius+=o,t.ray.intersectsSphere(Rr)===!1)return;fc.copy(r).invert(),Us.copy(t.ray).applyMatrix4(fc);const l=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let x=p,g=_-1;x<g;x+=h){const m=u.getX(x),y=u.getX(x+1),M=Cr(this,t,Us,c,m,y,x);M&&n.push(M)}if(this.isLineLoop){const x=u.getX(_-1),g=u.getX(p),m=Cr(this,t,Us,c,x,g,_-1);m&&n.push(m)}}else{const p=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let x=p,g=_-1;x<g;x+=h){const m=Cr(this,t,Us,c,x,x+1,x);m&&n.push(m)}if(this.isLineLoop){const x=Cr(this,t,Us,c,_-1,p,_-1);x&&n.push(x)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){const l=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}}function Cr(s,t,n,i,r,o,a){const l=s.geometry.attributes.position;if(eo.fromBufferAttribute(l,r),no.fromBufferAttribute(l,o),n.distanceSqToSegment(eo,no,Wo,pc)>i)return;Wo.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(Wo);if(!(h<t.near||h>t.far))return{distance:h,point:pc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}class Wd extends Ve{constructor(t,n,i,r,o,a,l,c,h){super(t,n,i,r,o,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wh extends Ve{constructor(t,n,i=Ni,r,o,a,l=rn,c=rn,h,u=Ys,d=1){if(u!==Ys&&u!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:n,depth:d};super(f,r,o,a,l,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _l(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class Xh extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class io extends Be{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const o=[],a=[],l=[],c=[],h=new D,u=new _t;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=n;d++,f+=3){const p=i+d/n*r;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),l.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=n;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new io(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wn extends Be{constructor(t=1,n=1,i=1,r=32,o=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c};const h=this;r=Math.floor(r),o=Math.floor(o);const u=[],d=[],f=[],p=[];let _=0;const x=[],g=i/2;let m=0;y(),a===!1&&(t>0&&M(!0),n>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Me(d,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(p,2));function y(){const v=new D,b=new D;let E=0;const R=(n-t)/i;for(let L=0;L<=o;L++){const w=[],T=L/o,P=T*(n-t)+t;for(let N=0;N<=r;N++){const k=N/r,K=k*c+l,V=Math.sin(K),Y=Math.cos(K);b.x=P*V,b.y=-T*i+g,b.z=P*Y,d.push(b.x,b.y,b.z),v.set(V,R,Y).normalize(),f.push(v.x,v.y,v.z),p.push(k,1-T),w.push(_++)}x.push(w)}for(let L=0;L<r;L++)for(let w=0;w<o;w++){const T=x[w][L],P=x[w+1][L],N=x[w+1][L+1],k=x[w][L+1];(t>0||w!==0)&&(u.push(T,P,k),E+=3),(n>0||w!==o-1)&&(u.push(P,N,k),E+=3)}h.addGroup(m,E,0),m+=E}function M(v){const b=_,E=new _t,R=new D;let L=0;const w=v===!0?t:n,T=v===!0?1:-1;for(let N=1;N<=r;N++)d.push(0,g*T,0),f.push(0,T,0),p.push(.5,.5),_++;const P=_;for(let N=0;N<=r;N++){const K=N/r*c+l,V=Math.cos(K),Y=Math.sin(K);R.x=w*Y,R.y=g*T,R.z=w*V,d.push(R.x,R.y,R.z),f.push(0,T,0),E.x=V*.5+.5,E.y=Y*.5*T+.5,p.push(E.x,E.y),_++}for(let N=0;N<r;N++){const k=b+N,K=P+N;v===!0?u.push(K,K+1,k):u.push(K+1,K,k),L+=3}h.addGroup(m,L,v===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hi extends wn{constructor(t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(0,t,n,i,r,o,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l}}static fromJSON(t){return new hi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ho extends Be{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};const o=[],a=[];l(r),h(i),u(),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(o.slice(),3)),this.setAttribute("uv",new Me(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(y){const M=new D,v=new D,b=new D;for(let E=0;E<n.length;E+=3)p(n[E+0],M),p(n[E+1],v),p(n[E+2],b),c(M,v,b,y)}function c(y,M,v,b){const E=b+1,R=[];for(let L=0;L<=E;L++){R[L]=[];const w=y.clone().lerp(v,L/E),T=M.clone().lerp(v,L/E),P=E-L;for(let N=0;N<=P;N++)N===0&&L===E?R[L][N]=w:R[L][N]=w.clone().lerp(T,N/P)}for(let L=0;L<E;L++)for(let w=0;w<2*(E-L)-1;w++){const T=Math.floor(w/2);w%2===0?(f(R[L][T+1]),f(R[L+1][T]),f(R[L][T])):(f(R[L][T+1]),f(R[L+1][T+1]),f(R[L+1][T]))}}function h(y){const M=new D;for(let v=0;v<o.length;v+=3)M.x=o[v+0],M.y=o[v+1],M.z=o[v+2],M.normalize().multiplyScalar(y),o[v+0]=M.x,o[v+1]=M.y,o[v+2]=M.z}function u(){const y=new D;for(let M=0;M<o.length;M+=3){y.x=o[M+0],y.y=o[M+1],y.z=o[M+2];const v=g(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;a.push(v,1-b)}_(),d()}function d(){for(let y=0;y<a.length;y+=6){const M=a[y+0],v=a[y+2],b=a[y+4],E=Math.max(M,v,b),R=Math.min(M,v,b);E>.9&&R<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function f(y){o.push(y.x,y.y,y.z)}function p(y,M){const v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function _(){const y=new D,M=new D,v=new D,b=new D,E=new _t,R=new _t,L=new _t;for(let w=0,T=0;w<o.length;w+=9,T+=6){y.set(o[w+0],o[w+1],o[w+2]),M.set(o[w+3],o[w+4],o[w+5]),v.set(o[w+6],o[w+7],o[w+8]),E.set(a[T+0],a[T+1]),R.set(a[T+2],a[T+3]),L.set(a[T+4],a[T+5]),b.copy(y).add(M).add(v).divideScalar(3);const P=g(b);x(E,T+0,y,P),x(R,T+2,M,P),x(L,T+4,v,P)}}function x(y,M,v,b){b<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=b/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ho(t.vertices,t.indices,t.radius,t.details)}}class so extends ho{constructor(t=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,t,n),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new so(t.radius,t.detail)}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){const i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){const n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){const n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),o=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(r),n.push(o),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const i=this.getLengths();let r=0;const o=i.length;let a;n?a=n:a=t*i[o-1];let l=0,c=o-1,h;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),h=i[r]-a,h<0)l=r+1;else if(h>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(o-1);const u=i[r],f=i[r+1]-u,p=(a-u)/f;return(r+p)/(o-1)}getTangent(t,n){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);const a=this.getPoint(r),l=this.getPoint(o),c=n||(a.isVector2?new _t:new D);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,n){const i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){const i=new D,r=[],o=[],a=[],l=new D,c=new ae;for(let p=0;p<=t;p++){const _=p/t;r[p]=this.getTangentAt(_,new D)}o[0]=new D,a[0]=new D;let h=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=h&&(h=u,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),f<=h&&i.set(0,0,1),l.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],l),a[0].crossVectors(r[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(r[p-1],r[p]),l.length()>Number.EPSILON){l.normalize();const _=Math.acos(ne(r[p-1].dot(r[p]),-1,1));o[p].applyMatrix4(c.makeRotationAxis(l,_))}a[p].crossVectors(r[p],o[p])}if(n===!0){let p=Math.acos(ne(o[0].dot(o[t]),-1,1));p/=t,r[0].dot(l.crossVectors(o[0],o[t]))>0&&(p=-p);for(let _=1;_<=t;_++)o[_].applyMatrix4(c.makeRotationAxis(r[_],p*_)),a[_].crossVectors(r[_],o[_])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Sl extends Gn{constructor(t=0,n=0,i=1,r=1,o=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,n=new _t){const i=n,r=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(a?o=0:o=r),this.aClockwise===!0&&!a&&(o===r?o=-r:o=o-r);const l=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=h-this.aY;c=f*u-p*d+this.aX,h=f*d+p*u+this.aY}return i.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xd extends Sl{constructor(t,n,i,r,o,a){super(t,n,i,i,r,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function bl(){let s=0,t=0,n=0,i=0;function r(o,a,l,c){s=o,t=l,n=-3*o+3*a-2*l-c,i=2*o-2*a+l+c}return{initCatmullRom:function(o,a,l,c,h){r(a,l,h*(l-o),h*(c-a))},initNonuniformCatmullRom:function(o,a,l,c,h,u,d){let f=(a-o)/h-(l-o)/(h+u)+(l-a)/u,p=(l-a)/u-(c-a)/(u+d)+(c-l)/d;f*=u,p*=u,r(a,l,f,p)},calc:function(o){const a=o*o,l=a*o;return s+t*o+n*a+i*l}}}const Pr=new D,Xo=new bl,$o=new bl,qo=new bl;class $d extends Gn{constructor(t=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=r}getPoint(t,n=new D){const i=n,r=this.points,o=r.length,a=(o-(this.closed?0:1))*t;let l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/o)+1)*o:c===0&&l===o-1&&(l=o-2,c=1);let h,u;this.closed||l>0?h=r[(l-1)%o]:(Pr.subVectors(r[0],r[1]).add(r[0]),h=Pr);const d=r[l%o],f=r[(l+1)%o];if(this.closed||l+2<o?u=r[(l+2)%o]:(Pr.subVectors(r[o-1],r[o-2]).add(r[o-1]),u=Pr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(h.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),Xo.initNonuniformCatmullRom(h.x,d.x,f.x,u.x,_,x,g),$o.initNonuniformCatmullRom(h.y,d.y,f.y,u.y,_,x,g),qo.initNonuniformCatmullRom(h.z,d.z,f.z,u.z,_,x,g)}else this.curveType==="catmullrom"&&(Xo.initCatmullRom(h.x,d.x,f.x,u.x,this.tension),$o.initCatmullRom(h.y,d.y,f.y,u.y,this.tension),qo.initCatmullRom(h.z,d.z,f.z,u.z,this.tension));return i.set(Xo.calc(c),$o.calc(c),qo.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function mc(s,t,n,i,r){const o=(i-t)*.5,a=(r-n)*.5,l=s*s,c=s*l;return(2*n-2*i+o+a)*c+(-3*n+3*i-2*o-a)*l+o*s+n}function qd(s,t){const n=1-s;return n*n*t}function Yd(s,t){return 2*(1-s)*s*t}function Kd(s,t){return s*s*t}function Hs(s,t,n,i){return qd(s,t)+Yd(s,n)+Kd(s,i)}function Zd(s,t){const n=1-s;return n*n*n*t}function Jd(s,t){const n=1-s;return 3*n*n*s*t}function jd(s,t){return 3*(1-s)*s*s*t}function Qd(s,t){return s*s*s*t}function Vs(s,t,n,i,r){return Zd(s,t)+Jd(s,n)+jd(s,i)+Qd(s,r)}class $h extends Gn{constructor(t=new _t,n=new _t,i=new _t,r=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new _t){const i=n,r=this.v0,o=this.v1,a=this.v2,l=this.v3;return i.set(Vs(t,r.x,o.x,a.x,l.x),Vs(t,r.y,o.y,a.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tf extends Gn{constructor(t=new D,n=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new D){const i=n,r=this.v0,o=this.v1,a=this.v2,l=this.v3;return i.set(Vs(t,r.x,o.x,a.x,l.x),Vs(t,r.y,o.y,a.y,l.y),Vs(t,r.z,o.z,a.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qh extends Gn{constructor(t=new _t,n=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new _t){const i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new _t){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ef extends Gn{constructor(t=new D,n=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new D){const i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new D){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yh extends Gn{constructor(t=new _t,n=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new _t){const i=n,r=this.v0,o=this.v1,a=this.v2;return i.set(Hs(t,r.x,o.x,a.x),Hs(t,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nf extends Gn{constructor(t=new D,n=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new D){const i=n,r=this.v0,o=this.v1,a=this.v2;return i.set(Hs(t,r.x,o.x,a.x),Hs(t,r.y,o.y,a.y),Hs(t,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kh extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new _t){const i=n,r=this.points,o=(r.length-1)*t,a=Math.floor(o),l=o-a,c=r[a===0?a:a-1],h=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(mc(l,c.x,h.x,u.x,d.x),mc(l,c.y,h.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const r=t.points[n];this.points.push(new _t().fromArray(r))}return this}}var ja=Object.freeze({__proto__:null,ArcCurve:Xd,CatmullRomCurve3:$d,CubicBezierCurve:$h,CubicBezierCurve3:tf,EllipseCurve:Sl,LineCurve:qh,LineCurve3:ef,QuadraticBezierCurve:Yh,QuadraticBezierCurve3:nf,SplineCurve:Kh});class sf extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ja[i](n,t))}return this}getPoint(t,n){const i=t*this.getLength(),r=this.getCurveLengths();let o=0;for(;o<r.length;){if(r[o]>=i){const a=r[o]-i,l=this.curves[o],c=l.getLength(),h=c===0?0:1-a/c;return l.getPointAt(h,n)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let i;for(let r=0,o=this.curves;r<o.length;r++){const a=o[r],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let h=0;h<c.length;h++){const u=c[h];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){const r=t.curves[n];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){const r=t.curves[n];this.curves.push(new ja[r.type]().fromJSON(r))}return this}}class gc extends sf{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const i=new qh(this.currentPoint.clone(),new _t(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,r){const o=new Yh(this.currentPoint.clone(),new _t(t,n),new _t(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(t,n,i,r,o,a){const l=new $h(this.currentPoint.clone(),new _t(t,n),new _t(i,r),new _t(o,a));return this.curves.push(l),this.currentPoint.set(o,a),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),i=new Kh(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,r,o,a){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,n+c,i,r,o,a),this}absarc(t,n,i,r,o,a){return this.absellipse(t,n,i,i,r,o,a),this}ellipse(t,n,i,r,o,a,l,c){const h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,n+u,i,r,o,a,l,c),this}absellipse(t,n,i,r,o,a,l,c){const h=new Sl(t,n,i,r,o,a,l,c);if(this.curves.length>0){const d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);const u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class El extends gc{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){const r=t.holes[n];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){const r=t.holes[n];this.holes.push(new gc().fromJSON(r))}return this}}function rf(s,t,n=2){const i=t&&t.length,r=i?t[0]*n:s.length;let o=Zh(s,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,h;if(i&&(o=hf(s,t,o,n)),s.length>80*n){l=1/0,c=1/0;let u=-1/0,d=-1/0;for(let f=n;f<r;f+=n){const p=s[f],_=s[f+1];p<l&&(l=p),_<c&&(c=_),p>u&&(u=p),_>d&&(d=_)}h=Math.max(u-l,d-c),h=h!==0?32767/h:0}return Js(o,a,n,l,c,h,0),a}function Zh(s,t,n,i,r){let o;if(r===yf(s,t,n,i)>0)for(let a=t;a<n;a+=i)o=_c(a/i|0,s[a],s[a+1],o);else for(let a=n-i;a>=t;a-=i)o=_c(a/i|0,s[a],s[a+1],o);return o&&vs(o,o.next)&&(Qs(o),o=o.next),o}function Oi(s,t){if(!s)return s;t||(t=s);let n=s,i;do if(i=!1,!n.steiner&&(vs(n,n.next)||Re(n.prev,n,n.next)===0)){if(Qs(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Js(s,t,n,i,r,o,a){if(!s)return;!a&&o&&mf(s,i,r,o);let l=s;for(;s.prev!==s.next;){const c=s.prev,h=s.next;if(o?af(s,i,r,o):of(s)){t.push(c.i,s.i,h.i),Qs(s),s=h.next,l=h.next;continue}if(s=h,s===l){a?a===1?(s=lf(Oi(s),t),Js(s,t,n,i,r,o,2)):a===2&&cf(s,t,n,i,r,o):Js(Oi(s),t,n,i,r,o,1);break}}}function of(s){const t=s.prev,n=s,i=s.next;if(Re(t,n,i)>=0)return!1;const r=t.x,o=n.x,a=i.x,l=t.y,c=n.y,h=i.y,u=Math.min(r,o,a),d=Math.min(l,c,h),f=Math.max(r,o,a),p=Math.max(l,c,h);let _=i.next;for(;_!==t;){if(_.x>=u&&_.x<=f&&_.y>=d&&_.y<=p&&Bs(r,l,o,c,a,h,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function af(s,t,n,i){const r=s.prev,o=s,a=s.next;if(Re(r,o,a)>=0)return!1;const l=r.x,c=o.x,h=a.x,u=r.y,d=o.y,f=a.y,p=Math.min(l,c,h),_=Math.min(u,d,f),x=Math.max(l,c,h),g=Math.max(u,d,f),m=Qa(p,_,t,n,i),y=Qa(x,g,t,n,i);let M=s.prevZ,v=s.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=p&&M.x<=x&&M.y>=_&&M.y<=g&&M!==r&&M!==a&&Bs(l,u,c,d,h,f,M.x,M.y)&&Re(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=p&&v.x<=x&&v.y>=_&&v.y<=g&&v!==r&&v!==a&&Bs(l,u,c,d,h,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=x&&M.y>=_&&M.y<=g&&M!==r&&M!==a&&Bs(l,u,c,d,h,f,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=_&&v.y<=g&&v!==r&&v!==a&&Bs(l,u,c,d,h,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function lf(s,t){let n=s;do{const i=n.prev,r=n.next.next;!vs(i,r)&&jh(i,n,n.next,r)&&js(i,r)&&js(r,i)&&(t.push(i.i,n.i,r.i),Qs(n),Qs(n.next),n=s=r),n=n.next}while(n!==s);return Oi(n)}function cf(s,t,n,i,r,o){let a=s;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&xf(a,l)){let c=Qh(a,l);a=Oi(a,a.next),c=Oi(c,c.next),Js(a,t,n,i,r,o,0),Js(c,t,n,i,r,o,0);return}l=l.next}a=a.next}while(a!==s)}function hf(s,t,n,i){const r=[];for(let o=0,a=t.length;o<a;o++){const l=t[o]*i,c=o<a-1?t[o+1]*i:s.length,h=Zh(s,l,c,i,!1);h===h.next&&(h.steiner=!0),r.push(_f(h))}r.sort(uf);for(let o=0;o<r.length;o++)n=df(r[o],n);return n}function uf(s,t){let n=s.x-t.x;if(n===0&&(n=s.y-t.y,n===0)){const i=(s.next.y-s.y)/(s.next.x-s.x),r=(t.next.y-t.y)/(t.next.x-t.x);n=i-r}return n}function df(s,t){const n=ff(s,t);if(!n)return t;const i=Qh(n,s);return Oi(i,i.next),Oi(n,n.next)}function ff(s,t){let n=t;const i=s.x,r=s.y;let o=-1/0,a;if(vs(s,n))return n;do{if(vs(s,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const d=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>o&&(o=d,a=n.x<n.next.x?n:n.next,d===i))return a}n=n.next}while(n!==t);if(!a)return null;const l=a,c=a.x,h=a.y;let u=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&Jh(r<h?i:o,r,c,h,r<h?o:i,r,n.x,n.y)){const d=Math.abs(r-n.y)/(i-n.x);js(n,s)&&(d<u||d===u&&(n.x>a.x||n.x===a.x&&pf(a,n)))&&(a=n,u=d)}n=n.next}while(n!==l);return a}function pf(s,t){return Re(s.prev,s,t.prev)<0&&Re(t.next,s,s.next)<0}function mf(s,t,n,i){let r=s;do r.z===0&&(r.z=Qa(r.x,r.y,t,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==s);r.prevZ.nextZ=null,r.prevZ=null,gf(r)}function gf(s){let t,n=1;do{let i=s,r;s=null;let o=null;for(t=0;i;){t++;let a=i,l=0;for(let h=0;h<n&&(l++,a=a.nextZ,!!a);h++);let c=n;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,l--):(r=a,a=a.nextZ,c--),o?o.nextZ=r:s=r,r.prevZ=o,o=r;i=a}o.nextZ=null,n*=2}while(t>1);return s}function Qa(s,t,n,i,r){return s=(s-n)*r|0,t=(t-i)*r|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function _f(s){let t=s,n=s;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==s);return n}function Jh(s,t,n,i,r,o,a,l){return(r-a)*(t-l)>=(s-a)*(o-l)&&(s-a)*(i-l)>=(n-a)*(t-l)&&(n-a)*(o-l)>=(r-a)*(i-l)}function Bs(s,t,n,i,r,o,a,l){return!(s===a&&t===l)&&Jh(s,t,n,i,r,o,a,l)}function xf(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!vf(s,t)&&(js(s,t)&&js(t,s)&&Mf(s,t)&&(Re(s.prev,s,t.prev)||Re(s,t.prev,t))||vs(s,t)&&Re(s.prev,s,s.next)>0&&Re(t.prev,t,t.next)>0)}function Re(s,t,n){return(t.y-s.y)*(n.x-t.x)-(t.x-s.x)*(n.y-t.y)}function vs(s,t){return s.x===t.x&&s.y===t.y}function jh(s,t,n,i){const r=Ir(Re(s,t,n)),o=Ir(Re(s,t,i)),a=Ir(Re(n,i,s)),l=Ir(Re(n,i,t));return!!(r!==o&&a!==l||r===0&&Lr(s,n,t)||o===0&&Lr(s,i,t)||a===0&&Lr(n,s,i)||l===0&&Lr(n,t,i))}function Lr(s,t,n){return t.x<=Math.max(s.x,n.x)&&t.x>=Math.min(s.x,n.x)&&t.y<=Math.max(s.y,n.y)&&t.y>=Math.min(s.y,n.y)}function Ir(s){return s>0?1:s<0?-1:0}function vf(s,t){let n=s;do{if(n.i!==s.i&&n.next.i!==s.i&&n.i!==t.i&&n.next.i!==t.i&&jh(n,n.next,s,t))return!0;n=n.next}while(n!==s);return!1}function js(s,t){return Re(s.prev,s,s.next)<0?Re(s,t,s.next)>=0&&Re(s,s.prev,t)>=0:Re(s,t,s.prev)<0||Re(s,s.next,t)<0}function Mf(s,t){let n=s,i=!1;const r=(s.x+t.x)/2,o=(s.y+t.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&r<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==s);return i}function Qh(s,t){const n=tl(s.i,s.x,s.y),i=tl(t.i,t.x,t.y),r=s.next,o=t.prev;return s.next=t,t.prev=s,n.next=r,r.prev=n,i.next=n,n.prev=i,o.next=i,i.prev=o,i}function _c(s,t,n,i){const r=tl(s,t,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Qs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tl(s,t,n){return{i:s,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yf(s,t,n,i){let r=0;for(let o=t,a=n-i;o<n;o+=i)r+=(s[a]-s[o])*(s[o+1]+s[a+1]),a=o;return r}class Sf{static triangulate(t,n,i=2){return rf(t,n,i)}}class rs{static area(t){const n=t.length;let i=0;for(let r=n-1,o=0;o<n;r=o++)i+=t[r].x*t[o].y-t[o].x*t[r].y;return i*.5}static isClockWise(t){return rs.area(t)<0}static triangulateShape(t,n){const i=[],r=[],o=[];xc(t),vc(i,t);let a=t.length;n.forEach(xc);for(let c=0;c<n.length;c++)r.push(a),a+=n[c].length,vc(i,n[c]);const l=Sf.triangulate(i,r);for(let c=0;c<l.length;c+=3)o.push(l.slice(c,c+3));return o}}function xc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function vc(s,t){for(let n=0;n<t.length;n++)s.push(t[n].x),s.push(t[n].y)}class uo extends Be{constructor(t=new El([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];const i=this,r=[],o=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];a(h)}this.setAttribute("position",new Me(r,3)),this.setAttribute("uv",new Me(o,2)),this.computeVertexNormals();function a(l){const c=[],h=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1;let f=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,_=n.bevelSize!==void 0?n.bevelSize:p-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3;const m=n.extrudePath,y=n.UVGenerator!==void 0?n.UVGenerator:bf;let M,v=!1,b,E,R,L;m&&(M=m.getSpacedPoints(u),v=!0,f=!1,b=m.computeFrenetFrames(u,!1),E=new D,R=new D,L=new D),f||(g=0,p=0,_=0,x=0);const w=l.extractPoints(h);let T=w.shape;const P=w.holes;if(!rs.isClockWise(T)){T=T.reverse();for(let st=0,et=P.length;st<et;st++){const tt=P[st];rs.isClockWise(tt)&&(P[st]=tt.reverse())}}function k(st){const tt=10000000000000001e-36;let j=st[0];for(let pt=1;pt<=st.length;pt++){const at=pt%st.length,mt=st[at],qt=mt.x-j.x,Xt=mt.y-j.y,C=qt*qt+Xt*Xt,S=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(j.x),Math.abs(j.y)),B=tt*S*S;if(C<=B){st.splice(at,1),pt--;continue}j=mt}}k(T),P.forEach(k);const K=P.length,V=T;for(let st=0;st<K;st++){const et=P[st];T=T.concat(et)}function Y(st,et,tt){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(et,tt)}const Q=T.length;function z(st,et,tt){let j,pt,at;const mt=st.x-et.x,qt=st.y-et.y,Xt=tt.x-st.x,C=tt.y-st.y,S=mt*mt+qt*qt,B=mt*C-qt*Xt;if(Math.abs(B)>Number.EPSILON){const W=Math.sqrt(S),it=Math.sqrt(Xt*Xt+C*C),q=et.x-qt/W,Dt=et.y+mt/W,dt=tt.x-C/it,Pt=tt.y+Xt/it,Lt=((dt-q)*C-(Pt-Dt)*Xt)/(mt*C-qt*Xt);j=q+mt*Lt-st.x,pt=Dt+qt*Lt-st.y;const lt=j*j+pt*pt;if(lt<=2)return new _t(j,pt);at=Math.sqrt(lt/2)}else{let W=!1;mt>Number.EPSILON?Xt>Number.EPSILON&&(W=!0):mt<-Number.EPSILON?Xt<-Number.EPSILON&&(W=!0):Math.sign(qt)===Math.sign(C)&&(W=!0),W?(j=-qt,pt=mt,at=Math.sqrt(S)):(j=mt,pt=qt,at=Math.sqrt(S/2))}return new _t(j/at,pt/at)}const ot=[];for(let st=0,et=V.length,tt=et-1,j=st+1;st<et;st++,tt++,j++)tt===et&&(tt=0),j===et&&(j=0),ot[st]=z(V[st],V[tt],V[j]);const xt=[];let bt,$t=ot.concat();for(let st=0,et=K;st<et;st++){const tt=P[st];bt=[];for(let j=0,pt=tt.length,at=pt-1,mt=j+1;j<pt;j++,at++,mt++)at===pt&&(at=0),mt===pt&&(mt=0),bt[j]=z(tt[j],tt[at],tt[mt]);xt.push(bt),$t=$t.concat(bt)}let re;if(g===0)re=rs.triangulateShape(V,P);else{const st=[],et=[];for(let tt=0;tt<g;tt++){const j=tt/g,pt=p*Math.cos(j*Math.PI/2),at=_*Math.sin(j*Math.PI/2)+x;for(let mt=0,qt=V.length;mt<qt;mt++){const Xt=Y(V[mt],ot[mt],at);Nt(Xt.x,Xt.y,-pt),j===0&&st.push(Xt)}for(let mt=0,qt=K;mt<qt;mt++){const Xt=P[mt];bt=xt[mt];const C=[];for(let S=0,B=Xt.length;S<B;S++){const W=Y(Xt[S],bt[S],at);Nt(W.x,W.y,-pt),j===0&&C.push(W)}j===0&&et.push(C)}}re=rs.triangulateShape(st,et)}const de=re.length,oe=_+x;for(let st=0;st<Q;st++){const et=f?Y(T[st],$t[st],oe):T[st];v?(R.copy(b.normals[0]).multiplyScalar(et.x),E.copy(b.binormals[0]).multiplyScalar(et.y),L.copy(M[0]).add(R).add(E),Nt(L.x,L.y,L.z)):Nt(et.x,et.y,0)}for(let st=1;st<=u;st++)for(let et=0;et<Q;et++){const tt=f?Y(T[et],$t[et],oe):T[et];v?(R.copy(b.normals[st]).multiplyScalar(tt.x),E.copy(b.binormals[st]).multiplyScalar(tt.y),L.copy(M[st]).add(R).add(E),Nt(L.x,L.y,L.z)):Nt(tt.x,tt.y,d/u*st)}for(let st=g-1;st>=0;st--){const et=st/g,tt=p*Math.cos(et*Math.PI/2),j=_*Math.sin(et*Math.PI/2)+x;for(let pt=0,at=V.length;pt<at;pt++){const mt=Y(V[pt],ot[pt],j);Nt(mt.x,mt.y,d+tt)}for(let pt=0,at=P.length;pt<at;pt++){const mt=P[pt];bt=xt[pt];for(let qt=0,Xt=mt.length;qt<Xt;qt++){const C=Y(mt[qt],bt[qt],j);v?Nt(C.x,C.y+M[u-1].y,M[u-1].x+tt):Nt(C.x,C.y,d+tt)}}}J(),rt();function J(){const st=r.length/3;if(f){let et=0,tt=Q*et;for(let j=0;j<de;j++){const pt=re[j];Ct(pt[2]+tt,pt[1]+tt,pt[0]+tt)}et=u+g*2,tt=Q*et;for(let j=0;j<de;j++){const pt=re[j];Ct(pt[0]+tt,pt[1]+tt,pt[2]+tt)}}else{for(let et=0;et<de;et++){const tt=re[et];Ct(tt[2],tt[1],tt[0])}for(let et=0;et<de;et++){const tt=re[et];Ct(tt[0]+Q*u,tt[1]+Q*u,tt[2]+Q*u)}}i.addGroup(st,r.length/3-st,0)}function rt(){const st=r.length/3;let et=0;Tt(V,et),et+=V.length;for(let tt=0,j=P.length;tt<j;tt++){const pt=P[tt];Tt(pt,et),et+=pt.length}i.addGroup(st,r.length/3-st,1)}function Tt(st,et){let tt=st.length;for(;--tt>=0;){const j=tt;let pt=tt-1;pt<0&&(pt=st.length-1);for(let at=0,mt=u+g*2;at<mt;at++){const qt=Q*at,Xt=Q*(at+1),C=et+j+qt,S=et+pt+qt,B=et+pt+Xt,W=et+j+Xt;ie(C,S,B,W)}}}function Nt(st,et,tt){c.push(st),c.push(et),c.push(tt)}function Ct(st,et,tt){ye(st),ye(et),ye(tt);const j=r.length/3,pt=y.generateTopUV(i,r,j-3,j-2,j-1);I(pt[0]),I(pt[1]),I(pt[2])}function ie(st,et,tt,j){ye(st),ye(et),ye(j),ye(et),ye(tt),ye(j);const pt=r.length/3,at=y.generateSideWallUV(i,r,pt-6,pt-3,pt-2,pt-1);I(at[0]),I(at[1]),I(at[3]),I(at[1]),I(at[2]),I(at[3])}function ye(st){r.push(c[st*3+0]),r.push(c[st*3+1]),r.push(c[st*3+2])}function I(st){o.push(st.x),o.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return Ef(n,i,t)}static fromJSON(t,n){const i=[];for(let o=0,a=t.shapes.length;o<a;o++){const l=n[t.shapes[o]];i.push(l)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new ja[r.type]().fromJSON(r)),new uo(i,t.options)}}const bf={generateTopUV:function(s,t,n,i,r){const o=t[n*3],a=t[n*3+1],l=t[i*3],c=t[i*3+1],h=t[r*3],u=t[r*3+1];return[new _t(o,a),new _t(l,c),new _t(h,u)]},generateSideWallUV:function(s,t,n,i,r,o){const a=t[n*3],l=t[n*3+1],c=t[n*3+2],h=t[i*3],u=t[i*3+1],d=t[i*3+2],f=t[r*3],p=t[r*3+1],_=t[r*3+2],x=t[o*3],g=t[o*3+1],m=t[o*3+2];return Math.abs(l-u)<Math.abs(a-h)?[new _t(a,1-c),new _t(h,1-d),new _t(f,1-_),new _t(x,1-m)]:[new _t(l,1-c),new _t(u,1-d),new _t(p,1-_),new _t(g,1-m)]}};function Ef(s,t,n){if(n.shapes=[],Array.isArray(s))for(let i=0,r=s.length;i<r;i++){const o=s[i];n.shapes.push(o.uuid)}else n.shapes.push(s.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}class mi extends ho{constructor(t=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new mi(t.radius,t.detail)}}class an extends Be{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};const o=t/2,a=n/2,l=Math.floor(i),c=Math.floor(r),h=l+1,u=c+1,d=t/l,f=n/c,p=[],_=[],x=[],g=[];for(let m=0;m<u;m++){const y=m*f-a;for(let M=0;M<h;M++){const v=M*d-o;_.push(v,-y,0),x.push(0,0,1),g.push(M/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<l;y++){const M=y+h*m,v=y+h*(m+1),b=y+1+h*(m+1),E=y+1+h*m;p.push(M,v,E),p.push(v,b,E)}this.setIndex(p),this.setAttribute("position",new Me(_,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bi extends Be{constructor(t=1,n=32,i=16,r=0,o=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:o,thetaStart:a,thetaLength:l},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(a+l,Math.PI);let h=0;const u=[],d=new D,f=new D,p=[],_=[],x=[],g=[];for(let m=0;m<=i;m++){const y=[],M=m/i;let v=0;m===0&&a===0?v=.5/n:m===i&&c===Math.PI&&(v=-.5/n);for(let b=0;b<=n;b++){const E=b/n;d.x=-t*Math.cos(r+E*o)*Math.sin(a+M*l),d.y=t*Math.cos(a+M*l),d.z=t*Math.sin(r+E*o)*Math.sin(a+M*l),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(E+v,1-M),y.push(h++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<n;y++){const M=u[m][y+1],v=u[m][y],b=u[m+1][y],E=u[m+1][y+1];(m!==0||a>0)&&p.push(M,v,E),(m!==i-1||c<Math.PI)&&p.push(v,b,E)}this.setIndex(p),this.setAttribute("position",new Me(_,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tl extends Be{constructor(t=1,n=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);const a=[],l=[],c=[],h=[],u=new D,d=new D,f=new D;for(let p=0;p<=i;p++)for(let _=0;_<=r;_++){const x=_/r*o,g=p/i*Math.PI*2;d.x=(t+n*Math.cos(g))*Math.cos(x),d.y=(t+n*Math.cos(g))*Math.sin(x),d.z=n*Math.sin(g),l.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),h.push(_/r),h.push(p/i)}for(let p=1;p<=i;p++)for(let _=1;_<=r;_++){const x=(r+1)*p+_-1,g=(r+1)*(p-1)+_-1,m=(r+1)*(p-1)+_,y=(r+1)*p+_;a.push(x,g,y),a.push(g,m,y)}this.setIndex(a),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Zt extends Es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Tf extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wf extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class wl extends Oe{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class Af extends wl{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}const Yo=new ae,Mc=new D,yc=new D;class Rf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yl,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,i=this.matrix;Mc.setFromMatrixPosition(t.matrixWorld),n.position.copy(Mc),yc.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(yc),n.updateMatrixWorld(),Yo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yo,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class tu extends Gh{constructor(t=-1,n=1,i=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-t,a=i+t,l=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Cf extends Rf{constructor(){super(new tu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pf extends wl{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Cf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Lf extends wl{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class If extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Sc=new ae;class Df{constructor(t,n,i=0,r=1/0){this.ray=new xl(t,n),this.near=i,this.far=r,this.camera=null,this.layers=new vl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Sc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sc),this}intersectObject(t,n=!0,i=[]){return el(t,this,i,n),i.sort(bc),i}intersectObjects(t,n=!0,i=[]){for(let r=0,o=t.length;r<o;r++)el(t[r],this,i,n);return i.sort(bc),i}}function bc(s,t){return s.distance-t.distance}function el(s,t,n,i){let r=!0;if(s.layers.test(t.layers)&&s.raycast(t,n)===!1&&(r=!1),r===!0&&i===!0){const o=s.children;for(let a=0,l=o.length;a<l;a++)el(o[a],t,n,!0)}}function Ec(s,t,n,i){const r=Uf(i);switch(n){case Ph:return s*t;case fl:return s*t/r.components*r.byteLength;case pl:return s*t/r.components*r.byteLength;case Ih:return s*t*2/r.components*r.byteLength;case ml:return s*t*2/r.components*r.byteLength;case Lh:return s*t*3/r.components*r.byteLength;case En:return s*t*4/r.components*r.byteLength;case gl:return s*t*4/r.components*r.byteLength;case Wr:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $r:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ba:case Ta:return Math.max(s,16)*Math.max(t,8)/4;case Sa:case Ea:return Math.max(s,8)*Math.max(t,8)/2;case wa:case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Na:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ka:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Va:case Wa:case Xa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case $a:case qa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ya:case Ka:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Uf(s){switch(s){case zn:case wh:return{byteLength:1,components:1};case $s:case Ah:case nr:return{byteLength:2,components:1};case ul:case dl:return{byteLength:2,components:4};case Ni:case hl:case Fn:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cl);function eu(){let s=null,t=!1,n=null,i=null;function r(o,a){n(o,a),i=s.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=s.requestAnimationFrame(r),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){s=o}}}function Nf(s){const t=new WeakMap;function n(l,c){const h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){const u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){const _=d[f],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){const x=d[p];s.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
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
#endif`,Vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bp=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ap=`uniform bool receiveShadow;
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
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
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
#endif`,Up=`struct PhysicalMaterial {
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
}`,Np=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Vm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,t0=`#define MATCAP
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
}`,e0=`#define NORMAL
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
}`,n0=`#define NORMAL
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
}`,i0=`#define PHONG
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
}`,s0=`#define PHONG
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
}`,r0=`#define STANDARD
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
}`,o0=`#define STANDARD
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
}`,a0=`#define TOON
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
}`,l0=`#define TOON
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
}`,c0=`uniform float size;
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,d0=`uniform vec3 color;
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
}`,f0=`uniform float rotation;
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
}`,p0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Ff,alphahash_pars_fragment:Of,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:kf,alphatest_pars_fragment:Gf,aomap_fragment:Hf,aomap_pars_fragment:Vf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:$f,beginnormal_vertex:qf,bsdfs:Yf,iridescence_fragment:Kf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:tp,color_fragment:ep,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,cube_uv_reflection_fragment:op,defaultnormal_vertex:ap,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:dp,colorspace_pars_fragment:fp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Rp,envmap_vertex:xp,fog_vertex:vp,fog_pars_vertex:Mp,fog_fragment:yp,fog_pars_fragment:Sp,gradientmap_pars_fragment:bp,lightmap_pars_fragment:Ep,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:wp,lights_pars_begin:Ap,lights_toon_fragment:Cp,lights_toon_pars_fragment:Pp,lights_phong_fragment:Lp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Dp,lights_physical_pars_fragment:Up,lights_fragment_begin:Np,lights_fragment_maps:Fp,lights_fragment_end:Op,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:Gp,map_fragment:Hp,map_pars_fragment:Vp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:qp,morphinstance_vertex:Yp,morphcolor_vertex:Kp,morphnormal_vertex:Zp,morphtarget_pars_vertex:Jp,morphtarget_vertex:jp,normal_fragment_begin:Qp,normal_fragment_maps:tm,normal_pars_fragment:em,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:am,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:dm,dithering_fragment:fm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:xm,shadowmap_vertex:vm,shadowmask_pars_fragment:Mm,skinbase_vertex:ym,skinning_pars_vertex:Sm,skinning_vertex:bm,skinnormal_vertex:Em,specularmap_fragment:Tm,specularmap_pars_fragment:wm,tonemapping_fragment:Am,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Pm,uv_pars_fragment:Lm,uv_pars_vertex:Im,uv_vertex:Dm,worldpos_vertex:Um,background_vert:Nm,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:km,depth_vert:Gm,depth_frag:Hm,distanceRGBA_vert:Vm,distanceRGBA_frag:Wm,equirect_vert:Xm,equirect_frag:$m,linedashed_vert:qm,linedashed_frag:Ym,meshbasic_vert:Km,meshbasic_frag:Zm,meshlambert_vert:Jm,meshlambert_frag:jm,meshmatcap_vert:Qm,meshmatcap_frag:t0,meshnormal_vert:e0,meshnormal_frag:n0,meshphong_vert:i0,meshphong_frag:s0,meshphysical_vert:r0,meshphysical_frag:o0,meshtoon_vert:a0,meshtoon_frag:l0,points_vert:c0,points_frag:h0,shadow_vert:u0,shadow_frag:d0,sprite_vert:f0,sprite_frag:p0},vt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Un={basic:{uniforms:Xe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Xe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Xe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Xe([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Xe([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Xe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Xe([vt.points,vt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Xe([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Xe([vt.common,vt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Xe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Xe([vt.sprite,vt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Xe([vt.common,vt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Xe([vt.lights,vt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Un.physical={uniforms:Xe([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Dr={r:0,b:0,g:0},Si=new _n,m0=new ae;function g0(s,t,n,i,r,o,a){const l=new Bt(0);let c=o===!0?0:1,h,u,d=null,f=0,p=null;function _(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?n:t).get(v)),v}function x(M){let v=!1;const b=_(M);b===null?m(l,c):b&&b.isColor&&(m(b,1),v=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,v){const b=_(v);b&&(b.isCubeTexture||b.mapping===co)?(u===void 0&&(u=new ft(new ee(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:xs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Si.copy(v.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(Si)),u.material.toneMapped=ce.getTransfer(b.colorSpace)!==_e,(d!==b||f!==b.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,d=b,f=b.version,p=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new ft(new an(2,2),new kn({name:"BackgroundMaterial",uniforms:xs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=ce.getTransfer(b.colorSpace)!==_e,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=b,f=b.version,p=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function m(M,v){M.getRGB(Dr,kh(s)),i.buffers.color.setClear(Dr.r,Dr.g,Dr.b,v,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return l},setClearColor:function(M,v=1){l.set(M),c=v,m(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(l,c)},render:x,addToRenderList:g,dispose:y}}function _0(s,t){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=f(null);let o=r,a=!1;function l(T,P,N,k,K){let V=!1;const Y=d(k,N,P);o!==Y&&(o=Y,h(o.object)),V=p(T,k,N,K),V&&_(T,k,N,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(T,P,N,k),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return s.createVertexArray()}function h(T){return s.bindVertexArray(T)}function u(T){return s.deleteVertexArray(T)}function d(T,P,N){const k=N.wireframe===!0;let K=i[T.id];K===void 0&&(K={},i[T.id]=K);let V=K[P.id];V===void 0&&(V={},K[P.id]=V);let Y=V[k];return Y===void 0&&(Y=f(c()),V[k]=Y),Y}function f(T){const P=[],N=[],k=[];for(let K=0;K<n;K++)P[K]=0,N[K]=0,k[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:k,object:T,attributes:{},index:null}}function p(T,P,N,k){const K=o.attributes,V=P.attributes;let Y=0;const Q=N.getAttributes();for(const z in Q)if(Q[z].location>=0){const xt=K[z];let bt=V[z];if(bt===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(bt=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(bt=T.instanceColor)),xt===void 0||xt.attribute!==bt||bt&&xt.data!==bt.data)return!0;Y++}return o.attributesNum!==Y||o.index!==k}function _(T,P,N,k){const K={},V=P.attributes;let Y=0;const Q=N.getAttributes();for(const z in Q)if(Q[z].location>=0){let xt=V[z];xt===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(xt=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(xt=T.instanceColor));const bt={};bt.attribute=xt,xt&&xt.data&&(bt.data=xt.data),K[z]=bt,Y++}o.attributes=K,o.attributesNum=Y,o.index=k}function x(){const T=o.newAttributes;for(let P=0,N=T.length;P<N;P++)T[P]=0}function g(T){m(T,0)}function m(T,P){const N=o.newAttributes,k=o.enabledAttributes,K=o.attributeDivisors;N[T]=1,k[T]===0&&(s.enableVertexAttribArray(T),k[T]=1),K[T]!==P&&(s.vertexAttribDivisor(T,P),K[T]=P)}function y(){const T=o.newAttributes,P=o.enabledAttributes;for(let N=0,k=P.length;N<k;N++)P[N]!==T[N]&&(s.disableVertexAttribArray(N),P[N]=0)}function M(T,P,N,k,K,V,Y){Y===!0?s.vertexAttribIPointer(T,P,N,K,V):s.vertexAttribPointer(T,P,N,k,K,V)}function v(T,P,N,k){x();const K=k.attributes,V=N.getAttributes(),Y=P.defaultAttributeValues;for(const Q in V){const z=V[Q];if(z.location>=0){let ot=K[Q];if(ot===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(ot=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(ot=T.instanceColor)),ot!==void 0){const xt=ot.normalized,bt=ot.itemSize,$t=t.get(ot);if($t===void 0)continue;const re=$t.buffer,de=$t.type,oe=$t.bytesPerElement,J=de===s.INT||de===s.UNSIGNED_INT||ot.gpuType===hl;if(ot.isInterleavedBufferAttribute){const rt=ot.data,Tt=rt.stride,Nt=ot.offset;if(rt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<z.locationSize;Ct++)m(z.location+Ct,rt.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ct=0;Ct<z.locationSize;Ct++)g(z.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,re);for(let Ct=0;Ct<z.locationSize;Ct++)M(z.location+Ct,bt/z.locationSize,de,xt,Tt*oe,(Nt+bt/z.locationSize*Ct)*oe,J)}else{if(ot.isInstancedBufferAttribute){for(let rt=0;rt<z.locationSize;rt++)m(z.location+rt,ot.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let rt=0;rt<z.locationSize;rt++)g(z.location+rt);s.bindBuffer(s.ARRAY_BUFFER,re);for(let rt=0;rt<z.locationSize;rt++)M(z.location+rt,bt/z.locationSize,de,xt,bt*oe,bt/z.locationSize*rt*oe,J)}}else if(Y!==void 0){const xt=Y[Q];if(xt!==void 0)switch(xt.length){case 2:s.vertexAttrib2fv(z.location,xt);break;case 3:s.vertexAttrib3fv(z.location,xt);break;case 4:s.vertexAttrib4fv(z.location,xt);break;default:s.vertexAttrib1fv(z.location,xt)}}}}y()}function b(){L();for(const T in i){const P=i[T];for(const N in P){const k=P[N];for(const K in k)u(k[K].object),delete k[K];delete P[N]}delete i[T]}}function E(T){if(i[T.id]===void 0)return;const P=i[T.id];for(const N in P){const k=P[N];for(const K in k)u(k[K].object),delete k[K];delete P[N]}delete i[T.id]}function R(T){for(const P in i){const N=i[P];if(N[T.id]===void 0)continue;const k=N[T.id];for(const K in k)u(k[K].object),delete k[K];delete N[T.id]}}function L(){w(),a=!0,o!==r&&(o=r,h(o.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:L,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function x0(s,t,n){let i;function r(h){i=h}function o(h,u){s.drawArrays(i,h,u),n.update(u,i,1)}function a(h,u,d){d!==0&&(s.drawArraysInstanced(i,h,u,d),n.update(u,i,d))}function l(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=u[_];n.update(p,i,1)}function c(h,u,d,f){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<h.length;_++)a(h[_],u[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,u,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=u[x]*f[x];n.update(_,i,1)}}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function v0(s,t,n,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");r=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==En&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(R){const L=R===nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==zn&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Fn&&!L)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp";const u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=_>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:b,maxSamples:E}}function M0(s){const t=this;let n=null,i=0,r=!1,o=!1;const a=new Ai,l=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){n=u(d,f,0)},this.setState=function(d,f,p){const _=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!r||_===null||_.length===0||o&&!g)o?u(null):h();else{const y=o?0:i,M=y*4;let v=m.clippingState||null;c.value=v,v=u(_,f,M,p);for(let b=0;b!==M;++b)v[b]=n[b];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,p,_){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=c.value,_!==!0||g===null){const m=p+x*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=p;M!==x;++M,v+=4)a.copy(d[M]).applyMatrix4(y,l),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function y0(s){let t=new WeakMap;function n(a,l){return l===va?a.mapping=ps:l===Ma&&(a.mapping=ms),a}function i(a){if(a&&a.isTexture){const l=a.mapping;if(l===va||l===Ma)if(t.has(a)){const c=t.get(a).texture;return n(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const h=new Nd(c.height);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",r),n(h.texture,a.mapping)}else return null}}return a}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const os=4,Tc=[.125,.215,.35,.446,.526,.582],Pi=20,Ko=new tu,wc=new Bt;let Zo=null,Jo=0,jo=0,Qo=!1;const Ri=(1+Math.sqrt(5))/2,is=1/Ri,Ac=[new D(-Ri,is,0),new D(Ri,is,0),new D(-is,0,Ri),new D(is,0,Ri),new D(0,Ri,-is),new D(0,Ri,is),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],S0=new D;class Rc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,o={}){const{size:a=256,position:l=S0}=o;Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,l),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zo,Jo,jo),this._renderer.xr.enabled=Qo,t.scissorTest=!1,Ur(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:nr,format:En,colorSpace:_s,depthBuffer:!1},r=Cc(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cc(t,n,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b0(o)),this._blurMaterial=E0(o,t,n)}return r}_compileMaterial(t){const n=new ft(this._lodPlanes[0],t);this._renderer.compile(n,Ko)}_sceneToCubeUV(t,n,i,r,o){const c=new fn(90,1,n,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(wc),d.toneMapping=di,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const x=new pi({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new ft(new ee,x);let m=!1;const y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,m=!0):(x.color.copy(wc),m=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,h[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[M],o.y,o.z)):v===1?(c.up.set(0,0,h[M]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[M],o.z)):(c.up.set(0,h[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[M]));const b=this._cubeSize;Ur(r,v*b,M>2?b:0,b,b),d.setRenderTarget(r),m&&d.render(g,c),d.render(t,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=y}_textureToCubeUV(t,n){const i=this._renderer,r=t.mapping===ps||t.mapping===ms;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());const o=r?this._cubemapMaterial:this._equirectMaterial,a=new ft(this._lodPlanes[0],o),l=o.uniforms;l.envMap.value=t;const c=this._cubeSize;Ur(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(a,Ko)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),l=Ac[(r-o-1)%Ac.length];this._blur(t,o-1,o,a,l)}n.autoClear=i}_blur(t,n,i,r,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,r,"latitudinal",o),this._halfBlur(a,t,i,i,r,"longitudinal",o)}_halfBlur(t,n,i,r,o,a,l){const c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new ft(this._lodPlanes[r],h),f=h.uniforms,p=this._sizeLods[i]-1,_=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Pi-1),x=o/_,g=isFinite(o)?1+Math.floor(u*x):Pi;g>Pi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Pi}`);const m=[];let y=0;for(let R=0;R<Pi;++R){const L=R/x,w=Math.exp(-L*L/2);m.push(w),R===0?y+=w:R<g&&(y+=2*w)}for(let R=0;R<m.length;R++)m[R]=m[R]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:M}=this;f.dTheta.value=_,f.mipInt.value=M-i;const v=this._sizeLods[r],b=3*v*(r>M-os?r-M+os:0),E=4*(this._cubeSize-v);Ur(n,b,E,3*v,2*v),c.setRenderTarget(n),c.render(d,Ko)}}function b0(s){const t=[],n=[],i=[];let r=s;const o=s-os+1+Tc.length;for(let a=0;a<o;a++){const l=Math.pow(2,r);n.push(l);let c=1/l;a>s-os?c=Tc[a-s+os-1]:a===0&&(c=0),i.push(c);const h=1/(l-2),u=-h,d=1+h,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,x=3,g=2,m=1,y=new Float32Array(x*_*p),M=new Float32Array(g*_*p),v=new Float32Array(m*_*p);for(let E=0;E<p;E++){const R=E%3*2/3-1,L=E>2?0:-1,w=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(w,x*_*E),M.set(f,g*_*E);const T=[E,E,E,E,E,E];v.set(T,m*_*E)}const b=new Be;b.setAttribute("position",new mn(y,x)),b.setAttribute("uv",new mn(M,g)),b.setAttribute("faceIndex",new mn(v,m)),t.push(b),r>os&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Cc(s,t,n){const i=new Fi(s,t,n);return i.texture.mapping=co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ur(s,t,n,i,r){s.viewport.set(t,n,i,r),s.scissor.set(t,n,i,r)}function E0(s,t,n){const i=new Float32Array(Pi),r=new D(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Al(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Pc(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Lc(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Al(){return`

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
	`}function T0(s){let t=new WeakMap,n=null;function i(l){if(l&&l.isTexture){const c=l.mapping,h=c===va||c===Ma,u=c===ps||c===ms;if(h||u){let d=t.get(l);const f=d!==void 0?d.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return n===null&&(n=new Rc(s)),d=h?n.fromEquirectangular(l,d):n.fromCubemap(l,d),d.texture.pmremVersion=l.pmremVersion,t.set(l,d),d.texture;if(d!==void 0)return d.texture;{const p=l.image;return h&&p&&p.height>0||u&&p&&r(p)?(n===null&&(n=new Rc(s)),d=h?n.fromEquirectangular(l):n.fromCubemap(l),d.texture.pmremVersion=l.pmremVersion,t.set(l,d),l.addEventListener("dispose",o),d.texture):null}}}return l}function r(l){let c=0;const h=6;for(let u=0;u<h;u++)l[u]!==void 0&&c++;return c===h}function o(l){const c=l.target;c.removeEventListener("dispose",o);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function w0(s){const t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Zs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function A0(s,t,n,i){const r={},o=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete r[f.id];const p=o.get(f);p&&(t.remove(p),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function l(d,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,n.memory.geometries++),f}function c(d){const f=d.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER)}function h(d){const f=[],p=d.index,_=d.attributes.position;let x=0;if(p!==null){const y=p.array;x=p.version;for(let M=0,v=y.length;M<v;M+=3){const b=y[M+0],E=y[M+1],R=y[M+2];f.push(b,E,E,R,R,b)}}else if(_!==void 0){const y=_.array;x=_.version;for(let M=0,v=y.length/3-1;M<v;M+=3){const b=M+0,E=M+1,R=M+2;f.push(b,E,E,R,R,b)}}else return;const g=new(Nh(f)?zh:Bh)(f,1);g.version=x;const m=o.get(d);m&&t.remove(m),o.set(d,g)}function u(d){const f=o.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&h(d)}else h(d);return o.get(d)}return{get:l,update:c,getWireframeAttribute:u}}function R0(s,t,n){let i;function r(f){i=f}let o,a;function l(f){o=f.type,a=f.bytesPerElement}function c(f,p){s.drawElements(i,p,o,f*a),n.update(p,i,1)}function h(f,p,_){_!==0&&(s.drawElementsInstanced(i,p,o,f*a,_),n.update(p,i,_))}function u(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,f,0,_);let g=0;for(let m=0;m<_;m++)g+=p[m];n.update(g,i,1)}function d(f,p,_,x){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)h(f[m]/a,p[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,o,f,0,x,0,_);let m=0;for(let y=0;y<_;y++)m+=p[y]*x[y];n.update(m,i,1)}}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function C0(s){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,l){switch(n.calls++,a){case s.TRIANGLES:n.triangles+=l*(o/3);break;case s.LINES:n.lines+=l*(o/2);break;case s.LINE_STRIP:n.lines+=l*(o-1);break;case s.LINE_LOOP:n.lines+=l*o;break;case s.POINTS:n.points+=l*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function P0(s,t,n){const i=new WeakMap,r=new Pe;function o(a,l,c){const h=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(l);if(f===void 0||f.count!==d){let T=function(){L.dispose(),i.delete(l),l.removeEventListener("dispose",T)};var p=T;f!==void 0&&f.texture.dispose();const _=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let v=0;_===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let b=l.attributes.position.count*v,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const R=new Float32Array(b*E*4*d),L=new Fh(R,b,E,d);L.type=Fn,L.needsUpdate=!0;const w=v*4;for(let P=0;P<d;P++){const N=m[P],k=y[P],K=M[P],V=b*E*4*P;for(let Y=0;Y<N.count;Y++){const Q=Y*w;_===!0&&(r.fromBufferAttribute(N,Y),R[V+Q+0]=r.x,R[V+Q+1]=r.y,R[V+Q+2]=r.z,R[V+Q+3]=0),x===!0&&(r.fromBufferAttribute(k,Y),R[V+Q+4]=r.x,R[V+Q+5]=r.y,R[V+Q+6]=r.z,R[V+Q+7]=0),g===!0&&(r.fromBufferAttribute(K,Y),R[V+Q+8]=r.x,R[V+Q+9]=r.y,R[V+Q+10]=r.z,R[V+Q+11]=K.itemSize===4?r.w:1)}}f={count:d,texture:L,size:new _t(b,E)},i.set(l,f),l.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,n);else{let _=0;for(let g=0;g<h.length;g++)_+=h[g];const x=l.morphTargetsRelative?1:1-_;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",h)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,n),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:o}}function L0(s,t,n,i){let r=new WeakMap;function o(c){const h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(n.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:a}}const nu=new Ve,Ic=new Wh(1,1),iu=new Fh,su=new xd,ru=new Hh,Dc=[],Uc=[],Nc=new Float32Array(16),Fc=new Float32Array(9),Oc=new Float32Array(4);function Ts(s,t,n){const i=s[0];if(i<=0||i>0)return s;const r=t*n;let o=Dc[r];if(o===void 0&&(o=new Float32Array(r),Dc[r]=o),t!==0){i.toArray(o,0);for(let a=1,l=0;a!==t;++a)l+=n,s[a].toArray(o,l)}return o}function De(s,t){if(s.length!==t.length)return!1;for(let n=0,i=s.length;n<i;n++)if(s[n]!==t[n])return!1;return!0}function Ue(s,t){for(let n=0,i=t.length;n<i;n++)s[n]=t[n]}function fo(s,t){let n=Uc[t];n===void 0&&(n=new Int32Array(t),Uc[t]=n);for(let i=0;i!==t;++i)n[i]=s.allocateTextureUnit();return n}function I0(s,t){const n=this.cache;n[0]!==t&&(s.uniform1f(this.addr,t),n[0]=t)}function D0(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(De(n,t))return;s.uniform2fv(this.addr,t),Ue(n,t)}}function U0(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(De(n,t))return;s.uniform3fv(this.addr,t),Ue(n,t)}}function N0(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(De(n,t))return;s.uniform4fv(this.addr,t),Ue(n,t)}}function F0(s,t){const n=this.cache,i=t.elements;if(i===void 0){if(De(n,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(n,t)}else{if(De(n,i))return;Oc.set(i),s.uniformMatrix2fv(this.addr,!1,Oc),Ue(n,i)}}function O0(s,t){const n=this.cache,i=t.elements;if(i===void 0){if(De(n,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(n,t)}else{if(De(n,i))return;Fc.set(i),s.uniformMatrix3fv(this.addr,!1,Fc),Ue(n,i)}}function B0(s,t){const n=this.cache,i=t.elements;if(i===void 0){if(De(n,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(n,t)}else{if(De(n,i))return;Nc.set(i),s.uniformMatrix4fv(this.addr,!1,Nc),Ue(n,i)}}function z0(s,t){const n=this.cache;n[0]!==t&&(s.uniform1i(this.addr,t),n[0]=t)}function k0(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(De(n,t))return;s.uniform2iv(this.addr,t),Ue(n,t)}}function G0(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(De(n,t))return;s.uniform3iv(this.addr,t),Ue(n,t)}}function H0(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(De(n,t))return;s.uniform4iv(this.addr,t),Ue(n,t)}}function V0(s,t){const n=this.cache;n[0]!==t&&(s.uniform1ui(this.addr,t),n[0]=t)}function W0(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(De(n,t))return;s.uniform2uiv(this.addr,t),Ue(n,t)}}function X0(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(De(n,t))return;s.uniform3uiv(this.addr,t),Ue(n,t)}}function $0(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(De(n,t))return;s.uniform4uiv(this.addr,t),Ue(n,t)}}function q0(s,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let o;this.type===s.SAMPLER_2D_SHADOW?(Ic.compareFunction=Uh,o=Ic):o=nu,n.setTexture2D(t||o,r)}function Y0(s,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||su,r)}function K0(s,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||ru,r)}function Z0(s,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||iu,r)}function J0(s){switch(s){case 5126:return I0;case 35664:return D0;case 35665:return U0;case 35666:return N0;case 35674:return F0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return G0;case 35669:case 35673:return H0;case 5125:return V0;case 36294:return W0;case 36295:return X0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return Z0}}function j0(s,t){s.uniform1fv(this.addr,t)}function Q0(s,t){const n=Ts(t,this.size,2);s.uniform2fv(this.addr,n)}function tg(s,t){const n=Ts(t,this.size,3);s.uniform3fv(this.addr,n)}function eg(s,t){const n=Ts(t,this.size,4);s.uniform4fv(this.addr,n)}function ng(s,t){const n=Ts(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function ig(s,t){const n=Ts(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function sg(s,t){const n=Ts(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function rg(s,t){s.uniform1iv(this.addr,t)}function og(s,t){s.uniform2iv(this.addr,t)}function ag(s,t){s.uniform3iv(this.addr,t)}function lg(s,t){s.uniform4iv(this.addr,t)}function cg(s,t){s.uniform1uiv(this.addr,t)}function hg(s,t){s.uniform2uiv(this.addr,t)}function ug(s,t){s.uniform3uiv(this.addr,t)}function dg(s,t){s.uniform4uiv(this.addr,t)}function fg(s,t,n){const i=this.cache,r=t.length,o=fo(n,r);De(i,o)||(s.uniform1iv(this.addr,o),Ue(i,o));for(let a=0;a!==r;++a)n.setTexture2D(t[a]||nu,o[a])}function pg(s,t,n){const i=this.cache,r=t.length,o=fo(n,r);De(i,o)||(s.uniform1iv(this.addr,o),Ue(i,o));for(let a=0;a!==r;++a)n.setTexture3D(t[a]||su,o[a])}function mg(s,t,n){const i=this.cache,r=t.length,o=fo(n,r);De(i,o)||(s.uniform1iv(this.addr,o),Ue(i,o));for(let a=0;a!==r;++a)n.setTextureCube(t[a]||ru,o[a])}function gg(s,t,n){const i=this.cache,r=t.length,o=fo(n,r);De(i,o)||(s.uniform1iv(this.addr,o),Ue(i,o));for(let a=0;a!==r;++a)n.setTexture2DArray(t[a]||iu,o[a])}function _g(s){switch(s){case 5126:return j0;case 35664:return Q0;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}class xg{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=J0(n.type)}}class vg{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=_g(n.type)}}class Mg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const r=this.seq;for(let o=0,a=r.length;o!==a;++o){const l=r[o];l.setValue(t,n[l.id],i)}}}const ta=/(\w+)(\])?(\[|\.)?/g;function Bc(s,t){s.seq.push(t),s.map[t.id]=t}function yg(s,t,n){const i=s.name,r=i.length;for(ta.lastIndex=0;;){const o=ta.exec(i),a=ta.lastIndex;let l=o[1];const c=o[2]==="]",h=o[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===r){Bc(n,h===void 0?new xg(l,s,t):new vg(l,s,t));break}else{let d=n.map[l];d===void 0&&(d=new Mg(l),Bc(n,d)),n=d}}}class Yr{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(n,r),a=t.getUniformLocation(n,o.name);yg(o,a,this)}}setValue(t,n,i,r){const o=this.map[n];o!==void 0&&o.setValue(t,i,r)}setOptional(t,n,i){const r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let o=0,a=n.length;o!==a;++o){const l=n[o],c=i[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,n){const i=[];for(let r=0,o=t.length;r!==o;++r){const a=t[r];a.id in n&&i.push(a)}return i}}function zc(s,t,n){const i=s.createShader(t);return s.shaderSource(i,n),s.compileShader(i),i}const Sg=37297;let bg=0;function Eg(s,t){const n=s.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let a=r;a<o;a++){const l=a+1;i.push(`${l===t?">":" "} ${l}: ${n[a]}`)}return i.join(`
`)}const kc=new jt;function Tg(s){ce._getMatrix(kc,ce.workingColorSpace,s);const t=`mat3( ${kc.elements.map(n=>n.toFixed(4))} )`;switch(ce.getTransfer(s)){case jr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Gc(s,t,n){const i=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const l=parseInt(a[1]);return n.toUpperCase()+`

`+o+`

`+Eg(s.getShaderSource(t),l)}else return o}function wg(s,t){const n=Tg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Ag(s,t){let n;switch(t){case qu:n="Linear";break;case Yu:n="Reinhard";break;case Ku:n="Cineon";break;case Eh:n="ACESFilmic";break;case Ju:n="AgX";break;case ju:n="Neutral";break;case Zu:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Nr=new D;function Rg(){ce.getLuminanceCoefficients(Nr);const s=Nr.x.toFixed(4),t=Nr.y.toFixed(4),n=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function Pg(s){const t=[];for(const n in s){const i=s[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Lg(s,t){const n={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=s.getActiveAttrib(t,r),a=o.name;let l=1;o.type===s.FLOAT_MAT2&&(l=2),o.type===s.FLOAT_MAT3&&(l=3),o.type===s.FLOAT_MAT4&&(l=4),n[a]={type:o.type,location:s.getAttribLocation(t,a),locationSize:l}}return n}function zs(s){return s!==""}function Hc(s,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(s){return s.replace(Ig,Ug)}const Dg=new Map;function Ug(s,t){let n=te[t];if(n===void 0){const i=Dg.get(t);if(i!==void 0)n=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nl(n)}const Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(s){return s.replace(Ng,Fg)}function Fg(s,t,n,i){let r="";for(let o=parseInt(t);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Xc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Og(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Sh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Bg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ms&&(t="ENVMAP_MODE_REFRACTION"),t}function kg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case bh:t="ENVMAP_BLENDING_MULTIPLY";break;case Xu:t="ENVMAP_BLENDING_MIX";break;case $u:t="ENVMAP_BLENDING_ADD";break}return t}function Gg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Hg(s,t,n,i){const r=s.getContext(),o=n.defines;let a=n.vertexShader,l=n.fragmentShader;const c=Og(n),h=Bg(n),u=zg(n),d=kg(n),f=Gg(n),p=Cg(n),_=Pg(o),x=r.createProgram();let g,m,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(zs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(zs).join(`
`),m.length>0&&(m+=`
`)):(g=[Xc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),m=[Xc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==di?"#define TONE_MAPPING":"",n.toneMapping!==di?te.tonemapping_pars_fragment:"",n.toneMapping!==di?Ag("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,wg("linearToOutputTexel",n.outputColorSpace),Rg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(zs).join(`
`)),a=nl(a),a=Hc(a,n),a=Vc(a,n),l=nl(l),l=Hc(l,n),l=Vc(l,n),a=Wc(a),l=Wc(l),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",n.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=y+g+a,v=y+m+l,b=zc(r,r.VERTEX_SHADER,M),E=zc(r,r.FRAGMENT_SHADER,v);r.attachShader(x,b),r.attachShader(x,E),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(P){if(s.debug.checkShaderErrors){const N=r.getProgramInfoLog(x)||"",k=r.getShaderInfoLog(b)||"",K=r.getShaderInfoLog(E)||"",V=N.trim(),Y=k.trim(),Q=K.trim();let z=!0,ot=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,x,b,E);else{const xt=Gc(r,b,"vertex"),bt=Gc(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+xt+`
`+bt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(Y===""||Q==="")&&(ot=!1);ot&&(P.diagnostics={runnable:z,programLog:V,vertexShader:{log:Y,prefix:g},fragmentShader:{log:Q,prefix:m}})}r.deleteShader(b),r.deleteShader(E),L=new Yr(r,x),w=Lg(r,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(x,Sg)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=bg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}let Vg=0;class Wg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Xg(t),n.set(t,i)),i}}class Xg{constructor(t){this.id=Vg++,this.code=t,this.usedTimes=0}}function $g(s,t,n,i,r,o,a){const l=new vl,c=new Wg,h=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return h.add(w),w===0?"uv":`uv${w}`}function g(w,T,P,N,k){const K=N.fog,V=k.geometry,Y=w.isMeshStandardMaterial?N.environment:null,Q=(w.isMeshStandardMaterial?n:t).get(w.envMap||Y),z=Q&&Q.mapping===co?Q.image.height:null,ot=_[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const xt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,bt=xt!==void 0?xt.length:0;let $t=0;V.morphAttributes.position!==void 0&&($t=1),V.morphAttributes.normal!==void 0&&($t=2),V.morphAttributes.color!==void 0&&($t=3);let re,de,oe,J;if(ot){const he=Un[ot];re=he.vertexShader,de=he.fragmentShader}else re=w.vertexShader,de=w.fragmentShader,c.update(w),oe=c.getVertexShaderID(w),J=c.getFragmentShaderID(w);const rt=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),Nt=k.isInstancedMesh===!0,Ct=k.isBatchedMesh===!0,ie=!!w.map,ye=!!w.matcap,I=!!Q,st=!!w.aoMap,et=!!w.lightMap,tt=!!w.bumpMap,j=!!w.normalMap,pt=!!w.displacementMap,at=!!w.emissiveMap,mt=!!w.metalnessMap,qt=!!w.roughnessMap,Xt=w.anisotropy>0,C=w.clearcoat>0,S=w.dispersion>0,B=w.iridescence>0,W=w.sheen>0,it=w.transmission>0,q=Xt&&!!w.anisotropyMap,Dt=C&&!!w.clearcoatMap,dt=C&&!!w.clearcoatNormalMap,Pt=C&&!!w.clearcoatRoughnessMap,Lt=B&&!!w.iridescenceMap,lt=B&&!!w.iridescenceThicknessMap,St=W&&!!w.sheenColorMap,kt=W&&!!w.sheenRoughnessMap,Ut=!!w.specularMap,Mt=!!w.specularColorMap,Jt=!!w.specularIntensityMap,U=it&&!!w.transmissionMap,ut=it&&!!w.thicknessMap,gt=!!w.gradientMap,wt=!!w.alphaMap,ct=w.alphaTest>0,nt=!!w.alphaHash,It=!!w.extensions;let Yt=di;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Yt=s.toneMapping);const Se={shaderID:ot,shaderType:w.type,shaderName:w.name,vertexShader:re,fragmentShader:de,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ct,batchingColor:Ct&&k._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&k.instanceColor!==null,instancingMorph:Nt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:_s,alphaToCoverage:!!w.alphaToCoverage,map:ie,matcap:ye,envMap:I,envMapMode:I&&Q.mapping,envMapCubeUVHeight:z,aoMap:st,lightMap:et,bumpMap:tt,normalMap:j,displacementMap:f&&pt,emissiveMap:at,normalMapObjectSpace:j&&w.normalMapType===nd,normalMapTangentSpace:j&&w.normalMapType===Dh,metalnessMap:mt,roughnessMap:qt,anisotropy:Xt,anisotropyMap:q,clearcoat:C,clearcoatMap:Dt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Pt,dispersion:S,iridescence:B,iridescenceMap:Lt,iridescenceThicknessMap:lt,sheen:W,sheenColorMap:St,sheenRoughnessMap:kt,specularMap:Ut,specularColorMap:Mt,specularIntensityMap:Jt,transmission:it,transmissionMap:U,thicknessMap:ut,gradientMap:gt,opaque:w.transparent===!1&&w.blending===hs&&w.alphaToCoverage===!1,alphaMap:wt,alphaTest:ct,alphaHash:nt,combine:w.combine,mapUv:ie&&x(w.map.channel),aoMapUv:st&&x(w.aoMap.channel),lightMapUv:et&&x(w.lightMap.channel),bumpMapUv:tt&&x(w.bumpMap.channel),normalMapUv:j&&x(w.normalMap.channel),displacementMapUv:pt&&x(w.displacementMap.channel),emissiveMapUv:at&&x(w.emissiveMap.channel),metalnessMapUv:mt&&x(w.metalnessMap.channel),roughnessMapUv:qt&&x(w.roughnessMap.channel),anisotropyMapUv:q&&x(w.anisotropyMap.channel),clearcoatMapUv:Dt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:dt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:St&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(w.sheenRoughnessMap.channel),specularMapUv:Ut&&x(w.specularMap.channel),specularColorMapUv:Mt&&x(w.specularColorMap.channel),specularIntensityMapUv:Jt&&x(w.specularIntensityMap.channel),transmissionMapUv:U&&x(w.transmissionMap.channel),thicknessMapUv:ut&&x(w.thicknessMap.channel),alphaMapUv:wt&&x(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(j||Xt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(ie||wt),fog:!!K,useFog:w.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Tt,skinning:k.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:$t,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Yt,decodeVideoTexture:ie&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===_e,decodeVideoTextureEmissive:at&&w.emissiveMap.isVideoTexture===!0&&ce.getTransfer(w.emissiveMap.colorSpace)===_e,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===sn,flipSided:w.side===qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:It&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&w.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Se.vertexUv1s=h.has(1),Se.vertexUv2s=h.has(2),Se.vertexUv3s=h.has(3),h.clear(),Se}function m(w){const T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)T.push(P),T.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(y(T,w),M(T,w),T.push(s.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function y(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function M(w,T){l.disableAll(),T.supportsVertexTextures&&l.enable(0),T.instancing&&l.enable(1),T.instancingColor&&l.enable(2),T.instancingMorph&&l.enable(3),T.matcap&&l.enable(4),T.envMap&&l.enable(5),T.normalMapObjectSpace&&l.enable(6),T.normalMapTangentSpace&&l.enable(7),T.clearcoat&&l.enable(8),T.iridescence&&l.enable(9),T.alphaTest&&l.enable(10),T.vertexColors&&l.enable(11),T.vertexAlphas&&l.enable(12),T.vertexUv1s&&l.enable(13),T.vertexUv2s&&l.enable(14),T.vertexUv3s&&l.enable(15),T.vertexTangents&&l.enable(16),T.anisotropy&&l.enable(17),T.alphaHash&&l.enable(18),T.batching&&l.enable(19),T.dispersion&&l.enable(20),T.batchingColor&&l.enable(21),T.gradientMap&&l.enable(22),w.push(l.mask),l.disableAll(),T.fog&&l.enable(0),T.useFog&&l.enable(1),T.flatShading&&l.enable(2),T.logarithmicDepthBuffer&&l.enable(3),T.reversedDepthBuffer&&l.enable(4),T.skinning&&l.enable(5),T.morphTargets&&l.enable(6),T.morphNormals&&l.enable(7),T.morphColors&&l.enable(8),T.premultipliedAlpha&&l.enable(9),T.shadowMapEnabled&&l.enable(10),T.doubleSided&&l.enable(11),T.flipSided&&l.enable(12),T.useDepthPacking&&l.enable(13),T.dithering&&l.enable(14),T.transmission&&l.enable(15),T.sheen&&l.enable(16),T.opaque&&l.enable(17),T.pointsUvs&&l.enable(18),T.decodeVideoTexture&&l.enable(19),T.decodeVideoTextureEmissive&&l.enable(20),T.alphaToCoverage&&l.enable(21),w.push(l.mask)}function v(w){const T=_[w.type];let P;if(T){const N=Un[T];P=Ld.clone(N.uniforms)}else P=w.uniforms;return P}function b(w,T){let P;for(let N=0,k=u.length;N<k;N++){const K=u[N];if(K.cacheKey===T){P=K,++P.usedTimes;break}}return P===void 0&&(P=new Hg(s,T,w,o),u.push(P)),P}function E(w){if(--w.usedTimes===0){const T=u.indexOf(w);u[T]=u[u.length-1],u.pop(),w.destroy()}}function R(w){c.remove(w)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:b,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:L}}function qg(){let s=new WeakMap;function t(a){return s.has(a)}function n(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function i(a){s.delete(a)}function r(a,l,c){s.get(a)[l]=c}function o(){s=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:o}}function Yg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function $c(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function qc(){const s=[];let t=0;const n=[],i=[],r=[];function o(){t=0,n.length=0,i.length=0,r.length=0}function a(d,f,p,_,x,g){let m=s[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:x,group:g},s[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.groupOrder=_,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function l(d,f,p,_,x,g){const m=a(d,f,p,_,x,g);p.transmission>0?i.push(m):p.transparent===!0?r.push(m):n.push(m)}function c(d,f,p,_,x,g){const m=a(d,f,p,_,x,g);p.transmission>0?i.unshift(m):p.transparent===!0?r.unshift(m):n.unshift(m)}function h(d,f){n.length>1&&n.sort(d||Yg),i.length>1&&i.sort(f||$c),r.length>1&&r.sort(f||$c)}function u(){for(let d=t,f=s.length;d<f;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:l,unshift:c,finish:u,sort:h}}function Kg(){let s=new WeakMap;function t(i,r){const o=s.get(i);let a;return o===void 0?(a=new qc,s.set(i,[a])):r>=o.length?(a=new qc,o.push(a)):a=o[r],a}function n(){s=new WeakMap}return{get:t,dispose:n}}function Zg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new D,color:new Bt};break;case"SpotLight":n={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":n={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=n,n}}}function Jg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=n,n}}}let jg=0;function Qg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function t_(s){const t=new Zg,n=Jg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);const r=new D,o=new ae,a=new ae;function l(h){let u=0,d=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,_=0,x=0,g=0,m=0,y=0,M=0,v=0,b=0,E=0,R=0;h.sort(Qg);for(let w=0,T=h.length;w<T;w++){const P=h[w],N=P.color,k=P.intensity,K=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=N.r*k,d+=N.g*k,f+=N.b*k;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(P.sh.coefficients[Y],k);R++}else if(P.isDirectionalLight){const Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,z=n.get(P);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=P.shadow.matrix,y++}i.directional[p]=Y,p++}else if(P.isSpotLight){const Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(N).multiplyScalar(k),Y.distance=K,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[x]=Y;const Q=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,Q.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[x]=Q.matrix,P.castShadow){const z=n.get(P);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=V,v++}x++}else if(P.isRectAreaLight){const Y=t.get(P);Y.color.copy(N).multiplyScalar(k),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=Y,g++}else if(P.isPointLight){const Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){const Q=P.shadow,z=n.get(P);z.shadowIntensity=Q.intensity,z.shadowBias=Q.bias,z.shadowNormalBias=Q.normalBias,z.shadowRadius=Q.radius,z.shadowMapSize=Q.mapSize,z.shadowCameraNear=Q.camera.near,z.shadowCameraFar=Q.camera.far,i.pointShadow[_]=z,i.pointShadowMap[_]=V,i.pointShadowMatrix[_]=P.shadow.matrix,M++}i.point[_]=Y,_++}else if(P.isHemisphereLight){const Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(k),Y.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[m]=Y,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==p||L.pointLength!==_||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==y||L.numPointShadows!==M||L.numSpotShadows!==v||L.numSpotMaps!==b||L.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=_,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,L.directionalLength=p,L.pointLength=_,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=y,L.numPointShadows=M,L.numSpotShadows=v,L.numSpotMaps=b,L.numLightProbes=R,i.version=jg++)}function c(h,u){let d=0,f=0,p=0,_=0,x=0;const g=u.matrixWorldInverse;for(let m=0,y=h.length;m<y;m++){const M=h[m];if(M.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),d++}else if(M.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),o.copy(M.matrixWorld),o.premultiply(g),a.extractRotation(o),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:l,setupView:c,state:i}}function Yc(s){const t=new t_(s),n=[],i=[];function r(u){h.camera=u,n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(){t.setup(n)}function c(u){t.setupView(n,u)}const h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function e_(s){let t=new WeakMap;function n(r,o=0){const a=t.get(r);let l;return a===void 0?(l=new Yc(s),t.set(r,[l])):o>=a.length?(l=new Yc(s),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}const n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`;function s_(s,t,n){let i=new yl;const r=new _t,o=new _t,a=new Pe,l=new Tf({depthPacking:ed}),c=new wf,h={},u=n.maxTextureSize,d={[fi]:qe,[qe]:fi,[sn]:sn},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new Be;_.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ft(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yh;let m=this.type;this.render=function(E,R,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const w=s.getRenderTarget(),T=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ui),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=m!==Kn&&this.type===Kn,K=m===Kn&&this.type!==Kn;for(let V=0,Y=E.length;V<Y;V++){const Q=E[V],z=Q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const ot=z.getFrameExtents();if(r.multiply(ot),o.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/ot.x),r.x=o.x*ot.x,z.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/ot.y),r.y=o.y*ot.y,z.mapSize.y=o.y)),z.map===null||k===!0||K===!0){const bt=this.type!==Kn?{minFilter:rn,magFilter:rn}:{};z.map!==null&&z.map.dispose(),z.map=new Fi(r.x,r.y,bt),z.map.texture.name=Q.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const xt=z.getViewportCount();for(let bt=0;bt<xt;bt++){const $t=z.getViewport(bt);a.set(o.x*$t.x,o.y*$t.y,o.x*$t.z,o.y*$t.w),N.viewport(a),z.updateMatrices(Q,bt),i=z.getFrustum(),v(R,L,z.camera,Q,this.type)}z.isPointLightShadow!==!0&&this.type===Kn&&y(z,L),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,T,P)};function y(E,R){const L=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Fi(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,L,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,L,p,x,null)}function M(E,R,L,w){let T=null;const P=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)T=P;else if(T=L.isPointLight===!0?c:l,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=T.uuid,k=R.uuid;let K=h[N];K===void 0&&(K={},h[N]=K);let V=K[k];V===void 0&&(V=T.clone(),K[k]=V,R.addEventListener("dispose",b)),T=V}if(T.visible=R.visible,T.wireframe=R.wireframe,w===Kn?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:d[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=s.properties.get(T);N.light=L}return T}function v(E,R,L,w,T){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===Kn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const k=t.update(E),K=E.material;if(Array.isArray(K)){const V=k.groups;for(let Y=0,Q=V.length;Y<Q;Y++){const z=V[Y],ot=K[z.materialIndex];if(ot&&ot.visible){const xt=M(E,ot,w,T);E.onBeforeShadow(s,E,R,L,k,xt,z),s.renderBufferDirect(L,null,k,xt,E,z),E.onAfterShadow(s,E,R,L,k,xt,z)}}}else if(K.visible){const V=M(E,K,w,T);E.onBeforeShadow(s,E,R,L,k,V,null),s.renderBufferDirect(L,null,k,V,E,null),E.onAfterShadow(s,E,R,L,k,V,null)}}const N=E.children;for(let k=0,K=N.length;k<K;k++)v(N[k],R,L,w,T)}function b(E){E.target.removeEventListener("dispose",b);for(const L in h){const w=h[L],T=E.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}const r_={[da]:fa,[pa]:_a,[ma]:xa,[fs]:ga,[fa]:da,[_a]:pa,[xa]:ma,[ga]:fs};function o_(s,t){function n(){let U=!1;const ut=new Pe;let gt=null;const wt=new Pe(0,0,0,0);return{setMask:function(ct){gt!==ct&&!U&&(s.colorMask(ct,ct,ct,ct),gt=ct)},setLocked:function(ct){U=ct},setClear:function(ct,nt,It,Yt,Se){Se===!0&&(ct*=Yt,nt*=Yt,It*=Yt),ut.set(ct,nt,It,Yt),wt.equals(ut)===!1&&(s.clearColor(ct,nt,It,Yt),wt.copy(ut))},reset:function(){U=!1,gt=null,wt.set(-1,0,0,0)}}}function i(){let U=!1,ut=!1,gt=null,wt=null,ct=null;return{setReversed:function(nt){if(ut!==nt){const It=t.get("EXT_clip_control");nt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),ut=nt;const Yt=ct;ct=null,this.setClear(Yt)}},getReversed:function(){return ut},setTest:function(nt){nt?rt(s.DEPTH_TEST):Tt(s.DEPTH_TEST)},setMask:function(nt){gt!==nt&&!U&&(s.depthMask(nt),gt=nt)},setFunc:function(nt){if(ut&&(nt=r_[nt]),wt!==nt){switch(nt){case da:s.depthFunc(s.NEVER);break;case fa:s.depthFunc(s.ALWAYS);break;case pa:s.depthFunc(s.LESS);break;case fs:s.depthFunc(s.LEQUAL);break;case ma:s.depthFunc(s.EQUAL);break;case ga:s.depthFunc(s.GEQUAL);break;case _a:s.depthFunc(s.GREATER);break;case xa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}wt=nt}},setLocked:function(nt){U=nt},setClear:function(nt){ct!==nt&&(ut&&(nt=1-nt),s.clearDepth(nt),ct=nt)},reset:function(){U=!1,gt=null,wt=null,ct=null,ut=!1}}}function r(){let U=!1,ut=null,gt=null,wt=null,ct=null,nt=null,It=null,Yt=null,Se=null;return{setTest:function(he){U||(he?rt(s.STENCIL_TEST):Tt(s.STENCIL_TEST))},setMask:function(he){ut!==he&&!U&&(s.stencilMask(he),ut=he)},setFunc:function(he,Vn,Cn){(gt!==he||wt!==Vn||ct!==Cn)&&(s.stencilFunc(he,Vn,Cn),gt=he,wt=Vn,ct=Cn)},setOp:function(he,Vn,Cn){(nt!==he||It!==Vn||Yt!==Cn)&&(s.stencilOp(he,Vn,Cn),nt=he,It=Vn,Yt=Cn)},setLocked:function(he){U=he},setClear:function(he){Se!==he&&(s.clearStencil(he),Se=he)},reset:function(){U=!1,ut=null,gt=null,wt=null,ct=null,nt=null,It=null,Yt=null,Se=null}}}const o=new n,a=new i,l=new r,c=new WeakMap,h=new WeakMap;let u={},d={},f=new WeakMap,p=[],_=null,x=!1,g=null,m=null,y=null,M=null,v=null,b=null,E=null,R=new Bt(0,0,0),L=0,w=!1,T=null,P=null,N=null,k=null,K=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,Q=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),Y=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),Y=Q>=2);let ot=null,xt={};const bt=s.getParameter(s.SCISSOR_BOX),$t=s.getParameter(s.VIEWPORT),re=new Pe().fromArray(bt),de=new Pe().fromArray($t);function oe(U,ut,gt,wt){const ct=new Uint8Array(4),nt=s.createTexture();s.bindTexture(U,nt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<gt;It++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,wt,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(ut+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return nt}const J={};J[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),l.setClear(0),rt(s.DEPTH_TEST),a.setFunc(fs),tt(!1),j(Gl),rt(s.CULL_FACE),st(ui);function rt(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function Tt(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function Nt(U,ut){return d[U]!==ut?(s.bindFramebuffer(U,ut),d[U]=ut,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ut),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function Ct(U,ut){let gt=p,wt=!1;if(U){gt=f.get(ut),gt===void 0&&(gt=[],f.set(ut,gt));const ct=U.textures;if(gt.length!==ct.length||gt[0]!==s.COLOR_ATTACHMENT0){for(let nt=0,It=ct.length;nt<It;nt++)gt[nt]=s.COLOR_ATTACHMENT0+nt;gt.length=ct.length,wt=!0}}else gt[0]!==s.BACK&&(gt[0]=s.BACK,wt=!0);wt&&s.drawBuffers(gt)}function ie(U){return _!==U?(s.useProgram(U),_=U,!0):!1}const ye={[Ci]:s.FUNC_ADD,[Ru]:s.FUNC_SUBTRACT,[Cu]:s.FUNC_REVERSE_SUBTRACT};ye[Pu]=s.MIN,ye[Lu]=s.MAX;const I={[Iu]:s.ZERO,[Du]:s.ONE,[Uu]:s.SRC_COLOR,[ha]:s.SRC_ALPHA,[ku]:s.SRC_ALPHA_SATURATE,[Bu]:s.DST_COLOR,[Fu]:s.DST_ALPHA,[Nu]:s.ONE_MINUS_SRC_COLOR,[ua]:s.ONE_MINUS_SRC_ALPHA,[zu]:s.ONE_MINUS_DST_COLOR,[Ou]:s.ONE_MINUS_DST_ALPHA,[Gu]:s.CONSTANT_COLOR,[Hu]:s.ONE_MINUS_CONSTANT_COLOR,[Vu]:s.CONSTANT_ALPHA,[Wu]:s.ONE_MINUS_CONSTANT_ALPHA};function st(U,ut,gt,wt,ct,nt,It,Yt,Se,he){if(U===ui){x===!0&&(Tt(s.BLEND),x=!1);return}if(x===!1&&(rt(s.BLEND),x=!0),U!==Au){if(U!==g||he!==w){if((m!==Ci||v!==Ci)&&(s.blendEquation(s.FUNC_ADD),m=Ci,v=Ci),he)switch(U){case hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hl:s.blendFunc(s.ONE,s.ONE);break;case Vl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Vl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,M=null,b=null,E=null,R.set(0,0,0),L=0,g=U,w=he}return}ct=ct||ut,nt=nt||gt,It=It||wt,(ut!==m||ct!==v)&&(s.blendEquationSeparate(ye[ut],ye[ct]),m=ut,v=ct),(gt!==y||wt!==M||nt!==b||It!==E)&&(s.blendFuncSeparate(I[gt],I[wt],I[nt],I[It]),y=gt,M=wt,b=nt,E=It),(Yt.equals(R)===!1||Se!==L)&&(s.blendColor(Yt.r,Yt.g,Yt.b,Se),R.copy(Yt),L=Se),g=U,w=!1}function et(U,ut){U.side===sn?Tt(s.CULL_FACE):rt(s.CULL_FACE);let gt=U.side===qe;ut&&(gt=!gt),tt(gt),U.blending===hs&&U.transparent===!1?st(ui):st(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),o.setMask(U.colorWrite);const wt=U.stencilWrite;l.setTest(wt),wt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),at(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):Tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function tt(U){T!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),T=U)}function j(U){U!==Tu?(rt(s.CULL_FACE),U!==P&&(U===Gl?s.cullFace(s.BACK):U===wu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Tt(s.CULL_FACE),P=U}function pt(U){U!==N&&(Y&&s.lineWidth(U),N=U)}function at(U,ut,gt){U?(rt(s.POLYGON_OFFSET_FILL),(k!==ut||K!==gt)&&(s.polygonOffset(ut,gt),k=ut,K=gt)):Tt(s.POLYGON_OFFSET_FILL)}function mt(U){U?rt(s.SCISSOR_TEST):Tt(s.SCISSOR_TEST)}function qt(U){U===void 0&&(U=s.TEXTURE0+V-1),ot!==U&&(s.activeTexture(U),ot=U)}function Xt(U,ut,gt){gt===void 0&&(ot===null?gt=s.TEXTURE0+V-1:gt=ot);let wt=xt[gt];wt===void 0&&(wt={type:void 0,texture:void 0},xt[gt]=wt),(wt.type!==U||wt.texture!==ut)&&(ot!==gt&&(s.activeTexture(gt),ot=gt),s.bindTexture(U,ut||J[U]),wt.type=U,wt.texture=ut)}function C(){const U=xt[ot];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(U){re.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),re.copy(U))}function kt(U){de.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),de.copy(U))}function Ut(U,ut){let gt=h.get(ut);gt===void 0&&(gt=new WeakMap,h.set(ut,gt));let wt=gt.get(U);wt===void 0&&(wt=s.getUniformBlockIndex(ut,U.name),gt.set(U,wt))}function Mt(U,ut){const wt=h.get(ut).get(U);c.get(ut)!==wt&&(s.uniformBlockBinding(ut,wt,U.__bindingPointIndex),c.set(ut,wt))}function Jt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ot=null,xt={},d={},f=new WeakMap,p=[],_=null,x=!1,g=null,m=null,y=null,M=null,v=null,b=null,E=null,R=new Bt(0,0,0),L=0,w=!1,T=null,P=null,N=null,k=null,K=null,re.set(0,0,s.canvas.width,s.canvas.height),de.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),l.reset()}return{buffers:{color:o,depth:a,stencil:l},enable:rt,disable:Tt,bindFramebuffer:Nt,drawBuffers:Ct,useProgram:ie,setBlending:st,setMaterial:et,setFlipSided:tt,setCullFace:j,setLineWidth:pt,setPolygonOffset:at,setScissorTest:mt,activeTexture:qt,bindTexture:Xt,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:Lt,texImage3D:lt,updateUBOMapping:Ut,uniformBlockBinding:Mt,texStorage2D:dt,texStorage3D:Pt,texSubImage2D:W,texSubImage3D:it,compressedTexSubImage2D:q,compressedTexSubImage3D:Dt,scissor:St,viewport:kt,reset:Jt}}function a_(s,t,n,i,r,o,a){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new _t,u=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,S){return p?new OffscreenCanvas(C,S):to("canvas")}function x(C,S,B){let W=1;const it=Xt(C);if((it.width>B||it.height>B)&&(W=B/Math.max(it.width,it.height)),W<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor(W*it.width),Dt=Math.floor(W*it.height);d===void 0&&(d=_(q,Dt));const dt=S?_(q,Dt):d;return dt.width=q,dt.height=Dt,dt.getContext("2d").drawImage(C,0,0,q,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+q+"x"+Dt+")."),dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(C,S,B,W,it=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=S;if(S===s.RED&&(B===s.FLOAT&&(q=s.R32F),B===s.HALF_FLOAT&&(q=s.R16F),B===s.UNSIGNED_BYTE&&(q=s.R8)),S===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.R8UI),B===s.UNSIGNED_SHORT&&(q=s.R16UI),B===s.UNSIGNED_INT&&(q=s.R32UI),B===s.BYTE&&(q=s.R8I),B===s.SHORT&&(q=s.R16I),B===s.INT&&(q=s.R32I)),S===s.RG&&(B===s.FLOAT&&(q=s.RG32F),B===s.HALF_FLOAT&&(q=s.RG16F),B===s.UNSIGNED_BYTE&&(q=s.RG8)),S===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.RG8UI),B===s.UNSIGNED_SHORT&&(q=s.RG16UI),B===s.UNSIGNED_INT&&(q=s.RG32UI),B===s.BYTE&&(q=s.RG8I),B===s.SHORT&&(q=s.RG16I),B===s.INT&&(q=s.RG32I)),S===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.RGB8UI),B===s.UNSIGNED_SHORT&&(q=s.RGB16UI),B===s.UNSIGNED_INT&&(q=s.RGB32UI),B===s.BYTE&&(q=s.RGB8I),B===s.SHORT&&(q=s.RGB16I),B===s.INT&&(q=s.RGB32I)),S===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),B===s.UNSIGNED_INT&&(q=s.RGBA32UI),B===s.BYTE&&(q=s.RGBA8I),B===s.SHORT&&(q=s.RGBA16I),B===s.INT&&(q=s.RGBA32I)),S===s.RGB&&(B===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),S===s.RGBA){const Dt=it?jr:ce.getTransfer(W);B===s.FLOAT&&(q=s.RGBA32F),B===s.HALF_FLOAT&&(q=s.RGBA16F),B===s.UNSIGNED_BYTE&&(q=Dt===_e?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(C,S){let B;return C?S===null||S===Ni||S===qs?B=s.DEPTH24_STENCIL8:S===Fn?B=s.DEPTH32F_STENCIL8:S===$s&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ni||S===qs?B=s.DEPTH_COMPONENT24:S===Fn?B=s.DEPTH_COMPONENT32F:S===$s&&(B=s.DEPTH_COMPONENT16),B}function b(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==Nn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){const S=C.target;S.removeEventListener("dispose",E),L(S),S.isVideoTexture&&u.delete(S)}function R(C){const S=C.target;S.removeEventListener("dispose",R),T(S)}function L(C){const S=i.get(C);if(S.__webglInit===void 0)return;const B=C.source,W=f.get(B);if(W){const it=W[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(C),Object.keys(W).length===0&&f.delete(B)}i.remove(C)}function w(C){const S=i.get(C);s.deleteTexture(S.__webglTexture);const B=C.source,W=f.get(B);delete W[S.__cacheKey],a.memory.textures--}function T(C){const S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(S.__webglFramebuffer[W]))for(let it=0;it<S.__webglFramebuffer[W].length;it++)s.deleteFramebuffer(S.__webglFramebuffer[W][it]);else s.deleteFramebuffer(S.__webglFramebuffer[W]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[W])}else{if(Array.isArray(S.__webglFramebuffer))for(let W=0;W<S.__webglFramebuffer.length;W++)s.deleteFramebuffer(S.__webglFramebuffer[W]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let W=0;W<S.__webglColorRenderbuffer.length;W++)S.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[W]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=C.textures;for(let W=0,it=B.length;W<it;W++){const q=i.get(B[W]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(B[W])}i.remove(C)}let P=0;function N(){P=0}function k(){const C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function K(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function V(C,S){const B=i.get(C);if(C.isVideoTexture&&mt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){const W=C.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,C,S);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+S)}function Y(C,S){const B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){J(B,C,S);return}n.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+S)}function Q(C,S){const B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){J(B,C,S);return}n.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+S)}function z(C,S){const B=i.get(C);if(C.version>0&&B.__version!==C.version){rt(B,C,S);return}n.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+S)}const ot={[gs]:s.REPEAT,[Li]:s.CLAMP_TO_EDGE,[ya]:s.MIRRORED_REPEAT},xt={[rn]:s.NEAREST,[Qu]:s.NEAREST_MIPMAP_NEAREST,[lr]:s.NEAREST_MIPMAP_LINEAR,[Nn]:s.LINEAR,[vo]:s.LINEAR_MIPMAP_NEAREST,[Ii]:s.LINEAR_MIPMAP_LINEAR},bt={[id]:s.NEVER,[cd]:s.ALWAYS,[sd]:s.LESS,[Uh]:s.LEQUAL,[rd]:s.EQUAL,[ld]:s.GEQUAL,[od]:s.GREATER,[ad]:s.NOTEQUAL};function $t(C,S){if(S.type===Fn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Nn||S.magFilter===vo||S.magFilter===lr||S.magFilter===Ii||S.minFilter===Nn||S.minFilter===vo||S.minFilter===lr||S.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,ot[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ot[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ot[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,xt[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,xt[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==lr&&S.minFilter!==Ii||S.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function re(C,S){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));const W=S.source;let it=f.get(W);it===void 0&&(it={},f.set(W,it));const q=K(S);if(q!==C.__cacheKey){it[q]===void 0&&(it[q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),it[q].usedTimes++;const Dt=it[C.__cacheKey];Dt!==void 0&&(it[C.__cacheKey].usedTimes--,Dt.usedTimes===0&&w(S)),C.__cacheKey=q,C.__webglTexture=it[q].texture}return B}function de(C,S,B){return Math.floor(Math.floor(C/B)/S)}function oe(C,S,B,W){const q=C.updateRanges;if(q.length===0)n.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,B,W,S.data);else{q.sort((lt,St)=>lt.start-St.start);let Dt=0;for(let lt=1;lt<q.length;lt++){const St=q[Dt],kt=q[lt],Ut=St.start+St.count,Mt=de(kt.start,S.width,4),Jt=de(St.start,S.width,4);kt.start<=Ut+1&&Mt===Jt&&de(kt.start+kt.count-1,S.width,4)===Mt?St.count=Math.max(St.count,kt.start+kt.count-St.start):(++Dt,q[Dt]=kt)}q.length=Dt+1;const dt=s.getParameter(s.UNPACK_ROW_LENGTH),Pt=s.getParameter(s.UNPACK_SKIP_PIXELS),Lt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let lt=0,St=q.length;lt<St;lt++){const kt=q[lt],Ut=Math.floor(kt.start/4),Mt=Math.ceil(kt.count/4),Jt=Ut%S.width,U=Math.floor(Ut/S.width),ut=Mt,gt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Jt),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),n.texSubImage2D(s.TEXTURE_2D,0,Jt,U,ut,gt,B,W,S.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,dt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Lt)}}function J(C,S,B){let W=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(W=s.TEXTURE_3D);const it=re(C,S),q=S.source;n.bindTexture(W,C.__webglTexture,s.TEXTURE0+B);const Dt=i.get(q);if(q.version!==Dt.__version||it===!0){n.activeTexture(s.TEXTURE0+B);const dt=ce.getPrimaries(ce.workingColorSpace),Pt=S.colorSpace===ci?null:ce.getPrimaries(S.colorSpace),Lt=S.colorSpace===ci||dt===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let lt=x(S.image,!1,r.maxTextureSize);lt=qt(S,lt);const St=o.convert(S.format,S.colorSpace),kt=o.convert(S.type);let Ut=M(S.internalFormat,St,kt,S.colorSpace,S.isVideoTexture);$t(W,S);let Mt;const Jt=S.mipmaps,U=S.isVideoTexture!==!0,ut=Dt.__version===void 0||it===!0,gt=q.dataReady,wt=b(S,lt);if(S.isDepthTexture)Ut=v(S.format===Ks,S.type),ut&&(U?n.texStorage2D(s.TEXTURE_2D,1,Ut,lt.width,lt.height):n.texImage2D(s.TEXTURE_2D,0,Ut,lt.width,lt.height,0,St,kt,null));else if(S.isDataTexture)if(Jt.length>0){U&&ut&&n.texStorage2D(s.TEXTURE_2D,wt,Ut,Jt[0].width,Jt[0].height);for(let ct=0,nt=Jt.length;ct<nt;ct++)Mt=Jt[ct],U?gt&&n.texSubImage2D(s.TEXTURE_2D,ct,0,0,Mt.width,Mt.height,St,kt,Mt.data):n.texImage2D(s.TEXTURE_2D,ct,Ut,Mt.width,Mt.height,0,St,kt,Mt.data);S.generateMipmaps=!1}else U?(ut&&n.texStorage2D(s.TEXTURE_2D,wt,Ut,lt.width,lt.height),gt&&oe(S,lt,St,kt)):n.texImage2D(s.TEXTURE_2D,0,Ut,lt.width,lt.height,0,St,kt,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&ut&&n.texStorage3D(s.TEXTURE_2D_ARRAY,wt,Ut,Jt[0].width,Jt[0].height,lt.depth);for(let ct=0,nt=Jt.length;ct<nt;ct++)if(Mt=Jt[ct],S.format!==En)if(St!==null)if(U){if(gt)if(S.layerUpdates.size>0){const It=Ec(Mt.width,Mt.height,S.format,S.type);for(const Yt of S.layerUpdates){const Se=Mt.data.subarray(Yt*It/Mt.data.BYTES_PER_ELEMENT,(Yt+1)*It/Mt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,Yt,Mt.width,Mt.height,1,St,Se)}S.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Mt.width,Mt.height,lt.depth,St,Mt.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,Ut,Mt.width,Mt.height,lt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?gt&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Mt.width,Mt.height,lt.depth,St,kt,Mt.data):n.texImage3D(s.TEXTURE_2D_ARRAY,ct,Ut,Mt.width,Mt.height,lt.depth,0,St,kt,Mt.data)}else{U&&ut&&n.texStorage2D(s.TEXTURE_2D,wt,Ut,Jt[0].width,Jt[0].height);for(let ct=0,nt=Jt.length;ct<nt;ct++)Mt=Jt[ct],S.format!==En?St!==null?U?gt&&n.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,Mt.width,Mt.height,St,Mt.data):n.compressedTexImage2D(s.TEXTURE_2D,ct,Ut,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?gt&&n.texSubImage2D(s.TEXTURE_2D,ct,0,0,Mt.width,Mt.height,St,kt,Mt.data):n.texImage2D(s.TEXTURE_2D,ct,Ut,Mt.width,Mt.height,0,St,kt,Mt.data)}else if(S.isDataArrayTexture)if(U){if(ut&&n.texStorage3D(s.TEXTURE_2D_ARRAY,wt,Ut,lt.width,lt.height,lt.depth),gt)if(S.layerUpdates.size>0){const ct=Ec(lt.width,lt.height,S.format,S.type);for(const nt of S.layerUpdates){const It=lt.data.subarray(nt*ct/lt.data.BYTES_PER_ELEMENT,(nt+1)*ct/lt.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,St,kt,It)}S.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,St,kt,lt.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,St,kt,lt.data);else if(S.isData3DTexture)U?(ut&&n.texStorage3D(s.TEXTURE_3D,wt,Ut,lt.width,lt.height,lt.depth),gt&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,St,kt,lt.data)):n.texImage3D(s.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,St,kt,lt.data);else if(S.isFramebufferTexture){if(ut)if(U)n.texStorage2D(s.TEXTURE_2D,wt,Ut,lt.width,lt.height);else{let ct=lt.width,nt=lt.height;for(let It=0;It<wt;It++)n.texImage2D(s.TEXTURE_2D,It,Ut,ct,nt,0,St,kt,null),ct>>=1,nt>>=1}}else if(Jt.length>0){if(U&&ut){const ct=Xt(Jt[0]);n.texStorage2D(s.TEXTURE_2D,wt,Ut,ct.width,ct.height)}for(let ct=0,nt=Jt.length;ct<nt;ct++)Mt=Jt[ct],U?gt&&n.texSubImage2D(s.TEXTURE_2D,ct,0,0,St,kt,Mt):n.texImage2D(s.TEXTURE_2D,ct,Ut,St,kt,Mt);S.generateMipmaps=!1}else if(U){if(ut){const ct=Xt(lt);n.texStorage2D(s.TEXTURE_2D,wt,Ut,ct.width,ct.height)}gt&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,St,kt,lt)}else n.texImage2D(s.TEXTURE_2D,0,Ut,St,kt,lt);g(S)&&m(W),Dt.__version=q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function rt(C,S,B){if(S.image.length!==6)return;const W=re(C,S),it=S.source;n.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+B);const q=i.get(it);if(it.version!==q.__version||W===!0){n.activeTexture(s.TEXTURE0+B);const Dt=ce.getPrimaries(ce.workingColorSpace),dt=S.colorSpace===ci?null:ce.getPrimaries(S.colorSpace),Pt=S.colorSpace===ci||Dt===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Lt=S.isCompressedTexture||S.image[0].isCompressedTexture,lt=S.image[0]&&S.image[0].isDataTexture,St=[];for(let nt=0;nt<6;nt++)!Lt&&!lt?St[nt]=x(S.image[nt],!0,r.maxCubemapSize):St[nt]=lt?S.image[nt].image:S.image[nt],St[nt]=qt(S,St[nt]);const kt=St[0],Ut=o.convert(S.format,S.colorSpace),Mt=o.convert(S.type),Jt=M(S.internalFormat,Ut,Mt,S.colorSpace),U=S.isVideoTexture!==!0,ut=q.__version===void 0||W===!0,gt=it.dataReady;let wt=b(S,kt);$t(s.TEXTURE_CUBE_MAP,S);let ct;if(Lt){U&&ut&&n.texStorage2D(s.TEXTURE_CUBE_MAP,wt,Jt,kt.width,kt.height);for(let nt=0;nt<6;nt++){ct=St[nt].mipmaps;for(let It=0;It<ct.length;It++){const Yt=ct[It];S.format!==En?Ut!==null?U?gt&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,0,0,Yt.width,Yt.height,Ut,Yt.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,Jt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?gt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,0,0,Yt.width,Yt.height,Ut,Mt,Yt.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,Jt,Yt.width,Yt.height,0,Ut,Mt,Yt.data)}}}else{if(ct=S.mipmaps,U&&ut){ct.length>0&&wt++;const nt=Xt(St[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,wt,Jt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){U?gt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,St[nt].width,St[nt].height,Ut,Mt,St[nt].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Jt,St[nt].width,St[nt].height,0,Ut,Mt,St[nt].data);for(let It=0;It<ct.length;It++){const Se=ct[It].image[nt].image;U?gt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,0,0,Se.width,Se.height,Ut,Mt,Se.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,Jt,Se.width,Se.height,0,Ut,Mt,Se.data)}}else{U?gt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ut,Mt,St[nt]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Jt,Ut,Mt,St[nt]);for(let It=0;It<ct.length;It++){const Yt=ct[It];U?gt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,0,0,Ut,Mt,Yt.image[nt]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,Jt,Ut,Mt,Yt.image[nt])}}}g(S)&&m(s.TEXTURE_CUBE_MAP),q.__version=it.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Tt(C,S,B,W,it,q){const Dt=o.convert(B.format,B.colorSpace),dt=o.convert(B.type),Pt=M(B.internalFormat,Dt,dt,B.colorSpace),Lt=i.get(S),lt=i.get(B);if(lt.__renderTarget=S,!Lt.__hasExternalTextures){const St=Math.max(1,S.width>>q),kt=Math.max(1,S.height>>q);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?n.texImage3D(it,q,Pt,St,kt,S.depth,0,Dt,dt,null):n.texImage2D(it,q,Pt,St,kt,0,Dt,dt,null)}n.bindFramebuffer(s.FRAMEBUFFER,C),at(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,it,lt.__webglTexture,0,pt(S)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,it,lt.__webglTexture,q),n.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(C,S,B){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){const W=S.depthTexture,it=W&&W.isDepthTexture?W.type:null,q=v(S.stencilBuffer,it),Dt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=pt(S);at(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,q,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,q,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,q,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,C)}else{const W=S.textures;for(let it=0;it<W.length;it++){const q=W[it],Dt=o.convert(q.format,q.colorSpace),dt=o.convert(q.type),Pt=M(q.internalFormat,Dt,dt,q.colorSpace),Lt=pt(S);B&&at(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,Pt,S.width,S.height):at(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt,Pt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Pt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(S.depthTexture);W.__renderTarget=S,(!W.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const it=W.__webglTexture,q=pt(S);if(S.depthTexture.format===Ys)at(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(S.depthTexture.format===Ks)at(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ie(C){const S=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const W=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),W){const it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,W.removeEventListener("dispose",it)};W.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=W}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const W=C.texture.mipmaps;W&&W.length>0?Ct(S.__webglFramebuffer[0],C):Ct(S.__webglFramebuffer,C)}else if(B){S.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(n.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[W]),S.__webglDepthbuffer[W]===void 0)S.__webglDepthbuffer[W]=s.createRenderbuffer(),Nt(S.__webglDepthbuffer[W],C,!1);else{const it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,q)}}else{const W=C.texture.mipmaps;if(W&&W.length>0?n.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):n.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Nt(S.__webglDepthbuffer,C,!1);else{const it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,q)}}n.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(C,S,B){const W=i.get(C);S!==void 0&&Tt(W.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&ie(C)}function I(C){const S=C.texture,B=i.get(C),W=i.get(S);C.addEventListener("dispose",R);const it=C.textures,q=C.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=S.version,a.memory.textures++),q){B.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[dt]=[];for(let Pt=0;Pt<S.mipmaps.length;Pt++)B.__webglFramebuffer[dt][Pt]=s.createFramebuffer()}else B.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)B.__webglFramebuffer[dt]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let dt=0,Pt=it.length;dt<Pt;dt++){const Lt=i.get(it[dt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&at(C)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let dt=0;dt<it.length;dt++){const Pt=it[dt];B.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[dt]);const Lt=o.convert(Pt.format,Pt.colorSpace),lt=o.convert(Pt.type),St=M(Pt.internalFormat,Lt,lt,Pt.colorSpace,C.isXRRenderTarget===!0),kt=pt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,St,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,B.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Nt(B.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){n.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),$t(s.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)Tt(B.__webglFramebuffer[dt][Pt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Pt);else Tt(B.__webglFramebuffer[dt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(S)&&m(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Dt){for(let dt=0,Pt=it.length;dt<Pt;dt++){const Lt=it[dt],lt=i.get(Lt);let St=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(St=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(St,lt.__webglTexture),$t(St,Lt),Tt(B.__webglFramebuffer,C,Lt,s.COLOR_ATTACHMENT0+dt,St,0),g(Lt)&&m(St)}n.unbindTexture()}else{let dt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(dt,W.__webglTexture),$t(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let Pt=0;Pt<S.mipmaps.length;Pt++)Tt(B.__webglFramebuffer[Pt],C,S,s.COLOR_ATTACHMENT0,dt,Pt);else Tt(B.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,dt,0);g(S)&&m(dt),n.unbindTexture()}C.depthBuffer&&ie(C)}function st(C){const S=C.textures;for(let B=0,W=S.length;B<W;B++){const it=S[B];if(g(it)){const q=y(C),Dt=i.get(it).__webglTexture;n.bindTexture(q,Dt),m(q),n.unbindTexture()}}}const et=[],tt=[];function j(C){if(C.samples>0){if(at(C)===!1){const S=C.textures,B=C.width,W=C.height;let it=s.COLOR_BUFFER_BIT;const q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=i.get(C),dt=S.length>1;if(dt)for(let Lt=0;Lt<S.length;Lt++)n.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Pt=C.texture.mipmaps;Pt&&Pt.length>0?n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);const lt=i.get(S[Lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,lt,0)}s.blitFramebuffer(0,0,B,W,0,0,B,W,it,s.NEAREST),c===!0&&(et.length=0,tt.length=0,et.push(s.COLOR_ATTACHMENT0+Lt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(et.push(q),tt.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,tt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let Lt=0;Lt<S.length;Lt++){n.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);const lt=i.get(S[Lt]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,lt,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function pt(C){return Math.min(r.maxSamples,C.samples)}function at(C){const S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function mt(C){const S=a.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function qt(C,S){const B=C.colorSpace,W=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==_s&&B!==ci&&(ce.getTransfer(B)===_e?(W!==En||it!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function Xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=Y,this.setTexture3D=Q,this.setTextureCube=z,this.rebindTextures=ye,this.setupRenderTarget=I,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=at}function l_(s,t){function n(i,r=ci){let o;const a=ce.getTransfer(r);if(i===zn)return s.UNSIGNED_BYTE;if(i===ul)return s.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Rh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ch)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===wh)return s.BYTE;if(i===Ah)return s.SHORT;if(i===$s)return s.UNSIGNED_SHORT;if(i===hl)return s.INT;if(i===Ni)return s.UNSIGNED_INT;if(i===Fn)return s.FLOAT;if(i===nr)return s.HALF_FLOAT;if(i===Ph)return s.ALPHA;if(i===Lh)return s.RGB;if(i===En)return s.RGBA;if(i===Ys)return s.DEPTH_COMPONENT;if(i===Ks)return s.DEPTH_STENCIL;if(i===fl)return s.RED;if(i===pl)return s.RED_INTEGER;if(i===Ih)return s.RG;if(i===ml)return s.RG_INTEGER;if(i===gl)return s.RGBA_INTEGER;if(i===Wr||i===Xr||i===$r||i===qr)if(a===_e)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Wr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$r)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Wr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$r)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sa||i===ba||i===Ea||i===Ta)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Sa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ba)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ea)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ta)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wa||i===Aa||i===Ra)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===wa||i===Aa)return a===_e?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Ra)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ca||i===Pa||i===La||i===Ia||i===Da||i===Ua||i===Na||i===Fa||i===Oa||i===Ba||i===za||i===ka||i===Ga||i===Ha)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ca)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pa)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===La)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ia)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Da)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ua)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Na)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fa)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oa)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ba)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===za)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ka)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ga)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ha)return a===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===Wa||i===Xa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Va)return a===_e?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$a||i===qa||i===Ya||i===Ka)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===$a)return o.COMPRESSED_RED_RGTC1_EXT;if(i===qa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ka)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:n}}const c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`;class u_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new Xh(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new kn({vertexShader:c_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ft(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class d_ extends ys{constructor(t,n){super();const i=this;let r=null,o=1,a=null,l="local-floor",c=1,h=null,u=null,d=null,f=null,p=null,_=null;const x=typeof XRWebGLBinding<"u",g=new u_,m={},y=n.getContextAttributes();let M=null,v=null;const b=[],E=[],R=new _t;let L=null;const w=new fn;w.viewport=new Pe;const T=new fn;T.viewport=new Pe;const P=[w,T],N=new If;let k=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let rt=b[J];return rt===void 0&&(rt=new Ho,b[J]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(J){let rt=b[J];return rt===void 0&&(rt=new Ho,b[J]=rt),rt.getGripSpace()},this.getHand=function(J){let rt=b[J];return rt===void 0&&(rt=new Ho,b[J]=rt),rt.getHandSpace()};function V(J){const rt=E.indexOf(J.inputSource);if(rt===-1)return;const Tt=b[rt];Tt!==void 0&&(Tt.update(J.inputSource,J.frame,h||a),Tt.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",Q);for(let J=0;J<b.length;J++){const rt=E[J];rt!==null&&(E[J]=null,b[J].disconnect(rt))}k=null,K=null,g.reset();for(const J in m)delete m[J];t.setRenderTarget(M),p=null,f=null,d=null,r=null,v=null,oe.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await n.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Nt=null,Ct=null;y.depth&&(Ct=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Tt=y.stencil?Ks:Ys,Nt=y.stencil?qs:Ni);const ie={colorFormat:n.RGBA8,depthFormat:Ct,scaleFactor:o};d=this.getBinding(),f=d.createProjectionLayer(ie),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Fi(f.textureWidth,f.textureHeight,{format:En,type:zn,depthTexture:new Wh(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,n,Tt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Fi(p.framebufferWidth,p.framebufferHeight,{format:En,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(l),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(J){for(let rt=0;rt<J.removed.length;rt++){const Tt=J.removed[rt],Nt=E.indexOf(Tt);Nt>=0&&(E[Nt]=null,b[Nt].disconnect(Tt))}for(let rt=0;rt<J.added.length;rt++){const Tt=J.added[rt];let Nt=E.indexOf(Tt);if(Nt===-1){for(let ie=0;ie<b.length;ie++)if(ie>=E.length){E.push(Tt),Nt=ie;break}else if(E[ie]===null){E[ie]=Tt,Nt=ie;break}if(Nt===-1)break}const Ct=b[Nt];Ct&&Ct.connect(Tt)}}const z=new D,ot=new D;function xt(J,rt,Tt){z.setFromMatrixPosition(rt.matrixWorld),ot.setFromMatrixPosition(Tt.matrixWorld);const Nt=z.distanceTo(ot),Ct=rt.projectionMatrix.elements,ie=Tt.projectionMatrix.elements,ye=Ct[14]/(Ct[10]-1),I=Ct[14]/(Ct[10]+1),st=(Ct[9]+1)/Ct[5],et=(Ct[9]-1)/Ct[5],tt=(Ct[8]-1)/Ct[0],j=(ie[8]+1)/ie[0],pt=ye*tt,at=ye*j,mt=Nt/(-tt+j),qt=mt*-tt;if(rt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(qt),J.translateZ(mt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ct[10]===-1)J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Xt=ye+mt,C=I+mt,S=pt-qt,B=at+(Nt-qt),W=st*I/C*Xt,it=et*I/C*Xt;J.projectionMatrix.makePerspective(S,B,W,it,Xt,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function bt(J,rt){rt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(rt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let rt=J.near,Tt=J.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),N.near=T.near=w.near=rt,N.far=T.far=w.far=Tt,(k!==N.near||K!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,K=N.far),N.layers.mask=J.layers.mask|6,w.layers.mask=N.layers.mask&3,T.layers.mask=N.layers.mask&5;const Nt=J.parent,Ct=N.cameras;bt(N,Nt);for(let ie=0;ie<Ct.length;ie++)bt(Ct[ie],Nt);Ct.length===2?xt(N,w,T):N.projectionMatrix.copy(w.projectionMatrix),$t(J,N,Nt)};function $t(J,rt,Tt){Tt===null?J.matrix.copy(rt.matrixWorld):(J.matrix.copy(Tt.matrixWorld),J.matrix.invert(),J.matrix.multiply(rt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ja*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(J){return m[J]};let re=null;function de(J,rt){if(u=rt.getViewerPose(h||a),_=rt,u!==null){const Tt=u.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Nt=!1;Tt.length!==N.cameras.length&&(N.cameras.length=0,Nt=!0);for(let I=0;I<Tt.length;I++){const st=Tt[I];let et=null;if(p!==null)et=p.getViewport(st);else{const j=d.getViewSubImage(f,st);et=j.viewport,I===0&&(t.setRenderTargetTextures(v,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(v))}let tt=P[I];tt===void 0&&(tt=new fn,tt.layers.enable(I),tt.viewport=new Pe,P[I]=tt),tt.matrix.fromArray(st.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(st.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(et.x,et.y,et.width,et.height),I===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Nt===!0&&N.cameras.push(tt)}const Ct=r.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const I=d.getDepthInformation(Tt[0]);I&&I.isValid&&I.texture&&g.init(I,r.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let I=0;I<Tt.length;I++){const st=Tt[I].camera;if(st){let et=m[st];et||(et=new Xh,m[st]=et);const tt=d.getCameraImage(st);et.sourceTexture=tt}}}}for(let Tt=0;Tt<b.length;Tt++){const Nt=E[Tt],Ct=b[Tt];Nt!==null&&Ct!==void 0&&Ct.update(Nt,rt,h||a)}re&&re(J,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),_=null}const oe=new eu;oe.setAnimationLoop(de),this.setAnimationLoop=function(J){re=J},this.dispose=function(){}}}const bi=new _n,f_=new ae;function p_(s,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,kh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,y,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(g,m):m.isMeshToonMaterial?(o(g,m),d(g,m)):m.isMeshPhongMaterial?(o(g,m),u(g,m)):m.isMeshStandardMaterial?(o(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(o(g,m),_(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),x(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,y,M):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,bi.copy(v),bi.x*=-1,bi.y*=-1,bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),g.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(bi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function m_(s,t,n,i){let r={},o={},a=[];const l=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const v=M.program;i.uniformBlockBinding(y,v)}function h(y,M){let v=r[y.id];v===void 0&&(_(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",g));const b=M.program;i.updateUBOMapping(y,b);const E=t.render.frame;o[y.id]!==E&&(f(y),o[y.id]=E)}function u(y){const M=d();y.__bindingPointIndex=M;const v=s.createBuffer(),b=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,b,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function d(){for(let y=0;y<l;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const M=r[y.id],v=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,R=v.length;E<R;E++){const L=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,T=L.length;w<T;w++){const P=L[w];if(p(P,E,w,b)===!0){const N=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let K=0;for(let V=0;V<k.length;V++){const Y=k[V],Q=x(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,N+K,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,K),K+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,M,v,b){const E=y.value,R=M+"_"+v;if(b[R]===void 0)return typeof E=="number"||typeof E=="boolean"?b[R]=E:b[R]=E.clone(),!0;{const L=b[R];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return b[R]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function _(y){const M=y.uniforms;let v=0;const b=16;for(let R=0,L=M.length;R<L;R++){const w=Array.isArray(M[R])?M[R]:[M[R]];for(let T=0,P=w.length;T<P;T++){const N=w[T],k=Array.isArray(N.value)?N.value:[N.value];for(let K=0,V=k.length;K<V;K++){const Y=k[K],Q=x(Y),z=v%b,ot=z%Q.boundary,xt=z+ot;v+=ot,xt!==0&&b-xt<Q.storage&&(v+=b-xt),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=Q.storage}}}const E=v%b;return E>0&&(v+=b-E),y.__size=v,y.__cache={},this}function x(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(r[M.id]),delete r[M.id],delete o[M.id]}function m(){for(const y in r)s.deleteBuffer(r[y]);a=[],r={},o={}}return{bind:c,update:h,dispose:m}}class g_{constructor(t={}){const{canvas:n=ud(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const y=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let b=!1;this._outputColorSpace=Ze;let E=0,R=0,L=null,w=-1,T=null;const P=new Pe,N=new Pe;let k=null;const K=new Bt(0);let V=0,Y=n.width,Q=n.height,z=1,ot=null,xt=null;const bt=new Pe(0,0,Y,Q),$t=new Pe(0,0,Y,Q);let re=!1;const de=new yl;let oe=!1,J=!1;const rt=new ae,Tt=new D,Nt=new Pe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function ye(){return L===null?z:1}let I=i;function st(A,F){return n.getContext(A,F)}try{const A={alpha:!0,depth:r,stencil:o,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${cl}`),n.addEventListener("webglcontextlost",gt,!1),n.addEventListener("webglcontextrestored",wt,!1),n.addEventListener("webglcontextcreationerror",ct,!1),I===null){const F="webgl2";if(I=st(F,A),I===null)throw st(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let et,tt,j,pt,at,mt,qt,Xt,C,S,B,W,it,q,Dt,dt,Pt,Lt,lt,St,kt,Ut,Mt,Jt;function U(){et=new w0(I),et.init(),Ut=new l_(I,et),tt=new v0(I,et,t,Ut),j=new o_(I,et),tt.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),pt=new C0(I),at=new qg,mt=new a_(I,et,j,at,tt,Ut,pt),qt=new y0(v),Xt=new T0(v),C=new Nf(I),Mt=new _0(I,C),S=new A0(I,C,pt,Mt),B=new L0(I,S,C,pt),lt=new P0(I,tt,mt),dt=new M0(at),W=new $g(v,qt,Xt,et,tt,Mt,dt),it=new p_(v,at),q=new Kg,Dt=new e_(et),Lt=new g0(v,qt,Xt,j,B,p,c),Pt=new s_(v,B,tt),Jt=new m_(I,pt,tt,j),St=new x0(I,et,pt),kt=new R0(I,et,pt),pt.programs=W.programs,v.capabilities=tt,v.extensions=et,v.properties=at,v.renderLists=q,v.shadowMap=Pt,v.state=j,v.info=pt}U();const ut=new d_(v,I);this.xr=ut,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(Y,Q,!1))},this.getSize=function(A){return A.set(Y,Q)},this.setSize=function(A,F,G=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,Q=F,n.width=Math.floor(A*z),n.height=Math.floor(F*z),G===!0&&(n.style.width=A+"px",n.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Y*z,Q*z).floor()},this.setDrawingBufferSize=function(A,F,G){Y=A,Q=F,z=G,n.width=Math.floor(A*G),n.height=Math.floor(F*G),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(bt)},this.setViewport=function(A,F,G,H){A.isVector4?bt.set(A.x,A.y,A.z,A.w):bt.set(A,F,G,H),j.viewport(P.copy(bt).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy($t)},this.setScissor=function(A,F,G,H){A.isVector4?$t.set(A.x,A.y,A.z,A.w):$t.set(A,F,G,H),j.scissor(N.copy($t).multiplyScalar(z).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(A){j.setScissorTest(re=A)},this.setOpaqueSort=function(A){ot=A},this.setTransparentSort=function(A){xt=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,G=!0){let H=0;if(A){let O=!1;if(L!==null){const ht=L.texture.format;O=ht===gl||ht===ml||ht===pl}if(O){const ht=L.texture.type,yt=ht===zn||ht===Ni||ht===$s||ht===qs||ht===ul||ht===dl,Rt=Lt.getClearColor(),Et=Lt.getClearAlpha(),zt=Rt.r,Vt=Rt.g,Ft=Rt.b;yt?(_[0]=zt,_[1]=Vt,_[2]=Ft,_[3]=Et,I.clearBufferuiv(I.COLOR,0,_)):(x[0]=zt,x[1]=Vt,x[2]=Ft,x[3]=Et,I.clearBufferiv(I.COLOR,0,x))}else H|=I.COLOR_BUFFER_BIT}F&&(H|=I.DEPTH_BUFFER_BIT),G&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",gt,!1),n.removeEventListener("webglcontextrestored",wt,!1),n.removeEventListener("webglcontextcreationerror",ct,!1),Lt.dispose(),q.dispose(),Dt.dispose(),at.dispose(),qt.dispose(),Xt.dispose(),B.dispose(),Mt.dispose(),Jt.dispose(),W.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Cn),ut.removeEventListener("sessionend",Nl),gi.stop()};function gt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=pt.autoReset,F=Pt.enabled,G=Pt.autoUpdate,H=Pt.needsUpdate,O=Pt.type;U(),pt.autoReset=A,Pt.enabled=F,Pt.autoUpdate=G,Pt.needsUpdate=H,Pt.type=O}function ct(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){const F=A.target;F.removeEventListener("dispose",nt),It(F)}function It(A){Yt(A),at.remove(A)}function Yt(A){const F=at.get(A).programs;F!==void 0&&(F.forEach(function(G){W.releaseProgram(G)}),A.isShaderMaterial&&W.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,G,H,O,ht){F===null&&(F=Ct);const yt=O.isMesh&&O.matrixWorld.determinant()<0,Rt=vu(A,F,G,H,O);j.setMaterial(H,yt);let Et=G.index,zt=1;if(H.wireframe===!0){if(Et=S.getWireframeAttribute(G),Et===void 0)return;zt=2}const Vt=G.drawRange,Ft=G.attributes.position;let se=Vt.start*zt,me=(Vt.start+Vt.count)*zt;ht!==null&&(se=Math.max(se,ht.start*zt),me=Math.min(me,(ht.start+ht.count)*zt)),Et!==null?(se=Math.max(se,0),me=Math.min(me,Et.count)):Ft!=null&&(se=Math.max(se,0),me=Math.min(me,Ft.count));const Ce=me-se;if(Ce<0||Ce===1/0)return;Mt.setup(O,H,Rt,G,Et);let Ee,ve=St;if(Et!==null&&(Ee=C.get(Et),ve=kt,ve.setIndex(Ee)),O.isMesh)H.wireframe===!0?(j.setLineWidth(H.wireframeLinewidth*ye()),ve.setMode(I.LINES)):ve.setMode(I.TRIANGLES);else if(O.isLine){let Ot=H.linewidth;Ot===void 0&&(Ot=1),j.setLineWidth(Ot*ye()),O.isLineSegments?ve.setMode(I.LINES):O.isLineLoop?ve.setMode(I.LINE_LOOP):ve.setMode(I.LINE_STRIP)}else O.isPoints?ve.setMode(I.POINTS):O.isSprite&&ve.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ve.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ot=O._multiDrawStarts,we=O._multiDrawCounts,le=O._multiDrawCount,Qe=Et?C.get(Et).bytesPerElement:1,Hi=at.get(H).currentProgram.getUniforms();for(let tn=0;tn<le;tn++)Hi.setValue(I,"_gl_DrawID",tn),ve.render(Ot[tn]/Qe,we[tn])}else if(O.isInstancedMesh)ve.renderInstances(se,Ce,O.count);else if(G.isInstancedBufferGeometry){const Ot=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,we=Math.min(G.instanceCount,Ot);ve.renderInstances(se,Ce,we)}else ve.render(se,Ce)};function Se(A,F,G){A.transparent===!0&&A.side===sn&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,ar(A,F,G),A.side=fi,A.needsUpdate=!0,ar(A,F,G),A.side=sn):ar(A,F,G)}this.compile=function(A,F,G=null){G===null&&(G=A),m=Dt.get(G),m.init(F),M.push(m),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),A!==G&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const H=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ht=O.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){const Rt=ht[yt];Se(Rt,G,O),H.add(Rt)}else Se(ht,G,O),H.add(ht)}),m=M.pop(),H},this.compileAsync=function(A,F,G=null){const H=this.compile(A,F,G);return new Promise(O=>{function ht(){if(H.forEach(function(yt){at.get(yt).currentProgram.isReady()&&H.delete(yt)}),H.size===0){O(A);return}setTimeout(ht,10)}et.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let he=null;function Vn(A){he&&he(A)}function Cn(){gi.stop()}function Nl(){gi.start()}const gi=new eu;gi.setAnimationLoop(Vn),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(A){he=A,ut.setAnimationLoop(A),A===null?gi.stop():gi.start()},ut.addEventListener("sessionstart",Cn),ut.addEventListener("sessionend",Nl),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(F),F=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,F,L),m=Dt.get(A,M.length),m.init(F),M.push(m),rt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),de.setFromProjectionMatrix(rt,On,F.reversedDepth),J=this.localClippingEnabled,oe=dt.init(this.clippingPlanes,J),g=q.get(A,y.length),g.init(),y.push(g),ut.enabled===!0&&ut.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&_o(ht,F,-1/0,v.sortObjects)}_o(A,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ot,xt),ie=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ie&&Lt.addToRenderList(g,A),this.info.render.frame++,oe===!0&&dt.beginShadows();const G=m.state.shadowsArray;Pt.render(G,A,F),oe===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,O=g.transmissive;if(m.setupLights(),F.isArrayCamera){const ht=F.cameras;if(O.length>0)for(let yt=0,Rt=ht.length;yt<Rt;yt++){const Et=ht[yt];Ol(H,O,A,Et)}ie&&Lt.render(A);for(let yt=0,Rt=ht.length;yt<Rt;yt++){const Et=ht[yt];Fl(g,A,Et,Et.viewport)}}else O.length>0&&Ol(H,O,A,F),ie&&Lt.render(A),Fl(g,A,F);L!==null&&R===0&&(mt.updateMultisampleRenderTarget(L),mt.updateRenderTargetMipmap(L)),A.isScene===!0&&A.onAfterRender(v,A,F),Mt.resetDefaultState(),w=-1,T=null,M.pop(),M.length>0?(m=M[M.length-1],oe===!0&&dt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function _o(A,F,G,H){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||de.intersectsSprite(A)){H&&Nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(rt);const yt=B.update(A),Rt=A.material;Rt.visible&&g.push(A,yt,Rt,G,Nt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||de.intersectsObject(A))){const yt=B.update(A),Rt=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Nt.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Nt.copy(yt.boundingSphere.center)),Nt.applyMatrix4(A.matrixWorld).applyMatrix4(rt)),Array.isArray(Rt)){const Et=yt.groups;for(let zt=0,Vt=Et.length;zt<Vt;zt++){const Ft=Et[zt],se=Rt[Ft.materialIndex];se&&se.visible&&g.push(A,yt,se,G,Nt.z,Ft)}}else Rt.visible&&g.push(A,yt,Rt,G,Nt.z,null)}}const ht=A.children;for(let yt=0,Rt=ht.length;yt<Rt;yt++)_o(ht[yt],F,G,H)}function Fl(A,F,G,H){const O=A.opaque,ht=A.transmissive,yt=A.transparent;m.setupLightsView(G),oe===!0&&dt.setGlobalState(v.clippingPlanes,G),H&&j.viewport(P.copy(H)),O.length>0&&or(O,F,G),ht.length>0&&or(ht,F,G),yt.length>0&&or(yt,F,G),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Ol(A,F,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new Fi(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?nr:zn,minFilter:Ii,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const ht=m.state.transmissionRenderTarget[H.id],yt=H.viewport||P;ht.setSize(yt.z*v.transmissionResolutionScale,yt.w*v.transmissionResolutionScale);const Rt=v.getRenderTarget(),Et=v.getActiveCubeFace(),zt=v.getActiveMipmapLevel();v.setRenderTarget(ht),v.getClearColor(K),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),ie&&Lt.render(G);const Vt=v.toneMapping;v.toneMapping=di;const Ft=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),oe===!0&&dt.setGlobalState(v.clippingPlanes,H),or(A,G,H),mt.updateMultisampleRenderTarget(ht),mt.updateRenderTargetMipmap(ht),et.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let me=0,Ce=F.length;me<Ce;me++){const Ee=F[me],ve=Ee.object,Ot=Ee.geometry,we=Ee.material,le=Ee.group;if(we.side===sn&&ve.layers.test(H.layers)){const Qe=we.side;we.side=qe,we.needsUpdate=!0,Bl(ve,G,H,Ot,we,le),we.side=Qe,we.needsUpdate=!0,se=!0}}se===!0&&(mt.updateMultisampleRenderTarget(ht),mt.updateRenderTargetMipmap(ht))}v.setRenderTarget(Rt,Et,zt),v.setClearColor(K,V),Ft!==void 0&&(H.viewport=Ft),v.toneMapping=Vt}function or(A,F,G){const H=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ht=A.length;O<ht;O++){const yt=A[O],Rt=yt.object,Et=yt.geometry,zt=yt.group;let Vt=yt.material;Vt.allowOverride===!0&&H!==null&&(Vt=H),Rt.layers.test(G.layers)&&Bl(Rt,F,G,Et,Vt,zt)}}function Bl(A,F,G,H,O,ht){A.onBeforeRender(v,F,G,H,O,ht),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(v,F,G,H,A,ht),O.transparent===!0&&O.side===sn&&O.forceSinglePass===!1?(O.side=qe,O.needsUpdate=!0,v.renderBufferDirect(G,F,H,O,A,ht),O.side=fi,O.needsUpdate=!0,v.renderBufferDirect(G,F,H,O,A,ht),O.side=sn):v.renderBufferDirect(G,F,H,O,A,ht),A.onAfterRender(v,F,G,H,O,ht)}function ar(A,F,G){F.isScene!==!0&&(F=Ct);const H=at.get(A),O=m.state.lights,ht=m.state.shadowsArray,yt=O.state.version,Rt=W.getParameters(A,O.state,ht,F,G),Et=W.getProgramCacheKey(Rt);let zt=H.programs;H.environment=A.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(A.isMeshStandardMaterial?Xt:qt).get(A.envMap||H.environment),H.envMapRotation=H.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,zt===void 0&&(A.addEventListener("dispose",nt),zt=new Map,H.programs=zt);let Vt=zt.get(Et);if(Vt!==void 0){if(H.currentProgram===Vt&&H.lightsStateVersion===yt)return kl(A,Rt),Vt}else Rt.uniforms=W.getUniforms(A),A.onBeforeCompile(Rt,v),Vt=W.acquireProgram(Rt,Et),zt.set(Et,Vt),H.uniforms=Rt.uniforms;const Ft=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=dt.uniform),kl(A,Rt),H.needsLights=yu(A),H.lightsStateVersion=yt,H.needsLights&&(Ft.ambientLightColor.value=O.state.ambient,Ft.lightProbe.value=O.state.probe,Ft.directionalLights.value=O.state.directional,Ft.directionalLightShadows.value=O.state.directionalShadow,Ft.spotLights.value=O.state.spot,Ft.spotLightShadows.value=O.state.spotShadow,Ft.rectAreaLights.value=O.state.rectArea,Ft.ltc_1.value=O.state.rectAreaLTC1,Ft.ltc_2.value=O.state.rectAreaLTC2,Ft.pointLights.value=O.state.point,Ft.pointLightShadows.value=O.state.pointShadow,Ft.hemisphereLights.value=O.state.hemi,Ft.directionalShadowMap.value=O.state.directionalShadowMap,Ft.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ft.spotShadowMap.value=O.state.spotShadowMap,Ft.spotLightMatrix.value=O.state.spotLightMatrix,Ft.spotLightMap.value=O.state.spotLightMap,Ft.pointShadowMap.value=O.state.pointShadowMap,Ft.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Vt,H.uniformsList=null,Vt}function zl(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Yr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function kl(A,F){const G=at.get(A);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function vu(A,F,G,H,O){F.isScene!==!0&&(F=Ct),mt.resetTextureUnits();const ht=F.fog,yt=H.isMeshStandardMaterial?F.environment:null,Rt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:_s,Et=(H.isMeshStandardMaterial?Xt:qt).get(H.envMap||yt),zt=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Vt=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ft=!!G.morphAttributes.position,se=!!G.morphAttributes.normal,me=!!G.morphAttributes.color;let Ce=di;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ce=v.toneMapping);const Ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ve=Ee!==void 0?Ee.length:0,Ot=at.get(H),we=m.state.lights;if(oe===!0&&(J===!0||A!==T)){const We=A===T&&H.id===w;dt.setState(H,A,We)}let le=!1;H.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==we.state.version||Ot.outputColorSpace!==Rt||O.isBatchedMesh&&Ot.batching===!1||!O.isBatchedMesh&&Ot.batching===!0||O.isBatchedMesh&&Ot.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ot.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ot.instancing===!1||!O.isInstancedMesh&&Ot.instancing===!0||O.isSkinnedMesh&&Ot.skinning===!1||!O.isSkinnedMesh&&Ot.skinning===!0||O.isInstancedMesh&&Ot.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ot.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ot.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ot.instancingMorph===!1&&O.morphTexture!==null||Ot.envMap!==Et||H.fog===!0&&Ot.fog!==ht||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==dt.numPlanes||Ot.numIntersection!==dt.numIntersection)||Ot.vertexAlphas!==zt||Ot.vertexTangents!==Vt||Ot.morphTargets!==Ft||Ot.morphNormals!==se||Ot.morphColors!==me||Ot.toneMapping!==Ce||Ot.morphTargetsCount!==ve)&&(le=!0):(le=!0,Ot.__version=H.version);let Qe=Ot.currentProgram;le===!0&&(Qe=ar(H,F,O));let Hi=!1,tn=!1,ws=!1;const Ae=Qe.getUniforms(),ln=Ot.uniforms;if(j.useProgram(Qe.program)&&(Hi=!0,tn=!0,ws=!0),H.id!==w&&(w=H.id,tn=!0),Hi||T!==A){j.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ae.setValue(I,"projectionMatrix",A.projectionMatrix),Ae.setValue(I,"viewMatrix",A.matrixWorldInverse);const Ye=Ae.map.cameraPosition;Ye!==void 0&&Ye.setValue(I,Tt.setFromMatrixPosition(A.matrixWorld)),tt.logarithmicDepthBuffer&&Ae.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ae.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),T!==A&&(T=A,tn=!0,ws=!0)}if(O.isSkinnedMesh){Ae.setOptional(I,O,"bindMatrix"),Ae.setOptional(I,O,"bindMatrixInverse");const We=O.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ae.setValue(I,"boneTexture",We.boneTexture,mt))}O.isBatchedMesh&&(Ae.setOptional(I,O,"batchingTexture"),Ae.setValue(I,"batchingTexture",O._matricesTexture,mt),Ae.setOptional(I,O,"batchingIdTexture"),Ae.setValue(I,"batchingIdTexture",O._indirectTexture,mt),Ae.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&Ae.setValue(I,"batchingColorTexture",O._colorsTexture,mt));const cn=G.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&lt.update(O,G,Qe),(tn||Ot.receiveShadow!==O.receiveShadow)&&(Ot.receiveShadow=O.receiveShadow,Ae.setValue(I,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ln.envMap.value=Et,ln.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(ln.envMapIntensity.value=F.environmentIntensity),tn&&(Ae.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&Mu(ln,ws),ht&&H.fog===!0&&it.refreshFogUniforms(ln,ht),it.refreshMaterialUniforms(ln,H,z,Q,m.state.transmissionRenderTarget[A.id]),Yr.upload(I,zl(Ot),ln,mt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Yr.upload(I,zl(Ot),ln,mt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ae.setValue(I,"center",O.center),Ae.setValue(I,"modelViewMatrix",O.modelViewMatrix),Ae.setValue(I,"normalMatrix",O.normalMatrix),Ae.setValue(I,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const We=H.uniformsGroups;for(let Ye=0,xo=We.length;Ye<xo;Ye++){const _i=We[Ye];Jt.update(_i,Qe),Jt.bind(_i,Qe)}}return Qe}function Mu(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function yu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,F,G){const H=at.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),at.get(A.texture).__webglTexture=F,at.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:G,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const G=at.get(A);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};const Su=I.createFramebuffer();this.setRenderTarget=function(A,F=0,G=0){L=A,E=F,R=G;let H=!0,O=null,ht=!1,yt=!1;if(A){const Et=at.get(A);if(Et.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(Et.__webglFramebuffer===void 0)mt.setupRenderTarget(A);else if(Et.__hasExternalTextures)mt.rebindTextures(A,at.get(A.texture).__webglTexture,at.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ft=A.depthTexture;if(Et.__boundDepthTexture!==Ft){if(Ft!==null&&at.has(Ft)&&(A.width!==Ft.image.width||A.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(A)}}const zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(yt=!0);const Vt=at.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Vt[F])?O=Vt[F][G]:O=Vt[F],ht=!0):A.samples>0&&mt.useMultisampledRTT(A)===!1?O=at.get(A).__webglMultisampledFramebuffer:Array.isArray(Vt)?O=Vt[G]:O=Vt,P.copy(A.viewport),N.copy(A.scissor),k=A.scissorTest}else P.copy(bt).multiplyScalar(z).floor(),N.copy($t).multiplyScalar(z).floor(),k=re;if(G!==0&&(O=Su),j.bindFramebuffer(I.FRAMEBUFFER,O)&&H&&j.drawBuffers(A,O),j.viewport(P),j.scissor(N),j.setScissorTest(k),ht){const Et=at.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,Et.__webglTexture,G)}else if(yt){const Et=F;for(let zt=0;zt<A.textures.length;zt++){const Vt=at.get(A.textures[zt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+zt,Vt.__webglTexture,G,Et)}}else if(A!==null&&G!==0){const Et=at.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Et.__webglTexture,G)}w=-1},this.readRenderTargetPixels=function(A,F,G,H,O,ht,yt,Rt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Et=Et[yt]),Et){j.bindFramebuffer(I.FRAMEBUFFER,Et);try{const zt=A.textures[Rt],Vt=zt.format,Ft=zt.type;if(!tt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-H&&G>=0&&G<=A.height-O&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Rt),I.readPixels(F,G,H,O,Ut.convert(Vt),Ut.convert(Ft),ht))}finally{const zt=L!==null?at.get(L).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(A,F,G,H,O,ht,yt,Rt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Et=Et[yt]),Et)if(F>=0&&F<=A.width-H&&G>=0&&G<=A.height-O){j.bindFramebuffer(I.FRAMEBUFFER,Et);const zt=A.textures[Rt],Vt=zt.format,Ft=zt.type;if(!tt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const se=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,se),I.bufferData(I.PIXEL_PACK_BUFFER,ht.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Rt),I.readPixels(F,G,H,O,Ut.convert(Vt),Ut.convert(Ft),0);const me=L!==null?at.get(L).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,me);const Ce=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await dd(I,Ce,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,se),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ht),I.deleteBuffer(se),I.deleteSync(Ce),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,G=0){const H=Math.pow(2,-G),O=Math.floor(A.image.width*H),ht=Math.floor(A.image.height*H),yt=F!==null?F.x:0,Rt=F!==null?F.y:0;mt.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,yt,Rt,O,ht),j.unbindTexture()};const bu=I.createFramebuffer(),Eu=I.createFramebuffer();this.copyTextureToTexture=function(A,F,G=null,H=null,O=0,ht=null){ht===null&&(O!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=O,O=0):ht=0);let yt,Rt,Et,zt,Vt,Ft,se,me,Ce;const Ee=A.isCompressedTexture?A.mipmaps[ht]:A.image;if(G!==null)yt=G.max.x-G.min.x,Rt=G.max.y-G.min.y,Et=G.isBox3?G.max.z-G.min.z:1,zt=G.min.x,Vt=G.min.y,Ft=G.isBox3?G.min.z:0;else{const cn=Math.pow(2,-O);yt=Math.floor(Ee.width*cn),Rt=Math.floor(Ee.height*cn),A.isDataArrayTexture?Et=Ee.depth:A.isData3DTexture?Et=Math.floor(Ee.depth*cn):Et=1,zt=0,Vt=0,Ft=0}H!==null?(se=H.x,me=H.y,Ce=H.z):(se=0,me=0,Ce=0);const ve=Ut.convert(F.format),Ot=Ut.convert(F.type);let we;F.isData3DTexture?(mt.setTexture3D(F,0),we=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(mt.setTexture2DArray(F,0),we=I.TEXTURE_2D_ARRAY):(mt.setTexture2D(F,0),we=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const le=I.getParameter(I.UNPACK_ROW_LENGTH),Qe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Hi=I.getParameter(I.UNPACK_SKIP_PIXELS),tn=I.getParameter(I.UNPACK_SKIP_ROWS),ws=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ee.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ee.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,zt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Vt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ft);const Ae=A.isDataArrayTexture||A.isData3DTexture,ln=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const cn=at.get(A),We=at.get(F),Ye=at.get(cn.__renderTarget),xo=at.get(We.__renderTarget);j.bindFramebuffer(I.READ_FRAMEBUFFER,Ye.__webglFramebuffer),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,xo.__webglFramebuffer);for(let _i=0;_i<Et;_i++)Ae&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.get(A).__webglTexture,O,Ft+_i),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,at.get(F).__webglTexture,ht,Ce+_i)),I.blitFramebuffer(zt,Vt,yt,Rt,se,me,yt,Rt,I.DEPTH_BUFFER_BIT,I.NEAREST);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||at.has(A)){const cn=at.get(A),We=at.get(F);j.bindFramebuffer(I.READ_FRAMEBUFFER,bu),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,Eu);for(let Ye=0;Ye<Et;Ye++)Ae?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,cn.__webglTexture,O,Ft+Ye):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,cn.__webglTexture,O),ln?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,We.__webglTexture,ht,Ce+Ye):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,We.__webglTexture,ht),O!==0?I.blitFramebuffer(zt,Vt,yt,Rt,se,me,yt,Rt,I.COLOR_BUFFER_BIT,I.NEAREST):ln?I.copyTexSubImage3D(we,ht,se,me,Ce+Ye,zt,Vt,yt,Rt):I.copyTexSubImage2D(we,ht,se,me,zt,Vt,yt,Rt);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ln?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(we,ht,se,me,Ce,yt,Rt,Et,ve,Ot,Ee.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(we,ht,se,me,Ce,yt,Rt,Et,ve,Ee.data):I.texSubImage3D(we,ht,se,me,Ce,yt,Rt,Et,ve,Ot,Ee):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ht,se,me,yt,Rt,ve,Ot,Ee.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ht,se,me,Ee.width,Ee.height,ve,Ee.data):I.texSubImage2D(I.TEXTURE_2D,ht,se,me,yt,Rt,ve,Ot,Ee);I.pixelStorei(I.UNPACK_ROW_LENGTH,le),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Hi),I.pixelStorei(I.UNPACK_SKIP_ROWS,tn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ws),ht===0&&F.generateMipmaps&&I.generateMipmap(we),j.unbindTexture()},this.initRenderTarget=function(A){at.get(A).__webglFramebuffer===void 0&&mt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?mt.setTextureCube(A,0):A.isData3DTexture?mt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?mt.setTexture2DArray(A,0):mt.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){E=0,R=0,L=null,j.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),n.unpackColorSpace=ce._getUnpackColorSpace()}}const Je=40,Kt=40,Ht=5,__=1.05,x_=.52,ro=2,Kc=.14,il=8,as=300,v_=3,Ge=[{dx:0,dz:-1,name:"N"},{dx:1,dz:0,name:"E"},{dx:0,dz:1,name:"S"},{dx:-1,dz:0,name:"W"}],Zc=[2,3,0,1],je={challenge:{id:"challenge",title:"Испытание",short:"5 минут до развязки",description:"Если транспорт встанет на 5 минут — город проигран. Следите за потоком и расширяйте улицы.",money:15e4,endless:!1,accent:"#ff9d4d"},sandbox:{id:"sandbox",title:"Свободный режим",short:"Без ограничений",description:"Никаких поражений и таймеров. Стройте город мечты и экспериментируйте с трафиком.",money:2e6,endless:!0,accent:"#4fd6a4"}},tr={2:40,3:90,4:160},ks={2:40,3:90,4:160},Jn={2:240,3:360,4:520},In=900,po=150,ls=400,oo=2500,Pn={2:"2 полосы",3:"3 полосы",4:"4 полосы"},Ie={cottage:{id:"cottage",name:"Деревянный домик",short:"Домик",category:"home",tier:1,w:1,h:1,cost:900,income:8,pop:3,cars:1,unlockPop:0,color:"#c98d55",desc:"Уютный сруб с чердаком и парковкой. Первый шаг к большому городу."},house2:{id:"house2",name:"Двухэтажный дом",short:"2 этажа",category:"home",tier:2,w:1,h:1,cost:2800,income:18,pop:7,cars:1,unlockPop:10,color:"#d98a62",desc:"Кирпичный особняк с балконом. Больше жильцов — больше поездок."},house3:{id:"house3",name:"Трёхэтажный дом",short:"3 этажа",category:"home",tier:3,w:1,h:1,cost:6e3,income:32,pop:12,cars:1,unlockPop:28,color:"#c56b4e",desc:"Городской доходный дом с выразительным фасадом и плоской крышей."},khrushchevka:{id:"khrushchevka",name:"Хрущёвка",short:"Хрущёвка",category:"home",tier:4,w:2,h:2,cost:16e3,income:90,pop:35,cars:4,unlockPop:65,color:"#b9c1c6",desc:"Пятиэтажная панелька. Недорогое массовое жильё, но много машин."},stalinka:{id:"stalinka",name:"Сталинка",short:"Сталинка",category:"home",tier:5,w:2,h:2,cost:38e3,income:160,pop:60,cars:6,unlockPop:140,color:"#d6b36a",desc:"Монументальный дом со шпилем, колоннами и лепниной."},megapolis:{id:"megapolis",name:"Мегаполис",short:"Мегаполис",category:"home",tier:6,w:3,h:3,cost:95e3,income:380,pop:140,cars:10,unlockPop:280,color:"#6aa8d8",desc:"Стеклянная башня бизнес-класса. Символ настоящего мегаполиса."},shop:{id:"shop",name:"Магазин",short:"Магазин",category:"service",tier:0,w:1,h:1,cost:4500,income:70,pop:0,cars:0,unlockPop:0,jobs:4,color:"#e46a4f",desc:"Продуктовый магазин с парковкой. Машины жителей ездят сюда за покупками."},factory:{id:"factory",name:"Завод",short:"Завод",category:"economy",tier:0,w:2,h:2,cost:12e3,income:320,pop:0,cars:0,unlockPop:0,jobs:24,color:"#9a5c49",desc:"Крупный работодатель и источник дохода. Сюда едут машины сотрудников."},farm:{id:"farm",name:"Ферма",short:"Ферма",category:"economy",tier:0,w:2,h:2,cost:8e3,income:210,pop:0,cars:0,unlockPop:0,jobs:10,color:"#d9a441",desc:"Амбар, силосная башня и поля. Стабильная прибыль для растущего города."}},cs=["cottage","house2","house3","khrushchevka","stalinka","megapolis","shop","factory","farm"],ou=[30,50,70],ea={30:7.2,50:11.5,70:16},M_=11.5,y_=8.6,Fr=[15330800,15922421,12173768,9082013,3884626,1844011,2442603,10300460,11745593,8134445,3108712,3898708,14264616,14147041,5917834,13200174];function Wt(s){const t=Math.round(s);return new Intl.NumberFormat("ru-RU").format(t)+" ₽"}function ds(s){return new Intl.NumberFormat("ru-RU").format(Math.round(s))}function Kr(s){const t=Math.max(0,Math.ceil(s));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}const ue=(s,t)=>s*Kt+t,na=s=>Math.floor(s/Kt),ia=s=>s%Kt,Dn=(s,t)=>s>=0&&s<Je&&t>=0&&t<Kt;function He(s,t){return{x:(t-(Kt-1)/2)*Ht,z:(s-(Je-1)/2)*Ht}}function S_(s,t){return{r:Math.round(t/Ht+(Je-1)/2),c:Math.round(s/Ht+(Kt-1)/2)}}function b_(s){return 31+Math.round(1.05*Math.sin(s*.37+.4))}function Sn(s,t){if(!Dn(s,t))return!1;const n=b_(s);return t>=n-1&&t<=n+1}function Or(s,t,n,i){const r=[];for(let o=s;o<s+i;o++)for(let a=t;a<t+n;a++)r.push(ue(o,a));return r}function Br(s,t,n,i){return He(s+(i-1)/2,t+(n-1)/2)}const sa=new Map;function Tn(s=1){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function An(s,t){const n=document.createElement("canvas");return n.width=s,n.height=t,n}function xn(s,{srgb:t=!0,repeat:n=null,aniso:i=8}={}){const r=new Wd(s);return t&&(r.colorSpace=Ze),r.anisotropy=i,n&&(r.wrapS=r.wrapT=gs,r.repeat.set(n[0],n[1])),r.needsUpdate=!0,r}function Rn(s,t){return sa.has(s)||sa.set(s,t()),sa.get(s)}function E_(){return Rn("grass",()=>{const t=An(256,256),n=t.getContext("2d"),i=Tn(11),r=n.createLinearGradient(0,0,256,256);r.addColorStop(0,"#7eaa57"),r.addColorStop(.5,"#76a250"),r.addColorStop(1,"#6d994b"),n.fillStyle=r,n.fillRect(0,0,256,256);for(let a=0;a<48;a++)n.fillStyle=`rgba(${i()>.5?"160,190,100":"70,110,55"},${.05+i()*.07})`,n.beginPath(),n.ellipse(i()*256,i()*256,15+i()*32,10+i()*24,i()*3,0,7),n.fill();for(let a=0;a<850;a++){const l=i()*256,c=i()*256;n.strokeStyle=`rgba(${40+i()*60},${90+i()*55},${35+i()*40},${.25+i()*.3})`,n.lineWidth=1,n.beginPath(),n.moveTo(l,c),n.lineTo(l+(i()-.5)*4,c-2-i()*4),n.stroke()}n.strokeStyle="rgba(38,72,36,0.20)",n.lineWidth=3,n.strokeRect(0,0,256,256),n.strokeStyle="rgba(230,244,205,0.10)",n.lineWidth=1,n.strokeRect(3,3,250,250);const o=xn(t);return o.wrapS=o.wrapT=gs,o})}function T_(){return Rn("outerGrass",()=>{const t=An(256,256),n=t.getContext("2d"),i=Tn(7);n.fillStyle="#5e8a4a",n.fillRect(0,0,256,256);for(let o=0;o<40;o++)n.fillStyle=`rgba(${i()>.5?"120,155,85":"55,90,50"},0.14)`,n.beginPath(),n.ellipse(i()*256,i()*256,15+i()*40,10+i()*30,i()*3,0,7),n.fill();return xn(t,{repeat:[36,36]})})}function w_(){return Rn("asphalt",()=>{const t=An(256,256),n=t.getContext("2d"),i=Tn(21);n.fillStyle="#3c4148",n.fillRect(0,0,256,256);for(let r=0;r<22;r++)n.fillStyle=`rgba(${i()>.5?"120,128,136":"25,28,34"},${.04+i()*.05})`,n.beginPath(),n.ellipse(i()*256,i()*256,20+i()*50,10+i()*25,i()*3,0,7),n.fill();for(let r=0;r<1700;r++){const o=45+Math.floor(i()*55);n.fillStyle=`rgba(${o},${o+3},${o+8},${.25+i()*.35})`,n.fillRect(i()*256,i()*256,1+i(),1+i())}return n.strokeStyle="rgba(20,22,26,0.35)",n.lineWidth=2,n.strokeRect(1,1,254,254),xn(t)})}function er(){return Rn("concrete",()=>{const t=An(128,128),n=t.getContext("2d"),i=Tn(4);n.fillStyle="#b7b9b8",n.fillRect(0,0,128,128);for(let r=0;r<500;r++){const o=150+Math.floor(i()*50);n.fillStyle=`rgba(${o},${o},${o-2},${.15+i()*.25})`,n.fillRect(i()*128,i()*128,1.5,1.5)}return n.strokeStyle="rgba(80,84,86,0.35)",n.lineWidth=1.5,n.strokeRect(0,0,128,128),xn(t)})}function A_(s="#9c4a32"){return Rn("shingle"+s,()=>{const i=An(128,128),r=i.getContext("2d"),o=Tn(33);r.fillStyle=s,r.fillRect(0,0,128,128);const a=8,l=8,c=128/a,h=128/l;for(let d=0;d<a;d++){for(let f=-1;f<l;f++){const p=d%2*h*.5;r.fillStyle=`rgba(${o()>.5?"255,230,200":"20,10,5"},${.04+o()*.12})`,r.fillRect(f*h+p,d*c,h-1.2,c-1),r.strokeStyle="rgba(20,10,5,0.35)",r.lineWidth=1,r.strokeRect(f*h+p,d*c,h,c)}r.fillStyle="rgba(15,8,4,0.25)",r.fillRect(0,d*c,128,1.5)}const u=xn(i);return u.wrapS=u.wrapT=gs,u})}function Rl(){return Rn("membrane",()=>{const t=An(128,128),n=t.getContext("2d"),i=Tn(9);n.fillStyle="#8b9297",n.fillRect(0,0,128,128);for(let r=0;r<300;r++){const o=110+Math.floor(i()*55);n.fillStyle=`rgba(${o},${o+3},${o+5},0.2)`,n.fillRect(i()*128,i()*128,2+i()*5,1+i()*2)}n.strokeStyle="rgba(55,60,65,0.3)",n.lineWidth=2;for(let r=0;r<4;r++)n.beginPath(),n.moveTo(0,r*32),n.lineTo(128,r*32),n.stroke();return xn(t)})}function ir(s,t,n,i,r,{frame:o="#f1ede3",glassTop:a="#93bfdc",glassBottom:l="#355875",lit:c=!1,curtain:h=null,mullions:u=!0,sill:d="#d8d4ca",arch:f=!1,r:p=Math.random,frameW:_=4}={}){s.fillStyle=o,f?(s.beginPath(),s.moveTo(t-_,n+r+_),s.lineTo(t-_,n+i*.5),s.arc(t+i/2,n+i*.5,i/2+_,Math.PI,0),s.lineTo(t+i+_,n+r+_),s.closePath(),s.fill()):s.fillRect(t-_,n-_,i+_*2,r+_*2);const x=s.createLinearGradient(t,n,t+i*.5,n+r);if(c?(x.addColorStop(0,"#ffe6a6"),x.addColorStop(1,"#e2a34a")):(x.addColorStop(0,a),x.addColorStop(.55,"#5f8cac"),x.addColorStop(1,l)),s.fillStyle=x,f?(s.beginPath(),s.moveTo(t,n+r),s.lineTo(t,n+i*.5),s.arc(t+i/2,n+i*.5,i/2,Math.PI,0),s.lineTo(t+i,n+r),s.closePath(),s.fill()):s.fillRect(t,n,i,r),c||(s.save(),s.beginPath(),s.rect(t,n,i,r),s.clip(),s.fillStyle="rgba(255,255,255,0.22)",s.beginPath(),s.moveTo(t-4,n+r*.55),s.lineTo(t+i*.45,n-2),s.lineTo(t+i*.72,n-2),s.lineTo(t+i*.1,n+r),s.lineTo(t-4,n+r),s.fill(),s.restore()),h==="blind"){s.fillStyle="rgba(240,232,214,0.8)";for(let g=n+2;g<n+r*.55;g+=4)s.fillRect(t+1,g,i-2,2)}else h==="side"?(s.fillStyle="rgba(238,226,200,0.85)",s.fillRect(t,n,i*.22,r),s.fillRect(t+i*.78,n,i*.22,r)):h==="color"&&(s.fillStyle=["#e8c4b0","#b7d2c4","#e6d6a8"][Math.floor(p()*3)],s.globalAlpha=.8,s.fillRect(t,n,i*.28,r),s.fillRect(t+i*.72,n,i*.28,r),s.globalAlpha=1);u&&(s.fillStyle=o,s.fillRect(t+i/2-1.5,n,3,r),s.fillRect(t,n+r*.46-1.5,i,3)),d&&(s.fillStyle=d,s.fillRect(t-_-2,n+r+_,i+_*2+4,Math.max(3,_)),s.fillStyle="rgba(0,0,0,0.18)",s.fillRect(t-_-2,n+r+_+Math.max(3,_),i+_*2+4,2))}function Jc(s,t,n,i="#a85742",r=Math.random,o=22,a=10){s.fillStyle=i,s.fillRect(0,0,t,n);for(let l=0;l*a<n;l++){const c=l%2*o*.5;for(let h=-1;h*o<t+o;h++){const u=r();s.fillStyle=u>.55?`rgba(255,200,165,${.035+r()*.09})`:`rgba(35,12,8,${.04+r()*.12})`,s.fillRect(h*o+c+1,l*a+1,o-2,a-2)}s.fillStyle="rgba(225,210,195,0.25)",s.fillRect(0,l*a,t,1.2)}}function jc(s,t,n,i="#d9b676",r=Math.random){s.fillStyle=i,s.fillRect(0,0,t,n);const o=s.createLinearGradient(0,0,t,n);o.addColorStop(0,"rgba(255,255,255,0.16)"),o.addColorStop(.5,"rgba(0,0,0,0.02)"),o.addColorStop(1,"rgba(60,35,10,0.12)"),s.fillStyle=o,s.fillRect(0,0,t,n);for(let a=0;a<420;a++)s.fillStyle=`rgba(${r()>.5?"255,240,200":"80,50,20"},${.02+r()*.05})`,s.beginPath(),s.ellipse(r()*t,r()*n,5+r()*22,3+r()*12,r()*3,0,7),s.fill()}function au(s){const t="facade:"+JSON.stringify(s);return Rn(t,()=>R_(s))}function R_(s){const{style:t="brick",W:n=384,H:i=512,floors:r=2,bays:o=3,base:a="#a85742",seed:l=1,front:c=!1,groundFloor:h="normal"}=s,u=An(n,i),d=u.getContext("2d"),f=Tn(l);if(t==="brick"){Jc(d,n,i,a,f,Math.round(n/15),Math.round(i/48)),d.fillStyle="rgba(240,225,205,0.7)";for(let p=6;p<i;p+=34)d.fillRect(0,p,18,22),d.fillRect(n-18,p+17,18,22)}else t==="plaster"||t==="stalinka"?jc(d,n,i,a,f):t==="panel"?L_(d,n,i,s,f):t==="glass"?D_(d,n,i,s,f):t==="wood"?C_(d,n,i,a,f):t==="barn"?P_(d,n,i,f):t==="factory"?(Jc(d,n,i,"#8f5847",f,Math.round(n/17),Math.round(i/44)),d.fillStyle="rgba(40,24,18,0.25)",d.fillRect(0,i*.12,n,6),d.fillRect(0,i-12,n,12)):t==="shop"&&jc(d,n,i,a,f);return t==="wood"||t==="barn"||t==="factory"||t==="glass"||t==="panel"?((t==="wood"||t==="barn")&&Qc(d,n,i,r,o,f,{style:t,front:c,groundFloor:h}),t==="factory"&&O_(d,n,i,r,o,f),t==="glass"&&U_(d,n,i),t==="panel"&&I_(d,n,i,r,o,f),xn(u)):(t==="stalinka"?F_(d,n,i,r,o,f,c,s):t==="shop"?B_(d,n,i,f,c):Qc(d,n,i,r,o,f,{style:t,front:c,groundFloor:h,base:a}),xn(u))}function C_(s,t,n,i,r){const o=Math.max(7,Math.round(n/26)),a=n/o;for(let l=0;l<o;l++){const c=l*a,h=s.createLinearGradient(0,c,0,c+a);20+Math.floor(r()*14),h.addColorStop(0,zr(i,1.16)),h.addColorStop(.35,zr(i,1.02+r()*.06)),h.addColorStop(.82,zr(i,.82)),h.addColorStop(1,zr(i,.55)),s.fillStyle=h,s.fillRect(0,c,t,a),s.fillStyle="rgba(40,22,8,0.35)",s.fillRect(0,c+a-2,t,2),s.strokeStyle="rgba(60,32,10,0.22)",s.lineWidth=1;for(let u=0;u<4;u++){const d=c+4+r()*(a-8);s.beginPath(),s.moveTo(r()*t*.3,d),s.bezierCurveTo(t*.3,d+(r()-.5)*4,t*.6,d+(r()-.5)*4,t*.7+r()*t*.3,d),s.stroke()}r()>.72&&(s.fillStyle="rgba(55,30,12,0.4)",s.beginPath(),s.ellipse(r()*t,c+a*.5,4+r()*4,2.5+r()*2,0,0,7),s.fill())}}function P_(s,t,n,i){s.fillStyle="#a8322d",s.fillRect(0,0,t,n);const r=22,o=t/r;for(let a=0;a<r;a++)s.fillStyle=`rgba(${i()>.5?"255,180,140":"40,5,5"},${.03+i()*.1})`,s.fillRect(a*o,0,o-1,n),s.fillStyle="rgba(30,8,8,0.35)",s.fillRect(a*o,0,1.5,n);s.strokeStyle="#f3e9da",s.lineWidth=Math.max(5,t*.018),s.strokeRect(t*.04,n*.05,t*.92,n*.9)}function L_(s,t,n,i,r){const o=i.base||"#b8c1c6";s.fillStyle=o,s.fillRect(0,0,t,n);const a=i.bays,l=i.floors,c=t/a,h=n/l;for(let u=0;u<l;u++)for(let d=0;d<a;d++){const f=r();s.fillStyle=f>.5?`rgba(255,255,255,${.02+r()*.08})`:`rgba(40,50,58,${.03+r()*.1})`,s.fillRect(d*c+3,u*h+3,c-6,h-6),s.strokeStyle="rgba(50,58,66,0.45)",s.lineWidth=2,s.strokeRect(d*c+2,u*h+2,c-4,h-4)}for(let u=0;u<25;u++)s.fillStyle=`rgba(60,65,70,${.03+r()*.06})`,s.fillRect(r()*t,r()*n*.4,3+r()*6,30+r()*90)}function I_(s,t,n,i,r,o,a){const l=t/r,c=n/i;for(let h=0;h<i;h++){const u=h===i-1;for(let d=0;d<r;d++){const f=l*(u?.36:.4),p=c*(u?.44:.46),_=d*l+(l-f)/2+(u?l*.08:0),x=h*c+(u?c*.36:c*.28);ir(s,_,x,f,p,{frame:"#e7e4dc",glassTop:"#9ec6df",glassBottom:"#3e617b",mullions:!0,r:o,lit:o()>.86,curtain:o()>.45?"side":null,sill:"#d5d8d8",frameW:Math.max(3,t/150)}),u||(s.fillStyle="rgba(70,78,84,0.5)",s.fillRect(_+f*.25,x+p+12,f*.5,3))}}for(let h=0;h<r;h+=2){const u=h*l+l*.56,d=n-n/i*.36;s.fillStyle="#4d3629",s.fillRect(u,d,l*.24,n/i*.36),s.fillStyle="#7b5a44",s.fillRect(u+3,d+4,l*.24-6,n/i*.36-4)}}function D_(s,t,n,i,r){const o=s.createLinearGradient(0,0,t,n);o.addColorStop(0,"#6b9ec4"),o.addColorStop(.35,"#8dbcdb"),o.addColorStop(.7,"#4f7c9e"),o.addColorStop(1,"#375d7e"),s.fillStyle=o,s.fillRect(0,0,t,n);const a=i.bays||4,l=i.floors||16,c=t/a,h=n/l;for(let u=0;u<l;u++){for(let d=0;d<a;d++){const f=r();f>.72?(s.fillStyle=`rgba(225,244,255,${.12+r()*.25})`,s.fillRect(d*c+2,u*h+2,c-4,h-4)):f<.14?(s.fillStyle=`rgba(30,55,82,${.2+r()*.2})`,s.fillRect(d*c+2,u*h+2,c-4,h-4)):f>.55&&f<.62&&(s.fillStyle="rgba(255,225,160,0.32)",s.fillRect(d*c+2,u*h+2,c-4,h-4))}s.fillStyle="rgba(25,42,62,0.82)",s.fillRect(0,u*h,t,Math.max(3,h*.15)),s.fillStyle="rgba(190,215,235,0.25)",s.fillRect(0,u*h+Math.max(3,h*.15),t,1.5)}for(let u=0;u<=a;u++)s.fillStyle="rgba(28,46,64,0.8)",s.fillRect(u*c-1.5,0,3.5,n),s.fillStyle="rgba(200,225,245,0.3)",s.fillRect(u*c+2.5,0,1.2,n);s.save(),s.globalAlpha=.12,s.fillStyle="#ffffff",s.beginPath(),s.moveTo(t*.1,0),s.lineTo(t*.35,0),s.lineTo(t*.75,n),s.lineTo(t*.5,n),s.fill(),s.beginPath(),s.moveTo(t*.55,0),s.lineTo(t*.64,0),s.lineTo(t*1,n),s.lineTo(t*.92,n),s.fill(),s.restore(),s.fillStyle="#d9e1e6",s.fillRect(0,0,9,n),s.fillRect(t-9,0,9,n)}function U_(s,t,n,i,r){s.fillStyle="rgba(232,239,244,0.9)",s.fillRect(0,0,t,Math.max(5,n*.012))}function Qc(s,t,n,i,r,o,{style:a,front:l,groundFloor:c,base:h}){const u=t*.07,f=(t-u*2)/r,p=n/i,_=a==="brick",x=_?"#f2ede1":"#f4f0e6";for(let g=0;g<i;g++){const m=g===i-1;g>0&&(s.fillStyle=_?"rgba(240,228,212,0.62)":"rgba(255,248,232,0.62)",s.fillRect(0,g*p-3,t,6),s.fillStyle="rgba(30,18,10,0.22)",s.fillRect(0,g*p+3,t,2));for(let y=0;y<r;y++){const M=m&&l&&y===1,v=f*(M?.4:.46),b=p*(m?.44:.52),E=u+y*f+(f-v)/2,R=g*p+p*(m?.25:.24);M?(N_(s,E,R-4,v+6,b+10,{frame:x,r:o}),s.fillStyle="#5b3b2e",s.fillRect(E-12,R-14,v+24,7)):(ir(s,E,R,v,b,{frame:x,r:o,lit:o()>.9,curtain:o()>.55?o()>.5?"side":"blind":null,frameW:Math.max(3,t/110),sill:"#dedad0",glassTop:"#9cc4df",glassBottom:"#3a5c77"}),_&&(s.fillStyle="rgba(240,225,208,0.75)",s.fillRect(E-7,R-12,v+14,5),s.fillStyle="rgba(30,15,10,0.25)",s.fillRect(E-7,R-7,v+14,2)),o()>.8&&(s.fillStyle="#6a4a32",s.fillRect(E-2,R+b+8,v+4,7),s.fillStyle="#e0627a",s.fillRect(E+2,R+b+4,v*.4,5),s.fillStyle="#68a357",s.fillRect(E+v*.35,R+b+5,v*.5,5)))}}s.fillStyle="rgba(245,238,225,0.8)",s.fillRect(0,0,t,8),s.fillStyle="rgba(30,20,10,0.25)",s.fillRect(0,8,t,3)}function N_(s,t,n,i,r,{frame:o,r:a,color:l="#5a3a2a"}){s.fillStyle=o,s.fillRect(t-5,n-5,i+10,r+5),s.fillStyle=l,s.fillRect(t,n,i,r),s.fillStyle="rgba(255,220,180,0.25)",s.fillRect(t+3,n+3,i-6,r*.42),s.fillStyle="rgba(255,220,180,0.18)",s.fillRect(t+3,n+r*.52,i-6,r*.4),s.fillStyle="#e6c36a",s.beginPath(),s.arc(t+i-7,n+r*.55,2.5,0,7),s.fill(),s.fillStyle="#c7c1b6",s.fillRect(t-8,n+r-1,i+16,7)}function F_(s,t,n,i,r,o,a,l={}){const c=t*.075,u=(t-c*2)/r,d=n/i;s.fillStyle="rgba(120,88,48,0.16)",s.fillRect(0,n-d,t,d),s.strokeStyle="rgba(95,65,30,0.35)",s.lineWidth=2;for(let f=n-d+d*.25;f<n;f+=d*.19)s.beginPath(),s.moveTo(0,f),s.lineTo(t,f),s.stroke();for(let f=0;f<=r;f++){const p=c+f*u-u*.09;s.fillStyle="rgba(255,248,228,0.75)",s.fillRect(p,n*.075,u*.18,n*.86),s.fillStyle="rgba(120,90,50,0.25)",s.fillRect(p+u*.18,n*.075,2.5,n*.86),s.fillStyle="#f1e2bf",s.fillRect(p-3,n*.07,u*.18+6,8),s.fillStyle="#ead6ae",s.fillRect(p-4,n-d-6,u*.18+8,12)}for(let f=0;f<i;f++){const p=f===i-1;f>0&&(s.fillStyle="rgba(255,246,222,0.7)",s.fillRect(0,f*d-3,t,6),s.fillStyle="rgba(90,60,25,0.25)",s.fillRect(0,f*d+3,t,2.5));for(let _=0;_<r;_++){const x=u*.43,g=d*(p?.5:.58),m=c+_*u+(u-x)/2,y=f*d+d*.22;if(p&&a&&_===2){const M=u*.62,v=d*.72,b=c+_*u+(u-M)/2,E=n-v;s.fillStyle="#f2e4c4",s.beginPath(),s.moveTo(b-10,n),s.lineTo(b-10,E+M/2),s.arc(b+M/2,E+M/2,M/2+10,Math.PI,0),s.lineTo(b+M+10,n),s.fill(),s.fillStyle="#4a2f22",s.beginPath(),s.moveTo(b,n),s.lineTo(b,E+M/2),s.arc(b+M/2,E+M/2,M/2,Math.PI,0),s.lineTo(b+M,n),s.fill(),s.fillStyle="rgba(255,220,160,0.32)",s.fillRect(b+M/2-2,E+4,M/2-6,v-8),s.fillStyle="#d9b56a",s.beginPath(),s.arc(b+M/2-8,E+v*.56,3,0,7),s.fill()}else{const M=!p&&(_===2||(l.featureBays||[]).includes(_));if(ir(s,m,y,x,g,{frame:"#fbf4e0",r:o,lit:o()>.9,curtain:o()>.5?"side":null,glassTop:"#8fb8d4",glassBottom:"#345572",frameW:Math.max(3,t/120),sill:"#f2e6cb",arch:p&&_!==2&&_!==0&&_!==r-1&&f===i-1}),s.fillStyle="#f5e8c9",s.fillRect(m-10,y-15,x+20,8),s.fillStyle="#e8d2a3",s.fillRect(m-4,y-21,x+8,6),s.fillStyle="rgba(90,60,25,0.28)",s.fillRect(m-10,y-7,x+20,2),M){s.fillStyle="rgba(30,22,14,0.25)",s.fillRect(m-14,y+g+15,x+28,5),s.fillStyle="#f5ecd7";for(let v=0;v<9;v++)s.fillRect(m-12+v*((x+24)/9),y+g+5,3.5,12);s.fillRect(m-14,y+g+1,x+28,5)}}}}s.fillStyle="#f3e6c8",s.fillRect(0,0,t,16),s.fillStyle="#e6d0a4",s.fillRect(0,16,t,10),s.fillStyle="rgba(90,60,25,0.3)",s.fillRect(0,26,t,3),s.fillStyle="rgba(255,250,235,0.8)";for(let f=0;f<t;f+=18)s.fillRect(f+4,21,8,5)}function O_(s,t,n,i,r,o,a){const l=t/r,c=n/i;for(let h=0;h<i;h++)for(let u=0;u<r;u++){const d=l*.42,f=c*.56,p=u*l+(l-d)/2,_=h*c+c*.22;ir(s,p,_,d,f,{frame:"#3a3f42",r:o,mullions:!0,sill:"#7b7e7d",frameW:4,glassTop:"#8ab0c6",glassBottom:"#2e4a5e",arch:!0,curtain:null,lit:o()>.93}),s.fillStyle="rgba(40,45,48,0.75)";for(let x=1;x<4;x++)s.fillRect(p,_+f*x/4,d,2.5);s.fillStyle="rgba(240,235,225,0.75)",s.fillRect(p-8,_+f+6,d+16,5)}s.fillStyle="rgba(235,228,214,0.6)",s.fillRect(0,0,t,7)}function B_(s,t,n,i,r){if(!r){ir(s,t*.36,n*.28,t*.28,n*.3,{frame:"#f7f2e7",r:i,frameW:4}),s.fillStyle="rgba(40,40,40,0.35)",s.fillRect(t*.42,n*.72,t*.16,5),s.fillStyle="rgba(30,25,20,0.25)",s.fillRect(0,n-8,t,8);return}z_(s,t,n*.13,"#b55a42",0,n-n*.13);const o=n*.23,a=n*.6;s.fillStyle="#28353f",s.fillRect(t*.05,o,t*.62,a);const l=s.createLinearGradient(0,o,t*.4,o+a);l.addColorStop(0,"#c5e2ee"),l.addColorStop(.45,"#78a5be"),l.addColorStop(1,"#3e6079"),s.fillStyle=l,s.fillRect(t*.065,o+4,t*.59,a-8),s.fillStyle="rgba(255,240,205,0.25)",s.fillRect(t*.08,o+a*.48,t*.55,5);for(let d=0;d<18;d++)s.fillStyle=["#e3654c","#e8b84a","#5b9b6a","#e7e2d6","#7f6cb0"][Math.floor(i()*5)],s.globalAlpha=.75,s.fillRect(t*.08+i()*t*.52,o+a*(.52+i()*.33),7+i()*8,8+i()*10),s.globalAlpha=1;s.fillStyle="rgba(255,255,255,0.25)",s.beginPath(),s.moveTo(t*.12,o+a),s.lineTo(t*.28,o),s.lineTo(t*.4,o),s.lineTo(t*.24,o+a),s.fill(),s.fillStyle="#e9e4d8";for(let d=1;d<4;d++)s.fillRect(t*.05+t*.62*d/4-2.5,o,5,a);s.fillRect(t*.05,o,t*.62,6),s.fillRect(t*.05,o+a-5,t*.62,5);const c=t*.72,h=t*.2;s.fillStyle="#2d3c47",s.fillRect(c,o+2,h,a+n*.1);const u=s.createLinearGradient(c,o,c+h,o+a);u.addColorStop(0,"#b6d6e5"),u.addColorStop(1,"#4e7189"),s.fillStyle=u,s.fillRect(c+4,o+8,h-8,a-4),s.fillStyle="#e9e4d8",s.fillRect(c+h/2-2,o,4,a+n*.1),s.fillStyle="#e2b85a",s.fillRect(c+h*.2,o+a*.56,4,16),s.fillStyle="#efe6d4",s.fillRect(0,0,t,n*.2),s.fillStyle="rgba(100,70,40,0.2)",s.fillRect(0,n*.2-4,t,4)}function z_(s,t,n,i,r,o){s.fillStyle=i,s.fillRect(0,r,t,o-r),s.strokeStyle="rgba(40,20,15,0.25)",s.lineWidth=1;for(let a=r;a<o;a+=8)s.beginPath(),s.moveTo(0,a),s.lineTo(t,a),s.stroke();for(let a=r;a<o;a+=8)for(let l=a/8%2*12;l<t;l+=24)s.beginPath(),s.moveTo(l,a),s.lineTo(l,a+8),s.stroke()}function zr(s,t){const n=new Bt(s);return n.multiplyScalar(t),"#"+n.getHexString()}function k_(s){return Rn("sign"+s,()=>{const n=An(128,128),i=n.getContext("2d");return i.clearRect(0,0,128,128),i.fillStyle="#c9242b",i.beginPath(),i.arc(128/2,128/2,60,0,7),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(128/2,128/2,46,0,7),i.fill(),i.fillStyle="#1a1d21",i.font="700 54px Arial, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(String(s),128/2,128/2+3),xn(n)})}function G_(){return Rn("busStop",()=>{const n=An(128,128),i=n.getContext("2d");return i.fillStyle="#1b62b8",i.beginPath(),i.roundRect(10,10,108,108,16),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=6,i.beginPath(),i.roundRect(14,14,100,100,12),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.roundRect(28,36,72,40,8),i.fill(),i.fillStyle="#1b62b8",i.fillRect(36,44,16,14),i.fillRect(56,44,16,14),i.fillRect(76,44,16,14),i.fillStyle="#ffffff",i.beginPath(),i.arc(44,80,8,0,7),i.arc(84,80,8,0,7),i.fill(),i.fillStyle="#ffffff",i.font="700 20px Arial, sans-serif",i.textAlign="center",i.fillText("АВТОБУС",64,108),xn(n)})}function H_(s,{bg:t="#d7412f",fg:n="#fff8e8",W:i=256,H:r=64,font:o="700 34px Arial",border:a="#ffffff"}={}){const l="label:"+s+t+i+r;return Rn(l,()=>{const c=An(i,r),h=c.getContext("2d");return h.fillStyle=t,h.beginPath(),h.roundRect(2,2,i-4,r-4,12),h.fill(),h.strokeStyle=a,h.lineWidth=4,h.beginPath(),h.roundRect(5,5,i-10,r-10,9),h.stroke(),h.fillStyle=n,h.font=o,h.textAlign="center",h.textBaseline="middle",h.fillText(s,i/2,r/2+2),xn(c)})}function lu(){return Rn("star",()=>{const t=An(128,128),n=t.getContext("2d");n.fillStyle="#e5b84b",n.beginPath();for(let i=0;i<10;i++){const r=-Math.PI/2+i*Math.PI/5,o=i%2===0?54:23,a=64+Math.cos(r)*o,l=64+Math.sin(r)*o;i===0?n.moveTo(a,l):n.lineTo(a,l)}return n.closePath(),n.fill(),xn(t)})}function V_(){return H_("ПРОДУКТЫ 24",{bg:"#c73a2e",fg:"#fff6e6",W:384,H:80,font:"700 40px Arial"})}const Ei=(s,t,n)=>Math.max(t,Math.min(n,s));class W_{constructor(t){this.canvas=t,this.renderer=new g_({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Sh,this.renderer.toneMapping=Eh,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=Ze,this.scene=new Od,this.scene.background=new Bt("#bcd9ea"),this.scene.fog=new Ml("#c9dfe8",190,560),this.camera=new fn(42,window.innerWidth/window.innerHeight,.5,1400),this.cam={tx:10,ty:0,tz:-2,yaw:.42,pitch:.78,dist:120},this.camGoal={...this.cam},this.lobby=!0,this.lobbyT=0,this.setupLights(),this.setupSky(),this.setupTerrain(),this.setupRiver(),this.setupDecor(),this.setupClouds(),this.setupMountains(),this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize)}resize(){const t=window.innerWidth,n=window.innerHeight;this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8)),this.renderer.setSize(t,n,!1)}setupLights(){const t=new Af(13625855,7766611,1.05);this.scene.add(t);const n=new Lf(16777215,.16);this.scene.add(n);const i=new Pf(16773592,2.55);i.position.set(78,118,56),i.target.position.set(0,0,0),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.camera.left=-118,i.shadow.camera.right=118,i.shadow.camera.top=118,i.shadow.camera.bottom=-118,i.shadow.camera.near=20,i.shadow.camera.far=330,i.shadow.bias=-5e-4,i.shadow.normalBias=.035,this.scene.add(i),this.scene.add(i.target),this.sun=i}setupSky(){const t=new Bi(760,32,20),n=new kn({side:qe,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new Bt("#3f83c9")},midColor:{value:new Bt("#8fc1e6")},horizonColor:{value:new Bt("#e8f1f0")},bottomColor:{value:new Bt("#d9e4d6")},sunDir:{value:new D(.48,.68,.36).normalize()}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform vec3 topColor; uniform vec3 midColor; uniform vec3 horizonColor; uniform vec3 bottomColor; uniform vec3 sunDir;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = d.y;
          vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.22, h));
          col = mix(col, topColor, smoothstep(0.2, 0.78, h));
          col = mix(col, bottomColor, smoothstep(0.0, -0.25, h));
          float sd = max(dot(d, sunDir), 0.0);
          col += vec3(1.0, 0.86, 0.62) * pow(sd, 220.0) * 1.1;
          col += vec3(1.0, 0.82, 0.58) * pow(sd, 14.0) * 0.16;
          gl_FragColor = vec4(col, 1.0);
        }`});this.sky=new ft(t,n),this.sky.frustumCulled=!1,this.scene.add(this.sky)}setupTerrain(){const t=new ft(new an(1400,1400),new Zt({map:T_(),roughness:1,metalness:0}));t.rotation.x=-Math.PI/2,t.position.y=-.46,t.receiveShadow=!0,this.scene.add(t);const n=[];for(let p=0;p<Je;p++)for(let _=0;_<Kt;_++)Sn(p,_)||n.push([p,_]);const i=new ee(Ht,.5,Ht),r=new Zt({map:E_(),roughness:.98,metalness:0,color:16777215}),o=new wr(i,r,n.length),a=new ae,l=new Bn,c=new D(1,1,1),h=new D;n.forEach(([p,_],x)=>{const g=He(p,_);h.set(g.x,-.25,g.z),a.compose(h,l,c),o.setMatrixAt(x,a)}),o.instanceMatrix.needsUpdate=!0,o.receiveShadow=!0,o.castShadow=!1,this.scene.add(o);const u=new Zt({color:9079938,roughness:.95}),d=Kt*Ht/2,f=[[Kt*Ht+1.6,.66,.8,0,-.17,-d-.4],[Kt*Ht+1.6,.66,.8,0,-.17,d+.4],[.8,.66,Je*Ht+1.6,-d-.4,-.17,0],[.8,.66,Je*Ht+1.6,d+.4,-.17,0]];for(const[p,_,x,g,m,y]of f){const M=new ft(new ee(p,_,x),u);M.position.set(g,m,y),M.receiveShadow=!0,this.scene.add(M)}}setupRiver(){const t=[];for(let y=0;y<Je;y++)for(let M=0;M<Kt;M++)Sn(y,M)&&t.push([y,M]);const n=new ee(Ht+.04,.1,Ht+.04),i=new Zt({color:4283229,roughness:1}),r=new wr(n,i,t.length),o=new ae,a=new Bn,l=new D(1,1,1),c=new D;t.forEach(([y,M],v)=>{const b=He(y,M);c.set(b.x,-.72,b.z),o.compose(c,a,l),r.setMatrixAt(v,o)}),r.receiveShadow=!0,this.scene.add(r),this.waterMat=new kn({uniforms:{uTime:{value:0},uDeep:{value:new Bt("#2d6f95")},uShallow:{value:new Bt("#63b7d4")}},vertexShader:`
        varying vec3 vWorld;
        void main() {
          vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:`
        uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow;
        varying vec3 vWorld;
        void main() {
          vec2 p = vWorld.xz;
          float w1 = sin(p.x * 0.58 + uTime * 1.15 + sin(p.y * 0.31 + uTime * 0.55) * 1.3);
          float w2 = sin(p.y * 0.82 - uTime * 0.85 + p.x * 0.27);
          float w3 = sin((p.x + p.y) * 1.65 + uTime * 2.0);
          float w = w1 * 0.45 + w2 * 0.4 + w3 * 0.15;
          vec3 col = mix(uDeep, uShallow, smoothstep(-0.75, 0.8, w));
          float glint = smoothstep(0.86, 0.985, w3 * 0.5 + 0.5 + w * 0.12);
          col += vec3(0.75, 0.86, 0.9) * glint * 0.32;
          float foam = smoothstep(0.2, 0.0, abs(fract((p.x + p.y) * 0.10 + uTime * 0.02) - 0.5)) * 0.035;
          col += foam;
          gl_FragColor = vec4(col, 1.0);
        }`});const h=new an(Ht+.06,Ht+.06),u=new wr(h,this.waterMat,t.length);u.instanceMatrix.setUsage(Za),t.forEach(([y,M],v)=>{const b=He(y,M),E=new Bn().setFromEuler(new _n(-Math.PI/2,0,0));c.set(b.x,-.44,b.z),o.compose(c,E,l),u.setMatrixAt(v,o)}),u.instanceMatrix.needsUpdate=!0,u.frustumCulled=!1,this.scene.add(u),this.water=u;const d=Tn(912),f=new Zt({color:10197648,roughness:.95,flatShading:!0}),p=new so(.28,0),_=[],x=new Zt({color:7114567,roughness:.9}),g=new hi(.1,1.1,5),m=[];for(const[y,M]of t){const v=He(y,M);for(const[b,E]of[[1,0],[-1,0],[0,1],[0,-1]]){if(Sn(y+b,M+E))continue;const R=v.x+b*2.42,L=v.z+E*2.42;for(let w=0;w<2;w++){const T=(d()-.5)*4.2,P=b!==0?R+(d()-.5)*.3:v.x+T,N=E!==0?L+(d()-.5)*.3:v.z+T;if(d()>.45)_.push({x:P,z:N,s:.45+d()*.8,rot:d()*6});else for(let k=0;k<3;k++)m.push({x:P+(d()-.5)*.5,z:N+(d()-.5)*.5,s:.7+d()*.6,rot:d()*6})}}}this.addInstances(p,f,_,-.12,!0),this.addInstances(g,x,m,-.05,!1)}addInstances(t,n,i,r=0,o=!0,a=0){const l=new wr(t,n,Math.max(1,i.length)),c=new ae,h=new Bn,u=new D,d=new D;return i.forEach((f,p)=>{h.setFromEuler(new _n(f.rx||0,f.rot||0,f.rz||0)),u.set(f.sx??f.s??1,f.sy??f.s??1,f.sz??f.s??1),d.set(f.x,(f.y??r)+a,f.z),c.compose(d,h,u),l.setMatrixAt(p,c),f.color&&l.setColorAt(p,f.color)}),i.length===0&&(l.count=0),l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.castShadow=o,l.receiveShadow=!1,l.frustumCulled=!1,this.scene.add(l),l}setupDecor(){const t=Tn(2026),n=["#3b6a48","#42744d","#4c7d52","#356043"],i=["#5f954b","#73a653","#86b45c","#558a44","#6a9e4f"];new Bt,new Bt,this.decor={trunk:[],pine:[],leaf:[],pineBase:[],leafBase:[]};const r=[];for(let p=1;p<Je-1;p++)for(let _=1;_<Kt-1;_++){if(Sn(p,_)||t()>.135)continue;const x=He(p,_),g=ue(p,_),m=1+Math.floor(t()*3);for(let y=0;y<m;y++){const M=t()>.42?"pine":"leaf";r.push({cellKey:g,type:M,x:x.x+(t()-.5)*4.1,z:x.z+(t()-.5)*4.1,y:0,scale:.85+t()*.8,rot:t()*6.28,color:new Bt(M==="pine"?n[Math.floor(t()*n.length)]:i[Math.floor(t()*i.length)])})}}for(let p=0;p<260;p++){const _=t()*Math.PI*2,x=108+Math.pow(t(),.7)*110,g=Math.cos(_)*x,m=Math.sin(_)*x;if(Math.abs(g)<104&&Math.abs(m)<104)continue;const y=t()>.5?"pine":"leaf";r.push({cellKey:null,type:y,x:g,z:m,y:-.42,scale:1.1+t()*1.15,rot:t()*6.28,color:new Bt(y==="pine"?n[Math.floor(t()*n.length)]:i[Math.floor(t()*i.length)])})}const o=[],a=[],l=[];for(const p of r){const _={x:p.x,z:p.z,y:p.y+.9*p.scale,sx:.7*p.scale,sy:1*p.scale,sz:.7*p.scale,rot:p.rot,cellKey:p.cellKey};if(o.push(_),p.type==="pine"){const x={x:p.x,z:p.z,y:p.y+2.1*p.scale,s:1.15*p.scale,rot:p.rot,color:p.color,cellKey:p.cellKey},g={x:p.x,z:p.z,y:p.y+3.25*p.scale,s:.8*p.scale,rot:p.rot+.4,color:p.color.clone().multiplyScalar(1.08),cellKey:p.cellKey};a.push(x,g)}else{const x={x:p.x,z:p.z,y:p.y+2.35*p.scale,sx:1.35*p.scale,sy:1.25*p.scale,sz:1.35*p.scale,rot:p.rot,color:p.color,cellKey:p.cellKey};l.push(x)}}const c=(p,_,x,g=0)=>{const m=this.addInstances(p,_,x,0,!0,g);return x.forEach((y,M)=>{y._mesh=m,y._idx=M,y._base=new ae,m.getMatrixAt(M,y._base)}),m},h=new Zt({color:7163960,roughness:1}),u=new Zt({color:16777215,roughness:.95,flatShading:!0});this.decor.trunkMesh=c(new wn(.13,.22,1.8,6),h,o),this.decor.pineMesh=c(new hi(1.1,2.5,7),u,a,0),this.decor.leafMesh=c(new mi(1.25,1),u,l),this.decor.instances=[...o,...a,...l],this.decor.occupied=new Set,this.decor.zero=new ae().makeScale(0,0,0);const d=[],f=[];for(let p=0;p<90;p++){const _=Math.floor(t()*Je),x=Math.floor(t()*Kt);if(Sn(_,x))continue;const g=He(_,x);t()>.55?d.push({x:g.x+(t()-.5)*4.2,z:g.z+(t()-.5)*4.2,s:.35+t()*.4,rot:t()*6,color:new Bt(i[Math.floor(t()*i.length)])}):f.push({x:g.x+(t()-.5)*4.2,z:g.z+(t()-.5)*4.2,s:.25+t()*.35,rot:t()*6})}this.bushMesh=this.addInstances(new mi(.7,0),u,d,.25,!1),this.addInstances(new so(.5,0),new Zt({color:11579042,roughness:1,flatShading:!0}),f,.15,!1)}updateOccupied(t){if(!this.decor)return;const n=t;for(const i of this.decor.instances){if(i.cellKey==null)continue;const r=n.has(i.cellKey),o=this.decor.occupied.has(i.cellKey);r!==o&&(r?this.decor[i._mesh===this.decor.trunkMesh?"trunkMesh":i._mesh===this.decor.pineMesh?"pineMesh":"leafMesh"].setMatrixAt(i._idx,this.decor.zero):i._mesh.setMatrixAt(i._idx,i._base))}for(const i of[this.decor.trunkMesh,this.decor.pineMesh,this.decor.leafMesh])i.instanceMatrix.needsUpdate=!0;this.decor.occupied=new Set(t)}setupClouds(){this.clouds=new fe;const t=Tn(77),n=new Zt({color:16777215,roughness:1,transparent:!0,opacity:.9,fog:!1,emissive:12572392,emissiveIntensity:.25}),i=new Bi(1,10,8);for(let r=0;r<12;r++){const o=new fe,a=3+Math.floor(t()*4);for(let h=0;h<a;h++){const u=.55+t()*.65,d=new ft(i,n);d.position.set((h-a/2)*1.05+t()*.3,(t()-.5)*.25,(t()-.5)*.7),d.scale.set(1.35*u,.6*u,1*u),o.add(d)}const l=t()*Math.PI*2,c=170+t()*270;o.position.set(Math.cos(l)*c,64+t()*44,Math.sin(l)*c),o.scale.setScalar(9+t()*8),o.userData.speed=.7+t()*1.1,this.clouds.add(o)}this.scene.add(this.clouds)}setupMountains(){const t=Tn(51),n=["#66827e","#728c86","#5e7b78","#7e958d"].map((i,r)=>new Zt({color:i,roughness:1,flatShading:!0}));for(let i=0;i<34;i++){const r=i/34*Math.PI*2+t()*.12,o=410+t()*150,a=46+t()*88,l=58+t()*62,c=new hi(l,a,6+Math.floor(t()*3),2),h=new ft(c,n[Math.floor(t()*n.length)]);if(h.position.set(Math.cos(r)*o,a/2-8,Math.sin(r)*o),h.rotation.y=t()*6,this.scene.add(h),a>92){const u=new ft(new hi(l*.32,a*.28,6,1),new Zt({color:15922676,roughness:1,flatShading:!0}));u.position.set(h.position.x,a-8-a*.14+.5,h.position.z),u.rotation.y=h.rotation.y,this.scene.add(u)}}}setGameCamera(t=!1){this.lobby=!1,this.camGoal.tx=8,this.camGoal.ty=0,this.camGoal.tz=-1,this.camGoal.yaw=.42,this.camGoal.pitch=.79,this.camGoal.dist=112,t&&(this.cam={...this.camGoal})}setLobbyCamera(){this.lobby=!0}focusCell(t,n,i=null){const r=He(t,n);this.camGoal.tx=Ei(r.x,-85,85),this.camGoal.tz=Ei(r.z,-85,85),i&&(this.camGoal.dist=Ei(i,22,190))}panWorld(t,n){this.camGoal.tx=Ei(this.camGoal.tx+t,-100,100),this.camGoal.tz=Ei(this.camGoal.tz+n,-100,100)}zoomBy(t){this.camGoal.dist=Ei(this.camGoal.dist*Math.exp(t),22,185)}rotateBy(t,n){this.camGoal.yaw-=t,this.camGoal.pitch=Ei(this.camGoal.pitch+n,.5,1.28)}updateCamera(t,n){this.lobby&&(this.lobbyT+=t,this.camGoal.tx=10,this.camGoal.ty=0,this.camGoal.tz=-2,this.camGoal.yaw=.62+Math.sin(this.lobbyT*.07)*.36,this.camGoal.pitch=.62+Math.sin(this.lobbyT*.11)*.03,this.camGoal.dist=122);const i=1-Math.exp(-t*(this.lobby?1.2:9));for(const u of["tx","ty","tz","yaw","pitch","dist"])this.cam[u]+=(this.camGoal[u]-this.cam[u])*i;const{tx:r,ty:o,tz:a,yaw:l,pitch:c,dist:h}=this.cam;this.camera.position.set(r+h*Math.cos(c)*Math.sin(l),o+h*Math.sin(c),a+h*Math.cos(c)*Math.cos(l)),this.camera.lookAt(r,o+1,a),this.sky.position.copy(this.camera.position)}render(t,n){if(this.updateCamera(t,n),this.waterMat&&(this.waterMat.uniforms.uTime.value=n),this.clouds)for(const i of this.clouds.children)i.position.x+=i.userData.speed*t,i.position.x>430&&(i.position.x=-430);this.renderer.render(this.scene,this.camera)}}const Ns=new D;function un(s,t,n,i,r,o){const a=2*Math.PI*r/4,l=Math.max(o-2*r,0),c=Math.PI/4;Ns.copy(t),Ns[i]=0,Ns.normalize();const h=.5*a/(a+l),u=1-Ns.angleTo(s)/c;return Math.sign(Ns[n])===1?u*h:l/(a+l)+h+h*(1-u)}class Zn extends ee{constructor(t=1,n=1,i=1,r=2,o=.1){const a=r*2+1;if(o=Math.min(t/2,n/2,i/2,o),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:r,radius:o},a===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const c=new D,h=new D,u=new D(t,n,i).divideScalar(2).subScalar(o),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,_=d.length/6,x=new D,g=.5/a;for(let m=0,y=0;m<d.length;m+=3,y+=2)switch(c.fromArray(d,m),h.copy(c),h.x-=Math.sign(h.x)*g,h.y-=Math.sign(h.y)*g,h.z-=Math.sign(h.z)*g,h.normalize(),d[m+0]=u.x*Math.sign(c.x)+h.x*o,d[m+1]=u.y*Math.sign(c.y)+h.y*o,d[m+2]=u.z*Math.sign(c.z)+h.z*o,f[m+0]=h.x,f[m+1]=h.y,f[m+2]=h.z,Math.floor(m/_)){case 0:x.set(1,0,0),p[y+0]=un(x,h,"z","y",o,i),p[y+1]=1-un(x,h,"y","z",o,n);break;case 1:x.set(-1,0,0),p[y+0]=1-un(x,h,"z","y",o,i),p[y+1]=1-un(x,h,"y","z",o,n);break;case 2:x.set(0,1,0),p[y+0]=1-un(x,h,"x","z",o,t),p[y+1]=un(x,h,"z","x",o,i);break;case 3:x.set(0,-1,0),p[y+0]=1-un(x,h,"x","z",o,t),p[y+1]=1-un(x,h,"z","x",o,i);break;case 4:x.set(0,0,1),p[y+0]=1-un(x,h,"x","y",o,t),p[y+1]=1-un(x,h,"y","x",o,n);break;case 5:x.set(0,0,-1),p[y+0]=un(x,h,"x","y",o,t),p[y+1]=1-un(x,h,"y","x",o,n);break}}static fromJSON(t){return new Zn(t.width,t.height,t.depth,t.segments,t.radius)}}function X(s,t={}){return new Zt({color:s,roughness:.85,metalness:0,...t})}function Z(s,t,n,i,r=0,o=0,a=0,l=null){const c=new ft(new ee(s,t,n),i);return c.position.set(r,o,a),l&&l.add(c),c}function xe(s,t,n,i,r=0,o=0,a=0,l=16,c=null){const h=new ft(new wn(s,t,n,l),i);return h.position.set(r,o,a),c&&c.add(h),h}function kr(s,t={}){return new Zt({map:au(s),roughness:.88,metalness:0,...t})}function gn(s,t,n,i,r={}){const{backSpec:o,sideSpec:a,roofMat:l,sideBays:c}=r,h=a||{...i,front:!1,bays:c||Math.max(2,Math.round(i.bays*(n/s))),seed:(i.seed||1)+7},u=o||{...i,front:!1,seed:(i.seed||1)+13},d=[kr(h),kr(h),l||X("#888f94"),l||X("#888f94"),kr(i),kr(u)];return new ft(new ee(s,t,n),d)}function ao(s){return new Zt({map:A_(s),roughness:.92})}function X_(s,t,n,i=.3,r=.3){const o=[s/2,0,t/2],a=[i/2,n,r/2],l=[],c=[],h=(M,v,b,E,R,L)=>{l.push(...M,...v,...b,...M,...b,...E),c.push(0,0,R,0,R,L,0,0,R,L,0,L)},u=[-1.6749999999999998,0,-1.8250000000000002],d=[o[0],0,-1.8250000000000002],f=[o[0],0,o[2]],p=[-1.6749999999999998,0,o[2]],_=[-a[0],n,-a[2]],x=[a[0],n,-a[2]],g=[a[0],n,a[2]],m=[-a[0],n,a[2]];h(p,f,g,m,s/2,t/2),h(d,u,_,x,s/2,t/2),h(f,d,x,g,t/2,n),h(u,p,m,_,t/2,n);const y=new Be;return y.setAttribute("position",new Me(l,3)),y.setAttribute("uv",new Me(c,2)),y.computeVertexNormals(),y}function lo(s,t,n){const i=new El;i.moveTo(-s/2,0),i.lineTo(s/2,0),i.lineTo(0,t),i.closePath();const r=new uo(i,{depth:.12,bevelEnabled:!1});return new ft(r,n)}function ti(s,{x:t=0,z:n=0,width:i=4,depth:r=4,slots:o=[]}){const a=X("#50565d",{roughness:.96,map:null}),l=Z(i,.05,r,a,t,.025,n,s);l.material=new Zt({color:5593954,roughness:.96,map:er(),transparent:!0,opacity:.92});const c=X("#f0ede2",{roughness:.8}),h=Math.min(...o.map(m=>m.x)),u=Math.max(...o.map(m=>m.x)),d=o.length>1?(u-h)/(o.length-1):2,f=Math.min(...o.map(m=>m.z)),_=Math.max(...o.map(m=>m.z))+1.1,x=f-1.75;for(const m of o){const y=m.x-d/2;Z(.07,.02,Math.min(r-.3,_-x),c,y+t,.06,(_+x)/2+0,s)}const g=u+d/2;Z(.07,.02,Math.min(r-.3,_-x),c,g+t,.06,(_+x)/2,s),Z(Math.min(i-.3,g-(h-d/2)),.07,.04,c,t,.06,0,s).visible=!1,s.userData.slots=o.map(m=>({x:m.x,z:m.z,yaw:m.yaw||0}))}function Hn(s,t={}){return s.traverse(n=>{n.isMesh&&(n.castShadow=!t.noShadow,n.receiveShadow=!0,Array.isArray(n.material)&&n.material.forEach(i=>{i&&i.transparent&&i.opacity<.6&&(i.depthWrite=!1)}))}),s.userData={...s.userData,...t},s}function $_(s=1){const t=new fe,n=-.9,i=-.65,r=2.8,o=3,a=1.9,l=X("#8d8b84",{roughness:.95});Z(r+.26,.26,o+.26,l,n,.13,i,t);const c=ao(["#8d3f2d","#5b4a3c","#3f5a48","#7b3b2c"][s%4]),h={style:"wood",base:"#b98252",seed:s,floors:1,bays:3,front:!0,W:320,H:220},u=gn(r,a,o,h,{roofMat:c,sideBays:3,backSpec:{...h,front:!1,W:256,seed:s+5}});u.position.set(n,.26+a/2,i),t.add(u);const d=1.12,f=.26+a,p=X("#a26d41",{roughness:.9}),_=lo(r,d,p);_.position.set(n,f,i+o/2-.06),t.add(_);const x=lo(r,d,p);x.position.set(n,f,i-o/2-.06),t.add(x);const g=Math.atan2(d,r/2),m=Math.hypot(r/2,d)+.28;for(const E of[-1,1]){const R=new ft(new ee(m,.11,o+.5),c);R.position.set(n+E*(r/4+.065),f+d/2-.01,i),R.rotation.z=-E*g,t.add(R)}Z(.18,.12,o+.56,X("#5e2b21"),n,f+d+.03,i,t);const y=X("#9a533f",{roughness:.95});Z(.42,1.25,.42,y,n+.72,f+d*.55+.42,i-.8,t),Z(.52,.12,.52,X("#5b5550"),n+.72,f+d*.55+1.08,i-.8,t);const M=X("#7e5638");Z(1.2,.14,.6,M,n,.1,1.2,t),Z(1,.12,.35,M,n,.22,1.08,t);for(const E of[-.55,.55])Z(.09,1.25,.09,M,n+E,.85,1.4,t);const v=new ft(new ee(1.55,.08,.85),c);v.position.set(n,2.28,1.12),v.rotation.x=.24,t.add(v);const b=X("#4b6b58");for(const E of[-.98,-.55,.55,.98])Math.abs(E)>.9&&Z(.1,.62,.05,b,n+E,1.42,i+o/2+.02,t);return ti(t,{x:1.72,z:.05,width:1.42,depth:4.9,slots:[{x:1.72,z:.72,yaw:0}]}),Hn(t,{slots:t.userData.slots,height:4.2})}function q_(s=2){const t=new fe,n=-.9,i=-.55,r=2.8,o=3.1,a=5.25;Z(r+.28,.3,o+.28,X("#8c8780",{roughness:.95}),n,.15,i,t);const l={style:"brick",base:["#b05a43","#b86248","#a45540"][s%3],seed:s,floors:2,bays:3,front:!0,W:384,H:512},c=gn(r,a,o,l,{roofMat:ao("#5f4a40"),sideBays:3});c.position.set(n,.3+a/2,i),t.add(c),Z(r+.28,.16,o+.28,X("#eee5d3"),n,.3+a+.02,i,t);const h=new ft(X_(r+.55,o+.55,1.15,.5,.5),ao("#77483a"));h.position.set(n,.3+a+.1,i),t.add(h),Z(.38,1.1,.38,X("#8e503d"),n+.55,.3+a+.85,i-1,t);const u=X("#e9e1d1");Z(1.25,.09,.55,u,n,3.32,i+o/2+.27,t);const d=X("#4b4f55",{metalness:.3,roughness:.5});for(let f=0;f<=8;f++)Z(.035,.72,.035,d,n-.58+f*.145,3.72,i+o/2+.53,t);Z(1.25,.05,.05,d,n,4.08,i+o/2+.53,t);for(const f of[-.6,.6])Z(.04,.72,.5,d,n+f,3.72,i+o/2+.27,t);Z(1.05,.08,.55,X("#5b3a2c"),n,2.62,i+o/2+.26,t),Z(1.3,.12,.5,X("#bdb6a8"),n,.31,i+o/2+.45,t);for(const f of[-1,1])Z(.13,a,.08,X("#eadfcd"),n+f*(r/2-.03),.3+a/2,i+o/2+.01,t);return ti(t,{x:1.72,z:.05,width:1.42,depth:4.9,slots:[{x:1.72,z:.72,yaw:0}]}),Hn(t,{slots:t.userData.slots,height:7})}function Y_(s=3){const t=new fe,n=-.9,i=-.55,r=2.8,o=3.1,a=8.15,l=X("#87837c",{roughness:.95});Z(r+.28,.26,o+.28,l,n,.13,i,t);const c={style:"brick",base:["#b9624a","#c47156","#ad5a44"][s%3],seed:s,floors:3,bays:3,front:!0,W:384,H:640},h=new Zt({map:Rl(),roughness:.95}),u=gn(r,a,o,c,{roofMat:h,sideBays:3});u.position.set(n,.26+a/2,i),t.add(u);for(let _=1;_<=3;_++)Z(r+.08,.14,o+.08,X("#ede2d0"),n,.26+_*a/3-.08,i,t);Z(r+.34,.22,o+.34,X("#e4d9c6"),n,.26+a+.06,i,t),Z(r+.2,.05,o+.2,h,n,.26+a+.19,i,t);const d=X("#c9bca8");Z(r+.2,.42,.14,d,n,.26+a+.36,i+o/2+.03,t),Z(r+.2,.42,.14,d,n,.26+a+.36,i-o/2-.03,t),Z(.14,.42,o+.2,d,n+r/2+.03,.26+a+.36,i,t),Z(.14,.42,o+.2,d,n-r/2-.03,.26+a+.36,i,t),Z(1.1,.85,.8,X("#a8a7a2"),n+.6,.26+a+.62,i-.7,t),xe(.03,.03,1.8,X("#555b60",{metalness:.4}),n-.6,.26+a+1.2,i-.8,6,t);const f=X("#3f444a",{metalness:.35,roughness:.5}),p=X("#e8dfce");for(const _ of[1,2]){const x=.26+_*a/3+.62;Z(1.25,.09,.55,p,n,x,i+o/2+.27,t);for(let g=0;g<=8;g++)Z(.035,.72,.035,f,n-.58+g*.145,x+.4,i+o/2+.53,t);Z(1.25,.05,.05,f,n,x+.76,i+o/2+.53,t);for(const g of[-.6,.6])Z(.04,.72,.5,f,n+g,x+.4,i+o/2+.27,t)}return Z(1.08,.09,.6,X("#55372a"),n,2.72,i+o/2+.3,t),Z(1.35,.13,.55,X("#b8b1a5"),n,.27,i+o/2+.45,t),ti(t,{x:1.72,z:.05,width:1.42,depth:4.9,slots:[{x:1.72,z:.72,yaw:0}]}),Hn(t,{slots:t.userData.slots,height:10.4})}function K_(s=4){const t=new fe,n=8.4,i=4.8,r=5,o=2.8,a=r*o,l=.28,c=-2.1;Z(n+.5,.3,i+.5,X("#7e807e",{roughness:.95}),0,.15,c,t);const h={style:"panel",base:"#b7c0c6",seed:s,floors:r,bays:8,W:768,H:448,front:!0},u={style:"panel",base:"#aeb8be",seed:s+3,floors:r,bays:4,W:384,H:448,front:!1},d={...h,seed:s+1,front:!1},f=new Zt({map:Rl(),roughness:.95}),p=gn(n,a,i,h,{sideSpec:u,backSpec:d,roofMat:f});p.position.set(0,l+a/2,c),t.add(p);const _=c+i/2,x=n*.035,g=(n-x*2)/8,m=["#7e9aa0","#9a8b77","#707d88","#8b9b7c"],y=X("#d9d9d4");for(let b=0;b<r-1;b++){const E=l+(r-b-1)*o;for(const R of[1,5]){const L=-n/2+x+(R+.5)*g;Z(.98,.1,.74,y,L,E+.06,_+.36,t);const w=X(m[(b+R+s)%m.length],{roughness:.82});Z(.98,.84,.07,w,L,E+.52,_+.72,t),Z(.07,.84,.7,w,L-.46,E+.52,_+.36,t),Z(.07,.84,.7,w,L+.46,E+.52,_+.36,t),(b+R)%2===0&&Z(.84,.38,.04,X("#86aecd",{roughness:.25,metalness:.15}),L,E+1.08,_+.73,t)}}const M=n/8;for(const b of[0,4]){const E=-n/2+(b+.68)*M;Z(.95,.11,.78,y,E,2.92,_+.38,t),Z(1.1,.12,.55,X("#a9aaa6"),E,.26,_+.42,t),Z(.07,2.6,.07,X("#6e767c"),E-.38,1.58,_+.76,t),Z(.07,2.6,.07,X("#6e767c"),E+.38,1.58,_+.76,t)}Z(n+.3,.22,i+.3,X("#d9dcdc"),0,l+a+.05,c,t),Z(n-.2,.05,i-.2,f,0,l+a+.18,c,t);const v=X("#aab3b8");return Z(n+.16,.36,.14,v,0,l+a+.3,c+i/2-.02,t),Z(n+.16,.36,.14,v,0,l+a+.3,c-i/2+.02,t),Z(.14,.36,i+.16,v,n/2-.02,l+a+.3,c,t),Z(.14,.36,i+.16,v,-n/2+.02,l+a+.3,c,t),Z(2.1,1.6,1.7,X("#a8b0b4"),1.7,l+a+.95,c-.5,t),Z(2.2,.1,1.8,X("#8b9296"),1.7,l+a+1.78,c-.5,t),xe(.03,.03,2.6,X("#555b60",{metalness:.4}),-2.6,l+a+1.45,c-.8,6,t),Z(.6,.45,.5,X("#8c9398"),-1.6,l+a+.44,c-1,t),ti(t,{x:0,z:2.55,width:8.9,depth:4.5,slots:[{x:-3.15,z:2.45,yaw:0},{x:-1.05,z:2.45,yaw:0},{x:1.05,z:2.45,yaw:0},{x:3.15,z:2.45,yaw:0}]}),Hn(t,{slots:t.userData.slots,height:l+a+2})}function Z_(s=5){const t=new fe,n=8.2,i=4.6,r=7,o=3,a=r*o,l=.32,c=-2;Z(n+.7,.36,i+.7,X("#807a70",{roughness:.95}),0,.18,c,t),Z(n+.25,.7,i+.25,X("#8a7058",{roughness:.9}),0,l+.35,c,t);const h={style:"stalinka",base:"#d8b574",seed:s,floors:r,bays:7,W:768,H:896,front:!0,featureBays:[1,5]},u={style:"stalinka",base:"#d2ae6d",seed:s+4,floors:r,bays:4,W:448,H:896,front:!1},d={style:"stalinka",base:"#d5b170",seed:s+2,floors:r,bays:7,W:768,H:896,front:!1},f=X("#8a6a45",{roughness:.9}),p=gn(n,a,i,h,{sideSpec:u,backSpec:d,roofMat:f});p.position.set(0,l+.7+a/2,c),t.add(p);const _=c+i/2,x=l+.7+a;Z(n+.55,.36,i+.55,X("#f1e4c8"),0,x+.12,c,t),Z(n+.3,.2,i+.3,X("#d9c4a0"),0,x+.4,c,t),Z(n,.2,i,X("#8b8882"),0,x+.46,c,t);const g=n*.075,m=(n-g*2)/7,y=-n/2+g+2.5*m,M=X("#f3e9d2",{roughness:.8});Z(3.3,.3,1.45,M,y,4.6,_+.62,t),Z(3.5,.16,1.6,X("#e4d5b7"),y,4.84,_+.62,t);for(const k of[-1.25,-.42,.42,1.25])xe(.14,.17,3.9,M,y+k,.45+1.95,_+1.08,12,t),Z(.42,.22,.42,X("#e7d9bc"),y+k,.45,_+1.08,t),Z(.44,.16,.44,X("#f6eedc"),y+k,4.38,_+1.08,t);Z(3.4,.22,1,X("#c9c1b2"),y,.16,_+.78,t),Z(3,.22,.6,X("#d6cebf"),y,.36,_+.86,t);const v=X("#4f7a4e");for(const k of[-1.85,1.85]){xe(.3,.24,.5,X("#b9ad99"),y+k,.3,_+1.05,10,t);const K=new ft(new mi(.42,1),v);K.position.set(y+k,.82,_+1.05),t.add(K)}const b={style:"stalinka",base:"#d8b574",seed:s+6,floors:1,bays:5,W:384,H:150,front:!0},E=gn(4.4,2,3,b,{roofMat:f,sideBays:3});E.position.set(0,x+.56+1,c-.1),t.add(E),Z(4.7,.28,3.3,M,0,x+.56+2.08,c-.1,t);for(const k of[-2.9,2.9])Z(1.2,1,2.2,X("#d6b172"),0+k,x+.56+.5,c-.4,t),Z(1.4,.2,2.4,M,k,x+.56+1.05,c-.4,t);const R=x+.56+2.2;Z(1.3,1.5,1.3,X("#d9b676"),0,R+.75,c-.1,t),Z(1.55,.25,1.55,M,0,R+1.52,c-.1,t),xe(.52,.68,1.5,X("#d9b676"),0,R+2.35,c-.1,8,t),xe(.66,.54,.22,M,0,R+3.12,c-.1,8,t);const L=X("#3e7d77",{metalness:.45,roughness:.4}),w=new ft(new hi(.58,3.4,8),L);w.position.set(0,R+4.9,c-.1),t.add(w);const T=new pi({map:lu(),transparent:!0,side:sn}),P=new ft(new an(1.15,1.15),T);P.position.set(0,R+6.85,c-.1),t.add(P);const N=new ft(new an(.9,.6),X("#b52424",{side:sn}));return N.position.set(0,R+.85,c-.1+.67),t.add(N),ti(t,{x:0,z:2.95,width:8.7,depth:4.1,slots:[{x:-3.25,z:2.95,yaw:0},{x:-1.95,z:2.95,yaw:0},{x:-.65,z:2.95,yaw:0},{x:.65,z:2.95,yaw:0},{x:1.95,z:2.95,yaw:0},{x:3.25,z:2.95,yaw:0}]}),Hn(t,{slots:t.userData.slots,height:R+7.4})}function J_(s=6){const t=new fe,n=X("#c8d0d6",{metalness:.55,roughness:.32}),i=X("#2c3b48",{metalness:.4,roughness:.45}),r=-2.9;Z(14.6,.09,14.6,X("#c1c3c1",{roughness:.9}),0,.045,0,t);const o={style:"glass",seed:s,floors:2,bays:6,W:640,H:256,front:!0},a={style:"glass",seed:s+2,floors:2,bays:4,W:448,H:256,front:!1},l=gn(8.6,3.4,6.4,o,{sideSpec:a,backSpec:{...o,seed:s+1,front:!1},sideBays:4});l.position.set(0,.12+1.7,r),t.add(l);const c=.12+3.4;Z(9,.22,6.8,X("#dfe5e9"),0,c+.11,r,t),Z(4.6,.18,1.8,n,0,3.1,r+3.2+.55,t);for(const b of[-2.05,2.05])xe(.09,.09,3,n,b,1.62,r+3.2+1.25,10,t);const h=6.4,u=43.8,d={style:"glass",seed:s+3,floors:16,bays:4,W:384,H:1024,front:!0},f={style:"glass",seed:s+5,floors:16,bays:4,W:384,H:1024,front:!1},p=gn(h,u,h,d,{sideSpec:f,backSpec:{...d,seed:s+4,front:!1}});p.position.set(0,c+.22+u/2,r),t.add(p);const _=c+.22;for(const b of[-1,1])for(const E of[-1,1])Z(.22,u+.4,.22,n,b*(h/2-.02),_+u/2,r+E*(h/2-.02),t);for(const b of[.33,.66,1])Z(h+.22,.34,h+.22,i,0,_+u*b-.1,r,t);const x=9.2,g={style:"glass",seed:s+7,floors:4,bays:3,W:288,H:256,front:!0},m=gn(4.6,x,4.6,g,{roofMat:i});m.position.set(0,_+u+.14+x/2,r),t.add(m);for(const b of[-1,1])for(const E of[-1,1])Z(.16,x+.2,.16,n,b*2.27,_+u+.14+x/2,r+E*2.27,t);const y=_+u+.14+x;Z(5,.26,5,n,0,y+.13,r,t),Z(3.3,1.6,3.3,X("#9fb2c2",{metalness:.5,roughness:.3}),0,y+1.06,r,t);for(let b=0;b<4;b++){const E=Z(.12,2.4,3.5,n,0,y+1.85,r,t);E.rotation.y=b*Math.PI/4+Math.PI/4}xe(.09,.16,8.5,n,0,y+5.5,r,8,t);const M=new ft(new Bi(.16,10,8),new pi({color:16730682}));M.position.set(0,y+9.85,r),t.add(M);for(const b of[-1,1]){Z(1.6,.32,1.6,X("#8d9093"),b*5.9,.24,5.6,t),xe(.07,.09,1.2,X("#6b4a33"),b*5.9,1,5.6,6,t);const E=new ft(new mi(.72,1),X("#4f8451"));E.position.set(b*5.9,2.05,5.6),E.scale.y=1.15,t.add(E)}for(const b of[-1,1])xe(.035,.045,3.6,n,b*3.6,1.9,1.05,6,t),Z(.75,.42,.03,X(b<0?"#3d7ec2":"#d24c41"),b*3.6+.4,3.3,1.05,t);const v=[];for(let b=0;b<10;b++)v.push({x:-6.75+b*1.5,z:4.5,yaw:0});return ti(t,{x:0,z:4.2,width:14.2,depth:5.7,slots:v}),Hn(t,{slots:t.userData.slots,height:y+10})}function j_(s=7){const t=new fe,n=4.5,i=2.2,r=2.8,o=-1.35;Z(n+.2,.2,i+.2,X("#88837b"),0,.1,o,t);const a={style:"shop",base:"#efe5d2",seed:s,floors:1,bays:1,W:448,H:256,front:!0},l={style:"shop",base:"#e9dfcc",seed:s+1,floors:1,bays:2,W:256,H:256,front:!1},c=new Zt({map:Rl(),roughness:.95}),h=gn(n,r,i,a,{sideSpec:l,backSpec:{...l,seed:s+2},roofMat:c});h.position.set(0,.2+r/2,o),t.add(h);const u=o+i/2;Z(n+.26,.16,i+.26,X("#d7d1c6"),0,.2+r+.06,o,t),Z(n+.05,.05,i+.05,c,0,.2+r+.16,o,t),Z(.85,.42,.6,X("#b9bdc0",{metalness:.35,roughness:.5}),1.2,.2+r+.38,o-.2,t),xe(.26,.26,.08,X("#5b6268"),1.2,.2+r+.62,o-.2,14,t).rotation.x=Math.PI/2,Z(.6,.35,.6,X("#9ea3a7"),-1.2,.2+r+.34,o-.3,t);const d=new Zt({map:V_(),roughness:.6,emissive:3345158,emissiveIntensity:.25});Z(3.5,.72,.14,X("#7c2a20"),0,2.62,u+.02,t);const f=new ft(new an(3.35,.66),d);f.position.set(0,2.62,u+.095),t.add(f);const p=9,_=n/p;for(let x=0;x<p;x++){const g=new ft(new ee(_-.01,.055,1),X(x%2===0?"#c84032":"#f4efe4",{roughness:.8}));g.position.set(-n/2+_*(x+.5),2.06,u+.44),g.rotation.x=.28,t.add(g)}return Z(9,.07,.07,X("#777d82"),0,2,u+.92,t),Z(1,.1,.35,X("#8d6c4a"),1.8,.48,u+.42,t),Z(.08,.42,.3,X("#6e757a"),1.38,.25,u+.42,t),Z(.08,.42,.3,X("#6e757a"),2.22,.25,u+.42,t),ti(t,{x:0,z:1.28,width:4.75,depth:2.35,slots:[{x:-1.1,z:1.26,yaw:0},{x:1.1,z:1.26,yaw:0}]}),Hn(t,{slots:t.userData.slots,height:3.6})}function Q_(s,t,n,i,r,o){const a=new Zt({color:15921902,transparent:!0,opacity:.5,roughness:1,depthWrite:!1}),l=new ft(new mi(.4,1),a);l.position.set(t,n,i),l.userData.smoke={baseX:t,baseY:n,baseZ:i,phase:r,idx:o,mat:a},l.castShadow=!1,s.add(l),s.userData.smokePuffs||(s.userData.smokePuffs=[]),s.userData.smokePuffs.push(l)}function tx(s=8){const t=new fe,n=6.8,i=4.4,r=4.6,o=-.9,a=-2.1,l=Z(9.8,.07,9.8,new Zt({color:9211792,roughness:.95,map:er()}),0,.035,0,t);l.material.map=er(),Z(n+.3,.32,i+.3,X("#6b6660"),o,.16,a,t);const c={style:"factory",seed:s,floors:2,bays:5,W:640,H:416,front:!0},h={style:"factory",seed:s+1,floors:2,bays:3,W:384,H:416,front:!1},u=X("#5a6268",{metalness:.35,roughness:.55}),d=gn(n,r,i,c,{sideSpec:h,backSpec:{...h,seed:s+2},roofMat:u});d.position.set(o,.32+r/2,a),t.add(d);const f=.32+r,p=n/4,_=X("#5d656b",{metalness:.4,roughness:.5}),x=X("#9cc9df",{roughness:.2,metalness:.2,emissive:1585213,emissiveIntensity:.3});for(let M=0;M<4;M++){const v=new El;v.moveTo(0,0),v.lineTo(p,0),v.lineTo(p,.85),v.closePath();const b=new uo(v,{depth:i,bevelEnabled:!1}),E=new ft(b,_);E.position.set(o-n/2+M*p,f,a-i/2),E.castShadow=!0,E.receiveShadow=!0,t.add(E);const R=Z(p*1.15,.05,i-.3,x,o-n/2+M*p+p*.5,f+.46,a,t);R.rotation.z=Math.atan2(.85,p)}const g=new Zt({color:9982527,roughness:.95,map:au({style:"factory",seed:s+9,floors:4,bays:1,W:64,H:256,front:!1,base:"#98523f"})}),m=X("#d8cfc0");for(const[M,v,b,E]of[[1.55,10.8,-3.8,0],[2.85,8.8,-3.6,.5]]){xe(.34,.46,v,g,M,v/2+.1,b,14,t);for(const R of[v*.45,v*.72,v-.55])xe(.44-.08*(R/v),.46-.08*(R/v),.22,m,M,R,b,14,t);xe(.42,.42,.35,X("#8a3d32"),M,v+.1,b,14,t);for(let R=0;R<5;R++)Q_(t,M,v+.35,b,R/5+E,R)}const y=X("#c3c9cc",{metalness:.6,roughness:.35});for(const[M,v,b,E]of[[3.85,-2.4,.62,2.2],[3.85,-.85,.52,1.8],[3.85,2.1,.5,1.4]]){xe(b,b,E,y,M,E/2+.08,v,16,t),xe(b+.05,b+.05,.12,X("#8a9196"),M,E+.08,v,16,t);const R=new ft(new Bi(b,14,8,0,Math.PI*2,0,Math.PI/2),y);R.position.set(M,E+.08,v),R.scale.y=.45,t.add(R)}xe(.1,.1,3.2,X("#8f9599"),3.2,1.8,-1.65,8,t).rotation.x=Math.PI/2,Z(2.4,.12,1.3,X("#b3b6b6",{metalness:.2,roughness:.6}),-2.9,3.1,a+i/2+.62,t);for(const M of[-1.05,1.05])xe(.06,.06,2.9,X("#7d8388"),-2.9+M,1.55,a+i/2+1.15,8,t);return Z(1.6,2.3,1.4,X("#cfc6b5"),1.1,.24+1.15,.25,t),Z(1.75,.12,1.55,X("#6f7477"),1.1,2.6,.25,t),ti(t,{x:-1.45,z:3.05,width:6.6,depth:3.6,slots:[{x:-3.4,z:3.25,yaw:0},{x:-1.7,z:3.25,yaw:0},{x:0,z:3.25,yaw:0},{x:1.7,z:3.25,yaw:0}]}),Hn(t,{slots:t.userData.slots,height:10.9,smokePuffs:t.userData.smokePuffs})}function ex(s=9){const t=new fe,n=X("#b18e5e",{roughness:1});Z(9.8,.05,9.8,n,0,.03,0,t),Z(3.8,.07,4.2,X("#7fa257",{roughness:1}),-2.4,.055,2.7,t),Z(4.6,.07,2.6,X("#8a9a5d",{roughness:1}),2.55,.055,3.6,t);const i=-2.15,r=-1.45,o=4,a=3.2,l=3.1;Z(o+.3,.25,a+.3,X("#7a7268"),i,.16,r,t);const c={style:"barn",seed:s,floors:1,bays:1,W:384,H:320,front:!0},h={style:"barn",seed:s+1,floors:1,bays:2,W:384,H:320,front:!1},u=X("#5c514a",{roughness:.9}),d=gn(o,l,a,c,{sideSpec:h,backSpec:{...h,seed:s+2},roofMat:u});d.position.set(i,.25+l/2,r),t.add(d);const f=1.55,p=.25+l,_=r+a/2,x=X("#8f2b27",{roughness:.9}),g=lo(o,f,x);g.position.set(i,p-.05,_-.08),t.add(g);const m=lo(o,f,x);m.position.set(i,p-.05,r-a/2-.04),t.add(m);const y=Math.atan2(f,o/2),M=Math.hypot(o/2,f)+.32,v=nx("#56504b");for(const z of[-1,1]){const ot=new ft(new ee(M,.12,a+.55),v);ot.position.set(i+z*(o/4+.08),p+f/2,r),ot.rotation.z=-z*y,ot.castShadow=!0,ot.receiveShadow=!0,t.add(ot)}Z(.18,.14,a+.6,X("#3e3935"),i,p+f+.03,r,t);const b=X("#f1eadc");Z(2,2.25,.09,X("#87251f"),i,.25+1.2,_+.02,t);for(const z of[-1,1]){const ot=Z(.12,2.55,.06,b,i,1.45,_+.085,t);ot.rotation.z=z*.72}Z(.12,2.3,.06,b,i,1.45,_+.08,t),Z(2.25,.12,.07,b,i,2.6,_+.085,t),Z(.62,.62,.08,X("#3b2a22"),i,p+.55,_+.08,t),Z(.76,.09,.1,b,i,p+.22,_+.09,t);const E=X("#c7ccce",{metalness:.55,roughness:.4}),R=1.05,L=-2.9;xe(.88,.88,5.2,E,R,2.7,L,20,t);for(let z=0;z<6;z++)xe(.9,.9,.07,X("#8f969a"),R,.55+z*.9,L,20,t);const w=new ft(new Bi(.9,20,10,0,Math.PI*2,0,Math.PI/2),X("#7e8f9a",{metalness:.5,roughness:.4}));w.position.set(R,5.3,L),t.add(w),xe(.07,.07,2,X("#7e8f9a"),R+.55,6.2,L,8,t).rotation.z=-.65;const T=2.7,P=.95;Z(3.3,.1,3,X("#6b4a30",{roughness:1}),T,.08,P,t);const N=X("#d8b84c",{roughness:.9}),k=X("#6fa04a",{roughness:.9});for(let z=0;z<6;z++)for(let ot=0;ot<4;ot++){const xt=Z(.48,.32+(z+ot)%2*.08,.3,z<2?k:N,T-1.2+ot*.8,.28,P-1.15+z*.46,t);xt.geometry=new hi(.28,1,5)}const K=X("#d9b458",{roughness:.95});for(const[z,ot,xt]of[[4.15,-2.2,0],[3.2,-2.3,.3],[4.1,-1.15,.1]]){const bt=xe(.42,.42,.9,K,z,.52,ot,14,t);bt.rotation.z=Math.PI/2,bt.rotation.y=xt}const V=X("#9b7a55"),Y=(z,ot)=>Z(.1,.75,.1,V,z,.42,ot,t),Q=(z,ot,xt,bt=!0)=>Z(bt?xt:.07,.08,bt?.07:xt,V,z,.6,ot,t);for(let z=0;z<=6;z++)Y(-4.6+z*1.53,4.82);Q(0,4.82,9.2),Q(0,4.45,9.2,!0).visible=!1;for(let z=0;z<=4;z++)Y(4.82,-4.6+z*2.3),Y(-4.82,-4.6+z*2.3);return Q(4.82,-1.1,6.8,!1),Q(-4.82,-1.1,6.8,!1),Z(2.4,.09,.6,n,-1.55,.085,4.72,t),ti(t,{x:-1.35,z:3.55,width:3.3,depth:2.5,slots:[{x:-2.05,z:3.62,yaw:0},{x:-.62,z:3.62,yaw:0}]}),Hn(t,{slots:t.userData.slots,height:7})}function nx(s){return ao(s)}function ix(){const s=new fe,t=X("#b7b3a8",{roughness:.9}),n=X("#6f9e53",{roughness:1});xe(2.15,2.15,.26,X("#d3d0c7"),0,.13,0,36,s),xe(1.95,1.95,.3,n,0,.17,0,36,s);const i=["#e25d6b","#f2c14e","#e88a4a","#d86aa5"];for(let u=0;u<18;u++){const d=u/18*Math.PI*2,f=new ft(new mi(.14,0),X(i[u%i.length],{roughness:.8}));f.position.set(Math.cos(d)*1.55,.38,Math.sin(d)*1.55),s.add(f)}xe(.95,1.02,.42,t,0,.48,0,24,s);const r=X("#5fb5da",{roughness:.15,metalness:.1,emissive:1128010,emissiveIntensity:.25});xe(.82,.82,.08,r,0,.7,0,24,s),xe(.34,.46,.75,t,0,1,0,12,s),xe(.42,.3,.22,t,0,1.46,0,12,s);const o=new Zt({map:lu(),emissive:9067024,emissiveIntensity:.35,roughness:.35,metalness:.5,side:sn}),a=new ft(new an(1.25,1.25),o);a.position.set(0,2.35,0),s.add(a);const l=new ft(new wn(.03,.07,.7,6),new pi({color:13234175,transparent:!0,opacity:.65}));l.position.set(0,1.05,.55),s.add(l);const c=l.clone();c.position.set(.48,1,-.3),s.add(c);const h=l.clone();return h.position.set(-.48,1,-.3),s.add(h),Hn(s,{height:3}),s}function th(s,{seed:t=1}={}){let n;switch(s){case"cottage":n=$_(t);break;case"house2":n=q_(t);break;case"house3":n=Y_(t);break;case"khrushchevka":n=K_(t);break;case"stalinka":n=Z_(t);break;case"megapolis":n=J_(t);break;case"shop":n=j_(t);break;case"factory":n=tx(t);break;case"farm":n=ex(t);break;default:throw new Error("Unknown building "+s)}return n.userData.type=s,n}function sx(s,t){const n=new fe,i=new ft(new wn(.045,.055,2.9,8),X("#a7adb2",{metalness:.55,roughness:.4}));i.position.y=1.45,i.castShadow=!0,n.add(i);const r=new ft(new wn(.16,.2,.12,10),X("#7b8185"));r.position.y=.06,n.add(r);const o=new Zt({map:t,roughness:.45,metalness:.1}),a=new ft(new io(.48,28),o);a.position.set(0,2.62,.06),n.add(a);const l=new ft(new io(.48,28),X("#8d9296",{metalness:.4,roughness:.5}));l.position.set(0,2.62,.045),l.rotation.y=Math.PI,n.add(l);const c=new ft(new Tl(.49,.03,8,28),X("#d7dbde",{metalness:.5,roughness:.4}));return c.position.set(0,2.62,.065),n.add(c),n}function rx(s){const t=new fe,n=new ft(new wn(.045,.05,2.8,8),X("#9da3a8",{metalness:.5,roughness:.4}));n.position.y=1.4,n.castShadow=!0,t.add(n);const i=new ft(new an(.72,.72),new Zt({map:s,roughness:.5,side:sn}));i.position.set(0,2.55,.06),t.add(i);const r=X("#5f686f",{metalness:.5,roughness:.4}),o=new Zt({color:11195624,transparent:!0,opacity:.34,roughness:.15,metalness:.2}),a=new ft(new ee(1.9,.06,.62),X("#4f8ac0",{metalness:.3,roughness:.5}));a.position.set(-.5,2.3,0),a.castShadow=!0,t.add(a);const l=new ft(new ee(1.92,.2,.05),X("#e9eef1"));l.position.set(-.5,2.32,.3),t.add(l);for(const u of[-1.36,.36]){const d=new ft(new ee(.07,2.25,.07),r);d.position.set(u,1.15,-.24),d.castShadow=!0,t.add(d);const f=d.clone();f.position.z=.24,t.add(f)}const c=new ft(new an(1.7,1.5),o);c.position.set(-.5,1.35,-.25),t.add(c);const h=new ft(new ee(1.55,.09,.34),X("#9a744f"));h.position.set(-.5,.62,-.08),h.castShadow=!0,t.add(h);for(const u of[-1.15,.15]){const d=new ft(new ee(.07,.6,.3),r);d.position.set(u,.31,-.08),t.add(d)}return t}const cu=new wn(.24,.24,.16,12),ox=new Zt({color:1514013,roughness:.9}),ax=new wn(.115,.115,.17,10),lx=new Zt({color:12173252,roughness:.35,metalness:.7}),Fs=new Zt({color:1912122,roughness:.12,metalness:.45,envMapIntensity:1.2}),cx=new Zt({color:2768719,roughness:.14,metalness:.35}),eh=new Zt({color:16774351,emissive:16771496,emissiveIntensity:.55,roughness:.35}),nh=new Zt({color:13051430,emissive:10685709,emissiveIntensity:.45,roughness:.4});function ih(s,t,n=1){for(const[i,r]of t){const o=new ft(cu,ox);o.rotation.z=Math.PI/2,o.position.set(i,.24,r),o.scale.setScalar(n),s.add(o);const a=new ft(ax,lx);a.rotation.z=Math.PI/2,a.position.set(i,.24,r),a.scale.setScalar(n),s.add(a)}}function sh(s=0,t=15330800,n="car"){const i=new fe,r=new Zt({color:t,roughness:.32,metalness:.5}),o=new Zt({color:2238252,roughness:.6,metalness:.3});if(n==="bus"){const m=new Zt({color:15181359,roughness:.4,metalness:.25}),y=new Zt({color:15790312,roughness:.45,metalness:.15}),M=new ft(new Zn(1.45,1.7,4.7,4,.18),m);M.position.y=1.15,M.castShadow=!0,i.add(M);const v=new ft(new Zn(1.47,.55,4.6,2,.12),y);v.position.y=.52,i.add(v);const b=new ft(new Zn(1.2,.22,2.4,3,.1),y);b.position.set(0,2.07,-.2),i.add(b);const E=new ft(new ee(1.48,.68,3.9),Fs);E.position.set(0,1.5,-.1),i.add(E);for(let P=0;P<5;P++){const N=new ft(new ee(1.5,.7,.1),m);N.position.set(0,1.5,-1.95+P*.97),i.add(N)}const R=new ft(new ee(1.22,.78,.08),Fs);R.position.set(0,1.48,2.31),R.rotation.x=-.08,i.add(R);const L=new ft(new ee(1.15,.6,.06),Fs);L.position.set(0,1.52,-2.33),i.add(L);const w=new ft(new ee(.95,.22,.05),new pi({color:1776928}));w.position.set(0,2.12,2.27),i.add(w);const T=new ft(new ee(.72,.1,.02),new pi({color:16758344}));T.position.set(0,2.12,2.3),i.add(T);for(const P of[-.7,.7]){const N=new ft(new ee(.24,.18,.06),eh);N.position.set(P,.72,2.35),i.add(N);const k=new ft(new ee(.22,.2,.06),nh);k.position.set(P,.76,-2.35),i.add(k)}return ih(i,[[-.7,1.45],[.7,1.45],[-.7,-1.4],[.7,-1.4]],1.25),i.userData.kind="bus",i.userData.len=4.7,i.userData.width=1.45,i}const a=s===3,l=s===1,c=s===2,h=a?3:l?2.35:2.65,u=c||a?1.2:1.12,d=c?.62:a?.72:.54,f=c?.62:a?.66:.56,p=new ft(new Zn(u,d,h,3,.16),r);p.position.y=f,p.castShadow=!0,i.add(p);const _=new ft(new ee(u+.02,.16,h-.1),o);if(_.position.y=.33,i.add(_),a){const m=new ft(new Zn(u-.06,.72,h-.55,3,.12),r);m.position.set(0,1.12,-.12),i.add(m);const y=new ft(new ee(u-.02,.46,h-.85),Fs);y.position.set(0,1.17,-.08),i.add(y);const M=new ft(new ee(u-.25,.48,.06),cx);M.position.set(0,1.15,.9),M.rotation.x=-.25,i.add(M);const v=new ft(new ee(u-.16,.07,h-1),r);v.position.set(0,1.48,-.1),i.add(v)}else{const m=l?1.32:1.45,y=new ft(new Zn(u-.1,.5,m,3,.17),Fs);y.position.set(0,f+d/2+.2,l?-.22:-.16),i.add(y);const M=new ft(new Zn(u-.2,.08,m-.36,2,.05),r);M.position.set(0,f+d/2+.46,l?-.22:-.16),i.add(M);const v=r;for(const b of[-1,1]){const E=new ft(new ee(.07,.44,m-.3),v);E.position.set(b*(u/2-.055),f+d/2+.21,l?-.22:-.16),i.add(E)}if(c){const b=new ft(new ee(.04,.06,m-.5),o);b.position.set(-u*.32,f+d/2+.52,-.16),i.add(b);const E=b.clone();E.position.x=u*.32,i.add(E)}}for(const m of[-u*.31,u*.31]){const y=new ft(new ee(.24,.13,.05),eh);y.position.set(m,f+.06,h/2+0),i.add(y);const M=new ft(new ee(.24,.12,.05),nh);M.position.set(m,f+.08,-h/2-0),i.add(M)}const x=new ft(new ee(.34,.11,.03),X("#f1f1ea"));x.position.set(0,.43,h/2+.02),i.add(x);const g=x.clone();return g.position.z=-h/2-.02,i.add(g),ih(i,[[-u/2,h*.31],[u/2,h*.31],[-u/2,-h*.31],[u/2,-h*.31]],.9),i.userData.kind="car",i.userData.len=h,i.userData.width=u,i.traverse(m=>{m.isMesh&&m.geometry!==cu&&(m.castShadow=!0)}),i}function hx(s,t=!1){const n=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),r=new Set(Object.keys(s[0].morphAttributes)),o={},a={},l=s[0].morphTargetsRelative,c=new Be;let h=0;for(let u=0;u<s.length;++u){const d=s[u];let f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(t){let p;if(n)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,p,u),h+=p}}if(n){let u=0;const d=[];for(let f=0;f<s.length;++f){const p=s[f].index;for(let _=0;_<p.count;++_)d.push(p.getX(_)+u);u+=s[f].attributes.position.count}c.setIndex(d)}for(const u in o){const d=rh(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){const p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][f]);const _=rh(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(_)}}return c}function rh(s){let t,n,i,r=-1,o=0;for(let h=0;h<s.length;++h){const u=s[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*n}const a=new t(o),l=new mn(a,n,i);let c=0;for(let h=0;h<s.length;++h){const u=s[h];if(u.isInterleavedBufferAttribute){const d=c/n;for(let f=0,p=u.count;f<p;f++)for(let _=0;_<n;_++){const x=u.getComponent(f,_);l.setComponent(f+d,_,x)}}else a.set(u.array,c);c+=u.count*n}return r!==void 0&&(l.gpuType=r),l}const oh=new ae,ah=new Bn,lh=new D,ux=new D(1,1,1);function dx(s,t,n,i,r,o=0){ah.setFromAxisAngle(new D(0,1,0),o),lh.set(n,i,r),oh.compose(lh,ah,ux),t.applyMatrix4(oh),s.push(t)}function ge(s,t,n,i,r,o,a,l=0){dx(s,new ee(t,n,i),r,o,a,l)}function fx(s,t,n){return Dn(t,n)&&s.get(ue(t,n))||null}function Os(s,t,n,{shadow:i=!0,receive:r=!0,renderOrder:o=0}={}){if(!t.length)return null;const a=hx(t,!1);if(!a)return null;const l=new ft(a,n);return l.castShadow=i,l.receiveShadow=r,l.renderOrder=o,s.add(l),t.forEach(c=>c.dispose()),l}function px(s){const t=new fe;t.name="roads";const n=[],i=[],r=[],o=[],a=[];for(const f of s.values()){const{r:p,c:_,lanes:x}=f,{x:g,z:m}=He(p,_),y=Ge.map(v=>!!fx(s,p+v.dz,_+v.dx)),M=y.reduce((v,b)=>v+(b?1:0),0);if(ge(n,Ht,.12,Ht,g,.06,m),f.bridge){ge(i,Ht+.12,.16,Ht+.12,g,0,m);for(const v of[-1.85,0,1.85])for(const b of[-1.9,1.9])ge(i,.46,1,.46,g+v,-.5,m+b);for(let v=0;v<4;v++){if(y[v])continue;const b=Ge[v],E=b.dx,R=b.dz,L=g+E*2.36,w=m+R*2.36,T=E===0;ge(i,T?Ht:.1,.1,T?.1:Ht,L,1,w),ge(i,T?Ht:.07,.06,T?.07:Ht,L,.62,w);for(let P=-2;P<=2;P++){const N=T?g+P*1.2:L,k=T?w:m+P*1.2;ge(i,.11,.92,.11,N,.56,k)}ge(i,T?Ht:.22,.18,T?.22:Ht,g+E*2.39,.03,m+R*2.39)}}else for(let v=0;v<4;v++){if(y[v])continue;const b=Ge[v],E=b.dx===0;ge(r,E?Ht:.46,.1,E?.46:Ht,g+b.dx*2.27,.09,m+b.dz*2.27),ge(i,E?Ht:.09,.12,E?.09:Ht,g+b.dx*2.03,.085,m+b.dz*2.03)}if(M>=3)for(let v=0;v<4;v++){if(!y[v])continue;const b=Ge[v],E=b.dx===0;for(let R=-2;R<=2;R++)E?ge(o,.4,.02,.92,g+R*.76,.134,m+b.dz*1.68):ge(o,.92,.02,.4,g+b.dx*1.68,.134,m+R*.76);E?ge(o,3.9,.02,.14,g,.134,m+b.dz*2.27):ge(o,.14,.02,3.9,g+b.dx*2.27,.134,m)}else if(M===2){const v=y[0]&&y[2],b=y[1]&&y[3];if(v){if(ge(a,.055,.02,4.74,g-.075,.132,m),ge(a,.055,.02,4.74,g+.075,.132,m),ge(o,.055,.02,4.7,g-2.14,.132,m),ge(o,.055,.02,4.7,g+2.14,.132,m),x>=3)for(let E=0;E<3;E++)ge(o,.07,.02,.86,g-1.045,.132,m-1.6+E*1.6);if(x>=4)for(let E=0;E<3;E++)ge(o,.07,.02,.86,g+1.045,.132,m-1.6+E*1.6)}else if(b){if(ge(a,4.74,.02,.055,g,.132,m-.075),ge(a,4.74,.02,.055,g,.132,m+.075),ge(o,4.7,.02,.055,g,.132,m-2.14),ge(o,4.7,.02,.055,g,.132,m+2.14),x>=3)for(let E=0;E<3;E++)ge(o,.86,.02,.07,g-1.6+E*1.6,.132,m+1.045);if(x>=4)for(let E=0;E<3;E++)ge(o,.86,.02,.07,g-1.6+E*1.6,.132,m-1.045)}else{const E=y.findIndex(Boolean),R=Ge[E];if(R){const L=R.dx,w=R.dz;ge(o,L===0?.12:.8,.02,L===0?.8:.12,g+L*.4+0,.132,m+w*.4),ge(a,.07,.02,.7,g,.132,m-w*.8)}}}else M===1&&ge(a,.07,.02,1.2,g,.132,m)}const l=new Zt({map:w_(),roughness:.95,metalness:.02}),c=new Zt({map:er(),roughness:.9,metalness:.02,color:14276303}),h=new Zt({map:er(),roughness:.93,color:15724007}),u=new Zt({color:15789539,roughness:.8,metalness:0}),d=new Zt({color:15187272,roughness:.8,metalness:0});return Os(t,n,l,{shadow:!1,receive:!0}),Os(t,i,c,{shadow:!0,receive:!0}),Os(t,r,h,{shadow:!1,receive:!0}),Os(t,o,u,{shadow:!1,receive:!1,renderOrder:1}),Os(t,a,d,{shadow:!1,receive:!1,renderOrder:1}),t}function mx(){const s=new fe,t=new pi({color:5234831,transparent:!0,opacity:.34,depthWrite:!1,depthTest:!1}),n=new ft(new an(1,1),t);n.rotation.x=-Math.PI/2,n.renderOrder=20,s.add(n);const i=[new D(-.5,0,-.5),new D(.5,0,-.5),new D(.5,0,.5),new D(-.5,0,.5),new D(-.5,0,-.5)],r=new Be().setFromPoints(i),o=new Vh({color:10354631,transparent:!0,opacity:.95,depthTest:!1}),a=new Vd(r,o);return a.renderOrder=21,s.add(a),s.userData={fill:n,fillMat:t,border:a,lineMat:o},s.visible=!1,s}const ch=16,ra=6.4,gx=1.6,hh=(s,t,n)=>Math.max(t,Math.min(n,s));function Gr(s,t){return s===3?t===1||t===2?2:1:s===4?2:1}const oa=(s,t,n,i)=>((s*Kt+t)*4+n)*ro+i;function ai(s){const t=s%ro,n=(s-t)/ro,i=n%4,r=(n-i)/4;return{cell:r,r:Math.floor(r/Kt),c:r%Kt,dir:i,lane:t}}const Ln=s=>Math.floor(s/(4*ro)),ss=(s,t)=>s*32768+t;function uh(s){return Ge[ai(s).dir]}function Zr(s,t){const n=1-t,i=n*n*n,r=3*n*n*t,o=3*n*t*t,a=t*t*t;return{x:i*s.p0x+r*s.p1x+o*s.p2x+a*s.p3x,z:i*s.p0z+r*s.p1z+o*s.p2z+a*s.p3z}}function aa(s,t){const n=1-t,i=3*n*n,r=6*n*t,o=3*t*t;return{x:i*(s.p1x-s.p0x)+r*(s.p2x-s.p1x)+o*(s.p3x-s.p2x),z:i*(s.p1z-s.p0z)+r*(s.p2z-s.p1z)+o*(s.p3z-s.p2z)}}function la(s,t,n,i){let r=0,o=s;for(let a=1;a<=10;a++){const l=Zr({p0x:s.x,p0z:s.z,p1x:t.x,p1z:t.z,p2x:n.x,p2z:n.z,p3x:i.x,p3z:i.z},a/10);r+=Math.hypot(l.x-o.x,l.z-o.z),o=l}return{p0x:s.x,p0z:s.z,p1x:t.x,p1z:t.z,p2x:n.x,p2z:n.z,p3x:i.x,p3z:i.z,len:Math.max(.1,r)}}class _x{constructor(){this.a=[]}get size(){return this.a.length}push(t){const n=this.a;n.push(t);let i=n.length-1;for(;i>0;){const r=i-1>>1;if(n[r].f<=n[i].f)break;const o=n[r];n[r]=n[i],n[i]=o,i=r}}pop(){const t=this.a,n=t[0],i=t.pop();if(t.length){t[0]=i;let r=0;for(;;){let o=r*2+1,a=o+1,l=r;if(o<t.length&&t[o].f<t[l].f&&(l=o),a<t.length&&t[a].f<t[l].f&&(l=a),l===r)break;const c=t[l];t[l]=t[r],t[r]=c,r=l}}return n}}class dh{constructor(t){this.game=t,this.vehicles=[],this.occupancy=new Map,this.edgeCache=new Map,this.outCache=new Map,this.needReplan=!1,this.clock=0,this.nextId=1,this.lastMetrics={onRoad:0,stoppedLong:0,jamPressure:!1,avgSpeedKmh:0,flow:100,worstBlocked:0},this._tmp={x:0,z:0,yaw:0},this._routeBudget=0}get roads(){return this.game.roads}get signs(){return this.game.signs}get stops(){return this.game.busStops}roadAt(t,n){return Dn(t,n)&&this.roads.get(ue(t,n))||null}nodePoint(t){const{r:n,c:i,dir:r,lane:o}=ai(t),{x:a,z:l}=He(n,i),c=Ge[r],h=-c.dz,u=c.dx,d=x_+o*__;return{x:a+h*d,z:l+u*d}}edge(t,n){const i=ss(t,n);let r=this.edgeCache.get(i);if(r)return r;const o=ai(t),a=ai(n),l=this.nodePoint(t),c=this.nodePoint(n),h=Ge[o.dir],u=Ge[a.dir];let d="straight",f,p;if(o.dir===a.dir)f={x:l.x+h.dx*Ht/3,z:l.z+h.dz*Ht/3},p={x:c.x-u.dx*Ht/3,z:c.z-u.dz*Ht/3};else if(a.dir===Zc[o.dir]){d="uturn";const _=-h.dz,x=h.dx;f={x:l.x+h.dx*2+_*1.45,z:l.z+h.dz*2+x*1.45},p={x:c.x+h.dx*2+_*1.45,z:c.z+h.dz*2+x*1.45}}else d=a.dir===(o.dir+1)%4?"right":"left",f={x:l.x+h.dx*Ht*.48,z:l.z+h.dz*Ht*.48},p={x:c.x-u.dx*Ht*.48,z:c.z-u.dz*Ht*.48};return r=la(l,f,p,c),r.u=t,r.v=n,r.type=d,r.fromDir=o.dir,r.fromCell=o.cell,r.targetCell=a.cell,r.axis=o.dir===0||o.dir===2?0:1,r.turnLimit=d==="straight"?1/0:d==="uturn"?3.4:d==="left"?5:5.8,this.edgeCache.set(i,r),r}outgoing(t){if(this.outCache.has(t))return this.outCache.get(t);const n=ai(t),i=this.roadAt(n.r,n.c),r=[];if(i&&n.lane<Gr(i.lanes,n.dir))for(let o=0;o<4;o++){const a=n.r+Ge[o].dz,l=n.c+Ge[o].dx,c=this.roadAt(a,l);if(!c)continue;const h=Gr(c.lanes,o);let u;o===n.dir||o===Zc[n.dir]?u=Math.min(n.lane,h-1):o===(n.dir+1)%4?u=h-1:u=0;const d=oa(a,l,o,u),f=this.edge(t,d);r.push({v:d,e:f,penalty:f.type==="straight"?0:f.type==="left"?2.8:f.type==="right"?1.4:9})}return this.outCache.set(t,r),r}heuristic(t,n){const{r:i,c:r}=ai(t);let o=1/0;for(let a=0;a<n.length;a++){const l=n[a],c=(Math.abs(i-Math.floor(l/Kt))+Math.abs(r-l%Kt))*Ht;c<o&&(o=c)}return o*.86}findRoute(t,n,i){if(!t.length||!i.length)return null;const r=new Set(i),o=new _x,a=new Map,l=new Map,c=new Set;for(let p=0;p<t.length;p++){const _=t[p];if(n[p]===1/0)continue;const x=n[p]||0;x<(a.get(_)??1/0)&&(a.set(_,x),o.push({f:x+this.heuristic(_,i),n:_}),l.set(_,-1))}let h=-1,u=0;for(;o.size&&u++<2e4;){const p=o.pop();if(c.has(p.n))continue;if(c.add(p.n),r.has(Ln(p.n))){h=p.n;break}const _=a.get(p.n);for(const x of this.outgoing(p.n)){const g=this.occupancy.get(ss(p.n,x.v)),m=g?g.length*1.7:0,y=_+x.e.len+x.penalty+m;y<(a.get(x.v)??1/0)&&(a.set(x.v,y),l.set(x.v,p.n),o.push({f:y+this.heuristic(x.v,i),n:x.v}))}}if(h<0)return null;const d=[];let f=h;for(;f!==-1;)d.push(f),f=l.get(f);d.reverse();for(let p=0;p<d.length-1;p++)if(!this.outgoing(d[p]).some(_=>_.v===d[p+1]))return null;return d}startNodesAtCell(t,n=0){const i=Math.floor(t/Kt),r=t%Kt,o=this.roadAt(i,r);if(!o)return{nodes:[],bias:[]};const a=[],l=[];for(const c of[1,2,0,3]){const h=Gr(o.lanes,c);for(let u=0;u<h;u++){const d=oa(i,r,c,u);a.push(d),l.push(n+a.length*.015)}}return{nodes:a,bias:l}}startNodesForBuildings(t){const n=[],i=[];for(const r of t)if(r)for(const o of this.game.adjacentRoadCells(r)){const a=this.startNodesAtCell(o.cellKey,n.length*.02);n.push(...a.nodes),i.push(...a.bias)}return{nodes:n,bias:i}}signalCell(t){const n=Math.floor(t/Kt),i=t%Kt;if(!this.roadAt(n,i))return!1;let o=0;for(const a of Ge)this.roadAt(n+a.dz,i+a.dx)&&o++;return o>=3}signalState(t,n){const i=Math.floor(t/Kt),r=t%Kt,o=(i*73+r*37)%16,a=(this.clock+o)%ch,l=n===0;return a<ra?l?"green":"red":a<ra+gx?l?"yellow":"red":a<ch*.5+ra?l?"red":"green":l?"red":"yellow"}enterEdge(t,n,i){const r=ss(n,i);t.edgeKey=r,t.edge=this.edge(n,i);let o=this.occupancy.get(r);o||(o=[],this.occupancy.set(r,o)),o.includes(t)||o.push(t)}leaveEdge(t){if(t.edgeKey==null)return;const n=this.occupancy.get(t.edgeKey);if(n){const i=n.indexOf(t);i>=0&&n.splice(i,1),n.length||this.occupancy.delete(t.edgeKey)}t.edgeKey=null}edgeTail(t){const n=this.occupancy.get(t);if(!n||!n.length)return null;let i=n[0];for(let r=1;r<n.length;r++)n[r].s<i.s&&(i=n[r]);return i}slotWorld(t,n){return this.game.getSlotWorld(t,n)}slotFree(t,n,i){for(const r of this.vehicles)if(!(r===i||r.kind!=="car")&&(r.state==="parked"&&r.slotBuildingId===t&&r.slotIndex===n||r.state==="exit"&&r.targetSlotBuildingId===t&&r.targetSlotIndex===n||r.state==="depart"&&r.targetSlotBuildingId===t&&r.targetSlotIndex===n||(r.state==="onRoad"||r.state==="depart")&&r.mode==="toDest"&&r.targetSlotBuildingId===t&&r.targetSlotIndex===n))return!1;return!0}freeSlotAt(t,n){if(!t||!t.slots||!t.slots.length)return-1;const i=[];for(let r=0;r<t.slots.length;r++)this.slotFree(t.id,r,n)&&i.push(r);return i.length?i[Math.floor(Math.random()*i.length)]:-1}pickDestination(t){const n=[];for(const i of this.game.buildings.values())i.connected&&(i.type==="shop"?n.push([i,4]):i.type==="factory"?n.push([i,3]):i.type==="farm"&&n.push([i,2]));if(!n.length)return null;for(let i=0;i<5;i++){let r=0;for(const c of n)r+=c[1];let o=Math.random()*r,a=null;for(const c of n)if(o-=c[1],o<=0){a=c[0];break}if(a||(a=n[0][0]),a.id===t.slotBuildingId||!this.game.adjacentRoadCells(a).length)continue;const l=this.freeSlotAt(a,t);if(l>=0)return{building:a,slot:l}}return null}buildExitGeom(t,n,i){const r=this.nodePoint(t),o=uh(t),a=this.slotWorld(n,i),l=Math.sin(a.yaw),c=Math.cos(a.yaw),h={x:a.x,z:a.z},u={x:r.x+o.dx*1.25,z:r.z+o.dz*1.25},d={x:h.x-l*1.3,z:h.z-c*1.3};return la(r,u,d,h)}buildDepartGeom(t,n,i){const r=this.slotWorld(t,n),o=Math.sin(r.yaw),a=Math.cos(r.yaw),l={x:r.x,z:r.z},c=this.nodePoint(i),h=uh(i),u={x:l.x+o*1.45,z:l.z+a*1.45},d={x:c.x-h.dx*1.25,z:c.z-h.dz*1.25};return la(l,u,d,c)}makeCarFields(t,n){const i=Math.random();return{kind:"car",variant:i<.48?0:i<.72?1:i<.91?2:3,color:Fr[Math.floor(Math.random()*Fr.length)],homeId:t.id,homeSlotIndex:n}}addCarRecord(t,{quiet:n=!1}={}){const i=this.game.buildings.get(t.homeId);if(!i||!i.slots)return null;const r=Math.min(t.homeSlotIndex??0,i.slots.length-1),o=t.color??Fr[Math.floor(Math.random()*Fr.length)],a=t.variant??0,l=sh(a,o,"car"),c=l.userData.len,h=l.userData.width,u={id:this.nextId++,kind:"car",variant:a,color:o,mesh:l,len:c,width:h,homeId:i.id,homeSlotIndex:r,destId:null,mode:"idle",targetSlotBuildingId:null,targetSlotIndex:0,state:"parked",slotBuildingId:i.id,slotIndex:r,route:null,edgeIndex:0,edgeKey:null,edge:null,s:0,v:0,departGeom:null,departS:0,exitGeom:null,exitS:0,timer:2.4+Math.random()*5.5+r*1.3,dwell:0,blockedTime:0,redStopped:!1,strandedTimer:0,stopNode:null,nextStopIndex:0,targetStopCell:null,targetStopIdx:0,meshYaw:0,stuck:!1};return this.vehicles.push(u),this.game.world.scene.add(l),this.placeParked(u,i.id===u.homeId?"idle":"atDest"),n||(l.scale.setScalar(.01),u.pop=0),u}addHomeCars(t){const n=this.game.defOf(t.type),i=Math.min(n.cars||0,t.slots?t.slots.length:0);for(let r=0;r<i;r++){const o=this.makeCarFields(t,r);this.addCarRecord(o,{quiet:!1})}}removeHomeCars(t){for(let n=this.vehicles.length-1;n>=0;n--){const i=this.vehicles[n];i.kind==="car"&&i.homeId===t&&(this.leaveEdge(i),this.game.world.scene.remove(i.mesh),this.vehicles.splice(n,1))}}addBus(){const t=sh(0,15181359,"bus"),n={id:this.nextId++,kind:"bus",variant:0,color:15181359,mesh:t,len:t.userData.len,width:t.userData.width,homeId:null,homeSlotIndex:0,destId:null,mode:"bus",targetSlotBuildingId:null,targetSlotIndex:0,state:"atStop",slotBuildingId:null,slotIndex:0,stopNode:null,route:null,edgeIndex:0,edgeKey:null,edge:null,s:0,v:0,departGeom:null,departS:0,exitGeom:null,exitS:0,timer:1.5+Math.random()*3,dwell:4,blockedTime:0,redStopped:!1,strandedTimer:0,nextStopIndex:1,targetStopCell:null,targetStopIdx:1,meshYaw:0,stuck:!1};return this.vehicles.push(n),this.game.world.scene.add(t),this.initBusAtStop(n,0),n}initBusAtStop(t,n){const i=this.stops;if(!i.length){t.stopNode=null,t.state="atStop",t.timer=2,t.nextStopIndex=0;return}const r=i[n%i.length],o=this.startNodesAtCell(r);t.stopNode=o.nodes.length?o.nodes[0]:oa(Math.floor(r/Kt),r%Kt,0,0),t.state="atStop",t.nextStopIndex=(n+1)%i.length,t.targetStopIdx=t.nextStopIndex,t.timer=t.timer||2.5,t.edgeKey=null,t.edge=null,t.route=null,this.placeAtStop(t)}placeParked(t,n){t.state="parked",t.mode=n,t.v=0,t.edgeKey=null,t.edge=null;const i=this.game.buildings.get(t.slotBuildingId);if(!i)return;const r=this.slotWorld(i,t.slotIndex);t.mesh.position.set(r.x,.075,r.z),t.mesh.rotation.y=r.yaw,t.meshYaw=r.yaw}placeAtStop(t){let n=t.stopNode,i,r;if(n!=null&&this.roadAt(Math.floor(Ln(n)/Kt),Ln(n)%Kt)){const o=ai(n);i=this.nodePoint(n),r=Math.atan2(Ge[o.dir].dx,Ge[o.dir].dz)}else{const o=this.stops,a=o.length?o[t.targetStopIdx%o.length]:null;if(a==null)return;i=He(Math.floor(a/Kt),a%Kt),r=0}t.mesh.position.set(i.x,Kc,i.z),t.mesh.rotation.y=r,t.meshYaw=r}launchCarTrip(t,n,i){const r=this.game.buildings.get(t.slotBuildingId);if(!r)return!1;const o=this.startNodesForBuildings([r]),a=this.game.adjacentRoadCells(n).map(c=>c.cellKey);if(!o.nodes.length||!a.length)return!1;const l=this.findRoute(o.nodes,o.bias,a);return!l||!l.length?!1:(t.destId=n.id,t.targetSlotBuildingId=n.id,t.targetSlotIndex=i,t.targetSlotBuildingId=n.id,t.route=l,t.exitGeom=this.buildExitGeom(l[l.length-1],n,i),t.edgeIndex=0,t.state="depart",t.departGeom=this.buildDepartGeom(r,t.slotIndex,l[0]),t.departS=0,t.v=0,t.blockedTime=0,t.redStopped=!1,t.mode=t.homeId===n.id?"toHome":"toDest",!0)}tryStartIdleTrip(t){const n=this.pickDestination(t);if(!n){t.timer=3.5+Math.random()*3;return}const i={destId:t.destId,tsb:t.targetSlotBuildingId,tsi:t.targetSlotIndex,mode:t.mode};t.destId=n.building.id,t.targetSlotBuildingId=n.building.id,t.targetSlotIndex=n.slot,t.mode="toDest",!this.launchCarTrip(t,n.building,n.slot)&&(t.destId=i.destId,t.targetSlotBuildingId=i.tsb,t.targetSlotIndex=i.tsi,t.mode=i.mode,t.timer=3.5+Math.random()*2.5)}tryStartReturnTrip(t){const n=this.game.buildings.get(t.homeId);if(this.game.buildings.get(t.destId),!n){t.timer=4;return}const i={destId:t.destId,tsb:t.targetSlotBuildingId,tsi:t.targetSlotIndex,mode:t.mode};t.mode="toHome",!this.launchCarTrip(t,n,t.homeSlotIndex)&&(t.destId=i.destId,t.targetSlotBuildingId=i.tsb,t.targetSlotIndex=i.tsi,t.mode=i.mode,t.timer=3.5+Math.random()*2.5)}startCarMovingFrom(t,n,i,r){if(t.route=n,t.exitGeom=this.buildExitGeom(n[n.length-1],i,r),t.edgeIndex=0,t.s=0,t.v=0,t.blockedTime=0,n.length<=1){t.state="exit",t.exitS=0;return}t.state="onRoad",this.enterEdge(t,n[0],n[1])}planNextBusLeg(t){const n=this.stops;if(n.length<2)return t.timer=3,!1;t.nextStopIndex>=n.length&&(t.nextStopIndex=t.nextStopIndex%n.length);const i=t.nextStopIndex,r=n[i];let o;const a=t.stopNode;a!=null&&this.roadAt(Math.floor(Ln(a)/Kt),Ln(a)%Kt)&&this.outgoing(a).length?o={nodes:[a],bias:[0]}:o=this.startNodesAtCell(i===t.targetStopIdx&&a!=null||a!=null?Ln(a):r);const l=this.findRoute(o.nodes,o.bias,[r]);return l?(t.targetStopCell=r,t.targetStopIdx=i,t.route=l,t.exitGeom=null,t.edgeIndex=0,t.s=0,t.v=0,t.blockedTime=0,l.length<=1?(this.arriveBusAtStop(t,l[l.length-1]),!0):(t.state="onRoad",this.enterEdge(t,l[0],l[1]),!0)):(t.timer=2.5,!1)}arriveBusAtStop(t,n){this.leaveEdge(t),t.stopNode=n,t.state="atStop",t.s=0,t.v=0;const i=this.stops;if(t.timer=4+Math.random()*1.2,i.length){const r=i.indexOf(t.targetStopCell);t.nextStopIndex=r>=0?(r+1)%i.length:(t.nextStopIndex+1)%i.length,t.targetStopIdx=t.nextStopIndex}this.placeAtStop(t)}update(t,n=1){const i=Math.min(t,.06)*n;if(i<=0)return;if(this.clock+=i,this.needReplan){this.needReplan=!1,this.outCache.clear();for(const l of this.vehicles)this.replanAfterNetworkChange(l)}const r={onRoad:0,stoppedLong:0,worstBlocked:0,sumSpeed:0,movingCount:0};let o=0;for(const l of this.vehicles){if(l.pop!==void 0){l.pop+=i*5;const c=Math.min(1,l.pop);l.mesh.scale.setScalar(.2+.8*c+Math.sin(c*Math.PI)*.05),c>=1&&(l.pop=void 0,l.mesh.scale.setScalar(1))}switch(l.state){case"parked":this.stepParked(l,i);break;case"depart":this.stepDepart(l,i);break;case"onRoad":this.stepOnRoad(l,i,r);break;case"exit":this.stepExit(l,i);break;case"atStop":this.stepAtStop(l,i);break;case"stranded":this.stepStranded(l,i);break}if(++o>600)break}this.lastMetrics={onRoad:r.onRoad,stoppedLong:r.stoppedLong,worstBlocked:r.worstBlocked,avgSpeedKmh:r.onRoad?r.sumSpeed/r.onRoad*3.6:0,flow:r.onRoad?Math.max(0,Math.min(100,r.sumSpeed/r.onRoad/8.6*100)):100,jamPressure:!1};const a=this.lastMetrics;a.jamPressure=a.onRoad>=4&&a.stoppedLong/a.onRoad>=.58||a.onRoad>=2&&a.onRoad<4&&a.stoppedLong===a.onRoad&&a.worstBlocked>5||a.onRoad===1&&a.stoppedLong===1&&a.worstBlocked>12}stepParked(t,n){t.kind!=="bus"&&(t.timer-=n,!(t.timer>0)&&(t.mode==="idle"?this.tryStartIdleTrip(t):t.mode==="atDest"&&this.tryStartReturnTrip(t)))}stepDepart(t,n){const i=t.departGeom;if(!i){this.placeParked(t,"idle");return}const r=i.len-t.departS;let o=1/0;if(t.route&&t.route.length>=2){const c=this.edgeTail(ss(t.route[0],t.route[1]));c&&(o=r+c.s-(t.len+c.len)/2-.15)}const a=hh(Math.sqrt(2*2.8*Math.max(0,r))+.45,.55,4.2),l=a>t.v?3.5:-4.5;if(t.v=Math.max(0,Math.min(a,t.v+l*n)),o<1.2&&(t.v=Math.max(0,t.v-Math.max(5,t.v*3)*n)),o<.08){t.v=0;return}if(t.departS+=t.v*n,t.departS>=i.len){if(t.departS=i.len,!t.route||!t.route.length){this.placeParked(t,"idle");return}if(t.route.length<=1){t.state="exit",t.exitS=0,t.v=Math.min(t.v,3);return}const c=ss(t.route[0],t.route[1]);if(!this.outgoing(t.route[0]).some(u=>u.v===t.route[1])){this.replanAfterNetworkChange(t);return}const h=this.edgeTail(c);if(h&&h.s-(t.len+h.len)/2<.1){t.v=0;return}t.state="onRoad",t.edgeIndex=0,t.s=0,t.v=Math.min(t.v,3.2),this.enterEdge(t,t.route[0],t.route[1])}else{const c=Zr(i,t.departS/i.len),h=aa(i,t.departS/i.len);this.setMeshPose(t,c.x,c.z,Math.atan2(h.x,h.z))}}stepExit(t,n){const i=t.exitGeom;if(!i){this.finishParking(t);return}if(t.exitS>=i.len){this.finishParking(t);return}const r=i.len-t.exitS,o=hh(Math.sqrt(2*2.6*Math.max(0,r))+.4,.5,3.4),a=o>t.v?3:-5;if(t.v=Math.max(0,Math.min(o,t.v+a*n)),t.exitS+=t.v*n,t.exitS>=i.len){this.finishParking(t);return}const l=Zr(i,t.exitS/i.len),c=aa(i,t.exitS/i.len);this.setMeshPose(t,l.x,l.z,Math.atan2(c.x,c.z))}finishParking(t){if(t.slotBuildingId=t.targetSlotBuildingId,t.slotIndex=t.targetSlotIndex,t.v=0,!this.game.buildings.get(t.slotBuildingId)){const i=this.game.buildings.get(t.homeId);i?(t.slotBuildingId=i.id,t.slotIndex=t.homeSlotIndex,this.placeParked(t,"idle"),t.timer=4,t.destId=null):(t.state="stranded",t.strandedTimer=10);return}t.slotBuildingId===t.homeId?(t.slotBuildingId=t.homeId,t.slotIndex=t.homeSlotIndex,t.destId=null,t.targetSlotBuildingId=null,t.timer=(5+Math.random()*8.5)/Math.max(.2,this.game.getTripFactor()),this.placeParked(t,"idle")):(t.timer=5+Math.random()*5,this.placeParked(t,"atDest"))}stepStranded(t,n){t.strandedTimer-=n,t.strandedTimer<=0&&(t.strandedTimer=2.5,this.replanAfterNetworkChange(t))}stepAtStop(t,n){if(!this.stops.length){t.timer=2;return}if(!t.stopNode){this.initBusAtStop(t,0);return}t.timer-=n,t.timer<=0&&this.planNextBusLeg(t)}setMeshPose(t,n,i,r){t.mesh.position.set(n,Kc,i),t.mesh.rotation.y=r,t.meshYaw=r}stepOnRoad(t,n,i){const r=t.edge;if(!r){this.leaveEdge(t),t.state="stranded",t.strandedTimer=.5;return}const o=t.route,a=t.edgeIndex,l=a+1<o.length-1,c=l?ss(o[a+1],o[a+2]):null;let h=1/0;const u=this.occupancy.get(t.edgeKey);if(u)for(let v=0;v<u.length;v++){const b=u[v];if(b!==t&&b.s>t.s+.02){const E=b.s-t.s-(b.len+t.len)/2;E<h&&(h=E)}}if(l&&r.len-t.s<4.2){const v=this.edgeTail(c);if(v&&v!==t){const b=r.len-t.s+v.s-(t.len+v.len)/2;b<h&&(h=b)}}const d=t.kind==="bus";let f=d?y_:M_;if(r.turnLimit<f&&(f=r.turnLimit),this.roadAt(Math.floor(r.targetCell/Kt),r.targetCell%Kt)){const v=this.signs.get(r.targetCell);v&&ea[v]&&(f=Math.min(f,d?Math.max(ea[v]*.85,6):ea[v]))}if(r.len-t.s<2&&l){const v=this.edge(o[a+1],o[a+2]);v.turnLimit<f&&(f=Math.max(4.5,v.turnLimit))}t.redStopped=!1;const _=r.len-t.s;if(this.signalCell(r.targetCell)){const v=this.signalState(r.targetCell,r.axis),b=_-t.len/2-.22;let E=!1;if(v==="red"?E=b>-.3:v==="yellow"&&(E=b>Math.max(1.2,t.v*t.v/6)-.2),E){const R=Math.max(-.05,b-.25);R<h&&(h=R),t.v<.6&&b<2&&(t.redStopped=!0)}}const x=d?1.55:2.35,g=d?2.5:3,m=d?1.25:.95,y=d?.85:.62;let M=x*(1-Math.pow(t.v/Math.max(f,1.2),4));if(h<45){const v=y+Math.max(0,t.v*m);M-=x*Math.pow(v/Math.max(h,.06),2)}if(h<.1?(M=-Math.max(g*2,t.v*12),t.v=0):M=Math.max(-g*2.4,Math.min(x,M)),t.v,t.v=Math.max(0,Math.min(f*1.04,t.v+M*n)),t.v<.08&&(t.v=0),t.s+=t.v*n,t.s>=r.len)if(l){if(this.edge(o[a+1],o[a+2]),!this.outgoing(o[a+1]).some(E=>E.v===o[a+2])){this.replanAfterNetworkChange(t);return}const v=this.edgeTail(c),b=v?v.s-(t.len+v.len)/2:1/0;b>.12?(this.leaveEdge(t),t.edgeIndex=a+1,t.s=Math.max(0,Math.min(t.s-r.len,b-.16)),this.enterEdge(t,o[t.edgeIndex],o[t.edgeIndex+1])):(t.s=r.len-.004,t.v=0)}else d?this.arriveBusAtStop(t,o[o.length-1]):(this.leaveEdge(t),t.state="exit",t.exitS=Math.max(0,t.s-r.len),t.v=Math.min(t.v,3.2));if(t.state==="onRoad"&&t.edge){const v=t.edge,b=Math.max(0,Math.min(1,t.s/v.len)),E=Zr(v,b),R=aa(v,b);this.setMeshPose(t,E.x,E.z,Math.atan2(R.x,R.z))}t.state==="onRoad"?(i.onRoad++,i.sumSpeed+=t.v,t.v<.45&&!t.redStopped?t.blockedTime+=n:t.v>.9&&(t.blockedTime=Math.max(0,t.blockedTime-n*2.5)),t.blockedTime>3&&i.stoppedLong++,t.blockedTime>i.worstBlocked&&(i.worstBlocked=t.blockedTime)):t.blockedTime=0}markNetworkChanged(){this.outCache.clear(),this.needReplan=!0}routeCellsValid(t){if(!t||t.length<2)return!1;for(let n=0;n<t.length;n++){const i=ai(t[n]),r=this.roadAt(i.r,i.c);if(!r||i.lane>=Gr(r.lanes,i.dir))return!1}for(let n=0;n<t.length-1;n++)if(!this.outgoing(t[n]).some(i=>i.v===t[n+1]))return!1;return!0}replanAfterNetworkChange(t){if(t.state==="parked"||t.state==="atStop")return;if(t.kind==="bus"){this.replanBus(t);return}let n,i;if(t.mode==="toHome"?(n=this.game.buildings.get(t.homeId),i=t.homeSlotIndex,n&&(!n.slots||i>=n.slots.length)&&(i=0)):(n=this.game.buildings.get(t.targetSlotBuildingId||t.destId),i=t.targetSlotIndex,(!n||!n.slots||i>=n.slots.length||this.game.adjacentRoadCells(n).length===0)&&(n=this.game.buildings.get(t.destId),i=Math.min(t.targetSlotIndex,(n?.slots?.length||1)-1)),(!n||!this.game.adjacentRoadCells(n).length)&&(n=this.game.buildings.get(t.homeId),i=t.homeSlotIndex,t.mode="toHome")),!n){this.strandVehicle(t);return}const r=this.game.adjacentRoadCells(n).map(o=>o.cellKey);if(!r.length){this.strandVehicle(t);return}if(t.state==="stranded"){const o=t.mesh.position,a=Math.max(0,Math.min(Je-1,Math.round(o.z/Ht+(Je-1)/2))),l=Math.max(0,Math.min(Kt-1,Math.round(o.x/Ht+(Kt-1)/2))),c=[];this.roadAt(a,l)&&c.push(ue(a,l));for(const u of Ge)this.roadAt(a+u.dz,l+u.dx)&&c.push(ue(a+u.dz,l+u.dx));const h=this.game.buildings.get(t.homeId);if(!c.length&&h){for(const u of this.game.adjacentRoadCells(h))c.push(u.cellKey);this.leaveEdge(t)}for(const u of c){const d=this.startNodesAtCell(u),f=this.findRoute(d.nodes,d.bias,r);if(f&&f.length){this.leaveEdge(t),t.targetSlotBuildingId=n.id,t.targetSlotIndex=i,t.destId=n.id,t.mode=n.id===t.homeId?"toHome":"toDest",f.length===1?this.startCarMovingFrom(t,f,n,i):this.startCarMovingFrom(t,f,n,i),t.v=Math.min(fh(t),4);return}}t.strandedTimer=2.5;return}if(t.state==="onRoad"&&t.route&&t.route.length){const o=t.route[t.edgeIndex],a=t.route[t.edgeIndex+1];if(a!=null&&this.outgoing(o).some(d=>d.v===a)){const d={nodes:[a],bias:[0]},f=this.findRoute(d.nodes,d.bias,r);if(f&&f.length){t.route=[o,...f],t.edgeIndex=0,t.targetSlotBuildingId=n.id,t.targetSlotIndex=i,t.destId=n.id,t.exitGeom=this.buildExitGeom(f[f.length-1],n,i);return}}const c=Ln(o);t.s,this.leaveEdge(t);const h=this.startNodesAtCell(c);let u=this.findRoute(h.nodes,h.bias,r);if(!u&&a!=null){const d=this.startNodesAtCell(Ln(a));u=this.findRoute(d.nodes,d.bias,r)}if(u&&u.length){t.targetSlotBuildingId=n.id,t.targetSlotIndex=i,t.destId=n.id,this.startCarMovingFrom(t,u,n,i),t.state==="onRoad"&&(t.v=Math.min(fh(t),4));return}t.edgeKey=null,t.edge=null,t.state="stranded",t.v=0,t.strandedTimer=2.5;return}if(t.state==="depart"){const o=this.game.buildings.get(t.slotBuildingId);if(o){const a=this.startNodesForBuildings([o]),l=this.findRoute(a.nodes,a.bias,r);if(l&&l.length){t.targetSlotBuildingId=n.id,t.targetSlotIndex=i,t.destId=n.id,t.mode=n.id===t.homeId?"toHome":"toDest",t.route=l,t.exitGeom=this.buildExitGeom(l[l.length-1],n,i),t.departGeom=this.buildDepartGeom(o,t.slotIndex,l[0]),t.departS=0,t.edgeIndex=0,t.v=0;return}this.placeParked(t,"idle"),t.destId=null,t.targetSlotBuildingId=null,t.timer=4+Math.random()*3;return}this.strandVehicle(t);return}if(t.state==="exit"){const o=this.game.buildings.get(t.targetSlotBuildingId);if(o&&o.slots&&t.targetSlotIndex<o.slots.length){t.exitGeom=this.buildExitGeom(t.route[t.route.length-1],o,t.targetSlotIndex);return}const a=t.route&&t.route.length?t.route[t.route.length-1]:null;if(a!=null){const l={nodes:[a],bias:[0]},c=this.findRoute(l.nodes,l.bias,r);if(c&&c.length){t.targetSlotBuildingId=n.id,t.targetSlotIndex=i,t.destId=n.id,this.startCarMovingFrom(t,c,n,i);return}}this.strandVehicle(t)}}strandVehicle(t){this.leaveEdge(t),t.state="stranded",t.v=0,t.strandedTimer=2.5,t.blockedTime=0}replanBus(t){if(t.state!=="atStop"){if(t.state==="onRoad"&&t.route){const n=t.route[t.edgeIndex],i=t.route[t.edgeIndex+1],r=t.targetStopCell;if(i!=null&&this.outgoing(n).some(l=>l.v===i)&&r!=null&&this.roadAt(Math.floor(r/Kt),r%Kt)){const l=this.findRoute([i],[0],[r]);if(l&&l.length){t.route=[n,...l],t.edgeIndex=0;return}}const o=Ln(n);this.leaveEdge(t);const a=this.stops;if(a.length>=2){const l=t.nextStopIndex%a.length,c=a[l],h=this.startNodesAtCell(o),u=this.findRoute(h.nodes,h.bias,[c]);if(u&&u.length>1){t.route=u,t.edgeIndex=0,t.s=0,t.v=0,t.targetStopCell=c,t.targetStopIdx=l,t.state="onRoad",this.enterEdge(t,u[0],u[1]);return}}t.state="stranded",t.v=0,t.strandedTimer=2.5,t.edge=null,t.edgeKey=null;return}if(t.state==="stranded"&&t.strandedTimer<=0){const n=this.stops,i=t.mesh.position,r={r:Math.max(0,Math.min(Je-1,Math.round(i.z/Ht+(Je-1)/2))),c:Math.max(0,Math.min(Kt-1,Math.round(i.x/Ht+(Kt-1)/2)))};let o=ue(r.r,r.c);if(!this.roadAt(r.r,r.c)&&n.length&&(o=n[t.targetStopIdx%n.length]),n.length>=2&&this.roadAt(Math.floor(o/Kt),o%Kt)){const a=t.nextStopIndex%n.length,l=n[a],c=this.startNodesAtCell(o),h=this.findRoute(c.nodes,c.bias,[l]);if(h&&h.length>1){t.route=h,t.edgeIndex=0,t.s=0,t.v=0,t.targetStopCell=l,t.targetStopIdx=a,t.state="onRoad",this.enterEdge(t,h[0],h[1]),t.strandedTimer=2.5;return}}t.strandedTimer=2.5}}}animateSmoke(t,n){for(const i of n){const r=i.userData.smokePuffs;if(r)for(const o of r){const a=o.userData.smoke,l=(t*.16+a.phase)%1;o.position.x=a.baseX+l*3.4+Math.sin(l*9+a.idx)*.28,o.position.y=a.baseY+l*8.5,o.position.z=a.baseZ-l*1.4+Math.cos(l*7+a.idx)*.25;const c=.5+l*2.3;o.scale.set(c,c*.85,c),a.mat.opacity=.52*(1-l)*Math.min(1,l*6)}}}getRecords(){const t=[];for(const i of this.vehicles)i.kind==="car"&&t.push({homeId:i.homeId,homeSlotIndex:i.homeSlotIndex,variant:i.variant,color:i.color});const n=this.vehicles.filter(i=>i.kind==="bus").length;return{cars:t,buses:n}}}function fh(s){return s.v||3}const hu="megapolis_saves_v3";function mo(){try{const s=localStorage.getItem(hu);if(!s)return[];const t=JSON.parse(s);return Array.isArray(t)?t.filter(n=>n&&typeof n=="object"&&n.id&&n.version===3):[]}catch{return[]}}function uu(s){try{localStorage.setItem(hu,JSON.stringify(s))}catch(t){console.warn("Не удалось сохранить игру",t)}}function xx(s){const t=mo(),n=t.findIndex(i=>i.id===s.id);return n>=0?t[n]=s:t.unshift(s),t.sort((i,r)=>(r.updatedAt||0)-(i.updatedAt||0)),uu(t.slice(0,6)),t.slice(0,6)}function ph(s){const t=mo().filter(n=>n.id!==s);return uu(t),t}function vx(s){return mo().find(t=>t.id===s)||null}function Ti(s){s.traverse(t=>{if(t.isMesh){t.geometry&&!t.geometry.userData?.shared&&t.geometry.dispose();const n=Array.isArray(t.material)?t.material:[t.material];for(const i of n)i&&(i.userData&&i.userData.sharedMaterial||i.dispose())}})}const Mx=()=>"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);class yx{constructor(t){this.world=t,this.listeners={},this.mode="lobby",this.modeId="sandbox",this.saveId=null,this.cityName="Новый город",this.createdAt=Date.now(),this.money=0,this.population=0,this.income=0,this.roads=new Map,this.buildings=new Map,this.cellToBuilding=new Map,this.signs=new Map,this.busStops=[],this.roundaboutCenters=new Set,this.nextBuildingId=1,this.smokeGroups=[],this.traffic=null,this.cityRoot=null,this.roadGroup=null,this.buildingGroup=null,this.propGroup=null,this.roundGroup=null,this.ghostRoot=null,this.marker=null,this.ghost=null,this.ghostType=null,this.hover=null,this.hoverScreen={x:0,y:0},this.tool={kind:"inspect"},this.roadLanes=3,this.signSpeed=50,this.rotation=0,this.selectedBuildingId=null,this.unlockedSet=new Set,this.unlockNoticeReady=!1,this.simSpeed=1,this.paused=!1,this.gameOver=!1,this.jamTimer=0,this.cycleTimer=0,this.flow=100,this.avgSpeedKmh=0,this.metrics={onRoad:0,stoppedLong:0,jamPressure:!1,worstBlocked:0,flow:100,avgSpeedKmh:0},this.stats={trips:0,budgetTicks:0,budgetEarned:0,playTime:0,buildingsBuilt:0,roadsBuilt:0},this.drag=null,this.saveDirty=!1,this.saveCooldown=0,this.hudPulse={budget:0,money:0},this.loadDemo()}emit(t,n){const i=this.listeners[t];i&&i(n)}defOf(t){return Ie[t]}clearWorldCity(){if(this.traffic){for(const t of this.traffic.vehicles)this.world.scene.remove(t.mesh);this.traffic.vehicles.length=0}this.cityRoot&&(this.world.scene.remove(this.cityRoot),Ti(this.cityRoot)),this.cityRoot=new fe,this.cityRoot.name="city",this.world.scene.add(this.cityRoot),this.roadGroup=new fe,this.cityRoot.add(this.roadGroup),this.buildingGroup=new fe,this.cityRoot.add(this.buildingGroup),this.propGroup=new fe,this.cityRoot.add(this.propGroup),this.roundGroup=new fe,this.cityRoot.add(this.roundGroup),this.ghostRoot=new fe,this.cityRoot.add(this.ghostRoot),this.marker=mx(),this.cityRoot.add(this.marker),this.ghost=null,this.ghostType=null,this.smokeGroups=[],this.roads.clear(),this.buildings.clear(),this.cellToBuilding.clear(),this.signs.clear(),this.busStops=[],this.roundaboutCenters.clear(),this.nextBuildingId=1,this.selectedBuildingId=null,this.hover=null,this.drag=null,this.ghostMats=[]}createRecord(t,n,i,r=0,o=null,a=null){const l=Ie[t];if(!l)throw new Error("Unknown building "+t);return{id:o??this.nextBuildingId++,type:t,r:n,c:i,w:l.w,h:l.h,rot:r&3,seed:a??Math.floor(Math.random()*9e4)+100,connected:!1,slots:[],mesh:null}}addBuildingVisual(t){const n=th(t.type,{seed:t.seed}),i=Br(t.r,t.c,t.w,t.h);n.position.set(i.x,0,i.z),n.rotation.y=t.rot*Math.PI/2,n.userData.buildingId=t.id,t.mesh=n,t.slots=(n.userData.slots||[]).map(r=>({x:r.x,z:r.z,yaw:r.yaw||0})),this.buildingGroup.add(n);for(const r of Or(t.r,t.c,t.w,t.h))this.cellToBuilding.set(r,t.id);n.userData.smokePuffs&&this.smokeGroups.push(n)}setupStarterTown(){this.roads.clear(),this.buildings.clear(),this.cellToBuilding.clear(),this.signs.clear(),this.busStops=[],this.roundaboutCenters.clear(),this.nextBuildingId=1,this.smokeGroups=[],this.removeChildren(this.buildingGroup),this.removeChildren(this.propGroup),this.removeChildren(this.roundGroup);const t=(i,r,o)=>{this.roads.set(ue(i,r),{r:i,c:r,lanes:o,bridge:Sn(i,r)})};for(let i=6;i<=37;i++){const r=i>=10&&i<=25?3:2;t(19,i,r)}for(let i=9;i<=19;i++)t(i,14,2);for(let i=9;i<=21;i++)t(12,i,2);for(let i=12;i<=19;i++)t(i,21,2);for(let i=19;i<=30;i++)t(i,14,2);for(let i=9;i<=21;i++)t(26,i,2);this.signs.set(ue(19,13),50),this.signs.set(ue(19,23),70);const n=[["house3",18,8,0],["house2",18,10,0],["shop",18,12,0],["cottage",18,16,0],["cottage",18,18,0],["khrushchevka",17,27,0],["factory",24,9,0],["farm",17,35,0],["cottage",18,23,0],["cottage",18,25,0],["house2",27,16,2]];for(const[i,r,o,a]of n){const l=this.createRecord(i,r,o,a);this.buildings.set(l.id,l),this.addBuildingVisual(l)}this.refreshRoads(),this.refreshProps(),this.refreshRoundabouts(),this.recalcCity({silent:!0,starter:!0}),this.refreshDecor(),this.unlockedSet=new Set(cs.filter(i=>this.isUnlocked(i,!0))),this.unlockNoticeReady=!1,this.hover=null,this.drag=null,this.selectedBuildingId=null,this.tool={kind:"inspect"},this.updateHoverVisuals()}removeChildren(t){if(t)for(let n=t.children.length-1;n>=0;n--){const i=t.children[n];t.remove(i),Ti(i)}}initTrafficForCurrentCity(){this.traffic=new dh(this);for(const t of this.buildings.values())(t.type==="cottage"||t.type==="house2"||t.type==="house3"||t.type==="khrushchevka"||t.type==="stalinka"||t.type==="megapolis")&&this.traffic.addHomeCars(t)}loadDemo(){this.mode="lobby",this.modeId="sandbox",this.saveId=null,this.cityName="Демо-город",this.gameOver=!1,this.paused=!1,this.simSpeed=1,this.jamTimer=0,this.cycleTimer=0,this.money=je.sandbox.money,this.flow=100,this.avgSpeedKmh=0,this.stats={trips:0,budgetTicks:0,budgetEarned:0,playTime:0,buildingsBuilt:0,roadsBuilt:0},this.clearWorldCity(),this.setupStarterTown(),this.initTrafficForCurrentCity(),this.world.setLobbyCamera()}startNewGame(t,n){const i=je[t]||je.challenge;this.mode="game",this.modeId=i.id,this.saveId=Mx(),this.cityName=(n||"").trim()||(i.id==="challenge"?"Новый мегаполис":"Город мечты"),this.createdAt=Date.now(),this.money=i.money,this.income=0,this.population=0,this.flow=100,this.avgSpeedKmh=0,this.gameOver=!1,this.paused=!1,this.simSpeed=1,this.jamTimer=0,this.cycleTimer=0,this.metrics={onRoad:0,stoppedLong:0,jamPressure:!1,worstBlocked:0,flow:100,avgSpeedKmh:0},this.stats={trips:0,budgetTicks:0,budgetEarned:0,playTime:0,buildingsBuilt:0,roadsBuilt:0},this.roadLanes=3,this.signSpeed=50,this.rotation=0,this.clearWorldCity(),this.setupStarterTown(),this.unlockedSet=new Set(cs.filter(r=>this.isUnlocked(r,!0))),this.initTrafficForCurrentCity(),this.world.setGameCamera(!0),this.updateHoverVisuals(),this.saveNow(),this.emit("enterGame")}exitToLobby(){this.saveNow(),this.listeners={...this.listeners},this.loadDemo(),this.emit("enterLobby")}restartGame(){const t=this.modeId;this.startNewGame(t,this.cityName)}loadSavedGame(t){const n=vx(t);if(!n)return!1;this.mode="game",this.modeId=je[n.modeId]?n.modeId:"challenge",this.saveId=n.id,this.cityName=n.name||"Мой город",this.createdAt=n.createdAt||Date.now(),this.money=n.money??je[this.modeId].money,this.jamTimer=n.jamTimer||0,this.cycleTimer=n.cycleTimer||0,this.stats={trips:0,budgetTicks:0,budgetEarned:0,playTime:0,buildingsBuilt:0,roadsBuilt:0,...n.stats||{}},this.gameOver=!1,this.paused=!1,this.simSpeed=1,this.roadLanes=3,this.signSpeed=50,this.rotation=0,this.clearWorldCity();for(const o of n.roads||[])Dn(o.r,o.c)&&this.roads.set(ue(o.r,o.c),{r:o.r,c:o.c,lanes:[2,3,4].includes(o.lanes)?o.lanes:2,bridge:!!o.bridge});for(const o of n.roundaboutCenters||[])Number.isFinite(o)&&this.roundaboutCenters.add(o);for(const o of n.signs||[]){const a=Number(o[0]);this.roads.has(a)&&ou.includes(o[1])&&this.signs.set(a,o[1])}this.busStops=(n.busStops||[]).filter(o=>this.roads.has(o));let i=0;for(const o of n.buildings||[]){if(!Ie[o.type])continue;const l=this.createRecord(o.type,o.r,o.c,o.rot||0,o.id,o.seed);l.connected=!1,this.buildings.set(l.id,l),this.addBuildingVisual(l),l.id>i&&(i=l.id)}this.nextBuildingId=Math.max(i+1,n.nextBuildingId||1),this.refreshRoads(!0),this.refreshProps(),this.refreshRoundabouts(),this.recalcCity({silent:!0}),this.unlockedSet=new Set(cs.filter(o=>this.isUnlocked(o,!0))),this.unlockNoticeReady=!0,this.refreshDecor(),this.traffic=new dh(this);const r=n.traffic||{};for(const o of r.cars||[])this.traffic.addCarRecord(o,{quiet:!0});for(let o=0;o<(r.buses||0);o++)this.traffic.addBus();return this.hover=null,this.drag=null,this.world.setGameCamera(!0),this.updateHoverVisuals(),this.saveDirty=!1,this.emit("enterGame"),!0}buildingAtCell(t,n){if(!Dn(t,n))return null;const i=this.cellToBuilding.get(ue(t,n));return i!=null&&this.buildings.get(i)||null}roadAtCell(t,n){return Dn(t,n)&&this.roads.get(ue(t,n))||null}adjacentRoadCells(t){const n=new Set(Or(t.r,t.c,t.w,t.h)),i=[],r=new Set;for(const o of n){const a=na(o),l=ia(o);for(const c of Ge){const h=a+c.dz,u=l+c.dx;if(!Dn(h,u))continue;const d=ue(h,u);n.has(d)||r.has(d)||this.roads.has(d)&&(r.add(d),i.push({cellKey:d,r:h,c:u}))}}return i}getSlotWorld(t,n){const i=t.slots&&t.slots[n]?t.slots[n]:{x:0,z:0,yaw:0},r=Br(t.r,t.c,t.w,t.h),o=t.rot*Math.PI/2,a=Math.cos(o),l=Math.sin(o);return{x:r.x+i.x*a+i.z*l,z:r.z-i.x*l+i.z*a,yaw:o+(i.yaw||0)}}getTripFactor(){if(this.busStops.length<2||!this.traffic)return 1;const n=this.traffic.vehicles.filter(i=>i.kind==="bus").length;return Math.max(.62,1-.07*n)}getBusCount(){return this.traffic?this.traffic.vehicles.filter(t=>t.kind==="bus").length:0}isUnlocked(t,n=!1){const i=Ie[t];return i?i.category!=="home"?!0:this.population>=(i.unlockPop||0):!1}recalcCity({silent:t=!1,starter:n=!1}={}){let i=0,r=0;for(const o of this.buildings.values()){const a=Ie[o.type];o.connected=this.adjacentRoadCells(o).length>0,a.category==="home"?(i+=a.pop||0,r+=a.income||0):o.connected&&(r+=a.income||0)}if(this.population=i,this.income=Math.round(r),!n){for(const o of cs){const a=Ie[o];if(a.category!=="home")continue;const l=i>=(a.unlockPop||0);l&&!this.unlockedSet.has(o)?(this.unlockedSet.add(o),!t&&this.unlockNoticeReady&&this.mode==="game"&&this.emit("notify",{text:`Открыто новое жильё: ${a.name}!`,kind:"unlock"})):l||this.unlockedSet.delete(o)}this.unlockedSet.add("cottage"),this.mode==="game"&&(this.unlockNoticeReady=!0)}}refreshDecor(){const t=new Set;for(const n of this.roads.keys())t.add(n);for(const n of this.buildings.values())for(const i of Or(n.r,n.c,n.w,n.h))t.add(i);for(const n of this.roundaboutCenters)t.add(n);this.world.updateOccupied(t)}refreshRoads(t=!1){this.roadGroup&&(this.cityRoot.remove(this.roadGroup),Ti(this.roadGroup)),this.roadGroup=px(this.roads),this.cityRoot.add(this.roadGroup)}refreshProps(){this.propGroup&&(this.cityRoot.remove(this.propGroup),Ti(this.propGroup)),this.propGroup=new fe;for(const[t,n]of this.signs){const i=this.roads.get(t);if(!i)continue;const r=He(i.r,i.c),o=sx(n,k_(n));!!(this.roads.get(ue(i.r-1,i.c))||this.roads.get(ue(i.r+1,i.c)))&&!(this.roads.get(ue(i.r,i.c-1))||this.roads.get(ue(i.r,i.c+1)))?o.position.set(r.x+2.08,.14,r.z-1.6):o.position.set(r.x-1.7,.14,r.z+2.1),o.rotation.y=.55,this.propGroup.add(o)}for(const t of this.busStops){const n=this.roads.get(t);if(!n)continue;const i=He(n.r,n.c),r=rx(G_());!!(this.roads.get(ue(n.r-1,n.c))||this.roads.get(ue(n.r+1,n.c)))&&!(this.roads.get(ue(n.r,n.c-1))||this.roads.get(ue(n.r,n.c+1)))?(r.position.set(i.x+2.19,.14,i.z+.55),r.rotation.y=Math.PI/2):(r.position.set(i.x-.45,.14,i.z+2.19),r.rotation.y=0),this.propGroup.add(r)}this.cityRoot.add(this.propGroup)}refreshRoundabouts(){this.roundGroup&&(this.cityRoot.remove(this.roundGroup),Ti(this.roundGroup)),this.roundGroup=new fe;for(const t of this.roundaboutCenters){const n=ix(),i=He(na(t),ia(t));n.position.set(i.x,0,i.z),this.roundGroup.add(n)}this.cityRoot.add(this.roundGroup)}currentToolFootprint(t,n){switch(this.tool.kind){case"building":{const i=Ie[this.tool.type];return i?{r:t,c:n,w:i.w,h:i.h}:{r:t,c:n,w:1,h:1}}case"roundabout":return{r:t-1,c:n-1,w:3,h:3,center:!0};default:return{r:t,c:n,w:1,h:1}}}buildingValidAt(t,n,i){const r=Ie[t];for(let o=n;o<n+r.h;o++)for(let a=i;a<i+r.w;a++){if(!Dn(o,a))return{ok:!1,reason:"За границей города"};if(Sn(o,a))return{ok:!1,reason:"Нельзя строить в реке"};if(this.cellToBuilding.has(ue(o,a)))return{ok:!1,reason:"Клетка уже занята"};const l=ue(o,a);if(this.roads.has(l))return{ok:!1,reason:"Здесь проходит дорога"};if(this.roundaboutCenters.has(l))return{ok:!1,reason:"Здесь развязка"}}return{ok:!0}}hasVisitors(t){if(!this.traffic)return!1;for(const n of this.traffic.vehicles)if(!(n.kind!=="car"||n.homeId===t)&&((n.state==="parked"||n.state==="exit"||n.state==="depart")&&(n.slotBuildingId===t||n.targetSlotBuildingId===t)||n.state==="onRoad"&&n.targetSlotBuildingId===t||n.state==="stranded"&&n.targetSlotBuildingId===t))return!0;return!1}roundaboutCandidates(t,n){if(t<1||n<1||t>Je-2||n>Kt-2)return null;const i=[];for(let r=t-1;r<=t+1;r++)for(let o=n-1;o<=n+1;o++){const a=ue(r,o);if(Sn(r,o)||this.cellToBuilding.has(a)||this.roundaboutCenters.has(a))return null;i.push({r,c:o,k:a})}return i}evalToolAt(t,n,i=this.tool){const r=i.kind;if(!Dn(t,n))return{ok:!1,title:"",meta:"",reason:"За границей города"};const o=ue(t,n),a=this.roads.get(o);if(r==="inspect"){const l=this.buildingAtCell(t,n);if(l){const c=Ie[l.type],h=c.category==="home"?`Жителей: ${c.pop} · машин: ${c.cars}`:`${c.category==="shop"?"Магазин":c.category==="factory"?"Завод":"Ферма"} · ${l.connected?"подключено к дороге":"нет подъезда!"}`;return{ok:!0,title:c.name,meta:h,clickable:!0,building:l}}if(this.roundaboutCenters.has(o))return{ok:!0,title:"Кольцевая развязка",meta:"Круговое движение · 2 полосы",clickable:!0};if(a){const c=[Pn[a.lanes]+(a.bridge?" · мост":"")];return this.signs.has(o)&&c.push(`знак ${this.signs.get(o)} км/ч`),this.busStops.includes(o)&&c.push("остановка"),{ok:!0,title:a.bridge?"Мост":"Дорога",meta:c.join(" · "),clickable:!0}}return Sn(t,n)?{ok:!0,title:"Река",meta:"Постройте здесь мост",clickable:!0}:{ok:!0,title:"Свободная земля",meta:"Выберите инструмент внизу",clickable:!0}}if(r==="road"){if(Sn(t,n))return{ok:!1,title:"Дорога",meta:"",reason:"Нужен мост"};if(this.cellToBuilding.has(o))return{ok:!1,title:"Дорога",meta:"",reason:"Клетка занята зданием"};if(this.roundaboutCenters.has(o))return{ok:!1,title:"Дорога",meta:"",reason:"Здесь развязка"};if(a){if(a.lanes===this.roadLanes)return{ok:!1,title:"Дорога",meta:"",reason:`Уже ${Pn[a.lanes]}`};if(a.lanes>this.roadLanes)return{ok:!1,title:"Дорога",meta:"",reason:"Нельзя сузить дорогу здесь — используйте снос"};const c=ks[this.roadLanes]-ks[a.lanes];return this.money<c?{ok:!1,title:"Расширение дороги",meta:Wt(c),reason:"Недостаточно средств"}:{ok:!0,title:"Расширение дороги",meta:`${Wt(c)} · до ${Pn[this.roadLanes]}`,cost:c}}const l=tr[this.roadLanes];return this.money<l?{ok:!1,title:"Дорога",meta:Wt(l),reason:"Недостаточно средств"}:{ok:!0,title:"Дорога",meta:`${Wt(l)} · ${Pn[this.roadLanes]}`,cost:l}}if(r==="bridge"){const l="Мост";if(!Sn(t,n))return{ok:!1,title:l,meta:"",reason:"Мост строится только через реку"};if(this.cellToBuilding.has(o))return{ok:!1,title:l,meta:"",reason:"Клетка занята"};if(a){if(a.lanes>=this.roadLanes)return{ok:!1,title:l,meta:"",reason:`Мост уже ${Pn[a.lanes]}`};const h=Jn[this.roadLanes]-Jn[a.lanes];return this.money<h?{ok:!1,title:l,meta:Wt(h),reason:"Недостаточно средств"}:{ok:!0,title:"Расширение моста",meta:`${Wt(h)} · до ${Pn[this.roadLanes]}`,cost:h}}const c=Jn[this.roadLanes];return this.money<c?{ok:!1,title:l,meta:Wt(c),reason:"Недостаточно средств"}:{ok:!0,title:"Мост",meta:`${Wt(c)} · ${Pn[this.roadLanes]}`,cost:c}}if(r==="widen"){if(!a)return{ok:!1,title:"Расширение дорог",meta:"",reason:"Выберите дорогу для расширения"};if(a.lanes>=this.roadLanes)return{ok:!1,title:"Расширение дорог",meta:"",reason:`Уже ${Pn[a.lanes]}`};let l=ks[this.roadLanes]-ks[a.lanes];return a.bridge&&(l=Jn[this.roadLanes]-Jn[a.lanes]),this.money<l?{ok:!1,title:"Расширение",meta:Wt(l),reason:"Недостаточно средств"}:{ok:!0,title:"Расширение дороги",meta:`${Wt(l)} · ${Pn[a.lanes]} → ${Pn[this.roadLanes]}`,cost:l}}if(r==="roundabout"){const l="Кольцевая развязка";if(this.money<In)return{ok:!1,title:l,meta:Wt(In),reason:"Недостаточно средств"};const c=this.roundaboutCandidates(t,n);return c?{ok:!0,title:l,meta:Wt(In),cost:In,cells:c}:{ok:!1,title:l,meta:"",reason:"Нужна площадка 3×3 без зданий и воды"}}if(r==="sign"){const l=`Знак «${this.signSpeed} км/ч»`;if(!a)return{ok:!1,title:l,meta:"",reason:"Знак ставится у дороги"};if(this.signs.get(o)===this.signSpeed)return{ok:!1,title:l,meta:"",reason:"Такой знак уже установлен"};const c=this.signs.has(o)?50:po;return this.money<c?{ok:!1,title:l,meta:Wt(c),reason:"Недостаточно средств"}:{ok:!0,title:l,meta:`${Wt(c)} · ограничение ${this.signSpeed} км/ч`,cost:c}}if(r==="busstop"){const l="Автобусная остановка";return a?a.bridge?{ok:!1,title:l,meta:"",reason:"На мосту остановку не сделать"}:this.busStops.includes(o)?{ok:!1,title:l,meta:"",reason:"Здесь уже есть остановка"}:this.busStops.length>=12?{ok:!1,title:l,meta:"",reason:"Достигнут лимит остановок (12)"}:this.money<ls?{ok:!1,title:l,meta:Wt(ls),reason:"Недостаточно средств"}:{ok:!0,title:l,meta:Wt(ls),cost:ls}:{ok:!1,title:l,meta:"",reason:"Остановка ставится на дорогу"}}if(r==="building"){const l=i.type,c=Ie[l],h=c.name;if(!this.isUnlocked(l))return{ok:!1,title:h,meta:`${c.unlockPop} жителей`,reason:`Откроется при населении ${c.unlockPop}`};if(this.money<c.cost)return{ok:!1,title:h,meta:Wt(c.cost),reason:"Недостаточно средств"};const u=this.buildingValidAt(l,t,n);return u.ok?{ok:!0,title:h,meta:`${Wt(c.cost)}${c.pop?` · +${c.pop} жителей`:""}`,cost:c.cost}:{ok:!1,title:h,meta:Wt(c.cost),reason:u.reason}}if(r==="bulldoze"){const l=this.buildingAtCell(t,n);if(l){const h=Ie[l.type],u=Math.floor(h.cost*.5);return this.hasVisitors(l.id)?{ok:!1,title:`Снести: ${h.short}`,meta:"",reason:"В здании ещё машины — подождите"}:{ok:!0,title:`Снести: ${h.name}`,meta:`Возврат ${Wt(u)}`,refund:u,building:l}}if(this.roundaboutCenters.has(o))return{ok:!0,title:"Снести кольцевую развязку",meta:`Возврат ${Wt(Math.floor(In*.25))}`,refund:Math.floor(In*.25),roundabout:o};if(this.signs.has(o))return{ok:!0,title:"Убрать знак",meta:"Бесплатно",refund:0,sign:o};if(this.busStops.indexOf(o)>=0)return{ok:!0,title:"Убрать остановку",meta:"Бесплатно",refund:0,stop:o};if(a){const h=a.bridge?Math.floor(Jn[a.lanes]*.25):Math.floor(tr[a.lanes]*.25);return{ok:!0,title:a.bridge?"Снести мост":"Снести дорогу",meta:`Возврат ${Wt(h)}`,refund:h,road:o}}return{ok:!1,title:"",meta:"",reason:"Здесь нечего сносить"}}return{ok:!1,title:"",meta:"",reason:""}}selectTool(t){t.kind==="widen"&&this.roadLanes<3&&(this.roadLanes=3),this.tool={...t},t.kind!=="building"&&(this.rotation=0),this.selectedBuildingId=null,this.emit("toolChanged",this.tool),this.emit("inspect",null),this.updateGhost(),this.updateHoverVisuals()}cancelTool(){return this.tool.kind!=="inspect"?(this.selectTool({kind:"inspect"}),!0):!1}setRoadLanes(t){this.roadLanes=t,this.tool.kind==="widen"&&t<3&&(this.roadLanes=3),this.updateGhost(),this.updateHoverVisuals(),this.emit("toolChanged",this.tool)}setSignSpeed(t){this.signSpeed=t,this.updateHoverVisuals(),this.emit("toolChanged",this.tool)}rotateTool(){this.tool.kind==="building"&&(this.rotation=this.rotation+1&3,this.updateGhost(),this.updateHoverVisuals())}applyToolAt(t,n,{fromDrag:i=!1}={}){const r=this.evalToolAt(t,n);if(!r.ok)return!i&&r.reason&&this.emit("notify",{text:r.reason,kind:"warn"}),!1;const o=ue(t,n);switch(this.tool.kind){case"inspect":{const a=this.buildingAtCell(t,n);return this.selectedBuildingId=a?a.id:null,this.emit("inspect",a||null),!0}case"road":{const a=this.roads.get(o);return this.money-=r.cost,a?a.lanes=this.roadLanes:this.roads.set(o,{r:t,c:n,lanes:this.roadLanes,bridge:!1}),this.stats.roadsBuilt++,this.commitInfrastructure({roads:!0}),!0}case"bridge":{const a=this.roads.get(o);return this.money-=r.cost,a?(a.lanes=this.roadLanes,a.bridge=!0):(this.roads.set(o,{r:t,c:n,lanes:this.roadLanes,bridge:!0}),this.stats.roadsBuilt++),this.commitInfrastructure({roads:!0}),!0}case"widen":{const a=this.roads.get(o);return a?(this.money-=r.cost,a.lanes=this.roadLanes,this.commitInfrastructure({roads:!0}),!0):!1}case"roundabout":{if(!r.cells)return!1;this.money-=In;for(const a of r.cells)if(a.r===t&&a.c===n){this.roads.delete(a.k),this.signs.delete(a.k);const l=this.busStops.indexOf(a.k);l>=0&&this.busStops.splice(l,1),this.roundaboutCenters.add(a.k)}else this.roads.set(a.k,{r:a.r,c:a.c,lanes:2,bridge:!1});return this.stats.roadsBuilt+=8,this.commitInfrastructure({roads:!0,roundabouts:!0}),this.emit("notify",{text:"Кольцевая развязка построена",kind:"success"}),!0}case"sign":return this.money-=r.cost,this.signs.set(o,this.signSpeed),this.refreshProps(),this.refreshDecor(),this.tool.signSpeed,this.signSpeed,this.afterMutation(),!0;case"busstop":return this.money-=r.cost,this.busStops.push(o),this.refreshProps(),this.traffic.markNetworkChanged(),this.busStops.length===2?this.emit("notify",{text:"Маршрут готов! Купите автобус, чтобы разгрузить трафик.",kind:"success"}):this.emit("notify",{text:`Остановка №${this.busStops.length} добавлена в маршрут`,kind:"success"}),this.afterMutation(),!0;case"building":{const a=this.tool.type,l=Ie[a],c=this.createRecord(a,t,n,this.rotation);return this.money-=l.cost,this.buildings.set(c.id,c),this.addBuildingVisual(c),this.stats.buildingsBuilt++,this.recalcCity(),this.traffic&&(l.category==="home"&&this.traffic.addHomeCars(c),this.traffic.markNetworkChanged(),this.emit("notify",{text:`${l.name} построен${c.connected?"":" — нужна дорога!"}`,kind:c.connected?"success":"warn"})),this.refreshDecor(),this.afterMutation(),!0}case"bulldoze":{if(r.building){const a=r.building;this.traffic&&this.traffic.removeHomeCars(a.id),this.buildingGroup.remove(a.mesh),Ti(a.mesh),this.buildings.delete(a.id);for(const l of Or(a.r,a.c,a.w,a.h))this.cellToBuilding.delete(l);return this.money+=r.refund,this.smokeGroups=this.smokeGroups.filter(l=>l!==a.mesh),this.selectedBuildingId===a.id&&(this.selectedBuildingId=null,this.emit("inspect",null)),this.recalcCity(),this.traffic?.markNetworkChanged(),this.refreshDecor(),this.emit("notify",{text:`${Ie[a.type].short} снесён · возврат ${Wt(r.refund)}`,kind:"info"}),this.afterMutation(),!0}if(r.roundabout!=null){const a=r.roundabout,l=na(a),c=ia(a),h=[a];for(let u=l-1;u<=l+1;u++)for(let d=c-1;d<=c+1;d++)u===l&&d===c||h.push(ue(u,d));for(const u of h){this.roads.delete(u),this.signs.delete(u);const d=this.busStops.indexOf(u);d>=0&&this.busStops.splice(d,1)}return this.roundaboutCenters.delete(a),this.money+=r.refund,this.commitInfrastructure({roads:!0,roundabouts:!0}),!0}if(r.sign!=null)return this.signs.delete(r.sign),this.refreshProps(),this.afterMutation(),!0;if(r.stop!=null){const a=this.busStops.indexOf(r.stop);return a>=0&&this.busStops.splice(a,1),this.refreshProps(),this.traffic.markNetworkChanged(),this.afterMutation(),!0}if(r.road!=null){const a=this.roads.get(r.road);this.roads.delete(r.road),this.signs.delete(r.road);const l=this.busStops.indexOf(r.road);return l>=0&&this.busStops.splice(l,1),this.money+=r.refund,this.commitInfrastructure({roads:!0,roundaboutRemoved:a}),!0}return!1}}return!1}commitInfrastructure({roads:t=!1,roundabouts:n=!1}={}){if(t&&this.refreshRoads(),n&&this.refreshRoundabouts(),this.refreshProps(),this.refreshDecor(),this.recalcCity(),this.traffic&&this.traffic.markNetworkChanged(),this.selectedBuildingId!=null){const i=this.buildings.get(this.selectedBuildingId);i?this.emit("inspect",i):(this.selectedBuildingId=null,this.emit("inspect",null))}this.afterMutation()}afterMutation(){this.saveDirty=!0,this.saveCooldown=.35,this.updateHoverVisuals(),this.emit("stateChanged")}buyBus(){if(this.mode!=="game")return!1;if(this.busStops.length<2)return this.emit("notify",{text:"Сначала поставьте минимум 2 автобусные остановки",kind:"warn"}),!1;if(this.money<oo)return this.emit("notify",{text:"Недостаточно средств на автобус",kind:"warn"}),!1;this.money-=oo,this.traffic.addBus(),this.traffic.markNetworkChanged();const t=Math.round((1-this.getTripFactor())*100);return this.emit("notify",{text:`Автобус вышел на маршрут · поездок на машинах −${t}%`,kind:"success"}),this.afterMutation(),!0}removeBusStopAt(t){const n=this.busStops.indexOf(t);n>=0&&this.busStops.splice(n,1)}sellSelectedBuilding(){if(this.selectedBuildingId==null)return;const t=this.buildings.get(this.selectedBuildingId);if(!t)return;const n=this.evalToolAt(t.r,t.c,{kind:"bulldoze"});if(!n.ok){this.emit("notify",{text:n.reason||"Нельзя снести здание",kind:"warn"});return}const i=this.tool;this.tool={kind:"bulldoze"},this.applyToolAt(t.r,t.c),this.tool=i,this.updateHoverVisuals()}groundPointAt(t,n,i=.1){const r=this.world.canvas.getBoundingClientRect(),o=(t-r.left)/r.width*2-1,a=-((n-r.top)/r.height)*2+1,l=new Df;l.setFromCamera(new _t(o,a),this.world.camera);const c=l.ray.origin,h=l.ray.direction;if(Math.abs(h.y)<1e-5)return null;const u=(i-c.y)/h.y;return u<0?null:{x:c.x+h.x*u,z:c.z+h.z*u}}setHoverFromClient(t,n){if(this.mode!=="game"){this.hover=null,this.hoverScreen={x:t,y:n},this.updateHoverVisuals();return}const i=this.groundPointAt(t,n,.1);if(this.hoverScreen={x:t,y:n},!i){this.hover=null,this.updateHoverVisuals();return}const{r,c:o}=S_(i.x,i.z);if(!Dn(r,o)){this.hover=null,this.updateHoverVisuals();return}!this.hover||this.hover.r!==r||this.hover.c!==o?(this.hover={r,c:o},this.updateHoverVisuals()):this.updateHoverVisuals({tooltipOnly:!0})}clearHover(){this.hover=null,this.updateHoverVisuals()}updateGhost(){const t=this.tool.kind==="building"?this.tool.type:null;if(t!==this.ghostType&&(this.ghost&&(this.ghostRoot.remove(this.ghost),Ti(this.ghost),this.ghost=null),this.ghostType=t,this.ghostMats=[],t))try{const h=th(t,{seed:4242});h.traverse(u=>{if(!u.isMesh)return;u.castShadow=!1,u.receiveShadow=!1;const f=(Array.isArray(u.material)?u.material:[u.material]).map(p=>{const _=p.clone();return _.transparent=!0,_.opacity=.62,_.depthWrite=!1,_.userData={..._.userData||{},ghostBase:_.color.clone()},_});u.material=Array.isArray(u.material)?f:f[0],u.renderOrder=5,this.ghostMats.push(...f)}),this.ghost=h,this.ghostRoot.add(h)}catch(h){console.warn("ghost error",h),this.ghost=null}if(!this.ghost)return;if(!this.hover){this.ghost.visible=!1;return}const{r:n,c:i}=this.hover,r=Ie[this.tool.type],o=this.evalToolAt(n,i),a=this.isUnlocked(this.tool.type);if(this.ghost.visible=a,!a)return;const l=Br(n,i,r.w,r.h);this.ghost.position.set(l.x,.02,l.z),this.ghost.rotation.y=this.rotation*Math.PI/2;const c=o.ok?new Bt(6480794):new Bt(16734810);for(const h of this.ghostMats){const u=h.userData?.ghostBase||new Bt(16777215);h.color.copy(u).lerp(c,o.ok?.3:.58),h.opacity=o.ok?.64:.5}}updateHoverVisuals(t={}){if(!this.marker)return;if(this.mode!=="game"||!this.hover){this.marker.visible=!1,this.ghost&&(this.ghost.visible=!1),this.emit("hover",null);return}const{r:n,c:i}=this.hover,r=this.evalToolAt(n,i),o=this.currentToolFootprint(n,i);let a,l,c,h;if(this.tool.kind==="building"){const f=Br(o.r,o.c,o.w,o.h);a=f.x,l=f.z,c=o.w*Ht,h=o.h*Ht}else if(this.tool.kind==="roundabout"){const f=He(n,i);a=f.x,l=f.z,c=3*Ht,h=3*Ht}else{const f=He(n,i);a=f.x,l=f.z,c=Ht,h=Ht}this.marker.visible=!0,this.marker.position.set(a,.24,l);const u=this.tool.kind==="inspect"?.92:.97;this.marker.scale.set(c*u,1,h*u);const d=this.tool.kind==="inspect"?7260415:r.ok?5365903:16734039;this.marker.userData.fillMat.color.setHex(d),this.marker.userData.lineMat.color.setHex(this.tool.kind==="inspect"?13496063:r.ok?12189656:16761538),this.marker.userData.fillMat.opacity=this.tool.kind==="inspect"?.16:.34,this.tool.kind!=="inspect"&&r.ok&&r.reason==null,this.updateGhost(),this.ghost&&this.ghost.visible,t.tooltipOnly?this.emit("hover",{ev:r,r:n,c:i,screen:this.hoverScreen}):this.emit("hover",{ev:r,r:n,c:i,screen:this.hoverScreen})}isDragTool(t=this.tool.kind){return t==="road"||t==="bridge"||t==="widen"||t==="sign"||t==="bulldoze"}beginPrimaryAt(t,n){if(this.mode!=="game"||this.gameOver||(this.setHoverFromClient(t,n),!this.hover))return!1;const{r:i,c:r}=this.hover,o=this.applyToolAt(i,r);return(o&&this.isDragTool()&&this.tool.kind==="road"||o&&this.isDragTool()&&this.tool.kind!=="inspect")&&(this.drag={kind:this.tool.kind,lastKey:ue(i,r),button:0}),o}continuePrimaryAt(t,n){if(!this.drag||this.mode!=="game"||(this.setHoverFromClient(t,n),!this.hover))return;const i=ue(this.hover.r,this.hover.c);i!==this.drag.lastKey&&(this.drag.lastKey=i,this.drag.kind===this.tool.kind&&this.applyToolAt(this.hover.r,this.hover.c,{fromDrag:!0}))}endDrag(){this.drag=null}update(t,n){const i=Math.min(t,.05);if(this.mode==="game"){const r=this.paused||this.gameOver?0:this.simSpeed;if(r>0){this.traffic.update(t,r);const o=i*r;this.stats.playTime+=o,this.cycleTimer+=o;let a=0;for(;this.cycleTimer>=il&&a++<4;)this.cycleTimer-=il,this.collectBudget();const l=this.traffic.lastMetrics,c=1-Math.exp(-i*r*2.2);this.flow+=(l.flow-this.flow)*c,this.avgSpeedKmh+=(l.avgSpeedKmh-this.avgSpeedKmh)*c,this.metrics={...l},je[this.modeId].endless?this.jamTimer=0:(l.jamPressure?this.jamTimer=Math.min(as,this.jamTimer+o):this.jamTimer=Math.max(0,this.jamTimer-o*2),this.jamTimer>=as&&this.triggerGameOver())}this.saveDirty&&(this.saveCooldown-=t,this.saveCooldown<=0&&this.saveNow())}else this.mode==="lobby"&&this.traffic.update(t,1);this.traffic&&this.traffic.animateSmoke(n,this.smokeGroups)}collectBudget(){if(this.gameOver)return;const t=this.income;this.money+=t,this.stats.budgetTicks++,this.stats.budgetEarned+=t,this.hudPulse.budget=1,this.emit("budget",{income:t}),this.emit("stateChanged")}triggerGameOver(){if(this.gameOver)return;this.gameOver=!0,this.paused=!0,this.simSpeed=0;const t=this.saveId;t&&ph(t),this.saveDirty=!1,this.emit("gameover",{cityName:this.cityName,population:this.population,money:this.money,stats:{...this.stats},time:this.stats.playTime})}serialize(){const t=this.traffic?this.traffic.getRecords():{cars:[],buses:0};return{version:v_,id:this.saveId,name:this.cityName,modeId:this.modeId,createdAt:this.createdAt,updatedAt:Date.now(),money:Math.round(this.money),population:this.population,income:this.income,jamTimer:this.jamTimer,cycleTimer:this.cycleTimer,stats:{...this.stats},nextBuildingId:this.nextBuildingId,roads:Array.from(this.roads.values()).map(n=>({r:n.r,c:n.c,lanes:n.lanes,bridge:!!n.bridge})),buildings:Array.from(this.buildings.values()).map(n=>({id:n.id,type:n.type,r:n.r,c:n.c,rot:n.rot,seed:n.seed})),signs:Array.from(this.signs.entries()),busStops:[...this.busStops],roundaboutCenters:[...this.roundaboutCenters],traffic:t}}saveNow(){if(!(this.mode!=="game"||this.gameOver||!this.saveId))try{const t=this.serialize();xx(t),this.saveDirty=!1,this.saveCooldown=4}catch(t){console.warn("save failed",t)}}listSaves(){return mo()}deleteSaveById(t){return ph(t)}}const Qt=(s,t="")=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${t}>${s}</svg>`,Sx={road:Qt('<path d="M7 3 4 21M17 3l3 18M12 4v3M12 10v3M12 16v4"/>'),widen:Qt('<path d="M3 7h18M3 17h18M7 12h10M7 12l3-3M7 12l3 3M17 12l-3-3M17 12l-3 3"/>'),bridge:Qt('<path d="M2 17h20M4 17V9m16 8V9M2 11c5-5 15-5 20 0M8 17v-4m8 4v-4M5 20h14"/>'),roundabout:Qt('<circle cx="12" cy="12" r="3"/><path d="M12 3a9 9 0 0 1 8.5 6M21 12a9 9 0 0 1-6 8.4M12 21a9 9 0 0 1-8.4-6M3 12a9 9 0 0 1 6-8.5"/><path d="m18.5 6.5 2.5 2.7.9-3.6M18 18l-2 2.8 3.7.1M5 6.5l-2-.8.1 3.6"/>'),bulldoze:Qt('<path d="M3 20h18M6 20v-7h9l3 4v3M9 13V8h4v5M4 20V9l4-3 4 3M15 10l4-2 2 5"/>'),cottage:Qt('<path d="m3 11 9-7 9 7M5 10v10h14V10M9 20v-6h6v6M17 5v3"/>'),house2:Qt('<path d="M4 21V8h16v13M4 8l8-5 8 5M8 12h3v3H8zM13 12h3v3h-3zM8 17h3v4H8zM13 17h3v4h-3z"/>'),house3:Qt('<path d="M5 21V4h14v17M5 8h14M5 12h14M5 16h14M9 6h2M13 6h2M9 10h2M13 10h2M9 14h2M13 14h2M3 21h18M10 21v-3h4v3"/>'),khrushchevka:Qt('<path d="M3 21V6h18v15M3 10h18M3 14h18M3 18h18M7 6v4M11 6v4M15 6v4M7 14v4M11 14v4M15 14v4M2 21h20"/>'),stalinka:Qt('<path d="M5 21V8h14v13M3 8h18M8 8V5h8v3M12 5V2M10.5 2h3M8 12h2v3H8zM14 12h2v3h-2zM8 17h2v3H8zM14 17h2v3h-2zM10 21v-4h4v4M3 21h18"/>'),megapolis:Qt('<path d="M7 21V4h8v17M15 9h4v12M3 21h18M10 7h2M10 11h2M10 15h2M10 19h2M17 13v1M17 17v1M12 4V2"/>'),shop:Qt('<path d="M3 9 5 4h14l2 5M3 9c0 2 4 2 4.5 0 0 2 4.5 2 4.5 0 0 2 4.5 2 4.5 0 0 2 4.5 2 4.5 0M5 11v10h14V11M9 21v-6h6v6M3 9h18"/>'),factory:Qt('<path d="M3 21V10l6 4V10l6 4V4h6v17H3ZM17 7h2M8 21v-4h3v4M3 21h18"/>'),farm:Qt('<path d="M3 21V9l6-4 6 4v12M3 12h12M6 21v-5h6v5M3 21h18M5 9l4-2.7L13 9M16 21V8c0-2 2-2 3 0v13M16 12h3M16 16h3M21 21h1"/>'),sign:Qt('<path d="M12 21V11M8 21h8M12 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14ZM9.5 8.5l5 3M14.5 8.5l-5 3"/>'),busstop:Qt('<path d="M5 3h14v12H5zM5 9h14M8 15v3M16 15v3M8 6h1M15 6h1M3 21h18M8 18h8"/>'),bus:Qt('<path d="M4 4h16v13H4zM4 10h16M7 17a2 2 0 1 0 0 .1M17 17a2 2 0 1 0 0 .1M7 20v1M17 20v1M8 7h8"/>'),coins:Qt('<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v5c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 11v5c0 1.7 3.6 3 8 3s8-1.3 8-3v-5"/>'),people:Qt('<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 5.2a3 3 0 0 1 0 5.8M17.5 14.4c2.4.5 4 2.5 4 5.1"/>'),traffic:Qt('<path d="M4 21V7h16v14M4 11h16M4 15h16M8 7v4M12 7v4M16 7v4M8 15v3M12 15v3M16 15v3M2 21h20M9 3h6"/>'),menu:Qt('<path d="M4 7h16M4 12h16M4 17h16"/>'),pause:Qt('<path d="M8 5v14M16 5v14"/>'),play:Qt('<path d="m8 5 11 7-11 7V5Z" fill="currentColor" stroke="none"/>'),close:Qt('<path d="M5 5l14 14M19 5 5 19"/>'),lock:Qt('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>'),info:Qt('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.2"/>'),trash:Qt('<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>'),save:Qt('<path d="M5 3h12l3 3v15H4V3h1ZM8 3v6h8V3M8 21v-7h8v7"/>'),exit:Qt('<path d="M10 4H4v16h6M9 12h11M16 8l4 4-4 4"/>'),restart:Qt('<path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v5h5"/>'),locate:Qt('<circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>'),check:Qt('<path d="m5 12 5 5 9-10"/>'),warning:Qt('<path d="M12 3 2.5 20h19L12 3ZM12 9v5M12 17v.2"/>'),flag:Qt('<path d="M5 21V4M5 5h11l-2 4 2 4H5"/>'),home:Qt('<path d="m3 11 9-7 9 7M5 10v10h14V10"/>'),camera:Qt('<path d="M4 8h4l2-3h4l2 3h4v12H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/>'),bolt:Qt('<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>'),heart:Qt('<path d="M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 6.5 4.5 4.5 0 0 1 20 9.5C20 15.3 12 20 12 20Z"/>'),arrow:Qt('<path d="M5 12h14M14 7l5 5-5 5"/>'),book:Qt('<path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4V4ZM20 4h-4a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h4V4Z"/>')};function pe(s){return Sx[s]||""}const At=s=>document.querySelector(s),be=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Cl=(s,t,n)=>Math.max(t,Math.min(n,s)),on=At("#scene");let Te,$;try{Te=new W_(on),$=new yx(Te)}catch(s){console.error(s);const t=At("#fatal");throw t.classList.remove("hidden"),t.textContent="Не удалось запустить 3D-движок. Обновите браузер или включите аппаратное ускорение WebGL. "+(s?.message||""),s}window.__megapolis={world:Te,game:$};At("#brand-mark").innerHTML=pe("megapolis");At("#start-ico").innerHTML=pe("flag");At("#hud-city-ico").innerHTML=pe("home");At("#btn-pause").innerHTML=pe("pause");At("#btn-help").innerHTML=pe("info");At("#btn-menu").innerHTML=pe("menu");At("#dock-toggle").innerHTML=pe("arrow");At("#jam-warning-ico").innerHTML=pe("warning");At("#paused-ico").innerHTML=pe("pause");At("#gameover-ico").innerHTML=pe("warning");document.querySelectorAll(".chip-ico").forEach(s=>{s.innerHTML=pe(s.dataset.icon)});const bx={rotl:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/></svg>',rotr:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/></svg>',zoomin:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M11 8v6M8 11h6M16 16l4.5 4.5"/></svg>',zoomout:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M8 11h6M16 16l4.5 4.5"/></svg>',center:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10V5a1 1 0 0 1 1-1h5M20 10V5a1 1 0 0 0-1-1h-5M4 14v5a1 1 0 0 0 1 1h5M20 14v5a1 1 0 0 1-1 1h-5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>'};document.querySelectorAll("[data-cam]").forEach(s=>{s.innerHTML=bx[s.dataset.cam]||""});const du=[{kind:"inspect",name:"Осмотр",icon:"info",hint:"Нажмите на здание или дорогу, чтобы осмотреть объект"},{kind:"road",name:"Дорога",icon:"road",hint:"Кликните или проведите по клеткам, чтобы проложить дорогу"},{kind:"widen",name:"Расширение",icon:"widen",hint:"Нажмите на существующую дорогу, чтобы расширить её"},{kind:"bridge",name:"Мост",icon:"bridge",hint:"Мост строится на клетках реки"},{kind:"roundabout",name:"Развязка",icon:"roundabout",hint:"Кольцевая развязка занимает площадку 3×3"},{kind:"sign",name:"Знак",icon:"sign",hint:"Установите ограничение скорости на дороге"},{kind:"busstop",name:"Остановка",icon:"busstop",hint:"Разместите 2+ остановки, затем купите автобус"},{kind:"bus",name:"Автобус",icon:"bus",hint:"Купите автобус для маршрута между остановками"},{kind:"bulldoze",name:"Снос",icon:"bulldoze",hint:"Сносите дороги, здания и объекты"}],fu=At("#lobby"),pu=At("#hud"),Hr=At("#saves-list"),Ex=At("#saves-count"),mh=At("#mode-grid"),sl=At("#city-name"),gh=At("#building-row"),_h=At("#tool-row"),rl=At("#dock"),wi=At("#tool-options"),dn=At("#hover-tip"),ca=At("#toasts"),Vr=At("#inspect-panel"),sr=At("#modal-root"),Jr=At("#modal-card"),rr=At("#gameover"),xh=At("#jam-warning"),Tx=At("#paused-banner"),Ws=At("#hud-money");let ol="challenge";function Pl(){mh.innerHTML=Object.values(je).map(s=>`
    <button type="button" class="mode-card ${s.id===ol?"selected":""}" data-mode="${s.id}">
      <span class="mode-card-top">
        <strong>${be(s.title)}</strong>
        <span class="mode-check">${pe("check")}</span>
      </span>
      <span class="mode-short">${be(s.short)}</span>
      <p>${be(s.description)}</p>
      <span class="mode-money">Старт: ${Wt(s.money)}</span>
    </button>
  `).join(""),mh.querySelectorAll(".mode-card").forEach(s=>{s.addEventListener("click",()=>{ol=s.dataset.mode,Pl()})})}function wx(s){const t=new Date(s||Date.now());if(Number.isNaN(t.getTime()))return"";const n=new Date;return t.toDateString()===n.toDateString()?"сегодня, "+t.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}):t.toLocaleDateString("ru-RU",{day:"numeric",month:"short"})+", "+t.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"})}const li=new Map;function Xs(){const s=$.listSaves();if(Ex.textContent=`${s.length} / 6`,!s.length){Hr.innerHTML=`
      <div class="save-empty">
        ${pe("home")}
        <span>Пока нет сохранённых городов.<br>Выберите режим, придумайте название и основайте первый город!</span>
      </div>`;return}Hr.innerHTML=s.map(t=>{const n=je[t.modeId]||je.challenge,i=li.get(t.id)===!0;return`
      <article class="save-card" data-save="${be(t.id)}">
        <div class="save-top">
          <span class="save-name">${be(t.name||"Мой город")}</span>
          <span class="save-mode ${be(n.id)}">${be(n.title)}</span>
        </div>
        <div class="save-meta">
          <span>Население: <b>${ds(t.population||0)}</b></span>
          <span>Бюджет: <b>${Wt(t.money??0)}</b></span>
          <span>Доход: <b>${Wt(t.income||0)}</b></span>
        </div>
        <div class="save-bottom">
          <span class="save-date">${be(wx(t.updatedAt))}</span>
          <span class="save-actions">
            <button type="button" class="btn small ghost light js-load" data-id="${be(t.id)}">${pe("arrow")}Открыть</button>
            <button type="button" class="btn small ${i?"":"ghost light"} ${i?"danger":""} js-delete" data-id="${be(t.id)}">${i?"Точно?":pe("trash")}</button>
          </span>
        </div>
      </article>`}).join(""),Hr.querySelectorAll(".js-load").forEach(t=>{t.addEventListener("click",()=>Ax(t.dataset.id))}),Hr.querySelectorAll(".js-delete").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.id;li.get(n)===!0?(li.delete(n),$.deleteSaveById(n),Xs(),Ms("Сохранение удалено","info")):(li.clear(),li.set(n,!0),Xs(),setTimeout(()=>{li.get(n)&&(li.delete(n),$.mode==="lobby"&&Xs())},3500))})})}function Ax(s){li.clear(),$.loadSavedGame(s)||(Ms("Не удалось загрузить город","error"),Xs())}At("#start-game-btn").addEventListener("click",()=>{const s=sl.value.trim();sl.value="",$.startNewGame(ol,s)});sl.addEventListener("keydown",s=>{s.key==="Enter"&&(s.preventDefault(),At("#start-game-btn").click())});At("#lobby-help-btn").addEventListener("click",()=>Dl(!1));const Rx={info:"info",success:"check",warn:"warning",error:"close",unlock:"bolt",budget:"coins"};function Ms(s,t="info",n=3200){if(!s)return;for(;ca.children.length>=4;)ca.firstElementChild.remove();const i=document.createElement("div");i.className=`toast ${t}`,i.innerHTML=`${pe(Rx[t]||"info")}<span>${be(s)}</span>`,ca.appendChild(i),setTimeout(()=>{i.classList.add("out"),setTimeout(()=>i.remove(),280)},n)}const mu=new Map,Ll=new Map;let al="";function Cx(){gh.innerHTML=cs.map(s=>{const t=Ie[s];return`
      <button type="button" class="b-card" data-type="${s}" data-cat="${t.category}" title="${be(t.name)} — ${be(t.desc)}">
        <span class="bc-ico">${pe(s)}</span>
        <span class="bc-main">
          <span class="bc-name">${be(t.short)}</span>
          <span class="bc-cost">${Wt(t.cost)}</span>
        </span>
      </button>`}).join(""),gh.querySelectorAll(".b-card").forEach(s=>{mu.set(s.dataset.type,s),s.addEventListener("click",()=>{const t=s.dataset.type,n=Ie[t];if(!$.isUnlocked(t)){Ms(`${n.name} откроется при населении ${n.unlockPop} жителей`,"warn");return}$.selectTool({kind:"building",type:t})})}),_h.innerHTML=du.map(s=>`
    <button type="button" class="t-card ${s.kind==="bus"?"bus-action":""}" data-kind="${s.kind}" title="${be(s.hint)}">
      <span class="tc-ico">${pe(s.icon)}</span>
      <span class="tc-text">
        <span class="tc-name">${be(s.name)}</span>
        <span class="tc-sub"></span>
      </span>
    </button>`).join(""),_h.querySelectorAll(".t-card").forEach(s=>{Ll.set(s.dataset.kind,s),s.addEventListener("click",()=>ll(s.dataset.kind))})}function ll(s){if(s==="bus"){if($.buyBus()){const n=Ll.get("bus");n.classList.remove("flash"),n.offsetWidth,n.classList.add("flash")}Qn();return}$.selectTool({kind:s})}function Px(s){switch(s){case"inspect":return"Инфо";case"road":return`от ${Wt(tr[2])}`;case"widen":return"до 4 полос";case"bridge":return`от ${Wt(Jn[2])}`;case"roundabout":return Wt(In);case"sign":return Wt(po);case"busstop":return Wt(ls);case"bus":return`${Wt(oo)} · ${$.getBusCount()}`;case"bulldoze":return"возврат 25–50%";default:return""}}function Qn(){const s=$.money,t=$.tool;for(const i of cs){const r=mu.get(i);if(!r)continue;const o=Ie[i],a=$.isUnlocked(i);r.classList.toggle("locked",!a),r.classList.toggle("unaffordable",a&&s<o.cost),r.classList.toggle("active",t.kind==="building"&&t.type===i);const l=r.querySelector(".bc-cost"),c=a?Wt(o.cost):`Нужно ${o.unlockPop} жит.`;l.textContent!==c&&(l.textContent=c),l.classList.toggle("lock",!a)}const n={road:tr[Math.max(2,$.roadLanes)],widen:90,bridge:Jn[Math.max(2,$.roadLanes)],roundabout:In,sign:po,busstop:ls,bus:oo};for(const i of du){const r=Ll.get(i.kind);if(!r)continue;r.classList.toggle("active",i.kind!=="bus"&&t.kind===i.kind),r.classList.toggle("unaffordable",i.kind!=="inspect"&&i.kind!=="bulldoze"&&i.kind!=="widen"&&n[i.kind]>s);const o=r.querySelector(".tc-sub"),a=Px(i.kind);o.textContent!==a&&(o.textContent=a)}Lx()}function Lx(s=!1){const t=$.tool,n=t.kind,i=$.getBusCount(),r=[n,t.type||"",$.roadLanes,$.signSpeed,$.rotation,$.busStops.length,i].join("|");if(!s&&r===al)return;al=r;let o="";if(n==="inspect"){wi.classList.add("hidden"),wi.innerHTML="";return}if(n==="road"||n==="widen"||n==="bridge"){const a=n==="widen"?ks:n==="bridge"?Jn:tr;o+='<span class="opt-label">Полос:</span>';for(const l of[2,3,4]){const c=n==="widen"&&l===2,h=a[l];o+=`<button type="button" class="opt-btn ${$.roadLanes===l?"active":""}" data-lanes="${l}" ${c?'disabled style="opacity:.4;cursor:not-allowed"':""}>
        ${l} пол. <span class="opt-cost">${n==="widen"?"до ":""}${Wt(h)}</span></button>`}o+=`<span class="opt-note">${n==="bridge"?"Только по реке":n==="widen"?"Кликните по дороге для расширения":"Кликните или проведите по клеткам"}</span>`}else if(n==="sign"){o+='<span class="opt-label">Ограничение:</span>';for(const a of ou)o+=`<button type="button" class="opt-btn ${$.signSpeed===a?"active":""}" data-sign="${a}">${a} км/ч</button>`;o+=`<span class="opt-note">Знак: <b>${Wt(po)}</b> · замена 50 ₽</span>`}else if(n==="building"){const a=Ie[t.type];o+=`<span class="opt-note"><b>${be(a.name)}</b> · ${Wt(a.cost)}${a.pop?` · +${a.pop} жителей`:a.jobs?` · ${a.jobs} рабочих мест`:""}</span>`,o+=`<button type="button" class="opt-btn" data-rotate="1">Повернуть <span class="opt-cost">${$.rotation*90}° · R</span></button>`}else n==="roundabout"?o+=`<span class="opt-note">Кольцевая развязка <b>3×3</b> · ${Wt(In)} · вокруг центральной клетки</span>`:n==="busstop"?o+=`<span class="opt-note">Остановок: <b>${$.busStops.length}/12</b> · автобусов: <b>${i}</b> · ${$.busStops.length<2?"нужно минимум 2 остановки":"маршрут работает"}</span>`:n==="bulldoze"&&(o+='<span class="opt-note">Снос дороги и зданий. Возврат: <b>25–50%</b> стоимости. Машины в здании должны уехать.</span>');wi.innerHTML=o,wi.classList.toggle("hidden",!o),wi.querySelectorAll("[data-lanes]").forEach(a=>{a.addEventListener("click",()=>{$.setRoadLanes(Number(a.dataset.lanes)),Qn()})}),wi.querySelectorAll("[data-sign]").forEach(a=>{a.addEventListener("click",()=>{$.setSignSpeed(Number(a.dataset.sign)),Qn()})}),wi.querySelectorAll("[data-rotate]").forEach(a=>{a.addEventListener("click",()=>{$.rotateTool(),Qn()})})}At("#dock-toggle").addEventListener("click",()=>{rl.classList.toggle("collapsed"),At("#dock-toggle").setAttribute("aria-label",rl.classList.contains("collapsed")?"Развернуть панель":"Свернуть панель")});function Il(s){if(s&&s.id,!s){Vr.classList.add("hidden"),Vr.innerHTML="";return}const t=Ie[s.type];if(!t){Il(null);return}const n=Math.floor(t.cost*.5),i=t.category==="home",r=s.connected;Vr.innerHTML=`
    <div class="inspect-head">
      <span class="inspect-icon">${pe(s.type)}</span>
      <div>
        <h3>${be(t.name)}</h3>
        <span class="inspect-sub">${i?"Жильё":t.category==="service"?"Услуги":"Экономика"} · клетка ${s.r}:${s.c}</span>
      </div>
      <button type="button" class="inspect-close" id="inspect-close-btn" aria-label="Закрыть">${pe("close")}</button>
    </div>
    <p class="inspect-desc">${be(t.desc)}</p>
    <div class="inspect-grid">
      ${i?`<div class="inspect-cell"><span>Жители</span><b>+${t.pop}</b></div>
        <div class="inspect-cell"><span>Машин</span><b>${t.cars}</b></div>`:`<div class="inspect-cell"><span>Рабочие места</span><b>${t.jobs}</b></div>
         <div class="inspect-cell"><span>Посетители</span><b>${$.hasVisitors(s.id)?"есть":"нет"}</b></div>`}
      <div class="inspect-cell"><span>Доход</span><b>+${Wt(t.income)} / 8 с</b></div>
      <div class="inspect-cell"><span>Подъезд</span><b class="${r?"ok":"bad"}">${r?"к дороге":"нет дороги"}</b></div>
    </div>
    <div class="inspect-actions">
      <button type="button" class="btn small danger" id="inspect-sell-btn">${pe("trash")}Снести · ${Wt(n)}</button>
    </div>`,Vr.classList.remove("hidden"),At("#inspect-close-btn").addEventListener("click",()=>{$.selectedBuildingId=null,$.emit("inspect",null)}),At("#inspect-sell-btn").addEventListener("click",()=>{$.sellSelectedBuilding()})}function Gi(){const s=$.paused||$.gameOver;Tx.classList.toggle("hidden",!($.paused&&!$.gameOver));const t=At("#btn-pause");t.innerHTML=pe(s&&!$.gameOver?"play":"pause"),t.classList.toggle("active",$.paused&&!$.gameOver),document.querySelectorAll(".speed-btn").forEach(n=>n.classList.toggle("active",Number(n.dataset.speed)===$.simSpeed&&!$.paused))}function go(){const s=Wt($.money);Ws.textContent!==s&&(Ws.textContent=s),At("#hud-income").textContent=`+${Wt($.income)}`,At("#hud-budget-timer").textContent=`через ${Kr(Math.max(0,il-$.cycleTimer))}`,At("#hud-pop").textContent=ds($.population);const t=Math.round($.flow),n=At("#hud-flow");n.textContent=`${t}%`,n.style.color=t>=60?"#8beac4":t>=35?"#ffcf85":"#ff8a8a",At("#hud-speed").textContent=`${Math.round($.avgSpeedKmh)} км/ч`;const i=!!je[$.modeId]?.endless,r=At("#hud-jam");if(r.style.display=i?"none":"",i)xh.classList.add("hidden"),r.classList.remove("danger","active");else{const o=Cl($.jamTimer,0,as),a=as-o,l=!!$.metrics?.jamPressure,c=l||o>as*.55;At("#hud-jam-left").textContent=Kr(a),At("#hud-jam-fill").style.width=`${o/as*100}%`,r.classList.toggle("active",o>.2||l),r.classList.toggle("danger",c),xh.classList.toggle("hidden",!(l&&!$.gameOver&&$.mode==="game")),At("#jam-warning-time").textContent=Kr(a)}Gi()}function Ix(){fu.classList.add("hidden"),pu.classList.remove("hidden"),rr.classList.add("hidden"),zi(!0),At("#hud-city-name").textContent=$.cityName;const s=je[$.modeId]||je.challenge,t=At("#hud-mode-badge");t.textContent=s.title,t.classList.toggle("sandbox",s.id==="sandbox"),Il(null),al="",Qn(),go(),rl.classList.remove("collapsed")}function gu(){pu.classList.add("hidden"),fu.classList.remove("hidden"),rr.classList.add("hidden"),zi(!0),dn.classList.add("hidden"),Pl(),Xs()}let Di=null;function zi(s=!1){sr.classList.add("hidden"),Jr.innerHTML="",Di!==null&&(!s&&$.mode==="game"&&!$.gameOver&&($.paused=Di),Di=null),s||Gi()}function _u(s,{wide:t=!1,pause:n=!0}={}){n&&$.mode==="game"&&Di===null&&(Di=$.paused,$.paused=!0),Jr.className=`modal-card card glass${t?" wide":""}`,Jr.innerHTML=s,sr.classList.remove("hidden"),Jr.querySelectorAll("[data-close-modal]").forEach(i=>i.addEventListener("click",()=>zi())),Gi()}function Dl(s=!0){const t=`
    <div class="modal-head">
      <h2>Как играть</h2>
      <button type="button" class="icon-btn" data-close-modal aria-label="Закрыть">${pe("close")}</button>
    </div>
    <div class="modal-body">
      <p>Вы — мэр растущего города. Стройте дороги, подключайте здания к сети и зарабатывайте налоги каждые 8 секунд. Жители ездят на машинах в магазины, на заводы и фермы — следите за потоком.</p>
      <div class="help-grid">
        <div class="help-box">
          <h3>Дороги и трафик</h3>
          <ul>
            <li>Дороги бывают на 2, 3 и 4 полосы — расширяйте узкие улицы.</li>
            <li>Мосты прокладываются через реку, кольцевая развязка занимает 3×3.</li>
            <li>Знаки 30/50/70 км/ч меняют скорость на клетке.</li>
            <li>Перекрёстки с 3+ подходами регулируются светофорами.</li>
          </ul>
        </div>
        <div class="help-box">
          <h3>Жильё и экономика</h3>
          <ul>
            <li>Домик → 2 этажа → 3 этажа → хрущёвка → сталинка → мегаполис.</li>
            <li>Новое жильё открывается с ростом населения.</li>
            <li>Магазины, заводы и фермы приносят доход, если стоят у дороги.</li>
            <li>Дом без подъезда не приносит доход и не имеет машин.</li>
          </ul>
        </div>
        <div class="help-box">
          <h3>Автобусы</h3>
          <ul>
            <li>Поставьте минимум 2 остановки на дорогах.</li>
            <li>Купите автобус — он поедет по кругу между остановками.</li>
            <li>Каждый автобус сокращает число поездок на машинах.</li>
          </ul>
        </div>
        <div class="help-box">
          <h3>Режимы</h3>
          <ul>
            <li><b>Испытание:</b> если движение стоит 5 минут подряд — поражение.</li>
            <li><b>Свободный режим:</b> без таймера и поражений.</li>
            <li>Город автоматически сохраняется; до 6 городов в лобби.</li>
          </ul>
        </div>
      </div>
      <div class="help-box">
        <h3>Управление</h3>
        <div class="keys-table">
          <kbd>ЛКМ</kbd><span>Построить / выбрать объект, провести дорогу</span>
          <kbd>ПКМ / зажать</kbd><span>Вращать камеру · <kbd>Shift</kbd> + перетаскивание — сдвиг</span>
          <kbd>Колесо</kbd><span>Приблизить / отдалить камеру</span>
          <kbd>W A S D</kbd><span>Перемещение по карте</span>
          <kbd>Q / E</kbd><span>Повернуть камеру</span>
          <kbd>R</kbd><span>Повернуть здание</span>
          <kbd>1–8</kbd><span>Быстрый выбор инструмента</span>
          <kbd>B</kbd><span>Купить автобус</span>
          <kbd>Пробел</kbd><span>Пауза</span>
          <kbd>Esc</kbd><span>Отменить инструмент / закрыть окно</span>
        </div>
        <p style="margin-top:8px">На телефоне: касание — постройка, перетаскивание — рисование дорог, два пальца — масштаб и поворот, кнопки справа — камера.</p>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn primary" data-close-modal>Понятно</button>
      </div>
    </div>`;_u(t,{wide:!0,pause:s})}function Dx(){if($.mode!=="game"||$.gameOver)return;const s=je[$.modeId]||je.challenge,t=`
    <div class="modal-head">
      <h2>Меню города</h2>
      <button type="button" class="icon-btn" data-close-modal aria-label="Закрыть">${pe("close")}</button>
    </div>
    <div class="modal-body">
      <div class="menu-summary">
        <div class="inspect-cell"><span>Город</span><b style="font-size:13px">${be($.cityName)}</b></div>
        <div class="inspect-cell"><span>Режим</span><b style="font-size:13px">${be(s.title)}</b></div>
        <div class="inspect-cell"><span>Бюджет</span><b style="font-size:13px">${Wt($.money)}</b></div>
        <div class="inspect-cell"><span>Население</span><b style="font-size:13px">${ds($.population)}</b></div>
        <div class="inspect-cell"><span>Доход</span><b style="font-size:13px">+${Wt($.income)}</b></div>
        <div class="inspect-cell"><span>Поток</span><b style="font-size:13px">${Math.round($.flow)}%</b></div>
      </div>
      <p class="muted">Игра автоматически сохраняется. При выходе прогресс также будет записан.</p>
      <div class="modal-actions">
        <button type="button" class="btn primary" data-close-modal>${pe("play")}Продолжить игру</button>
        <button type="button" class="btn ghost light" id="menu-save">${pe("save")}Сохранить сейчас</button>
        <button type="button" class="btn ghost light" id="menu-help">${pe("info")}Как играть</button>
        <button type="button" class="btn ghost light" id="menu-restart">${pe("restart")}Начать город заново</button>
        <button type="button" class="btn danger" id="menu-exit">${pe("exit")}Сохранить и выйти в лобби</button>
      </div>
    </div>`;_u(t,{pause:!0}),At("#menu-save").addEventListener("click",()=>{$.saveNow(),Ms("Город сохранён","success")}),At("#menu-help").addEventListener("click",()=>Dl(!0)),At("#menu-restart").addEventListener("click",()=>{Di=null,zi(!0),$.restartGame()}),At("#menu-exit").addEventListener("click",()=>{Di=null,zi(!0),$.exitToLobby()})}At("#btn-help").addEventListener("click",()=>Dl(!0));At("#btn-menu").addEventListener("click",()=>Dx());At("#modal-backdrop").addEventListener("click",()=>zi());At("#btn-pause").addEventListener("click",()=>{$.mode!=="game"||$.gameOver||($.paused=!$.paused,Gi())});document.querySelectorAll(".speed-btn").forEach(s=>{s.addEventListener("click",()=>{$.mode!=="game"||$.gameOver||($.simSpeed=Number(s.dataset.speed),$.paused=!1,Gi())})});At("#gameover-retry").addEventListener("click",()=>{rr.classList.add("hidden"),$.restartGame()});At("#gameover-lobby").addEventListener("click",()=>{rr.classList.add("hidden"),$.exitToLobby()});$.listeners={enterLobby(){gu()},enterGame(){Ix()},notify(s){s&&Ms(s.text,s.kind||"info")},toolChanged(){Qn()},inspect(s){Il(s)},stateChanged(){Qn(),$.mode==="game"&&go()},budget({income:s}){$.mode==="game"&&(Ws.classList.remove("pulse"),Ws.offsetWidth,Ws.classList.add("pulse"),s>0&&Ms(`+${Wt(s)} налогов за 8 секунд`,"budget",2e3))},hover(s){if(!s||!s.ev||$.mode!=="game"||$.gameOver){dn.classList.add("hidden");return}if(Ul==="touch"){dn.classList.add("hidden");return}const t=s.ev;if(!t.title){dn.classList.add("hidden");return}dn.className=`hover-tip ${t.ok?"ok":"bad"}`,dn.innerHTML=`
      <div class="ht-title">${be(t.title)}</div>
      ${t.meta?`<div class="ht-meta">${be(t.meta)}</div>`:""}
      ${t.reason?`<div class="ht-reason">${be(t.reason)}</div>`:""}`,dn.classList.remove("hidden");const n=s.screen||{x:0,y:0},i=dn.getBoundingClientRect();let r=n.x+16,o=n.y+18;r+i.width>window.innerWidth-8&&(r=n.x-i.width-14),o+i.height>window.innerHeight-8&&(o=n.y-i.height-14),dn.style.left=`${Math.max(6,r)}px`,dn.style.top=`${Math.max(6,o)}px`},gameover(s){Ux(s),rr.classList.remove("hidden"),Gi()}};function Ux(s){const t=s?.stats||{},n=[["Город",s?.cityName||$.cityName],["Население",ds(s?.population??$.population)],["Бюджет",Wt(s?.money??$.money)],["Время в игре",Kr(t.playTime??0)],["Поездок",ds(t.trips??0)],["Построено зданий",ds(t.buildingsBuilt??0)]];At("#gameover-stats").innerHTML=n.map(([i,r])=>`
    <div class="inspect-cell"><span>${be(i)}</span><b>${be(r)}</b></div>`).join("")}const pn=new Map;let Gt=null,$e=null,Ul="mouse";function Gs(s,t){const n=Te.camGoal.yaw,i=Te.camGoal.dist,r=Te.camera.fov*Math.PI/180,o=2*i*Math.tan(r/2)/Math.max(320,window.innerHeight),a=Math.cos(n),l=Math.sin(n);Te.panWorld((-s*a+t*l)*o,(s*l+t*a)*o)}function Ui(s,t){Ul==="mouse"&&$.setHoverFromClient(s,t)}function Nx(){Gt?.mode==="tool"&&$.endDrag(),Gt=null,on.classList.remove("cursor-grabbing")}function Fx(){const s=[...pn.values()];if(s.length<2)return;const[t,n]=s;$e={dist:Math.max(1,Math.hypot(n.x-t.x,n.y-t.y)),angle:Math.atan2(n.y-t.y,n.x-t.x),midX:(t.x+n.x)/2,midY:(t.y+n.y)/2},$.clearHover()}function Ox(s){if($.mode!=="game"||$.gameOver||s.pointerType==="mouse"&&s.button>2||(Ul=s.pointerType||"mouse",sr.classList.contains("hidden")===!1))return;s.preventDefault();try{on.setPointerCapture(s.pointerId)}catch{}if(pn.set(s.pointerId,{x:s.clientX,y:s.clientY}),pn.size===2){Nx(),Fx();return}if(pn.size>2)return;const t=s.clientX,n=s.clientY;if(s.pointerType==="mouse"){const r=s.button===2||s.button===0&&s.altKey&&!s.shiftKey,o=s.button===1||s.button===0&&(s.shiftKey||s.altKey)&&!r;if(r||o){Gt={mode:r?"rotate":"pan",id:s.pointerId,lastX:t,lastY:n,startX:t,startY:n,moved:!1},on.classList.add("cursor-grabbing"),dn.classList.add("hidden");return}}const i=$.tool.kind;$.isDragTool(i)?(Gt={mode:"tool",id:s.pointerId,startX:t,startY:n,lastX:t,lastY:n},on.classList.add("cursor-grabbing"),$.beginPrimaryAt(t,n)):i==="inspect"?Gt={mode:"panCandidate",id:s.pointerId,startX:t,startY:n,lastX:t,lastY:n,moved:!1}:Gt={mode:"tap",id:s.pointerId,startX:t,startY:n,lastX:t,lastY:n,moved:!1}}function Bx(s){if(pn.has(s.pointerId)&&pn.set(s.pointerId,{x:s.clientX,y:s.clientY}),$e){if(pn.size>=2){const t=[...pn.values()],[n,i]=t,r=Math.max(1,Math.hypot(i.x-n.x,i.y-n.y)),o=Math.atan2(i.y-n.y,i.x-n.x),a=(n.x+i.x)/2,l=(n.y+i.y)/2,c=-Math.log(r/$e.dist)*1.1;Math.abs(c)>1e-4&&Te.zoomBy(Cl(c,-.2,.2)),Gs(a-$e.midX,l-$e.midY);let h=o-$e.angle;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;Math.abs(h)>.004&&Te.rotateBy(h,0),$e.dist=r,$e.angle=o,$e.midX=a,$e.midY=l}return}if(!Gt||Gt.id!==s.pointerId){$.mode==="game"&&s.pointerType==="mouse"&&$.gameOver===!1&&$.setHoverFromClient(s.clientX,s.clientY);return}if(Gt.mode==="tool"){$.continuePrimaryAt(s.clientX,s.clientY);return}if(Gt.mode==="rotate"){const t=s.clientX-Gt.lastX,n=s.clientY-Gt.lastY;Gt.lastX=s.clientX,Gt.lastY=s.clientY,(t||n)&&(Te.rotateBy(t*.007,n*.005),Gt.moved=!0,Ui(s.clientX,s.clientY));return}if(Gt.mode==="pan"){const t=s.clientX-Gt.lastX,n=s.clientY-Gt.lastY;Gt.lastX=s.clientX,Gt.lastY=s.clientY,(t||n)&&(Gs(t,n),Gt.moved=!0,Ui(s.clientX,s.clientY));return}if(!Gt.moved)Math.hypot(s.clientX-Gt.startX,s.clientY-Gt.startY)>7&&(Gt.moved=!0,Gt.lastX=Gt.startX,Gt.lastY=Gt.startY,dn.classList.add("hidden"),$.clearHover(),Gs(s.clientX-Gt.lastX,s.clientY-Gt.lastY),Gt.lastX=s.clientX,Gt.lastY=s.clientY,on.classList.add("cursor-grabbing"));else{const t=s.clientX-Gt.lastX,n=s.clientY-Gt.lastY;Gt.lastX=s.clientX,Gt.lastY=s.clientY,Gs(t,n),Ui(s.clientX,s.clientY)}}function zx(s){if(pn.delete(s.pointerId),$e){pn.size<2&&($e=null,Gt=null,on.classList.remove("cursor-grabbing"));return}if(!Gt||Gt.id!==s.pointerId)return;const t=Gt;Gt=null,on.classList.remove("cursor-grabbing"),t.mode==="tool"?($.endDrag(),Ui(s.clientX,s.clientY)):t.mode==="panCandidate"||t.mode==="tap"?t.moved?Ui(s.clientX,s.clientY):$.beginPrimaryAt(s.clientX,s.clientY):(t.mode==="pan"||t.mode==="rotate")&&Ui(s.clientX,s.clientY)}function kx(s){if(pn.delete(s.pointerId),$e){pn.size<2&&($e=null,Gt=null);return}Gt&&Gt.id===s.pointerId&&(Gt.mode==="tool"&&$.endDrag(),Gt=null),on.classList.remove("cursor-grabbing")}on.addEventListener("pointerdown",Ox);window.addEventListener("pointermove",Bx);window.addEventListener("pointerup",zx);window.addEventListener("pointercancel",kx);on.addEventListener("contextmenu",s=>s.preventDefault());on.addEventListener("pointerleave",()=>{!Gt&&!$e&&$.mode==="game"&&$.clearHover()});on.addEventListener("wheel",s=>{if($.mode!=="game"||$.gameOver||!sr.classList.contains("hidden"))return;s.preventDefault();const t=Cl(s.deltaY*(s.deltaMode===1?.05:.0011),-.22,.22);Te.zoomBy(t),Ui(s.clientX,s.clientY)},{passive:!1});At("#camera-controls").addEventListener("click",s=>{const t=s.target.closest("[data-cam]");if(!t||$.mode!=="game")return;const n=t.dataset.cam;n==="rotl"?Te.rotateBy(-.45,0):n==="rotr"?Te.rotateBy(.45,0):n==="zoomin"?Te.zoomBy(-.2):n==="zoomout"?Te.zoomBy(.2):n==="center"&&(Te.rotateBy(0,0),Te.focusCell(19,19,118),Te.camGoal.yaw=.42,Te.camGoal.pitch=.79,$.clearHover())});const Fe=new Set;function Gx(s){if(!s)return!1;const t=s.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||s.isContentEditable}window.addEventListener("keydown",s=>{if(Gx(s.target)){s.code==="Escape"&&s.target.blur();return}if($.mode!=="game")return;if(!sr.classList.contains("hidden")){s.code==="Escape"&&(s.preventDefault(),zi());return}if($.gameOver)return;const t={Digit1:"inspect",Digit2:"road",Digit3:"widen",Digit4:"bridge",Digit5:"roundabout",Digit6:"sign",Digit7:"busstop",Digit8:"bulldoze"};if(t[s.code]){s.preventDefault(),ll(t[s.code]);return}if(s.code==="Space"){s.preventDefault(),$.mode==="game"&&($.paused=!$.paused,Gi());return}if(s.code==="Escape"){if(s.preventDefault(),$.cancelTool())return;$.selectedBuildingId!=null&&($.selectedBuildingId=null,$.emit("inspect",null));return}if(s.code==="KeyR"){$.rotateTool(),Qn();return}if(s.code==="KeyB"){ll("bus");return}["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Equal","Minus","NumpadAdd","NumpadSubtract"].includes(s.code)&&(s.preventDefault(),Fe.add(s.code))});window.addEventListener("keyup",s=>{Fe.delete(s.code)});window.addEventListener("blur",()=>Fe.clear());function Hx(s){if($.mode!=="game"||Fe.size===0)return;const t=e.shiftKey?900:520;let n=0,i=0;(Fe.has("KeyA")||Fe.has("ArrowLeft"))&&(n+=t*s),(Fe.has("KeyD")||Fe.has("ArrowRight"))&&(n-=t*s),(Fe.has("KeyW")||Fe.has("ArrowUp"))&&(i+=t*s),(Fe.has("KeyS")||Fe.has("ArrowDown"))&&(i-=t*s),(n||i)&&Gs(n,i),Fe.has("KeyQ")&&Te.rotateBy(1.1*s,0),Fe.has("KeyE")&&Te.rotateBy(-1.1*s,0);const r=Te.camGoal.dist/112;(Fe.has("Equal")||Fe.has("NumpadAdd"))&&Te.zoomBy(-.7*s*r),(Fe.has("Minus")||Fe.has("NumpadSubtract"))&&Te.zoomBy(.7*s*r)}let vh=performance.now(),Mh=0;function xu(s){const t=Math.min((s-vh)/1e3,.05);vh=s;const n=s/1e3;try{Hx(t),$.update(t,n),Te.render(t,n)}catch(i){console.error("frame error",i)}s-Mh>100&&(Mh=s,$.mode==="game"&&go()),requestAnimationFrame(xu)}Cx();Pl();gu();requestAnimationFrame(xu);window.__megapolis.refreshHud=()=>{Qn(),go()};
