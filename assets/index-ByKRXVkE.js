(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const tl="180",nd=0,Tl=1,id=2,Yc=1,qc=2,jn=3,vi=0,sn=1,Dn=2,pi=0,zi=1,Fi=2,Al=3,Rl=4,sd=5,Li=100,rd=101,ad=102,od=103,ld=104,cd=200,hd=201,dd=202,ud=203,ro=204,ao=205,fd=206,pd=207,md=208,gd=209,xd=210,_d=211,vd=212,yd=213,Md=214,oo=0,lo=1,co=2,ms=3,ho=4,uo=5,fo=6,po=7,$c=0,Sd=1,wd=2,mi=0,bd=1,Ed=2,Td=3,Kc=4,Ad=5,Rd=6,Cd=7,Zc=300,gs=301,xs=302,mo=303,go=304,pa=306,ta=1e3,Ui=1001,xo=1002,gn=1003,Pd=1004,mr=1005,Fn=1006,Sa=1007,Ni=1008,Hn=1009,Jc=1010,jc=1011,tr=1012,nl=1013,ki=1014,kn=1015,hr=1016,il=1017,sl=1018,nr=1020,Qc=35902,eh=35899,th=1021,nh=1022,In=1023,ir=1026,sr=1027,rl=1028,al=1029,ih=1030,ol=1031,ll=1033,$r=33776,Kr=33777,Zr=33778,Jr=33779,_o=35840,vo=35841,yo=35842,Mo=35843,So=36196,wo=37492,bo=37496,Eo=37808,To=37809,Ao=37810,Ro=37811,Co=37812,Po=37813,Do=37814,Lo=37815,Io=37816,Uo=37817,No=37818,zo=37819,Fo=37820,ko=37821,Oo=36492,Bo=36494,Ho=36495,Vo=36283,Go=36284,Wo=36285,Xo=36286,Dd=3200,Ld=3201,sh=0,Id=1,ui="",ln="srgb",_s="srgb-linear",na="linear",Mt="srgb",qi=7680,Cl=519,Ud=512,Nd=513,zd=514,rh=515,Fd=516,kd=517,Od=518,Bd=519,Yo=35044,Ks=35048,Pl="300 es",On=2e3,ia=2001;class bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wa=Math.PI/180,sa=180/Math.PI;function Qn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Hd(i,e){return(i%e+e)%e}function ba(i,e,t){return(1-t)*i+t*e}function Nn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Me{constructor(e=0,t=0){Me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ii{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==u||c!==f||h!==g){let m=1-o;const p=l*u+c*f+h*g+d*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const D=Math.sqrt(y),A=Math.atan2(D,p*v);m=Math.sin(m*A)/D,o=Math.sin(o*A)/D}const _=o*v;if(l=l*m+u*_,c=c*m+f*_,h=h*m+g*_,d=d*m+x*_,m===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=D,c*=D,h*=D,d*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ea.copy(this).projectOnVector(e),this.sub(Ea)}reflect(e){return this.sub(Ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ea=new F,Dl=new ii;class rt{constructor(e,t,n,s,r,a,o,l,c){rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],D=s[2],A=s[5],R=s[8];return r[0]=a*x+o*v+l*D,r[3]=a*m+o*y+l*A,r[6]=a*p+o*_+l*R,r[1]=c*x+h*v+d*D,r[4]=c*m+h*y+d*A,r[7]=c*p+h*_+d*R,r[2]=u*x+f*v+g*D,r[5]=u*m+f*y+g*A,r[8]=u*p+f*_+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ta.makeScale(e,t)),this}rotate(e){return this.premultiply(Ta.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ta=new rt;function ah(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vd(){const i=ra("canvas");return i.style.display="block",i}const Ll={};function rr(i){i in Ll||(Ll[i]=!0,console.warn(i))}function Gd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Il=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){const i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:e,whitePoint:n,transfer:na,toXYZ:Il,fromXYZ:Ul,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Il,fromXYZ:Ul,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}const gt=Wd();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $i;class Xd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=ra("canvas")),$i.width=e.width,$i.height=e.height;const s=$i.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ra("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yd=0;class cl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Aa(s[a].image)):r.push(Aa(s[a]))}else r=Aa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qd=0;const Ra=new F;class jt extends bs{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,n=Ui,s=Ui,r=Fn,a=Ni,o=In,l=Hn,c=jt.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Qn(),this.name="",this.source=new cl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ra).x}get height(){return this.source.getSize(Ra).y}get depth(){return this.source.getSize(Ra).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ta:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ta:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Zc;jt.DEFAULT_ANISOTROPY=1;class Pt{constructor(e=0,t=0,n=0,s=1){Pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,D=(p+1)/2,A=(h+u)/4,R=(d+x)/4,L=(g+m)/4;return y>_&&y>D?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=L/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=L/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $d extends bs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new jt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new cl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends $d{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class oh extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kd extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(e.matrixWorld),this.union(gr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Is),xr.subVectors(this.max,Is),Ki.subVectors(e.a,Is),Zi.subVectors(e.b,Is),Ji.subVectors(e.c,Is),ai.subVectors(Zi,Ki),oi.subVectors(Ji,Zi),wi.subVectors(Ki,Ji);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-wi.z,wi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,wi.z,0,-wi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-wi.y,wi.x,0];return!Ca(t,Ki,Zi,Ji,xr)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,Ki,Zi,Ji,xr))?!1:(_r.crossVectors(ai,oi),t=[_r.x,_r.y,_r.z],Ca(t,Ki,Zi,Ji,xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yn=[new F,new F,new F,new F,new F,new F,new F,new F],An=new F,gr=new Gi,Ki=new F,Zi=new F,Ji=new F,ai=new F,oi=new F,wi=new F,Is=new F,xr=new F,_r=new F,bi=new F;function Ca(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bi.fromArray(i,r);const o=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),l=e.dot(bi),c=t.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Zd=new Gi,Us=new F,Pa=new F;class Es{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);const t=Us.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(Pa)),this.expandByPoint(Us.copy(e.center).sub(Pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const qn=new F,Da=new F,vr=new F,li=new F,La=new F,yr=new F,Ia=new F;class lh{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Da.copy(e).add(t).multiplyScalar(.5),vr.copy(t).sub(e).normalize(),li.copy(this.origin).sub(Da);const r=e.distanceTo(t)*.5,a=-this.direction.dot(vr),o=li.dot(this.direction),l=-li.dot(vr),c=li.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Da).addScaledVector(vr,u),f}intersectSphere(e,t){qn.subVectors(e.center,this.origin);const n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){La.subVectors(t,e),yr.subVectors(n,e),Ia.crossVectors(La,yr);let a=this.direction.dot(Ia),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;li.subVectors(this.origin,e);const l=o*this.direction.dot(yr.crossVectors(li,yr));if(l<0)return null;const c=o*this.direction.dot(La.cross(li));if(c<0||l+c>a)return null;const h=-o*li.dot(Ia);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,x,m){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,x,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),a=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){const u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,jd)}lookAt(e,t,n){const s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ci.crossVectors(n,fn),ci.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ci.crossVectors(n,fn)),ci.normalize(),Mr.crossVectors(fn,ci),s[0]=ci.x,s[4]=Mr.x,s[8]=fn.x,s[1]=ci.y,s[5]=Mr.y,s[9]=fn.y,s[2]=ci.z,s[6]=Mr.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],D=n[15],A=s[0],R=s[4],L=s[8],S=s[12],w=s[1],I=s[5],H=s[9],$=s[13],z=s[2],W=s[6],O=s[10],Q=s[14],K=s[3],_e=s[7],Pe=s[11],Ee=s[15];return r[0]=a*A+o*w+l*z+c*K,r[4]=a*R+o*I+l*W+c*_e,r[8]=a*L+o*H+l*O+c*Pe,r[12]=a*S+o*$+l*Q+c*Ee,r[1]=h*A+d*w+u*z+f*K,r[5]=h*R+d*I+u*W+f*_e,r[9]=h*L+d*H+u*O+f*Pe,r[13]=h*S+d*$+u*Q+f*Ee,r[2]=g*A+x*w+m*z+p*K,r[6]=g*R+x*I+m*W+p*_e,r[10]=g*L+x*H+m*O+p*Pe,r[14]=g*S+x*$+m*Q+p*Ee,r[3]=v*A+y*w+_*z+D*K,r[7]=v*R+y*I+_*W+D*_e,r[11]=v*L+y*H+_*O+D*Pe,r[15]=v*S+y*$+_*Q+D*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*o*u+n*c*u+s*o*f-n*l*f)+x*(+t*l*f-t*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+m*(+t*c*d-t*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-t*l*d+t*o*u+s*a*d-n*a*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=d*m*c-x*u*c+x*l*f-o*m*f-d*l*p+o*u*p,y=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,_=h*x*c-g*d*c+g*o*f-a*x*f-h*o*p+a*d*p,D=g*d*l-h*x*l-g*o*u+a*x*u+h*o*m-a*d*m,A=t*v+n*y+s*_+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=v*R,e[1]=(x*u*r-d*m*r-x*s*f+n*m*f+d*s*p-n*u*p)*R,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*R,e[3]=(d*l*r-o*u*r-d*s*c+n*u*c+o*s*f-n*l*f)*R,e[4]=y*R,e[5]=(h*m*r-g*u*r+g*s*f-t*m*f-h*s*p+t*u*p)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*R,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*f+t*l*f)*R,e[8]=_*R,e[9]=(g*d*r-h*x*r-g*n*f+t*x*f+h*n*p-t*d*p)*R,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*p+t*o*p)*R,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*f-t*o*f)*R,e[12]=D*R,e[13]=(h*x*s-g*d*s+g*n*u-t*x*u-h*n*m+t*d*m)*R,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*m-t*o*m)*R,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*u+t*o*u)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,x=a*h,m=a*d,p=o*d,v=l*c,y=l*h,_=l*d,D=n.x,A=n.y,R=n.z;return s[0]=(1-(x+p))*D,s[1]=(f+_)*D,s[2]=(g-y)*D,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(u+p))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+y)*R,s[9]=(m-v)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ji.set(s[0],s[1],s[2]).length();const a=ji.set(s[4],s[5],s[6]).length(),o=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);const c=1/r,h=1/a,d=1/o;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=d,Rn.elements[9]*=d,Rn.elements[10]*=d,t.setFromRotationMatrix(Rn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=On,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===On)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ia)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=On,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===On)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ia)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ji=new F,Rn=new yt,Jd=new F(0,0,0),jd=new F(1,1,1),ci=new F,Mr=new F,fn=new F,Nl=new yt,zl=new ii;class En{constructor(e=0,t=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zl.setFromEuler(this),this.setFromQuaternion(zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qd=0;const Fl=new F,Qi=new ii,$n=new yt,Sr=new F,Ns=new F,eu=new F,tu=new ii,kl=new F(1,0,0),Ol=new F(0,1,0),Bl=new F(0,0,1),Hl={type:"added"},nu={type:"removed"},es={type:"childadded",child:null},Ua={type:"childremoved",child:null};class wt extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new F,t=new En,n=new ii,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new rt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(kl,e)}rotateY(e){return this.rotateOnAxis(Ol,e)}rotateZ(e){return this.rotateOnAxis(Bl,e)}translateOnAxis(e,t){return Fl.copy(e).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kl,e)}translateY(e){return this.translateOnAxis(Ol,e)}translateZ(e){return this.translateOnAxis(Bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ns,Sr,this.up):$n.lookAt(Sr,Ns,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix($n),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hl),es.child=e,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nu),Ua.child=e,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hl),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,eu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,tu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}wt.DEFAULT_UP=new F(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new F,Kn=new F,Na=new F,Zn=new F,ts=new F,ns=new F,Vl=new F,za=new F,Fa=new F,ka=new F,Oa=new Pt,Ba=new Pt,Ha=new Pt;class bn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),Kn.subVectors(n,t),Na.subVectors(e,t);const a=Cn.dot(Cn),o=Cn.dot(Kn),l=Cn.dot(Na),c=Kn.dot(Kn),h=Kn.dot(Na),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Oa.setScalar(0),Ba.setScalar(0),Ha.setScalar(0),Oa.fromBufferAttribute(e,t),Ba.fromBufferAttribute(e,n),Ha.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oa,r.x),a.addScaledVector(Ba,r.y),a.addScaledVector(Ha,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),Kn.subVectors(e,t),Cn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Cn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ts.subVectors(s,n),ns.subVectors(r,n),za.subVectors(e,n);const l=ts.dot(za),c=ns.dot(za);if(l<=0&&c<=0)return t.copy(n);Fa.subVectors(e,s);const h=ts.dot(Fa),d=ns.dot(Fa);if(h>=0&&d<=h)return t.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ts,a);ka.subVectors(e,r);const f=ts.dot(ka),g=ns.dot(ka);if(g>=0&&f<=g)return t.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ns,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Vl.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Vl,o);const p=1/(m+x+u);return a=x*p,o=u*p,t.copy(n).addScaledVector(ts,a).addScaledVector(ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Va(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Hd(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Va(a,r,e+1/3),this.g=Va(a,r,e),this.b=Va(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){const n=hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return gt.workingToColorSpace($t.copy(this),e),Math.round(ct($t.r*255,0,255))*65536+Math.round(ct($t.g*255,0,255))*256+Math.round(ct($t.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace($t.copy(this),t);const n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=ln){gt.workingToColorSpace($t.copy(this),e);const t=$t.r,n=$t.g,s=$t.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(wr);const n=ba(hi.h,wr.h,t),s=ba(hi.s,wr.s,t),r=ba(hi.l,wr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new Je;Je.NAMES=hh;let iu=0;class Wi extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=zi,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=ao,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ro&&(n.blendSrc=this.blendSrc),this.blendDst!==ao&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ni extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lt=new F,br=new Me;let su=0;class Dt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:su++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yo,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yo&&(e.usage=this.usage),e}}class dh extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class uh extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Tt extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ru=0;const Mn=new yt,Ga=new wt,is=new F,pn=new Gi,zs=new Gi,Ot=new F;class zt extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ah(e)?uh:dh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Ga.lookAt(e),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(pn.min,zs.min),pn.expandByPoint(Ot),Ot.addVectors(pn.max,zs.max),pn.expandByPoint(Ot)):(pn.expandByPoint(zs.min),pn.expandByPoint(zs.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(e,c),Ot.add(is)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new F,l[L]=new F;const c=new F,h=new F,d=new F,u=new Me,f=new Me,g=new Me,x=new F,m=new F;function p(L,S,w){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,w),u.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[L].add(x),o[S].add(x),o[w].add(x),l[L].add(m),l[S].add(m),l[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,S=v.length;L<S;++L){const w=v[L],I=w.start,H=w.count;for(let $=I,z=I+H;$<z;$+=3)p(e.getX($+0),e.getX($+1),e.getX($+2))}const y=new F,_=new F,D=new F,A=new F;function R(L){D.fromBufferAttribute(s,L),A.copy(D);const S=o[L];y.copy(S),y.sub(D.multiplyScalar(D.dot(S))).normalize(),_.crossVectors(A,S);const I=_.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,I)}for(let L=0,S=v.length;L<S;++L){const w=v[L],I=w.start,H=w.count;for(let $=I,z=I+H;$<z;$+=3)R(e.getX($+0)),R(e.getX($+1)),R(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Dt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gl=new yt,Ei=new lh,Er=new Es,Wl=new F,Tr=new F,Ar=new F,Rr=new F,Wa=new F,Cr=new F,Xl=new F,Pr=new F;class bt extends wt{constructor(e=new zt,t=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Wa.fromBufferAttribute(d,e),a?Cr.addScaledVector(Wa,h):Cr.addScaledVector(Wa.sub(t),h))}t.add(Cr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(Er.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Er,Wl)===null||Ei.origin.distanceToSquared(Wl)>(e.far-e.near)**2))&&(Gl.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(Gl),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,D=y;_<D;_+=3){const A=o.getX(_),R=o.getX(_+1),L=o.getX(_+2);s=Dr(this,p,e,n,c,h,d,A,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const v=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=Dr(this,a,e,n,c,h,d,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,D=y;_<D;_+=3){const A=_,R=_+1,L=_+2;s=Dr(this,p,e,n,c,h,d,A,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const v=m,y=m+1,_=m+2;s=Dr(this,a,e,n,c,h,d,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function au(i,e,t,n,s,r,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===vi,o),l===null)return null;Pr.copy(o),Pr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Pr);return c<t.near||c>t.far?null:{distance:c,point:Pr.clone(),object:i}}function Dr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Tr),i.getVertexPosition(l,Ar),i.getVertexPosition(c,Rr);const h=au(i,e,t,n,Tr,Ar,Rr,Xl);if(h){const d=new F;bn.getBarycoord(Xl,Tr,Ar,Rr,d),s&&(h.uv=bn.getInterpolatedAttribute(s,o,l,c,d,new Me)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,l,c,d,new Me)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new F,materialIndex:0};bn.getNormal(Tr,Ar,Rr,u.normal),h.face=u,h.barycoord=d}return h}class yi extends zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(d,2));function g(x,m,p,v,y,_,D,A,R,L,S){const w=_/R,I=D/L,H=_/2,$=D/2,z=A/2,W=R+1,O=L+1;let Q=0,K=0;const _e=new F;for(let Pe=0;Pe<O;Pe++){const Ee=Pe*I-$;for(let et=0;et<W;et++){const lt=et*w-H;_e[x]=lt*v,_e[m]=Ee*y,_e[p]=z,c.push(_e.x,_e.y,_e.z),_e[x]=0,_e[m]=0,_e[p]=A>0?1:-1,h.push(_e.x,_e.y,_e.z),d.push(et/R),d.push(1-Pe/L),Q+=1}}for(let Pe=0;Pe<L;Pe++)for(let Ee=0;Ee<R;Ee++){const et=u+Ee+W*Pe,lt=u+Ee+W*(Pe+1),ut=u+(Ee+1)+W*(Pe+1),ht=u+(Ee+1)+W*Pe;l.push(et,lt,ht),l.push(lt,ut,ht),K+=6}o.addGroup(f,K,S),f+=K,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function tn(i){const e={};for(let t=0;t<i.length;t++){const n=vs(i[t]);for(const s in n)e[s]=n[s]}return e}function ou(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const lu={clone:vs,merge:tn};var cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vn extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cu,this.fragmentShader=hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=ou(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ph extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new F,Yl=new Me,ql=new Me;class mn extends ph{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,Yl,ql),t.subVectors(ql,Yl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ss=-90,rs=1;class du extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(ss,rs,e,t);s.layers=this.layers,this.add(s);const r=new mn(ss,rs,e,t);r.layers=this.layers,this.add(r);const a=new mn(ss,rs,e,t);a.layers=this.layers,this.add(a);const o=new mn(ss,rs,e,t);o.layers=this.layers,this.add(o);const l=new mn(ss,rs,e,t);l.layers=this.layers,this.add(l);const c=new mn(ss,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class mh extends jt{constructor(e=[],t=gs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uu extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yi(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:pi});r.uniforms.tEquirect.value=t;const a=new bt(s,r),o=t.minFilter;return t.minFilter===Ni&&(t.minFilter=Fn),new du(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Et extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fu={type:"move"};class Xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class hl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new hl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class pu extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yo,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new F;class aa{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new aa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class dl extends Wi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let as;const Fs=new F,os=new F,ls=new F,cs=new Me,ks=new Me,gh=new yt,Lr=new F,Os=new F,Ir=new F,$l=new Me,Ya=new Me,Kl=new Me;class xh extends wt{constructor(e=new dl){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new zt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mu(t,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new aa(n,3,0,!1)),as.setAttribute("uv",new aa(n,2,3,!1))}this.geometry=as,this.material=e,this.center=new Me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),gh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ur(Lr.set(-.5,-.5,0),ls,a,os,s,r),Ur(Os.set(.5,-.5,0),ls,a,os,s,r),Ur(Ir.set(.5,.5,0),ls,a,os,s,r),$l.set(0,0),Ya.set(1,0),Kl.set(1,1);let o=e.ray.intersectTriangle(Lr,Os,Ir,!1,Fs);if(o===null&&(Ur(Os.set(-.5,.5,0),ls,a,os,s,r),Ya.set(0,1),o=e.ray.intersectTriangle(Lr,Ir,Os,!1,Fs),o===null))return;const l=e.ray.origin.distanceTo(Fs);l<e.near||l>e.far||t.push({distance:l,point:Fs.clone(),uv:bn.getInterpolation(Fs,Lr,Os,Ir,$l,Ya,Kl,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ur(i,e,t,n,s,r){cs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ks.x=r*cs.x-s*cs.y,ks.y=s*cs.x+r*cs.y):ks.copy(cs),i.copy(e),i.x+=ks.x,i.y+=ks.y,i.applyMatrix4(gh)}class gu extends jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=gn,h=gn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zl extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const hs=new yt,Jl=new yt,Nr=[],jl=new Gi,xu=new yt,Bs=new bt,Hs=new Es;class Ln extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),jl.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(jl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Hs.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),e.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),Jl.multiplyMatrices(n,hs),Bs.matrixWorld=Jl,Bs.raycast(e,Nr);for(let a=0,o=Nr.length;a<o;a++){const l=Nr[a];l.instanceId=r,l.object=this,t.push(l)}Nr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gu(new Float32Array(s*this.count),s,this.count,rl,kn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qa=new F,_u=new F,vu=new rt;class Pi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=qa.subVectors(n,t).cross(_u.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||vu.getNormalMatrix(e),s=this.coplanarPoint(qa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new Es,yu=new Me(.5,.5),zr=new F;class ul{constructor(e=new Pi,t=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],y=r[13],_=r[14],D=r[15];if(s[0].setComponents(c-a,f-h,p-g,D-v).normalize(),s[1].setComponents(c+a,f+h,p+g,D+v).normalize(),s[2].setComponents(c+o,f+d,p+x,D+y).normalize(),s[3].setComponents(c-o,f-d,p-x,D-y).normalize(),n)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,f-u,p-m,D-_).normalize();else if(s[4].setComponents(c-l,f-u,p-m,D-_).normalize(),t===On)s[5].setComponents(c+l,f+u,p+m,D+_).normalize();else if(t===ia)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){Ti.center.set(0,0,0);const t=yu.distanceTo(e.center);return Ti.radius=.7071067811865476+t,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(zr.x=s.normal.x>0?e.max.x:e.min.x,zr.y=s.normal.y>0?e.max.y:e.min.y,zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mu extends Wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ql=new yt,qo=new lh,Fr=new Es,kr=new F;class Su extends wt{constructor(e=new zt,t=new Mu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(s),Fr.radius+=r,e.ray.intersectsSphere(Fr)===!1)return;Ql.copy(s).invert(),qo.copy(e.ray).applyMatrix4(Ql);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,x=f;g<x;g++){const m=c.getX(g);kr.fromBufferAttribute(d,m),ec(kr,m,l,s,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,x=f;g<x;g++)kr.fromBufferAttribute(d,g),ec(kr,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ec(i,e,t,n,s,r,a){const o=qo.distanceSqToPoint(i);if(o<t){const l=new F;qo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class wu extends jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _h extends jt{constructor(e,t,n=ki,s,r,a,o=gn,l=gn,c,h=ir,d=1){if(h!==ir&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class vh extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fl extends zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new F,h=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(o,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class cn extends zt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const x=[],m=n/2;let p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Tt(d,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(f,2));function v(){const _=new F,D=new F;let A=0;const R=(t-e)/n;for(let L=0;L<=r;L++){const S=[],w=L/r,I=w*(t-e)+e;for(let H=0;H<=s;H++){const $=H/s,z=$*l+o,W=Math.sin(z),O=Math.cos(z);D.x=I*W,D.y=-w*n+m,D.z=I*O,d.push(D.x,D.y,D.z),_.set(W,R,O).normalize(),u.push(_.x,_.y,_.z),f.push($,1-w),S.push(g++)}x.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){const w=x[S][L],I=x[S+1][L],H=x[S+1][L+1],$=x[S][L+1];(e>0||S!==0)&&(h.push(w,I,$),A+=3),(t>0||S!==r-1)&&(h.push(I,H,$),A+=3)}c.addGroup(p,A,0),p+=A}function y(_){const D=g,A=new Me,R=new F;let L=0;const S=_===!0?e:t,w=_===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*w,0),u.push(0,w,0),f.push(.5,.5),g++;const I=g;for(let H=0;H<=s;H++){const z=H/s*l+o,W=Math.cos(z),O=Math.sin(z);R.x=S*O,R.y=m*w,R.z=S*W,d.push(R.x,R.y,R.z),u.push(0,w,0),A.x=W*.5+.5,A.y=O*.5*w+.5,f.push(A.x,A.y),g++}for(let H=0;H<s;H++){const $=D+H,z=I+H;_===!0?h.push(z,z+1,$):h.push(z+1,z,$),L+=3}c.addGroup(p,L,_===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ar extends cn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ar(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ma extends zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new F,_=new F,D=new F;for(let A=0;A<t.length;A+=3)f(t[A+0],y),f(t[A+1],_),f(t[A+2],D),l(y,_,D,v)}function l(v,y,_,D){const A=D+1,R=[];for(let L=0;L<=A;L++){R[L]=[];const S=v.clone().lerp(_,L/A),w=y.clone().lerp(_,L/A),I=A-L;for(let H=0;H<=I;H++)H===0&&L===A?R[L][H]=S:R[L][H]=S.clone().lerp(w,H/I)}for(let L=0;L<A;L++)for(let S=0;S<2*(A-L)-1;S++){const w=Math.floor(S/2);S%2===0?(u(R[L][w+1]),u(R[L+1][w]),u(R[L][w])):(u(R[L][w+1]),u(R[L+1][w+1]),u(R[L+1][w]))}}function c(v){const y=new F;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const v=new F;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const _=m(v)/2/Math.PI+.5,D=p(v)/Math.PI+.5;a.push(_,1-D)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){const y=a[v+0],_=a[v+2],D=a[v+4],A=Math.max(y,_,D),R=Math.min(y,_,D);A>.9&&R<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),D<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,y){const _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){const v=new F,y=new F,_=new F,D=new F,A=new Me,R=new Me,L=new Me;for(let S=0,w=0;S<r.length;S+=9,w+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),A.set(a[w+0],a[w+1]),R.set(a[w+2],a[w+3]),L.set(a[w+4],a[w+5]),D.copy(v).add(y).add(_).divideScalar(3);const I=m(D);x(A,w+0,v,I),x(R,w+2,y,I),x(L,w+4,_,I)}}function x(v,y,_,D){D<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=D/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.vertices,e.indices,e.radius,e.details)}}class pl extends ma{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pl(e.radius,e.detail)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,s=[],r=[],a=[],o=new F,l=new yt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ml extends Wn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class bu extends ml{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function gl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Or=new F,$a=new gl,Ka=new gl,Za=new gl;class yh extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Or.subVectors(s[0],s[1]).add(s[0]),c=Or);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Or.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Or),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),$a.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,m),Ka.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,m),Za.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&($a.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ka.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Za.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set($a.calc(l),Ka.calc(l),Za.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function tc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Eu(i,e){const t=1-i;return t*t*e}function Tu(i,e){return 2*(1-i)*i*e}function Au(i,e){return i*i*e}function Qs(i,e,t,n){return Eu(i,e)+Tu(i,t)+Au(i,n)}function Ru(i,e){const t=1-i;return t*t*t*e}function Cu(i,e){const t=1-i;return 3*t*t*i*e}function Pu(i,e){return 3*(1-i)*i*i*e}function Du(i,e){return i*i*i*e}function er(i,e,t,n,s){return Ru(i,e)+Cu(i,t)+Pu(i,n)+Du(i,s)}class Mh extends Wn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(e,s.x,r.x,a.x,o.x),er(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lu extends Wn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(e,s.x,r.x,a.x,o.x),er(e,s.y,r.y,a.y,o.y),er(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sh extends Wn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iu extends Wn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wh extends Wn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(e,s.x,r.x,a.x),Qs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uu extends Wn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(e,s.x,r.x,a.x),Qs(e,s.y,r.y,a.y),Qs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bh extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(tc(o,l.x,c.x,h.x,d.x),tc(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Me().fromArray(s))}return this}}var $o=Object.freeze({__proto__:null,ArcCurve:bu,CatmullRomCurve3:yh,CubicBezierCurve:Mh,CubicBezierCurve3:Lu,EllipseCurve:ml,LineCurve:Sh,LineCurve3:Iu,QuadraticBezierCurve:wh,QuadraticBezierCurve3:Uu,SplineCurve:bh});class Nu extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $o[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new $o[s.type]().fromJSON(s))}return this}}class nc extends Nu{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Sh(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new wh(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Mh(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new bh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new ml(e,t,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Eh extends nc{constructor(e){super(e),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new nc().fromJSON(s))}return this}}function zu(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Th(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Hu(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=t;u<s;u+=t){const f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return or(r,a,t,o,l,c,0),a}function Th(i,e,t,n,s){let r;if(s===ju(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ic(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ic(a/n|0,i[a],i[a+1],r);return r&&ys(r,r.next)&&(cr(r),r=r.next),r}function Bi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ys(t,t.next)||Ct(t.prev,t,t.next)===0)){if(cr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function or(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Yu(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?ku(i,n,s,r):Fu(i)){e.push(l.i,i.i,c.i),cr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ou(Bi(i),e),or(i,e,t,n,s,r,2)):a===2&&Bu(i,e,t,n,s,r):or(Bi(i),e,t,n,s,r,1);break}}}function Fu(i){const e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Zs(s,o,r,l,a,c,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ku(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Ct(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),p=Ko(f,g,e,t,n),v=Ko(x,m,e,t,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Zs(o,h,l,d,c,u,y.x,y.y)&&Ct(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Zs(o,h,l,d,c,u,_.x,_.y)&&Ct(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Zs(o,h,l,d,c,u,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Zs(o,h,l,d,c,u,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ou(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ys(n,s)&&Rh(n,t,t.next,s)&&lr(n,s)&&lr(s,n)&&(e.push(n.i,t.i,s.i),cr(t),cr(t.next),t=i=s),t=t.next}while(t!==i);return Bi(t)}function Bu(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ku(a,o)){let l=Ch(a,o);a=Bi(a,a.next),l=Bi(l,l.next),or(a,e,t,n,s,r,0),or(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hu(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Th(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push($u(c))}s.sort(Vu);for(let r=0;r<s.length;r++)t=Gu(s[r],t);return t}function Vu(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Gu(i,e){const t=Wu(i,e);if(!t)return e;const n=Ch(t,i);return Bi(n,n.next),Bi(t,t.next)}function Wu(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(ys(i,t))return t;do{if(ys(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ah(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);lr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Xu(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Xu(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function Yu(i,e,t,n){let s=i;do s.z===0&&(s.z=Ko(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qu(s)}function qu(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ko(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $u(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ah(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Zs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ah(i,e,t,n,s,r,a,o)}function Ku(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zu(i,e)&&(lr(i,e)&&lr(e,i)&&Ju(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||ys(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ys(i,e){return i.x===e.x&&i.y===e.y}function Rh(i,e,t,n){const s=Hr(Ct(i,e,t)),r=Hr(Ct(i,e,n)),a=Hr(Ct(t,n,i)),o=Hr(Ct(t,n,e));return!!(s!==r&&a!==o||s===0&&Br(i,t,e)||r===0&&Br(i,n,e)||a===0&&Br(t,i,n)||o===0&&Br(t,e,n))}function Br(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Hr(i){return i>0?1:i<0?-1:0}function Zu(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Rh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function lr(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function Ju(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ch(i,e){const t=Zo(i.i,i.x,i.y),n=Zo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ic(i,e,t,n){const s=Zo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ju(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Qu{static triangulate(e,t,n=2){return zu(e,t,n)}}class us{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return us.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];sc(e),rc(n,e);let a=e.length;t.forEach(sc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,rc(n,t[l]);const o=Qu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function sc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class xl extends zt{constructor(e=new Eh([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Tt(s,3)),this.setAttribute("uv",new Tt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:ef;let y,_=!1,D,A,R,L;p&&(y=p.getSpacedPoints(h),_=!0,u=!1,D=p.computeFrenetFrames(h,!1),A=new F,R=new F,L=new F),u||(m=0,f=0,g=0,x=0);const S=o.extractPoints(c);let w=S.shape;const I=S.holes;if(!us.isClockWise(w)){w=w.reverse();for(let le=0,re=I.length;le<re;le++){const ne=I[le];us.isClockWise(ne)&&(I[le]=ne.reverse())}}function $(le){const ne=10000000000000001e-36;let ie=le[0];for(let ye=1;ye<=le.length;ye++){const ue=ye%le.length,Se=le[ue],Qe=Se.x-ie.x,je=Se.y-ie.y,P=Qe*Qe+je*je,M=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(ie.x),Math.abs(ie.y)),X=ne*M*M;if(P<=X){le.splice(ue,1),ye--;continue}ie=Se}}$(w),I.forEach($);const z=I.length,W=w;for(let le=0;le<z;le++){const re=I[le];w=w.concat(re)}function O(le,re,ne){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(re,ne)}const Q=w.length;function K(le,re,ne){let ie,ye,ue;const Se=le.x-re.x,Qe=le.y-re.y,je=ne.x-le.x,P=ne.y-le.y,M=Se*Se+Qe*Qe,X=Se*P-Qe*je;if(Math.abs(X)>Number.EPSILON){const j=Math.sqrt(M),oe=Math.sqrt(je*je+P*P),ee=re.x-Qe/j,Ue=re.y+Se/j,ve=ne.x-P/oe,Ne=ne.y+je/oe,Oe=((ve-ee)*P-(Ne-Ue)*je)/(Se*P-Qe*je);ie=ee+Se*Oe-le.x,ye=Ue+Qe*Oe-le.y;const pe=ie*ie+ye*ye;if(pe<=2)return new Me(ie,ye);ue=Math.sqrt(pe/2)}else{let j=!1;Se>Number.EPSILON?je>Number.EPSILON&&(j=!0):Se<-Number.EPSILON?je<-Number.EPSILON&&(j=!0):Math.sign(Qe)===Math.sign(P)&&(j=!0),j?(ie=-Qe,ye=Se,ue=Math.sqrt(M)):(ie=Se,ye=Qe,ue=Math.sqrt(M/2))}return new Me(ie/ue,ye/ue)}const _e=[];for(let le=0,re=W.length,ne=re-1,ie=le+1;le<re;le++,ne++,ie++)ne===re&&(ne=0),ie===re&&(ie=0),_e[le]=K(W[le],W[ne],W[ie]);const Pe=[];let Ee,et=_e.concat();for(let le=0,re=z;le<re;le++){const ne=I[le];Ee=[];for(let ie=0,ye=ne.length,ue=ye-1,Se=ie+1;ie<ye;ie++,ue++,Se++)ue===ye&&(ue=0),Se===ye&&(Se=0),Ee[ie]=K(ne[ie],ne[ue],ne[Se]);Pe.push(Ee),et=et.concat(Ee)}let lt;if(m===0)lt=us.triangulateShape(W,I);else{const le=[],re=[];for(let ne=0;ne<m;ne++){const ie=ne/m,ye=f*Math.cos(ie*Math.PI/2),ue=g*Math.sin(ie*Math.PI/2)+x;for(let Se=0,Qe=W.length;Se<Qe;Se++){const je=O(W[Se],_e[Se],ue);Ye(je.x,je.y,-ye),ie===0&&le.push(je)}for(let Se=0,Qe=z;Se<Qe;Se++){const je=I[Se];Ee=Pe[Se];const P=[];for(let M=0,X=je.length;M<X;M++){const j=O(je[M],Ee[M],ue);Ye(j.x,j.y,-ye),ie===0&&P.push(j)}ie===0&&re.push(P)}}lt=us.triangulateShape(le,re)}const ut=lt.length,ht=g+x;for(let le=0;le<Q;le++){const re=u?O(w[le],et[le],ht):w[le];_?(R.copy(D.normals[0]).multiplyScalar(re.x),A.copy(D.binormals[0]).multiplyScalar(re.y),L.copy(y[0]).add(R).add(A),Ye(L.x,L.y,L.z)):Ye(re.x,re.y,0)}for(let le=1;le<=h;le++)for(let re=0;re<Q;re++){const ne=u?O(w[re],et[re],ht):w[re];_?(R.copy(D.normals[le]).multiplyScalar(ne.x),A.copy(D.binormals[le]).multiplyScalar(ne.y),L.copy(y[le]).add(R).add(A),Ye(L.x,L.y,L.z)):Ye(ne.x,ne.y,d/h*le)}for(let le=m-1;le>=0;le--){const re=le/m,ne=f*Math.cos(re*Math.PI/2),ie=g*Math.sin(re*Math.PI/2)+x;for(let ye=0,ue=W.length;ye<ue;ye++){const Se=O(W[ye],_e[ye],ie);Ye(Se.x,Se.y,d+ne)}for(let ye=0,ue=I.length;ye<ue;ye++){const Se=I[ye];Ee=Pe[ye];for(let Qe=0,je=Se.length;Qe<je;Qe++){const P=O(Se[Qe],Ee[Qe],ie);_?Ye(P.x,P.y+y[h-1].y,y[h-1].x+ne):Ye(P.x,P.y,d+ne)}}}se(),he();function se(){const le=s.length/3;if(u){let re=0,ne=Q*re;for(let ie=0;ie<ut;ie++){const ye=lt[ie];ze(ye[2]+ne,ye[1]+ne,ye[0]+ne)}re=h+m*2,ne=Q*re;for(let ie=0;ie<ut;ie++){const ye=lt[ie];ze(ye[0]+ne,ye[1]+ne,ye[2]+ne)}}else{for(let re=0;re<ut;re++){const ne=lt[re];ze(ne[2],ne[1],ne[0])}for(let re=0;re<ut;re++){const ne=lt[re];ze(ne[0]+Q*h,ne[1]+Q*h,ne[2]+Q*h)}}n.addGroup(le,s.length/3-le,0)}function he(){const le=s.length/3;let re=0;Le(W,re),re+=W.length;for(let ne=0,ie=I.length;ne<ie;ne++){const ye=I[ne];Le(ye,re),re+=ye.length}n.addGroup(le,s.length/3-le,1)}function Le(le,re){let ne=le.length;for(;--ne>=0;){const ie=ne;let ye=ne-1;ye<0&&(ye=le.length-1);for(let ue=0,Se=h+m*2;ue<Se;ue++){const Qe=Q*ue,je=Q*(ue+1),P=re+ie+Qe,M=re+ye+Qe,X=re+ye+je,j=re+ie+je;qe(P,M,X,j)}}}function Ye(le,re,ne){l.push(le),l.push(re),l.push(ne)}function ze(le,re,ne){_t(le),_t(re),_t(ne);const ie=s.length/3,ye=v.generateTopUV(n,s,ie-3,ie-2,ie-1);N(ye[0]),N(ye[1]),N(ye[2])}function qe(le,re,ne,ie){_t(le),_t(re),_t(ie),_t(re),_t(ne),_t(ie);const ye=s.length/3,ue=v.generateSideWallUV(n,s,ye-6,ye-3,ye-2,ye-1);N(ue[0]),N(ue[1]),N(ue[3]),N(ue[1]),N(ue[2]),N(ue[3])}function _t(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function N(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $o[s.type]().fromJSON(s)),new xl(n,e.options)}}const ef={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-d),new Me(u,1-g),new Me(x,1-p)]:[new Me(o,1-l),new Me(h,1-d),new Me(f,1-g),new Me(m,1-p)]}};function tf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class _l extends ma{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _l(e.radius,e.detail)}}class Bn extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const v=p*u-a;for(let y=0;y<c;y++){const _=y*d-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const y=v+c*p,_=v+c*(p+1),D=v+1+c*(p+1),A=v+1+c*p;f.push(y,_,A),f.push(_,D,A)}this.setIndex(f),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ga extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new F,u=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const v=[],y=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let D=0;D<=t;D++){const A=D/t;d.x=-e*Math.cos(s+A*r)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(A+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const y=h[p][v+1],_=h[p][v],D=h[p+1][v],A=h[p+1][v+1];(p!==0||a>0)&&f.push(y,_,A),(p!==n-1||l<Math.PI)&&f.push(_,D,A)}this.setIndex(f),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class oa extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new F,d=new F,u=new F;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;a.push(x,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ht extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nf extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sf extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class vl extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class rf extends vl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ja=new yt,ac=new F,oc=new F;class Ph{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ul,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ac.setFromMatrixPosition(e.matrixWorld),t.position.copy(ac),oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oc),t.updateMatrixWorld(),Ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class af extends Ph{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=sa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class lc extends vl{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new af}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Dh extends ph{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class of extends Ph{constructor(){super(new Dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cc extends vl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new of}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class lf extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function hc(i,e,t,n){const s=cf(n);switch(t){case th:return i*e;case rl:return i*e/s.components*s.byteLength;case al:return i*e/s.components*s.byteLength;case ih:return i*e*2/s.components*s.byteLength;case ol:return i*e*2/s.components*s.byteLength;case nh:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case ll:return i*e*4/s.components*s.byteLength;case $r:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:case Mo:return Math.max(i,16)*Math.max(e,8)/4;case _o:case yo:return Math.max(i,8)*Math.max(e,8)/2;case So:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Bo:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vo:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cf(i){switch(i){case Hn:case Jc:return{byteLength:1,components:1};case tr:case jc:case hr:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case ki:case nl:case kn:return{byteLength:4,components:1};case Qc:case eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tl);function Lh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hf(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uf=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vf=`#ifdef USE_BATCHING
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
#endif`,yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uf=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`struct PhysicalMaterial {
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
}`,hp=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yp=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ip=`#ifdef USE_NORMALMAP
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
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,Zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,e0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,v0=`#define DISTANCE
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`uniform float scale;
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
}`,w0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,R0=`#define MATCAP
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
}`,C0=`#define MATCAP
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
}`,P0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,L0=`#define PHONG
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
}`,I0=`#define PHONG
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
}`,U0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,F0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,H0=`uniform vec3 color;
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
}`,V0=`uniform float rotation;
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
}`,G0=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:df,alphahash_pars_fragment:uf,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:xf,aomap_pars_fragment:_f,batching_pars_vertex:vf,batching_vertex:yf,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:wf,iridescence_fragment:bf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:Cf,color_fragment:Pf,color_pars_fragment:Df,color_pars_vertex:Lf,color_vertex:If,common:Uf,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:zf,displacementmap_pars_vertex:Ff,displacementmap_vertex:kf,emissivemap_fragment:Of,emissivemap_pars_fragment:Bf,colorspace_fragment:Hf,colorspace_pars_fragment:Vf,envmap_fragment:Gf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:ip,envmap_vertex:qf,fog_vertex:$f,fog_pars_vertex:Kf,fog_fragment:Zf,fog_pars_fragment:Jf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:ep,lights_lambert_pars_fragment:tp,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:hp,lights_fragment_maps:dp,lights_fragment_end:up,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:xp,map_pars_fragment:_p,map_particle_fragment:vp,map_particle_pars_fragment:yp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:wp,morphcolor_vertex:bp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ap,normal_fragment_begin:Rp,normal_fragment_maps:Cp,normal_pars_fragment:Pp,normal_pars_vertex:Dp,normal_vertex:Lp,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:Np,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Fp,opaque_fragment:kp,packing:Op,premultiplied_alpha_fragment:Bp,project_vertex:Hp,dithering_fragment:Vp,dithering_pars_fragment:Gp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:qp,shadowmap_vertex:$p,shadowmask_pars_fragment:Kp,skinbase_vertex:Zp,skinning_pars_vertex:Jp,skinning_vertex:jp,skinnormal_vertex:Qp,specularmap_fragment:e0,specularmap_pars_fragment:t0,tonemapping_fragment:n0,tonemapping_pars_fragment:i0,transmission_fragment:s0,transmission_pars_fragment:r0,uv_pars_fragment:a0,uv_pars_vertex:o0,uv_vertex:l0,worldpos_vertex:c0,background_vert:h0,background_frag:d0,backgroundCube_vert:u0,backgroundCube_frag:f0,cube_vert:p0,cube_frag:m0,depth_vert:g0,depth_frag:x0,distanceRGBA_vert:_0,distanceRGBA_frag:v0,equirect_vert:y0,equirect_frag:M0,linedashed_vert:S0,linedashed_frag:w0,meshbasic_vert:b0,meshbasic_frag:E0,meshlambert_vert:T0,meshlambert_frag:A0,meshmatcap_vert:R0,meshmatcap_frag:C0,meshnormal_vert:P0,meshnormal_frag:D0,meshphong_vert:L0,meshphong_frag:I0,meshphysical_vert:U0,meshphysical_frag:N0,meshtoon_vert:z0,meshtoon_frag:F0,points_vert:k0,points_frag:O0,shadow_vert:B0,shadow_frag:H0,sprite_vert:V0,sprite_frag:G0},Ce={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Un={basic:{uniforms:tn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:tn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Je(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:tn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:tn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:tn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Je(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:tn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:tn([Ce.points,Ce.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:tn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:tn([Ce.common,Ce.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:tn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:tn([Ce.sprite,Ce.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:tn([Ce.common,Ce.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:tn([Ce.lights,Ce.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Un.physical={uniforms:tn([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Vr={r:0,b:0,g:0},Ai=new En,W0=new yt;function X0(i,e,t,n,s,r,a){const o=new Je(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1;const D=g(y);D===null?p(o,l):D&&D.isColor&&(p(D,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){const D=g(_);D&&(D.isCubeTexture||D.mapping===pa)?(h===void 0&&(h=new bt(new yi(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:vs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ai.copy(_.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(Ai)),h.material.toneMapped=gt.getTransfer(D.colorSpace)!==Mt,(d!==D||u!==D.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=D,u=D.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new bt(new Bn(2,2),new Vn({name:"BackgroundMaterial",uniforms:vs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=gt.getTransfer(D.colorSpace)!==Mt,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(d!==D||u!==D.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=D,u=D.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Vr,fh(i)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,_,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:m,dispose:v}}function Y0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(w,I,H,$,z){let W=!1;const O=d($,H,I);r!==O&&(r=O,c(r.object)),W=f(w,$,H,z),W&&g(w,$,H,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(w,I,H,$),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function d(w,I,H){const $=H.wireframe===!0;let z=n[w.id];z===void 0&&(z={},n[w.id]=z);let W=z[I.id];W===void 0&&(W={},z[I.id]=W);let O=W[$];return O===void 0&&(O=u(l()),W[$]=O),O}function u(w){const I=[],H=[],$=[];for(let z=0;z<t;z++)I[z]=0,H[z]=0,$[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:$,object:w,attributes:{},index:null}}function f(w,I,H,$){const z=r.attributes,W=I.attributes;let O=0;const Q=H.getAttributes();for(const K in Q)if(Q[K].location>=0){const Pe=z[K];let Ee=W[K];if(Ee===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Ee=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Ee=w.instanceColor)),Pe===void 0||Pe.attribute!==Ee||Ee&&Pe.data!==Ee.data)return!0;O++}return r.attributesNum!==O||r.index!==$}function g(w,I,H,$){const z={},W=I.attributes;let O=0;const Q=H.getAttributes();for(const K in Q)if(Q[K].location>=0){let Pe=W[K];Pe===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Pe=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Pe=w.instanceColor));const Ee={};Ee.attribute=Pe,Pe&&Pe.data&&(Ee.data=Pe.data),z[K]=Ee,O++}r.attributes=z,r.attributesNum=O,r.index=$}function x(){const w=r.newAttributes;for(let I=0,H=w.length;I<H;I++)w[I]=0}function m(w){p(w,0)}function p(w,I){const H=r.newAttributes,$=r.enabledAttributes,z=r.attributeDivisors;H[w]=1,$[w]===0&&(i.enableVertexAttribArray(w),$[w]=1),z[w]!==I&&(i.vertexAttribDivisor(w,I),z[w]=I)}function v(){const w=r.newAttributes,I=r.enabledAttributes;for(let H=0,$=I.length;H<$;H++)I[H]!==w[H]&&(i.disableVertexAttribArray(H),I[H]=0)}function y(w,I,H,$,z,W,O){O===!0?i.vertexAttribIPointer(w,I,H,z,W):i.vertexAttribPointer(w,I,H,$,z,W)}function _(w,I,H,$){x();const z=$.attributes,W=H.getAttributes(),O=I.defaultAttributeValues;for(const Q in W){const K=W[Q];if(K.location>=0){let _e=z[Q];if(_e===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(_e=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(_e=w.instanceColor)),_e!==void 0){const Pe=_e.normalized,Ee=_e.itemSize,et=e.get(_e);if(et===void 0)continue;const lt=et.buffer,ut=et.type,ht=et.bytesPerElement,se=ut===i.INT||ut===i.UNSIGNED_INT||_e.gpuType===nl;if(_e.isInterleavedBufferAttribute){const he=_e.data,Le=he.stride,Ye=_e.offset;if(he.isInstancedInterleavedBuffer){for(let ze=0;ze<K.locationSize;ze++)p(K.location+ze,he.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ze=0;ze<K.locationSize;ze++)m(K.location+ze);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let ze=0;ze<K.locationSize;ze++)y(K.location+ze,Ee/K.locationSize,ut,Pe,Le*ht,(Ye+Ee/K.locationSize*ze)*ht,se)}else{if(_e.isInstancedBufferAttribute){for(let he=0;he<K.locationSize;he++)p(K.location+he,_e.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let he=0;he<K.locationSize;he++)m(K.location+he);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let he=0;he<K.locationSize;he++)y(K.location+he,Ee/K.locationSize,ut,Pe,Ee*ht,Ee/K.locationSize*he*ht,se)}}else if(O!==void 0){const Pe=O[Q];if(Pe!==void 0)switch(Pe.length){case 2:i.vertexAttrib2fv(K.location,Pe);break;case 3:i.vertexAttrib3fv(K.location,Pe);break;case 4:i.vertexAttrib4fv(K.location,Pe);break;default:i.vertexAttrib1fv(K.location,Pe)}}}}v()}function D(){L();for(const w in n){const I=n[w];for(const H in I){const $=I[H];for(const z in $)h($[z].object),delete $[z];delete I[H]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;const I=n[w.id];for(const H in I){const $=I[H];for(const z in $)h($[z].object),delete $[z];delete I[H]}delete n[w.id]}function R(w){for(const I in n){const H=n[I];if(H[w.id]===void 0)continue;const $=H[w.id];for(const z in $)h($[z].object),delete $[z];delete H[w.id]}}function L(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function q0(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==In&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Hn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==kn&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:D,maxSamples:A}}function K0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Pi,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,y=v*4;let _=p.clippingState||null;l.value=_,_=h(g,u,y,f);for(let D=0;D!==y;++D)_[D]=t[D];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Z0(i){let e=new WeakMap;function t(a,o){return o===mo?a.mapping=gs:o===go&&(a.mapping=xs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===mo||o===go)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new uu(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const fs=4,dc=[.125,.215,.35,.446,.526,.582],Ii=20,ja=new Dh,uc=new Je;let Qa=null,eo=0,to=0,no=!1;const Di=(1+Math.sqrt(5))/2,ds=1/Di,fc=[new F(-Di,ds,0),new F(Di,ds,0),new F(-ds,0,Di),new F(ds,0,Di),new F(0,Di,-ds),new F(0,Di,ds),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],J0=new F;class pc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=J0}=r;Qa=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qa,eo,to),this._renderer.xr.enabled=no,e.scissorTest=!1,Gr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qa=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:hr,format:In,colorSpace:_s,depthBuffer:!1},s=mc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j0(r)),this._blurMaterial=Q0(r,e,t)}return s}_compileMaterial(e){const t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,ja)}_sceneToCubeUV(e,t,n,s,r){const l=new mn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(uc),d.toneMapping=mi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const x=new ni({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new bt(new yi,x);let p=!1;const v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(uc),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const D=this._cubeSize;Gr(s,_*D,y>2?D:0,D,D),d.setRenderTarget(s),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===gs||e.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new bt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Gr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ja)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fc[(s-r-1)%fc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new bt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ii-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ii;m>Ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ii}`);const p=[];let v=0;for(let R=0;R<Ii;++R){const L=R/x,S=Math.exp(-L*L/2);p.push(S),R===0?v+=S:R<m&&(v+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const _=this._sizeLods[s],D=3*_*(s>y-fs?s-y+fs:0),A=4*(this._cubeSize-_);Gr(t,D,A,3*_,2*_),l.setRenderTarget(t),l.render(d,ja)}}function j0(i){const e=[],t=[],n=[];let s=i;const r=i-fs+1+dc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-fs?l=dc[a-i+fs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,L=A>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];v.set(S,x*g*A),y.set(u,m*g*A);const w=[A,A,A,A,A,A];_.set(w,p*g*A)}const D=new zt;D.setAttribute("position",new Dt(v,x)),D.setAttribute("uv",new Dt(y,m)),D.setAttribute("faceIndex",new Dt(_,p)),e.push(D),s>fs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function mc(i,e,t){const n=new Oi(i,e,t);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Q0(i,e,t){const n=new Float32Array(Ii),s=new F(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function gc(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function xc(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function yl(){return`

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
	`}function em(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===mo||l===go,h=l===gs||l===xs;if(c||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new pc(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new pc(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function tm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function nm(i,e,t,n){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let x=0;if(f!==null){const v=f.array;x=f.version;for(let y=0,_=v.length;y<_;y+=3){const D=v[y+0],A=v[y+1],R=v[y+2];u.push(D,A,A,R,R,D)}}else if(g!==void 0){const v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const D=y+0,A=y+1,R=y+2;u.push(D,A,A,R,R,D)}}else return;const m=new(ah(u)?uh:dh)(u,1);m.version=x;const p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function im(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*a,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function sm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rm(i,e,t){const n=new WeakMap,s=new Pt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,D=1;_>e.maxTextureSize&&(D=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const A=new Float32Array(_*D*4*d),R=new oh(A,_,D,d);R.type=kn,R.needsUpdate=!0;const L=y*4;for(let w=0;w<d;w++){const I=m[w],H=p[w],$=v[w],z=_*D*4*w;for(let W=0;W<I.count;W++){const O=W*L;f===!0&&(s.fromBufferAttribute(I,W),A[z+O+0]=s.x,A[z+O+1]=s.y,A[z+O+2]=s.z,A[z+O+3]=0),g===!0&&(s.fromBufferAttribute(H,W),A[z+O+4]=s.x,A[z+O+5]=s.y,A[z+O+6]=s.z,A[z+O+7]=0),x===!0&&(s.fromBufferAttribute($,W),A[z+O+8]=s.x,A[z+O+9]=s.y,A[z+O+10]=s.z,A[z+O+11]=$.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new Me(_,D)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function am(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Ih=new jt,_c=new _h(1,1),Uh=new oh,Nh=new Kd,zh=new mh,vc=[],yc=[],Mc=new Float32Array(16),Sc=new Float32Array(9),wc=new Float32Array(4);function Ts(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=vc[s];if(r===void 0&&(r=new Float32Array(s),vc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xa(i,e){let t=yc[e];t===void 0&&(t=new Int32Array(e),yc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function om(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function dm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ft(t,n))return;wc.set(n),i.uniformMatrix2fv(this.addr,!1,wc),kt(t,n)}}function um(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ft(t,n))return;Sc.set(n),i.uniformMatrix3fv(this.addr,!1,Sc),kt(t,n)}}function fm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ft(t,n))return;Mc.set(n),i.uniformMatrix4fv(this.addr,!1,Mc),kt(t,n)}}function pm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function xm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function _m(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Sm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_c.compareFunction=rh,r=_c):r=Ih,t.setTexture2D(e||r,s)}function wm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nh,s)}function bm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zh,s)}function Em(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Uh,s)}function Tm(i){switch(i){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return dm;case 35675:return um;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return xm;case 5125:return _m;case 36294:return vm;case 36295:return ym;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Em}}function Am(i,e){i.uniform1fv(this.addr,e)}function Rm(i,e){const t=Ts(e,this.size,2);i.uniform2fv(this.addr,t)}function Cm(i,e){const t=Ts(e,this.size,3);i.uniform3fv(this.addr,t)}function Pm(i,e){const t=Ts(e,this.size,4);i.uniform4fv(this.addr,t)}function Dm(i,e){const t=Ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lm(i,e){const t=Ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Im(i,e){const t=Ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Um(i,e){i.uniform1iv(this.addr,e)}function Nm(i,e){i.uniform2iv(this.addr,e)}function zm(i,e){i.uniform3iv(this.addr,e)}function Fm(i,e){i.uniform4iv(this.addr,e)}function km(i,e){i.uniform1uiv(this.addr,e)}function Om(i,e){i.uniform2uiv(this.addr,e)}function Bm(i,e){i.uniform3uiv(this.addr,e)}function Hm(i,e){i.uniform4uiv(this.addr,e)}function Vm(i,e,t){const n=this.cache,s=e.length,r=xa(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ih,r[a])}function Gm(i,e,t){const n=this.cache,s=e.length,r=xa(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nh,r[a])}function Wm(i,e,t){const n=this.cache,s=e.length,r=xa(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||zh,r[a])}function Xm(i,e,t){const n=this.cache,s=e.length,r=xa(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Uh,r[a])}function Ym(i){switch(i){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return Pm;case 35674:return Dm;case 35675:return Lm;case 35676:return Im;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return zm;case 35669:case 35673:return Fm;case 5125:return km;case 36294:return Om;case 36295:return Bm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}class qm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tm(t.type)}}class $m{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ym(t.type)}}class Km{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const io=/(\w+)(\])?(\[|\.)?/g;function bc(i,e){i.seq.push(e),i.map[e.id]=e}function Zm(i,e,t){const n=i.name,s=n.length;for(io.lastIndex=0;;){const r=io.exec(n),a=io.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bc(t,c===void 0?new qm(o,i,e):new $m(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Km(o),bc(t,d)),t=d}}}class jr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Zm(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Ec(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Jm=37297;let jm=0;function Qm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Tc=new rt;function eg(i){gt._getMatrix(Tc,gt.workingColorSpace,i);const e=`mat3( ${Tc.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case na:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ac(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Qm(i.getShaderSource(e),o)}else return r}function tg(i,e){const t=eg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ng(i,e){let t;switch(e){case bd:t="Linear";break;case Ed:t="Reinhard";break;case Td:t="Cineon";break;case Kc:t="ACESFilmic";break;case Rd:t="AgX";break;case Cd:t="Neutral";break;case Ad:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wr=new F;function ig(){gt.getLuminanceCoefficients(Wr);const i=Wr.x.toFixed(4),e=Wr.y.toFixed(4),t=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function rg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ag(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Js(i){return i!==""}function Rc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jo(i){return i.replace(og,cg)}const lg=new Map;function cg(i,e){let t=at[e];if(t===void 0){const n=lg.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Jo(t)}const hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pc(i){return i.replace(hg,dg)}function dg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ug(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function fg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case xs:e="ENVMAP_TYPE_CUBE";break;case pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xs&&(e="ENVMAP_MODE_REFRACTION"),e}function mg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $c:e="ENVMAP_BLENDING_MULTIPLY";break;case Sd:e="ENVMAP_BLENDING_MIX";break;case wd:e="ENVMAP_BLENDING_ADD";break}return e}function gg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function xg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=ug(t),c=fg(t),h=pg(t),d=mg(t),u=gg(t),f=sg(t),g=rg(r),x=s.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Js).join(`
`),p.length>0&&(p+=`
`)):(m=[Dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),p=[Dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?at.tonemapping_pars_fragment:"",t.toneMapping!==mi?ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,tg("linearToOutputTexel",t.outputColorSpace),ig(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),a=Jo(a),a=Rc(a,t),a=Cc(a,t),o=Jo(o),o=Rc(o,t),o=Cc(o,t),a=Pc(a),o=Pc(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+m+a,_=v+p+o,D=Ec(s,s.VERTEX_SHADER,y),A=Ec(s,s.FRAGMENT_SHADER,_);s.attachShader(x,D),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(I){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(x)||"",$=s.getShaderInfoLog(D)||"",z=s.getShaderInfoLog(A)||"",W=H.trim(),O=$.trim(),Q=z.trim();let K=!0,_e=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,D,A);else{const Pe=Ac(s,D,"vertex"),Ee=Ac(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+Pe+`
`+Ee)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(O===""||Q==="")&&(_e=!1);_e&&(I.diagnostics={runnable:K,programLog:W,vertexShader:{log:O,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(D),s.deleteShader(A),L=new jr(s,x),S=ag(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Jm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=A,this}let _g=0;class vg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new yg(e),t.set(e,n)),n}}class yg{constructor(e){this.id=_g++,this.code=e,this.usedTimes=0}}function Mg(i,e,t,n,s,r,a){const o=new ch,l=new vg,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,I,H,$){const z=H.fog,W=$.geometry,O=S.isMeshStandardMaterial?H.environment:null,Q=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),K=Q&&Q.mapping===pa?Q.image.height:null,_e=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const Pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=Pe!==void 0?Pe.length:0;let et=0;W.morphAttributes.position!==void 0&&(et=1),W.morphAttributes.normal!==void 0&&(et=2),W.morphAttributes.color!==void 0&&(et=3);let lt,ut,ht,se;if(_e){const ft=Un[_e];lt=ft.vertexShader,ut=ft.fragmentShader}else lt=S.vertexShader,ut=S.fragmentShader,l.update(S),ht=l.getVertexShaderID(S),se=l.getFragmentShaderID(S);const he=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Ye=$.isInstancedMesh===!0,ze=$.isBatchedMesh===!0,qe=!!S.map,_t=!!S.matcap,N=!!Q,le=!!S.aoMap,re=!!S.lightMap,ne=!!S.bumpMap,ie=!!S.normalMap,ye=!!S.displacementMap,ue=!!S.emissiveMap,Se=!!S.metalnessMap,Qe=!!S.roughnessMap,je=S.anisotropy>0,P=S.clearcoat>0,M=S.dispersion>0,X=S.iridescence>0,j=S.sheen>0,oe=S.transmission>0,ee=je&&!!S.anisotropyMap,Ue=P&&!!S.clearcoatMap,ve=P&&!!S.clearcoatNormalMap,Ne=P&&!!S.clearcoatRoughnessMap,Oe=X&&!!S.iridescenceMap,pe=X&&!!S.iridescenceThicknessMap,Te=j&&!!S.sheenColorMap,$e=j&&!!S.sheenRoughnessMap,We=!!S.specularMap,be=!!S.specularColorMap,tt=!!S.specularIntensityMap,k=oe&&!!S.transmissionMap,ge=oe&&!!S.thicknessMap,xe=!!S.gradientMap,De=!!S.alphaMap,me=S.alphaTest>0,ae=!!S.alphaHash,Fe=!!S.extensions;let Ke=mi;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ke=i.toneMapping);const vt={shaderID:_e,shaderType:S.type,shaderName:S.name,vertexShader:lt,fragmentShader:ut,defines:S.defines,customVertexShaderID:ht,customFragmentShaderID:se,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ze,batchingColor:ze&&$._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&$.instanceColor!==null,instancingMorph:Ye&&$.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:_s,alphaToCoverage:!!S.alphaToCoverage,map:qe,matcap:_t,envMap:N,envMapMode:N&&Q.mapping,envMapCubeUVHeight:K,aoMap:le,lightMap:re,bumpMap:ne,normalMap:ie,displacementMap:u&&ye,emissiveMap:ue,normalMapObjectSpace:ie&&S.normalMapType===Id,normalMapTangentSpace:ie&&S.normalMapType===sh,metalnessMap:Se,roughnessMap:Qe,anisotropy:je,anisotropyMap:ee,clearcoat:P,clearcoatMap:Ue,clearcoatNormalMap:ve,clearcoatRoughnessMap:Ne,dispersion:M,iridescence:X,iridescenceMap:Oe,iridescenceThicknessMap:pe,sheen:j,sheenColorMap:Te,sheenRoughnessMap:$e,specularMap:We,specularColorMap:be,specularIntensityMap:tt,transmission:oe,transmissionMap:k,thicknessMap:ge,gradientMap:xe,opaque:S.transparent===!1&&S.blending===zi&&S.alphaToCoverage===!1,alphaMap:De,alphaTest:me,alphaHash:ae,combine:S.combine,mapUv:qe&&x(S.map.channel),aoMapUv:le&&x(S.aoMap.channel),lightMapUv:re&&x(S.lightMap.channel),bumpMapUv:ne&&x(S.bumpMap.channel),normalMapUv:ie&&x(S.normalMap.channel),displacementMapUv:ye&&x(S.displacementMap.channel),emissiveMapUv:ue&&x(S.emissiveMap.channel),metalnessMapUv:Se&&x(S.metalnessMap.channel),roughnessMapUv:Qe&&x(S.roughnessMap.channel),anisotropyMapUv:ee&&x(S.anisotropyMap.channel),clearcoatMapUv:Ue&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ve&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:$e&&x(S.sheenRoughnessMap.channel),specularMapUv:We&&x(S.specularMap.channel),specularColorMapUv:be&&x(S.specularColorMap.channel),specularIntensityMapUv:tt&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:ge&&x(S.thicknessMap.channel),alphaMapUv:De&&x(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ie||je),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!W.attributes.uv&&(qe||De),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Le,skinning:$.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:et,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:qe&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===Mt,decodeVideoTextureEmissive:ue&&S.emissiveMap.isVideoTexture===!0&&gt.getTransfer(S.emissiveMap.colorSpace)===Mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Dn,flipSided:S.side===sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Fe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&S.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)w.push(I),w.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(v(w,S),y(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function v(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const w=g[S.type];let I;if(w){const H=Un[w];I=lu.clone(H.uniforms)}else I=S.uniforms;return I}function D(S,w){let I;for(let H=0,$=h.length;H<$;H++){const z=h[H];if(z.cacheKey===w){I=z,++I.usedTimes;break}}return I===void 0&&(I=new xg(i,w,S,r),h.push(I)),I}function A(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:D,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function Sg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Lc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ic(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,u,f,g,x,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function o(d,u,f,g,x,m){const p=a(d,u,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,u,f,g,x,m){const p=a(d,u,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||wg),n.length>1&&n.sort(u||Lc),s.length>1&&s.sort(u||Lc)}function h(){for(let d=e,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function bg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ic,i.set(n,[a])):s>=r.length?(a=new Ic,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Eg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Je};break;case"SpotLight":t={position:new F,direction:new F,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Tg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ag=0;function Rg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cg(i){const e=new Eg,t=Tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new yt,a=new yt;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,D=0,A=0,R=0;c.sort(Rg);for(let S=0,w=c.length;S<w;S++){const I=c[S],H=I.color,$=I.intensity,z=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*$,d+=H.g*$,u+=H.b*$;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],$);R++}else if(I.isDirectionalLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Q=I.shadow,K=t.get(I);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=O,f++}else if(I.isSpotLight){const O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(H).multiplyScalar($),O.distance=z,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[x]=O;const Q=I.shadow;if(I.map&&(n.spotLightMap[D]=I.map,D++,Q.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[x]=Q.matrix,I.castShadow){const K=t.get(I);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=W,_++}x++}else if(I.isRectAreaLight){const O=e.get(I);O.color.copy(H).multiplyScalar($),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=O,m++}else if(I.isPointLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){const Q=I.shadow,K=t.get(I);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,K.shadowCameraNear=Q.camera.near,K.shadowCameraFar=Q.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=O,g++}else if(I.isHemisphereLight){const O=e.get(I);O.skyColor.copy(I.color).multiplyScalar($),O.groundColor.copy(I.groundColor).multiplyScalar($),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==v||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==D||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=f,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=v,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=D,L.numLightProbes=R,n.version=Ag++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const y=c[p];if(y.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Uc(i){const e=new Cg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Pg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Uc(i),e.set(s,[o])):r>=a.length?(o=new Uc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lg=`uniform sampler2D shadow_pass;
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
}`;function Ig(i,e,t){let n=new ul;const s=new Me,r=new Me,a=new Pt,o=new nf({depthPacking:Ld}),l=new sf,c={},h=t.maxTextureSize,d={[vi]:sn,[sn]:vi,[Dn]:Dn},u=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Dg,fragmentShader:Lg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new zt;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new bt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yc;let p=this.type;this.render=function(A,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(pi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const $=p!==jn&&this.type===jn,z=p===jn&&this.type!==jn;for(let W=0,O=A.length;W<O;W++){const Q=A[W],K=Q.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);const _e=K.getFrameExtents();if(s.multiply(_e),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/_e.x),s.x=r.x*_e.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/_e.y),s.y=r.y*_e.y,K.mapSize.y=r.y)),K.map===null||$===!0||z===!0){const Ee=this.type!==jn?{minFilter:gn,magFilter:gn}:{};K.map!==null&&K.map.dispose(),K.map=new Oi(s.x,s.y,Ee),K.map.texture.name=Q.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();const Pe=K.getViewportCount();for(let Ee=0;Ee<Pe;Ee++){const et=K.getViewport(Ee);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),H.viewport(a),K.updateMatrices(Q,Ee),n=K.getFrustum(),_(R,L,K.camera,Q,this.type)}K.isPointLightShadow!==!0&&this.type===jn&&v(K,L),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,w,I)};function v(A,R){const L=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Oi(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,L,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,L,f,x,null)}function y(A,R,L,S){let w=null;const I=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)w=I;else if(w=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const H=w.uuid,$=R.uuid;let z=c[H];z===void 0&&(z={},c[H]=z);let W=z[$];W===void 0&&(W=w.clone(),z[$]=W,R.addEventListener("dispose",D)),w=W}if(w.visible=R.visible,w.wireframe=R.wireframe,S===jn?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:d[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const H=i.properties.get(w);H.light=L}return w}function _(A,R,L,S,w){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const $=e.update(A),z=A.material;if(Array.isArray(z)){const W=$.groups;for(let O=0,Q=W.length;O<Q;O++){const K=W[O],_e=z[K.materialIndex];if(_e&&_e.visible){const Pe=y(A,_e,S,w);A.onBeforeShadow(i,A,R,L,$,Pe,K),i.renderBufferDirect(L,null,$,Pe,A,K),A.onAfterShadow(i,A,R,L,$,Pe,K)}}}else if(z.visible){const W=y(A,z,S,w);A.onBeforeShadow(i,A,R,L,$,W,null),i.renderBufferDirect(L,null,$,W,A,null),A.onAfterShadow(i,A,R,L,$,W,null)}}const H=A.children;for(let $=0,z=H.length;$<z;$++)_(H[$],R,L,S,w)}function D(A){A.target.removeEventListener("dispose",D);for(const L in c){const S=c[L],w=A.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const Ug={[oo]:lo,[co]:fo,[ho]:po,[ms]:uo,[lo]:oo,[fo]:co,[po]:ho,[uo]:ms};function Ng(i,e){function t(){let k=!1;const ge=new Pt;let xe=null;const De=new Pt(0,0,0,0);return{setMask:function(me){xe!==me&&!k&&(i.colorMask(me,me,me,me),xe=me)},setLocked:function(me){k=me},setClear:function(me,ae,Fe,Ke,vt){vt===!0&&(me*=Ke,ae*=Ke,Fe*=Ke),ge.set(me,ae,Fe,Ke),De.equals(ge)===!1&&(i.clearColor(me,ae,Fe,Ke),De.copy(ge))},reset:function(){k=!1,xe=null,De.set(-1,0,0,0)}}}function n(){let k=!1,ge=!1,xe=null,De=null,me=null;return{setReversed:function(ae){if(ge!==ae){const Fe=e.get("EXT_clip_control");ae?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ge=ae;const Ke=me;me=null,this.setClear(Ke)}},getReversed:function(){return ge},setTest:function(ae){ae?he(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(ae){xe!==ae&&!k&&(i.depthMask(ae),xe=ae)},setFunc:function(ae){if(ge&&(ae=Ug[ae]),De!==ae){switch(ae){case oo:i.depthFunc(i.NEVER);break;case lo:i.depthFunc(i.ALWAYS);break;case co:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case ho:i.depthFunc(i.EQUAL);break;case uo:i.depthFunc(i.GEQUAL);break;case fo:i.depthFunc(i.GREATER);break;case po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=ae}},setLocked:function(ae){k=ae},setClear:function(ae){me!==ae&&(ge&&(ae=1-ae),i.clearDepth(ae),me=ae)},reset:function(){k=!1,xe=null,De=null,me=null,ge=!1}}}function s(){let k=!1,ge=null,xe=null,De=null,me=null,ae=null,Fe=null,Ke=null,vt=null;return{setTest:function(ft){k||(ft?he(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(ft){ge!==ft&&!k&&(i.stencilMask(ft),ge=ft)},setFunc:function(ft,Tn,Be){(xe!==ft||De!==Tn||me!==Be)&&(i.stencilFunc(ft,Tn,Be),xe=ft,De=Tn,me=Be)},setOp:function(ft,Tn,Be){(ae!==ft||Fe!==Tn||Ke!==Be)&&(i.stencilOp(ft,Tn,Be),ae=ft,Fe=Tn,Ke=Be)},setLocked:function(ft){k=ft},setClear:function(ft){vt!==ft&&(i.clearStencil(ft),vt=ft)},reset:function(){k=!1,ge=null,xe=null,De=null,me=null,ae=null,Fe=null,Ke=null,vt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,D=null,A=null,R=new Je(0,0,0),L=0,S=!1,w=null,I=null,H=null,$=null,z=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Q=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),O=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),O=Q>=2);let _e=null,Pe={};const Ee=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),lt=new Pt().fromArray(Ee),ut=new Pt().fromArray(et);function ht(k,ge,xe,De){const me=new Uint8Array(4),ae=i.createTexture();i.bindTexture(k,ae),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<xe;Fe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(ge+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ae}const se={};se[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(ms),ne(!1),ie(Tl),he(i.CULL_FACE),le(pi);function he(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Le(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ye(k,ge){return d[k]!==ge?(i.bindFramebuffer(k,ge),d[k]=ge,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ge),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function ze(k,ge){let xe=f,De=!1;if(k){xe=u.get(ge),xe===void 0&&(xe=[],u.set(ge,xe));const me=k.textures;if(xe.length!==me.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Fe=me.length;ae<Fe;ae++)xe[ae]=i.COLOR_ATTACHMENT0+ae;xe.length=me.length,De=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,De=!0);De&&i.drawBuffers(xe)}function qe(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const _t={[Li]:i.FUNC_ADD,[rd]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};_t[od]=i.MIN,_t[ld]=i.MAX;const N={[cd]:i.ZERO,[hd]:i.ONE,[dd]:i.SRC_COLOR,[ro]:i.SRC_ALPHA,[xd]:i.SRC_ALPHA_SATURATE,[md]:i.DST_COLOR,[fd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[ao]:i.ONE_MINUS_SRC_ALPHA,[gd]:i.ONE_MINUS_DST_COLOR,[pd]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[vd]:i.ONE_MINUS_CONSTANT_COLOR,[yd]:i.CONSTANT_ALPHA,[Md]:i.ONE_MINUS_CONSTANT_ALPHA};function le(k,ge,xe,De,me,ae,Fe,Ke,vt,ft){if(k===pi){x===!0&&(Le(i.BLEND),x=!1);return}if(x===!1&&(he(i.BLEND),x=!0),k!==sd){if(k!==m||ft!==S){if((p!==Li||_!==Li)&&(i.blendEquation(i.FUNC_ADD),p=Li,_=Li),ft)switch(k){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Al:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,y=null,D=null,A=null,R.set(0,0,0),L=0,m=k,S=ft}return}me=me||ge,ae=ae||xe,Fe=Fe||De,(ge!==p||me!==_)&&(i.blendEquationSeparate(_t[ge],_t[me]),p=ge,_=me),(xe!==v||De!==y||ae!==D||Fe!==A)&&(i.blendFuncSeparate(N[xe],N[De],N[ae],N[Fe]),v=xe,y=De,D=ae,A=Fe),(Ke.equals(R)===!1||vt!==L)&&(i.blendColor(Ke.r,Ke.g,Ke.b,vt),R.copy(Ke),L=vt),m=k,S=!1}function re(k,ge){k.side===Dn?Le(i.CULL_FACE):he(i.CULL_FACE);let xe=k.side===sn;ge&&(xe=!xe),ne(xe),k.blending===zi&&k.transparent===!1?le(pi):le(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const De=k.stencilWrite;o.setTest(De),De&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ue(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function ie(k){k!==nd?(he(i.CULL_FACE),k!==I&&(k===Tl?i.cullFace(i.BACK):k===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),I=k}function ye(k){k!==H&&(O&&i.lineWidth(k),H=k)}function ue(k,ge,xe){k?(he(i.POLYGON_OFFSET_FILL),($!==ge||z!==xe)&&(i.polygonOffset(ge,xe),$=ge,z=xe)):Le(i.POLYGON_OFFSET_FILL)}function Se(k){k?he(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Qe(k){k===void 0&&(k=i.TEXTURE0+W-1),_e!==k&&(i.activeTexture(k),_e=k)}function je(k,ge,xe){xe===void 0&&(_e===null?xe=i.TEXTURE0+W-1:xe=_e);let De=Pe[xe];De===void 0&&(De={type:void 0,texture:void 0},Pe[xe]=De),(De.type!==k||De.texture!==ge)&&(_e!==xe&&(i.activeTexture(xe),_e=xe),i.bindTexture(k,ge||se[k]),De.type=k,De.texture=ge)}function P(){const k=Pe[_e];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Oe(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(k){lt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),lt.copy(k))}function $e(k){ut.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ut.copy(k))}function We(k,ge){let xe=c.get(ge);xe===void 0&&(xe=new WeakMap,c.set(ge,xe));let De=xe.get(k);De===void 0&&(De=i.getUniformBlockIndex(ge,k.name),xe.set(k,De))}function be(k,ge){const De=c.get(ge).get(k);l.get(ge)!==De&&(i.uniformBlockBinding(ge,De,k.__bindingPointIndex),l.set(ge,De))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},_e=null,Pe={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,D=null,A=null,R=new Je(0,0,0),L=0,S=!1,w=null,I=null,H=null,$=null,z=null,lt.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Le,bindFramebuffer:Ye,drawBuffers:ze,useProgram:qe,setBlending:le,setMaterial:re,setFlipSided:ne,setCullFace:ie,setLineWidth:ye,setPolygonOffset:ue,setScissorTest:Se,activeTexture:Qe,bindTexture:je,unbindTexture:P,compressedTexImage2D:M,compressedTexImage3D:X,texImage2D:Oe,texImage3D:pe,updateUBOMapping:We,uniformBlockBinding:be,texStorage2D:ve,texStorage3D:Ne,texSubImage2D:j,texSubImage3D:oe,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ue,scissor:Te,viewport:$e,reset:tt}}function zg(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return f?new OffscreenCanvas(P,M):ra("canvas")}function x(P,M,X){let j=1;const oe=je(P);if((oe.width>X||oe.height>X)&&(j=X/Math.max(oe.width,oe.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ee=Math.floor(j*oe.width),Ue=Math.floor(j*oe.height);d===void 0&&(d=g(ee,Ue));const ve=M?g(ee,Ue):d;return ve.width=ee,ve.height=Ue,ve.getContext("2d").drawImage(P,0,0,ee,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ee+"x"+Ue+")."),ve}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,M,X,j,oe=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ee=M;if(M===i.RED&&(X===i.FLOAT&&(ee=i.R32F),X===i.HALF_FLOAT&&(ee=i.R16F),X===i.UNSIGNED_BYTE&&(ee=i.R8)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.R8UI),X===i.UNSIGNED_SHORT&&(ee=i.R16UI),X===i.UNSIGNED_INT&&(ee=i.R32UI),X===i.BYTE&&(ee=i.R8I),X===i.SHORT&&(ee=i.R16I),X===i.INT&&(ee=i.R32I)),M===i.RG&&(X===i.FLOAT&&(ee=i.RG32F),X===i.HALF_FLOAT&&(ee=i.RG16F),X===i.UNSIGNED_BYTE&&(ee=i.RG8)),M===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RG8UI),X===i.UNSIGNED_SHORT&&(ee=i.RG16UI),X===i.UNSIGNED_INT&&(ee=i.RG32UI),X===i.BYTE&&(ee=i.RG8I),X===i.SHORT&&(ee=i.RG16I),X===i.INT&&(ee=i.RG32I)),M===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),X===i.UNSIGNED_INT&&(ee=i.RGB32UI),X===i.BYTE&&(ee=i.RGB8I),X===i.SHORT&&(ee=i.RGB16I),X===i.INT&&(ee=i.RGB32I)),M===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),X===i.UNSIGNED_INT&&(ee=i.RGBA32UI),X===i.BYTE&&(ee=i.RGBA8I),X===i.SHORT&&(ee=i.RGBA16I),X===i.INT&&(ee=i.RGBA32I)),M===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),M===i.RGBA){const Ue=oe?na:gt.getTransfer(j);X===i.FLOAT&&(ee=i.RGBA32F),X===i.HALF_FLOAT&&(ee=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ee=Ue===Mt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(P,M){let X;return P?M===null||M===ki||M===nr?X=i.DEPTH24_STENCIL8:M===kn?X=i.DEPTH32F_STENCIL8:M===tr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ki||M===nr?X=i.DEPTH_COMPONENT24:M===kn?X=i.DEPTH_COMPONENT32F:M===tr&&(X=i.DEPTH_COMPONENT16),X}function D(P,M){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==gn&&P.minFilter!==Fn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function A(P){const M=P.target;M.removeEventListener("dispose",A),L(M),M.isVideoTexture&&h.delete(M)}function R(P){const M=P.target;M.removeEventListener("dispose",R),w(M)}function L(P){const M=n.get(P);if(M.__webglInit===void 0)return;const X=P.source,j=u.get(X);if(j){const oe=j[M.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(P),Object.keys(j).length===0&&u.delete(X)}n.remove(P)}function S(P){const M=n.get(P);i.deleteTexture(M.__webglTexture);const X=P.source,j=u.get(X);delete j[M.__cacheKey],a.memory.textures--}function w(P){const M=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let oe=0;oe<M.__webglFramebuffer[j].length;oe++)i.deleteFramebuffer(M.__webglFramebuffer[j][oe]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const X=P.textures;for(let j=0,oe=X.length;j<oe;j++){const ee=n.get(X[j]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(X[j])}n.remove(P)}let I=0;function H(){I=0}function $(){const P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function z(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function W(P,M){const X=n.get(P);if(P.isVideoTexture&&Se(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){const j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(X,P,M);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function O(P,M){const X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){se(X,P,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function Q(P,M){const X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){se(X,P,M);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function K(P,M){const X=n.get(P);if(P.version>0&&X.__version!==P.version){he(X,P,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}const _e={[ta]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},Pe={[gn]:i.NEAREST,[Pd]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},Ee={[Ud]:i.NEVER,[Bd]:i.ALWAYS,[Nd]:i.LESS,[rh]:i.LEQUAL,[zd]:i.EQUAL,[Od]:i.GEQUAL,[Fd]:i.GREATER,[kd]:i.NOTEQUAL};function et(P,M){if(M.type===kn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Fn||M.magFilter===Sa||M.magFilter===mr||M.magFilter===Ni||M.minFilter===Fn||M.minFilter===Sa||M.minFilter===mr||M.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,_e[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,_e[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,_e[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Pe[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Pe[M.minFilter]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===gn||M.minFilter!==mr&&M.minFilter!==Ni||M.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function lt(P,M){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",A));const j=M.source;let oe=u.get(j);oe===void 0&&(oe={},u.set(j,oe));const ee=z(M);if(ee!==P.__cacheKey){oe[ee]===void 0&&(oe[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),oe[ee].usedTimes++;const Ue=oe[P.__cacheKey];Ue!==void 0&&(oe[P.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(M)),P.__cacheKey=ee,P.__webglTexture=oe[ee].texture}return X}function ut(P,M,X){return Math.floor(Math.floor(P/X)/M)}function ht(P,M,X,j){const ee=P.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,X,j,M.data);else{ee.sort((pe,Te)=>pe.start-Te.start);let Ue=0;for(let pe=1;pe<ee.length;pe++){const Te=ee[Ue],$e=ee[pe],We=Te.start+Te.count,be=ut($e.start,M.width,4),tt=ut(Te.start,M.width,4);$e.start<=We+1&&be===tt&&ut($e.start+$e.count-1,M.width,4)===be?Te.count=Math.max(Te.count,$e.start+$e.count-Te.start):(++Ue,ee[Ue]=$e)}ee.length=Ue+1;const ve=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let pe=0,Te=ee.length;pe<Te;pe++){const $e=ee[pe],We=Math.floor($e.start/4),be=Math.ceil($e.count/4),tt=We%M.width,k=Math.floor(We/M.width),ge=be,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,tt,k,ge,xe,X,j,M.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function se(P,M,X){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);const oe=lt(P,M),ee=M.source;t.bindTexture(j,P.__webglTexture,i.TEXTURE0+X);const Ue=n.get(ee);if(ee.version!==Ue.__version||oe===!0){t.activeTexture(i.TEXTURE0+X);const ve=gt.getPrimaries(gt.workingColorSpace),Ne=M.colorSpace===ui?null:gt.getPrimaries(M.colorSpace),Oe=M.colorSpace===ui||ve===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let pe=x(M.image,!1,s.maxTextureSize);pe=Qe(M,pe);const Te=r.convert(M.format,M.colorSpace),$e=r.convert(M.type);let We=y(M.internalFormat,Te,$e,M.colorSpace,M.isVideoTexture);et(j,M);let be;const tt=M.mipmaps,k=M.isVideoTexture!==!0,ge=Ue.__version===void 0||oe===!0,xe=ee.dataReady,De=D(M,pe);if(M.isDepthTexture)We=_(M.format===sr,M.type),ge&&(k?t.texStorage2D(i.TEXTURE_2D,1,We,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,We,pe.width,pe.height,0,Te,$e,null));else if(M.isDataTexture)if(tt.length>0){k&&ge&&t.texStorage2D(i.TEXTURE_2D,De,We,tt[0].width,tt[0].height);for(let me=0,ae=tt.length;me<ae;me++)be=tt[me],k?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,be.width,be.height,Te,$e,be.data):t.texImage2D(i.TEXTURE_2D,me,We,be.width,be.height,0,Te,$e,be.data);M.generateMipmaps=!1}else k?(ge&&t.texStorage2D(i.TEXTURE_2D,De,We,pe.width,pe.height),xe&&ht(M,pe,Te,$e)):t.texImage2D(i.TEXTURE_2D,0,We,pe.width,pe.height,0,Te,$e,pe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){k&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,We,tt[0].width,tt[0].height,pe.depth);for(let me=0,ae=tt.length;me<ae;me++)if(be=tt[me],M.format!==In)if(Te!==null)if(k){if(xe)if(M.layerUpdates.size>0){const Fe=hc(be.width,be.height,M.format,M.type);for(const Ke of M.layerUpdates){const vt=be.data.subarray(Ke*Fe/be.data.BYTES_PER_ELEMENT,(Ke+1)*Fe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ke,be.width,be.height,1,Te,vt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,be.width,be.height,pe.depth,Te,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,We,be.width,be.height,pe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,be.width,be.height,pe.depth,Te,$e,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,We,be.width,be.height,pe.depth,0,Te,$e,be.data)}else{k&&ge&&t.texStorage2D(i.TEXTURE_2D,De,We,tt[0].width,tt[0].height);for(let me=0,ae=tt.length;me<ae;me++)be=tt[me],M.format!==In?Te!==null?k?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,be.width,be.height,Te,be.data):t.compressedTexImage2D(i.TEXTURE_2D,me,We,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,be.width,be.height,Te,$e,be.data):t.texImage2D(i.TEXTURE_2D,me,We,be.width,be.height,0,Te,$e,be.data)}else if(M.isDataArrayTexture)if(k){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,We,pe.width,pe.height,pe.depth),xe)if(M.layerUpdates.size>0){const me=hc(pe.width,pe.height,M.format,M.type);for(const ae of M.layerUpdates){const Fe=pe.data.subarray(ae*me/pe.data.BYTES_PER_ELEMENT,(ae+1)*me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,pe.width,pe.height,1,Te,$e,Fe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,$e,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,pe.width,pe.height,pe.depth,0,Te,$e,pe.data);else if(M.isData3DTexture)k?(ge&&t.texStorage3D(i.TEXTURE_3D,De,We,pe.width,pe.height,pe.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,$e,pe.data)):t.texImage3D(i.TEXTURE_3D,0,We,pe.width,pe.height,pe.depth,0,Te,$e,pe.data);else if(M.isFramebufferTexture){if(ge)if(k)t.texStorage2D(i.TEXTURE_2D,De,We,pe.width,pe.height);else{let me=pe.width,ae=pe.height;for(let Fe=0;Fe<De;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,We,me,ae,0,Te,$e,null),me>>=1,ae>>=1}}else if(tt.length>0){if(k&&ge){const me=je(tt[0]);t.texStorage2D(i.TEXTURE_2D,De,We,me.width,me.height)}for(let me=0,ae=tt.length;me<ae;me++)be=tt[me],k?xe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Te,$e,be):t.texImage2D(i.TEXTURE_2D,me,We,Te,$e,be);M.generateMipmaps=!1}else if(k){if(ge){const me=je(pe);t.texStorage2D(i.TEXTURE_2D,De,We,me.width,me.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,$e,pe)}else t.texImage2D(i.TEXTURE_2D,0,We,Te,$e,pe);m(M)&&p(j),Ue.__version=ee.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function he(P,M,X){if(M.image.length!==6)return;const j=lt(P,M),oe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);const ee=n.get(oe);if(oe.version!==ee.__version||j===!0){t.activeTexture(i.TEXTURE0+X);const Ue=gt.getPrimaries(gt.workingColorSpace),ve=M.colorSpace===ui?null:gt.getPrimaries(M.colorSpace),Ne=M.colorSpace===ui||Ue===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Oe=M.isCompressedTexture||M.image[0].isCompressedTexture,pe=M.image[0]&&M.image[0].isDataTexture,Te=[];for(let ae=0;ae<6;ae++)!Oe&&!pe?Te[ae]=x(M.image[ae],!0,s.maxCubemapSize):Te[ae]=pe?M.image[ae].image:M.image[ae],Te[ae]=Qe(M,Te[ae]);const $e=Te[0],We=r.convert(M.format,M.colorSpace),be=r.convert(M.type),tt=y(M.internalFormat,We,be,M.colorSpace),k=M.isVideoTexture!==!0,ge=ee.__version===void 0||j===!0,xe=oe.dataReady;let De=D(M,$e);et(i.TEXTURE_CUBE_MAP,M);let me;if(Oe){k&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,tt,$e.width,$e.height);for(let ae=0;ae<6;ae++){me=Te[ae].mipmaps;for(let Fe=0;Fe<me.length;Fe++){const Ke=me[Fe];M.format!==In?We!==null?k?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,0,0,Ke.width,Ke.height,We,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,tt,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,0,0,Ke.width,Ke.height,We,be,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe,tt,Ke.width,Ke.height,0,We,be,Ke.data)}}}else{if(me=M.mipmaps,k&&ge){me.length>0&&De++;const ae=je(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,tt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(pe){k?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Te[ae].width,Te[ae].height,We,be,Te[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,tt,Te[ae].width,Te[ae].height,0,We,be,Te[ae].data);for(let Fe=0;Fe<me.length;Fe++){const vt=me[Fe].image[ae].image;k?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,0,0,vt.width,vt.height,We,be,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,tt,vt.width,vt.height,0,We,be,vt.data)}}else{k?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,We,be,Te[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,tt,We,be,Te[ae]);for(let Fe=0;Fe<me.length;Fe++){const Ke=me[Fe];k?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,0,0,We,be,Ke.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Fe+1,tt,We,be,Ke.image[ae])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),ee.__version=oe.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Le(P,M,X,j,oe,ee){const Ue=r.convert(X.format,X.colorSpace),ve=r.convert(X.type),Ne=y(X.internalFormat,Ue,ve,X.colorSpace),Oe=n.get(M),pe=n.get(X);if(pe.__renderTarget=M,!Oe.__hasExternalTextures){const Te=Math.max(1,M.width>>ee),$e=Math.max(1,M.height>>ee);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ee,Ne,Te,$e,M.depth,0,Ue,ve,null):t.texImage2D(oe,ee,Ne,Te,$e,0,Ue,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ue(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,oe,pe.__webglTexture,0,ye(M)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,oe,pe.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(P,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){const j=M.depthTexture,oe=j&&j.isDepthTexture?j.type:null,ee=_(M.stencilBuffer,oe),Ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=ye(M);ue(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,ee,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,P)}else{const j=M.textures;for(let oe=0;oe<j.length;oe++){const ee=j[oe],Ue=r.convert(ee.format,ee.colorSpace),ve=r.convert(ee.type),Ne=y(ee.internalFormat,Ue,ve,ee.colorSpace),Oe=ye(M);X&&ue(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ne,M.width,M.height):ue(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Ne,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);const oe=j.__webglTexture,ee=ye(M);if(M.depthTexture.format===ir)ue(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(M.depthTexture.format===sr)ue(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function qe(P){const M=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const oe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",oe)};j.addEventListener("dispose",oe),M.__depthDisposeCallback=oe}M.__boundDepthTexture=j}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const j=P.texture.mipmaps;j&&j.length>0?ze(M.__webglFramebuffer[0],P):ze(M.__webglFramebuffer,P)}else if(X){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),Ye(M.__webglDepthbuffer[j],P,!1);else{const oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ee)}}else{const j=P.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ye(M.__webglDepthbuffer,P,!1);else{const oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(P,M,X){const j=n.get(P);M!==void 0&&Le(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&qe(P)}function N(P){const M=P.texture,X=n.get(P),j=n.get(M);P.addEventListener("dispose",R);const oe=P.textures,ee=P.isWebGLCubeRenderTarget===!0,Ue=oe.length>1;if(Ue||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,a.memory.textures++),ee){X.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[ve]=[];for(let Ne=0;Ne<M.mipmaps.length;Ne++)X.__webglFramebuffer[ve][Ne]=i.createFramebuffer()}else X.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let ve=0;ve<M.mipmaps.length;ve++)X.__webglFramebuffer[ve]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let ve=0,Ne=oe.length;ve<Ne;ve++){const Oe=n.get(oe[ve]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ue(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ve=0;ve<oe.length;ve++){const Ne=oe[ve];X.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ve]);const Oe=r.convert(Ne.format,Ne.colorSpace),pe=r.convert(Ne.type),Te=y(Ne.internalFormat,Oe,pe,Ne.colorSpace,P.isXRRenderTarget===!0),$e=ye(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,Te,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,X.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),et(i.TEXTURE_CUBE_MAP,M);for(let ve=0;ve<6;ve++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ne=0;Ne<M.mipmaps.length;Ne++)Le(X.__webglFramebuffer[ve][Ne],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ne);else Le(X.__webglFramebuffer[ve],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ve=0,Ne=oe.length;ve<Ne;ve++){const Oe=oe[ve],pe=n.get(Oe);let Te=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,pe.__webglTexture),et(Te,Oe),Le(X.__webglFramebuffer,P,Oe,i.COLOR_ATTACHMENT0+ve,Te,0),m(Oe)&&p(Te)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,j.__webglTexture),et(ve,M),M.mipmaps&&M.mipmaps.length>0)for(let Ne=0;Ne<M.mipmaps.length;Ne++)Le(X.__webglFramebuffer[Ne],P,M,i.COLOR_ATTACHMENT0,ve,Ne);else Le(X.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,ve,0);m(M)&&p(ve),t.unbindTexture()}P.depthBuffer&&qe(P)}function le(P){const M=P.textures;for(let X=0,j=M.length;X<j;X++){const oe=M[X];if(m(oe)){const ee=v(P),Ue=n.get(oe).__webglTexture;t.bindTexture(ee,Ue),p(ee),t.unbindTexture()}}}const re=[],ne=[];function ie(P){if(P.samples>0){if(ue(P)===!1){const M=P.textures,X=P.width,j=P.height;let oe=i.COLOR_BUFFER_BIT;const ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(P),ve=M.length>1;if(ve)for(let Oe=0;Oe<M.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Ne=P.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Oe=0;Oe<M.length;Oe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Oe]);const pe=n.get(M[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,X,j,0,0,X,j,oe,i.NEAREST),l===!0&&(re.length=0,ne.length=0,re.push(i.COLOR_ATTACHMENT0+Oe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(re.push(ee),ne.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Oe=0;Oe<M.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Oe]);const pe=n.get(M[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ye(P){return Math.min(s.maxSamples,P.samples)}function ue(P){const M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Se(P){const M=a.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function Qe(P,M){const X=P.colorSpace,j=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==_s&&X!==ui&&(gt.getTransfer(X)===Mt?(j!==In||oe!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}function je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=H,this.setTexture2D=W,this.setTexture2DArray=O,this.setTexture3D=Q,this.setTextureCube=K,this.rebindTextures=_t,this.setupRenderTarget=N,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=ue}function Fg(i,e){function t(n,s=ui){let r;const a=gt.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return i.BYTE;if(n===jc)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===hr)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===nh)return i.RGB;if(n===In)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===al)return i.RED_INTEGER;if(n===ih)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===$r||n===Kr||n===Zr||n===Jr)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===vo||n===yo||n===Mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===wo||n===bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===wo)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Eo||n===To||n===Ao||n===Ro||n===Co||n===Po||n===Do||n===Lo||n===Io||n===Uo||n===No||n===zo||n===Fo||n===ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===To)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===Bo||n===Ho)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vo||n===Go||n===Wo||n===Xo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`;class Bg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new vh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Vn({vertexShader:kg,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hg extends bs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Bg,p={},v=t.getContextAttributes();let y=null,_=null;const D=[],A=[],R=new Me;let L=null;const S=new mn;S.viewport=new Pt;const w=new mn;w.viewport=new Pt;const I=[S,w],H=new lf;let $=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let he=D[se];return he===void 0&&(he=new Xa,D[se]=he),he.getTargetRaySpace()},this.getControllerGrip=function(se){let he=D[se];return he===void 0&&(he=new Xa,D[se]=he),he.getGripSpace()},this.getHand=function(se){let he=D[se];return he===void 0&&(he=new Xa,D[se]=he),he.getHandSpace()};function W(se){const he=A.indexOf(se.inputSource);if(he===-1)return;const Le=D[he];Le!==void 0&&(Le.update(se.inputSource,se.frame,c||a),Le.dispatchEvent({type:se.type,data:se.inputSource}))}function O(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Q);for(let se=0;se<D.length;se++){const he=A[se];he!==null&&(A[se]=null,D[se].disconnect(he))}$=null,z=null,m.reset();for(const se in p)delete p[se];e.setRenderTarget(y),f=null,u=null,d=null,s=null,_=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ye=null,ze=null;v.depth&&(ze=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=v.stencil?sr:ir,Ye=v.stencil?nr:ki);const qe={colorFormat:t.RGBA8,depthFormat:ze,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Oi(u.textureWidth,u.textureHeight,{format:In,type:Hn,depthTexture:new _h(u.textureWidth,u.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Oi(f.framebufferWidth,f.framebufferHeight,{format:In,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(se){for(let he=0;he<se.removed.length;he++){const Le=se.removed[he],Ye=A.indexOf(Le);Ye>=0&&(A[Ye]=null,D[Ye].disconnect(Le))}for(let he=0;he<se.added.length;he++){const Le=se.added[he];let Ye=A.indexOf(Le);if(Ye===-1){for(let qe=0;qe<D.length;qe++)if(qe>=A.length){A.push(Le),Ye=qe;break}else if(A[qe]===null){A[qe]=Le,Ye=qe;break}if(Ye===-1)break}const ze=D[Ye];ze&&ze.connect(Le)}}const K=new F,_e=new F;function Pe(se,he,Le){K.setFromMatrixPosition(he.matrixWorld),_e.setFromMatrixPosition(Le.matrixWorld);const Ye=K.distanceTo(_e),ze=he.projectionMatrix.elements,qe=Le.projectionMatrix.elements,_t=ze[14]/(ze[10]-1),N=ze[14]/(ze[10]+1),le=(ze[9]+1)/ze[5],re=(ze[9]-1)/ze[5],ne=(ze[8]-1)/ze[0],ie=(qe[8]+1)/qe[0],ye=_t*ne,ue=_t*ie,Se=Ye/(-ne+ie),Qe=Se*-ne;if(he.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Qe),se.translateZ(Se),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),ze[10]===-1)se.projectionMatrix.copy(he.projectionMatrix),se.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const je=_t+Se,P=N+Se,M=ye-Qe,X=ue+(Ye-Qe),j=le*N/P*je,oe=re*N/P*je;se.projectionMatrix.makePerspective(M,X,j,oe,je,P),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function Ee(se,he){he===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(he.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let he=se.near,Le=se.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(Le=m.depthFar)),H.near=w.near=S.near=he,H.far=w.far=S.far=Le,($!==H.near||z!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),$=H.near,z=H.far),H.layers.mask=se.layers.mask|6,S.layers.mask=H.layers.mask&3,w.layers.mask=H.layers.mask&5;const Ye=se.parent,ze=H.cameras;Ee(H,Ye);for(let qe=0;qe<ze.length;qe++)Ee(ze[qe],Ye);ze.length===2?Pe(H,S,w):H.projectionMatrix.copy(S.projectionMatrix),et(se,H,Ye)};function et(se,he,Le){Le===null?se.matrix.copy(he.matrixWorld):(se.matrix.copy(Le.matrixWorld),se.matrix.invert(),se.matrix.multiply(he.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(he.projectionMatrix),se.projectionMatrixInverse.copy(he.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=sa*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(se){l=se,u!==null&&(u.fixedFoveation=se),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=se)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(se){return p[se]};let lt=null;function ut(se,he){if(h=he.getViewerPose(c||a),g=he,h!==null){const Le=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ye=!1;Le.length!==H.cameras.length&&(H.cameras.length=0,Ye=!0);for(let N=0;N<Le.length;N++){const le=Le[N];let re=null;if(f!==null)re=f.getViewport(le);else{const ie=d.getViewSubImage(u,le);re=ie.viewport,N===0&&(e.setRenderTargetTextures(_,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(_))}let ne=I[N];ne===void 0&&(ne=new mn,ne.layers.enable(N),ne.viewport=new Pt,I[N]=ne),ne.matrix.fromArray(le.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(le.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(re.x,re.y,re.width,re.height),N===0&&(H.matrix.copy(ne.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ye===!0&&H.cameras.push(ne)}const ze=s.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const N=d.getDepthInformation(Le[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(ze&&ze.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let N=0;N<Le.length;N++){const le=Le[N].camera;if(le){let re=p[le];re||(re=new vh,p[le]=re);const ne=d.getCameraImage(le);re.sourceTexture=ne}}}}for(let Le=0;Le<D.length;Le++){const Ye=A[Le],ze=D[Le];Ye!==null&&ze!==void 0&&ze.update(Ye,he,c||a)}lt&&lt(se,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),g=null}const ht=new Lh;ht.setAnimationLoop(ut),this.setAnimationLoop=function(se){lt=se},this.dispose=function(){}}}const Ri=new En,Vg=new yt;function Gg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,fh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Ri.copy(_),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),m.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(Ri)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wg(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));const D=y.program;n.updateUBOMapping(v,D);const A=e.render.frame;r[v.id]!==A&&(u(v),r[v.id]=A)}function h(v){const y=d();v.__bindingPointIndex=y;const _=i.createBuffer(),D=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const y=s[v.id],_=v.uniforms,D=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=_.length;A<R;A++){const L=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,w=L.length;S<w;S++){const I=L[S];if(f(I,A,S,D)===!0){const H=I.__offset,$=Array.isArray(I.value)?I.value:[I.value];let z=0;for(let W=0;W<$.length;W++){const O=$[W],Q=x(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,H+z,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,z),z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,_,D){const A=v.value,R=y+"_"+_;if(D[R]===void 0)return typeof A=="number"||typeof A=="boolean"?D[R]=A:D[R]=A.clone(),!0;{const L=D[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return D[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(v){const y=v.uniforms;let _=0;const D=16;for(let R=0,L=y.length;R<L;R++){const S=Array.isArray(y[R])?y[R]:[y[R]];for(let w=0,I=S.length;w<I;w++){const H=S[w],$=Array.isArray(H.value)?H.value:[H.value];for(let z=0,W=$.length;z<W;z++){const O=$[z],Q=x(O),K=_%D,_e=K%Q.boundary,Pe=K+_e;_+=_e,Pe!==0&&D-Pe<Q.storage&&(_+=D-Pe),H.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=Q.storage}}}const A=_%D;return A>0&&(_+=D-A),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Xg{constructor(e={}){const{canvas:t=Vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let D=!1;this._outputColorSpace=ln;let A=0,R=0,L=null,S=-1,w=null;const I=new Pt,H=new Pt;let $=null;const z=new Je(0);let W=0,O=t.width,Q=t.height,K=1,_e=null,Pe=null;const Ee=new Pt(0,0,O,Q),et=new Pt(0,0,O,Q);let lt=!1;const ut=new ul;let ht=!1,se=!1;const he=new yt,Le=new F,Ye=new Pt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function _t(){return L===null?K:1}let N=n;function le(T,V){return t.getContext(T,V)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tl}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",me,!1),N===null){const V="webgl2";if(N=le(V,T),N===null)throw le(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let re,ne,ie,ye,ue,Se,Qe,je,P,M,X,j,oe,ee,Ue,ve,Ne,Oe,pe,Te,$e,We,be,tt;function k(){re=new tm(N),re.init(),We=new Fg(N,re),ne=new $0(N,re,e,We),ie=new Ng(N,re),ne.reversedDepthBuffer&&u&&ie.buffers.depth.setReversed(!0),ye=new sm(N),ue=new Sg,Se=new zg(N,re,ie,ue,ne,We,ye),Qe=new Z0(_),je=new em(_),P=new hf(N),be=new Y0(N,P),M=new nm(N,P,ye,be),X=new am(N,M,P,ye),pe=new rm(N,ne,Se),ve=new K0(ue),j=new Mg(_,Qe,je,re,ne,be,ve),oe=new Gg(_,ue),ee=new bg,Ue=new Pg(re),Oe=new X0(_,Qe,je,ie,X,f,l),Ne=new Ig(_,X,ne),tt=new Wg(N,ye,ne,ie),Te=new q0(N,re,ye),$e=new im(N,re,ye),ye.programs=j.programs,_.capabilities=ne,_.extensions=re,_.properties=ue,_.renderLists=ee,_.shadowMap=Ne,_.state=ie,_.info=ye}k();const ge=new Hg(_,N);this.xr=ge,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(O,Q,!1))},this.getSize=function(T){return T.set(O,Q)},this.setSize=function(T,V,Z=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,Q=V,t.width=Math.floor(T*K),t.height=Math.floor(V*K),Z===!0&&(t.style.width=T+"px",t.style.height=V+"px"),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(O*K,Q*K).floor()},this.setDrawingBufferSize=function(T,V,Z){O=T,Q=V,K=Z,t.width=Math.floor(T*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(Ee)},this.setViewport=function(T,V,Z,J){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,V,Z,J),ie.viewport(I.copy(Ee).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,V,Z,J){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,V,Z,J),ie.scissor(H.copy(et).multiplyScalar(K).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(T){ie.setScissorTest(lt=T)},this.setOpaqueSort=function(T){_e=T},this.setTransparentSort=function(T){Pe=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,Z=!0){let J=0;if(T){let b=!1;if(L!==null){const E=L.texture.format;b=E===ll||E===ol||E===al}if(b){const E=L.texture.type,C=E===Hn||E===ki||E===tr||E===nr||E===il||E===sl,U=Oe.getClearColor(),B=Oe.getClearAlpha(),Y=U.r,te=U.g,de=U.b;C?(g[0]=Y,g[1]=te,g[2]=de,g[3]=B,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Y,x[1]=te,x[2]=de,x[3]=B,N.clearBufferiv(N.COLOR,0,x))}else J|=N.COLOR_BUFFER_BIT}V&&(J|=N.DEPTH_BUFFER_BIT),Z&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Oe.dispose(),ee.dispose(),Ue.dispose(),ue.dispose(),Qe.dispose(),je.dispose(),X.dispose(),be.dispose(),tt.dispose(),j.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Be),ge.removeEventListener("sessionend",Cs),At.stop()};function xe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const T=ye.autoReset,V=Ne.enabled,Z=Ne.autoUpdate,J=Ne.needsUpdate,b=Ne.type;k(),ye.autoReset=T,Ne.enabled=V,Ne.autoUpdate=Z,Ne.needsUpdate=J,Ne.type=b}function me(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ae(T){const V=T.target;V.removeEventListener("dispose",ae),Fe(V)}function Fe(T){Ke(T),ue.remove(T)}function Ke(T){const V=ue.get(T).programs;V!==void 0&&(V.forEach(function(Z){j.releaseProgram(Z)}),T.isShaderMaterial&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,Z,J,b,E){V===null&&(V=ze);const C=b.isMesh&&b.matrixWorld.determinant()<0,U=dr(T,V,Z,J,b);ie.setMaterial(J,C);let B=Z.index,Y=1;if(J.wireframe===!0){if(B=M.getWireframeAttribute(Z),B===void 0)return;Y=2}const te=Z.drawRange,de=Z.attributes.position;let ke=te.start*Y,Ze=(te.start+te.count)*Y;E!==null&&(ke=Math.max(ke,E.start*Y),Ze=Math.min(Ze,(E.start+E.count)*Y)),B!==null?(ke=Math.max(ke,0),Ze=Math.min(Ze,B.count)):de!=null&&(ke=Math.max(ke,0),Ze=Math.min(Ze,de.count));const nt=Ze-ke;if(nt<0||nt===1/0)return;be.setup(b,J,U,Z,B);let dt,it=Te;if(B!==null&&(dt=P.get(B),it=$e,it.setIndex(dt)),b.isMesh)J.wireframe===!0?(ie.setLineWidth(J.wireframeLinewidth*_t()),it.setMode(N.LINES)):it.setMode(N.TRIANGLES);else if(b.isLine){let He=J.linewidth;He===void 0&&(He=1),ie.setLineWidth(He*_t()),b.isLineSegments?it.setMode(N.LINES):b.isLineLoop?it.setMode(N.LINE_LOOP):it.setMode(N.LINE_STRIP)}else b.isPoints?it.setMode(N.POINTS):b.isSprite&&it.setMode(N.TRIANGLES);if(b.isBatchedMesh)if(b._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount,b._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))it.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else{const He=b._multiDrawStarts,pt=b._multiDrawCounts,ot=b._multiDrawCount,Vt=B?P.get(B).bytesPerElement:1,Yi=ue.get(J).currentProgram.getUniforms();for(let un=0;un<ot;un++)Yi.setValue(N,"_gl_DrawID",un),it.render(He[un]/Vt,pt[un])}else if(b.isInstancedMesh)it.renderInstances(ke,nt,b.count);else if(Z.isInstancedBufferGeometry){const He=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,pt=Math.min(Z.instanceCount,He);it.renderInstances(ke,nt,pt)}else it.render(ke,nt)};function vt(T,V,Z){T.transparent===!0&&T.side===Dn&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,Xn(T,V,Z),T.side=vi,T.needsUpdate=!0,Xn(T,V,Z),T.side=Dn):Xn(T,V,Z)}this.compile=function(T,V,Z=null){Z===null&&(Z=T),p=Ue.get(Z),p.init(V),y.push(p),Z.traverseVisible(function(b){b.isLight&&b.layers.test(V.layers)&&(p.pushLight(b),b.castShadow&&p.pushShadow(b))}),T!==Z&&T.traverseVisible(function(b){b.isLight&&b.layers.test(V.layers)&&(p.pushLight(b),b.castShadow&&p.pushShadow(b))}),p.setupLights();const J=new Set;return T.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;const E=b.material;if(E)if(Array.isArray(E))for(let C=0;C<E.length;C++){const U=E[C];vt(U,Z,b),J.add(U)}else vt(E,Z,b),J.add(E)}),p=y.pop(),J},this.compileAsync=function(T,V,Z=null){const J=this.compile(T,V,Z);return new Promise(b=>{function E(){if(J.forEach(function(C){ue.get(C).currentProgram.isReady()&&J.delete(C)}),J.size===0){b(T);return}setTimeout(E,10)}re.get("KHR_parallel_shader_compile")!==null?E():setTimeout(E,10)})};let ft=null;function Tn(T){ft&&ft(T)}function Be(){At.stop()}function Cs(){At.start()}const At=new Lh;At.setAnimationLoop(Tn),typeof self<"u"&&At.setContext(self),this.setAnimationLoop=function(T){ft=T,ge.setAnimationLoop(T),T===null?At.stop():At.start()},ge.addEventListener("sessionstart",Be),ge.addEventListener("sessionend",Cs),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(V),V=ge.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,V,L),p=Ue.get(T,y.length),p.init(V),y.push(p),he.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ut.setFromProjectionMatrix(he,On,V.reversedDepth),se=this.localClippingEnabled,ht=ve.init(this.clippingPlanes,se),m=ee.get(T,v.length),m.init(),v.push(m),ge.enabled===!0&&ge.isPresenting===!0){const E=_.xr.getDepthSensingMesh();E!==null&&Yt(E,V,-1/0,_.sortObjects)}Yt(T,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(_e,Pe),qe=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,qe&&Oe.addToRenderList(m,T),this.info.render.frame++,ht===!0&&ve.beginShadows();const Z=p.state.shadowsArray;Ne.render(Z,T,V),ht===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,b=m.transmissive;if(p.setupLights(),V.isArrayCamera){const E=V.cameras;if(b.length>0)for(let C=0,U=E.length;C<U;C++){const B=E[C];_n(J,b,T,B)}qe&&Oe.render(T);for(let C=0,U=E.length;C<U;C++){const B=E[C];hn(m,T,B,B.viewport)}}else b.length>0&&_n(J,b,T,V),qe&&Oe.render(T),hn(m,T,V);L!==null&&R===0&&(Se.updateMultisampleRenderTarget(L),Se.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(_,T,V),be.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],ht===!0&&ve.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Yt(T,V,Z,J){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ut.intersectsSprite(T)){J&&Ye.setFromMatrixPosition(T.matrixWorld).applyMatrix4(he);const C=X.update(T),U=T.material;U.visible&&m.push(T,C,U,Z,Ye.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ut.intersectsObject(T))){const C=X.update(T),U=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ye.copy(T.boundingSphere.center)):(C.boundingSphere===null&&C.computeBoundingSphere(),Ye.copy(C.boundingSphere.center)),Ye.applyMatrix4(T.matrixWorld).applyMatrix4(he)),Array.isArray(U)){const B=C.groups;for(let Y=0,te=B.length;Y<te;Y++){const de=B[Y],ke=U[de.materialIndex];ke&&ke.visible&&m.push(T,C,ke,Z,Ye.z,de)}}else U.visible&&m.push(T,C,U,Z,Ye.z,null)}}const E=T.children;for(let C=0,U=E.length;C<U;C++)Yt(E[C],V,Z,J)}function hn(T,V,Z,J){const b=T.opaque,E=T.transmissive,C=T.transparent;p.setupLightsView(Z),ht===!0&&ve.setGlobalState(_.clippingPlanes,Z),J&&ie.viewport(I.copy(J)),b.length>0&&si(b,V,Z),E.length>0&&si(E,V,Z),C.length>0&&si(C,V,Z),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function _n(T,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Oi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?hr:Hn,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const E=p.state.transmissionRenderTarget[J.id],C=J.viewport||I;E.setSize(C.z*_.transmissionResolutionScale,C.w*_.transmissionResolutionScale);const U=_.getRenderTarget(),B=_.getActiveCubeFace(),Y=_.getActiveMipmapLevel();_.setRenderTarget(E),_.getClearColor(z),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),qe&&Oe.render(Z);const te=_.toneMapping;_.toneMapping=mi;const de=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),ht===!0&&ve.setGlobalState(_.clippingPlanes,J),si(T,Z,J),Se.updateMultisampleRenderTarget(E),Se.updateRenderTargetMipmap(E),re.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ze=0,nt=V.length;Ze<nt;Ze++){const dt=V[Ze],it=dt.object,He=dt.geometry,pt=dt.material,ot=dt.group;if(pt.side===Dn&&it.layers.test(J.layers)){const Vt=pt.side;pt.side=sn,pt.needsUpdate=!0,dn(it,Z,J,He,pt,ot),pt.side=Vt,pt.needsUpdate=!0,ke=!0}}ke===!0&&(Se.updateMultisampleRenderTarget(E),Se.updateRenderTargetMipmap(E))}_.setRenderTarget(U,B,Y),_.setClearColor(z,W),de!==void 0&&(J.viewport=de),_.toneMapping=te}function si(T,V,Z){const J=V.isScene===!0?V.overrideMaterial:null;for(let b=0,E=T.length;b<E;b++){const C=T[b],U=C.object,B=C.geometry,Y=C.group;let te=C.material;te.allowOverride===!0&&J!==null&&(te=J),U.layers.test(Z.layers)&&dn(U,V,Z,B,te,Y)}}function dn(T,V,Z,J,b,E){T.onBeforeRender(_,V,Z,J,b,E),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),b.onBeforeRender(_,V,Z,J,T,E),b.transparent===!0&&b.side===Dn&&b.forceSinglePass===!1?(b.side=sn,b.needsUpdate=!0,_.renderBufferDirect(Z,V,J,b,T,E),b.side=vi,b.needsUpdate=!0,_.renderBufferDirect(Z,V,J,b,T,E),b.side=Dn):_.renderBufferDirect(Z,V,J,b,T,E),T.onAfterRender(_,V,Z,J,b,E)}function Xn(T,V,Z){V.isScene!==!0&&(V=ze);const J=ue.get(T),b=p.state.lights,E=p.state.shadowsArray,C=b.state.version,U=j.getParameters(T,b.state,E,V,Z),B=j.getProgramCacheKey(U);let Y=J.programs;J.environment=T.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(T.isMeshStandardMaterial?je:Qe).get(T.envMap||J.environment),J.envMapRotation=J.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Y===void 0&&(T.addEventListener("dispose",ae),Y=new Map,J.programs=Y);let te=Y.get(B);if(te!==void 0){if(J.currentProgram===te&&J.lightsStateVersion===C)return Ds(T,U),te}else U.uniforms=j.getUniforms(T),T.onBeforeCompile(U,_),te=j.acquireProgram(U,B),Y.set(B,te),J.uniforms=U.uniforms;const de=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(de.clippingPlanes=ve.uniform),Ds(T,U),J.needsLights=ri(T),J.lightsStateVersion=C,J.needsLights&&(de.ambientLightColor.value=b.state.ambient,de.lightProbe.value=b.state.probe,de.directionalLights.value=b.state.directional,de.directionalLightShadows.value=b.state.directionalShadow,de.spotLights.value=b.state.spot,de.spotLightShadows.value=b.state.spotShadow,de.rectAreaLights.value=b.state.rectArea,de.ltc_1.value=b.state.rectAreaLTC1,de.ltc_2.value=b.state.rectAreaLTC2,de.pointLights.value=b.state.point,de.pointLightShadows.value=b.state.pointShadow,de.hemisphereLights.value=b.state.hemi,de.directionalShadowMap.value=b.state.directionalShadowMap,de.directionalShadowMatrix.value=b.state.directionalShadowMatrix,de.spotShadowMap.value=b.state.spotShadowMap,de.spotLightMatrix.value=b.state.spotLightMatrix,de.spotLightMap.value=b.state.spotLightMap,de.pointShadowMap.value=b.state.pointShadowMap,de.pointShadowMatrix.value=b.state.pointShadowMatrix),J.currentProgram=te,J.uniformsList=null,te}function Ps(T){if(T.uniformsList===null){const V=T.currentProgram.getUniforms();T.uniformsList=jr.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Ds(T,V){const Z=ue.get(T);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function dr(T,V,Z,J,b){V.isScene!==!0&&(V=ze),Se.resetTextureUnits();const E=V.fog,C=J.isMeshStandardMaterial?V.environment:null,U=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:_s,B=(J.isMeshStandardMaterial?je:Qe).get(J.envMap||C),Y=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,te=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),de=!!Z.morphAttributes.position,ke=!!Z.morphAttributes.normal,Ze=!!Z.morphAttributes.color;let nt=mi;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(nt=_.toneMapping);const dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,it=dt!==void 0?dt.length:0,He=ue.get(J),pt=p.state.lights;if(ht===!0&&(se===!0||T!==w)){const Qt=T===w&&J.id===S;ve.setState(J,T,Qt)}let ot=!1;J.version===He.__version?(He.needsLights&&He.lightsStateVersion!==pt.state.version||He.outputColorSpace!==U||b.isBatchedMesh&&He.batching===!1||!b.isBatchedMesh&&He.batching===!0||b.isBatchedMesh&&He.batchingColor===!0&&b.colorTexture===null||b.isBatchedMesh&&He.batchingColor===!1&&b.colorTexture!==null||b.isInstancedMesh&&He.instancing===!1||!b.isInstancedMesh&&He.instancing===!0||b.isSkinnedMesh&&He.skinning===!1||!b.isSkinnedMesh&&He.skinning===!0||b.isInstancedMesh&&He.instancingColor===!0&&b.instanceColor===null||b.isInstancedMesh&&He.instancingColor===!1&&b.instanceColor!==null||b.isInstancedMesh&&He.instancingMorph===!0&&b.morphTexture===null||b.isInstancedMesh&&He.instancingMorph===!1&&b.morphTexture!==null||He.envMap!==B||J.fog===!0&&He.fog!==E||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ve.numPlanes||He.numIntersection!==ve.numIntersection)||He.vertexAlphas!==Y||He.vertexTangents!==te||He.morphTargets!==de||He.morphNormals!==ke||He.morphColors!==Ze||He.toneMapping!==nt||He.morphTargetsCount!==it)&&(ot=!0):(ot=!0,He.__version=J.version);let Vt=He.currentProgram;ot===!0&&(Vt=Xn(J,V,b));let Yi=!1,un=!1,Ls=!1;const Rt=Vt.getUniforms(),vn=He.uniforms;if(ie.useProgram(Vt.program)&&(Yi=!0,un=!0,Ls=!0),J.id!==S&&(S=J.id,un=!0),Yi||w!==T){ie.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Rt.setValue(N,"projectionMatrix",T.projectionMatrix),Rt.setValue(N,"viewMatrix",T.matrixWorldInverse);const an=Rt.map.cameraPosition;an!==void 0&&an.setValue(N,Le.setFromMatrixPosition(T.matrixWorld)),ne.logarithmicDepthBuffer&&Rt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Rt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,un=!0,Ls=!0)}if(b.isSkinnedMesh){Rt.setOptional(N,b,"bindMatrix"),Rt.setOptional(N,b,"bindMatrixInverse");const Qt=b.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Rt.setValue(N,"boneTexture",Qt.boneTexture,Se))}b.isBatchedMesh&&(Rt.setOptional(N,b,"batchingTexture"),Rt.setValue(N,"batchingTexture",b._matricesTexture,Se),Rt.setOptional(N,b,"batchingIdTexture"),Rt.setValue(N,"batchingIdTexture",b._indirectTexture,Se),Rt.setOptional(N,b,"batchingColorTexture"),b._colorsTexture!==null&&Rt.setValue(N,"batchingColorTexture",b._colorsTexture,Se));const yn=Z.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&pe.update(b,Z,Vt),(un||He.receiveShadow!==b.receiveShadow)&&(He.receiveShadow=b.receiveShadow,Rt.setValue(N,"receiveShadow",b.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(vn.envMap.value=B,vn.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(vn.envMapIntensity.value=V.environmentIntensity),un&&(Rt.setValue(N,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&Xi(vn,Ls),E&&J.fog===!0&&oe.refreshFogUniforms(vn,E),oe.refreshMaterialUniforms(vn,J,K,Q,p.state.transmissionRenderTarget[T.id]),jr.upload(N,Ps(He),vn,Se)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(jr.upload(N,Ps(He),vn,Se),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Rt.setValue(N,"center",b.center),Rt.setValue(N,"modelViewMatrix",b.modelViewMatrix),Rt.setValue(N,"normalMatrix",b.normalMatrix),Rt.setValue(N,"modelMatrix",b.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Qt=J.uniformsGroups;for(let an=0,Ma=Qt.length;an<Ma;an++){const Si=Qt[an];tt.update(Si,Vt),tt.bind(Si,Vt)}}return Vt}function Xi(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function ri(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,V,Z){const J=ue.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ue.get(T.texture).__webglTexture=V,ue.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){const Z=ue.get(T);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const ur=N.createFramebuffer();this.setRenderTarget=function(T,V=0,Z=0){L=T,A=V,R=Z;let J=!0,b=null,E=!1,C=!1;if(T){const B=ue.get(T);if(B.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(B.__webglFramebuffer===void 0)Se.setupRenderTarget(T);else if(B.__hasExternalTextures)Se.rebindTextures(T,ue.get(T.texture).__webglTexture,ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const de=T.depthTexture;if(B.__boundDepthTexture!==de){if(de!==null&&ue.has(de)&&(T.width!==de.image.width||T.height!==de.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(T)}}const Y=T.texture;(Y.isData3DTexture||Y.isDataArrayTexture||Y.isCompressedArrayTexture)&&(C=!0);const te=ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(te[V])?b=te[V][Z]:b=te[V],E=!0):T.samples>0&&Se.useMultisampledRTT(T)===!1?b=ue.get(T).__webglMultisampledFramebuffer:Array.isArray(te)?b=te[Z]:b=te,I.copy(T.viewport),H.copy(T.scissor),$=T.scissorTest}else I.copy(Ee).multiplyScalar(K).floor(),H.copy(et).multiplyScalar(K).floor(),$=lt;if(Z!==0&&(b=ur),ie.bindFramebuffer(N.FRAMEBUFFER,b)&&J&&ie.drawBuffers(T,b),ie.viewport(I),ie.scissor(H),ie.setScissorTest($),E){const B=ue.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,B.__webglTexture,Z)}else if(C){const B=V;for(let Y=0;Y<T.textures.length;Y++){const te=ue.get(T.textures[Y]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Y,te.__webglTexture,Z,B)}}else if(T!==null&&Z!==0){const B=ue.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,B.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(T,V,Z,J,b,E,C,U=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&C!==void 0&&(B=B[C]),B){ie.bindFramebuffer(N.FRAMEBUFFER,B);try{const Y=T.textures[U],te=Y.format,de=Y.type;if(!ne.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(de)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-J&&Z>=0&&Z<=T.height-b&&(T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+U),N.readPixels(V,Z,J,b,We.convert(te),We.convert(de),E))}finally{const Y=L!==null?ue.get(L).__webglFramebuffer:null;ie.bindFramebuffer(N.FRAMEBUFFER,Y)}}},this.readRenderTargetPixelsAsync=async function(T,V,Z,J,b,E,C,U=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&C!==void 0&&(B=B[C]),B)if(V>=0&&V<=T.width-J&&Z>=0&&Z<=T.height-b){ie.bindFramebuffer(N.FRAMEBUFFER,B);const Y=T.textures[U],te=Y.format,de=Y.type;if(!ne.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ke),N.bufferData(N.PIXEL_PACK_BUFFER,E.byteLength,N.STREAM_READ),T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+U),N.readPixels(V,Z,J,b,We.convert(te),We.convert(de),0);const Ze=L!==null?ue.get(L).__webglFramebuffer:null;ie.bindFramebuffer(N.FRAMEBUFFER,Ze);const nt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Gd(N,nt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ke),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,E),N.deleteBuffer(ke),N.deleteSync(nt),E}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,Z=0){const J=Math.pow(2,-Z),b=Math.floor(T.image.width*J),E=Math.floor(T.image.height*J),C=V!==null?V.x:0,U=V!==null?V.y:0;Se.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,C,U,b,E),ie.unbindTexture()};const fr=N.createFramebuffer(),pr=N.createFramebuffer();this.copyTextureToTexture=function(T,V,Z=null,J=null,b=0,E=null){E===null&&(b!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),E=b,b=0):E=0);let C,U,B,Y,te,de,ke,Ze,nt;const dt=T.isCompressedTexture?T.mipmaps[E]:T.image;if(Z!==null)C=Z.max.x-Z.min.x,U=Z.max.y-Z.min.y,B=Z.isBox3?Z.max.z-Z.min.z:1,Y=Z.min.x,te=Z.min.y,de=Z.isBox3?Z.min.z:0;else{const yn=Math.pow(2,-b);C=Math.floor(dt.width*yn),U=Math.floor(dt.height*yn),T.isDataArrayTexture?B=dt.depth:T.isData3DTexture?B=Math.floor(dt.depth*yn):B=1,Y=0,te=0,de=0}J!==null?(ke=J.x,Ze=J.y,nt=J.z):(ke=0,Ze=0,nt=0);const it=We.convert(V.format),He=We.convert(V.type);let pt;V.isData3DTexture?(Se.setTexture3D(V,0),pt=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Se.setTexture2DArray(V,0),pt=N.TEXTURE_2D_ARRAY):(Se.setTexture2D(V,0),pt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);const ot=N.getParameter(N.UNPACK_ROW_LENGTH),Vt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Yi=N.getParameter(N.UNPACK_SKIP_PIXELS),un=N.getParameter(N.UNPACK_SKIP_ROWS),Ls=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,dt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Y),N.pixelStorei(N.UNPACK_SKIP_ROWS,te),N.pixelStorei(N.UNPACK_SKIP_IMAGES,de);const Rt=T.isDataArrayTexture||T.isData3DTexture,vn=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){const yn=ue.get(T),Qt=ue.get(V),an=ue.get(yn.__renderTarget),Ma=ue.get(Qt.__renderTarget);ie.bindFramebuffer(N.READ_FRAMEBUFFER,an.__webglFramebuffer),ie.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ma.__webglFramebuffer);for(let Si=0;Si<B;Si++)Rt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ue.get(T).__webglTexture,b,de+Si),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ue.get(V).__webglTexture,E,nt+Si)),N.blitFramebuffer(Y,te,C,U,ke,Ze,C,U,N.DEPTH_BUFFER_BIT,N.NEAREST);ie.bindFramebuffer(N.READ_FRAMEBUFFER,null),ie.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(b!==0||T.isRenderTargetTexture||ue.has(T)){const yn=ue.get(T),Qt=ue.get(V);ie.bindFramebuffer(N.READ_FRAMEBUFFER,fr),ie.bindFramebuffer(N.DRAW_FRAMEBUFFER,pr);for(let an=0;an<B;an++)Rt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yn.__webglTexture,b,de+an):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yn.__webglTexture,b),vn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qt.__webglTexture,E,nt+an):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Qt.__webglTexture,E),b!==0?N.blitFramebuffer(Y,te,C,U,ke,Ze,C,U,N.COLOR_BUFFER_BIT,N.NEAREST):vn?N.copyTexSubImage3D(pt,E,ke,Ze,nt+an,Y,te,C,U):N.copyTexSubImage2D(pt,E,ke,Ze,Y,te,C,U);ie.bindFramebuffer(N.READ_FRAMEBUFFER,null),ie.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else vn?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(pt,E,ke,Ze,nt,C,U,B,it,He,dt.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(pt,E,ke,Ze,nt,C,U,B,it,dt.data):N.texSubImage3D(pt,E,ke,Ze,nt,C,U,B,it,He,dt):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,E,ke,Ze,C,U,it,He,dt.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,E,ke,Ze,dt.width,dt.height,it,dt.data):N.texSubImage2D(N.TEXTURE_2D,E,ke,Ze,C,U,it,He,dt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ot),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Vt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Yi),N.pixelStorei(N.UNPACK_SKIP_ROWS,un),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ls),E===0&&V.generateMipmaps&&N.generateMipmap(pt),ie.unbindTexture()},this.initRenderTarget=function(T){ue.get(T).__webglFramebuffer===void 0&&Se.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Se.setTextureCube(T,0):T.isData3DTexture?Se.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Se.setTexture2DArray(T,0):Se.setTexture2D(T,0),ie.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,ie.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}const rn={half:2e3,visualHalf:2800,waterY:-5.4,grid:190},Ve={ally:{x:40,z:490,h:8},enemy:{x:-40,z:-500,h:8},airAlly:{x:-160,z:1320},airEnemy:{x:160,z:-1330}},Xt=[{id:"A",letter:"A",name:"ФОРТ «БАСТИОН»",short:"Форт",x:-760,z:40,r:108,h:14},{id:"B",letter:"B",name:"УЗЕЛ «ПЕРЕКРЁСТОК»",short:"Перекрёсток",x:0,z:-60,r:112,h:9},{id:"C",letter:"C",name:"ЗАВОД «ВОСТОК»",short:"Завод",x:780,z:60,r:108,h:14}],Wt={allyGround:{x:40,z:480},enemyGround:{x:-40,z:-500},allyHeli:{x:-30,z:880,alt:62,yaw:0},enemyHeli:{x:30,z:-920,alt:66,yaw:Math.PI},allyPlane:{x:-160,z:1020,alt:225,yaw:0},enemyPlane:{x:160,z:-1060,alt:235,yaw:Math.PI}},As={tank:{id:"tank",kind:"tank",variant:"t72",name:"Т-72 «ВИТЯЗЬ»",short:"Т-72",cls:"ОСНОВНОЙ БОЕВОЙ ТАНК",role:"ОБТ · 125-ММ ГЛАДКОСТВОЛЬНАЯ",desc:"Машина прорыва с мощным 125-мм орудием и плотной компоновкой. Держит удар в лоб, но боится фланговых атак в борт и корму.",stats:{fire:92,armor:88,speed:62,aa:22},weapons:["125-мм 2А46М · БОПС","7,62-мм ПКТ"],hpNote:"Экипаж 4 · Боекомплект 22",crew:4,armor:{front:235,lower:135,side:78,rear:45,turretFront:310,turretSide:95,top:34},shell:{pen:360,damage:110,speed:1500,reload:3.6,ammo:22,blast:7},maxSpeed:23,reverse:10,accel:9.5,hullTurn:1.2,turretSpeed:1.75,mass:44,reward:320},spaa:{id:"spaa",kind:"spaa",variant:"shkval",name:"ЗСУ «ШКВАЛ»",short:"«Шквал»",cls:"ЗЕНИТНЫЙ КОМПЛЕКС",role:"ПВО · 30-ММ СКОРОСТРЕЛЬНАЯ + ЗУР",desc:"Подвижная зенитная установка. Шквал трассеров и управляемая ракета превращают небо в смертельную ловушку для вертолётов и штурмовиков.",stats:{fire:70,armor:32,speed:66,aa:97},weapons:["2×30-мм 2А38","ЗУР «Стрела» × 6"],hpNote:"Экипаж 4 · Лёгкая броня",crew:4,armor:{front:42,lower:28,side:26,rear:20,turretFront:36,turretSide:22,top:16},shell:{pen:34,damage:16,speed:950,reload:.075,ammo:900,blast:1.5},missile:{pen:420,damage:100,speed:240,reload:4.2,ammo:6,blast:12},maxSpeed:25,reverse:11,accel:10,hullTurn:1.35,turretSpeed:3.3,mass:24,reward:260},heli:{id:"heli",kind:"heli",variant:"mi24",name:"Ми-24 «КОКОДИЛ»",short:"Ми-24",cls:"УДАРНЫЙ ВЕРТОЛЁТ",role:"ШТУРМОВИК · 30-ММ + НАР С-8",desc:"Летающая БМП: бронированная кабина, подвижная пушка и блоки неуправляемых ракет. Идеален для охоты на бронетехнику с малых высот.",stats:{fire:84,armor:44,speed:68,aa:55},weapons:["30-мм 2А42","НАР С-8 · 20"],hpNote:"Экипаж 2 · Бронекабина",crew:2,maxSpeed:54,boost:76,accel:3.2,climb:17,shell:{pen:36,damage:17,speed:900,reload:.095,ammo:600,blast:1.5},rocket:{pen:360,damage:95,speed:260,reload:1.5,ammo:20,blast:11,salvo:2},reward:420},plane:{id:"plane",kind:"plane",variant:"su25",name:"Су-25 «ГРАЧ»",short:"Су-25",cls:"ШТУРМОВИК",role:"УДАРНАЯ АВИАЦИЯ · 30-ММ + РС",desc:"Бронированный штурмовик с высокой живучестью. Пикируй на колонны, выбивай зенитки и уходи на форсаже от перехватчиков.",stats:{fire:86,armor:58,speed:82,aa:60},weapons:["30-мм ГШ-30-2","РС-25 · 16"],hpNote:"Экипаж 1 · Титановая ванна",crew:1,minSpeed:64,maxSpeed:164,boost:26,turn:1.15,shell:{pen:38,damage:21,speed:1e3,reload:.08,ammo:600,blast:1.5},rocket:{pen:380,damage:110,speed:300,reload:1.8,ammo:16,blast:12,salvo:2},reward:480}},Nc={tank:{name:"M1A2 «АБРАМС»",short:"M1A2",variant:"abrams",crew:4,armor:{front:265,lower:155,side:68,rear:38,turretFront:330,turretSide:88,top:38},shell:{pen:335,damage:95,speed:1350,reload:4.2,ammo:99,blast:7},maxSpeed:21,reverse:9,accel:9,hullTurn:1.15,turretSpeed:1.5,reward:300,ticket:7,mass:62},spaa:{name:"ЗСУ «ГЕПАРД»",short:"«Гепард»",variant:"gepard",crew:3,armor:{front:38,lower:25,side:22,rear:18,turretFront:30,turretSide:18,top:14},shell:{pen:30,damage:14,speed:900,reload:.11,ammo:999,blast:1.2},maxSpeed:23,reverse:10,accel:9,hullTurn:1.2,turretSpeed:2.8,reward:250,ticket:6,mass:46},heli:{name:"AH-64 «АПАЧ»",short:"AH-64",variant:"apache",crew:2,maxSpeed:48,boost:66,accel:3,climb:15,shell:{pen:32,damage:12,speed:850,reload:.12,ammo:999,blast:1},rocket:{pen:340,damage:70,speed:240,reload:5.5,ammo:999,blast:10,salvo:2},reward:400,ticket:8},plane:{name:"F-16C «ФАЛКОН»",short:"F-16C",variant:"falcon",crew:1,minSpeed:72,maxSpeed:178,boost:30,turn:1.25,shell:{pen:32,damage:14,speed:980,reload:.085,ammo:999,blast:1},rocket:{pen:330,damage:75,speed:280,reload:6,ammo:999,blast:10,salvo:2},reward:450,ticket:9}},Yg={tank:["Т-72","Т-80","Т-90"],spaa:["«Шквал»","«Тунгуска»"],heli:["Ми-24","Ка-52"],plane:["Су-25","Су-34"]},qg={tank:["Механик-водитель","Наводчик","Командир","Заряжающий"],spaa:["Механик-водитель","Наводчик","Командир","Оператор РЛС"],heli:["Командир экипажа","Оператор вооружения"],plane:["Пилот"]},Ms={engine:{label:"Двигатель",short:"ДВС"},transmission:{label:"Трансмиссия",short:"ТРН"},trackL:{label:"Левая гусеница",short:"ГУС. Л"},trackR:{label:"Правая гусеница",short:"ГУС. П"},gun:{label:"Орудие",short:"ОРУДИЕ"},breech:{label:"Затвор / казённик",short:"ЗАТВОР"},turretDrive:{label:"Привод башни",short:"БАШНЯ"},ammo:{label:"Боекомплект",short:"БК"},fuel:{label:"Топливные баки",short:"ТОПЛИВО"},optics:{label:"Оптика",short:"ОПТИКА"},radar:{label:"РЛС",short:"РЛС"},pilot:{label:"Пилот",short:"ПИЛОТ"},rotor:{label:"Несущий винт",short:"ВИНТ"},tailRotor:{label:"Рулевой винт",short:"РВ"},tail:{label:"Хвостовая балка",short:"ХВОСТ"},wingL:{label:"Левое крыло",short:"КРЫЛО Л"},wingR:{label:"Правое крыло",short:"КРЫЛО П"},wing:{label:"Крыло",short:"КРЫЛО"},airframe:{label:"Планер",short:"ПЛАНЕР"},weapons:{label:"Вооружение",short:"ВООРУЖ."}},Re=(i,e,t)=>Math.max(e,Math.min(t,i)),ti=(i,e,t)=>i+(e-i)*t,Pn=(i,e,t)=>{const n=Re((t-i)/(e-i),0,1);return n*n*(3-2*n)},mt=(i,e,t,n)=>ti(i,e,1-Math.exp(-t*n)),q=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),Nt=Math.PI*2;function Zt(i){for(;i>Math.PI;)i-=Nt;for(;i<-Math.PI;)i+=Nt;return i}function gi(i,e,t){const n=Zt(e-i);return Math.abs(n)<=t?e:i+Math.sign(n)*t}function js(i,e=0,t=new F){const n=Math.cos(e);return t.set(-Math.sin(i)*n,Math.sin(e),-Math.cos(i)*n)}function xn(i,e){return Math.atan2(-i,-e)}function Rs(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Xr(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function Fh(i,e){const t=Math.floor(i),n=Math.floor(e);let s=i-t,r=e-n;s=s*s*(3-2*s),r=r*r*(3-2*r);const a=Xr(t,n),o=Xr(t+1,n),l=Xr(t,n+1),c=Xr(t+1,n+1);return ti(ti(a,o,s),ti(l,c,s),r)*2-1}function Vs(i,e,t=4){let n=0,s=.5,r=1;for(let a=0;a<t;a++)n+=Fh(i*r,e*r)*s,s*=.5,r*=2.03;return n}function $g(i,e,t=4){let n=0,s=.5,r=1;for(let a=0;a<t;a++)n+=(1-Math.abs(Fh(i*r,e*r)))*s,s*=.5,r*=2.1;return n}function Mi(i,e,t,{repeat:n=null,srgb:s=!0}={}){const r=document.createElement("canvas");r.width=i,r.height=e;const a=r.getContext("2d");t(a,i,e);const o=new wu(r);return s&&(o.colorSpace=ln),o.anisotropy=4,n&&(o.wrapS=o.wrapT=ta,o.repeat.set(n[0],n[1])),o.needsUpdate=!0,o}function Kg(){return Mi(64,64,(i,e,t)=>{const n=i.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,.75)"),n.addColorStop(.7,"rgba(255,255,255,.22)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},{srgb:!1})}function Zg(){return Mi(128,128,(i,e,t)=>{const n=Rs(77);for(let s=0;s<16;s++){const r=e/2+(n()-.5)*46,a=t/2+(n()-.5)*46,o=22+n()*26,l=i.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,"rgba(255,255,255,.28)"),l.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=l,i.fillRect(0,0,e,t)}},{srgb:!1})}function Jg(){return Mi(128,128,(i,e,t)=>{i.strokeStyle="rgba(255,255,255,.95)",i.lineWidth=6,i.beginPath(),i.arc(e/2,t/2,52,0,Nt),i.stroke(),i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=14,i.beginPath(),i.arc(e/2,t/2,44,0,Nt),i.stroke()},{srgb:!1})}function jg(){return Mi(256,256,(i,e,t)=>{const n=Rs(12345);i.fillStyle="#c9c9c4",i.fillRect(0,0,e,t);for(let s=0;s<5200;s++){const r=165+Math.floor(n()*80);i.fillStyle=`rgba(${r},${r+4},${r-4},${.16+n()*.3})`;const a=1+n()*5;i.fillRect(n()*e,n()*t,a,a*(.6+n()))}for(let s=0;s<40;s++)i.strokeStyle=`rgba(90,95,80,${.05+n()*.08})`,i.lineWidth=1+n()*2,i.beginPath(),i.moveTo(n()*e,n()*t),i.lineTo(n()*e,n()*t),i.stroke()},{repeat:[42,42]})}function Qg(i,e=1,t=[2,2]){return Mi(256,256,(n,s,r)=>{const a=Rs(e);n.fillStyle=i[0],n.fillRect(0,0,s,r);for(let o=1;o<i.length;o++){n.fillStyle=i[o];for(let l=0;l<11;l++){const c=a()*s,h=a()*r,d=22+a()*46;n.beginPath();for(let u=0;u<=14;u++){const f=u/14*Nt,g=d*(.6+a()*.6),x=c+Math.cos(f)*g*1.5,m=h+Math.sin(f)*g*.75;u===0?n.moveTo(x,m):n.lineTo(x,m)}n.closePath(),n.fill();for(const u of[-s,0,s])for(const f of[-r,0,r])u===0&&f===0||(n.save(),n.translate(u,f),n.fill(),n.restore())}}for(let o=0;o<2500;o++)n.fillStyle=`rgba(${a()>.5?255:0},${a()>.5?255:0},${a()>.5?255:0},${.03+a()*.05})`,n.fillRect(a()*s,a()*r,2,2)},{repeat:t})}function Yr(i="panel",e=1){return Mi(256,256,(t,n,s)=>{const r=Rs(e),a={panel:"#8b8d86",brick:"#7f5a49",industrial:"#6c7479",concrete:"#9a968b"}[i]||"#888";t.fillStyle=a,t.fillRect(0,0,n,s);for(let o=0;o<700;o++){const l=r()>.5?255:0;t.fillStyle=`rgba(${l},${l},${l},${.025+r()*.05})`,t.fillRect(r()*n,r()*s,3+r()*28,2+r()*10)}if(i==="brick"){t.strokeStyle="rgba(40,24,18,.22)",t.lineWidth=2;for(let o=0;o<s;o+=16)t.beginPath(),t.moveTo(0,o),t.lineTo(n,o),t.stroke()}if(i==="panel"){t.strokeStyle="rgba(30,32,34,.25)",t.lineWidth=3;for(let o=0;o<n;o+=64)t.beginPath(),t.moveTo(o,0),t.lineTo(o,s),t.stroke();for(let o=0;o<s;o+=64)t.beginPath(),t.moveTo(0,o),t.lineTo(n,o),t.stroke()}for(let o=0;o<2;o++)for(let l=0;l<2;l++){const c=28+l*128,h=34+o*128;t.fillStyle="#3a4145",t.fillRect(c-5,h-5,58,68);const d=t.createLinearGradient(c,h,c+48,h+58);d.addColorStop(0,r()>.4?"#7fa0ad":"#2b363c"),d.addColorStop(1,"#1a2429"),t.fillStyle=d,t.fillRect(c,h,48,58),r()>.72&&(t.fillStyle="rgba(10,10,10,.75)",t.fillRect(c+4,h+4,40,50)),t.fillStyle="rgba(255,255,255,.14)",t.beginPath(),t.moveTo(c,h),t.lineTo(c+26,h),t.lineTo(c,h+34),t.fill()}},{repeat:[1,1]})}function ex(i,e="#1d2c48",t="#ece7dc"){return Mi(128,128,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.strokeStyle=t,n.lineWidth=5,n.strokeRect(7,7,s-14,r-14),n.fillStyle=t,n.font="bold 74px Oswald, Arial",n.textAlign="center",n.textBaseline="middle",n.fillText(i,s/2,r/2+4)})}function tx(i=3){return Mi(256,128,(e,t,n)=>{const s=Rs(i);e.clearRect(0,0,t,n);for(let r=0;r<26;r++){const a=30+s()*(t-60),o=n*.55+(s()-.5)*34,l=18+s()*34,c=e.createRadialGradient(a,o-l*.2,0,a,o,l);c.addColorStop(0,"rgba(255,255,255,.62)"),c.addColorStop(.55,"rgba(244,247,252,.32)"),c.addColorStop(1,"rgba(240,244,250,0)"),e.fillStyle=c,e.fillRect(a-l,o-l,l*2,l*2)}},{srgb:!0})}function nx(i,e,t,n,s,r,a,o,l,c){const h=a-i,d=o-e,u=l-t,f=h*n+d*s+u*r;if(f<0)return-1;const g=h*h+d*d+u*u-f*f;return g>c*c?-1:f-Math.sqrt(c*c-g)}function zc(i,e,t,n,s,r,a,o,l,c,h,d,u){const f=Math.sin(c),g=Math.cos(c),x=i-a,m=e-o,p=t-l,v=x*g-p*f,y=x*f+p*g,_=m,D=n*g-r*f,A=n*f+r*g,R=s;let L=-1/0,S=1/0,w=-1,I=0;const H=[v,_,y],$=[D,R,A],z=[h,d,u];for(let O=0;O<3;O++){if(Math.abs($[O])<1e-7){if(Math.abs(H[O])>z[O])return null;continue}let Q=(-z[O]-H[O])/$[O],K=(z[O]-H[O])/$[O];if(Q>K){const _e=Q;Q=K,K=_e}if(Q>L&&(L=Q,w=O,I=-1),K<S&&(S=K),L>S)return null}if(S<0)return null;const W=L>=0?L:S;return{t:W,lx:v+D*W,ly:_+R*W,lz:y+A*W,nx:w===0?I:0,ny:w===1?I:0,nz:w===2?I:0,ldx:D,ldy:R,ldz:A}}function kh(i){return i=Math.max(0,Math.floor(i)),`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}const ix=[{...Ve.ally,rx:150,rz:130},{...Ve.enemy,rx:150,rz:120},{...Xt[0],rx:150,rz:140},{...Xt[1],rx:165,rz:150},{...Xt[2],rx:165,rz:150},{x:Ve.airAlly.x,z:Ve.airAlly.z,h:8,rx:130,rz:420,strong:!0},{x:Ve.airEnemy.x,z:Ve.airEnemy.z,h:8,rx:130,rz:420,strong:!0}];function Oh(i){return-1160+Math.sin(i*.0019+.4)*95+Math.sin(i*.006)*22}function sx(i,e){let t=12+Vs(i*75e-5,e*75e-5,4)*18+Vs(i*.0028,e*.0028,3)*4.2;t+=Pn(300,950,Math.abs(i))*Vs(i*.0013+11,e*.0013,3)*14;const n=Math.sqrt((i/2550)**2+(e/2450)**2),s=Pn(.66,1.16,n);if(s>0){const c=$g(i*9e-4+3.1,e*9e-4-7.2,4);t+=s*(10+c*c*330+Vs(i*.002,e*.002)*34)}const r=Math.abs(i-Oh(e)),a=1-Pn(32,150,r);e>-2050&&e<2050&&(t-=a*27),(e<-2050||e>2050)&&(t+=(Math.abs(e)-2050)*.11);let o=0,l=0;for(const c of ix){const h=Math.sqrt(((i-c.x)/c.rx)**2+((e-c.z)/c.rz)**2),d=1-Pn(.55,c.strong?1.02:.95,h);d>o&&(o=d,l=c.h+Vs(i*.008,e*.008)*.7)}return ti(t,l,o)}function rx(){const i=rn.grid,e=rn.visualHalf,t=e*2/i,n=new Float32Array((i+1)*(i+1));let s=1/0,r=-1/0;for(let l=0;l<=i;l++){const c=-e+l*t;for(let h=0;h<=i;h++){const d=-e+h*t,u=sx(d,c);n[l*(i+1)+h]=u,u<s&&(s=u),u>r&&(r=u)}}function a(l,c){const h=Re((l+e)/t,0,i-1e-4),d=Re((c+e)/t,0,i-1e-4),u=Math.floor(h),f=Math.floor(d),g=h-u,x=d-f,m=f*(i+1)+u,p=n[m],v=n[m+1],y=n[m+i+1],_=n[m+i+2];return ti(ti(p,v,g),ti(y,_,g),x)}function o(l,c){const h=a(l+4,c)-a(l-4,c),d=a(l,c+4)-a(l,c-4);return Math.sqrt(h*h+d*d)/8}return{heightAt:a,slopeAt:o,heights:n,N:i,step:t,S:e,minH:s,maxH:r}}const Gs=new F;function Sn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Gs.copy(e),Gs[n]=0,Gs.normalize();const c=.5*a/(a+o),h=1-Gs.angleTo(i)/l;return Math.sign(Gs[t])===1?h*c:o/(a+o)+c+c*(1-h)}class Ml extends yi{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,x=new F,m=.5/a;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[v+0]=Sn(x,c,"z","y",r,n),f[v+1]=1-Sn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-Sn(x,c,"z","y",r,n),f[v+1]=1-Sn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-Sn(x,c,"x","z",r,e),f[v+1]=Sn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Sn(x,c,"x","z",r,e),f[v+1]=1-Sn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-Sn(x,c,"x","y",r,e),f[v+1]=1-Sn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=Sn(x,c,"x","y",r,e),f[v+1]=1-Sn(x,c,"y","x",r,t);break}}static fromJSON(e){return new Ml(e.width,e.height,e.depth,e.segments,e.radius)}}function ax(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new zt;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const d=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Fc(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);const g=Fc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Fc(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Dt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){const x=h.getComponent(u,g);o.setComponent(u+d,g,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}class Jt{constructor(){this.buckets=new Map}add(e,t,n=0,s=0,r=0,a=0,o=0,l=0,c=1,h=1,d=1){let u=e.index?e.toNonIndexed():e.clone();const f=new yt().compose(new F(n,s,r),new ii().setFromEuler(new En(a,o,l,"YXZ")),new F(c,h,d));u.applyMatrix4(f);for(const g of Object.keys(u.attributes))["position","normal","uv"].includes(g)||u.deleteAttribute(g);return u.attributes.uv||u.setAttribute("uv",new Tt(new Float32Array(u.attributes.position.count*2),2)),this.buckets.has(t)||this.buckets.set(t,[]),this.buckets.get(t).push(u),this}build(e,t=!0,n=!0){for(const[s,r]of this.buckets){const a=r.length===1?r[0]:ax(r,!1);if(!a)continue;const o=new bt(a,s);o.castShadow=t,o.receiveShadow=n,e.add(o)}return this.buckets.clear(),e}}const Ae=(i,e,t)=>new yi(i,e,t),we=(i,e,t,n=.12,s=2)=>new Ml(i,e,t,s,n),fe=(i,e,t,n=12)=>new cn(i,e,t,n),kc=(i,e,t=12)=>new ar(i,e,t),Ut=(i,e=12)=>new ga(i,e,Math.max(6,Math.floor(e*.7)));function ox(i,e={}){return new Ht({map:i,roughness:.66,metalness:.22,...e})}function st(i,e={}){return new Ht({color:i,roughness:.7,metalness:.25,...e})}function _a(i,e,t){const n=i==="enemy";let s;e==="tank"||e==="spaa"?s=n?["#9a8a68","#837354","#aea07f","#6d6149"]:["#4f5c3a","#3f4a2e","#676346","#303a29"]:e==="heli"?s=n?["#4a4f53","#373b3f","#60666a"]:["#57603f","#434c30","#77714d"]:s=n?["#7d868e","#5f6972","#98a0a6"]:["#5c6e47","#455636","#7d7452","#36452d"];const r=ox(Qg(s,n?77:42,e==="plane"?[1.5,1.5]:[1,1])),a=st(1843234,{roughness:.82,metalness:.35}),o=st(1184790,{roughness:.95,metalness:.05}),l=st(4870228,{roughness:.48,metalness:.72}),c=st(2830388,{roughness:.55,metalness:.65}),h=new Ht({color:2049624,roughness:.08,metalness:.65,emissive:665142,emissiveIntensity:.45}),d=new Ht({color:16774351,emissive:16771504,emissiveIntensity:2.2,roughness:.2}),u=new Ht({color:16726822,emissive:16722456,emissiveIntensity:2.2,roughness:.2}),f=new Ht({color:5570442,emissive:2948976,emissiveIntensity:1.8,roughness:.2}),g=st(n?11024680:13226716,{roughness:.55,metalness:.35}),x=st(2838394,{roughness:.6,metalness:.2}),m=new ni({color:16747058,transparent:!0,opacity:.85,blending:Fi,depthWrite:!1}),p=new ni({color:6736127,transparent:!0,opacity:.8,blending:Fi,depthWrite:!1}),v=n?"#6d2b20":"#233b5c";return{camo:r,dark:a,rubber:o,steel:l,steelDark:c,glass:h,lightW:d,lightR:u,lightG:f,accent:g,accentBlue:x,glow:m,glowBlue:p,decal:_=>new Ht({map:ex(_,v,"#efe8da"),roughness:.6,metalness:.1}),enemy:n}}function lx(i,e="t72"){const t=i==="enemy",n=_a(i,"tank"),s=new Et,r=new Et;s.add(r);const a=new Jt,o=t?1.07:1,l=t?7.9:7.3,c=2.92*o;a.add(we(c,.62,l*.9,.08),n.camo,0,1.22,.12),a.add(we(c*.96,.42,l*.94,.1),n.camo,0,1.05,.1),a.add(we(3.42*o,.34,l*.78,.07),n.camo,0,1.78,.25),a.add(we(3.1*o,.3,2,.06),n.camo,0,2.02,2.5),a.add(Ae(2.72*o,.1,1.85),n.dark,0,2.2,2.55);for(let z=0;z<7;z++)a.add(Ae(.22,.045,1.55),n.steelDark,(-1.08+z*.36)*o,2.27,2.55);a.add(we(c*.94,.62,.3,.05),n.camo,0,1.55,3.7);const h=-2.55,d=1.63,u=-.43,f=z=>d+(z-h)*Math.tan(-u);a.add(we(3.16*o,.18,2.75,.05),n.camo,0,d,h,u),a.add(we(2.94*o,.16,1.25,.04),n.camo,0,1.22,-3.35,.62),a.add(we(2.88*o,.5,.5,.05),n.camo,0,1.42,-3.62),a.add(we(.62*o,.1,.5,.04),n.camo,-.1,f(-2.02)+.12,-2.02,u);for(const z of[-1,1])a.add(we(.16,.12,.12,.02),n.glass,-.1+z*.22,f(-2.12)+.17,-2.12,u);for(let z=0;z<2;z++)for(let W=0;W<6;W++){const O=-3.16+z*.62;a.add(we(.46*o,.12,.54,.03),n.camo,(-1.27+W*.508)*o,f(O)+.1,O,u)}for(let z=0;z<3;z++)a.add(Ae(.34,.08,.16),n.steelDark,(-.95+z*.22)*o,f(-1.95)+.13,-1.95+z*.02,u);for(const z of[-1,1])a.add(fe(.15,.17,.12,12),n.steelDark,z*1.16*o,1.62,-3.55,Math.PI/2),a.add(Ut(.13,10),n.lightW,z*1.16*o,1.62,-3.62),a.add(Ae(.06,.32,.06),n.steelDark,z*1.16*o,1.62,-3.52),a.add(Ae(.44,.05,.05),n.steelDark,z*1.16*o,1.78,-3.52);for(const z of[-1,1])a.add(Ae(.18,.2,.26),n.steelDark,z*.82*o,1.16,-3.8);a.add(Ae(.72,.16,.18),n.dark,0,1.12,-3.86);for(const z of[-1,1]){a.add(we(.6,.12,l*.92,.04),n.camo,z*1.63*o,1.52,.1),a.add(we(.56,.09,1.2,.03),n.camo,z*1.63*o,1.44,-3.55,.22),a.add(we(.56,.09,.8,.03),n.camo,z*1.63*o,1.44,3.55,-.2),a.add(Ae(.1,.5,l*.82),n.camo,z*1.88*o,1.47,.05);for(let O=0;O<5;O++)a.add(we(.14,.34,.98,.03),n.camo,z*1.95*o,1.5,-2.6+O*1.3),a.add(Ae(.17,.055,1),n.dark,z*1.95*o,1.7,-2.6+O*1.3);a.add(Ae(.06,.3,l*.8),n.rubber,z*1.9*o,1.02,.08);for(let O=0;O<6;O++)a.add(Ae(.09,.34,.06),n.dark,z*1.93*o,1.03,-2.3+O*.92);a.add(Ae(.6,.12,l*.86),n.rubber,z*1.66*o,1.24,.02),a.add(Ae(.6,.11,l*.8),n.rubber,z*1.66*o,.16,.05),a.add(Ae(.6,.12,.6),n.rubber,z*1.66*o,.72,-3.45,.72),a.add(Ae(.6,.12,.6),n.rubber,z*1.66*o,.72,3.45,-.72);const W=z*1.67*o;for(let O=0;O<17;O++){const Q=-2.9+O*.3625;a.add(Ae(.62,.06,.29),n.steelDark,W,.09,Q),a.add(Ae(.62,.06,.29),n.steelDark,W,1.15,Q)}for(let O=0;O<6;O++){const Q=(O+.5)/6*Math.PI,K=Math.cos(Q)*.52,_e=Math.sin(Q)*.52;a.add(Ae(.62,.06,.29),n.steelDark,W,.62+K,-3.35-_e,Math.PI-Q),a.add(Ae(.62,.06,.29),n.steelDark,W,.62+K,3.35+_e,Q)}a.add(fe(.42,.42,.5,14),n.steelDark,z*1.66*o,.62,-3.35,0,0,Math.PI/2),a.add(fe(.46,.46,.54,14),n.steelDark,z*1.66*o,.62,3.35,0,0,Math.PI/2);for(let O=0;O<8;O++){const Q=O/8*Math.PI*2;a.add(Ae(.12,.14,.12),n.steel,z*1.66*o+Math.cos(Q)*.47,.62+Math.sin(Q)*.47,3.35)}}const g=n.decal(t?"2-14":"317"),x=new Bn(.7,.7);for(const z of[-1,1]){const W=new bt(x,g);W.position.set(z*2.02*o,1.62,.9),W.rotation.y=z*Math.PI/2,r.add(W)}for(const z of[-1,1])a.add(fe(.3,.3,1.25,12),n.camo,z*.95*o,2.18,3.92,0,0,Math.PI/2),a.add(Ae(.08,.56,.62),n.dark,z*.34*o,2.12,3.92),a.add(Ae(.5,.06,.08),n.steelDark,z*.95*o,2.18,3.5);a.add(fe(.1,.12,.8,8),n.steelDark,-1.5*o,1.86,3.35,Math.PI/2-.35),a.add(fe(.12,.13,2.4,8),st(4864038,{roughness:.95}),1.98*o,1.92,1.35,Math.PI/2+.06),a.add(we(1.1,.3,.7,.04),n.dark,-.85*o,2.16,3.1),a.add(we(.9,.26,.55,.04),n.dark,.9*o,2.16,3.15),a.build(r);const m=new Et;m.position.set(0,2.18,-.1),r.add(m);const p=new Jt;if(t){p.add(we(2.85,.66,2.9,.14),n.camo,0,.42,.15),p.add(we(2.4,.38,2.3,.1),n.camo,0,.78,.25),p.add(we(1.35,.24,1.1,.06),n.camo,.4,.98,-.1),p.add(we(2.55,.16,1.35,.04),n.camo,0,.62,-1.52,-.08);for(const z of[-1,1])p.add(we(.44,.34,1.1,.04),n.camo,z*1.18,.56,-.55,0,z*.2,0),p.add(we(.2,.26,1.4,.03),n.camo,z*1.45,.5,.4,0,0,-z*.12);p.add(Ae(2.25,.5,.62),n.dark,0,.72,1.72);for(let z=0;z<5;z++)p.add(Ae(.08,.56,.7),n.steelDark,-.95+z*.48,.74,1.74);for(let z=0;z<3;z++)p.add(Ae(.38,.3,.4),n.camo,-.7+z*.7,1.02,1.72);p.add(fe(.2,.24,.32,10),n.accent,.72,1.45,.55),p.add(Ut(.16,10),n.glass,.72,1.64,.55),p.add(we(.34,.3,.36,.04),n.steelDark,-.62,1.14,.05),p.add(Ut(.12,10),n.glass,-.62,1.14,-.12),p.add(fe(.46,.54,.26,14),n.camo,.4,1.06,.32),p.add(fe(.34,.34,.07,14),n.dark,.4,1.22,.32),p.add(fe(.04,.05,.55,6),n.steelDark,.4,1.48,.2),p.add(Ae(.14,.14,.5),n.steelDark,.4,1.7,-.05),p.add(fe(.035,.045,.75,6),n.dark,.4,1.72,-.5,Math.PI/2),p.add(Ae(.2,.15,.18),n.dark,.4,1.66,.28);for(const z of[-1,1])for(let W=0;W<3;W++)p.add(fe(.06,.06,.28,7),n.dark,z*(1.12+W*.12),.82,-.5,-1.1,0,z*.2)}else{p.add(we(2.72,.74,2.8,.34,3),n.camo,0,.42,.12),p.add(we(2.15,.44,2.05,.3,3),n.camo,0,.84,.2),p.add(we(2.35,.3,.7,.08),n.camo,0,.5,-1.2);for(const z of[-1,1]){for(let W=0;W<2;W++)for(let O=0;O<2;O++)p.add(we(.48,.13,.42,.03),n.camo,z*(.55+O*.5),.58+W*.2,-1.22+W*.05,-.18,z*.22);p.add(we(.26,.28,1.5,.04),n.camo,z*1.35,.5,.15,0,0,-z*.16),p.add(we(.24,.24,.9,.04),n.camo,z*1.3,.78,.55);for(let W=0;W<2;W++)for(let O=0;O<3;O++)p.add(fe(.065,.065,.32,7),n.dark,z*(1.08+O*.14),.78+W*.15,-.62+W*.12,-1.15,0,z*.25);p.add(we(.42,.3,.95,.04),n.dark,z*1.42,.35,.75)}p.add(fe(.5,.58,.28,16),n.camo,.52,1.04,.4),p.add(fe(.4,.4,.08,14),n.dark,.52,1.2,.4);for(let z=0;z<6;z++){const W=-.9+z*.36;p.add(Ae(.12,.11,.12),n.glass,.52+Math.sin(W)*.46,1.13,.4-Math.cos(W)*.46)}p.add(fe(.035,.045,.6,6),n.steelDark,.52,1.46,.25),p.add(Ae(.15,.15,.55),n.steelDark,.52,1.66,0),p.add(fe(.032,.045,.8,6),n.dark,.52,1.68,-.5,Math.PI/2),p.add(Ae(.22,.16,.2),n.dark,.52,1.6,.32),p.add(fe(.34,.38,.12,16),n.camo,-.46,1.04,.35),p.add(fe(.27,.27,.06,14),n.dark,-.46,1.12,.35),p.add(we(.34,.26,.3,.04),n.steelDark,-.3,1.06,-.55),p.add(Ut(.11,10),n.glass,-.3,1.06,-.72),p.add(fe(.05,.06,.4,6),n.steelDark,-.95,.86,-.25,.3),p.add(fe(.23,.23,.28,12),n.steel,-.95,1.04,-.42,Math.PI/2),p.add(Ut(.17,10),n.lightW,-.95,1.04,-.57),p.add(fe(.09,.09,1.7,8),n.steelDark,1.14,.6,.95,Math.PI/2),p.add(we(.5,.26,.5,.03),n.camo,-1.05,.86,1.15)}p.add(fe(.016,.03,2.3,5),n.dark,t?-1.1:1.05,1.9,1.15,.06,0,.07),p.add(fe(.014,.024,1.7,5),n.dark,t?.9:-.95,1.6,1.25,.04,0,-.06),p.build(m);const v=new Et;v.position.set(0,.54,-1.5),m.add(v);const y=new Jt;y.add(we(1.15,.58,.5,.1),n.camo,0,.02,-.18),y.add(fe(.3,.34,.6,12),n.steelDark,0,0,-.15,Math.PI/2),y.add(fe(.12,.145,3.9,12),n.steelDark,0,0,-2.15,Math.PI/2),y.add(fe(.17,.19,1.9,12),n.steel,0,0,-1.75,Math.PI/2);for(let z=0;z<4;z++)y.add(fe(.195,.195,.055,12),n.steelDark,0,0,-1-z*.46,Math.PI/2);y.add(fe(.185,.185,.5,12),n.steel,0,0,-2.95,Math.PI/2),y.add(fe(.19,.16,.42,12),n.steelDark,0,0,-4.22,Math.PI/2),y.add(fe(.11,.11,.06,12),n.dark,0,0,-4.46,Math.PI/2),y.build(v);const _=new wt;_.position.set(0,0,-4.5),v.add(_);const D=12,A=new cn(.5,.5,.46,16);A.rotateZ(Math.PI/2);const R=new cn(.25,.25,.5,10);R.rotateZ(Math.PI/2);const L=new cn(.31,.31,.51,8);L.rotateZ(Math.PI/2);const S=new Ln(A,n.rubber,D),w=new Ln(R,n.steelDark,D),I=new Ln(L,st(3817523,{roughness:.8,metalness:.3}),D);for(const z of[S,w,I])z.castShadow=!0,z.receiveShadow=!0,z.frustumCulled=!1,s.add(z);const H=[],$=t?1.7:1.66;for(let z=-1;z<=1;z+=2)for(let W=0;W<6;W++)H.push({x:z*$,z:-2.95+W*(l-2.2)/5,comp:.5,spin:0,side:z});return s.userData={kind:"tank",hull:r,turret:m,gunPivot:v,muzzle:_,muzzles:[_],wheels:H,tires:S,hubs:w,rims:I,mats:n,wheelRadius:.5,trackHalf:3.55,trackWidth:1.68},s}function jo(i,e,t,n,s,r,a=12){const o=i.userData;if(!o||!o.wheels)return;const l=Math.sin(t),c=Math.cos(t),h=new yt,d=new ii,u=new En,f=new F,g=new F(1,1,1);let x=0,m=0;const p=o.wheelRadius||.5;for(let O=0;O<o.wheels.length;O++){const Q=o.wheels[O],K=e.x+Q.x*c+Q.z*l,_e=e.z-Q.x*l+Q.z*c,Ee=r(K,_e)-e.y+p;Q.comp=mt(Q.comp,Ee,16,s),Q.spin-=n*s/p,x+=Q.comp,m++,f.set(Q.x,Q.comp,Q.z),u.set(Q.spin,0,0),d.setFromEuler(u),h.compose(f,d,g),o.tires.setMatrixAt(O,h),o.hubs.setMatrixAt(O,h),o.rims&&o.rims.setMatrixAt(O,h)}o.tires.instanceMatrix.needsUpdate=!0,o.hubs.instanceMatrix.needsUpdate=!0,o.rims&&(o.rims.instanceMatrix.needsUpdate=!0);const v=o.wheels[0],y=o.wheels[4],_=o.wheels[6],D=x/m,A=(o.wheels[0].comp+o.wheels[1].comp+o.wheels[6].comp+o.wheels[7].comp)/4,R=(o.wheels[4].comp+o.wheels[5].comp+o.wheels[10].comp+o.wheels[11].comp)/4;let L=0,S=0;for(let O=0;O<6;O++)L+=o.wheels[O].comp,S+=o.wheels[O+6].comp;const w=L/6,I=S/6,H=Math.max(1,2*Math.abs(y.z-v.z)),$=Math.max(1,2*Math.abs(_.x-v.x)),z=Math.atan2(A-R,H),W=Math.atan2(I-w,$);o.hull.position.y=mt(o.hull.position.y,D-p,18,s),o.hull.rotation.x=mt(o.hull.rotation.x,z,a,s),o.hull.rotation.z=mt(o.hull.rotation.z,W,a,s)}function cx(i,e="shkval"){const t=i==="enemy",n=_a(i,"spaa"),s=new Et,r=new Et;s.add(r);const a=new Jt,o=6.4;a.add(we(2.55,.88,o,.12),n.camo,0,1.5,0),a.add(we(2.9,.5,5.6,.1),n.camo,0,1.92,.05),a.add(we(2.75,.25,1.6,.08),n.camo,0,1.9,-2.42,-.5),a.add(we(2.55,.2,.8,.06),n.camo,0,1.48,-2.85,.68);for(const R of[-1,1])a.add(Ae(.52,.14,o+.1),n.rubber,R*1.45,1.22,0),a.add(Ae(.12,.44,o*.85),n.camo,R*1.58,1.38,0),a.add(we(.55,.1,1.1,.03),n.camo,R*1.45,1.3,-3.05,.25),a.add(Ut(.12,8),n.lightW,R*1,2,-3.25);a.add(Ae(1.5,.1,1.2),n.dark,0,2.19,1.85);for(let R=0;R<5;R++)a.add(Ae(.22,.05,1),n.steelDark,-.56+R*.28,2.25,1.85);a.add(fe(.1,.12,.6,8),n.steelDark,-1.15,1.7,3,Math.PI/2-.3),a.build(r);const l=new Et;l.position.set(0,2.05,.2),r.add(l);const c=new Jt;if(c.add(we(2.5,.7,2.5,.18),n.camo,0,.4,0),c.add(we(2.1,.35,2.2,.12),n.camo,0,.82,.05),c.add(Ae(.8,.35,.3),n.dark,0,.52,1.3),!t)for(const R of[-1,1])for(let L=0;L<3;L++)c.add(fe(.14,.14,1.9,10),n.steelDark,R*1.38,.46+(L===1?.3:0),.25,Math.PI/2),c.add(fe(.16,.16,.2,10),n.accent,R*1.38,.46+(L===1?.3:0),-.78,Math.PI/2);c.build(l);const h=new Et;h.position.set(0,1.05,.75),l.add(h);const d=new Jt;t?(d.add(fe(.12,.16,.5,8),n.steelDark,0,.25,0),d.add(Ut(.62,14),n.accent,0,.88,-.05,0,0,0,1,.9,.55),d.add(Ae(.9,.2,.2),n.dark,0,.88,.35)):(d.add(fe(.14,.2,.9,8),n.steelDark,0,.45,0),d.add(we(1.6,.3,.22,.05),n.accent,0,1.15,0,0,0,.12),d.add(Ae(1.5,.05,.1),n.dark,0,1.15,-.15,0,0,.12),d.add(we(.9,.5,.16,.04),n.camo,0,.9,.2)),d.build(h);const u=new Et;u.position.set(0,.55,-.85),l.add(u);const f=new Jt;f.add(we(1.5,.72,1.35,.12),n.camo,0,.38,.1),f.add(Ae(1.7,.25,.5),n.camo,0,.38,-.45);const g=[];(t?[-.34,.34]:[-.5,-.18,.18,.5]).forEach((R,L)=>{const S=t?.42:L%2*.2+.32;f.add(fe(.09,.1,2.7,8),n.steelDark,R,S,-1.8,Math.PI/2),f.add(fe(.13,.13,.75,8),n.steel,R,S,-1.2,Math.PI/2),f.add(fe(.15,.15,.26,8),n.steelDark,R,S,-3.12,Math.PI/2);const w=new wt;w.position.set(R,S,-3.3),u.add(w),g.push(w)}),f.add(Ut(.2,10),n.glass,.55,.88,.15),f.add(Ut(.17,10),n.lightW,.55,.88,0),f.build(u);const m=12,p=new cn(.46,.46,.42,14);p.rotateZ(Math.PI/2);const v=new cn(.23,.23,.46,10);v.rotateZ(Math.PI/2);const y=new Ln(p,n.rubber,m),_=new Ln(v,n.steelDark,m);for(const R of[y,_])R.castShadow=!0,R.frustumCulled=!1,s.add(R);const D=[];for(let R=-1;R<=1;R+=2)for(let L=0;L<6;L++)D.push({x:R*1.42,z:-2.5+L*1,comp:.5,spin:0,side:R});const A=n.decal(t?"4-08":"215");for(const R of[-1,1]){const L=new bt(new Bn(.62,.62),A);L.position.set(R*1.65,1.45,.6),L.rotation.y=R*Math.PI/2,r.add(L)}return s.userData={kind:"spaa",hull:r,turret:l,gunPivot:u,radar:h,muzzle:g[0],muzzles:g,wheels:D,tires:y,hubs:_,mats:n,wheelRadius:.46,trackHalf:2.7,trackWidth:1.42},s}function Bh(i,e="mi24"){const t=i==="enemy",n=_a(i,"heli"),s=new Et,r=new Et;s.add(r);const a=new Jt;a.add(we(1.9,1.55,4.6,.42,3),n.camo,0,1.35,-.35),a.add(we(1.75,1.15,1.9,.42,3),n.camo,0,1.25,-2.75),a.add(we(1.35,.82,1.45,.3,3),n.glass,0,1.52,-3.15,-.22),a.add(we(1.28,.7,1.2,.28,3),n.glass,0,2.02,-2.35,-.3),a.add(Ae(1.5,.16,3.2),n.camo,0,2.08,-1.3),a.add(we(1.5,.42,2.3,.15),n.camo,0,.68,-1.2),a.add(we(1.55,.85,2.6,.24),n.camo,0,2.38,.45);for(const p of[-1,1])a.add(fe(.3,.34,.85,12),n.steelDark,p*.72,2.38,1.45,Math.PI/2),a.add(fe(.22,.22,.2,10),n.dark,p*.72,2.38,1.85,Math.PI/2),a.add(we(.55,.36,1.4,.12),n.camo,p*.96,2.05,-1.45);a.add(fe(.16,.42,5.6,12),n.camo,0,1.72,4.55,Math.PI/2-.09),a.add(we(.2,2.15,1,.08),n.camo,0,2.65,7.45,-.42),a.add(we(2.8,.1,.85,.04),n.camo,0,1.92,6.85,0,0,.06),a.add(Ae(.07,.34,.8),n.accentBlue,0,3.05,7.55,-.42);for(const p of[-1,1]){a.add(we(2.55,.16,1.25,.08),n.camo,p*1.92,1.62,-.25,0,0,p*.06),a.add(we(.1,.65,.95,.03),n.camo,p*3.1,1.85,-.2,0,0,p*.16),a.add(fe(.32,.32,1.85,12),n.steelDark,p*1.7,1.2,-.7,Math.PI/2),a.add(fe(.34,.34,.16,12),n.dark,p*1.7,1.2,-1.64,Math.PI/2),a.add(fe(.28,.28,.06,12),new Ht({color:592652}),p*1.7,1.2,-1.74,Math.PI/2);for(let v=0;v<2;v++)a.add(fe(.1,.1,1.7,8),n.accent,p*2.72,1.34-v*.24,-.5,Math.PI/2);a.add(Ut(.08,8),p<0?n.lightR:n.lightG,p*3.15,1.62,-.25),a.add(fe(.06,.06,.85,8),n.steelDark,p*1.25,.72,-.75,0,0,p*.28),a.add(fe(.28,.28,.2,12),n.rubber,p*1.38,.3,-.75,0,0,Math.PI/2)}a.add(fe(.05,.05,.6,6),n.steelDark,0,.55,-2.9),a.add(fe(.22,.22,.18,10),n.rubber,0,.22,-2.9,0,0,Math.PI/2),a.add(fe(.3,.34,.3,12),n.steelDark,0,.74,-2.35),a.add(fe(.18,.24,.85,10),n.steelDark,0,2.95,.1),a.build(r);const o=new Et;o.position.set(0,.68,-2.4),r.add(o);const l=new Jt;l.add(Ae(.22,.22,.5),n.steelDark,0,0,-.15),l.add(fe(.07,.08,.95,8),n.steelDark,0,0,-.75,Math.PI/2),l.add(fe(.11,.11,.25,8),n.steel,0,0,-1.12,Math.PI/2),l.build(o);const c=new wt;c.position.set(0,0,-1.28),o.add(c);const h=[c];for(const p of[-1,1])for(let v=0;v<3;v++){const y=new wt;y.position.set(p*1.7+(v-1)*.14,1.2+(v%2-.5)*.12,-.8),r.add(y),h.push(y)}const d=new Et;d.position.set(0,3.42,.1),r.add(d);const u=new Jt;u.add(fe(.34,.4,.28,14),n.steelDark,0,0,0);for(let p=0;p<5;p++){const v=p/5*Math.PI*2;u.add(we(.3,.055,5.6,.03),n.steelDark,Math.sin(v)*2.95,0,Math.cos(v)*2.95,0,v,0),u.add(Ae(.32,.065,.45),n.accent,Math.sin(v)*5.5,0,Math.cos(v)*5.5,0,v,0)}u.build(d,!0,!1);const f=new bt(new fl(5.9,28),new ni({color:1711388,transparent:!0,opacity:.1,side:Dn,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.04,d.add(f);const g=new Et;g.position.set(t?-.34:.34,2.75,7.75),r.add(g);const x=new Jt;x.add(fe(.11,.11,.22,8),n.steelDark,0,0,0,0,0,Math.PI/2);for(let p=0;p<3;p++){const v=p/3*Math.PI*2;x.add(Ae(.05,1.45,.2),n.steelDark,t?-.06:.06,Math.sin(v)*.7,Math.cos(v)*.7,v,0,0)}x.build(g,!0,!1);const m=n.decal(t?"04":"27");for(const p of[-1,1]){const v=new bt(new Bn(.52,.52),m);v.position.set(p*.74,2.48,4.6),v.rotation.y=p*Math.PI/2,r.add(v)}return s.userData={kind:"heli",body:r,rotor:d,tailRotor:g,gunPivot:o,muzzle:c,muzzles:h,mats:n},s}function Hh(i,e="su25"){const t=i==="enemy",n=_a(i,"plane"),s=new Et,r=new Et;s.add(r);const a=new Jt,o=[];if(t){a.add(fe(.72,.98,8.2,16),n.camo,0,0,.3,Math.PI/2,0,0,1.18,1,.86),a.add(fe(.1,.74,3,14),n.camo,0,-.08,-5.15,Math.PI/2,0,0,1.2,1,.78),a.add(fe(.74,.82,2.2,14),n.steelDark,0,-.05,4.6,Math.PI/2),a.add(fe(.6,.68,.7,14),n.dark,0,-.05,5.95,Math.PI/2),a.add(we(.85,.55,1.85,.22,3),n.camo,0,-.58,-1.65),a.add(we(.62,.35,.3,.1),n.dark,0,-.58,-2.58),a.add(Ut(.62,16),n.glass,0,.58,-2.55,0,0,0,1,.88,2.45),a.add(Ae(.75,.08,.15),n.steelDark,0,.93,-1.72);for(const d of[-1,1]){a.add(we(3.9,.17,2.6,.07),n.camo,d*2.55,.02,.55,0,-d*.26,0),a.add(we(1.8,.14,1.6,.05),n.camo,d*4.35,.03,.86,0,-d*.42,0),a.add(fe(.065,.065,1.65,8),n.steel,d*5.05,.03,.2,Math.PI/2);for(let u=0;u<2;u++){const f=d*(2.15+u*1.35),g=.55+u*.35;a.add(we(.14,.42,.95,.04),n.camo,f,-.25,g),a.add(fe(.24,.24,1.8,10),n.steelDark,f,-.55,g-.25,Math.PI/2),a.add(fe(.26,.26,.12,10),n.dark,f,-.55,g-1.16,Math.PI/2),a.add(fe(.1,.1,1.6,8),n.accent,f,-.3,g-.05,Math.PI/2)}a.add(we(.75,.12,2.3,.05),n.camo,d*.86,.36,-1,-.08,-d*.16,0),a.add(we(2.1,.11,1.25,.04),n.camo,d*1.75,.05,4.85,0,-d*.2,0),a.add(Ut(.07,8),d<0?n.lightR:n.lightG,d*5.1,.06,.25)}a.add(we(.18,2.7,2,.08),n.camo,0,1.55,4.45,-.38),a.add(Ae(.2,.3,1.2),n.accentBlue,0,2.2,4.86,-.38),a.add(Ae(.16,.24,.8),n.accent,0,2.85,4.47,-.38);const h=new bt(kc(.48,3,12),n.glow);h.rotation.x=-Math.PI/2,h.position.set(0,-.05,7.1),r.add(h),o.push(h),a.add(Ut(.09,8),n.lightW,.88,.95,5.55),a.add(Ut(.09,8),n.lightR,.88,.95,5.7)}else{a.add(fe(.78,.92,7.4,14),n.camo,0,0,.4,Math.PI/2,0,0,1.25,1,.92),a.add(fe(.52,.78,2.6,14),n.camo,0,-.12,-4.55,Math.PI/2,0,0,1.15,1,.8),a.add(we(.62,.42,1.9,.16),n.steelDark,0,-.45,-5.2),a.add(we(.92,.3,2.5,.12),n.steelDark,0,.48,-2.5),a.add(we(.86,.62,1.85,.28,3),n.glass,0,.82,-2.65,-.08),a.add(Ae(.95,.07,.14),n.camo,0,1.1,-2.15),a.add(Ae(.95,.07,.1),n.camo,0,.96,-3);for(const h of[-1,1]){a.add(we(4.3,.2,2.7,.08),n.camo,h*2.9,.2,.15,0,h*.075,0),a.add(we(2.2,.16,1.75,.06),n.camo,h*5.25,.25,0,0,h*.16,0),a.add(we(.3,.52,1.9,.05),n.camo,h*6.38,.48,0,0,h*.16,0),a.add(fe(.07,.07,1.8,8),n.steel,h*6.2,-.05,-.2,Math.PI/2);for(let u=0;u<2;u++){const f=h*(2.25+u*1.75);a.add(we(.16,.5,1.25,.04),n.camo,f,-.25,.1),a.add(fe(.3,.3,2.15,12),n.steelDark,f,-.62,-.35,Math.PI/2),a.add(fe(.32,.32,.14,12),n.dark,f,-.62,-1.42,Math.PI/2),u===0&&a.add(fe(.12,.12,1.9,8),n.accent,f,-.36,-.15,Math.PI/2)}a.add(fe(.48,.55,4.5,14),n.camo,h*1.55,-.08,1.45,Math.PI/2),a.add(fe(.42,.5,.8,14),n.steelDark,h*1.55,-.08,3.95,Math.PI/2),a.add(fe(.33,.36,.5,12),n.dark,h*1.55,-.08,4.45,Math.PI/2),a.add(we(.16,2.25,1.65,.08),n.camo,h*1.72,1.15,4.55,-.34,0,h*.12),a.add(Ae(.17,.24,1),n.accentBlue,h*1.88,1.72,4.86,-.34,0,h*.12),a.add(we(1.7,.13,1.25,.05),n.camo,h*2.55,.22,4.75,0,h*.22,0),a.add(Ut(.08,8),h<0?n.lightR:n.lightG,h*6.5,.44,0);const d=new bt(kc(.3,2.4,10),n.glow);d.rotation.x=-Math.PI/2,d.position.set(h*1.55,-.08,5.65),r.add(d),o.push(d)}a.add(fe(.2,.62,2.6,12),n.camo,0,.15,4.7,Math.PI/2-.5),a.add(we(.26,.3,6.8,.08),n.camo,0,.65,1.4),a.add(Ae(.06,.05,2.2),n.steelDark,1.55,.28,.2),a.add(Ae(.06,.05,2.2),n.steelDark,-1.55,.28,.2)}a.add(Ut(.22,10),st(2304043,{roughness:.5}),0,t?.68:.83,t?-2.35:-2.5),a.add(fe(.025,.04,1.15,6),n.steelDark,0,t?-.08:0,t?-6.75:-6.05,Math.PI/2);for(const h of[-1,1])a.add(fe(.06,.06,.85,6),n.steelDark,h*1.15,-.68,-.35),a.add(fe(.27,.27,.2,12),n.rubber,h*1.15,-1.18,-.35,0,0,Math.PI/2);a.add(fe(.05,.05,.7,6),n.steelDark,0,t?-.75:-.85,t?-2.3:-2.65),a.add(fe(.22,.22,.16,10),n.rubber,0,t?-1.16:-1.24,t?-2.3:-2.65,0,0,Math.PI/2),a.build(r);const l=new wt;l.position.set(0,t?-.45:-.5,t?-5.6:-5.8),r.add(l);const c=[l];for(const h of[-1,1])for(let d=0;d<2;d++){const u=new wt;u.position.set(h*(t?2.15+d*1.35:2.25+d*1.75),-.62,.2),r.add(u),c.push(u)}return s.userData={kind:"plane",body:r,exhausts:o,muzzle:l,muzzles:c,mats:n},s}function Vh(i,e="ally",t){return i==="tank"?lx(e,t):i==="spaa"?cx(e,t):i==="heli"?Bh(e,t):Hh(e,t)}function Qr(i,e,t,n=.6){const s=i.userData;if(e==="heli")s.rotor&&(s.rotor.rotation.y+=t*34),s.tailRotor&&(s.tailRotor.rotation.x+=t*48);else if(e==="plane")for(const r of s.exhausts||[]){const a=.55+n*.9+Math.random()*.2;r.scale.set(.8+n*.3,a,.8+n*.3),r.material.opacity=.45+n*.4}}const hx=[{w:15,pts:[[40,560],[30,430],[10,300],[-10,140],[0,-60],[15,-250],[-25,-420],[-40,-560],[-90,-760],[160,-1180],[160,-1400]]},{w:12,pts:[[0,-60],[-230,-20],[-470,15],[-760,40],[-930,30]]},{w:12,pts:[[0,-60],[230,-10],[500,35],[780,60],[1060,80],[1480,120]]},{w:11,pts:[[-760,40],[-540,250],[-300,390],[40,480]]},{w:11,pts:[[780,60],[640,280],[380,420],[40,480]]},{w:11,pts:[[40,480],[-60,700],[-160,1e3],[-160,1500]]},{w:11,pts:[[-40,-500],[20,-720],[120,-960],[160,-1500]]}];function dx(i){const e=new yh(i.pts.map(([t,n])=>new F(t,0,n)),!1,"catmullrom",.35);return e.getPoints(Math.max(8,Math.round(e.getLength()/14)))}function ux(i,e){const{heightAt:t,slopeAt:n,heights:s,N:r,S:a,step:o,minH:l,maxH:c}=e,h=rn.waterY,d=[],u=[],f=[],g=[],x=hx.map(b=>({w:b.w,pts:dx(b)})),m=Rs(20261);i.fog=new hl(12043464,235e-6);const p=new F(-.48,.62,.44).normalize(),v=new Vn({side:sn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Je(3104134)},mid:{value:new Je(10335940)},bottom:{value:new Je(15127220)},sunDir:{value:p}},vertexShader:"varying vec3 vDir; void main(){ vDir=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`varying vec3 vDir; uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; uniform vec3 sunDir;
      void main(){ vec3 d=normalize(vDir); float h=clamp(d.y*1.15+0.02,0.0,1.0);
        vec3 col=mix(bottom,mid,smoothstep(0.0,0.22,h)); col=mix(col,top,smoothstep(0.16,0.72,h));
        float sd=max(dot(d,normalize(sunDir)),0.0); col+=vec3(1.0,0.72,0.42)*pow(sd,48.0)*0.55; col+=vec3(1.0,0.9,0.75)*pow(sd,420.0)*1.4;
        gl_FragColor=vec4(col,1.0); }`}),y=new bt(new ga(6200,32,18),v);y.renderOrder=-10,i.add(y);const _=[1,2,3,4].map(b=>new dl({map:tx(40+b*13),transparent:!0,opacity:.72,depthWrite:!1,fog:!1}));for(let b=0;b<26;b++){const E=new xh(_[b%4]),C=m()*Nt,U=700+m()*3600;E.position.set(Math.cos(C)*U,650+m()*520,Math.sin(C)*U);const B=520+m()*760;E.scale.set(B,B*.42,1),E.material=_[b%4],i.add(E)}const D=new rf(12900846,6575678,1.05);i.add(D);const A=new cc(16769981,3);A.castShadow=!0,A.shadow.mapSize.set(2048,2048),A.shadow.camera.near=10,A.shadow.camera.far=520;const R=115;A.shadow.camera.left=-R,A.shadow.camera.right=R,A.shadow.camera.top=R,A.shadow.camera.bottom=-R,A.shadow.bias=-8e-4,A.shadow.normalBias=.12,i.add(A),i.add(A.target);const L=new cc(9417951,.45);L.position.set(260,180,-320),i.add(L);const S=a*2,w=new Bn(S,S,r,r);w.rotateX(-Math.PI/2);const I=w.attributes.position,H=new Float32Array(I.count*3),$=new Je(6122559),z=new Je(7831626),W=new Je(9142354),O=new Je(6710367),Q=new Je(14673128),K=new Je(4411960),_e=new Je(9865063),Pe=new Je(5003067),Ee=new Je;for(let b=0;b<I.count;b++){const E=I.getX(b),C=I.getZ(b),U=t(E,C);I.setY(b,U);const B=n(E,C),Y=Math.sin(E*.011+Math.sin(C*.007)*2.2)*.5+.5,te=Math.sin(E*.0019+1.3)*Math.sin(C*.0023-.4)*.5+.5;Ee.copy($).lerp(z,Y*.65+te*.35),Ee.lerp(W,Pn(.5,.95,te*.7+Y*.3)*.45),Ee.lerp(K,Pn(.52,.78,Math.sin(E*.008+1)*.5+Math.sin(C*.0075-2)*.5+.35)*.55*(1-Pn(.16,.34,U)));const de=1-Pn(35,110,Math.abs(E-Oh(C)));Ee.lerp(_e,de*.6),U<h+1.4&&Ee.lerp(Pe,.55),Ee.lerp(O,Pn(.34,.72,B)*.9);const ke=Pn(92,150,U);Ee.lerp(O,ke*.85),Ee.lerp(Q,Pn(175,232,U+Math.sin(E*.03)*8+Math.cos(C*.027)*7)),H[b*3]=Ee.r,H[b*3+1]=Ee.g,H[b*3+2]=Ee.b}w.setAttribute("color",new Dt(H,3)),w.computeVertexNormals();const et=new Ht({vertexColors:!0,map:jg(),roughness:.97,metalness:.02}),lt=new bt(w,et);lt.receiveShadow=!0,i.add(lt);const ut=new bt(new Bn(6e3,6e3),new Ht({color:3231835,roughness:.22,metalness:.55,transparent:!0,opacity:.9}));ut.rotation.x=-Math.PI/2,ut.position.y=h,i.add(ut);const ht=new Jt,se=st(3817024,{roughness:.94,metalness:.04}),he=st(7431503,{roughness:1});for(const b of x){const E=b.pts,C=b.w;for(let U=0;U<2;U++){const B=U===0?C+7:C;for(let Y=0;Y<E.length-1;Y++){const te=E[Y],de=E[Y+1],ke=de.x-te.x,Ze=de.z-te.z,nt=Math.hypot(ke,Ze)||1,dt=-Ze/nt,it=ke/nt;(te.x+de.x)/2,(te.z+de.z)/2;const He=t(te.x,te.z)+(U===0?.1:.17),pt=t(de.x,de.z)+(U===0?.1:.17),ot=new zt,Vt=new Float32Array([te.x+dt*B/2,He,te.z+it*B/2,te.x-dt*B/2,He,te.z-it*B/2,de.x+dt*B/2,pt,de.z+it*B/2,te.x-dt*B/2,He,te.z-it*B/2,de.x-dt*B/2,pt,de.z-it*B/2,de.x+dt*B/2,pt,de.z+it*B/2]);ot.setAttribute("position",new Dt(Vt,3)),ot.setAttribute("uv",new Dt(new Float32Array(12),2)),ot.computeVertexNormals(),ht.add(ot,U===0?he:se,0,0,0)}}}const Le=new Et;i.add(Le),ht.build(Le,!1,!0);const Ye=(b,E)=>{let C=1e9;for(const U of x)for(let B=0;B<U.pts.length;B+=2){const Y=U.pts[B],te=Y.x-b,de=Y.z-E,ke=te*te+de*de;ke<C&&(C=ke)}return Math.sqrt(C)},ze=(b,E,C=1)=>[...Xt.map(B=>({x:B.x,z:B.z,r:B.r*1.35})),{x:Ve.ally.x,z:Ve.ally.z,r:165},{x:Ve.enemy.x,z:Ve.enemy.z,r:165},{x:Ve.airAlly.x,z:Ve.airAlly.z,r:150},{x:Ve.airEnemy.x,z:Ve.airEnemy.z,r:150}].some(B=>Math.hypot(b-B.x,E-B.z)<B.r*C),qe=new wt,_t=new Je,N=new cn(.22,.42,4.5,5);N.translate(0,2.25,0);const le=new ar(2.5,7.2,7);le.translate(0,7,0);const re=new ar(1.7,4.6,7);re.translate(0,10.1,0);const ne=le.toNonIndexed(),ie=re.toNonIndexed(),ye=new Float32Array(ne.attributes.position.count*3+ie.attributes.position.count*3);ye.set(ne.attributes.position.array,0),ye.set(ie.attributes.position.array,ne.attributes.position.count*3);const ue=new zt;ue.setAttribute("position",new Dt(ye,3)),ue.computeVertexNormals();const Se=st(4010020,{roughness:1}),Qe=st(16777215,{roughness:.92,metalness:0}),je=1250,P=[];for(let b=0;b<5200&&P.length<je;b++){const E=(m()-.5)*4400,C=(m()-.5)*4400;if(Math.hypot(E,C)<260)continue;const U=t(E,C);if(U<h+2.5||U>150||n(E,C)>.62||ze(E,C,1.15)||Ye(E,C)<24)continue;const B=Math.sin(E*.004+Math.sin(C*.003)*2)*.5+.5;m()>.28+B*.7||P.push([E,U,C,.75+m()*1.15,m()*Nt])}const M=new Ln(N,Se,P.length),X=new Ln(ue,Qe,P.length);P.forEach(([b,E,C,U,B],Y)=>{qe.position.set(b,E-.15,C),qe.rotation.set(0,B,0),qe.scale.set(U,U*(.85+m()*.35),U),qe.updateMatrix(),M.setMatrixAt(Y,qe.matrix),X.setMatrixAt(Y,qe.matrix),_t.setHSL(.26+m()*.07,.26+m()*.16,.2+m()*.1),X.setColorAt(Y,_t)}),M.castShadow=!0,X.castShadow=!0,X.receiveShadow=!0,i.add(M,X);const j=new cn(.25,.48,4.2,5);j.translate(0,2.1,0);const oe=new _l(3.2,1);oe.scale(1.15,.9,1.1),oe.translate(0,6.4,0);const ee=420,Ue=[];for(let b=0;b<2600&&Ue.length<ee;b++){const E=(m()-.5)*4100,C=(m()-.5)*4100,U=t(E,C);U<h+2.2||U>130||n(E,C)>.45||ze(E,C,1.2)||Ye(E,C)<22||m()>.45||Ue.push([E,U,C,.75+m()*.85,m()*Nt])}const ve=new Ln(j,st(4930346,{roughness:1}),Ue.length),Ne=new Ln(oe,Qe,Ue.length);Ue.forEach(([b,E,C,U,B],Y)=>{qe.position.set(b,E-.1,C),qe.rotation.set(0,B,0),qe.scale.set(U,U*(.85+m()*.3),U),qe.updateMatrix(),ve.setMatrixAt(Y,qe.matrix),Ne.setMatrixAt(Y,qe.matrix),_t.setHSL(.19+m()*.09,.32+m()*.14,.24+m()*.09),Ne.setColorAt(Y,_t)}),ve.castShadow=!0,Ne.castShadow=!0,i.add(ve,Ne);const Oe=new pl(1.4,0);Oe.scale(1.3,.8,1.05);const pe=170,Te=new Ln(Oe,st(7828847,{roughness:.96}),pe);let $e=0;for(let b=0;b<1400&&$e<pe;b++){const E=(m()-.5)*4300,C=(m()-.5)*4300,U=t(E,C);if(U<h+1||ze(E,C,1.15)||Ye(E,C)<16)continue;const B=.5+m()*2.2;qe.position.set(E,U+B*.25,C),qe.rotation.set(m()*.5,m()*Nt,m()*.5),qe.scale.set(B,B*(.6+m()*.6),B),qe.updateMatrix(),Te.setMatrixAt($e++,qe.matrix)}Te.count=$e,Te.castShadow=!0,Te.receiveShadow=!0,i.add(Te);const We={panel:new Ht({map:Yr("panel",11),roughness:.86,metalness:.08}),brick:new Ht({map:Yr("brick",12),roughness:.92,metalness:.02}),industrial:new Ht({map:Yr("industrial",13),roughness:.8,metalness:.2}),concrete:new Ht({map:Yr("concrete",14),roughness:.9,metalness:.04})},be=[st(4931385,{roughness:.9}),st(3752778,{roughness:.8,metalness:.3}),st(5847086,{roughness:.9}),st(4016700,{roughness:.85})],tt=st(9144962,{roughness:.95}),k=st(6250588,{roughness:.95}),ge=st(8014388,{roughness:.9,metalness:.25}),xe=st(5002328,{roughness:.55,metalness:.6}),De=st(7165243,{roughness:.95}),me=st(11049333,{roughness:1});st(5134656,{roughness:.8,metalness:.15});const ae=st(10107435,{roughness:.7});st(2903411,{roughness:.7});const Fe=st(14262586,{roughness:.6,metalness:.2}),Ke=st(1909285,{roughness:.7,metalness:.3}),vt=st(15065558,{roughness:.8}),ft=new ni({color:16770732}),Tn=st(1981258,{roughness:.12,metalness:.6}),Be=new Jt;function Cs(b,E,C){const U=new Eh;U.moveTo(-b/2,0),U.lineTo(b/2,0),U.lineTo(0,E),U.closePath();const B=new xl(U,{depth:C,bevelEnabled:!1});return B.translate(0,0,-C/2),B}function At(b,E,C,U,B,Y,te="panel",de=0,ke={}){const Ze=t(b,E)-.25,nt=We[te],dt=be[de];Be.add(Ae(C,U,B),nt,b,Ze+U/2,E,0,Y,0),Be.add(Ae(C+.45,.42,B+.45),be[1],b,Ze+U+.1,E,0,Y,0),ke.gable?Be.add(Cs(C+.9,ke.gable,B+.9),dt,b,Ze+U+.3,E,0,Y,0):Be.add(Ae(C*.35,.75,B*.3),xe,b+Math.cos(Y)*C*.18,Ze+U+.62,E-Math.sin(Y)*C*.18,0,Y,0);const it=Math.sin(Y),He=Math.cos(Y);Be.add(Ae(2.3,3,.25),Ke,b+it*(B/2+.05),Ze+1.5,E+He*(B/2+.05),0,Y,0),ke.damage&&Be.add(Ae(C*.5,U*.5,B*.4),k,b+C*.2,Ze+U*.22,E+B*.15,.1,Y,.12),ke.collide!==!1&&d.push({x:b,z:E,hw:C/2+.4,hd:B/2+.4,ry:Y,h:U})}function Yt(b,E,C,U=9062964,B=6.2,Y=0){const te=t(b,E);Be.add(we(2.6,2.6,B,.08),st(U,{roughness:.78,metalness:.2}),b,te+1.3+Y,E,0,C,0);for(let de=-2;de<=2;de++)Be.add(Ae(2.66,2.3,.09),st(U,{roughness:.8,metalness:.2}),b+Math.sin(C)*de*B*.18,te+1.3+Y,E+Math.cos(C)*de*B*.18,0,C,0);d.push({x:b,z:E,hw:1.6,hd:B/2+.2,ry:C,h:2.8})}function hn(b,E,C,U=9){const B=t(b,E);for(let Y=0;Y<U;Y++)for(let te=0;te<2;te++){const de=(Y-U/2)*1+(te?.35:0),ke=te*.5;Be.add(we(.95,.42,.55,.16),me,b+de*Math.cos(C)+ke*Math.sin(C),B+.22+te*.36,E-de*Math.sin(C)+ke*Math.cos(C),0,C+(Y%2?.05:-.04),0)}}function _n(b,E,C=1.2){const U=t(b,E);Be.add(we(C,C,C,.06),De,b,U+C/2,E,0,m()*1.2,0),Be.add(Ae(C*1.04,.1,C*1.04),Ke,b,U+C*.78,E,0,0,0)}function si(b,E,C,U=3){const B=t(b,E);Be.add(we(U,1,.55,.1),tt,b,B+.5,E,0,C,0),Be.add(Ae(U*.8,.16,.6),Fe,b,B+.82,E,0,C,0)}function dn(b,E,C=3.2,U=6.5,B=12104872){const Y=t(b,E);Be.add(fe(C,C,U,16),st(B,{roughness:.6,metalness:.35}),b,Y+U/2+.4,E),Be.add(fe(C+.1,C+.1,.25,16),ge,b,Y+U*.38,E),Be.add(fe(C+.1,C+.1,.25,16),ge,b,Y+U*.78,E),Be.add(Ut(C,14),st(B,{roughness:.6,metalness:.35}),b,Y+U+.4,E,0,0,0,1,.35,1),d.push({x:b,z:E,hw:C*.85,hd:C*.85,ry:0,h:U})}function Xn(b,E,C=3963080){const U=t(b,E);Be.add(fe(.11,.16,15,8),xe,b,U+7.5,E),Be.add(Ut(.28,8),Fe,b,U+15.1,E);const B=new Bn(6.4,3.8,10,4);B.translate(3.2,0,0);const Y=new Ht({color:C,side:Dn,roughness:.75,metalness:0}),te=new bt(B,Y);return te.position.set(b+.12,U+12.8,E),te.rotation.y=-.55,te.castShadow=!0,i.add(te),u.push({mesh:te,base:B.attributes.position.array.slice(),phase:m()*6}),te}function Ps(b,E,C=0){const U=t(b,E);for(const B of[-1.6,1.6])for(const Y of[-1.6,1.6])Be.add(Ae(.28,7.5,.28),De,b+B,U+3.75,E+Y);Be.add(Ae(4.6,.35,4.6),De,b,U+7.7,E);for(const B of[-2,2])Be.add(Ae(.25,1.5,4.6),De,b+B,U+8.5,E);Be.add(Ae(4.8,.3,5.2),be[0],b,U+9.5,E,0,0,0),Be.add(we(.4,.48,1.8,.04),Ke,b+1.2,U+8.9,E-2.5,-.1,0,0),d.push({x:b,z:E,hw:2.3,hd:2.3,ry:C,h:9})}function Ds(b,E,C=32){const U=t(b,E);Be.add(fe(1.15,2,C,12),st(9207666,{roughness:.92,metalness:.05}),b,U+C/2,E);for(let B=1;B<4;B++)Be.add(fe(2.06-B*.25,2.06-B*.25,.35,12),ge,b,U+C*.25*B,E);Be.add(fe(1.25,1.3,.7,12),Ke,b,U+C+.1,E),g.push({type:"chimney",x:b,y:U+C+1,z:E,acc:m(),size:6.5}),d.push({x:b,z:E,hw:2.2,hd:2.2,ry:0,h:C})}function dr(b,E,C=0){const U=t(b,E),B=new Et;B.position.set(b,U,E);const Y=new Jt;Y.add(fe(.4,.55,1.6,8),xe,0,.8,0),Y.add(fe(.3,.35,7.5,8),xe,0,4.6,0),Y.build(B);const te=new Et;te.position.set(0,8.6,0),B.add(te);const de=new Jt;de.add(fe(1.8,2.5,.65,16),st(14079179,{roughness:.5,metalness:.35}),0,0,0,Math.PI/2-.35),de.add(fe(.08,.08,2.2,6),xe,0,.4,-1.1,.6),de.add(Ut(.26,8),Ke,0,.95,-1.75),de.build(te),te.rotation.y=C,i.add(B),f.push({group:te,speed:.35+m()*.15}),d.push({x:b,z:E,hw:1.2,hd:1.2,ry:0,h:4})}function Xi(b,E,C,U=34,B=26,Y=9.5){const te=t(b,E);Be.add(we(B,Y,U,.15),k,b,te+Y/2,E,0,C,0);const de=be[1];for(let nt=-1;nt<=1;nt++)Be.add(we(B*(nt===0?.62:.42),.35,U+.5,.1),de,b+Math.cos(C)*nt*B*.38,te+Y+(nt===0?1.3:.45),E-Math.sin(C)*nt*B*.38,0,C,nt*.35);const ke=Math.sin(C),Ze=Math.cos(C);Be.add(Ae(B*.72,Y*.8,.3),Ke,b+ke*(U/2+.05),te+Y*.4,E+Ze*(U/2+.05),0,C,0);for(let nt=-1;nt<=1;nt++)Be.add(Ae(.35,Y*.85,.4),Fe,b+ke*(U/2+.2)+Math.cos(C)*nt*B*.32,te+Y*.42,E+Ze*(U/2+.2)-Math.sin(C)*nt*B*.32,0,C,0);d.push({x:b,z:E,hw:B/2+.5,hd:U/2+.5,ry:C,h:Y})}function ri(b,E,C,U=5923911){const B=t(b,E);Be.add(Cs(6.5,2.4,9),st(U,{roughness:.95}),b,B+1.6,E,0,C+Math.PI/2,0,1,1,1),Be.add(Ae(6.7,1.7,9.2),st(U,{roughness:.95}),b,B+.95,E,0,C,0),d.push({x:b,z:E,hw:3.4,hd:4.7,ry:C,h:4})}function ur(b,E,C=700,U=62){for(let Y=0;Y<28;Y++){const te=E-C/2+Y/28*C,de=E-C/2+(Y+1)/28*C,ke=(te+de)/2,Ze=t(b,ke)+.22;Be.add(Ae(U,.22,de-te+.8),st(3158838,{roughness:.9,metalness:.04}),b,Ze,ke)}for(let Y=-7;Y<=7;Y++)Be.add(Ae(1.4,.05,17),vt,b,t(b,E+Y*42)+.36,E+Y*42);for(let Y=-3;Y<=3;Y++)for(const te of[-1,1])Be.add(Ae(2.2,.05,26),vt,b+Y*6.5,t(b,E+te*(C/2-24))+.36,E+te*(C/2-24));for(const Y of[-1,1])for(let te=-2;te<=2;te++)Be.add(Ae(U*.86,.05,2.2),vt,b,t(b,E+Y*(C/2-6))+.37,E+Y*(C/2-6)+te*4.2)}ur(Ve.airAlly.x,Ve.airAlly.z,720,64),Xi(Ve.airAlly.x+105,Ve.airAlly.z-150,.08,38,28,10),Xi(Ve.airAlly.x+108,Ve.airAlly.z-40,.08,34,26,9.5);{const b=Ve.airAlly.x+112,E=Ve.airAlly.z+95,C=t(b,E);Be.add(Ae(7,16,7),We.concrete,b,C+8,E,0,.08,0),Be.add(Ae(10.5,3.4,10.5),Tn,b,C+18.2,E,0,.08,0),Be.add(Ae(11.4,.6,11.4),xe,b,C+20.2,E,0,.08,0),Be.add(fe(.15,.2,6,6),xe,b+3,C+23.2,E),Be.add(Ut(.45,8),ae,b+3,C+26.2,E),d.push({x:b,z:E,hw:5,hd:5,ry:.08,h:16})}dn(Ve.airAlly.x+120,Ve.airAlly.z+180,4.2,8,10068111),dn(Ve.airAlly.x+135,Ve.airAlly.z+180,4.2,8,10068111),ri(Ve.airAlly.x+75,Ve.airAlly.z+255,0,5595459),ri(Ve.airAlly.x+88,Ve.airAlly.z+240,.15,5595459),Yt(Ve.airAlly.x+95,Ve.airAlly.z+50,.1,3955322),Yt(Ve.airAlly.x+96,Ve.airAlly.z+59,.1,7162423);{const b=Hh("ally");b.position.set(Ve.airAlly.x+44,t(Ve.airAlly.x+44,Ve.airAlly.z+20)+1.2,Ve.airAlly.z+20),b.rotation.y=.08,i.add(b);const E=Bh("ally");E.position.set(Ve.airAlly.x-48,t(Ve.airAlly.x-48,Ve.airAlly.z-60)+.15,Ve.airAlly.z-60),E.rotation.y=.5,i.add(E)}ur(Ve.airEnemy.x,Ve.airEnemy.z,720,64),Xi(Ve.airEnemy.x-105,Ve.airEnemy.z+150,-.08,38,28,10),Xi(Ve.airEnemy.x-108,Ve.airEnemy.z+45,-.08,34,26,9.5),dr(Ve.airEnemy.x-96,Ve.airEnemy.z-95,.5),ri(Ve.airEnemy.x-78,Ve.airEnemy.z-250,0,7299657),ri(Ve.airEnemy.x-92,Ve.airEnemy.z-238,.12,7299657),dn(Ve.airEnemy.x-118,Ve.airEnemy.z-180,4.2,8,10129270);function fr(b,E,C){const U=C?1:-1,B=t(b,E);Be.add(Ae(15,.35,12),k,b,B+.12,E);for(let Y=0;Y<5;Y++)si(b-38+Y*13,E+U*36,.05*(Y-2),9);for(let Y=0;Y<2;Y++)si(b-78+Y*16,E-U*40,.06*(Y+1),9),si(b+62+Y*16,E-U*40,-.06*(Y+1),9);hn(b-55,E+U*12,Math.PI/2,12),hn(b+55,E+U*12,Math.PI/2,12),Yt(b-60,E-U*26,.25,C?4217464:8010284),Yt(b-64,E-U*19,.25,5069893),Yt(b+62,E-U*28,-.2,7688250),_n(b+48,E-U*43,1.3),_n(b+51,E-U*44,1.1),_n(b+48,E-U*45,.9),ri(b-76,E-U*65,.1,C?5595459:7759949),ri(b-64,E-U*70,.05,C?5595459:7759949),dn(b+74,E+U*56,2.6,5.5,C?10331026:10786686),At(b+82,E-U*76,9,4.2,7,C?.15:-.15,"concrete",1,{gable:1.8}),dr(b-90,E+U*44,.3),Xn(b,E+U*52,C?4094153:11942700);for(const[Y,te]of[[-28,-30],[28,-30],[-28,30],[28,30]])Be.add(fe(.14,.2,13,6),xe,b+Y,B+6.5,E+te),Be.add(Ae(1.8,.3,.7),Ke,b+Y,B+13,E+te),Be.add(Ae(1.5,.12,.5),ft,b+Y,B+12.82,E+te)}fr(Ve.ally.x,Ve.ally.z,!0),fr(Ve.enemy.x,Ve.enemy.z,!1);{const b=Xt[0],E=b.x,C=b.z;Be.add(fe(23,25,.32,28),tt,E,t(E,C)+.1,C),At(E-86,C+44,13,5,10,.4,"concrete",1,{collide:!0}),At(E+86,C+44,13,5,10,-.4,"concrete",1,{collide:!0}),At(E+74,C-72,9,4.4,8,.1,"concrete",0,{gable:2}),Ps(E-70,C-68,.5),hn(E-48,C-22,.7,14),hn(E+48,C-22,-.7,14),hn(E,C+58,0,16),Yt(E-44,C+52,.4,5200453),Yt(E+52,C+50,-.25,5594953),dn(E+58,C+66,2.4,5.2,8753283),dn(E+66,C+64,2.4,5.2,8753283);for(const[U,B]of[[-20,-12],[22,-8],[-8,20],[26,16]])_n(E+U,C+B,1.2),_n(E+U+1.3,C+B+.3,.95);Xn(E,C,14210508),hn(E-14,C-38,.2,8),g.push({type:"fire",x:E+30,y:t(E+30,C+68)+.5,z:C+68,acc:.3,size:4.5})}{const b=Xt[1],E=b.x,C=b.z;Be.add(fe(21,23,.3,24),st(7828844,{roughness:.95}),E,t(E,C)+.09,C),At(E-100,C-42,18,8.5,12,.2,"brick",2,{gable:3}),At(E-96,C+52,16,11,13,-.15,"panel",3),At(E+98,C-55,20,9.5,14,-.2,"brick",0,{gable:3.4}),At(E+92,C+48,22,12.5,13,.18,"panel",1,{damage:!0}),At(E-34,C-96,15,7.2,12,.05,"brick",2,{gable:2.8,damage:!0}),At(E+38,C-94,14,6.8,11,-.08,"concrete",0),At(E-60,C+94,13,8,12,.3,"panel",3),At(E+64,C+92,16,9,12,-.25,"brick",2,{gable:2.7}),Yt(E-36,C+30,.15,8011054,7),Yt(E+42,C-28,1.2,3362411,6),_n(E-24,C+16,1.15),_n(E-22.6,C+16.6,1),_n(E+20,C-18,1.1),hn(E-10,C-46,.1,12),hn(E+40,C+36,1.2,9),dn(E-76,C+30,2.5,5.6,10984581),Ps(E+55,C-62,.2),Xn(E,C,14210508),g.push({type:"fire",x:E-48,y:t(E-48,C-74)+.8,z:C-74,acc:.2,size:5.2});for(let U=0;U<10;U++){const B=m()*Nt,Y=35+m()*45;Be.add(Ae(1+m()*2.2,.5+m()*.6,1+m()*2),k,E+Math.cos(B)*Y,t(E+Math.cos(B)*Y,C+Math.sin(B)*Y)+.4,C+Math.sin(B)*Y,m(),m()*3,m())}}{const b=Xt[2],E=b.x,C=b.z;Be.add(fe(22,24,.32,26),k,E,t(E,C)+.1,C),At(E+64,C-58,46,16,27,.05,"industrial",1,{gable:3.8}),At(E-84,C-44,26,9,17,.12,"industrial",3,{gable:2.4}),At(E-80,C+62,16,10.5,13,-.15,"brick",2),At(E+78,C+74,18,8.2,13,.25,"concrete",0),Ds(E+42,C-78,34),Ds(E+86,C-76,39),dn(E-30,C+64,3.5,7.2,11578009),dn(E-42,C+76,3.5,7.2,11578009),dn(E-54,C+62,2.6,5.4,9083531),Yt(E+44,C+48,.1,9390642,7),Yt(E+45,C+58,.05,5005171,7),Yt(E+50,C+56,.1,9390642,7,2.7);for(let U=0;U<6;U++)_n(E-18+U%3*2.2,C-22+Math.floor(U/3)*2,1.1);hn(E-20,C+36,-.2,12),hn(E+28,C+32,.3,10),Xn(E,C,14210508);for(const U of[-8,0,8])Be.add(fe(.5,.5,36,8),xe,E+34,t(E+34,C+4)+3.2,C+4+U,0,0,Math.PI/2);g.push({type:"fire",x:E-58,y:t(E-58,C-18)+.6,z:C-18,acc:.5,size:4.2})}const pr=new Et;i.add(pr),Be.build(pr,!0,!0);function T(b,E,C){for(const U of u){const B=U.mesh.geometry.attributes.position,Y=U.base;for(let te=0;te<B.count;te++){const de=Y[te*3],ke=Y[te*3+1],Ze=de/6.4;B.setZ(te,Math.sin(de*1.15-E*5.2+U.phase)*.42*Ze+Math.sin(ke*1.4+E*3.1)*.12*Ze),B.setY(te,ke+Math.sin(de*.9-E*4.5+U.phase)*.16*Ze)}B.needsUpdate=!0,U.mesh.geometry.computeVertexNormals()}for(const U of f)U.group.rotation.y+=U.speed*b;if(C)for(const U of g)U.acc+=b,U.type==="chimney"?U.acc>.34&&(U.acc=0,C.smokePuff({x:U.x,y:U.y,z:U.z},{x:2.6+Math.sin(E*.2)*1.2,y:6.2,z:1.2},U.size,8.5,.2,.5)):U.type==="fire"&&U.acc>.11&&(U.acc=0,C.add.spawn({x:U.x+(Math.random()-.5)*2.2,y:U.y,z:U.z+(Math.random()-.5)*2.2,vx:(Math.random()-.5)*1.6,vy:4+Math.random()*4,vz:(Math.random()-.5)*1.6,life:.5+Math.random()*.5,size:U.size*.8,sizeEnd:.5,r:1,g:.6,b:.2,r2:.7,g2:.12,b2:.03,a:.85,drag:.6}),Math.random()<.7&&C.smokePuff({x:U.x,y:U.y+1.5,z:U.z},{x:1.4,y:5.5,z:.8},U.size*1.25,6.5,.11,.48))}function V(b,E,C){for(const U of d){const B=b-U.x,Y=E-U.z,te=Math.cos(U.ry),de=Math.sin(U.ry),ke=B*te-Y*de,Ze=B*de+Y*te,nt=Re(ke,-U.hw,U.hw),dt=Re(Ze,-U.hd,U.hd),it=ke-nt,He=Ze-dt;if(it*it+He*He<C*C){const pt=Math.hypot(it,He)||.001,ot=it/pt*te+He/pt*de,Vt=-(it/pt)*de+He/pt*te;return{nx:ot,nz:Vt,h:U.h}}}return null}function Z(b){A.position.set(b.x+p.x*260,b.y+p.y*260,b.z+p.z*260),A.target.position.set(b.x,b.y,b.z),A.target.updateMatrixWorld()}function J(b,E){u[2+b]&&u[2+b].mesh.material.color.setHex(E)}return{waterY:h,heightAt:t,roads:x,colliders:d,flags:u,radars:f,emitters:g,update:T,collideCircle:V,setShadowFocus:Z,setCapFlag:J,sun:A,hemi:D,sky:y,water:ut}}const fx=420,px=300,Oc=220;class Bc{constructor(e,t,n,s,r){this.max=t,this.items=[],this.geom=new zt,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.geom.setAttribute("position",new Dt(this.pos,3).setUsage(Ks)),this.geom.setAttribute("aColor",new Dt(this.col,3).setUsage(Ks)),this.geom.setAttribute("aSize",new Dt(this.size,1).setUsage(Ks)),this.geom.setAttribute("aAlpha",new Dt(this.alpha,1).setUsage(Ks)),this.mat=new Vn({uniforms:{uTex:{value:n},uScale:{value:900}},vertexShader:`attribute vec3 aColor; attribute float aSize; attribute float aAlpha; varying vec3 vC; varying float vA; uniform float uScale;
        void main(){ vC=aColor; vA=aAlpha; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp(aSize*uScale/max(1.0,-mv.z),1.0,340.0); }`,fragmentShader:`uniform sampler2D uTex; varying vec3 vC; varying float vA;
        void main(){ vec4 t=texture2D(uTex,gl_PointCoord); gl_FragColor=vec4(vC,t.a*vA); }`,transparent:!0,depthWrite:!1,blending:s?Fi:zi}),this.points=new Su(this.geom,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=s?8:7,r.add(this.points)}spawn(e){this.items.length>=this.max&&this.items.shift(),this.items.push({x:e.x,y:e.y,z:e.z,vx:e.vx||0,vy:e.vy||0,vz:e.vz||0,life:e.life,max:e.life,size:e.size,sizeEnd:e.sizeEnd??e.size*.5,r:e.r,g:e.g,b:e.b,r2:e.r2??e.r*.6,g2:e.g2??e.g*.6,b2:e.b2??e.b*.6,a:e.a??1,aEnd:e.aEnd??0,drag:e.drag??.6,gravity:e.gravity??0})}update(e){const t=this.items;let n=0;for(let s=0;s<t.length;s++){const r=t[s];if(r.life-=e,r.life<=0)continue;const a=Math.exp(-r.drag*e);r.vx*=a,r.vy=r.vy*a+r.gravity*e,r.vz*=a,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,t[n++]=r}t.length=n;for(let s=0;s<n;s++){const r=t[s],a=1-r.life/r.max;this.pos[s*3]=r.x,this.pos[s*3+1]=r.y,this.pos[s*3+2]=r.z,this.col[s*3]=r.r+(r.r2-r.r)*a,this.col[s*3+1]=r.g+(r.g2-r.g)*a,this.col[s*3+2]=r.b+(r.b2-r.b)*a,this.size[s]=r.size+(r.sizeEnd-r.size)*a,this.alpha[s]=r.a+(r.aEnd-r.a)*a}this.geom.setDrawRange(0,n),this.geom.attributes.position.needsUpdate=!0,this.geom.attributes.aColor.needsUpdate=!0,this.geom.attributes.aSize.needsUpdate=!0,this.geom.attributes.aAlpha.needsUpdate=!0}clear(){this.items.length=0,this.geom.setDrawRange(0,0)}}class mx{constructor(e){this.parent=e,this.soft=Kg(),this.smokeTex=Zg(),this.ringTex=Jg(),this.add=new Bc(e,fx,this.soft,!0,e),this.smoke=new Bc(e,px,this.smokeTex,!1,e);const t=new cn(1,1,1,5,1,!0);t.translate(0,.5,0),this.tracerMat=new ni({color:16777215,transparent:!0,opacity:.95,blending:Fi,depthWrite:!1}),this.tracers=new Ln(t,this.tracerMat,Oc),this.tracers.instanceMatrix.setUsage(Ks),this.tracers.setColorAt(0,new Je(16777215)),this.tracers.frustumCulled=!1,this.tracers.renderOrder=6,this.tracers.count=0,e.add(this.tracers),this.rings=[],this.flashes=[]}setViewport(e,t){const n=e/(2*Math.tan(t*Math.PI/180/2));this.add.mat.uniforms.uScale.value=n,this.smoke.mat.uniforms.uScale.value=n}clear(){this.add.clear(),this.smoke.clear(),this.tracers.count=0;for(const e of this.rings)e.sprite.visible=!1;this.rings.length=0;for(const e of this.flashes)e.light.visible=!1;this.flashes.length=0}muzzle(e,t,n=[1,.75,.3],s=1.3){for(let r=0;r<4;r++){const a=s*q(.4,1),o=q(6,24);this.add.spawn({x:e.x,y:e.y,z:e.z,vx:t.x*o+q(-1.5,1.5),vy:t.y*o+q(-1.5,1.5),vz:t.z*o+q(-1.5,1.5),life:q(.05,.12),size:a,sizeEnd:a*.2,r:n[0],g:n[1],b:n[2],r2:.9,g2:.25,b2:.05,a:.9,drag:2.5})}this.smoke.spawn({x:e.x,y:e.y,z:e.z,vx:t.x*3+q(-.6,.6),vy:1+q(0,1),vz:t.z*3+q(-.6,.6),life:q(.5,.9),size:s*.8,sizeEnd:s*2.6,r:.55,g:.54,b:.5,a:.3,drag:1.2})}impact(e,t=[1,.8,.4],n=8,s=1){for(let r=0;r<n;r++)this.add.spawn({x:e.x,y:e.y,z:e.z,vx:q(-8,8)*s,vy:q(1,12)*s,vz:q(-8,8)*s,life:q(.18,.5),size:q(.35,.8),sizeEnd:.05,r:t[0],g:t[1],b:t[2],r2:1,g2:.3,b2:.05,gravity:-16,drag:.8});this.add.spawn({x:e.x,y:e.y,z:e.z,life:.09,size:5.5*s,sizeEnd:1,r:1,g:.8,b:.45,a:.9,drag:1})}dust(e,t,n=1.5,s=.35,r=[.52,.48,.38]){this.smoke.spawn({x:e.x+q(-1,1),y:e.y+.4,z:e.z+q(-1,1),vx:t.x*.25+q(-1.2,1.2),vy:q(.6,2.4),vz:t.z*.25+q(-1.2,1.2),life:q(1,2.3),size:n,sizeEnd:n*3.4,r:r[0],g:r[1],b:r[2],r2:r[0]*.75,g2:r[1]*.75,b2:r[2]*.75,a:s,aEnd:0,drag:1.5})}smokePuff(e,t={x:0,y:1.5,z:0},n=3,s=2.2,r=.16,a=.55){this.smoke.spawn({x:e.x+q(-.6,.6),y:e.y,z:e.z+q(-.6,.6),vx:t.x+q(-.8,.8),vy:t.y+q(0,1.2),vz:t.z+q(-.8,.8),life:s*q(.7,1.2),size:n,sizeEnd:n*3,r,g:r,b:r*1.03,r2:r*1.25,g2:r*1.25,b2:r*1.25,a,aEnd:0,drag:.9})}explosion(e,t=1,n=!0){const s=t;this.add.spawn({x:e.x,y:e.y,z:e.z,life:.14,size:13*s,sizeEnd:5*s,r:1,g:.85,b:.55,r2:1,g2:.3,b2:.05,a:1,drag:2});for(let o=0;o<Math.floor(18*s);o++){const l=q(Nt),c=q(8,26)*s,h=q(2,18)*s;this.add.spawn({x:e.x,y:e.y+q(0,1.5),z:e.z,vx:Math.cos(l)*c,vy:h,vz:Math.sin(l)*c,life:q(.25,.7),size:q(2.6,6.4)*s,sizeEnd:q(.5,1.6)*s,r:1,g:.72,b:.28,r2:.65,g2:.12,b2:.03,gravity:-7,drag:1.8,a:.95})}for(let o=0;o<Math.floor(14*s);o++){const l=q(Nt),c=q(14,44)*s;this.add.spawn({x:e.x,y:e.y+.5,z:e.z,vx:Math.cos(l)*c,vy:q(5,28)*s,vz:Math.sin(l)*c,life:q(.5,1.3),size:q(.22,.45),sizeEnd:.05,r:1,g:.78,b:.38,r2:1,g2:.3,b2:.08,gravity:-22,drag:.4})}const r=Math.floor(12*s);for(let o=0;o<r;o++){const l=q(Nt),c=q(1,9)*s;this.smoke.spawn({x:e.x+Math.cos(l)*c*.5,y:e.y+q(.5,3.5)*s,z:e.z+Math.sin(l)*c*.5,vx:Math.cos(l)*c,vy:q(2,8)*s,vz:Math.sin(l)*c,life:q(1.6,3.6),size:q(4,8)*s,sizeEnd:q(10,17)*s,r:.13,g:.125,b:.12,r2:.32,g2:.31,b2:.3,a:.62,aEnd:0,drag:.8})}let a=this.rings.find(o=>!o.active);if(!a)if(this.rings.length<8){const o=new xh(new dl({map:this.ringTex,color:16767392,transparent:!0,opacity:0,depthWrite:!1,blending:Fi}));this.parent.add(o),a={sprite:o,active:!1,t:0},this.rings.push(a)}else a=this.rings[0];a.active=!0,a.t=0,a.scale=10*s,a.sprite.position.copy(e),a.sprite.visible=!0}update(e,t){this.add.update(e),this.smoke.update(e);for(const n of this.rings){if(!n.active)continue;n.t+=e;const s=n.t/.42;if(s>=1){n.active=!1,n.sprite.visible=!1;continue}const r=n.scale*(.3+s*2.4);n.sprite.scale.set(r,r,1),n.sprite.material.opacity=(1-s)*.7}}syncTracers(e){let t=0,n=this._m4||(this._m4=new yt),s=this._q||(this._q=new ii),r=this._up||(this._up=new F(0,1,0)),a=this._dir||(this._dir=new F),o=this._col||(this._col=new Je);for(const l of e){if(t>=Oc)break;if(!l.tracer)continue;a.copy(l.pos).sub(l.prev);const c=a.length();if(c<.01)continue;a.divideScalar(c),s.setFromUnitVectors(r,a);const h=l.tracerR,d=Math.min(c*(l.tracerLen??2.2),l.tracerLen??22)+c;n.compose(l.prev,s,new F(h,d,h)),this.tracers.setMatrixAt(t,n),o.setRGB(l.color[0],l.color[1],l.color[2]),this.tracers.setColorAt(t,o),t++}this.tracers.count=t,this.tracers.instanceMatrix.needsUpdate=!0,this.tracers.instanceColor&&(this.tracers.instanceColor.needsUpdate=!0)}}const Ge=(i,e,t)=>new F(i,e,t);function gx(i,e,t,n=5,s=!0,r){const a=Array.isArray(e)?e:[e];return{id:i,label:Ms[i]?.label||i,short:Ms[i]?.short||i,cond:100,dead:!1,points:a,r:t,repairDelay:n,repairTimer:0,repairable:s,armorKind:r}}function xx(i){const e=i.team==="enemy",t=i.kind;i.modules={},i.crew=[];const n=qg[t]||[],s=(a,o,l,c=.55)=>i.crew.push({role:n[i.crew.length]||"Член экипажа",alive:!0,local:Ge(a,o,l),r:c}),r=(...a)=>{const o=gx(...a);i.modules[o.id]=o};if(t==="tank"||t==="spaa")t==="tank"?(s(-.55,1.6,-2.3),s(-.5,2.75,-.25),s(.55,2.75,.35),s(-.1,2.7,.88,.6),r("engine",Ge(0,1.9,2.45),1.35,9),r("transmission",Ge(0,1.55,1.75),.72,8),r("fuel",Ge(0,1.65,-1.65),1.05,6),r("ammo",Ge(0,2.5,.45),1.02,12),r("gun",Ge(0,2.82,-1.55),.62,9),r("breech",Ge(0,2.72,-1.12),.55,8),r("turretDrive",Ge(0,2.55,-.35),.8,7),r("optics",Ge(.62,3.05,-1.6),.34,5),r("trackL",[Ge(-1.66,.85,-2.8),Ge(-1.66,.85,0),Ge(-1.66,.85,2.8)],.62,5,!0,"external"),r("trackR",[Ge(1.66,.85,-2.8),Ge(1.66,.85,0),Ge(1.66,.85,2.8)],.62,5,!0,"external")):(s(-.5,1.6,-2),s(-.42,2.7,.12),s(.45,2.7,.2),s(0,2.65,.78,.52),r("engine",Ge(0,1.85,2.05),1.2,9),r("transmission",Ge(0,1.5,1.45),.66,8),r("fuel",Ge(0,1.65,-1.7),1,6),r("ammo",Ge(0,2.65,.55),1.05,12),r("gun",Ge(0,2.62,-1.15),.62,8),r("breech",Ge(0,2.62,-.75),.5,8),r("turretDrive",Ge(0,2.42,-.1),.82,7),r("radar",Ge(0,3.05,.95),.78,8),r("optics",Ge(.5,3,-.2),.3,5),r("trackL",[Ge(-1.42,.8,-2.5),Ge(-1.42,.8,0),Ge(-1.42,.8,2.5)],.56,5,!0,"external"),r("trackR",[Ge(1.42,.8,-2.5),Ge(1.42,.8,0),Ge(1.42,.8,2.5)],.56,5,!0,"external"));else if(t==="heli")s(0,1.95,-2.55,.62),s(0,1.7,-1.75,.6),r("pilot",Ge(0,1.9,-2.4),.6,99,!1),r("engine",Ge(0,2.3,.7),1,14),r("fuel",Ge(0,1.35,.6),1.05,8),r("rotor",Ge(0,3.2,.1),.85,99,!1),r("tailRotor",Ge(e?-.34:.34,2.75,7.75),.8,99,!1),r("tail",[Ge(0,1.75,3.6),Ge(0,1.9,5.4),Ge(0,2.3,7)],.85,10),r("weapons",Ge(0,1.25,-.5),.95,8);else{s(0,.9,e?-2.35:-2.5,.55),r("pilot",Ge(0,.88,e?-2.35:-2.5),.52,99,!1),r("engine",[Ge(0,-.05,1.2),Ge(0,-.05,3.4)],1,14),r("fuel",[Ge(0,0,-.6),Ge(0,.05,.7)],1,8);const a=e?3.3:4;r("wingL",[Ge(-a,.15,.3),Ge(-a-2.1,.15,.45)],1.45,99,!1),r("wingR",[Ge(a,.15,.3),Ge(a+2.1,.15,.45)],1.45,99,!1),r("tail",[Ge(0,.5,4.6),Ge(0,1.4,5)],1.25,99,!1),r("weapons",[Ge(-2.3,-.5,.2),Ge(2.3,-.5,.2)],.8,8)}i.crewInitial=i.crew.length,i.crewAlive=()=>i.crew.filter(a=>a.alive),i.crewCount=()=>i.crew.reduce((a,o)=>a+(o.alive?1:0),0),i.mod=a=>i.modules[a],i.modOk=a=>!!i.modules[a]&&!i.modules[a].dead,i.modCond=a=>i.modules[a]?.cond??100,i.repairDelayMax=0,i.fire=0,i.fireCharges=2,i.fireTick=0,i.fireTick2=0,i.ammoDetonation=0,i.doomed=null,i.crewReplenishUsed=0,i.crewReplenishTimer=0,i.damageLog=[]}function _x(i){switch(i){case"front":return Ge(0,.48,-.88);case"lower":return Ge(0,-.18,-.98);case"side":return Ge(1,0,0);case"rear":return Ge(0,.1,1);case"turretFront":return Ge(0,.16,-.99);case"turretSide":return Ge(1,0,0);case"top":return Ge(0,1,0)}return Ge(0,0,-1)}function vx(i,e,t,n,s,r=!1){const a=i.armor;if(s<-.58)return{zone:"top",thickness:a.top,label:"Верхняя проекция"};const o=i.kind==="tank"?2.2:2.08;return t>o||r?n<-.75?{zone:"turretFront",thickness:a.turretFront,label:"Лоб башни"}:n>1.4?{zone:"turretSide",thickness:a.turretSide*.72,label:"Корма башни"}:{zone:"turretSide",thickness:a.turretSide,label:"Борт башни",sideX:Math.sign(e)||1}:Math.abs(n)>=Math.abs(e)*1.02?n<0?t>1.72?{zone:"front",thickness:a.front,label:"Верхняя лобовая деталь"}:{zone:"lower",thickness:a.lower,label:"Нижняя лобовая деталь"}:{zone:"rear",thickness:a.rear,label:"Кормовая проекция"}:{zone:"side",thickness:a.side,label:"Борт корпуса",sideX:Math.sign(e)||1}}function yx(i,e){const t=Math.cos(e),n=Math.sin(e);return Ge(i.x*t-i.z*n,i.y,i.x*n+i.z*t)}function zn(i,e,t,n,s=!1){const r=i.modules[e];!r||r.dead||(r.cond=Math.max(0,r.cond-t),r.repairTimer=r.repairDelay,r.cond<=0?(r.dead=!0,n.destroyed.push(e),Mx(i,r,n,s)):n.damaged.push(e))}function xi(i,e,t,n="осколки"){const s=i.crew[e];!s||!s.alive||(s.alive=!1,t.killed.push(e),t.crewReasons.push(`${s.role}: ${n}`))}function Mx(i,e,t,n){const s=i.kind;s==="tank"||s==="spaa"?e.id==="ammo"?(i.ammoDetonation=Math.max(i.ammoDetonation,n?1.4:2.2),t.ammo=!0,t.critical=!0):e.id==="fuel"?(i.fire=Math.max(i.fire,9),t.fire=!0,t.critical=!0):e.id==="engine"?(i.fire=Math.max(i.fire,n?5:0),n&&(t.fire=!0),t.critical=!0):(e.id==="gun"||e.id==="breech"||e.id==="turretDrive"||e.id==="trackL"||e.id==="trackR"||e.id==="transmission")&&(t.critical=!0):s==="heli"?(e.id==="engine"&&Qo(i,7,t,.65),e.id==="fuel"&&(i.fire=Math.max(i.fire,8),t.fire=!0,t.critical=!0),e.id==="tail"&&(t.critical=!0,i.doomed||(i.doomed={t:1.8,reason:"Потеря управления: разрушена хвостовая балка",crash:!0})),e.id==="rotor"&&(t.critical=!0,i.doomed||(i.doomed={t:1.5,reason:"Несущий винт разрушен",crash:!0})),e.id==="tailRotor"&&(t.critical=!0,i.tailRotorOut=!0,e.dead=!1,e.cond=1,i.doomed||(i.doomed={t:5.5,reason:"Рулевой винт повреждён",crash:!0})),e.id==="pilot"&&(t.critical=!0)):(e.id==="engine"&&(t.critical=!0,Qo(i,6,t,.5),i.engineOut=!0,i.doomed||(i.doomed={t:9,reason:"Двигатель отказал",crash:!1})),e.id==="fuel"&&(i.fire=Math.max(i.fire,8),t.fire=!0,t.critical=!0),(e.id==="wingL"||e.id==="wingR")&&(t.critical=!0,i.doomed||(i.doomed={t:1.7,reason:e.id==="wingL"?"Левое крыло разрушено":"Правое крыло разрушено",crash:!0})),e.id==="tail"&&(t.critical=!0,i.doomed||(i.doomed={t:1.6,reason:"Хвостовое оперение разрушено",crash:!0})),e.id==="pilot"&&(t.critical=!0))}function Qo(i,e,t,n){Math.random()<n&&(i.fire=Math.max(i.fire,e),t.fire=!0)}function Sx(i,e,t,n,s,r,a=1){const o=[];for(let l=0;l<i.crew.length;l++){const c=i.crew[l];if(!c.alive)continue;const h=Gh(c.local,e,t,n);h<c.r+s&&o.push({i:l,d:h})}o.sort((l,c)=>l.d-c.d);for(let l=0;l<Math.min(a,o.length);l++)Math.random()<.72&&xi(i,o[l].i,r,"прямое попадание")}function Gh(i,e,t,n){const s=i.x-e.x,r=i.y-e.y,a=i.z-e.z,o=Re(s*t.x+r*t.y+a*t.z,0,n);return Math.hypot(s-t.x*o,r-t.y*o,a-t.z*o)}function wx(i,e,t,n,s,r,a){const o=Ge(t,n,s),l=r.clone().normalize(),c=7.8,h=e.cat==="shell"||e.cat==="missile"||e.cat==="rocket",d=h?95:e.heat?40:22,u=h?.95:.45,f=[];for(const x in i.modules){const m=i.modules[x];if(m.dead)continue;let p=1e9;for(const v of m.points){const y=v.x-o.x,_=v.y-o.y,D=v.z-o.z,A=y*l.x+_*l.y+D*l.z;if(A<-.6||A>c)continue;const R=Re(A,0,c),L=Math.hypot(y-l.x*R,_-l.y*R,D-l.z*R),S=m.r+u;L<S&&(p=Math.min(p,Math.max(0,A-Math.sqrt(Math.max(0,S*S-L*L)))))}p<1e9&&f.push({id:x,d:p})}f.sort((x,m)=>x.d-m.d);let g=0;for(const x of f){i.modules[x.id];let m=d*(h?g===0?1.15:.8:.9);(x.id==="trackL"||x.id==="trackR")&&(m*=h?1.3:.55),x.id==="ammo"&&(m*=1.15),zn(i,x.id,m,a,h),g++}if(h){const x=[];for(let m=0;m<i.crew.length;m++){const p=i.crew[m];if(!p.alive)continue;const v=Gh(p.local,o,l,c);v<p.r+.9&&x.push({i:m,d:v})}if(x.sort((m,p)=>m.d-p.d),x.length&&xi(i,x[0].i,a,"осколки брони"),x.length>1&&Math.random()<.55)xi(i,x[1].i,a,"осколки брони");else if(Math.random()<.3){const m=i.crew.map((p,v)=>p.alive?v:-1).filter(p=>p>=0);m.length&&xi(i,m[Math.floor(Math.random()*m.length)],a,"контузия")}}else Math.random()<.25&&Sx(i,o,l,c,.15,a,1)}function bx(i,e,t,n,s,r){const a=e.cat==="shell"||e.cat==="missile"||e.cat==="rocket",o=i.kind==="heli",l=a?110:24;let c;if(o)s>6.2?c=Math.random()<.45?"tailRotor":"tail":s>2.8?c="tail":Math.abs(s)<1.2&&n>2.3?c=Math.random()<.6?"engine":"rotor":s<-1.6?c=Math.random()<.5?"pilot":Math.random()<.5?"weapons":"fuel":c=Math.random()<.4?"engine":Math.random()<.5?"fuel":"rotor";else{const u=i.team==="enemy"?1.8:2.3;Math.abs(t)>u?c=t<0?"wingL":"wingR":s>3.6?c="tail":s<-1.7?c="pilot":c=Math.random()<.5?"engine":"fuel"}if(i.modules[c]){let u=1;c==="pilot"&&(u=1),c==="tailRotor"&&!a&&(u=1.4),zn(i,c,l*u,r,a)}if(a){const u=Object.keys(i.modules).filter(f=>f!==c&&!i.modules[f].dead);for(let f=0;f<2&&u.length;f++){const g=u.splice(Math.floor(Math.random()*u.length),1)[0];zn(i,g,55,r,!1)}}const d=i.modules.pilot;if(!a&&d&&!d.dead&&Math.random()<.015&&(d.cond=0,d.dead=!0,r.destroyed.push("pilot"),r.critical=!0),d&&d.dead){i.crew.findIndex(f=>f.local.z===d.points[0].z);const u=(i.kind==="plane",0);i.crew[u]?.alive&&xi(i,u,r,"прямое попадание"),r.critical=!0}!a&&Math.abs(t)<.7&&s<-1.4&&s>-3.4&&Math.random()<.2&&i.crew[0]?.alive&&(xi(i,0,r,"прямое попадание"),r.critical=!0)}function Ex(i,e,t,n,s){const r={type:"hit",moduleNames:[],crewKilled:[],killed:[],crewReasons:[],destroyed:[],damaged:[],critical:!1,pen:!1,fire:!1,ammo:!1,text:"",zone:"",eff:0,crew:[]},a=yx(n,s);if(i.kind==="tank"||i.kind==="spaa"){const l=t.ly<1.55&&Math.abs(t.lx)>1.25,c=vx(i,t.lx,t.ly,t.lz,a.y,t.turret);r.zone=c.label;const h=_x(c.zone);c.sideX&&(h.x*=c.sideX);const d=Math.abs(h.x*a.x+h.y*a.y+h.z*a.z),u=Math.round(Math.acos(Re(d,0,1))*180/Math.PI),f=c.thickness/Math.max(.24,d)*q(.94,1.06);if(r.eff=f,r.angle=u,r.penValue=e.pen,e.cat==="shell"||e.cat==="rocket"||e.cat==="missile"){if(l){const x=t.lx<0?"trackL":"trackR";zn(i,x,120,r,!0)}i.modules.optics&&Math.abs(t.lx-i.modules.optics.points[0].x)<.45&&t.ly>2.75&&zn(i,"optics",70,r,!1),i.modules.radar&&Math.hypot(t.lx-i.modules.radar.points[0].x,t.lz-i.modules.radar.points[0].z)<.7&&t.ly>2.8&&zn(i,"radar",85,r,!1)}if(e.pen>=f)r.type="penetrated",r.pen=!0,wx(i,e,t.lx,t.ly,t.lz,a,r);else{if(r.type=d<.32||Math.random()<.35?"ricochet":"nonpen",l&&e.cat!=="shell"&&e.cat!=="rocket"&&e.cat!=="missile"){const x=t.lx<0?"trackL":"trackR";zn(i,x,e.spaa?7:5,r,!1)}if(e.heat){const x=i.crew.map((p,v)=>p.alive?v:-1).filter(p=>p>=0);Math.random()<.3&&x.length&&xi(i,x[Math.floor(Math.random()*x.length)],r,"контузия");const m=i.modules[r.destroyed[0],"optics"];m&&Math.random()<.4&&zn(i,m.id,28,r,!1)}}}else r.type="penetrated",r.pen=!0,bx(i,e,t.lx,t.ly,t.lz,r);i.crewCount()===0&&(r.critical=!0),r.moduleNames=r.destroyed.map(l=>Ms[l]?.label||l),r.crewKilled=r.crewReasons.slice();const o=[];return r.type==="ricochet"?o.push("РИКОШЕТ"):r.type==="nonpen"?o.push("БРОНЯ НЕ ПРОБИТА"):o.push("ПРОБИТИЕ"),r.zone&&i.kind!=="heli"&&i.kind!=="plane"&&o.push(`${r.zone} · ${Math.round(r.eff)} мм (угол ${r.angle}°)`),r.destroyed.length&&o.push(r.destroyed.map(l=>`${Ms[l]?.label||l}: ВЫВЕДЕН`).join(" · ")),r.killed.length&&o.push(r.crewReasons.join(" · ")),r.text=o.join(`
`),r}function Tx(i,e,t,n){const s={destroyed:[],damaged:[],killed:[],crewReasons:[],crewKilled:[],moduleNames:[],critical:!1,fire:!1,ammo:!1,text:"",type:"splash"},r=t.cat==="shell"||t.cat==="missile"||t.cat==="rocket";if(i.kind==="tank"||i.kind==="spaa"){const a=["trackL","trackR","optics"];i.kind==="spaa"&&a.push("radar");const o=a[Math.floor(Math.random()*a.length)];if(zn(i,o,e*(r?1.5:.6),s,r),r&&Math.random()<.28){const l=i.crew.map((c,h)=>c.alive?h:-1).filter(c=>c>=0);l.length&&xi(i,l[Math.floor(Math.random()*l.length)],s,"контузия")}Math.random()<.18&&Qo(i,5,s,1)}else{const a=Object.keys(i.modules).filter(l=>!i.modules[l].dead),o=r?2:1;for(let l=0;l<o&&a.length;l++){const c=a.splice(Math.floor(Math.random()*a.length),1)[0];zn(i,c,(r?65:16)*(.7+Math.random()*.5),s,r)}i.crewCount()===0&&(s.critical=!0)}return i.crewCount()===0&&(s.critical=!0),s.moduleNames=s.destroyed.map(a=>Ms[a]?.label||a),s.crewKilled=s.crewReasons.slice(),s.destroyed.length&&(s.text=(s.type==="splash"?"ОСКОЛКИ: ":"")+s.destroyed.map(a=>Ms[a]?.label||a).join(" · ")),s}function Ax(i,e){const t={fireTicks:[],crewBurned:[],extinguished:!1,detonated:!1,repaired:[],replenished:null,exploded:!1};if(!i.alive)return t;for(const n in i.modules){const s=i.modules[n];if(s.cond>=100||!s.repairable){s.cond>=100&&(s.dead=!1);continue}if(s.repairTimer>0){s.repairTimer-=e;continue}const r=n==="trackL"||n==="trackR"?4.2:s.dead?2.4:2.9;s.cond=Math.min(100,s.cond+r*e),s.cond>=100&&(s.dead=!1,t.repaired.push(n))}if(i.crewReplenishTimer>0&&(i.crewReplenishTimer-=e,i.crewReplenishTimer<=0)){const n=i.crew.find(s=>!s.alive);n&&(n.alive=!0,t.replenished=n.role)}if(i.fire>0){if(i.fire-=e,i.fireTick+=e,i.fireTick2+=e,i.fireTick>1.1){i.fireTick=0;const n=Object.keys(i.modules).filter(s=>!i.modules[s].dead&&i.modules[s].repairable);if(n.length){const s=n[Math.floor(Math.random()*n.length)],r=i.modules[s];r.cond=Math.max(0,r.cond-8),r.repairTimer=r.repairDelay,r.cond<=0&&!r.dead&&(r.dead=!0,t.fireTicks.push(s))}}if(i.fireTick2>2.2){i.fireTick2=0;const n=i.crew.map((s,r)=>s.alive?r:-1).filter(s=>s>=0);if(n.length>1&&Math.random()<.55){const s=n[Math.floor(Math.random()*n.length)];i.crew[s].alive=!1,t.crewBurned.push(i.crew[s].role)}}i.fire<=0&&(t.extinguished=!0)}return i.ammoDetonation>0&&(i.ammoDetonation-=e,i.ammoDetonation<=0&&(t.detonated=!0,t.exploded=!0)),i.doomed&&(i.doomed.t-=e,i.doomed.t<=0&&(t.exploded=!0)),t}function Rx(i){return i.fire>0&&i.fireCharges>0?(i.fireCharges--,i.fire=0,!0):!1}function Cx(i){return i.crewReplenishUsed<1&&i.crewReplenishTimer<=0&&i.crewCount()<i.crewInitial?(i.crewReplenishUsed++,i.crewReplenishTimer=4.5,!0):!1}function Px(i){let e=1;return i.modOk("engine")||(e*=.22),i.modOk("transmission")||(e*=.45),i.modules.trackL?.dead&&i.modules.trackR?.dead?e=0:(i.modules.trackL?.dead||i.modules.trackR?.dead)&&(e*=.34),i.crew[0]&&!i.crew[0].alive&&(e*=.5),e}function Dx(i){let e=1;return i.modOk("turretDrive")||(e*=.25),i.crew[1]&&!i.crew[1].alive&&(e*=.45),e}function Hc(i,e){let t=e;const n=i.kind==="tank"||i.kind==="spaa"?3:i.kind==="heli"?1:0;return i.crew[n]&&!i.crew[n].alive&&(t*=1.65),i.modOk("breech")||(t*=2.2),t}function so(i){return i.kind==="tank"||i.kind==="spaa"?i.modOk("gun")&&i.modOk("breech"):i.kind==="heli"?i.modOk("weapons"):i.modOk("weapons")&&i.modOk("engine")}const Wh=500,Xh=1050,Yh=440;function Lx(i,e){const t=i.caps.filter(n=>n.owner!==e);return t.length?(t.sort((n,s)=>(n.owner===null?-20:0)+n.progress*30-s.progress*30+q(0,50)),Xt.findIndex(n=>n.id===t[0].id)):Math.floor(Math.random()*3)}function Ix(i){const e=Xt[i.ai.objective]||Xt[1],t=Math.min(i.ai.laneR,e.r*.66);return{x:e.x+Math.cos(i.ai.lane)*t,z:e.z+Math.sin(i.ai.lane)*t,cap:e}}function Ux(i){const e=[[-770,92,0],[-742,85,0],[-25,8,1],[22,2,1],[768,122,2],[805,118,2]],t=[[-752,-12,0],[-776,-20,0],[18,-128,1],[-22,-126,1],[748,0,2],[808,-2,2]];for(const[l,c,h]of e){const d=Xt[h],u=i.createUnit("ally","tank",{x:l,z:c,yaw:xn(d.x-l,d.z-c),objective:h});u.reload=q(1.2,3.2)}for(const[l,c,h]of t){const d=Xt[h],u=i.createUnit("enemy","tank",{x:l,z:c,yaw:xn(d.x-l,d.z-c),objective:h});u.reload=q(1,3)}const n=[[-310,300],[310,300]],s=[[-300,-320],[260,-330]];for(const[l,c]of n){const h=i.createUnit("ally","spaa",{x:l,z:c,yaw:0,anchor:{x:l,z:c}});h.reload=0}for(const[l,c]of s){const h=i.createUnit("enemy","spaa",{x:l,z:c,yaw:Math.PI,anchor:{x:l,z:c}});h.reload=0}const r=i.createUnit("ally","heli",{x:Wt.allyHeli.x,z:Wt.allyHeli.z,alt:Wt.allyHeli.alt,yaw:0});r.ai.orbitCx=-60,r.ai.orbitCz=190,r.ai.orbitR=230,r.ai.orbitDir=1,r.ai.orbitPhase=-Math.PI/2,r.ai.alt=66;const a=i.createUnit("enemy","heli",{x:Wt.enemyHeli.x,z:Wt.enemyHeli.z,alt:Wt.enemyHeli.alt,yaw:Math.PI});a.ai.orbitCx=60,a.ai.orbitCz=-210,a.ai.orbitR=235,a.ai.orbitDir=-1,a.ai.orbitPhase=Math.PI/2,a.ai.alt=68;const o=(l,c,h)=>{const d=i.createUnit(l,"plane",{x:c.x,z:c.z,alt:c.alt,yaw:c.yaw});return d.ai.orbitCx=0,d.ai.orbitCz=0,d.ai.orbitR=l==="ally"?760:840,d.ai.orbitDir=h,d.ai.orbitPhase=Math.atan2(c.z,c.x),d.ai.alt=c.alt,d.speed=112,d.roll=0,d};o("ally",Wt.allyPlane,-1),o("enemy",Wt.enemyPlane,1)}function Nx(i,e,t){if(i.ended)return null;if(t==="tank"||t==="spaa"){const r=Lx(i,e),a=i.caps.filter(f=>f.owner===e),o=a.length?a[Math.floor(Math.random()*a.length)]:null;let l,c;if(o){const f=q(Nt),g=q(15,45);l=o.x+Math.cos(f)*g,c=o.z+Math.sin(f)*g}else{const f=e==="ally"?Wt.allyGround:Wt.enemyGround;l=f.x+q(-14,14),c=f.z+(e==="ally"?q(-10,18):q(-18,10))}const h=Xt[r],d=xn(h.x-l,h.z-c),u=i.createUnit(e,t,{x:l,z:c,yaw:d,objective:r,anchor:{x:l,z:c}});return u.reload=q(1,3),t==="spaa"&&(u.ai.anchor.x=l,u.ai.anchor.z=c),u}if(t==="heli"){const r=e==="ally"?Wt.allyHeli:Wt.enemyHeli,a=i.createUnit(e,"heli",{x:r.x+q(-25,25),z:r.z+q(-25,25),alt:q(58,75),yaw:r.yaw});return a.ai.orbitCx=q(-180,180),a.ai.orbitCz=(e==="ally"?1:-1)*q(120,230),a.ai.orbitR=q(200,310),a.ai.orbitDir=Math.random()<.5?1:-1,a.ai.orbitPhase=q(Nt),a.ai.alt=q(58,82),a}const n=e==="ally"?Wt.allyPlane:Wt.enemyPlane,s=i.createUnit(e,"plane",{x:n.x,z:n.z,alt:n.alt,yaw:n.yaw});return s.ai.orbitCx=0,s.ai.orbitCz=0,s.ai.orbitR=q(700,900),s.ai.orbitDir=Math.random()<.5?1:-1,s.ai.orbitPhase=Math.atan2(n.z,n.x),s.ai.alt=q(200,260),s.speed=108,s}function zx(i,e){const t=e.ai,n=e.kind;let s=null,r=1e9;for(const a of i.units){if(!a.alive||a.team===e.team)continue;const o=a.pos.x-e.pos.x,l=a.pos.y+a.hitCenter-(e.pos.y+1.5),c=a.pos.z-e.pos.z,h=Math.hypot(o,l,c);let d=!1,u=h;const f=a.kind==="plane"||a.kind==="heli";n==="tank"?f?a.kind==="heli"&&h<320&&a.pos.y-i.world.heightAt(a.pos.x,a.pos.z)<75&&(d=!0):d=h<Wh:n==="spaa"?(d=f?h<Xh:h<Yh,u=f?h:h*1.6):n==="heli"?(d=!f&&h<480||f&&h<560,u=f?h*.75:h*.85):(d=f&&h<1350||!f&&h<650,u=f?h:h*2.2),d&&(a.isPlayer&&(u*=.84),u<r&&(r=u,s=a))}t.target=s}function Ss(i,e,t,n=.9){const s=e.pos.x-i.pos.x,r=e.pos.y+e.hitCenter-(i.pos.y+2.6),a=e.pos.z-i.pos.z,o=Math.hypot(s,r,a)||1,l=Math.min(3.2,o/t)*n,c=e.vel?.x||0,h=e.vel?.y||0,d=e.vel?.z||0;return{x:e.pos.x+c*l,y:e.pos.y+e.hitCenter+h*l,z:e.pos.z+d*l,d:o}}function ws(i,e,t,n,s,r=.026){const o=e.team==="enemy"?[1,.32,.18]:[1,.82,.42],l=e.kind==="tank"||e.kind==="spaa"?2.85:e.pos.y+.3,c=e.pos.x,h=e.pos.z;let d=s.x-c,u=s.y-(e.pos.y+(e.kind==="plane"||e.kind==="heli"?.3:2.8)),f=s.z-h;const g=Math.hypot(d,u,f)||1;d=d/g+q(-r,r),u=u/g+q(-r,r),f=f/g+q(-r,r);const x=Math.hypot(d,u,f)||1;let m,p,v,y,_,D,A,R,L=0;t==="shell"?(m=300,p="shell",v=335,y=95,_=7,D=4.5,A=.17,R=17):t==="rocket"?(m=170,p="rocket",v=330,y=70,_=10,D=4.2,A=.22,R=16,L=1.3):(m=480,p="bullet",v=30,y=12,_=1.4,D=1.9,A=.075,R=11);const S=i._v1.set(c,l,h).clone(),w=i.spawnProjectile({pos:S,vel:i._v2.set(d/x*m,u/x*m,f/x*m).clone(),team:e.team,owner:e,weapon:t==="shell"?e.kind==="tank"?"105/125-мм ОБПС":"30-мм пушка":t==="rocket"?"НАР":"30-мм пушка",cat:p,pen:v,damage:y,blast:_,life:D,color:o,tracerR:A,tracerLen:R,gravity:L,heat:t==="rocket"});return e.kind==="tank"?(i.fx.muzzle(S,new S.constructor(d,u,f),o,2.2),i.audio.tankShot()):(i.fx.muzzle(S,new S.constructor(d,u,f),o,.9),i.audio.cannon()),w}function Fx(i,e,t){e.reload=Math.max(0,e.reload-t);const n=e.ai;n&&(n.scanT-=t,n.scanT<=0&&(n.scanT=e.kind==="plane"?q(.5,.8):q(.35,.6),zx(i,e)),n.target&&!n.target.alive&&(n.target=null),e.kind==="tank"||e.kind==="spaa"?e.kind==="tank"?Ox(i,e,t,n):Bx(i,e,t,n):e.kind==="heli"?Hx(i,e,t,n):Vx(i,e,t,n))}function qh(i,e,t,n,s){const r=i.world,a=e.cfg,o=rn.half-40;e.modules.trackL?.dead!==e.modules.trackR?.dead&&(e.modules.trackL?.dead||e.modules.trackR?.dead)&&(n*=.3),(!e.modOk("engine")||!e.modOk("transmission"))&&(n*=.25),e.yaw=gi(e.yaw,s,a.hullTurn*.72*t),e.speed=mt(e.speed,n,1.9,t);const c=Re(e.pos.x-Math.sin(e.yaw)*e.speed*t,-o,o),h=Re(e.pos.z-Math.cos(e.yaw)*e.speed*t,-o,o);r.heightAt(c,h)>r.waterY+1.6&&!r.collideCircle(c,h,3.2)?(e.pos.x=c,e.pos.z=h):(e.speed*=.3,e.yaw+=t*.5*e.spinDir),e.pos.y=r.heightAt(e.pos.x,e.pos.z),e.vel.set(-Math.sin(e.yaw)*e.speed,0,-Math.cos(e.yaw)*e.speed)}function kx(i,e){for(const t of i.units){if(t===e||!t.alive||t.kind!=="tank"&&t.kind!=="spaa"||t.pos.y-e.pos.y>4||e.pos.y-t.pos.y>4)continue;const n=e.pos.x-t.pos.x,s=e.pos.z-t.pos.z,r=Math.hypot(n,s),a=t.kind==="tank"?9.5:8.5;if(r>.01&&r<a){const o=(a-r)*(t.isPlayer?.12:.5)/r,l=Re(e.pos.x+n*o,-1970,rn.half-30),c=Re(e.pos.z+s*o,-1970,rn.half-30);i.world.heightAt(l,c)>i.world.waterY+2&&(e.pos.x=l,e.pos.z=c,e.pos.y=i.world.heightAt(l,c))}}}function Ox(i,e,t,n){i.world;const s=e.cfg,r=n.target;let a=null,o=e.yaw,l=0;if(r){a=Ss(e,r,300,.82);const x=a.x-e.pos.x,m=a.z-e.pos.z,p=Math.hypot(x,m)||1;o=xn(x,m),l=Re(Math.atan2(a.y-(e.pos.y+2.8),p),-.2,.55)}e.turretYawWorld=gi(e.turretYawWorld,o,s.turretSpeed*.72*t),e.gunPitch=mt(e.gunPitch,l,1.8,t);const c=Ix(e),h=c.cap,d=Math.hypot(e.pos.x-h.x,e.pos.z-h.z),u=Math.hypot(e.pos.x-c.x,e.pos.z-c.z);let f=xn(c.x-e.pos.x,c.z-e.pos.z),g=u>11?s.maxSpeed*.72:0;if(r)Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z)<250&&Math.abs(Zt(e.turretYawWorld-o))<.12&&(g=Math.min(g,s.maxSpeed*.18)),n.holdT=0;else if(d<h.r*.74){if(n.holdT+=t,d<h.r*.5&&(g=0,f=e.yaw),n.holdT>5.5&&h.owner===e.team&&h.countEnemy===0){const x=i.caps.filter(m=>m.owner!==e.team);if(x.length){let m=x[0],p=1e9;for(const v of x){const y=Math.hypot(v.x-e.pos.x,v.z-e.pos.z);y<p&&(p=y,m=v)}e.ai.objective=Xt.findIndex(v=>v.id===m.id),e.ai.holdT=0,e.ai.lane=q(Nt),e.ai.laneR=q(22,62)}}}else n.holdT=0;if(u<12&&!r&&(g=0),g>0){const x=rn.half-40;(Math.abs(e.pos.x)>x-10||Math.abs(e.pos.z)>x-10)&&(f=xn(-e.pos.x,-e.pos.z)),qh(i,e,t,g,f)}else e.speed=mt(e.speed,0,4,t),e.vel.set(0,0,0);if(kx(i,e),r&&a){const x=a.d,m=Math.abs(Zt(e.turretYawWorld-o));e.reload<=0&&m<.055&&x<Wh+40&&(ws(i,e,"shell",r,a,.022+(x<150?.006:0)),e.reload=s.shell.reload*q(1.05,1.4))}}function Bx(i,e,t,n){const s=e.cfg,r=n.target,a=n.anchor.x-e.pos.x,o=n.anchor.z-e.pos.z;if(Math.hypot(a,o)>10)qh(i,e,t,s.maxSpeed*.42,xn(a,o));else{e.speed=mt(e.speed,0,4,t),e.vel.set(0,0,0);const m=xn(n.anchor.x-40*(e.team==="ally",-1)-e.pos.x,n.anchor.z+(e.team==="enemy"?80:-80)-e.pos.z);e.yaw=gi(e.yaw,m,.5*t),e.pos.y=i.world.heightAt(e.pos.x,e.pos.z)}let c=null,h=e.yaw,d=0;if(r){c=Ss(e,r,500,.95);const m=c.x-e.pos.x,p=c.z-e.pos.z,v=Math.hypot(m,p)||1;h=xn(m,p),d=Re(Math.atan2(c.y-(e.pos.y+2.8),v),-.15,1.15)}e.turretYawWorld=gi(e.turretYawWorld,h,s.turretSpeed*.72*t),e.gunPitch=mt(e.gunPitch,d,3.2,t),n.pauseT-=t,n.fireT-=t;const u=r&&(r.kind==="plane"||r.kind==="heli"),f=u?Xh:Yh,g=Math.abs(Zt(e.turretYawWorld-h));if(!r||c.d>f||g>.14){n.burst=0;return}n.burst<=0&&n.pauseT<=0&&g<.085&&(n.burst=Math.floor(u?q(9,16):q(6,10)),n.fireT=0,n.pauseT=u?q(1,2):q(1.5,2.6),n.burstAir=u);let x=0;for(;n.burst>0&&n.fireT<=0&&x++<3;)ws(i,e,"bullet",r,c,n.burstAir?.032:.028),n.burst--,n.fireT+=.105}function Hx(i,e,t,n){e.cfg;const s=i.world,r=n.target;n.orbitPhase+=n.orbitDir*(24/n.orbitR)*t;let a,o=25,l=n.alt;const c=n.orbitCx+Math.cos(n.orbitPhase+n.orbitDir*.42)*n.orbitR,h=n.orbitCz+Math.sin(n.orbitPhase+n.orbitDir*.42)*n.orbitR;a=xn(c-e.pos.x,h-e.pos.z);let d=null,u=!1,f=999;if(r){const L=r.pos.x-e.pos.x,S=r.pos.z-e.pos.z;f=Math.hypot(L,S,r.pos.y-e.pos.y),f<(r.kind==="plane"?600:500)&&(d=Ss(e,r,480,.85),a=xn(d.x-e.pos.x,d.z-e.pos.z),Math.atan2(d.y-(e.pos.y+1.2),Math.hypot(d.x-e.pos.x,d.z-e.pos.z)||1),o=14,l=Re(r.pos.y-s.heightAt(e.pos.x,e.pos.z)+4,38,140),u=!0,r.kind!=="heli"&&r.kind!=="plane"&&(l=Math.max(l,42)))}const g=e.yaw;e.yaw=gi(e.yaw,a,1.25*t);const x=Zt(e.yaw-g)/Math.max(t,1e-4);e.speed=mt(e.speed||25,o,1.3,t);const m=-Math.sin(e.yaw),p=-Math.cos(e.yaw);e.pos.x=Re(e.pos.x+m*e.speed*t,-1940,rn.half-60),e.pos.z=Re(e.pos.z+p*e.speed*t,-1940,rn.half-60);const v=s.heightAt(e.pos.x,e.pos.z),y=Math.max(v+26,v+l+Math.sin(i.time*.6+n.orbitPhase)*5),_=e.pos.y;e.pos.y=mt(e.pos.y,y,1.4,t);const D=(e.pos.y-_)/Math.max(t,1e-4);e.vel.set(m*e.speed,D,p*e.speed),e.pitch=mt(e.pitch||0,Re(-e.speed*.0025+(D>0?.04:-.03),-.2,.12),2.2,t),e.roll=mt(e.roll||0,Re(x*.55,-.42,.42),2.5,t);let A=0;d&&(A=Re(Math.atan2(d.y-(e.pos.y+.6),Math.hypot(d.x-e.pos.x,d.z-e.pos.z)||1),-.8,.8)),e.gunPitch=mt(e.gunPitch,A,8,t);const R=e.model.userData;if(R.gunPivot&&(R.gunPivot.rotation.x=e.gunPitch),n.pauseT-=t,n.fireT-=t,u&&d){const L=Math.abs(Zt(e.yaw-a));n.burst<=0&&n.pauseT<=0&&L<.3&&f<470&&(n.burst=Math.floor(q(5,10)),n.pauseT=q(1.6,2.8),n.fireT=0);let S=0;for(;n.burst>0&&n.fireT<=0&&S++<2;)ws(i,e,"bullet",r,d,.03),n.burst--,n.fireT+=.12;n.rocketT-=t,n.rocketT<=0&&L<.22&&f<420&&r.kind!=="plane"&&(n.salvo=2,n.salvoT=0,n.rocketT=q(4.8,7.2))}if(n.salvo>0)if(n.salvoT-=t,n.salvoT<=0&&r&&d){n.salvoT=.2,n.salvo--;const L=Ss(e,r,170,.9);ws(i,e,"rocket",r,L,.028)}else r||(n.salvo=0)}function Vx(i,e,t,n){e.cfg;const s=i.world,r=n.target,a=r&&(r.kind==="plane"||r.kind==="heli")&&Math.hypot(r.pos.x-e.pos.x,r.pos.z-e.pos.z)<700?128:108;e.speed=mt(e.speed||108,a,.7,t),n.orbitPhase+=n.orbitDir*(e.speed/n.orbitR)*t;let o=n.orbitCx+Math.cos(n.orbitPhase+n.orbitDir*.5)*n.orbitR,l=n.orbitCz+Math.sin(n.orbitPhase+n.orbitDir*.5)*n.orbitR,c=n.alt;Math.hypot(e.pos.x,e.pos.z)>1750&&(o=0,l=0,c=220);let h=null,d=null,u=999;if(r){const L=r.kind==="plane"||r.kind==="heli",S=Math.hypot(r.pos.x-e.pos.x,r.pos.y-e.pos.y,r.pos.z-e.pos.z);L&&S<1350?(h=Ss(e,r,560,.85),d="air",u=S):!L&&S<680&&S>130&&(h={x:r.pos.x+(r.vel?.x||0)*(S/420)*.5,y:r.pos.y+1.8,z:r.pos.z+(r.vel?.z||0)*(S/420)*.5,d:S},d="ground",u=S),h&&(o=h.x,l=h.z,c=d==="air"?h.y:Math.max(h.y,0))}const f=o-e.pos.x,g=l-e.pos.z,x=Math.hypot(f,g)||1,m=xn(f,g),p=s.heightAt(e.pos.x,e.pos.z);let v=Re(Math.atan2(c-e.pos.y,x)*.9,-.42,.42);d==="ground"&&(v=Re(Math.atan2(c-(e.pos.y-0),x)*.9,e.pos.y-p>95?-.38:-.08,.3)),e.pos.y<p+62&&(v=Math.max(v,.24)),e.pos.y>500&&(v=Math.min(v,-.08));const y=e.yaw,_=Zt(m-e.yaw),D=Re(_*2.2,-.62,.62)*t;e.yaw=Zt(e.yaw+D),e.pitch=Re(mt(e.pitch||0,v,1.5,t),-.5,.5);const A=js(e.yaw,e.pitch);e.pos.x=Re(e.pos.x+A.x*e.speed*t,-2300,2300),e.pos.y=Math.max(p+30,e.pos.y+A.y*e.speed*t),e.pos.z=Re(e.pos.z+A.z*e.speed*t,-2300,2300),e.vel.set(A.x*e.speed,A.y*e.speed,A.z*e.speed);const R=Zt(e.yaw-y)/Math.max(t,1e-4);if(e.roll=mt(e.roll||0,Re(R*2,-1.05,1.05),3.6,t),n.pauseT-=t,n.fireT-=t,h&&d){const L=Math.atan2(-(h.x-e.pos.x),-(h.z-e.pos.z)),S=Math.abs(Zt(L-e.yaw)),w=d==="air"?.075:.09;n.burst<=0&&n.pauseT<=0&&S<w&&(n.burst=Math.floor(q(7,14)),n.pauseT=q(1.5,2.8),n.fireT=0,n.burstAir=d==="air");let I=0;for(;n.burst>0&&n.fireT<=0&&I++<2;)ws(i,e,"bullet",r,h,d==="air"?.021:.028),n.burst--,n.fireT+=.095;d==="ground"&&(n.rocketT-=t,n.rocketT<=0&&S<.07&&u<640&&e.pos.y-p>75&&e.pos.y<p+330&&(n.salvo=2,n.salvoT=0,n.rocketT=q(5.5,8)))}else n.rocketT=Math.min(n.rocketT,2);if(n.salvo>0)if(n.salvoT-=t,n.salvoT<=0&&h){n.salvoT=.24,n.salvo--;const L=Ss(e,r,200,.85);ws(i,e,"rocket",r,L,.03)}else h||(n.salvo=0)}const Jn=(i=0,e=0,t=0)=>new F(i,e,t),Vc=800,Gx=1.25,Wx={ally:{tank:6,spaa:2,heli:1,plane:2},enemy:{tank:6,spaa:2,heli:1,plane:2}};class Xx{constructor(e,t,n,s,r,a){this.renderer=e,this.scene=t,this.camera=n,this.world=s,this.audio=r,this.cb=a||{},this.unitsGroup=new Et,this.fxGroup=new Et,t.add(this.unitsGroup,this.fxGroup),this.fx=new mx(this.fxGroup),this.input={keys:new Set,primary:!1,firePulse:!1,secondaryPressed:!1,rmbHeld:!1,zoomToggle:!1,joyX:0,joyY:0,mouseDX:0,mouseDY:0,touchDX:0,touchDY:0,touchUp:!1,touchDown:!1,touchFire:!1,touchSecondary:!1},this._v1=Jn(),this._v2=Jn(),this._v3=Jn(),this._q=new ii,this.camera.fov=58,this.camera.near=.3,this.camera.far=9500,this.nextId=1,this.reset()}reset(){for(const e of[...this.unitsGroup.children])this.unitsGroup.remove(e);this.fx.clear(),this.units=[],this.projectiles=[],this.wrecks=[],this.tickets={ally:Vc,enemy:Vc},this.stats={kills:0,deaths:0,score:0,credits:0,shots:0,hits:0,caps:0},this.caps=Xt.map(e=>({...e,owner:null,progress:0,capturing:null,contested:!1,countAlly:0,countEnemy:0}));for(let e=0;e<this.caps.length;e++)this.world.setCapFlag(e,14210508);this.time=0,this.ended=!1,this.result=null,this.playerUnit=null,this.player=null,this.spectate={pos:Jn(0,30,240),t:0},this.playerRespawnT=0,this.lastPlayerHit=null,this.lastPlayerHitT=0,this.reinforce={ally:{tank:10,spaa:16,heli:22,plane:24},enemy:{tank:10,spaa:16,heli:22,plane:24}},this.input.keys.clear(),this.input.primary=!1,this.input.firePulse=!1,this.input.secondaryPressed=!1,this.input.mouseDX=0,this.input.mouseDY=0,this.input.touchDX=0,this.input.touchDY=0,this.camera.position.set(90,55,560),this.camera.lookAt(0,20,120),this.camera.fov=58,this.camera.updateProjectionMatrix(),this.warnings={},Ux(this)}warn(e,t,n=3){const s=this.time;this.warnings[e]&&s-this.warnings[e]<n||(this.warnings[e]=s,this.emit("onMessage",t,"warn"))}emit(e,...t){this.cb[e]&&this.cb[e](...t)}createUnit(e,t,n={}){const s=!!n.isPlayer;let r,a,o,l,c,h,d;const u=As[t];if(s)r={...u,...t==="tank"||t==="spaa"?{armor:u.armor,shell:u.shell,missile:u.missile}:{shell:u.shell,rocket:u.rocket}},a=u.variant,o=u.name,l=u.short,c=u.armor,h=0,d=9;else if(e==="enemy"){const x=Nc[t];r={...x,...u.armor?{armor:u.armor}:{}},r.armor=x.armor,r.shell=x.shell,x.rocket&&(r.rocket=x.rocket),x.missile&&(r.missile=x.missile),a=x.variant,o=x.name,l=x.short,c=x.armor,h=x.reward,d=x.ticket}else{const x=Nc[t],m=Yg[t];l=m[Math.floor(Math.random()*m.length)],o=l,r={...x,shell:u.shell,...u.rocket?{rocket:u.rocket}:{},...u.missile?{missile:u.missile}:{}},a=u.variant,c=u.armor,h=x.reward,d=x.ticket}const f=Vh(t,e,a);this.unitsGroup.add(f);const g={id:this.nextId++,team:e,kind:t,isPlayer:s,cfg:r,name:o,short:l,model:f,variant:a,pos:Jn(),yaw:n.yaw||0,pitch:0,roll:0,speed:0,vel:Jn(),alive:!0,ai:!s,armor:c,reward:h,ticket:d,turretYawWorld:n.yaw||0,gunPitch:0,reload:0,dustT:q(.4),smokeT:0,trailT:0,spinDir:Math.random()<.5?1:-1,ai:s?null:{objective:n.objective??0,lane:q(Nt),laneR:q(22,62),scanT:q(.4),target:null,holdT:0,burst:0,pauseT:q(1,3),rocketT:q(2,5),orbitPhase:q(Nt),orbitDir:Yx(n,Math.random()<.5?1:-1),orbitR:t==="plane"?q(620,880):q(190,320),orbitCx:n.orbitCx??0,orbitCz:n.orbitCz??(e==="enemy"?-80:60),alt:t==="plane"?q(190,250):q(58,88),anchor:null,salvo:0,salvoT:0,fireT:0},hitCenter:t==="plane"?.5:t==="heli"?1.8:1.5,hitRadius:t==="plane"?5.8:t==="heli"?5.1:t==="tank"?4.2:3.9};return g.ai&&(g.ai.anchor=n.anchor?{...n.anchor}:{x:n.x??0,z:n.z??0},!n.objective&&t==="tank"&&(g.ai.objective=Math.floor(Math.random()*3))),n.x!==void 0&&(g.pos.x=n.x,g.pos.z=n.z),n.alt!==void 0?g.pos.y=this.world.heightAt(g.pos.x,g.pos.z)+n.alt:(t==="tank"||t==="spaa")&&(g.pos.y=this.world.heightAt(g.pos.x,g.pos.z)),$x(g),g.model.position.copy(g.pos),g.model.rotation.order="YXZ",g.model.rotation.set(0,g.yaw,0),n.noAdd||this.units.push(g),g}spawnPlayer(e){const t=this.playerUnit;t&&t.alive&&this.removeUnitModel(t);let n;if(e==="tank"||e==="spaa"){const a=Wt.allyGround;n=this.createUnit("ally",e,{isPlayer:!0,x:a.x+q(-7,7),z:a.z+q(-5,3),yaw:0})}else if(e==="heli"){const a=Wt.allyHeli;n=this.createUnit("ally",e,{isPlayer:!0,x:a.x+q(-4,4),z:a.z+q(-4,4),alt:a.alt,yaw:0})}else{const a=Wt.allyPlane;n=this.createUnit("ally",e,{isPlayer:!0,x:a.x,z:a.z,alt:a.alt,yaw:0})}this.playerUnit=n;const s=n.cfg,r={kind:e,cfg:s,aimYaw:n.yaw,aimPitch:e==="plane"?.02:-.04,aimYawOff:0,aimPitchOff:0,reload:0,ammo:s.shell.ammo,ammoMax:s.shell.ammo,secondaryAmmo:s.missile?.ammo??s.rocket?.ammo??0,secondaryMax:s.missile?.ammo??s.rocket?.ammo??0,secondaryCooldown:0,salvo:0,salvoT:0,salvoIdx:0,throttle:.8,roll:0,fov:60,zoomToggle:!1,zoomed:!1,shake:0,invuln:2,lockTarget:null,lockT:0,hVel:Jn(),hVelTarget:Jn(),vy:0,bodyYaw:n.yaw,bank:0,tiltPitch:0,muzzleIdx:0,hitFlash:0,salvoAcc:0,yawRate:0,align:!0,dead:!1,lastDamageText:"",lastDamageT:0,deathReason:"",accelerating:0};this.player=r,n.speed=e==="plane"?132:0,n.aimYaw=r.aimYaw,n.turretWorld=n.yaw,n.turretLocal=0,this.spectate.pos.copy(n.pos),this.audio.startEngine(e),this.emit("onPlayerSpawn",n)}removeUnitModel(e){e.model&&e.model.parent&&e.model.parent.remove(e.model)}update(e){if(this.ended){this.updateCamera(e),this.fx.update(e,this.time);return}const t=Math.min(.05,e);this.time+=t,this.playerRespawnT>0&&(this.playerRespawnT-=t);const n=this.playerUnit,s=this.player;n&&s&&(this.processAim(t),n.alive&&!s.dead&&(n.kind==="tank"||n.kind==="spaa"?this.updatePlayerGround(n,s,t):n.kind==="heli"?this.updatePlayerHeli(n,s,t):this.updatePlayerPlane(n,s,t),this.updateDamageFor(n,t)));for(const a of[...this.units])!a.alive||!a.ai||(Fx(this,a,t),a.alive&&this.updateDamageFor(a,t),a.alive&&(a.kind==="tank"||a.kind==="spaa")?this.syncGroundVisual(a,t):a.alive&&this.syncAirVisual(a,t));for(const a of["ally","enemy"])for(const o of["tank","spaa","heli","plane"])this.units.reduce((c,h)=>c+(h.team===a&&h.kind===o&&h.alive&&h.ai?1:0),0)<Wx[a][o]&&this.tickets[a]>0?(this.reinforce[a][o]-=t,this.reinforce[a][o]<=0&&(Nx(this,a,o),this.reinforce[a][o]=o==="tank"?q(9,15):o==="spaa"?q(15,22):q(20,30))):this.reinforce[a][o]=Math.max(this.reinforce[a][o],o==="tank"?8:14);this.updateProjectiles(t);for(let a=this.wrecks.length-1;a>=0;a--){const o=this.wrecks[a];o.t-=t,o.smokeT-=t,o.smokeT<=0&&(o.smokeT=.16,this.fx.smokePuff({x:o.pos.x+q(-1.2,1.2),y:o.pos.y+q(1.6,3.2),z:o.pos.z+q(-1.2,1.2)},{x:q(-.7,.7)+1.1,y:q(3.4,6),z:q(-.7,.7)+.5},q(2.6,4.2),3.4,.1,.5),o.t>8&&Math.random()<.65&&this.fx.add.spawn({x:o.pos.x+q(-1,1),y:o.pos.y+q(1,2.4),z:o.pos.z+q(-1,1),vx:q(-1,1),vy:q(2.5,5),vz:q(-1,1),life:q(.35,.7),size:q(1.6,3.4),sizeEnd:.5,r:1,g:.58,b:.2,r2:.6,g2:.1,b2:.02,a:.8,drag:.8})),o.t<=0&&(this.removeUnitModel(o.unit),this.wrecks.splice(a,1))}this.updateCaps(t);for(const a of this.caps)if(a.owner&&!a.contested){const o=a.owner==="ally"?"enemy":"ally";this.tickets[o]=Math.max(0,this.tickets[o]-Gx*t)}this.ended||this.checkEnd(),this.world.update(t,this.time,this.fx),this.updateCamera(t);const r=this.renderer.getDrawingBufferSize(this._v1);this.fx.setViewport(r.y,this.camera.fov),this.fx.update(t,this.time),this.fx.syncTracers(this.projectiles),this.input.secondaryPressed=!1,this.input.firePulse=!1,s&&s.hitFlash>0&&(s.hitFlash=Math.max(0,s.hitFlash-t*2.5)),this.emit("onFrame",this,t)}updateDamageFor(e,t){if(!e.alive)return;const n=Ax(e,t);if(e.fire>0&&e.ai&&(e.aiFireT=(e.aiFireT??3.6)-t,e.aiFireT<=0&&(e.fire=0,e.aiFireT=void 0)),e.isPlayer&&(n.crewBurned.length&&this.emit("onPlayerDamageMsg",`ЭКИПАЖ ГОРИТ: ${n.crewBurned.join(", ")}`,"fire"),n.extinguished&&e.fire<=0&&this.emit("onPlayerDamageMsg","ПОЖАР ПОТУШЕН","info"),n.replenished&&this.emit("onPlayerDamageMsg",`В СТРОЙ ВЕРНУЛСЯ: ${n.replenished}`,"good")),!!e.alive){if(e.crewCount()===0){this.destroyUnit(e,e.doomedBy||null,"экипаж","Экипаж выведен из строя");return}if((e.kind==="plane"||e.kind==="heli")&&e.modules.pilot?.dead){this.destroyUnit(e,e.doomedBy||null,"пилот","Пилот погиб");return}if(n.exploded){let s="Боеукладка сдетонировала";n.detonated?s="Детонация боекомплекта":(e.kind==="plane"||e.kind==="heli")&&(s=e.doomed?.reason||"Машина потеряна"),this.destroyUnit(e,e.doomedBy||null,e.doomedBy?"системы":"пожар",s)}else n.detonated&&this.destroyUnit(e,e.doomedBy||null,"БК","Детонация боекомплекта")}}processAim(e){const t=this.input,n=this.player,s=this.playerUnit;if(!n||!s)return;const r=t.mouseDX+t.touchDX,a=t.mouseDY+t.touchDY;if(t.mouseDX=0,t.mouseDY=0,t.touchDX=0,t.touchDY=0,n.kind==="plane"){n.aimYawOff=Re(n.aimYawOff-r*.00165,-.56,.56),n.aimPitchOff=Re(n.aimPitchOff-a*.00165,-.42,.42);const l=t.keys;l.has("KeyA")&&(n.aimYawOff=Re(n.aimYawOff+e*1.1,-.56,.56)),l.has("KeyD")&&(n.aimYawOff=Re(n.aimYawOff-e*1.1,-.56,.56))}else if(n.kind==="heli")n.aimYaw-=r*.0021,n.aimPitch=Re(n.aimPitch-a*.0021,-.78,.42);else{const o=t.zoomToggle||n.kind==="tank"&&t.rmbHeld;n.zoomed=o;const l=o?95e-5:.00205;n.aimYaw-=r*l;const c=n.kind==="tank"?-.14:-.2,h=n.kind==="tank"?.24:.95;n.aimPitch=Re(n.aimPitch-a*l,c,h)}}groundMove(e,t,n,s,r,a){const o=this.world,l=rn.half-30;let c=Px(e);const h=e.modules.trackL?.dead!==e.modules.trackR?.dead&&(e.modules.trackL?.dead||e.modules.trackR?.dead);let d=s>=0?s*a.maxSpeed*c:s*a.reverse*(.45+.55*c);const u=Math.abs(s)>.03?a.accel*(t?.accelerating?1.25:.48):4.2,f=o.heightAt(e.pos.x,e.pos.z);e.speed=mt(e.speed,e.alive?d:0,u,n),e.speed>.05&&f<o.waterY+3&&(e.speed=mt(e.speed,d*.45,6,n));let g=e.crew[0]&&!e.crew[0].alive?.5:1,x=-r*a.hullTurn*g*(.4+.6*Math.min(1,Math.abs(e.speed)/a.maxSpeed))*(e.speed>=-.05?1:-1);h&&(x+=(e.modules.trackL?.dead?1:-1)*(e.modules.trackR?.dead?-1:1)*0+(e.modules.trackL?.dead?1:-1)*.22*(e.speed>=0?1:-1)),e.yaw=Zt(e.yaw+x*n);const m=-Math.sin(e.yaw)*e.speed*n,p=-Math.cos(e.yaw)*e.speed*n,v=(A,R)=>(A=Re(A,-l,l),R=Re(R,-l,l),!(o.heightAt(A,R)<o.waterY+1.5||o.collideCircle(A,R,3.2)));let y=e.pos.x+m,_=e.pos.z+p,D=!1;if(v(y,_)?D=!0:Math.abs(m)>.001&&v(e.pos.x+m,e.pos.z)?(y=e.pos.x+m,_=e.pos.z,D=!0,e.speed*=.8):Math.abs(p)>.001&&v(e.pos.x,e.pos.z+p)&&(y=e.pos.x,_=e.pos.z+p,D=!0,e.speed*=.8),D||(e.speed*=-.12,y=e.pos.x,_=e.pos.z),(y<=-l+1||y>=l-1||_<=-l+1||_>=l-1)&&e.speed!==0&&e.isPlayer&&this.warn("boundary","ГРАНИЦА РАЙОНА БОЕВЫХ ДЕЙСТВИЙ — ВЕРНИТЕСЬ НА ПОЗИЦИЮ"),e.pos.x=y,e.pos.z=_,e.pos.y=o.heightAt(y,_),e.vel.set(-Math.sin(e.yaw)*e.speed,0,-Math.cos(e.yaw)*e.speed),Math.abs(e.speed)>3.5&&(e.dustT-=n,e.dustT<=0)){e.dustT=.075;const A=e.pos.x+Math.sin(e.yaw)*3.2,R=e.pos.z+Math.cos(e.yaw)*3.2;this.fx.dust({x:A+q(-1.3,1.3),y:o.heightAt(A,R),z:R+q(-1.2,1.2)},{x:e.vel.x,y:0,z:e.vel.z},q(1.2,2.1),.3,e.speed>2?[.55,.5,.4]:[.45,.4,.33])}}updatePlayerGround(e,t,n,s=!1){const r=this.input,a=r.keys,o=t.cfg;t.reload=Math.max(0,t.reload-n),t.secondaryCooldown=Math.max(0,t.secondaryCooldown-n),t.invuln=Math.max(0,t.invuln-n);const l=Re((a.has("KeyW")?1:0)-(a.has("KeyS")?1:0)+r.joyY,-1,1),c=Re((a.has("KeyD")?1:0)-(a.has("KeyA")?1:0)+r.joyX,-1,1);t.accelerating=a.has("ShiftLeft")||a.has("ShiftRight"),this.groundMove(e,t,n,l,c,o);const h=Dx(e);e.turretWorld=gi(e.turretWorld??t.aimYaw,t.aimYaw,o.turretSpeed*h*n),e.turretLocal=Zt(e.turretWorld-e.yaw);const d=e.model.userData;d.turret.rotation.y=e.turretLocal;const u=Re(t.aimPitch,-.14,t.kind==="spaa"?1.15:.44);d.gunPivot.rotation.x=mt(d.gunPivot.rotation.x,u,14,n),t.align=Math.abs(Zt(e.turretWorld-t.aimYaw))<.055,e.gunPitch=u,t.kind==="spaa"&&this.updateLock(n),(r.primary||r.firePulse)&&t.reload<=0&&t.ammo>0&&(so(e)?t.align?this.firePlayerGun(e,t):this.warn("align","БАШНЯ ДОВОРАЧИВАЕТСЯ НА ЦЕЛЬ",1.2):this.warn("gunDead","ОРУДИЕ ВЫВЕДЕНО ИЗ СТРОЯ — ОЖИДАЙТЕ РЕМОНТА",4)),t.kind==="spaa"&&r.secondaryPressed&&this.fireMissile(e,t),jo(e.model,e.pos,e.yaw,e.speed,n,(f,g)=>this.world.heightAt(f,g))}firePlayerGun(e,t){const n=t.cfg,s=e.model.userData,r=t.kind==="tank",a=t.kind==="spaa",o=this.aim||this.getAimSolution(r?1700:1250);let l=s.muzzle;a&&(t.muzzleIdx=(t.muzzleIdx+1)%s.muzzles.length,l=s.muzzles[t.muzzleIdx]);const c=l.getWorldPosition(this._v1).clone(),h=this._v2.copy(o.point).sub(c).normalize().clone(),d=Math.abs(e.speed)>4,u=e.crew[1]&&!e.crew[1].alive,f=(r?.0012:.0055)+(u?.011:0)+(d&&r?.002:0);h.x+=q(-f,f),h.y+=q(-f,f),h.z+=q(-f,f),h.normalize();const g=[1,r?.62:.82,r?.25:.42];this.spawnProjectile({pos:c,vel:h.multiplyScalar(n.shell.speed),team:e.team,owner:e,weapon:r?"125-мм БОПС":"30-мм очередь",cat:r?"shell":"bullet",pen:n.shell.pen,damage:n.shell.damage,blast:n.shell.blast,life:r?4.5:1.9,color:g,tracerR:r?.17:.065,tracerLen:r?18:11,spaa:a,heat:!1}),t.ammo--,t.reload=Hc(e,n.shell.reload),a&&(t.reload*=1),this.stats.shots++,this.fx.muzzle(c,h,g,r?2.6:.9),r?(this.audio.tankShot(),t.shake=Math.max(t.shake,.65)):(this.audio.cannon(),t.shake=Math.max(t.shake,.06)),r&&this.fx.dust({x:s.muzzle.getWorldPosition(this._v3).x-h.x*2,y:e.pos.y+.3,z:s.muzzle.getWorldPosition(this._v3).z-h.z*2},{x:h.x*8,y:0,z:h.z*8},1.6,.4)}fireMissile(e,t){if(t.secondaryCooldown>0||t.secondaryAmmo<=0)return;const n=t.cfg;if(!e.modOk("radar")||!e.modOk("optics")){this.warn("noRadar","РЛС / ОПТИКА ПОВРЕЖДЕНЫ — ПУСК НЕВОЗМОЖЕН",3);return}const s=this.aim||this.getAimSolution(2200),r=t.lockTarget&&t.lockTarget.alive?t.lockTarget:null,a=e.model.userData.muzzle.getWorldPosition(this._v1).clone();a.y+=.5,a.x+=q(-.8,.8);let o;r?o=this._v2.set(r.pos.x-a.x,r.pos.y+r.hitCenter-a.y,r.pos.z-a.z).normalize().clone():o=this._v2.copy(s.point).sub(a).normalize().clone(),this.spawnProjectile({pos:a,vel:o.multiplyScalar(n.missile.speed),team:e.team,owner:e,weapon:"ЗУР «Стрела»",cat:"missile",pen:n.missile.pen,damage:n.missile.damage,blast:n.missile.blast,life:8,color:[1,.92,.68],tracerR:.24,tracerLen:14,target:r,turnRate:2.8,accel:220,maxSpeed:440}),t.secondaryAmmo--,t.secondaryCooldown=n.missile.reload,t.shake=Math.max(t.shake,.35),this.fx.muzzle(a,o,[1,.8,.4],2.2),this.audio.missile()}updateLock(e){const t=this.player,n=this.playerUnit;if(!t||!n)return;if(!n.modOk("radar")||!n.modOk("optics")){t.lockTarget=null,t.lockT=0;return}const s=this.aim,r=s?s.dir:this.camera.getWorldDirection(this._v1),a=this.camera.position;let o=null,l=1e9;for(const c of this.units){if(!c.alive||c.team===n.team||c.kind!=="heli"&&c.kind!=="plane")continue;const h=c.pos.x-a.x,d=c.pos.y+c.hitCenter-a.y,u=c.pos.z-a.z,f=Math.hypot(h,d,u);if(f>1900)continue;const g=(h*r.x+d*r.y+u*r.z)/f;if(g<Math.cos(.3))continue;const x=(1-g)*1200+f*.22;x<l&&(l=x,o=c)}o!==t.lockTarget&&(t.lockTarget=o,t.lockT=0,o&&this.audio.lock()),t.lockTarget&&(t.lockT+=e)}updatePlayerHeli(e,t,n){const s=this.input,r=s.keys,a=t.cfg,o=this.world;t.reload=Math.max(0,t.reload-n),t.secondaryCooldown=Math.max(0,t.secondaryCooldown-n),t.invuln=Math.max(0,t.invuln-n);const l=e.engineOut||e.doomed,c=Re((r.has("KeyW")?1:0)-(r.has("KeyS")?1:0)+s.joyY,-1,1),h=Re((r.has("KeyD")?1:0)-(r.has("KeyA")?1:0)+s.joyX,-1,1),d=r.has("Space")&&!r.has("KeyC")?1:0,u=r.has("KeyC")||r.has("ControlLeft")?1:0;let f=d-u+((s.touchUp?1:0)-(s.touchDown?1:0));f=Re(f,-1,1);const g=(r.has("ShiftLeft")||r.has("ShiftRight"))&&!l,x=e.modOk("engine")?1:.25,m=(g?a.boost:a.maxSpeed)*x*(e.crew[0]&&!e.crew[0].alive?.6:1),p=Math.sin(t.aimYaw),v=Math.cos(t.aimYaw),y=(-p*c+v*h)*m,_=(-v*c-p*h)*m;t.hVel.x=mt(t.hVel.x,l?t.hVel.x*.99:y,a.accel,n),t.hVel.z=mt(t.hVel.z,l?t.hVel.z*.99:_,a.accel,n);const D=l?-9:f*a.climb*(g&&f>0?1.15:1);t.vy=mt(t.vy,D,l?.8:2.6,n),e.pos.x+=t.hVel.x*n,e.pos.z+=t.hVel.z*n,e.pos.y+=t.vy*n;const A=o.heightAt(e.pos.x,e.pos.z);if(e.pos.y<A+2){if(e.speed+t.hVel.length()>22&&(l||t.vy<-10)){this.destroyUnit(e,e.doomedBy||null,"земля","Столкновение с землёй");return}e.pos.y=A+2,t.vy=Math.max(0,t.vy)}const R=520;e.pos.y>R&&(e.pos.y=R,t.vy=Math.min(0,t.vy));const L=rn.half-20;(Math.abs(e.pos.x)>L||Math.abs(e.pos.z)>L)&&(e.pos.x=Re(e.pos.x,-L,L),e.pos.z=Re(e.pos.z,-L,L),this.warn("boundary","ГРАНИЦА РАЙОНА БОЕВЫХ ДЕЙСТВИЙ — ВЕРНИТЕСЬ НА ПОЗИЦИЮ")),e.speed=Math.hypot(t.hVel.x,t.hVel.z),e.vel.set(t.hVel.x,t.vy,t.hVel.z),e.yaw=e.doomed?e.yaw+n*2.4*e.spinDir:gi(e.yaw,t.aimYaw,(e.tailRotorOut?2.6:2.3)*n);const S=-h*.34-(e.tailRotorOut?.35:0),w=-c*.12+Re(t.vy/a.climb,-1,1)*.08;t.bank=mt(t.bank,S,3.2,n),t.tiltPitch=mt(t.tiltPitch,w,3.2,n),e.model.position.copy(e.pos),e.model.rotation.set(t.tiltPitch+(e.doomed?.4:0),e.yaw,t.bank),e.turretWorld=t.aimYaw;const I=e.model.userData.gunPivot;if(I&&(I.rotation.x=mt(I.rotation.x,Re(t.aimPitch+.1,-.9,.8),12,n)),Qr(e.model,"heli",n),(s.primary||s.firePulse)&&t.reload<=0&&t.ammo>0&&so(e)&&this.firePlayerAirGun(e,t),s.secondaryPressed&&this.startSalvo(e,t),this.updateSalvo(e,t,n),e.pos.y<A+14&&(e.dustT-=n,e.dustT<=0)){e.dustT=.06;const H=q(Nt);this.fx.dust({x:e.pos.x+Math.cos(H)*5,y:A,z:e.pos.z+Math.sin(H)*5},{x:Math.cos(H)*16,y:.5,z:Math.sin(H)*16},2.2,.32)}this.updateSmokeTrail(e,n)}updatePlayerPlane(e,t,n){const s=this.input,r=s.keys,a=t.cfg,o=this.world;t.reload=Math.max(0,t.reload-n),t.secondaryCooldown=Math.max(0,t.secondaryCooldown-n),t.invuln=Math.max(0,t.invuln-n),(r.has("KeyW")||s.touchUp)&&(t.throttle=Re(t.throttle+.42*n,.25,1)),(r.has("KeyS")||s.touchDown)&&(t.throttle=Re(t.throttle-.42*n,.25,1));const c=(r.has("ShiftLeft")||r.has("ShiftRight"))&&t.throttle>.55&&e.modOk("engine")&&e.modOk("weapons")?1:0;t.accelerating=c;let h=ti(a.minSpeed,a.maxSpeed,t.throttle)+c*a.boost;e.modOk("engine")||(h*=.74),e.speed=mt(e.speed,h,.5,n),e.modules.wingL?.dead||e.modules.wingR?.dead||e.modules.tail?.dead;const d=(e.modOk("engine")?1:.55)*(e.modules.wingL?.dead||e.modules.wingR?.dead||e.modules.tail?.dead?.4:1)*(1-Math.abs(t.aimYawOff)*.25);t.yawRate=Re(t.aimYawOff*1.7,-a.turn,a.turn)*d;let u=Re(t.aimPitchOff*1.85,-1.15,1.15);!e.modOk("engine")&&!e.modOk("wingL")&&!e.modOk("wingR")&&(u=-.3);const f=o.heightAt(e.pos.x,e.pos.z);e.pos.y-f<32&&e.pos.y<f+32&&e.pos.y<f+12&&(u=Math.max(u,.22),this.warn("pullup","ВЫСОТА! ВЫВЕДЕНИЕ ИЗ ПИКИРОВАНИЯ",1.8)),e.doomed&&(e.yaw=Zt(e.yaw+n*(e.doomed.spinDir||2.8)),u=-.55),e.yaw=Zt(e.yaw+t.yawRate*n),e.pitch=Re(mt(e.pitch,u,2.4,n),-1,.85),e.doomed&&(e.pitch=Re(e.pitch-n*1,-1.15,.85));const x=Math.max(Math.abs(e.pos.x),Math.abs(e.pos.z))-(rn.half-60);if(x>0){const p=xn(-e.pos.x,-e.pos.z);e.yaw=gi(e.yaw,p,n*Math.min(.95,.35+x*.004)),this.warn("boundary","ГРАНИЦА РАЙОНА БОЕВЫХ ДЕЙСТВИЙ — АВТОВОЗВРАТ",3)}const m=js(e.yaw,e.pitch,this._v1);if(e.pos.addScaledVector(m,e.speed*n),e.pos.y>720&&(e.pos.y=720,e.pitch=Math.min(e.pitch,0)),e.vel.copy(m).multiplyScalar(e.speed),t.roll=mt(t.roll,Re(t.yawRate*.95+t.aimYawOff*.3,-1.2,1.2),5,n),e.model.position.copy(e.pos),e.model.rotation.set(e.pitch,e.yaw,t.roll,"YXZ"),Qr(e.model,"plane",n,.25+c*.9+t.throttle*.25),e.pos.y<f+1.9){this.destroyUnit(e,e.doomedBy||null,"земля","Столкновение с землёй");return}if((s.primary||s.firePulse)&&t.reload<=0&&t.ammo>0&&so(e)&&this.firePlayerAirGun(e,t),s.secondaryPressed&&this.startSalvo(e,t),this.updateSalvo(e,t,n),(Math.abs(t.aimYawOff)>.28||c||Math.abs(t.aimPitchOff)>.25)&&(e.trailT-=n,e.trailT<=0)){e.trailT=.045;const p=this._v2.set(Math.cos(e.yaw),0,-Math.sin(e.yaw)),v=e.team==="enemy"?5.1:6.35;for(const y of[-1,1])this.fx.smokePuff({x:e.pos.x+p.x*v*y,y:e.pos.y+.3,z:e.pos.z+p.z*v*y},{x:0,y:.3,z:0},.7,.95,.86,.28)}this.updateSmokeTrail(e,n)}firePlayerAirGun(e,t){const n=t.cfg,s=e.model.userData,r=this.aim||this.getAimSolution(1800),a=s.muzzle.getWorldPosition(this._v1).clone(),o=this._v2.copy(r.point).sub(a).normalize().clone(),l=.0035+(e.crew[1]&&!e.crew[1].alive?.006:0);o.x+=q(-l,l),o.y+=q(-l,l),o.z+=q(-l,l),o.normalize(),this.spawnProjectile({pos:a,vel:o.multiplyScalar(n.shell.speed),team:e.team,owner:e,weapon:"30-мм пушка",cat:"bullet",pen:n.shell.pen,damage:n.shell.damage,blast:n.shell.blast,life:2.1,color:[1,.82,.42],tracerR:.09,tracerLen:14}),t.ammo--,t.reload=Hc(e,n.shell.reload),this.stats.shots++,this.fx.muzzle(a,o,[1,.75,.32],.85),this.audio.cannon(),t.shake=Math.max(t.shake,.045)}startSalvo(e,t){if(t.secondaryCooldown>0||t.secondaryAmmo<=0||t.salvo>0)return;const n=t.cfg.rocket;if(n){if(!e.modOk("weapons")){this.warn("wpnDead","ВООРУЖЕНИЕ ПОВРЕЖДЕНО",3);return}t.salvo=Math.min(n.salvo,t.secondaryAmmo),t.salvoT=0,t.secondaryCooldown=n.reload}}updateSalvo(e,t,n){if(t.salvo<=0||(t.salvoT-=n,t.salvoT>0))return;const s=t.cfg.rocket,r=e.model.userData,a=this.aim||this.getAimSolution(1700);t.salvoT=.11;const o=r.muzzles.slice(1);let l;if(o.length){const u=o[t.salvoIdx%o.length];t.salvoIdx++,l=u.getWorldPosition(this._v1).clone()}else l=e.pos.clone().add(Jn(0,1,0));const c=this._v2.copy(a.point).sub(l).normalize().clone(),h=.011;c.x+=q(-h,h),c.y+=q(-h,h),c.z+=q(-h,h),c.normalize();const d=c.clone().multiplyScalar(s.speed);t.kind==="plane"&&d.addScaledVector(e.vel,.18),this.spawnProjectile({pos:l,vel:d,team:e.team,owner:e,weapon:t.kind==="heli"?"НАР С-8":"РС-25",cat:"rocket",pen:s.pen,damage:s.damage,blast:s.blast,life:4.4,color:[1,.7,.26],tracerR:.22,tracerLen:17,gravity:1.4,heat:!0}),this.fx.muzzle(l,c,[1,.65,.25],2),this.fx.smokePuff(l,{x:c.x*3,y:.5,z:c.z*3},1.4,1.5,.5,.35),this.audio.rocket(),t.shake=Math.max(t.shake,.16),t.salvo--,t.secondaryAmmo--}updateSmokeTrail(e,t){if(!e.doomed&&e.fire<=0&&e.modOk("engine")||(e.smokeT-=t,e.smokeT>0))return;e.smokeT=.06;const n=.12+Math.random()*.14;e.fire>0&&Math.random()<.7&&this.fx.add.spawn({x:e.pos.x+q(-.6,.6),y:e.pos.y+q(.3,1.8),z:e.pos.z+q(-.6,.6),vx:q(-1.5,1.5),vy:q(1,3),vz:q(-1.5,1.5),life:.45,size:q(1.4,2.4),sizeEnd:.4,r:1,g:.55,b:.2,r2:.6,g2:.1,b2:.03,a:.8,drag:1}),this.fx.smokePuff({x:e.pos.x,y:e.pos.y+.8,z:e.pos.z},{x:-e.vel.x*.06,y:.6,z:-e.vel.z*.06},1.8,1.8,n,.55)}spawnProjectile(e){const t=e.vel.clone(),n=t.length(),s={pos:e.pos.clone(),prev:e.pos.clone(),vel:t,baseSpeed:n,speed:n,team:e.team,owner:e.owner,weapon:e.weapon||"—",cat:e.cat||"bullet",pen:e.pen||30,damage:e.damage||20,blast:e.blast||0,life:e.life||3,gravity:e.gravity||0,tracer:e.tracer!==!1,color:e.color||[1,.75,.35],tracerR:e.tracerR||.08,tracerLen:e.tracerLen||12,target:e.target||null,turnRate:e.turnRate||2.5,accel:e.accel||0,maxSpeed:e.maxSpeed||n,spaa:!!e.spaa,heat:!!e.heat,dead:!1,smokeT:0,age:0};return this.projectiles.push(s),s}updateProjectiles(e){const t=this.world,n=this.projectiles,s=2700;for(let r=n.length-1;r>=0;r--){const a=n[r];if(a.age+=e,a.life-=e,a.life<=0){a.blast>4&&this.explode(a.pos,a),n.splice(r,1);continue}if(a.target){const v=a.target;if(!v.alive)a.target=null;else{const y=v.pos.x-a.pos.x,_=v.pos.y+v.hitCenter-a.pos.y,D=v.pos.z-a.pos.z,A=Math.hypot(y,_,D)||1,R=a.speed,L=y/A,S=_/A,w=D/A,I=a.vel.x/R,H=a.vel.y/R,$=a.vel.z/R,z=a.turnRate*e;let W=I+(L-I)*Math.min(1,z*2.2),O=H+(S-H)*Math.min(1,z*2.2),Q=$+(w-$)*Math.min(1,z*2.2);const K=Math.hypot(W,O,Q)||1;a.vel.set(W/K*R,O/K*R,Q/K*R)}}if(a.accel>0){a.speed=Math.min(a.maxSpeed,a.speed+a.accel*e);const v=a.vel.length()||1;a.vel.multiplyScalar(a.speed/v)}a.gravity&&(a.vel.y-=a.gravity*e),a.prev.copy(a.pos),a.pos.addScaledVector(a.vel,e),(a.cat==="rocket"||a.cat==="missile")&&a.age>.02&&(a.smokeT-=e,a.smokeT<=0&&(a.smokeT=.025,this.fx.smokePuff(a.pos,{x:q(-.4,.4),y:q(0,.6),z:q(-.4,.4)},a.cat==="missile"?1.3:1,1.5,.7,.42),this.fx.add.spawn({x:a.pos.x,y:a.pos.y,z:a.pos.z,life:.12,size:a.cat==="missile"?2.4:2,sizeEnd:.4,r:1,g:.62,b:.25,a:.9,drag:1})));const o=a.pos.x-a.prev.x,l=a.pos.y-a.prev.y,c=a.pos.z-a.prev.z,h=Math.hypot(o,l,c);if(h<1e-5)continue;const d=o/h,u=l/h,f=c/h;let g=null,x=h;for(const v of this.units){if(!v.alive||v.team===a.team)continue;const y=this.raycastUnit(v,a.prev,d,u,f,x);y&&y.t>=0&&y.t<x&&(x=y.t,g={u:v,h:y})}const m=t.heightAt(a.pos.x,a.pos.z);t.heightAt(a.prev.x,a.prev.z);const p=a.pos.y<=m+.25||a.pos.y<=t.waterY&&m<t.waterY;if(g&&(!p||x<=h)){const v=this._v1.copy(a.prev).addScaledVector(this._v2.set(d,u,f),x).clone();this.resolveHit(a,g.u,g.h,v,d,u,f),n.splice(r,1);continue}if(p){const v=a.pos.x,y=a.pos.z,_=Math.max(m+.2,a.pos.y<=t.waterY?t.waterY:m+.2);a.blast>4?this.explode(new F(v,_,y),a):(this.fx.dust({x:v,y:_,z:y},{x:0,y:.5,z:0},a.cat==="shell"?2.4:1.1,.45,[.56,.52,.42]),a.cat==="shell"?(this.fx.impact(new F(v,_,y),a.color,6,1.4),this.audio.explosion(.45)):this.fx.impact(new F(v,_,y),a.color,2,.5)),n.splice(r,1);continue}(Math.abs(a.pos.x)>s||Math.abs(a.pos.z)>s||a.pos.y>900)&&n.splice(r,1)}}raycastUnit(e,t,n,s,r,a){if(e.kind==="plane"||e.kind==="heli"){const p=e.pos.x,v=e.pos.y+e.hitCenter,y=e.pos.z,_=nx(t.x,t.y,t.z,n,s,r,p,v,y,e.hitRadius);if(_<0||_>a)return null;const D=t.x+n*_,A=t.y+s*_,R=t.z+r*_,L=Math.cos(e.yaw),S=Math.sin(e.yaw),w=D-e.pos.x,I=R-e.pos.z;return{t:_,lx:w*L-I*S,ly:A-e.pos.y,lz:w*S+I*L,air:!0,turret:!1}}let o=null;const l=e.kind==="tank"?e.team==="enemy"&&e.ai?2:1.95:1.68,c=e.kind==="tank"?e.team==="enemy"&&e.ai?4.05:3.88:3.5,h=zc(t.x,t.y,t.z,n,s,r,e.pos.x,e.pos.y+1.58,e.pos.z,e.yaw,l,1.2,c);if(h&&h.t>=0&&h.t<=a){const p=t.x+n*h.t,v=t.y+s*h.t,y=t.z+r*h.t,_=Math.cos(e.yaw),D=Math.sin(e.yaw),A=p-e.pos.x,R=y-e.pos.z;o={t:h.t,lx:A*_-R*D,ly:v-e.pos.y,lz:A*D+R*_,turret:!1,air:!1}}const d=e.turretYawWorld??e.yaw,u=e.kind==="tank"?2.68:2.55,f=e.kind==="tank"?1.62:1.52,g=e.kind==="tank"?.86:.92,x=e.kind==="tank"?1.72:1.5,m=zc(t.x,t.y,t.z,n,s,r,e.pos.x,e.pos.y+u,e.pos.z,d,f,g,x);if(m&&m.t>=0&&m.t<=a&&(!o||m.t<o.t)){const p=t.x+n*m.t,v=t.y+s*m.t,y=t.z+r*m.t,_=Math.cos(e.yaw),D=Math.sin(e.yaw),A=p-e.pos.x,R=y-e.pos.z;o={t:m.t,lx:A*_-R*D,ly:v-e.pos.y,lz:A*D+R*_,turret:!0,air:!1}}return o}raycastUnits(e,t,n,s,r,a){let o=null,l=r;for(const c of this.units){if(!c.alive||c.team===a)continue;const h=this.raycastUnit(c,e,t,n,s,l);h&&h.t>=0&&h.t<l&&(l=h.t,o={u:c,h,t:h.t})}return o}getAimSolution(e=1600){const t=this.camera.position.clone(),n=this.camera.getWorldDirection(new F).clone();let s=e,r=null,a=null;const o=this.playerUnit?.team||"ally",l=this.raycastUnits(t,n.x,n.y,n.z,e,o);l&&(s=l.t,r=l.u,a=l.h);let c=6;const h=this.world;for(;c<s;){const u=t.x+n.x*c,f=t.y+n.y*c,g=t.z+n.z*c,x=h.heightAt(u,g),m=x<h.waterY&&f<h.waterY?h.waterY:x;if(f<=m+.2){s=c,r=null,a=null;break}c+=2.5+c*.022}return{point:t.addScaledVector(n,s),dir:n,dist:s,unit:r,hit:a}}resolveHit(e,t,n,s,r,a,o){const l=this._v3.set(r,a,o),c=(t.kind==="plane"||t.kind==="heli",t.yaw);let h;if(t.isPlayer&&this.player&&this.player.invuln>0){this.fx.impact(s,e.color,4,.7);return}h=Ex(t,e,n,l,c),h.direct=!0,e.blast>4?(this.fx.explosion(s,e.cat==="rocket"||e.cat==="missile"?1.5:1,!0),this.audio.explosion(1),e.cat==="rocket"||e.cat==="missile"?this.splashAround(t,s,e):(t.kind==="plane"||t.kind==="heli")&&this.splashAround(t,s,e,.45)):(this.fx.impact(s,e.color,e.cat==="shell"?12:5,e.cat==="shell"?1.8:.8),e.cat==="shell"&&this.audio.hit()),this.applyHitEvent(t,e,h,s)}splashAround(e,t,n,s=1){const r=n.blast*s;for(const a of[...this.units]){if(!a.alive||a.team===n.team||a===e)continue;const o=a.pos.y+a.hitCenter,l=Math.max(0,Math.hypot(a.pos.x-t.x,o-t.y,a.pos.z-t.z)-a.hitRadius*.5);if(l>r||a.isPlayer&&this.player&&this.player.invuln>0)continue;const c=1-l/r,h=Tx(a,n.damage*(.35+.65*c),n,n.owner?.isPlayer);h.direct=!1,this.applyHitEvent(a,n,h,t,!0)}}applyHitEvent(e,t,n,s,r=!1){const a=t.owner||null,o=!!(a&&a.isPlayer);if(e.isPlayer?(this.lastPlayerHit=n,this.lastPlayerHitT=this.time,this.player&&(this.player.hitFlash=1,this.player.lastDamageText=n.text,this.player.lastDamageT=this.time),this.emit("onPlayerHit",n,t,s),n.type==="ricochet"||n.type==="nonpen"?this.audio.ricochet():n.type==="penetrated"&&(this.audio.hit(),n.critical&&this.audio.alarm())):o&&(this.stats.hits++,this.emit("onHit",n,e,t,s,r),n.type==="penetrated"?this.audio.hit():(n.type==="ricochet"||n.type==="nonpen")&&this.audio.ricochet()),!!e.alive){if(e.kind==="plane"||e.kind==="heli"){if(n.critical&&(n.destroyed.includes("pilot")||e.crewCount()===0)){this.destroyUnit(e,a,t.weapon,n.destroyed.includes("pilot")?"Пилот погиб":"Экипаж выведен из строя");return}e.ai&&(e.doomed||e.engineOut||e.tailRotorOut)&&(e.doomedBy=a||e.doomedBy,e.doomed=e.doomed||{t:1,reason:"Машина потеряна",crash:!0},e.doomed&&(e.doomed.t=Math.min(e.doomed.t,1)))}if(e.crewCount()===0){this.destroyUnit(e,a,t.weapon,"Экипаж выведен из строя");return}(e.kind==="tank"||e.kind==="spaa")&&(e.ammoDetonation>0&&(e.doomedBy=a||e.doomedBy),n.critical&&this.emit("onCritical",e,n,o))}}explode(e,t){const n=t.cat==="rocket"?1.5:t.cat==="missile"?1.7:1;this.fx.explosion(e,n,!0),this.audio.explosion(1),this.splashAround(null,e,t)}destroyUnit(e,t,n,s="Машина уничтожена"){if(!e.alive)return;!e.isPlayer&&e.team==="ally"&&e.ai,e.alive=!1;const r=this.units.indexOf(e);r>=0&&this.units.splice(r,1);const a=e.pos.clone();a.y+=e.kind==="plane"||e.kind==="heli"?1:1.8;const o=e.kind==="tank"||e.kind==="spaa"?1.55:1.35;this.fx.explosion(a,o,!0);const l=this.playerUnit?a.distanceTo(this.playerUnit.pos):999;e.isPlayer||!t||t.isPlayer===!1&&l<420?this.audio.explosion(1):t.isPlayer&&this.audio.explosion(.9),this.tickets[e.team]=Math.max(0,this.tickets[e.team]-e.ticket);const c=!!(t&&t.isPlayer&&!e.isPlayer);if(c){this.stats.kills++;const d=e.reward||280,u=Math.round((d*4.2+q(0,450))/10)*10;this.stats.score+=d,this.stats.credits+=u}const h={killer:t?t.short:null,killerName:t?t.name:null,killerTeam:t?t.team:null,killerIsPlayer:!!(t&&t.isPlayer),victim:e.short,victimName:e.name,victimTeam:e.team,victimIsPlayer:e.isPlayer,weapon:n,reason:s,playerKill:c,reward:e.reward||0};if(e.isPlayer)this.stats.deaths++,this.player&&(this.player.dead=!0,this.player.deathReason=s),this.spectate.pos.copy(e.pos),this.spectate.t=0,this.removeUnitModel(e),this.audio.stopEngine(),this.emit("onKill",h),this.emit("onPlayerDeath",s,h);else{if(e.kind==="tank"||e.kind==="spaa")e.model.traverse(d=>{d.isMesh&&d.material&&d.material.color&&(d.material=d.material.clone(),d.material.color.multiplyScalar(.22),d.material.map=null)}),this.wrecks.push({unit:e,pos:a.clone(),t:26,smokeT:0});else{this.removeUnitModel(e);for(let d=0;d<5;d++)this.fx.smokePuff({x:a.x+q(-3,3),y:a.y+q(-1,1),z:a.z+q(-3,3)},{x:q(-4,4),y:q(1,5),z:q(-4,4)},3.5,2.6,.15,.55)}this.emit("onKill",h)}this.ended||this.checkEnd()}updateCaps(e){const t={ally:4094153,enemy:12728874,neutral:14210508};for(let n=0;n<this.caps.length;n++){const s=this.caps[n];let r=0,a=0;for(const l of this.units)!l.alive||l.kind!=="tank"&&l.kind!=="spaa"||Math.hypot(l.pos.x-s.x,l.pos.z-s.z)<=s.r&&(l.team==="ally"?r++:a++);s.countAlly=r,s.countEnemy=a;const o=r>0&&a>0;if(s.contested=o,!o){const l=r>0?"ally":a>0?"enemy":null;if(l){const c=l==="ally"?r:a,h=l==="ally"&&this.playerUnit?.alive&&this.playerUnit.team==="ally"&&this.playerUnit.kind!=="plane"&&this.playerUnit.kind!=="heli"&&Math.hypot(this.playerUnit.pos.x-s.x,this.playerUnit.pos.z-s.z)<=s.r,d=(.085+.022*Math.min(c,5))*(h?1.35:1);if(s.owner===l)s.progress=Math.min(1,Math.max(s.progress,0)+d*e),s.capturing=null;else if(s.owner){if(s.progress-=d*e,s.progress<=0){const u=s.owner;s.owner=null,s.progress=0,s.capturing=null,this.emit("onCapture",s,null,u,"neutralized")}}else s.capturing&&s.capturing!==l?(s.progress-=d*e,s.progress<=0&&(s.progress=0,s.capturing=l)):(s.capturing=l,s.progress=Math.min(1,s.progress+d*e),s.progress>=1&&(s.owner=l,s.progress=1,s.capturing=null,l==="ally"&&this.stats.caps++,this.emit("onCapture",s,l,null,"captured")))}else s.owner||(s.progress=Math.max(0,s.progress-.05*e),s.progress<=0&&(s.capturing=null))}this.world.setCapFlag(n,t[s.owner||"neutral"])}}checkEnd(){if(this.ended)return;let e=null;this.tickets.ally<=0&&this.tickets.enemy<=0?e=this.tickets.ally>=this.tickets.enemy?"victory":"defeat":this.tickets.enemy<=0?e="victory":this.tickets.ally<=0&&(e="defeat"),e&&(this.ended=!0,this.result=e,this.audio.stopEngine(),this.emit("onBattleEnd",e,this.stats))}syncGroundVisual(e,t){e.model.position.copy(e.pos),e.model.rotation.set(0,e.yaw,0);const n=e.model.userData;if(n.turret&&(n.turret.rotation.y=Zt(e.turretYawWorld-e.yaw)),n.gunPivot&&(n.gunPivot.rotation.x=mt(n.gunPivot.rotation.x,Re(e.gunPitch,-.2,1),10,t)),n.radar&&(n.radar.rotation.y+=t*2.6),n.wheels&&jo(e.model,e.pos,e.yaw,e.speed,t,(s,r)=>this.world.heightAt(s,r)),Math.abs(e.speed)>3&&e.kind==="tank"&&(e.dustT-=t,e.dustT<=0)){e.dustT=.13;const s=e.pos.x+Math.sin(e.yaw)*3.2,r=e.pos.z+Math.cos(e.yaw)*3.2;this.fx.dust({x:s,y:this.world.heightAt(s,r),z:r},{x:e.vel.x,y:0,z:e.vel.z},1.1,.25,[.55,.5,.4])}}syncAirVisual(e,t){e.model.position.copy(e.pos),e.model.rotation.set(e.pitch||0,e.yaw,e.roll||0,"YXZ"),Qr(e.model,e.kind,t,.3+(e.kind==="plane"?(e.speed-70)/180:.2)),(e.fire>0||!e.modOk("engine")||e.doomed)&&this.updateSmokeTrail(e,t)}updateCamera(e){const t=this.camera,n=this.playerUnit,s=this.player,r=this.world;let a=this.spectate.pos;if(n&&s&&n.alive&&!s.dead){a=n.pos;const o=n.kind;let l=58;if(o==="tank"||o==="spaa"){const h=o==="tank"?2.8:2.4;l=s.zoomed?58/h:58;const d=this._v1.set(n.pos.x,n.pos.y+(o==="tank"?4.2:3.9),n.pos.z),u=js(s.aimYaw,s.aimPitch,this._v2),f=s.zoomed?9:18;t.position.copy(d).addScaledVector(u,-f),t.position.y+=s.zoomed?.4:1;const g=r.heightAt(t.position.x,t.position.z)+1.4;t.position.y<g&&(t.position.y=g),t.up.set(0,1,0),t.lookAt(d.x+u.x*140,d.y+u.y*140,d.z+u.z*140)}else if(o==="heli"){l=64+(s.accelerating?2.5:0);const h=this._v1.set(n.pos.x,n.pos.y+2,n.pos.z),d=js(s.aimYaw,s.aimPitch,this._v2);t.position.copy(h).addScaledVector(d,-20),t.position.y+=3.6;const u=r.heightAt(t.position.x,t.position.z)+2;t.position.y<u&&(t.position.y=u),t.up.set(0,1,0),t.lookAt(h.x+d.x*110,h.y+d.y*110,h.z+d.z*110)}else{l=65+(s.accelerating?1:0)*5;const d=n.yaw+s.aimYawOff,u=n.pitch+s.aimPitchOff,f=this._v1.set(n.pos.x,n.pos.y+.4,n.pos.z),g=js(d,u,this._v2);t.position.copy(f).addScaledVector(g,-25),t.position.y+=3.8;const x=r.heightAt(t.position.x,t.position.z)+2.5;t.position.y<x&&(t.position.y=x),t.up.set(0,1,0),t.lookAt(f.x+g.x*130,f.y+g.y*130,f.z+g.z*130)}if(s.fov=mt(s.fov,l,8,e),t.fov=s.fov,s.shake>.001){const h=s.shake;t.position.x+=q(-h,h)*.25,t.position.y+=q(-h,h)*.22,t.position.z+=q(-h,h)*.25,t.rotateZ(q(-h,h)*.012),t.rotateX(q(-h,h)*.008),s.shake=Math.max(0,s.shake-e*3.4)}const c=Re(o==="plane"?(n.speed-60)/150:o==="heli"?n.speed/70:Math.abs(n.speed)/(s.cfg.maxSpeed||22),0,1);this.audio.updateEngine(o,o==="plane"?s.throttle:(this.input.primary?.6:.15)+c*.3,c,s.accelerating?1:0)}else{this.spectate.t+=e;const o=this.spectate.pos,l=this.spectate.t;t.position.set(o.x+Math.sin(l*.22)*48,o.y+20+Math.sin(l*.17)*6,o.z+Math.cos(l*.22)*48);const c=r.heightAt(t.position.x,t.position.z)+3;t.position.y<c&&(t.position.y=c),t.up.set(0,1,0),t.lookAt(o.x,o.y+3,o.z),t.fov=mt(t.fov,58,4,e)}t.updateProjectionMatrix(),t.updateMatrixWorld(),r.setShadowFocus(a),n&&s&&n.alive&&!s.dead&&(this.aim=this.getAimSolution(qx(n.kind)))}aliveEnemies(e,t){return this.units.filter(n=>n.alive&&n.team!==e&&(!t||t.includes(n.kind)))}playerStats(){return{...this.stats,accuracy:this.stats.shots?Math.round(this.stats.hits/Math.max(1,this.stats.shots)*100):0}}useFireExtinguisher(){const e=this.playerUnit;if(!(!e||!e.alive)){if(e.fire<=0){this.emit("onPlayerDamageMsg","ПОЖАРА НЕТ","info");return}Rx(e)?this.emit("onPlayerDamageMsg","ПОЖАР ПОТУШЕН · ОГНЕТУШИТЕЛЬ ИСПОЛЬЗОВАН","good"):this.emit("onPlayerDamageMsg","ОГНЕТУШИТЕЛИ ЗАКОНЧИЛИСЬ","warn")}}useCrewReplenish(){const e=this.playerUnit;!e||!e.alive||(Cx(e)?this.emit("onPlayerDamageMsg","ПОПОЛНЕНИЕ ЭКИПАЖА · 4 СЕК","info"):this.emit("onPlayerDamageMsg",e.crewCount()>=e.crewInitial?"ЭКИПАЖ В ПОЛНОМ СОСТАВЕ":"ПОПОЛНЕНИЕ НЕДОСТУПНО","info"))}}function Yx(i,e){return i.orbitDir??e}function qx(i){return i==="tank"?1700:i==="spaa"?2100:i==="heli"?1500:2e3}function $x(i){import.meta&&xx(i)}class Kx{constructor(){this.ctx=null,this.master=null,this.engineNodes=null,this.muted=!1,this.noiseBuf=null,this.last={}}ensure(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0;try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.55,this.master.connect(this.ctx.destination);const t=this.ctx.sampleRate*1.5,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;return this.noiseBuf=n,!0}catch{return!1}}setMuted(e){this.muted=e,this.master&&(this.master.gain.value=e?0:.55)}noise(e,t,n="lowpass",s=600,r=.8,a=0){if(!this.ctx||this.muted)return;const o=this.ctx.currentTime+a,l=this.ctx.createBufferSource();l.buffer=this.noiseBuf,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type=n,c.frequency.value=s,c.Q.value=r;const h=this.ctx.createGain();h.gain.setValueAtTime(t,o),h.gain.exponentialRampToValueAtTime(8e-4,o+e),l.connect(c),c.connect(h),h.connect(this.master),l.start(o),l.stop(o+e+.02)}tone(e,t,n,s,r="sine",a=0){if(!this.ctx||this.muted)return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator();l.type=r,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+n);const c=this.ctx.createGain();c.gain.setValueAtTime(s,o),c.gain.exponentialRampToValueAtTime(8e-4,o+n),l.connect(c),c.connect(this.master),l.start(o),l.stop(o+n+.02)}throttle(e,t){const n=performance.now();return this.last[e]&&n-this.last[e]<t?!1:(this.last[e]=n,!0)}tankShot(){this.throttle("tank",60)&&(this.tone(120,32,.55,.9,"triangle"),this.noise(.5,.85,"lowpass",900,.6),this.noise(.12,.4,"highpass",1800,.5))}cannon(){this.throttle("can",35)&&(this.noise(.06,.32,"bandpass",1100,.8),this.tone(190,70,.055,.22,"square"))}explosion(e=1){this.throttle("exp",55)&&(this.tone(95,26,.8,.9*e,"sine"),this.noise(.9,.9*e,"lowpass",520,.5),this.noise(.25,.35*e,"bandpass",1600,.5))}rocket(){this.throttle("rocket",70)&&(this.noise(.85,.55,"bandpass",900,.7),this.tone(220,80,.6,.25,"sawtooth"))}missile(){this.throttle("missile",120)&&(this.noise(1.1,.5,"highpass",1200,.5),this.tone(420,160,.8,.22,"sawtooth"))}hit(){this.throttle("hit",45)&&(this.tone(1250,900,.045,.22,"square"),this.noise(.04,.25,"highpass",2500,.7))}ping(){this.throttle("ping",120)&&(this.tone(1900,1700,.08,.22,"sine"),this.tone(2400,2100,.07,.16,"sine",.09))}ricochet(){this.throttle("ric",90)&&(this.tone(2400,700,.32,.25,"sine"),this.noise(.1,.16,"highpass",3e3,.6))}lock(){this.throttle("lock",600)&&(this.tone(1300,1300,.06,.14,"square"),this.tone(1600,1600,.06,.14,"square",.1))}alarm(){this.throttle("alarm",900)&&this.tone(620,460,.22,.2,"sawtooth")}ui(){this.throttle("ui",40)&&this.tone(520,760,.06,.12,"triangle")}startEngine(e){if(!(!this.ctx||this.engineNodes))try{const t=this.ctx,n=t.createGain();n.gain.value=0,n.connect(this.master);const s=t.createOscillator();s.type=e==="plane"?"sawtooth":"triangle",s.frequency.value=55;const r=t.createOscillator();r.type="sine",r.frequency.value=28;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=260,a.Q.value=2;const o=t.createGain();o.gain.value=e==="heli"?.7:.35;const l=t.createBufferSource();l.buffer=this.noiseBuf,l.loop=!0;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=e==="heli"?140:320,c.Q.value=.8;const h=t.createGain();h.gain.value=e==="heli"?.4:.2,s.connect(a),r.connect(o),o.connect(a),l.connect(c),c.connect(h),h.connect(a),a.connect(n),s.start(),r.start(),l.start(),this.engineNodes={g:n,osc:s,osc2:r,f:a,ng:h,kind:e}}catch{this.engineNodes=null}}updateEngine(e,t,n,s=0){if(!this.ctx||!this.engineNodes)return;const r=this.engineNodes,a=this.ctx.currentTime,l=({tank:46,spaa:62,heli:28,plane:72}[e]||50)+n*(e==="plane"?80:70)+s*28;r.osc.frequency.setTargetAtTime(l,a,.12),r.osc2.frequency.setTargetAtTime(l*.5,a,.12),r.f.frequency.setTargetAtTime(220+t*380+s*320,a,.15),r.g.gain.setTargetAtTime(this.muted?0:.055+t*.055+s*.04,a,.15)}stopEngine(){if(this.engineNodes){try{const e=this.engineNodes;e.g.gain.setTargetAtTime(0,this.ctx.currentTime,.08),setTimeout(()=>{try{e.osc.stop(),e.osc2.stop(),e.ng.disconnect()}catch{}},250)}catch{}this.engineNodes=null}}}const Gc=800,Xe=i=>document.getElementById(i),Gt=(i,e)=>{i&&i._t!==e&&(i._t=e,i.textContent=e)},Zx=2*Math.PI*31,Jx=2*Math.PI*25,la={tank:{primary:"125-мм 2А46М · БОПС",secondary:"",secondaryKey:"ПКМ",touchSecondary:"ЗУР",hints:[["WASD","ход / поворот"],["Мышь","башня и орудие"],["ЛКМ","выстрел"],["ПКМ / Колесо","оптика"],["Shift","форсаж двигателя"],["F","огнетушитель"],["H","пополнение экипажа"]],pause:[["W A S D","движение и поворот корпуса"],["Мышь","наведение башни и орудия"],["ЛКМ","выстрел из 125-мм орудия"],["ПКМ / колесо мыши","оптический прицел"],["Shift","ускоренный ход"],["F","потушить пожар (2 заряда)"],["H","пополнить экипаж (1 раз)"],["Esc","пауза"]]},spaa:{primary:"2×30-мм 2А38 · ОЧЕРЕДЬ",secondary:"ЗУР «Стрела»",secondaryKey:"ПКМ",touchSecondary:"ЗУР",hints:[["WASD","ход / поворот"],["Мышь","наведение"],["ЛКМ","огонь 30-мм"],["ПКМ","пуск ЗУР"],["Колесо","оптика"],["F","огнетушитель"],["H","экипаж"]],pause:[["W A S D","движение и поворот корпуса"],["Мышь","наведение установки"],["ЛКМ","стрельба из 30-мм пушек"],["ПКМ","пуск ЗУР по захваченной цели"],["Колесо мыши","оптика"],["F","потушить пожар"],["H","пополнить экипаж"],["Esc","пауза"]]},heli:{primary:"30-мм 2А42 · ОЧЕРЕДЬ",secondary:"НАР С-8 · 20",secondaryKey:"ПКМ",touchSecondary:"НАР",hints:[["W / S","вперёд / назад"],["A / D","смещение вбок"],["Мышь","обзор и прицел"],["Space / C","набор / сброс высоты"],["Shift","форсаж"],["ЛКМ","пушка"],["ПКМ","пуск НАР"]],pause:[["W / S","полёт вперёд / назад"],["A / D","боковое смещение"],["Мышь","поворот и наклон прицела"],["Space / C","набор / сброс высоты"],["Shift","форсированный режим"],["ЛКМ","стрельба из 30-мм пушки"],["ПКМ","залп НАР (2 ракеты)"],["F / H","пожар / пополнение экипажа"],["Esc","пауза"]]},plane:{primary:"30-мм ГШ-30-2 · ОЧЕРЕДЬ",secondary:"РС-25 · 16",secondaryKey:"ПКМ",touchSecondary:"РС",hints:[["W / S","тяга двигателя"],["A / D / Мышь","крен и тангаж"],["Shift","форсаж"],["ЛКМ","пушка"],["ПКМ","пуск РС"],["Esc","пауза"]],pause:[["W / S","увеличить / уменьшить тягу"],["A / D или Мышь","маневр по курсу и тангажу"],["Shift","форсаж (при тяге > 55%)"],["ЛКМ","стрельба из 30-мм пушки"],["ПКМ","залп ракет РС-25"],["F / H","пожар / пополнение экипажа"],["Esc","пауза"]]}};class jx{constructor(e,t){this.b=e,this.terrain=t,this.root=Xe("hud"),this.markersWrap=Xe("markers"),this.markerEls=new Map,this._v=new F,this._dir=new F,this.timers={},this.lockT=0,this.unit=null,this.crewEls=[],this.modEls=[],this._banner={hit:null,warn:null,kill:null,hitmarker:null},this._last={tickets:{},kills:-1,score:-1,kind:null,capKey:""},this.buildStatic()}buildStatic(){Xe("cap-strip").innerHTML=Xt.map(n=>`<div class="cap-pill" data-cap="${n.id}"><span class="cap-badge"><b>${n.letter}</b></span><span class="cap-name">${n.short}</span></div>`).join(""),this.capPills=Xt.map(n=>document.querySelector(`.cap-pill[data-cap="${n.id}"]`));const e={0:"С",45:"СВ",90:"В",135:"ЮВ",180:"Ю",225:"ЮЗ",270:"З",315:"СЗ"},t=Xe("compass-strip");t.innerHTML="",this.ticks=[];for(let n=0;n<360;n+=15){const s=document.createElement("span"),r=n%90===0,a=n%45===0;s.className="ctick"+(r?" cardinal":a?" major":""),s.innerHTML=`<span>${e[n]??n}</span><i></i>`,t.appendChild(s),this.ticks.push({el:s,deg:n})}Xe("reticle-mode").textContent="БОПС",this.mini=Xe("minimap"),this.mctx=this.mini.getContext("2d"),this.buildMiniBase()}buildMiniBase(){const n=rn.half,s=document.createElement("canvas");s.width=220,s.height=220;const r=s.getContext("2d"),a=r.createImageData(220,220),o=this.terrain,l=rn.waterY;for(let u=0;u<220;u++)for(let f=0;f<220;f++){const g=(f+.5)/220*2*n-n,x=(u+.5)/220*2*n-n,m=o.heightAt(g,x),p=o.heightAt(g+22,x)-o.heightAt(g-22,x),v=o.heightAt(g,x+22)-o.heightAt(g,x-22),y=Re(1-(p+v)*.028,.55,1.45);let _,D,A;if(m<l){const L=Re((l-m)/22,0,1);_=34+L*8,D=68-L*12,A=84+L*14}else{const L=Re((m-4)/150,0,1);_=73+L*33,D=89+L*23,A=61+L*22,_=_*y,D=D*y,A=A*y}const R=(u*220+f)*4;a.data[R]=_,a.data[R+1]=D,a.data[R+2]=A,a.data[R+3]=255}r.putImageData(a,0,0);const c=document.createElement("canvas");c.width=440,c.height=440;const h=c.getContext("2d");h.imageSmoothingEnabled=!0,h.drawImage(s,0,0,440,440);const d=(u,f)=>[(u/n+1)*.5*440,(f/n+1)*.5*440];h.lineCap="round",h.lineJoin="round";for(const u of this.b.world.roads)u.pts.length&&(h.beginPath(),u.pts.forEach((f,g)=>{const[x,m]=d(f.x,f.z);g?h.lineTo(x,m):h.moveTo(x,m)}),h.strokeStyle="rgba(190,174,140,.34)",h.lineWidth=Re(u.w*.12,1.2,3.4),h.stroke());h.strokeStyle="rgba(255,255,255,.055)",h.lineWidth=1;for(let u=0;u<=4;u++){const f=u/4*440;h.beginPath(),h.moveTo(f,0),h.lineTo(f,440),h.stroke(),h.beginPath(),h.moveTo(0,f),h.lineTo(440,f),h.stroke()}this.miniBase=c,this.miniS=440}reset(){this.resetBanners();for(const e of this.markerEls.values())e.remove();this.markerEls.clear(),Xe("killfeed").innerHTML="",this._last={tickets:{},kills:-1,score:-1,kind:null,capKey:""},this._lastReload=0,this._reloadMax=0,this.unit=null,this.crewEls=[],this.modEls=[],Xe("capture-ring").classList.remove("show"),Xe("reticle-status").textContent=""}setPlayer(e){this.unit=e,this.lockT=0,this._last.kind=e.kind,this.root.dataset.kind=e.kind;const t=la[e.kind];Xe("vp-name").textContent=e.cfg.name,Xe("vp-sub").textContent=e.cfg.role,Xe("wpn-primary").textContent=t.primary,Xe("wpn-secondary").textContent=t.secondary||"—",document.querySelector(".weapon.secondary").classList.toggle("tank-no-secondary",!t.secondary),document.querySelector(".weapon.secondary .w-key").textContent=t.secondaryKey,Xe("ammo-secondary-max").textContent=t.secondary?" / "+(this.b.player?.secondaryMax??0):"",Xe("ammo-secondary").textContent=t.secondary?String(this.b.player?.secondaryMax??0):"—",Xe("key-hints").innerHTML=t.hints.map(([r,a])=>`<span><kbd>${r}</kbd>${a}</span>`).join(""),Xe("joy-label").textContent=e.kind==="tank"||e.kind==="spaa"?"ХОД / ПОВОРОТ":e.kind==="heli"?"ПОЛЁТ / СБОК":"ТЯГА / КРЕН";const n=document.querySelector("#btn-touch-secondary b");n&&(n.textContent=t.touchSecondary),document.querySelector(".touch-right").classList.toggle("no-alt",e.kind==="tank"||e.kind==="spaa"),Xe("vp-crew").innerHTML=e.crew.map((r,a)=>`<div class="crew-chip" data-crew="${a}"><i></i><span>${r.role}</span></div>`).join(""),this.crewEls=[...document.querySelectorAll("#vp-crew .crew-chip")];const s=Object.keys(e.modules);Xe("vp-modules").innerHTML=s.map(r=>{const a=e.modules[r];return`<div class="mod-item" data-mod="${r}"><div class="mod-top"><span class="mod-name">${a.short||a.label}</span><span class="mod-val"></span></div><div class="mod-bar"><i></i></div></div>`}).join(""),this.modEls=s.map(r=>{const a=document.querySelector(`.mod-item[data-mod="${r}"]`);return{id:r,el:a,bar:a.querySelector(".mod-bar i"),val:a.querySelector(".mod-val")}}),Xe("vp-status").className="vp-status",this.resetBanners()}resetBanners(){for(const e of["hit","warn","kill"])clearTimeout(this._banner[e]),this._banner[e]=null;Xe("hit-banner").className="hit-banner",Xe("warning-banner").className="warning-banner",Xe("kill-banner").className="kill-banner",Xe("hitmarker").className="",Xe("lock-marker").classList.add("hidden"),Xe("lead-marker").classList.add("hidden")}hitBanner(e,t,n,s=3200){const r=Xe("hit-banner");r.className=`hit-banner show ${e}`,r.querySelector(".hb-title").textContent=t,r.querySelector(".hb-lines").textContent=n||"",clearTimeout(this._banner.hit),this._banner.hit=setTimeout(()=>{r.classList.remove("show")},s)}warning(e,t="warn",n=2800){const s=Xe("warning-banner");s.textContent=e,s.className=`warning-banner show ${t==="warn"?"warn":t==="good"?"good":""}`,clearTimeout(this._banner.warn),this._banner.warn=setTimeout(()=>s.classList.remove("show"),n)}killBanner(e,t="",n=3e3){const s=Xe("kill-banner");s.querySelector("b").textContent=e,s.querySelector("span").textContent=t,s.classList.add("show"),clearTimeout(this._banner.kill),this._banner.kill=setTimeout(()=>s.classList.remove("show"),n)}hitMarker(e="hit"){const t=Xe("hitmarker");t.className="",t.offsetWidth,t.className="show"+(e==="kill"?" kill":e==="nopen"?" nopen":"")}killfeed(e,t=""){const n=Xe("killfeed"),s=document.createElement("div");for(s.className="kf-row "+t,s.innerHTML=e,n.prepend(s);n.children.length>5;)n.lastElementChild.remove();setTimeout(()=>{s.classList.add("fade"),setTimeout(()=>s.remove(),750)},7e3)}frame(){const e=this.b,t=e.playerUnit,n=e.player;!t||!n||(this.updateTop(e),this.updateCompass(),this.updateMarkers(e,t,n),this.drawMinimap(e,t,n),this.updateVehicle(e,t,n),this.updateWeapons(e,t,n),this.updateReticle(e,t,n),Xe("damage-vignette").style.opacity=(n.hitFlash>0?Re(n.hitFlash,0,1)*.92:0).toFixed(2),Xe("fire-vignette").classList.toggle("on",t.fire>0))}updateTop(e){const t=Math.ceil(e.tickets.ally),n=Math.ceil(e.tickets.enemy);this._last.tickets.ally!==t&&(this._last.tickets.ally=t,Xe("tickets-ally").textContent=t,Xe("bar-ally").style.width=Re(t/Gc*100,0,100)+"%"),this._last.tickets.enemy!==n&&(this._last.tickets.enemy=n,Xe("tickets-enemy").textContent=n,Xe("bar-enemy").style.width=Re(n/Gc*100,0,100)+"%"),Gt(Xe("battle-timer"),kh(e.time));const s=Math.round(e.stats.score),r=e.stats.kills;s!==this._last.score&&(this._last.score=s,Xe("hud-score").textContent=s),r!==this._last.kills&&(this._last.kills=r,Xe("hud-kills").textContent=`${r} УНИЧТ.`);for(let a=0;a<e.caps.length;a++){const o=e.caps[a],l=this.capPills[a];l.className=`cap-pill ${o.owner?"owner-"+o.owner:""} ${o.contested?"contested":""}`,l.style.setProperty("--p",o.contested?.5:Re(o.progress,0,1).toFixed(2))}}updateCompass(){this.b.camera.getWorldDirection(this._dir);const t=(Math.atan2(this._dir.x,-this._dir.z)*180/Math.PI+360)%360,n=document.querySelector(".compass-window"),s=n.clientWidth||340,r=s/112;for(const a of this.ticks){let o=(a.deg-t+540)%360-180;if(Math.abs(o)>57){a.el.style.display!=="none"&&(a.el.style.display="none");continue}a.el.style.display==="none"&&(a.el.style.display=""),a.el.style.left=(s/2+o*r).toFixed(1)+"px",a.el.style.opacity=(1-Re((Math.abs(o)-40)/18,0,1)*.7).toFixed(2)}Gt(Xe("compass-deg"),String(Math.round(t)%360).padStart(3,"0")+"°")}project(e,t){return this._v.copy(e).project(t),{on:this._v.z>-1&&this._v.z<1&&Math.abs(this._v.x)<1.1&&Math.abs(this._v.y)<1.1,x:(this._v.x*.5+.5)*this.markersWrap.clientWidth,y:(-this._v.y*.5+.5)*this.markersWrap.clientHeight}}markerEl(e){let t=this.markerEls.get(e);return t||(t=document.createElement("div"),t.className="world-marker",t.innerHTML='<div class="wm-badge"></div><div class="wm-tgt"></div><div class="wm-cap"></div><div class="wm-dist"></div>',this.markersWrap.appendChild(t),this.markerEls.set(e,t)),t}updateMarkers(e,t,n){const s=e.camera;if(this.markersWrap.clientWidth,this.markersWrap.clientHeight,!t.alive||n.dead){for(const l of this.markerEls.values())l.style.display="none";return}const r=new Set,a=t.kind==="plane"||t.kind==="heli",o=this._v.set(t.pos.x,t.pos.y+(a?2:3),t.pos.z);for(const l of e.units){if(!l.alive||l.isPlayer)continue;const c=l.pos.x-t.pos.x,h=l.pos.y-t.pos.y,d=l.pos.z-t.pos.z,u=Math.hypot(c,h,d),f=l.kind==="plane"||l.kind==="heli",g=l.team===t.team?f?1700:1300:a?f?1700:1100:f?1100:880,x="u"+l.id;r.add(x);const m=this.markerEl(x);if(u>g){m.style.display="none";continue}const p=this.project(o.set(l.pos.x,l.pos.y+l.hitCenter+(f?2.4:2.6),l.pos.z),s);if(!p.on){m.style.display="none";continue}m.style.display="";const v=l.team!==t.team;m.className="world-marker "+(v?"enemy wm-enemy":"ally")+(v&&f?" air":"")+(n.lockTarget===l?" lock wm-lock":"");const y=m.querySelector(".wm-badge"),_=m.querySelector(".wm-tgt"),D=f?"✈":"▲";y._t!==D&&(y._t=D,y.textContent=D),y.style.display=v?"none":"",_.style.display=v?"":"none";const A=m.querySelector(".wm-dist");A.textContent=v?`${Math.round(u)} м · ${l.short}`:`${Math.round(u)} м`,A.className="wm-dist",m.style.left=p.x.toFixed(0)+"px",m.style.top=p.y.toFixed(0)+"px"}for(let l=0;l<e.caps.length;l++){const c=e.caps[l],h="c"+l;r.add(h);const d=this.markerEl(h),u=e.world.heightAt(c.x,c.z),f=this.project(o.set(c.x,u+17,c.z),s),g=Math.hypot(c.x-t.pos.x,c.z-t.pos.z);if(!f.on||g>2300){d.style.display="none";continue}d.style.display="",d.className="world-marker cap "+(c.owner||"neutral")+(c.contested?" contested":"");const x=d.querySelector(".wm-badge");x._t!==c.letter&&(x._t=c.letter,x.textContent=c.letter),x.style.display="",d.querySelector(".wm-tgt").style.display="none",d.querySelector(".wm-dist").textContent=g>950?(g/1e3).toFixed(1)+" км":Math.round(g)+" м",d.querySelector(".wm-dist").className="wm-dist",d.style.left=f.x.toFixed(0)+"px",d.style.top=f.y.toFixed(0)+"px"}for(const[l,c]of this.markerEls)!r.has(l)&&c.style.display!=="none"&&(c.style.display="none")}drawMinimap(e,t,n){const s=this.mctx,r=this.miniS,a=rn.half,o=(l,c)=>[(l/a+1)*.5*r,(c/a+1)*.5*r];if(s.clearRect(0,0,r,r),s.drawImage(this.miniBase,0,0),t.alive&&!n.dead){const[l,c]=o(t.pos.x,t.pos.z),h=t.kind==="plane"?t.yaw+n.aimYawOff:t.kind==="heli"||t.kind==="tank"||t.kind==="spaa"?n.aimYaw:t.yaw,d=Math.atan2(-Math.cos(h),-Math.sin(h)),u=t.kind==="plane"?110:150,f=s.createRadialGradient(l,c,6,l,c,u);f.addColorStop(0,"rgba(255,170,70,.34)"),f.addColorStop(1,"rgba(255,150,50,0)"),s.beginPath(),s.moveTo(l,c),s.arc(l,c,u,d-.42,d+.42),s.closePath(),s.fillStyle=f,s.fill()}for(const l of e.caps){const[c,h]=o(l.x,l.z),d=l.r/(a*2)*r,u=l.owner==="ally"?"#4aa3ff":l.owner==="enemy"?"#ff5038":"#d8d5cc";s.beginPath(),s.arc(c,h,d,0,Math.PI*2),s.fillStyle=l.owner==="ally"?"rgba(74,163,255,.16)":l.owner==="enemy"?"rgba(255,80,56,.16)":"rgba(220,215,200,.08)",s.fill(),s.lineWidth=l.contested?4:2.5,s.strokeStyle=l.contested?"#ffb03a":u,s.stroke(),s.font="600 23px Oswald, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(0,0,0,.55)",s.fillText(l.letter,c+1.5,h+2),s.fillStyle=u,s.fillText(l.letter,c,h)}for(const l of e.units){if(!l.alive)continue;const[c,h]=o(l.pos.x,l.pos.z),d=l.kind==="plane"||l.kind==="heli",u=l.isPlayer?"#ffb03a":l.team==="ally"?"#5cb2ff":"#ff5a42";l.isPlayer||(s.beginPath(),d?(s.moveTo(c,h-7),s.lineTo(c+6,h+5),s.lineTo(c-6,h+5),s.closePath()):s.arc(c,h,l.kind==="spaa"?4.2:5.2,0,Math.PI*2),s.fillStyle=u,s.fill(),s.lineWidth=1.4,s.strokeStyle="rgba(5,8,11,.85)",s.stroke(),l.kind==="spaa"&&(s.beginPath(),s.arc(c,h,7.5,0,Math.PI*2),s.strokeStyle=u,s.lineWidth=1.2,s.globalAlpha=.65,s.stroke(),s.globalAlpha=1))}if(t.alive&&!n.dead){const[l,c]=o(t.pos.x,t.pos.z),h=t.kind==="plane"?t.yaw+n.aimYawOff:t.kind==="heli"||t.kind==="tank"||t.kind==="spaa"?n.aimYaw:t.yaw,d=Math.atan2(-Math.cos(h),-Math.sin(h));s.save(),s.translate(l,c),s.rotate(d),s.beginPath(),s.moveTo(14,0),s.lineTo(-9,-8),s.lineTo(-4,0),s.lineTo(-9,8),s.closePath(),s.fillStyle="#ffb43e",s.fill(),s.lineWidth=2.2,s.strokeStyle="#1a0e02",s.stroke(),s.restore()}s.strokeStyle="rgba(255,255,255,.14)",s.lineWidth=2,s.strokeRect(1,1,r-2,r-2),Gt(Xe("mini-coords"),`X ${String(Math.round(t.pos.x)).padStart(4," ")} · Z ${String(Math.round(t.pos.z)).padStart(4," ")}`)}updateVehicle(e,t,n){const s=Math.round(Math.abs(t.speed)*3.6);Gt(Xe("vp-speed"),String(s));for(let f=0;f<this.crewEls.length;f++){const g=this.crewEls[f],x=!!t.crew[f]?.alive;g._a!==x&&(g._a=x,g.classList.toggle("dead",!x));const m=t.crew[f]?.role||"",p=g.lastElementChild;Gt(p,x?m:m+" ✝")}let r=null;for(const f of this.modEls){const g=t.modules[f.id];if(!g)continue;const x=Re(g.cond,0,100),m=g.dead||x<=0;let p="mod-item";m?p+=" dead":x<45&&(p+=" warn"),x<100&&g.repairTimer<=0&&!(m&&!g.repairable)&&(p+=" repairing"),f.el._c!==p&&(f.el._c=p,f.el.className=p),f.bar.style.width=x.toFixed(0)+"%";const v=m?g.repairable?"РЕМ":"ОТКЛ":Math.round(x)+"%";Gt(f.val,v),x<100&&g.repairable&&!r&&(r=t.modules[f.id])}const a=Xe("vp-status"),o=Xe("vp-repair");let l="vp-status show",c="";t.doomed?(c="⚠ "+(t.doomed.reason||"КРИТИЧЕСКОЕ ПОВРЕЖДЕНИЕ"),l+=" fire"):t.fire>0?(c=`🔥 ПОЖАР ${Math.ceil(t.fire)} с · F — ОГНЕТУШИТЕЛЬ (${t.fireCharges})`,l+=" fire"):t.crewReplenishTimer>0?c=`ПОПОЛНЕНИЕ ЭКИПАЖА · ${Math.ceil(t.crewReplenishTimer)} с`:r?c=`РЕМОНТ: ${r.label.toUpperCase()} · ${Math.ceil(r.cond)}%`:l="vp-status",a._c!==l&&(a._c=l,a.className=l),Gt(o,c);const h=Xe("util-fire"),d=Xe("util-crew");h&&Gt(h,String(t.fireCharges??0)),d&&Gt(d,String(Math.max(0,1-(t.crewReplenishUsed||0))));const u=document.querySelector("#btn-touch-secondary span");u&&Gt(u,String(n.secondaryAmmo??0))}updateWeapons(e,t,n){Gt(Xe("ammo-primary"),String(n.ammo)),Xe("ammo-primary").classList.toggle("low",n.ammo<=n.ammoMax*.2),la[t.kind].secondary&&(Gt(Xe("ammo-secondary"),String(n.secondaryAmmo)),Xe("ammo-secondary").classList.toggle("low",n.secondaryAmmo<=Math.max(1,n.secondaryMax*.2)))}updateReticle(e,t,n){const s=e.aim;Gt(Xe("reticle-dist"),s?`${Math.round(s.dist)} М`:"— М");let r="БОПС";t.kind==="tank"?r=n.zoomed?"ОПТИКА ×2.8 · БОПС":"БОПС":t.kind==="spaa"?r=n.zoomed?"ОПТИКА ×2.4 · 30-ММ":"30-ММ · РЛС":t.kind==="heli"?r=n.accelerating?"ФОРСАЖ · 30-ММ":"30-ММ · НАР":t.kind==="plane"&&(r=n.accelerating?"ФОРСАЖ · 30-ММ":"30-ММ · РС"),Gt(Xe("reticle-mode"),r);const a=Xe("reload-ring");n.reload>.001?(n.reload>this._lastReload&&(this._reloadMax=n.reload),this._lastReload=n.reload,a.style.opacity="1",a.style.strokeDashoffset=(Zx*Re(n.reload/Math.max(.12,this._reloadMax||n.reload),0,1)).toFixed(1)):(a.style.opacity="0",this._lastReload=0);let o="";t.alive&&!n.dead&&(t.kind==="tank"||t.kind==="spaa"?!t.modOk("gun")||!t.modOk("breech")?o="ОРУДИЕ ПОВРЕЖДЕНО":n.align?n.reload>.01?o=`ПЕРЕЗАРЯДКА ${n.reload.toFixed(1)} С`:t.kind==="spaa"&&(o=n.lockTarget?`ЦЕЛЬ: ${n.lockTarget.short.toUpperCase()}`:"РЛС: ПОИСК ЦЕЛИ"):o="СВЕДЕНИЕ БАШНИ":o=`ВЫСОТА ${Math.max(0,Math.round(t.pos.y-e.world.heightAt(t.pos.x,t.pos.z)))} М · ${Math.round(t.speed*3.6)} КМ/Ч`+(t.kind==="plane"?` · ТЯГА ${Math.round(n.throttle*100)}%`:"")),Gt(Xe("reticle-status"),o);const l=Xe("lock-marker"),c=n.lockTarget;if(t.kind==="spaa"&&c&&c.alive&&t.alive&&!n.dead){const u=this.project(this._v.set(c.pos.x,c.pos.y+c.hitCenter,c.pos.z),e.camera);if(u.on){l.classList.remove("hidden"),l.style.left=u.x.toFixed(0)+"px",l.style.top=u.y.toFixed(0)+"px";const f=n.lockT>.65;l.classList.toggle("locked",f);const g=Math.hypot(c.pos.x-t.pos.x,c.pos.y-t.pos.y,c.pos.z-t.pos.z);l.querySelector("span").textContent=`${f?"ЗАХВАТ":"СОПРОВОЖДЕНИЕ"} · ${c.short} · ${Math.round(g)} М`}else l.classList.add("hidden")}else l.classList.add("hidden");const h=Xe("capture-ring");let d=null;if(t.alive&&!n.dead&&(t.kind==="tank"||t.kind==="spaa")){for(const u of e.caps)if(Math.hypot(t.pos.x-u.x,t.pos.z-u.z)<=u.r){d=u;break}}if(d){h.classList.add("show"),Gt(Xe("capture-letter"),d.letter),Xe("capture-fg").style.strokeDashoffset=(Jx*(1-Re(d.progress,0,1))).toFixed(1);let u="ЗАХВАТ";d.contested?u="СПОРНЫЙ СЕКТОР":d.owner===t.team?u="СЕКТОР ПОД КОНТРОЛЕМ":d.owner&&(u="ПОДАВЛЕНИЕ ПРОТИВНИКА"),Gt(Xe("capture-text"),u+` · ${d.short.toUpperCase()}`)}else h.classList.remove("show")}}const Ie=i=>document.getElementById(i),va=["tank","spaa","heli","plane"],Ws=()=>new Promise(i=>requestAnimationFrame(()=>i())),Qx=i=>new Promise(e=>setTimeout(e,i)),$h="iron-front-profile-v1",Kh="iron-front-muted",G={mode:"boot",paused:!1,ended:!1,selectedKind:"tank",respawnKind:"tank",playerDead:!1,activeKind:"tank",helpFromBattle:!1,internalUnlock:!1,respawnTimer:null,endTimer:null,endShown:!1,hangarAngle:2.46,hangarElev:.19,hangarZoom:1,lastInteract:-10,dragId:null,dragX:0,dragY:0,hangarPos:new F,hangarPlatformY:0,time:0,showcase:null,profile:{battles:0,wins:0,kills:0,score:0,best:0}};let Bt,_i,Kt,ea,ca,ce,xt,It,wn,Xs,Ys,qr,qs,$s;const nn=Ie("viewport"),Hi=window.matchMedia&&matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0;function Ci(i,e){const t=Ie("loader-fill");if(t&&(t.style.width=Re(i,0,100)+"%"),e){const n=document.querySelector(".loader-sub");n&&(n.textContent=e)}}function e_(){try{const i=JSON.parse(localStorage.getItem($h)||"null");i&&typeof i=="object"&&Object.assign(G.profile,i)}catch{}}function t_(){try{localStorage.setItem($h,JSON.stringify(G.profile))}catch{}}function Sl(){const i=G.profile;Ie("profile-line").textContent=`Боёв: ${i.battles} · Побед: ${i.wins}`+(i.kills?` · Фрагов: ${i.kills}`:"")}function Zh(){const i=Ie("btn-sound");i&&(i.classList.toggle("off",xt.muted),i.title=xt.muted?"Звук выключен":"Звук включён")}async function n_(){e_(),Sl();try{Ci(8,"ИНИЦИАЛИЗАЦИЯ ДВИЖКА"),await Ws(),Bt=new Xg({canvas:nn,antialias:!0,powerPreference:"high-performance",stencil:!1}),Bt.setPixelRatio(Math.min(window.devicePixelRatio||1,Hi?1.5:2)),Bt.setSize(window.innerWidth,window.innerHeight,!1),Bt.shadowMap.enabled=!0,Bt.shadowMap.type=qc,Bt.toneMapping=Kc,Bt.toneMappingExposure=1.06,Bt.outputColorSpace=ln,_i=new pu,Kt=new mn(38,window.innerWidth/window.innerHeight,.2,9500),Kt.position.set(40,20,510),Ci(24,"ГЕНЕРАЦИЯ РЕЛЬЕФА ДОЛИНЫ"),await Ws(),ea=rx(),Ci(48,"СБОРКА ЛАНДШАФТА И УКРЕПРАЙОНОВ"),await Ws(),ca=ux(_i,ea),Ci(72,"РАЗМЕЩЕНИЕ ТЕХНИКИ И ЭКИПАЖЕЙ"),await Ws(),i_(),xt=new Kx,xt.muted=localStorage.getItem(Kh)==="1",ce=new Xx(Bt,_i,Kt,ca,xt,d_),It=new jx(ce,ea),r_(),Zh(),Ci(92,"КАЛИБРОВКА ПРИЦЕЛОВ"),await Ws(),window.addEventListener("resize",Wc),u_(),p_(),Wc(),da(!0),Ci(100,"АНГАР ГОТОВ К БОЮ"),await Qx(280),Ie("loader").classList.add("done"),requestAnimationFrame(td)}catch(i){console.error("Boot failure",i);const e=document.querySelector(".loader-sub");e&&(e.textContent="ОШИБКА ЗАПУСКА: "+(i?.message||i)),Ci(100)}}function i_(){wn=new Et,_i.add(wn);const i=Ve.ally.x,e=Ve.ally.z,t=ea.heightAt(i,e)+.31;G.hangarPos.set(i,t+.2,e),G.hangarPlatformY=t+.2;const n=new Ht({color:1186077,roughness:.36,metalness:.72});Xs=new bt(new cn(7.3,7.7,.2,72,1,!1),n),Xs.position.set(i,t+.1,e),Xs.receiveShadow=!0,Xs.castShadow=!1,wn.add(Xs);const s=new bt(new cn(5.9,6.1,.06,64),new Ht({color:1844521,roughness:.5,metalness:.55}));s.position.set(i,t+.215,e),s.receiveShadow=!0,wn.add(s),Ys=new bt(new oa(6.55,.045,6,128),new ni({color:16738842,toneMapped:!1})),Ys.rotation.x=Math.PI/2,Ys.position.set(i,t+.225,e),wn.add(Ys),qr=new bt(new oa(7,.075,6,128),new Ht({color:6911356,roughness:.35,metalness:.85})),qr.rotation.x=Math.PI/2,qr.position.set(i,t+.215,e),wn.add(qr);const r=new ni({color:10134698,toneMapped:!1});for(let a=0;a<24;a++){const o=a/24*Math.PI*2,l=a%6===0,c=new bt(new yi(l?.11:.06,.025,l?.72:.36),l?Ys.material:r);c.position.set(i+Math.cos(o)*(s.geometry.parameters.radiusTop-.45),t+.25,e+Math.sin(o)*(s.geometry.parameters.radiusTop-.45)),c.rotation.y=-o+Math.PI/2,wn.add(c)}qs=new lc(16757623,620,90,.64,.85,1.3),qs.position.set(i-7,t+14,e-9),qs.target.position.set(i,t+2,e),$s=new lc(7320831,380,80,.62,.9,1.35),$s.position.set(i+9,t+10,e+7),$s.target.position.set(i,t+2,e),wn.add(qs,qs.target,$s,$s.target)}function Jh(i){G.showcase&&wn.remove(G.showcase);const e=Vh(i,"ally");e.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.frustumCulled=!1)}),e.rotation.order="YXZ",e.rotation.set(0,0,0),e.position.copy(G.hangarPos),wn.add(e),G.showcase=e}function s_(i){const e=G.selectedKind,t=G.hangarPos;G.time-G.lastInteract>4.5&&G.dragId===null&&(G.hangarAngle+=i*.11);const n=(e==="plane"?18.6:e==="heli"?16.6:14.6)*G.hangarZoom,s=G.hangarAngle,r=G.hangarElev,a=t.y+(e==="plane"?2.2:e==="heli"?2.5:2);Kt.position.set(t.x+Math.sin(s)*Math.cos(r)*n,a+Math.sin(r)*n,t.z+Math.cos(s)*Math.cos(r)*n);const o=new F(t.x,a,t.z);if(!Hi&&window.innerWidth>=900){const l=new F().subVectors(o,Kt.position).normalize(),c=new F().crossVectors(l,new F(0,1,0)).normalize();o.addScaledVector(c,-(e==="plane"?2.2:2.5)*Math.min(1,window.innerWidth/1440))}Kt.up.set(0,1,0),Kt.lookAt(o),Math.abs(Kt.fov-38)>.01&&(Kt.fov=38,Kt.updateProjectionMatrix())}function jh(i){G.time+=i;const e=G.selectedKind,t=G.showcase;if(t){if(e==="tank"||e==="spaa")t.position.copy(G.hangarPos),t.rotation.set(0,0,0),jo(t,G.hangarPos,0,0,i,()=>G.hangarPlatformY);else{const n=G.time,s=e==="heli"?.9+Math.sin(n*1.1)*.25:2.4+Math.sin(n*.9)*.28;t.position.set(G.hangarPos.x,G.hangarPos.y+s,G.hangarPos.z),t.rotation.set(e==="heli"?.02+Math.sin(n*.8)*.018:.015,0,e==="heli"?Math.sin(n*.7)*.025:-.07),Qr(t,e,i,.35+Math.sin(n*.5)*.08)}ca.update(i,G.time,null),s_(i)}}function r_(){document.querySelectorAll(".vcard").forEach(i=>{i.addEventListener("click",()=>{xt.ensure(),xt.ui(),wl(i.dataset.id)})})}function wl(i){!As[i]||i===G.selectedKind||(G.selectedKind=i,Qh(),Jh(i),G.lastInteract=G.time)}function Qh(){const i=G.selectedKind,e=As[i],t=va.indexOf(i)+1;Ie("veh-index").textContent=`МАШИНА 0${t} / 04`,Ie("veh-class").textContent=e.cls;const n=e.name.indexOf(" ");Ie("veh-title").innerHTML=n>0?`${e.name.slice(0,n)}<br><em>${e.name.slice(n+1)}</em>`:e.name,Ie("veh-desc").textContent=e.desc,Ie("veh-note").textContent=e.hpNote;for(const s of["fire","armor","speed","aa"]){const r=document.querySelector(`#veh-stats i[data-k="${s}"]`),a=document.querySelector(`#veh-stats span[data-v="${s}"]`);r&&(r.style.width="0%",requestAnimationFrame(()=>{r.style.width=(e.stats[s]??0)+"%"})),a&&(a.textContent=e.stats[s]??"—")}Ie("veh-loadout").innerHTML=e.weapons.map(s=>`<span>${s}</span>`).join(""),document.querySelectorAll(".vcard").forEach(s=>s.classList.toggle("selected",s.dataset.id===i))}function bl(){for(const i of["pause-modal","help-modal","respawn-modal","end-modal"])Ie(i).classList.add("hidden")}function Gn(){ce&&(ce.input.keys.clear(),ce.input.primary=!1,ce.input.firePulse=!1,ce.input.rmbHeld=!1,ce.input.secondaryPressed=!1,ce.input.joyX=0,ce.input.joyY=0,ce.input.touchUp=!1,ce.input.touchDown=!1,ce.input.touchFire=!1,ce.input.mouseDX=0,ce.input.mouseDY=0,ce.input.touchDX=0,ce.input.touchDY=0,Ie("joy-knob").style.transform="translate(0px, 0px)",document.querySelectorAll(".tbtn.active").forEach(i=>i.classList.remove("active")))}function ya(){if(!(Hi||!nn.requestPointerLock))try{const i=nn.requestPointerLock();i&&i.catch&&i.catch(()=>{})}catch{}}function Vi(){if(document.pointerLockElement===nn){G.internalUnlock=!0;try{document.exitPointerLock()}catch{}}ce&&(ce.input.primary=!1,ce.input.rmbHeld=!1)}function ha(i){if(!ce)return;const e=i||G.selectedKind;As[e]&&(clearTimeout(G.respawnTimer),clearTimeout(G.endTimer),G.respawnTimer=G.endTimer=null,G.paused=!1,G.ended=!1,G.playerDead=!1,G.endShown=!1,G.activeKind=e,G.selectedKind=e,bl(),xt.ensure(),xt.ui(),Ie("hangar").classList.add("hidden"),Ie("hud").classList.remove("hidden"),wn.visible=!1,ce.unitsGroup.visible=!0,ce.fxGroup.visible=!0,Gn(),It.reset(),ce.reset(),ce.input.zoomToggle=!1,ce.player=null,G.mode="battle",El(e),ya())}function El(i){Gn(),ce.input.zoomToggle=!1,ce.input.zoomTarget=!1,Ie("btn-touch-zoom").classList.remove("active"),ce.spawnPlayer(i),It.setPlayer(ce.playerUnit)}function da(i=!1){clearTimeout(G.respawnTimer),clearTimeout(G.endTimer),G.respawnTimer=G.endTimer=null,G.mode="hangar",G.paused=!1,G.playerDead=!1,G.ended=!1,G.endShown=!1,bl(),Vi(),Gn(),xt.stopEngine(),Ie("hud").classList.add("hidden"),Ie("hangar").classList.remove("hidden"),Ie("loader").classList.add("done"),ce.unitsGroup.visible=!1,ce.fxGroup.visible=!1,wn.visible=!0,G.hangarAngle=2.46,G.hangarElev=.19,G.hangarZoom=1,G.lastInteract=G.time,Sl(),Qh(),Jh(G.selectedKind),i||xt.ui()}function fi(i){G.mode!=="battle"||G.ended||i&&G.playerDead||(i?(G.paused=!0,a_(),Ie("pause-modal").classList.remove("hidden"),Gn(),Vi()):(G.paused=!1,Ie("pause-modal").classList.add("hidden"),Gn(),Hi||ya()))}function a_(){const i=ce.playerStats(),e=i.accuracy??0;Ie("pause-stats").innerHTML=[[i.kills,"УНИЧТОЖЕНО"],[Math.round(i.score),"ОЧКОВ"],[e+"%","ТОЧНОСТЬ"],[i.caps,"СЕКТОРОВ"]].map(([n,s])=>`<div class="ps-item"><b>${n}</b><span>${s}</span></div>`).join("");const t=ce.playerUnit?.kind||G.selectedKind;Ie("pause-controls").innerHTML=la[t].pause.map(([n,s])=>`<div class="ctrl-row"><kbd>${n}</kbd><span>${s}</span></div>`).join("")}function el(){const i=G.mode==="hangar"?G.selectedKind:ce?.playerUnit?.kind||G.selectedKind;if(G.mode==="battle"){if(G.playerDead||G.ended)return;G.paused=!0,G.helpFromBattle=!0,Gn(),Vi(),Ie("pause-modal").classList.add("hidden")}Ie("help-grid").innerHTML=o_(i),Ie("help-modal").classList.remove("hidden")}function ua(){Ie("help-modal").classList.contains("hidden")||(Ie("help-modal").classList.add("hidden"),G.helpFromBattle&&G.mode==="battle"&&!G.playerDead&&!G.ended&&(G.helpFromBattle=!1,G.paused=!1),G.helpFromBattle=!1)}function o_(i){const e={tank:"ic-tank",spaa:"ic-spaa",heli:"ic-heli",plane:"ic-plane"},t={tank:"Т-72 «Витязь» · основной танк",spaa:"ЗСУ «Шквал» · ПВО",heli:"Ми-24 «Крокодил» · вертолёт",plane:"Су-25 «Грач» · штурмовик"};let n=va.map(s=>`<div class="help-block"${s===i?' style="border-color:rgba(255,106,26,.55);border-top-color:#ff6a1a"':""}><h3><svg><use href="#${e[s]}"/></svg>${t[s]}</h3><div class="ctrl-list">${la[s].pause.map(([r,a])=>`<div class="ctrl-row"><kbd>${r}</kbd><span>${a}</span></div>`).join("")}</div></div>`).join("");return n+='<div class="help-block wide"><h3>РЕАЛИСТИЧНАЯ МОДЕЛЬ ПОВРЕЖДЕНИЙ</h3><div class="ctrl-list"><div class="ctrl-row"><span>У техники нет полосы здоровья. Броня считается по зонам: лоб, борт, корма, башня и верхняя проекция имеют разную толщину, а угол встречи увеличивает приведённую броню.</span></div><div class="ctrl-row"><span>Пробитие повреждает модули и экипаж: двигатель, трансмиссия, гусеницы, орудие, затвор, привод башни, боекомплект, топливные баки, оптика, РЛС, винты и крылья. Потеря экипажа, детонация БК или разрушение ключевых узлов уничтожают машину.</span></div></div></div>',n}function l_(i,e){if(G.mode!=="battle"||ce.ended||G.ended)return;G.paused=!0,Gn(),Vi(),Ie("respawn-reason").textContent=(i||"Машина уничтожена").toUpperCase();const t=e?.killerName?`<b>${e.killerName}</b> · ${e.weapon||"—"}`:"Потеря машины";Ie("respawn-killer").innerHTML=`Уничтожен: ${t} · Выберите машину для нового выезда`,G.respawnKind=As[G.respawnKind]?G.respawnKind:G.activeKind,c_(),Ie("respawn-modal").classList.remove("hidden")}function c_(){const i={tank:["ОБТ · 125-ММ","БОПС · 22 выстр.","Экипаж 4","Тяжёлая броня"],spaa:["ПВО · 30-ММ + ЗУР","900 выстр. · 6 ЗУР","Экипаж 4","РЛС-захват"],heli:["ВЕРТОЛЁТ · НАР","30-ММ · 20 НАР","Экипаж 2","Манёвренный"],plane:["ШТУРМОВИК · РС","30-ММ · 16 РС","Пилот 1","Форсаж"]},e={tank:"ic-tank",spaa:"ic-spaa",heli:"ic-heli",plane:"ic-plane"};Ie("respawn-cards").innerHTML=va.map((t,n)=>{const s=As[t];return`<button class="rcard${t===G.respawnKind?" selected":""}" data-kind="${t}"><div class="rc-top"><svg><use href="#${e[t]}"/></svg><span class="rc-idx">0${n+1}</span></div><div><div class="rc-role">${s.role}</div><div class="rc-name">${s.name}</div></div><div class="rc-desc">${s.desc}</div><div class="rc-meta">${i[t].map(r=>`<span>${r}</span>`).join("")}</div></button>`}).join(""),document.querySelectorAll("#respawn-cards .rcard").forEach(t=>{t.addEventListener("click",()=>{G.respawnKind=t.dataset.kind,document.querySelectorAll("#respawn-cards .rcard").forEach(n=>n.classList.toggle("selected",n===t)),xt.ensure(),xt.ui()})})}function h_(){if(G.mode!=="battle"||ce.ended)return;const i=G.respawnKind;Ie("respawn-modal").classList.add("hidden"),G.paused=!1,G.playerDead=!1,xt.ensure(),xt.ui(),El(i),ya()}function ed(i,e){G.endShown=!0,G.ended=!0,G.playerDead=!0,G.paused=!0,Gn(),Vi(),bl();const t=document.querySelector("#end-modal .end-card");t.classList.remove("victory","defeat"),t.classList.add(i==="victory"?"victory":"defeat"),Ie("end-title").textContent=i==="victory"?"ПОБЕДА":"ПОРАЖЕНИЕ",Ie("end-sub").textContent=i==="victory"?"Секторы удержаны. Противник исчерпал резервы.":"Подкрепления исчерпаны. Противник удержал инициативу.",Ie("end-eyebrow").innerHTML="<i></i><span>ИТОГИ СРАЖЕНИЯ · ДОЛИНА ТИГРА</span>";const n=e.shots?Math.round(e.hits/Math.max(1,e.shots)*100):0,s=[[e.kills,"УНИЧТОЖЕНО ТЕХНИКИ"],[Math.round(e.score),"ОЧКОВ ЗА БОЙ"],[n+"%","ТОЧНОСТЬ ОГНЯ"],[e.caps,"СЕКТОРОВ ЗАХВАЧЕНО"],[kh(ce.time),"ДЛИТЕЛЬНОСТЬ БОЯ"],[e.deaths,"ПОТЕРЬ ТЕХНИКИ"]];Ie("end-stats").innerHTML=s.map(([r,a])=>`<div class="es-item"><b>${r}</b><span>${a}</span></div>`).join(""),Ie("end-modal").classList.remove("hidden")}const d_={onFrame(){It.frame()},onMessage(i,e){It.warning(i,e==="warn"?"warn":"",3400)},onPlayerSpawn(i){G.playerDead=!1,It.setPlayer(i)},onHit(i,e,t,n,s){let r="pen",a="ПРОБИТИЕ";i.type==="ricochet"?(r="ricochet",a="РИКОШЕТ"):i.type==="nonpen"?(r="nonpen",a="БРОНЯ НЕ ПРОБИТА"):i.type==="splash"?(r="splash",a="ОСКОЛОЧНОЕ ВОЗДЕЙСТВИЕ"):(i.critical||i.ammo||i.fire)&&(a="КРИТИЧЕСКОЕ ПРОБИТИЕ");const o=s?`${a} · ${e.short}`:`${a} · ${e.short}`,l=[];i.text&&l.push(i.text),l.push(`${t.weapon} · дистанция ${Math.round(ce.playerUnit.pos.distanceTo(e.pos))} м`),It.hitBanner(r,o,l.join(`
`),3200),It.hitMarker(i.type==="penetrated"?"hit":"nopen")},onCritical(){},onPlayerHit(i,e){let t="ВХОДЯЩЕЕ ПОВРЕЖДЕНИЕ",n="incoming";i.type==="ricochet"?(t="РИКОШЕТ",n="incoming ricochet"):i.type==="nonpen"?(t="БРОНЯ ВЫДЕРЖАЛА",n="incoming nonpen"):i.type==="penetrated"?(t="ВХОДЯЩЕЕ ПРОБИТИЕ",n="incoming pen"):i.type==="splash"&&(t="ОСКОЛОЧНОЕ ПОВРЕЖДЕНИЕ",n="incoming splash"),It.hitBanner(n,t,[i.text||"",e?.weapon||""].filter(Boolean).join(`
`),2900)},onPlayerDamageMsg(i,e){It.warning(i,e==="warn"||e==="fire"?"warn":e==="good"?"good":"",3200)},onKill(i){const e=i.killerName||"Неизвестно",t=i.victimName||"—",n=i.weapon||"—",s=i.killerIsPlayer?"you":i.victimIsPlayer?"enemy":i.killerTeam==="ally"?"ally":"enemy";It.killfeed(`<b>${e}</b><em>${n}</em>${t}`,s),i.playerKill&&(It.killBanner("ЦЕЛЬ УНИЧТОЖЕНА",`${t} · ${n} · +${i.reward} очков`),It.hitMarker("kill"),setTimeout(()=>{G.mode==="battle"&&!ce.ended&&It.warning(`${t} УНИЧТОЖЕН · +${i.reward} ОЧКОВ`,"good",2600)},350))},onPlayerDeath(i,e){G.playerDead=!0,G.paused=!1,Gn(),Vi(),xt.stopEngine(),It.warning("МАШИНА УНИЧТОЖЕНА · "+(i||"ПОТЕРЯ ТЕХНИКИ").toUpperCase(),"warn",1700),clearTimeout(G.respawnTimer),G.respawnTimer=setTimeout(()=>{G.mode==="battle"&&!ce.ended&&!G.ended&&l_(i,e)},1500)},onCapture(i,e,t,n){if(n==="captured"){const s=e==="ally";It.warning(`СЕКТОР ${i.letter} ${i.short.toUpperCase()} · ${s?"ЗАХВАЧЕН СОЮЗНИКАМИ":"ЗАХВАЧЕН ПРОТИВНИКОМ"}`,s?"good":"warn",3600),It.killfeed(`<b>${s?"СОЮЗНИКИ":"ПРОТИВНИК"}</b><em>ЗАХВАТ</em>Сектор ${i.letter} · ${i.short}`,s?"ally":"enemy")}else n==="neutralized"&&It.warning(`СЕКТОР ${i.letter} ${i.short.toUpperCase()} · НЕЙТРАЛИЗОВАН`,e==="ally"?"good":"warn",3200)},onBattleEnd(i,e){G.ended=!0,G.playerDead=!0,G.paused=!0,clearTimeout(G.respawnTimer),clearTimeout(G.endTimer),Ie("respawn-modal").classList.add("hidden"),Gn(),Vi(),xt.stopEngine();const t=G.profile;t.battles++,t.wins+=i==="victory"?1:0,t.kills+=e.kills,t.score+=Math.round(e.score),t.best=Math.max(t.best||0,Math.round(e.score)),t_(),Sl(),It.updateTop(ce),G.endTimer=setTimeout(()=>{G.mode==="battle"&&ed(i,e)},1400)}};function on(){return G.mode==="battle"&&!G.paused&&!G.playerDead&&ce&&!ce.ended&&!G.ended}function fa(){!ce||!ce.player||ce.playerUnit?.kind!=="tank"&&ce.playerUnit?.kind!=="spaa"||(ce.input.zoomToggle=!ce.input.zoomToggle,Ie("btn-touch-zoom").classList.toggle("active",ce.input.zoomToggle))}function u_(){Hi&&document.body.classList.add("touch"),window.addEventListener("touchstart",()=>{document.body.classList.contains("touch")||document.body.classList.add("touch")},{passive:!0,once:!0});const i=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"]);window.addEventListener("keydown",t=>{if(t.code==="Escape"){if(!Ie("help-modal").classList.contains("hidden")){ua(),t.preventDefault();return}if(G.mode==="hangar")return;if(!Ie("pause-modal").classList.contains("hidden")){fi(!1),t.preventDefault();return}on()&&(fi(!0),t.preventDefault());return}if(Ie("help-modal").classList.contains("hidden")){if(G.mode==="hangar"){const n=["Digit1","Digit2","Digit3","Digit4"].indexOf(t.code);n>=0?(xt.ensure(),xt.ui(),wl(va[n])):t.code==="Enter"&&(xt.ensure(),ha(G.selectedKind));return}if(G.mode==="battle"){if(t.code==="KeyP"&&!t.repeat&&!G.playerDead&&!G.ended){fi(Ie("pause-modal").classList.contains("hidden")),t.preventDefault();return}if(on()&&(i.has(t.code)&&t.preventDefault(),!t.repeat)){if(t.code==="KeyF"){ce.useFireExtinguisher();return}if(t.code==="KeyH"){ce.useCrewReplenish();return}if(t.code==="KeyQ"){fa();return}ce.input.keys.add(t.code)}}}}),window.addEventListener("keyup",t=>{ce&&ce.input.keys.delete(t.code)}),window.addEventListener("blur",()=>{ce&&(ce.input.keys.clear(),ce.input.primary=!1,ce.input.rmbHeld=!1)}),nn.addEventListener("contextmenu",t=>t.preventDefault()),nn.addEventListener("mousedown",t=>{if(!(G.mode!=="battle"||G.playerDead||G.ended)){if(t.button===0){if(!on())return;xt.ensure(),ce.input.primary=!0,ce.input.firePulse=!0,!Hi&&document.pointerLockElement!==nn&&ya()}else if(t.button===2){if(!on())return;ce.input.rmbHeld=!0;const n=ce.playerUnit?.kind;(n==="spaa"||n==="heli"||n==="plane")&&(ce.input.secondaryPressed=!0)}}}),window.addEventListener("mouseup",t=>{ce&&(t.button===0&&(ce.input.primary=!1,ce.input.touchFire=!1),t.button===2&&(ce.input.rmbHeld=!1))}),window.addEventListener("mousemove",t=>{!ce||G.mode!=="battle"||!on()||document.pointerLockElement===nn&&(ce.input.mouseDX+=Re(t.movementX||0,-240,240),ce.input.mouseDY+=Re(t.movementY||0,-240,240))}),window.addEventListener("wheel",t=>{if(G.mode==="battle"&&on()){const n=ce.playerUnit?.kind;(n==="tank"||n==="spaa")&&(t.preventDefault(),fa())}else G.mode==="hangar"&&(t.preventDefault(),G.hangarZoom=Re(G.hangarZoom+Math.sign(t.deltaY)*.06,.78,1.3),G.lastInteract=G.time)},{passive:!1}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===nn){G.internalUnlock=!1;return}ce&&(ce.input.primary=!1,ce.input.rmbHeld=!1,ce.input.keys.clear()),G.mode==="battle"&&!G.paused&&!G.playerDead&&!ce.ended&&!G.ended&&!G.internalUnlock&&fi(!0),G.internalUnlock=!1}),nn.addEventListener("pointerdown",t=>{if(G.mode==="hangar"){G.dragId=t.pointerId,G.dragX=t.clientX,G.dragY=t.clientY,G.lastInteract=G.time;try{nn.setPointerCapture(t.pointerId)}catch{}}}),nn.addEventListener("pointermove",t=>{if(G.mode!=="hangar"||G.dragId!==t.pointerId)return;const n=t.clientX-G.dragX,s=t.clientY-G.dragY;G.dragX=t.clientX,G.dragY=t.clientY,G.lastInteract=G.time,G.hangarAngle-=n*.0062,G.hangarElev=Re(G.hangarElev+s*.0022,.06,.42)});const e=t=>{G.dragId===t.pointerId&&(G.dragId=null,G.lastInteract=G.time)};nn.addEventListener("pointerup",e),nn.addEventListener("pointercancel",e),f_()}function f_(){const i=Ie("touch-look"),e=Ie("joystick"),t=Ie("joy-knob");let n=null,s=0,r=0,a=null;const o=(u,f,g,x)=>u&&u.addEventListener(f,g,x);o(i,"pointerdown",u=>{if(on()){n=u.pointerId,s=u.clientX,r=u.clientY;try{i.setPointerCapture(u.pointerId)}catch{}u.preventDefault()}}),o(i,"pointermove",u=>{if(n!==u.pointerId||!on())return;const f=u.clientX-s,g=u.clientY-r;s=u.clientX,r=u.clientY,ce.input.touchDX+=Re(f*1.35,-120,120),ce.input.touchDY+=Re(g*1.35,-120,120),u.preventDefault()});const l=u=>{n===u.pointerId&&(n=null)};o(i,"pointerup",l),o(i,"pointercancel",l);const c=u=>{const f=e.getBoundingClientRect(),g=f.left+f.width/2,x=f.top+f.height/2;let m=u.clientX-g,p=u.clientY-x;const v=f.width*.34,y=Math.hypot(m,p);y>v&&(m*=v/y,p*=v/y),t.style.transform=`translate(${m.toFixed(1)}px, ${p.toFixed(1)}px)`,ce&&(ce.input.joyX=Re(m/v,-1,1),ce.input.joyY=Re(-p/v,-1,1))};o(e,"pointerdown",u=>{if(on()){a=u.pointerId;try{e.setPointerCapture(u.pointerId)}catch{}c(u),u.preventDefault(),u.stopPropagation()}}),o(e,"pointermove",u=>{a===u.pointerId&&on()&&(c(u),u.preventDefault())});const h=u=>{a===u.pointerId&&(a=null,ce&&(ce.input.joyX=0,ce.input.joyY=0),t.style.transform="translate(0px, 0px)")};o(e,"pointerup",h),o(e,"pointercancel",h);const d=(u,f,g)=>{const x=Ie(u);if(!x)return;o(x,"pointerdown",p=>{if(on()){p.preventDefault(),p.stopPropagation(),xt.ensure();try{x.setPointerCapture(p.pointerId)}catch{}x.classList.add("active"),f(p)}});const m=p=>{x.classList.remove("active"),g&&g(p)};o(x,"pointerup",m),o(x,"pointercancel",m),o(x,"lostpointercapture",m)};d("btn-touch-fire",()=>{ce.input.primary=!0,ce.input.firePulse=!0,ce.input.touchFire=!0},()=>{ce.input.primary=!1,ce.input.touchFire=!1}),d("btn-touch-secondary",()=>{ce.input.secondaryPressed=!0}),d("btn-touch-alt-up",()=>{ce.input.touchUp=!0},()=>{ce.input.touchUp=!1}),d("btn-touch-alt-down",()=>{ce.input.touchDown=!0},()=>{ce.input.touchDown=!1}),o(Ie("btn-touch-zoom"),"pointerdown",u=>{on()&&(u.preventDefault(),u.stopPropagation(),fa())}),o(Ie("btn-touch-fire-ext"),"pointerdown",u=>{on()&&(u.preventDefault(),u.stopPropagation(),ce.useFireExtinguisher())}),o(Ie("btn-touch-crew"),"pointerdown",u=>{on()&&(u.preventDefault(),u.stopPropagation(),ce.useCrewReplenish())})}function p_(){Ie("btn-battle").addEventListener("click",()=>ha(G.selectedKind)),Ie("btn-sound").addEventListener("click",()=>{xt.ensure(),xt.setMuted(!xt.muted);try{localStorage.setItem(Kh,xt.muted?"1":"0")}catch{}Zh(),xt.muted||xt.ui()}),Ie("btn-help").addEventListener("click",()=>{xt.ensure(),xt.ui(),el()}),Ie("btn-hud-help").addEventListener("click",()=>{el()}),Ie("btn-help-close").addEventListener("click",ua),Ie("help-modal").addEventListener("click",i=>{i.target===Ie("help-modal")&&ua()}),Ie("btn-pause").addEventListener("click",()=>{xt.ui(),fi(!0)}),Ie("btn-resume").addEventListener("click",()=>{xt.ui(),fi(!1)}),Ie("btn-pause-hangar").addEventListener("click",()=>{da()}),Ie("pause-modal").addEventListener("click",i=>{i.target===Ie("pause-modal")&&fi(!1)}),Ie("btn-respawn").addEventListener("click",h_),Ie("btn-end-hangar").addEventListener("click",()=>da()),Ie("btn-end-again").addEventListener("click",()=>ha(G.selectedKind))}function Wc(){if(!Bt)return;const i=window.innerWidth,e=window.innerHeight;Bt.setPixelRatio(Math.min(window.devicePixelRatio||1,Hi?1.5:2)),Bt.setSize(i,e,!1),Kt.aspect=i/e,Kt.updateProjectionMatrix()}let Xc=0;function td(i){if(requestAnimationFrame(td),!Bt)return;const e=Math.min(.05,Math.max(.001,(i-Xc)/1e3||.016));Xc=i,nn.style.cursor=G.mode==="hangar"?G.dragId!==null?"grabbing":"grab":"none",G.mode==="hangar"?jh(e):G.mode==="battle"&&(G.paused||ce.update(e)),Bt.render(_i,Kt)}n_();window.__ironFront={state:G,get battle(){return ce},get world(){return ca},get camera(){return Kt},get scene(){return _i},get hud(){return It},get renderer(){return Bt},startBattle:ha,toHangar:da,selectHangarKind:wl,setPaused:fi,openHelp:el,closeHelp:ua,showEnd:ed,spawnPlayerNow:El,toggleZoom:fa,renderNow(){Bt&&Bt.render(_i,Kt)},step(i=1,e=1/60,t=!1){for(let n=0;n<i;n++)G.mode==="battle"&&!G.paused&&ce&&!ce.ended?ce.update(e):G.mode==="hangar"&&jh(e);t&&Bt.render(_i,Kt)}};
