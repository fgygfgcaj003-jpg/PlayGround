(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fa="169",Ih=0,ul=1,Uh=2,kc=1,Fc=2,Dn=3,Sn=0,We=1,fn=2,Zn=0,Ki=1,gi=2,fl=3,pl=4,Nh=5,hi=100,kh=101,Fh=102,Oh=103,Bh=104,zh=200,Hh=201,Gh=202,Vh=203,Go=204,Vo=205,Wh=206,Xh=207,$h=208,qh=209,Yh=210,jh=211,Kh=212,Zh=213,Jh=214,Wo=0,Xo=1,$o=2,ns=3,qo=4,Yo=5,jo=6,Ko=7,Oc=0,Qh=1,td=2,Jn=0,ed=1,nd=2,id=3,Oa=4,sd=5,rd=6,od=7,Bc=300,is=301,ss=302,Zo=303,Jo=304,Wr=306,Lr=1e3,fi=1001,Qo=1002,Ye=1003,ad=1004,Bs=1005,pn=1006,no=1007,pi=1008,Nn=1009,zc=1010,Hc=1011,Ps=1012,Ba=1013,xi=1014,wn=1015,Us=1016,za=1017,Ha=1018,rs=1020,Gc=35902,Vc=1021,Wc=1022,mn=1023,Xc=1024,$c=1025,Zi=1026,os=1027,Ga=1028,Va=1029,qc=1030,Wa=1031,Xa=1033,Mr=33776,wr=33777,Sr=33778,br=33779,ta=35840,ea=35841,na=35842,ia=35843,sa=36196,ra=37492,oa=37496,aa=37808,la=37809,ca=37810,ha=37811,da=37812,ua=37813,fa=37814,pa=37815,ma=37816,ga=37817,va=37818,xa=37819,_a=37820,ya=37821,Er=36492,Ma=36494,wa=36495,Yc=36283,Sa=36284,ba=36285,Ea=36286,ld=3200,cd=3201,jc=0,hd=1,Yn="",Oe="srgb",Qn="srgb-linear",$a="display-p3",Xr="display-p3-linear",Dr="linear",me="srgb",Ir="rec709",Ur="p3",Ti=7680,ml=519,dd=512,ud=513,fd=514,Kc=515,pd=516,md=517,gd=518,vd=519,Ta=35044,gl="300 es",In=2e3,Nr=2001;class ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tr=Math.PI/180,Aa=180/Math.PI;function Un(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function xd(i,t){return(i%t+t)%t}function io(i,t,e){return(1-e)*i+e*t}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,s,r,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],w=s[1],_=s[4],y=s[7],L=s[2],A=s[5],T=s[8];return r[0]=o*v+a*w+l*L,r[3]=o*p+a*_+l*A,r[6]=o*m+a*y+l*T,r[1]=c*v+h*w+d*L,r[4]=c*p+h*_+d*A,r[7]=c*m+h*y+d*T,r[2]=u*v+f*w+g*L,r[5]=u*p+f*_+g*A,r[8]=u*m+f*y+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(so.makeScale(t,e)),this}rotate(t){return this.premultiply(so.makeRotation(-t)),this}translate(t,e){return this.premultiply(so.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const so=new Yt;function Zc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){const i=kr("canvas");return i.style.display="block",i}const vl={};function Ar(i){i in vl||(vl[i]=!0,console.warn(i))}function yd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Md(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const xl=new Yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),_l=new Yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ds={[Qn]:{transfer:Dr,primaries:Ir,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Oe]:{transfer:me,primaries:Ir,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Xr]:{transfer:Dr,primaries:Ur,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(_l),fromReference:i=>i.applyMatrix3(xl)},[$a]:{transfer:me,primaries:Ur,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(_l),fromReference:i=>i.applyMatrix3(xl).convertLinearToSRGB()}},Sd=new Set([Qn,Xr]),ae={enabled:!0,_workingColorSpace:Qn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Sd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=ds[t].toReference,s=ds[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ds[i].primaries},getTransfer:function(i){return i===Yn?Dr:ds[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(ds[t].luminanceCoefficients)}};function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ai;class bd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=kr("canvas")),Ai.width=t.width,Ai.height=t.height;const n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=kr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ed=0;class Jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Un(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oo(s[o].image)):r.push(oo(s[o]))}else r=oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Td=0;class Be extends ls{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=fi,s=fi,r=pn,o=pi,a=mn,l=Nn,c=Be.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Un(),this.name="",this.source=new Jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Bc;Be.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,s=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,y=(f+1)/2,L=(m+1)/2,A=(h+u)/4,T=(d+v)/4,D=(g+p)/4;return _>y&&_>L?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=T/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=D/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=T/r,s=D/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(d-v)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ad extends ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Jc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends Ad{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Qc extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rd extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ns{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==g){let p=1-a;const m=l*u+c*f+h*g+d*v,w=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const L=Math.sqrt(_),A=Math.atan2(L,m*w);p=Math.sin(p*A)/L,a=Math.sin(a*A)/L}const y=a*w;if(l=l*p+u*y,c=c*p+f*y,h=h*p+g*y,d=d*p+v*y,p===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ao.copy(this).projectOnVector(t),this.sub(ao)}reflect(t){return this.sub(ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ao=new I,yl=new Ns;class ti{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(t.matrixWorld),this.union(zs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Hs.subVectors(this.max,us),Ri.subVectors(t.a,us),Ci.subVectors(t.b,us),Pi.subVectors(t.c,us),zn.subVectors(Ci,Ri),Hn.subVectors(Pi,Ci),ii.subVectors(Ri,Pi);let e=[0,-zn.z,zn.y,0,-Hn.z,Hn.y,0,-ii.z,ii.y,zn.z,0,-zn.x,Hn.z,0,-Hn.x,ii.z,0,-ii.x,-zn.y,zn.x,0,-Hn.y,Hn.x,0,-ii.y,ii.x,0];return!lo(e,Ri,Ci,Pi,Hs)||(e=[1,0,0,0,1,0,0,0,1],!lo(e,Ri,Ci,Pi,Hs))?!1:(Gs.crossVectors(zn,Hn),e=[Gs.x,Gs.y,Gs.z],lo(e,Ri,Ci,Pi,Hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const An=[new I,new I,new I,new I,new I,new I,new I,new I],cn=new I,zs=new ti,Ri=new I,Ci=new I,Pi=new I,zn=new I,Hn=new I,ii=new I,us=new I,Hs=new I,Gs=new I,si=new I;function lo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){si.fromArray(i,r);const a=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=t.dot(si),c=e.dot(si),h=n.dot(si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Cd=new ti,fs=new I,co=new I;class wi{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Cd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);const e=fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(co)),this.expandByPoint(fs.copy(t.center).sub(co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new I,ho=new I,Vs=new I,Gn=new I,uo=new I,Ws=new I,fo=new I;class $r{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ho.copy(t).add(e).multiplyScalar(.5),Vs.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(ho);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Vs),a=Gn.dot(this.direction),l=-Gn.dot(Vs),c=Gn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ho).addScaledVector(Vs,u),f}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);const n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,s,r){uo.subVectors(e,t),Ws.subVectors(n,t),fo.crossVectors(uo,Ws);let o=this.direction.dot(fo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,t);const l=a*this.direction.dot(Ws.crossVectors(Gn,Ws));if(l<0)return null;const c=a*this.direction.dot(uo.cross(Gn));if(c<0||l+c>o)return null;const h=-a*Gn.dot(fo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,g,v,p){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,v,p)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),o=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pd,t,Ld)}lookAt(t,e,n){const s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Vn.crossVectors(n,Qe),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Vn.crossVectors(n,Qe)),Vn.normalize(),Xs.crossVectors(Qe,Vn),s[0]=Vn.x,s[4]=Xs.x,s[8]=Qe.x,s[1]=Vn.y,s[5]=Xs.y,s[9]=Qe.y,s[2]=Vn.z,s[6]=Xs.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],w=n[3],_=n[7],y=n[11],L=n[15],A=s[0],T=s[4],D=s[8],W=s[12],x=s[1],S=s[5],V=s[9],z=s[13],N=s[2],$=s[6],B=s[10],Y=s[14],X=s[3],rt=s[7],ct=s[11],at=s[15];return r[0]=o*A+a*x+l*N+c*X,r[4]=o*T+a*S+l*$+c*rt,r[8]=o*D+a*V+l*B+c*ct,r[12]=o*W+a*z+l*Y+c*at,r[1]=h*A+d*x+u*N+f*X,r[5]=h*T+d*S+u*$+f*rt,r[9]=h*D+d*V+u*B+f*ct,r[13]=h*W+d*z+u*Y+f*at,r[2]=g*A+v*x+p*N+m*X,r[6]=g*T+v*S+p*$+m*rt,r[10]=g*D+v*V+p*B+m*ct,r[14]=g*W+v*z+p*Y+m*at,r[3]=w*A+_*x+y*N+L*X,r[7]=w*T+_*S+y*$+L*rt,r[11]=w*D+_*V+y*B+L*ct,r[15]=w*W+_*z+y*Y+L*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+v*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+p*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],w=d*p*c-v*u*c+v*l*f-a*p*f-d*l*m+a*u*m,_=g*u*c-h*p*c-g*l*f+o*p*f+h*l*m-o*u*m,y=h*v*c-g*d*c+g*a*f-o*v*f-h*a*m+o*d*m,L=g*d*l-h*v*l-g*a*u+o*v*u+h*a*p-o*d*p,A=e*w+n*_+s*y+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=w*T,t[1]=(v*u*r-d*p*r-v*s*f+n*p*f+d*s*m-n*u*m)*T,t[2]=(a*p*r-v*l*r+v*s*c-n*p*c-a*s*m+n*l*m)*T,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*T,t[4]=_*T,t[5]=(h*p*r-g*u*r+g*s*f-e*p*f-h*s*m+e*u*m)*T,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*m-e*l*m)*T,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*T,t[8]=y*T,t[9]=(g*d*r-h*v*r-g*n*f+e*v*f+h*n*m-e*d*m)*T,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*m+e*a*m)*T,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*T,t[12]=L*T,t[13]=(h*v*s-g*d*s+g*n*u-e*v*u-h*n*p+e*d*p)*T,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*p-e*a*p)*T,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,v=o*h,p=o*d,m=a*d,w=l*c,_=l*h,y=l*d,L=n.x,A=n.y,T=n.z;return s[0]=(1-(v+m))*L,s[1]=(f+y)*L,s[2]=(g-_)*L,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(u+m))*A,s[6]=(p+w)*A,s[7]=0,s[8]=(g+_)*T,s[9]=(p-w)*T,s[10]=(1-(u+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Li.set(s[0],s[1],s[2]).length();const o=Li.set(s[4],s[5],s[6]).length(),a=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);const c=1/r,h=1/o,d=1/a;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=In){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,g;if(a===In)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Nr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h;let g,v;if(a===In)g=(o+r)*d,v=-2*d;else if(a===Nr)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Li=new I,hn=new le,Pd=new I(0,0,0),Ld=new I(1,1,1),Vn=new I,Xs=new I,Qe=new I,Ml=new le,wl=new Ns;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class qa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Dd=0;const Sl=new I,Di=new Ns,Cn=new le,$s=new I,ps=new I,Id=new I,Ud=new Ns,bl=new I(1,0,0),El=new I(0,1,0),Tl=new I(0,0,1),Al={type:"added"},Nd={type:"removed"},Ii={type:"childadded",child:null},po={type:"childremoved",child:null};class we extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new I,e=new bn,n=new Ns,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Yt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(bl,t)}rotateY(t){return this.rotateOnAxis(El,t)}rotateZ(t){return this.rotateOnAxis(Tl,t)}translateOnAxis(t,e){return Sl.copy(t).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bl,t)}translateY(t){return this.translateOnAxis(El,t)}translateZ(t){return this.translateOnAxis(Tl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$s.copy(t):$s.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(ps,$s,this.up):Cn.lookAt($s,ps,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(Cn),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nd),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,Id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}we.DEFAULT_UP=new I(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new I,Pn=new I,mo=new I,Ln=new I,Ui=new I,Ni=new I,Rl=new I,go=new I,vo=new I,xo=new I,_o=new _e,yo=new _e,Mo=new _e;class nn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),dn.subVectors(t,e),s.cross(dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){dn.subVectors(s,e),Pn.subVectors(n,e),mo.subVectors(t,e);const o=dn.dot(dn),a=dn.dot(Pn),l=dn.dot(mo),c=Pn.dot(Pn),h=Pn.dot(mo),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return _o.setScalar(0),yo.setScalar(0),Mo.setScalar(0),_o.fromBufferAttribute(t,e),yo.fromBufferAttribute(t,n),Mo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_o,r.x),o.addScaledVector(yo,r.y),o.addScaledVector(Mo,r.z),o}static isFrontFacing(t,e,n,s){return dn.subVectors(n,e),Pn.subVectors(t,e),dn.cross(Pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),dn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ui.subVectors(s,n),Ni.subVectors(r,n),go.subVectors(t,n);const l=Ui.dot(go),c=Ni.dot(go);if(l<=0&&c<=0)return e.copy(n);vo.subVectors(t,s);const h=Ui.dot(vo),d=Ni.dot(vo);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ui,o);xo.subVectors(t,r);const f=Ui.dot(xo),g=Ni.dot(xo);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ni,a);const p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Rl.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Rl,a);const m=1/(p+v+u);return o=v*m,a=u*m,e.copy(n).addScaledVector(Ui,o).addScaledVector(Ni,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=xd(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wo(o,r,t+1/3),this.g=wo(o,r,t),this.b=wo(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=ro(t.r),this.g=ro(t.g),this.b=ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ae.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Ne(Fe.r*255,0,255))*65536+Math.round(Ne(Fe.g*255,0,255))*256+Math.round(Ne(Fe.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,r=Fe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Oe){ae.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(qs);const n=io(Wn.h,qs.h,e),s=io(Wn.s,qs.s,e),r=io(Wn.l,qs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Ft;Ft.NAMES=th;let kd=0;class ei extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=Ki,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Vo,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class di extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new I,Ys=new nt;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ta,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ta&&(t.usage=this.usage),t}}class eh extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nh extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Fd=0;const on=new le,So=new we,ki=new I,tn=new ti,ms=new ti,Pe=new I;class Se extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zc(t)?nh:eh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return So.lookAt(t),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ge(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(tn.min,ms.min),tn.expandByPoint(Pe),Pe.addVectors(tn.max,ms.max),tn.expandByPoint(Pe)):(tn.expandByPoint(ms.min),tn.expandByPoint(ms.max))}tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pe.fromBufferAttribute(a,c),l&&(ki.fromBufferAttribute(t,c),Pe.add(ki)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new I,l[D]=new I;const c=new I,h=new I,d=new I,u=new nt,f=new nt,g=new nt,v=new I,p=new I;function m(D,W,x){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,W),d.fromBufferAttribute(n,x),u.fromBufferAttribute(r,D),f.fromBufferAttribute(r,W),g.fromBufferAttribute(r,x),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const S=1/(f.x*g.y-g.x*f.y);isFinite(S)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(S),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(S),a[D].add(v),a[W].add(v),a[x].add(v),l[D].add(p),l[W].add(p),l[x].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,W=w.length;D<W;++D){const x=w[D],S=x.start,V=x.count;for(let z=S,N=S+V;z<N;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const _=new I,y=new I,L=new I,A=new I;function T(D){L.fromBufferAttribute(s,D),A.copy(L);const W=a[D];_.copy(W),_.sub(L.multiplyScalar(L.dot(W))).normalize(),y.crossVectors(A,W);const S=y.dot(l[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,S)}for(let D=0,W=w.length;D<W;++D){const x=w[D],S=x.start,V=x.count;for(let z=S,N=S+V;z<N;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new ze(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cl=new le,ri=new $r,js=new wi,Pl=new I,Ks=new I,Zs=new I,Js=new I,bo=new I,Qs=new I,Ll=new I,tr=new I;class mt extends we{constructor(t=new Se,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(bo.fromBufferAttribute(d,t),o?Qs.addScaledVector(bo,h):Qs.addScaledVector(bo.sub(e),h))}e.add(Qs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(r),ri.copy(t.ray).recast(t.near),!(js.containsPoint(ri.origin)===!1&&(ri.intersectSphere(js,Pl)===null||ri.origin.distanceToSquared(Pl)>(t.far-t.near)**2))&&(Cl.copy(r).invert(),ri.copy(t.ray).applyMatrix4(Cl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const p=u[g],m=o[p.materialIndex],w=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=w,L=_;y<L;y+=3){const A=a.getX(y),T=a.getX(y+1),D=a.getX(y+2);s=er(this,m,t,n,c,h,d,A,T,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const w=a.getX(p),_=a.getX(p+1),y=a.getX(p+2);s=er(this,o,t,n,c,h,d,w,_,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const p=u[g],m=o[p.materialIndex],w=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=w,L=_;y<L;y+=3){const A=y,T=y+1,D=y+2;s=er(this,m,t,n,c,h,d,A,T,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const w=p,_=p+1,y=p+2;s=er(this,o,t,n,c,h,d,w,_,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Od(i,t,e,n,s,r,o,a){let l;if(t.side===We?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Sn,a),l===null)return null;tr.copy(a),tr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(tr);return c<e.near||c>e.far?null:{distance:c,point:tr.clone(),object:i}}function er(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ks),i.getVertexPosition(l,Zs),i.getVertexPosition(c,Js);const h=Od(i,t,e,n,Ks,Zs,Js,Ll);if(h){const d=new I;nn.getBarycoord(Ll,Ks,Zs,Js,d),s&&(h.uv=nn.getInterpolatedAttribute(s,a,l,c,d,new nt)),r&&(h.uv1=nn.getInterpolatedAttribute(r,a,l,c,d,new nt)),o&&(h.normal=nn.getInterpolatedAttribute(o,a,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new I,materialIndex:0};nn.getNormal(Ks,Zs,Js,u.normal),h.face=u,h.barycoord=d}return h}class se extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(d,2));function g(v,p,m,w,_,y,L,A,T,D,W){const x=y/T,S=L/D,V=y/2,z=L/2,N=A/2,$=T+1,B=D+1;let Y=0,X=0;const rt=new I;for(let ct=0;ct<B;ct++){const at=ct*S-z;for(let jt=0;jt<$;jt++){const Jt=jt*x-V;rt[v]=Jt*w,rt[p]=at*_,rt[m]=N,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[p]=0,rt[m]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),d.push(jt/T),d.push(1-ct/D),Y+=1}}for(let ct=0;ct<D;ct++)for(let at=0;at<T;at++){const jt=u+at+$*ct,Jt=u+at+$*(ct+1),j=u+(at+1)+$*(ct+1),et=u+(at+1)+$*ct;l.push(jt,Jt,et),l.push(Jt,j,et),X+=6}a.addGroup(f,X,W),f+=X,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function as(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){const t={};for(let e=0;e<i.length;e++){const n=as(i[e]);for(const s in n)t[s]=n[s]}return t}function Bd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ih(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const zd={clone:as,merge:Ge};var Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class sh extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=In}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new I,Dl=new nt,Il=new nt;class an extends sh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,Dl,Il),e.subVectors(Il,Dl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fi=-90,Oi=1;class Vd extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(Fi,Oi,t,e);s.layers=this.layers,this.add(s);const r=new an(Fi,Oi,t,e);r.layers=this.layers,this.add(r);const o=new an(Fi,Oi,t,e);o.layers=this.layers,this.add(o);const a=new an(Fi,Oi,t,e);a.layers=this.layers,this.add(a);const l=new an(Fi,Oi,t,e);l.layers=this.layers,this.add(l);const c=new an(Fi,Oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class rh extends Be{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:is,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wd extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new rh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new se(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Zn});r.uniforms.tEquirect.value=e;const o=new mt(s,r),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=pn),new Vd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Eo=new I,Xd=new I,$d=new Yt;class qn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Eo.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Eo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$d.getNormalMatrix(t),s=this.coplanarPoint(Eo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oi=new wi,nr=new I;class Ya{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],v=s[10],p=s[11],m=s[12],w=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,p-f,y-m).normalize(),n[1].setComponents(l+r,u+c,p+f,y+m).normalize(),n[2].setComponents(l+o,u+h,p+g,y+w).normalize(),n[3].setComponents(l-o,u-h,p-g,y-w).normalize(),n[4].setComponents(l-a,u-d,p-v,y-_).normalize(),e===In)n[5].setComponents(l+a,u+d,p+v,y+_).normalize();else if(e===Nr)n[5].setComponents(a,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(nr.x=s.normal.x>0?t.max.x:t.min.x,nr.y=s.normal.y>0?t.max.y:t.min.y,nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function oh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qd(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Ae extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const w=m*u-o;for(let _=0;_<c;_++){const y=_*d-r;g.push(y,-w,0),v.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){const _=w+c*m,y=w+c*(m+1),L=w+1+c*(m+1),A=w+1+c*m;f.push(_,y,A),f.push(y,L,A)}this.setIndex(f),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.width,t.height,t.widthSegments,t.heightSegments)}}var Yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tu=`#ifdef USE_AOMAP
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
#endif`,eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nu=`#ifdef USE_BATCHING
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
#endif`,iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,su=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,au=`#ifdef USE_IRIDESCENCE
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
#endif`,lu=`#ifdef USE_BUMPMAP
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
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vu=`#define PI 3.141592653589793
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
} // validated`,xu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_u=`vec3 transformedNormal = objectNormal;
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
#endif`,yu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Su=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eu=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ru=`#ifdef USE_ENVMAP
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
#endif`,Cu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pu=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Du=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nu=`#ifdef USE_GRADIENTMAP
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
}`,ku=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bu=`uniform bool receiveShadow;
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
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xu=`PhysicalMaterial material;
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
#endif`,$u=`struct PhysicalMaterial {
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
}`,qu=`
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
#endif`,Yu=`#if defined( RE_IndirectDiffuse )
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
#endif`,ju=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ku=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ju=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sf=`#if defined( USE_POINTS_UV )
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
#endif`,rf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,af=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hf=`#ifdef USE_MORPHTARGETS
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
#endif`,df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vf=`#ifdef USE_NORMALMAP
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
#endif`,xf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ef=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Af=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,If=`float getShadowMask() {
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
}`,Uf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nf=`#ifdef USE_SKINNING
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
#endif`,kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ff=`#ifdef USE_SKINNING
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
#endif`,Of=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gf=`#ifdef USE_TRANSMISSION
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
#endif`,Vf=`#ifdef USE_TRANSMISSION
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
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jf=`uniform sampler2D t2D;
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
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`#include <common>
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
}`,ep=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,np=`#define DISTANCE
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
}`,ip=`#define DISTANCE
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`uniform float scale;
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
}`,ap=`uniform vec3 diffuse;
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
}`,lp=`#include <common>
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
}`,cp=`uniform vec3 diffuse;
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
}`,hp=`#define LAMBERT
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
}`,dp=`#define LAMBERT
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
}`,up=`#define MATCAP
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
}`,fp=`#define MATCAP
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
}`,pp=`#define NORMAL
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
}`,mp=`#define NORMAL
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
}`,gp=`#define PHONG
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
}`,vp=`#define PHONG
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
}`,xp=`#define STANDARD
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
}`,_p=`#define STANDARD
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
}`,yp=`#define TOON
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
}`,Mp=`#define TOON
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
}`,wp=`uniform float size;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,Ep=`uniform vec3 color;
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
}`,Tp=`uniform float rotation;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Yd,alphahash_pars_fragment:jd,alphamap_fragment:Kd,alphamap_pars_fragment:Zd,alphatest_fragment:Jd,alphatest_pars_fragment:Qd,aomap_fragment:tu,aomap_pars_fragment:eu,batching_pars_vertex:nu,batching_vertex:iu,begin_vertex:su,beginnormal_vertex:ru,bsdfs:ou,iridescence_fragment:au,bumpmap_pars_fragment:lu,clipping_planes_fragment:cu,clipping_planes_pars_fragment:hu,clipping_planes_pars_vertex:du,clipping_planes_vertex:uu,color_fragment:fu,color_pars_fragment:pu,color_pars_vertex:mu,color_vertex:gu,common:vu,cube_uv_reflection_fragment:xu,defaultnormal_vertex:_u,displacementmap_pars_vertex:yu,displacementmap_vertex:Mu,emissivemap_fragment:wu,emissivemap_pars_fragment:Su,colorspace_fragment:bu,colorspace_pars_fragment:Eu,envmap_fragment:Tu,envmap_common_pars_fragment:Au,envmap_pars_fragment:Ru,envmap_pars_vertex:Cu,envmap_physical_pars_fragment:zu,envmap_vertex:Pu,fog_vertex:Lu,fog_pars_vertex:Du,fog_fragment:Iu,fog_pars_fragment:Uu,gradientmap_pars_fragment:Nu,lightmap_pars_fragment:ku,lights_lambert_fragment:Fu,lights_lambert_pars_fragment:Ou,lights_pars_begin:Bu,lights_toon_fragment:Hu,lights_toon_pars_fragment:Gu,lights_phong_fragment:Vu,lights_phong_pars_fragment:Wu,lights_physical_fragment:Xu,lights_physical_pars_fragment:$u,lights_fragment_begin:qu,lights_fragment_maps:Yu,lights_fragment_end:ju,logdepthbuf_fragment:Ku,logdepthbuf_pars_fragment:Zu,logdepthbuf_pars_vertex:Ju,logdepthbuf_vertex:Qu,map_fragment:tf,map_pars_fragment:ef,map_particle_fragment:nf,map_particle_pars_fragment:sf,metalnessmap_fragment:rf,metalnessmap_pars_fragment:of,morphinstance_vertex:af,morphcolor_vertex:lf,morphnormal_vertex:cf,morphtarget_pars_vertex:hf,morphtarget_vertex:df,normal_fragment_begin:uf,normal_fragment_maps:ff,normal_pars_fragment:pf,normal_pars_vertex:mf,normal_vertex:gf,normalmap_pars_fragment:vf,clearcoat_normal_fragment_begin:xf,clearcoat_normal_fragment_maps:_f,clearcoat_pars_fragment:yf,iridescence_pars_fragment:Mf,opaque_fragment:wf,packing:Sf,premultiplied_alpha_fragment:bf,project_vertex:Ef,dithering_fragment:Tf,dithering_pars_fragment:Af,roughnessmap_fragment:Rf,roughnessmap_pars_fragment:Cf,shadowmap_pars_fragment:Pf,shadowmap_pars_vertex:Lf,shadowmap_vertex:Df,shadowmask_pars_fragment:If,skinbase_vertex:Uf,skinning_pars_vertex:Nf,skinning_vertex:kf,skinnormal_vertex:Ff,specularmap_fragment:Of,specularmap_pars_fragment:Bf,tonemapping_fragment:zf,tonemapping_pars_fragment:Hf,transmission_fragment:Gf,transmission_pars_fragment:Vf,uv_pars_fragment:Wf,uv_pars_vertex:Xf,uv_vertex:$f,worldpos_vertex:qf,background_vert:Yf,background_frag:jf,backgroundCube_vert:Kf,backgroundCube_frag:Zf,cube_vert:Jf,cube_frag:Qf,depth_vert:tp,depth_frag:ep,distanceRGBA_vert:np,distanceRGBA_frag:ip,equirect_vert:sp,equirect_frag:rp,linedashed_vert:op,linedashed_frag:ap,meshbasic_vert:lp,meshbasic_frag:cp,meshlambert_vert:hp,meshlambert_frag:dp,meshmatcap_vert:up,meshmatcap_frag:fp,meshnormal_vert:pp,meshnormal_frag:mp,meshphong_vert:gp,meshphong_frag:vp,meshphysical_vert:xp,meshphysical_frag:_p,meshtoon_vert:yp,meshtoon_frag:Mp,points_vert:wp,points_frag:Sp,shadow_vert:bp,shadow_frag:Ep,sprite_vert:Tp,sprite_frag:Ap},pt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},_n={basic:{uniforms:Ge([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ge([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ge([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ge([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ge([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ge([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ge([pt.points,pt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ge([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ge([pt.common,pt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ge([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ge([pt.sprite,pt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ge([pt.common,pt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ge([pt.lights,pt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};_n.physical={uniforms:Ge([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const ir={r:0,b:0,g:0},ai=new bn,Rp=new le;function Cp(i,t,e,n,s,r,o){const a=new Ft(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?e:t).get(_)),_}function v(w){let _=!1;const y=g(w);y===null?m(a,l):y&&y.isColor&&(m(y,1),_=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===Wr)?(h===void 0&&(h=new mt(new se(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:as(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ai.copy(_.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rp.makeRotationFromEuler(ai)),h.material.toneMapped=ae.getTransfer(y.colorSpace)!==me,(d!==y||u!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new mt(new Ae(2,2),new kn({name:"BackgroundMaterial",uniforms:as(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ae.getTransfer(y.colorSpace)!==me,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,_){w.getRGB(ir,ih(i)),n.buffers.color.setClear(ir.r,ir.g,ir.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:v,addToRenderList:p}}function Pp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(x,S,V,z,N){let $=!1;const B=d(z,V,S);r!==B&&(r=B,c(r.object)),$=f(x,z,V,N),$&&g(x,z,V,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(x,S,V,z),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,S,V){const z=V.wireframe===!0;let N=n[x.id];N===void 0&&(N={},n[x.id]=N);let $=N[S.id];$===void 0&&($={},N[S.id]=$);let B=$[z];return B===void 0&&(B=u(l()),$[z]=B),B}function u(x){const S=[],V=[],z=[];for(let N=0;N<e;N++)S[N]=0,V[N]=0,z[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:V,attributeDivisors:z,object:x,attributes:{},index:null}}function f(x,S,V,z){const N=r.attributes,$=S.attributes;let B=0;const Y=V.getAttributes();for(const X in Y)if(Y[X].location>=0){const ct=N[X];let at=$[X];if(at===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(at=x.instanceColor)),ct===void 0||ct.attribute!==at||at&&ct.data!==at.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function g(x,S,V,z){const N={},$=S.attributes;let B=0;const Y=V.getAttributes();for(const X in Y)if(Y[X].location>=0){let ct=$[X];ct===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor));const at={};at.attribute=ct,ct&&ct.data&&(at.data=ct.data),N[X]=at,B++}r.attributes=N,r.attributesNum=B,r.index=z}function v(){const x=r.newAttributes;for(let S=0,V=x.length;S<V;S++)x[S]=0}function p(x){m(x,0)}function m(x,S){const V=r.newAttributes,z=r.enabledAttributes,N=r.attributeDivisors;V[x]=1,z[x]===0&&(i.enableVertexAttribArray(x),z[x]=1),N[x]!==S&&(i.vertexAttribDivisor(x,S),N[x]=S)}function w(){const x=r.newAttributes,S=r.enabledAttributes;for(let V=0,z=S.length;V<z;V++)S[V]!==x[V]&&(i.disableVertexAttribArray(V),S[V]=0)}function _(x,S,V,z,N,$,B){B===!0?i.vertexAttribIPointer(x,S,V,N,$):i.vertexAttribPointer(x,S,V,z,N,$)}function y(x,S,V,z){v();const N=z.attributes,$=V.getAttributes(),B=S.defaultAttributeValues;for(const Y in $){const X=$[Y];if(X.location>=0){let rt=N[Y];if(rt===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),rt!==void 0){const ct=rt.normalized,at=rt.itemSize,jt=t.get(rt);if(jt===void 0)continue;const Jt=jt.buffer,j=jt.type,et=jt.bytesPerElement,At=j===i.INT||j===i.UNSIGNED_INT||rt.gpuType===Ba;if(rt.isInterleavedBufferAttribute){const gt=rt.data,Bt=gt.stride,Ot=rt.offset;if(gt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<X.locationSize;Xt++)m(X.location+Xt,gt.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Xt=0;Xt<X.locationSize;Xt++)p(X.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let Xt=0;Xt<X.locationSize;Xt++)_(X.location+Xt,at/X.locationSize,j,ct,Bt*et,(Ot+at/X.locationSize*Xt)*et,At)}else{if(rt.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)m(X.location+gt,rt.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let gt=0;gt<X.locationSize;gt++)p(X.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let gt=0;gt<X.locationSize;gt++)_(X.location+gt,at/X.locationSize,j,ct,at*et,at/X.locationSize*gt*et,At)}}else if(B!==void 0){const ct=B[Y];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(X.location,ct);break;case 3:i.vertexAttrib3fv(X.location,ct);break;case 4:i.vertexAttrib4fv(X.location,ct);break;default:i.vertexAttrib1fv(X.location,ct)}}}}w()}function L(){D();for(const x in n){const S=n[x];for(const V in S){const z=S[V];for(const N in z)h(z[N].object),delete z[N];delete S[V]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const S=n[x.id];for(const V in S){const z=S[V];for(const N in z)h(z[N].object),delete z[N];delete S[V]}delete n[x.id]}function T(x){for(const S in n){const V=n[S];if(V[x.id]===void 0)continue;const z=V[x.id];for(const N in z)h(z[N].object),delete z[N];delete V[x.id]}}function D(){W(),o=!0,r!==s&&(r=s,c(r.object))}function W(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:W,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:p,disableUnusedAttributes:w}}function Lp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v];for(let v=0;v<u.length;v++)e.update(g,n,u[v])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Dp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==mn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const D=T===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Nn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==wn&&!D)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:L,maxSamples:A}}function Ip(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new qn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const w=r?0:n,_=w*4;let y=m.clippingState||null;l.value=y,y=h(g,u,_,f);for(let L=0;L!==_;++L)y[L]=e[L];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,y=f;_!==v;++_,y+=4)o.copy(d[_]).applyMatrix4(w,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Up(i){let t=new WeakMap;function e(o,a){return a===Zo?o.mapping=is:a===Jo&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Zo||a===Jo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Wd(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ja extends sh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const qi=4,Ul=[.125,.215,.35,.446,.526,.582],ui=20,To=new ja,Nl=new Ft;let Ao=null,Ro=0,Co=0,Po=!1;const ci=(1+Math.sqrt(5))/2,Bi=1/ci,kl=[new I(-ci,Bi,0),new I(ci,Bi,0),new I(-Bi,0,ci),new I(Bi,0,ci),new I(0,ci,-Bi),new I(0,ci,Bi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Fl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ao,Ro,Co),this._renderer.xr.enabled=Po,t.scissorTest=!1,sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Us,format:mn,colorSpace:Qn,depthBuffer:!1},s=Ol(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ol(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Np(r)),this._blurMaterial=kp(r,t,e)}return s}_compileMaterial(t){const e=new mt(this._lodPlanes[0],t);this._renderer.compile(e,To)}_sceneToCubeUV(t,e,n,s){const a=new an(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Nl),h.toneMapping=Jn,h.autoClear=!1;const f=new di({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new mt(new se,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(Nl),v=!0);for(let m=0;m<6;m++){const w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const _=this._cubeSize;sr(s,w*_,m>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===is||t.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;sr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,To)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kl[(s-r-1)%kl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new mt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ui-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):ui;p>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ui}`);const m=[];let w=0;for(let T=0;T<ui;++T){const D=T/v,W=Math.exp(-D*D/2);m.push(W),T===0?w+=W:T<p&&(w+=2*W)}for(let T=0;T<m.length;T++)m[T]=m[T]/w;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;const y=this._sizeLods[s],L=3*y*(s>_-qi?s-_+qi:0),A=4*(this._cubeSize-y);sr(e,L,A,3*y,2*y),l.setRenderTarget(e),l.render(d,To)}}function Np(i){const t=[],e=[],n=[];let s=i;const r=i-qi+1+Ul.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-qi?l=Ul[o-i+qi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,p=2,m=1,w=new Float32Array(v*g*f),_=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let A=0;A<f;A++){const T=A%3*2/3-1,D=A>2?0:-1,W=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];w.set(W,v*g*A),_.set(u,p*g*A);const x=[A,A,A,A,A,A];y.set(x,m*g*A)}const L=new Se;L.setAttribute("position",new ze(w,v)),L.setAttribute("uv",new ze(_,p)),L.setAttribute("faceIndex",new ze(y,m)),t.push(L),s>qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ol(i,t,e){const n=new _i(i,t,e);return n.texture.mapping=Wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function kp(i,t,e){const n=new Float32Array(ui),s=new I(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Bl(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function zl(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ka(){return`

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
	`}function Fp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Zo||l===Jo,h=l===is||l===ss;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Fl(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Fl(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Op(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bp(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const w=f.array;v=f.version;for(let _=0,y=w.length;_<y;_+=3){const L=w[_+0],A=w[_+1],T=w[_+2];u.push(L,A,A,T,T,L)}}else if(g!==void 0){const w=g.array;v=g.version;for(let _=0,y=w.length/3-1;_<y;_+=3){const L=_+0,A=_+1,T=_+2;u.push(L,A,A,T,T,L)}}else return;const p=new(Zc(u)?nh:eh)(u,1);p.version=v;const m=r.get(d);m&&t.remove(m),r.set(d,p)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function zp(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function d(u,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)c(u[m]/o,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,g);let m=0;for(let w=0;w<g;w++)m+=f[w];for(let w=0;w<v.length;w++)e.update(m,n,v[w])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Hp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gp(i,t,e){const n=new WeakMap,s=new _e;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let x=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),p===!0&&(y=3);let L=a.attributes.position.count*y,A=1;L>t.maxTextureSize&&(A=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const T=new Float32Array(L*A*4*d),D=new Qc(T,L,A,d);D.type=wn,D.needsUpdate=!0;const W=y*4;for(let S=0;S<d;S++){const V=m[S],z=w[S],N=_[S],$=L*A*4*S;for(let B=0;B<V.count;B++){const Y=B*W;g===!0&&(s.fromBufferAttribute(V,B),T[$+Y+0]=s.x,T[$+Y+1]=s.y,T[$+Y+2]=s.z,T[$+Y+3]=0),v===!0&&(s.fromBufferAttribute(z,B),T[$+Y+4]=s.x,T[$+Y+5]=s.y,T[$+Y+6]=s.z,T[$+Y+7]=0),p===!0&&(s.fromBufferAttribute(N,B),T[$+Y+8]=s.x,T[$+Y+9]=s.y,T[$+Y+10]=s.z,T[$+Y+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:D,size:new nt(L,A)},n.set(a,u),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Vp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class ah extends Be{constructor(t,e,n,s,r,o,a,l,c,h=Zi){if(h!==Zi&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zi&&(n=xi),n===void 0&&h===os&&(n=rs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const lh=new Be,Hl=new ah(1,1),ch=new Qc,hh=new Rd,dh=new rh,Gl=[],Vl=[],Wl=new Float32Array(16),Xl=new Float32Array(9),$l=new Float32Array(4);function cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Gl[s];if(r===void 0&&(r=new Float32Array(s),Gl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qr(i,t){let e=Vl[t];e===void 0&&(e=new Int32Array(t),Vl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function $p(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Yp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;$l.set(n),i.uniformMatrix2fv(this.addr,!1,$l),Ce(e,n)}}function jp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Xl.set(n),i.uniformMatrix3fv(this.addr,!1,Xl),Ce(e,n)}}function Kp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Wl.set(n),i.uniformMatrix4fv(this.addr,!1,Wl),Ce(e,n)}}function Zp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function em(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function rm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hl.compareFunction=Kc,r=Hl):r=lh,e.setTexture2D(t||r,s)}function om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hh,s)}function am(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||dh,s)}function lm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ch,s)}function cm(i){switch(i){case 5126:return Wp;case 35664:return Xp;case 35665:return $p;case 35666:return qp;case 35674:return Yp;case 35675:return jp;case 35676:return Kp;case 5124:case 35670:return Zp;case 35667:case 35671:return Jp;case 35668:case 35672:return Qp;case 35669:case 35673:return tm;case 5125:return em;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return lm}}function hm(i,t){i.uniform1fv(this.addr,t)}function dm(i,t){const e=cs(t,this.size,2);i.uniform2fv(this.addr,e)}function um(i,t){const e=cs(t,this.size,3);i.uniform3fv(this.addr,e)}function fm(i,t){const e=cs(t,this.size,4);i.uniform4fv(this.addr,e)}function pm(i,t){const e=cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mm(i,t){const e=cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gm(i,t){const e=cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vm(i,t){i.uniform1iv(this.addr,t)}function xm(i,t){i.uniform2iv(this.addr,t)}function _m(i,t){i.uniform3iv(this.addr,t)}function ym(i,t){i.uniform4iv(this.addr,t)}function Mm(i,t){i.uniform1uiv(this.addr,t)}function wm(i,t){i.uniform2uiv(this.addr,t)}function Sm(i,t){i.uniform3uiv(this.addr,t)}function bm(i,t){i.uniform4uiv(this.addr,t)}function Em(i,t,e){const n=this.cache,s=t.length,r=qr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lh,r[o])}function Tm(i,t,e){const n=this.cache,s=t.length,r=qr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hh,r[o])}function Am(i,t,e){const n=this.cache,s=t.length,r=qr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||dh,r[o])}function Rm(i,t,e){const n=this.cache,s=t.length,r=qr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ch,r[o])}function Cm(i){switch(i){case 5126:return hm;case 35664:return dm;case 35665:return um;case 35666:return fm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return vm;case 35667:case 35671:return xm;case 35668:case 35672:return _m;case 35669:case 35673:return ym;case 5125:return Mm;case 36294:return wm;case 36295:return Sm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Rm}}class Pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cm(e.type)}}class Lm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cm(e.type)}}class Dm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Lo=/(\w+)(\])?(\[|\.)?/g;function ql(i,t){i.seq.push(t),i.map[t.id]=t}function Im(i,t,e){const n=i.name,s=n.length;for(Lo.lastIndex=0;;){const r=Lo.exec(n),o=Lo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ql(e,c===void 0?new Pm(a,i,t):new Lm(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Dm(a),ql(e,d)),e=d}}}class Rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Im(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Yl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Um=37297;let Nm=0;function km(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Fm(i){const t=ae.getPrimaries(ae.workingColorSpace),e=ae.getPrimaries(i);let n;switch(t===e?n="":t===Ur&&e===Ir?n="LinearDisplayP3ToLinearSRGB":t===Ir&&e===Ur&&(n="LinearSRGBToLinearDisplayP3"),i){case Qn:case Xr:return[n,"LinearTransferOETF"];case Oe:case $a:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function jl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+km(i.getShaderSource(t),o)}else return s}function Om(i,t){const e=Fm(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Bm(i,t){let e;switch(t){case ed:e="Linear";break;case nd:e="Reinhard";break;case id:e="Cineon";break;case Oa:e="ACESFilmic";break;case rd:e="AgX";break;case od:e="Neutral";break;case sd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const rr=new I;function zm(){ae.getLuminanceCoefficients(rr);const i=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function Gm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Es(i){return i!==""}function Kl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(i){return i.replace(Wm,$m)}const Xm=new Map;function $m(i,t){let e=qt[t];if(e===void 0){const n=Xm.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ra(e)}const qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(i){return i.replace(qm,Ym)}function Ym(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ql(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function jm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function Km(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case Wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ss:t="ENVMAP_MODE_REFRACTION";break}return t}function Jm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oc:t="ENVMAP_BLENDING_MULTIPLY";break;case Qh:t="ENVMAP_BLENDING_MIX";break;case td:t="ENVMAP_BLENDING_ADD";break}return t}function Qm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function t0(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=jm(e),c=Km(e),h=Zm(e),d=Jm(e),u=Qm(e),f=Hm(e),g=Gm(r),v=s.createProgram();let p,m,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`)):(p=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),m=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Bm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Om("linearToOutputTexel",e.outputColorSpace),zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),o=Ra(o),o=Kl(o,e),o=Zl(o,e),a=Ra(a),a=Kl(a,e),a=Zl(a,e),o=Jl(o),a=Jl(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=w+p+o,y=w+m+a,L=Yl(s,s.VERTEX_SHADER,_),A=Yl(s,s.FRAGMENT_SHADER,y);s.attachShader(v,L),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(S){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(L).trim(),N=s.getShaderInfoLog(A).trim();let $=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,A);else{const Y=jl(s,L,"vertex"),X=jl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+V+`
`+Y+`
`+X)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||N==="")&&(B=!1);B&&(S.diagnostics={runnable:$,programLog:V,vertexShader:{log:z,prefix:p},fragmentShader:{log:N,prefix:m}})}s.deleteShader(L),s.deleteShader(A),D=new Rr(s,v),W=Vm(s,v)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let W;this.getAttributes=function(){return W===void 0&&T(this),W};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Um)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=A,this}let e0=0;class n0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new i0(t),e.set(t,n)),n}}class i0{constructor(t){this.id=e0++,this.code=t,this.usedTimes=0}}function s0(i,t,e,n,s,r,o){const a=new qa,l=new n0,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,V,z,N){const $=z.fog,B=N.geometry,Y=x.isMeshStandardMaterial?z.environment:null,X=(x.isMeshStandardMaterial?e:t).get(x.envMap||Y),rt=X&&X.mapping===Wr?X.image.height:null,ct=v[x.type];x.precision!==null&&(g=s.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));const at=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,jt=at!==void 0?at.length:0;let Jt=0;B.morphAttributes.position!==void 0&&(Jt=1),B.morphAttributes.normal!==void 0&&(Jt=2),B.morphAttributes.color!==void 0&&(Jt=3);let j,et,At,gt;if(ct){const qe=_n[ct];j=qe.vertexShader,et=qe.fragmentShader}else j=x.vertexShader,et=x.fragmentShader,l.update(x),At=l.getVertexShaderID(x),gt=l.getFragmentShaderID(x);const Bt=i.getRenderTarget(),Ot=N.isInstancedMesh===!0,Xt=N.isBatchedMesh===!0,Zt=!!x.map,J=!!x.matcap,P=!!X,dt=!!x.aoMap,lt=!!x.lightMap,it=!!x.bumpMap,ut=!!x.normalMap,Nt=!!x.displacementMap,Mt=!!x.emissiveMap,R=!!x.metalnessMap,M=!!x.roughnessMap,O=x.anisotropy>0,K=x.clearcoat>0,Q=x.dispersion>0,Z=x.iridescence>0,Lt=x.sheen>0,ft=x.transmission>0,bt=O&&!!x.anisotropyMap,te=K&&!!x.clearcoatMap,st=K&&!!x.clearcoatNormalMap,Et=K&&!!x.clearcoatRoughnessMap,Gt=Z&&!!x.iridescenceMap,Vt=Z&&!!x.iridescenceThicknessMap,Rt=Lt&&!!x.sheenColorMap,ee=Lt&&!!x.sheenRoughnessMap,$t=!!x.specularMap,fe=!!x.specularColorMap,U=!!x.specularIntensityMap,wt=ft&&!!x.transmissionMap,q=ft&&!!x.thicknessMap,tt=!!x.gradientMap,xt=!!x.alphaMap,St=x.alphaTest>0,ne=!!x.alphaHash,be=!!x.extensions;let $e=Jn;x.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&($e=i.toneMapping);const ie={shaderID:ct,shaderType:x.type,shaderName:x.name,vertexShader:j,fragmentShader:et,defines:x.defines,customVertexShaderID:At,customFragmentShaderID:gt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:Xt,batchingColor:Xt&&N._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&N.instanceColor!==null,instancingMorph:Ot&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:Qn,alphaToCoverage:!!x.alphaToCoverage,map:Zt,matcap:J,envMap:P,envMapMode:P&&X.mapping,envMapCubeUVHeight:rt,aoMap:dt,lightMap:lt,bumpMap:it,normalMap:ut,displacementMap:f&&Nt,emissiveMap:Mt,normalMapObjectSpace:ut&&x.normalMapType===hd,normalMapTangentSpace:ut&&x.normalMapType===jc,metalnessMap:R,roughnessMap:M,anisotropy:O,anisotropyMap:bt,clearcoat:K,clearcoatMap:te,clearcoatNormalMap:st,clearcoatRoughnessMap:Et,dispersion:Q,iridescence:Z,iridescenceMap:Gt,iridescenceThicknessMap:Vt,sheen:Lt,sheenColorMap:Rt,sheenRoughnessMap:ee,specularMap:$t,specularColorMap:fe,specularIntensityMap:U,transmission:ft,transmissionMap:wt,thicknessMap:q,gradientMap:tt,opaque:x.transparent===!1&&x.blending===Ki&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:St,alphaHash:ne,combine:x.combine,mapUv:Zt&&p(x.map.channel),aoMapUv:dt&&p(x.aoMap.channel),lightMapUv:lt&&p(x.lightMap.channel),bumpMapUv:it&&p(x.bumpMap.channel),normalMapUv:ut&&p(x.normalMap.channel),displacementMapUv:Nt&&p(x.displacementMap.channel),emissiveMapUv:Mt&&p(x.emissiveMap.channel),metalnessMapUv:R&&p(x.metalnessMap.channel),roughnessMapUv:M&&p(x.roughnessMap.channel),anisotropyMapUv:bt&&p(x.anisotropyMap.channel),clearcoatMapUv:te&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:st&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(x.sheenRoughnessMap.channel),specularMapUv:$t&&p(x.specularMap.channel),specularColorMapUv:fe&&p(x.specularColorMap.channel),specularIntensityMapUv:U&&p(x.specularIntensityMap.channel),transmissionMapUv:wt&&p(x.transmissionMap.channel),thicknessMapUv:q&&p(x.thicknessMap.channel),alphaMapUv:xt&&p(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ut||O),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Zt||xt),fog:!!$,useFog:x.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:u,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:jt,morphTextureStride:Jt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:Zt&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fn,flipSided:x.side===We,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:be&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&x.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function w(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const V in x.defines)S.push(V),S.push(x.defines[V]);return x.isRawShaderMaterial===!1&&(_(S,x),y(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function _(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function y(x,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),x.push(a.mask)}function L(x){const S=v[x.type];let V;if(S){const z=_n[S];V=zd.clone(z.uniforms)}else V=x.uniforms;return V}function A(x,S){let V;for(let z=0,N=h.length;z<N;z++){const $=h[z];if($.cacheKey===S){V=$,++V.usedTimes;break}}return V===void 0&&(V=new t0(i,S,x,r),h.push(V)),V}function T(x){if(--x.usedTimes===0){const S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),x.destroy()}}function D(x){l.remove(x)}function W(){l.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:L,acquireProgram:A,releaseProgram:T,releaseShaderCache:D,programs:h,dispose:W}}function r0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function o0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ec(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,g,v,p){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},i[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=v,m.group=p),t++,m}function a(d,u,f,g,v,p){const m=o(d,u,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(d,u,f,g,v,p){const m=o(d,u,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||o0),n.length>1&&n.sort(u||tc),s.length>1&&s.sort(u||tc)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function a0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ec,i.set(n,[o])):s>=r.length?(o=new ec,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function l0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ft};break;case"SpotLight":e={position:new I,direction:new I,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function c0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let h0=0;function d0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u0(i){const t=new l0,e=c0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new le,o=new le;function a(c){let h=0,d=0,u=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,w=0,_=0,y=0,L=0,A=0,T=0;c.sort(d0);for(let W=0,x=c.length;W<x;W++){const S=c[W],V=S.color,z=S.intensity,N=S.distance,$=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=V.r*z,d+=V.g*z,u+=V.b*z;else if(S.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(S.sh.coefficients[B],z);T++}else if(S.isDirectionalLight){const B=t.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const Y=S.shadow,X=e.get(S);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=S.shadow.matrix,w++}n.directional[f]=B,f++}else if(S.isSpotLight){const B=t.get(S);B.position.setFromMatrixPosition(S.matrixWorld),B.color.copy(V).multiplyScalar(z),B.distance=N,B.coneCos=Math.cos(S.angle),B.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),B.decay=S.decay,n.spot[v]=B;const Y=S.shadow;if(S.map&&(n.spotLightMap[L]=S.map,L++,Y.updateMatrices(S),S.castShadow&&A++),n.spotLightMatrix[v]=Y.matrix,S.castShadow){const X=e.get(S);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=$,y++}v++}else if(S.isRectAreaLight){const B=t.get(S);B.color.copy(V).multiplyScalar(z),B.halfWidth.set(S.width*.5,0,0),B.halfHeight.set(0,S.height*.5,0),n.rectArea[p]=B,p++}else if(S.isPointLight){const B=t.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),B.distance=S.distance,B.decay=S.decay,S.castShadow){const Y=S.shadow,X=e.get(S);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,X.shadowCameraNear=Y.camera.near,X.shadowCameraFar=Y.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=S.shadow.matrix,_++}n.point[g]=B,g++}else if(S.isHemisphereLight){const B=t.get(S);B.skyColor.copy(S.color).multiplyScalar(z),B.groundColor.copy(S.groundColor).multiplyScalar(z),n.hemi[m]=B,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==p||D.hemiLength!==m||D.numDirectionalShadows!==w||D.numPointShadows!==_||D.numSpotShadows!==y||D.numSpotMaps!==L||D.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=p,D.hemiLength=m,D.numDirectionalShadows=w,D.numPointShadows=_,D.numSpotShadows=y,D.numSpotMaps=L,D.numLightProbes=T,n.version=h0++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){const _=c[m];if(_.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(_.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(_.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function nc(i){const t=new u0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function f0(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new nc(i),t.set(s,[a])):r>=o.length?(a=new nc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class p0 extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class m0 extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v0=`uniform sampler2D shadow_pass;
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
}`;function x0(i,t,e){let n=new Ya;const s=new nt,r=new nt,o=new _e,a=new p0({depthPacking:cd}),l=new m0,c={},h=e.maxTextureSize,d={[Sn]:We,[We]:Sn,[fn]:fn},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:g0,fragmentShader:v0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new mt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let m=this.type;this.render=function(A,T,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const W=i.getRenderTarget(),x=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Zn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const z=m!==Dn&&this.type===Dn,N=m===Dn&&this.type!==Dn;for(let $=0,B=A.length;$<B;$++){const Y=A[$],X=Y.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const rt=X.getFrameExtents();if(s.multiply(rt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,X.mapSize.y=r.y)),X.map===null||z===!0||N===!0){const at=this.type!==Dn?{minFilter:Ye,magFilter:Ye}:{};X.map!==null&&X.map.dispose(),X.map=new _i(s.x,s.y,at),X.map.texture.name=Y.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const ct=X.getViewportCount();for(let at=0;at<ct;at++){const jt=X.getViewport(at);o.set(r.x*jt.x,r.y*jt.y,r.x*jt.z,r.y*jt.w),V.viewport(o),X.updateMatrices(Y,at),n=X.getFrustum(),y(T,D,X.camera,Y,this.type)}X.isPointLightShadow!==!0&&this.type===Dn&&w(X,D),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(W,x,S)};function w(A,T){const D=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new _i(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,D,u,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,D,f,v,null)}function _(A,T,D,W){let x=null;const S=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)x=S;else if(x=D.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const V=x.uuid,z=T.uuid;let N=c[V];N===void 0&&(N={},c[V]=N);let $=N[z];$===void 0&&($=x.clone(),N[z]=$,T.addEventListener("dispose",L)),x=$}if(x.visible=T.visible,x.wireframe=T.wireframe,W===Dn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:d[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const V=i.properties.get(x);V.light=D}return x}function y(A,T,D,W,x){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Dn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const z=t.update(A),N=A.material;if(Array.isArray(N)){const $=z.groups;for(let B=0,Y=$.length;B<Y;B++){const X=$[B],rt=N[X.materialIndex];if(rt&&rt.visible){const ct=_(A,rt,W,x);A.onBeforeShadow(i,A,T,D,z,ct,X),i.renderBufferDirect(D,null,z,ct,A,X),A.onAfterShadow(i,A,T,D,z,ct,X)}}}else if(N.visible){const $=_(A,N,W,x);A.onBeforeShadow(i,A,T,D,z,$,null),i.renderBufferDirect(D,null,z,$,A,null),A.onAfterShadow(i,A,T,D,z,$,null)}}const V=A.children;for(let z=0,N=V.length;z<N;z++)y(V[z],T,D,W,x)}function L(A){A.target.removeEventListener("dispose",L);for(const D in c){const W=c[D],x=A.target.uuid;x in W&&(W[x].dispose(),delete W[x])}}}const _0={[Wo]:Xo,[$o]:jo,[qo]:Ko,[ns]:Yo,[Xo]:Wo,[jo]:$o,[Ko]:qo,[Yo]:ns};function y0(i){function t(){let U=!1;const wt=new _e;let q=null;const tt=new _e(0,0,0,0);return{setMask:function(xt){q!==xt&&!U&&(i.colorMask(xt,xt,xt,xt),q=xt)},setLocked:function(xt){U=xt},setClear:function(xt,St,ne,be,$e){$e===!0&&(xt*=be,St*=be,ne*=be),wt.set(xt,St,ne,be),tt.equals(wt)===!1&&(i.clearColor(xt,St,ne,be),tt.copy(wt))},reset:function(){U=!1,q=null,tt.set(-1,0,0,0)}}}function e(){let U=!1,wt=!1,q=null,tt=null,xt=null;return{setReversed:function(St){wt=St},setTest:function(St){St?At(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(St){q!==St&&!U&&(i.depthMask(St),q=St)},setFunc:function(St){if(wt&&(St=_0[St]),tt!==St){switch(St){case Wo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case $o:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Yo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=St}},setLocked:function(St){U=St},setClear:function(St){xt!==St&&(i.clearDepth(St),xt=St)},reset:function(){U=!1,q=null,tt=null,xt=null}}}function n(){let U=!1,wt=null,q=null,tt=null,xt=null,St=null,ne=null,be=null,$e=null;return{setTest:function(ie){U||(ie?At(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(ie){wt!==ie&&!U&&(i.stencilMask(ie),wt=ie)},setFunc:function(ie,qe,Tn){(q!==ie||tt!==qe||xt!==Tn)&&(i.stencilFunc(ie,qe,Tn),q=ie,tt=qe,xt=Tn)},setOp:function(ie,qe,Tn){(St!==ie||ne!==qe||be!==Tn)&&(i.stencilOp(ie,qe,Tn),St=ie,ne=qe,be=Tn)},setLocked:function(ie){U=ie},setClear:function(ie){$e!==ie&&(i.clearStencil(ie),$e=ie)},reset:function(){U=!1,wt=null,q=null,tt=null,xt=null,St=null,ne=null,be=null,$e=null}}}const s=new t,r=new e,o=new n,a=new WeakMap,l=new WeakMap;let c={},h={},d=new WeakMap,u=[],f=null,g=!1,v=null,p=null,m=null,w=null,_=null,y=null,L=null,A=new Ft(0,0,0),T=0,D=!1,W=null,x=null,S=null,V=null,z=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,B=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=B>=1):Y.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=B>=2);let X=null,rt={};const ct=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),jt=new _e().fromArray(ct),Jt=new _e().fromArray(at);function j(U,wt,q,tt){const xt=new Uint8Array(4),St=i.createTexture();i.bindTexture(U,St),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<q;ne++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(wt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return St}const et={};et[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),At(i.DEPTH_TEST),r.setFunc(ns),lt(!1),it(ul),At(i.CULL_FACE),P(Zn);function At(U){c[U]!==!0&&(i.enable(U),c[U]=!0)}function gt(U){c[U]!==!1&&(i.disable(U),c[U]=!1)}function Bt(U,wt){return h[U]!==wt?(i.bindFramebuffer(U,wt),h[U]=wt,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=wt),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function Ot(U,wt){let q=u,tt=!1;if(U){q=d.get(wt),q===void 0&&(q=[],d.set(wt,q));const xt=U.textures;if(q.length!==xt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let St=0,ne=xt.length;St<ne;St++)q[St]=i.COLOR_ATTACHMENT0+St;q.length=xt.length,tt=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,tt=!0);tt&&i.drawBuffers(q)}function Xt(U){return f!==U?(i.useProgram(U),f=U,!0):!1}const Zt={[hi]:i.FUNC_ADD,[kh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};Zt[Oh]=i.MIN,Zt[Bh]=i.MAX;const J={[zh]:i.ZERO,[Hh]:i.ONE,[Gh]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[$h]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[Vo]:i.ONE_MINUS_SRC_ALPHA,[qh]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[jh]:i.CONSTANT_COLOR,[Kh]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[Jh]:i.ONE_MINUS_CONSTANT_ALPHA};function P(U,wt,q,tt,xt,St,ne,be,$e,ie){if(U===Zn){g===!0&&(gt(i.BLEND),g=!1);return}if(g===!1&&(At(i.BLEND),g=!0),U!==Nh){if(U!==v||ie!==D){if((p!==hi||_!==hi)&&(i.blendEquation(i.FUNC_ADD),p=hi,_=hi),ie)switch(U){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.ONE,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}m=null,w=null,y=null,L=null,A.set(0,0,0),T=0,v=U,D=ie}return}xt=xt||wt,St=St||q,ne=ne||tt,(wt!==p||xt!==_)&&(i.blendEquationSeparate(Zt[wt],Zt[xt]),p=wt,_=xt),(q!==m||tt!==w||St!==y||ne!==L)&&(i.blendFuncSeparate(J[q],J[tt],J[St],J[ne]),m=q,w=tt,y=St,L=ne),(be.equals(A)===!1||$e!==T)&&(i.blendColor(be.r,be.g,be.b,$e),A.copy(be),T=$e),v=U,D=!1}function dt(U,wt){U.side===fn?gt(i.CULL_FACE):At(i.CULL_FACE);let q=U.side===We;wt&&(q=!q),lt(q),U.blending===Ki&&U.transparent===!1?P(Zn):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const tt=U.stencilWrite;o.setTest(tt),tt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Nt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(U){W!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),W=U)}function it(U){U!==Ih?(At(i.CULL_FACE),U!==x&&(U===ul?i.cullFace(i.BACK):U===Uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),x=U}function ut(U){U!==S&&($&&i.lineWidth(U),S=U)}function Nt(U,wt,q){U?(At(i.POLYGON_OFFSET_FILL),(V!==wt||z!==q)&&(i.polygonOffset(wt,q),V=wt,z=q)):gt(i.POLYGON_OFFSET_FILL)}function Mt(U){U?At(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function R(U){U===void 0&&(U=i.TEXTURE0+N-1),X!==U&&(i.activeTexture(U),X=U)}function M(U,wt,q){q===void 0&&(X===null?q=i.TEXTURE0+N-1:q=X);let tt=rt[q];tt===void 0&&(tt={type:void 0,texture:void 0},rt[q]=tt),(tt.type!==U||tt.texture!==wt)&&(X!==q&&(i.activeTexture(q),X=q),i.bindTexture(U,wt||et[U]),tt.type=U,tt.texture=wt)}function O(){const U=rt[X];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Vt(U){jt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),jt.copy(U))}function Rt(U){Jt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Jt.copy(U))}function ee(U,wt){let q=l.get(wt);q===void 0&&(q=new WeakMap,l.set(wt,q));let tt=q.get(U);tt===void 0&&(tt=i.getUniformBlockIndex(wt,U.name),q.set(U,tt))}function $t(U,wt){const tt=l.get(wt).get(U);a.get(wt)!==tt&&(i.uniformBlockBinding(wt,tt,U.__bindingPointIndex),a.set(wt,tt))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},X=null,rt={},h={},d=new WeakMap,u=[],f=null,g=!1,v=null,p=null,m=null,w=null,_=null,y=null,L=null,A=new Ft(0,0,0),T=0,D=!1,W=null,x=null,S=null,V=null,z=null,jt.set(0,0,i.canvas.width,i.canvas.height),Jt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:At,disable:gt,bindFramebuffer:Bt,drawBuffers:Ot,useProgram:Xt,setBlending:P,setMaterial:dt,setFlipSided:lt,setCullFace:it,setLineWidth:ut,setPolygonOffset:Nt,setScissorTest:Mt,activeTexture:R,bindTexture:M,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:Et,texImage3D:Gt,updateUBOMapping:ee,uniformBlockBinding:$t,texStorage2D:te,texStorage3D:st,texSubImage2D:Z,texSubImage3D:Lt,compressedTexSubImage2D:ft,compressedTexSubImage3D:bt,scissor:Vt,viewport:Rt,reset:fe}}function ic(i,t,e,n){const s=M0(n);switch(e){case Vc:return i*t;case Xc:return i*t;case $c:return i*t*2;case Ga:return i*t/s.components*s.byteLength;case Va:return i*t/s.components*s.byteLength;case qc:return i*t*2/s.components*s.byteLength;case Wa:return i*t*2/s.components*s.byteLength;case Wc:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case Xa:return i*t*4/s.components*s.byteLength;case Mr:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:case ia:return Math.max(i,16)*Math.max(t,8)/4;case ta:case na:return Math.max(i,8)*Math.max(t,8)/2;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Er:case Ma:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yc:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ba:case Ea:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function M0(i){switch(i){case Nn:case zc:return{byteLength:1,components:1};case Ps:case Hc:case Us:return{byteLength:2,components:1};case za:case Ha:return{byteLength:2,components:4};case xi:case Ba:case wn:return{byteLength:4,components:1};case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function w0(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return f?new OffscreenCanvas(R,M):kr("canvas")}function v(R,M,O){let K=1;const Q=Mt(R);if((Q.width>O||Q.height>O)&&(K=O/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(K*Q.width),Lt=Math.floor(K*Q.height);d===void 0&&(d=g(Z,Lt));const ft=M?g(Z,Lt):d;return ft.width=Z,ft.height=Lt,ft.getContext("2d").drawImage(R,0,0,Z,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Lt+")."),ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function p(R){return R.generateMipmaps&&R.minFilter!==Ye&&R.minFilter!==pn}function m(R){i.generateMipmap(R)}function w(R,M,O,K,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=M;if(M===i.RED&&(O===i.FLOAT&&(Z=i.R32F),O===i.HALF_FLOAT&&(Z=i.R16F),O===i.UNSIGNED_BYTE&&(Z=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.R8UI),O===i.UNSIGNED_SHORT&&(Z=i.R16UI),O===i.UNSIGNED_INT&&(Z=i.R32UI),O===i.BYTE&&(Z=i.R8I),O===i.SHORT&&(Z=i.R16I),O===i.INT&&(Z=i.R32I)),M===i.RG&&(O===i.FLOAT&&(Z=i.RG32F),O===i.HALF_FLOAT&&(Z=i.RG16F),O===i.UNSIGNED_BYTE&&(Z=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RG8UI),O===i.UNSIGNED_SHORT&&(Z=i.RG16UI),O===i.UNSIGNED_INT&&(Z=i.RG32UI),O===i.BYTE&&(Z=i.RG8I),O===i.SHORT&&(Z=i.RG16I),O===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),O===i.UNSIGNED_INT&&(Z=i.RGB32UI),O===i.BYTE&&(Z=i.RGB8I),O===i.SHORT&&(Z=i.RGB16I),O===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),O===i.UNSIGNED_INT&&(Z=i.RGBA32UI),O===i.BYTE&&(Z=i.RGBA8I),O===i.SHORT&&(Z=i.RGBA16I),O===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),M===i.RGBA){const Lt=Q?Dr:ae.getTransfer(K);O===i.FLOAT&&(Z=i.RGBA32F),O===i.HALF_FLOAT&&(Z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Z=Lt===me?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(R,M){let O;return R?M===null||M===xi||M===rs?O=i.DEPTH24_STENCIL8:M===wn?O=i.DEPTH32F_STENCIL8:M===Ps&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xi||M===rs?O=i.DEPTH_COMPONENT24:M===wn?O=i.DEPTH_COMPONENT32F:M===Ps&&(O=i.DEPTH_COMPONENT16),O}function y(R,M){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ye&&R.minFilter!==pn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function L(R){const M=R.target;M.removeEventListener("dispose",L),T(M),M.isVideoTexture&&h.delete(M)}function A(R){const M=R.target;M.removeEventListener("dispose",A),W(M)}function T(R){const M=n.get(R);if(M.__webglInit===void 0)return;const O=R.source,K=u.get(O);if(K){const Q=K[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&D(R),Object.keys(K).length===0&&u.delete(O)}n.remove(R)}function D(R){const M=n.get(R);i.deleteTexture(M.__webglTexture);const O=R.source,K=u.get(O);delete K[M.__cacheKey],o.memory.textures--}function W(R){const M=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let Q=0;Q<M.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=R.textures;for(let K=0,Q=O.length;K<Q;K++){const Z=n.get(O[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(O[K])}n.remove(R)}let x=0;function S(){x=0}function V(){const R=x;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),x+=1,R}function z(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function N(R,M){const O=n.get(R);if(R.isVideoTexture&&ut(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Jt(O,R,M);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function $(R,M){const O=n.get(R);if(R.version>0&&O.__version!==R.version){Jt(O,R,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function B(R,M){const O=n.get(R);if(R.version>0&&O.__version!==R.version){Jt(O,R,M);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function Y(R,M){const O=n.get(R);if(R.version>0&&O.__version!==R.version){j(O,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}const X={[Lr]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},rt={[Ye]:i.NEAREST,[ad]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},ct={[dd]:i.NEVER,[vd]:i.ALWAYS,[ud]:i.LESS,[Kc]:i.LEQUAL,[fd]:i.EQUAL,[gd]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function at(R,M){if(M.type===wn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===pn||M.magFilter===no||M.magFilter===Bs||M.magFilter===pi||M.minFilter===pn||M.minFilter===no||M.minFilter===Bs||M.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,X[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,X[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,X[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,rt[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,rt[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ct[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ye||M.minFilter!==Bs&&M.minFilter!==pi||M.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function jt(R,M){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",L));const K=M.source;let Q=u.get(K);Q===void 0&&(Q={},u.set(K,Q));const Z=z(M);if(Z!==R.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[Z].usedTimes++;const Lt=Q[R.__cacheKey];Lt!==void 0&&(Q[R.__cacheKey].usedTimes--,Lt.usedTimes===0&&D(M)),R.__cacheKey=Z,R.__webglTexture=Q[Z].texture}return O}function Jt(R,M,O){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);const Q=jt(R,M),Z=M.source;e.bindTexture(K,R.__webglTexture,i.TEXTURE0+O);const Lt=n.get(Z);if(Z.version!==Lt.__version||Q===!0){e.activeTexture(i.TEXTURE0+O);const ft=ae.getPrimaries(ae.workingColorSpace),bt=M.colorSpace===Yn?null:ae.getPrimaries(M.colorSpace),te=M.colorSpace===Yn||ft===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let st=v(M.image,!1,s.maxTextureSize);st=Nt(M,st);const Et=r.convert(M.format,M.colorSpace),Gt=r.convert(M.type);let Vt=w(M.internalFormat,Et,Gt,M.colorSpace,M.isVideoTexture);at(K,M);let Rt;const ee=M.mipmaps,$t=M.isVideoTexture!==!0,fe=Lt.__version===void 0||Q===!0,U=Z.dataReady,wt=y(M,st);if(M.isDepthTexture)Vt=_(M.format===os,M.type),fe&&($t?e.texStorage2D(i.TEXTURE_2D,1,Vt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Vt,st.width,st.height,0,Et,Gt,null));else if(M.isDataTexture)if(ee.length>0){$t&&fe&&e.texStorage2D(i.TEXTURE_2D,wt,Vt,ee[0].width,ee[0].height);for(let q=0,tt=ee.length;q<tt;q++)Rt=ee[q],$t?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Rt.width,Rt.height,Et,Gt,Rt.data):e.texImage2D(i.TEXTURE_2D,q,Vt,Rt.width,Rt.height,0,Et,Gt,Rt.data);M.generateMipmaps=!1}else $t?(fe&&e.texStorage2D(i.TEXTURE_2D,wt,Vt,st.width,st.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,Et,Gt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,st.width,st.height,0,Et,Gt,st.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){$t&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Vt,ee[0].width,ee[0].height,st.depth);for(let q=0,tt=ee.length;q<tt;q++)if(Rt=ee[q],M.format!==mn)if(Et!==null)if($t){if(U)if(M.layerUpdates.size>0){const xt=ic(Rt.width,Rt.height,M.format,M.type);for(const St of M.layerUpdates){const ne=Rt.data.subarray(St*xt/Rt.data.BYTES_PER_ELEMENT,(St+1)*xt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,St,Rt.width,Rt.height,1,Et,ne,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Rt.width,Rt.height,st.depth,Et,Rt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Vt,Rt.width,Rt.height,st.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Rt.width,Rt.height,st.depth,Et,Gt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Vt,Rt.width,Rt.height,st.depth,0,Et,Gt,Rt.data)}else{$t&&fe&&e.texStorage2D(i.TEXTURE_2D,wt,Vt,ee[0].width,ee[0].height);for(let q=0,tt=ee.length;q<tt;q++)Rt=ee[q],M.format!==mn?Et!==null?$t?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Rt.width,Rt.height,Et,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Vt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Rt.width,Rt.height,Et,Gt,Rt.data):e.texImage2D(i.TEXTURE_2D,q,Vt,Rt.width,Rt.height,0,Et,Gt,Rt.data)}else if(M.isDataArrayTexture)if($t){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Vt,st.width,st.height,st.depth),U)if(M.layerUpdates.size>0){const q=ic(st.width,st.height,M.format,M.type);for(const tt of M.layerUpdates){const xt=st.data.subarray(tt*q/st.data.BYTES_PER_ELEMENT,(tt+1)*q/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,st.width,st.height,1,Et,Gt,xt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Et,Gt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,st.width,st.height,st.depth,0,Et,Gt,st.data);else if(M.isData3DTexture)$t?(fe&&e.texStorage3D(i.TEXTURE_3D,wt,Vt,st.width,st.height,st.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Et,Gt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,st.width,st.height,st.depth,0,Et,Gt,st.data);else if(M.isFramebufferTexture){if(fe)if($t)e.texStorage2D(i.TEXTURE_2D,wt,Vt,st.width,st.height);else{let q=st.width,tt=st.height;for(let xt=0;xt<wt;xt++)e.texImage2D(i.TEXTURE_2D,xt,Vt,q,tt,0,Et,Gt,null),q>>=1,tt>>=1}}else if(ee.length>0){if($t&&fe){const q=Mt(ee[0]);e.texStorage2D(i.TEXTURE_2D,wt,Vt,q.width,q.height)}for(let q=0,tt=ee.length;q<tt;q++)Rt=ee[q],$t?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Et,Gt,Rt):e.texImage2D(i.TEXTURE_2D,q,Vt,Et,Gt,Rt);M.generateMipmaps=!1}else if($t){if(fe){const q=Mt(st);e.texStorage2D(i.TEXTURE_2D,wt,Vt,q.width,q.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Gt,st)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Et,Gt,st);p(M)&&m(K),Lt.__version=Z.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function j(R,M,O){if(M.image.length!==6)return;const K=jt(R,M),Q=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+O);const Z=n.get(Q);if(Q.version!==Z.__version||K===!0){e.activeTexture(i.TEXTURE0+O);const Lt=ae.getPrimaries(ae.workingColorSpace),ft=M.colorSpace===Yn?null:ae.getPrimaries(M.colorSpace),bt=M.colorSpace===Yn||Lt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const te=M.isCompressedTexture||M.image[0].isCompressedTexture,st=M.image[0]&&M.image[0].isDataTexture,Et=[];for(let tt=0;tt<6;tt++)!te&&!st?Et[tt]=v(M.image[tt],!0,s.maxCubemapSize):Et[tt]=st?M.image[tt].image:M.image[tt],Et[tt]=Nt(M,Et[tt]);const Gt=Et[0],Vt=r.convert(M.format,M.colorSpace),Rt=r.convert(M.type),ee=w(M.internalFormat,Vt,Rt,M.colorSpace),$t=M.isVideoTexture!==!0,fe=Z.__version===void 0||K===!0,U=Q.dataReady;let wt=y(M,Gt);at(i.TEXTURE_CUBE_MAP,M);let q;if(te){$t&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ee,Gt.width,Gt.height);for(let tt=0;tt<6;tt++){q=Et[tt].mipmaps;for(let xt=0;xt<q.length;xt++){const St=q[xt];M.format!==mn?Vt!==null?$t?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,St.width,St.height,Vt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,ee,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,St.width,St.height,Vt,Rt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,ee,St.width,St.height,0,Vt,Rt,St.data)}}}else{if(q=M.mipmaps,$t&&fe){q.length>0&&wt++;const tt=Mt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ee,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(st){$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Et[tt].width,Et[tt].height,Vt,Rt,Et[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ee,Et[tt].width,Et[tt].height,0,Vt,Rt,Et[tt].data);for(let xt=0;xt<q.length;xt++){const ne=q[xt].image[tt].image;$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,ne.width,ne.height,Vt,Rt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,ee,ne.width,ne.height,0,Vt,Rt,ne.data)}}else{$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Vt,Rt,Et[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ee,Vt,Rt,Et[tt]);for(let xt=0;xt<q.length;xt++){const St=q[xt];$t?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,Vt,Rt,St.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,ee,Vt,Rt,St.image[tt])}}}p(M)&&m(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function et(R,M,O,K,Q,Z){const Lt=r.convert(O.format,O.colorSpace),ft=r.convert(O.type),bt=w(O.internalFormat,Lt,ft,O.colorSpace);if(!n.get(M).__hasExternalTextures){const st=Math.max(1,M.width>>Z),Et=Math.max(1,M.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,bt,st,Et,M.depth,0,Lt,ft,null):e.texImage2D(Q,Z,bt,st,Et,0,Lt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),it(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,n.get(O).__webglTexture,0,lt(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,n.get(O).__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(R,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){const K=M.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Z=_(M.stencilBuffer,Q),Lt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=lt(M);it(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Z,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,R)}else{const K=M.textures;for(let Q=0;Q<K.length;Q++){const Z=K[Q],Lt=r.convert(Z.format,Z.colorSpace),ft=r.convert(Z.type),bt=w(Z.internalFormat,Lt,ft,Z.colorSpace),te=lt(M);O&&it(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,bt,M.width,M.height):it(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,bt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,bt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),N(M.depthTexture,0);const K=n.get(M.depthTexture).__webglTexture,Q=lt(M);if(M.depthTexture.format===Zi)it(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(M.depthTexture.format===os)it(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Bt(R){const M=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){const Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=K}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");gt(M.__webglFramebuffer,R)}else if(O){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),At(M.__webglDepthbuffer[K],R,!1);else{const Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),At(M.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(R,M,O){const K=n.get(R);M!==void 0&&et(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Bt(R)}function Xt(R){const M=R.texture,O=n.get(R),K=n.get(M);R.addEventListener("dispose",A);const Q=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Lt=Q.length>1;if(Lt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,o.memory.textures++),Z){O.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ft]=[];for(let bt=0;bt<M.mipmaps.length;bt++)O.__webglFramebuffer[ft][bt]=i.createFramebuffer()}else O.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ft=0;ft<M.mipmaps.length;ft++)O.__webglFramebuffer[ft]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let ft=0,bt=Q.length;ft<bt;ft++){const te=n.get(Q[ft]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&it(R)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ft=0;ft<Q.length;ft++){const bt=Q[ft];O.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ft]);const te=r.convert(bt.format,bt.colorSpace),st=r.convert(bt.type),Et=w(bt.internalFormat,te,st,bt.colorSpace,R.isXRRenderTarget===!0),Gt=lt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Et,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,O.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),At(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),at(i.TEXTURE_CUBE_MAP,M);for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0)for(let bt=0;bt<M.mipmaps.length;bt++)et(O.__webglFramebuffer[ft][bt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt);else et(O.__webglFramebuffer[ft],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);p(M)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ft=0,bt=Q.length;ft<bt;ft++){const te=Q[ft],st=n.get(te);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),at(i.TEXTURE_2D,te),et(O.__webglFramebuffer,R,te,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),p(te)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,K.__webglTexture),at(ft,M),M.mipmaps&&M.mipmaps.length>0)for(let bt=0;bt<M.mipmaps.length;bt++)et(O.__webglFramebuffer[bt],R,M,i.COLOR_ATTACHMENT0,ft,bt);else et(O.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,ft,0);p(M)&&m(ft),e.unbindTexture()}R.depthBuffer&&Bt(R)}function Zt(R){const M=R.textures;for(let O=0,K=M.length;O<K;O++){const Q=M[O];if(p(Q)){const Z=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Lt=n.get(Q).__webglTexture;e.bindTexture(Z,Lt),m(Z),e.unbindTexture()}}}const J=[],P=[];function dt(R){if(R.samples>0){if(it(R)===!1){const M=R.textures,O=R.width,K=R.height;let Q=i.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(R),ft=M.length>1;if(ft)for(let bt=0;bt<M.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let bt=0;bt<M.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[bt]);const te=n.get(M[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,O,K,0,0,O,K,Q,i.NEAREST),l===!0&&(J.length=0,P.length=0,J.push(i.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(J.push(Z),P.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let bt=0;bt<M.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[bt]);const te=n.get(M[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function lt(R){return Math.min(s.maxSamples,R.samples)}function it(R){const M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ut(R){const M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Nt(R,M){const O=R.colorSpace,K=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Qn&&O!==Yn&&(ae.getTransfer(O)===me?(K!==mn||Q!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function Mt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=S,this.setTexture2D=N,this.setTexture2DArray=$,this.setTexture3D=B,this.setTextureCube=Y,this.rebindTextures=Ot,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=it}function S0(i,t){function e(n,s=Yn){let r;const o=ae.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===Ba)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Us)return i.HALF_FLOAT;if(n===Vc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===mn)return i.RGBA;if(n===Xc)return i.LUMINANCE;if(n===$c)return i.LUMINANCE_ALPHA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===Ga)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===qc)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===Mr||n===wr||n===Sr||n===br)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sa||n===ra)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===aa||n===la||n===ca||n===ha||n===da||n===ua||n===fa||n===pa||n===ma||n===ga||n===va||n===xa||n===_a||n===ya)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===aa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===la)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ca)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===da)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ua)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ma)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ga)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Er||n===Ma||n===wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Er)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Sa||n===ba||n===Ea)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Er)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class b0 extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pt extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const E0={type:"move"};class Do{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A0=`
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

}`;class R0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Be,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new kn({vertexShader:T0,fragmentShader:A0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mt(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class C0 extends ls{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const v=new R0,p=e.getContextAttributes();let m=null,w=null;const _=[],y=[],L=new nt;let A=null;const T=new an;T.layers.enable(1),T.viewport=new _e;const D=new an;D.layers.enable(2),D.viewport=new _e;const W=[T,D],x=new b0;x.layers.enable(1),x.layers.enable(2);let S=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let et=_[j];return et===void 0&&(et=new Do,_[j]=et),et.getTargetRaySpace()},this.getControllerGrip=function(j){let et=_[j];return et===void 0&&(et=new Do,_[j]=et),et.getGripSpace()},this.getHand=function(j){let et=_[j];return et===void 0&&(et=new Do,_[j]=et),et.getHandSpace()};function z(j){const et=y.indexOf(j.inputSource);if(et===-1)return;const At=_[et];At!==void 0&&(At.update(j.inputSource,j.frame,c||o),At.dispatchEvent({type:j.type,data:j.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",$);for(let j=0;j<_.length;j++){const et=y[j];et!==null&&(y[j]=null,_[j].disconnect(et))}S=null,V=null,v.reset(),t.setRenderTarget(m),f=null,u=null,d=null,s=null,w=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const et={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new _i(f.framebufferWidth,f.framebufferHeight,{format:mn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let et=null,At=null,gt=null;p.depth&&(gt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=p.stencil?os:Zi,At=p.stencil?rs:xi);const Bt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new _i(u.textureWidth,u.textureHeight,{format:mn,type:Nn,depthTexture:new ah(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(j){for(let et=0;et<j.removed.length;et++){const At=j.removed[et],gt=y.indexOf(At);gt>=0&&(y[gt]=null,_[gt].disconnect(At))}for(let et=0;et<j.added.length;et++){const At=j.added[et];let gt=y.indexOf(At);if(gt===-1){for(let Ot=0;Ot<_.length;Ot++)if(Ot>=y.length){y.push(At),gt=Ot;break}else if(y[Ot]===null){y[Ot]=At,gt=Ot;break}if(gt===-1)break}const Bt=_[gt];Bt&&Bt.connect(At)}}const B=new I,Y=new I;function X(j,et,At){B.setFromMatrixPosition(et.matrixWorld),Y.setFromMatrixPosition(At.matrixWorld);const gt=B.distanceTo(Y),Bt=et.projectionMatrix.elements,Ot=At.projectionMatrix.elements,Xt=Bt[14]/(Bt[10]-1),Zt=Bt[14]/(Bt[10]+1),J=(Bt[9]+1)/Bt[5],P=(Bt[9]-1)/Bt[5],dt=(Bt[8]-1)/Bt[0],lt=(Ot[8]+1)/Ot[0],it=Xt*dt,ut=Xt*lt,Nt=gt/(-dt+lt),Mt=Nt*-dt;if(et.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Mt),j.translateZ(Nt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Bt[10]===-1)j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const R=Xt+Nt,M=Zt+Nt,O=it-Mt,K=ut+(gt-Mt),Q=J*Zt/M*R,Z=P*Zt/M*R;j.projectionMatrix.makePerspective(O,K,Q,Z,R,M),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function rt(j,et){et===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(et.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let et=j.near,At=j.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(At=v.depthFar)),x.near=D.near=T.near=et,x.far=D.far=T.far=At,(S!==x.near||V!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),S=x.near,V=x.far);const gt=j.parent,Bt=x.cameras;rt(x,gt);for(let Ot=0;Ot<Bt.length;Ot++)rt(Bt[Ot],gt);Bt.length===2?X(x,T,D):x.projectionMatrix.copy(T.projectionMatrix),ct(j,x,gt)};function ct(j,et,At){At===null?j.matrix.copy(et.matrixWorld):(j.matrix.copy(At.matrixWorld),j.matrix.invert(),j.matrix.multiply(et.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Aa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let at=null;function jt(j,et){if(h=et.getViewerPose(c||o),g=et,h!==null){const At=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let gt=!1;At.length!==x.cameras.length&&(x.cameras.length=0,gt=!0);for(let Ot=0;Ot<At.length;Ot++){const Xt=At[Ot];let Zt=null;if(f!==null)Zt=f.getViewport(Xt);else{const P=d.getViewSubImage(u,Xt);Zt=P.viewport,Ot===0&&(t.setRenderTargetTextures(w,P.colorTexture,u.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(w))}let J=W[Ot];J===void 0&&(J=new an,J.layers.enable(Ot),J.viewport=new _e,W[Ot]=J),J.matrix.fromArray(Xt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Xt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Ot===0&&(x.matrix.copy(J.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),gt===!0&&x.cameras.push(J)}const Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){const Ot=d.getDepthInformation(At[0]);Ot&&Ot.isValid&&Ot.texture&&v.init(t,Ot,s.renderState)}}for(let At=0;At<_.length;At++){const gt=y[At],Bt=_[At];gt!==null&&Bt!==void 0&&Bt.update(gt,et,c||o)}at&&at(j,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const Jt=new oh;Jt.setAnimationLoop(jt),this.setAnimationLoop=function(j){at=j},this.dispose=function(){}}}const li=new bn,P0=new le;function L0(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ih(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,w,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,w,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===We&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===We&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const w=t.get(m),_=w.envMap,y=w.envMapRotation;_&&(p.envMap.value=_,li.copy(y),li.x*=-1,li.y*=-1,li.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),p.envMapRotation.value.setFromMatrix4(P0.makeRotationFromEuler(li)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const w=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D0(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,_){const y=_.program;n.uniformBlockBinding(w,y)}function c(w,_){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",p));const L=_.program;n.updateUBOMapping(w,L);const A=t.render.frame;r[w.id]!==A&&(u(w),r[w.id]=A)}function h(w){const _=d();w.__bindingPointIndex=_;const y=i.createBuffer(),L=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){const _=s[w.id],y=w.uniforms,L=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,T=y.length;A<T;A++){const D=Array.isArray(y[A])?y[A]:[y[A]];for(let W=0,x=D.length;W<x;W++){const S=D[W];if(f(S,A,W,L)===!0){const V=S.__offset,z=Array.isArray(S.value)?S.value:[S.value];let N=0;for(let $=0;$<z.length;$++){const B=z[$],Y=v(B);typeof B=="number"||typeof B=="boolean"?(S.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,V+N,S.__data)):B.isMatrix3?(S.__data[0]=B.elements[0],S.__data[1]=B.elements[1],S.__data[2]=B.elements[2],S.__data[3]=0,S.__data[4]=B.elements[3],S.__data[5]=B.elements[4],S.__data[6]=B.elements[5],S.__data[7]=0,S.__data[8]=B.elements[6],S.__data[9]=B.elements[7],S.__data[10]=B.elements[8],S.__data[11]=0):(B.toArray(S.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,_,y,L){const A=w.value,T=_+"_"+y;if(L[T]===void 0)return typeof A=="number"||typeof A=="boolean"?L[T]=A:L[T]=A.clone(),!0;{const D=L[T];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return L[T]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(w){const _=w.uniforms;let y=0;const L=16;for(let T=0,D=_.length;T<D;T++){const W=Array.isArray(_[T])?_[T]:[_[T]];for(let x=0,S=W.length;x<S;x++){const V=W[x],z=Array.isArray(V.value)?V.value:[V.value];for(let N=0,$=z.length;N<$;N++){const B=z[N],Y=v(B),X=y%L,rt=X%Y.boundary,ct=X+rt;y+=rt,ct!==0&&L-ct<Y.storage&&(y+=L-ct),V.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=Y.storage}}}const A=y%L;return A>0&&(y+=L-A),w.__size=y,w.__cache={},this}function v(w){const _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function p(w){const _=w.target;_.removeEventListener("dispose",p);const y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class uh{constructor(t={}){const{canvas:e=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=Jn,this.toneMappingExposure=1;const _=this;let y=!1,L=0,A=0,T=null,D=-1,W=null;const x=new _e,S=new _e;let V=null;const z=new Ft(0);let N=0,$=e.width,B=e.height,Y=1,X=null,rt=null;const ct=new _e(0,0,$,B),at=new _e(0,0,$,B);let jt=!1;const Jt=new Ya;let j=!1,et=!1;const At=new le,gt=new le,Bt=new I,Ot=new _e,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function J(){return T===null?Y:1}let P=n;function dt(E,k){return e.getContext(E,k)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fa}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",St,!1),P===null){const k="webgl2";if(P=dt(k,E),P===null)throw dt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let lt,it,ut,Nt,Mt,R,M,O,K,Q,Z,Lt,ft,bt,te,st,Et,Gt,Vt,Rt,ee,$t,fe,U;function wt(){lt=new Op(P),lt.init(),$t=new S0(P,lt),it=new Dp(P,lt,t,$t),ut=new y0(P),it.reverseDepthBuffer&&ut.buffers.depth.setReversed(!0),Nt=new Hp(P),Mt=new r0,R=new w0(P,lt,ut,Mt,it,$t,Nt),M=new Up(_),O=new Fp(_),K=new qd(P),fe=new Pp(P,K),Q=new Bp(P,K,Nt,fe),Z=new Vp(P,Q,K,Nt),Vt=new Gp(P,it,R),st=new Ip(Mt),Lt=new s0(_,M,O,lt,it,fe,st),ft=new L0(_,Mt),bt=new a0,te=new f0(lt),Gt=new Cp(_,M,O,ut,Z,u,l),Et=new x0(_,Z,it),U=new D0(P,Nt,it,ut),Rt=new Lp(P,lt,Nt),ee=new zp(P,lt,Nt),Nt.programs=Lt.programs,_.capabilities=it,_.extensions=lt,_.properties=Mt,_.renderLists=bt,_.shadowMap=Et,_.state=ut,_.info=Nt}wt();const q=new C0(_,P);this.xr=q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=lt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=lt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize($,B,!1))},this.getSize=function(E){return E.set($,B)},this.setSize=function(E,k,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,B=k,e.width=Math.floor(E*Y),e.height=Math.floor(k*Y),H===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set($*Y,B*Y).floor()},this.setDrawingBufferSize=function(E,k,H){$=E,B=k,Y=H,e.width=Math.floor(E*H),e.height=Math.floor(k*H),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(x)},this.getViewport=function(E){return E.copy(ct)},this.setViewport=function(E,k,H,G){E.isVector4?ct.set(E.x,E.y,E.z,E.w):ct.set(E,k,H,G),ut.viewport(x.copy(ct).multiplyScalar(Y).round())},this.getScissor=function(E){return E.copy(at)},this.setScissor=function(E,k,H,G){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,k,H,G),ut.scissor(S.copy(at).multiplyScalar(Y).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(E){ut.setScissorTest(jt=E)},this.setOpaqueSort=function(E){X=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(E=!0,k=!0,H=!0){let G=0;if(E){let F=!1;if(T!==null){const ot=T.texture.format;F=ot===Xa||ot===Wa||ot===Va}if(F){const ot=T.texture.type,_t=ot===Nn||ot===xi||ot===Ps||ot===rs||ot===za||ot===Ha,Ct=Gt.getClearColor(),Dt=Gt.getClearAlpha(),zt=Ct.r,Ht=Ct.g,It=Ct.b;_t?(f[0]=zt,f[1]=Ht,f[2]=It,f[3]=Dt,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=zt,g[1]=Ht,g[2]=It,g[3]=Dt,P.clearBufferiv(P.COLOR,0,g))}else G|=P.COLOR_BUFFER_BIT}k&&(G|=P.DEPTH_BUFFER_BIT,P.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),bt.dispose(),te.dispose(),Mt.dispose(),M.dispose(),O.dispose(),Z.dispose(),fe.dispose(),U.dispose(),Lt.dispose(),q.dispose(),q.removeEventListener("sessionstart",sl),q.removeEventListener("sessionend",rl),ni.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const E=Nt.autoReset,k=Et.enabled,H=Et.autoUpdate,G=Et.needsUpdate,F=Et.type;wt(),Nt.autoReset=E,Et.enabled=k,Et.autoUpdate=H,Et.needsUpdate=G,Et.type=F}function St(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ne(E){const k=E.target;k.removeEventListener("dispose",ne),be(k)}function be(E){$e(E),Mt.remove(E)}function $e(E){const k=Mt.get(E).programs;k!==void 0&&(k.forEach(function(H){Lt.releaseProgram(H)}),E.isShaderMaterial&&Lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,H,G,F,ot){k===null&&(k=Xt);const _t=F.isMesh&&F.matrixWorld.determinant()<0,Ct=Ch(E,k,H,G,F);ut.setMaterial(G,_t);let Dt=H.index,zt=1;if(G.wireframe===!0){if(Dt=Q.getWireframeAttribute(H),Dt===void 0)return;zt=2}const Ht=H.drawRange,It=H.attributes.position;let ce=Ht.start*zt,pe=(Ht.start+Ht.count)*zt;ot!==null&&(ce=Math.max(ce,ot.start*zt),pe=Math.min(pe,(ot.start+ot.count)*zt)),Dt!==null?(ce=Math.max(ce,0),pe=Math.min(pe,Dt.count)):It!=null&&(ce=Math.max(ce,0),pe=Math.min(pe,It.count));const xe=pe-ce;if(xe<0||xe===1/0)return;fe.setup(F,G,Ct,H,Dt);let Ze,re=Rt;if(Dt!==null&&(Ze=K.get(Dt),re=ee,re.setIndex(Ze)),F.isMesh)G.wireframe===!0?(ut.setLineWidth(G.wireframeLinewidth*J()),re.setMode(P.LINES)):re.setMode(P.TRIANGLES);else if(F.isLine){let kt=G.linewidth;kt===void 0&&(kt=1),ut.setLineWidth(kt*J()),F.isLineSegments?re.setMode(P.LINES):F.isLineLoop?re.setMode(P.LINE_LOOP):re.setMode(P.LINE_STRIP)}else F.isPoints?re.setMode(P.POINTS):F.isSprite&&re.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)re.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))re.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const kt=F._multiDrawStarts,Ue=F._multiDrawCounts,oe=F._multiDrawCount,ln=Dt?K.get(Dt).bytesPerElement:1,Ei=Mt.get(G).currentProgram.getUniforms();for(let Je=0;Je<oe;Je++)Ei.setValue(P,"_gl_DrawID",Je),re.render(kt[Je]/ln,Ue[Je])}else if(F.isInstancedMesh)re.renderInstances(ce,xe,F.count);else if(H.isInstancedBufferGeometry){const kt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ue=Math.min(H.instanceCount,kt);re.renderInstances(ce,xe,Ue)}else re.render(ce,xe)};function ie(E,k,H){E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=We,E.needsUpdate=!0,Os(E,k,H),E.side=Sn,E.needsUpdate=!0,Os(E,k,H),E.side=fn):Os(E,k,H)}this.compile=function(E,k,H=null){H===null&&(H=E),p=te.get(H),p.init(k),w.push(p),H.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==H&&E.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const G=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ot=F.material;if(ot)if(Array.isArray(ot))for(let _t=0;_t<ot.length;_t++){const Ct=ot[_t];ie(Ct,H,F),G.add(Ct)}else ie(ot,H,F),G.add(ot)}),w.pop(),p=null,G},this.compileAsync=function(E,k,H=null){const G=this.compile(E,k,H);return new Promise(F=>{function ot(){if(G.forEach(function(_t){Mt.get(_t).currentProgram.isReady()&&G.delete(_t)}),G.size===0){F(E);return}setTimeout(ot,10)}lt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let qe=null;function Tn(E){qe&&qe(E)}function sl(){ni.stop()}function rl(){ni.start()}const ni=new oh;ni.setAnimationLoop(Tn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(E){qe=E,q.setAnimationLoop(E),E===null?ni.stop():ni.start()},q.addEventListener("sessionstart",sl),q.addEventListener("sessionend",rl),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(k),k=q.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,k,T),p=te.get(E,w.length),p.init(k),w.push(p),gt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Jt.setFromProjectionMatrix(gt),et=this.localClippingEnabled,j=st.init(this.clippingPlanes,et),v=bt.get(E,m.length),v.init(),m.push(v),q.enabled===!0&&q.isPresenting===!0){const ot=_.xr.getDepthSensingMesh();ot!==null&&Jr(ot,k,-1/0,_.sortObjects)}Jr(E,k,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(X,rt),Zt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Zt&&Gt.addToRenderList(v,E),this.info.render.frame++,j===!0&&st.beginShadows();const H=p.state.shadowsArray;Et.render(H,E,k),j===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=v.opaque,F=v.transmissive;if(p.setupLights(),k.isArrayCamera){const ot=k.cameras;if(F.length>0)for(let _t=0,Ct=ot.length;_t<Ct;_t++){const Dt=ot[_t];al(G,F,E,Dt)}Zt&&Gt.render(E);for(let _t=0,Ct=ot.length;_t<Ct;_t++){const Dt=ot[_t];ol(v,E,Dt,Dt.viewport)}}else F.length>0&&al(G,F,E,k),Zt&&Gt.render(E),ol(v,E,k);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(_,E,k),fe.resetDefaultState(),D=-1,W=null,w.pop(),w.length>0?(p=w[w.length-1],j===!0&&st.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Jr(E,k,H,G){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Jt.intersectsSprite(E)){G&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(gt);const _t=Z.update(E),Ct=E.material;Ct.visible&&v.push(E,_t,Ct,H,Ot.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Jt.intersectsObject(E))){const _t=Z.update(E),Ct=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ot.copy(_t.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(gt)),Array.isArray(Ct)){const Dt=_t.groups;for(let zt=0,Ht=Dt.length;zt<Ht;zt++){const It=Dt[zt],ce=Ct[It.materialIndex];ce&&ce.visible&&v.push(E,_t,ce,H,Ot.z,It)}}else Ct.visible&&v.push(E,_t,Ct,H,Ot.z,null)}}const ot=E.children;for(let _t=0,Ct=ot.length;_t<Ct;_t++)Jr(ot[_t],k,H,G)}function ol(E,k,H,G){const F=E.opaque,ot=E.transmissive,_t=E.transparent;p.setupLightsView(H),j===!0&&st.setGlobalState(_.clippingPlanes,H),G&&ut.viewport(x.copy(G)),F.length>0&&Fs(F,k,H),ot.length>0&&Fs(ot,k,H),_t.length>0&&Fs(_t,k,H),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function al(E,k,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new _i(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Us:Nn,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const ot=p.state.transmissionRenderTarget[G.id],_t=G.viewport||x;ot.setSize(_t.z,_t.w);const Ct=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(z),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),Zt&&Gt.render(H);const Dt=_.toneMapping;_.toneMapping=Jn;const zt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),j===!0&&st.setGlobalState(_.clippingPlanes,G),Fs(E,H,G),R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let It=0,ce=k.length;It<ce;It++){const pe=k[It],xe=pe.object,Ze=pe.geometry,re=pe.material,kt=pe.group;if(re.side===fn&&xe.layers.test(G.layers)){const Ue=re.side;re.side=We,re.needsUpdate=!0,ll(xe,H,G,Ze,re,kt),re.side=Ue,re.needsUpdate=!0,Ht=!0}}Ht===!0&&(R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot))}_.setRenderTarget(Ct),_.setClearColor(z,N),zt!==void 0&&(G.viewport=zt),_.toneMapping=Dt}function Fs(E,k,H){const G=k.isScene===!0?k.overrideMaterial:null;for(let F=0,ot=E.length;F<ot;F++){const _t=E[F],Ct=_t.object,Dt=_t.geometry,zt=G===null?_t.material:G,Ht=_t.group;Ct.layers.test(H.layers)&&ll(Ct,k,H,Dt,zt,Ht)}}function ll(E,k,H,G,F,ot){E.onBeforeRender(_,k,H,G,F,ot),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(_,k,H,G,E,ot),F.transparent===!0&&F.side===fn&&F.forceSinglePass===!1?(F.side=We,F.needsUpdate=!0,_.renderBufferDirect(H,k,G,F,E,ot),F.side=Sn,F.needsUpdate=!0,_.renderBufferDirect(H,k,G,F,E,ot),F.side=fn):_.renderBufferDirect(H,k,G,F,E,ot),E.onAfterRender(_,k,H,G,F,ot)}function Os(E,k,H){k.isScene!==!0&&(k=Xt);const G=Mt.get(E),F=p.state.lights,ot=p.state.shadowsArray,_t=F.state.version,Ct=Lt.getParameters(E,F.state,ot,k,H),Dt=Lt.getProgramCacheKey(Ct);let zt=G.programs;G.environment=E.isMeshStandardMaterial?k.environment:null,G.fog=k.fog,G.envMap=(E.isMeshStandardMaterial?O:M).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",ne),zt=new Map,G.programs=zt);let Ht=zt.get(Dt);if(Ht!==void 0){if(G.currentProgram===Ht&&G.lightsStateVersion===_t)return hl(E,Ct),Ht}else Ct.uniforms=Lt.getUniforms(E),E.onBeforeCompile(Ct,_),Ht=Lt.acquireProgram(Ct,Dt),zt.set(Dt,Ht),G.uniforms=Ct.uniforms;const It=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=st.uniform),hl(E,Ct),G.needsLights=Lh(E),G.lightsStateVersion=_t,G.needsLights&&(It.ambientLightColor.value=F.state.ambient,It.lightProbe.value=F.state.probe,It.directionalLights.value=F.state.directional,It.directionalLightShadows.value=F.state.directionalShadow,It.spotLights.value=F.state.spot,It.spotLightShadows.value=F.state.spotShadow,It.rectAreaLights.value=F.state.rectArea,It.ltc_1.value=F.state.rectAreaLTC1,It.ltc_2.value=F.state.rectAreaLTC2,It.pointLights.value=F.state.point,It.pointLightShadows.value=F.state.pointShadow,It.hemisphereLights.value=F.state.hemi,It.directionalShadowMap.value=F.state.directionalShadowMap,It.directionalShadowMatrix.value=F.state.directionalShadowMatrix,It.spotShadowMap.value=F.state.spotShadowMap,It.spotLightMatrix.value=F.state.spotLightMatrix,It.spotLightMap.value=F.state.spotLightMap,It.pointShadowMap.value=F.state.pointShadowMap,It.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Ht,G.uniformsList=null,Ht}function cl(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=Rr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function hl(E,k){const H=Mt.get(E);H.outputColorSpace=k.outputColorSpace,H.batching=k.batching,H.batchingColor=k.batchingColor,H.instancing=k.instancing,H.instancingColor=k.instancingColor,H.instancingMorph=k.instancingMorph,H.skinning=k.skinning,H.morphTargets=k.morphTargets,H.morphNormals=k.morphNormals,H.morphColors=k.morphColors,H.morphTargetsCount=k.morphTargetsCount,H.numClippingPlanes=k.numClippingPlanes,H.numIntersection=k.numClipIntersection,H.vertexAlphas=k.vertexAlphas,H.vertexTangents=k.vertexTangents,H.toneMapping=k.toneMapping}function Ch(E,k,H,G,F){k.isScene!==!0&&(k=Xt),R.resetTextureUnits();const ot=k.fog,_t=G.isMeshStandardMaterial?k.environment:null,Ct=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Qn,Dt=(G.isMeshStandardMaterial?O:M).get(G.envMap||_t),zt=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ht=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),It=!!H.morphAttributes.position,ce=!!H.morphAttributes.normal,pe=!!H.morphAttributes.color;let xe=Jn;G.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(xe=_.toneMapping);const Ze=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,re=Ze!==void 0?Ze.length:0,kt=Mt.get(G),Ue=p.state.lights;if(j===!0&&(et===!0||E!==W)){const rn=E===W&&G.id===D;st.setState(G,E,rn)}let oe=!1;G.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ue.state.version||kt.outputColorSpace!==Ct||F.isBatchedMesh&&kt.batching===!1||!F.isBatchedMesh&&kt.batching===!0||F.isBatchedMesh&&kt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&kt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&kt.instancing===!1||!F.isInstancedMesh&&kt.instancing===!0||F.isSkinnedMesh&&kt.skinning===!1||!F.isSkinnedMesh&&kt.skinning===!0||F.isInstancedMesh&&kt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&kt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&kt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&kt.instancingMorph===!1&&F.morphTexture!==null||kt.envMap!==Dt||G.fog===!0&&kt.fog!==ot||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==st.numPlanes||kt.numIntersection!==st.numIntersection)||kt.vertexAlphas!==zt||kt.vertexTangents!==Ht||kt.morphTargets!==It||kt.morphNormals!==ce||kt.morphColors!==pe||kt.toneMapping!==xe||kt.morphTargetsCount!==re)&&(oe=!0):(oe=!0,kt.__version=G.version);let ln=kt.currentProgram;oe===!0&&(ln=Os(G,k,F));let Ei=!1,Je=!1,Qr=!1;const ye=ln.getUniforms(),Bn=kt.uniforms;if(ut.useProgram(ln.program)&&(Ei=!0,Je=!0,Qr=!0),G.id!==D&&(D=G.id,Je=!0),Ei||W!==E){it.reverseDepthBuffer?(At.copy(E.projectionMatrix),Md(At),wd(At),ye.setValue(P,"projectionMatrix",At)):ye.setValue(P,"projectionMatrix",E.projectionMatrix),ye.setValue(P,"viewMatrix",E.matrixWorldInverse);const rn=ye.map.cameraPosition;rn!==void 0&&rn.setValue(P,Bt.setFromMatrixPosition(E.matrixWorld)),it.logarithmicDepthBuffer&&ye.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ye.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,Je=!0,Qr=!0)}if(F.isSkinnedMesh){ye.setOptional(P,F,"bindMatrix"),ye.setOptional(P,F,"bindMatrixInverse");const rn=F.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),ye.setValue(P,"boneTexture",rn.boneTexture,R))}F.isBatchedMesh&&(ye.setOptional(P,F,"batchingTexture"),ye.setValue(P,"batchingTexture",F._matricesTexture,R),ye.setOptional(P,F,"batchingIdTexture"),ye.setValue(P,"batchingIdTexture",F._indirectTexture,R),ye.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&ye.setValue(P,"batchingColorTexture",F._colorsTexture,R));const to=H.morphAttributes;if((to.position!==void 0||to.normal!==void 0||to.color!==void 0)&&Vt.update(F,H,ln),(Je||kt.receiveShadow!==F.receiveShadow)&&(kt.receiveShadow=F.receiveShadow,ye.setValue(P,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Bn.envMap.value=Dt,Bn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&k.environment!==null&&(Bn.envMapIntensity.value=k.environmentIntensity),Je&&(ye.setValue(P,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&Ph(Bn,Qr),ot&&G.fog===!0&&ft.refreshFogUniforms(Bn,ot),ft.refreshMaterialUniforms(Bn,G,Y,B,p.state.transmissionRenderTarget[E.id]),Rr.upload(P,cl(kt),Bn,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Rr.upload(P,cl(kt),Bn,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ye.setValue(P,"center",F.center),ye.setValue(P,"modelViewMatrix",F.modelViewMatrix),ye.setValue(P,"normalMatrix",F.normalMatrix),ye.setValue(P,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const rn=G.uniformsGroups;for(let eo=0,Dh=rn.length;eo<Dh;eo++){const dl=rn[eo];U.update(dl,ln),U.bind(dl,ln)}}return ln}function Ph(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Lh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,k,H){Mt.get(E.texture).__webglTexture=k,Mt.get(E.depthTexture).__webglTexture=H;const G=Mt.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){const H=Mt.get(E);H.__webglFramebuffer=k,H.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,H=0){T=E,L=k,A=H;let G=!0,F=null,ot=!1,_t=!1;if(E){const Dt=Mt.get(E);if(Dt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(Dt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Dt.__hasExternalTextures)R.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const It=E.depthTexture;if(Dt.__boundDepthTexture!==It){if(It!==null&&Mt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(_t=!0);const Ht=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?F=Ht[k][H]:F=Ht[k],ot=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?F=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?F=Ht[H]:F=Ht,x.copy(E.viewport),S.copy(E.scissor),V=E.scissorTest}else x.copy(ct).multiplyScalar(Y).floor(),S.copy(at).multiplyScalar(Y).floor(),V=jt;if(ut.bindFramebuffer(P.FRAMEBUFFER,F)&&G&&ut.drawBuffers(E,F),ut.viewport(x),ut.scissor(S),ut.setScissorTest(V),ot){const Dt=Mt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,Dt.__webglTexture,H)}else if(_t){const Dt=Mt.get(E.texture),zt=k||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dt.__webglTexture,H||0,zt)}D=-1},this.readRenderTargetPixels=function(E,k,H,G,F,ot,_t){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Ct=Ct[_t]),Ct){ut.bindFramebuffer(P.FRAMEBUFFER,Ct);try{const Dt=E.texture,zt=Dt.format,Ht=Dt.type;if(!it.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-G&&H>=0&&H<=E.height-F&&P.readPixels(k,H,G,F,$t.convert(zt),$t.convert(Ht),ot)}finally{const Dt=T!==null?Mt.get(T).__webglFramebuffer:null;ut.bindFramebuffer(P.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,k,H,G,F,ot,_t){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Ct=Ct[_t]),Ct){const Dt=E.texture,zt=Dt.format,Ht=Dt.type;if(!it.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-G&&H>=0&&H<=E.height-F){ut.bindFramebuffer(P.FRAMEBUFFER,Ct);const It=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,It),P.bufferData(P.PIXEL_PACK_BUFFER,ot.byteLength,P.STREAM_READ),P.readPixels(k,H,G,F,$t.convert(zt),$t.convert(Ht),0);const ce=T!==null?Mt.get(T).__webglFramebuffer:null;ut.bindFramebuffer(P.FRAMEBUFFER,ce);const pe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await yd(P,pe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,It),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ot),P.deleteBuffer(It),P.deleteSync(pe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,H=0){E.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);const G=Math.pow(2,-H),F=Math.floor(E.image.width*G),ot=Math.floor(E.image.height*G),_t=k!==null?k.x:0,Ct=k!==null?k.y:0;R.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,_t,Ct,F,ot),ut.unbindTexture()},this.copyTextureToTexture=function(E,k,H=null,G=null,F=0){E.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],k=arguments[2],F=arguments[3]||0,H=null);let ot,_t,Ct,Dt,zt,Ht;H!==null?(ot=H.max.x-H.min.x,_t=H.max.y-H.min.y,Ct=H.min.x,Dt=H.min.y):(ot=E.image.width,_t=E.image.height,Ct=0,Dt=0),G!==null?(zt=G.x,Ht=G.y):(zt=0,Ht=0);const It=$t.convert(k.format),ce=$t.convert(k.type);R.setTexture2D(k,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);const pe=P.getParameter(P.UNPACK_ROW_LENGTH),xe=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ze=P.getParameter(P.UNPACK_SKIP_PIXELS),re=P.getParameter(P.UNPACK_SKIP_ROWS),kt=P.getParameter(P.UNPACK_SKIP_IMAGES),Ue=E.isCompressedTexture?E.mipmaps[F]:E.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Ue.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ue.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ct),P.pixelStorei(P.UNPACK_SKIP_ROWS,Dt),E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,F,zt,Ht,ot,_t,It,ce,Ue.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,F,zt,Ht,Ue.width,Ue.height,It,Ue.data):P.texSubImage2D(P.TEXTURE_2D,F,zt,Ht,ot,_t,It,ce,Ue),P.pixelStorei(P.UNPACK_ROW_LENGTH,pe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xe),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,re),P.pixelStorei(P.UNPACK_SKIP_IMAGES,kt),F===0&&k.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),ut.unbindTexture()},this.copyTextureToTexture3D=function(E,k,H=null,G=null,F=0){E.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,E=arguments[2],k=arguments[3],F=arguments[4]||0);let ot,_t,Ct,Dt,zt,Ht,It,ce,pe;const xe=E.isCompressedTexture?E.mipmaps[F]:E.image;H!==null?(ot=H.max.x-H.min.x,_t=H.max.y-H.min.y,Ct=H.max.z-H.min.z,Dt=H.min.x,zt=H.min.y,Ht=H.min.z):(ot=xe.width,_t=xe.height,Ct=xe.depth,Dt=0,zt=0,Ht=0),G!==null?(It=G.x,ce=G.y,pe=G.z):(It=0,ce=0,pe=0);const Ze=$t.convert(k.format),re=$t.convert(k.type);let kt;if(k.isData3DTexture)R.setTexture3D(k,0),kt=P.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)R.setTexture2DArray(k,0),kt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);const Ue=P.getParameter(P.UNPACK_ROW_LENGTH),oe=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ln=P.getParameter(P.UNPACK_SKIP_PIXELS),Ei=P.getParameter(P.UNPACK_SKIP_ROWS),Je=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Dt),P.pixelStorei(P.UNPACK_SKIP_ROWS,zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ht),E.isDataTexture||E.isData3DTexture?P.texSubImage3D(kt,F,It,ce,pe,ot,_t,Ct,Ze,re,xe.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(kt,F,It,ce,pe,ot,_t,Ct,Ze,xe.data):P.texSubImage3D(kt,F,It,ce,pe,ot,_t,Ct,Ze,re,xe),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ue),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,oe),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ln),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ei),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Je),F===0&&k.generateMipmaps&&P.generateMipmap(kt),ut.unbindTexture()},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),ut.unbindTexture()},this.resetState=function(){L=0,A=0,T=null,ut.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===$a?"display-p3":"srgb",e.unpackColorSpace=ae.workingColorSpace===Xr?"display-p3":"srgb"}}class Za{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new Za(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fh extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class I0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ta,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new I;class Fr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Fr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jn extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zi;const gs=new I,Hi=new I,Gi=new I,Vi=new nt,vs=new nt,ph=new le,or=new I,xs=new I,ar=new I,sc=new nt,Io=new nt,rc=new nt;class $i extends we{constructor(t=new jn){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new I0(e,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new Fr(n,3,0,!1)),zi.setAttribute("uv",new Fr(n,2,3,!1))}this.geometry=zi,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),ph.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Gi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;lr(or.set(-.5,-.5,0),Gi,o,Hi,s,r),lr(xs.set(.5,-.5,0),Gi,o,Hi,s,r),lr(ar.set(.5,.5,0),Gi,o,Hi,s,r),sc.set(0,0),Io.set(1,0),rc.set(1,1);let a=t.ray.intersectTriangle(or,xs,ar,!1,gs);if(a===null&&(lr(xs.set(-.5,.5,0),Gi,o,Hi,s,r),Io.set(0,1),a=t.ray.intersectTriangle(or,ar,xs,!1,gs),a===null))return;const l=t.ray.origin.distanceTo(gs);l<t.near||l>t.far||e.push({distance:l,point:gs.clone(),uv:nn.getInterpolation(gs,or,xs,ar,sc,Io,rc,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function lr(i,t,e,n,s,r){Vi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(vs.x=r*Vi.x-s*Vi.y,vs.y=s*Vi.x+r*Vi.y):vs.copy(Vi),i.copy(t),i.x+=vs.x,i.y+=vs.y,i.applyMatrix4(ph)}class U0 extends Be{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ye,h=Ye,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oc extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new le,ac=new le,cr=[],lc=new ti,N0=new le,_s=new mt,ys=new wi;class k0 extends mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),lc.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(lc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),ys.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),t.ray.intersectsSphere(ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),ac.multiplyMatrices(n,Wi),_s.matrixWorld=ac,_s.raycast(t,cr);for(let o=0,a=cr.length;o<a;o++){const l=cr[o];l.instanceId=r,l.object=this,e.push(l)}cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new U0(new Float32Array(s*this.count),s,this.count,Ga,wn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Cr extends ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Or=new I,Br=new I,cc=new le,Ms=new $r,hr=new wi,Uo=new I,hc=new I;class mh extends we{constructor(t=new Se,e=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Or.fromBufferAttribute(e,s-1),Br.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Or.distanceTo(Br);t.setAttribute("lineDistance",new ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),hr.radius+=r,t.ray.intersectsSphere(hr)===!1)return;cc.copy(s).invert(),Ms.copy(t.ray).applyMatrix4(cc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=c){const m=h.getX(v),w=h.getX(v+1),_=dr(this,t,Ms,l,m,w);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(f),m=dr(this,t,Ms,l,v,p);m&&e.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=c){const m=dr(this,t,Ms,l,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=dr(this,t,Ms,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Or.fromBufferAttribute(o,s),Br.fromBufferAttribute(o,r),e.distanceSqToSegment(Or,Br,Uo,hc)>n)return;Uo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Uo);if(!(l<t.near||l>t.far))return{distance:l,point:hc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const dc=new I,uc=new I;class fc extends mh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)dc.fromBufferAttribute(e,s),uc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dc.distanceTo(uc);t.setAttribute("lineDistance",new ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zr extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const pc=new le,Ca=new $r,ur=new wi,fr=new I;class Pa extends we{constructor(t=new Se,e=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(s),ur.radius+=r,t.ray.intersectsSphere(ur)===!1)return;pc.copy(s).invert(),Ca.copy(t.ray).applyMatrix4(pc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,v=f;g<v;g++){const p=c.getX(g);fr.fromBufferAttribute(d,p),mc(fr,p,l,s,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,v=f;g<v;g++)fr.fromBufferAttribute(d,g),mc(fr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function mc(i,t,e,n,s,r,o){const a=Ca.distanceSqToPoint(i);if(a<e){const l=new I;Ca.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class hs extends Be{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new nt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,s=[],r=[],o=[],a=new I,l=new le;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ja extends En{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class F0 extends Ja{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Qa(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const pr=new I,No=new Qa,ko=new Qa,Fo=new Qa;class O0 extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(pr.subVectors(s[0],s[1]).add(s[0]),c=pr);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(pr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),No.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,p),ko.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,p),Fo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(No.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ko.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Fo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(No.calc(l),ko.calc(l),Fo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function B0(i,t){const e=1-i;return e*e*t}function z0(i,t){return 2*(1-i)*i*t}function H0(i,t){return i*i*t}function As(i,t,e,n){return B0(i,t)+z0(i,e)+H0(i,n)}function G0(i,t){const e=1-i;return e*e*e*t}function V0(i,t){const e=1-i;return 3*e*e*i*t}function W0(i,t){return 3*(1-i)*i*i*t}function X0(i,t){return i*i*i*t}function Rs(i,t,e,n,s){return G0(i,t)+V0(i,e)+W0(i,n)+X0(i,s)}class gh extends En{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rs(t,s.x,r.x,o.x,a.x),Rs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $0 extends En{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rs(t,s.x,r.x,o.x,a.x),Rs(t,s.y,r.y,o.y,a.y),Rs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vh extends En{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class q0 extends En{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xh extends En{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(As(t,s.x,r.x,o.x),As(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Y0 extends En{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(As(t,s.x,r.x,o.x),As(t,s.y,r.y,o.y),As(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _h extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(gc(a,l.x,c.x,h.x,d.x),gc(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new nt().fromArray(s))}return this}}var La=Object.freeze({__proto__:null,ArcCurve:F0,CatmullRomCurve3:O0,CubicBezierCurve:gh,CubicBezierCurve3:$0,EllipseCurve:Ja,LineCurve:vh,LineCurve3:q0,QuadraticBezierCurve:xh,QuadraticBezierCurve3:Y0,SplineCurve:_h});class j0 extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new La[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new La[s.type]().fromJSON(s))}return this}}class vc extends j0{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new vh(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new xh(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new gh(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new _h(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Ja(t,e,n,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tl extends Se{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,d=new I,u=new nt,f=new I,g=new I,v=new I;let p=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:p=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let w=0;w<=e;w++){const _=n+w*h*s,y=Math.sin(_),L=Math.cos(_);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*y,d.y=t[A].y,d.z=t[A].x*L,o.push(d.x,d.y,d.z),u.x=w/e,u.y=A/(t.length-1),a.push(u.x,u.y);const T=l[3*A+0]*y,D=l[3*A+1],W=l[3*A+0]*L;c.push(T,D,W)}}for(let w=0;w<e;w++)for(let _=0;_<t.length-1;_++){const y=_+w*t.length,L=y,A=y+t.length,T=y+t.length+1,D=y+1;r.push(L,A,D),r.push(T,D,A)}this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("uv",new ge(a,2)),this.setAttribute("normal",new ge(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.points,t.segments,t.phiStart,t.phiLength)}}class Ve extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const v=[],p=n/2;let m=0;w(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(f,2));function w(){const y=new I,L=new I;let A=0;const T=(e-t)/n;for(let D=0;D<=r;D++){const W=[],x=D/r,S=x*(e-t)+t;for(let V=0;V<=s;V++){const z=V/s,N=z*l+a,$=Math.sin(N),B=Math.cos(N);L.x=S*$,L.y=-x*n+p,L.z=S*B,d.push(L.x,L.y,L.z),y.set($,T,B).normalize(),u.push(y.x,y.y,y.z),f.push(z,1-x),W.push(g++)}v.push(W)}for(let D=0;D<s;D++)for(let W=0;W<r;W++){const x=v[W][D],S=v[W+1][D],V=v[W+1][D+1],z=v[W][D+1];t>0&&(h.push(x,S,z),A+=3),e>0&&(h.push(S,V,z),A+=3)}c.addGroup(m,A,0),m+=A}function _(y){const L=g,A=new nt,T=new I;let D=0;const W=y===!0?t:e,x=y===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,p*x,0),u.push(0,x,0),f.push(.5,.5),g++;const S=g;for(let V=0;V<=s;V++){const N=V/s*l+a,$=Math.cos(N),B=Math.sin(N);T.x=W*B,T.y=p*x,T.z=W*$,d.push(T.x,T.y,T.z),u.push(0,x,0),A.x=$*.5+.5,A.y=B*.5*x+.5,f.push(A.x,A.y),g++}for(let V=0;V<s;V++){const z=L+V,N=S+V;y===!0?h.push(N,N+1,z):h.push(N+1,N,z),D+=3}c.addGroup(m,D,y===!0?1:2),m+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qi extends Ve{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Qi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const mr=new I,gr=new I,Oo=new I,vr=new nn;class xc extends Se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Tr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:p,c:m}=vr;if(v.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),vr.getNormal(Oo),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let w=0;w<3;w++){const _=(w+1)%3,y=d[w],L=d[_],A=vr[h[w]],T=vr[h[_]],D=`${y}_${L}`,W=`${L}_${y}`;W in u&&u[W]?(Oo.dot(u[W].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(T.x,T.y,T.z)),u[W]=null):D in u||(u[D]={index0:c[w],index1:c[_],normal:Oo.clone()})}}for(const g in u)if(u[g]){const{index0:v,index1:p}=u[g];mr.fromBufferAttribute(a,v),gr.fromBufferAttribute(a,p),f.push(mr.x,mr.y,mr.z),f.push(gr.x,gr.y,gr.z)}this.setAttribute("position",new ge(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class el extends vc{constructor(t){super(t),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new vc().fromJSON(s))}return this}}const K0={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=yh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=eg(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)d=i[g],u=i[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ls(r,o,e,a,l,f,0),o}};function yh(i,t,e,n,s){let r,o;if(s===ug(i,t,e,n)>0)for(r=t;r<e;r+=n)o=_c(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=_c(r,i[r],i[r+1],o);return o&&Yr(o,o.next)&&(Is(o),o=o.next),o}function yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Yr(e,e.next)||ve(e.prev,e,e.next)===0)){if(Is(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ls(i,t,e,n,s,r,o){if(!i)return;!o&&r&&og(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?J0(i,n,s,r):Z0(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Is(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Q0(yi(i),t,e),Ls(i,t,e,n,s,r,2)):o===2&&tg(i,t,e,n,s,r):Ls(yi(i),t,e,n,s,r,1);break}}}function Z0(i){const t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Yi(s,a,r,l,o,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function J0(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ve(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,v=a>l?a>c?a:c:l>c?l:c,p=h>d?h>u?h:u:d>u?d:u,m=Da(f,g,t,e,n),w=Da(v,p,t,e,n);let _=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=w;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Yi(a,h,l,d,c,u,_.x,_.y)&&ve(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Yi(a,h,l,d,c,u,y.x,y.y)&&ve(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Yi(a,h,l,d,c,u,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=w;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Yi(a,h,l,d,c,u,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Q0(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Yr(s,r)&&Mh(s,n,n.next,r)&&Ds(s,r)&&Ds(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Is(n),Is(n.next),n=i=r),n=n.next}while(n!==i);return yi(n)}function tg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cg(o,a)){let l=wh(o,a);o=yi(o,o.next),l=yi(l,l.next),Ls(o,t,e,n,s,r,0),Ls(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function eg(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=yh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(lg(c));for(s.sort(ng),r=0;r<s.length;r++)e=ig(s[r],e);return e}function ng(i,t){return i.x-t.x}function ig(i,t){const e=sg(i,t);if(!e)return t;const n=wh(e,i);return yi(n,n.next),yi(e,e.next)}function sg(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Yi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Ds(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&rg(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function rg(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function og(i,t,e,n){let s=i;do s.z===0&&(s.z=Da(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ag(s)}function ag(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Da(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function lg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function cg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hg(i,t)&&(Ds(i,t)&&Ds(t,i)&&dg(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||Yr(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Yr(i,t){return i.x===t.x&&i.y===t.y}function Mh(i,t,e,n){const s=_r(ve(i,t,e)),r=_r(ve(i,t,n)),o=_r(ve(e,n,i)),a=_r(ve(e,n,t));return!!(s!==r&&o!==a||s===0&&xr(i,e,t)||r===0&&xr(i,n,t)||o===0&&xr(e,i,n)||a===0&&xr(e,t,n))}function xr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _r(i){return i>0?1:i<0?-1:0}function hg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ds(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function dg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wh(i,t){const e=new Ia(i.i,i.x,i.y),n=new Ia(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _c(i,t,e,n){const s=new Ia(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Is(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ia(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ug(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Cs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Cs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];yc(t),Mc(n,t);let o=t.length;e.forEach(yc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Mc(n,e[l]);const a=K0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function yc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Mc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class jr extends Se{constructor(t=new el([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:fg;let _,y=!1,L,A,T,D;m&&(_=m.getSpacedPoints(h),y=!0,u=!1,L=m.computeFrenetFrames(h,!1),A=new I,T=new I,D=new I),u||(p=0,f=0,g=0,v=0);const W=a.extractPoints(c);let x=W.shape;const S=W.holes;if(!Cs.isClockWise(x)){x=x.reverse();for(let J=0,P=S.length;J<P;J++){const dt=S[J];Cs.isClockWise(dt)&&(S[J]=dt.reverse())}}const z=Cs.triangulateShape(x,S),N=x;for(let J=0,P=S.length;J<P;J++){const dt=S[J];x=x.concat(dt)}function $(J,P,dt){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(P,dt)}const B=x.length,Y=z.length;function X(J,P,dt){let lt,it,ut;const Nt=J.x-P.x,Mt=J.y-P.y,R=dt.x-J.x,M=dt.y-J.y,O=Nt*Nt+Mt*Mt,K=Nt*M-Mt*R;if(Math.abs(K)>Number.EPSILON){const Q=Math.sqrt(O),Z=Math.sqrt(R*R+M*M),Lt=P.x-Mt/Q,ft=P.y+Nt/Q,bt=dt.x-M/Z,te=dt.y+R/Z,st=((bt-Lt)*M-(te-ft)*R)/(Nt*M-Mt*R);lt=Lt+Nt*st-J.x,it=ft+Mt*st-J.y;const Et=lt*lt+it*it;if(Et<=2)return new nt(lt,it);ut=Math.sqrt(Et/2)}else{let Q=!1;Nt>Number.EPSILON?R>Number.EPSILON&&(Q=!0):Nt<-Number.EPSILON?R<-Number.EPSILON&&(Q=!0):Math.sign(Mt)===Math.sign(M)&&(Q=!0),Q?(lt=-Mt,it=Nt,ut=Math.sqrt(O)):(lt=Nt,it=Mt,ut=Math.sqrt(O/2))}return new nt(lt/ut,it/ut)}const rt=[];for(let J=0,P=N.length,dt=P-1,lt=J+1;J<P;J++,dt++,lt++)dt===P&&(dt=0),lt===P&&(lt=0),rt[J]=X(N[J],N[dt],N[lt]);const ct=[];let at,jt=rt.concat();for(let J=0,P=S.length;J<P;J++){const dt=S[J];at=[];for(let lt=0,it=dt.length,ut=it-1,Nt=lt+1;lt<it;lt++,ut++,Nt++)ut===it&&(ut=0),Nt===it&&(Nt=0),at[lt]=X(dt[lt],dt[ut],dt[Nt]);ct.push(at),jt=jt.concat(at)}for(let J=0;J<p;J++){const P=J/p,dt=f*Math.cos(P*Math.PI/2),lt=g*Math.sin(P*Math.PI/2)+v;for(let it=0,ut=N.length;it<ut;it++){const Nt=$(N[it],rt[it],lt);gt(Nt.x,Nt.y,-dt)}for(let it=0,ut=S.length;it<ut;it++){const Nt=S[it];at=ct[it];for(let Mt=0,R=Nt.length;Mt<R;Mt++){const M=$(Nt[Mt],at[Mt],lt);gt(M.x,M.y,-dt)}}}const Jt=g+v;for(let J=0;J<B;J++){const P=u?$(x[J],jt[J],Jt):x[J];y?(T.copy(L.normals[0]).multiplyScalar(P.x),A.copy(L.binormals[0]).multiplyScalar(P.y),D.copy(_[0]).add(T).add(A),gt(D.x,D.y,D.z)):gt(P.x,P.y,0)}for(let J=1;J<=h;J++)for(let P=0;P<B;P++){const dt=u?$(x[P],jt[P],Jt):x[P];y?(T.copy(L.normals[J]).multiplyScalar(dt.x),A.copy(L.binormals[J]).multiplyScalar(dt.y),D.copy(_[J]).add(T).add(A),gt(D.x,D.y,D.z)):gt(dt.x,dt.y,d/h*J)}for(let J=p-1;J>=0;J--){const P=J/p,dt=f*Math.cos(P*Math.PI/2),lt=g*Math.sin(P*Math.PI/2)+v;for(let it=0,ut=N.length;it<ut;it++){const Nt=$(N[it],rt[it],lt);gt(Nt.x,Nt.y,d+dt)}for(let it=0,ut=S.length;it<ut;it++){const Nt=S[it];at=ct[it];for(let Mt=0,R=Nt.length;Mt<R;Mt++){const M=$(Nt[Mt],at[Mt],lt);y?gt(M.x,M.y+_[h-1].y,_[h-1].x+dt):gt(M.x,M.y,d+dt)}}}j(),et();function j(){const J=s.length/3;if(u){let P=0,dt=B*P;for(let lt=0;lt<Y;lt++){const it=z[lt];Bt(it[2]+dt,it[1]+dt,it[0]+dt)}P=h+p*2,dt=B*P;for(let lt=0;lt<Y;lt++){const it=z[lt];Bt(it[0]+dt,it[1]+dt,it[2]+dt)}}else{for(let P=0;P<Y;P++){const dt=z[P];Bt(dt[2],dt[1],dt[0])}for(let P=0;P<Y;P++){const dt=z[P];Bt(dt[0]+B*h,dt[1]+B*h,dt[2]+B*h)}}n.addGroup(J,s.length/3-J,0)}function et(){const J=s.length/3;let P=0;At(N,P),P+=N.length;for(let dt=0,lt=S.length;dt<lt;dt++){const it=S[dt];At(it,P),P+=it.length}n.addGroup(J,s.length/3-J,1)}function At(J,P){let dt=J.length;for(;--dt>=0;){const lt=dt;let it=dt-1;it<0&&(it=J.length-1);for(let ut=0,Nt=h+p*2;ut<Nt;ut++){const Mt=B*ut,R=B*(ut+1),M=P+lt+Mt,O=P+it+Mt,K=P+it+R,Q=P+lt+R;Ot(M,O,K,Q)}}}function gt(J,P,dt){l.push(J),l.push(P),l.push(dt)}function Bt(J,P,dt){Xt(J),Xt(P),Xt(dt);const lt=s.length/3,it=w.generateTopUV(n,s,lt-3,lt-2,lt-1);Zt(it[0]),Zt(it[1]),Zt(it[2])}function Ot(J,P,dt,lt){Xt(J),Xt(P),Xt(lt),Xt(P),Xt(dt),Xt(lt);const it=s.length/3,ut=w.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);Zt(ut[0]),Zt(ut[1]),Zt(ut[3]),Zt(ut[1]),Zt(ut[2]),Zt(ut[3])}function Xt(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Zt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new La[s.type]().fromJSON(s)),new jr(n,t.options)}}const fg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,l),new nt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-d),new nt(u,1-g),new nt(v,1-m)]:[new nt(a,1-l),new nt(h,1-d),new nt(f,1-g),new nt(p,1-m)]}};function pg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class je extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new I,u=new I,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const w=[],_=m/n;let y=0;m===0&&o===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){const A=L/e;d.x=-t*Math.cos(s+A*r)*Math.sin(o+_*a),d.y=t*Math.cos(o+_*a),d.z=t*Math.sin(s+A*r)*Math.sin(o+_*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(A+y,1-_),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){const _=h[m][w+1],y=h[m][w],L=h[m+1][w],A=h[m+1][w+1];(m!==0||o>0)&&f.push(_,y,A),(m!==n-1||l<Math.PI)&&f.push(y,L,A)}this.setIndex(f),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Si extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new I,d=new I,u=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,p=f/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,w=(s+1)*f+g;o.push(v,p,w),o.push(p,m,w)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qt extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nl extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Sh extends nl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Bo=new le,wc=new I,Sc=new I;class mg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ya,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(wc),Sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sc),e.updateMatrixWorld(),Bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class gg extends mg{constructor(){super(new ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hr extends nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new gg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class vg extends nl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class xg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=bc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=bc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function bc(){return performance.now()}const Ec=new le;class _g{constructor(t,e,n=0,s=1/0){this.ray=new $r(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ec.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ec),this}intersectObject(t,e=!0,n=[]){return Ua(t,this,n,e),n.sort(Tc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ua(t[s],this,n,e);return n.sort(Tc),n}}function Tc(i,t){return i.distance-t.distance}function Ua(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ua(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fa);const yg=[{id:"construction",name:"СТРОЙКА",icon:"M3 21h18v-2H3zm2-3h3V9H5zm5 0h3V5h-3zm5 0h3v-7h-3zm5 0h1V3h-1z"},{id:"utility",name:"СЕТИ",icon:"M11 2h2v9.2l5.3 5.3-1.4 1.4L12 13V22h-2v-9L5.1 17.9l-1.4-1.4L9 11.2z"},{id:"industry",name:"ПРОМ",icon:"M3 21V9l5 3V9l5 3V9l5 3v9zm2-3h3v3H5zm5 0h3v3h-3zm5 0h3v3h-3z"},{id:"housing",name:"ЖИЛЬЁ",icon:"M4 11 12 4l8 7v9h-6v-6h-4v6H4z"},{id:"service",name:"СЕРВИС",icon:"M4 10h16v10H4zm2-6h12l2 6H4z"},{id:"transport",name:"ТРАНСПОРТ",icon:"M4 16V7h2l2 4h4V5h4v6h2l2-3h2v8H4zm2 2h2v2H6zm12 0h2v2h-2z"},{id:"government",name:"ВЛАСТЬ",icon:"M12 2 3 7v2h18V7zm-7 9v7H3v2h18v-2h-2v-7h-3v7h-2v-7h-2v7H8v-7z"},{id:"demolish",name:"СНОС",icon:"M6 7h12l-1 14H7zm2-4h8l1 3H7z"}],Tt={stroybase:{id:"stroybase",cat:"construction",name:"Стройбаза",short:"СТБ",series:"Стройуправление",cost:28e4,buildDays:0,w:3,h:2,jobs:14,power:.5,heat:0,water:.2,upkeep:5200,pollution:2,crews:2,selfBuild:!0,desc:"Первая постройка республики: контора, автоколонна и краны. Без неё стройка стоит.",tags:["СТРОЙКА"]},avtopark:{id:"avtopark",cat:"construction",name:"Автобаза",short:"АБ",series:"Транспорт",cost:24e4,buildDays:18,w:2,h:2,jobs:10,power:.4,heat:.2,water:.1,upkeep:3800,pollution:1,crews:3,desc:"Гаражи, самосвалы и автокраны. Ускоряет строительство и открывает закупку городского транспорта.",tags:["СТРОЙКА"]},cementplant:{id:"cementplant",cat:"construction",name:"Цементный завод",short:"ЦЕМ",series:"Стройиндустрия",cost:14e5,buildDays:48,w:3,h:2,jobs:38,power:9,heat:0,water:2.2,upkeep:18e3,pollution:17,consumes:{coal:6,ore:2},produces:{cement:10},desc:"Производит цемент для строек. Без угля и руды печи останавливаются.",tags:["ПРОМ","СТРОЙИНДУСТРИЯ"]},brickplant:{id:"brickplant",cat:"construction",name:"Кирпичный завод",short:"КИР",series:"Стройиндустрия",cost:76e4,buildDays:34,w:2,h:2,jobs:26,power:4,heat:0,water:1.2,upkeep:9200,pollution:11,consumes:{coal:3},produces:{bricks:12},desc:"Кирпич и керамические блоки для жилья и административных зданий.",tags:["ПРОМ","СТРОЙИНДУСТРИЯ"]},boiler:{id:"boiler",cat:"utility",name:"Котельная",short:"2×2",series:"Теплосеть",cost:36e4,buildDays:22,w:2,h:2,jobs:8,power:1.8,heat:0,water:.4,upkeep:6800,pollution:5,supplyPower:5,powerRadius:26,supplyHeat:26,heatRadius:15,coal:5.2,desc:"Котельная с турбогенератором: 5 МВт и тепло в радиусе теплотрассы. Первый источник энергии для насосов.",tags:["СЕТИ"]},tpp:{id:"tpp",cat:"utility",name:"ТЭЦ-4",short:"3×3",series:"Энергетика",cost:145e4,buildDays:60,w:3,h:3,jobs:24,power:0,heat:0,water:2,upkeep:26e3,pollution:16,supplyPower:45,supplyHeat:30,powerRadius:45,heatRadius:18,coal:18,desc:"Теплоэлектроцентраль: 45 МВт и 30 ед. тепла. Главный потребитель угля.",tags:["СЕТИ","ПРОМ"]},npp:{id:"npp",cat:"utility",name:"АЭС «Заречье»",short:"АЭС",series:"Атомэнерго",cost:95e5,buildDays:180,w:4,h:4,jobs:140,power:0,heat:0,water:7,upkeep:21e4,pollution:3,supplyPower:260,supplyHeat:45,powerRadius:80,heatRadius:28,desc:"Стратегический атомный проект: 260 МВт и тепло. Строится полгода, требует сотен рабочих.",tags:["СЕТИ","ПРОМ"]},water:{id:"water",cat:"utility",name:"Водонапорная башня",short:"2×2",series:"Водоканал",cost:29e4,buildDays:18,w:2,h:2,jobs:4,power:1,heat:0,water:0,upkeep:3200,pollution:0,supplyWater:30,waterRadius:24,desc:"Водозабор с башней и насосной. Без электричества насосы останавливаются.",tags:["СЕТИ"]},sewage:{id:"sewage",cat:"utility",name:"Очистные сооружения",short:"ОС",series:"Водоканал",cost:54e4,buildDays:30,w:3,h:2,jobs:12,power:2.4,heat:0,water:.8,upkeep:8600,pollution:-6,supplyWater:12,waterRadius:22,desc:"Канализация и биологическая очистка. Снижает загрязнение и увеличивает водоснабжение.",tags:["СЕТИ"]},gas:{id:"gas",cat:"utility",name:"Газораспределительная станция",short:"ГРС",series:"Газпром",cost:68e4,buildDays:26,w:2,h:2,jobs:16,power:1.1,heat:0,water:.2,upkeep:7200,pollution:3,supplyPower:14,powerRadius:34,coal:0,desc:"Газотурбинная станция: 14 МВт без угля. Питает насосы и промзону.",tags:["СЕТИ","ЭНЕРГЕТИКА"]},mine:{id:"mine",cat:"industry",name:"Угольный разрез",short:"3×2",series:"Топливо",cost:69e4,buildDays:36,w:3,h:2,jobs:26,power:6,heat:0,water:1.5,upkeep:12e3,pollution:12,produces:{coal:26},desc:"Открытая добыча бурого угля. Кормит ТЭЦ и котельные, но пылит.",tags:["ПРОМ","ДОБЫЧА"]},ironmine:{id:"ironmine",cat:"industry",name:"Железорудный карьер",short:"РУДА",series:"Горнодобыча",cost:76e4,buildDays:38,w:3,h:2,jobs:28,power:7,heat:0,water:1.2,upkeep:13500,pollution:14,produces:{ore:18},desc:"Добывает железную руду для металлургии. Нужны дороги и электричество.",tags:["ПРОМ","ДОБЫЧА"]},oilwell:{id:"oilwell",cat:"industry",name:"Нефтепромысел",short:"НЕФТЬ",series:"Топливо",cost:92e4,buildDays:42,w:3,h:2,jobs:30,power:8,heat:0,water:1,upkeep:15e3,pollution:15,produces:{oil:14},desc:"Качалки и первичная подготовка нефти. Сырьё для НПЗ и экспорта.",tags:["ПРОМ","ДОБЫЧА"]},logging:{id:"logging",cat:"industry",name:"Лесхоз",short:"ЛЕС",series:"Лесная промышленность",cost:48e4,buildDays:28,w:3,h:2,jobs:22,power:2.5,heat:0,water:.6,upkeep:7200,pollution:4,produces:{timber:12},desc:"Лесозаготовка и пилорама. Даёт древесину для мебели и стройки.",tags:["ПРОМ","ДОБЫЧА"]},steel:{id:"steel",cat:"industry",name:"Металлургический комбинат",short:"МЕТ",series:"Металлургия",cost:22e5,buildDays:70,w:4,h:3,jobs:64,power:18,heat:1.2,water:3.2,upkeep:36e3,pollution:24,consumes:{ore:14,coal:8},produces:{steel:9},desc:"Домны и прокатный стан. Крупнейший потребитель руды и угля, основа экспорта.",tags:["ПРОМ","МЕТАЛЛУРГИЯ"]},refinery:{id:"refinery",cat:"industry",name:"Нефтеперерабатывающий завод",short:"НПЗ",series:"Химия",cost:26e5,buildDays:78,w:4,h:3,jobs:58,power:16,heat:1.5,water:3.5,upkeep:42e3,pollution:26,consumes:{oil:10},produces:{fuel:9,chemicals:3},desc:"Перерабатывает нефть в топливо и химию. Даёт экспортную выручку и снабжает стройку.",tags:["ПРОМ","ХИМИЯ"]},factory:{id:"factory",cat:"industry",name:"Завод им. Кирова",short:"3×2",series:"Машиностроение",cost:78e4,buildDays:40,w:3,h:2,jobs:42,power:8,heat:0,water:2,upkeep:14e3,pollution:14,consumes:{steel:2.2},produces:{machinery:2,goods:1.4},desc:"Выпускает станки, бытовую технику и запчасти. Нужна сталь.",tags:["ПРОМ","МАШИНОСТРОЕНИЕ"]},machine:{id:"machine",cat:"industry",name:"Машиностроительный завод",short:"МАШ",series:"Машиностроение",cost:11e5,buildDays:52,w:3,h:2,jobs:48,power:10,heat:.4,water:2.2,upkeep:19e3,pollution:16,consumes:{steel:3},produces:{machinery:3.2},desc:"Тракторы, экскаваторы и железнодорожные тележки. Экспортный машиностроительный кластер.",tags:["ПРОМ","МАШИНОСТРОЕНИЕ"]},textile:{id:"textile",cat:"industry",name:"Текстильная фабрика",short:"ТКАНЬ",series:"Лёгкая промышленность",cost:78e4,buildDays:38,w:3,h:2,jobs:44,power:5,heat:.8,water:2.4,upkeep:12800,pollution:7,consumes:{chemicals:1.2},produces:{goods:2.4},desc:"Ткани, спецодежда и постельное бельё. Работает на привозной химии.",tags:["ПРОМ","ЛЁГКАЯ"]},furniture:{id:"furniture",cat:"industry",name:"Мебельная фабрика",short:"МЕБЕЛЬ",series:"Лёгкая промышленность",cost:64e4,buildDays:32,w:2,h:2,jobs:30,power:3.5,heat:.4,water:1,upkeep:9800,pollution:6,consumes:{timber:4},produces:{goods:1.8},desc:"Шкафы, столы и стулья из местной древесины.",tags:["ПРОМ","ЛЁГКАЯ"]},electronics:{id:"electronics",cat:"industry",name:"Завод «Квант»",short:"КВАНТ",series:"Электроника",cost:13e5,buildDays:56,w:3,h:2,jobs:40,power:7,heat:.6,water:1.4,upkeep:22e3,pollution:5,consumes:{steel:1,chemicals:1.4},produces:{goods:3.2,electronics:1.2},desc:"Телевизоры, радиоприёмники и бытовая электроника. Высокая добавленная стоимость.",tags:["ПРОМ","ЭЛЕКТРОНИКА"]},bakery:{id:"bakery",cat:"industry",name:"Хлебозавод",short:"ХЛЕБ",series:"Пищепром",cost:62e4,buildDays:30,w:2,h:2,jobs:24,power:2.8,heat:.8,water:1.4,upkeep:8400,pollution:4,produces:{food:4},desc:"Хлеб, батоны и кондитерские изделия для всей республики.",tags:["ПРОМ","ПИЩЕПРОМ"]},dairy:{id:"dairy",cat:"industry",name:"Молокозавод",short:"МОЛОКО",series:"Пищепром",cost:68e4,buildDays:32,w:2,h:2,jobs:22,power:3.2,heat:.8,water:2,upkeep:9e3,pollution:5,produces:{food:3.2},desc:"Молоко, кефир, масло и сыр. Требует много воды и холода.",tags:["ПРОМ","ПИЩЕПРОМ"]},farm:{id:"farm",cat:"industry",name:"Совхоз «Заря»",short:"3×2",series:"Сельское хозяйство",cost:52e4,buildDays:30,w:3,h:2,jobs:20,power:1.4,heat:0,water:2.2,upkeep:6500,pollution:2,produces:{food:2.6},desc:"Ферма с коровником, теплицами и полями. Урожай зависит от сезона.",tags:["ПРОМ","СЕЛЬХОЗ"]},wheat:{id:"wheat",cat:"industry",name:"Пшеничная ферма",short:"ПШЕН",series:"Сельское хозяйство",cost:42e4,buildDays:26,w:3,h:2,jobs:16,power:1.2,heat:0,water:1.8,upkeep:5200,pollution:1,produces:{food:2.2},desc:"Зерновые поля и элеватор. Сезонная уборка урожая.",tags:["ПРОМ","СЕЛЬХОЗ"]},dairyfarm:{id:"dairyfarm",cat:"industry",name:"Молочная ферма",short:"МОЛФ",series:"Сельское хозяйство",cost:46e4,buildDays:28,w:2,h:2,jobs:18,power:1.3,heat:0,water:2,upkeep:5800,pollution:3,produces:{food:2.4},desc:"Коровник, доильный зал и холодильники. Снабжает молокозавод.",tags:["ПРОМ","СЕЛЬХОЗ"]},potato:{id:"potato",cat:"industry",name:"Картофельная ферма",short:"КАРТ",series:"Сельское хозяйство",cost:28e4,buildDays:20,w:2,h:2,jobs:12,power:.8,heat:0,water:1.4,upkeep:3600,pollution:1,produces:{food:1.6},desc:"Поля и овощехранилище. Дешёвый источник продовольствия.",tags:["ПРОМ","СЕЛЬХОЗ"]},warehouse:{id:"warehouse",cat:"industry",name:"Склад ГСМ и товаров",short:"2×2",series:"Логистика",cost:41e4,buildDays:24,w:2,h:2,jobs:10,power:.8,heat:.5,water:.3,upkeep:4e3,pollution:2,storage:300,desc:"Складские площади и автопарк. Увеличивает запасы еды, товаров и материалов.",tags:["ПРОМ","ЛОГИСТИКА"]},panel5:{id:"panel5",cat:"housing",name:"Панельная пятиэтажка",short:"П-5",series:"Серия 1-464",cost:62e4,buildDays:26,w:2,h:2,residents:55,jobs:0,power:1.3,heat:2.6,water:1.1,upkeep:5200,pollution:0,desc:"Массовая панельная серия. Дёшево, быстро, но промерзает по швам.",tags:["ЖИЛЬЁ"]},panel9:{id:"panel9",cat:"housing",name:"Девятиэтажный дом",short:"П-9",series:"Серия 121",cost:89e4,buildDays:34,w:2,h:2,residents:95,jobs:0,power:1.9,heat:3.4,water:1.5,upkeep:8400,pollution:0,desc:"Позднесоветская девятиэтажка с лифтом. Плотное расселение, высокая нагрузка на сети.",tags:["ЖИЛЬЁ"]},khrush:{id:"khrush",cat:"housing",name:"Кирпичная хрущёвка",short:"ХРУЩ",series:"Серия 1-447",cost:54e4,buildDays:24,w:2,h:2,residents:48,jobs:0,power:1.1,heat:2.2,water:.9,upkeep:4400,pollution:0,desc:"Кирпичный дом с маленькими кухнями. Дёшев в обслуживании и быстро строится.",tags:["ЖИЛЬЁ"]},stalin:{id:"stalin",cat:"housing",name:"Сталинка",short:"СТАЛ",series:"Сталинский ампир",cost:98e4,buildDays:40,w:2,h:3,residents:70,jobs:0,power:1.6,heat:3,water:1.3,upkeep:7800,pollution:0,desc:"Дом с высокими потолками, лепниной и шпилем. Престижное жильё для номенклатуры.",tags:["ЖИЛЬЁ"]},newblock:{id:"newblock",cat:"housing",name:"Дом 1990-х",short:"НОВ",series:"Новая застройка",cost:11e5,buildDays:30,w:2,h:2,residents:82,jobs:0,power:1.8,heat:3.1,water:1.4,upkeep:9e3,pollution:0,desc:"Кирпично-монолитный дом с пластиковыми окнами. Символ нового времени.",tags:["ЖИЛЬЁ"]},townhouse:{id:"townhouse",cat:"housing",name:"Таунхаус",short:"ТАУН",series:"Новый быт",cost:46e4,buildDays:22,w:2,h:1,residents:24,jobs:0,power:.6,heat:1.2,water:.6,upkeep:2600,pollution:0,desc:"Сблокированные коттеджи для семей среднего достатка.",tags:["ЖИЛЬЁ"]},modern:{id:"modern",cat:"housing",name:"Современный жилой комплекс",short:"ЖК",series:"Новый проект",cost:19e5,buildDays:55,w:3,h:2,residents:140,jobs:0,power:2.6,heat:4.2,water:2,upkeep:16e3,pollution:0,desc:"Монолитный комплекс с подземной парковкой и детской площадкой. Дорого, но престижно.",tags:["ЖИЛЬЁ"]},house:{id:"house",cat:"housing",name:"Частный дом",short:"1×1",series:"Усадьба",cost:21e4,buildDays:16,w:1,h:1,residents:7,jobs:0,power:.2,heat:.55,water:.3,upkeep:1100,pollution:0,desc:"Небольшой дом с печью и огородом. Хорошо для окраин, где нет теплотрассы.",tags:["ЖИЛЬЁ"]},dorm:{id:"dorm",cat:"housing",name:"Общежитие",short:"2×1",series:"ПТУ",cost:38e4,buildDays:20,w:2,h:1,residents:32,jobs:0,power:1,heat:2,water:1,upkeep:3600,pollution:0,desc:"Комнаты для рабочих и студентов. Тесно, зато быстро заселяется.",tags:["ЖИЛЬЁ"]},shop:{id:"shop",cat:"service",name:"Магазин «ПРОДУКТЫ»",short:"1×1",series:"Торг",cost:19e4,buildDays:12,w:1,h:1,jobs:8,power:.35,heat:.5,water:.3,upkeep:2400,pollution:0,service:{shop:6},desc:"Продаёт еду и товары жителям. Без запасов на складе полки пустеют.",tags:["СЕРВИС"]},kiosk:{id:"kiosk",cat:"service",name:"Ларёк",short:"1×1",series:"Челнок",cost:46e3,buildDays:5,w:1,h:1,jobs:2,power:.08,heat:0,water:0,upkeep:500,pollution:0,service:{shop:3.2},desc:"Быстрый прилавок у дороги. Небольшой радиус, зато почти без затрат.",tags:["СЕРВИС"]},market:{id:"market",cat:"service",name:"Городской рынок",short:"РЫНОК",series:"Торг",cost:38e4,buildDays:18,w:2,h:2,jobs:26,power:.9,heat:.4,water:.5,upkeep:4800,pollution:2,service:{shop:10},desc:"Крытые ряды, мясо, овощи и вещевой рынок. Любимое место горожан.",tags:["СЕРВИС","ТОРГОВЛЯ"]},mall:{id:"mall",cat:"service",name:"Торговый центр",short:"ТЦ",series:"Новый бизнес",cost:11e5,buildDays:34,w:3,h:2,jobs:60,power:2.6,heat:1.6,water:1,upkeep:16e3,pollution:3,service:{shop:15},desc:"Универмаг, бутики и кафе. Символ потребительской революции 1990-х.",tags:["СЕРВИС","ТОРГОВЛЯ"]},school:{id:"school",cat:"service",name:"Школа №3",short:"2×2",series:"Образование",cost:52e4,buildDays:30,w:2,h:2,jobs:18,power:.55,heat:1.7,water:.8,upkeep:7e3,pollution:0,service:{school:8.5},desc:"Школа на 640 мест. Образование повышает шансы детей на будущее.",tags:["СЕРВИС","ОБРАЗОВАНИЕ"]},kindergarten:{id:"kindergarten",cat:"service",name:"Детский сад",short:"САД",series:"Образование",cost:33e4,buildDays:20,w:2,h:1,jobs:12,power:.4,heat:1.2,water:.6,upkeep:4200,pollution:0,service:{school:4},desc:"Ясли и сад для детей рабочих. Помогает молодым семьям.",tags:["СЕРВИС","ОБРАЗОВАНИЕ"]},university:{id:"university",cat:"service",name:"Университет",short:"ВУЗ",series:"Образование",cost:18e5,buildDays:56,w:3,h:3,jobs:50,power:1.8,heat:2.8,water:1.6,upkeep:18e3,pollution:1,service:{school:14},desc:"Главный вуз республики. Готовит инженеров для промышленности.",tags:["СЕРВИС","ОБРАЗОВАНИЕ"]},library:{id:"library",cat:"service",name:"Библиотека",short:"БИБ",series:"Культура",cost:24e4,buildDays:16,w:2,h:1,jobs:8,power:.25,heat:.8,water:.3,upkeep:2800,pollution:0,service:{school:3,park:2},desc:"Книжный фонд и читальный зал. Тихий островок культуры.",tags:["СЕРВИС","КУЛЬТУРА"]},clinic:{id:"clinic",cat:"service",name:"Поликлиника",short:"2×2",series:"Здравоохранение",cost:56e4,buildDays:30,w:2,h:2,jobs:14,power:.7,heat:1.9,water:1,upkeep:8500,pollution:0,service:{health:9},desc:"Районная поликлиника. Снижает последствия эпидемий и повышает доверие.",tags:["СЕРВИС","МЕДИЦИНА"]},hospital:{id:"hospital",cat:"service",name:"Республиканская больница",short:"БОЛЬ",series:"Здравоохранение",cost:135e4,buildDays:46,w:3,h:2,jobs:40,power:1.6,heat:2.8,water:2,upkeep:19e3,pollution:1,service:{health:17},desc:"Стационар, скорая помощь и хирургия. Главная больница республики.",tags:["СЕРВИС","МЕДИЦИНА"]},police:{id:"police",cat:"service",name:"Отделение милиции",short:"МИЛ",series:"Правопорядок",cost:36e4,buildDays:22,w:2,h:1,jobs:16,power:.5,heat:.8,water:.4,upkeep:5200,pollution:0,service:{order:8},desc:"Участковые, дежурная часть и изолятор. Держит улицы в порядке.",tags:["СЕРВИС","ПРАВОПОРЯДОК"]},firestation:{id:"firestation",cat:"service",name:"Пожарная часть",short:"ПОЖ",series:"Безопасность",cost:42e4,buildDays:24,w:2,h:2,jobs:18,power:.6,heat:1,water:.6,upkeep:6400,pollution:0,service:{fire:9},desc:"Пожарные расчёты и гидранты. Снижает ущерб от аварий.",tags:["СЕРВИС","БЕЗОПАСНОСТЬ"]},park:{id:"park",cat:"service",name:"Сквер у ДК",short:"2×2",series:"Отдых",cost:12e4,buildDays:14,w:2,h:2,jobs:2,power:.05,heat:0,water:.6,upkeep:1800,pollution:-3,service:{park:5},desc:"Деревья, фонтан и скамейки. Чистый воздух и место для прогулок.",tags:["СЕРВИС","ОТДЫХ"]},cinema:{id:"cinema",cat:"service",name:"Кинотеатр «Родина»",short:"КИНО",series:"Культура",cost:52e4,buildDays:28,w:2,h:2,jobs:14,power:.9,heat:1.3,water:.6,upkeep:6200,pollution:0,service:{park:8},desc:"Два зала, попкорн и премьеры. Главное развлечение района.",tags:["СЕРВИС","КУЛЬТУРА"]},culture:{id:"culture",cat:"service",name:"Дом культуры",short:"ДК",series:"Культура",cost:48e4,buildDays:26,w:2,h:2,jobs:14,power:.7,heat:1.4,water:.5,upkeep:5600,pollution:0,service:{park:6,school:2},desc:"Кружки, танцы и библиотека. Центр общественной жизни.",tags:["СЕРВИС","КУЛЬТУРА"]},sports:{id:"sports",cat:"service",name:"Спорткомплекс",short:"СПОРТ",series:"Спорт",cost:64e4,buildDays:30,w:2,h:2,jobs:16,power:1.1,heat:1.6,water:1,upkeep:7800,pollution:0,service:{park:7},desc:"Бассейн, зал и секции. Здоровье нации начинается здесь.",tags:["СЕРВИС","СПОРТ"]},stadium:{id:"stadium",cat:"service",name:"Стадион «Труд»",short:"СТАД",series:"Спорт",cost:16e5,buildDays:52,w:4,h:3,jobs:30,power:1.8,heat:1,water:1.8,upkeep:16e3,pollution:0,service:{park:15,order:2},desc:"Футбольное поле, трибуны и легкоатлетические дорожки.",tags:["СЕРВИС","СПОРТ"]},restaurant:{id:"restaurant",cat:"service",name:"Ресторан «Волга»",short:"КАФЕ",series:"Общепит",cost:26e4,buildDays:18,w:1,h:1,jobs:10,power:.3,heat:.5,water:.4,upkeep:3400,pollution:0,service:{park:3,shop:1.5},desc:"Столовая, шашлычная и банкетный зал. Место встреч номенклатуры.",tags:["СЕРВИС","ОБЩЕПИТ"]},rail:{id:"rail",cat:"transport",name:"Ж/Д станция",short:"ЖД",series:"Железная дорога",cost:62e4,buildDays:38,w:3,h:2,jobs:22,power:.9,heat:.4,water:.3,upkeep:9e3,pollution:3,storage:220,desc:"Погрузочная станция. Открывает закупку тепловозов и удешевляет уголь и стройматериалы.",tags:["ТРАНСПОРТ","ЛОГИСТИКА"]},port:{id:"port",cat:"transport",name:"Речной порт",short:"ПОРТ",series:"Речфлот",cost:58e4,buildDays:34,w:3,h:2,jobs:18,power:.7,heat:.2,water:.8,upkeep:8200,pollution:4,storage:180,desc:"Причал и краны на Заречье. Открывает закупку судов и поставки товаров по реке.",tags:["ТРАНСПОРТ","ЛОГИСТИКА"]},busstation:{id:"busstation",cat:"transport",name:"Автовокзал",short:"АВ",series:"Пассажирский транспорт",cost:48e4,buildDays:24,w:2,h:2,jobs:20,power:.6,heat:1,water:.5,upkeep:6200,pollution:2,service:{order:2},desc:"Междугородные кассы, платформы и диспетчерская. Улучшает транспортное сообщение.",tags:["ТРАНСПОРТ"]},tramdepot:{id:"tramdepot",cat:"transport",name:"Трамвайное депо",short:"ДЕПО",series:"Городской транспорт",cost:98e4,buildDays:40,w:3,h:2,jobs:35,power:1.8,heat:.8,water:.8,upkeep:14e3,pollution:4,crews:1,desc:"Ремонтные цеха, веера путей и тяговая подстанция. Открывает трамваи и троллейбусы.",tags:["ТРАНСПОРТ"]},airport:{id:"airport",cat:"transport",name:"Аэропорт «Заречье»",short:"АЭРО",series:"Авиация",cost:42e5,buildDays:90,w:5,h:3,jobs:90,power:4,heat:2,water:2,upkeep:52e3,pollution:9,desc:"Взлётная полоса, терминал и ангары. Связывает республику с миром.",tags:["ТРАНСПОРТ"]},admin:{id:"admin",cat:"government",name:"Администрация республики",short:"АДМ",series:"Правительство",cost:11e5,buildDays:42,w:3,h:2,jobs:30,power:1,heat:1.6,water:.8,upkeep:16e3,pollution:0,service:{order:3,school:1},desc:"Кабинет министров и аппарат управления. Символ новой государственности.",tags:["ВЛАСТЬ"]},ministry:{id:"ministry",cat:"government",name:"Министерство экономики",short:"МИНЭК",series:"Правительство",cost:9e5,buildDays:36,w:2,h:2,jobs:24,power:.8,heat:1.2,water:.6,upkeep:13e3,pollution:0,desc:"Планирование, статистика и реформы. Повышает эффективность экономики.",tags:["ВЛАСТЬ"]},bank:{id:"bank",cat:"government",name:"Национальный банк",short:"БАНК",series:"Финансы",cost:85e4,buildDays:34,w:2,h:2,jobs:20,power:.7,heat:1,water:.5,upkeep:12e3,pollution:0,desc:"Эмиссия, кредиты и валютные операции. Влияет на инфляцию и инвестиции.",tags:["ВЛАСТЬ","ФИНАНСЫ"]},customs:{id:"customs",cat:"government",name:"Таможня",short:"ТАМОЖ",series:"Финансы",cost:42e4,buildDays:22,w:2,h:1,jobs:18,power:.4,heat:.6,water:.3,upkeep:6200,pollution:0,desc:"Оформление экспорта и импорта. Увеличивает торговые поступления.",tags:["ВЛАСТЬ","ТОРГОВЛЯ"]},courthouse:{id:"courthouse",cat:"government",name:"Верховный суд",short:"СУД",series:"Правосудие",cost:52e4,buildDays:28,w:2,h:2,jobs:14,power:.5,heat:.9,water:.4,upkeep:7e3,pollution:0,service:{order:4},desc:"Суды и прокуратура. Укрепляет законность и доверие инвесторов.",tags:["ВЛАСТЬ","ПРАВО"]}},Kn={cost:9e3},Mn={taxi:{id:"taxi",name:"Такси «Волга»",short:"ТАКСИ",icon:"TAXI",group:"Город",cost:62e3,upkeep:2200,domain:"road",requires:"avtopark",model:"volga",desc:"Частный извоз и «бомбилы» у рынка. Немного повышает доверие горожан."},lada:{id:"lada",name:"ВАЗ-2106 «Жигули»",short:"ВАЗ",icon:"2106",group:"Город",cost:48e3,upkeep:1600,domain:"road",requires:"avtopark",model:"lada",desc:"Народный автомобиль. Добавляет жизнь на улицах и повышает мобильность."},volga:{id:"volga",name:"ГАЗ-24 «Волга»",short:"ВОЛГА",icon:"ГАЗ",group:"Город",cost:72e3,upkeep:2400,domain:"road",requires:"avtopark",model:"volga",desc:"Служебный седан и такси. Комфорт для чиновников и горожан."},moskvich:{id:"moskvich",name:"Москвич-2141",short:"МОСК",icon:"2141",group:"Город",cost:58e3,upkeep:1900,domain:"road",requires:"avtopark",model:"moskvich",desc:"Компактный автомобиль АЗЛК. Рабочая лошадка городских улиц."},uaz:{id:"uaz",name:"УАЗ-469",short:"УАЗ",icon:"УАЗ",group:"Город",cost:84e3,upkeep:3200,domain:"road",requires:"avtopark",model:"uaz",desc:"Вездеход для окраин и бездорожья. Перевозит рабочих и грузы."},bus:{id:"bus",name:"ЛиАЗ-677",short:"ЛИАЗ",icon:"ЛИАЗ",group:"Пассажирский",cost:185e3,upkeep:7800,domain:"road",requires:"avtopark",model:"liaz",desc:"Городской автобус. Регулярные маршруты повышают комфорт жителей."},ikarus:{id:"ikarus",name:"Ikarus 260",short:"ИКАР",icon:"ИКАР",group:"Пассажирский",cost:22e4,upkeep:8600,domain:"road",requires:"avtopark",model:"ikarus",desc:"Венгерский автобус большой вместимости. Гордость городского парка."},paz:{id:"paz",name:"ПАЗ-3205",short:"ПАЗ",icon:"ПАЗ",group:"Пассажирский",cost:11e4,upkeep:4600,domain:"road",requires:"avtopark",model:"paz",desc:"Малый автобус для пригородов и узких улиц."},trolley:{id:"trolley",name:"Троллейбус ЗиУ-9",short:"ЗиУ",icon:"ЗИУ",group:"Пассажирский",cost:26e4,upkeep:9800,domain:"road",requires:"tramdepot",model:"trolley",desc:"Электрический транспорт. Требует депо и надёжной энергосети."},tram:{id:"tram",name:"Трамвай КТМ-5",short:"КТМ",icon:"ТРАМ",group:"Пассажирский",cost:42e4,upkeep:12400,domain:"rail",requires:"tramdepot",model:"tram",desc:"Городской трамвай. Ходит по путям и перевозит большие потоки."},truck:{id:"truck",name:"ГАЗ-53",short:"ГАЗ",icon:"ГАЗ",group:"Грузовой",cost:95e3,upkeep:4200,domain:"road",requires:"avtopark",model:"gaz",desc:"Подвоз стройматериалов. Каждая машина ускоряет стройку."},zil:{id:"zil",name:"ЗИЛ-130",short:"ЗИЛ",icon:"ЗИЛ",group:"Грузовой",cost:12e4,upkeep:5200,domain:"road",requires:"avtopark",model:"zil",desc:"Классический грузовик для стройки и торговли."},kamaz:{id:"kamaz",name:"КамАЗ-5511",short:"КАМАЗ",icon:"КАМАЗ",group:"Грузовой",cost:24e4,upkeep:9200,domain:"road",requires:"avtopark",model:"kamaz",desc:"Тяжёлый самосвал. Быстро вывозит грунт и подвозит щебень."},maz:{id:"maz",name:"МАЗ-500",short:"МАЗ",icon:"МАЗ",group:"Грузовой",cost:21e4,upkeep:8600,domain:"road",requires:"avtopark",model:"maz",desc:"Магистральный грузовик для межрайонных перевозок."},crane:{id:"crane",name:"Автокран КС-3571",short:"КРАН",icon:"КРАН",group:"Спецтехника",cost:225e3,upkeep:9600,domain:"road",requires:"avtopark",model:"crane",desc:"Тяжёлая техника. Заметно ускоряет строительство крупных объектов."},ambulance:{id:"ambulance",name:"Скорая УАЗ-452",short:"СКОР",icon:"МЕД",group:"Спецтехника",cost:138e3,upkeep:6100,domain:"road",requires:"avtopark",model:"ambulance",desc:"Врачебная бригада. Улучшает медицинское покрытие и смягчает эпидемии."},fire:{id:"fire",name:"Пожарная АЦ-40",short:"ПОЖ",icon:"ПОЖ",group:"Спецтехника",cost:192e3,upkeep:8400,domain:"road",requires:"avtopark",model:"fire",desc:"Пожарный расчёт. Снижает ущерб от аварий и повышает доверие."},police:{id:"police",name:"Милицейский УАЗ",short:"МИЛ",icon:"МИЛ",group:"Спецтехника",cost:128e3,upkeep:5600,domain:"road",requires:"avtopark",model:"police",desc:"Патруль и участковый. Держит порядок на улицах."},snowplow:{id:"snowplow",name:"Снегоуборочный ЗиЛ",short:"ЗИЛ",icon:"СНЕГ",group:"Спецтехника",cost:112e3,upkeep:5200,domain:"road",requires:"avtopark",model:"snowplow",desc:"Чистит улицы зимой. Снижает зимнее недовольство и помогает стройке."},ship:{id:"ship",name:"Речной буксир «Заря»",short:"БУКСИР",icon:"СУДНО",group:"Речной флот",cost:85e4,upkeep:19e3,domain:"river",requires:"port",model:"ship",desc:"Ходит по Заречью и привозит товары. Нужен речной порт."},ship2:{id:"ship2",name:"Сухогруз «Волга-4000»",short:"СУХОГР",icon:"СУХО",group:"Речной флот",cost:14e5,upkeep:28e3,domain:"river",requires:"port",model:"ship2",desc:"Большой сухогруз для угля, зерна и стройматериалов."},train:{id:"train",name:"Тепловоз ТЭМ2",short:"ТЭМ2",icon:"ПОЕЗД",group:"Железная дорога",cost:12e5,upkeep:26e3,domain:"rail",requires:"rail",model:"tem2",desc:"Маневровый тепловоз. Железнодорожные поставки угля и грузов."},vl80:{id:"vl80",name:"Электровоз ВЛ80",short:"ВЛ80",icon:"ВЛ80",group:"Железная дорога",cost:26e5,upkeep:42e3,domain:"rail",requires:"rail",model:"vl80",desc:"Мощный электровоз для грузовых составов. Требует электрификации."},vl10:{id:"vl10",name:"Электровоз ВЛ10",short:"ВЛ10",icon:"ВЛ10",group:"Железная дорога",cost:22e5,upkeep:38e3,domain:"rail",requires:"rail",model:"vl10",desc:"Грузовой электровоз постоянного тока. Основа железнодорожного экспорта."},chs2:{id:"chs2",name:"Электровоз ЧС2",short:"ЧС2",icon:"ЧС2",group:"Железная дорога",cost:28e5,upkeep:46e3,domain:"rail",requires:"rail",model:"chs2",desc:"Пассажирский электровоз чехословацкой постройки."},te10:{id:"te10",name:"Тепловоз 2ТЭ10",short:"2ТЭ10",icon:"2ТЭ10",group:"Железная дорога",cost:32e5,upkeep:52e3,domain:"rail",requires:"rail",model:"te10",desc:"Двухсекционный тепловоз для тяжёлых составов на неэлектрифицированных линиях."},m62:{id:"m62",name:"Тепловоз М62",short:"М62",icon:"М62",group:"Железная дорога",cost:19e5,upkeep:34e3,domain:"rail",requires:"rail",model:"m62",desc:"Универсальный тепловоз для грузовых и пассажирских перевозок."}},Mg=9e4;function ts(i,t=0){const e=Tt[i];if(!e)return{w:1,h:1};const n=Math.PI*2;return Math.round((t%n+n)%n/(Math.PI/2))%4%2?{w:e.h,h:e.w}:{w:e.w,h:e.h}}function De(i,t=!1){return t&&Math.abs(i)>=1e6?(i/1e6).toFixed(2).replace(".",",")+" млн ₽":t&&Math.abs(i)>=1e3?Math.round(i/1e3)+" тыс. ₽":"₽ "+Math.round(i).toLocaleString("ru-RU").replace(/\u00A0/g," ")}function $n(i,t=0){return Number(i).toLocaleString("ru-RU",{maximumFractionDigits:t,minimumFractionDigits:t}).replace(/\u00A0/g," ")}const zo=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],wg=["ВОСКРЕСЕНЬЕ","ПОНЕДЕЛЬНИК","ВТОРНИК","СРЕДА","ЧЕТВЕРГ","ПЯТНИЦА","СУББОТА"],Ut=8,he=56,de=42,ws="zarechye1999_save_v2",Kt=(i,t,e)=>Math.max(t,Math.min(e,i)),en=(i,t)=>`${i},${t}`,Sg=(i,t)=>[[i+1,t],[i-1,t],[i,t+1],[i,t-1]],bg=(()=>{const i=[];for(let t=1;t<=7;t++)i.push([t,12]);return i})(),Eg=[];class Ho{constructor(t={}){this.callbacks={},this.roads=new Set,this.buildings=[],this.occupancy=new Map,this.nextId=1,this.dayIndex=0,this.date=new Date(Date.UTC(1999,2,1)),this.money=65e5,this.taxRate=13,this.stocks={coal:240,ore:0,oil:0,timber:0,steel:0,fuel:0,chemicals:0,machinery:0,cement:0,bricks:0,electronics:0,food:30,goods:16},this.population=0,this.happiness=45,this.happinessTarget=45,this.fleet={taxi:0,bus:0,truck:0,crane:0,ambulance:0,fire:0,police:0,snowplow:0,ship:0,train:0},this.weather={temp:-5,snow:.55,precip:"snow",noise:0},this.flags={},this.objectivesDone={},this.firedEvents=new Set,this.pendingEvent=null,this.nextEventDay=10,this.debtDays=0,this.won=!1,this.ended=!1,this.lastFinance=null,this.lastDayStats=null,this.alertCooldowns={},this.daily={powerRatio:1,heatRatio:1,waterRatio:1,powerSupply:0,powerDemand:0,heatSupply:0,heatDemand:0,waterSupply:0,waterDemand:0,staffing:1,jobs:0,workforce:0,employed:0,unemployment:0,foodSat:1,goodsSat:1,schoolCover:0,healthCover:0,parkCover:0,shopCover:0,pollution:0,fuelFactor:1,coalNeed:0,coalMined:0,powerCover:1,heatCover:1,waterCover:1},this.breakdown={},t.save?this.hydrate(t.save):this.initTown()}on(t,e){return this.callbacks[t]=e,this}emit(t,...e){var n,s;try{(s=(n=this.callbacks)[t])==null||s.call(n,...e)}catch(r){console.error(r)}}initTown(){for(const[t,e]of bg)this.roads.add(en(t,e));for(const t of Eg)this.addRecord(t.type,t.gx,t.gz,t.rot,{status:"active"});this.distributePopulation(0),this.computeAll(),this.happiness=45,this.happinessTarget=45}hydrate(t){this.date=new Date(t.date),this.dayIndex=t.dayIndex||0,this.money=t.money??65e5,this.taxRate=t.taxRate??13,this.stocks={coal:240,ore:0,oil:0,timber:0,steel:0,fuel:0,chemicals:0,machinery:0,cement:0,bricks:0,electronics:0,food:30,goods:16,...t.stocks||{}},this.fleet={taxi:0,bus:0,truck:0,crane:0,ambulance:0,fire:0,police:0,snowplow:0,ship:0,train:0,...t.fleet||{}},this.happiness=t.happiness??45,this.happinessTarget=this.happiness,this.flags=t.flags||{},this.objectivesDone=t.objectivesDone||{},this.firedEvents=new Set(t.firedEvents||[]),this.nextEventDay=t.nextEventDay??20,this.weather=t.weather||this.weather,this.won=!!t.won,this.ended=!!t.ended;for(const e of t.roads||[])this.roads.add(e);for(const e of t.buildings||[]){const n=this.addRecord(e.type,e.gx,e.gz,e.rot,{status:e.status,residents:e.residents,progress:e.progress,id:e.id});n&&(n.buildDays=e.buildDays??n.buildDays)}this.population=this.buildings.filter(e=>e.status==="active").reduce((e,n)=>e+(n.residents||0),0),this.nextId=Math.max(this.nextId,...this.buildings.map(e=>e.id+1),1),this.computeAll(),this.updateHappiness()}serialize(){return{version:1,date:this.date.toISOString(),dayIndex:this.dayIndex,money:this.money,taxRate:this.taxRate,stocks:{...this.stocks},fleet:{...this.fleet},happiness:this.happiness,weather:this.weather,flags:this.flags,objectivesDone:this.objectivesDone,firedEvents:[...this.firedEvents],nextEventDay:this.nextEventDay,won:this.won,ended:this.ended,roads:[...this.roads],buildings:this.buildings.map(t=>({id:t.id,type:t.type,gx:t.gx,gz:t.gz,rot:t.rot,status:t.status,residents:t.residents,progress:t.progress,buildDays:t.buildDays}))}}addRecord(t,e,n,s=0,r={}){const o=Tt[t];if(!o)return null;const a=ts(t,s),l={id:r.id??this.nextId++,type:t,gx:e,gz:n,rot:s%(Math.PI*2),w:a.w,h:a.h,status:r.status||"construction",progress:r.progress??0,buildDays:r.buildDays??o.buildDays,residents:r.residents??0,servicePower:0,serviceHeat:0,serviceWater:0,connectedPower:!1,connectedHeat:!1,connectedWater:!1,staffing:0,access:{shop:!1,school:!1,health:!1,park:!1},problems:[]};return this.buildings.push(l),this.occupy(l,!0),l}occupy(t,e){for(let n=t.gx;n<t.gx+t.w;n++)for(let s=t.gz;s<t.gz+t.h;s++)e?this.occupancy.set(en(n,s),t.id):this.occupancy.delete(en(n,s))}getBuilding(t){return this.buildings.find(e=>e.id===t)}buildingAt(t,e){const n=this.occupancy.get(en(t,e));return n?this.getBuilding(n):null}isRoad(t,e){return this.roads.has(en(t,e))}inBounds(t,e){return t>=0&&e>=0&&t<he&&e<de}hasActive(t){return this.buildings.some(e=>e.status==="active"&&e.type===t)}hasUtilities(){return this.hasActive("water")&&(this.hasActive("tpp")||this.hasActive("boiler"))}residentialCapacity(){return this.buildings.filter(t=>t.status==="active"&&Tt[t.type].residents).reduce((t,e)=>t+Tt[e.type].residents,0)}unlockRequirement(t){const e=Tt[t];return e?t==="stroybase"?null:this.hasActive("stroybase")?t==="npp"?this.hasActive("tpp")?this.population<300?`Нужно не меньше 300 жителей (сейчас ${Math.round(this.population)})`:null:"Сначала запустите ТЭЦ":e.cat==="utility"?null:e.cat==="housing"||e.cat==="service"||e.cat==="industry"?this.hasUtilities()?null:"Сначала запустите воду и энергетику (ТЭЦ или котельную)":null:"Сначала постройте стройбазу":"Неизвестный объект"}vehicleRequirement(t){const e=Mn[t];return e?this.hasActive("stroybase")?e.requires&&!this.hasActive(e.requires)?`Нужно: ${Tt[e.requires].name}`:null:"Сначала постройте стройбазу":"Неизвестная машина"}stageInfo(){return this.hasActive("stroybase")?this.hasUtilities()?this.residentialCapacity()===0?{roman:"III",name:"ПЕРВОЕ ЖИЛЬЁ",hint:"Сети работают. Сдайте первый дом или общежитие и подведите к нему дорогу."}:this.hasActive("tpp")?this.population<300?{roman:"V",name:"РАССЕЛЕНИЕ",hint:"Доведите население до 300 человек, чтобы область разрешила атомный проект."}:{roman:"VI",name:"АТОМНЫЙ ПРОЕКТ",hint:"Можно закладывать АЭС «Заречье». Это 260 МВт, но стройка на полгода и сотни рабочих."}:{roman:"IV",name:"БОЛЬШАЯ ЭНЕРГЕТИКА",hint:"Городу нужна ТЭЦ-4: 45 МВт и тепло. Затем можно думать об АЭС."}:{roman:"II",name:"СЕТИ",hint:"Проложите дороги, постройте водонапорную башню и котельную или ТЭЦ. Без воды и тепла жильё не примут."}:{roman:"I",name:"СТРОЙБАЗА",hint:"Поставьте стройбазу у подъездной дороги на западе. Это единственный объект, доступный без неё."}}buyVehicle(t){const e=Mn[t],n=this.vehicleRequirement(t);return n?{ok:!1,reason:n}:this.money<e.cost?{ok:!1,reason:"Недостаточно средств в казне"}:(this.money-=e.cost,this.fleet[t]=(this.fleet[t]||0)+1,this.emit("fleetChanged",t),this.emit("notify",`Закуплено: ${e.name}. Расходы ${Math.round(e.cost/1e3)} тыс. ₽.`,"ok"),this.emit("uiUpdate"),{ok:!0,vehicle:e})}recruitMigrants(t=25,e=9e4){const n=this.residentialCapacity(),s=Math.floor(n-this.population);if(s<5)return{ok:!1,reason:"Нет свободного жилья — сначала сдайте дом"};const r=Math.min(t,s),o=Math.round(e*r/t);return this.money<o?{ok:!1,reason:"Недостаточно средств на вербовку"}:(this.money-=o,this.population+=r,this.distributePopulation(this.population),this.flags.migrantPull=(this.flags.migrantPull||0)+r*.55,this.flags.migrantPullUntil=this.dayIndex+60,this.emit("notify",`Завербованы рабочие: +${r} человек. Расходы ${Math.round(o/1e3)} тыс. ₽.`,"ok"),this.emit("uiUpdate"),{ok:!0,arrived:r,cost:o})}canPlace(t,e,n,s=0){if(!Tt[t])return{ok:!1,reason:"Неизвестный объект"};const o=this.unlockRequirement(t);if(o)return{ok:!1,reason:o};const a=ts(t,s);if(!this.inBounds(e,n)||!this.inBounds(e+a.w-1,n+a.h-1))return{ok:!1,reason:"За границей района"};for(let c=e;c<e+a.w;c++)for(let h=n;h<n+a.h;h++){if(this.roads.has(en(c,h)))return{ok:!1,reason:"Здесь проходит дорога"};if(this.occupancy.has(en(c,h)))return{ok:!1,reason:"Участок занят"}}let l=!1;for(let c=e;c<e+a.w;c++)(this.isRoad(c,n-1)||this.isRoad(c,n+a.h))&&(l=!0);for(let c=n;c<n+a.h;c++)(this.isRoad(e-1,c)||this.isRoad(e+a.w,c))&&(l=!0);return l?{ok:!0}:{ok:!1,reason:"Нужен подъезд: дорога рядом"}}autoRot(t,e,n){const s=ts(t,0);for(let r=e;r<e+s.w;r++)if(this.isRoad(r,n-1))return Math.PI;for(let r=e;r<e+s.w;r++)if(this.isRoad(r,n+s.h))return 0;for(let r=n;r<n+s.h;r++)if(this.isRoad(e-1,r))return-Math.PI/2;for(let r=n;r<n+s.h;r++)if(this.isRoad(e+s.w,r))return Math.PI/2;return 0}placeBuilding(t,e,n,s=0,r={}){const o=Tt[t];if(!o)return{ok:!1,reason:"Неизвестный объект"};const a=this.unlockRequirement(t);if(a)return{ok:!1,reason:a};if(t!=="stroybase"&&!this.hasActive("stroybase"))return{ok:!1,reason:"Нужна действующая стройбаза"};const l=this.canPlace(t,e,n,s);if(!l.ok)return l;const c=r.instant?0:o.cost;if(this.money<c)return{ok:!1,reason:"Недостаточно средств в казне"};r.instant||(this.money-=c);const h=!!o.selfBuild,d=this.addRecord(t,e,n,s,{status:r.instant||h?"active":"construction",progress:0});return this.recomputeNetworks(),this.emit("buildingAdded",d),h||r.instant?this.emit("notify",`Введено в строй: ${o.name}.`,"ok"):this.emit("notify",`Начато строительство: ${o.name}. Смета ${Math.round(c/1e3)} тыс. ₽.`,"ok"),this.hasActive("stroybase")&&this.emit("uiUpdate"),{ok:!0,building:d}}placeRoad(t,e,n={}){if(!this.inBounds(t,e))return!1;const s=en(t,e);if(this.roads.has(s)||this.occupancy.has(s))return!1;const r=n.instant?0:Kn.cost;return this.money<r&&!n.instant?(this.throttledAlert("road-money","В казне нет средств на дорожные работы.","err",20),!1):(n.instant||(this.money-=r),this.roads.add(s),this.emit("roadChanged",t,e),this.recomputeNetworks(),!0)}demolishBuilding(t,{refund:e=!0}={}){const n=this.buildings.findIndex(o=>o.id===t);if(n<0)return!1;const s=this.buildings[n],r=Tt[s.type];if(e){const o=s.status==="construction"?.5:.22;this.money+=r.cost*o}return this.occupy(s,!1),this.buildings.splice(n,1),this.emit("buildingRemoved",s),this.recomputeNetworks(),this.distributePopulation(this.population),!0}removeRoad(t,e){const n=en(t,e);return this.roads.has(n)?(this.roads.delete(n),this.money>=0&&(this.money+=Kn.cost*.2),this.emit("roadChanged",t,e),this.recomputeNetworks(),!0):!1}setTaxRate(t){this.taxRate=Kt(Math.round(t),0,35),this.emit("uiUpdate")}adjacentRoads(t){const e=[];for(let n=t.gx;n<t.gx+t.w;n++)this.isRoad(n,t.gz-1)&&e.push([n,t.gz-1]),this.isRoad(n,t.gz+t.h)&&e.push([n,t.gz+t.h]);for(let n=t.gz;n<t.gz+t.h;n++)this.isRoad(t.gx-1,n)&&e.push([t.gx-1,n]),this.isRoad(t.gx+t.w,n)&&e.push([t.gx+t.w,n]);return e}bfs(t,e){const n=new Map,s=[];for(const[o,a]of t){const l=en(o,a);this.roads.has(l)&&!n.has(l)&&(n.set(l,0),s.push([o,a,0]))}let r=0;for(;r<s.length;){const[o,a,l]=s[r++];if(!(l>=e))for(const[c,h]of Sg(o,a)){const d=en(c,h);!this.roads.has(d)||n.has(d)||(n.set(d,l+1),s.push([c,h,l+1]))}}return n}recomputeNetworks(){var y,L;const t=this.buildings.filter(A=>A.status==="active");for(const A of this.buildings)A.adjRoads=this.adjacentRoads(A),A.hasRoad=A.adjRoads.length>0;const e=(A,T,D,W,x,S,V)=>{const z=t.filter(Y=>(Tt[Y.type][D]||0)>0&&Y.hasRoad),N=z.flatMap(Y=>Y.adjRoads),$=N.length?this.bfs(N,220):new Map,B=[];for(const Y of t){const rt=Tt[Y.type][S]||0;let ct=!1;const at=z.reduce((Jt,j)=>Math.max(Jt,Tt[j.type][T]||0),0);for(const[Jt,j]of Y.adjRoads){const et=$.get(en(Jt,j));if(et!==void 0&&et<=at){ct=!0;break}}Y[x]=ct;const jt=rt*(S==="heat"?this.heatScale():1);ct&&jt>0&&B.push({b:Y,demand:jt})}return{sources:z,connected:B}},n=e("power","powerRadius","supplyPower","servicePower","connectedPower","power");let r=n.sources.filter(A=>Tt[A.type].supplyPower).reduce((A,T)=>A+Tt[T.type].supplyPower,0)*(((y=this.daily)==null?void 0:y.fuelFactor)??1),o=n.connected.reduce((A,T)=>A+T.demand,0);const a=o>0?Kt(r/o,0,1):r>0?1:0;for(const A of t){const T=Tt[A.type];A.servicePower=(T.power||0)>0?A.connectedPower?a:0:r>0?1:0}this.daily.powerSupply=r,this.daily.powerDemand=o,this.daily.powerRatio=a;const l=e("water","waterRadius","supplyWater","serviceWater","connectedWater","water");let c=l.sources.reduce((A,T)=>{const D=T.servicePower;return A+Tt[T.type].supplyWater*Kt(D,0,1)},0),h=l.connected.reduce((A,T)=>A+T.demand,0);const d=h>0?Kt(c/h,0,1):c>0?1:0;for(const A of t){const T=Tt[A.type];A.serviceWater=(T.water||0)>0?A.connectedWater?d:0:c>0?1:0}this.daily.waterSupply=c,this.daily.waterDemand=h,this.daily.waterRatio=d;const u=e("heat","heatRadius","supplyHeat","serviceHeat","connectedHeat","heat");let f=u.sources.reduce((A,T)=>{let W=Tt[T.type].supplyHeat||0;return T.type==="boiler"&&(W*=Kt(T.servicePower,0,1)),A+W},0)*(((L=this.daily)==null?void 0:L.fuelFactor)??1),g=u.connected.reduce((A,T)=>A+T.demand,0);const v=g>0?Kt(f/g,0,1):1;for(const A of t){const T=Tt[A.type];A.serviceHeat=(T.heat||0)>0?A.connectedHeat?v:0:1}this.daily.heatSupply=f,this.daily.heatDemand=g,this.daily.heatRatio=g>0?v:this.isCold()?.75:1;let p=0,m=0,w=0,_=0;for(const A of t){const D=Tt[A.type].residents||0;D&&(p+=D,m+=D*Kt(A.servicePower,0,1),w+=D*Kt(A.serviceHeat,0,1),_+=D*Kt(A.serviceWater,0,1))}this.daily.powerCover=p?m/p:0,this.daily.heatCover=p?w/p:0,this.daily.waterCover=p?_/p:0}heatScale(){const t=this.weather.temp;return Kt((9-t)/18,.12,1.25)}isCold(){return this.weather.temp<8}isWinter(){const t=this.date.getUTCMonth();return t<=1||t>=11}tickDay(){var V,z;if(this.ended)return;this.dayIndex++,this.date.setUTCDate(this.date.getUTCDate()+1),this.updateWeather(),this.recomputeNetworks();const t=this.buildings.filter(N=>N.status==="active"&&(Tt[N.type].crews||0)>0&&N.hasRoad),e=t.flatMap(N=>N.adjRoads),n=e.length?this.bfs(e,999):new Map,s=(this.fleet.truck||0)*.35+(this.fleet.crane||0)*.8,r=Kt(.55+(((V=this.daily)==null?void 0:V.staffing)||0)*.45,.55,1);let o=t.reduce((N,$)=>N+(Tt[$.type].crews||0)*r,0)+s,a=!1;for(const N of this.buildings){if(N.status!=="construction"){N.constructionStalled=!1;continue}const $=N.adjRoads.some(([Y,X])=>n.has(en(Y,X)));if(!t.length||!$||o<.3){N.constructionStalled=!0,a=!0;continue}N.constructionStalled=!1;const B=Math.min(1,o);N.progress+=B,o-=B,N.progress>=N.buildDays&&(N.status="active",N.progress=N.buildDays,this.recomputeNetworks(),this.emit("buildingCompleted",N),this.emit("notify",`Сдан объект: ${Tt[N.type].name}.`,"ok"))}a&&(t.length?this.throttledAlert("site-road","СТРОЙКА: автоколонна не может добраться до площадки. Проложите дорогу от стройбазы.","err",18):this.throttledAlert("no-base","СТРОЙКА: нет действующей стройбазы — бригады не выходят на площадки.","err",15)),this.recomputeNetworks();const l=this.population*.58,c=this.buildings.filter(N=>N.status==="active").reduce((N,$)=>N+(Tt[$.type].jobs||0),0),h=Math.min(l,c),d=c>0?Kt(h/c,0,1):1;this.daily.workforce=l,this.daily.jobs=c,this.daily.employed=h,this.daily.staffing=d,this.daily.unemployment=l>0?Kt((l-h)/l,0,1):0;const u=this.buildings.filter(N=>N.status==="active"),f=this.storageCap();let g=0;for(const N of u){if(N.type!=="mine")continue;const $=Tt[N.type],B=(((z=$.produces)==null?void 0:z.coal)||$.supplyCoal||0)*d*Kt(N.servicePower,0,1)*(N.serviceWater>.1?.9:.55);g+=B}this.stocks.coal=Math.min(f,this.stocks.coal+g),this.daily.coalMined=g;const v=u.filter(N=>N.type==="tpp"),p=u.filter(N=>N.type==="boiler"),m=this.heatScale(),w=v.reduce((N,$)=>N+18*($.serviceWater>.1?1:.6),0)+p.reduce((N,$)=>N+5.2*(this.isCold()?m:.35)*Kt($.servicePower,0,1),0),_=w>0?Kt(this.stocks.coal/w,0,1):1;this.daily.fuelFactor=_,this.daily.coalNeed=w,this.stocks.coal=Math.max(0,this.stocks.coal-w*_),this.recomputeNetworks();const y=this.farmSeason();let L=0,A=0;const T={coal:g};for(const N of u){const $=Tt[N.type],B=d*Kt(N.servicePower,0,1)*Kt(N.serviceWater>.05?1:.55,0,1);if(B<=0)continue;let Y=1;for(const[rt,ct]of Object.entries($.consumes||{})){const at=this.stocks[rt]??0;Y=Math.min(Y,at/(ct*B))}if(Y=Kt(Y,0,1),Y>0)for(const[rt,ct]of Object.entries($.consumes||{})){const at=ct*B*Y;this.stocks[rt]=Math.max(0,(this.stocks[rt]??0)-at),T[rt]=(T[rt]||0)-at}const X=B*Y;for(const[rt,ct]of Object.entries($.produces||{})){if(rt==="coal"&&N.type==="mine")continue;let at=ct*X;rt==="food"&&["farm","wheat","potato"].includes(N.type)&&(at*=y),this.stocks[rt]=Math.min(f,(this.stocks[rt]??0)+at),T[rt]=(T[rt]||0)+at,rt==="food"&&(L+=at),rt==="goods"&&(A+=at)}}this.lastProduction={food:L,goods:A,coal:g,season:y,chain:{...T}};const D=this.population*.004,W=this.population*.0011,x=D>0?Kt(this.stocks.food/D,0,1):1,S=W>0?Kt(this.stocks.goods/W,0,1):1;this.stocks.food=Math.max(0,this.stocks.food-Math.min(this.stocks.food,D)),this.stocks.goods=Math.max(0,this.stocks.goods-Math.min(this.stocks.goods,W)),this.daily.foodSat=x,this.daily.goodsSat=S,this.updateServices(u),this.updateHappiness(),this.updatePopulation(),this.computePollution(u),this.checkAlerts(),this.date.getUTCDate()===1&&this.monthlyFinance(),this.checkObjectives(),!this.won&&this.population>=500&&this.happiness>=65&&(this.won=!0,this.emit("notify","Область отметила Заречье: 500 жителей и достойная жизнь. Так держать!","ok"),this.emit("objectiveDone",{id:"main"})),this.date.getUTCFullYear()>2e3&&this.emit("end",{reason:"time"}),this.debtDays=this.money<-25e4?this.debtDays+1:0,this.debtDays>25&&this.emit("end",{reason:"bankrupt"}),this.maybeTriggerEvent(),this.daily.population=this.population,this.daily.happiness=this.happiness,this.lastDayStats=this.daily,this.emit("day",this.daily)}farmSeason(){const t=this.date.getUTCMonth();return t<=1||t>=10?.04:t===2?.15:t===3?.45:t===4?.8:t>=5&&t<=8?1:.55}storageCap(){let t=120;for(const e of this.buildings)e.status==="active"&&Tt[e.type].storage&&(t+=Tt[e.type].storage);return t}updateWeather(){const t=Date.UTC(1999,0,1),e=Math.floor((this.date.getTime()-t)/864e5),n=4.5+15.5*Math.sin(Math.PI*2*(e-105)/365);this.weather.noise=Kt((this.weather.noise||0)*.82+(Math.random()-.5)*6,-7,7);const s=n+this.weather.noise;this.weather.temp=Math.round(s*10)/10,this.weather.snow=Kt((this.weather.snow||0)+(s<1?.07:-.09),0,1);const r=Math.random();this.weather.precip=s<1.2?r<.55?"snow":"cloud":s>8&&r<.3?"rain":r<.55?"cloud":"clear"}updateServices(t){const e=t.filter(g=>g.type==="shop"||g.type==="kiosk"),n=t.filter(g=>g.type==="school"),s=t.filter(g=>g.type==="clinic"),r=t.filter(g=>g.type==="park"),o=this.buildings.filter(g=>g.status==="active"&&Tt[g.type].residents),a=this.stocks.food+this.stocks.goods>.5;let l=0,c=0,h=0,d=0,u=0;for(const g of o){const v=Tt[g.type].residents;u+=v;const p=(m,w)=>{var _;for(const y of m){const A=((_=Tt[y.type].service)==null?void 0:_[w])||0;if(!A)continue;const T=y.gx+y.w/2-(g.gx+g.w/2),D=y.gz+y.h/2-(g.gz+g.h/2);if(Math.hypot(T,D)<=A){if(w==="shop"&&!a||w!=="park"&&y.servicePower<.2)continue;return!0}}return!1};g.access.shop=p(e,"shop"),g.access.school=p(n,"school"),g.access.health=p(s,"health"),g.access.park=p(r,"park"),g.access.shop&&(l+=v),g.access.school&&(c+=v),g.access.health&&(h+=v),g.access.park&&(d+=v)}this.daily.shopCover=u?l/u:0,this.daily.schoolCover=u?c/u:0,this.daily.healthCover=u?h/u:0,this.daily.parkCover=u?d/u:0;const f=this.fleet||{};this.daily.transit=this.population>0?Kt((f.bus||0)/Math.max(1,this.population/90),0,1):0,this.daily.healthCover=Kt(this.daily.healthCover+Math.min(.28,(f.ambulance||0)*.045),0,1),this.daily.fireSafety=Kt((f.fire||0)*.08,0,.8),this.daily.policeCover=Kt((f.police||0)*.06,0,.7),this.daily.snowClear=Kt((f.snowplow||0)*.12,0,.8)}computePollution(t){const e=this.buildings.filter(r=>r.status==="active"&&Tt[r.type].residents);let n=0,s=0;for(const r of e){let o=0;for(const a of t){let c=Tt[a.type].pollution||0;if(c<=0)continue;a.servicePower<.2&&a.type!=="mine"&&(c*=.35);const h=a.gx+a.w/2-(r.gx+r.w/2),d=a.gz+a.h/2-(r.gz+r.h/2);o+=c/(1+Math.hypot(h,d)*.22)}for(const a of t)if(a.type==="park"){const l=a.gx+a.w/2-(r.gx+r.w/2),c=a.gz+a.h/2-(r.gz+r.h/2);o-=3/(1+Math.hypot(l,c)*.5)}n+=Math.max(0,o),s++}this.daily.pollution=s?n/s:0}updateHappiness(){const t=this.daily,e=this.isCold();this.flags.epidemicUntil&&this.dayIndex>this.flags.epidemicUntil&&(this.flags.epidemic=!1),this.flags.happyMod=(this.flags.happyMod||0)*.995;const n={};n.base=38,n.food=t.foodSat*8-(1-t.foodSat)*20,n.goods=t.goodsSat*4-(1-t.goodsSat)*10,n.shop=t.shopCover*5-(1-t.shopCover)*7,n.power=t.powerCover*5-(1-t.powerCover)*20,n.heat=e?t.heatCover*6-(1-t.heatCover)*32:2,n.water=t.waterCover*3-(1-t.waterCover)*14,n.jobs=t.unemployment>.12?-8:t.staffing<.85?2:4,n.school=t.schoolCover*4,n.health=t.healthCover*4+(this.flags.epidemic?-8:0),n.park=t.parkCover*3,n.pollution=-Kt(t.pollution*.8,0,14),n.transport=(t.transit||0)*4+((this.fleet.taxi||0)>0?1:0),n.order=(t.policeCover||0)*3+(t.fireSafety||0)*2,n.snow=this.isWinter()?(t.snowClear||0)*3-(1-(t.snowClear||0))*1:0,n.tax=(13-this.taxRate)*.45+(this.flags.taxUnrest?-3:0),n.event=this.flags.happyMod||0,n.deficit=this.money<0?-5:0;let s=0;for(const r of Object.values(n))s+=r;s=Kt(s,4,98),this.breakdown=n,this.happinessTarget=s,this.happiness+=Kt(s-this.happiness,-.8,.9),this.happiness=Kt(this.happiness,0,100)}updatePopulation(){const t=this.buildings.filter(h=>h.status==="active"&&Tt[h.type].residents),e=t.reduce((h,d)=>h+Tt[d.type].residents,0);if(e===0){this.population=0;return}const n=this.daily.jobs,s=this.population*.58,r=n>s+8?.09:n<s*.55&&n>0?-.07:0;let o=e*Kt(.55+(this.happiness-30)/140+r,.06,1);this.flags.epidemic&&(o*=.94),(this.flags.migrantPullUntil||0)>this.dayIndex&&(o=Math.min(e,o+(this.flags.migrantPull||0)),this.flags.migrantPull=Math.max(0,(this.flags.migrantPull||0)*.985));const a=e*.006,l=Kt(this.population+Kt(o-this.population,-a,a),0,e);this.population=l;let c=0;t.forEach((h,d)=>{d===t.length-1?h.residents=Math.max(0,Math.round(l-c)):(h.residents=Math.round(l*Tt[h.type].residents/e),c+=h.residents)})}distributePopulation(t){const e=this.buildings.filter(o=>o.status==="active"&&Tt[o.type].residents),n=e.reduce((o,a)=>o+Tt[a.type].residents,0);if(!n){this.population=0;return}const s=Kt(t,0,n);let r=0;e.forEach((o,a)=>{a===e.length-1?o.residents=Math.max(0,Math.round(s-r)):(o.residents=Math.round(s*Tt[o.type].residents/n),r+=o.residents)}),this.population=s}checkAlerts(){this.isCold()&&this.daily.heatDemand>0&&this.daily.heatRatio<.55&&this.throttledAlert("no-heat","ТЕПЛО: не хватает мощности. Люди мёрзнут — постройте котельную или расширьте сеть.","err",12),this.daily.powerDemand>0&&this.daily.powerRatio<.6&&this.throttledAlert("no-power","ЭНЕРГИЯ: перегрузка сети. Нужна дополнительная генерация.","err",12),this.daily.foodSat<.25&&this.throttledAlert("no-food","ПРИЛАВКИ ПУСТЫ: запасы еды на исходе. Купите продовольствие или постройте ферму.","err",10),this.stocks.coal<this.daily.coalNeed*4&&this.daily.coalNeed>0&&this.throttledAlert("coal-low","УГОЛЬ: запасов меньше чем на четыре дня. ТЭЦ и котельная могут встать.","err",10),this.daily.unemployment>.16&&this.throttledAlert("unemployment","БЕЗРАБОТИЦА: рабочие места не успевают за ростом города.","err",18)}throttledAlert(t,e,n="info",s=10){const r=this.alertCooldowns[t]??-999;this.dayIndex-r<s||(this.alertCooldowns[t]=this.dayIndex,this.emit("notify",e,n))}monthlyFinance(){var g;const t=this.buildings.filter(v=>v.status==="active"),e=this.buildings.filter(v=>v.status==="construction"),n=Math.round(this.population*520*(this.taxRate/13));let s=0;for(const v of t)s+=Tt[v.type].upkeep;for(const v of e)s+=Math.round(Tt[v.type].upkeep*.35);let r=0;const o=this.storageCap(),a=(v,p,m,w)=>{if(this.stocks[v]>=p)return 0;const _=Math.ceil(p-this.stocks[v]),y=_*m;return this.money<y?0:(this.stocks[v]=Math.min(o,this.stocks[v]+_),r+=y,y)},l=this.hasActive("rail")&&(this.fleet.train||0)>0?.78:1;this.stocks.coal<170&&a("coal",250,900*l),this.stocks.food<20&&a("food",34,1400),this.stocks.goods<14&&a("goods",26,2200);let c=0;if(this.hasActive("port")&&(this.fleet.ship||0)>0){const v=Math.min(o-this.stocks.goods,8+(this.fleet.ship||0)*4);this.stocks.goods+=Math.max(0,v),c+=Math.max(0,v)}if(this.hasActive("rail")&&(this.fleet.train||0)>0){const v=Math.min(o-this.stocks.coal,26*(this.fleet.train||0));this.stocks.coal+=Math.max(0,v),c+=Math.max(0,v)*.2}let h=0;for(const[v,p]of Object.entries(this.fleet||{}))h+=(((g=Mn[v])==null?void 0:g.upkeep)||0)*p;const d=Math.round(Math.max(0,18e4*(1-this.population/260))),u=n+d-s-r-h;this.money+=u;const f={income:n,subsidy:d,upkeep:s,purchases:r,fleetUpkeep:h,freight:c,net:u,date:new Date(this.date),population:Math.round(this.population)};this.lastFinance=f,this.emit("monthly",f),u<0?this.emit("notify",`Бюджет месяца: дефицит ${Math.abs(Math.round(u/1e3))} тыс. ₽. Проверьте расходы.`,"err"):this.emit("notify",`Бюджет месяца: профицит ${Math.round(u/1e3)} тыс. ₽.`,"ok"),this.emit("save")}checkObjectives(){const t=this.daily,e=this.residentialCapacity(),n=this.hasUtilities(),s=[{id:"base",title:"Построить стройбазу",progress:this.hasActive("stroybase")?"принята":"нет стройки",done:this.hasActive("stroybase")},{id:"roads",title:"Проложить 24 клетки дорог",progress:`${this.roads.size} / 24`,done:this.roads.size>=24},{id:"utilities",title:"Запустить воду и энергетику",progress:`вода ${this.hasActive("water")?"есть":"нет"} · ${this.hasActive("tpp")?"ТЭЦ":this.hasActive("boiler")?"котельная":"энергии нет"}`,done:n},{id:"housing",title:"Сдать первое жильё",progress:`${Math.round(e)} мест`,done:e>=30},{id:"powered",title:"Дать свет 60 жителям",progress:`${Math.round(this.population)} / 60 · сеть ${Math.round(t.powerCover*100)}%`,done:this.population>=60&&t.powerCover>=.92},{id:"main",title:"500 жителей и счастье 65%",progress:`${Math.round(this.population)} / 500 · ${Math.round(this.happiness)}% / 65%`,done:this.population>=500&&this.happiness>=65}];for(const r of s)r.done&&!this.objectivesDone[r.id]&&(this.objectivesDone[r.id]=!0,this.emit("objectiveDone",r));this.objectives=s}maybeTriggerEvent(){if(this.pendingEvent||this.dayIndex<this.nextEventDay)return;const t=this.date.getUTCMonth(),e=t<=1||t>=11,n=[],s=(o,a)=>{!this.firedEvents.has(o)&&a.when()&&n.push({id:o,...a})};if(s("heatpipe",{when:()=>this.dayIndex>=8,title:"Ржавая теплотрасса",kicker:"ЖКХ · АВАРИЙНАЯ ЗАПИСКА",stamp:"СРОЧНО",text:"Обходчик доложил: на участке у старой котельной труба в четырех местах обмотана брезентом. До морозов ещё далеко, но если рванёт — без тепла останется полгорода.",choices:[{label:"Выделить 180 000 ₽ на ремонт",detail:"Сварка, изоляция, замена двух секций. Люди оценят.",effect:o=>(o.money-=18e4,o.flags.happyMod=(o.flags.happyMod||0)+4,"Теплотрассу переварили. Сварщики просили не экономить на электродах.")},{label:"Отложить до весны",detail:"Сейчас дорого. Может, обойдётся.",effect:o=>(o.flags.heatRisk=!0,o.flags.happyMod=(o.flags.happyMod||0)-3,"Трубу подлатали синей изолентой. Зима покажет.")}]}),s("coal",{when:()=>this.stocks.coal<240||this.dayIndex>40,title:"Угольный вопрос",kicker:"СНАБЖЕНИЕ · ТЕЛЕКС",stamp:"СНАБ",text:"Разрез работает, но вагоны с Кузбасса застряли на станции. Посредник предлагает 150 тонн угля с наценкой — прямо сейчас, с колёс.",choices:[{label:"Купить 150 т за 135 000 ₽",detail:"Дорого, зато ТЭЦ не встанет.",effect:o=>(o.money-=135e3,o.stocks.coal=Math.min(o.storageCap(),o.stocks.coal+150),"Уголь привезли ночью. Кочегары довольны.")},{label:"Обойтись своим разрезом",detail:"Сэкономить, но рисковать теплом.",effect:o=>(o.flags.happyMod=(o.flags.happyMod||0)-4,"Решили дотянуть до своих поставок.")}]}),s("shuttle",{when:()=>this.stocks.goods<26,title:"Челноки из Китая",kicker:"ТОРГОВЛЯ · ПРЕДЛОЖЕНИЕ",stamp:"КОММЕРЦ",text:"На базаре появились люди с болоньевыми куртками и телевизорами. Они готовы оптом загрузить ваш склад товаром — дешевле, чем у завода.",choices:[{label:"Купить товары на 60 000 ₽",detail:"+25 т товаров на склады.",effect:o=>(o.money-=6e4,o.stocks.goods=Math.min(o.storageCap(),o.stocks.goods+25),"Товар разошёлся по магазинам за неделю.")},{label:"Работать с отечественным заводом",detail:"Патриотично, но полки пока пустоваты.",effect:o=>(o.flags.happyMod=(o.flags.happyMod||0)+1,"Директор завода обещал ускорить поставки.")}]}),s("investor",{when:()=>this.population>250,title:"Московский инвестор",kicker:"ЗЕМЛЯ · КОММЕРЧЕСКОЕ ПИСЬМО",stamp:"ВХОД",text:"Столичная фирма просит участок под торговый центр у рынка. Обещают 450 000 ₽ в бюджет и рабочие места. Местные недовольны: на этом месте гуляют с детьми.",choices:[{label:"Продать участок за 450 000 ₽",detail:"Деньги сейчас, недовольство потом.",effect:o=>(o.money+=45e4,o.flags.happyMod=(o.flags.happyMod||0)-6,"Договор подписан. На месте сквера уже ставят забор.")},{label:"Отказать, сохранить сквер",detail:"Люди запомнят.",effect:o=>(o.flags.happyMod=(o.flags.happyMod||0)+3,"Инвестор уехал, хлопнув дверью. Гуляющие довольны.")}]}),s("flu",{when:()=>e,title:"Эпидемия гриппа",kicker:"ЗДРАВООХРАНЕНИЕ · СВОДКА",stamp:"МЕД",text:"Поликлиника переполнена. Врачи просят деньги на вакцину и дополнительные койки. Без помощи заболеваемость ударит по всей смене завода.",choices:[{label:"Выделить 120 000 ₽",detail:"Вакцинация и лекарства.",effect:o=>(o.money-=12e4,o.flags.happyMod=(o.flags.happyMod||0)+3,o.flags.epidemic=!1,o.flags.epidemicUntil=0,"Вакцину завезли. Очереди в поликлинике пошли на спад.")},{label:"Обойтись имеющимися силами",detail:"Сэкономить бюджет.",effect:o=>(o.flags.epidemic=!0,o.flags.epidemicUntil=o.dayIndex+26,o.flags.happyMod=(o.flags.happyMod||0)-3,"Больничные листы выписывают пачками.")}]}),s("frost",{when:()=>e&&this.weather.temp<-12,title:"Мороз минус двадцать восемь",kicker:"ПОГОДА · ШТАБ",stamp:"ТРЕВОГА",text:"Синоптики обещают неделю экстремальных морозов. Котельная на пределе, а угля — на три дня. Нужно срочное решение.",choices:[{label:"Аварийно купить 80 т угля за 160 000 ₽",detail:"Двойная цена, но город выстоит.",effect:o=>(o.money-=16e4,o.stocks.coal=Math.min(o.storageCap(),o.stocks.coal+80),o.flags.happyMod=(o.flags.happyMod||0)+2,"Уголь доставили колонной. Котельные работают в две смены.")},{label:"Ввести режим экономии тепла",detail:"Детские сады и школы — в первую очередь.",effect:o=>(o.flags.happyMod=(o.flags.happyMod||0)-9,o.flags.epidemic=!0,o.flags.epidemicUntil=o.dayIndex+18,"В квартирах прохладно. Люди достали обогреватели.")}]}),s("election",{when:()=>this.dayIndex>90,title:"Областная проверка",kicker:"АДМИНИСТРАЦИЯ · КОМИССИЯ",stamp:"ОБЛАСТЬ",text:"Из области приехала комиссия по исполнению бюджета. Проверяют всё: котельные, дороги, жалобы жителей. Можно показать цифры — или попросить дотацию на развитие.",choices:[{label:"Попросить дотацию 300 000 ₽",detail:"Деньги на инфраструктуру, но проверка строже.",effect:o=>(o.money+=3e5,o.flags.taxUnrest=!0,"Дотацию выделили. Комиссия будет проверять каждый чек.")},{label:"Показать работу без дотаций",detail:"Уверенность и доверие.",effect:o=>(o.flags.happyMod=(o.flags.happyMod||0)+4,"Комиссия уехала с положительным заключением.")}]}),!n.length){this.nextEventDay=this.dayIndex+20;return}const r=n[Math.floor(Math.random()*n.length)];this.pendingEvent=r,this.nextEventDay=this.dayIndex+30+Math.floor(Math.random()*22),this.emit("event",r)}resolveEvent(t){const e=this.pendingEvent;if(!e)return null;const n=e.choices[t];if(!n)return null;const s=n.effect(this)||n.label;return this.firedEvents.add(e.id),this.pendingEvent=null,this.flags.happyMod=Kt(this.flags.happyMod||0,-15,15),this.emit("eventResolved",{event:e,choice:n,message:s}),this.emit("uiUpdate"),s}computeAll(){this.recomputeNetworks();const t=this.population*.58,e=this.buildings.filter(n=>n.status==="active").reduce((n,s)=>n+(Tt[s.type].jobs||0),0);this.daily.jobs=e,this.daily.workforce=t,this.daily.employed=Math.min(t,e),this.daily.staffing=e?Kt(this.daily.employed/e,0,1):1,this.daily.unemployment=t?Kt((t-this.daily.employed)/t,0,1):0,this.updateServices(this.buildings.filter(n=>n.status==="active")),this.computePollution(this.buildings.filter(n=>n.status==="active")),this.checkObjectives()}statusFor(t){const e=Tt[t];return{power:e.power,heat:e.heat,water:e.water,jobs:e.jobs,residents:e.residents,upkeep:e.upkeep,radius:e.service||null}}buildingProblems(t){const e=Tt[t.type];if(t.status!=="active")return[];const n=[];return(e.power||0)>.01&&t.servicePower<.5&&n.push({kind:"power",text:"Нет электричества"}),(e.heat||0)>.01&&this.isCold()&&t.serviceHeat<.5&&n.push({kind:"heat",text:"Нет тепла"}),(e.water||0)>.01&&t.serviceWater<.5&&n.push({kind:"water",text:"Нет воды"}),t.hasRoad||n.push({kind:"road",text:"Нет подъезда"}),n}}function bh(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Se;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Ac(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);const g=Ac(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ac(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ze(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){const v=h.getComponent(u,g);a.setComponent(u+d,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Wt=new Map;function gn(i=1){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Xe(i=256,t=256){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function vn(i,{repeat:t=[1,1],srgb:e=!0}={}){const n=new hs(i);return n.wrapS=n.wrapT=Lr,n.repeat.set(t[0],t[1]),e&&(n.colorSpace=Oe),n.anisotropy=4,n.needsUpdate=!0,n}function bi(i,t,e,n,s,r,o=2){for(let a=0;a<s;a++){i.fillStyle=n[Math.floor(r()*n.length)];const l=1+r()*o;i.fillRect(r()*t,r()*e,l,l)}}function Rc(){if(Wt.has("grass"))return Wt.get("grass");const i=512,t=512,e=Xe(i,t),n=e.getContext("2d"),s=gn(7);n.fillStyle="#66744a",n.fillRect(0,0,i,t);for(let o=0;o<90;o++){const a=s()*i,l=s()*t,c=20+s()*90,h=n.createRadialGradient(a,l,0,a,l,c),d=s()>.5?"rgba(92,106,65,.25)":"rgba(119,120,78,.2)";h.addColorStop(0,d),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,l,c,0,Math.PI*2),n.fill()}for(let o=0;o<7e3;o++){const a=s()*i,l=s()*t,c=["#57663f","#738154","#84905c","#4d5c39","#6b7850"];n.strokeStyle=c[Math.floor(s()*c.length)],n.globalAlpha=.35+s()*.4,n.beginPath(),n.moveTo(a,l),n.lineTo(a+(s()-.5)*3,l-2-s()*5),n.stroke()}n.globalAlpha=1,bi(n,i,t,["rgba(87,76,52,.35)","rgba(110,94,63,.25)","rgba(50,59,38,.25)"],700,s,4);const r=vn(e,{repeat:[40,40]});return Wt.set("grass",r),r}function Eh(){if(Wt.has("asphalt"))return Wt.get("asphalt");const i=256,t=256,e=Xe(i,t),n=e.getContext("2d"),s=gn(19);n.fillStyle="#3d4345",n.fillRect(0,0,i,t),bi(n,i,t,["#34393b","#484e50","#2e3335","#53595b","#41474a"],4800,s,2),n.strokeStyle="rgba(20,23,24,.45)",n.lineWidth=1;for(let o=0;o<9;o++){let a=s()*i,l=s()*t;n.beginPath(),n.moveTo(a,l);for(let c=0;c<6;c++)a+=(s()-.5)*26,l+=(s()-.5)*26,n.lineTo(a,l);n.stroke()}const r=vn(e,{repeat:[2,2]});return Wt.set("asphalt",r),r}function Cc(){if(Wt.has("concrete"))return Wt.get("concrete");const i=256,t=256,e=Xe(i,t),n=e.getContext("2d"),s=gn(33);n.fillStyle="#a6a397",n.fillRect(0,0,i,t);for(let o=0;o<2600;o++)n.fillStyle=s()>.5?"rgba(255,255,255,.05)":"rgba(50,50,45,.06)",n.fillRect(s()*i,s()*t,1+s()*3,1+s()*3);n.strokeStyle="rgba(67,66,60,.45)",n.lineWidth=2;for(let o=0;o<t;o+=64)n.beginPath(),n.moveTo(0,o),n.lineTo(i,o),n.stroke();for(let o=0;o<i;o+=128)n.beginPath(),n.moveTo(o,0),n.lineTo(o,t),n.stroke();for(let o=0;o<20;o++){const a=s()*i,l=s()*t,c=8+s()*35,h=n.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,"rgba(73,70,60,.13)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,l,c,0,Math.PI*2),n.fill()}const r=vn(e,{repeat:[1,1]});return Wt.set("concrete",r),r}function Pc(){if(Wt.has("brick"))return Wt.get("brick");const i=256,t=256,e=Xe(i,t),n=e.getContext("2d"),s=gn(51);n.fillStyle="#8b5a44",n.fillRect(0,0,i,t);const r=32,o=14;for(let l=0;l<t/o;l++){const c=l%2?r/2:0;for(let h=-1;h<i/r+1;h++){const d=["#96624a","#8a5842","#a06a50","#7e503c","#94634c","#ad7458"];n.fillStyle=d[Math.floor(s()*d.length)],n.fillRect(h*r+c+1,l*o+1,r-2,o-2)}}n.globalAlpha=.15,bi(n,i,t,["#2f211a","#d8a184","#543a2e"],1600,s,3),n.globalAlpha=1;const a=vn(e,{repeat:[1,1]});return Wt.set("brick",a),a}function Tg(){if(Wt.has("roof"))return Wt.get("roof");const i=256,t=256,e=Xe(i,t),n=e.getContext("2d"),s=gn(63);n.fillStyle="#4b4d4c",n.fillRect(0,0,i,t),bi(n,i,t,["#404241","#575958","#383a39","#5e605f"],4200,s,2),n.strokeStyle="rgba(25,27,26,.4)",n.lineWidth=1;for(let o=0;o<t;o+=32)n.beginPath(),n.moveTo(0,o),n.lineTo(i,o),n.stroke();const r=vn(e,{repeat:[1,1]});return Wt.set("roof",r),r}function Ag(){if(Wt.has("metal"))return Wt.get("metal");const i=256,t=256,e=Xe(i,t),n=e.getContext("2d"),s=gn(71);n.fillStyle="#8b9293",n.fillRect(0,0,i,t);for(let o=0;o<i;o+=16)n.fillStyle=o%32?"rgba(255,255,255,.06)":"rgba(30,36,37,.12)",n.fillRect(o,0,8,t);bi(n,i,t,["rgba(110,80,55,.12)","rgba(40,43,43,.14)","rgba(210,215,212,.12)"],700,s,4);const r=vn(e,{repeat:[1,1]});return Wt.set("metal",r),r}function Rg(){if(Wt.has("dirt"))return Wt.get("dirt");const i=256,t=256,e=Xe(i,t),n=e.getContext("2d"),s=gn(83);n.fillStyle="#6f6047",n.fillRect(0,0,i,t),bi(n,i,t,["#7d6c50","#5e513c","#8a775a","#544834","#92805f"],6500,s,3);for(let o=0;o<28;o++)n.fillStyle="rgba(55,48,35,.25)",n.beginPath(),n.ellipse(s()*i,s()*t,4+s()*15,2+s()*6,s()*3,0,Math.PI*2),n.fill();const r=vn(e,{repeat:[1,1]});return Wt.set("dirt",r),r}function Cg(){if(Wt.has("snow"))return Wt.get("snow");const i=256,t=256,e=Xe(i,t),n=e.getContext("2d"),s=gn(97);n.fillStyle="#dce4e6",n.fillRect(0,0,i,t);for(let o=0;o<3e3;o++)n.fillStyle=s()>.5?"rgba(255,255,255,.5)":"rgba(168,184,190,.28)",n.fillRect(s()*i,s()*t,1+s()*2.5,1+s()*2.5);const r=vn(e,{repeat:[26,26]});return Wt.set("snow",r),r}function Pg(){if(Wt.has("coal"))return Wt.get("coal");const i=128,t=128,e=Xe(i,t),n=e.getContext("2d"),s=gn(101);n.fillStyle="#24262a",n.fillRect(0,0,i,t),bi(n,i,t,["#3c4046","#181a1d","#4b4f55","#101112"],1600,s,3);const r=vn(e);return Wt.set("coal",r),r}function Lg(){if(Wt.has("wood"))return Wt.get("wood");const i=128,t=128,e=Xe(i,t),n=e.getContext("2d"),s=gn(113);n.fillStyle="#7d5c3c",n.fillRect(0,0,i,t);for(let o=0;o<t;o+=8)n.fillStyle=`rgba(${50+s()*40},${34+s()*26},${18+s()*18},.2)`,n.fillRect(0,o,i,1+s()*2);for(let o=0;o<150;o++)n.fillStyle="rgba(50,34,20,.18)",n.fillRect(s()*i,s()*t,4+s()*12,1);const r=vn(e,{repeat:[1,1]});return Wt.set("wood",r),r}function Dg(){if(Wt.has("water"))return Wt.get("water");const i=256,t=256,e=Xe(i,t),n=e.getContext("2d"),s=gn(127);n.fillStyle="#415b60",n.fillRect(0,0,i,t);for(let o=0;o<90;o++){n.strokeStyle=`rgba(${150+s()*60},${180+s()*50},${185+s()*40},${.06+s()*.12})`,n.lineWidth=1+s()*2;const a=s()*t;n.beginPath(),n.moveTo(s()*i,a),n.bezierCurveTo(s()*i,a+6,s()*i,a-6,i,a),n.stroke()}const r=vn(e,{repeat:[8,8]});return Wt.set("water",r),r}function Na(i,t={}){const{bg:e="#8f2e20",fg:n="#f4ead2",sub:s="",w:r=512,h:o=128,font:a="800",subColor:l="#e4cda4",border:c="#d8c9a8",star:h=!1}=t,d="sign:"+[i,e,n,s,r,o,a,l,c,h].join("|");if(Wt.has(d))return Wt.get(d);const u=Xe(r,o),f=u.getContext("2d");f.fillStyle=e,f.fillRect(0,0,r,o),c&&(f.strokeStyle=c,f.lineWidth=5,f.strokeRect(6,6,r-12,o-12));for(let p=0;p<300;p++)f.fillStyle="rgba(255,255,255,.025)",f.fillRect(Math.random()*r,Math.random()*o,2,2);f.textAlign="center",f.textBaseline="middle",f.fillStyle=n;const g=s?o*.36:o*.5;if(f.font=`${a} ${g}px "Arial Narrow", "Segoe UI", Arial, sans-serif`,f.fillText(i,r/2,s?o*.4:o*.52),s&&(f.fillStyle=l,f.font=`600 ${o*.17}px "Segoe UI", Arial, sans-serif`,f.fillText(s,r/2,o*.74)),h){f.save(),f.translate(r-42,36),f.fillStyle=c,f.beginPath();for(let p=0;p<10;p++){const m=-Math.PI/2+p*Math.PI/5,w=p%2?5:12;f.lineTo(Math.cos(m)*w,Math.sin(m)*w)}f.closePath(),f.fill(),f.restore()}const v=new hs(u);return v.colorSpace=Oe,v.anisotropy=4,Wt.set(d,v),v}function Th(){if(Wt.has("smoke"))return Wt.get("smoke");const i=64,t=Xe(i,i),e=t.getContext("2d"),n=e.createRadialGradient(i/2,i/2,1,i/2,i/2,i/2);n.addColorStop(0,"rgba(255,255,255,.9)"),n.addColorStop(.45,"rgba(230,230,230,.4)"),n.addColorStop(1,"rgba(200,200,200,0)"),e.fillStyle=n,e.fillRect(0,0,i,i);const s=new hs(t);return Wt.set("smoke",s),s}function Gr(){if(Wt.has("glow"))return Wt.get("glow");const i=64,t=Xe(i,i),e=t.getContext("2d"),n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);n.addColorStop(0,"rgba(255,220,150,1)"),n.addColorStop(.25,"rgba(255,200,110,.55)"),n.addColorStop(1,"rgba(255,170,70,0)"),e.fillStyle=n,e.fillRect(0,0,i,i);const s=new hs(t);return Wt.set("glow",s),s}function Ig(i){const t="status:"+i;if(Wt.has(t))return Wt.get(t);const e=96,n=Xe(e,e),s=n.getContext("2d"),r={power:"#f0c14b",heat:"#e2725b",water:"#6fa8c9",road:"#d8c9a8",work:"#9ebd7b",food:"#c9a46f",goods:"#b9a4c9"},o={power:"⚡",heat:"❄",water:"◈",road:"⌁",work:"⚒",food:"✚",goods:"▣"};s.beginPath(),s.arc(e/2,e/2,e/2-5,0,Math.PI*2),s.fillStyle="rgba(10,15,18,.88)",s.fill(),s.lineWidth=5,s.strokeStyle=r[i]||"#eee",s.stroke(),s.fillStyle=r[i]||"#eee",s.font='700 44px "Segoe UI", Arial',s.textAlign="center",s.textBaseline="middle",s.fillText(o[i]||"!",e/2,e/2+2);const a=new hs(n);return a.colorSpace=Oe,Wt.set(t,a),a}const yr=8,mi={};function vt(i,t,e={}){return mi[i]||(mi[i]=new Qt({color:t,roughness:e.roughness??.9,metalness:e.metalness??.02,map:e.map||null,side:e.side||Sn,transparent:e.transparent||!1,opacity:e.opacity??1,emissive:e.emissive||0,emissiveIntensity:e.emissiveIntensity||0,flatShading:e.flatShading||!1}),e.map&&(mi[i].map=e.map)),mi[i]}function xn(i,t,e,n={}){if(!mi[i]){const s=e.clone();s.needsUpdate=!0,mi[i]=new Qt({color:t,map:s,roughness:n.roughness??.92,metalness:n.metalness??.02,side:n.side||Sn,transparent:n.transparent||!1,opacity:n.opacity??1,emissive:n.emissive||0,emissiveIntensity:n.emissiveIntensity||0})}return mi[i]}const b={concrete:()=>xn("concrete",11710371,Cc(),{roughness:.92}),concreteWarm:()=>xn("concreteWarm",12892578,Cc(),{roughness:.92}),brick:()=>xn("brick",10254944,Pc(),{roughness:.95}),brickRed:()=>xn("brickRed",11567978,Pc(),{roughness:.95}),roof:()=>xn("roof",6316640,Tg(),{roughness:.98}),metal:()=>xn("metal",10133921,Ag(),{roughness:.55,metalness:.55}),metalDark:()=>vt("metalDark",5595231,{roughness:.5,metalness:.6}),rust:()=>vt("rust",8015157,{roughness:.95}),wood:()=>xn("wood",9070660,Lg(),{roughness:.9}),asphalt:()=>xn("asphalt",9079942,Eh(),{roughness:.96}),dirt:()=>xn("dirt",10126694,Rg(),{roughness:1}),white:()=>vt("white",14210764,{roughness:.85}),cream:()=>vt("cream",13616297,{roughness:.85}),glass:()=>vt("glass",2834246,{roughness:.18,metalness:.55}),glassBlue:()=>vt("glassBlue",3889763,{roughness:.2,metalness:.5}),dark:()=>vt("dark",2436397,{roughness:.9}),coal:()=>xn("coal",3356475,Pg(),{roughness:1}),red:()=>vt("red",10304042,{roughness:.8}),green:()=>vt("green",6058567,{roughness:.9}),greenDark:()=>vt("greenDark",4018228,{roughness:.95}),gold:()=>vt("gold",12028735,{roughness:.5,metalness:.4}),orange:()=>vt("orange",11758134,{roughness:.7}),blue:()=>vt("blue",4615301,{roughness:.75}),grey:()=>vt("grey",8423816,{roughness:.9}),snow:()=>vt("snow",14542309,{roughness:.95})},vi=[],Pr=[new Qt({color:1516842,roughness:.25,metalness:.35,emissive:16761460,emissiveIntensity:0}),new Qt({color:1779757,roughness:.25,metalness:.35,emissive:16766874,emissiveIntensity:0}),new Qt({color:1319206,roughness:.25,metalness:.35,emissive:16757598,emissiveIntensity:0}),new Qt({color:1055520,roughness:.3,metalness:.3,emissive:792090,emissiveIntensity:0})],Ug=new Qt({color:1055262,roughness:.2,metalness:.45});vi.push({mat:Pr[0],day:0,night:2.2},{mat:Pr[1],day:0,night:2},{mat:Pr[2],day:0,night:1.7});const Ng=new jn({map:Gr(),color:16761975,transparent:!0,opacity:0,depthWrite:!1,blending:gi});vi.push({mat:Ng,day:0,night:1,isSprite:!0});function Kr(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0,c=!0){const h=new mt(t,e);return h.position.set(n,s,r),h.rotation.set(a,o,l),h.castShadow=c,h.receiveShadow=!0,i.add(h),h}function C(i,t,e,n,s,r=0,o=0,a=0,l=0){return Kr(i,new se(t,e,n),s,r,o,a,l)}function yt(i,t,e,n,s,r=0,o=0,a=0,l=12,c=0,h=0){return Kr(i,new Ve(t,e,n,l),s,r,o,a,0,c,h)}function sn(i,t,e,n,s=0,r=0,o=0,a=10){return Kr(i,new Qi(t,e,a),n,s,r,o)}function Ie(i,t,e,n,s,r,o,a=0,l=-Math.PI/2){const c=new mt(new Ae(t,e),n);return c.position.set(s,r,o),c.rotation.set(l,a,0),c.receiveShadow=!0,i.add(c),c}function il(i,t,e,n,s,r=0,o=0,a=0,l=0){const c=new el;c.moveTo(-t/2,0),c.lineTo(t/2,0),c.lineTo(0,n),c.lineTo(-t/2,0);const h=new jr(c,{depth:e,bevelEnabled:!1,steps:1});return h.translate(0,0,-e/2),Kr(i,h,s,r,o,a,l)}function Te(i,t,{w:e=4,h:n=1,x:s=0,y:r=3,z:o=0,ry:a=0,sub:l="",bg:c="#8f2e20",fg:h="#f4ead2",star:d=!1}={}){const u=Na(t,{bg:c,fg:h,sub:l,star:d,w:512,h:l?150:112}),f=new Qt({map:u,roughness:.65,metalness:.05,emissive:16777215,emissiveMap:u,emissiveIntensity:.12});vi.push({mat:f,day:.12,night:.85});const g=new mt(new Ae(e,n),f);return g.position.set(s,r,o),g.rotation.y=a,i.add(g),g}function Ke(i,t,e,n,s=2.6,r=16761975){const o=new jn({map:Gr(),color:r,transparent:!0,opacity:0,depthWrite:!1,blending:gi});vi.push({mat:o,day:0,night:1,isSprite:!0});const a=new $i(o);return a.position.set(t,e,n),a.scale.set(s,s,1),i.add(a),a}class On{constructor(){this.lit=[[],[],[]],this.dark=[]}wall({width:t,floors:e,floorH:n,y0:s,face:r,offset:o,cols:a,winW:l=1.05,winH:c=1.3,litChance:h=.7,skip:d=.05,w:u=0,d:f=0,yBottomShift:g=0,ox:v=0,oz:p=0}){const m=Math.max(1,a),w=u,_=f;for(let y=0;y<e;y++){const L=s+y*n+g;for(let A=0;A<m;A++){if(Math.random()<d)continue;const T=(A-(m-1)/2)*(t/m),D=new Ae(l,c);let W=0,x=0,S=0;r==="front"?(W=T,x=_/2+o,S=0):r==="back"?(W=-T,x=-_/2-o,S=Math.PI):r==="right"?(W=w/2+o,x=-T,S=Math.PI/2):(W=-w/2-o,x=T,S=-Math.PI/2),D.translate(v,0,p),D.rotateY(S),D.translate(W,L,x),Math.random()<h?this.lit[Math.floor(Math.random()*3)].push(D):this.dark.push(D)}}}finish(t){const e=(n,s)=>{if(!n.length)return;const r=bh(n,!1);if(!r)return;const o=new mt(r,s);o.castShadow=!1,o.receiveShadow=!1,t.add(o)};this.lit.forEach((n,s)=>e(n,Pr[s])),e(this.dark,Ug)}}function Ah(i,t,e,n,s=0){C(i,2.2,1.1,2,b.grey(),t*.18,n+.55,-e*.18),yt(i,.1,.1,2.8,b.metalDark(),-t*.25,n+1.4,e*.2,6),C(i,.9,.45,.5,b.metalDark(),t*.28,n+.22,e*.3),yt(i,.05,.08,4.2,b.metalDark(),-t*.38,n+2.1,-e*.3,4);const r=new mt(new je(.55,10,6,0,Math.PI*2,0,Math.PI/2.4),b.white());r.position.set(t*.3,n+1,-e*.28),r.rotation.x=-.7,r.rotation.z=.3,r.castShadow=!0,i.add(r)}function kg(i,t,e,n,s=b.rust()){for(const r of[-1,1])yt(i,.09,.09,n,s,r*(t/2+.05),n/2,e*.38,5),yt(i,.09,.09,n,s,r*(t/2+.05),n/2,-e*.38,5)}function Fn(i,t,e,n=0){const s=new Pt;s.position.set(t,0,e),s.rotation.y=n,i.add(s),C(s,1.5,.12,.42,b.wood(),0,.42,0),C(s,1.5,.35,.09,b.wood(),0,.62,-.2);for(const r of[-.55,.55])C(s,.08,.42,.34,b.metalDark(),r,.21,0)}function Lc(i,t={}){const e=new Pt,n=13.6,s=11.2,r=2.85,o=i*r+.55,a=i>=9?b.concrete():b.concreteWarm();C(e,n,o,s,a,0,o/2,0),C(e,n+.25,1,s+.25,b.grey(),0,.5,0),C(e,n+.3,.35,s+.3,b.roof(),0,o+.17,0);const l=b.concrete();C(e,n+.3,1,.4,l,0,o+.7,s/2+.05),C(e,n+.3,1,.4,l,0,o+.7,-s/2-.05),C(e,.4,1,s+.3,l,n/2+.05,o+.7,0),C(e,.4,1,s+.3,l,-n/2-.05,o+.7,0),Ah(e,n,s,o+.35);const c=new On,h=1.8,d=1.28;c.wall({width:n-2.4,floors:i,floorH:r,y0:h,face:"front",offset:.06,cols:5,w:n,d:s,winH:d}),c.wall({width:n-2.4,floors:i,floorH:r,y0:h,face:"back",offset:.06,cols:5,w:n,d:s,winH:d}),c.wall({width:s-2.4,floors:i,floorH:r,y0:h,face:"right",offset:.06,cols:4,w:n,d:s,winH:d*.95}),c.wall({width:s-2.4,floors:i,floorH:r,y0:h,face:"left",offset:.06,cols:4,w:n,d:s,winH:d*.95}),c.finish(e);const u=b.concreteWarm();for(let g=1;g<i;g+=1)for(const v of[-1,1]){if((g+v)%3===0)continue;const p=v*3.6,m=1.8+g*r-.6;C(e,2.5,.14,1.15,u,p,m,s/2+.35),C(e,2.5,.75,.08,b.metalDark(),p,m+.38,s/2+.92),C(e,.08,.75,1.05,b.metalDark(),p+1.25,m+.38,s/2+.38),C(e,.08,.75,1.05,b.metalDark(),p-1.25,m+.38,s/2+.38)}for(const g of[-3.6,3.6])C(e,2.8,2.2,.25,b.dark(),g,1.1,s/2+.13),C(e,2.9,.17,1.5,b.grey(),g,2.35,s/2+.7),C(e,1.1,1.75,.08,b.wood(),g,.95,s/2+.27),C(e,2,.18,.8,b.concrete(),g,.09,s/2+.55),C(e,.18,.12,.18,b.gold(),g+1.4,2.3,s/2+.35),Ke(e,g+1.4,2.3,s/2+.4,1.5);Te(e,t.address||"ул. ЛЕНИНА, 12",{w:2.4,h:.5,x:3.6,y:2.5,z:s/2+.16,bg:"#e6ddc8",fg:"#263236",sub:"",star:!1}),kg(e,n,s,o,b.rust()),Fn(e,-n/2-1,s/2-.5,Math.PI/2);const f=ks("birch",2.2);return f.position.set(n/2+1.2,0,s/2-1.2),e.add(f),e}function Fg(){const i=new Pt,t=6.2,e=5,n=3.1;C(i,t,n,e,b.brickRed(),0,n/2,0),C(i,t+.3,.35,e+.3,b.grey(),0,.18,0),il(i,t+.9,e+.9,2.1,b.roof(),0,n,0),C(i,.65,2,.65,b.brick(),1.6,n+1.4,-.4);const s=new On;s.wall({width:t-1.6,floors:1,floorH:3,y0:1.65,face:"front",offset:.06,cols:2,w:t,d:e,winW:1,winH:1.15,litChance:.65,skip:0}),s.wall({width:t-1.6,floors:1,floorH:3,y0:1.65,face:"back",offset:.06,cols:2,w:t,d:e,winW:1,winH:1.15,skip:.1}),s.wall({width:e-1.6,floors:1,floorH:3,y0:1.65,face:"right",offset:.06,cols:2,w:t,d:e,winW:1,winH:1.15}),s.finish(i),C(i,1.7,.22,1.2,b.wood(),0,.12,e/2+.5),C(i,1.9,.18,1.3,b.roof(),0,2.5,e/2+.5),C(i,.12,2.4,.12,b.wood(),-.8,1.2,e/2+1),C(i,.12,2.4,.12,b.wood(),.8,1.2,e/2+1),C(i,1,1.8,.1,b.wood(),0,.95,e/2+.06);const r=b.wood();for(let a=0;a<9;a++)C(i,.12,1,.12,r,-3.9+a*.98,.5,-3.9),C(i,.12,1,.12,r,-3.9+a*.98,.5,3.9);for(let a=0;a<7;a++)C(i,.12,1,.12,r,-3.9,.5,-2.9+a*.98),C(i,.12,1,.12,r,3.9,.5,-2.9+a*.98);C(i,7.8,.08,.08,r,0,.85,-3.9),C(i,7.8,.08,.08,r,0,.85,3.9),C(i,2.4,.18,1.2,b.dirt(),-2,.1,2);for(let a=0;a<3;a++)yt(i,.18,.18,.4,b.green(),-2.7+a*.7,.32,2,5);const o=ks("apple",1.8);return o.position.set(2.4,0,-2.1),i.add(o),i}function Og(){const i=new Pt,t=13.2,e=6.4,n=2.7,s=4*n+.4;C(i,t,s,e,b.brick(),0,s/2,0),C(i,t+.3,.5,e+.3,b.grey(),0,s+.1,0),C(i,t+.3,.8,.35,b.concrete(),0,s+.65,e/2),Ah(i,t,e,s+.35);const r=new On;return r.wall({width:t-2,floors:4,floorH:n,y0:1.65,face:"front",offset:.06,cols:6,w:t,d:e,winW:.95,winH:1.2}),r.wall({width:t-2,floors:4,floorH:n,y0:1.65,face:"back",offset:.06,cols:6,w:t,d:e,winW:.95,winH:1.2}),r.wall({width:e-2,floors:4,floorH:n,y0:1.65,face:"right",offset:.06,cols:2,w:t,d:e}),r.finish(i),C(i,2.4,2.1,.2,b.dark(),0,1.05,e/2+.12),C(i,2.8,.16,1.1,b.grey(),0,2.25,e/2+.5),Fn(i,-3.8,e/2+.9),Fn(i,3.8,e/2+.9),Te(i,"ОБЩЕЖИТИЕ №2",{w:3.6,h:.7,x:0,y:2.8,z:e/2+.17,bg:"#d9d0b9",fg:"#2c383b"}),i}function Bg(){const i=new Pt,t=6.4,e=5.6,n=3.7;C(i,t,n,e,b.cream(),0,n/2,0),C(i,t+.3,.3,e+.3,b.grey(),0,.15,0),C(i,t+.4,.35,e+.4,b.roof(),0,n+.17,0),C(i,t-.7,2,.12,b.glassBlue(),0,1.65,e/2+.07);for(let r=0;r<4;r++)C(i,.08,2,.15,b.metalDark(),-t/2+.55+r*1.55,1.65,e/2+.1);C(i,1.2,2.1,.12,b.wood(),-1.7,1.1,e/2+.09),Te(i,"ПРОДУКТЫ",{w:5.2,h:1,x:0,y:3.25,z:e/2+.14,bg:"#8f2e20",fg:"#f6ecd4",star:!0});const s=new mt(new se(t-.4,.12,1.5),b.red());s.position.set(0,2.55,e/2+.78),s.rotation.x=-.16,s.castShadow=!0,i.add(s);for(const r of[-2.4,2.4])yt(i,.05,.05,2.6,b.metalDark(),r,1.3,e/2+1.45,5);for(let r=0;r<3;r++)C(i,.8,.55,.7,b.wood(),3,.28,2.6+r*.55),C(i,.8,.55,.7,b.wood(),2.2,.28,3+r*.25);return C(i,1.5,.7,1,b.metal(),1.4,n+.5,-.8),Fn(i,-2.7,3.5),Ke(i,0,3.3,e/2+.5,4,16757854),i}function zg(){const i=new Pt,t=4.2,e=3.2,n=2.7;C(i,t,n,e,b.metal(),0,n/2,0),C(i,t-.5,1,.1,b.glass(),0,1.8,e/2+.06),C(i,1.7,.8,.1,b.wood(),0,1.15,e/2+.1),C(i,t+.4,.18,e+1.4,b.red(),0,n+.1,e/2+.4);for(let s=0;s<4;s++)C(i,t/4-.05,.02,e+1.4,s%2?b.white():b.red(),-t/2+t/8+s*t/4,n+.2,e/2+.4);return Te(i,"ПРЕССА",{w:3.2,h:.65,x:0,y:2.95,z:e/2+.08,bg:"#1f3b4a",fg:"#f1e6cb"}),C(i,.9,.6,.7,b.wood(),2,.3,2.3),Ke(i,0,3,e/2+.4,3,16761975),i}function Hg(){const i=new Pt;Ie(i,15.2,15.2,b.asphalt(),0,.02,0);const t=10.4,e=6.4,n=2*3.2+.5;C(i,t,n,e,b.cream(),-1.6,n/2,-2.6),C(i,t+.3,.3,e+.3,b.roof(),-1.6,n+.15,-2.6),C(i,6.2,2*3.2+.5,6.2,b.brick(),4.7,(2*3.2+.5)/2,3.3),C(i,6.5,.3,6.5,b.roof(),4.7,6.65,3.3),C(i,4.2,1,5,b.concrete(),-1.6,n+.7,-2.6);const s=new On;s.wall({width:t-1.6,floors:2,floorH:3.2,y0:1.9,face:"front",offset:.06,cols:6,w:t,d:e,winW:1.7,winH:1.8,litChance:.6,ox:-1.6,oz:-2.6}),s.wall({width:t-1.6,floors:2,floorH:3.2,y0:1.9,face:"back",offset:.06,cols:6,w:t,d:e,winW:1.7,winH:1.8,ox:-1.6,oz:-2.6}),s.wall({width:e-1.6,floors:2,floorH:3.2,y0:1.9,face:"right",offset:.06,cols:3,w:t,d:e,winW:1.4,winH:1.8,ox:-1.6,oz:-2.6}),s.wall({width:e-1.6,floors:2,floorH:3.2,y0:1.9,face:"left",offset:.06,cols:3,w:t,d:e,winW:1.4,winH:1.8,ox:-1.6,oz:-2.6}),s.wall({width:5,floors:2,floorH:3.2,y0:1.9,face:"front",offset:.06,cols:3,w:6.2,d:6.2,winW:1.2,winH:1.6,ox:4.7,oz:3.3}),s.finish(i),Te(i,"ШКОЛА №3",{w:5,h:.95,x:-1.6,y:5.3,z:-2.6+e/2+.1,bg:"#1f3b4a",fg:"#f4ead2"}),C(i,3.4,2.6,1.8,b.concrete(),-1.6,1.3,-2.6+e/2+.8),C(i,3.8,.2,2.3,b.grey(),-1.6,2.75,-2.6+e/2+1),yt(i,.06,.08,7.2,b.metal(),6.8,3.6,-1.2,6);const r=new Pt;r.position.set(6.8,6.6,-1.2),i.add(r),C(r,1.4,.3,.05,b.white(),.7,0,0),C(r,1.4,.3,.05,vt("flagBlue",2837886),.7,-.3,0),C(r,1.4,.3,.05,b.red(),.7,-.6,0),Ie(i,5.2,6.2,vt("court",7101e3),3.8,.03,-4.2);for(const a of[-6.8,-1.6])yt(i,.08,.08,3.2,b.metalDark(),4.8,1.6,a,5),C(i,1.3,.9,.08,b.white(),4.8,3.2,a),C(i,.55,.06,.06,b.red(),4.8,3.05,a+.25);Fn(i,2,4.5),Fn(i,4.6,5.8,Math.PI);const o=ks("birch",2.4);return o.position.set(-6.4,0,5),i.add(o),i}function Gg(){const i=new Pt,t=11.6,e=9.2,n=7;C(i,t,n,e,b.white(),0,n/2,0),C(i,t+.4,.35,e+.4,b.grey(),0,.17,0),C(i,t+.3,.3,e+.3,b.roof(),0,n+.15,0),C(i,4.4,1,4.4,b.concrete(),-2.2,n+.65,-1);const s=new On;s.wall({width:t-2.2,floors:2,floorH:3.1,y0:1.7,face:"front",offset:.06,cols:5,w:t,d:e,winW:1.35,winH:1.5,litChance:.55}),s.wall({width:t-2.2,floors:2,floorH:3.1,y0:1.7,face:"back",offset:.06,cols:5,w:t,d:e,winW:1.35,winH:1.5}),s.wall({width:e-2,floors:2,floorH:3.1,y0:1.7,face:"right",offset:.06,cols:4,w:t,d:e,winW:1.2,winH:1.5}),s.wall({width:e-2,floors:2,floorH:3.1,y0:1.7,face:"left",offset:.06,cols:4,w:t,d:e,winW:1.2,winH:1.5}),s.finish(i),C(i,3.8,2.8,2,b.blue(),0,1.4,e/2+.9),C(i,4.2,.2,2.5,b.grey(),0,2.9,e/2+1.1),Te(i,"ПОЛИКЛИНИКА",{w:5.6,h:1,x:0,y:6,z:e/2+.14,bg:"#1f3b4a",fg:"#ece3ce"}),C(i,1.6,.5,.12,b.red(),-3.6,5.4,e/2+.12),C(i,.5,1.6,.12,b.red(),-3.6,5.4,e/2+.12);const r=new Pt;r.position.set(6,0,2.4),r.rotation.y=.2,i.add(r),C(r,4,1.7,1.9,b.white(),0,1,0),C(r,1.5,.9,1.8,b.white(),-2,.8,0),C(r,4,.18,1.9,b.red(),.2,1.25,0),C(r,.8,.3,.1,vt("ambGlow",2775942,{emissive:6266832,emissiveIntensity:.3}),-1.4,1.75,.9);for(const a of[-1.7,1.2])for(const l of[-.95,.95])yt(r,.4,.4,.3,b.dark(),a,.4,l,10,0,Math.PI/2);Fn(i,-4.2,5.4),Fn(i,4.2,5.4);const o=ks("pine",2.6);return o.position.set(-6.6,0,-4.4),i.add(o),i}function Vg(){const i=new Pt;Ie(i,15.4,15.4,b.green(),0,.025,0),Ie(i,2,15,b.dirt(),0,.04,0),Ie(i,15,2,b.dirt(),0,.041,0),yt(i,2.6,2.8,.7,b.concrete(),0,.35,0,16),yt(i,2.25,2.25,.12,vt("water",5209222,{roughness:.1,metalness:.3,transparent:!0,opacity:.8}),0,.68,0,16),yt(i,.5,.7,1.4,b.concrete(),0,1.2,0,10),yt(i,1.2,.2,.5,b.concrete(),0,2,0,12),sn(i,.22,1.2,vt("waterJet",10142665,{transparent:!0,opacity:.65}),0,2.6,0,8);for(const[n,s,r]of[[-2.4,4.2,0],[2.4,4.2,0],[-2.4,-4.2,Math.PI],[2.4,-4.2,Math.PI],[4.2,2.4,-Math.PI/2],[-4.2,-2.4,Math.PI/2]])Fn(i,n,s,r);for(const[n,s]of[[-2.2,2.2],[2.2,-2.2],[-2.2,-2.2],[2.2,2.2]])yt(i,.05,.07,3.4,b.metalDark(),n,1.7,s,5),C(i,.34,.22,.34,vt("lamp",16768416,{emissive:16761975,emissiveIntensity:.6}),n,3.45,s),Ke(i,n,3.45,s,2.3);C(i,2.2,1.1,2.2,b.concrete(),0,.55,-4.6),C(i,.7,1.7,.7,b.concrete(),0,2,-4.6),yt(i,.28,.4,1.7,vt("statue",5989473,{metalness:.65,roughness:.5}),0,3.6,-4.6,8);const t=new mt(new je(.28,8,6),vt("statue",5989473,{metalness:.65,roughness:.5}));t.position.set(0,4.65,-4.6),t.castShadow=!0,i.add(t);for(const[n,s,r,o]of[[-5.6,5.8,"birch",2.6],[5.8,5.8,"pine",2.8],[-5.8,-1.4,"pine",2.3],[5.6,-1.6,"birch",2.4],[-5.4,-5.8,"birch",2],[5.6,-5.8,"pine",2.5]]){const a=ks(r,o);a.position.set(n,0,s),i.add(a)}for(const[n,s]of[[-3.6,3.6],[3.6,3.6],[-3.6,-3.6],[3.6,-3.6]]){yt(i,.9,1,.22,b.dirt(),n,.11,s,10);for(let r=0;r<5;r++){const o=[11884092,14263361,13222054][r%3];yt(i,.1,.1,.3,vt("flower"+r,o),n+(Math.random()-.5)*1.2,.35,s+(Math.random()-.5)*1.2,5)}}C(i,2.6,.14,1.4,b.wood(),-4.6,1.1,4.6);for(const n of[-5.8,-3.4])C(i,.1,2.3,.1,b.metalDark(),n,1.15,4.6);const e=new mt(new se(.9,.12,2.2),b.red());return e.position.set(-3.4,1,3.6),e.rotation.x=.45,e.castShadow=!0,i.add(e),i}function Wg(){const i=new Pt;C(i,9,5.6,8,b.brick(),-1,2.8,0),C(i,9.3,.4,8.3,b.roof(),-1,5.8,0),yt(i,1.25,1.55,17,b.brick(),3.6,8.5,-2.2,12),yt(i,1.35,1.35,.7,b.red(),3.6,12.5,-2.2,12),yt(i,1.35,1.35,.7,b.white(),3.6,14.2,-2.2,12),yt(i,1.45,1.55,.9,b.metalDark(),3.6,17.1,-2.2,12);const t=new On;t.wall({width:5.4,floors:1,floorH:3,y0:3.2,face:"front",offset:.06,cols:3,w:9,d:8,winW:1.3,winH:1.2,litChance:.75,ox:-1,oz:0}),t.finish(i),yt(i,.28,.28,5.2,b.orange(),1.6,2.6,4.3,8),yt(i,.28,.28,5.2,b.orange(),-2,2.6,4.3,8),C(i,4.6,.5,.56,b.orange(),-.2,4.9,4.3),sn(i,3.3,2,b.coal(),-4.6,1,4.2,12),sn(i,1.2,1.1,b.coal(),-5.4,.55,5.4,8);const e=new mt(new se(.9,.2,6),b.metalDark());e.position.set(-4,2.1,1),e.rotation.x=-.55,e.castShadow=!0,i.add(e);for(let n=0;n<8;n++)C(i,.08,.8,.08,b.metalDark(),-7+n*1.7,.4,6.2);return C(i,12,.06,.06,b.metalDark(),-.4,.75,6.2),Te(i,"КОТЕЛЬНАЯ",{w:4.2,h:.8,x:-1,y:4.4,z:4.06,bg:"#5a3f30",fg:"#f0e1c6"}),Mi(i,3.6,17.6,-2.2,.55),Mi(i,-4.6,2.1,4.2,.9,10130828),Ke(i,3.6,3,4.3,2),i}function Xg(){const i=new Pt;Ie(i,23.4,23.4,vt("industrialYard",7171428),0,.02,0);const t=13.5,e=8.5,n=9;C(i,t,n,e,b.brick(),-3.1,n/2,3.2),C(i,t+.5,.45,e+.5,b.roof(),-3.1,n+.2,3.2);const s=new mt(new Ve(e/2,e/2,t,14,1,!1,0,Math.PI),b.metalDark());s.rotation.set(0,0,Math.PI/2),s.position.set(-3.1,n+.4,3.2),s.castShadow=!0,i.add(s);const r=new On;r.wall({width:t-2,floors:2,floorH:3.4,y0:2.1,face:"front",offset:.06,cols:7,w:t,d:e,winW:1.2,winH:2,litChance:.9,skip:.02,ox:-3.1,oz:3.2}),r.wall({width:t-2,floors:2,floorH:3.4,y0:2.1,face:"back",offset:.06,cols:7,w:t,d:e,winW:1.2,winH:2,litChance:.8,ox:-3.1,oz:3.2}),r.finish(i),C(i,7,13,6.5,b.brick(),6.9,6.5,1),C(i,7.3,.4,6.8,b.metalDark(),6.9,13.2,1),r.wall({width:4.4,floors:3,floorH:3.2,y0:2.6,face:"right",offset:.06,cols:3,w:7,d:6.5,winW:.8,winH:1.3,litChance:.8,ox:6.9,oz:1}),r.finish(i),Te(i,"ТЭЦ-4",{w:5.4,h:1.3,x:-3.1,y:7.3,z:3.2+e/2+.08,bg:"#8f2e20",fg:"#f5ead2",star:!0});for(const a of[-5.8,-2]){yt(i,1.05,1.55,25,b.concrete(),-8.7,12.5,a,14);for(let c=0;c<4;c++)yt(i,1.12+c*.11,1.12+c*.11,1.3,c%2?b.white():b.red(),-8.7,4+c*6.2,a,14);yt(i,1.4,1.4,.6,b.metalDark(),-8.7,25.3,a,14),Mi(i,-8.7,25.7,a,.75)}for(const[a,l,c]of[[7.6,-7.2,1],[3.4,-8.2,.72]])ka(i,a,0,l,4.6*c,13*c,.9),Mi(i,a,12*c,l,1.25,15001830);sn(i,3.8,2.3,b.coal(),-7.4,1.15,7,12),sn(i,2.1,1.4,b.coal(),-4.2,.7,8.4,10);const o=new mt(new se(1.1,.25,10.5),b.metalDark());o.position.set(-7.6,3.4,2.2),o.rotation.x=-.62,o.castShadow=!0,i.add(o);for(const[a,l]of[[1.8,3],[3.2,3],[1.8,5],[3.2,5]])yt(i,.22,.22,9,b.metal(),a,4.5,l,8);for(const[a,l]of[[-10.4,8],[-9,8]]){C(i,1.8,2.2,2.6,b.metalDark(),a,1.1,l);for(let c=0;c<3;c++)yt(i,.12,.12,1.5,b.rust(),a-.5+c*.5,2.9,l,6)}for(let a=0;a<10;a++)C(i,.1,1.4,.1,b.metalDark(),-11.2+a*2.5,.7,11.3),C(i,.1,1.4,.1,b.metalDark(),-11.2+a*2.5,.7,-11.3);return C(i,23,.08,.08,b.metalDark(),0,1.35,11.3),C(i,23,.08,.08,b.metalDark(),0,1.35,-11.3),Ke(i,-3.1,7.3,8.5,5,16757854),i}function ka(i,t,e,n,s,r,o=1){const a=[];a.push(new nt(s,0)),a.push(new nt(s*.94,.18)),a.push(new nt(s*.68,.35)),a.push(new nt(s*.59,.55)),a.push(new nt(s*.61,.75)),a.push(new nt(s*.74,.9)),a.push(new nt(s*.88,1));const l=new tl(a,22);l.scale(1,r,o);const c=new mt(l,vt("cooling",11907751,{roughness:.95,side:fn}));c.position.set(t,e,n),c.castShadow=!0,c.receiveShadow=!0,i.add(c);const h=new mt(new Si(s*.88*o,.16,5,22),b.metalDark());return h.rotation.x=Math.PI/2,h.position.set(t,e+r,n),i.add(h),c}function $g(){const i=new Pt;C(i,7.4,3.4,6.6,b.brick(),-2,1.7,1),C(i,7.7,.3,6.9,b.roof(),-2,3.55,1);for(const[t,e]of[[2.9,-3.2],[-2.9,-3.2],[2.9,3.2],[-2.9,3.2]])yt(i,.17,.23,11,b.metalDark(),t+2.2,5.5,e,7);for(let t=0;t<3;t++){const e=3-t*.3,n=new mt(new Si(e,.09,4,16),b.metalDark());n.rotation.x=Math.PI/2,n.position.set(2.2,3+t*3,0),i.add(n)}yt(i,2.9,3,4.2,vt("waterTank",6060678,{metalness:.4,roughness:.5}),2.2,12.9,0,18),yt(i,3.1,3.1,.28,b.metal(),2.2,15,0,18),sn(i,3.15,1.4,b.metalDark(),2.2,15.85,0,18),yt(i,.24,.24,12,b.orange(),2.2,6,0,8);for(let t=0;t<8;t++)C(i,.5,.08,.08,b.metalDark(),5.1,5.4+t*.9,0);return yt(i,.55,.55,2.2,b.green(),-4,1.1,3.4,8),C(i,1.2,1,1,b.metalDark(),-4.4,2.4,2.4),Te(i,"ВОДОКАНАЛ",{w:4.6,h:.8,x:-2,y:2.6,z:2.2+3.3,bg:"#1f3b4a",fg:"#ece3ce"}),Ke(i,2.2,14.5,3,2),i}function qg(){const i=new Pt;Ie(i,23.4,15.4,b.dirt(),0,.02,0);for(let r=0;r<4;r++){const o=7.8-r*1.5,a=new mt(new Ve(o,o+.16,.35,20),vt("pit"+r,4932149-r*394500));a.position.set(-3.2,-.18+r*.12,2.2),a.receiveShadow=!0,i.add(a)}const t=new mt(new Ve(3,3.5,.7,16),vt("pitDeep",2367258));t.position.set(-3.2,.1,2.2),i.add(t);const e=b.metalDark();for(const[r,o,a]of[[4.5,-2.5,.22],[7.5,-2.5,-.22]]){const l=new mt(new se(.26,14,.26),e);l.position.set(r,7,o),l.rotation.z=a,l.castShadow=!0,i.add(l)}C(i,4.2,.35,.5,e,6,13.4,-2.5);const n=new mt(new Si(1.5,.2,6,18),b.rust());n.position.set(6,14,-2.5),n.rotation.y=Math.PI/2,n.castShadow=!0,i.add(n);for(let r=0;r<6;r++){const o=new mt(new se(.12,2.7,.12),e);o.position.set(6,14,-2.5),o.rotation.x=r*Math.PI/6,i.add(o)}C(i,6.4,4.4,6.2,b.metal(),6,2.2,4),C(i,6.8,.3,6.6,b.roof(),6,4.45,4),Te(i,"РАЗРЕЗ",{w:4.4,h:.9,x:6,y:3.4,z:4+3.15,bg:"#3b4a43",fg:"#f0e1c6"});const s=new mt(new se(1,.3,9.4),b.rust());s.position.set(2,4,-.2),s.rotation.x=-.5,s.rotation.y=.25,s.castShadow=!0,i.add(s),sn(i,3,1.8,b.coal(),-8,.9,-4.6,12),sn(i,1.8,1.1,b.coal(),-5.9,.55,-6,10),sn(i,4.6,3.4,b.dirt(),-7,1.7,5.6,14),C(i,3,1.4,1.6,b.gold(),8.5,.8,-6.2);for(const r of[7.8,9.2])for(const o of[-6.8,-5.6])yt(i,.5,.5,.4,b.dark(),r,.45,o,8,0,Math.PI/2);Te(i,"ОПАСНО",{w:1.8,h:.55,x:1.5,y:1.1,z:7.2,bg:"#b39437",fg:"#26221b"});for(let r=0;r<7;r++)C(i,.1,1.5,.1,b.metalDark(),-10+r*3,.75,7.6);return C(i,19.5,.06,.06,b.metalDark(),-1,1.45,7.6),i}function Yg(){const i=new Pt;Ie(i,23.4,15.4,vt("yard2",7302242),0,.02,0);const t=17.5,e=9.2,n=7;C(i,t,n,e,b.brick(),-1.5,n/2,0);for(let r=0;r<4;r++){const o=-1.5-t/2+2.4+r*4.4,a=new el;a.moveTo(-2.2,0),a.lineTo(2.2,0),a.lineTo(2.2,2.4),a.lineTo(-2.2,0);const l=new jr(a,{depth:e+.4,bevelEnabled:!1});l.translate(0,0,-9.6/2);const c=new mt(l,b.roof());c.position.set(o,n,0),c.castShadow=!0,i.add(c);const h=new mt(new Ae(2.2,e+.4),b.glass());h.position.set(o+2.2,n+1.2,0),h.rotation.y=Math.PI/2,h.rotation.z=-Math.PI/4,i.add(h)}const s=new On;s.wall({width:t-2,floors:2,floorH:3.2,y0:1.8,face:"front",offset:.06,cols:8,w:t,d:e,winW:1.35,winH:1.7,litChance:.85,skip:.03,ox:-1.5,oz:0}),s.wall({width:t-2,floors:2,floorH:3.2,y0:1.8,face:"back",offset:.06,cols:8,w:t,d:e,winW:1.35,winH:1.7,litChance:.7,ox:-1.5,oz:0}),s.wall({width:e-2,floors:2,floorH:3.2,y0:1.8,face:"right",offset:.06,cols:3,w:t,d:e,winW:1.2,winH:1.7,ox:-1.5,oz:0}),s.wall({width:e-2,floors:2,floorH:3.2,y0:1.8,face:"left",offset:.06,cols:3,w:t,d:e,winW:1.2,winH:1.7,ox:-1.5,oz:0}),s.finish(i),yt(i,1,1.4,21,b.brick(),6.2,10.5,-2.2,12),yt(i,1.1,1.1,.7,b.metalDark(),6.2,21.3,-2.2,12),Mi(i,6.2,21.7,-2.2,.55),C(i,7,1.2,2.5,b.concrete(),3.6,.6,e/2+1.2),C(i,3,3.2,.2,b.metalDark(),2,2.8,e/2+.12),C(i,3,3.2,.2,b.metalDark(),5.5,2.8,e/2+.12);for(let r=0;r<3;r++)C(i,1.1,1,1,b.wood(),-6.8+r*1.3,.5,e/2+2),C(i,1.1,1,1,b.wood(),-6.8+r*1.3,1.5,e/2+2);Te(i,"ЗАВОД им. КИРОВА",{w:8.2,h:1.2,x:-1.5,y:6,z:e/2+.08,bg:"#8f2e20",fg:"#f4ead2",star:!0}),Ke(i,-1.5,6,e/2+.6,5,16757854);for(let r=0;r<7;r++)C(i,.1,1.3,.1,b.metalDark(),-10+r*3.1,.65,7.2);return C(i,20,.06,.06,b.metalDark(),-1,1.25,7.2),i}function jg(){const i=new Pt;Ie(i,23.4,15.4,b.greenDark(),0,.02,0);for(let e=0;e<14;e++)Ie(i,1.1,6.4,e%2?vt("wheat",10128204):vt("soil",6969920),-9.6,.05,-4.8+e%2*.55+Math.floor(e/2)*.55);C(i,10,5.2,7.2,b.brickRed(),-2,2.6,2.4),il(i,11.2,8.4,3.4,b.roof(),-2,5.2,2.4),C(i,4,4.2,.2,b.wood(),-2,2.1,2.4+3.6);for(let e=0;e<4;e++)C(i,.12,4.2,.24,b.wood(),-3.4+e*.9,2.1,2.4+3.65);Te(i,"СОВХОЗ «ЗАРЯ»",{w:5.6,h:.9,x:-2,y:4.8,z:2.4+3.62,bg:"#2c4536",fg:"#f0e1c6"}),yt(i,2,2,13,b.metal(),6.5,6.5,-2,14),sn(i,2.1,2,b.metalDark(),6.5,14,-2,14);for(let e=0;e<4;e++){const n=new mt(new Si(2.03,.08,4,14),b.metalDark());n.rotation.x=Math.PI/2,n.position.set(6.5,2+e*3,-2),i.add(n)}C(i,6.2,2.4,4.4,vt("greenhouseGlass",10471107,{transparent:!0,opacity:.42,roughness:.1,metalness:.15}),4,1.2,4.8);for(let e=0;e<3;e++){const n=new mt(new Ve(2.1,2.1,6.2,10,1,!0,0,Math.PI),b.metal());n.rotation.z=Math.PI/2,n.position.set(4,2.4,4.8+(e-1)*1.4),n.scale.set(1,1,.55),i.add(n)}for(let e=0;e<6;e++)C(i,.1,1.8,.1,b.metal(),1.2+e*1.1,.9,6.9);for(let e=0;e<4;e++)yt(i,.8,.8,1,vt("hay",11902049),8.8,.5,6+e%2*.2,8,0,Math.PI/2).rotation.z=0;const t=new Pt;t.position.set(-8,0,5.8),t.rotation.y=.4,i.add(t),C(t,2.4,1.1,1.4,b.red(),0,.9,0),C(t,1,1.2,1.3,b.glass(),-.6,2,0);for(const e of[-1,1])yt(t,.7,.7,.3,b.dark(),e,.55,-.8,10,0,Math.PI/2);for(const e of[-1,1])yt(t,.7,.7,.3,b.dark(),e,.55,.8,10,0,Math.PI/2);for(let e=0;e<10;e++)C(i,.1,1.1,.1,b.wood(),-11+e*2.4,.55,7.3);return C(i,22,.07,.07,b.wood(),0,1.05,7.3),i}function Zr(i,t,e,n,s=1){yt(i,.045,.065,5.4,b.metalDark(),t,e+2.7,n,6);const r=new Pt;r.position.set(t+.03,e+4.55,n),r.scale.setScalar(s),i.add(r),C(r,1.55,.34,.04,vt("flagWhite",16052452),.8,0,0),C(r,1.55,.34,.04,vt("flagBlue",3104658),.8,-.34,0),C(r,1.55,.34,.04,vt("flagRed",11680299),.8,-.68,0),C(r,.06,1.06,.06,b.metalDark(),.02,-.34,0)}function Kg(){const i=new Pt;Ie(i,23.6,15.6,b.dirt(),0,.02,0),Ie(i,15.2,7.6,b.concrete(),-2,.035,1.2),C(i,9.8,4.4,6.4,b.metal(),-5,2.2,-2.2),C(i,10.2,.35,6.8,b.roof(),-5,4.55,-2.2);for(let n=0;n<3;n++)C(i,2.5,2.8,.18,b.dark(),-8.2+n*3.1,1.55,1.15),C(i,2.5,.12,.1,b.metalDark(),-8.2+n*3.1,2.7,1.26);C(i,6.4,2.9,3.4,b.cream(),6,1.45,-4.2),C(i,6.7,.28,3.7,b.roof(),6,2.98,-4.2),C(i,1.1,1,.12,b.glass(),4.4,1.75,-2.48),C(i,1.1,1,.12,b.glass(),7.2,1.75,-2.48),C(i,.9,1.9,.12,b.wood(),8.4,.95,-2.48);for(let n=0;n<10;n++)C(i,.1,1.3,.1,b.metalDark(),-11.1+n*2.45,.65,7.5);C(i,23,.07,.07,b.metalDark(),0,1.25,7.5);for(let n=0;n<6;n++)yt(i,.34,.34,4.8,b.rust(),9.1-n%3*.8,.42,4.7+Math.floor(n/3)*.8,8,0,Math.PI/2);for(let n=0;n<5;n++)C(i,1.4,.7,.7,b.concrete(),3,.35+n%2*.7,4.2+Math.floor(n/2)*1.1);const t=new Pt;t.position.set(-9,0,4.8),t.rotation.y=.55,i.add(t),C(t,1.5,.8,2.5,b.gold(),0,.55,0),C(t,.45,8,.45,b.gold(),0,4.5,0),C(t,6.4,.28,.3,b.gold(),-2.7,8.2,0),yt(t,.025,.025,4.2,b.metalDark(),-5.4,6.1,0,3),C(t,1.1,.35,.6,b.wood(),-5.4,3.9,0);for(const[n,s]of[[-.65,-1],[.65,-1],[-.65,1],[.65,1]])yt(t,.34,.34,.24,b.dark(),n,.32,s,8,0,Math.PI/2);const e=es(6253919);e.position.set(4.8,0,3.2),e.rotation.y=-.35,i.add(e),C(i,3,1.2,1.5,b.gold(),-1,.8,5.2);for(const n of[-2,0])for(const s of[4.6,5.8])yt(i,.48,.48,.34,b.dark(),n,.44,s,8,0,Math.PI/2);return Zr(i,9.8,0,-6.2,1),C(i,.12,2.4,.12,b.wood(),-10.6,1.2,6.6),Te(i,"СТРОЙБАЗА",{w:4.4,h:.9,x:-8,y:2.5,z:6.65,bg:"#8f2e20",fg:"#f4ead2"}),Ke(i,6,2.7,-2.4,2.2),i}function Zg(){const i=new Pt;Ie(i,15.6,15.6,vt("avtoparkYard",6777699),0,.02,0),C(i,14,5.2,7,b.brick(),0,2.6,-3),C(i,14.3,.35,7.3,b.roof(),0,5.35,-3);for(let s=0;s<4;s++){C(i,2.9,3.6,.16,b.dark(),-5.2+s*3.5,1.85,.55);for(let r=0;r<5;r++)C(i,2.9,.07,.12,b.metalDark(),-5.2+s*3.5,.5+r*.68,.66)}C(i,3.8,2.4,3,b.cream(),5.3,1.2,4.6),C(i,4,.25,3.2,b.roof(),5.3,2.45,4.6),C(i,1,.85,.12,b.glass(),4.5,1.45,6.12);const t=Vr(10326377);t.position.set(-4.4,0,3.8),t.rotation.y=.04,i.add(t);const e=Vr(9060146);e.position.set(-4.4,0,7),e.rotation.y=.04,i.add(e);const n=es(6647903);n.position.set(6,0,-.4),n.rotation.y=1.52,i.add(n);for(const s of[-1.6,1])C(i,.22,.22,3.4,b.metalDark(),s+6.6,3.1,6.2);C(i,3.2,.18,3.4,b.metalDark(),7.2,4.2,6.2),yt(i,.55,.55,1.8,b.green(),8.2,.9,8.3,10),C(i,.6,.8,.5,b.metalDark(),8.2,2,8.3);for(let s=0;s<7;s++)C(i,.1,1.2,.1,b.metalDark(),-7.2+s*2.4,.6,7.7);return C(i,14.6,.07,.07,b.metalDark(),0,1.15,7.7),Te(i,"АВТОБАЗА",{w:4,h:.85,x:0,y:4.2,z:.65,bg:"#304654",fg:"#f0e1c6"}),Ke(i,0,4.2,.9,3),i}function Jg(){const i=new Pt;Ie(i,31.6,31.6,vt("nppYard",7829872),0,.02,0),C(i,19,8,10.5,b.concrete(),-3,4,4),C(i,19.4,.5,10.9,b.metalDark(),-3,8.25,4);const t=new On;t.wall({width:17,floors:1,floorH:4.4,y0:3,face:"front",offset:.06,cols:9,w:19,d:10.5,winW:1.3,winH:2.2,litChance:.96,ox:-3,oz:4}),t.wall({width:17,floors:1,floorH:4.4,y0:3,face:"back",offset:.06,cols:9,w:19,d:10.5,winW:1.3,winH:2.2,litChance:.9,ox:-3,oz:4}),t.finish(i);const e=9,n=-3.7;yt(i,5,5.4,10,b.concrete(),e,5,n,18);const s=new mt(new je(5,18,10,0,Math.PI*2,0,Math.PI/2),b.metal());s.position.set(e,10,n),s.castShadow=!0,s.receiveShadow=!0,i.add(s),yt(i,5.2,5.2,.45,b.metalDark(),e,10.1,n,18),C(i,3,5.6,3,b.concrete(),6,2.8,-8.6),ka(i,-12,0,-9.4,5.4,18,.92),Mi(i,-12,17,-9.4,1.6,15265002),ka(i,-3,0,-10.9,4.3,14,.92),Mi(i,-3,13.2,-10.9,1.2,15265002);for(const[r,o]of[[1,9.6],[2.4,9.6],[1,11.2],[2.4,11.2]])yt(i,.24,.24,8,b.metal(),r,4,o,8);for(const[r,o]of[[-12.6,12],[-10.9,12]]){C(i,1.8,2.4,2.8,b.metalDark(),r,1.2,o);for(let a=0;a<3;a++)yt(i,.12,.12,1.6,b.rust(),r-.5+a*.5,3.2,o,6)}for(let r=0;r<13;r++)C(i,.12,1.8,.12,b.metalDark(),-15+r*2.5,.9,15.2),C(i,.12,1.8,.12,b.metalDark(),-15+r*2.5,.9,-15.2);return C(i,31,.08,.08,b.metalDark(),0,1.75,15.2),C(i,31,.08,.08,b.metalDark(),0,1.75,-15.2),Te(i,"АЭС «ЗАРЕЧЬЕ»",{w:8.6,h:1.3,x:-3,y:7,z:9.3,bg:"#244457",fg:"#f4ead2"}),Zr(i,13.6,0,13.2,1.35),Ke(i,-3,7,9.9,6,16757854),i}function Qg(){const i=new Pt;Ie(i,23.6,15.6,vt("railYard",7105894),0,.02,0),C(i,23,.32,4.6,b.dirt(),0,.16,3);for(const e of[1.9,4.1])C(i,23,.12,.14,b.metal(),0,.42,e),C(i,23,.08,.1,b.rust(),0,.5,e);for(let e=0;e<12;e++)C(i,.7,.09,3,b.wood(),-10.6+e*1.9,.36,3);C(i,10,1,3.4,b.concrete(),-5.4,.5,-2),C(i,10.2,.12,3.6,b.metalDark(),-5.4,1.06,-2),C(i,8,4.6,5.6,b.brickRed(),-6,2.3,-6.2),C(i,8.4,.4,6,b.roof(),-6,4.75,-6.2),C(i,3,2.4,.16,b.glass(),-6,2.1,-3.32),C(i,.16,2.2,1,b.glass(),-2.08,2.1,-6.2),C(i,.16,2.2,1,b.glass(),-9.92,2.1,-6.2);for(const e of[-9.4,-1])C(i,.18,3.2,.18,b.metalDark(),e,2.6,.4);C(i,9.4,.16,4.2,b.metalDark(),-5.2,4.2,.4);const t=iv(5202518);t.position.set(5,.5,3),t.rotation.y=0,i.add(t),yt(i,.08,.1,4.4,b.metalDark(),9.8,2.2,-.8,6),C(i,1.4,.25,.25,b.metalDark(),9.8,4,-.8);for(const e of[10.4,9.2]){const n=new mt(new je(.16,8,6),vt("railLamp"+e,e>10?3967572:11875883,{emissive:e>10?3111493:9051928,emissiveIntensity:.8}));n.position.set(e,4,-.8),i.add(n)}for(let e=0;e<10;e++)C(i,.1,1.2,.1,b.metalDark(),-10.6+e*2.3,.6,6.8);return C(i,22,.07,.07,b.metalDark(),0,1.15,6.8),Te(i,"Ж/Д СТАНЦИЯ",{w:5.2,h:.9,x:-6,y:3.6,z:-3.22,bg:"#3f4a4d",fg:"#ece3ce"}),Zr(i,11.2,0,-5.8,.9),Ke(i,-6,3.6,-3,3),i}function tv(){const i=new Pt;Ie(i,23.6,15.6,vt("portYard",6974564),0,.02,0),Ie(i,23,4.8,vt("portWater",3957104,{roughness:.22,metalness:.25}),0,.05,6.9),C(i,23.4,1.1,.8,b.concrete(),0,.55,4.5);for(let n=0;n<6;n++)yt(i,.22,.22,.9,b.metalDark(),-10+n*4,1.05,4.1,8);C(i,11,5,6.4,b.metal(),-4,2.5,-3.2),C(i,11.3,.35,6.7,b.roof(),-4,5.15,-3.2);for(let n=0;n<3;n++)C(i,2.8,3.4,.18,b.dark(),-7.7+n*3.7,1.7,.08);const t=new Pt;t.position.set(8,0,1),i.add(t);for(const[n,s]of[[-2.4,-2],[2.4,-2],[-2.4,2],[2.4,2]])C(t,.28,7,.28,b.gold(),n,3.5,s);C(t,5,.3,4,b.metalDark(),0,7,0),C(t,.5,3.4,.5,b.gold(),0,8.7,0),C(t,9,.32,.35,b.gold(),-2.2,10.2,0),yt(t,.03,.03,5,b.metalDark(),-6.2,7.7,0,3),C(t,2.2,.5,1,b.metalDark(),-6.2,5.1,0);for(let n=0;n<4;n++)C(i,2.5,1,1.1,n%2?b.rust():b.blue(),1+n%2*2.7,.5+Math.floor(n/2)*1,-1.8+Math.floor(n/2)*0);const e=sv(8272943);return e.position.set(-2,.2,7.4),e.rotation.y=0,i.add(e),C(i,.12,2.6,.12,b.wood(),10.6,1.3,-6.8),Te(i,"РЕЧНОЙ ПОРТ",{w:4.6,h:.9,x:8,y:2.7,z:-6.75,bg:"#244457",fg:"#f4ead2"}),Zr(i,11.2,0,-6.8,.95),Ke(i,8,2.7,-6.4,2.5),i}function ev(){const i=new Pt;C(i,13,5.2,10.4,b.metal(),0,2.6,0),il(i,13.4,11.2,1.6,b.metalDark(),0,5.2,0);for(let n=0;n<8;n++)C(i,.08,5,.08,b.metalDark(),-6.1+n*1.75,2.6,5.22);for(const n of[-3.2,3.2]){C(i,3.2,3.4,.2,b.dark(),n,1.7,5.2+.12);for(let s=0;s<5;s++)C(i,3.2,.06,.12,b.metalDark(),n,.5+s*.68,5.2+.24);C(i,3.8,.22,1.6,b.metalDark(),n,3.9,5.2+.7)}C(i,13.4,1,2.2,b.concrete(),0,.5,5.6),Te(i,"СКЛАД",{w:4,h:.85,x:0,y:4.4,z:5.3,bg:"#3f4a4d",fg:"#ece3ce"});for(let n=0;n<4;n++)C(i,1.2,1,1.2,b.wood(),-5.6+n*1.4,.5,7),n<2&&C(i,1.2,1,1.2,b.wood(),-5.6+n*1.4,1.5,7);for(let n=0;n<4;n++)yt(i,.4,.4,.9,b.rust(),5.6+n%2*.9,.45,7+Math.floor(n/2)*.9,8);const t=new Pt;t.position.set(2.4,0,7.2),i.add(t),C(t,1.6,.9,1.4,b.gold(),0,.7,0),C(t,.5,2.4,.4,b.metalDark(),1,1.4,0),C(t,1.1,.08,.5,b.metalDark(),1.2,.25,0);for(const n of[-.6,.6])for(const s of[-.6,.6])yt(t,.32,.32,.25,b.dark(),n,.3,s,8,0,Math.PI/2);const e=es(7044198);return e.position.set(-8.7,0,5.8),e.rotation.y=-.2,i.add(e),i}function nv(i,t,e){const n=new Pt,s=t*yr-1.4,r=e*yr-1.4;Ie(n,t*yr-.5,e*yr-.5,b.dirt(),0,.03,0),C(n,s,.4,r,b.concrete(),0,.2,0);for(let h=0;h<Math.floor(s/3);h++)C(n,.18,.8,r-1.6,b.metalDark(),-s/2+1+h*3,.8,0);const o=8;for(const[h,d]of[[-s/2+.4,-r/2+.4],[s/2-.4,-r/2+.4],[-s/2+.4,r/2-.4],[s/2-.4,r/2-.4]]){for(let u=0;u<o;u+=2)C(n,.12,.12,r-.8,b.metal(),h,u,0);C(n,.12,o,.12,b.metal(),h,o/2,d)}for(let h=2;h<=6;h+=2)C(n,s-.8,.1,.1,b.metal(),0,h,-r/2+.4),C(n,s-.8,.1,.1,b.metal(),0,h,r/2-.4);const a=s/2+2,l=-r/2-.6;C(n,1,15,1,b.gold(),a,7.5,l),C(n,8,.5,.5,b.gold(),a-3,15,l),C(n,2,.12,.12,b.gold(),a+1.5,14.6,l),C(n,1.2,1.4,1.2,b.metalDark(),a,12.8,l);for(let h=0;h<4;h++)C(n,.08,3.2,.08,b.metalDark(),a-.6+h%2*1.2,13.8,l-.6+Math.floor(h/2)*1.2);yt(n,.03,.03,5,b.metalDark(),a-6.5,12.3,l,3),C(n,2.2,.8,1.4,b.wood(),a-6.5,9.6,l),C(n,1.4,.5,.6,b.brick(),-s/2+1,.7,r/2-1,.2),C(n,1.4,.5,.6,b.brick(),-s/2+1,1.2,r/2-1,.2);for(let h=0;h<4;h++)yt(n,.2,.2,3.6,b.metal(),s/2-1-h*.5,1.8,r/2-1,6,.12);C(n,.1,2.6,.1,b.wood(),-s/2+.2,1.3,r/2+.8),Te(n,"СТРОИТСЯ",{w:3.2,h:.8,x:.4,y:2.6,z:r/2+.82,bg:"#b39437",fg:"#232019"}),C(n,s,.1,.2,b.red(),0,.7,r/2+.1);const c=new mt(new je(.28,8,6),vt("beacon",16727334,{emissive:16723480,emissiveIntensity:1.2}));return c.position.set(a,15.4,l),n.add(c),Ke(n,a,15.4,l,2,16730674),n}function ks(i="pine",t=1){const e=new Pt;if(i==="pine"){yt(e,.16,.25,2.3,b.wood(),0,1.15,0,6);const n=vt("pineGreen",3954231,{roughness:.95});sn(e,1.55,2.6,n,0,3.3,0,8),sn(e,1.2,2.1,n,0,4.6,0,8),sn(e,.8,1.7,n,0,5.8,0,8)}else if(i==="birch"){yt(e,.1,.18,3.7,vt("birchTrunk",14144711),0,1.85,0,6);for(let n=0;n<4;n++){const s=new mt(new je(.8+Math.random()*.35,7,5),vt("birchLeaf",7309128,{roughness:.95}));s.position.set((Math.random()-.5)*1.2,3.6+Math.random()*1.2,(Math.random()-.5)*1.2),s.castShadow=!0,e.add(s)}}else{yt(e,.12,.2,1.7,b.wood(),0,.85,0,6);const n=new mt(new je(1.25,7,5),vt("appleLeaf",6388288,{roughness:.95}));n.position.y=2.4,n.castShadow=!0,e.add(n)}return e.scale.setScalar(t),e}function Dc(i=12170146,t=!1){const e=new Pt,n=vt("car"+i,i,{roughness:.55,metalness:.25});C(e,3.3,.62,1.55,n,0,.62,0),C(e,1.75,.55,1.4,n,-.15,1.14,0),C(e,1.5,.42,1.45,b.glass(),-.15,1.18,0),C(e,3.4,.12,1.6,b.metalDark(),0,.36,0);for(const s of[-1.05,1.05])for(const r of[-.7,.7])yt(e,.32,.32,.26,b.dark(),s,.33,r,8,0,Math.PI/2);for(const s of[-.55,.55])C(e,.08,.2,.32,vt("headlight",16773312,{emissive:16769696,emissiveIntensity:.6}),1.68,.65,s);for(const s of[-.6,.6])C(e,.06,.16,.28,vt("taillight",10235684,{emissive:9379352,emissiveIntensity:.3}),-1.68,.64,s);if(t){C(e,1,.28,.5,b.white(),-.15,1.55,0);for(let s=0;s<4;s++)C(e,.12,.12,.12,b.dark(),-1+s*.55,1.55,0)}return e}function es(i=6056804){const t=new Pt,e=vt("truck"+i,i,{roughness:.6,metalness:.2});C(t,2,1.7,2,e,1.7,1.1,0),C(t,1.5,.85,1.8,b.glass(),1.6,1.8,0),C(t,4.1,2.5,2.1,vt("cargo",9077871),-1.5,1.55,0);for(let n=0;n<4;n++)C(t,4.1,.06,2.12,b.metalDark(),-1.5,.55+n*.5,0);C(t,6.4,.25,1.9,b.metalDark(),0,.4,0);for(const n of[1.8,-1,-2.7])for(const s of[-1,1])yt(t,.45,.45,.32,b.dark(),n,.5,s,10,0,Math.PI/2);for(const n of[-.65,.65])C(t,.08,.2,.32,vt("headlight2",16773312,{emissive:16769696,emissiveIntensity:.6}),2.72,1,n);return t}function Vr(i=10194790){const t=new Pt,e=vt("bus"+i,i,{roughness:.55,metalness:.2});C(t,8,2.5,2.4,e,0,1.55,0),C(t,7.4,.9,2.42,b.glass(),0,2.1,0);for(let n=0;n<5;n++)C(t,.12,2.2,2.44,e,-3.2+n*1.6,1.6,0);for(const n of[-2.8,2.8])for(const s of[-1.05,1.05])yt(t,.48,.48,.32,b.dark(),n,.52,s,10,0,Math.PI/2);C(t,8.05,.18,2.42,b.red(),0,1.2,0);for(const n of[-.75,.75])C(t,.08,.22,.36,vt("headlight3",16773312,{emissive:16769696,emissiveIntensity:.6}),4.02,.9,n);return t}function iv(i=4019528){const t=new Pt,e=vt("train"+i,i,{roughness:.55,metalness:.3});C(t,8.4,2.5,2.5,e,0,1.55,0),C(t,2.3,1.9,2.44,b.glass(),2.1,2,0),C(t,8.5,.28,2.52,b.red(),0,1.05,0),C(t,8.45,.16,2.54,b.metalDark(),0,.55,0),C(t,2.2,.22,2.5,b.metalDark(),3,2.95,0),C(t,10.2,2.2,2.4,vt("wagon",6713439),9.8,1.5,0),C(t,10,.22,2.42,b.roof(),9.8,2.65,0);for(let s=0;s<5;s++)C(t,1.3,.9,2.44,b.glass(),5.6+s*1.9,1.75,0);for(const s of[-2.7,2.6,7,12.6]){C(t,2.7,.5,2.1,b.dark(),s,.55,0);for(const r of[-.85,.85])for(const o of[-1.12,1.12])yt(t,.46,.46,.28,b.metalDark(),s+r,.46,o,10,0,Math.PI/2)}for(const s of[-.72,.72])C(t,.08,.22,.36,vt("trainLight",16773312,{emissive:16769696,emissiveIntensity:.6}),-4.22,1.25,s);const n=new Pt;return n.position.set(3,3.1,0),t.add(n),C(n,.9,.2,.03,vt("flagWhite",16052452),.48,.2,0),C(n,.9,.2,.03,vt("flagBlue",3104658),.48,0,0),C(n,.9,.2,.03,vt("flagRed",11680299),.48,-.2,0),t}function sv(i=8272943){const t=new Pt,e=vt("shipHull"+i,i,{roughness:.55,metalness:.25});C(t,9,1.4,3.2,e,0,.8,0),C(t,7,.9,2.6,e,.2,1.65,0),C(t,3,2.1,2.4,vt("shipCabin",13616813),-1,2.7,0),C(t,3.1,.22,2.5,b.metalDark(),-1,3.85,0),C(t,1.8,.75,2.42,b.glass(),-.8,2.95,0),yt(t,.32,.4,2,b.metalDark(),1.4,4.6,0,8),yt(t,.38,.38,.28,b.rust(),1.4,5.65,0,8),yt(t,.05,.07,4,b.metalDark(),-3,4.4,0,6);const n=new Pt;n.position.set(-2.96,5.7,0),t.add(n),C(n,1.25,.28,.04,vt("flagWhite",16052452),.65,.18,0),C(n,1.25,.28,.04,vt("flagBlue",3104658),.65,-.1,0),C(n,1.25,.28,.04,vt("flagRed",11680299),.65,-.38,0);for(let s=0;s<3;s++)C(t,1.1,.8,1,b.wood(),2.2+s*1.15,2.45,.4);for(const s of[-3.2,2.6])yt(t,.28,.28,.34,b.dark(),s,1.25,1.4,8,0,Math.PI/2);return t}function rv(i=0){const t=new Pt,e=[5067350,6048318,3885652,7035461,4475708,5521482,3095882],n=e[i%e.length],s=new Pt;t.add(s),C(s,.34,.7,.3,vt("pants"+i%3,[2896181,3750709,4010796][i%3],{roughness:.95}),-.16,.35,0),C(s,.34,.7,.3,vt("pants"+i%3,[2896181,3750709,4010796][i%3],{roughness:.95}),.16,.35,0);const r=new mt(new Ve(.28,.34,.75,6),vt("coat"+n,n,{roughness:.95}));r.position.y=1.05,r.castShadow=!0,t.add(r);const o=new mt(new je(.19,7,6),vt("skin"+i%3,[13215114,12293240,13676180][i%3],{roughness:.9}));return o.position.y=1.58,o.castShadow=!0,t.add(o),i%4===0&&yt(t,.22,.22,.12,b.dark(),0,1.72,0,8),t.userData.legs=s,t}const ji=new Set;function Mi(i,t,e,n,s=1,r=5066061){const o=Math.round(14*s),a=new Se,l=new Float32Array(o*3),c=[];for(let u=0;u<o;u++)c.push({y:Math.random()*8,a:Math.random()*Math.PI*2,r:Math.random()*.5,sp:.6+Math.random()*.7}),l[u*3]=0,l[u*3+1]=Math.random()*8,l[u*3+2]=0;a.setAttribute("position",new ze(l,3));const h=new zr({map:Th(),color:r,size:2.3*s,transparent:!0,opacity:.3,depthWrite:!1,sizeAttenuation:!0}),d=new Pa(a,h);return d.position.set(t,e,n),d.userData.smoke={seeds:c,scale:s,color:r},i.add(d),ji.add(d),d}function Rh(i,t={}){let e;switch(i){case"panel5":e=Lc(5,{address:t.address});break;case"panel9":e=Lc(9,{address:t.address});break;case"house":e=Fg();break;case"dorm":e=Og();break;case"shop":e=Bg();break;case"kiosk":e=zg();break;case"school":e=Hg();break;case"clinic":e=Gg();break;case"park":e=Vg();break;case"boiler":e=Wg();break;case"tpp":e=Xg();break;case"water":e=$g();break;case"mine":e=qg();break;case"factory":e=Yg();break;case"farm":e=jg();break;case"warehouse":e=ev();break;case"stroybase":e=Kg();break;case"avtopark":e=Zg();break;case"npp":e=Jg();break;case"rail":e=Qg();break;case"port":e=tv();break;default:e=new Pt}return e.userData.type=i,e}function ov(i,t=0){if(!Tt[i])return new Pt;const n=ts(i,t);return nv(i,n.w,n.h)}function Xi(i){i.traverse(t=>{var e,n;(e=t.userData)!=null&&e.smoke&&ji.delete(t),t.geometry&&!((n=t.geometry.userData)!=null&&n.shared)&&t.geometry.dispose()})}const Le=(i,t,e)=>Math.max(t,Math.min(e,i)),av=(i,t,e)=>i+(t-i)*e,lv={panel5:15.6,panel9:26.9,house:7,dorm:11.8,shop:4.8,kiosk:3.7,school:8,clinic:8.3,park:2,boiler:18,tpp:17.2,water:17.5,mine:15,factory:22.5,farm:15.5,warehouse:7.1,stroybase:10.5,avtopark:6,npp:36,rail:8,port:18},Ic=[12170146,9318180,3559531,5726285,13090990,7036492,3093302,10126165];function cv(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d");for(let n=0;n<26;n++){const s=40+Math.random()*176,r=40+Math.random()*48,o=14+Math.random()*34,a=t.createRadialGradient(s,r,0,s,r,o);a.addColorStop(0,"rgba(255,255,255,.5)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(s,r,o,0,Math.PI*2),t.fill()}const e=new hs(i);return e.colorSpace=Oe,e}class hv{constructor(t){this.canvas=t,this.sim=null,this.animSpeed=1,this.selectedId=null,this.buildTool=null,this.hoverCell=null,this.agents=[],this.fleetAgents=[],this.workVehicles=[],this.trafficTimer=0,this.timeOfDay=16.1,this.autoOrbit=!0,this.autoOrbitTime=0,this.clock=new xg,this.elapsed=0,this.pointers=new Map,this.drag=null,this.pinch=null,this.cameraTarget=new I(0,0,4),this.cameraState={dist:178,yaw:-.62,pitch:.92},this.keys=new Set,this.raycaster=new _g,this.groundPlane=new qn(new I(0,1,0),0),this.nightFactor=0,this.weather={temp:-5,snow:.5,precip:"snow"},this.callbacks={},this.roadDirty=!1,this.roadRebuildAt=0,this.initRenderer(),this.initScene(),this.initSky(),this.initGround(),this.initRoads(),this.initGhost(),this.initParticles(),this.initForest(),this.initDecor(),this.initAgents(),this.bindInput(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.setAnimationLoop(()=>this.frame())}on(t,e){return this.callbacks[t]=e,this}emit(t,...e){var n,s;try{(s=(n=this.callbacks)[t])==null||s.call(n,...e)}catch(r){console.error(r)}}initRenderer(){this.renderer=new uh({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.innerWidth<900?1.5:2)),this.renderer.outputColorSpace=Oe,this.renderer.toneMapping=Oa,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Fc,this.renderer.setClearColor(10135460)}initScene(){this.scene=new fh,this.scene.fog=new Za(11187374,190,520),this.camera=new an(38,1,.5,1200),this.camera.position.set(90,130,150),this.camera.lookAt(this.cameraTarget),this.hemi=new Sh(13621457,4999742,.75),this.scene.add(this.hemi),this.ambient=new vg(16777215,.25),this.scene.add(this.ambient),this.sun=new Hr(16769200,2.4),this.sun.position.set(90,130,60),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(window.innerWidth<900?1024:2048,window.innerWidth<900?1024:2048);const t=this.sun.shadow.camera;t.left=-140,t.right=140,t.top=140,t.bottom=-140,t.near=1,t.far=420,this.sun.shadow.bias=-9e-4,this.sun.shadow.normalBias=.4,this.scene.add(this.sun),this.scene.add(this.sun.target),this.moon=new Hr(9415113,.18),this.moon.position.set(-80,100,-60),this.scene.add(this.moon),this.world=new Pt,this.scene.add(this.world),this.buildingsGroup=new Pt,this.world.add(this.buildingsGroup),this.decorGroup=new Pt,this.world.add(this.decorGroup),this.agentGroup=new Pt,this.world.add(this.agentGroup),this.statusGroup=new Pt,this.world.add(this.statusGroup)}initSky(){const t=new je(620,32,20);this.skyMat=new kn({side:We,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new Ft(6127510)},bottomColor:{value:new Ft(14272422)},sunColor:{value:new Ft(16768174)},sunDir:{value:new I(.5,.4,.3)},sunStrength:{value:.7}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vDir = normalize(wp.xyz);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 topColor; uniform vec3 bottomColor; uniform vec3 sunColor;
        uniform vec3 sunDir; uniform float sunStrength;
        varying vec3 vDir;
        void main() {
          float h = smoothstep(-0.12, 0.72, vDir.y);
          vec3 col = mix(bottomColor, topColor, h);
          float d = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
          float glow = pow(d, 24.0) * sunStrength;
          col += sunColor * glow * 0.75;
          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.sky=new mt(t,this.skyMat),this.sky.frustumCulled=!1,this.scene.add(this.sky);const e=new Se,n=700,s=new Float32Array(n*3);for(let a=0;a<n;a++){const l=Math.random()*Math.PI*2,c=Math.acos(Math.random()*.9),h=540;s[a*3]=Math.sin(c)*Math.cos(l)*h,s[a*3+1]=Math.cos(c)*h*.9+30,s[a*3+2]=Math.sin(c)*Math.sin(l)*h}e.setAttribute("position",new ze(s,3)),this.starMat=new zr({color:14673900,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.stars=new Pa(e,this.starMat),this.stars.frustumCulled=!1,this.scene.add(this.stars);const r=Gr();this.sunSpriteMat=new jn({map:r,color:16768160,transparent:!0,opacity:.95,depthWrite:!1,blending:gi,fog:!1}),this.sunSprite=new $i(this.sunSpriteMat),this.sunSprite.scale.set(65,65,1),this.scene.add(this.sunSprite),this.moonMat=new jn({map:r,color:13490662,transparent:!0,opacity:.6,depthWrite:!1,blending:gi,fog:!1}),this.moonSprite=new $i(this.moonMat),this.moonSprite.scale.set(26,26,1),this.scene.add(this.moonSprite),this.clouds=[];const o=cv();for(let a=0;a<10;a++){const l=new jn({map:o,color:15855334,transparent:!0,opacity:.26,depthWrite:!1,fog:!1}),c=new $i(l);c.position.set((Math.random()-.5)*540,75+Math.random()*70,(Math.random()-.5)*500);const h=70+Math.random()*110;c.scale.set(h,h*.46,1),this.clouds.push(c),this.scene.add(c)}}initGround(){this.grassMat=new Qt({map:Rc(),color:11119758,roughness:1,metalness:0});const t=new mt(new Ae(860,700),this.grassMat);t.rotation.x=-Math.PI/2,t.position.y=-.04,t.receiveShadow=!0,this.world.add(t);const e=new Qt({map:Rc().clone(),color:9672822,roughness:1});e.map.repeat.set(26,21),e.map.needsUpdate=!0;const n=new mt(new Ae(he*Ut+3,de*Ut+3),e);n.rotation.x=-Math.PI/2,n.position.y=-.025,n.receiveShadow=!0,this.world.add(n),this.snowMat=new Qt({map:Cg(),color:16777215,transparent:!0,opacity:0,roughness:1,depthWrite:!1}),this.snowPlane=new mt(new Ae(he*Ut+30,de*Ut+30),this.snowMat),this.snowPlane.rotation.x=-Math.PI/2,this.snowPlane.position.y=.015,this.snowPlane.receiveShadow=!0,this.world.add(this.snowPlane);const s=new Qt({map:Dg(),color:7311254,roughness:.2,metalness:.35,transparent:!0,opacity:.85}),r=new mt(new Ae(680,95),s);r.rotation.x=-Math.PI/2,r.position.set(0,-.015,-245),this.world.add(r),this.waterMat=s;const o=new Qt({color:7105365,roughness:1});for(const d of[-197,-292]){const u=new mt(new se(680,1.2,6),o);u.position.set(0,-.15,d),u.receiveShadow=!0,this.world.add(u)}const a=new Qt({color:5858125,roughness:1,flatShading:!0});for(let d=0;d<14;d++){const u=d/14*Math.PI*2,f=320+Math.random()*90,g=20+Math.random()*38,v=new mt(new je(50+Math.random()*55,7,5),a);v.position.set(Math.cos(u)*f,-8,Math.sin(u)*f),v.scale.y=g/60,v.receiveShadow=!0,this.world.add(v)}const l=new Qt({color:13222054,roughness:.8}),c=he*Ut/2,h=de*Ut/2;for(let d=-c;d<=c;d+=Ut*4)for(const u of[-h-2,h+2]){const f=new mt(new se(.18,1.1,.18),l);f.position.set(d,.55,u),this.world.add(f)}}initRoads(){this.roadGroup=new Pt,this.world.add(this.roadGroup),this.roadMat=new Qt({map:Eh().clone(),color:9474185,roughness:.95,metalness:.02}),this.roadMat.map.repeat.set(2.6,2.6),this.roadMat.map.needsUpdate=!0,this.sidewalkMat=new Qt({color:10394766,roughness:.95}),this.markMat=new Qt({color:13617588,roughness:.8}),this.curbMat=new Qt({color:9145216,roughness:.95}),this.lampPoleMat=new Qt({color:5002066,roughness:.6,metalness:.5}),this.lampHeadMat=new Qt({color:16770992,emissive:16761975,emissiveIntensity:1.2}),this.lampGlowMat=new jn({map:Gr(),color:16761466,transparent:!0,opacity:0,depthWrite:!1,blending:gi}),vi.push({mat:this.lampGlowMat,day:0,night:1,isSprite:!0})}getRoadMaterialSnow(){return this.roadMat}markRoadsDirty(){this.roadDirty=!0}rebuildRoads(t){const e=this.roadGroup;if(e){for(const h of[...e.children])h.geometry&&h.geometry.dispose();this.world.remove(e)}const n=new Pt;if(this.world.add(n),this.roadGroup=n,!t||t.size===0)return;const s=(h,d)=>t.has(`${h},${d}`),r=[],o=[],a=[];for(const h of t){const[d,u]=h.split(",").map(Number),f=(d+.5-he/2)*Ut,g=(u+.5-de/2)*Ut,v=new Ae(Ut,Ut);v.rotateX(-Math.PI/2),v.translate(f,.055,g),r.push(v);const p=s(d,u-1),m=s(d,u+1),w=s(d-1,u),_=s(d+1,u);if((_||w)&&!(p||m))for(let y=-1;y<=1;y++){const L=new Ae(1.55,.15);L.rotateX(-Math.PI/2),L.translate(f+y*2.35,.075,g),o.push(L)}else if((p||m)&&!(_||w))for(let y=-1;y<=1;y++){const L=new Ae(.15,1.55);L.rotateX(-Math.PI/2),L.translate(f,.075,g+y*2.35),o.push(L)}p||a.push(this.curbGeo(f,g-Ut/2+.35,Ut,.7,0)),m||a.push(this.curbGeo(f,g+Ut/2-.35,Ut,.7,0)),w||a.push(this.curbGeo(f-Ut/2+.35,g,.7,Ut-1.4,0)),_||a.push(this.curbGeo(f+Ut/2-.35,g,.7,Ut-1.4,0))}const l=(h,d,u)=>{if(!h.length)return;const f=bh(h,!1);if(h.forEach(v=>v.dispose()),!f)return;const g=new mt(f,d);g.receiveShadow=!0,g.matrixAutoUpdate=!1,n.add(g)};l(r,this.roadMat),l(o,this.markMat),l(a,this.sidewalkMat);let c=0;for(const h of t){const[d,u]=h.split(",").map(Number);if((d*7+u*11)%17!==0)continue;if(c++>46)break;const f=(d+.5-he/2)*Ut,g=(u+.5-de/2)*Ut,v=s(d,u-1)?s(d,u+1)?0:1:-1,p=new Pt;p.position.set(f+(v===0?Ut/2-.6:0),.05,g+v*(Ut/2-.6)),p.rotation.y=v===0?0:-v*Math.PI/2;const m=new mt(new Ve(.075,.11,4.8,6),this.lampPoleMat);m.position.y=2.4,m.castShadow=!0,p.add(m);const w=new mt(new se(1.25,.08,.08),this.lampPoleMat);w.position.set(-.55*(v===0?1:0),4.75,0),p.add(w);const _=new mt(new se(.55,.14,.28),this.lampHeadMat);_.position.set(v===0?-.95:0,4.78,0),p.add(_);const y=new $i(this.lampGlowMat);y.position.copy(_.position),y.position.y-=.1,y.scale.set(3.2,3.2,1),p.add(y),n.add(p)}}curbGeo(t,e,n,s){const r=new se(n,.13,s);return r.translate(t,.1,e),r}initGhost(){this.ghost=new Pt,this.ghost.visible=!1,this.scene.add(this.ghost),this.ghostFillMat=new di({color:9420650,transparent:!0,opacity:.24,depthWrite:!1}),this.ghostVolumeMat=new di({color:9420650,transparent:!0,opacity:.06,depthWrite:!1,side:fn}),this.ghostLineMat=new Cr({color:11131270,transparent:!0,opacity:.9}),this.ghostFill=new mt(new Ae(1,1),this.ghostFillMat),this.ghostFill.rotation.x=-Math.PI/2,this.ghostFill.position.y=.12,this.ghost.add(this.ghostFill),this.ghostVolume=new mt(new se(1,1,1),this.ghostVolumeMat),this.ghost.add(this.ghostVolume),this.ghostBox=new fc(new xc(new se(1,1,1)),this.ghostLineMat),this.ghost.add(this.ghostBox),this.selection=new Pt,this.selection.visible=!1,this.selectionMat=new di({color:14263361,transparent:!0,opacity:.65,depthWrite:!1}),this.selectionFill=new mt(new Ae(1,1),new di({color:14263361,transparent:!0,opacity:.08,depthWrite:!1})),this.selectionFill.rotation.x=-Math.PI/2,this.selection.add(this.selectionFill),this.selectionEdges=new fc(new xc(new se(1,1,1)),new Cr({color:15778922,transparent:!0,opacity:.95})),this.selection.add(this.selectionEdges),this.scene.add(this.selection)}initParticles(){const e=new Float32Array(4800),n=new Float32Array(1600);for(let s=0;s<1600;s++)e[s*3]=(Math.random()-.5)*330,e[s*3+1]=Math.random()*80,e[s*3+2]=(Math.random()-.5)*290,n[s]=Math.random()*100;this.weatherGeo=new Se,this.weatherGeo.setAttribute("position",new ze(e,3)),this.weatherSeeds=n,this.weatherMat=new zr({map:Th(),color:15397620,size:.45,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0}),this.weatherPoints=new Pa(this.weatherGeo,this.weatherMat),this.weatherPoints.frustumCulled=!1,this.scene.add(this.weatherPoints),this.smokeTime=0}initForest(){const t=[],e=[],n=(p,m)=>Math.abs(p)<he*Ut/2+12&&Math.abs(m)<de*Ut/2+12,s=(p=>()=>(p=p*16807%2147483647)/2147483647)(1234567);for(let p=0;p<260;p++){const m=s()*Math.PI*2,w=240+s()*210,_=Math.cos(m)*w,y=Math.sin(m)*w*.85;n(_,y)||y<-188&&y>-300||(s()>.4?t:e).push({x:_,z:y,s:.8+s()*1.5})}for(let p=0;p<70;p++){const m=Math.floor(s()*4);let w,_;const y=he*Ut/2+14+s()*26,L=de*Ut/2+14+s()*22;m===0?(w=(s()-.5)*300,_=-L):m===1?(w=(s()-.5)*300,_=L):m===2?(w=-y,_=(s()-.5)*260):(w=y,_=(s()-.5)*260),!n(w,_)&&(s()>.5?t:e).push({x:w,z:_,s:.8+s()*1.4})}const r=new Ve(.18,.3,3,6),o=new Qi(1.6,4.2,7),a=new Qi(1.1,3,7),l=new Qi(.65,2.2,7),c=new Qt({color:6113844,roughness:1}),h=new Qt({color:4019769,roughness:1}),d=new Qt({color:13619140,roughness:.95}),u=new Qt({color:7439948,roughness:1}),f=new je(1.5,7,5),g=new we,v=(p,m,w,_,y,L=0)=>{const A=new k0(p,m,w.length);A.castShadow=!0,A.receiveShadow=!0,w.forEach((T,D)=>{g.position.set(T.x+L*T.s,_*T.s,T.z),g.scale.set(T.s,T.s*y,T.s),g.rotation.y=Math.random()*Math.PI,g.updateMatrix(),A.setMatrixAt(D,g.matrix)}),A.instanceMatrix.needsUpdate=!0,this.world.add(A)};t.length&&(v(r,c,t,1.5,1),v(o,h,t,4.6,1),v(a,h,t,6.4,1),v(l,h,t,7.9,1)),e.length&&(v(r,d,e,2,1.35),v(f,u,e,5.4,1))}initDecor(){const t=new Pt,e=(2+.5-he/2)*Ut,n=(12+.5-de/2)*Ut+3.4;t.position.set(e,0,n);const s=new Qt({color:6582381,roughness:.5,metalness:.4});for(const y of[-2.2,2.2]){const L=new mt(new Ve(.07,.07,2.8,6),s);L.position.set(y,1.4,0),L.castShadow=!0,t.add(L)}const r=new mt(new se(5.2,.12,2.3),new Qt({color:9255467,roughness:.8}));r.position.y=2.85,r.castShadow=!0,t.add(r);const o=new mt(new se(4.6,1.8,.08),new Qt({color:4086366,roughness:.2,metalness:.5,transparent:!0,opacity:.55}));o.position.set(0,1.7,-.9),t.add(o);const a=new mt(new se(3.6,.1,.5),new Qt({color:8149821,roughness:.9}));a.position.set(0,.55,-.2),t.add(a);const l=Na("АВТОБУС",{bg:"#244457",fg:"#f5ead2",w:384,h:96}),c=new Qt({map:l,emissive:16777215,emissiveMap:l,emissiveIntensity:.1});vi.push({mat:c,day:.1,night:.65});const h=new mt(new Ae(2.8,.7),c);h.position.set(0,2.35,-.94),t.add(h),this.decorGroup.add(t);const d=new Pt;d.position.set(e+12,0,n+2);for(const y of[-1.1,1.1]){const L=new mt(new se(.1,2.2,.1),new Qt({color:6970179}));L.position.set(y,1.1,0),d.add(L)}const u=Na("ПЛАН ЗАСТРОЙКИ",{bg:"#d8cfb6",fg:"#27343a",w:512,h:192,sub:"1999 · АДМИНИСТРАЦИЯ"}),f=new Qt({map:u,roughness:.9}),g=new mt(new Ae(2.5,.94),f);g.position.set(0,1.35,.06),d.add(g),this.decorGroup.add(d);for(const[y,L]of[[3.2,14.1],[5.1,14.1]]){const A=new Pt;A.position.set((y+.5-he/2)*Ut,0,(L+.5-de/2)*Ut);const T=new Qt({color:8412988,roughness:.9}),D=new mt(new se(2.6,.13,.5),T);D.position.y=.45,A.add(D);const W=new mt(new se(2.6,.5,.1),T);W.position.set(0,.72,-.2),A.add(W);for(const x of[-1,1]){const S=new mt(new se(.1,.45,.4),s);S.position.set(x,.22,0),A.add(S)}A.traverse(x=>{x.castShadow=!0}),this.decorGroup.add(A)}const v=new Qt({color:7039843,roughness:.9});for(const[y,L,A]of[[-220,-150,44],[-190,-120,30],[240,-170,38],[210,90,26],[-250,100,34]]){const T=new mt(new Ve(1.2,2.4,A,8),v);T.position.set(y,A/2,L),this.world.add(T);const D=new mt(new se(16,12,12),new Qt({color:5723984,roughness:1}));D.position.set(y,6,L+12),this.world.add(D)}const p=new Pt;p.position.set(-175,0,-115);for(let y=0;y<3;y++){const L=new mt(new Ve(.18,.3,48,5),s),A=y/3*Math.PI*2;L.position.set(Math.cos(A)*5,24,Math.sin(A)*5),L.rotation.z=Math.cos(A)*.06,L.rotation.x=Math.sin(A)*.06,p.add(L)}for(let y=0;y<5;y++){const L=new mt(new Si(4.4-y*.7,.08,4,10),s);L.rotation.x=Math.PI/2,L.position.y=8+y*9,p.add(L)}const m=new mt(new je(.5,6,5),new di({color:16726308}));m.position.y=50,p.add(m),this.beacon=m,this.world.add(p);const w=new Pt;for(let y=0;y<5;y++){const L=170+y*38,A=-40+y%2*16,T=new Pt;T.position.set(L,0,A);for(const x of[-2.2,2.2]){const S=new mt(new Ve(.16,.28,24,5),s);S.position.set(x,12,0),S.rotation.z=-x*.035,T.add(S)}const D=new mt(new se(11,.25,.25),s);D.position.y=22,T.add(D);const W=new mt(new se(8,.2,.2),s);W.position.y=19,T.add(W),w.add(T)}this.world.add(w),this.birds=[];const _=new Cr({color:3160122,transparent:!0,opacity:.8});for(let y=0;y<5;y++){const L=new Se().setFromPoints([new I(-1.4,0,0),new I(0,.55,0),new I(1.4,0,0)]),A=new mh(L,_);A.userData={a:Math.random()*Math.PI*2,r:60+Math.random()*60,h:45+Math.random()*25,sp:.08+Math.random()*.05},this.world.add(A),this.birds.push(A)}}initAgents(){this.pedMat=new Qt({color:3356988,roughness:.9}),this.workVehicles=[]}setSim(t){this.sim=t}buildingRoot(t){return this.buildingsGroup.children.find(e=>e.userData.buildingId===t)||null}addBuildingVisual(t,e){this.buildingRoot(t.id)&&this.removeBuildingVisual(t.id);let n;return t.status==="construction"?n=ov(t.type,t.rot):n=Rh(t.type,{address:this.addressFor(t)}),n.userData.buildingId=t.id,n.userData.type=t.type,n.position.set(...this.buildingWorldPos(t)),n.rotation.y=t.rot,this.buildingsGroup.add(n),n}addressFor(t){const e=["ул. ЛЕНИНА","ул. МИРА","ул. ЗАВОДСКАЯ","ул. СЕВЕРНАЯ","ул. КОМСОМОЛЬСКАЯ"];return`${e[(t.gx+t.gz)%e.length]}, ${2+(t.gx*3+t.gz*7)%48}`}buildingWorldPos(t){const e=(t.gx+t.w/2-he/2)*Ut,n=(t.gz+t.h/2-de/2)*Ut;return[e,0,n]}removeBuildingVisual(t){const e=this.buildingRoot(t);e&&(e.traverse(n=>{var s;(s=n.userData)!=null&&s.smoke&&ji.delete(n)}),this.buildingsGroup.remove(e),Xi(e),this.clearStatusFor(t))}replaceBuildingVisual(t){this.removeBuildingVisual(t.id),this.addBuildingVisual(t,this.sim),this.selectedId===t.id&&this.selectBuilding(t)}rebuildAll(t){this.setSim(t);for(const e of[...this.buildingsGroup.children])e.traverse(n=>{var s;(s=n.userData)!=null&&s.smoke&&ji.delete(n)}),this.buildingsGroup.remove(e),Xi(e);this.buildingsGroup.clear();for(const e of t.buildings)this.addBuildingVisual(e,t);this.rebuildRoads(t.roads),this.syncAgents(!0),this.updateStatuses(t)}setSimSpeed(t){this.animSpeed=t}setWeather(t){this.weather={...t},this.snowMat.opacity=Le(t.snow*.82,0,.82),t.precip==="snow"?(this.weatherMat.color.set(15397620),this.weatherMat.size=.55,this.weatherMat.opacity=.85):t.precip==="rain"?(this.weatherMat.color.set(11125706),this.weatherMat.size=.3,this.weatherMat.opacity=.5):this.weatherMat.opacity=0,this.roadMat.color.set(t.snow>.5?8356477:9474185)}showGhost(t,e,n,s,r,o,a=6){const l=(t+n/2-he/2)*Ut,c=(e+s/2-de/2)*Ut;this.ghost.visible=!0,this.ghost.position.set(l,0,c),this.ghost.rotation.y=r;const h=n*Ut-.45,d=s*Ut-.45;this.ghostFill.scale.set(h,d,1),this.ghostVolume.scale.set(h,a,d),this.ghostVolume.position.y=a/2,this.ghostBox.scale.set(h,a,d),this.ghostBox.position.y=a/2;const u=o?10146938:13654594;this.ghostFillMat.color.setHex(u),this.ghostVolumeMat.color.setHex(u),this.ghostLineMat.color.setHex(o?12841123:15764596)}hideGhost(){this.ghost.visible=!1}selectBuilding(t){if(this.selectedId=t?t.id:null,!t){this.selection.visible=!1;return}this.selection.visible=!0;const[e,,n]=this.buildingWorldPos(t);this.selection.position.set(e,.08,n),this.selection.rotation.y=0;const s=t.w*Ut-.7,r=t.h*Ut-.7;this.selectionFill.scale.set(s,r,1),this.selectionEdges.scale.set(s,2.4,r),this.selectionEdges.position.y=1.2}clearSelection(){this.selectedId=null,this.selection.visible=!1}updateStatuses(t){var e,n;for(;this.statusGroup.children.length;)(n=(e=this.statusGroup.children.pop().material)==null?void 0:e.dispose)==null||n.call(e);for(const s of t.buildings){if(s.status!=="active")continue;const r=t.buildingProblems(s);if(!r.length)continue;const[o,,a]=this.buildingWorldPos(s),l=(lv[s.type]||10)+3.4;r.slice(0,3).forEach((c,h)=>{const d=Ig(c.kind),u=new jn({map:d,transparent:!0,depthWrite:!1,depthTest:!1}),f=new $i(u);f.position.set(o+(h-(r.length-1)/2)*2.3,l,a),f.scale.set(2,2,1),f.userData.buildingId=s.id,this.statusGroup.add(f)})}}clearStatusFor(t){var e,n,s;for(let r=this.statusGroup.children.length-1;r>=0;r--){const o=this.statusGroup.children[r];((e=o.userData)==null?void 0:e.buildingId)===t&&(this.statusGroup.remove(o),(s=(n=o.material)==null?void 0:n.dispose)==null||s.call(n))}}focusOn(t,e){this.cameraTarget.set((t+.5-he/2)*Ut,0,(e+.5-de/2)*Ut),this.autoOrbit=!1}bindInput(){const t=this.canvas;t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("pointerdown",e=>this.onPointerDown(e)),t.addEventListener("pointermove",e=>this.onPointerMove(e)),t.addEventListener("pointerup",e=>this.onPointerUp(e)),t.addEventListener("pointercancel",e=>this.onPointerUp(e)),t.addEventListener("pointerleave",e=>{e.pointerType==="mouse"&&(this.hoverCell=null,this.emit("hoverEnd"))}),t.addEventListener("wheel",e=>{e.preventDefault();const n=Math.exp(e.deltaY*.0011);this.cameraState.dist=Le(this.cameraState.dist*n,62,360),this.autoOrbit=!1},{passive:!1}),window.addEventListener("keydown",e=>{e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA"||(this.keys.add(e.code),["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault(),e.code==="KeyR"&&this.emit("rotate"),e.code==="Escape"&&this.emit("escape"),e.code==="Space"&&this.emit("togglePause"),e.code==="KeyQ"&&(this.cameraState.yaw+=.18),e.code==="KeyE"&&(this.cameraState.yaw-=.18),(e.code==="Equal"||e.code==="NumpadAdd")&&(this.cameraState.dist=Le(this.cameraState.dist*.9,62,360)),(e.code==="Minus"||e.code==="NumpadSubtract")&&(this.cameraState.dist=Le(this.cameraState.dist*1.1,62,360)))}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>this.keys.clear())}screenToCell(t,e){const n=this.canvas.getBoundingClientRect(),s=new nt((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1);this.raycaster.setFromCamera(s,this.camera);const r=new I;if(!this.raycaster.ray.intersectPlane(this.groundPlane,r))return null;const o=Math.floor(r.x/Ut+he/2),a=Math.floor(r.z/Ut+de/2);return o<0||a<0||o>=he||a>=de?null:{gx:o,gz:a,world:r}}pickBuilding(t,e){var o,a;const n=this.canvas.getBoundingClientRect(),s=new nt((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1);this.raycaster.setFromCamera(s,this.camera);const r=this.raycaster.intersectObjects(this.buildingsGroup.children,!0);for(const l of r){let c=l.object;for(;c&&!((o=c.userData)!=null&&o.buildingId);)c=c.parent;if((a=c==null?void 0:c.userData)!=null&&a.buildingId)return c.userData.buildingId}return null}onPointerDown(t){var s,r,o;if(this.autoOrbit=!1,(r=(s=this.canvas).setPointerCapture)==null||r.call(s,t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===2){const a=[...this.pointers.values()];this.pinch={dist:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),angle:Math.atan2(a[1].y-a[0].y,a[1].x-a[0].x),camDist:this.cameraState.dist,camYaw:this.cameraState.yaw},this.drag=null;return}this.pinch=null;const e=this.screenToCell(t.clientX,t.clientY),n=((o=this.buildTool)==null?void 0:o.kind)==="road"&&(t.button===0||t.pointerType==="touch");this.drag={id:t.pointerId,startX:t.clientX,startY:t.clientY,lastX:t.clientX,lastY:t.clientY,moved:!1,button:t.button,startedAt:performance.now(),mode:n?"paint":t.button===2?"rotate":(t.button===1,"pan"),cell:e},this.canvas.classList.add("dragging"),n&&e&&(this.emit("paintStart",e.gx,e.gz),this.lastPaintCell=e)}onPointerMove(t){if(this.pointers.has(t.pointerId)&&this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pointers.size===2&&this.pinch){const e=[...this.pointers.values()],n=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),s=Math.atan2(e[1].y-e[0].y,e[1].x-e[0].x);n>4&&(this.cameraState.dist=Le(this.pinch.camDist*(this.pinch.dist/n),62,360),this.cameraState.yaw=this.pinch.camYaw-(s-this.pinch.angle)*1.2);return}if(this.drag){const e=t.clientX-this.drag.lastX,n=t.clientY-this.drag.lastY;if(Math.abs(t.clientX-this.drag.startX)+Math.abs(t.clientY-this.drag.startY)>6&&(this.drag.moved=!0),this.drag.mode==="rotate")this.cameraState.yaw-=e*.0052,this.cameraState.pitch=Le(this.cameraState.pitch+n*.0045,.42,1.32);else if(this.drag.mode==="pan")this.panCamera(e,n);else if(this.drag.mode==="paint"){const s=this.screenToCell(t.clientX,t.clientY);s&&(!this.lastPaintCell||s.gx!==this.lastPaintCell.gx||s.gz!==this.lastPaintCell.gz)&&(this.emit("paintRoad",s.gx,s.gz,this.lastPaintCell),this.lastPaintCell=s)}this.drag.lastX=t.clientX,this.drag.lastY=t.clientY;return}if(t.pointerType==="mouse"){const e=this.screenToCell(t.clientX,t.clientY);e?(this.hoverCell=e,this.emit("hover",e.gx,e.gz,t.clientX,t.clientY)):(this.hoverCell=null,this.emit("hoverEnd"))}}onPointerUp(t){const e=this.pointers.size>=2;if(this.pointers.delete(t.pointerId),this.canvas.classList.remove("dragging"),this.pointers.size<2&&(this.pinch=null),!this.drag||this.drag.id!==t.pointerId){this.drag=null;return}const n=this.drag;if(this.drag=null,e||n.moved||performance.now()-n.startedAt>700||t.button===2)return;const s=this.screenToCell(t.clientX,t.clientY);if(!s)return;const r=this.pickBuilding(t.clientX,t.clientY);this.emit("tap",s.gx,s.gz,r,t.clientX,t.clientY)}panCamera(t,e){const n=this.cameraState.dist*.00175,s=this.cameraState.yaw,r=Math.cos(s),o=-Math.sin(s),a=Math.sin(s),l=Math.cos(s);this.cameraTarget.x-=(r*t-a*e)*n,this.cameraTarget.z-=(o*t-l*e)*n,this.clampTarget()}clampTarget(){const t=he*Ut/2+35,e=de*Ut/2+35;this.cameraTarget.x=Le(this.cameraTarget.x,-t,t),this.cameraTarget.z=Le(this.cameraTarget.z,-e,e)}syncAgents(t=!1){if(!this.sim)return;const e=this.sim.population|0;this.sim.fleet;const n=this.sim.buildings.filter(h=>h.status==="active"&&(h.type==="factory"||h.type==="mine"||h.type==="warehouse"||h.type==="farm")).length,s=Math.min(16,1+Math.floor(e/50)),r=Math.min(30,4+Math.floor(e/12)),o=Math.min(8,n?1:0),a=0,l={};for(const h of this.agents)l[h.kind]=(l[h.kind]||0)+1;const c=(h,d,u)=>{let f=l[h]||0;for(;f<d&&this.spawnAgent(h,u);)f++;if(f>d){let g=f-d;for(let v=this.agents.length-1;v>=0&&g>0;v--)this.agents[v].kind===h&&(this.agentGroup.remove(this.agents[v].mesh),Xi(this.agents[v].mesh),this.agents.splice(v,1),g--)}};c("car",s,()=>Dc(Ic[Math.floor(Math.random()*Ic.length)])),c("truck",o,()=>es(6647903)),c("bus",a,()=>Vr(10326377)),c("ped",r,()=>rv(Math.floor(Math.random()*20))),this.syncWorksVehicles(t),this.syncFleetVehicles()}syncFleetVehicles(){if(!this.sim)return;const t=this.sim.buildings.find(r=>r.type==="avtopark"&&r.status==="active"&&r.hasRoad),e=new Map;if(t)for(const[r,o]of Object.entries(this.sim.fleet||{})){const a=Mn[r];(a==null?void 0:a.domain)==="road"&&o>0&&e.set(r,Math.floor(o))}const n=new Map;for(const r of this.fleetAgents)n.set(r.fleetId,(n.get(r.fleetId)||0)+1);for(let r=this.fleetAgents.length-1;r>=0;r--){const o=this.fleetAgents[r],a=n.get(o.fleetId)||0;a<=(e.get(o.fleetId)||0)||(n.set(o.fleetId,a-1),this.removeAgent(o),this.fleetAgents.splice(r,1))}if(!t)return;for(const r of Object.keys(Mn)){const o=e.get(r)||0;let a=o-(n.get(r)||0);for(;a>0;){const l=this.spawnFleetVehicle(r,t,(n.get(r)||0)+(o-a));if(!l)break;this.fleetAgents.push(l),this.agents.push(l),n.set(r,(n.get(r)||0)+1),a--}}let s=0;for(const r of Object.keys(Mn))for(const o of this.fleetAgents.filter(a=>a.fleetId===r))o.slot=s++,o.state==="parked"&&this.positionFleetVehicle(o)}removeAgent(t){const e=this.agents.indexOf(t);e>=0&&this.agents.splice(e,1),this.agentGroup.remove(t.mesh),Xi(t.mesh)}makeFleetVehicle(t){const e=Mn[t],n=[...t].reduce((o,a)=>o*31+a.charCodeAt(0)>>>0,7),s=[10170408,5137008,6647903,11967320,14537917,4080963],r=s[n%s.length];return["liaz","ikarus","paz","trolley"].includes(e==null?void 0:e.model)?Vr(r):["taxi","lada","volga","moskvich","uaz"].includes(e==null?void 0:e.model)?Dc(r,t==="taxi"):es(r)}spawnFleetVehicle(t,e,n=0){var v,p,m;const s=[...this.sim.roads].map(w=>w.split(",").map(Number));if(!s.length)return null;const r=Math.min(...s.map(([w])=>w)),o=s.filter(([w])=>w===r).sort((w,_)=>w[1]-_[1]),a=e.adjRoads||[];let l=null;for(const[w,_]of o)if(l=this.findRoadRouteBetween([[w,_]],a),l)break;if(!(l!=null&&l.length))return null;const c=this.makeFleetVehicle(t),h=["liaz","ikarus","paz","trolley"].includes((v=Mn[t])==null?void 0:v.model),d=h?.58:.7;c.scale.setScalar(d),c.traverse(w=>{w.isMesh&&(w.castShadow=!0,w.receiveShadow=!0)}),this.agentGroup.add(c);const[u,f]=l[0],g={kind:"fleet",fleetId:t,depotId:e.id,slot:n,mesh:c,tile:{x:u,z:f},next:{x:((p=l[1])==null?void 0:p[0])??u,z:((m=l[1])==null?void 0:m[1])??f},prev:{x:u,z:f},progress:0,speed:h?4.2:5,offset:0,route:l,routeIndex:1,state:l.length>1?"approach":"parked"};return g.state==="parked"?this.positionFleetVehicle(g):this.positionOnRoad(g),g}positionFleetVehicle(t){var h;const e=(h=this.sim)==null?void 0:h.getBuilding(t.depotId);if(!e)return;const[n,,s]=this.buildingWorldPos(e),r=3,o=t.slot%r,a=Math.floor(t.slot/r),l=n+(o-1)*4.7,c=s+(a-1)*4.7;t.mesh.position.set(l,.08,c),t.mesh.rotation.y=Math.PI/2}positionOnRoad(t){const e=(t.tile.x+.5-he/2)*Ut,n=(t.tile.z+.5-de/2)*Ut,s=(t.next.x+.5-he/2)*Ut,r=(t.next.z+.5-de/2)*Ut,o=s-e,a=r-n,l=Le(t.progress,0,1);t.mesh.position.set(e+o*l,.08,n+a*l),t.mesh.rotation.y=Math.atan2(-a,o)}syncWorksVehicles(t=!1){if(!this.sim)return;const e=this.sim.buildings.find(o=>o.status==="active"&&(Tt[o.type].crews||0)>0&&o.hasRoad),n=this.sim.buildings.filter(o=>o.status==="construction"&&o.hasRoad),s=e&&n.length?Math.min(4,n.length):0;for(;this.workVehicles.length>s;){const o=this.workVehicles.pop(),a=this.agents.indexOf(o);a>=0&&this.agents.splice(a,1),this.agentGroup.remove(o.mesh),Xi(o.mesh)}if(!e||!n.length)return;const r=new Set(this.workVehicles.map(o=>o.siteId));for(const o of n){if(this.workVehicles.length>=s)break;if(r.has(o.id))continue;const a=this.findRoadRoute(e,o);if(!a)continue;const l=es(11893042);l.scale.setScalar(1.02),l.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),this.agentGroup.add(l);const c={kind:"works",mesh:l,tile:{x:a[0].x,z:a[0].z},next:{x:a[1].x,z:a[1].z},prev:{x:a[0].x,z:a[0].z},progress:Math.random()*.9,speed:4.1+Math.random()*.5,offset:1.55,phase:Math.random()*10,route:a,routeIndex:1,routeDir:1,siteId:o.id};this.workVehicles.push(c),this.agents.push(c),r.add(o.id)}}findRoadRouteBetween(t,e){const n=new Set((e||[]).map(([c,h])=>`${c},${h}`));if(!(t!=null&&t.length)||!n.size)return null;const s=new Map,r=[];for(const[c,h]of t){const d=`${c},${h}`;this.sim.isRoad(c,h)&&!s.has(d)&&(s.set(d,null),r.push([c,h]))}let o=null;for(let c=0;c<r.length&&!o;c++){const[h,d]=r[c],u=`${h},${d}`;if(n.has(u)){o=[h,d];break}for(const[f,g]of[[h+1,d],[h-1,d],[h,d+1],[h,d-1]]){const v=`${f},${g}`;!this.sim.isRoad(f,g)||s.has(v)||(s.set(v,u),r.push([f,g]))}}if(!o)return null;const a=[];let l=`${o[0]},${o[1]}`;for(;l;){const[c,h]=l.split(",").map(Number);a.push([c,h]),l=s.get(l)}return a.reverse()}findRoadRoute(t,e){const n=this.findRoadRouteBetween(t.adjRoads||[],e.adjRoads||[]);return(n==null?void 0:n.length)>=2?n.map(([s,r])=>({x:s,z:r})):null}spawnAgent(t,e){const n=[...this.sim.roads];if(!n.length)return null;const s=n[Math.floor(Math.random()*n.length)],[r,o]=s.split(",").map(Number),a=[[r+1,o],[r-1,o],[r,o+1],[r,o-1]].filter(([f,g])=>this.sim.isRoad(f,g));if(!a.length)return null;const[l,c]=a[Math.floor(Math.random()*a.length)],h=e(),d=t==="ped"?.92:1;h.scale.setScalar(d),h.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),this.agentGroup.add(h);const u={kind:t,mesh:h,tile:{x:r,z:o},next:{x:l,z:c},prev:{x:r,z:o},progress:Math.random(),speed:t==="ped"?1.35+Math.random()*.4:t==="truck"?4:t==="bus"?4.4:5.4+Math.random()*2,offset:t==="ped"?3.1:1.75+Math.random()*.15,phase:Math.random()*10};return this.agents.push(u),u}updateAgents(t){var n;if(!this.sim||this.animSpeed<=0)return;const e=t*this.animSpeed;for(let s=this.agents.length-1;s>=0;s--){const r=this.agents[s];if(r.kind==="fleet"&&r.state==="parked"){this.positionFleetVehicle(r);continue}if(!this.sim.isRoad(r.tile.x,r.tile.z)||!this.sim.isRoad(r.next.x,r.next.z)){this.agentGroup.remove(r.mesh),Xi(r.mesh),this.agents.splice(s,1),r.kind==="works"&&(this.workVehicles=this.workVehicles.filter(w=>w!==r));continue}if(r.progress+=r.speed*e/Ut,r.progress>=1)if(r.progress-=1,r.prev=r.tile,r.tile=r.next,r.kind==="fleet"&&r.state==="approach"&&((n=r.route)==null?void 0:n.length)>1){const w=r.routeIndex+1;if(w>=r.route.length){r.state="parked",r.next={...r.tile},r.progress=0,this.positionFleetVehicle(r);continue}r.routeIndex=w,r.next={x:r.route[w][0],z:r.route[w][1]}}else if(r.kind==="works"&&r.route&&r.route.length>=2){let w=r.routeIndex+r.routeDir;w>=r.route.length&&(r.routeDir=-1,w=r.route.length-2),w<0&&(r.routeDir=1,w=1),r.routeIndex=w,r.next={x:r.route[w].x,z:r.route[w].z}}else{const w=[[r.tile.x+1,r.tile.z],[r.tile.x-1,r.tile.z],[r.tile.x,r.tile.z+1],[r.tile.x,r.tile.z-1]].filter(([y,L])=>this.sim.isRoad(y,L)&&!(y===r.prev.x&&L===r.prev.z));let _;if(!w.length)_=r.prev;else{const y=r.tile.x-r.prev.x,L=r.tile.z-r.prev.z,A=w.find(([T,D])=>T-r.tile.x===y&&D-r.tile.z===L);_=A&&Math.random()<.62?A:w[Math.floor(Math.random()*w.length)]}r.next={x:_[0],z:_[1]},r.next.x===r.prev.x&&r.next.z===r.prev.z&&Math.random()<.5&&(r.next=_)}if(r.kind==="fleet"&&r.state==="approach"){this.positionOnRoad(r);continue}const o=(r.tile.x+.5-he/2)*Ut,a=(r.tile.z+.5-de/2)*Ut,l=(r.next.x+.5-he/2)*Ut,c=(r.next.z+.5-de/2)*Ut,h=l-o,d=c-a,u=Math.hypot(h,d)||1,f=-d/u,g=h/u,v=Le(r.progress,0,1);let p=o+h*v+f*r.offset,m=a+d*v+g*r.offset;r.kind==="ped"&&(m+=Math.sin(this.elapsed*6+r.phase)*.35),r.mesh.position.set(p,.08,m),r.mesh.rotation.y=Math.atan2(h,d),r.kind==="ped"&&(r.mesh.position.y=.08+Math.abs(Math.sin(this.elapsed*7+r.phase))*.06)}}resize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix();const n=Math.min(window.devicePixelRatio||1,t<900?1.5:2);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.canvas.style.width=t+"px",this.canvas.style.height=e+"px"}updateCamera(t){this.autoOrbit&&(this.autoOrbitTime+=t,this.cameraState.yaw+=t*.035,this.autoOrbitTime>14&&(this.autoOrbit=!1));const e=this.cameraState,n=e.dist,s=this.cameraTarget.x+Math.sin(e.yaw)*Math.cos(e.pitch)*n,r=this.cameraTarget.z+Math.cos(e.yaw)*Math.cos(e.pitch)*n,o=this.cameraTarget.y+Math.sin(e.pitch)*n;this.camera.position.lerp(new I(s,o,r),Le(t*8,0,1)),this.camera.lookAt(this.cameraTarget);let a=0,l=0;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(l-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(l+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(a-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(a+=1),a||l){const c=n*1.15*t,h=e.yaw;this.cameraTarget.x+=(Math.cos(h)*a+Math.sin(h)*l)*c,this.cameraTarget.z+=(-Math.sin(h)*a+Math.cos(h)*l)*c,this.clampTarget(),this.autoOrbit=!1}}updateSky(t){this.timeOfDay=(this.timeOfDay+t*(24/300)*(this.animSpeed>0?Math.max(1,this.animSpeed*.55):.35))%24;const e=this.timeOfDay,n=(e-6)/12*Math.PI,s=Math.sin(n),r=Le(s*2.2+.22,0,1),o=Le(1-Math.abs(s)*5,0,1)*(s>-.35?1:0);this.nightFactor=Le(1-r*1.6,0,1);const a=(e-6)/12*Math.PI,l=new I(Math.cos(a)*.72,Math.max(-.2,s),Math.sin(a)*.45).normalize(),c=new Ft(5602713),h=new Ft(14273454),d=new Ft(3755118),u=new Ft(13667166),f=new Ft(462616),g=new Ft(1582638),v=new Ft().copy(c).lerp(d,o*.85).lerp(f,this.nightFactor),p=new Ft().copy(h).lerp(u,o*.85).lerp(g,this.nightFactor);this.skyMat.uniforms.topColor.value.copy(v),this.skyMat.uniforms.bottomColor.value.copy(p),this.skyMat.uniforms.sunDir.value.copy(l),this.skyMat.uniforms.sunStrength.value=Le(s*2+.15,0,1.4);const m=new Ft().copy(p).lerp(v,.35);this.weather.precip==="snow"&&m.lerp(new Ft(12174276),.35),this.weather.precip==="rain"&&m.lerp(new Ft(7175295),.3),this.scene.fog.color.copy(m),this.scene.fog.near=this.weather.precip==="snow"?140:190,this.scene.fog.far=this.weather.precip==="snow"?420:520,this.renderer.setClearColor(m),this.sky.position.copy(this.camera.position),this.stars.position.copy(this.camera.position),this.starMat.opacity=this.nightFactor*.9,this.sun.position.copy(this.camera.position).addScaledVector(l,480),this.sunSprite.position.copy(this.camera.position).addScaledVector(l,470),this.sunSpriteMat.opacity=Le(s*2.4+.2,0,1)*(1-this.nightFactor*.7),this.sunSpriteMat.color.setHex(s<.2?16751442:16769453);const w=l.clone().multiplyScalar(-1);this.moonSprite.position.copy(this.camera.position).addScaledVector(w,450),this.moonMat.opacity=this.nightFactor*.75;const _=Le(s*3.2,0,2.9);this.sun.position.copy(this.cameraTarget).addScaledVector(l,210),this.sun.target.position.copy(this.cameraTarget),this.sun.intensity=_,this.sun.color.setHex(s<.25?16757626:16773327),this.sun.visible=_>.04,this.moon.intensity=this.nightFactor*.3,this.hemi.intensity=.18+r*.62,this.hemi.color.setHex(r>.3?14147798:6190480),this.hemi.groundColor.setHex(4145976),this.ambient.intensity=.12+r*.17,this.ambient.color.setHex(r>.3?16777215:7242912);for(const T of this.clouds)T.position.x+=t*(1.4+T.scale.x%3),T.position.x>320&&(T.position.x=-320),T.material.color.copy(new Ft(16777215).lerp(new Ft(7569550),this.nightFactor*.75).lerp(new Ft(13226194),.15)),T.material.opacity=.16+r*.18-this.nightFactor*.06;const y=Le(1-r*1.45,0,1);for(const T of vi)T.isSprite?T.mat.opacity=y*(T.night||1):T.mat.emissiveIntensity=av(T.day??0,T.night??1,y);this.lampGlowMat.opacity=y*.9,this.lampHeadMat.emissiveIntensity=.25+y*2,this.beacon&&(this.beacon.visible=Math.sin(this.elapsed*2.4)>.4);const L=this.weatherGeo.attributes.position.array,A=this.weather.precip;if(A==="snow"||A==="rain"){const T=A==="snow",D=T?1.6+this.weather.temp*-.02:12;for(let W=0;W<L.length/3;W++)L[W*3+1]-=D*t,L[W*3]+=(T?Math.sin(this.elapsed*.7+this.weatherSeeds[W])*.6:.6)*t,L[W*3+2]+=(T?Math.cos(this.elapsed*.5+this.weatherSeeds[W])*.4:0)*t,L[W*3+1]<0&&(L[W*3+1]=72,L[W*3]=this.cameraTarget.x+(Math.random()-.5)*280,L[W*3+2]=this.cameraTarget.z+(Math.random()-.5)*240);this.weatherGeo.attributes.position.needsUpdate=!0}for(const T of this.birds){const D=T.userData;D.a+=t*D.sp,T.position.set(Math.cos(D.a)*D.r,D.h+Math.sin(D.a*2)*2,Math.sin(D.a)*D.r),T.rotation.y=-D.a+Math.PI/2,T.rotation.z=Math.sin(this.elapsed*4+D.a)*.1}this.selection.visible&&(this.selectionEdges.material.opacity=.55+Math.sin(this.elapsed*3.4)*.3)}updateSmoke(t){this.smokeTime+=t;for(const e of[...ji]){if(!e.parent){ji.delete(e);continue}const n=e.userData.smoke;if(!n)continue;const s=e.geometry.attributes.position.array,r=n.seeds;for(let o=0;o<r.length;o++){const a=r[o];a.y+=t*(1.3+a.sp)*1.4,a.y>14&&(a.y=0,a.a=Math.random()*Math.PI*2,a.r=Math.random()*.5);const l=(1.2+a.y*.18)*n.scale;s[o*3]=Math.cos(a.a+this.smokeTime*.18)*a.r*l+a.y*.1,s[o*3+1]=a.y,s[o*3+2]=Math.sin(a.a+this.smokeTime*.14)*a.r*l}e.geometry.attributes.position.needsUpdate=!0}}frame(){const t=Math.min(this.clock.getDelta(),.08);this.elapsed+=t,this.updateCamera(t),this.updateSky(t),this.updateSmoke(t),this.updateAgents(t),this.roadDirty&&this.elapsed-this.roadRebuildAt>.12&&(this.roadDirty=!1,this.roadRebuildAt=this.elapsed,this.sim&&this.rebuildRoads(this.sim.roads)),this.trafficTimer+=t,this.trafficTimer>5&&(this.trafficTimer=0,this.syncAgents()),this.renderer.render(this.scene,this.camera)}snapshotCamera(){return{target:this.cameraTarget.clone(),...this.cameraState}}}const ht=(i,t=document)=>t.querySelector(i),un=(i,t=document)=>[...t.querySelectorAll(i)],Me=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),dv={id:"roads",name:"ДОРОГИ",icon:"M3 20 9 4h2l-6 16zm6 0 6-16h2l-6 16zM11 8h2v3h-2zm0 5h2v3h-2z"},uv={id:"fleet",name:"ТРАНСПОРТ",icon:"M4 16V7h2l2 4h4V5h4v6h2l2-3h2v8H4zm2 2h2v2H6zm12 0h2v2h-2z"};class fv{constructor(t){this.game=t,this.category="construction",this.currentBuild=null,this.lastPop=null,this.lastMoney=null,this.toasts=[],this.modalOpen=!1,this.pendingEvent=null,this.cacheDom(),this.renderTabs(),this.renderBuildList(),this.bind(),this.drawMinimapStatic()}cacheDom(){this.dom={money:ht("#v-money"),moneyDelta:ht("#v-money-delta"),pop:ht("#v-pop"),popDelta:ht("#v-pop-delta"),happy:ht("#v-happy"),happyBar:ht("#bar-happy"),jobs:ht("#v-jobs"),workforce:ht("#v-workforce"),power:ht("#v-power"),powerNote:ht("#v-power-note"),heat:ht("#v-heat"),heatNote:ht("#v-heat-note"),supply:ht("#v-supply"),coal:ht("#v-coal"),dateWeekday:ht("#date-weekday"),dateDay:ht("#date-day"),dateMonth:ht("#date-month"),dateYear:ht("#date-year"),season:ht("#date-season"),weatherIcon:ht("#weather-icon"),weatherText:ht("#weather-text"),tabs:ht("#build-tabs"),list:ht("#build-list"),panel:ht("#build-panel"),objectives:ht("#objectives"),objectivesBody:ht("#objectives-body"),objScore:ht("#obj-score"),selection:ht("#selection-card"),ghostbar:ht("#build-ghostbar"),toasts:ht("#toasts"),tooltip:ht("#tooltip"),modal:ht("#modal-root"),ticker:ht("#ticker-text"),minimap:ht("#minimap"),onboarding:ht("#onboarding"),rotateFab:ht("#rotate-fab"),fab:ht("#build-fab")}}bind(){un(".speed-btn").forEach(t=>{t.addEventListener("click",()=>this.game.setSpeed(Number(t.dataset.speed)))}),ht("#sound-btn").addEventListener("click",()=>this.game.toggleSound()),ht("#status-btn").addEventListener("click",()=>this.showStatus()),ht("#world-btn").addEventListener("click",()=>this.showWorldMap()),ht("#menu-btn").addEventListener("click",()=>this.showMenu()),ht("#mobile-speed").addEventListener("click",()=>{const t=[0,1,2,4],e=t.indexOf(this.game.speed);this.game.setSpeed(t[(e+1)%t.length])}),ht("#build-close").addEventListener("click",()=>this.setBuildPanel(!1)),ht("#build-fab").addEventListener("click",()=>this.setBuildPanel(!0)),ht("#objectives-head").addEventListener("click",()=>{this.dom.objectives.classList.toggle("collapsed"),ht("#objectives-head").setAttribute("aria-expanded",String(!this.dom.objectives.classList.contains("collapsed")))}),ht("#onb-close").addEventListener("click",()=>{this.dom.onboarding.classList.add("hidden"),localStorage.setItem("zarechye_onboarded","1")}),ht("#rotate-fab").addEventListener("click",()=>this.game.rotateBuild()),this.dom.minimap.addEventListener("click",t=>{const e=this.dom.minimap.getBoundingClientRect(),n=Math.floor((t.clientX-e.left)/e.width*he),s=Math.floor((t.clientY-e.top)/e.height*de);this.game.focusCell(n,s)}),this.dom.selection.addEventListener("click",t=>{const e=t.target.closest("[data-act]");e&&(e.dataset.act==="close"&&this.game.clearSelection(),e.dataset.act==="demolish"&&this.game.demolishSelected(),e.dataset.act==="focus"&&this.game.focusSelected())}),this.dom.ghostbar.addEventListener("click",t=>{const e=t.target.closest("[data-act]");e&&(e.dataset.act==="cancel"&&this.game.cancelBuild(),e.dataset.act==="rotate"&&this.game.rotateBuild())}),this.dom.modal.addEventListener("click",t=>{t.target===this.dom.modal&&!this.modalSticky&&this.hideModal()})}setThumbnails(t){var e;this.thumbnails=t;for(const n of Object.keys(t)){const s=this.dom.list.querySelector(`img[data-thumb="${n}"]`);if(s){s.src=t[n],s.classList.remove("hidden");const r=(e=s.parentElement)==null?void 0:e.querySelector(".bc-glyph");r&&(r.style.display="none")}}}renderTabs(){const t=[dv,...yg,uv];this.dom.tabs.innerHTML=t.map(e=>`
      <button class="build-tab ${e.id===this.category?"active":""}" data-cat="${e.id}" role="tab" aria-selected="${e.id===this.category}">
        <svg viewBox="0 0 24 24"><path d="${e.icon}"/></svg>
        <span>${e.name}</span>
      </button>`).join(""),un(".build-tab",this.dom.tabs).forEach(e=>e.addEventListener("click",()=>{this.category=e.dataset.cat,this.renderTabs(),this.renderBuildList()}))}renderBuildList(){var r;const t=this.game.sim,e=(t==null?void 0:t.money)??0;if(this.category==="roads"){this.dom.list.style.gridTemplateColumns="1fr",this.dom.list.innerHTML=`
        <div class="build-card road-card" data-road="1">
          <div class="bc-thumb" style="height:82px"><span class="bc-glyph" style="font-size:26px">═══</span></div>
          <div class="bc-info"><div class="bc-name">Асфальтовая дорога</div>
          <div class="bc-meta"><span class="bc-cost">${De(Kn.cost)} / клетка</span><span class="bc-size">1×1</span></div></div>
        </div>
        <div class="build-card demolish-card" data-demolish="1">
          <div class="bc-thumb" style="height:64px"><span class="bc-glyph" style="font-size:22px;color:#d98b74">✕</span></div>
          <div class="bc-info"><div class="bc-name">Снести постройку</div><div class="bc-meta"><span class="bc-size">Кликните по объекту или дороге</span></div></div>
        </div>`,this.dom.list.style.gridTemplateColumns="1fr 1fr",ht("[data-road]").addEventListener("click",()=>this.game.startBuild({kind:"road"})),ht("[data-demolish]").addEventListener("click",()=>this.game.startBuild({kind:"demolish"}));return}if(this.category==="demolish"){this.dom.list.style.gridTemplateColumns="1fr",this.dom.list.innerHTML=`
        <div class="build-card" data-demolish="1" style="padding:22px 14px;text-align:center;align-items:center">
          <div style="font-size:30px;color:#d98b74;margin-bottom:6px">✕</div>
          <div class="bc-name" style="font-size:13px;white-space:normal">СНОС ЗДАНИЙ И ДОРОГ</div>
          <div class="bc-size" style="margin-top:6px;line-height:1.5;white-space:normal">Выберите инструмент, затем укажите объект на карте. Возврат — 22% стоимости, недостроя — 50%.</div>
        </div>`,ht("[data-demolish]").addEventListener("click",()=>this.game.startBuild({kind:"demolish"}));return}if(this.category==="fleet"){this.renderFleetList();return}this.dom.list.style.gridTemplateColumns="";const n=(r=t==null?void 0:t.stageInfo)==null?void 0:r.call(t),s=Object.values(Tt).filter(o=>o.cat===this.category);this.dom.list.innerHTML=(n?`
      <div class="stage-strip">
        <span class="stage-roman">ЭТАП ${n.roman}</span>
        <b>${Me(n.name)}</b>
        <span>${Me(n.hint)}</span>
      </div>`:"")+s.map(o=>{var h,d;const a=(h=this.thumbnails)==null?void 0:h[o.id],l=e<o.cost,c=(d=t==null?void 0:t.unlockRequirement)==null?void 0:d.call(t,o.id);return`<button class="build-card ${l?"poor":""} ${c?"locked":""}" data-type="${o.id}" title="${Me(c||o.desc)}">
        <div class="bc-thumb">
          <span class="bc-glyph">${Me(o.short)}</span>
          ${a?`<img data-thumb="${o.id}" src="${a}" alt="">`:`<img class="hidden" data-thumb="${o.id}" alt="">`}
          <span class="bc-badge">${Me(o.series)}</span>
          ${c?'<span class="bc-lock">ЗАКРЫТО</span>':""}
        </div>
        <div class="bc-info">
          <div class="bc-name">${Me(o.name)}</div>
          <div class="bc-meta"><span class="bc-cost">${De(o.cost)}</span><span class="bc-size">${o.w}×${o.h}${o.residents?` · ${o.residents} мест`:o.jobs?` · ${o.jobs} раб.`:""}</span></div>
          ${c?`<div class="bc-req">${Me(c)}</div>`:""}
        </div>
      </button>`}).join(""),un(".build-card",this.dom.list).forEach(o=>{o.addEventListener("click",()=>{var l,c,h;const a=(c=(l=this.game.sim)==null?void 0:l.unlockRequirement)==null?void 0:c.call(l,o.dataset.type);if(a){(h=this.game.ui)==null||h.toast(a,"err"),this.game.audio.play("error");return}this.game.startBuild({kind:"building",type:o.dataset.type})})})}renderFleetList(){var l;const t=this.game.sim,e=(t==null?void 0:t.money)??0,n=(t==null?void 0:t.fleet)||{};this.dom.list.style.gridTemplateColumns="1fr";const s=Object.values(n).reduce((c,h)=>c+(h||0),0),r=((l=t==null?void 0:t.residentialCapacity)==null?void 0:l.call(t))??0,o=Math.floor(r-((t==null?void 0:t.population)||0)),a=Object.values(Mn).map(c=>{var f;const h=(f=t==null?void 0:t.vehicleRequirement)==null?void 0:f.call(t,c.id),d=n[c.id]||0,u=e<c.cost;return`<button class="fleet-card ${h?"locked":""} ${u?"poor":""}" data-vehicle="${c.id}">
        <div class="fleet-badge">${Me(c.icon)}</div>
        <div class="fleet-info">
          <div class="fleet-name">${Me(c.name)}</div>
          <div class="fleet-meta"><span>${De(c.cost)}</span><span>содерж. ${De(c.upkeep)}/мес</span></div>
          <div class="fleet-desc">${Me(h||c.desc)}</div>
        </div>
        <div class="fleet-owned">×${d}</div>
      </button>`}).join("");this.dom.list.innerHTML=`
      <div class="stage-strip fleet-strip">
        <span class="stage-roman">АВТОПАРК</span>
        <b>${s} машин</b>
        <span>Закупайте технику сами. Автобаза обязательна для дорожной техники, порт — для судов, станция — для тепловозов.</span>
      </div>
      ${a}
      <button class="fleet-card migrant-card ${o<5?"locked":""}" data-migrant="1">
        <div class="fleet-badge">ЛЮДИ</div>
        <div class="fleet-info">
          <div class="fleet-name">Вербовка рабочих · 25 человек</div>
          <div class="fleet-meta"><span>${De(Mg)}</span><span>свободно мест: ${Math.max(0,o)}</span></div>
          <div class="fleet-desc">${o<5?"Сначала сдайте жильё — людям нужны койки.":"Приезжают на автобусах и поездах. Быстро заселяют новые дома, но требуют работы и услуг."}</div>
        </div>
        <div class="fleet-owned">+25</div>
      </button>`,un("[data-vehicle]",this.dom.list).forEach(c=>{c.addEventListener("click",()=>this.game.buyVehicle(c.dataset.vehicle))}),ht("[data-migrant]",this.dom.list).addEventListener("click",()=>this.game.recruitMigrants())}updateBuildAffordability(){var e;const t=((e=this.game.sim)==null?void 0:e.money)??0;for(const n of un(".build-card",this.dom.list)){const s=n.dataset.type;s&&n.classList.toggle("poor",t<Tt[s].cost)}for(const n of un(".fleet-card",this.dom.list)){const s=n.dataset.vehicle;s&&n.classList.toggle("poor",t<Mn[s].cost)}}openFleetCatalogue(){this.category="fleet",this.renderTabs(),this.renderBuildList(),this.setBuildPanel(!0)}setBuildPanel(t){var e;this.dom.panel.classList.toggle("open",t),t&&(this.renderBuildList(),(e=this.dom.onboarding)==null||e.classList.add("hidden"))}isMobile(){return window.matchMedia("(max-width: 900px)").matches}setBuildMode(t){var s,r,o,a,l;if(this.currentBuild=t,!t){this.dom.ghostbar.classList.add("hidden"),this.dom.rotateFab.classList.add("hidden"),(s=this.dom.fab)==null||s.classList.remove("hidden"),ht("#scene").classList.remove("building");for(const c of un(".build-card",this.dom.list))c.classList.remove("active");return}(r=this.dom.onboarding)==null||r.classList.add("hidden"),ht("#scene").classList.add("building"),this.dom.rotateFab.classList.toggle("hidden",t.kind!=="building"),(o=this.dom.fab)==null||o.classList.add("hidden"),this.dom.ghostbar.classList.remove("hidden");const e=t.kind==="road"?"ДОРОГА":t.kind==="demolish"?"СНОС":((a=Tt[t.type])==null?void 0:a.name)||"",n=t.kind==="road"?`${De(Kn.cost)} / клетка`:t.kind==="demolish"?"возврат 22%":De(((l=Tt[t.type])==null?void 0:l.cost)||0);this.dom.ghostbar.innerHTML=`
      <span class="gb-name">${Me(e)}</span><span class="gb-cost">${n}</span>
      ${t.kind==="building"?'<button class="btn" data-act="rotate">R · ПОВОРОТ</button>':""}
      <button class="btn" data-act="cancel">ОТМЕНА</button>`;for(const c of un(".build-card",this.dom.list))c.classList.toggle("active",c.dataset.type===t.type);this.isMobile()&&this.setBuildPanel(!1)}update(t){const e=t.daily||{},n=t.lastFinance,s=t.money,r=Math.round(t.population),o=ht("#mini-zoom");if(o&&(o.textContent=`${he}×${de}`),this.dom.money.textContent=De(s),this.dom.money.classList.toggle("bad",s<0),this.lastMoney!==null){const L=Math.round(s-this.lastMoney);this.dom.moneyDelta.textContent=L===0?"—":`${L>0?"+":""}${$n(L)} ₽`,this.dom.moneyDelta.className="stat-delta "+(L>0?"pos":L<0?"neg":"")}else n&&(this.dom.moneyDelta.textContent=`${n.net>=0?"профицит":"дефицит"} ${$n(Math.abs(n.net))} ₽/мес`,this.dom.moneyDelta.className="stat-delta "+(n.net>=0?"pos":"neg"));if(this.lastMoney=s,this.dom.pop.textContent=$n(r),this.lastPop!==null){const L=r-this.lastPop;this.dom.popDelta.textContent=L===0?"стабильно":`${L>0?"+":""}${L} за период`,this.dom.popDelta.className="stat-delta "+(L>0?"pos":L<0?"neg":"")}this.lastPop=r;const a=Math.round(t.happiness);this.dom.happy.textContent=a+"%",this.dom.happyBar.style.width=a+"%",this.dom.happyBar.style.background=a>66?"var(--green)":a>45?"var(--gold)":"var(--rust)";const l=Math.round(e.jobs||0),c=Math.round(e.workforce||0),h=Math.round(e.employed||0);this.dom.jobs.textContent=`${this.empl(h)}/${this.empl(c)}`,this.dom.jobs.classList.toggle("bad",e.unemployment>.12),this.dom.workforce.textContent=l?`мест: ${l} · безраб. ${Math.round((e.unemployment||0)*100)}%`:"нет рабочих мест";const d=Math.round(e.powerSupply||0),u=Math.round(e.powerDemand||0);this.dom.power.textContent=u?`${u} / ${d}`:"—",this.dom.power.classList.toggle("bad",(e.powerCover??1)<.8),this.dom.powerNote.textContent=`МВт · сеть ${Math.round((e.powerCover??1)*100)}%`;const f=Math.round(e.heatSupply||0),g=Math.round(e.heatDemand||0);this.dom.heat.textContent=g?`${g} / ${f}`:"—",this.dom.heat.classList.toggle("bad",t.isCold()&&(e.heatCover??1)<.8),this.dom.heatNote.textContent=t.isCold()?`Гкал/ч · ${Math.round((e.heatCover??1)*100)}%`:"сезон отопления закрыт";const v=t.storageCap();this.dom.supply.textContent=`Еда ${Math.round(t.stocks.food)} · Товары ${Math.round(t.stocks.goods)}`,this.dom.supply.classList.toggle("bad",e.foodSat<.35),this.dom.coal.textContent=`УГОЛЬ ${Math.round(t.stocks.coal)} / ${v} т`,this.dom.coal.classList.toggle("neg",t.stocks.coal<(e.coalNeed||0)*4);const p=t.date;this.dom.dateDay.textContent=String(p.getUTCDate()).padStart(2,"0"),this.dom.dateMonth.textContent=zo[p.getUTCMonth()].toUpperCase(),this.dom.dateYear.textContent=String(p.getUTCFullYear()),this.dom.dateWeekday.textContent=wg[p.getUTCDay()];const m=p.getUTCMonth();this.dom.season.textContent=m<=1||m===11?"ЗИМА":m<=4?"ВЕСНА":m<=7?"ЛЕТО":"ОСЕНЬ";const w=Math.round(t.weather.temp),_={snow:"❄",rain:"☂",cloud:"☁",clear:"☀"},y={snow:"СНЕГ",rain:"ДОЖДЬ",cloud:"ПАСМУРНО",clear:"ЯСНО"};this.dom.weatherIcon.textContent=_[t.weather.precip]||"☁",this.dom.weatherText.textContent=`${w>0?"+":""}${w}° · ${y[t.weather.precip]||"ПАСМУРНО"}`,this.updateObjectives(t),this.updateSelection(t),this.updateBuildAffordability(),this.updateMinimap(t)}empl(t){return $n(t)}updateObjectives(t){const e=t.objectives||[],n=e.filter(s=>s.done).length;this.dom.objScore.textContent=`${n} / ${e.length}`,this.dom.objectivesBody.innerHTML=e.map(s=>`
      <div class="obj-item ${s.done?"done":""}">
        <span class="obj-check">${s.done?"✓":""}</span>
        <div class="obj-body"><div class="obj-title">${Me(s.title)}</div><div class="obj-progress">${s.progress}</div></div>
      </div>`).join("")}updateSelection(t){if(!t.selectedBuilding){this.dom.selection.classList.add("hidden");return}if(this.currentBuild&&this.currentBuild.kind!=="demolish"){this.dom.selection.classList.add("hidden");return}const e=t.getBuilding(t.selectedBuilding);if(!e){this.dom.selection.classList.add("hidden");return}const n=Tt[e.type],s=t.buildingProblems(e),r=e.status==="construction"?`СТРОИТСЯ · ${Math.round(e.progress/e.buildDays*100)}%`:s.length?"ТРЕБУЕТ ВНИМАНИЯ":"РАБОТАЕТ",o=e.status==="construction"?"warn":s.length?"err":"";let a;n.residents?a=[["ЖИТЕЛИ",`${Math.round(e.residents)} / ${n.residents}`],["ЭНЕРГИЯ",`${Math.round(e.servicePower*100)}%`],["ТЕПЛО",t.isCold()?`${Math.round(e.serviceHeat*100)}%`:"—"],["СОДЕРЖАНИЕ",`${$n(n.upkeep)} ₽`]]:n.jobs?a=[["РАБОЧИЕ",`${n.jobs} мест`],["ЭНЕРГИЯ",`${Math.round(e.servicePower*100)}%`],["ПОДЪЕЗД",e.hasRoad?"есть":"нет"],["СОДЕРЖАНИЕ",`${$n(n.upkeep)} ₽`]]:a=[["ПЛОЩАДЬ",`${e.w}×${e.h}`],["ЭНЕРГИЯ",`${Math.round(e.servicePower*100)}%`],["СОДЕРЖАНИЕ",`${$n(n.upkeep)} ₽`],["СТАТУС",r]];const l=e.status==="construction"?`Смета освоена. Работы завершатся через ${Math.max(0,e.buildDays-e.progress)} дн.`:s.length?`<span class="bad">${s.map(c=>c.text).join(" · ")}</span>. Подключите сети и дороги.`:n.desc;this.dom.selection.innerHTML=`
      <div class="sc-head">
        <div><div class="sc-title">${Me(n.name)}</div><div class="sc-sub">${Me(n.series)} · УЧАСТОК ${e.gx}:${e.gz}</div></div>
        <div style="display:flex;gap:7px;align-items:center"><span class="sc-status ${o}">${r}</span><button class="sc-close" data-act="close">✕</button></div>
      </div>
      <div class="sc-grid">${a.map(([c,h])=>`<div class="sc-cell"><span>${c}</span><b>${h}</b></div>`).join("")}</div>
      <div class="sc-note">${l}</div>
      <div class="sc-actions">
        <button class="btn" data-act="focus">К ЦЕНТРУ</button>
        <button class="btn danger" data-act="demolish">СНЕСТИ · +${De(n.cost*(e.status==="construction"?.5:.22),!0)}</button>
      </div>`,this.dom.selection.classList.remove("hidden")}toast(t,e="info"){const n=document.createElement("div");for(n.className="toast "+(e==="err"?"err":e==="ok"?"ok":""),n.textContent=t,this.dom.toasts.appendChild(n),this.toasts.push(n);this.toasts.length>4;)this.toasts.shift().remove();setTimeout(()=>{n.classList.add("out"),setTimeout(()=>{n.remove(),this.toasts=this.toasts.filter(s=>s!==n)},420)},4600)}ticker(t){this.dom.ticker.textContent=t}showTooltip(t,e,n){const s=this.dom.tooltip;s.innerHTML=t,s.classList.remove("hidden"),s.style.left=Math.max(10,Math.min(window.innerWidth-10,e))+"px",s.style.top=Math.max(10,Math.min(window.innerHeight-10,n-8))+"px"}hideTooltip(){this.dom.tooltip.classList.add("hidden")}setSpeed(t){un(".speed-btn").forEach(s=>s.classList.toggle("active",Number(s.dataset.speed)===t)),ht('.speed-btn[data-speed="0"]').classList.toggle("paused",t===0);const n=ht("#mobile-speed");n&&(n.textContent=t===0?"II":`${t}×`)}showOnboarding(){localStorage.getItem("zarechye_onboarded")!=="1"&&this.dom.onboarding.classList.remove("hidden")}openModal(t,{dark:e=!1,sticky:n=!1,cls:s=""}={}){return this.modalOpen=!0,this.modalSticky=n,this.dom.modal.classList.remove("hidden"),this.dom.modal.innerHTML=`<div class="modal ${e?"dark":""} ${s}">${t}</div>`,this.dom.modal.firstElementChild}hideModal(){this.modalOpen=!1,this.modalSticky=!1,this.dom.modal.classList.add("hidden"),this.dom.modal.innerHTML="",this.pendingEvent=null}showEvent(t){this.pendingEvent=t;const e=this.openModal(`
      <div class="modal-head">
        <div class="modal-kicker">${Me(t.kicker)}</div>
        <h2>${Me(t.title)}</h2>
        <div class="modal-stamp">${Me(t.stamp)}</div>
      </div>
      <div class="modal-body">
        <p>${Me(t.text)}</p>
        <div class="modal-choices">
          ${t.choices.map((n,s)=>`<button class="choice" data-choice="${s}"><b>${Me(n.label)}</b><span>${Me(n.detail)}</span></button>`).join("")}
        </div>
        <p class="small" style="margin-top:12px">Решение вступит в силу немедленно. Игра приостановлена.</p>
      </div>
    `,{sticky:!0});un(".choice",e).forEach(n=>n.addEventListener("click",()=>{un(".choice",e).forEach(s=>s.disabled=!0),this.game.resolveEvent(Number(n.dataset.choice))}))}showMenu(){const t=this.game.sim,e=t.date,n=this.openModal(`
      <div class="modal-head">
        <div class="modal-kicker">ШТАБ ГОРОДСКОГО ХОЗЯЙСТВА</div>
        <h2>ЗАРЕЧЬЕ · 1999</h2>
        <div class="modal-stamp">УПРАВЛЕНИЕ</div>
      </div>
      <div class="modal-body">
        <p>На дворе <b>${e.getUTCDate()} ${zo[e.getUTCMonth()]} ${e.getUTCFullYear()} года</b>. Население — ${$n(Math.round(t.population))} человек, казна — ${De(t.money)}.</p>
        <p class="small">Сохранение выполняется автоматически в конце каждого месяца и при выходе. Игра идёт в реальном времени; пауза — кнопка «II».</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:12px 0">
          <button class="btn" id="m-save">СОХРАНИТЬ СЕЙЧАС</button>
          <button class="btn" id="m-sound">ЗВУК: ${this.game.audio.enabled?"ВКЛ":"ВЫКЛ"}</button>
          <button class="btn" id="m-status">СОСТОЯНИЕ ГОРОДА</button>
          <button class="btn" id="m-help">КАК ИГРАТЬ</button>
          <button class="btn" id="m-fleet">ТРАНСПОРТ И ЛЮДИ</button>
          <button class="btn" id="m-world">КАРТА МИРА · 1999</button>
        </div>
        <div style="border-top:1px solid rgba(30,40,43,.18);padding-top:10px;margin-top:12px">
          <div class="small" style="margin-bottom:6px">УПРАВЛЕНИЕ КАМЕРОЙ</div>
          <div style="font-size:10px;line-height:1.6;color:#4d5b5e">
            <b>ПК:</b> ЛКМ — панорама и выбор · ПКМ — поворот · колесо — масштаб · WASD — движение · Q/E — поворот · R — поворот здания · Space — пауза<br>
            <b>Телефон:</b> одно касание — выбор/постройка · перетаскивание — панорама · два пальца — масштаб и поворот
          </div>
        </div>
        <div class="actions" style="justify-content:space-between;margin-top:16px">
          <button class="btn danger" id="m-restart">НОВАЯ ИГРА</button>
          <button class="btn primary" id="m-close">ПРОДОЛЖИТЬ</button>
        </div>
      </div>
    `,{dark:!0,sticky:!1});ht("#m-close",n).addEventListener("click",()=>this.hideModal()),ht("#m-save",n).addEventListener("click",()=>{this.game.save(!0),this.toast("Игра сохранена.","ok")}),ht("#m-sound",n).addEventListener("click",s=>{this.game.toggleSound(),s.currentTarget.textContent=`ЗВУК: ${this.game.audio.enabled?"ВКЛ":"ВЫКЛ"}`}),ht("#m-status",n).addEventListener("click",()=>this.showStatus()),ht("#m-help",n).addEventListener("click",()=>this.showHelp()),ht("#m-world",n).addEventListener("click",()=>this.showWorldMap()),ht("#m-fleet",n).addEventListener("click",()=>{this.hideModal(),this.category="fleet",this.renderTabs(),this.renderBuildList(),this.setBuildPanel(!0)}),ht("#m-restart",n).addEventListener("click",()=>this.confirmRestart())}confirmRestart(){const t=this.openModal(`
      <div class="modal-head"><div class="modal-kicker">НОВАЯ ИГРА</div><h2>Начать заново?</h2></div>
      <div class="modal-body">
        <p>Текущее хозяйство будет удалено, сохранение — перезаписано. Начнётся март 1999 года.</p>
        <div class="actions"><button class="btn" id="r-no">ОТМЕНА</button><button class="btn primary" id="r-yes">НАЧАТЬ С НУЛЯ</button></div>
      </div>`,{dark:!0,sticky:!0});ht("#r-no",t).addEventListener("click",()=>this.hideModal()),ht("#r-yes",t).addEventListener("click",()=>this.game.newGame())}showStatus(){const t=this.game.sim,e=t.breakdown||{},n=[["Базовый уровень",e.base||0],["Питание",e.food||0],["Товары",e.goods||0],["Магазины",e.shop||0],["Электроэнергия",e.power||0],["Отопление",e.heat||0],["Вода",e.water||0],["Занятость",e.jobs||0],["Школа",e.school||0],["Медицина",e.health||0],["Отдых",e.park||0],["Экология",e.pollution||0],["Налоги",e.tax||0],["События",e.event||0]],s=t.daily,r=(l,c=!0,h=100)=>`<div class="statusbar"><i style="width:${Math.max(0,Math.min(100,l))}%;background:${c?"#5f8552":"#b8422e"}"></i></div>`,o=this.openModal(`
      <div class="modal-head">
        <div class="modal-kicker">СОСТОЯНИЕ ГОРОДСКОГО ХОЗЯЙСТВА</div>
        <h2>Сводка на ${t.date.getUTCDate()} ${zo[t.date.getUTCMonth()]}</h2>
      </div>
      <div class="modal-body">
        <div style="display:flex;gap:14px;align-items:baseline"><div style="font-size:38px;font-weight:800;color:#1d2b2e">${Math.round(t.happiness)}%</div><div style="font-size:10px;color:#5c6a6c">СЧАСТЬЕ · ЦЕЛЬ ${Math.round(t.happinessTarget)}%</div></div>
        ${r(t.happiness)}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 20px;margin-top:12px;font-size:10.5px">
          <div><b>Жители</b><br>${Math.round(t.population)} / ${Math.round(t.buildings.filter(l=>Tt[l.type].residents).reduce((l,c)=>l+(c.status==="active"?Tt[c.type].residents:0),0))} мест</div>
          <div><b>Работа</b><br>${Math.round(s.employed)} из ${Math.round(s.workforce)} заняты · ${Math.round(s.jobs)} мест</div>
          <div><b>Энергия</b><br>${Math.round(s.powerDemand)} / ${Math.round(s.powerSupply)} МВт · покрытие ${Math.round((s.powerCover||0)*100)}%</div>
          <div><b>Тепло</b><br>${Math.round(s.heatDemand)} / ${Math.round(s.heatSupply)} ед. · покрытие ${Math.round((s.heatCover||0)*100)}%</div>
          <div><b>Снабжение</b><br>Еда ${Math.round(t.stocks.food)} т · Товары ${Math.round(t.stocks.goods)} т · Уголь ${Math.round(t.stocks.coal)} т</div>
          <div><b>Экология</b><br>Индекс загрязнения ${s.pollution.toFixed(1)}</div>
        </div>
        <div style="margin:14px 0 5px;font-size:8px;letter-spacing:.15em;color:#6b797a;font-weight:700">СОСТАВЛЯЮЩИЕ СЧАСТЬЯ</div>
        <table>${n.map(([l,c])=>`<tr><td>${l}</td><td class="num" style="color:${c<0?"#a24030":"#3f5a3b"};width:56px">${c>0?"+":""}${c.toFixed(1)}</td><td style="width:90px"><div class="statusbar" style="margin:0"><i style="width:${Math.min(100,Math.abs(c)*4)}%;background:${c<0?"#b8422e":"#7d9c69"}"></i></div></td></tr>`).join("")}</table>
        <div style="margin:12px 0 4px;font-size:8px;letter-spacing:.15em;color:#6b797a;font-weight:700">НАЛОГОВАЯ СТАВКА</div>
        <div style="display:flex;align-items:center;gap:10px">
          <input id="tax" type="range" min="0" max="35" step="1" value="${t.taxRate}" style="flex:1;accent-color:#8f2e20">
          <b id="tax-val" style="font-size:15px;width:48px">${t.taxRate}%</b>
        </div>
        <p class="small" style="margin-top:4px">Выше налог — больше доходов, но ниже доверие. 13% — базовая ставка 1999 года.</p>
        <div class="actions"><button class="btn primary" id="st-close">ЗАКРЫТЬ</button></div>
      </div>`,{dark:!1,sticky:!1});ht("#st-close",o).addEventListener("click",()=>this.hideModal());const a=ht("#tax",o);a.addEventListener("input",()=>{ht("#tax-val",o).textContent=a.value+"%",this.game.setTaxRate(Number(a.value))})}showWorldMap(){const e=this.game.sim.fleet||{},n=Object.values(e).reduce((l,c)=>l+(c||0),0),r=[["США",172,168],["КАНАДА",158,108],["ВЕЛИКОБРИТАНИЯ",408,116],["ФРАНЦИЯ",416,150],["ФРГ",442,134],["ИТАЛИЯ",446,166],["ИСПАНИЯ",398,173],["ТУРЦИЯ",486,172],["ПОЛЬША",462,128],["НОРВЕГИЯ",430,92],["ГРЕЦИЯ",466,176],["ВЕНГРИЯ",456,146]].map(([l,c,h])=>`
      <g transform="translate(${c} ${h})">
        <circle r="8.5" fill="#264a6b" stroke="#a9c5da" stroke-width="1"/>
        <path d="M0 -5.2 L1.5 -1.6 L5.3 -1.6 L2.2 .8 L3.4 4.5 L0 2.3 L-3.4 4.5 L-2.2 .8 L-5.3 -1.6 L-1.5 -1.6Z" fill="#eaf2f8"/>
        <text y="17" text-anchor="middle" font-size="7.5" letter-spacing=".06em" fill="#b9cbd8">${Me(l)}</text>
      </g>`).join(""),a=this.openModal(`
      <div class="modal-head">
        <div class="modal-kicker">ГЕОПОЛИТИЧЕСКАЯ СВОДКА · 1999</div>
        <h2>Мир на рубеже эпох</h2>
        <div class="modal-stamp">СЕКРЕТНО</div>
      </div>
      <div class="modal-body">
        <div class="world-map">
          <svg viewBox="0 0 900 430" role="img" aria-label="Схематичная карта мира 1999 года: Россия и НАТО">
            <rect width="900" height="430" fill="#0b151a"/>
            <g stroke="#1c2c31" stroke-width="1" opacity=".7">
              ${Array.from({length:17},(l,c)=>`<line x1="${c*56+20}" y1="0" x2="${c*56+20}" y2="430"/>`).join("")}
              ${Array.from({length:8},(l,c)=>`<line x1="0" y1="${c*54+20}" x2="900" y2="${c*54+20}"/>`).join("")}
            </g>
            <!-- Северная Америка -->
            <path d="M78 116 L120 78 L178 70 L226 88 L250 116 L232 142 L208 158 L192 190 L170 214 L152 192 L138 168 L108 154 Z" fill="#2b3b37" stroke="#40544c" stroke-width="1.5"/>
            <!-- Южная Америка -->
            <path d="M196 214 L232 208 L254 230 L248 278 L226 330 L206 360 L190 332 L184 284 L172 246 Z" fill="#2b3b37" stroke="#40544c" stroke-width="1.5"/>
            <!-- Европа -->
            <path d="M390 100 L424 86 L456 94 L474 112 L466 132 L446 146 L430 168 L408 162 L394 140 Z" fill="#2b3b37" stroke="#40544c" stroke-width="1.5"/>
            <!-- Африка -->
            <path d="M400 178 L444 172 L474 190 L468 238 L446 286 L416 322 L392 288 L384 240 L386 206 Z" fill="#2b3b37" stroke="#40544c" stroke-width="1.5"/>
            <!-- Азия / Россия -->
            <path d="M474 94 L540 64 L636 58 L724 70 L788 96 L808 132 L766 154 L706 164 L644 174 L586 166 L540 180 L506 160 L486 132 Z" fill="#74261d" stroke="#d9a441" stroke-width="2"/>
            <path d="M540 180 L590 190 L620 216 L598 248 L558 238 L532 212 Z" fill="#2b3b37" stroke="#40544c" stroke-width="1.5"/>
            <!-- Австралия -->
            <path d="M714 282 L770 274 L804 296 L790 330 L742 338 L712 316 Z" fill="#2b3b37" stroke="#40544c" stroke-width="1.5"/>
            <!-- Гренландия -->
            <path d="M262 48 L310 42 L326 72 L296 98 L266 82 Z" fill="#31423d" stroke="#40544c" stroke-width="1.5"/>
            ${r}
            <!-- Россия: медведь -->
            <g transform="translate(660 112)">
              <circle r="23" fill="#f4ead2" stroke="#d9a441" stroke-width="2"/>
              <circle cx="-14" cy="-15" r="7" fill="#3c2a1d"/>
              <circle cx="14" cy="-15" r="7" fill="#3c2a1d"/>
              <circle r="16" fill="#3c2a1d"/>
              <ellipse cy="6" rx="8" ry="6" fill="#c9a58a"/>
              <circle cy="-15" r="2.3" fill="#120d09"/>
              <circle cy="-9" r="2" fill="#120d09"/>
              <ellipse cy="8" rx="3" ry="2" fill="#120d09"/>
            </g>
            <text x="660" y="150" text-anchor="middle" font-size="13" font-weight="700" letter-spacing=".12em" fill="#f4ead2">РОССИЯ · МЕДВЕДЬ</text>
            <text x="622" y="86" text-anchor="middle" font-size="9" letter-spacing=".16em" fill="#d9a441">ЗАРЕЧЬЕ</text>
            <circle cx="622" cy="76" r="3" fill="#d9a441"/>
          </svg>
          <div class="world-legend">
            <span><i class="wl-bear"></i> МЕДВЕДЬ — РОССИЯ</span>
            <span><i class="wl-star">★</i> ЗВЕЗДА — НАТО (19 стран)</span>
            <span><i class="wl-town"></i> ВАШ РАЙОН</span>
          </div>
        </div>
        <p class="small" style="margin-top:10px">Схематичная карта 1999 года. После расширения НАТО на восток Россия и Запад делят Европу; Заречье — маленькая точка на карте, но у района есть свой флот, автобаза и атомный проект.</p>
        <div class="world-grid">
          <div><span>РОССИЯ</span><b>МЕДВЕДЬ</b><p>Ядерный щит, СНГ, речной и железнодорожный транспорт. Область ждёт от Заречья угля, тепла и рабочих мест.</p></div>
          <div><span>НАТО</span><b>ЗВЕЗДА</b><p>США, Канада, Западная Европа, Турция, Польша, Чехия и Венгрия. В 1999-м альянс бомбит Югославию — сводки тревожные.</p></div>
          <div><span>ВАШ ФЛОТ</span><b>${n} ед.</b><p>Автобусы, грузовики, краны, суда и тепловозы. Закупаются за бюджет района во вкладке «ТРАНСПОРТ».</p></div>
        </div>
        <div class="actions" style="justify-content:space-between">
          <button class="btn" id="w-fleet">ОТКРЫТЬ ТРАНСПОРТ</button>
          <button class="btn primary" id="w-close">ПОНЯТНО</button>
        </div>
      </div>`,{dark:!0,sticky:!1});ht("#w-close",a).addEventListener("click",()=>this.hideModal()),ht("#w-fleet",a).addEventListener("click",()=>{this.hideModal(),this.category="fleet",this.renderTabs(),this.renderBuildList(),this.setBuildPanel(!0)})}showHelp(){const t=this.openModal(`
      <div class="modal-head"><div class="modal-kicker">ПАМЯТКА ХОЗЯЙСТВЕННИКА</div><h2>Как выжить в 1999-м</h2></div>
      <div class="modal-body">
        <p><b>1. Начните со стройбазы.</b> В 1999-м города нет: только грунтовый подъезд. Поставьте стройбазу рядом с дорогой — без неё бригады не выйдут на площадку.</p>
        <p><b>2. Сети раньше жилья.</b> Проведите дороги, постройте водонапорную башню и котельную или ТЭЦ. После этого открываются жильё, сервис и промзона.</p>
        <p><b>3. Дороги — всему голова.</b> Каждое здание должно примыкать к дороге. Без подъезда не будет ни угля, ни товаров, ни стройки.</p>
        <p><b>4. Тепло критично зимой.</b> Уголь расходуется каждый день; разрез, Ж/Д станция и порт пополняют склад. Следите за запасами.</p>
        <p><b>5. Транспорт закупается за бюджет.</b> Во вкладке «ТРАНСПОРТ» покупайте автобусы, грузовики, краны, скорые, суда и тепловозы, вербуйте рабочих. Каждая машина требует содержания.</p>
        <p><b>6. АЭС — поздний этап.</b> Сначала ТЭЦ, затем 300 жителей. Атомная станция даёт 260 МВт, но стоит 9,5 млн ₽ и строится полгода.</p>
        <div class="actions"><button class="btn primary" id="h-close">ПОНЯТНО</button></div>
      </div>`,{dark:!0,sticky:!1});ht("#h-close",t).addEventListener("click",()=>this.hideModal())}showEnding(t){const e=this.game.sim,n=Math.round(e.population*1.2+e.happiness*8+e.money/12e3+(e.objectivesDone.main?500:0)),s=n>1600?"ЛУЧШИЙ РАЙОН ОБЛАСТИ":n>1100?"КРЕПКОЕ ХОЗЯЙСТВО":n>700?"ТРУДНЫЙ ГОД":"НА ГРАНИ ВЫЖИВАНИЯ",r=t==="bankrupt"?"Казна ушла в минус, кредиторы и область требуют объяснений. Хозяйство на грани передачи внешнему управлению.":"2000 год закончился. Область подводит итоги: что построено, чем живёт Заречье и каким его запомнят.",o=this.openModal(`
      <div class="modal-head">
        <div class="modal-kicker">${t==="bankrupt"?"ФИНАНСОВЫЙ КРИЗИС":"ИТОГИ ДВУХЛЕТИЯ"}</div>
        <h2>${t==="bankrupt"?"Хозяйство на грани":"Заречье · 1999–2000"}</h2>
        <div class="modal-stamp">${t==="bankrupt"?"КРИЗИС":"ИТОГ"}</div>
      </div>
      <div class="modal-body">
        <p>${r}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0;font-size:11px">
          <div><b>Население</b><br>${Math.round(e.population)} чел.</div>
          <div><b>Счастье</b><br>${Math.round(e.happiness)}%</div>
          <div><b>Казна</b><br>${De(e.money)}</div>
          <div><b>Рабочие места</b><br>${Math.round(e.daily.jobs)}</div>
          <div><b>Домов</b><br>${e.buildings.filter(a=>Tt[a.type].residents).length}</div>
          <div><b>Зданий всего</b><br>${e.buildings.length}</div>
        </div>
        <p style="font-size:15px;letter-spacing:.06em"><b>${s}</b><br><span class="small">Оценка хозяйства: ${n} из 2000</span></p>
        <div class="actions" style="justify-content:space-between">
          <button class="btn" id="e-restart">НОВАЯ ИГРА</button>
          <button class="btn primary" id="e-continue">ПРОДОЛЖИТЬ</button>
        </div>
      </div>`,{dark:!1,sticky:!0});ht("#e-restart",o).addEventListener("click",()=>this.game.newGame()),ht("#e-continue",o).addEventListener("click",()=>{this.hideModal(),this.game.continueAfterEnd()})}showBailout(){const t=this.openModal(`
      <div class="modal-head"><div class="modal-kicker">ОБЛАСТНАЯ КОМИССИЯ</div><h2>Кредит на выживание</h2></div>
      <div class="modal-body">
        <p>Казна пуста, но город ещё можно спасти. Область готова выдать стабилизационный кредит 1 200 000 ₽ под гарантии имущества.</p>
        <div class="actions"><button class="btn primary" id="b-yes">ПРИНЯТЬ КРЕДИТ</button><button class="btn" id="b-no">ПОЗЖЕ</button></div>
      </div>`,{dark:!0,sticky:!0});ht("#b-yes",t).addEventListener("click",()=>{this.hideModal(),this.game.bailout()}),ht("#b-no",t).addEventListener("click",()=>this.hideModal())}drawMinimapStatic(){const t=this.dom.minimap,e=t.getContext("2d");e.fillStyle="#1a241c",e.fillRect(0,0,t.width,t.height)}updateMinimap(t){this._miniAt||(this._miniAt=0);const e=performance.now();if(e-this._miniAt<450)return;this._miniAt=e;const n=this.dom.minimap,s=n.getContext("2d"),r=n.width/he,o=n.height/de;s.clearRect(0,0,n.width,n.height),s.fillStyle="#26321f",s.fillRect(0,0,n.width,n.height),s.fillStyle="#2c3a24";for(let h=0;h<30;h++)s.fillRect(h*37%n.width,h*53%n.height,12,8);for(const h of t.roads){const[d,u]=h.split(",").map(Number);s.fillStyle="#747d78",s.fillRect(d*r,u*o,r+.6,o+.6)}const a={housing:"#c8b78d",service:"#7aa0a3",utility:"#c47c4d",industry:"#a4553e"};for(const h of t.buildings){const d=Tt[h.type];s.fillStyle=h.status==="construction"?"#8f6f4b":a[d.cat]||"#999",s.fillRect(h.gx*r+.6,h.gz*o+.6,h.w*r-1.2,h.h*o-1.2)}if(t.selectedBuilding){const h=t.getBuilding(t.selectedBuilding);h&&(s.strokeStyle="#f0c46a",s.lineWidth=1.5,s.strokeRect(h.gx*r,h.gz*o,h.w*r,h.h*o))}const l=(this.game.engine.cameraTarget.x/(he*8)+.5)*n.width,c=(this.game.engine.cameraTarget.z/(de*8)+.5)*n.height;s.strokeStyle="rgba(240,235,215,.85)",s.lineWidth=1,s.beginPath(),s.arc(l,c,6,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(l-9,c),s.lineTo(l+9,c),s.moveTo(l,c-9),s.lineTo(l,c+9),s.stroke()}refreshSound(t){ht("#sound-btn").classList.toggle("muted",!t)}}const Uc={panel5:16,panel9:27,house:7,dorm:12,shop:5,kiosk:4,school:8,clinic:8,park:2,boiler:18,tpp:17,water:18,mine:15,factory:23,farm:16,warehouse:7,stroybase:11,avtopark:6,npp:38,rail:8,port:18},Ss={gx:9,gz:12.5,dist:150,yaw:-.92,pitch:.94},Nc=4.2,bs=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);class pv{constructor(){this.enabled=localStorage.getItem("zarechye_sound")!=="0",this.ctx=null,this.master=null,this.ambient=null}ensure(){if(!this.enabled)return!1;if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0;const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;try{return this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.28,this.master.connect(this.ctx.destination),this.startAmbient(),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0}catch{return this.ctx=null,!1}}startAmbient(){const t=this.ctx;if(!t)return;const n=t.createBuffer(1,t.sampleRate*4,t.sampleRate),s=n.getChannelData(0);let r=0;for(let c=0;c<s.length;c++){const h=Math.random()*2-1;r=(r+.025*h)/1.025,s[c]=r*3.2}const o=t.createBufferSource();o.buffer=n,o.loop=!0;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=420;const l=t.createGain();l.gain.value=.05,o.connect(a).connect(l).connect(this.master),o.start(),this.ambient={src:o,gain:l}}play(t="click"){if(!this.enabled||!this.ensure())return;const e=this.ctx,n=e.currentTime,s=(r,o,a="sine",l=.12,c=0)=>{const h=e.createOscillator(),d=e.createGain();h.type=a,h.frequency.setValueAtTime(r,n),c&&h.frequency.exponentialRampToValueAtTime(Math.max(30,r+c),n+o),d.gain.setValueAtTime(l,n),d.gain.exponentialRampToValueAtTime(1e-4,n+o),h.connect(d).connect(this.master),h.start(n),h.stop(n+o+.02)};switch(t){case"place":s(150,.18,"triangle",.16,-45);break;case"road":s(340,.07,"square",.05,-100);break;case"demolish":s(90,.3,"sawtooth",.1,-45);break;case"error":s(110,.22,"square",.08,-40);break;case"ok":s(520,.12,"sine",.1,120),setTimeout(()=>this.playTone(780,.14,.09),90);break;case"alert":s(220,.25,"triangle",.12,-30),setTimeout(()=>this.playTone(180,.3,.1),170);break;case"select":s(620,.06,"sine",.07);break;default:s(440,.06,"sine",.06);break}}playTone(t,e,n){if(!this.ctx)return;const s=this.ctx.currentTime,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.value=t,o.gain.setValueAtTime(n,s),o.gain.exponentialRampToValueAtTime(1e-4,s+e),r.connect(o).connect(this.master),r.start(s),r.stop(s+e+.02)}toggle(){if(this.enabled=!this.enabled,localStorage.setItem("zarechye_sound",this.enabled?"1":"0"),this.enabled)this.ensure(),this.play("select");else if(this.ambient)try{this.ambient.gain.gain.value=0}catch{}return this.enabled&&this.ambient&&(this.ambient.gain.gain.value=.05),this.enabled}}class mv{constructor(){this.canvas=document.getElementById("scene"),this.audio=new pv,this.speed=1,this.speedMemory=1,this.dayTimer=0,this.endShown=!1,this.sim=null,this.ui=null,this._lastUi=0,this._lastAutoSave=performance.now(),this.engine=new hv(this.canvas),this.bindEngine(),this.boot(),window.addEventListener("resize",()=>this.engine.resize()),window.addEventListener("pagehide",()=>this.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save()}),window.addEventListener("pointerdown",()=>this.audio.ensure(),{once:!0})}boot(){const t=this.readSave();try{this.sim=new Ho(t?{save:t}:{})}catch(r){console.warn("Сохранение повреждено, начинаем новую игру.",r),this.sim=new Ho}this.sim.selectedBuilding=null,this.sim.objectives=this.sim.objectives||[],(t==null?void 0:t.speed)!=null&&(this.speed=t.speed?t.speed:1),this.engine.rebuildAll(this.sim),this.engine.setWeather(this.sim.weather),this.engine.setSimSpeed(this.speed),t!=null&&t.camera?this.applyCamera(t.camera):this.focusStartView(),this.ui=new fv(this),this.wireSim(),this.ui.update(this.sim),this.ui.setSpeed(this.speed),this.ui.refreshSound(this.audio.enabled),this.startClock(1),requestAnimationFrame(r=>this.loop(r));const e=document.getElementById("loading"),n=document.getElementById("load-note"),s=document.querySelector("#loading .load-bar i");n&&(n.textContent="Проверяем сети и котельные…"),s&&(s.style.width="62%"),setTimeout(()=>{s&&(s.style.width="100%");try{this.ui.setThumbnails(this.generateThumbnails())}catch(r){console.warn("Не удалось построить миниатюры зданий.",r)}e&&(e.classList.add("done"),setTimeout(()=>e.remove(),800)),this.ui.showOnboarding(),requestAnimationFrame(()=>this.engine.resize())},380)}readSave(){const t=[ws,"zarechye1999_save_v1","zarechye1999_save","zarechye_save_v1","zarechye_save"];for(const e of t)try{const n=localStorage.getItem(e);if(!n)continue;const s=JSON.parse(n);if(!s||!Array.isArray(s.buildings)||!s.date||Number.isNaN(Date.parse(s.date)))continue;return e!==ws&&localStorage.setItem(ws,JSON.stringify(s)),s}catch{}return null}save(){if(!this.sim)return!1;try{const t=this.sim.serialize();return t.camera=this.engine.snapshotCamera(),t.speed=this.speed,localStorage.setItem(ws,JSON.stringify(t)),!0}catch(t){return console.warn("Не удалось сохранить игру.",t),!1}}applyCamera(t){if(!t)return;const e=t.target;e&&this.engine.cameraTarget.set(e.x||0,e.y||0,e.z||0),t.dist&&(this.engine.cameraState.dist=t.dist),t.yaw!=null&&(this.engine.cameraState.yaw=t.yaw),t.pitch!=null&&(this.engine.cameraState.pitch=t.pitch),this.engine.autoOrbit=!1}focusStartView(){this.engine.cameraTarget.set((Ss.gx-he/2)*Ut,0,(Ss.gz-de/2)*Ut),this.engine.cameraState.dist=Ss.dist,this.engine.cameraState.yaw=Ss.yaw,this.engine.cameraState.pitch=Ss.pitch,this.engine.autoOrbit=!1}wireSim(){const t=this.sim;t.on("notify",(e,n)=>{var s;return(s=this.ui)==null?void 0:s.toast(e,n)}),t.on("buildingAdded",e=>{this.engine.addBuildingVisual(e,t),this.engine.markRoadsDirty()}),t.on("buildingCompleted",e=>{this.engine.replaceBuildingVisual(e),this.engine.syncAgents(!0),this.engine.updateStatuses(t),this.audio.play("ok")}),t.on("fleetChanged",()=>{var e;this.engine.syncAgents(!0),(e=this.ui)==null||e.update(this.sim)}),t.on("uiUpdate",()=>{var e;this.engine.syncAgents(!0),(e=this.ui)==null||e.update(this.sim)}),t.on("buildingRemoved",e=>{this.engine.removeBuildingVisual(e.id),this.engine.selectedId===e.id&&(this.engine.clearSelection(),t.selectedBuilding=null),this.engine.markRoadsDirty(),this.engine.syncAgents(!0)}),t.on("roadChanged",()=>{this.engine.markRoadsDirty(),this.engine.syncAgents(!0)}),t.on("event",e=>{this.audio.play("alert"),this.ui.showEvent(e)}),t.on("eventResolved",({message:e})=>{this.ui.hideModal(),e&&this.ui.toast(e,"info"),this.ui.update(t)}),t.on("objectiveDone",e=>{e.id!=="main"&&(this.ui.toast(`Задача выполнена: ${e.title}`,"ok"),this.audio.play("ok"))}),t.on("monthly",e=>{this.save(),this.ui.toast(`Бюджет: ${e.net>=0?"+":""}${Math.round(e.net/1e3)} тыс. ₽`,e.net>=0?"ok":"err")}),t.on("save",()=>this.save()),t.on("end",({reason:e})=>this.onGameEnd(e))}onGameEnd(t){this.endShown||(this.endShown=!0,this.sim.ended=!0,this.setSpeed(0),this.save(),this.ui.showEnding(t))}startClock(t){var e;this.speed=t,this.speedMemory=t||this.speedMemory||1,this.engine.setSimSpeed(this.speed),(e=this.ui)==null||e.setSpeed(this.speed)}loop(t){const e=Math.min((t-(this._lastFrame||t))/1e3,.12);if(this._lastFrame=t,this.sim&&this.speed>0&&!this.isPausedByUi()){this.dayTimer+=e*this.speed;let n=0;for(;this.dayTimer>=Nc&&n++<40;){this.dayTimer-=Nc;try{this.sim.tickDay()}catch(s){console.error("Ошибка симуляции дня:",s),this.dayTimer=0;break}}}t-this._lastUi>240&&this.ui&&(this._lastUi=t,this.ui.update(this.sim)),t-this._lastAutoSave>45e3&&(this._lastAutoSave=t,this.save()),requestAnimationFrame(n=>this.loop(n))}isPausedByUi(){var e;if(!this.ui)return!1;const t=(e=this.ui.dom)==null?void 0:e.onboarding;return!!this.ui.modalOpen||t&&!t.classList.contains("hidden")}bindEngine(){this.engine.on("hover",(t,e,n,s)=>this.onHover(t,e,n,s)),this.engine.on("hoverEnd",()=>this.onHoverEnd()),this.engine.on("tap",(t,e,n,s,r)=>this.onTap(t,e,n,s,r)),this.engine.on("paintStart",(t,e)=>{var n;((n=this.buildTool)==null?void 0:n.kind)==="road"&&this.tryRoad(t,e)}),this.engine.on("paintRoad",(t,e)=>{var n;((n=this.buildTool)==null?void 0:n.kind)==="road"&&this.tryRoad(t,e)}),this.engine.on("rotate",()=>this.rotateBuild()),this.engine.on("escape",()=>this.onEscape()),this.engine.on("togglePause",()=>this.togglePause())}setSpeed(t){var e;t=Number(t)||0,t===0?this.speed>0&&(this.speedMemory=this.speed):this.speedMemory=t,this.speed=t,this.engine.setSimSpeed(t),(e=this.ui)==null||e.setSpeed(t)}togglePause(){this.speed>0?(this.speedMemory=this.speed,this.setSpeed(0)):this.setSpeed(this.speedMemory||1)}onEscape(){var t;this.buildTool?this.cancelBuild():(t=this.ui)!=null&&t.modalOpen&&!this.ui.modalSticky?this.ui.hideModal():this.sim.selectedBuilding&&this.clearSelection()}get buildTool(){return this.currentBuild||null}startBuild(t){if(!t||this.sim.ended)return;const e={...t,rot:0,manualRot:!1};this.currentBuild=e,this.engine.buildTool=e,this.clearSelection(),this.ui.setBuildMode(e),this.ui.hideTooltip(),this.audio.play("select"),e.kind==="building"&&!Tt[e.type]&&this.cancelBuild()}cancelBuild(){var t,e;this.currentBuild=null,this.engine.buildTool=null,this.engine.hideGhost(),(t=this.ui)==null||t.setBuildMode(null),(e=this.ui)==null||e.hideTooltip()}rotateBuild(){const t=this.currentBuild;if(t&&!(t.kind==="road"||t.kind==="demolish")&&(t.rot=(t.rot+Math.PI/2)%(Math.PI*2),t.manualRot=!0,this.audio.play("click"),this.engine.hoverCell)){const e=this.engine.hoverCell;this.updateGhost(e.gx,e.gz,null,null)}}onHover(t,e,n,s){var o,a,l;if(this.currentBuild){this.updateGhost(t,e,n,s);return}const r=this.sim.buildingAt(t,e);if(r){const c=Tt[r.type],h=r.status==="construction"?`строится · ${Math.round(r.progress/r.buildDays*100)}%`:this.sim.buildingProblems(r).length?"требует внимания":"работает";(o=this.ui)==null||o.showTooltip(`<b>${bs(c.name)}</b><br><span>${bs(c.series)} · ${h}</span>`,n,s)}else this.sim.isRoad(t,e)?(a=this.ui)==null||a.showTooltip("<b>Асфальтовая дорога</b><br><span>подъезд и движение транспорта</span>",n,s):(l=this.ui)==null||l.hideTooltip()}onHoverEnd(){var t;this.engine.hideGhost(),(t=this.ui)==null||t.hideTooltip()}updateGhost(t,e,n,s){var v;const r=this.currentBuild;if(!r)return;t=Math.max(0,Math.min(he-1,t)),e=Math.max(0,Math.min(de-1,e));let o=1,a=1,l=!1,c=5,h="",d="",u="";const f=this.sim;if(r.kind==="building"){const p=Tt[r.type];if(!p)return;if(!r.manualRot){const _=f.autoRot(r.type,t,e);if(_!==r.rot){r.rot=_;const y=ts(r.type,_);t+y.w>he&&(t=Math.max(0,he-y.w)),e+y.h>de&&(e=Math.max(0,de-y.h))}}const m=ts(r.type,r.rot);o=m.w,a=m.h,c=Uc[r.type]||6;const w=f.canPlace(r.type,t,e,r.rot);l=w.ok,h=w.reason||"",u=De(p.cost),d=p.name,l&&f.money<p.cost&&(l=!1,h="Недостаточно средств в казне")}else if(r.kind==="road"){c=.7;const p=f.buildingAt(t,e);l=!f.isRoad(t,e)&&!p&&f.inBounds(t,e),f.isRoad(t,e)?h="Дорога уже проложена":p?h="Участок занят зданием":f.money<Kn.cost&&(l=!1,h="Недостаточно средств"),u=`${De(Kn.cost)} / клетка`,d="Асфальтовая дорога"}else if(r.kind==="demolish"){c=5;const p=f.buildingAt(t,e);p?(o=p.w,a=p.h,c=Uc[p.type]||6,l=!0,d=`Снос: ${Tt[p.type].name}`,u=`возврат +${De(Tt[p.type].cost*(p.status==="construction"?.5:.22),!0)}`):f.isRoad(t,e)?(l=!0,d="Снос дороги",u=`возврат +${De(Kn.cost*.2,!0)}`):(h="Здесь нечего сносить",d="Снос")}const g=(r.kind==="building",0);if(this.engine.hoverCell={gx:t,gz:e},this.engine.showGhost(t,e,o,a,g,l,c),n!=null&&s!=null){const p=`<b>${bs(d)}</b><br><span>${bs(u)}</span>`+(h?`<br><span class="bad">${bs(h)}</span>`:"");(v=this.ui)==null||v.showTooltip(p,n,s)}}onTap(t,e,n,s,r){const o=this.currentBuild;if(o){o.kind==="road"?this.tryRoad(t,e):o.kind==="demolish"?this.tryDemolish(t,e):this.tryBuild(t,e),this.engine.hoverCell&&this.updateGhost(t,e,null,null);return}const a=this.sim;if(n){const l=a.getBuilding(n);if(l){a.selectedBuilding=l.id,this.engine.selectBuilding(l),this.ui.updateSelection(a),l.type==="avtopark"&&l.status==="active"&&l.hasRoad&&this.ui.openFleetCatalogue(),this.audio.play("select");return}}this.clearSelection()}tryBuild(t,e){var r,o,a;const n=this.currentBuild;if(!n)return;const s=this.sim.placeBuilding(n.type,t,e,n.rot);if(!s.ok){(r=this.ui)==null||r.toast(s.reason||"Нельзя построить здесь.","err"),this.audio.play("error");return}this.audio.play("place"),this.engine.hideGhost(),(o=this.ui)==null||o.toast(`Строится: ${Tt[n.type].name}.`,"ok"),(a=this.ui)==null||a.update(this.sim)}tryRoad(t,e){if(this.sim.inBounds(t,e)&&!(this.sim.isRoad(t,e)||this.sim.buildingAt(t,e))){if(!this.sim.placeRoad(t,e)){this.audio.play("error");return}this.audio.play("road")}}tryDemolish(t,e){var r,o,a;const n=this.sim,s=n.buildingAt(t,e);if(s){const l=Tt[s.type],c=l.cost*(s.status==="construction"?.5:.22);n.demolishBuilding(s.id),this.audio.play("demolish"),(r=this.ui)==null||r.toast(`Снесено: ${l.name}. Возврат ${De(c)}.`,"info");return}if(n.removeRoad(t,e)){this.audio.play("demolish"),(o=this.ui)==null||o.toast(`Дорога разобрана. Возврат ${De(Kn.cost*.2)}.`,"info");return}this.audio.play("error"),(a=this.ui)==null||a.toast("Здесь нечего сносить.","err")}clearSelection(){var t;this.sim&&(this.sim.selectedBuilding=null),this.engine.clearSelection(),(t=this.ui)==null||t.updateSelection(this.sim)}focusCell(t,e){t=Math.max(0,Math.min(he-1,t)),e=Math.max(0,Math.min(de-1,e)),this.engine.focusOn(t,e)}focusSelected(){const t=this.sim.getBuilding(this.sim.selectedBuilding);t&&this.engine.focusOn(t.gx+t.w/2-.5,t.gz+t.h/2-.5)}demolishSelected(){var s;const t=this.sim.getBuilding(this.sim.selectedBuilding);if(!t)return;const e=Tt[t.type],n=e.cost*(t.status==="construction"?.5:.22);this.sim.demolishBuilding(t.id),this.clearSelection(),this.audio.play("demolish"),(s=this.ui)==null||s.toast(`Снесено: ${e.name}. Возврат ${De(n)}.`,"info")}toggleSound(){var e;const t=this.audio.toggle();return(e=this.ui)==null||e.refreshSound(t),t}resolveEvent(t){var n;const e=this.sim.resolveEvent(t);e&&((n=this.ui)==null||n.toast(e,"info")),this.save()}setTaxRate(t){var e;this.sim.setTaxRate(t),(e=this.ui)==null||e.update(this.sim)}buyVehicle(t){var n,s,r;const e=this.sim.buyVehicle(t);return e.ok?(this.audio.play("ok"),this.engine.syncAgents(!0),this.save()):((n=this.ui)==null||n.toast(e.reason||"Закупка невозможна.","err"),this.audio.play("error")),(s=this.ui)==null||s.renderBuildList(),(r=this.ui)==null||r.update(this.sim),e}recruitMigrants(){var e,n,s;const t=this.sim.recruitMigrants();return t.ok?(this.audio.play("ok"),this.save()):((e=this.ui)==null||e.toast(t.reason||"Вербовка невозможна.","err"),this.audio.play("error")),(n=this.ui)==null||n.renderBuildList(),(s=this.ui)==null||s.update(this.sim),t}newGame(){this.cancelBuild(),this.endShown=!1,this.dayTimer=0,this.sim=new Ho,this.sim.selectedBuilding=null,this.wireSim(),this.engine.rebuildAll(this.sim),this.engine.setWeather(this.sim.weather),this.focusStartView(),this.ui.hideModal(),this.ui.lastMoney=null,this.ui.lastPop=null,this.ui.update(this.sim),this.setSpeed(1);try{localStorage.removeItem(ws)}catch{}this.save(),this.ui.showOnboarding(),this.ui.toast("Новое хозяйство принято. Март 1999 года.","ok")}continueAfterEnd(){var t;this.endShown=!0,this.sim.ended=!1,this.dayTimer=0,this.setSpeed(1),(t=this.ui)==null||t.toast("Работа продолжается. Область наблюдает.","info")}bailout(){var t,e;this.sim.money+=12e5,this.sim.debtDays=0,this.sim.ended=!1,this.sim.flags.bailoutUsed=!0,this.endShown=!1,this.setSpeed(1),(t=this.ui)==null||t.toast("Стабилизационный кредит получен: +1 200 000 ₽.","ok"),(e=this.ui)==null||e.update(this.sim),this.save()}generateThumbnails(){var h;const t={},e=Object.keys(Tt);let n;try{n=new uh({antialias:!0,alpha:!0,preserveDrawingBuffer:!0})}catch{return t}const s=208,r=136;n.setPixelRatio(1),n.setSize(s,r,!1),n.outputColorSpace=Oe,n.toneMapping=Oa,n.toneMappingExposure=1.12,n.setClearColor(0,0);const o=new fh;o.add(new Sh(15265512,5196349,1.55));const a=new Hr(16773074,2.6);a.position.set(4,7,5),o.add(a);const l=new Hr(10335945,.7);l.position.set(-5,3,-4),o.add(l);const c=new ja(-1,1,1,-1,.1,200);for(const d of e){let u=null;try{u=Rh(d),o.add(u);const f=new ti().setFromObject(u);if(f.isEmpty()){o.remove(u);continue}const g=f.getSize(new I),v=f.getCenter(new I);u.position.sub(v);const p=Math.max(g.x,g.y,g.z,1),m=p*.82,w=p*.64;c.left=-m,c.right=m,c.top=w,c.bottom=-w,c.near=.1,c.far=p*30,c.position.set(p*1.55,p*1.15,p*1.55),c.lookAt(0,0,0),c.updateProjectionMatrix(),n.clear(),n.render(o,c),t[d]=n.domElement.toDataURL("image/png")}catch(f){console.warn("Миниатюра не построена:",d,f)}finally{u&&(o.remove(u),(h=u.traverse)==null||h.call(u,()=>{}))}}n.dispose();try{n.forceContextLoss()}catch{}return t}}const Ts=new mv;window.__zarechye=Ts;window.addEventListener("keydown",i=>{i.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(i.target.tagName)||(i.code==="Digit1"?Ts.setSpeed(1):i.code==="Digit2"?Ts.setSpeed(2):i.code==="Digit4"?Ts.setSpeed(4):i.code==="Digit0"&&Ts.setSpeed(0))});
